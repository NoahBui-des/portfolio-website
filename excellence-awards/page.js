{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,vis=e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
$$('.em').forEach(e=>$$('path',e).forEach((x,i)=>x.style.setProperty('--n',i)));$$('.out svg').forEach(e=>$$('.ow',e).forEach((x,i)=>x.style.setProperty('--n',i)));

/* entrances */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');if(e.target.matches('.sw'))$('.curl').classList.add('in');if(e.target.matches('.gifts'))landed()}),{rootMargin:'0px 0px -12% 0px',threshold:.12});
const gifts=$('.gifts');
$$('[data-a],.sw,.led,.gifts').forEach(e=>{if(calm)e.classList.add('in');else io.observe(e)});
if(calm)$('.curl').classList.add('in');
/* a small burst of the campaign's own stickers */
const BITS=['a-stars','a-growth','a-curl','a-dash','a-wing','a-stars','a-creat','a-belong','a-collab','a-supp','a-stars','a-dash'];
const burst=(host,unit,n=16,up=1)=>{if(calm)return;for(let i=0;i<n;i++){const m=new Image();m.alt='';m.src=`img/${BITS[i%BITS.length]}.webp`;m.style.setProperty('--s',rnd(.045,.085)*unit+'px');host.append(m);
  const a=rnd(-2.75,-.4),d=rnd(.28,.62)*unit*up,x=Math.cos(a)*d,y=Math.sin(a)*d,r=rnd(-260,260);
  m.animate([{transform:'translate(0,0) scale(.1)',opacity:1,easing:'cubic-bezier(.1,.8,.4,1)'},{transform:`translate(${x}px,${y}px) rotate(${r*.6}deg) scale(1)`,opacity:1,offset:.42,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate(${x*1.25}px,${y+unit*.5}px) rotate(${r}deg) scale(.8)`,opacity:0}],{duration:rnd(1500,2300),delay:rnd(0,140),fill:'backwards'}).finished.then(()=>m.remove(),()=>m.remove())}};

/* ---------- the gift box ---------- */
const hero=$('.hero'),lids=$$('.lid',hero),boxes=$$('.bk,.fr',hero),letters=$$('.lt',hero),tags=$$('.aw,.yr',hero),stars=$$('.st1,.st2',hero),rib=$('.rib',hero);
let busy=false,tint=0;
/* pieces turn around one point of the whole picture, so that the parts of the box move as one */
const org=(els,x,y)=>{const r=hero.getBoundingClientRect();els.forEach(e=>{e.style.transformOrigin=`${r.width*x-e.offsetLeft}px ${r.height*y-e.offsetTop}px`})};
const openBox=first=>{if(calm||busy)return;busy=true;const u=hero.offsetWidth,D=first?620:380;org(boxes,.62,.95);org(lids,.93,.72);
  const go=(e,k,o)=>e.animate(k,{fill:'backwards',...o});
  boxes.forEach(e=>go(e,[{transform:'none'},{transform:'rotate(-2.4deg)',offset:.14},{transform:'rotate(2.4deg)',offset:.3},{transform:'rotate(-2deg)',offset:.44},{transform:'scale(1.05,.88)',offset:.62},{transform:'scale(.96,1.08)',offset:.76},{transform:'scale(1.02,.97)',offset:.88},{transform:'none'}],{duration:D+420,easing:'ease-in-out'}));
  /* tucked behind the box while closed, then it springs up */
  const hid=`translate(${-u*.05}px,${u*.17}px) rotate(-9deg) scale(.82)`;
  lids.forEach(e=>go(e,first?[{transform:hid,opacity:0},{transform:hid,opacity:0,offset:.42,easing:'cubic-bezier(.2,.8,.3,1)'},{opacity:1,offset:.47},{transform:`translateY(${-u*.05}px) rotate(7deg)`,offset:.62},{transform:'rotate(-2.5deg)',offset:.8},{transform:'none'}]:[{transform:'none'},{transform:`translateY(${u*.03}px) rotate(-4deg)`,offset:.35,easing:'cubic-bezier(.2,.8,.3,1)'},{transform:`translateY(${-u*.07}px) rotate(8deg)`,offset:.58},{transform:'rotate(-2deg)',offset:.8},{transform:'none'}],{duration:D+820}));

  letters.forEach((l,i)=>{const b=l.getBBox(),dx=331-(b.x+b.width/2),dy=82-(b.y+b.height);
    go(l,[{transform:`translate(${dx}px,${dy}px) scale(.05) rotate(${rnd(-90,90)}deg)`,opacity:0,easing:'cubic-bezier(.15,.7,.35,1)'},{transform:`translate(${dx*.35}px,${-9-rnd(0,6)}px) scale(1.15) rotate(${rnd(-26,26)}deg)`,opacity:1,offset:.5,easing:'ease-in'},{transform:'scale(1.12,.8)',opacity:1,offset:.8},{transform:'scale(.95,1.08)',opacity:1,offset:.9},{transform:'none',opacity:1}],{duration:900,delay:D+i*32})});
  go($('.halo'),[{opacity:0},{opacity:0,offset:.75},{opacity:1}],{duration:D+1500});
  tags.forEach((e,i)=>go(e,[{transform:'scale(0) rotate(-30deg)'},{transform:'scale(1.25) rotate(8deg)',offset:.6},{transform:'none'}],{duration:620,delay:D+1100+i*140}));
  stars.forEach((e,i)=>go(e,[{transform:`translate(${u*.2}px,${-u*.05}px) scale(0) rotate(-200deg)`},{transform:'scale(1.25) rotate(20deg)',offset:.7},{transform:'none'}],{duration:850,delay:D+120+i*130,easing:'ease-out'}));
  org([rib],.375,.86);if(first)go(rib,[{transform:'scale(0,.6)'},{transform:'scale(1.07,.95)',offset:.75},{transform:'none'}],{duration:900,delay:D+200,easing:'ease-out'});
  setTimeout(()=>burst($('.burst'),u,first?18:24),D+60);setTimeout(()=>{busy=false},D+1900)};
$('.hit').addEventListener('click',()=>{if(busy)return;tint=(tint+1)%4;hero.className=hero.className.replace(/ c\d/,'')+(tint?' c'+tint:'');openBox(false)});
openBox(true);

/* poster tilts with the pointer; confetti on "Celebratory" */
const ps=$('.poster'),tilt=$('.swing');
ps.addEventListener('pointermove',e=>{if(calm||e.pointerType!=='mouse')return;const r=ps.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`perspective(1200px) rotateY(${x*9}deg) rotateX(${-y*7}deg)`});
ps.addEventListener('pointerleave',()=>tilt.style.transform='');
const ce=$('.ce');let last=0;const party=()=>{if(performance.now()-last<900)return;last=performance.now();const h=document.createElement('div');h.className='burst';h.style.cssText='left:50%;top:50%';ce.append(h);burst(h,Math.min(520,innerWidth),12,.7);setTimeout(()=>h.remove(),2600)};
ce.addEventListener('pointerenter',party);ce.addEventListener('click',party);
const led=$('.led'),zoomLed=()=>{if(calm||!vis(led))return;const r=led.getBoundingClientRect();led.firstChild.style.setProperty('--z',(1+.045*clamp((r.top+r.height*.3)/innerHeight)).toFixed(4))};addEventListener('scroll',zoomLed,{passive:true});zoomLed();

/* ---------- stickers: they float, can be picked up and thrown, and drift home ---------- */
const field=$('.play'),A=$$('.ast').map((el,i)=>({el,i,x:0,y:0,vx:0,vy:0,r:0,vr:0,held:false}));
const measure=()=>{const W=field.offsetWidth,H=field.offsetHeight;A.forEach(a=>{a.hx=a.el.offsetLeft;a.hy=a.el.offsetTop;a.w=a.el.offsetWidth;a.h=a.el.offsetHeight;a.W=W;a.H=H})};measure();addEventListener('resize',measure);
A.forEach(a=>{let px,py,t;const el=a.el;
  el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);a.held=true;el.classList.add('hold');px=e.clientX;py=e.clientY;t=performance.now();a.vx=a.vy=0});
  el.addEventListener('pointermove',e=>{if(!a.held)return;const n=performance.now(),dt=Math.max(8,n-t)/1000,dx=e.clientX-px,dy=e.clientY-py;a.x+=dx;a.y+=dy;a.vx=a.vx*.6+dx/dt*.4;a.vy=a.vy*.6+dy/dt*.4;px=e.clientX;py=e.clientY;t=n;a.r+=clamp(dx*.25,-6,6);if(calm)paint(a,0)});
  const up=()=>{if(!a.held)return;a.held=false;el.classList.remove('hold');if(performance.now()-t>90)a.vx=a.vy=0;a.vx=clamp(a.vx,-2200,2200);a.vy=clamp(a.vy,-2200,2200);a.vr=a.vx*.25;a.free=performance.now()+2600};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!a.held&&!calm){a.vr+=(e.movementX>=0?1:-1)*70;a.vy-=60}})});
const paint=(a,t)=>{const f=a.held?0:1,s=a.w/150;a.el.style.transform=`translate(${(a.x+Math.sin(t/1700+a.i*2.1)*7*s*f).toFixed(1)}px,${(a.y+Math.cos(t/1400+a.i*1.3)*10*s*f).toFixed(1)}px) rotate(${(a.r+Math.sin(t/1900+a.i)*4*f).toFixed(2)}deg)`};
let lt=0;const step=t=>{requestAnimationFrame(step);const dt=Math.min(.034,(t-lt)/1000);lt=t;if(!vis(field))return;
  A.forEach(a=>{if(!a.held){const home=t>(a.free||0)?1:0;a.vx+=(-a.x*7*home-a.vx*(home?2.6:1.1))*dt;a.vy+=(-a.y*7*home-a.vy*(home?2.6:1.1))*dt;a.vr+=(-a.r*9*home-a.vr*1.8)*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.r+=a.vr*dt;
      const L=-a.hx,R=a.W-a.w-a.hx,T=-a.hy,B=a.H-a.h-a.hy;if(a.x<L){a.x=L;a.vx=Math.abs(a.vx)*.8;a.vr*=-1}if(a.x>R){a.x=R;a.vx=-Math.abs(a.vx)*.8;a.vr*=-1}if(a.y<T){a.y=T;a.vy=Math.abs(a.vy)*.8}if(a.y>B){a.y=B;a.vy=-Math.abs(a.vy)*.8}}
    paint(a,t)});
  /* stickers knock each other */
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const p=A[i],q=A[j];if(Math.hypot(p.vx,p.vy)+Math.hypot(q.vx,q.vy)<160)continue;const dx=q.hx+q.x+q.w/2-p.hx-p.x-p.w/2,dy=q.hy+q.y+q.h/2-p.hy-p.y-p.h/2,d=Math.hypot(dx,dy)||1,m=(p.w+p.h+q.w+q.h)/4.6;if(d>m)continue;const nx=dx/d,ny=dy/d,v=(p.vx-q.vx)*nx+(p.vy-q.vy)*ny;if(v<=0)continue;if(!p.held){p.vx-=v*nx*.9;p.vy-=v*ny*.9}if(!q.held){q.vx+=v*nx*.9;q.vy+=v*ny*.9;q.vr+=v*.2;q.free=t+1500}}};
if(!calm)requestAnimationFrame(step);

/* ---------- the pop-up ---------- */
const pop=$('#pop'),stage=$('.stage',pop),capT=$('#popt'),capS=$('.cap span',pop);let list,at=0,from=null,token=0;
const size=f=>new Promise(r=>{const i=new Image();i.onload=()=>r([f,i.naturalWidth,i.naturalHeight]);i.onerror=()=>r([f,800,800]);i.src=`img/${f}.webp`});
const home=()=>{if(list===DATA.gifts)return $$(`.gift[data-g="${at}"]`);const e=$(`[data-post="${at}"]`);return e?[e]:[]};
const setAway=on=>{$$('.gift.away').forEach(e=>e.classList.remove('away'));if(on&&list===DATA.gifts)home().forEach(e=>e.classList.add('away'))};
const fly=(it,src,back)=>{const a=it.getBoundingClientRect(),b=src.getBoundingClientRect(),s=b.width/a.width,k=[{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${s}) rotate(${list===DATA.gifts?-8:0}deg)`,opacity:back?1:.6},{transform:'none',opacity:1}];
  return it.animate(back?k.reverse():k,{duration:back?300:620,easing:back?'cubic-bezier(.5,0,.8,.6)':'cubic-bezier(.25,1.25,.45,1)',fill:back?'forwards':'none'})};
const show=async(l,i,dir)=>{list=l;at=(i+l.length)%l.length;const my=++token,d=list[at],S=await Promise.all(d.f.map(size));if(my!==token)return;
  stage.classList.remove('zoom');pop.classList.remove('zoomed');stage.classList.toggle('two',S.length>1);stage.scrollTo(0,0);
  stage.replaceChildren(...S.map(([f,w,h])=>{const e=document.createElement('div'),m=new Image(),cut=/^big-|^medal/.test(f);e.className='it '+(cut?'cut':'flat')+(f==='medal'?' hang':'');e.style.cssText=`--nw:${cut?(f==='medal'?420:w):w};--r:${w/h}`;m.src=`img/${f}.webp`;m.alt=d.t+(S.length>1?(f.endsWith('1')?', front':', back'):'');e.append(m);return e}));
  capT.textContent=d.t;capS.textContent=d.s;if(!pop.open){pop.showModal();$('.x').focus({preventScroll:true})}setAway(true);
  const its=$$('.it',stage);if(calm)return;const src=home();
  if(dir){its.forEach((e,j)=>e.animate([{transform:`translateX(${dir*46}vw) rotate(${dir*14}deg)`,opacity:0},{transform:'none',opacity:1}],{duration:520,delay:j*70,fill:'backwards',easing:'cubic-bezier(.25,1.2,.45,1)'}))}
  else its.forEach((e,j)=>src.length&&fly(e,src[Math.min(j,src.length-1)]));
  setTimeout(()=>its.forEach(e=>e.classList.add('go')),640)};
const close=async()=>{if(!pop.open||pop.dataset.c)return;pop.dataset.c=1;token++;const src=home();if(!calm&&!stage.matches('.zoom')&&src.length&&vis(src[0]))await Promise.race([Promise.all($$('.it',stage).map((e,j)=>fly(e,src[Math.min(j,src.length-1)],true).finished.catch(()=>{}))),new Promise(r=>setTimeout(r,450))]);pop.close();stage.replaceChildren();setAway(false);delete pop.dataset.c;gifts.classList.remove('busy');if(from)from.focus?.({preventScroll:true})};
pop.addEventListener('cancel',e=>{e.preventDefault();close()});$('.x').addEventListener('click',close);$('.prev').addEventListener('click',()=>show(list,at-1,-1));$('.next').addEventListener('click',()=>show(list,at+1,1));
addEventListener('keydown',e=>{if(!pop.open)return;if(e.key==='ArrowLeft')show(list,at-1,-1);if(e.key==='ArrowRight')show(list,at+1,1)});
stage.addEventListener('click',e=>{if(e.target===stage||e.target.matches('.it'))return close();if(e.target.closest('.flat')){const on=stage.classList.toggle('zoom');pop.classList.toggle('zoomed',on);if(on)stage.scrollTo((stage.scrollWidth-stage.clientWidth)/2,0)}});
stage.addEventListener('pointermove',e=>{if(calm||e.pointerType!=='mouse'||stage.matches('.zoom'))return;$$('.it',stage).forEach(i=>{const r=i.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width,-.3,1.3)-.5,y=clamp((e.clientY-r.top)/r.height,-.3,1.3)-.5;i.firstChild.style.rotate='';if(!i.matches('.hang'))i.firstChild.style.transform=`rotateY(${x*8}deg) rotateX(${-y*6}deg)`})});
const act=(e,f)=>{e.addEventListener('click',f);if(e.tagName!=='BUTTON')e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();f()}})};
const kv=$('.kv');kv.tabIndex=0;kv.setAttribute('role','button');kv.setAttribute('aria-label','Key visual poster. Press to enlarge');
$$('[data-post]').forEach(e=>act(e,()=>{from=e;show(DATA.posts,+e.dataset.post)}));

