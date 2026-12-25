{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const span=(p,a,b)=>clamp((p-a)/(b-a));
if(calm)document.documentElement.classList.remove('js');
const wide=()=>innerWidth>=900;
let vh=innerHeight;
/* place on the page without transforms, so moving parts still trigger at the right spot */
const topOf=el=>{let y=0;for(;el;el=el.offsetParent)y+=el.offsetTop;return y};

/* ---------- key visual: a jigsaw, because the theme is PIECE ---------- */
const poster=$('#poster'),cv=$('canvas',poster),kv=$('img',poster);
const COLS=4,ROWS=5;let pieces=[],jig=0;
const tab=(c,x,y,X,Y,s)=>{ /* one jigsaw edge from x,y to X,Y; s: bump side, 0 for the border */
  if(!s){c.lineTo(X,Y);return}
  const dx=X-x,dy=Y-y,P=(t,o)=>[x+dx*t-dy*o*s,y+dy*t+dx*o*s],b=(...a)=>c.bezierCurveTo(...a.flatMap(v=>P(...v)));
  b([.2,0],[.42,.06],[.38,-.06]);b([.3,-.24],[.7,-.24],[.62,-.06]);b([.58,.06],[.8,0],[1,0])};
const cut=()=>{
  const w=poster.clientWidth,h=poster.clientHeight,R=Math.min(devicePixelRatio||1,1.6),pw=w/COLS,ph=h/ROWS,m=Math.max(pw,ph)*.3;
  const H=(r,c)=>(r*7+c*5)%2?1:-1,V=(r,c)=>(r*3+c*11)%2?1:-1;
  pieces=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    const o=document.createElement('canvas');o.width=(pw+2*m)*R;o.height=(ph+2*m)*R;const g=o.getContext('2d');g.scale(R,R);g.translate(m,m);
    g.beginPath();g.moveTo(0,0);tab(g,0,0,pw,0,r?H(r,c):0);tab(g,pw,0,pw,ph,c<COLS-1?V(r,c+1):0);tab(g,pw,ph,0,ph,r<ROWS-1?-H(r+1,c):0);tab(g,0,ph,0,0,c?-V(r,c):0);g.closePath();
    g.save();g.clip();g.drawImage(kv,-c*pw,-r*ph,w,h);g.restore();g.lineWidth=1.2;g.strokeStyle='#231f20cc';g.stroke();
    const n=r*COLS+c,a=n*2.4,d=.55+((n*37)%10)/14;
    pieces.push({o,x:c*pw,y:r*ph,w:pw,h:ph,m,dx:Math.cos(a)*w*d*1.25+w*.25,dy:Math.sin(a)*h*d*.7,ro:((n*53)%7-3)*.55,t:((n*13)%20)/20})}
  cv.style.cssText=`left:${-w}px;top:${-h*.6}px;width:${w*3.4}px;height:${h*2.2}px`;cv.width=w*3.4*R;cv.height=h*2.2*R;cv._=[w,h,R]};
