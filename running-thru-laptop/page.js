{
const $=i=>document.getElementById(i),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const FPS=24,LAST=218;            // film frames 0 to 218, every one a keyframe
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=(ks,x)=>{let i=1;while(i<ks.length-1&&x>ks[i][0])i++;const[a,b]=[ks[i-1],ks[i]],t=clamp((x-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*t)};

/* ---- words that pop up during the run: from frame, to frame, text ---- */
const CAPS=[[61,81,'No running in the gallery!'],[86,107,'Look left!'],[117,130,'Look right!'],[141,157,'Left again!'],[169,191,'Right again!'],[197,210,'A door?']];
/* scroll progress -> film frame */
const PACE=[[0,0],[.03,0],[.28,54],[.33,61],[.87,206],[.93,214],[1,214]];
/* film frame -> what a narrow screen should look at (0 left, 1 right) */
const LOOK=[[0,.36],[18,.28],[30,.3],[42,.36],[50,.4],[57,.5],[62,.47],[84,.3],[100,.3],[114,.5],[120,.74],[130,.52],[144,.22],[152,.24],[162,.62],[174,.62],[190,.5],[206,.5],[212,.62],[213,.8],[218,.5]];
/* film frame -> top of her head */
const HEAD=[[0,.29,.47],[6,.265,.47],[12,.24,.47],[18,.18,.41],[24,.17,.45],[30,.18,.45],[36,.21,.46],[42,.28,.45]];

const vid=$('vid'),rv=$('rv'),caps=$('caps');
caps.innerHTML=CAPS.map(c=>`<span>${c[2]}</span>`).join('');

/* a video that can be asked for any frame, one seek at a time */
const seeker=v=>{let want=0,busy=false,got=-1;
  const go=()=>{if(busy||v.readyState<1||want===got)return;busy=true;got=want;v.currentTime=(want+.5)/FPS};
  v.addEventListener('seeked',()=>{busy=false;go()});v.addEventListener('loadeddata',()=>{busy=false;got=-1;go()});
  return{to(f){want=clamp(Math.round(f),0,LAST);go()},reset(){got=-1;busy=false}}};
const S=seeker(vid),R=seeker(rv);

/* ---- the scroll run ---- */
let cur=0,raf=0;
const goal=()=>{const r=$('run').getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
const paint=p=>{
  const[f]=mix(PACE,p),w=$('view').clientWidth,h=$('view').clientHeight,s=Math.max(w/16,h/9),W=s*16,H=s*9;
  const x=-clamp(mix(LOOK,f)[0]*W-w/2,0,W-w),y=-(H-h)/2;
  S.to(f);
  const op=`${W>w+1?-x/(W-w)*100:50}% 50%`;vid.style.objectPosition=op;
  $('sea').style.opacity=clamp((p-.925)/.015);$('sea').style.transform=`scale(${1+clamp((p-.925)/.075)*.25})`;
  $('white').style.opacity=clamp((p-.968)/.027);
  $('title').style.opacity=clamp(1-(p-.02)/.04);$('title').style.visibility=p>.06?'hidden':'visible';
  $('title').style.transform=`translateY(${clamp(p/.06)*60}px)`;
  const[hx,hy]=mix(HEAD,f),b=$('say'),bw=b.offsetWidth,bh=b.offsetHeight;
  b.style.opacity=clamp((p-.05)/.02)*clamp((44-f)/4);
  b.style.transform=`translate(${clamp(x+hx*W-bw/2,10,w-bw-10)}px,${Math.max(10,y+hy*H-bh-8)}px) rotate(-4deg)`;
  CAPS.forEach((c,i)=>caps.children[i].classList.toggle('on',f>=c[0]&&f<=c[1]));
};
const loop=()=>{const g=goal();cur=calm||Math.abs(g-cur)<.0004?g:cur+(g-cur)*.16;paint(cur);raf=cur===g?0:requestAnimationFrame(loop)};
const wake=()=>{raf||=requestAnimationFrame(loop)};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);wake();
document.fonts?.ready.then(wake);

/* ---- load the film whole, so it can be scrubbed ---- */
const load=async()=>{
  const src=Math.max(innerWidth,innerHeight*1.2)*Math.min(devicePixelRatio,1.5)>1100?'run.mp4':'run-s.mp4';
  let url=src;
  try{
    const r=await fetch(src);if(!r.ok)throw 0;
    const total={'run.mp4':9256293,'run-s.mp4':4178144}[src],rd=r.body.getReader(),bits=[];let n=0;
    for(;;){const{done,value}=await rd.read();if(done)break;bits.push(value);n+=value.length;$('hint').textContent=`Tying shoelaces, ${Math.min(99,Math.round(n/total*100))}%`}
    url=URL.createObjectURL(new Blob(bits,{type:'video/mp4'}));
  }catch{}
  $('hint').textContent='Scroll to run';
  for(const v of[vid,rv]){v.preload='auto';v.src=url;v.load()}
  // phones only draw frames after a first (silent) play
  vid.play().then(()=>{vid.pause();S.reset();wake()}).catch(()=>{});
};
load();

/* ---- race ---- */
const STEP=3,FILM=9.1,feet=[$('fl'),$('fr')],keys=$('keys');
keys.innerHTML=Array.from({length:42},(_,i)=>`<i${(i*7+(i>>2)*3)%5<2?' class="r"':''}></i>`).join('');
let pos=0,shown=0,t0=0,next=-1,state='idle',best=0,tick=0;
const mark=()=>feet.forEach((b,i)=>b.classList.toggle('next',state!=='play'&&(next<0||next===i)));
const reset=()=>{cancelAnimationFrame(tick);rv.pause();rv.onended=null;pos=shown=0;next=-1;state='idle';R.reset();R.to(0);$('res').hidden=true;$('clock').textContent='0.0 s';$('play').textContent='Just play it';mark()};
const finish=t=>{state='done';best=best?Math.min(best,t):t;const d=Math.abs(t-FILM).toFixed(1);
  const r=$('res'),b=document.createElement('b'),s=document.createElement('span');b.textContent=t.toFixed(1)+' s';
  s.textContent=(d==='0.0'?'A tie with the film.':t<FILM?`${d} seconds faster than the film!`:`The film got there ${d} seconds earlier.`)+(best<t?` Your best is ${best.toFixed(1)} s.`:'');
  r.replaceChildren(b,s);r.hidden=false;$('clock').textContent=t.toFixed(1)+' s';$('play').textContent='Try again';next=-1;mark()};
const frame=now=>{const t=(now-t0)/1000;$('clock').textContent=t.toFixed(1)+' s';
  shown=Math.min(pos,shown+Math.max(.6,(pos-shown)*.22));R.to(shown);
  if(shown>=215)return finish(t);tick=requestAnimationFrame(frame)};
const step=i=>{
  const b=feet[i];b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),90);
  if(state==='done')return;
  if(state==='play')reset();
  if(state==='idle'){state='run';t0=performance.now();R.reset();tick=requestAnimationFrame(frame)}
  else if(next!==i){$('lap').classList.remove('trip');void $('lap').offsetWidth;$('lap').classList.add('trip');return}
  next=1-i;pos=Math.min(LAST,pos+STEP);mark();
  const k=keys.children[Math.random()*42|0];k.classList.add('dn');setTimeout(()=>k.classList.remove('dn'),140);
};
feet.forEach((b,i)=>{b.addEventListener('pointerdown',e=>{if(!e.button)step(i)});b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();step(i)}})});
$('play').addEventListener('click',()=>{
  if(state!=='idle'){reset();return}
  state='play';$('play').textContent='Stop';mark();rv.currentTime=0;rv.play().catch(reset);
  const show=()=>{if(state!=='play')return;$('clock').textContent=rv.currentTime.toFixed(1)+' s';tick=requestAnimationFrame(show)};show();
  rv.onended=reset;
});
let near=false;new IntersectionObserver(e=>{near=e.at(-1).isIntersecting},{threshold:.4}).observe($('lap'));
addEventListener('keydown',e=>{const i=['ArrowLeft','ArrowRight'].indexOf(e.key);if(near&&i>=0&&!e.repeat&&!e.altKey&&!e.metaKey){e.preventDefault();step(i)}});
mark();

