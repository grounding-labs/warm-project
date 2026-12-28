'use strict';
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const icon = (id, cls = '') => `<svg aria-hidden="true" class="ico ${cls}"><use href="#${id}"/></svg>`;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const dataSaver = navigator.connection?.saveData;
const selected = (el, on) => el.setAttribute('aria-pressed', String(Boolean(on)));
function label(el, value) { el.setAttribute('aria-label',value); el.title = value; }

// The website and file browser share one anonymous mirror ID.
if (location.protocol === 'https:' && location.host === 'anonymous.4open.science') {
  const review = location.pathname.match(/^\/w\/([A-Za-z0-9_-]+)\/(?:index\.html)?$/);
  if (review) {
    $('#review-code').href = '/r/' + review[1] + '/';
    $('#review-resources').hidden = false;
  }
}

function setTheme(dark){
  document.documentElement.dataset.theme=dark?'dark':'light';
  const theme=$('#theme');
  theme.innerHTML=icon(dark?'sun':'moon');
  label(theme,dark?'Switch to light mode':'Switch to dark mode');
  $('meta[name="theme-color"]').content=dark?'#17141f':'#fbf9f5';
  document.dispatchEvent(new Event('themechange'));
}
let dark=false;
dark=window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(dark);
$('#theme').onclick=()=>{
  dark=!dark;setTheme(dark);
};
const header=$('#mast'), menu=$('#hamburger');
function toggleMenu(on){
  menu.setAttribute('aria-expanded',String(on));
  header.classList.toggle('open',on);
  menu.innerHTML=icon(on?'close':'menu');
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu) && header.classList.contains('open'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && header.classList.contains('open')){toggleMenu(false);menu.focus()}});
const nav=$$('#nav a');
let active='';
function markSection(){
  let curr='overview';
  for(const node of $$('main>section')){
    if(node.getBoundingClientRect().top < Math.min(innerHeight*.34,230)) curr=node.id;
  }
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-6) curr='analysis';
  header.classList.toggle('scrolled',scrollY>12);
  if(curr===active) return;
  active=curr;
  for(const a of nav) {
    if(a.hash==='#'+curr)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',markSection,{passive:true});
addEventListener('resize',markSection);
addEventListener('load',markSection);
markSection();

const tasks=[
 {id:'plate',name:'Return to plate',other:true,
  desc:'Remember which plate the banana came from.',
  instruction:'Move the banana to the center of the table, then return it to its original plate. The instruction never names the plate.'},
 {id:'order',name:'Same-order retrieval',other:true,
  desc:'Retrieve two objects in the order they were placed.',
  instruction:'Place the duck and banana on the plate one at a time. Retrieve them in the same order, even after both are on the plate.'},
 {id:'banana',name:'Banana to box',other:false,
  desc:'Carry a banana across the table and into a box.',
  instruction:'Pick up the banana and release it inside the box. The grasp must hold as the arm crosses the table.'},
 {id:'duck',name:'Duck to box',other:true,
  desc:'Grasp a small rubber duck and drop it into a box.',
  instruction:'Pick up the rubber duck and place it in the box. Switch tabletops to see the same task with a different layout.'}
];
const gallery=$('#gallery');
let galleryView='ext',animated=!reduced.matches&&!dataSaver, galleryVisible=false;
const player=$('#player'), recording=$('#recording'),figure=$('#figure');
const blocked=()=>document.hidden||player.open||figure.open;
const cameraSuffix=view=>view==='wrist'?'-wrist':'';
const prefetchedVideos=new Set();
function prefetchVideo(url){
  if(dataSaver||prefetchedVideos.has(url))return;
  prefetchedVideos.add(url);
  const l=document.createElement('link');
  l.rel='prefetch';l.as='video';l.href=url;
  document.head.appendChild(l);
}
for(const [i,item] of tasks.entries()){
  const card=document.createElement('button');
  card.className='demo-card';
  card.innerHTML=`<span class="preview"><video muted playsinline loop preload="none" aria-hidden="true" disablepictureinpicture></video><span class="play-circle">${icon('play')}</span></span><span class="clip-name"></span><span class="clip-desc"></span>`;
  gallery.appendChild(card);
  card.addEventListener('pointerenter',()=>prefetchVideo('assets/video/'+item.id+cameraSuffix(galleryView)+'.mp4'),{passive:true});
  card.onclick=()=>openVideo(i);
}
const previews=$$('.preview video');
function updateGalleryStrings(){
  $$('.demo-card').forEach((el,i)=>{
    el.querySelector('.clip-name').textContent=tasks[i].name;
    el.querySelector('.clip-desc').textContent=tasks[i].desc;
    label(el,'Play full recording · '+tasks[i].name);
  });
}
function updateMotion(){
  const b=$('#motion');b.innerHTML=icon(animated?'pause':'play');
  label(b,animated?'Pause previews':'Play previews');
  for(const v of previews){
    if(animated&&galleryVisible&&!blocked()){
      v.muted=true;
      if(!v.hasAttribute('src'))v.src=v.dataset.src;
      v.play().catch(()=>{});
    }else v.pause();
  }
}
function galleryCamera(view){
  galleryView=view;
  $$('#gallery-cameras button').forEach(b=>selected(b,b.dataset.view===view));
  previews.forEach((v,i)=>{
    const f=tasks[i].id+cameraSuffix(view);
    v.poster='assets/images/'+f+'.jpg';
    v.dataset.src='assets/video/'+f+'-preview.mp4';
    v.pause();v.removeAttribute('src');v.load();
  });
  updateMotion();
}
$$('#gallery-cameras button').forEach(b=>b.onclick=()=>galleryCamera(b.dataset.view));
$('#motion').onclick=()=>{animated=!animated;updateMotion()};
new IntersectionObserver(([e])=>{galleryVisible=e.isIntersecting;updateMotion()},{rootMargin:'480px'}).observe(gallery);
updateGalleryStrings();
galleryCamera('ext');
document.addEventListener('visibilitychange',updateMotion);
reduced.addEventListener('change',()=>{animated=!reduced.matches;updateMotion()});
function syncModal(){
  document.body.classList.toggle('locked',player.open||figure.open);
  updateMotion();
  document.dispatchEvent(new Event('overlaychange'));
}
for(const dlg of [player,figure]){
  dlg.querySelector('[data-dismiss]').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg)return;
    const b=dlg.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close();
  });
  dlg.addEventListener('close',syncModal);
}
let film=-1,filmView='ext',layout='wood',speed=4,sourceID=0;
function changeSource(at=0,play=true){
  const key=++sourceID, highlight=film===-1;
  const slug=(highlight?'reel':tasks[film].id+(layout==='dark'?'-dark':''))+cameraSuffix(filmView);
  $$('#film-cameras button').forEach(b=>selected(b,b.dataset.view===filmView));
  $$('#surface button').forEach(b=>selected(b,b.dataset.table===layout));
  $('#surface').hidden=highlight||!tasks[film].other;
  $('#clip-title').textContent=highlight?'WARM in action':tasks[film].name;
  $('#clip-info').textContent=highlight?'Highlight reel  /  0:45':`REAL ROBOT  ·  0${film+1} / 04`;
  $('#instruction').textContent=highlight?'Four real robot trials, shown at 8×. Switch cameras to follow the same motion from the gripper.':tasks[film].instruction;
  $('#speeds').hidden=highlight;
  $('#rate').innerHTML=[1,2,4,8].map(x=>`<option value="${x}">${x}×</option>`).join('');
  $('#rate').value=speed;
  $('#chapter').hidden=!highlight;
  recording.pause();
  recording.poster='assets/images/'+(highlight?'plate'+cameraSuffix(filmView):slug)+'.jpg';
  recording.src='assets/video/'+slug+'.mp4';
  recording.defaultPlaybackRate=highlight?1:speed;
  recording.onloadedmetadata=()=>{
    if(key!==sourceID||!player.open)return;
    recording.playbackRate=highlight?1:speed;
    if(at>0)recording.currentTime=Math.min(at,recording.duration-.05);
  };
  recording.onerror=()=>{
    if(key!==sourceID||!player.open)return;
    $('#instruction').textContent='The video could not load. Select another camera or reopen the recording to retry.';
  };
  recording.load();if(play)recording.play().catch(()=>{});
  reportChapter(at);
}
function reportChapter(at){
 if(film!==-1)return;
 const i=at<13?0:at<33?1:at<39?2:3;
 $('#chapter').textContent='0'+(i+1)+'  /  '+tasks[i].name+'   ·   8×';
}
recording.ontimeupdate=()=>reportChapter(recording.currentTime);
recording.onratechange=()=>{
  if(player.open&&film!==-1&&[1,2,4,8].includes(recording.playbackRate)&&recording.readyState>0){
    speed=recording.playbackRate;$('#rate').value=speed;
  }
};
function openVideo(idx,{view,table='wood',time=0}={}){
  film=idx;filmView=view??(idx===-1?'ext':galleryView);layout=table;speed=4;
  player.showModal();syncModal();changeSource(time);
}
player.addEventListener('close',()=>{
  ++sourceID;
  recording.pause();recording.onloadedmetadata=null;recording.removeAttribute('src');recording.load();
});
$('#watch').onclick=()=>openVideo(-1);
$('#rate').onchange=e=>{speed=Number(e.target.value);recording.playbackRate=speed;};
$$('#film-cameras button').forEach(b=>b.onclick=()=>{
  if(b.dataset.view===filmView)return;
  filmView=b.dataset.view;
  changeSource(recording.currentTime,!recording.paused);
});
$$('#surface button').forEach(b=>b.onclick=()=>{
  if(b.dataset.table===layout)return;
  layout=b.dataset.table;changeSource();
});
function cycleFilm(dir){film=(film+dir+5+1)%5-1;layout='wood';changeSource()}
$('#prev-film').onclick=()=>cycleFilm(-1);
$('#next-film').onclick=()=>cycleFilm(1);
const zoomArea=$('.zoom-holder');
function zoom(on){
 zoomArea.classList.toggle('zoomed',on);
 $('#magnify span').textContent=on?'Fit':'Zoom in';
 if(!on){zoomArea.scrollLeft=0;zoomArea.scrollTop=0;}
}
$('#magnify').onclick=()=>zoom(!zoomArea.classList.contains('zoomed'));
zoomArea.onclick=e=>{
 const r=zoomArea.getBoundingClientRect(), u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;
 if(zoomArea.classList.contains('zoomed'))zoom(false);
 else{zoom(true);zoomArea.scrollLeft=zoomArea.scrollWidth*u-r.width*.5;zoomArea.scrollTop=zoomArea.scrollHeight*v-r.height*.5;}
};