const back=t=>{const c=1.4;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const drawJig=k=>{ /* k 0: scattered, 1: complete */
  const g=cv.getContext('2d'),[w,h,R]=cv._;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
  pieces.forEach(p=>{const t=clamp((k*1.6-p.t*.6)),e=t>=1?1:back(t),q=1-e;g.setTransform(R,0,0,R,(w+p.x+p.w/2+p.dx*q)*R,(h*.6+p.y+p.h/2+p.dy*q)*R);g.rotate(p.ro*q);const s=1+.12*Math.sin(Math.PI*t);g.scale(s,s);g.globalAlpha=clamp(t*5+.0);
    g.drawImage(p.o,-p.w/2-p.m,-p.h/2-p.m,p.w+2*p.m,p.h+2*p.m)});g.globalAlpha=1};
const play=(from,to,ms,then)=>{const id=++jig,t0=performance.now();const f=now=>{if(id!==jig)return;const t=clamp((now-t0)/ms);drawJig(mix(from,to,t));t<1?requestAnimationFrame(f):then&&then()};requestAnimationFrame(f)};
const build=()=>{cut();if(!cv.width)return;poster.classList.add('go');drawJig(0);play(0,1,2300,()=>setTimeout(()=>poster.classList.remove('go'),260))};
const shuffle=()=>{if(calm||poster.classList.contains('go'))return;cut();poster.classList.add('go');play(1,.18,700,()=>play(.18,1,1900,()=>setTimeout(()=>poster.classList.remove('go'),200)))};
if(!calm){poster.classList.add('go');kv.decode().then(build,()=>poster.classList.remove('go'))}
poster.onclick=shuffle;

/* ---------- folded paper: panels hinged on each other ---------- */
const folds=calm?[]:$$('.fold').map(el=>{const n=+el.dataset.n,y=el.classList.contains('fy');el.classList.add('go');
  const ps=$$('.fp',el);ps.forEach((p,i)=>p.style.cssText=y?`left:0;width:100%;top:${i/n*100}%;height:${100/n}%`:`top:0;height:100%;left:${i/n*100}%;width:${100/n}%`);
  return{el,n,y,ps,f:Array(n).fill(0),len:0,kind:el.classList.contains('back')?'back':el.classList.contains('ph')?'ph':'mail'}});
const setFold=o=>{ /* f[i]: 0 tucked behind the panel before it, 1 flat */
  let a=0,z=0;const s=(o.y?o.H:o.W)/o.n;
  o.ps.forEach((p,i)=>{const f=i?o.f[i]:1,odd=i%2,A=i?(odd?-(1-f)*180:0)+(odd?0:(1-f)*0):0,r=A*Math.PI/180;
    /* even panels lean while their neighbour is still opening, which gives the zigzag */
    const lean=odd?0:(i+1<o.n?Math.sin(Math.PI*clamp(o.f[i+1]))*-24:0)+(i?Math.sin(Math.PI*f)*-30:0),B=(A+lean),b=B*Math.PI/180;
    p.style.transform=o.y?`translate3d(0,${a-i*s}px,${z-i*.4}px) rotateX(${B}deg)`:`translate3d(${a-i*s}px,0,${z-i*.4}px) rotateY(${-B}deg)`;
    p.style.setProperty('--s',(Math.abs(Math.sin(b))*.95).toFixed(3));p.style.visibility=i&&f<=.02?'hidden':'';
    a+=s*Math.cos(b);z+=s*Math.sin(b)});
  o.len=a;const done=o.f.every((v,i)=>!i||v>.999);o.el.classList.toggle('go',!done)};

/* ---------- entrances ---------- */
let enter=[];const pinned=$$('.track').map((el,k)=>({el,k,pin:$('.pin',el),cam:$('.cam',el),p:0,ons:$$('[data-on]',el),blob:$('.blob',el)}));
const layoutEnter=()=>{enter=$$('[data-a]:not(.in):not([data-on])').map(el=>{let y=topOf(el);if(sf.contains(el)){y-=topOf(sf);y+=holdTop+(y>vh*.5?holdRun:0)}return{el,y:y+Math.min(el.offsetHeight*.3,120)}})};

/* ---------- pinned passport pages ---------- */
const [T1,T2]=pinned;
const pages=(t,list)=>list.map(([sel,a,b,ax])=>{const el=$(`[data-big="${sel}"]`,t.el);el.style.transformOrigin=ax==='x'?'50% 0':'0 50%';return{el,a,b,ax,z:+el.dataset.z}});
T1.pg=pages(T1,[['p-cover',-.2,.1],['p-id',.1,.27],['p-st1',.29,.45],['p-st2',.45,.58,'x']]);
T2.pg=pages(T2,[['p-reg',-.15,.14],['p-kick',.16,.36],['p-eng',.38,.58],['p-back',.6,.8]]);
const hop=$('.hop'),sts=$$('.st').sort((a,b)=>a.dataset.s-b.dataset.s),hand=$('.hand');
const slotAt=st=>{const pg=st.offsetParent,x=pg.offsetLeft+st.offsetLeft,y=pg.offsetTop+st.offsetTop,cx=pg.offsetLeft+pg.offsetWidth/2,cy=pg.offsetTop+pg.offsetHeight/2,r=parseFloat(getComputedStyle(pg).getPropertyValue('--r'))*Math.PI/180;
  const dx=x+st.offsetWidth/2-cx,dy=y+st.offsetHeight/2-cy;return[cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)]};
