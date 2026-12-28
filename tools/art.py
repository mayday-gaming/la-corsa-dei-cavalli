from math import *
import random
D=[];N=[0]
def nid(p): N[0]+=1; return f'{p}{N[0]}'
def lg(*c,x1=0,y1=0,x2=0,y2=1):
    i=nid('g');D.append(f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{k/(len(c)-1)}" stop-color="{q}"/>' for k,q in enumerate(c))+'</linearGradient>');return f'url(#{i})'
def rg(*c,cx=.36,cy=.3,r=.75):
    i=nid('g');D.append(f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}">'+''.join(f'<stop offset="{k/(len(c)-1)}" stop-color="{q}"/>' for k,q in enumerate(c))+'</radialGradient>');return f'url(#{i})'
def vols():
    o=''
    for s in (2,4,8,14):
        o+=f'''<filter id="v{s}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="{s}" result="b"/>
<feOffset in="b" dx="{-s*.8}" dy="{-s}" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="s"/><feFlood flood-color="#1c0a2a" flood-opacity=".62"/><feComposite in2="s" operator="in" result="sh"/>
<feOffset in="b" dx="{s*.7}" dy="{s*.9}" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="h"/><feFlood flood-color="#fff3d0" flood-opacity=".5"/><feComposite in2="h" operator="in" result="hi"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter>'''
    return o+'<filter id="sd" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter><filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>'
def svg(w,h,body,vb=None):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb or f"0 0 {w} {h}"}"><defs>{vols()}{"".join(D)}</defs>{body}</svg>';D.clear();return s
def g(b,t='',v=0,x=''): return f'<g {f"""transform="{t}" """ if t else ""}{f"""filter="url(#v{v})" """ if v else ""}{x}>{b}</g>'
def P(d,f,s='',w=0,x=''): return f'<path d="{d}" fill="{f}" {f"""stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" """ if s else ""}{x}/>'
def C(x,y,r,f,ry=None,x2=''): return f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry or r}" fill="{f}" {x2}/>'
def cap(a,b,r0,r1,f):
    x0,y0=a;x1,y1=b;t=atan2(y1-y0,x1-x0);n=(-sin(t),cos(t))
    return P(f'M{x0+n[0]*r0:.1f} {y0+n[1]*r0:.1f}A{r0} {r0} 0 0 1 {x0-n[0]*r0:.1f} {y0-n[1]*r0:.1f}L{x1-n[0]*r1:.1f} {y1-n[1]*r1:.1f}A{r1} {r1} 0 0 1 {x1+n[0]*r1:.1f} {y1+n[1]*r1:.1f}Z',f)
def star(n,r,q,f,a0=-90,x=''):
    return P('M'+'L'.join(f'{(r if k%2==0 else q)*cos(radians(a0+k*180/n)):.1f} {(r if k%2==0 else q)*sin(radians(a0+k*180/n)):.1f}' for k in range(2*n))+'Z',f,x=x)
# ---------------- semi (circa 100 px)
def coppe():
    go=lg('#ffe48a','#f1b32f','#b8701e',x2=1,y2=.4)
    return g(P('M-34 -44Q-36 4 0 8Q36 4 34 -44Z',go)+P('M-33 -28Q-32 -8 -24 -4L24 -4Q32 -8 33 -28Z','#d23a34'),v=4)+g(P('M-7 6L7 6L6 26Q8 34 26 38L26 46L-26 46L-26 38Q-8 34 -6 26Z',go)+C(0,17,11,go,7),v=2)+g(C(0,-44,34,'#8d1728',8)+P('M-34 -44A34 8 0 0 0 34 -44','none','#ffe48a',4),v=2)+g(''.join(C(x,-17+abs(x)*-.06,5,'#fff0b0') for x in(-19,0,19)),v=2)+P('M-26 -30Q-26 -8 -14 0','none','#fff6cf',4,'opacity=".7"')
