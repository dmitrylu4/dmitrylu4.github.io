(()=>{
const ru=new URLSearchParams(location.search).get('lang')==='ru';
const t=(a,b)=>ru?a:b, q=s=>document.querySelector(s);
document.documentElement.lang=t('ru','en');
document.title=t('Архив · LU4','Archive · LU4');
q('h1').textContent=t('Архив','Archive');
q('.BackLink span').textContent=t('На главную','Back to home');
q('.BackLink').ariaLabel=t('На главную','Back to home');
q('.BackLink').href=t('./?lang=ru','./');
q('.ArchiveClose').ariaLabel=t('Закрыть','Close');
q('.ArchiveTop').textContent=t('↑ Наверх','↑ Back to top');

const works=window.LU4_ARCHIVE||[];
if(!works.length)return;
const wall=q('.ArchiveWall'), dialog=q('.ArchiveViewer');
const node=(tag,cls,label)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(label)n.textContent=label;return n};
const image=(src,w,h,loading='lazy',alt='')=>Object.assign(node('img'),{src:'assets/'+src,loading,decoding:'async',width:w,height:h,alt});
// Small originals need at least two source pixels per CSS pixel, even on desktop.
function updateDensity(){
 document.documentElement.style.setProperty('--archive-density',Math.max(2,window.devicePixelRatio || 1));
}
updateDensity();
window.addEventListener('resize',updateDensity);
function sizeLimit(w,limit){
 const width=Math.min(limit,w.fullWidth);
 return !w.video && Math.max(w.fullWidth,w.fullHeight)<=800
  ? 'min('+width+'px, calc('+w.fullWidth+'px / var(--archive-density)))'
  : width+'px';
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const animatedImages=new Map();
const packs=new Map();
works.forEach((w,i)=>{
 w.number=String(i+1).padStart(3,'0');
 w.label=t('Работа ','Work ')+w.number;
 if(!packs.has(w.folder))packs.set(w.folder,[]);
 const pack=packs.get(w.folder);pack.push(w);
});
let origin=null;
const cuts={
 'Новое':{0:[3,'signal'],3:[2,'symbols'],5:[2,'duet'],7:[2,'notes']},
 'Атмосфера и Планета ру':{0:[1,'cover'],1:[2,'duet'],3:[2,'spread'],5:[3,'notes'],8:[3,'duet'],11:[1,'strip'],22:[1,'cover'],23:[2,'offset'],25:[3,'notes']},
 'Usmall':{0:[2,'duet'],2:[1,'cover'],3:[3,'notes'],6:[2,'offset']}
};
const aspect=w=>w.fullWidth/w.fullHeight;
function nextCut(items,i,rowIndex,packIndex){
 const w=items[i], next=items[i+1], after=items[i+2];
 if(!next || aspect(w)>2.6)return [1,aspect(w)>2.6?'strip':'cover'];
 if(aspect(next)>3.1)return [1,'brief'];
 if(w.video)return [2,'offset'];
 if(aspect(w)<.82 && aspect(next)>.94)return [2,'duet'];
 if(after && aspect(w)<1.9 && aspect(next)<1.9 && aspect(after)<1.75 && !after.video && (rowIndex+packIndex)%4===1)return [3,'notes'];
 const variants=['spread','offset','center','shift','duet'];
 return [2,variants[(rowIndex*2+packIndex)%variants.length]];
}
const visibleClips=new Set();
function syncClip(clip){
 if(document.hidden || dialog.open || !visibleClips.has(clip))clip.pause();
 else clip.play().catch(()=>{}); // Keep the poster if autoplay is blocked.
}
const syncClips=()=>visibleClips.forEach(syncClip);
const observer=new IntersectionObserver(entries=>{
 for(const {target,intersectionRatio} of entries){
  if(intersectionRatio>=.15)visibleClips.add(target);
  else visibleClips.delete(target);
  syncClip(target);
 }
},{threshold:.15});
document.addEventListener('visibilitychange',syncClips);
const eyeId='3dba5d2eaa36b3';
const eyeStudy=()=>q('#EyeStudy').content.firstElementChild.cloneNode(true);
const iconStudyId='427b00e3c924a0';
function iconStudy(){
 const el=q('#IconStudy').content.firstElementChild.cloneNode(true);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const size=new ResizeObserver(([entry])=>el.style.setProperty('--icon-scale',entry.contentRect.width/98));
 const scan=()=>{if(!motion.matches)el.classList.add('ExperienceScan')};
 let timer;
 const visibility=new IntersectionObserver(([entry])=>{
  clearInterval(timer);
  if(entry.isIntersecting){
   scan();
   if(!motion.matches)timer=setInterval(scan,4200);
  }
 });
 el.addEventListener('animationend',e=>{if(e.animationName==='PanelProfileRight')el.classList.remove('ExperienceScan')});
 el.addEventListener('pointerenter',scan);
 size.observe(el);visibility.observe(el);
 el.dispose=()=>{clearInterval(timer);size.disconnect();visibility.disconnect()};
 return el;
}
let packIndex=0;
for(const [folder,items] of packs){
 const cluster=node('section','ArchiveCluster');cluster.dataset.folder=folder;cluster.setAttribute('aria-label',folder);
 let i=0, rowIndex=0;
 while(i<items.length){
  const stops=cuts[folder]||{};
  const [size,layout]=stops[i]||nextCut(items,i,rowIndex,items[0].layoutIndex??packIndex);
  const nextStop=Math.min(items.length,...Object.keys(stops).map(Number).filter(x=>x>i));
  const count=Math.min(nextStop-i,size);
  const row=node('div','ArchiveRow n'+count+' '+layout);
  for(const w of items.slice(i,i+count)) {
   const tile=node('article','ArchiveTile');
   const hit=node('button','TileHit');hit.type='button';hit.dataset.work=w.id;
   hit.setAttribute('aria-label',w.video?t('Видео: ','Video: ')+w.label:w.label);
   if(w.video)hit.dataset.video='';
   const visual=node('span','TileImage');
   tile.style.setProperty('--native',sizeLimit(w,Math.min(w.previewWidth??w.w,w.w)));
   tile.style.setProperty('--aspect',w.fullWidth/w.fullHeight);
   if(w.id===eyeId)visual.append(eyeStudy());
   else {
    const leading=w.number==='001';
    const thumb=image(leading?w.full:w.thumb,w.w,w.h,leading?'eager':'lazy');
    if(w.poster){
     animatedImages.set(w,thumb);
     if(!reduced.matches)thumb.src='assets/'+w.full;
    }
    if(leading)thumb.fetchPriority='high';
    if(!leading && w.fullWidth>w.w && !w.video && !w.poster){
     thumb.sizes='(min-width:1360px) 600px, (min-width:900px) 44vw, 85vw';
     thumb.srcset='assets/'+w.thumb+' '+w.w+'w, assets/'+w.full+' '+w.fullWidth+'w';
    }
    visual.append(thumb);
    mountStudy(w,visual);
   }
   if(w.id===iconStudyId)visual.append(iconStudy());
   if(w.video){
    const clip=node('video');
    clip.muted=true;clip.loop=true;clip.playsInline=true;clip.preload='none';
    clip.src='assets/'+w.video;
    clip.setAttribute('aria-hidden','true');
    clip.addEventListener('playing',()=>clip.classList.add('playing'),{once:true});
    visual.append(clip);observer.observe(clip);
   }
   hit.append(visual,node('span','TileIndex',w.number));
   hit.onclick=()=>overview?setMode(false,hit):open(w,hit);
   tile.append(hit);row.append(tile);
  }
  cluster.append(row);i+=count;rowIndex++;
 }
 wall.append(cluster);packIndex++;
}
wall.hidden=false;q('.ArchiveEnd').hidden=false;
q('.ArchiveCount').textContent=t('Работ: ','Works: ')+works.length;
const [wallMode,graphMode,indexMode]=document.querySelectorAll('.ArchiveModes button');
wallMode.textContent=t('Стена','Wall');
indexMode.textContent=t('Обзор','Index');
graphMode.textContent=t('Граф','Graph');
const graph=createArchiveGraph({works,open,t,eyeId,eyeStudy,reduced:matchMedia('(prefers-reduced-motion: reduce)')});
let graphY=0;
graphMode.onclick=()=>{
 if(!graph.hidden)return;
 graphY=scrollY;
 history.replaceState(null,'',location.pathname+location.search+'#graph');
 const starts=overview?[...wall.querySelectorAll('.TileImage')].map(img=>img.getBoundingClientRect()):[];
 wallMode.setAttribute('aria-pressed','false');
 indexMode.setAttribute('aria-pressed','false');
 graphMode.setAttribute('aria-pressed','true');
 graph.show(starts);
};
const scale=q('.ArchiveScale');
scale.ariaLabel=t('Прокрутка архива','Scroll archive');

let overview=false, previousY=0;
function syncAnimatedImages(){
 for(const [w,img] of animatedImages)img.src='assets/'+(overview||reduced.matches?w.thumb:w.full);
}
reduced.addEventListener('change',syncAnimatedImages);
function setMode(index,target){
 if(!graph.hidden){
  graph.hide();
  history.replaceState(null,'',location.pathname+location.search);
  graphMode.setAttribute('aria-pressed','false');
  (overview?indexMode:wallMode).setAttribute('aria-pressed','true');
  scrollTo({top:graphY,behavior:'instant'});
 }
 if(index===overview)return;
 if(index)previousY=scrollY;
 overview=index;
 syncAnimatedImages();
 wall.classList.toggle('is-index',index);
 wallMode.setAttribute('aria-pressed',String(!index));
 indexMode.setAttribute('aria-pressed',String(index));
 if(target){
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'center',behavior:'instant'});
  if(!reduced.matches)target.animate([{opacity:.35},{opacity:1}],{duration:320});
 }else scrollTo({top:index?0:previousY,behavior:'instant'});
 updateScale();
}
wallMode.onclick=()=>setMode(false);
indexMode.onclick=()=>setMode(true);
function distance(){return Math.max(1,document.documentElement.scrollHeight-innerHeight)}
function updateScale(){
 const progress=scrollY/distance();
 scale.value=Math.round(progress*1000);
 scale.setAttribute('aria-valuetext',Math.round(progress*100)+'%');
}
scale.oninput=()=>scrollTo({top:scale.valueAsNumber*distance()/1000,behavior:'instant'});
window.addEventListener('scroll',updateScale,{passive:true});
new ResizeObserver(updateScale).observe(wall);
if(location.hash==='#graph')graphMode.click();
const viewerNav=q('.ViewerNav'),prevWork=q('[data-viewer-prev]'),nextWork=q('[data-viewer-next]'),viewerPosition=q('.ViewerPosition');
const viewerMedia=q('.ViewerMedia');
viewerNav.ariaLabel=t('Связанные работы','Related works');
prevWork.ariaLabel=t('Предыдущая связанная работа','Previous related work');
nextWork.ariaLabel=t('Следующая связанная работа','Next related work');
let series=[],position=-1,swipe=null;
let wanted=-1,turn=0,slide=null;
const nearby=new Map();
function makeViewerImage(w){
 const full=image(w.poster&&reduced.matches?w.poster:w.full,w.fullWidth,w.fullHeight,'eager',w.label);
 full.style.maxWidth='min(94vw, '+sizeLimit(w,w.viewerWidth??w.fullWidth)+')';
 return full;
}
const isViewerImage=w=>w&&!w.video&&w.id!==eyeId&&w.id!==iconStudyId;
function warmNeighbors(){
 nearby.clear();
 if(viewerNav.hidden)return;
 for(const i of [position-1,position+1]){
  const w=series[i];
  if(isViewerImage(w))nearby.set(w,makeViewerImage(w));
 }
}
function open(w,trigger){
 origin=trigger;
 series=!graph.hidden&&trigger?.closest('.Graph')?(packs.get(w.folder)||[]):[];
 position=wanted=series.indexOf(w);
 const browse=position>=0&&series.length>1;
 viewerNav.hidden=!browse;
 dialog.classList.toggle('has-sequence',browse);
 showWork(w);
 graph.setViewerOpen(!graph.hidden);
 dialog.showModal();
 warmNeighbors();
 syncClips();
}
async function navigateWork(step){
 const target=wanted+step;
 if(viewerNav.hidden||target<0||target>=series.length)return;
 wanted=target;
 const token=++turn;
 if(target===position)return;
 const w=series[target];
 const full=isViewerImage(w)?nearby.get(w)||makeViewerImage(w):null;
 if(full&&!(full.complete&&full.naturalWidth)){
  // Keep the current work on screen while the next file decodes.
  try{await full.decode()}catch{}
 }
 if(token!==turn||!dialog.open)return;
 const direction=Math.sign(target-position);
 position=target;
 showWork(w,full);
 slide?.cancel();
 if(!reduced.matches){
  slide=viewerMedia.firstElementChild?.animate([
   {transform:'translateX('+(direction*14)+'px)',opacity:.68},
   {transform:'translateX(0px)',opacity:1}
  ],{duration:230,easing:'cubic-bezier(.22,.72,.24,1)'});
 }
 warmNeighbors();
}
prevWork.onclick=()=>navigateWork(-1);
nextWork.onclick=()=>navigateWork(1);
function showWork(w,preparedImage){
 q('#archive-title').textContent=w.number;
 if(!viewerNav.hidden){
  viewerPosition.textContent=(position+1)+' / '+series.length;
  viewerPosition.ariaLabel=t('Работа '+(position+1)+' из '+series.length,'Work '+(position+1)+' of '+series.length);
  prevWork.disabled=position===0;
  nextWork.disabled=position===series.length-1;
 }
 const media=q('.ViewerMedia');
 media.querySelector('.IconStudy')?.dispose();
 if(w.id===eyeId){
  media.replaceChildren(eyeStudy());
 } else if(w.id===iconStudyId){
  media.replaceChildren(iconStudy());
 } else if(w.video){
  const video=node('video');video.controls=true;video.muted=true;video.autoplay=true;video.loop=true;video.preload='metadata';video.playsInline=true;video.poster='assets/'+w.full;video.src='assets/'+w.video;
  video.setAttribute('aria-label',w.label);media.replaceChildren(video);
 } else {
  media.replaceChildren(preparedImage||makeViewerImage(w));
  mountStudy(w,media);
 }

 dialog.scrollTop=0;
}
dialog.addEventListener('keydown',e=>{
 if(viewerNav.hidden||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('video'))return;
 const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!step)return;
 e.preventDefault();
 navigateWork(step);
});
// Keep native video controls, vertical movement, and two-finger pinch separate.
viewerMedia.addEventListener('touchstart',e=>{
 swipe=null;
 if(viewerNav.hidden||e.touches.length!==1||e.target.closest('video')||(window.visualViewport?.scale||1)>1.02)return;
 const t=e.changedTouches[0];swipe={id:t.identifier,x:t.clientX,y:t.clientY,axis:null};
},{passive:true});
viewerMedia.addEventListener('touchmove',e=>{
 if(!swipe)return;
 if(e.touches.length!==1){swipe=null;return}
 const t=Array.from(e.changedTouches).find(t=>t.identifier===swipe.id);
 if(!t)return;
 const dx=Math.abs(t.clientX-swipe.x),dy=Math.abs(t.clientY-swipe.y);
 if(!swipe.axis&&Math.max(dx,dy)>9)swipe.axis=dx>dy*1.25?'horizontal':'vertical';
 if(swipe.axis==='horizontal'&&e.cancelable)e.preventDefault();
},{passive:false});
viewerMedia.addEventListener('touchend',e=>{
 const start=swipe;swipe=null;
 if(!start||start.axis==='vertical')return;
 const t=Array.from(e.changedTouches).find(t=>t.identifier===start.id);
 if(!t)return;
 const dx=t.clientX-start.x,dy=t.clientY-start.y;
 if(Math.abs(dx)<44||Math.abs(dx)<Math.abs(dy)*1.3)return;
 if(e.cancelable)e.preventDefault();
 navigateWork(dx<0?1:-1);
},{passive:false});
viewerMedia.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
q('[data-close]').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{++turn;slide?.cancel();slide=null;nearby.clear();swipe=null;series=[];position=wanted=-1;viewerNav.hidden=true;dialog.classList.remove('has-sequence');syncClips();q('.ViewerMedia .IconStudy')?.dispose();q('.ViewerMedia').replaceChildren();origin?.focus({preventScroll:true});graph.setViewerOpen(false)});
dialog.onclick=e=>{if(e.target===dialog){const a=dialog.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)dialog.close()}};
})();
