{
const $=s=>document.querySelector(s),R=Corsa,{S,SUIT,HORSE,VAL,RIVALS,pick,rnd}=R,ABORT=Symbol(),HH=Horses;
const por=id=>`art/p-${id}.webp`,coin='<i class="coin"></i>',ic=s=>`<i class="ic is${s}"></i>`,nm=c=>`${VAL[c.v]} di ${SUIT[c.s]}`;
const cardH=(c,dn='')=>`<div class="card ${dn}"><div class="in"><div class="f ${c.v>7?'night':''}"><i style="background-image:url(art/${c.s}${c.v}.webp)"></i><em>${c.v}</em><b>${nm(c)}</b></div><div class="k"><i></i></div></div></div>`;
const el=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstElementChild};
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('cc-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('cc-'+k,JSON.stringify(v))}catch{}}};
let M,G,auto=false,speed=1,phase='',nRiv=LS.get('n',4),rej=new Set(),sel=null,amt=LS.get('amt',50);
window.CC={set speed(v){speed=v},get state(){return{M,G,phase}}};
const live=p=>{let me;return Promise.race([p,new Promise((_,r)=>{me=r;rej.add(r)})]).finally(()=>rej.delete(me))};
const sleep=ms=>live(new Promise(r=>setTimeout(r,ms/speed)));
const an=(e,k,d,o={})=>live(e.animate(k,{duration:RM?1:d/speed,easing:'cubic-bezier(.3,.7,.2,1)',fill:'both',...o}).finished.catch(()=>{}));
const P=id=>M.players.find(p=>p.id==id),me=()=>P('tu'),riv=()=>M.players.slice(1),box=e=>e.getBoundingClientRect(),two=f=>requestAnimationFrame(()=>requestAnimationFrame(f));
const run=(s,b,d=780)=>live(HH.go(s,b,d/speed));

// ---------- movimento
const rel=(r,b,k=0)=>`translate(${r.left+r.width/2-b.left-b.width/2}px,${r.top+r.height/2-b.top-b.height/2}px) scale(${r.width/b.width}) rotate(${k}deg)`;
const seat=id=>id=='tu'?$('#me img'):id=='pot'?$('#pot'):$(`.rv[data-p="${id}"] img`);
async function coins(a,b,n){const A=box(seat(a)),B=box(typeof b=='string'?seat(b):b),k=Math.min(12,2+Math.ceil(n/40));
  await Promise.all([...Array(k)].map(async(_,i)=>{const e=el('<i class="coin cn"></i>');document.body.append(e);const x0=A.left+A.width/2-9+rnd(-12,12),y0=A.top+A.height/2-9,x1=B.left+B.width/2-9,y1=B.top+B.height/2-9;try{await an(e,[{transform:`translate(${x0}px,${y0}px) scale(.4)`},{transform:`translate(${(x0+x1)/2+rnd(-50,50)}px,${Math.min(y0,y1)-rnd(10,60)}px) scale(1.2)`,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.7)`}],520,{delay:i*40/speed,easing:'ease-in-out'});Snd.coin(i)}finally{e.remove()}}));
  if(b=='pot'){$('#pot').classList.remove('hit');void $('#pot').offsetWidth;$('#pot').classList.add('hit')}}
const shown=new WeakMap();
function num(e,v){const a=shown.get(e)??v;shown.set(e,v);if(a==v||RM){e.textContent=v;return}const t0=performance.now();const f=t=>{if(shown.get(e)!=v)return;const k=Math.min(1,Math.max(0,(t-t0)/500));e.textContent=Math.round(a+(v-a)*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

// ---------- disegno dello stato
const q=s=>{const v=R.quote(G,s);return v?'×'+(v>=10?Math.round(v):v.toFixed(1).replace('.',',')):'—'};
function rivals(){for(const p of riv()){const e=$(`.rv[data-p="${p.id}"]`);num(e.querySelector('small b'),p.coins);e.querySelector('.m').innerHTML=S.filter(s=>G.bets[p.id][s]).map(s=>`<span>${ic(s)}${G.bets[p.id][s]}</span>`).join('')}}
function board(bump){const mx=Math.max(...S.map(s=>G.pos[s]));$('#board').innerHTML=S.map(s=>`<button data-s="${s}" class="${sel==s?'sel':''} ${mx&&G.pos[s]==mx?'ld':''} ${bump==s?'bump':''}" aria-label="${HORSE[s]}, ${SUIT[s]}, quota ${q(s)}">${ic(s)}<span>${HORSE[s]}</span>${G.bets.tu[s]?`<i class="bt" aria-label="La tua puntata">${G.bets.tu[s]}</i>`:''}<b>${q(s)}</b></button>`).join('')}
function all(b){rivals();board(b);num($('#pot b'),G.pot);num($('#mc'),me().coins);$('#rd').textContent=`${M.race+1}/${R.RACES}`;$('#rd').setAttribute('aria-label',`Corsa ${M.race+1} di ${R.RACES}`);const u=$('.dk u');if(u)u.textContent=G.deck.length}
function say(t){$('#say').textContent=t;const m=$('#merc');m.classList.remove('talk');void m.offsetWidth;m.classList.add('talk')}
function bub(id,t,ms=1700){const e=$(`.rv[data-p="${id}"]`);if(!e)return;e.querySelector('.bub')?.remove();const b=el('<div class="bub"></div>');b.textContent=t;e.append(b);Snd.pop();setTimeout(()=>b.remove(),ms/Math.min(speed,2))}
const hot=id=>document.querySelectorAll('.rv').forEach(e=>e.classList.toggle('hot',e.dataset.p==id)),hint=t=>$('#hint').textContent=t;
function bg(){const h=innerHeight,g=!$('#game').hidden,hz=g?box($('#track')).top+box($('#track')).height*.06:box($('#strip')).top+box($('#strip')).height*.45,H=Math.max(hz/.632,innerWidth/1.7,g?0:h*.75);$('#bg').style.setProperty('--bw',H*1.7+'px');$('#bg').style.setProperty('--by',hz-H*.632+'px')}
HH.onGeo=g=>{$('#cols').innerHTML=[1,2,3,4,5,6].map(k=>`<div class="col" style="left:${HH.X(k)}px"></div>`).join('');$('#fin').style.left=HH.X(6)+g.w*.5+2+'px';place();bg()};
function place(){const g=HH.geo;if(!g.W)return;const sc=HH.WIDE.matches?Math.min(g.st*.8,g.h*.25,150):Math.min(g.st*.86,g.h*.24,innerWidth<760?40:52);$('#track').style.setProperty('--sc',sc+'px');[...$('#side').children].forEach((e,k)=>e.style.left=HH.X(k+1)-sc/2+'px');[...$('#lab').children].forEach((e,i)=>e.style.top=HH.Y(i)-g.ln*.5-g.lw/.645/2+'px')}

// ---------- scelte del giocatore
let actR=null;const bar=h=>{$('#act').innerHTML=h};
const ask=h=>{bar(h);return live(new Promise(r=>actR=r))};
const answer=a=>{if(actR){const r=actR;actR=null;r(a)}};
$('#act').onclick=e=>{const b=e.target.closest('[data-a]');if(b){Snd.pop();answer(b.dataset.a)}};
let shR=null;const close=v=>{$('#sheet').hidden=true;const r=shR;shR=null;r?.(v)};
const sheet=h=>live(new Promise(r=>{shR=r;const s=$('#sheet');s.innerHTML=`<div role="dialog" aria-modal="true">${h}</div>`;s.hidden=false}));
$('#sheet').onclick=e=>{const b=e.target.closest('[data-a]');if(b){Snd.pop();close(b.dataset.a)}else if(e.target.id=='sheet'&&!$('#sheet [data-must]'))close(null)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('#sheet').hidden&&!$('#sheet [data-must]'))close(null)});
$('#board').onclick=e=>{const b=e.target.closest('[data-s]');if(b&&phase=='bet'){sel=b.dataset.s;Snd.pop();board(sel);betBar()}};
$('#tab').addEventListener('click',e=>{if(e.target.closest('.dk')&&phase=='run'&&$('#act [data-a=go]:not(:disabled)'))answer('go')});

const STEP=a=>a<100?10:a<300?25:50,least=()=>Math.min(10,me().coins);
function betBar(){const c=me().coins,own=S.some(s=>G.bets.tu[s]);amt=Math.max(least(),Math.min(c,amt));bar(`<button class="b s sq" data-a="-" aria-label="Meno" ${amt<=10?'disabled':''}>−</button><button class="b wide" data-a="bet" ${sel&&c>0?'':'disabled'}>Punta ${amt}</button><button class="b s sq" data-a="+" aria-label="Più" ${amt>=c?'disabled':''}>+</button><button class="b ${own||G.raised?'on':'s'}" data-a="ok">${G.raised?'Avanti':own?'Fatto':'Passo'}</button>`)}
async function myBet(){phase='bet';sel=null;$('#board').className='pick';board();hint(G.raised?'Ultima occasione per puntare':'Tocca un cavallo e punta');betBar();
  for(;;){const a=await live(new Promise(r=>actR=r));if(a=='ok')break;if(a=='-'){amt=Math.max(least(),amt-STEP(amt-1));betBar()}else if(a=='+'){amt=Math.min(me().coins,amt+STEP(amt));betBar()}else if(a=='bet'&&sel){LS.set('amt',amt);const n=R.bet(G,me(),sel,amt);all(sel);say(`${n} su ${HORSE[sel]}!`);coins('tu','pot',n).catch(()=>{});betBar()}}
  phase='';sel=null;$('#board').className='';board();bar('');hint('')}
async function hisBet(p,late){hot(p.id);await sleep(late?320:480);const t=R.think(G,p,late);if(t){R.bet(G,p,t.s,t.n);bub(p.id,Math.random()<.55?`${t.n} su ${HORSE[t.s]}!`:pick(RIVALS[p.id].bet));all(t.s);await coins(p.id,'pot',t.n)}else{bub(p.id,pick(RIVALS[p.id].pass),1100);await sleep(260)}hot(null)}
async function betting(late){const o=R.shuffle(riv()),h=Math.ceil(o.length/2);for(const p of o.slice(0,h))await hisBet(p,late);if(me().coins>0){say(late?'E voi? Chi parla ora, o mai più!':pick(['E voi, su chi mettete i gettoni?','Tocca a voi! Meno un cavallo è puntato, più paga.']));await myBet()}for(const p of o.slice(h))await hisBet(p,late)}

// ---------- fasi
async function setup(){phase='setup';const quick=M.race>0;HH.reset();$('#side').innerHTML='';$('#lab').innerHTML='';$('.dk').innerHTML=cardH({s:'c',v:1},'dn')+'<u></u>';$('.slot').innerHTML='';bar('');hint('');const carry=M.carry;G=R.newRace(M);const fin=G.pot;G.pot=carry;HH.geom();all();bg();
  Snd.call();say(carry?`Nel piatto ci sono già ${carry} gettoni della corsa scorsa!`:M.race==R.RACES-1?'Ultima corsa della giornata. O la va o la spacca!':M.race?`Corsa numero ${M.race+1}, signori! Quota nel piatto.`:'Benvenuti all’ippodromo! Venti gettoni a testa nel piatto.');
  const gf=M.players.filter(p=>p.gift);gf.forEach(p=>delete p.gift);await Promise.all(G.fees.map(([id,f])=>coins(id,'pot',f)));G.pot=fin;all();if(gf.length){say(`Il banco presta 100 gettoni a ${gf.map(p=>p.id=='tu'?'voi':p.name).join(' e ')}. Che cuore!`);await sleep(1300)}
  // i quattro cavalli escono dalle carte
  const T=box($('#track')),cw=Math.min(T.width*.2,T.height*(HH.WIDE.matches?.5:.42)),ex=S.map((s,i)=>{const e=el(cardH({s,v:9},'dn'));$('#lab').append(e);e.classList.add('tp');return e});place();
  const big=i=>{const x=T.left+T.width*(.14+i*.24),y=T.top+T.height*.53;return{left:x-cw/2,top:y-cw/.645/2,width:cw,height:cw/.645}},dk=box($('.dk .card')),Bs=ex.map(box);
  await Promise.all(ex.map(async(e,i)=>{Snd.deal();await an(e,[{transform:rel(dk,Bs[i])},{transform:rel(big(i),Bs[i],rnd(-3,3))}],560,{delay:i*90/speed})}));
  const intro={c:'Brindisi, il baio che non si tira mai indietro!',d:'Zecchino, vale tanto oro quanto pesa!',s:'Durlindana, tagliente come il vento!',b:'Nodoso, una vera testa di legno!'};
  for(let i=0;i<4;i++){const s=S[i],e=ex[i],b=big(i);e.classList.remove('dn');Snd.flip();say(intro[s]);await sleep(quick?200:520);FX.sparks(b.left+cw/2,b.top+b.height/2,14);Snd.hoof(2);const j=live(HH.jump(s,b.left-T.left+cw/2,b.top-T.top+b.height*.8,640/speed));an(e,[{transform:rel(b,Bs[i])},{transform:rel({...b,left:b.left,width:b.width*1.12},Bs[i],-4),offset:.25},{transform:'none'}],620).then(()=>e.classList.remove('tp'),()=>{});await(quick?sleep(190):j.then(()=>sleep(180)))}
  await sleep(quick?500:100);
  // le sei carte coperte lungo la pista
  say('Sei carte coperte lungo la pista: quando tutti ci arrivano, si scopre e qualcuno torna indietro.');
  await Promise.all(G.side.map(async(c,k)=>{const e=el(cardH(c,'dn'));$('#side').append(e);place();const b=box(e);e.style.opacity=0;await sleep(k*95);Snd.deal();e.style.opacity='';await an(e,[{transform:rel(dk,b,rnd(-20,20))},{transform:rel(dk,b)+' translateY(-60px)',offset:.3},{transform:'none'}],480)}));$('#side').querySelectorAll('.card').forEach(e=>e.getAnimations().forEach(a=>a.cancel()));await sleep(quick?300:900)}

const GO={c:['Brindisi! Alla salute!','Coppe piene, avanti Brindisi!','Brindisi allunga il collo!'],d:['Zecchino incassa un passo!','Denari chiamano denari!','Luccica Zecchino!'],s:['Durlindana fende la pista!','Un colpo di Spade, e via!','Durlindana al galoppo!'],b:['Nodoso, a tutta birra!','Bastoni! Nodoso pesta duro!','Nodoso non lo ferma nessuno!']};
async function oneDraw(){phase='flip';const tense=S.some(s=>G.pos[s]==R.WIN-1),dk=$('.dk'),sl=$('.slot');
  if(tense){Snd.roll(.6);dk.classList.add('shk');await sleep(auto?380:620);dk.classList.remove('shk')}
  const c=R.draw(G),A=box($('.dk .card')),B=box(sl),e=el(cardH(c,'dn'));e.classList.add('fly');e.style.cssText+=`;--w:${B.width}px;left:${B.left}px;top:${B.top}px`;document.body.append(e);two(()=>e.classList.remove('dn'));Snd.flip();$('.dk u').textContent=G.deck.length;
  try{await an(e,[{transform:rel(A,B)},{transform:rel(A,B)+' translate(14%,-22%) scale(1.45) rotate(-4deg)',offset:.45},{transform:'none'}],auto?460:640)}finally{e.remove()}
  sl.innerHTML=cardH(c);const p=G.pos[c.s],last=p>=R.WIN;board(c.s);say(last?`${HORSE[c.s]}! ${HORSE[c.s]} taglia il traguardo!`:p==R.WIN-1?`${HORSE[c.s]} è a un passo dalla vittoria!`:Math.random()<.45?nm(c)+'!':pick(GO[c.s]));
  Snd.hoof(last?5:auto?2:3);if(p==R.WIN-1){Snd.crowd(1.2,.2);Snd.tempo(1.25)}if(last){Snd.crowd(3,.5)}
  await run(c.s,p,last?1500:auto?520:780);if(last)HH.H[c.s].win=true;
  let t;while(!G.winner&&(t=R.trap(G)))await trapShow(t)}
async function trapShow({k,s,v}){const e=$('#side').children[k],A=box(e);$('#dim').classList.add('on');Snd.roll(.5);$('#spot').innerHTML=`<h2>Carta di pista!</h2>${cardH({s,v},'dn')}<p style="opacity:0">${HORSE[s]} indietro di un passo</p>`;const c=$('#spot .card'),B=box(c);e.style.visibility='hidden';
  await an(c,[{transform:rel(A,B)},{transform:'none'}],480);await sleep(260);c.classList.remove('dn');Snd.flip();await sleep(300);$('#spot p').style.opacity=1;Snd.neigh();FX.sparks(B.left+B.width/2,B.top+B.height/2,18);await sleep(900);
  $('#dim').classList.remove('on');$('#spot h2').style.opacity=$('#spot p').style.opacity=0;await an(c,[{transform:'none'},{transform:rel(A,B)}],380);$('#spot').innerHTML='';e.style.visibility='';e.classList.remove('dn');e.classList.add('used');
  say(`${HORSE[s]} s’impunta e arretra!`);await run(s,G.pos[s],800);board()}

async function racing(){say('Cavalli ai nastri… pronti… via!');Snd.call();await sleep(1100);Snd.tempo(1.1);
  while(!G.winner){phase='run';const B=d=>`<button class="b wide" data-a="go" ${d?'disabled':''}>Gira la carta</button><button class="b ${auto?'on':'s'}" data-a="auto">${auto?'Ferma':'Auto'}</button>`;const out=S.map(s=>9-G.out.filter(c=>c.s==s).length-G.side.filter(c=>c.open&&c.s==s).length);$('#hint').innerHTML='<span style="display:inline-flex;gap:3px;align-items:center;margin:0">Da uscire '+S.map((s,i)=>`${ic(s).replace('class','style="width:19px;height:19px" class')}${out[i]}`).join(' ')+'</span>';
    let a=ask(B());if(auto)a=Promise.race([a,sleep(230).then(()=>'t')]);const r=await a;if(r=='auto'){auto=!auto;if(!auto)continue}else if(r=='t'&&!auto)continue;
    bar(B(true));const lis=x=>{if(x=='auto'){auto=!auto;const b=$('#act [data-a=auto]');b.className='b '+(auto?'on':'s');b.textContent=auto?'Ferma':'Auto'}actR=lis};actR=lis;
    await oneDraw();actR=null;
    if(!G.raised&&!G.winner&&S.some(s=>G.pos[s]>=R.HALF)){G.raised=true;const L=S.find(s=>G.pos[s]>=R.HALF),wa=auto;auto=false;bar('');hint('');Snd.call();say(`${HORSE[L]} è a metà pista: si riaprono le puntate!`);await sleep(1500);await betting(true);say('Puntate chiuse. Si riparte!');await sleep(500);auto=wa}}
  bar('');hint('');auto=false}

async function finale(){phase='final';const w=G.winner,pot=G.pot,win=R.pay(M,G);Snd.duck(true);Snd.tempo(1);await sleep(500);$('#dim').classList.add('on');const n=win.tu;
  $('#spot').className='win';$('#spot').innerHTML=`<div class="ry"></div><h2>Vince ${HORSE[w]}!</h2><div class="hs" style="background-image:url(art/h${w}.webp)"></div>${cardH({s:w,v:9},'dn')}<p>${n?`Hai preso ${n} gettoni!`:Object.keys(win).length?(Object.keys(win).length>1?'Incassano ':'Incassa ')+Object.keys(win).map(i=>P(i).name).join(', '):`Nessuno ci credeva: ${pot} gettoni alla prossima corsa`}</p>`;
  const c=$('#spot .card');c.style.setProperty('--w','min(38vw,24vh,210px)');an(c,[{transform:'translateY(60vh) rotate(30deg)'},{transform:'none'}],700,{easing:'cubic-bezier(.2,1.3,.4,1)'}).catch(()=>{});an($('#spot .hs'),[{transform:'translateX(-100vw)'},{transform:'none'}],900,{easing:'cubic-bezier(.2,.9,.3,1)'}).catch(()=>{});Snd.hoof(5);Snd.win(true);await sleep(620);c.classList.remove('dn');Snd.flip();FX.confetti();for(let f=0;f<(n?7:3);f++)setTimeout(()=>FX.firework(rnd(.1,.9)*innerWidth,rnd(.1,.45)*innerHeight),f*300);
  await sleep(2600);$('#spot').innerHTML='';$('#spot').className='';$('#dim').classList.remove('on');bar('');Snd.duck(false);
  say(Object.keys(win).length?'Si paga! Il banco mantiene sempre la parola.':'Nessun vincitore: il montepremi resta in pista!');if(Object.keys(win).length)num($('#pot b'),0);
  await Promise.all(Object.entries(win).map(([id,v])=>coins('pot',id,v)));rivals();num($('#mc'),me().coins);let bp=-9;riv().forEach((p,i)=>{if(i-bp>1&&(win[p.id]||Math.random()<.5)){bp=i;bub(p.id,pick(RIVALS[p.id][win[p.id]?'win':'lose']),2200)}});await sleep(1700);return win}

async function results(st,win){const rank=[...M.players].sort((a,b)=>b.coins-a.coins),end=M.race==R.RACES-1,pos=rank.findIndex(p=>p.id=='tu')+1,s=LS.get('st',{g:0,w:0});if(end){LS.set('save',null);s.g++;if(pos==1)s.w++;LS.set('st',s);if(pos==1){FX.confetti();Snd.win(true)}}else LS.set('save',{...M,race:M.race+1});
  const w=G.winner,d=me().coins-st.tu;
  return sheet(`<div class="hd"><div style="width:84px;flex:none">${cardH({s:w,v:9}).replace('class="card','style="--w:84px" class="card')}</div><div><h2 data-must>${end?(pos==1?'La giornata è tua!':`Chiudi al ${pos}° posto`):d>0?`Guadagni ${d} gettoni`:d<0?`Perdi ${-d} gettoni`:'Sei in pari'}</h2><p>${end?`Giornate vinte: ${s.w} su ${s.g}.`:`${HORSE[w]} vince la corsa ${M.race+1}${G.pool[w]?` e paga ${q(w)}`:''}. ${R.RACES-1-M.race==1?'Ne resta una':`Ne restano ${R.RACES-1-M.race}`}.`}</p></div></div>${rank.map(p=>{const x=p.coins-st[p.id];return`<div class="of ${p.id=='tu'?'me':''}"><img src="${por(p.id)}" alt=""><span>${p.name}<br><i class="${x<0?'dn':'up'}">${x<0?'−':'+'}${Math.abs(x)}</i></span><b>${coin} ${p.coins}</b></div>`}).join('')}<div class="btns">${end?'<button class="b s" data-a="menu">Menu</button><button class="b" data-a="again">Nuova giornata</button>':'<button class="b" data-a="next">Prossima corsa</button>'}</div>`)}

async function play(m){stop();M=m;$('#home').hidden=true;$('#game').hidden=false;
  $('#riv').innerHTML=riv().map(p=>`<div class="rv" data-p="${p.id}"><img src="${por(p.id)}" alt=""><span>${p.name.split(' ').pop()}</span><small>${coin} <b>${p.coins}</b></small><div class="m"></div></div>`).join('');
  try{for(;;){LS.set('save',M);auto=false;const st=Object.fromEntries(M.players.map(p=>[p.id,p.coins]));await setup();await betting(false);await racing();const w=await finale(),a=await results(st,w);if(a=='again')return play(R.newMatch(nRiv));if(a=='menu')return home();M.race++}}
  catch(e){if(e!==ABORT)throw e}}
function stop(){[...rej].forEach(r=>r(ABORT));rej.clear();actR=shR=null;auto=false;phase='';$('#sheet').hidden=true;$('#dim').classList.remove('on');$('#spot').innerHTML='';$('#spot').className='';$('#board').className='';HH.reset();Snd.duck(false);Snd.tempo(1)}

// ---------- copertina, regole, album
function home(){stop();$('#game').hidden=true;$('#home').hidden=false;$('#cont').hidden=!LS.get('save');$('#fan').innerHTML=S.map(s=>cardH({s,v:9},'dn')).join('');[...$('#fan').children].forEach((e,i)=>{setTimeout(()=>e.style.transform=`translateX(${(i-1.5)*44}%) rotate(${(i-1.5)*9}deg)`,250);setTimeout(()=>e.classList.remove('dn'),900+i*190)});bg()}
$('#fan').onclick=e=>{const k=e.target.closest('.card');if(!k)return;Snd.init();Snd.flip();k.classList.add('dn');setTimeout(()=>{const n=el(cardH({s:pick(S),v:Math.ceil(rnd(0,10))},'dn'));n.style.cssText=k.style.cssText;k.replaceWith(n);two(()=>n.classList.remove('dn'))},520)};
const nsel=()=>document.querySelectorAll('#nr button').forEach(b=>{b.classList.toggle('on',+b.dataset.n==nRiv);b.setAttribute('aria-pressed',+b.dataset.n==nRiv)});nsel();
$('#nr').onclick=e=>{if(e.target.dataset.n){Snd.init();Snd.pop();nRiv=+e.target.dataset.n;LS.set('n',nRiv);nsel()}};
$('#go').onclick=()=>{Snd.init();play(R.newMatch(nRiv))};$('#cont').onclick=()=>{Snd.init();const s=LS.get('save');if(s)play(s)};
const info=h=>sheet(h).catch(()=>{});
const rules=()=>{if(shR)return;info(`<h2>Come si gioca</h2><ol><li><b>Quota.</b> A ogni corsa tutti mettono 20 gettoni nel montepremi.</li><li><b>Puntate.</b> Scegli uno o più cavalli. La quota accanto al nome dice quanto torna per ogni gettone: meno un cavallo è puntato, più paga.</li><li><b>Si gira.</b> Ogni carta fa avanzare di un passo il cavallo di quel seme. Vince chi fa ${R.WIN} passi e taglia il traguardo.</li><li><b>Carte di pista.</b> Quando tutti e quattro hanno raggiunto una carta coperta, si scopre: il cavallo di quel seme torna indietro di uno.</li><li><b>Rilancio.</b> Appena un cavallo arriva al quarto passo si riaprono le puntate, una volta sola.</li><li><b>Si paga.</b> Chi ha puntato sul vincitore si divide il montepremi in proporzione. Se nessuno l’ha scelto, passa alla corsa dopo. Dopo ${R.RACES} corse vince chi ha più gettoni.</li></ol><div class="btns"><button class="b" data-a="x">Ho capito</button></div>`)};
$('#rules').onclick=$('#help').onclick=rules;
$('#album').onclick=()=>info(`<h2>Le quaranta carte</h2><div class="gr">${S.flatMap(s=>[1,2,3,4,5,6,7,8,9,10].map(v=>`<div>${cardH({s,v})}</div>`)).join('')}</div><div class="btns"><button class="b" data-a="x">Chiudi</button></div>`);
$('#quit').onclick=async()=>{if(shR)return;let a;try{a=await sheet('<h2>Lasci l’ippodromo?</h2><p>Potrai riprendere dall’inizio di questa corsa.</p><div class="btns"><button class="b s" data-a="no">Resto</button><button class="b" data-a="si">Torna al menu</button></div>')}catch{return}if(a=='si')home()};
Snd.set(LS.get('snd',true));const sn=()=>$('#snd').classList.toggle('off',!Snd.on);sn();$('#snd').onclick=()=>{Snd.init();LS.set('snd',Snd.toggle());sn()};
addEventListener('resize',()=>{HH.geom();bg()});for(const s of S)for(let v=1;v<11;v++){const i=new Image();i.src=`art/${s}${v}.webp`}home();
}
