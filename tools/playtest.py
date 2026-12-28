# Gioca una giornata intera in Chromium e salva gli screenshot in tools/out
import os;from playwright.sync_api import sync_playwright
import http.server,threading,functools
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=ROOT);http.server.SimpleHTTPRequestHandler.log_message=lambda*a:0
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),h);threading.Thread(target=sv.serve_forever,daemon=True).start()
T=os.path.join(ROOT,'tools','out','');os.makedirs(T,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    def mk(w,h):
        g=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1);g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:m.type=='error' and 'font' not in m.text and print('CON',m.text[:120]));g.goto('http://127.0.0.1:8123/',wait_until='domcontentloaded');return g
    g=mk(390,760);g.wait_for_timeout(2600);g.screenshot(path=T+'1.png');g.click('#go');g.wait_for_timeout(2600);g.screenshot(path=T+'2.png')
    g.wait_for_selector('#act [data-a=bet]',timeout=40000);g.click('#board [data-s=s]');g.wait_for_timeout(300);g.screenshot(path=T+'3.png');g.click('[data-a=bet]');g.wait_for_timeout(300);g.click('[data-a=ok]')
    g.wait_for_selector('#act [data-a=go]',timeout=40000);g.click('[data-a=go]');g.wait_for_timeout(1050);g.screenshot(path=T+'4.png')
    g.evaluate('CC.speed=5');shots={};n=0
    for i in range(6000):
        st=g.evaluate("({ph:CC.state.phase,h:document.querySelector('#spot h2')?.textContent||'',s:!document.querySelector('#sheet').hidden,r:CC.state.M.race})")
        if st['s']:
            g.wait_for_timeout(300)
            if 'res' not in shots:shots['res']=1;g.screenshot(path=T+'7.png')
            n+=1;a=g.query_selector('#sheet [data-a=next]')
            if not a:g.screenshot(path=T+'8.png');print('fine giornata',n);break
            a.click();continue
        for k,f in(('Carta','5'),('Vince','6')):
            if k in st['h'] and k not in shots:
                g.evaluate('CC.speed=1');g.wait_for_timeout(1150 if f=='5' else 1500);g.screenshot(path=T+f+'.png');g.evaluate('CC.speed=5');shots[k]=1
        if st['ph']=='bet' and g.evaluate('CC.state.G.raised') and 'ril' not in shots:shots['ril']=1;g.wait_for_timeout(400);g.screenshot(path=T+'2.png')
        if st['ph']=='bet':g.click('#board [data-s=d]');g.click('[data-a=ok]')
        elif st['ph']=='run':
            q=g.query_selector('#act [data-a=go]:not(:disabled)')
            if q:
                try:q.click(timeout=300)
                except Exception:pass
        g.wait_for_timeout(60)
    print(shots)
    for w,h,f in((1280,760,'9'),(360,640,'10')):
        g=mk(w,h);g.wait_for_timeout(1800);g.screenshot(path=T+f+'h.png');g.evaluate('CC.speed=6');g.click('#go');g.wait_for_selector('#act [data-a=bet]',timeout=60000);g.click('#board [data-s=s]');g.wait_for_timeout(400);print(w,g.evaluate("[document.documentElement.scrollWidth,document.querySelector('#game').scrollHeight,innerHeight]"));g.screenshot(path=T+f+'.png')
