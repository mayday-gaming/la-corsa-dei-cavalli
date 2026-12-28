// Effetti: particelle, monete, zoccoli, suoni e organetto (tutto generato, nessun file audio).
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FX=(()=>{
  const cv=document.getElementById('fx'),c=cv.getContext('2d');let W,H,D,ps=[],fl=[],last=0;
  const rs=()=>{D=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D};rs();addEventListener('resize',rs);
  const r=(a,b)=>a+Math.random()*(b-a);
  if(!RM)for(let i=0;i<16;i++)fl.push({x:Math.random(),y:r(.15,.85),a:r(0,6),s:r(.3,1)});
  function tick(t){requestAnimationFrame(tick);const dt=Math.min(.04,(t-last)/1000||.016);last=t;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    for(const f of fl){f.a+=dt*f.s;const x=f.x*W+Math.sin(f.a)*40,y=f.y*H+Math.cos(f.a*.7)*30,o=.25+.35*Math.sin(f.a*3);if(o>0){c.globalAlpha=o;c.fillStyle='#ffe29a';c.beginPath();c.arc(x,y,1.8,0,7);c.fill();c.globalAlpha=o*.25;c.beginPath();c.arc(x,y,6,0,7);c.fill()}}
    ps=ps.filter(p=>(p.t+=dt)<p.l&&p.y<H+40);
    for(const p of ps){if(p.t<0)continue;p.vy+=p.g*dt;p.vx*=1-p.d*dt;p.vy*=1-p.d*dt;p.x+=p.vx*dt+(p.w?Math.sin(p.t*p.w+p.r)*1.1:0);p.y+=p.vy*dt;const k=1-p.t/p.l;c.globalAlpha=Math.min(1,k*2.2);c.fillStyle=p.c;
      if(p.k=='c'){c.save();c.translate(p.x,p.y);c.rotate(p.r+p.t*p.v);c.scale(1,Math.cos(p.t*p.v*1.7+p.r));c.fillRect(-p.s,-p.s*.6,p.s*2,p.s*1.2);c.restore()}
      else if(p.k=='s'){const q=p.s*k;c.beginPath();c.moveTo(p.x,p.y-q*2);c.lineTo(p.x+q*.4,p.y-q*.4);c.lineTo(p.x+q*2,p.y);c.lineTo(p.x+q*.4,p.y+q*.4);c.lineTo(p.x,p.y+q*2);c.lineTo(p.x-q*.4,p.y+q*.4);c.lineTo(p.x-q*2,p.y);c.lineTo(p.x-q*.4,p.y-q*.4);c.fill()}
      else{c.beginPath();c.arc(p.x,p.y,p.s*(.4+k*.6),0,7);c.fill()}}
    c.globalAlpha=1}
  requestAnimationFrame(tick);
  const add=(n,f)=>{if(!RM&&ps.length<700)for(let i=0;i<n;i++)ps.push({t:0,l:1,g:0,d:0,s:3,r:r(0,6),v:r(3,9),vx:0,vy:0,...f(i)})};
  const COL=['#e2483f','#f6b93a','#2f8a94','#fff4d6','#d678a0','#8f79d6'];
  const sparks=(x,y,n=18,c='#ffe08a')=>add(n,()=>{const a=r(0,6.28),v=r(40,190);return{k:'s',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d:2.5,l:r(.5,1.1),s:r(2,5),c}});
  const confetti=()=>add(170,i=>({k:'c',x:i%2?-10:W+10,y:r(H*.35,H*.7),vx:(i%2?1:-1)*r(120,620),vy:-r(260,760),g:560,d:.9,l:r(2.4,4.4),s:r(4,7),c:COL[i%6],w:r(2,5)}));
  const firework=(x,y)=>{const c=COL[Math.floor(r(0,6))];add(46,i=>{const a=i/46*6.28,v=r(150,210);return{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:90,d:1.6,l:r(.9,1.5),s:3,c:i%3?c:'#fff4d6'}})};
  // rumore per la combustione
  const NW=72,NH=112;
  function noise(){const g=(n)=>Array.from({length:(n+2)*(n+3)},Math.random),A=g(6),B=g(16),q=(G,n,u,v)=>{const x=u*n,y=v*(n+1),i=x|0,j=y|0,f=x-i,h=y-j,s=a=>a*a*(3-2*a),I=(a,b)=>G[b*(n+2)+a],F=s(f),K=s(h);return(I(i,j)*(1-F)+I(i+1,j)*F)*(1-K)+(I(i,j+1)*(1-F)+I(i+1,j+1)*F)*K};
    const o=new Float32Array(NW*NH),cx=r(.2,.8);for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){const u=x/NW,v=y/NH;o[y*NW+x]=.38*q(A,6,u,v)+.17*q(B,16,u,v)+.45*Math.min(1,Math.hypot((u-cx)*.8,1-v)/1.15)}return o}
  function burn(el,src,ms=1100){return new Promise(ok=>{const b=el.getBoundingClientRect();if(RM||!b.width)return ok();
    const v=document.createElement('canvas'),z=Math.min(2,Math.max(1,160/b.width));v.width=b.width*z;v.height=b.height*z;v.className='burn';v.style.cssText=`left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`;document.body.append(v);
    const x=v.getContext('2d'),m=document.createElement('canvas'),e=document.createElement('canvas');m.width=e.width=NW;m.height=e.height=NH;const mx=m.getContext('2d'),ex=e.getContext('2d'),mi=mx.createImageData(NW,NH),ei=ex.createImageData(NW,NH),N=noise(),im=new Image();im.src=src;const t0=performance.now();let bx=v.width*.055;
    const st=()=>{const t=(performance.now()-t0)/ms;if(t>=1){v.remove();return ok()}
      const th=t*1.1-.05;for(let i=0;i<N.length;i++){const d=N[i]-th,j=i*4;mi.data[j+3]=d<0?0:d<.015?d/.015*255:255;let R=0,G=0,B=0,A=0;if(d<.05&&d>=0){R=255;G=130+d*2200;B=40+d*900;A=255}else if(d<.17&&d>=0){R=40;G=14;B=10;A=(1-(d-.05)/.12)*235}ei.data[j]=R;ei.data[j+1]=G;ei.data[j+2]=B;ei.data[j+3]=A}
      mx.putImageData(mi,0,0);ex.putImageData(ei,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,v.width,v.height);x.fillStyle='#fbf4e2';x.fillRect(0,0,v.width,v.height);if(im.complete&&im.naturalWidth)x.drawImage(im,bx,bx,v.width-bx*2,v.height-bx*2);x.drawImage(e,0,0,v.width,v.height);x.globalCompositeOperation='destination-in';x.drawImage(m,0,0,v.width,v.height);
      if(Math.random()<.8)add(b.width>60?3:1,()=>({x:b.left+r(0,b.width),y:b.top+b.height*(1-t*r(.7,1.1)),vx:r(-20,20),vy:-r(40,130),d:.4,l:r(.6,1.5),s:r(1,b.width>60?2.8:1.6),c:COL[1],w:r(3,8)}));
      requestAnimationFrame(st)};st()})}
  return{sparks,confetti,firework,burn,add};
})();
const Snd=(()=>{
  let tempo=1,A,out,mus,on=true,nb,timer,nx=0,bar=0;const init=()=>{if(A){A.resume();return}try{A=new(window.AudioContext||webkitAudioContext)()}catch{return}out=A.createGain();out.gain.value=on?.8:0;out.connect(A.destination);mus=A.createGain();mus.gain.value=.16;const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2100;mus.connect(lp);lp.connect(out);
    nb=A.createBuffer(1,A.sampleRate,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nx=A.currentTime+.2;timer=setInterval(sched,200)};
  const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)};
  const tone=(f,t,d,v,ty='sine',to=out,f2)=>{if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,.008,v,d);o.connect(g);g.connect(to);o.start(t);o.stop(t+d+.1)};
  const ns=(t,d,v,f,q=1,ty='bandpass',f2)=>{if(!A)return;const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;s.loop=true;b.type=ty;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;env(g,t,.004,v,d);s.connect(b);b.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+d+.1)};
  const hz=m=>440*2**((m-69)/12);
  // organetto: valzer composto al volo su giri d'accordi
  const CH={C:[48,[60,64,67]],G:[43,[59,62,67]],F:[41,[60,65,69]],a:[45,[60,64,69]],d:[50,[62,65,69]],e:[40,[59,64,67]],E:[40,[59,64,68]]},PR=['CCGGGGCC','aaddEEaa','FFCCGGCC','CaFGCaGC','ddGGCCaa'];let pr=PR[0],mel=76;
  function sched(){if(!A||document.hidden)return;if(nx<A.currentTime)nx=A.currentTime+.1;const q=.33/tempo;while(nx<A.currentTime+.7){if(bar%8==0)pr=PR[bar%16?Math.floor(Math.random()*5):0];const[b,ch]=CH[pr[bar%8]];tone(hz(b),nx,.42,.5,'triangle',mus);for(const k of[1,2])ch.forEach(n=>tone(hz(n),nx+k*q,.13,.13,'square',mus));
      const pat=bar%8==7?[3]:[[1,1,1],[2,1],[1.5,.5,1],[1,.5,.5,1],[3]][Math.floor(Math.random()*5)];let t=nx;pat.forEach((d,i)=>{let c=i%2?[-2,-1,1,2].map(x=>mel+x).filter(x=>[0,2,4,5,7,9,11].includes(x%12)):ch.flatMap(n=>[n+12,n+24]);c=c.filter(x=>x>69&&x<86).sort((a,b)=>Math.abs(a-mel)-Math.abs(b-mel));mel=c[Math.floor(Math.random()*Math.min(3,c.length))]||76;for(const dt of[1,1.006])tone(hz(mel)*dt,t,d*q*.95+.1,.17,'square',mus);tone(hz(mel+12),t,d*q*.6,.09,'sine',mus);t+=d*q});nx+=q*3;bar++}}
  const P=f=>(...a)=>{if(A&&on)f(A.currentTime,...a)};
  return{init,get on(){return on},toggle(){on=!on;if(out)out.gain.linearRampToValueAtTime(on?.8:0,A.currentTime+.1);return on},set(v){on=v},tempo(v){tempo=v},duck(v){if(mus)mus.gain.linearRampToValueAtTime(v?.04:.16,A.currentTime+.4)},
    flip:P(t=>{ns(t,.09,.5,1400,.8,'bandpass',3600);ns(t+.1,.05,.4,900)}),deal:P(t=>ns(t,.07,.3,2600,.7,'bandpass',1200)),coin:P((t,k=0)=>{const f=1500+k*90;tone(f,t,.18,.12);tone(f*1.5,t+.05,.3,.1)}),
    gavel:P(t=>{for(const k of[0,.17]){tone(170,t+k,.13,.7,'triangle',out,70);ns(t+k,.05,.5,700)}}),burn:P((t,big)=>{ns(t,big?1:.5,big?.35:.15,900,.5,'bandpass',300);for(let i=0;i<(big?14:5);i++)ns(t+Math.random()*(big?.9:.4),.02,.35,3000)}),
    lose:P(t=>[67,63,60,55].forEach((n,i)=>tone(hz(n),t+i*.13,.3,.2,'triangle'))),tick:P((t,k)=>tone(520+k*110,t,.12,.25,'triangle')),pop:P(t=>tone(420,t,.1,.2,'sine',out,760)),
    hoof:P((t,n=2)=>{for(let k=0;k<n;k++)for(const[d,v]of[[0,.55],[.09,.4],[.17,.7]]){ns(t+k*.27+d,.05,v*.8,210,1.4);ns(t+k*.27+d,.03,v*.25,1300,1)}}),
    neigh:P(t=>{for(let i=0;i<16;i++){const k=i/16;tone((1150-k*560)*(i%2?1.09:.95),t+i*.045,.06,.09*(1-k*.6),'sawtooth')}ns(t+.72,.22,.3,700,.8)}),
    call:P(t=>[[67,0,.12],[72,.13,.12],[76,.26,.12],[79,.39,.3],[76,.72,.12],[79,.85,.55]].forEach(([n,d,l])=>{tone(hz(n),t+d,l,.13,'sawtooth');tone(hz(n)*1.004,t+d,l,.1,'square')})),
    crowd:P((t,d=1.6,v=.3)=>{ns(t,d,v,900,.5,'bandpass',1500);ns(t+.05,d*.8,v*.6,2300,.7)}),roll:P((t,d)=>{for(let i=0;i<d*22;i++)ns(t+i/22,.05,.1+.25*i/(d*22),260+Math.random()*60,1.2)}),win:P((t,big)=>{(big?[60,64,67,72,76,79,84]:[67,72,76]).forEach((n,i)=>{tone(hz(n),t+i*.1,.5,.2,'square');tone(hz(n+12),t+i*.1,.6,.15)});ns(t+(big?.7:.3),1.2,.25,7000,.5,'highpass')})};
})();