def denari():
    go=rg('#fff0a8','#f6c04a','#c07a1e')
    return g(C(0,0,46,go),v=8)+g(C(0,0,36,'#d8932a')+C(0,0,33,rg('#ffe58a','#efae33')),v=2)+g(star(8,30,14,'#d23a34'),v=2)+g(star(8,20,10,'#fff0b0',-67.5),v=2)+g(C(0,0,10,'#23707b'),v=2)+''.join(C(41*cos(k*pi/8),41*sin(k*pi/8),2.6,'#8f5414') for k in range(16))
def spade():
    st=lg('#f2f8ff','#9ec1da','#4f7da6',x2=1,y2=0)
    return g(P('M-9 22L-11 -34L0 -54L11 -34L9 22Z',st),v=2)+P('M0 -48L0 20','none','#3d6791',2.5)+g(P('M-30 16Q0 26 30 16L32 25Q0 36 -32 25Z',lg('#ffe48a','#d9982b'))+C(-31,20,6,'#f6c04a')+C(31,20,6,'#f6c04a'),v=2)+g(cap((0,30),(0,46),6,6,'#d23a34')+C(0,50,8,'#f6c04a'),v=2)
def bastoni():
    b=lg('#a8743a','#7a4a22','#4d2b18',x2=1,y2=0)
    return g(P('M-7 52Q-14 10 -17 -28Q-18 -52 0 -53Q18 -52 17 -28Q12 12 7 52Z',b),v=4)+g(C(-14,-22,8,b,7)+C(13,-4,7,b,6)+C(-9,14,6,b,5),v=2)+C(-15,-23,3.4,'#e8b877')+C(14,-5,3,'#e8b877')+g(P('M10 -36Q36 -52 40 -30Q24 -22 10 -36Z','#4e9a3a')+P('M-12 0Q-38 -12 -40 10Q-24 16 -12 0Z','#5fae44')+P('M8 16Q32 8 34 26Q18 32 8 16Z','#4e9a3a'),v=2)+P('M-6 -44Q-8 0 -2 44','none','#d6a463',2.5,'opacity=".6"')
SU=dict(c=coppe,d=denari,s=spade,b=bastoni)
CO=dict(c=('#d23a34','#8d1728','#f6c04a'),d=('#efab2c','#a8601e','#d23a34'),s=('#3a78b8','#1f3f78','#f3ead0'),b=('#3f9150','#1d5a34','#f6c04a'))
HO=dict(c=('#a9572c','#6b2f1a','#2a1414','#fff4e0'),d=('#e6b469','#b67c38','#fff0cc','#fff4e0'),s=('#e4e2ea','#a5a3b8','#6f6c88','#f6f0f4'),b=('#5a3a34','#33201f','#160c10','#e8dcd0'))
def em(s,x,y,k,r=0): return g(SU[s](),f'translate({x} {y}) rotate({r}) scale({k})')
# ---------------- cavallo
def pt(p,l,a): return (p[0]+l*sin(radians(a)),p[1]+l*cos(radians(a)))
def hoof(p,a,c): return g(P('M-7 -2L7 -2L10 10L-9 10Z',c),f'translate({p[0]:.1f} {p[1]:.1f}) rotate({-a:.1f})')
def fore(S,a,f,c,sock,hf):
    k=pt(S,46,a);e=pt(k,42,a-f);h=pt(e,11,a-f*1.15+22)
    return g(cap(S,k,17,9,c)+cap(k,e,9,5.5,c)+cap(pt(k,24,a-f),e,6.5,6,sock)+cap(e,h,6,6,sock)+hoof(h,a-f*1.15+12,hf),v=4)
def hind(S,a,f,c,sock,hf):
    k=pt(S,34,a+30);q=pt(k,42,a-34-f*.45);e=pt(q,40,a+6-f*.5);h=pt(e,11,a+24-f*.7)
    return g(cap(S,k,27,17,c)+cap(k,q,17,8,c)+cap(q,e,8.5,6,c)+cap(pt(q,20,a+6-f*.5),e,7,6.5,sock)+cap(e,h,6.5,6,sock)+hoof(h,a+12-f*.7,hf),v=4)
