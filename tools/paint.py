import sys,os,cv2,numpy as np
sys.path.insert(0,os.path.dirname(__file__));import art
from playwright.sync_api import sync_playwright
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','art','');only=sys.argv[1:]
rng=np.random.default_rng(3)
def kuwa(im,r):
    f=im.astype(np.float32);k=r+1;g=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2GRAY).astype(np.float32);best=None
    for ax in(0,r):
        for ay in(0,r):
            m=cv2.boxFilter(f,-1,(k,k),anchor=(ax,ay));a=cv2.boxFilter(g,-1,(k,k),anchor=(ax,ay));v=cv2.boxFilter(g*g,-1,(k,k),anchor=(ax,ay))-a*a
            if best is None:best=v.copy();o=m.copy()
            else:q=v<best;best[q]=v[q];o[q]=m[q]
    return o
def fbm(h,w,s):
    n=np.zeros((h,w),np.float32)
    for k,a in((s,.6),(s//2,.4)):n+=a*cv2.resize(rng.normal(size=(h//k+2,w//k+2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
    return n
def paint(im,r=4,wob=1.6,grain=5,blot=7):
    h,w=im.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32)
    im=cv2.remap(im,x+fbm(h,w,12)*wob,y+fbm(h,w,12)*wob,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    o=kuwa(im,r);b=(fbm(h,w,14)*blot+rng.normal(size=(h,w)).astype(np.float32)*grain)[...,None]
    a=o[...,3:4]/255;c=np.clip(o[...,:3]+b*a,0,255 if im.shape[2]<4 else None);c=np.minimum(c,o[...,3:4]);c/=np.maximum(a,1e-3)
    return np.clip(np.dstack([c,o[...,3]]),0,255).astype(np.uint8)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    def shot(s,w,h):
        pg.set_viewport_size(dict(width=w,height=h));pg.set_content(f'<style>*{{margin:0}}svg{{display:block}}</style>{s}')
        im=cv2.imdecode(np.frombuffer(pg.screenshot(omit_background=True),np.uint8),cv2.IMREAD_UNCHANGED)
        if im.shape[2]==3:im=np.dstack([im,np.full((h,w),255,np.uint8)])
        a=im[...,3:4].astype(np.float32)/255;return np.dstack([(im[...,:3]*a).astype(np.uint8),im[...,3]]) # premoltiplicato
    def save(n,im,q=80):cv2.imwrite(OUT+n+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
    do=lambda n:not only or any(n.startswith(k) for k in only)
    for s in'cdsb':
        for n in range(1,11):
            if do(f'{s}{n}'):
                im=paint(shot(art.card(s,n),420,650))[...,:3].astype(np.float32);y,x=np.mgrid[0:650,0:420];e=np.minimum(np.minimum(x,419-x),np.minimum(y,649-y))
                k=np.clip(1-e/46,0,1)[...,None]**1.6*.6;im=im*(1-k)+np.array([200,222,240])*k;save(f'{s}{n}',cv2.resize(np.clip(im,0,255).astype(np.uint8),(360,557),interpolation=cv2.INTER_AREA),74)
        if do('h'+s):
            fr=[]
            for k in range(14):fr.append(cv2.resize(paint(shot(art.svg(400,330,art.frame(s,k)),400,330),3,1,4,5),(300,248),interpolation=cv2.INTER_AREA))
            save('h'+s,np.vstack([np.hstack(fr[i:i+7]) for i in(0,7)]),82)
        if do('i'+s):save('i'+s,cv2.resize(paint(shot(art.svg(240,240,art.em(s,120,120,2.05)),240,240),4,1,4,5),(120,120),interpolation=cv2.INTER_AREA),86)
    if do('track'):save('track',paint(shot(art.track(),1400,560),4)[...,:3],78)
    b.close()
