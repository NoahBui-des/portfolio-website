{
const $=(s,r=document)=>r.querySelector(s),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* the guess */
const trio=$('#trio');trio.onclick=()=>trio.classList.toggle('on');
trio.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&trio.classList.add('on'));
trio.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&trio.classList.remove('on'));
trio.addEventListener('click',e=>{if(e.detail&&matchMedia('(hover:hover)').matches)trio.classList.add('on')});

/* the TV */
const URL_='https://www.youtube.com/watch?v=3GuWkPTputo',still=$('#still'),snow=$('#snow'),sx=snow.getContext('2d'),knob=$('#knob');
let ch=0,rot=0,busy=0;
const time=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const noise=()=>{const d=sx.createImageData(160,90);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}sx.putImageData(d,0,0)};
const tune=(d,first)=>{ch=(ch+d+SCENES.length)%SCENES.length;const s=SCENES[ch],u=`${URL_}&t=${s.s}s`,id=++busy;rot+=d*360/SCENES.length;knob.style.transform=`rotate(${rot}deg)`;
  $('#num').textContent=ch+1;$('#scr').href=u;$('#scr').setAttribute('aria-label',`Watch this scene on YouTube: ${s.n}`);
  $('#cap').innerHTML=`<h3>${esc(s.n)}</h3><p class="q">${esc(s.q)}</p><a href="${u}" target="_blank" rel="noopener">Watch from ${time(s.s)}</a>`;
  const im=new Image();im.src=`img/f-${s.f}.avif`;const show=()=>{if(id!==busy)return;still.src=im.src;still.alt=s.a;snow.style.visibility='hidden'};
  if(first||calm)return im.decode().then(show,show);
  snow.style.visibility='visible';const t0=performance.now();let ok=false;im.decode().then(()=>ok=true,()=>ok=true);
  const run=t=>{if(id!==busy)return;noise();if(t-t0>300&&ok)show();else requestAnimationFrame(run)};requestAnimationFrame(run)};
knob.onclick=$('#chn').onclick=()=>tune(1);$('#chp').onclick=()=>tune(-1);tune(0,true);
$('#tv').addEventListener('keydown',e=>{if(e.key==='ArrowRight')tune(1);if(e.key==='ArrowLeft')tune(-1)});

/* the iced coffee: it leaves a ring where it stood */
const top_=$('#top'),cup=$('#cup'),rings=$('#rings');
const ring=(x,y)=>{const i=document.createElement('i');i.style.cssText=`left:${x}px;top:${y}px;--a:${Math.random()*360|0}deg`;rings.append(i);if(rings.children.length>40)rings.firstChild.remove()};
const spot=()=>({x:cup.offsetLeft+cup.offsetWidth/2,y:cup.offsetTop+cup.offsetHeight/2});
const at=(x,y)=>{const r=cup.offsetWidth/2;cup.style.left=clamp(x,r,top_.clientWidth-r)+'px';cup.style.top=clamp(y,r+14,top_.clientHeight-r)+'px'};
let hold=null;
cup.addEventListener('pointerdown',e=>{if(e.button)return;const p=spot();ring(p.x,p.y);hold={dx:p.x-e.clientX,dy:p.y-e.clientY,moved:false};cup.setPointerCapture(e.pointerId);cup.classList.add('up')});
cup.addEventListener('pointermove',e=>{if(!hold)return;hold.moved=true;at(e.clientX+hold.dx,e.clientY+hold.dy)});
const down=()=>{if(!hold)return;hold=null;cup.classList.remove('up')};cup.addEventListener('pointerup',down);cup.addEventListener('pointercancel',down);
cup.addEventListener('click',e=>{e.stopPropagation();if(e.detail)return;const p=spot();ring(p.x,p.y);at(top_.clientWidth*(.55+Math.random()*.4),120+Math.random()*140)});
top_.addEventListener('click',e=>{if(e.target.closest('article,button'))return;const p=spot(),r=top_.getBoundingClientRect();ring(p.x,p.y);at(e.clientX-r.left,e.clientY-r.top)});
{const w=top_.clientWidth;[[.7,.035],[.965,.3],[.03,.93],[.6,.94]].forEach(([x,y])=>{ring(0,0);const i=rings.lastChild;i.style.left=x*100+'%';i.style.top=y*100+'%'})}

