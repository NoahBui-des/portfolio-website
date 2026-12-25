{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-(1-t)**3;
// how far an element's top has risen: 0 at `from` of the screen height, 1 at `to`
const rise=(el,from,to)=>{const t=el.getBoundingClientRect().top/innerHeight;return clamp((from-t)/(from-to))};

/* ---------- sound (off until the visitor turns it on) ---------- */
let ac=null,on=false;
// Chords used in "To Build a Home", spread over the five strings from the top string down (Hz).
// Each new stroke moves to the next chord. This is the song's harmony, not its melody or recording.
const CHORDS=[
  [440,369.99,293.66,220,146.83],    // D
  [440,329.63,277.18,220,164.81],    // A
  [493.88,415.3,329.63,246.94,164.81], // E
  [369.99,293.66,246.94,185,123.47], // Bm
  [440,369.99,329.63,220,146.83]     // Dadd9
];
const START={melody:0,harmony:1,symphony:2,sonority:3,morning:4};
let chord=0,lastPluck=0,lastMode='';
function string(mode,i,v){
  const t=performance.now();
  if(mode!==lastMode){chord=START[mode];lastMode=mode}else if(t-lastPluck>420)chord=(chord+1)%CHORDS.length;
  lastPluck=t;tone(CHORDS[chord][i],v);
}
// a soft felt piano: a few partials that fade at different speeds, and a small hammer knock
let room=null;
function out(){
  if(room)return room;
  room=ac.createGain();const c=ac.createDynamicsCompressor(),d=ac.createDelay(1),f=ac.createGain(),l=ac.createBiquadFilter();
  d.delayTime.value=.19;f.gain.value=.3;l.type='lowpass';l.frequency.value=1500;
  room.connect(c);room.connect(d);d.connect(l);l.connect(f);f.connect(d);l.connect(c);c.connect(ac.destination);return room;
}
function tone(f,v=.12){
  if(!on||!ac)return;
  const t=ac.currentTime,g=ac.createGain(),l=ac.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(Math.min(5200,f*9),t);l.frequency.exponentialRampToValueAtTime(f*2.4,t+1.4);
  g.gain.value=v*1.5;g.connect(l).connect(out());
  [[1,1,3.4],[2.001,.42,2.2],[3.004,.2,1.4],[4.01,.1,.9],[5.02,.05,.6]].forEach(([m,a,s])=>{const o=ac.createOscillator(),q=ac.createGain();o.frequency.value=f*m;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(a,t+.008);q.gain.exponentialRampToValueAtTime(.0003,t+s);o.connect(q).connect(g);o.start(t);o.stop(t+s+.05)});
  noise(t,.03,v*.25,700);
}
function noise(t,len,v,freq){
  const n=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;f.type='bandpass';f.frequency.value=freq;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start(t);
}
$('#snd').addEventListener('click',e=>{
  on=!on;ac??=new (window.AudioContext||window.webkitAudioContext)();if(on)ac.resume();
  e.currentTarget.setAttribute('aria-pressed',on);$('span',e.currentTarget).textContent=on?'Sound on':'Sound off';
  if(on)[...CHORDS[0]].reverse().forEach((f,i)=>setTimeout(()=>tone(f,.08),i*120));
});

/* ---------- the staff ---------- */
const TEAL='#35c4c4',GOLD='#ffd14d';
const INK={melody:'#fbf0dc',harmony:'#2a1712',symphony:'#26201a',sonority:'#eaf2ec',morning:'#ffffff'};
class Staff{
  constructor(c){
    this.c=c;this.x=c.getContext('2d');this.mode=c.dataset.mode;this.ink=INK[this.mode];
    this.str=[0,1,2,3,4].map(()=>({a:0,p:.5,t:0}));this.drops=[];this.last=null;this.seen=false;
    new ResizeObserver(()=>{this.size();this.draw(performance.now())}).observe(c);
    c.addEventListener('pointermove',e=>this.move(e));
    c.addEventListener('pointerleave',()=>this.last=null);
    c.addEventListener('pointerdown',e=>{const y=e.offsetY,i=clamp(Math.round((y-this.top)/this.gap),0,4);this.pluck(i,e.offsetX/this.w,1)});
  }
  size(){const d=Math.min(devicePixelRatio||1,2);this.w=this.c.clientWidth;this.h=this.c.clientHeight;this.c.width=this.w*d;this.c.height=this.h*d;this.x.setTransform(d,0,0,d,0,0);this.gap=this.h*.115;this.top=this.h*.32}
  pluck(i,p,v,quiet){this.str[i]={a:v*this.gap*.62,p:clamp(p,.04,.96),t:performance.now()};if(!quiet)string(this.mode,i,.05+.08*v)}
  move(e){
    const y=e.offsetY,l=this.last;this.last=y;if(l==null)return;
    for(let i=0;i<5;i++){const s=this.top+i*this.gap;if((l-s)*(y-s)<=0&&l!==y)this.pluck(i,e.offsetX/this.w,clamp(Math.abs(y-l)/18,.4,1))}
  }
  // height of string i at x (0 to 1)
  y(i,u,now){
    const s=this.str[i],t=(now-s.t)/1000,k=this.mode==='sonority'?.8:1.7;let d=0;
    if(!calm&&s.a&&t<6){const q=u<s.p?u/s.p/2:.5+(u-s.p)/(1-s.p)/2;d=s.a*Math.exp(-k*t)*Math.cos(t*(34-i*3))*Math.sin(Math.PI*q)}
    return this.top+i*this.gap+Math.sin(u*5+i*.25)*this.gap*.16+d;
  }
  note(u,i,now,col,o={}){
    const g=this.x,r=this.gap*.62,x=u*this.w,y=this.y(i,u,now)-(o.up||0);
    g.save();g.globalAlpha=o.al??1;g.translate(x,y);g.rotate(o.tilt||0);
    g.lineWidth=1.6;g.strokeStyle=this.ink;if(o.ghost)g.setLineDash([4,5]);
    g.beginPath();g.moveTo(r*.92,-r*.2);g.lineTo(r*.92,-r*4.1);
    if(o.flag)g.bezierCurveTo(r*1.2,-r*3.1,r*2.3,-r*2.9,r*1.7,-r*1.7);
    g.stroke();
    g.beginPath();g.ellipse(0,0,r,r*.72,-.38,0,7);if(!o.ghost){g.fillStyle=col;g.fill()}g.stroke();
    if(o.name){g.setLineDash([]);g.fillStyle=this.ink;g.font='15px CourierN,monospace';g.textAlign='center';g.fillText(o.name,0,this.top+4*this.gap-y+this.gap*1.5)}
    g.restore();return[x+r*.92,y-r*4.1];
  }
  draw(now){
    if(!this.w)return;
    const g=this.x,b=this.c.getBoundingClientRect(),q=clamp((innerHeight-b.top)/(innerHeight+b.height)),t=calm?0:now/1000;
    g.clearRect(0,0,this.w,this.h);
    if(this.mode==='melody'&&!calm)this.rain(now);
    g.strokeStyle=this.ink;g.lineWidth=1.3;
    for(let i=0;i<5;i++){g.beginPath();for(let x=0;x<=this.w+8;x+=8)g.lineTo(x,this.y(i,x/this.w,now));g.stroke()}
    const hop=(s,k=1)=>Math.abs(Math.sin(t*2.6+s))*this.gap*k,m=ease(clamp((q-.2)/.5));
    if(this.mode==='melody'){
      this.note(.1+.4*m,3,now,TEAL,{name:'Khánh',tilt:Math.sin(q*40)*.06,flag:1});this.note(.62,1,now,GOLD,{name:'Hạ',tilt:Math.sin(t*1.5)*.05});
    }else if(this.mode==='harmony'){
      const x=.2+.45*m;this.note(x,3,now,TEAL,{up:hop(0,.9),tilt:Math.sin(t*2.6)*.09,flag:1});this.note(x+.02+this.gap*2.1/this.w,2,now,GOLD,{up:hop(.5,.9),tilt:-Math.sin(t*2.6)*.09,flag:1});
    }else if(this.mode==='symphony'){
      const n=this.w<700?3:6,L=[3,2,4,1,2,3,1,2,3,4,2,1];
      for(let j=0;j<n;j++){
        const u=(j+.5)/n-.035,d=Math.max(.045,this.gap*2.2/this.w),up=hop(j*.8,.55);
        const A=this.note(u,L[j*2],now,TEAL,{up}),B=this.note(u+d,L[j*2+1],now,GOLD,{up});
        const top=Math.min(A[1],B[1]);g.strokeStyle=this.ink;g.lineWidth=1.6;g.beginPath();g.moveTo(...A);g.lineTo(A[0],top);g.moveTo(...B);g.lineTo(B[0],top);g.stroke();
        g.lineWidth=this.gap*.2;g.beginPath();g.moveTo(A[0]-.8,top);g.lineTo(B[0]+.8,top);g.stroke();
      }
    }else if(this.mode==='sonority'){
      const f=clamp((q-.42)/.38);
      this.note(.42,3,now,TEAL,{flag:1,tilt:-.05});
      if(f<1)this.note(.42+this.gap*2.6/this.w+f*.16,2,now,GOLD,{al:1-f,up:f*this.gap*3.2,tilt:f*.5,flag:1});
    }else{
      this.note(.48,3,now,TEAL,{flag:1,tilt:Math.sin(t)*.03,name:'Khánh'});this.note(.48+this.gap*2.8/this.w,2,now,GOLD,{ghost:1,flag:1,name:'Hạ'});
    }
  }
  rain(now){
    const g=this.x;if(this.drops.length<26&&Math.random()<.35)this.drops.push({x:Math.random(),y:-20,v:4+Math.random()*3,s:Math.floor(Math.random()*5)});
    g.strokeStyle='#8fd8d6';g.lineWidth=1.4;g.beginPath();
    this.drops=this.drops.filter(d=>{d.y+=d.v;const s=this.top+d.s*this.gap;if(d.y>s){const k=this.str[d.s];if((now-k.t)>500)this.pluck(d.s,d.x,.2,true);return false}g.moveTo(d.x*this.w,d.y-13);g.lineTo(d.x*this.w,d.y);return true});g.stroke();
  }
}
const staffs=$$('.staff').map(c=>new Staff(c));

/* ---------- photo cut into strips that sway like strings ---------- */
const strips=$('.strips'),N=6;
strips.innerHTML=Array.from({length:N},(_,i)=>`<img src="img/symphony.avif" width="1200" height="1800" alt="" style="--t:${i/N*100}%;--b:${Math.max(0,100-(i+1)/N*100-.15)}%;--d:${i%2?10+i*3:-(3+i*.5)}vw">`).join('');
let was=-1;
strips.addEventListener('pointermove',e=>{const b=strips.getBoundingClientRect(),i=clamp(Math.floor((e.clientY-b.top)/b.height*N),0,N-1);if(i===was)return;was=i;const im=strips.children[i];im.classList.remove('w');void im.offsetWidth;im.classList.add('w');string('symphony',Math.min(i,4),.08)});
strips.addEventListener('pointerleave',()=>was=-1);

/* ---------- rain on the window ---------- */
const fog=$('#fog'),fx=fog.getContext('2d'),mist=new Image();let beads=[],ready=false,wipe=null;
fog.width=900;fog.height=600;
mist.onload=()=>{ready=true;fx.drawImage(mist,0,0,900,600);for(let i=0;i<260;i++)bead(Math.random()*900,Math.random()*600,1+Math.random()*2.4)};
mist.src='img/melody-mist.avif';
function bead(x,y,r){fx.save();fx.beginPath();fx.arc(x,y,r,0,7);fx.fillStyle='rgba(235,250,250,.5)';fx.fill();fx.restore()}
function cut(x0,y0,x1,y1,w){fx.save();fx.globalCompositeOperation='destination-out';fx.lineCap='round';fx.lineWidth=w;fx.beginPath();fx.moveTo(x0,y0);fx.lineTo(x1,y1);fx.stroke();fx.restore()}
fog.addEventListener('pointermove',e=>{const b=fog.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*900,y=(e.clientY-b.top)/b.height*600;if(wipe)cut(wipe[0],wipe[1],x,y,74);wipe=[x,y]});
fog.addEventListener('pointerleave',()=>wipe=null);
function drip(){
  if(!ready)return;
  if(beads.length<9&&Math.random()<.06)beads.push({x:Math.random()*900,y:-5,v:1.5+Math.random()*3,r:2+Math.random()*3});
  beads=beads.filter(b=>{const x=b.x+(Math.random()-.5)*1.6,y=b.y+b.v*(Math.random()<.12?.1:1);cut(b.x,b.y,x,y,b.r*2);b.x=x;b.y=y;return y<610});
}

/* ---------- cover rings start from the sun in the photo ---------- */
const hero=$('#hero'),poster=$('.poster'),rings=$('.rings');
function sun(){const a=hero.getBoundingClientRect(),b=poster.getBoundingClientRect();rings.style.left=b.left-a.left+b.width*.77+'px';rings.style.top=b.top-a.top+b.height*.635+'px'}
new ResizeObserver(sun).observe(hero);poster.addEventListener('load',sun);sun();

/* ---------- paper plane ---------- */
const trail=$('#trail'),plane=$('.plane'),len=trail.getTotalLength();
function fly(p){const a=trail.getPointAtLength(len*p),b=trail.getPointAtLength(Math.max(0,len*p-6)),c=trail.getPointAtLength(Math.min(len,len*p+6));plane.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(c.y-b.y,c.x-b.x)*180/Math.PI+20})`)}

/* ---------- flip book ----------
   Every slide fills an open spread. The turning sheet is drawn on a canvas, column by column, so that the paper bends. */
const ENG=[
  ['Echoes of Summer','Hạ is a name, and it is also the word for summer.'],
  ['Inspiration','“...the film made us realize how impermanent life is, and how much it means to have someone to share it with and to understand you.”','“We should do it!”','One Day (2024)'],
  ['The process','Hạ, on the left.','Khánh, on the right.'],
  ['To Build a Home','The Cinematic Orchestra, Patrick Watson','The song that the story is based on. The lyrics on this page are already in English.'],
  ['The meaning','All six photos of the story, side by side.'],
  ['Thank you for supporting','Vee Vo, Ryan Huynh and Noah Bui']
];
const book=$('#book'),eng=$('#eng'),last=ENG.length-1,src=i=>`url(img/slide-${i+1}.avif)`;
const pics=ENG.map((_,i)=>{const m=new Image();m.src=`img/slide-${i+1}.avif`;return m});
book.innerHTML='<div class="pg l"><i></i></div><div class="pg r"><i></i></div><canvas id="leaf" aria-hidden="true"></canvas>';
const [pl,pr,leaf]=book.children,lx=leaf.getContext('2d');
let at=0,W=0,dp=1,flip=null; // flip: {n, p, goal, drag}
function lay(){
  W=book.clientWidth;dp=Math.min(devicePixelRatio||1,2);book.style.setProperty('--w',W+'px');
  leaf.width=Math.round(W*1.4*dp);leaf.height=Math.round(W*9/16*1.6*dp);if(flip)bend(flip.p);
}
function say(i,quiet){
  const [t,...p]=ENG[i],h=document.createElement('h3');h.textContent=t;
  eng.replaceChildren(h,...p.map(x=>{const e=document.createElement('p');e.textContent=x;return e}));
  if(!quiet){eng.classList.remove('sw');void eng.offsetWidth;eng.classList.add('sw')}
  $('#count').textContent=`${i+1} of ${last+1}`;$('#prev').disabled=i===0;$('#next').disabled=i===last;
}
function rest(){leaf.style.visibility='hidden';pl.style.backgroundImage=pr.style.backgroundImage=src(at);pl.style.setProperty('--sh',0);pr.style.setProperty('--sh',0)}
// the sheet between slide n and slide n+1; p is 0 when it lies on the right, 1 when it lies on the left
function sheet(n){pl.style.backgroundImage=src(n);pr.style.backgroundImage=src(n+1);leaf.style.visibility='visible'}
function bend(p){
  const c=Math.sin(Math.PI*p),B=62*c,K=48,half=W/2*dp,far=W*2.4*dp,cx=leaf.width/2,cy=leaf.height/2,tall=W*9/16*dp;
  const A=pics[flip.n],Z=pics[flip.n+1],pt=[];let x=0,z=0;
  for(let k=0;k<=K;k++){
    const a=(-180*p+B/2-B*k/K)*Math.PI/180,s=far/(far-z);
    pt.push({u:k/K,x:cx+x*s,s,z,up:Math.abs(Math.sin(a))});x+=Math.cos(a)*half/K;z-=Math.sin(a)*half/K;
  }
  lx.clearRect(0,0,leaf.width,leaf.height);
  pt.slice(1).map((e,k)=>[pt[k],e]).sort((a,b)=>a[0].z-b[0].z).forEach(([a,b])=>{
    const front=b.x>=a.x,im=front?A:Z;if(!im.complete||!im.naturalWidth)return;
    const lo=Math.floor(Math.min(a.x,b.x)),hi=Math.ceil(Math.max(a.x,b.x)),iw=im.naturalWidth,ih=im.naturalHeight,d=b.x-a.x||1;
    for(let q=lo;q<hi;q++){
      const t=clamp((q+.5-a.x)/d),u=a.u+(b.u-a.u)*t,h=tall*(a.s+(b.s-a.s)*t),y=cy-h/2;
      lx.globalAlpha=1;lx.drawImage(im,clamp(front?iw/2*(1+u):iw/2*(1-u),0,iw-1),0,1,ih,q,y,1,h);
      const dark=(front?.42:.24)*(a.up+(b.up-a.up)*t)+.3*Math.max(0,1-u/.1);
      lx.globalAlpha=Math.min(.6,dark);lx.fillStyle='#000';lx.fillRect(q,y,1,h);
    }
  });
  lx.globalAlpha=1;
  pr.style.setProperty('--sh',.42*(1-p)*c);pl.style.setProperty('--sh',.42*p*c);
}
function start(dir,drag){ // dir 1 turns forward, -1 turns back
  if(flip||at+dir<0||at+dir>last)return false;
  const n=dir>0?at:at-1;flip={n,p:dir>0?0:1,goal:dir>0?1:0,drag};sheet(n);bend(flip.p);
  if(on&&ac)noise(ac.currentTime,.38,.09,2600);if(!drag)run2();return true;
}
function run2(){
  const f=flip,a=f.p,t0=performance.now(),D=calm?1:Math.max(260,950*Math.abs(f.goal-a));f.drag=false;
  const to=f.n+f.goal;if(to!==at){at=to;say(at)}
  (function step(t){const u=clamp((t-t0)/D),e=u<.5?2*u*u:1-(2-2*u)**2/2;f.p=a+(f.goal-a)*e;bend(f.p);if(u<1)requestAnimationFrame(step);else{flip=null;rest()}})(t0);
}
let grab=null;
const px=e=>{const b=book.getBoundingClientRect();return(e.clientX-b.left)/b.width};
book.addEventListener('pointerdown',e=>{if(flip||e.button)return;grab={x:px(e),dir:px(e)>.5?1:-1,moved:false};book.setPointerCapture(e.pointerId)});
book.addEventListener('pointermove',e=>{
  if(!grab)return;const x=px(e);
  if(!grab.moved){if(Math.abs(x-grab.x)<.012)return;grab.moved=true;if((x-grab.x)*grab.dir>0||!start(grab.dir,true)){grab=null;return}}
  flip.p=grab.dir>0?clamp((grab.x-x)/(grab.x*2-1+.02)):1-clamp((x-grab.x)/(1.02-grab.x*2));bend(flip.p);
});
function drop(e){
  if(!grab)return;const g=grab;grab=null;
  if(!g.moved){if(e.type==='pointerup')start(g.dir);return}
  flip.goal=g.dir>0?(flip.p>.3?1:0):(flip.p<.7?0:1);run2();
}
book.addEventListener('pointerup',drop);book.addEventListener('pointercancel',drop);
book.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();start(d)}});
$('#prev').addEventListener('click',()=>start(-1));$('#next').addEventListener('click',()=>start(1));
new ResizeObserver(lay).observe(book);lay();rest();say(0,true);

/* ---------- one loop ---------- */
const run=$('.run'),meet=$('.meet'),echo=$('.echo'),hug=$('.hug'),fl=$('.fly');
const near=el=>{const b=el.getBoundingClientRect();return b.bottom>-80&&b.top<innerHeight+80};
function frame(now){
  staffs.forEach(s=>{if(near(s.c)){if(!s.seen&&rise(s.c,.75,.7)===1){s.seen=true;[0,1,2,3,4].forEach(i=>setTimeout(()=>s.pluck(i,.3+i*.1,.8),i*80))}s.draw(now)}});
  if(near(run)){const f=1-clamp((rise(run,.1,-.75)-.1)/.75);fog.style.setProperty('--f',f.toFixed(3));fog.style.pointerEvents=f<.05?'none':'';if(f>0)drip()}
  if(near(meet.parentNode))meet.style.setProperty('--m',(1-ease(rise(meet.parentNode,.95,.15))).toFixed(3));
  if(near(strips.parentNode))strips.style.setProperty('--m',(1-ease(rise(strips.parentNode,.95,.15))).toFixed(3));
  if(near(echo.parentNode))echo.style.setProperty('--e',rise(echo.parentNode,.3,-.45).toFixed(3));
  if(near(hug.parentNode))hug.style.setProperty('--l',rise(hug.parentNode,.6,-.4).toFixed(3));
  if(near(fl))fly(ease(rise(fl,.95,.12)));
  requestAnimationFrame(frame);
}
if(calm){fly(1);staffs.forEach(s=>addEventListener('scroll',()=>s.draw(0),{passive:true}))}else requestAnimationFrame(frame);
document.fonts?.ready.then(()=>staffs.forEach(s=>s.w&&s.draw(performance.now())));
}