let slots=[];
const flip=(g,p)=>{const f=ease(span(p,g.a,g.b)),A=(1-f)*(g.a<0?-96:-180);g.el.classList.toggle('bk',A<-90);g.el.style.visibility=f<=.01?'hidden':'';
  g.el.style.zIndex=A<-90?2:g.z;g.el.style.setProperty('--s',(Math.abs(Math.sin(A*Math.PI/180))*.4).toFixed(3));
  g.el.style.transform=f>=1?'':`perspective(1400px) ${g.ax==='x'?`rotateX(${A}deg)`:`rotateY(${-A}deg)`}`};
const drawPin=t=>{const p=t.p,i=t.k;t.pg.forEach(g=>flip(g,p));
  const b=i?ease(span(p,-.05,.82)):ease(span(p,-.05,.58));t.blob.style.transform=b>=1?'':`scale(${mix(.16,1,b)},${mix(.5,1,Math.min(1,b*1.6))}) rotate(${(1-b)*-5}deg)`;
  t.ons.forEach(e=>e.classList.toggle('in',p>=+e.dataset.on));
  if(!wide()){const W=t.cam.offsetWidth-innerWidth;t.cam.style.transform=`translateX(${-W*(i?mix(mix(.12,1,ease(span(p,.1,.72))),0,ease(span(p,.8,1))):ease(span(p,.1,.5))*.85)}px)`}else t.cam.style.transform='';
  if(!i){ /* his rubber stamp hops from circle to circle */
    const a=.62,b=.95,n=sts.length,q=(p-a)/(b-a)*n,k=Math.floor(q);sts.forEach((s,j)=>s.classList.toggle('on',q>=j+.5));
    if(q>-.6&&q<n+.8&&slots.length){const w=hop.offsetWidth,h=hop.offsetHeight,off=[t.cam.offsetWidth*1.03,-h],P=j=>j<0||j>=n?off:slots[j],u=clamp(q+.5,-.1,n+1),j=Math.floor(u)-1,fr=u-Math.floor(u),hold=.22,m=ease(clamp((fr-hold)/(1-hold))),A=P(j),B=P(j+1);
      const x=mix(A[0],B[0],m),y=mix(A[1],B[1],m)-Math.sin(m*Math.PI)*h*.55,sq=fr<hold?Math.sin(fr/hold*Math.PI)*.12:0;
      hop.style.opacity=q>n+.45?0:1;hop.style.transform=`translate(${x-w*.36}px,${y-h*.9}px) rotate(${Math.sin(m*Math.PI)*10}deg) scale(${1+sq},${1-sq})`}else hop.style.opacity=0}
  else{const h=ease(span(p,wide()?.62:.76,wide()?.88:.96));hand.style.transform=h>=1?'':`translate(${(h-1)*105}%,${(1-h)*22}%) rotate(${(1-h)*-14}deg)`}};

/* ---------- layout ---------- */
const hold=$('.hold'),sf=$('.sf');let holdTop=0,holdRun=0;
const desk=$('#desk'),rides=$$('.ride'),fly=$('.fly'),tow=$('.tow'),m3=folds.find(o=>o.el.classList.contains('m3'));
let towY=0,endY=0,W0=0;
const layout=()=>{if(calm)return;vh=innerHeight;W0=innerWidth;
  pinned.forEach(t=>{t.h=t.pin.offsetHeight;t.run=vh*(t.k?1.75:2.3);t.el.style.height=t.h+t.run+'px';const top=t.h<vh?(vh-t.h)/2:(vh-t.h)*.5;t.stick=top;t.pin.style.setProperty('--top',top+'px')});
  pinned.forEach(t=>t.top=topOf(t.el));
  holdRun=vh*(wide()?1.5:1.2);hold.style.height=sf.offsetHeight+holdRun+'px';holdTop=topOf(hold);
  folds.forEach(o=>{o.right=desk.contains(o.el);o.W=o.el.offsetWidth;o.H=o.el.offsetHeight;o.top=topOf(o.el);o.dirty=1});
  slots=sts.map(slotAt);towY=topOf(tow);endY=document.documentElement.scrollHeight-vh;layoutEnter()};