def horse(s,legs,neck=0,tail=0,ride='',drape=False,mw=0):
    c,dk,mane,sock=HO[s];col,cd,tr=CO[s]
    if s in 'db': pass
    A,B,X,Y=legs # fore vicina, lontana, dietro vicina, lontana
    body='M-98 -8C-102 -40 -78 -50 -52 -46C-20 -42 0 -34 30 -44C52 -52 74 -46 88 -26C100 -6 92 22 70 34C40 44 0 42 -34 32C-62 38 -92 26 -98 -8Z'
    o=g(P(f'M-92 -30C-{118+tail} -50 -{150+tail} {-34-tail*.5} -{160+tail*1.3} {18-tail}C-{150+tail} {4-tail*.4} -146 {8} -{140+tail*.7} {34-tail}C-126 14 -112 6 -90 -8Z',mane),v=4)
    o+=fore((64,14),*B,dk,dk if s!='b' else sock,'#2b1a1e')+hind((-66,4),*Y,dk,dk,'#2b1a1e')
    nk=g(P('M26 -34C52 -60 74 -92 98 -112C112 -120 126 -112 128 -98C122 -70 112 -34 94 6C70 20 34 0 26 -34Z',c),v=8)
    nk+=g(P('M97 -112L104 -134L113 -112Z',c),v=2)
    nk+=g(P('M98 -112C112 -124 130 -116 140 -100C152 -86 168 -74 176 -62C182 -52 176 -40 164 -40C148 -40 134 -52 116 -60C100 -66 90 -92 98 -112Z',c),v=4)
    nk+=g(P('M150 -88C160 -80 170 -72 176 -62C182 -52 176 -40 164 -40C158 -40 153 -42 148 -45C160 -56 158 -72 150 -88Z',dk if s=='s' else('#fff4e0' if s=='d' else '#7a3f2a' if s=='c' else '#7d584c')),v=2)
    if s in'cb': nk+=P('M124 -108Q142 -92 158 -74Q142 -82 124 -108Z','#fff4e0',x='opacity=".9"')
    nk+=C(126,-93,6,'#fff')+C(128,-92,4.6,'#241016')+C(129.5,-94,1.5,'#fff')+C(171,-56,3,'#3a1a20')+P('M160 -44Q150 -46 146 -51','none','#3a1a20',2.4)
    m=mw
    nk+=g(P(f'M112 -122C{96-m} -130 {78-m} -112 {66-m} -92C{52-m} -76 {40-m} -62 {24-m} -40C{34-m} -46 44 -46 50 -38C54 -54 66 -58 74 -62C78 -78 88 -84 94 -92C98 -104 104 -108 118 -112C126 -112 128 -104 128 -98C130 -110 124 -122 112 -122Z',mane),v=4)
    # briglie
    nk+=P('M112 -110Q116 -84 124 -62M142 -98Q146 -72 140 -52M118 -80L144 -76','none',cd,4.5)+P('M112 -110Q116 -84 124 -62M142 -98Q146 -72 140 -52','none',tr,1.5)
    nk+=P('M140 -56Q104 -40 62 -58','none',cd,4)
    o+=g(P(body,lg(c,c,dk)),v=14)
    o+=hind((-66,4),*X,c,sock,'#3a2226')
    o+=fore((66,14),*A,c,sock,'#3a2226')
    o+=g(nk,f'rotate({neck} 60 -10)')
    if drape:
        o+=g(P('M-104 -30C-90 -54 -60 -50 -40 -46L24 -44C44 -50 66 -52 78 -40C94 -20 100 14 92 44Q80 58 70 44Q58 60 46 46Q34 62 22 48Q10 64 -2 50Q-14 66 -26 50Q-38 66 -50 50Q-62 64 -74 48Q-86 60 -98 44C-110 16 -112 -10 -104 -30Z',lg(col,col,cd)),v=8)
        o+=P('M92 34Q80 48 70 34Q58 50 46 36Q34 52 22 38Q10 54 -2 40Q-14 56 -26 40Q-38 56 -50 40Q-62 54 -74 38Q-86 50 -100 34','none',tr,5)
        o+=em(s,-62,0,.5)+em(s,56,0,.42)
    else:
        o+=g(P('M-28 -44L28 -46Q36 -20 30 4L-24 6Q-32 -18 -28 -44Z',col)+P('M30 0L-24 2L-24 7L30 5Z',tr),v=4)+em(s,1,-18,.33)
    return o+ride