/* ---- back to a spot in the film ---- */
const spot=f=>{let p=0;for(let i=1;i<PACE.length;i++){const[a,x]=PACE[i-1],[b,y]=PACE[i];if(f<=y){p=y===x?b:a+(b-a)*(f-x)/(y-x);break}}
  const r=$('run');scrollTo({top:r.offsetTop+p*(r.offsetHeight-innerHeight),behavior:'instant'});cur=p;paint(p)};
/* shape, viewBox size, picture box, frame colour, film frame, caption */
const HANG=[
 ['M14 20 486 8 492 300 6 312Z',500,320,[-10,-5,560,325],'#ee5a0a',90,'The left wall','wall'],
 ['M200 14 388 200 206 388 12 196Z',400,400,[-34,-119,900,506],'#1f5fd0',48,'A big hello','hello'],
 ['M12 10 288 18 280 432 18 424Z',300,440,[-58,-14,840,472],'#f0325f',147,'The pink house','house'],
 ['M200 366C90 290 14 214 16 122 18 46 74 14 120 16c42 2 68 26 82 62 12-36 42-62 82-62 52 0 100 40 100 108 0 92-82 168-184 242Z',400,380,[-6,-6,740,416],'#e2182c',178,'The right wall','heart'],
 ['M10 16 634 6 628 352 16 360Z',640,366,[-10,-10,670,377],'#f0a51e',120,'The benches','market']];
$('hang').innerHTML=HANG.map(([d,w,h,[x,y,pw,ph],c,f,t,im],i)=>`<button type="button" data-f="${f}"><svg viewBox="0 -46 ${w} ${h+46}" aria-hidden="true"><clipPath id="c${i}"><path d="${d}"/></clipPath><path d="${d}" transform="translate(12 14)" fill="#c08a4a"/><g fill="#fff" stroke="#17100d"><path d="M${w*.36-12}-44h24l-7 34h-10z"/><path d="M${w*.64-12}-44h24l-7 34h-10z"/></g><image href="img/${im}.webp" x="${x}" y="${y}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${i})"/><path d="${d}" fill="none" stroke="#17100d" stroke-width="26" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="24" stroke-linejoin="round"/></svg><span>${t}</span></button>`).join('');
$('hang').addEventListener('click',e=>{const b=e.target.closest('button');if(b)spot(+b.dataset.f)});

$('door').addEventListener('click',()=>{$('door').classList.add('open');setTimeout(()=>{scrollTo({top:0,behavior:'instant'});cur=0;paint(0);$('door').classList.remove('open')},calm?0:1000)});
}