/* ---------- one loop for everything that follows the scroll ---------- */
let last=performance.now(),ly=scrollY,ang=0,vel=0,flyx=-1.3,ride=1,desked=false;
const hs=[$('.h2'),$('.h3')],h1=$('.h1');
const frame=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const y=scrollY,k=1-Math.exp(-dt*9),bot=y+vh,end=clamp((y-(endY-vh*.22))/(vh*.2));
  if(enter.length)enter=enter.filter(o=>{if(bot-vh*.1<o.y&&y<endY-4)return true;o.el.classList.add('in');return false});
  /* notes swing on their strings */
  const v=y-ly;ly=y;vel+=-ang*.03+clamp(v,-60,60)*.004;vel*=.95;ang=clamp(ang+vel,-5,5);
  if(y<vh*3){h1.style.rotate=ang*.16+'deg';hs[0].style.transform=`rotate(${ang*.32}deg)`;hs[1].style.transform=`rotate(${ang*.55+vel*1.500}deg)`}
  /* the plane tows the banner across as you scroll */
  const fx=mix(-1.25,.04,ease(clamp((bot-towY)/(vh*.45))))+clamp((bot-towY-vh*.5)/vh)*.12;flyx+=(fx-flyx)*k*.7;fly.style.transform=`translateX(${flyx*(wide()?tow.parentElement.offsetWidth*.62:W0)}px)`;
  const sr=sf.getBoundingClientRect(),hq=clamp((vh*.3-(holdTop-y))/(vh*.3+holdRun*.8)); /* 0 as the title rises into view, 1 just before the hold lets go */
  folds.forEach(o=>{if(o.kind==='mail'){const m=!wide()&&o.right,t=m?o.el.getBoundingClientRect().top:0;o.q=m?clamp((vh*.92-t)/(vh*.62)):hq;if(sr.top>vh*1.2||sr.bottom<-vh*.3){if(!o.dirty)return}}
    else if(o.top>bot+vh*.4&&!o.dirty||o.top+o.H<y-vh*.6&&!o.dirty)return;let mv=o.dirty;o.dirty=0;
    for(let i=1;i<o.n;i++){let f;
      if(o.kind==='mail'){/* folds open in turn while the section is held; the next one waits until the one before has clearly started */
        const s=Math.pow((i-1)/(o.n-1),.8)*.7;f=Math.max(span(o.q,s,s+.28),end);
        if(i>1&&o.f[i-1]<.3)f=Math.min(f,o.f[i])}
      else{const p=o.kind==='back'?clamp((bot-(o.top+o.H*.55))/(o.H*.45+vh*.3)):clamp((bot-vh*.06-o.top)/(o.H+vh*.16));f=span(p,(i-1)/(o.n-1)*.72,(i-1)/(o.n-1)*.72+.28)}
      const c=o.f[i];let nx=c+(f-c)*k;if(o.kind==='mail')nx=Math.min(nx,c+dt*1.7);if(Math.abs(f-nx)<.002)nx=f;if(nx!==c){o.f[i]=nx;mv=1}}
    if(mv){setFold(o);if(o===m3){const s=1-o.len/o.H,r=8.76*Math.PI/180,d=-s*o.H;rides.forEach(e=>e.style.transform=`translate(${d*Math.sin(r)}px,${d*Math.cos(r)}px)`);ride=s}}});
  /* while she is still pulling the email down, she swings */
  if(m3){const sw=clamp(ride*3)*Math.sin(now/420)*5;rides.forEach(e=>e.style.rotate=sw+'deg')}
  pinned.forEach(t=>{const g=y-(t.top-t.stick);if(g<-vh*1.1||g>t.run+vh*1.2){if(t.init)return}t.init=1;
    const w=clamp((g+vh*.3)/(t.run*.9+vh*.3),0,1)*1.1-.1,n=t.p+(w-t.p)*k;if(Math.abs(n-t.p)>.0002||t.dirty!==W0){t.p=Math.abs(w-n)<.0004?w:n;t.dirty=W0;drawPin(t)}});
  if(!desked&&(m3.q>.85&&desk.getBoundingClientRect().top+desk.offsetHeight*.6<vh||end>.5)){desked=true;desk.classList.add('d1');setTimeout(()=>desk.classList.add('d2'),1500)}
  requestAnimationFrame(frame)};