SK='#f0b48c'
def jockey(s,b=0):
    col,cd,tr=CO[s]
    o=g(cap((-2,-56),(32,-36),12,9,'#fff4e0')+cap((32,-36),(8,-14),8,6,'#2b1a24')+cap((8,-14),(19,-8),5.5,4.5,'#2b1a24'),v=2)
    o+=g(P(f'M-22 -60C-22 -82 4 -106 34 -108C48 -106 50 -92 42 -82C26 -70 10 -52 -6 -46C-18 -46 -22 -52 -22 -60Z',lg(col,cd)),v=8)+P('M-12 -78Q2 -66 8 -54','none',tr,6)+P('M10 -98Q22 -84 26 -72','none',tr,6)
    o+=g(cap((34,-94),(52,-70),9.5,7,col)+cap((52,-70),(78,-68),7,5,col)+C(80,-68,6,SK),v=2)
    o+=g(C(56,-116,14,SK,15),v=4)+C(62,-116,2.2,'#2b1218')+P('M60 -107Q66 -105 69 -109','none','#8d2a28',2)+g(P('M38 -118C38 -140 68 -142 72 -120L84 -116Q82 -112 72 -113Q54 -116 40 -110Z',tr if s!='s' else '#d23a34'),v=4)+g(C(54,-137,4,col),v=2)
    return g(o,f'translate(0 {b})')
def gait(t):
    def F(p):
        a=40*cos(2*pi*p)+6;f=95*max(0,-sin(2*pi*p))**1.1;return(a,f)
    def H(p):
        a=36*cos(2*pi*p)-2;f=80*max(0,-sin(2*pi*p))**1.1;return(a,f)
    return F(t),F(t+.13),H(t+.52),H(t+.63)
def frame(s,k,n=12):
    t=k/n
    if k==n: legs=((4,4),(-4,6),(0,0),(-9,4));pi_=0;by=0;nk=-4;tl=-14;jb=0   # fermo
    elif k==n+1: legs=((52,96),(-6,4),(2,2),(-12,6));pi_=-2;by=0;nk=-9;tl=0;jb=-1 # scalpita
    else: legs=gait(t);pi_=6*sin(2*pi*(t+.05));by=7*cos(2*pi*(t-.1));nk=8+7*sin(2*pi*(t+.3));tl=16+8*sin(2*pi*(t+.5));jb=3*sin(2*pi*(t+.2))
    return g(horse(s,legs,nk,tl,jockey(s,jb),mw=6 if k<n else 0),f'translate(185 172) translate(0 {by:.1f}) rotate({pi_:.1f})')
