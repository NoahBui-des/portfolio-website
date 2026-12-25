{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,vis=e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
/* numbers used to stagger the loops */
[['.em','path'],['.words,.g[data-c] svg','.cl'],['.g[data-c] svg','.cf'],['.pot svg','.hd'],['.water svg','path'],['.arc svg','path'],['.faces svg','.fc']].forEach(([p,c])=>$$(p).forEach(e=>$$(c,e).forEach((x,i)=>x.style.setProperty('--n',i))));

/* entrances; what grows from the ground waits for the whole group, because it is flat until then */
const held=new Map();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);(held.get(e.target)||[e.target]).forEach(x=>x.classList.add(x.matches('.arc,.faces')?'go':'in'))}),{rootMargin:'0px 0px -12% 0px',threshold:.05});
$$('[data-a],[data-c],.arc,.faces,.arw').forEach(e=>{if(calm)return e.classList.add('in','go');if(e.matches('.up')){const g=e.closest('.g');held.set(g,[e]);io.observe(g)}else io.observe(e)});

/* things on strings swing when the page is scrolled */
if(!calm){
  const sw=$$('.sw').map((el,i)=>({el,a:0,v:0,m:.7+(i%4)*.18}));let ly=scrollY,lt=0;
  const tick=t=>{const dt=Math.min(.034,(t-lt)/1000||.016);lt=t;const dy=scrollY-ly;ly=scrollY;
    sw.forEach((s,i)=>{s.v+=clamp(dy,-60,60)*.34*s.m*(i%2?1:-1);s.v+=(-46*s.a-2.1*s.v)*dt;s.a=clamp(s.a+s.v*dt,-7,7);
      const idle=Math.sin(t/1300+i*1.7)*.55,r=s.a+idle;if(vis(s.el))s.el.style.rotate=r.toFixed(3)+'deg'});requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  /* pointer: the key visual tilts, the team photo opens in layers, her eyes follow */
  const kv=$('.tilt'),team=$('.team'),girl=$('.girl svg'),pups=$$('.pup path').map((el,i)=>({el,rest:i?[334.25,127.05]:[338.75,126.95],eye:i?[334.9,126.75]:[339.6,126.7]}));
  addEventListener('pointermove',e=>{
    let r=kv.getBoundingClientRect();if(vis(kv)){const x=clamp((e.clientX-r.left)/r.width,-.5,1.5)-.5,y=clamp((e.clientY-r.top)/r.height,-.5,1.5)-.5;kv.style.transform=`perspective(1100px) rotateY(${x*7}deg) rotateX(${-y*6}deg)`}
    if(vis(team)){r=team.getBoundingClientRect();team.style.setProperty('--px',clamp((e.clientX-r.left)/r.width*2-1,-1,1).toFixed(2));team.style.setProperty('--py',clamp((e.clientY-r.top)/r.height*2-1,-1,1).toFixed(2))}
    if(vis(girl)){r=girl.getBoundingClientRect();const dx=e.clientX-(r.left+r.width*.5),dy=e.clientY-(r.top+r.height*.2),d=Math.hypot(dx,dy)||1,q=Math.min(1,d/200);pups.forEach(p=>p.el.style.transform=`translate(${p.eye[0]+dx/d*q*.95-p.rest[0]}px,${p.eye[1]+dy/d*q*.7-p.rest[1]}px)`)}
  },{passive:true});
}

/* a magnifying glass over the portrait wall */
const wg=$('.wal'),wp=$('.wal [data-big]'),lens=$('.lens');
wp.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=wp.getBoundingClientRect(),g=wg.getBoundingClientRect(),z=2.1,x=e.clientX-r.left,y=e.clientY-r.top,L=lens.offsetWidth/2;
  lens.style.cssText=`left:${e.clientX-g.left}px;top:${e.clientY-g.top}px;background-size:${r.width*z}px ${r.height*z}px;background-position:${L-x*z}px ${L-y*z}px`;lens.classList.add('on')});
wp.addEventListener('pointerleave',()=>lens.classList.remove('on'));

