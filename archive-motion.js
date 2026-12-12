(()=>{
 const wall=document.querySelector('.ArchiveWall');
 const viewer=document.querySelector('.ArchiveViewer');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const css=getComputedStyle(wall);
 const lime=css.getPropertyValue('--color-accent').trim();
 const white=css.getPropertyValue('--color-foreground').trim();
 const grey=css.getPropertyValue('--color-muted').trim();
 const {sin,cos,PI,round}=Math;
 const tau=2*PI;
 function pixel(c,x,y,color,size=1){
  c.fillStyle=color;
  c.fillRect(round(x),round(y),size,size);
 }

 function globe(c,t){
  const turn=t*.45;
  function point(a,b,marker=false){
   const x=cos(b)*sin(a),y=sin(b),z=cos(a)*cos(b);
   const u=27+20*x+6*y,v=27-6*x+20*y;
   if(marker)pixel(c,u-1.5,v-1.5,lime,4);
   else pixel(c,u,v,z<0?'#353833':white);
  }
  for(const back of [true,false]){
   for(let j=0;j<10;j++){
    const a=turn+j*tau/10;
    if((cos(a)<0)!==back)continue;
    for(let k=-48;k<=48;k++)point(a,k*PI/96);
   }
   for(let j=-2;j<=2;j++)for(let k=0;k<100;k++)
    point((back?1:-1)*PI/2+k*PI/100,j*.46);
  }
  for(let i=0;i<180;i++)pixel(c,27+21*cos(i*tau/180),27+21*sin(i*tau/180),white);
  point(turn,-.46,true);
 }

 // LU4 on the same three-unit grid as Wordmark.svg.
 const logo=['1010010001','1010010011','1010010101','1010010111','1001100001'];
 function wordmark(c,t){
  const phase=t%7;
  for(let y=0;y<5;y++)for(let x=0;x<10;x++){
   if(logo[y][x]==='0')continue;
   const seed=x*37+y*13;
   const d=Math.max(0,1-Math.abs(phase-3.1-x*.07)/1.35);
   const f=d*d*(3-2*d);
   pixel(c,28+x*4+f*22*sin(seed),14+y*4+f*12*cos(seed*7),x>6?lime:white,4);
  }
 }
 function wave(c,t){
  for(let j=0;j<10;j++){
   c.fillStyle=j===5?lime:j%3===0?grey:'#51554d';
   for(let x=0;x<160;x++){
    const f=x/159;
    const amp=sin(PI*f)**2;
    const y=20+j*2+amp*(11*sin(f*12-t*1.6+j*.43)+5*cos(f*21+t*.9));
    c.fillRect(x,round(y),1,1);
   }
  }
 }

 // Orthographic projection. Each voxel keeps its shape as the grid opens.
 const voxels=[];
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)
  voxels.push({x,y,z,accent:y===1 && x===0 && z===0});
 function cube(c,t){
  const angle=PI/4+t*tau/20, ca=cos(angle),sa=sin(angle);
  const tilt=.58, up=cos(tilt),down=sin(tilt);
  const phase=Math.min(1,Math.abs(t%10-5)/2.6);
  const spread=1-phase*phase*(3-2*phase);
  const pitch=13+5*spread,half=5.8;
  function project(x,y,z){
   const front=x*sa+z*ca;
   return [x*ca-z*sa,front*down-y*up,front*up+y*down];
  }
  const axes=[project(1,0,0),project(0,1,0),project(0,0,1)];
  const faces=axes.map(([x,y,d],i)=>{
   const sign=Math.sign(d);
   const u=axes[(i+1)%3],v=axes[(i+2)%3];
   const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[
    half*(x*sign+a*u[0]+b*v[0]),half*(y*sign+a*u[1]+b*v[1])
   ]);
   const light=Math.max(0,Math.min(1,.35+sign*(-.45*x-.42*y+.15*d)));
   const grey=round(54+188*light);
   return {corners,fill:'rgb('+grey+','+grey+','+round(grey*.97)+')',
    accent:i===1?lime:'rgb('+round(50+65*light)+','+round(95+105*light)+',9)'};
  });
  const blocks=voxels.map(({x,y,z,accent})=>{
   const [u,v,depth]=project(x,y,z);
   return {cx:48+pitch*u,cy:48+pitch*v,depth,accent};
  }).sort((a,b)=>a.depth-b.depth);
  for(const block of blocks){
   for(const face of faces){
    c.fillStyle=block.accent?face.accent:face.fill;
    c.beginPath();
    for(const [x,y] of face.corners)c.lineTo(block.cx+x,block.cy+y);
    c.closePath();c.fill();
   }
  }
 }
 function bounce(c,t){
  const fold=(n,l)=>l-Math.abs(l-n%(2*l));
  for(let i=0;i<=120;i+=4){
   const h=i%20===0?5:2;
   pixel(c,5+i,4,grey);c.fillRect(5+i,4,1,h);
   c.fillRect(5+i,42-h,1,h);
  }
  c.fillStyle=white;c.fillRect(5,12,2,10);c.fillRect(7,10,10,2);
  const s=t*28;
  pixel(c,8+fold(s,114),13+fold(s,22),lime,4);
 }

 const scenes=new Map(),visible=new Set();
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(e.isIntersecting)visible.add(e.target);
   else visible.delete(e.target);
  }
  sync();
 });
 for(const [folder,paint,w,h,left] of [
  ['Атмосфера и Планета ру',globe,55,55,68],
  ['Марк итт',wordmark,96,48,21],
  ['Mish',wave,160,58,56],
  ['Разное старое',cube,96,96,28],
  ['Хорошая обувь сайт',bounce,130,46,71]
 ]){
  const cluster=wall.querySelector('[data-folder="'+folder+'"]');
  if(!cluster)continue;
  const canvas=document.createElement('canvas');
  canvas.className='ArchiveInterlude';
  canvas.setAttribute('aria-hidden','true');
  canvas.width=w;canvas.height=h;
  canvas.style.left=left+'%';
  cluster.append(canvas);
  const c=canvas.getContext('2d');
  if(!c)continue;
  scenes.set(canvas,time=>{c.clearRect(0,0,w,h);paint(c,time)});
  observer.observe(canvas);
 }
 let frame=0,last=0;
 function render(now){
  if(now-last>=1000/30){
   for(const el of visible)scenes.get(el)(now/1000);
   last=now;
  }
  frame=requestAnimationFrame(render);
 }
 function sync(){
  cancelAnimationFrame(frame);
  if(!visible.size||document.hidden||viewer.open||wall.classList.contains('is-index'))return;
  if(reduced.matches){for(const el of visible)scenes.get(el)(0);return}
  frame=requestAnimationFrame(render);
 }
 const state=new MutationObserver(sync);
 state.observe(viewer,{attributes:true,attributeFilter:['open']});
 state.observe(wall,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
})();