# ---------------- figure
def face(x,y,k,hair,beard=None,smile=5,lash=False):
    o=g(C(-34,4,9,SK,12)+C(34,4,9,SK,12),v=2)+g(P('M-34 -14C-36 -46 36 -46 34 -14C36 22 22 46 0 46C-22 46 -36 22 -34 -14Z',rg('#ffd0a8',SK,'#d98f66')),v=8)
    o+=C(-20,16,9,'#ee7f68',7,'opacity=".55"')+C(20,16,9,'#ee7f68',7,'opacity=".55"')
    if beard:o+=g(P('M-35 0C-38 40 -20 78 0 84C20 78 38 40 35 0C30 20 18 20 0 18C-18 20 -30 20 -35 0Z',beard),v=8)
    for e in(-13,13): o+=C(e,-4,7,'#fff',5.5)+C(e+1.5,-4,4,'#4a2a18')+C(e+2.5,-5.5,1.3,'#fff')+P(f'M{e-9} -16Q{e} -22 {e+9} -16','none',hair,3.6)
    o+=g(P('M-2 -8Q-7 12 -5 14Q0 18 6 14Q7 10 2 -8Z',SK),v=2)
    o+=P(f'M-10 26Q0 {26+smile} 10 26','none','#b02c30',4)
    if beard:o+=g(P('M0 18C-8 14 -20 20 -24 28C-12 30 -4 28 0 24C4 28 12 30 24 28C20 20 8 14 0 18Z',beard),v=2)
    return g(o,f'translate({x} {y}) scale({k})')
def backdrop(s,seed):
    r=random.Random(seed);a=dict(c=('#c5a9bd','#f0cfae'),d=('#b9a6c9','#f5d6a0'),s=('#a9b4d6','#e9cfc0'),b=('#b4b8c0','#ecd6ac'))[s]
    o=f'<rect width="420" height="650" fill="{lg(a[0],a[1])}"/>'
    for _ in range(9): o+=C(r.uniform(0,420),r.uniform(0,650),r.uniform(60,130),r.choice(['#e8c6b8','#a8a0cc','#f8e0b8','#c9b0d0']),r.uniform(40,80),'filter="url(#bl)" opacity=".5"')
    return o
def ground(c1='#c79a5e',c2='#8a5a44'):
    return P('M0 520Q110 500 220 512T420 505L420 650L0 650Z',lg(c1,c2))+P('M0 470Q90 440 190 470T420 455L420 520L0 530Z','#8f86b4',x='opacity=".55"')
def shadow(x,y,rx,ry): return C(x,y,rx,'#2a1230',ry,'filter="url(#sd)" opacity=".5"')
def cavallo(s):
    col,cd,tr=CO[s];hr=dict(c='#5a2f1c',d='#8a4a1e',s='#2a1a1c',b='#c2762c')[s]
    r=g(cap((0,-50),(22,-10),15,11,cd)+cap((22,-10),(18,26),10,8,'#6b3a22')+cap((18,28),(34,32),8,6,'#6b3a22'),v=4)
    r+=g(cap((-22,-98),(-52,-128),11,8,cd),v=2)+g(C(-55,-134,8,SK),v=2)
    r+=g(P('M-28 -110Q0 -124 28 -110Q34 -78 26 -44Q0 -34 -28 -44Q-34 -78 -28 -110Z',lg(col,cd)),v=8)+P('M-28 -62Q0 -54 28 -62','none',tr,8)+P('M0 -114L0 -66','none',tr,5)
    r+=g(P('M-26 -112Q0 -100 26 -112Q22 -96 0 -94Q-22 -96 -26 -112Z','#fff4e0'),v=2)
    r+=g(cap((24,-100),(48,-76),11,8,col)+cap((48,-76),(66,-66),8,6,col)+C(70,-66,7,SK),v=2)
    r+=g(P('M-25 -150Q-34 -122 -24 -112L22 -112Q32 -124 25 -150Z',hr),v=4)+face(0,-142,.66,hr)
    r+=g(P('M-40 -158Q-26 -186 0 -186Q30 -186 42 -156Q20 -168 0 -167Q-20 -168 -40 -158Z',col)+P('M-42 -154Q0 -174 44 -152Q42 -146 30 -150Q0 -162 -30 -150Z',cd),v=4)+g(P('M22 -172Q34 -214 6 -222Q-22 -224 -40 -206Q-8 -210 4 -194Q10 -184 14 -172Z','#fff4e0'),v=4)
    legs=((58,88),(6,4),(4,0),(-16,10))
    return ground()+shadow(205,562,150,16)+g(horse(s,legs,-6,6,r,True),'translate(196 420) scale(1.12)')+em(s,112,118,1.35,-8 if s in'sb' else 0)