/* ---------- the book: 0 is the closed cover, 1 to 12 are the stories, 13 is the closed back ---------- */
const N=STORIES.length,END=N+1,bk=$('#bk'),stage=$('.stage',bk),slide=$('.slide',bk),HL=$('.half.L',bk),HR=$('.half.R',bk),cv=$('canvas',bk),cx=cv.getContext('2d'),tag=$('.tag',bk),gut=$('.gut',bk),EL=$('.el',bk),ER=$('.er',bk);
const pv=$('.prev',bk),nx=$('.next',bk),zoom=$('#zoom'),cnt=$('#cnt'),flowers=$$('.idx button',bk);
const pics={},src=p=>p===0?'img/front.webp':p===END?'img/back.webp':`img/st${p-1}.webp`;
const load=p=>{if(p<0||p>END)return null;if(!pics[p]){const i=new Image();i.src=src(p);pics[p]={i,ok:i.decode().catch(()=>{})}}return pics[p]};
const near=p=>{for(const d of[0,1,-1,2])load(p+d);for(const d of[0,1])if(p+d>0&&p+d<=N)new Image().src=`img/t${p+d-1}.webp`};
/* one side of the open book: s is 0 for the left page, 1 for the right page */
const put=(h,p,s)=>{const none=(p===0&&!s)||(p===END&&s),im=$('img',h);h.style.visibility=none?'hidden':'visible';if(none)return;h.classList.toggle('one',p===0||p===END);const u=src(p);if(im.getAttribute('src')!==u)im.src=u};
const tex=(p,s)=>{const one=p===0||p===END,i=pics[p].i,w=i.naturalWidth,h=i.naturalHeight;return{i,x:one||!s?0:w/2,w:one?w:w/2,h}};
const shift=p=>p===0?-25:p===END?25:0;
let pos=0,turn=null,want=null,touched=false;
const pile=p=>{EL.style.cssText=p===0?'visibility:hidden':`width:calc(50% + ${.15+p*.07}%)`;ER.style.cssText=p===END?'visibility:hidden':`width:calc(50% + ${.15+(END-p)*.07}%)`};
const placeTag=p=>{const s=STORIES[p-1];if(!s){tag.classList.add('off');return}const H=991/1406*100;tag.src=`img/t${p-1}.webp`;tag.style.left=s.b[0]+'%';tag.style.top=s.b[1]/H*100+'%';tag.style.width=s.b[2]+'%';tag.classList.remove('off')};
const label=()=>{const s=STORIES[pos-1];pv.disabled=pos===0;nx.disabled=pos===END;cnt.textContent=s?`${pos} / ${N}`:`${N} stories`;zoom.hidden=!s;flowers.forEach((b,i)=>{b.classList.toggle('on',i===pos-1);b.setAttribute('aria-current',i===pos-1)})};
const rest=()=>{put(HL,pos,0);put(HR,pos,1);cv.style.visibility='hidden';gut.style.visibility=pos===0||pos===END?'hidden':'visible';slide.style.transform=`translateX(${shift(pos)}%)`;pile(pos);placeTag(pos);label();near(pos)};

