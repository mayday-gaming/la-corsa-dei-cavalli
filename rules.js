// Regole e IA della Corsa dei cavalli: nessun accesso alla pagina, così il motore è riusabile (es. multigiocatore).
const Corsa=(()=>{
  const S=['c','d','s','b'],STEPS=6,WIN=7,RACES=5,START=500,FEE=20,HALF=4;
  const SUIT={c:'Coppe',d:'Denari',s:'Spade',b:'Bastoni'},HORSE={c:'Brindisi',d:'Zecchino',s:'Durlindana',b:'Nodoso'};
  const VAL=['','Asso','Due','Tre','Quattro','Cinque','Sei','Sette','Fante','Cavallo','Re'];
  // risk: quanto punta · eye: quanto ragiona bene · love: seme del cuore
  const RIVALS={
    carmela:{name:'Zia Carmela',risk:.8,eye:.6,love:'c',bet:['Brindo a questo!','Me lo sento nelle ossa.'],pass:['Mi tengo la borsetta chiusa.'],win:['Lo sapevo, lo sapevo!'],lose:['Mannaggia!']},
    pigna:{name:'Dottor Pigna',risk:.7,eye:1,love:'d',bet:['I conti tornano.','Quota interessante.'],pass:['Statisticamente, no.'],win:['Come da previsioni.'],lose:['Un’anomalia.']},
    nico:{name:'Nico',risk:1.7,eye:.25,love:'s',bet:['Tutto su questo! Quasi.','Vola, vola!'],pass:['Uffa, passo.'],win:['Siiì! Visto? Visto?'],lose:['Nooo, il mio cavallo!']},
    contessa:{name:'La Contessa',risk:1.3,eye:.5,love:'s',bet:['Il mio stalliere approva.','Ha un bel portamento.'],pass:['Non mi abbasso.'],win:['Naturalmente.'],lose:['Che volgarità.']},
    barba:{name:'Capitan Barba',risk:1.1,eye:.7,love:'b',bet:['Vento in poppa!','Avanti tutta!'],pass:['Aspetto l’alta marea.'],win:['Tesoro in vista!'],lose:['Uomo in mare!']}
  };
  const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const zero=()=>({c:0,d:0,s:0,b:0}),r10=n=>Math.round(n/10)*10;
  const newMatch=n=>({race:0,carry:0,wins:zero(),players:[{id:'tu',name:'Tu',coins:START},...shuffle(Object.keys(RIVALS)).slice(0,n).map(id=>({id,name:RIVALS[id].name,coins:START}))]});
  function newRace(m){
    const deck=shuffle(S.flatMap(s=>[1,2,3,4,5,6,7,8,10].map(v=>({s,v}))));
    const g={side:deck.splice(0,STEPS).map(c=>({...c,open:false})),deck,out:[],pos:zero(),pool:zero(),pot:m.carry,bets:{},fees:[],raised:false,winner:null};m.carry=0;
    for(const p of m.players){g.bets[p.id]=zero();if(p.coins<30){p.coins=100;p.gift=true}const f=Math.min(p.coins,FEE);p.coins-=f;g.pot+=f;g.fees.push([p.id,f])}
    return g}
  function bet(g,p,s,n){n=Math.min(n,p.coins);p.coins-=n;g.pot+=n;g.pool[s]+=n;g.bets[p.id][s]+=n;return n}
  const quote=(g,s)=>g.pool[s]?g.pot/g.pool[s]:0;
  // pesca una carta e fa avanzare il cavallo; se il mazzo finisce si rimescolano gli scarti
  function draw(g){if(!g.deck.length){g.deck=shuffle(g.out);g.out=[]}const c=g.deck.pop();g.out.push(c);g.pos[c.s]++;if(g.pos[c.s]>=WIN)g.winner=c.s;return c}
  // carta di pista: si scopre quando tutti l'hanno raggiunta, e quel seme torna indietro di uno
  function trap(g){const k=g.side.findIndex(c=>!c.open);if(g.winner||k<0||S.some(s=>g.pos[s]<k+1))return null;const c=g.side[k];c.open=true;g.pos[c.s]--;return{k,s:c.s,v:c.v}}
  // probabilità di vittoria stimate giocando la corsa molte volte con le carte non ancora viste
  function odds(g,n=250){const w=zero(),un=[...g.deck,...g.side.filter(c=>!c.open)],hid=g.side.filter(c=>!c.open).length,op=STEPS-hid;
    for(let i=0;i<n;i++){let u=shuffle(un).map(c=>c.s),h=u.splice(0,hid),p={...g.pos},t=op,x,o=g.out.map(c=>c.s);
      for(;;){if(!u.length){u=shuffle(o);o=[]}x=u.pop();o.push(x);if(++p[x]>=WIN)break;while(t<STEPS&&S.every(s=>p[s]>t))p[h[t++-op]]--}w[x]++}
    for(const s of S)w[s]/=n;return w}
  function think(g,p,late){const r=RIVALS[p.id],pr=odds(g,120);let best=null;
    for(const s of S){const q=late?pr[s]:.25,a=30,v=q*(g.pot+a)/(g.pool[s]+a)*rnd(1-.45*(1-r.eye),1+.45*(1-r.eye))+(r.love==s?.35*(1.1-r.eye):0);if(!best||v>best.v)best={s,v}}
    const own=S.reduce((a,s)=>a+g.bets[p.id][s],0);if(late&&(best.v<1.15||Math.random()<.15))return null;
    const n=Math.max(10,Math.min(p.coins,r10(p.coins*rnd(.06,.15)*r.risk*Math.min(1.6,Math.max(.6,best.v))*(late&&own?.8:1))));return p.coins>=10?{s:best.s,n}:null}
  // il montepremi si divide in proporzione alle puntate sul vincitore; se nessuno ha puntato resta per la corsa dopo
  function pay(m,g){const w=g.winner,win={};m.wins[w]++;if(!g.pool[w]){m.carry=g.pot;return win}let left=g.pot;const ps=m.players.filter(p=>g.bets[p.id][w]).sort((a,b)=>g.bets[a.id][w]-g.bets[b.id][w]);
    ps.forEach((p,i)=>{const n=i==ps.length-1?left:Math.floor(g.pot*g.bets[p.id][w]/g.pool[w]);left-=n;win[p.id]=n;p.coins+=n});return win}
  return{S,STEPS,WIN,RACES,HALF,FEE,SUIT,HORSE,VAL,RIVALS,rnd,pick,shuffle,newMatch,newRace,bet,quote,draw,trap,odds,think,pay};
})();