/* the book: 0 is the closed cover, 1 to 17 are the slides, 18 is the closed back */
const N=SLIDES.length,END=N+1,bk=$('#bk'),stage=$('.stage',bk),slide=$('.slide',bk),HL=$('.half.L',bk),HR=$('.half.R',bk),cv=$('canvas',bk),cx=cv.getContext('2d'),gut=$('.gut',bk),EL=$('.el',bk),ER=$('.er',bk),pv=$('.prev',bk),nx=$('.next',bk),zoom=$('#zoom'),cnt=$('#cnt'),seek=$('#seek'),en=$('#en');
en.innerHTML=[{h:'Open the book',t:['Press the arrow, drag a page or use the arrow keys.']},...SLIDES,{h:'The end',t:['Thank you for sitting down with us.']}].map(s=>`<div><h3>${esc(s.h)}</h3>${s.t.map(p=>`<p>${esc(p)}</p>`).join('')}${s.l?`<ul>${s.l.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}${s.e?`<p>${esc(s.e)}</p>`:''}${s.d?`<p class="d">${esc(s.d)}</p>`:''}</div>`).join('');
const pics={},src=p=>p===0?'img/front.avif':p===END?'img/back.avif':`img/s${p}.avif`;
const load=p=>{if(p<0||p>END)return null;if(!pics[p]){const i=new Image();i.src=src(p);pics[p]={i,ok:i.decode().catch(()=>{})}}return pics[p]};
const put=(h,p,s)=>{const none=(p===0&&!s)||(p===END&&s),im=$('img',h);h.style.visibility=none?'hidden':'visible';if(none)return;h.classList.toggle('one',p===0||p===END);const u=src(p);if(im.getAttribute('src')!==u)im.src=u};
const tex=(p,s)=>{const one=p===0||p===END,i=pics[p].i,w=i.naturalWidth,h=i.naturalHeight;return{i,x:one||!s?0:w/2,w:one?w:w/2,h}};
const shift=p=>p===0?-25:p===END?25:0;
let pos=0,turn=null,want=null,touched=false;
const words=p=>{[...en.children].forEach((d,i)=>d.classList.toggle('on',i===p));seek.value=p;cnt.textContent=p>0&&p<END?`${p} / ${N}`:`${N} slides`};
const pile=p=>{EL.style.cssText=p===0?'visibility:hidden':`width:calc(50% + ${.15+p*.05}%)`;ER.style.cssText=p===END?'visibility:hidden':`width:calc(50% + ${.15+(END-p)*.05}%)`};
const rest=()=>{put(HL,pos,0);put(HR,pos,1);cv.style.visibility='hidden';gut.style.visibility=pos===0||pos===END?'hidden':'visible';slide.style.transform=`translateX(${shift(pos)}%)`;pile(pos);words(pos);pv.disabled=pos===0;nx.disabled=pos===END;zoom.hidden=pos===0||pos===END;for(const d of[0,1,-1,2])load(pos+d)};
/* one bending sheet, drawn in narrow upright strips; t runs from 0 (lying right) to 1 (lying left) */
const draw=()=>{const{front,back,t}=turn,W=slide.offsetWidth,H=slide.offsetHeight,dpr=Math.min(2,devicePixelRatio||1),cw=Math.round(W*1.2*dpr),c_=Math.round(H*1.4*dpr);
  if(cv.width!==cw||cv.height!==c_){cv.width=cw;cv.height=c_}
  cx.setTransform(dpr,0,0,dpr,W*.6*dpr,c_/2);cx.clearRect(-W,-H,W*2,H*2);
  const w=W/2,n=Math.ceil(w/5),ds=w/n,lift=Math.sin(Math.PI*t),D=W*2.4,pts=[[0,1,0]];let x=0,z=0;
  for(let i=0;i<n;i++){const s=(i+.5)/n,a=clamp(Math.PI*t+1.25*lift*(s-.42),0,Math.PI);x+=Math.cos(a)*ds;z+=Math.sin(a)*ds;const k=D/(D-z);pts.push([x*k,k,a,z])}
  const ex=pts[n][0],sh=(to,al)=>{const g=cx.createLinearGradient(0,0,to,0);g.addColorStop(0,`rgba(40,20,10,${al})`);g.addColorStop(1,'rgba(40,20,10,0)');cx.fillStyle=g;cx.fillRect(Math.min(0,to),-H/2,Math.abs(to),H)};
  if(turn.under)sh(clamp(ex+w*.35*lift,w*.12,w),.26*lift);if(turn.over)sh(clamp(ex-w*.35*lift,-w,-w*.12),.2*lift);
  const F=tex(...front),B=tex(...back),order=[...Array(n).keys()].sort((p,q)=>(pts[p+1][3]||0)-(pts[q+1][3]||0));
  for(const i of order){const[x0,k0]=pts[i],[x1,k1,a]=pts[i+1],f=x1>=x0,T=f?F:B,sw=T.w/n,sx=f?T.x+i*sw:T.x+T.w-(i+1)*sw,k=(k0+k1)/2,px=v=>Math.round(v*dpr)/dpr,l=px(Math.min(x0,x1)),ww=px(Math.max(x0,x1))-l;
    if(ww<=0)continue;cx.drawImage(T.i,sx,0,sw,T.h,l,-H/2*k,ww,H*k);
    const c=Math.cos(a),dark=f?.3*(1-c):.2*(1+c);cx.fillStyle=`rgba(60,35,20,${clamp(dark,0,.34)})`;cx.fillRect(l,-H/2*k,ww,H*k)}
  cx.strokeStyle='#1d1410';cx.lineWidth=1;cx.beginPath();pts.forEach(([X,k],i)=>i?cx.lineTo(X,-H/2*k):cx.moveTo(X,-H/2*k));for(let i=n;i>=0;i--)cx.lineTo(pts[i][0],H/2*pts[i][1]);cx.stroke();
  const m=turn.fwd?t:1-t,e=m*m*(3-2*m);slide.style.transform=`translateX(${shift(turn.a)+(shift(turn.b)-shift(turn.a))*e}%)`};
/* the sound of a page: paper noise that sweeps up, then a soft slap as it lands; made here, no audio file */
let ac=null,mute=false,rust=null;try{mute=localStorage.getItem('pageSound')==='off'}catch{}
const snd=$('#snd'),label=()=>snd.setAttribute('aria-pressed',!mute);label();
const wakeAudio=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A()}if(ac.state==='suspended')ac.resume().catch(()=>{})};
for(const t of['pointerdown','pointerup','keydown'])addEventListener(t,wakeAudio,true);
const paper=(c,t,v=1)=>{if(!rust){rust=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=rust.getChannelData(0);let g=1;for(let i=0;i<d.length;i++){if(i%90===0)g=.35+Math.random()**2*1.3;d[i]=(Math.random()*2-1)*g}}
  const part=(at,len,f0,f1,q,peak,rise)=>{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=rust;s.playbackRate.value=.9+Math.random()*.2;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(f1,at+len);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(peak*v,at+len*rise);g.gain.exponentialRampToValueAtTime(.0001,at+len);s.connect(f).connect(g).connect(c.destination);s.start(at,Math.random()*.3,len)};
  part(t,.5,900,3800,.7,.5,.55);part(t+.05,.3,4200,6500,.9,.16,.4);part(t+.46,.16,1100,320,.8,.55,.1)};
window.paperSound=paper;
const rustle=()=>{if(mute||!ac||ac.state==='closed')return;if(ac.state==='running')paper(ac,ac.currentTime+.01);else if(touched)ac.resume().then(()=>paper(ac,ac.currentTime+.01),()=>{})};
snd.onclick=()=>{mute=!mute;label();try{localStorage.setItem('pageSound',mute?'off':'on')}catch{}if(!mute){wakeAudio();touched=true;rustle()}};
const begin=async b=>{rustle();const a=pos,fwd=b>a,T={a,b,fwd,t:fwd?0:1,front:fwd?[a,1]:[b,1],back:fwd?[b,0]:[a,0]};turn=T;
  load(a);load(b);await Promise.all([pics[a].ok,pics[b].ok]);if(turn!==T)return T;
  T.over=fwd?a!==0:b!==0;T.under=fwd?b!==END:a!==END;T.ready=true;draw();cv.style.visibility='visible';fwd?put(HR,b,1):put(HL,b,0);
  gut.style.visibility=a===0||a===END||b===0||b===END?'hidden':'visible';if(a===0||b===0)EL.style.visibility='hidden';if(a===END||b===END)ER.style.visibility='hidden';return T};
const land=(ok,ms)=>{const T=turn,from=T.t,to=ok===T.fwd?1:0,dur=calm?1:(ms||900)*Math.max(.35,Math.abs(to-from)),t0=performance.now(),eased=from===0||from===1;if(ok)words(T.b);
  const step=now=>{if(turn!==T)return;const q=clamp((now-t0)/dur),e=eased?(q<.5?4*q*q*q:1-(2-2*q)**3/2):1-(1-q)**3;T.t=from+(to-from)*e;if(q<1){draw();requestAnimationFrame(step)}else{if(ok)pos=T.b;turn=null;rest();if(ok&&SLIDES[pos-1])$('#live').textContent=`Slide ${pos} of ${N}: ${SLIDES[pos-1].h}`;
    if(want!==null&&want!==pos){const w=want;want=null;go(w,600)}else want=null}};requestAnimationFrame(step)};
const go=async(b,ms)=>{b=clamp(b,0,END);if(turn){want=b;return}if(b===pos)return;const T=await begin(b);if(turn===T)land(true,ms)};
const step=d=>{touched=true;go((want??(turn?turn.b:pos))+d)};
pv.onclick=()=>step(-1);nx.onclick=()=>step(1);seek.onchange=()=>{touched=true;go(+seek.value)};seek.oninput=()=>{const p=+seek.value;cnt.textContent=p>0&&p<END?`${p} / ${N}`:`${N} slides`};
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);else if(e.key==='Enter'&&SLIDES[pos-1])open_(pos)});
addEventListener('keydown',e=>{if(document.activeElement!==document.body||$('#big').open)return;const r=stage.getBoundingClientRect();if(r.top>innerHeight*.6||r.bottom<innerHeight*.3)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let drag=null;
stage.addEventListener('pointerdown',e=>{if(e.button||turn)return;touched=true;const r=stage.getBoundingClientRect();drag={x:e.clientX,w:r.width,fwd:pos===0?true:pos===END?false:e.clientX>r.left+r.width/2,moved:false,id:e.pointerId}});
stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;
  if(!drag.moved){if(Math.abs(dx)<7)return;drag.moved=true;const fwd=dx<0,b=pos+(fwd?1:-1);if(b<0||b>END){drag=null;return}drag.fwd=fwd;try{stage.setPointerCapture(e.pointerId)}catch{}begin(b)}
  drag.last=dx;if(turn&&turn.ready){const q=clamp((drag.fwd?-dx:dx)/(drag.w*.85));turn.t=drag.fwd?q:1-q;draw()}});
const drop=async e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(!d.moved){if(e.type==='pointerup')step(d.fwd?1:-1);return}
  const T=turn;if(!T)return;while(turn===T&&!T.ready)await new Promise(r=>setTimeout(r,16));if(turn===T)land(e.type==='pointerup'&&(d.fwd?-d.last:d.last)>d.w*.09,700)};
stage.addEventListener('pointerup',drop);stage.addEventListener('pointercancel',drop);
rest();
const bo=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;bo.disconnect();setTimeout(()=>{if(!touched&&pos===0)go(1,1300)},900)},{threshold:.6});bo.observe(stage);

/* enlarged slides */
const dlg=$('#big'),im=$('img',dlg);let shown=0;
const open_=p=>{shown=p;im.src=src(p);im.alt=`Slide ${p}: ${SLIDES[p-1].h}`;$('.prev',dlg).disabled=p===1;$('.next',dlg).disabled=p===N;if(!dlg.open)dlg.showModal()};
const flip=d=>{const p=clamp(shown+d,1,N);if(p!==shown)open_(p)};
zoom.onclick=()=>open_(pos);$('.prev',dlg).onclick=()=>flip(-1);$('.next',dlg).onclick=()=>flip(1);$('.x',dlg).onclick=()=>dlg.close();
$('.v',dlg).onclick=e=>{if(e.target!==im)dlg.close()};
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1)});
dlg.addEventListener('close',()=>{if(shown!==pos)go(shown)});
}