/* draw one bending sheet, sliced into narrow upright strips; t runs from 0 (lying right) to 1 (lying left) */
const draw=()=>{const {front,back,t}=turn,W=slide.offsetWidth,H=slide.offsetHeight,dpr=Math.min(2,devicePixelRatio||1),cw=Math.round(W*1.2*dpr),ch=Math.round(H*1.4*dpr);
  if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
  cx.setTransform(dpr,0,0,dpr,W*.6*dpr,ch/2);cx.clearRect(-W,-H,W*2,H*2);
  const w=W/2,n=Math.ceil(w/5),ds=w/n,lift=Math.sin(Math.PI*t),D=W*2.4,pts=[[0,1,0]];let x=0,z=0;
  for(let i=0;i<n;i++){const s=(i+.5)/n,a=clamp(Math.PI*t+1.25*lift*(s-.42),0,Math.PI);x+=Math.cos(a)*ds;z+=Math.sin(a)*ds;const k=D/(D-z);pts.push([x*k,k,a,z])}
  /* soft shadow the sheet throws on the pages below */
  const ex=pts[n][0],sh=(to,al)=>{const g=cx.createLinearGradient(0,0,to,0);g.addColorStop(0,`rgba(35,31,32,${al})`);g.addColorStop(1,'rgba(35,31,32,0)');cx.fillStyle=g;cx.fillRect(Math.min(0,to),-H/2,Math.abs(to),H)};
  if(turn.under)sh(clamp(ex+w*.35*lift,w*.12,w),.26*lift);if(turn.over)sh(clamp(ex-w*.35*lift,-w,-w*.12),.2*lift);
  const F=tex(...front),B=tex(...back),order=[...Array(n).keys()].sort((p,q)=>(pts[p+1][3]||0)-(pts[q+1][3]||0));
  for(const i of order){const [x0,k0]=pts[i],[x1,k1,a]=pts[i+1],f=x1>=x0,T=f?F:B,sw=T.w/n,sx=f?T.x+i*sw:T.x+T.w-(i+1)*sw,k=(k0+k1)/2,px=v=>Math.round(v*dpr)/dpr,l=px(Math.min(x0,x1)),ww=px(Math.max(x0,x1))-l;
    if(ww<=0)continue;cx.drawImage(T.i,sx,0,sw,T.h,l,-H/2*k,ww,H*k);
    const c=Math.cos(a),dark=f?.30*(1-c):.20*(1+c);cx.fillStyle=`rgba(60,40,45,${clamp(dark,0,.34)})`;cx.fillRect(l,-H/2*k,ww,H*k)}
  cx.strokeStyle='#231f20';cx.lineWidth=1.2;cx.beginPath();pts.forEach(([X,k],i)=>i?cx.lineTo(X,-H/2*k):cx.moveTo(X,-H/2*k));for(let i=n;i>=0;i--)cx.lineTo(pts[i][0],H/2*pts[i][1]);cx.stroke();
  const m=turn.fwd?t:1-t,e=m*m*(3-2*m);slide.style.transform=`translateX(${shift(turn.a)+(shift(turn.b)-shift(turn.a))*e}%)`};
const begin=async b=>{const a=pos,fwd=b>a,T={a,b,fwd,t:fwd?0:1,front:fwd?[a,1]:[b,1],back:fwd?[b,0]:[a,0],raf:0};turn=T;tag.classList.add('off');bk.classList.remove('hint');
  load(a);load(b);await Promise.all([pics[a].ok,pics[b].ok]);if(turn!==T)return T;
  T.over=fwd?a!==0:b!==0;T.under=fwd?b!==END:a!==END;
  T.ready=true;draw();cv.style.visibility='visible';fwd?put(HR,b,1):put(HL,b,0);
  gut.style.visibility=a===0||a===END||b===0||b===END?'hidden':'visible';if(a===0||b===0)EL.style.visibility='hidden';if(a===END||b===END)ER.style.visibility='hidden';return T};
/* let the sheet fall to one side: ok means the turn is finished, otherwise it falls back */
const land=(ok,ms)=>{const T=turn,from=T.t,to=ok===T.fwd?1:0,dur=calm?1:(ms||950)*Math.max(.35,Math.abs(to-from)),t0=performance.now(),eased=from===0||from===1;
  const step=now=>{if(turn!==T)return;const q=clamp((now-t0)/dur),e=eased?(q<.5?4*q*q*q:1-(2-2*q)**3/2):1-(1-q)**3;T.t=from+(to-from)*e;if(q<1){draw();requestAnimationFrame(step)}else{if(ok)pos=T.b;turn=null;rest();if(ok&&STORIES[pos-1])$('#say').textContent=`Story ${pos} of ${N}: ${STORIES[pos-1].n}${STORIES[pos-1].w?', '+STORIES[pos-1].w:''}`;
    if(want!==null&&want!==pos){const w=want;want=null;go(w,600)}else want=null}};requestAnimationFrame(step)};