/* ---------- gifts on the table ---------- */
const tip=$('.tip');
function landed(){setTimeout(()=>gifts.classList.add('ready'),calm?0:1750)}if(calm)landed();
const lift=(g,on)=>{$$('.gift.up').forEach(e=>e.classList.remove('up'));tip.classList.toggle('on',on);if(!on)return;const els=$$(`.gift[data-g="${g}"]`);els.forEach(e=>e.classList.add('up'));tip.textContent=DATA.gifts[g].t;
  const l=Math.min(...els.map(e=>e.offsetLeft)),r=Math.max(...els.map(e=>e.offsetLeft+(e.dataset.k==='medal'?e.offsetWidth*.4:e.offsetWidth))),t=Math.min(...els.map(e=>e.dataset.k==='medal'?e.offsetTop+e.offsetHeight*.55:e.offsetTop));tip.style.left=clamp((l+r)/2-tip.offsetWidth/2,6,gifts.offsetWidth-tip.offsetWidth-6)+'px';tip.style.top=Math.max(6,t-tip.offsetHeight-gifts.offsetWidth*.018)+'px'};
$$('.hot g').forEach(h=>{const g=+h.dataset.g;h.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')lift(g,true)});h.addEventListener('pointerleave',()=>lift(g,false));h.addEventListener('focus',()=>{if(h.matches(':focus-visible'))lift(g,true)});h.addEventListener('blur',()=>lift(g,false));act(h,()=>{from=h;lift(g,false);gifts.classList.add('busy');show(DATA.gifts,g)})});
$$('.chips button').forEach(b=>act(b,()=>{from=b;gifts.classList.add('busy');show(DATA.gifts,+b.dataset.g)}));
/* now and then one gift hops, to say that it can be clicked */
if(!calm){let n=0;setInterval(()=>{if(!gifts.matches('.ready')||pop.open||$('.gift.up')||!vis(gifts))return;const g=n++%DATA.gifts.length;$$(`.gift[data-g="${g}"]`).forEach(e=>{e.classList.add('nudge');setTimeout(()=>e.classList.remove('nudge'),950)})},2200)}
}
