function createArchiveGraph({works,open,t,eyeId,eyeStudy,reduced}){
 const root=document.querySelector('.Graph');
 const stage=root.querySelector('.GraphStage'),plane=root.querySelector('.GraphPlane');
 const wires=plane.querySelector('svg'),info=root.querySelector('.GraphInfo');
 root.querySelector('.GraphHint').textContent=t('Разведи пальцы или нажми +','Pinch out or tap +');
 const [minus,reset,plus]=root.querySelectorAll('button');
 minus.ariaLabel=t('Отдалить','Zoom out');
 reset.ariaLabel=t('Показать всё','Fit all');
 plus.ariaLabel=t('Приблизить','Zoom in');
 const groups=new Map(),edges=[],points=[];
 const tags=[/логотип|фирменный знак/i,/шрифт|типограф/i,/баннер/i,/визитк/i,/фирменн.*паттерн/i,/фирменн.*футболк/i,/^сайт_|интерфейс|главная страница сайта|архитектура сайта/i,/айдентик/i];
 let zoom=1,fit=1,x=0,y=0,width=0,height=0,active=null,viewerOpen=false;
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function line(a,b,cross=false){
  const el=document.createElementNS(wires.namespaceURI,'line');
  for(const [key,value] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y}))el.setAttribute(key,value);
  if(cross)el.classList.add('cross');
  wires.append(el);edges.push({a,b,el,cross});
 }
 function highlight(p){
  if(p===active)return;
  active=p;
  const linked=new Set();
  for(const e of edges){
   const on=p&&(e.cross?(e.a===p||e.b===p):e.a.group===p.group);
   e.el.classList.toggle('lit',!!on);
   if(on&&e.cross)linked.add(e.a===p?e.b:e.a);
  }
  for(const n of points){
   n.el.classList.toggle('lit',!!p&&(p.group===n.group||linked.has(n)));
   n.el.classList.toggle('current',n===p);
  }
  root.classList.toggle('inspecting',!!p);
  info.textContent=p?p.w.number+' / '+String(p.group.length).padStart(2,'0')+t(' в подборке',' in set'):
   groups.size+t(' подборок',' sets')+'  ·  '+points.length+t(' работ',' works');
 }
 function build(){
  for(const w of works){
   if(!groups.has(w.folder))groups.set(w.folder,[]);
   const group=groups.get(w.folder),el=document.createElement('button');
   el.type='button';el.className='GraphNode';el.ariaLabel=w.label;
   const img=w.id===eyeId?eyeStudy():new Image();
   if(w.id!==eyeId){img.src='assets/graph/'+w.id+'.jpg';img.alt='';img.draggable=false;}
   el.append(img);plane.append(el);
   const p={w,el,group,tag:tags.findIndex(re=>re.test(w.title))};
   group.push(p);points.push(p);
   el.onpointerenter=e=>{if(!pointers.size&&!touches.size&&e.pointerType!=='touch')highlight(p)};
   el.onpointerleave=()=>{if(!pointers.size&&!touches.size&&active===p)highlight(null)};
   el.onfocus=()=>{
    if(viewerOpen||!el.matches(':focus-visible'))return;
    highlight(p);
    const u=x+p.x*fit*zoom,v=y+p.y*fit*zoom;
    if(u<24||v<24||u>width-24||v>height-24)center(p);
   };
   el.onclick=e=>{if(e.detail&&dragged)return;highlight(p);open(w,el)};
  }
  // Sunflower layout inside each set. Pack the resulting circles from the centre out.
  const placed=[];
  for(const group of [...groups.values()].sort((a,b)=>b.length-a.length)){
   const r=31*Math.sqrt(group.length)+24;
   let best=Infinity,spot;
   for(let i=0;i<10000;i++){
    const a=2.399963*i,d=18*Math.sqrt(i);
    const candidate={x:d*Math.cos(a),y:d*Math.sin(a),r};
    const cost=Math.hypot(candidate.x*.61,candidate.y);
    if(cost>=best||placed.some(g=>distance(g,candidate)<g.r+r+14))continue;
    best=cost;spot=candidate;
   }
   placed.push(spot);
   group.forEach((p,i)=>{
    const a=i*2.399963+group.length,d=i===0?0:31*Math.sqrt(i+1);
    p.x=spot.x+d*Math.cos(a);p.y=spot.y+d*Math.sin(a);
    p.el.style.left=p.x+'px';p.el.style.top=p.y+'px';
    if(i){
     const close=group.slice(0,i).sort((a,b)=>distance(a,p)-distance(b,p));
     line(p,close[0]);
     if(i%3===0&&close[1])line(p,close[1]);
    }
   });
  }
  const pairs=new Set();
  for(const p of points){
   if(p.tag<0)continue;
   const near=points.filter(n=>n.group!==p.group&&n.tag===p.tag).sort((a,b)=>distance(a,p)-distance(b,p))[0];
   if(!near)continue;
   const key=[p.w.folder,near.w.folder].sort().join('/')+p.tag;
   if(!pairs.has(key)){pairs.add(key);line(p,near,true)}
  }
  active=undefined;highlight(null);
 }
 function draw(){
  const s=fit*zoom;
  x=clamp(x,30-s*bounds.right,width-30-s*bounds.left);
  y=clamp(y,30-s*bounds.bottom,height-30-s*bounds.top);
  plane.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
  reset.textContent=Math.round(zoom*100)+'%';
  root.classList.toggle('GraphFit',zoom===1);
 }
 const bounds={};
 let portrait=false;
 function layout(resetView=false){
  if(root.hidden)return;
  const previousWidth=width,previousHeight=height,oldScale=fit*zoom;
  let sceneX=(previousWidth/2-x)/oldScale,sceneY=(previousHeight/2-y)/oldScale;
  const keep=!resetView&&previousWidth>0&&previousHeight>0&&zoom>1;
  width=stage.clientWidth;height=stage.clientHeight;
  if(!width||!height)return;
  if(portrait!==(height>width)){
   [sceneX,sceneY]=[sceneY,sceneX];
   portrait=!portrait;
   for(const p of points){
    [p.x,p.y]=[p.y,p.x];
    p.el.style.left=p.x+'px';p.el.style.top=p.y+'px';
   }
   for(const {a,b,el} of edges){
    el.setAttribute('x1',a.x);el.setAttribute('y1',a.y);
    el.setAttribute('x2',b.x);el.setAttribute('y2',b.y);
   }
  }
  const xx=points.map(p=>p.x),yy=points.map(p=>p.y);
  bounds.left=Math.min(...xx)-30;bounds.right=Math.max(...xx)+30;
  bounds.top=Math.min(...yy)-30;bounds.bottom=Math.max(...yy)+30;
  fit=Math.min(width/(bounds.right-bounds.left),height/(bounds.bottom-bounds.top));
  if(keep){
   x=width/2-sceneX*fit*zoom;y=height/2-sceneY*fit*zoom;
  }else{
   zoom=1;x=(width-fit*(bounds.left+bounds.right))/2;y=(height-fit*(bounds.top+bounds.bottom))/2;
  }
  draw();
 }
 function center(p){
  x=width/2-p.x*fit*zoom;y=height/2-p.y*fit*zoom;draw();
 }
 function scale(k,u=width/2,v=height/2,nextX=u,nextY=v){
  const next=clamp(zoom*k,1,Math.max(6,3/fit));
  if(next===1){layout(true);return}
  x=nextX+(x-u)*next/zoom;y=nextY+(y-v)*next/zoom;zoom=next;
  draw();
 }
 minus.onclick=()=>scale(1/1.6);plus.onclick=()=>scale(1.6);reset.onclick=()=>layout(true);
 stage.addEventListener('wheel',e=>{
  e.preventDefault();
  const r=stage.getBoundingClientRect();
  scale(Math.exp(-clamp(e.deltaY,-150,150)*.0035),e.clientX-r.left,e.clientY-r.top);
 },{passive:false});
 const pointers=new Map();
 let touches=new Map(),dragged=false,start;
 function point(e){return {x:e.clientX,y:e.clientY}}
 stage.onpointerdown=e=>{
  if(e.pointerType==='touch'||e.button!==0)return;
  if(!pointers.size){dragged=false;start=point(e)}
  pointers.set(e.pointerId,point(e));
 };
 stage.onpointermove=e=>{
  const prev=pointers.get(e.pointerId);
  if(!prev)return;
  const now=point(e);
  if(!dragged&&distance(start,now)<5)return;
  if(!dragged){dragged=true;stage.setPointerCapture(e.pointerId);highlight(null)}
  pointers.set(e.pointerId,now);
  x+=now.x-prev.x;y+=now.y-prev.y;draw();
 };
 const release=e=>pointers.delete(e.pointerId);
 window.addEventListener('pointerup',release);
 window.addEventListener('pointercancel',release);

 // Handle the graph's gestures directly; don't hand a two-finger gesture to page zoom.
 const onStage=list=>new Map(Array.from(list).filter(t=>stage.contains(t.target)).map(t=>[t.identifier,point(t)]));
 const stopNative=e=>{if(e.cancelable)e.preventDefault()};
 stage.addEventListener('touchstart',e=>{
  const current=onStage(e.touches);
  if(!touches.size){dragged=false;start=current.values().next().value}
  if(current.size>=2){stopNative(e);dragged=true;highlight(null)}
  touches=current;
 },{passive:false});
 stage.addEventListener('touchmove',e=>{
  const current=onStage(e.touches);
  if(!current.size)return;
  const pair=[...current].filter(([id])=>touches.has(id)).slice(0,2);
  if(current.size>=2){
   stopNative(e);dragged=true;
   if(pair.length===2){
    const [[aId,a],[bId,b]]=pair,pa=touches.get(aId),pb=touches.get(bId);
    const r=stage.getBoundingClientRect();
    const oldX=(pa.x+pb.x)/2-r.left,oldY=(pa.y+pb.y)/2-r.top;
    const newX=(a.x+b.x)/2-r.left,newY=(a.y+b.y)/2-r.top;
    scale(distance(a,b)/Math.max(1,distance(pa,pb)),oldX,oldY,newX,newY);
   }
  }else if(pair.length){
   const [[id,now]]=pair,previous=touches.get(id);
   if(dragged||start&&distance(start,now)>=5){
    stopNative(e);
    if(!dragged){dragged=true;highlight(null)}
    x+=now.x-previous.x;y+=now.y-previous.y;draw();
   }else return;
  }
  touches=current;
 },{passive:false});
 function endTouches(e){
  if(dragged)stopNative(e);
  touches=onStage(e.touches);
 }
 stage.addEventListener('touchend',endTouches,{passive:false});
 stage.addEventListener('touchcancel',endTouches,{passive:false});
 for(const type of ['gesturestart','gesturechange','gestureend'])stage.addEventListener(type,stopNative,{passive:false});
 stage.onkeydown=e=>{
  if(e.key==='+'||e.key==='=')scale(1.6);
  if(e.key==='-')scale(1/1.6);
  if(e.key==='0')layout(true);
 };
 new ResizeObserver(()=>{if(!root.hidden&&(width!==stage.clientWidth||height!==stage.clientHeight))layout()}).observe(stage);
 return {
  get hidden(){return root.hidden},
  setViewerOpen(open){viewerOpen=open},
  show(starts){
   if(!points.length)build();
   document.body.classList.add('GraphOpen');root.hidden=false;layout();
   if(reduced.matches)return;
   const rect=stage.getBoundingClientRect();
   points.forEach((p,i)=>{
    const r=starts[i],visible=r&&r.bottom>0&&r.top<innerHeight;
    const dx=visible?(r.left+r.width/2-rect.left-x)/fit-p.x:-p.x*.15;
    const dy=visible?(r.top+r.height/2-rect.top-y)/fit-p.y:-p.y*.15;
    p.el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+(visible?r.width/(fit*36):.5)+')',opacity:visible?1:0},{transform:'none',opacity:1}],{duration:540+i%8*17,easing:'cubic-bezier(.2,.7,.25,1)'});
   });
   wires.animate([{opacity:0},{opacity:1}],{duration:700});
  },
  hide(){root.hidden=true;document.body.classList.remove('GraphOpen');highlight(null);pointers.clear();touches.clear()}
 };
}