def fante(s):
    col,cd,tr=CO[s];hr=dict(c='#3a201a',d='#c2762c',s='#6b3a1e',b='#2a1a1c')[s]
    o=ground()+shadow(210,585,95,14)
    o+=g(cap((186,430),(180,540),21,14,tr)+cap((234,430),(240,540),21,14,col),v=8)+g(P('M160 536L200 536L200 572L146 574Q142 560 160 552Z','#6b3a22')+P('M222 536L262 536L262 552Q280 560 276 574L222 572Z','#6b3a22'),v=4)
    o+=g(cap((262,290),(302,378),19,14,cd)+C(304,390,13,SK),v=4)
    o+=g(P('M152 266Q210 242 268 266Q276 330 262 372Q286 420 288 446Q210 476 132 446Q134 420 158 372Q144 330 152 266Z',lg(col,col,cd)),v=14)
    o+=P('M210 262L210 366','none',tr,9)+g(P('M154 362Q210 380 266 362L268 382Q210 400 152 382Z','#6b3a22')+f'<rect x="196" y="364" width="28" height="26" rx="4" fill="#f6c04a"/>',v=2)
    o+=''.join(P(f'M{x} 392Q{x-4+(x-210)*.1} 426 {x+(x-210)*.22} 450','none',tr,7) for x in(166,195,225,254))
    o+=g(P('M166 258Q210 288 254 258Q250 236 210 236Q170 236 166 258Z','#fff4e0'),v=4)
    o+=g(P('M164 172Q148 236 170 252L250 252Q272 236 256 172Z',hr),v=8)+face(210,196,1.08,hr)
    o+=g(P('M150 168Q150 110 214 108Q276 110 272 168Q212 140 150 168Z',col)+P('M146 172Q210 136 276 172Q276 184 266 182Q210 156 156 182Q146 184 146 172Z',cd),v=8)+g(P('M256 140Q290 96 262 66Q236 58 214 74Q246 80 244 104Q244 122 240 134Z','#fff4e0'),v=4)
    o+=g(cap((156,288),(112,330),19,14,col)+cap((112,330),(104,262),14,11,cd),v=4)
    return o+em(s,98,176,1.45)+g(C(104,250,13,SK),v=2)
def re(s):
    col,cd,tr=CO[s];hr=dict(c='#efe6dc',d='#b5672a',s='#3a2420',b='#8c8790')[s]
    o=ground('#b98a6a','#6f3f50')+shadow(210,588,140,14)
    o+=g(P('M210 262Q120 262 100 330Q76 470 70 584Q210 612 350 584Q344 470 320 330Q300 262 210 262Z',lg(col,col,cd)),v=14)
    o+=P('M72 570Q210 598 348 570','none','#fff4e0',22)+''.join(C(90+k*24,574+10*sin(pi*(k+.6)/11),3.4,'#33202c',6) for k in range(11))
    o+=g(P('M178 276L242 276L262 582Q210 590 158 582Z',lg('#fff4e0','#ead6b0')),v=4)+''.join(g(star(4,13,5,tr if s!='s' else '#d23a34'),f'translate(210 {y})',2) for y in(420,466,512,556))
    o+=g(cap((288,330),(306,420),26,18,cd)+C(304,436,15,SK),v=8)
    o+=g(P('M138 270Q210 300 282 270Q296 300 268 318Q210 340 152 318Q124 300 138 270Z','#fff4e0'),v=8)+''.join(C(156+k*18,304+7*sin(pi*k/6),3,'#33202c',5) for k in range(7))
    o+=g(P('M162 170Q146 250 166 268L254 268Q274 250 258 170Z',hr),v=8)+face(210,200,1.1,hr if s!='c' else '#c9bdb2',hr)
    o+=g(P('M158 166L146 96L180 128L210 78L240 128L274 96L262 166Q210 146 158 166Z',lg('#ffe48a','#f1b32f','#b8701e')),v=8)+g(''.join(C(x,y,7,'#d23a34') for x,y in((146,94),(210,76),(274,94)))+C(210,136,9,'#23707b',11)+C(178,146,6,'#d23a34')+C(242,146,6,'#d23a34'),v=2)
    o+=g(cap((134,330),(98,378),26,18,col)+cap((98,378),(92,300),18,13,cd),v=8)
    return o+em(s,86,210,1.42)+g(C(94,288,15,SK),v=2)
