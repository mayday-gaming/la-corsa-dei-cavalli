// Cavalli su canvas: fogli da 14 pose (0-11 galoppo, 12 fermo, 13 scalpita), polvere e ombre.
const Horses=(()=>{
  const WIDE=matchMedia('(min-width:900px) and (min-aspect-ratio:5/4) and (min-height:480px)');
  const FW=300,FH=248,img={};for(const s of'cdsb'){img[s]=new Image();img[s].src=`art/h${s}.webp`}
  const draw=(c,s,f,x,y,w)=>{const h=w*FH/FW,i=img[s];if(i.complete&&i.naturalWidth)c.drawImage(i,(f%7)*FW,(f>6?1:0)*FH,FW,FH,x-w/2,y-h*.955,w,h)};
  const fit=(cv,h)=>{const D=Math.min(devicePixelRatio||1,2),W=cv.clientWidth;if(cv.width!=Math.round(W*D)||cv.height!=Math.round(h*D)){cv.width=Math.round(W*D);cv.height=Math.round(h*D)}const c=cv.getContext('2d');c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,h);return c};
  const shade=(c,x,y,w)=>{c.fillStyle='#3a1c3055';c.beginPath();c.ellipse(x,y,w*.34,w*.05,0,0,7);c.fill()};
  const T=document.getElementById('track'),cv=document.getElementById('cv'),UP=60,H={},dust=[];let last=0,geo={},onGeo=null,run=false;
  const reset=()=>{'cdsb'.split('').forEach((s,i)=>H[s]={s,i,p:0,vis:false,ph:Math.random()*9,mv:null,win:false,jump:null})};reset();
  function geom(){const W=T.clientWidth,h=T.clientHeight;if(!W||(W==geo.W&&h==geo.h))return;const ln=h*.764/4,w=Math.min(ln*1.62,W*.22,280),lw=WIDE.matches?Math.min(ln*.56,64):Math.min(ln*.5,34),x0=lw+7+w*.46,st=(W-w*.5-4-x0)/7;geo={W,h,ln,w,lw,x0,st};cv.style.height=h+UP+'px';cv.style.width=W+'px';T.style.setProperty('--lw',lw+'px');onGeo?.(geo)}
  const X=p=>geo.x0+p*geo.st,Y=i=>geo.h*.15+geo.ln*(i+.93);
  function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1000);last=t;if(!T.offsetParent)return;geom();const c=fit(cv,geo.h+UP);c.translate(0,UP);
    for(let i=dust.length;i--;){const d=dust[i];d.t+=dt;if(d.t>d.l){dust.splice(i,1);continue}}
    for(const s of'cdsb'){const o=H[s];if(!o.vis)continue;let f=12,x,y=Y(o.i),w=geo.w,air=0;
      if(o.mv){const m=o.mv;m.t+=dt*1000;const k=Math.min(1,m.t/m.d),e=k<.5?2*k*k:1-2*(1-k)**2;o.p=m.a+(m.b-m.a)*e;o.ph+=dt*(m.b>m.a?17:-9);f=((Math.floor(o.ph)%12)+12)%12;
        if(!RM&&k<.9&&Math.random()<dt*42)dust.push({x:X(o.p)-w*.3+Math.random()*w*.4,y:y-2,vx:(m.b>m.a?-1:1)*(20+Math.random()*50),vy:-10-Math.random()*26,t:0,l:.5+Math.random()*.5,r:w*(.03+Math.random()*.05),i:o.i});
        if(k==1){o.mv=null;m.ok()}}
      else if(o.win){o.ph+=dt*15;f=Math.floor(o.ph)%12}
      else{o.ph+=dt;const q=(o.ph+o.i*2.3)%7;f=q<.9&&Math.floor(q*5)%2?13:12}
      x=X(o.p);
      if(o.jump){const j=o.jump;j.t+=dt*1000;const k=Math.min(1,j.t/j.d);x=j.x+(x-j.x)*k;const y1=j.y+(y-j.y)*k-Math.sin(k*Math.PI)*geo.ln*1.1;air=y-y1;y=y1;w*=.55+.45*k;f=[4,5,6,7,8,9,10,11,0,1,2,3][Math.min(11,Math.floor(k*12))];if(k==1){o.jump=null;j.ok()}}
      if(!air)shade(c,x,y,w);
      const br=f>11&&!RM?Math.sin(t/420+o.i)*.012:0;c.save();c.translate(x,y);c.scale(1,1+br);draw(c,s,f,0,0,w);c.restore();
      for(const d of dust)if(d.i==o.i){const k=d.t/d.l;c.globalAlpha=(1-k)*.55;c.fillStyle='#f6dcae';c.beginPath();c.arc(d.x+d.vx*d.t,d.y+d.vy*d.t,d.r*(1+k*1.6),0,7);c.fill();c.globalAlpha=1}}}
  requestAnimationFrame(tick);
  const go=(s,b,d=780)=>new Promise(ok=>{const o=H[s];if(RM){o.p=b;ok()}else o.mv={a:o.p,b,t:0,d,ok}});
  const jump=(s,x,y,d=620)=>new Promise(ok=>{const o=H[s];o.vis=true;if(RM)ok();else o.jump={x,y,t:0,d,ok}});
  // la sfilata in copertina
  const sc=document.getElementById('strip');function strip(t){requestAnimationFrame(strip);if(!sc.offsetParent)return;const h=sc.clientHeight,W=sc.clientWidth,c=fit(sc,h),w=h*1.16;'cdsb'.split('').forEach((s,i)=>{const span=Math.max(W,w*3.4)+w*1.4,x=((RM?0:t*.11)+i*span/4+Math.sin(t/1300+i*2)*24)%span-w*.7,y=h*.95;shade(c,x,y,w);draw(c,s,Math.floor(t/62+i*3)%12,x,y,w)})}requestAnimationFrame(strip);
  return{WIDE,H,reset,go,jump,X,Y,get geo(){return geo},set onGeo(f){onGeo=f},geom};
})();
