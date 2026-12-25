/* The images, in carousel order: [file, width / height, description].
   Add, remove or reorder lines here; the carousel and the ending adapt. */
const PICS=[
['key-visual',.8,'Vì Sao key visual poster: a smiling star walking out of a green bottle'],
['logo',1,'Vì Sao logo post'],
['cover',2.277,'Vì Sao cover image, THPT Nguyễn Huệ'],
['lanyard',1,'Vì Sao lanyard and key strap'],
['the-cassette',.8,'The Cassette artist announcement, styled as a spiral notebook'],
['binz',.8,'Binz artist announcement, styled as a magazine cover'],
['line-up',.8,'Full line-up poster'],
['ticket',1.935,'Concert ticket, 18.01.2025'],
['staff-card',.728,'Organizer staff card'],
['ticket-sale',.8,'Ticket sale announcement, round 1'],
['photobooth',.8,'Photobooth design'],
['stage',1,'Vì Sao stage design'],
['rules',.8,'Event rules'],
['map',1,'Event map']];
const $=s=>document.querySelector(s),R=document.documentElement;
const run=$('#run'),stage=$('#stage'),box=$('#cards'),txt=$('#txt'),svg=$('#lines'),berry=$('#berry'),bob=$('.bob'),end=$('#end'),night=$('.night'),sky=$('.sky'),big=$('#big');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const cards=PICS.map(([f,r,alt],i)=>{const b=document.createElement('button');b.className='c';b.style.zIndex=i+1;b.setAttribute('aria-label',alt+'. Press to enlarge');
  b.innerHTML=`<span><img src="img/${f}.avif" alt=""></span>`;b.onclick=()=>open(i);b.onfocus=()=>{if(b.matches(':focus-visible'))reveal(i)};box.append(b);return b});
const N=cards.length;
/* ending: ten images on the points of a star, the rest linked on around it */
const EXTRA=[[.19,.16,9],[.81,.16,1],[.075,.79,6],[.925,.79,4]],EXTRAP=[[.15,.1,9],[.85,.1,1],[.12,.57,6],[.88,.57,4]];
const links=[];for(let i=0;i<N;i++)links.push(i<10?[i,(i+1)%Math.min(10,N)]:[i,EXTRA[(i-10)%4][2]]);
svg.innerHTML=links.map(()=>'<line pathLength="1"/>').join('');const ln=[...svg.children];
let W,H,L,ch,top0,off,maxS,finLen,flow,goal=[],cur=0,last=0,walk=0,face=-1;
function size(){
  W=R.clientWidth;H=stage.clientHeight;flow=W<900||innerHeight<520;
  if(document.body.classList.toggle('flow',flow)){if(txt.parentNode===stage)run.before(txt)}else if(txt.parentNode!==stage)stage.insertBefore(txt,svg);
  H=stage.clientHeight;L=W*(flow?.055:.0535);ch=flow?Math.min(H*.6,W*1.02):H*.482;top0=flow?H*.5-ch*.44:H*.487;
  if(!flow){const b=txt.offsetTop+txt.offsetHeight+10;if(b>top0){top0=b;ch=Math.min(ch,H-b-H*.03)}}
  let o=0;off=PICS.map(p=>{const v=o;o+=(p[1]+.016)*ch;return v});
  cards.forEach((c,i)=>{c.style.width=PICS[i][1]*ch+'px';c.style.height=ch+'px'});
  maxS=Math.max(0,off[N-1]-Math.max(0,W-2*L-PICS[N-1][1]*ch));finLen=H*1.7;
  run.style.height=maxS+finLen+H*1.25+'px';
  const P=flow&&W<H,rx=W*(P?.38:.405),ry=H*(P?.31:.39),cy=H*(P?.4:.525),sd=P?Math.min(W*.2,H*.12):Math.min(H*.185,W*.1);
  goal=PICS.map((p,i)=>{let x,y;if(i<10){const a=(-90+36*i)*Math.PI/180,q=i%2?.57:1;x=W/2+Math.cos(a)*rx*q;y=cy+Math.sin(a)*ry*q}else{const e=(P?EXTRAP:EXTRA)[(i-10)%4];x=W*e[0];y=H*e[1]}
    const h=sd/Math.sqrt(p[1]);const hw=h*p[1]/2+W*.03;x=cl(x,hw,W-hw);return{x,y,s:h/ch,r:[-5,4,-3,6,-4,3,-6,5,-3,4][i%10]}});
  links.forEach(([a,b],i)=>{const l=ln[i];l.setAttribute('x1',goal[a].x);l.setAttribute('y1',goal[a].y);l.setAttribute('x2',goal[b].x);l.setAttribute('y2',goal[b].y)});
  stage.style.setProperty('--b',(flow?Math.min(H*.17,150):Math.min(H*.115,130))+'px');draw()}
