'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const id=s=>document.getElementById(s);
const icon=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const update=(btn,name,label)=>{
 btn.querySelector('use').setAttribute('href','#i-'+name);
 btn.setAttribute('aria-label',label);btn.title=label;
};
const rerise=el=>{
 if(!calm.matches&&el.animate)el.animate([{opacity:.05,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
};
const clock=n=>[Math.floor(n/60),Math.floor(n%60)].map(q=>String(q).padStart(2,'0')).join(':');
const paintSlider=s=>{s.style.setProperty('--percent',100*s.value/s.max+'%');if(s.id!=='volume')s.setAttribute('aria-valuetext',clock(+s.value))};
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const scene=id('scene'),backdrop=$('.landscape'),film=id('cinema'),audio=id('audio'),viewer=id('viewer');
let current='',count=0,chapter=0,category=0,index=0,activeList=[],wanted=null,era='now';
const covers=[
 ['winter','겨울이 아무리 추워도 난 괜찮아.<br>결국 봄은 오기 마련이니까…'],
 ['spirit','눈은 그치게 할 수 있는데,<br>네가 보고 싶은 건 어쩔 수가 없네.'],
 [11,'맞아, 내가 기다려온 건<br>너라는 이름의 봄이었어.']
];
const cache=new Map();
function picture(name){
 if(!cache.has(name)){
  let image=new Image();
  image.src='media/'+name+'.webp';
  cache.set(name,image);
 }
 return cache.get(name);
}
let skyChange=0,petals=.054;
async function landscape(name){
 const n=++skyChange,src=String(name),img=picture(name);
 petals=src==='11'?.32:src==='winter'?.067:.014;
 if(scene.dataset.tone===src)return;
 scene.dataset.tone=src;
 const art=$$('.view').at(-1);
 if(art.dataset.picture===src)return;
 try{await img.decode()}catch{}
 if(n!==skyChange)return;
 const next=art.cloneNode(true);
 next.dataset.picture=name;
 next.querySelector('img').src=img.src;
 next.classList.add('arrive');
 const old=$$('.view');
 id('wash').before(next);
 setTimeout(()=>old.forEach(el=>el.remove()),900);
}
function changeCover(dir){
 count=(count+dir+3)%3;
 const [name,text]=covers[count];
 landscape(name);$('.quote').innerHTML=text;rerise($('.quote'));
 id('currentCover').textContent='0'+(count+1);
 $('.track i').style.width=(count+.5)/3*100+'%';
}
id('prevCover').onclick=()=>changeCover(-1);
id('nextCover').onclick=()=>changeCover(1);
function swipe(el,action){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))action(dx>0?-1:1);
  start=null;
 },{passive:true});
}
swipe(scene,d=>{if(current==='intro')changeCover(d)});
const sky=id('weather'),ctx=sky.getContext('2d');
let lastDraw=0,rafSky=0;
const watch=()=>{
 if(document.hidden||scene.hidden||film.open||viewer.open){cancelAnimationFrame(rafSky);rafSky=0;return}
 if(!rafSky)rafSky=requestAnimationFrame(drawSnow);
};
function drawSnow(ms){
 rafSky=0;
 if(ms-lastDraw>=40||calm.matches){
  const w=scene.clientWidth,h=scene.clientHeight,r=Math.min(1.65,window.devicePixelRatio||1,1920/w);
  const iw=Math.floor(w*r),ih=Math.floor(h*r);
  if(sky.width!==iw||sky.height!==ih){sky.width=iw;sky.height=ih}
  ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);
  Film.weather(ctx,w,h,calm.matches?1:ms*.00075,{petals,overlay:true,intensity:w<700?.72:1.25,opacity:.97});
  lastDraw=ms;
 }
 if(!calm.matches)watch();
}
document.addEventListener('visibilitychange',watch);
window.addEventListener('resize',watch);calm.addEventListener('change',watch);
function bio(which){
 era=which;
 const info=eras[which];
 landscape(info.image);
 $$('#eras button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.era===which));
 id('about').innerHTML='<ul>'+info.facts.map(v=>'<li>'+v+'</li>').join('')+'</ul><h2>“'+info.hello+'”</h2>'+info.paragraphs.map(v=>'<p>'+v+'</p>').join('');
 rerise(id('about'));
}
$$('#eras button').forEach(el=>el.onclick=()=>bio(el.dataset.era));
// Journal pages
function showDiary(i){
 chapter=i;
 const [,title,im,ps]=diary[i];
 $$('#chapters button').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));
 id('diary').innerHTML='<button aria-label="사진 크게 보기"><img src="media/'+im+'.webp" alt="'+title+'">'+icon('full')+'</button><div class="entry"><h2>'+title+'</h2>'+ps.map(p=>'<p>'+p+'</p>').join('')+'</div>';
 $('#diary button').onclick=()=>openPhoto(memories.findIndex(m=>m[0]===im),diary.map(d=>memories.findIndex(m=>m[0]===d[2])));
 rerise(id('diary'));
 id('turnPage').innerHTML=(i?'<button id="older">이전 일기</button>':'')+(i===diary.length-1?'<a href="#letter">편지 읽기</a>':'<button id="newer">다음 일기</button>');
 const read=n=>{showDiary(n);window.scrollTo({top:0,behavior:calm.matches?'instant':'smooth'})};
 if(id('older'))id('older').onclick=()=>read(i-1);
 if(id('newer'))id('newer').onclick=()=>read(i+1);
}
id('chapters').innerHTML=diary.map(d=>'<button>'+d[0]+'</button>').join('');
$$('#chapters button').forEach((el,i)=>el.onclick=()=>showDiary(i));
// Gallery
function filter(i){
 category=i;
 const subset=memories.map((_,j)=>j).filter(categories[i][1]);
 $$('#filters button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
 id('gallery').innerHTML=subset.map((j,k)=>{
  const [pic,title]=memories[j];
  return '<button style="animation-delay:'+Math.min(.27,k*.033)+'s"><img loading="lazy" alt="" src="media/'+pic+'.webp"><span>'+title+'</span></button>';
 }).join('');
 $$('#gallery button').forEach((el,j)=>el.onclick=()=>openPhoto(subset[j],subset));
}
id('filters').innerHTML=categories.map(([name])=>'<button>'+name+'</button>').join('');
$$('#filters button').forEach((el,i)=>el.onclick=()=>filter(i));
function openPhoto(at,items){
 activeList=items;index=items.indexOf(at);
 switchPhoto(0);viewer.showModal();watch();
}
function switchPhoto(dir){
 index=(index+dir+activeList.length)%activeList.length;
 const [name,title,note]=memories[activeList[index]];
 id('large').src=picture(name).src;id('large').alt=title;
 $('figcaption').innerHTML=note+'<span>'+title+'　·　'+(index+1)+' / '+activeList.length+'</span>';
 rerise(id('large'));
}
swipe(viewer,switchPhoto);
$('#viewer .left').onclick=()=>switchPhoto(-1);
$('#viewer .right').onclick=()=>switchPhoto(1);
$('#viewer .exit').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};viewer.addEventListener('close',watch);
// One persistent player is shared by the PV score and theme. This lets phones
// keep the user's playback gesture across the change of soundtrack.
const musicTime=id('musicTime'),vol=id('volume'),panel=id('panel');
let inFilm=false,savedTime=0,themeStarted=false,mutedScore=false;
audio.volume=.6;
function reflect(){
 const on=!inFilm&&!audio.paused&&!audio.muted&&audio.volume>0;
 document.body.classList.toggle('playing',on);
 id('bgm-state').textContent=on?'ON':'OFF';
 id('bgm').setAttribute('aria-pressed',on);
 id('bgm').title=on?'배경 음악 일시 정지':'배경 음악 재생';
 id('bgm').setAttribute('aria-label',id('bgm').title);
 for(const btn of [id('songToggle'),id('panelToggle')])update(btn,on?'pause':'start',on?'테마곡 일시 정지':'테마곡 재생');
}
function timeDisplay(){
 if(inFilm)return;
 const t=audio.currentTime||0;
 if(Number.isFinite(audio.duration)){musicTime.max=audio.duration;id('duration').textContent=clock(audio.duration)}
 musicTime.value=t;paintSlider(musicTime);id('mt').textContent=clock(t);
}
function playTheme(){
 if(inFilm)return;
 id('resume').hidden=true;
 if(+vol.value===0){vol.value=.6;paintSlider(vol)}
 audio.muted=false;audio.volume=+vol.value;
 audio.loop=true;
 themeStarted=true;
 audio.play().then(()=>{id('resume').hidden=true;reflect()}).catch(e=>{
  if(!inFilm&&e.name!=='AbortError'&&wanted!==false){id('resume').hidden=false;reflect()}
 });
}
function toggleMusic(){
 if(inFilm)return;
 if(audio.paused||audio.muted||!audio.volume){
  wanted=true;playTheme();
 }else{
  wanted=false;audio.pause();reflect();
 }
}
function player(show){
 panel.hidden=!show;
 id('soundtrack').setAttribute('aria-expanded',show);
 id('soundtrack').setAttribute('aria-label',show?'테마곡 플레이어 닫기':'테마곡 플레이어 열기');
}
id('soundtrack').onclick=()=>player(panel.hidden);
id('closePanel').onclick=()=>player(false);
for(const i of ['bgm','panelToggle','songToggle','resume'])id(i).onclick=toggleMusic;
for(const e of ['pause','play','volumechange','playing'])audio.addEventListener(e,reflect);
for(const e of ['loadedmetadata','timeupdate','durationchange'])audio.addEventListener(e,timeDisplay);
musicTime.oninput=()=>{audio.currentTime=+musicTime.value;timeDisplay()};
vol.oninput=()=>{paintSlider(vol);audio.volume=+vol.value;audio.muted=!audio.volume;if(!audio.volume)wanted=false;else if(!audio.paused)wanted=true;reflect()};
// Routing
function menu(open){
 id('top').classList.toggle('open',open);
 id('menu').setAttribute('aria-expanded',open);
 update(id('menu'),open?'x':'menu',open?'메뉴 닫기':'메뉴 열기');
}
id('menu').onclick=()=>menu(!id('top').classList.contains('open'));
document.addEventListener('click',e=>{
 if(!e.target.closest('#top'))menu(false);
 if(!e.target.closest('#panel,.player'))player(false);
});
function route(target,byClick=false){
 player(false);menu(false);
 if(viewer.open)viewer.close();
 if(inFilm)endFilm(false);
 if(!['intro','profile','story','album','letter'].includes(target))target='intro';
 if(byClick&&location.hash!=='#'+target)history.pushState({},'','#'+target);
 if(target!=='intro'&&wanted!==false&&(current==='intro'||!current||audio.paused))playTheme();
 const prior=current;current=target;
 document.body.dataset.page=current;
 $$('#nav a').forEach(a=>{if(a.hash==='#'+current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const page=(current==='intro'||current==='profile')?'scene':current;
 for(const p of $$('.page'))p.hidden=p.id!==page;
 const intro=current==='intro';
 id('cover').hidden=!intro;$('.slider').hidden=!intro;id('bio').hidden=current!=='profile';
 scene.setAttribute('aria-label',intro?'은겨울의 프롤로그':'은겨울 프로필');
 if(current==='profile')bio(prior==='intro'?'now':era);
 if(intro)landscape(covers[count][0]);
 if(current==='story')showDiary(chapter);
 if(current==='album'&&!id('gallery').childElementCount)filter(category);
 if(prior!==current){
  id(page).classList.remove('show');void id(page).offsetWidth;id(page).classList.add('show');
 }
 window.scrollTo(0,0);
 watch();
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(!link||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.defaultPrevented)return;
 e.preventDefault();route(link.hash.slice(1),true);
});
window.addEventListener('hashchange',()=>route(location.hash.slice(1)));
window.addEventListener('scroll',()=>document.body.classList.toggle('scrolled',scrollY>12),{passive:true});
function fullscreenLabel(){
 const full=!!document.fullscreenElement;
 for(const el of $$('.screen')){
  if(!document.fullscreenEnabled){el.hidden=true;continue}
  update(el,full?'reduce':'full',full?'전체 화면 종료':'전체 화면');
 }
}
document.addEventListener('fullscreenchange',fullscreenLabel);
for(const el of $$('.screen'))el.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 }catch{fullscreenLabel()}
};
fullscreenLabel();
// Use the audio clock whenever available, with a silent clock for hosts that block it.
const screenCanvas=id('screen'),pen=screenCanvas.getContext('2d',{alpha:false}),seek=id('position');
let filmFrames=[],filmID=0,timer=0,silent=false,paused=false,prepared=false,base=0,startAt=0,animation=0,lastFrame=-1,lastCaption=-1,guard;
function warmup(){
 if(!filmFrames.length)filmFrames=Array.from({length:13},(_,i)=>picture(i+1));
 return Promise.all([document.fonts.load('24px Gyeoul'),...filmFrames.map(im=>im.decode().catch(()=>{}))]);
}
function controls(){
 clearTimeout(timer);film.classList.remove('quiet');
 if(!paused)timer=setTimeout(()=>film.classList.add('quiet'),2850);
}
film.addEventListener('pointermove',controls);film.addEventListener('touchstart',controls,{passive:true});
function filmState(){
 update(id('pause'),paused?'start':'pause',paused?'재생':'일시 정지');
 update(id('sound'),mutedScore||silent?'muted':'speaker',mutedScore||silent?'소리 켜기':'소리 끄기');
 film.classList.toggle('paused',paused);controls();
}
function filmTime(){return (silent?base+(paused?0:(performance.now()-startAt)/1000):audio.currentTime)||0}
function drawFilm(t){
 let w=screenCanvas.clientWidth,h=screenCanvas.clientHeight;
 if(!w||!h)return;
 const r=Math.min(2,window.devicePixelRatio||1,2020/Math.max(w,h));
 w=Math.round(w*r);h=Math.round(h*r);
 if(screenCanvas.width!==w||screenCanvas.height!==h){screenCanvas.width=w;screenCanvas.height=h}
 Film.frame(pen,w,h,t,filmFrames,calm.matches);
 Film.lettering(pen,w,h,t,'Gyeoul',calm.matches);
 seek.value=t;paintSlider(seek);id('elapsed').textContent=clock(t);
 const shot=Math.floor(t/5);
 if(shot!==lastCaption){lastCaption=shot;id('subtitle').textContent=Film.scenes[shot]?.join(' ')||'봄을 기다리는 의미'}
 lastFrame=t;
}
function tick(){
 animation=0;
 if(!inFilm||!prepared)return;
 const t=filmTime();
 if(t>=70){endFilm();return}
 if(Math.abs(t-lastFrame)>=1/32)drawFilm(t);
 if(!paused)animation=requestAnimationFrame(tick);
}
function runFilm(){cancelAnimationFrame(animation);tick()}
function silentClock(token){
 if(!inFilm||token!==filmID||paused||silent||!prepared)return;
 base=audio.currentTime||0;startAt=performance.now();silent=true;
 audio.pause();filmState();runFilm();
}
function requestSound(token){
 audio.play().then(()=>{if(inFilm&&token===filmID)clearTimeout(guard)}).catch(e=>{if(e.name!=='AbortError')silentClock(token)});
}
async function playFilm(){
 if(inFilm)return;
 player(false);menu(false);
 const token=++filmID;
 inFilm=true;silent=false;paused=false;prepared=false;mutedScore=wanted===false;lastFrame=-1;lastCaption=-1;
 id('resume').hidden=true;
 savedTime=audio.currentTime||0;
 audio.pause();audio.loop=false;audio.src='media/prologue.mp3';
 audio.muted=true;audio.volume=+vol.value||.6;
 film.showModal();watch();filmState();
 id('loading').hidden=false;pen.clearRect(0,0,screenCanvas.width,screenCanvas.height);
 seek.value=0;paintSlider(seek);id('elapsed').textContent='00:00';
 // Prime playback in the same activation as the PV button.
 audio.play().catch(()=>{});
 await warmup().catch(()=>{});
 if(token!==filmID||!inFilm)return;
 prepared=true;
 if(audio.currentTime>.05)audio.currentTime=0;
 audio.muted=mutedScore;
 id('loading').hidden=true;
 filmState();
 if(!paused){
  guard=setTimeout(()=>{if(!audio.currentTime)silentClock(token)},4200);
  requestSound(token);
 }
 drawFilm(filmTime());runFilm();
}
function togglePause(){
 if(!prepared||!inFilm)return;
 if(!paused){
  base=filmTime();paused=true;audio.pause();
 }else{
  paused=false;startAt=performance.now();
  if(!silent)requestSound(filmID);
 }
 filmState();runFilm();
}
function moveTo(t){
 if(!prepared||!inFilm)return;
 if(t>=70){endFilm();return}
 base=Math.max(0,t);startAt=performance.now();
 if(!silent)audio.currentTime=base;
 drawFilm(base);controls();
}
function endFilm(enter=true){
 if(!inFilm)return;
 inFilm=false;++filmID;clearTimeout(guard);clearTimeout(timer);cancelAnimationFrame(animation);
 audio.pause();film.close();audio.src='media/spring.mp3';audio.loop=true;
 audio.muted=false;audio.volume=+vol.value;
 if(themeStarted&&savedTime>0)audio.currentTime=savedTime;
 if(enter&&current==='intro')route('profile',true);
 else if(wanted!==false&&(themeStarted||current!=='intro'))playTheme();
 watch();reflect();
}
audio.addEventListener('ended',()=>{if(inFilm&&!silent&&prepared)endFilm()});
$$('.playFilm').forEach(btn=>btn.onclick=playFilm);
seek.oninput=()=>moveTo(+seek.value);
id('skip').onclick=()=>endFilm();
id('pause').onclick=togglePause;screenCanvas.onclick=togglePause;
film.oncancel=e=>{e.preventDefault();endFilm()};
id('sound').onclick=()=>{
 if(!prepared)return;
 if(silent){
  const t=filmTime();silent=false;mutedScore=false;audio.currentTime=t;
  if(!paused)requestSound(filmID);
 }else mutedScore=!mutedScore;
 if(!mutedScore&&wanted===false)wanted=true;
 audio.muted=mutedScore;filmState();
};
window.addEventListener('resize',()=>{if(inFilm&&prepared)drawFilm(filmTime())});
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(inFilm){
  if(e.code==='Space'&&!['BUTTON','INPUT'].includes(e.target.tagName)){e.preventDefault();togglePause()}
  if(e.target!==seek&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();moveTo(filmTime()+(e.key==='ArrowRight'?5:-5))}
  if(e.key==='m'||e.key==='M')id('sound').click();
  return;
 }
 if(e.key==='Escape'){menu(false);player(false);return}
 if(e.target.tagName==='INPUT'||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const dir=e.key==='ArrowLeft'?-1:1;
 if(viewer.open)switchPhoto(dir);
 else if(current==='intro')changeCover(dir);
 else if(current==='story')showDiary(Math.max(0,Math.min(chapter+dir,diary.length-1)));
});
route(location.hash.slice(1)||'intro');reflect();
window.addEventListener('load',()=>{
 if(!navigator.connection?.saveData)setTimeout(()=>{picture('spirit');warmup().catch(()=>{})},430);
});