if(!calm){layout();T1.p=T2.p=-.1;addEventListener('resize',layout);addEventListener('load',layout);document.fonts&&document.fonts.ready.then(layout);new ResizeObserver(()=>{endY=document.documentElement.scrollHeight-vh}).observe(document.body);requestAnimationFrame(frame);
  /* the laptop types by itself */
  const keys=$$('.k');let on=false;new IntersectionObserver(e=>on=e[0].isIntersecting).observe($('.keys'));
  setInterval(()=>{if(!on||!desked)return;const q=keys[Math.random()*keys.length|0];q.classList.add('dn');setTimeout(()=>q.classList.remove('dn'),150)},130);
  /* her eyes follow the pointer */
  const girl=$('.girl'),pups=$$('.pup path').map((el,i)=>({el,rest:i?[219.45,242.4]:[224.65,242.1],eye:i?[217.8,241.95]:[226.3,241.9]}));
  /* each pupil travels on a small ellipse around the middle of its own eye, so it can never leave the white */
  addEventListener('pointermove',e=>{const r=girl.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const dx=e.clientX-(r.left+r.width*.5),dy=e.clientY-(r.top+r.height*.2),d=Math.hypot(dx,dy)||1,q=Math.min(1,d/200);
    pups.forEach(p=>p.el.style.transform=`translate(${p.eye[0]+dx/d*q*1.6-p.rest[0]}px,${p.eye[1]+dy/d*q*1.2-p.rest[1]}px)`)},{passive:true})}

/* press the rubber stamp: each mark lands somewhere new around the tool, clear of the text and of the marks still showing */
const spot=(h,s)=>{const H=h.getBoundingClientRect(),S=s.getBoundingClientRect(),R=(a,b)=>a+Math.random()*(b-a),base=H.width*.09;
  const box=(e,k=0)=>{const r=e.getBoundingClientRect();return[r.left+r.width*k,r.top+r.height*k,r.right-r.width*k,r.bottom-r.height*k]};
  const avoid=[box(s,.2),box($('.here')),...$$('.rt span,.lt span').map(e=>box(e))],marks=$$('.mk',h).map(e=>box(e));
  const hits=(x,y,w,list,g)=>list.some(b=>x<b[2]+g&&x+w>b[0]-g&&y<b[3]+g&&y+w>b[1]-g);let best;
  for(let i=0;i<120;i++){const w=base*R(.85,1.25),a=R(0,Math.PI*2),d=R(.6,1.25),x=S.left+S.width/2+Math.cos(a)*S.width*d-w/2,y=S.top+S.height/2+Math.sin(a)*S.height*d*.85-w/2;
    if(x<6||x+w>document.documentElement.clientWidth-6)continue;best=[x-H.left,y-H.top,w];
    if(!hits(x,y,w,avoid,2)&&!hits(x,y,w,marks,i<80?4:-w*.4))break}
  return best};
/* the rubber stamp */
let sn=0;const NAMES=['orange','blue','yellow','green','purple'],COLR=['#e4572e','#3f58b5','#e0b400','#3f9a4a','#6a47a8'];
$('#stp').onclick=e=>{const i=sn++%5,h=$('.hero'),s=e.currentTarget,m=document.createElement('i');m.className='mk';m.innerHTML=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="${COLR[i]}" stroke-width="5"/></svg><img class="fc" src="img/f-${NAMES[i]}.webp" alt="">`;
  const [x,y,w]=spot(h,s);m.style.cssText=`left:${x}px;top:${y}px;width:${w}px;rotate:${Math.random()*50-25}deg`;h.append(m);
  if(calm)return setTimeout(()=>m.remove(),1500);
  $('svg',s).animate([{transform:'none'},{transform:'translateY(-22%) rotate(9deg)',offset:.45},{transform:'translateY(3%) scale(1.1,.86)',offset:.7},{transform:'none'}],420);
  m.animate([{transform:'scale(2)',opacity:0},{transform:'scale(.94)',opacity:1,offset:.09},{transform:'none',opacity:1,offset:.8},{transform:'none',opacity:0}],{duration:3200,delay:220,fill:'both'}).finished.then(()=>m.remove())};

/* press a page or an email to enlarge it */
const dlg=$('#big'),view=$('div',dlg),im=$('img',view);
$$('[data-big]').forEach(el=>{el.onclick=()=>{im.src=`img/${el.dataset.big}.webp`;im.alt=el.getAttribute('aria-label').replace('. Press to enlarge','');dlg.showModal();view.scrollTop=0}});
addEventListener('keydown',e=>{const b=e.target.closest?.('[role=button]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();b.click()}});
$('button',dlg).onclick=()=>dlg.close();view.onclick=e=>{if(e.target===view)dlg.close()};dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
}