PO={2:[(0,-1),(0,1)],3:[(0,-1),(0,0),(0,1)],4:[(-1,-1),(1,-1),(-1,1),(1,1)],5:[(-1,-1),(1,-1),(0,0),(-1,1),(1,1)],6:[(-1,-1),(1,-1),(-1,0),(1,0),(-1,1),(1,1)],7:[(-1,-1),(1,-1),(0,-.5),(-1,.12),(1,.12),(-1,1.0),(1,1.0)]}
def pip(s,n):
    if n==1:
        o=''.join(g(P('M0 0Q26 -20 54 0Q26 20 0 0Z','#5fae44' if k%2 else '#4e9a3a'),f'translate({210+150*cos(a):.0f} {262+178*sin(a):.0f}) rotate({degrees(a)+(100 if a<pi/2 else 80+180):.0f})',2) for k,a in enumerate([radians(d) for d in(-20,2,24,46,68,112,134,156,178,200)]))
        return o+shadow(218,280,80,90)+em(s,210,250,2.5)+g(P('M120 430Q210 470 300 430L320 462L292 468Q210 500 128 468L100 462Z',CO[s][0]),v=4)
    k={2:1.75,3:1.4,4:1.35,5:1.22,6:1.2,7:1.12}[n];o=''
    for x,y in PO[n]:
        X=210+x*92;Y=262+y*{2:125,3:165,4:125,5:155,6:165,7:165}[n];o+=shadow(X+10,Y+14,40*k,42*k)+em(s,X,Y,k)
    return o
def card(s,n): 
    b=backdrop(s,ord(s)*20+n);return svg(420,650,b+(pip(s,n) if n<8 else {8:fante,9:cavallo,10:re}[n](s)))
def track():
    W,H=1400,560;r=random.Random(4);o=f'<rect width="{W}" height="{H}" fill="{lg("#7fae4e","#4f8a45")}"/>'
    o+=f'<rect y="84" width="{W}" height="428" fill="{lg("#eabf83","#d9a066","#bf8255")}"/>'
    for _ in range(260):o+=C(r.uniform(0,W),r.uniform(90,506),r.uniform(12,60),r.choice(['#f3d09a','#b97c50','#cf9660']),r.uniform(2,6),'opacity=".4"')
    for k in range(1,4):o+=P(f'M0 {84+107*k}L{W} {84+107*k}','none','#fff4d6',5,'opacity=".75" stroke-dasharray="46 20"')
    for _ in range(170):
        x=r.uniform(0,W);y=r.choice([r.uniform(6,60),r.uniform(530,556)]);o+=P(f'M{x} {y}l{r.uniform(-4,0)} -12m4 12l3 -14','none',r.choice(['#a8cf5e','#3f7a3c']),3)
    o+=''.join(g(C(r.uniform(0,W),r.uniform(8,56),4,q),v=2) for q in['#fff4d6','#e2483f','#f6b93a','#d678a0']*14)
    for y in(80,512):
        o+=f'<rect y="{y+8}" width="{W}" height="9" fill="#3a1c30" opacity=".35"/>'+g(f'<rect x="-20" y="{y-6}" width="{W+40}" height="12" fill="#fff8e8"/>'+''.join(f'<rect x="{x}" y="{y-6}" width="9" height="30" fill="#fff8e8"/>' for x in range(30,W,100)),v=2)
    return svg(W,H,o)
