const one = s => document.querySelector(s);
const viewer = one('#viewer'), video = one('#player'), about=one('#philosophy');
const clips = [
  {file:'turning-point',data:'channel-sales',text:'Online sales first exceeded store sales in July, $115,000 to $108,000. In December, online sales reached $156,000 and stores recorded $114,000. Direct labels make the $42,000 gap easy to check.'},
  {file:'honest-scale',data:'regional-sales',text:'East sold 94 units and South sold 73. On a scale starting at 60, their bars show lengths of 34 and 13. Starting at zero shows the true difference of 21 units, about 29% more than South.'}
];
const names=Array.from(document.querySelectorAll('article h2'),n=>n.textContent);
let active=0,sequence=false;
function showClip(n,both=false){
  video.pause();
  active=n;
  sequence=both;
  const clip=clips[n];
  one('#film-title').textContent=names[n];
  one('#explanation').textContent=clip.text;
  one('#data').href='media/'+clip.data+'.csv';
  one('#other').textContent='Watch “'+names[1-n]+'”';
  video.poster='media/'+clip.file+'.png';
  video.replaceChildren();
  for(const ext of ['mp4','webm']){
    const source=document.createElement('source');
    source.src='media/'+clip.file+'.'+ext;
    source.type='video/'+ext;
    video.append(source);
  }
  if(!viewer.open)viewer.showModal();
  viewer.scrollTop=0;
  video.load();
  video.play().catch(()=>{ /* Native controls remain available if autoplay is disabled. */ });
}
document.querySelectorAll('[data-clip]').forEach(link=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  showClip(Number(link.dataset.clip));
}));
video.addEventListener('ended',()=>{if(sequence&&active===0&&viewer.open)showClip(1)});
one('#both').addEventListener('click',()=>showClip(0,true));
one('#other').addEventListener('click',()=>showClip(1-active));
one('#about').addEventListener('click',()=>about.showModal());
one('#study').addEventListener('click',()=>{about.close();showClip(0,true)});
viewer.addEventListener('close',()=>{sequence=false;video.pause();video.replaceChildren();video.removeAttribute('src');video.load()});
for(const dialog of [viewer,about]){
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
  });
}