const go=async(b,ms)=>{b=clamp(b,0,END);if(turn){want=b;return}if(b===pos)return;const T=await begin(b);if(turn===T)land(true,ms)};
const step=d=>{touched=true;const base=want??(turn?turn.b:pos);go(base+d)};
pv.onclick=()=>step(-1);nx.onclick=()=>step(1);flowers.forEach(b=>b.onclick=()=>{touched=true;go(+b.dataset.go)});
bk.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);else if(e.key==='Enter'&&e.target===stage&&STORIES[pos-1])openStory(pos)});
addEventListener('keydown',e=>{if(document.activeElement!==document.body||$('#big').open)return;const r=stage.getBoundingClientRect();if(r.top>innerHeight*.6||r.bottom<innerHeight*.4)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
/* take a page by hand: drag it over, or just tap the side you want to turn */
let drag=null;
stage.addEventListener('pointerdown',e=>{if(e.button||turn)return;touched=true;const r=stage.getBoundingClientRect(),fwd=pos===0?true:pos===END?false:e.clientX>r.left+r.width/2;drag={x:e.clientX,w:r.width,fwd,moved:false,id:e.pointerId}});
stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;
  if(!drag.moved){if(Math.abs(dx)<7)return;drag.moved=true;const fwd=dx<0,b=pos+(fwd?1:-1);if(b<0||b>END){drag=null;return}drag.fwd=fwd;try{stage.setPointerCapture(e.pointerId)}catch{}begin(b)}
  drag.last=dx;if(turn&&turn.ready){const q=clamp(Math.abs(dx)*Math.sign(drag.fwd?-dx:dx)/(drag.w*.85),0,1);turn.t=drag.fwd?q:1-q;draw()}});
const drop=async e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(!d.moved){if(e.type==='pointerup')step(d.fwd?1:-1);return}
  const T=turn;if(!T)return;while(turn===T&&!T.ready)await new Promise(r=>setTimeout(r,16));if(turn===T)land(e.type==='pointerup'&&(d.fwd?-d.last:d.last)>d.w*.09,700)};
stage.addEventListener('pointerup',drop);stage.addEventListener('pointercancel',drop);
rest();bk.classList.add('hint');
/* the closed book opens itself the first time it is seen */
const bo=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;bo.disconnect();setTimeout(()=>{if(!touched&&pos===0)go(1,1300)},900)},{threshold:.6});bo.observe(stage);

/* press a picture or a story to enlarge it */
const dlg=$('#big'),view=$('.v',dlg),fr=$('.fr',dlg),im=$('.m',dlg),tg=$('.tg',dlg);let shown=0;
const openStory=p=>{shown=p;const s=STORIES[p-1],H=991/1406*100;dlg.classList.add('story');im.src=src(p);im.alt=`Story: ${s.n}`;tg.src=`img/t${p-1}.webp`;tg.style.cssText=`left:${s.b[0]}%;top:${s.b[1]/H*100}%;width:${s.b[2]}%`;$('.prev',dlg).disabled=p===1;$('.next',dlg).disabled=p===N;view.style.setProperty('--ol',Math.max(0,-s.b[0]));view.style.setProperty('--ot',Math.max(0,-s.b[1]));if(!dlg.open)dlg.showModal();view.scrollTo(0,0)};
zoom.onclick=()=>openStory(pos);
const flip=d=>{const p=clamp(shown+d,1,N);if(p!==shown)openStory(p)};$('.prev',dlg).onclick=()=>flip(-1);$('.next',dlg).onclick=()=>flip(1);
dlg.addEventListener('keydown',e=>{if(!dlg.classList.contains('story'))return;if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1)});
dlg.addEventListener('close',()=>{if(dlg.classList.contains('story')&&shown!==pos)go(shown)});
$$('[data-big]').forEach(el=>el.onclick=()=>{dlg.classList.remove('story');tg.removeAttribute('src');const i=$('img',el);im.src=i.getAttribute('src');im.alt=el.getAttribute('aria-label').replace('. Press to enlarge','');fr.style.setProperty('--nw',i.naturalWidth);fr.style.setProperty('--na',i.naturalWidth/i.naturalHeight);dlg.showModal();view.scrollTo(0,0)});
addEventListener('keydown',e=>{const b=e.target.closest?.('[role=button]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();b.click()}});
$('.x',dlg).onclick=()=>dlg.close();view.onclick=e=>{if(e.target===view)dlg.close()};
}