const soft=(u,k)=>u/k>30?u:k*Math.log(1+Math.exp(u/k));
function draw(){
  const s=cl(cur,0,maxS),f=cl((cur-maxS-H*.12)/finLen),k=ch*(.02+.42*cl(s/ch)),n=ease(cl(f*2.2));
  for(let i=0;i<N;i++){
    const w=PICS[i][1]*ch,x=i?L+soft(off[i]-s,k):L,far=cl((x-Math.max(W*.62,W-L-w+2))/(W*.4)),g=goal[i],t=ease(cl((f-.05-i*.018)/.42));
    const sc=mix(1,g.s,t),ro=mix(far*5,g.r,t),cx=mix(x+w/2,g.x,t),cy=mix(top0+ch/2+far*ch*.07,g.y,t)-Math.sin(Math.PI*t)*H*.1;
    const c=cards[i];c.style.visibility=x>W+w*.2&&!t?'hidden':'';c.style.transform=`translate(${cx}px,${cy}px) rotate(${ro}deg) scale(${sc}) translate(-50%,-50%)`;
    c.style.setProperty('--e',t?(t*3/sc).toFixed(2):0)}
  document.body.classList.toggle('fin',f>.7);
  night.style.opacity=n;
  if(!flow){txt.style.opacity=1-ease(cl(f*4));txt.style.transform=`translateY(${-f*H*.3}px)`;txt.style.pointerEvents=f>.1?'none':''}else txt.style.cssText='';
  ln.forEach((l,i)=>l.style.strokeDashoffset=1-cl((f-.6-i*.017)/.1));
  ln.forEach((l,i)=>l.style.opacity=f>.6+i*.017?1:0);
  sky.style.setProperty('--r',cur*.035+'deg');
  end.style.opacity=cl((f-.72)/.15);
  /* the star walks along the top of the images, then hops into the middle of the constellation */
  const bw=berry.offsetWidth,bh=berry.offsetHeight,p=s/(maxS||1),t=ease(cl((f-.08)/.5)),P=flow&&W<H;
  const x=mix(mix(W*(flow?.1:.58),W-L-bw*1.1,p),W/2-bw/2,t),y=mix(top0-bh*.985,H*(P?.4:.5)-bh*(P?.62:1.25),t)-Math.sin(Math.PI*t)*H*.16;
  berry.style.transform=`translate(${x}px,${y}px) rotate(${360*t}deg) scale(${mix(1,P?.6:1.3,t)}) scaleX(${face})`;
}
function pose(now){const sw=Math.sin(walk),idle=calm?0:Math.sin(now/420);const a=Math.min(1,Math.abs(vel)/3);
  bob.style.transform=`translateY(${-Math.abs(sw)*5*a}%) rotate(${sw*5*a+idle*2.2}deg)`;
  bob.children[0].style.transform=`rotate(${sw*24*a}deg)`;bob.children[1].style.transform=`rotate(${-sw*24*a}deg)`;
  bob.children[2].style.transform=`rotate(${-sw*16*a+idle*7}deg)`;bob.children[3].style.transform=`rotate(${-sw*16*a-idle*9}deg)`}
let vel=0,on=false;
function tick(now){const want=scrollY-run.offsetTop,d=want-cur,m=calm?1:1-Math.exp(-Math.min(60,now-last||16)/95);last=now;
  const st=Math.abs(d)<.3?d:d*m;cur+=st;vel=mix(vel,st,.25);walk+=st*.022;if(Math.abs(st)>.6)face=st<0?1:-1;
  if(Math.abs(d)>.01)draw();if(H&&stage.getBoundingClientRect().top<H)pose(now);requestAnimationFrame(tick)}
/* sideways swipes and arrow keys also move the carousel */
stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();scrollBy(0,e.deltaX)}},{passive:false});
let tx,ty;stage.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchmove',e=>{const a=e.touches[0].clientX,b=e.touches[0].clientY;if(Math.abs(a-tx)>Math.abs(b-ty))scrollBy(0,(tx-a)*1.5);tx=a;ty=b},{passive:true});stage.style.touchAction='pan-y';
function reveal(i){if(cur>maxS+H*.6)return;scrollTo({top:run.offsetTop+cl(off[i]-(i?ch*.35:0),0,maxS),behavior:calm?'auto':'smooth'})}
addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;if(big.open){show(at+d);return}e.preventDefault();scrollBy({top:d*ch*.95,behavior:calm?'auto':'smooth'})});
/* enlarge */
let at=0;const bi=big.querySelector('img');
function show(i){at=(i+N)%N;const[f,,alt]=PICS[at];bi.style.setProperty('--t',(i%2?3:-3)+'deg');bi.src=`img/big/${f}.avif`;bi.alt=alt;bi.style.animation='none';bi.offsetWidth;bi.style.animation=''}
function open(i){show(i);big.showModal()}
big.onclick=e=>{const c=e.target.className;c==='pv'?show(at-1):c==='nx'?show(at+1):big.close()};
/* every little "why" gives off stars */
const COL=['#2a6fff','#ff4ddb','#0aa30a','#fcdc00'];
function burst(b,n=7){if(calm)return;const p=txt.getBoundingClientRect(),r=b.getBoundingClientRect();for(let i=0;i<n;i++){const s=document.createElement('i'),a=Math.PI*2*i/n+Math.random(),d=26+Math.random()*34;s.className='sp';
  s.style.cssText=`left:${r.x-p.x+r.width/2}px;top:${r.y-p.y+r.height/2}px;--s:${9+Math.random()*13}px;--c:${COL[i%4]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;--dr:${Math.random()*260-130}deg`;txt.append(s);s.onanimationend=()=>s.remove()}}
const whys=[...txt.querySelectorAll('b')];whys.forEach((b,i)=>{b.style.setProperty('--c',['#fcdc00','#ff4ddb77','#7fa2f8aa','#7dcb63aa'][i%4]);b.onpointerenter=b.onclick=()=>burst(b);setTimeout(()=>{b.classList.add('lit');burst(b,5)},900+i*330)});
stage.addEventListener('pointermove',e=>{if(calm||e.pointerType==='touch')return;sky.style.setProperty('--mx',(e.clientX/W-.5)*-22+'px');sky.style.setProperty('--my',(e.clientY/H-.5)*-16+'px')});
addEventListener('resize',size);document.fonts.ready.then(size);size();cur=scrollY-run.offsetTop;draw();requestAnimationFrame(tick);
