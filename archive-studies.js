// Coordinates are fractions of the original artwork, independent of gallery order.
const mountStudy=(()=>{
 const studies={
  '586fbd78aa9aa8':'Cat',
  f95e0643c6bf00:'Signal',edba903441f856:'Sound','96543eb6801e58':'Lamp',
  '7abb03043745f3':'Face',b30e549900c974:'Sun','676482d9ffcab4':'Journey',
  c0d7ed2c489b8c:'Tide',c5dbe3c45055cf:'Spectrum',a939777b031009:'Fir',
  '063195a1062e83':'Bars','7aca522bf5f7a9':'Arrow',ab1d0d02785f5a:'Orbit'
 };
 const watch=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('running',entry.isIntersecting);
 });
 return (w,container)=>{
  const name=studies[w.id];
  if(!name)return;
  const layer=document.createElement('span');
  layer.className='Study '+name;
  layer.setAttribute('aria-hidden','true');
  const count={Cat:2,Fir:4,Bars:5,Signal:4,Face:2,Journey:2}[name]||1;
  for(let i=0;i<count;i++){
   const part=document.createElement('i');
   part.style.setProperty('--i',i);
   layer.append(part);
  }
  if(container.classList.contains('ViewerMedia')){
   layer.classList.add('running');
  }else watch.observe(layer);
  container.append(layer);
 };
})();
