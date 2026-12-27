'use strict';
// 网页版 music.js 替换件。首次播放才赋 src，共用原版的分镜、设置和音乐鉴赏界面。
const disc=window.RAIN_SCORE,playlist=disc.music;
const tracks=Object.create(null),weather=new Set(['rain','pane','tide']);
let song='',rainy='',playing=false,fade=0,ambWait=0,fingerSound=null,previousCue='',audition=null;
const capped=x=>Number.isFinite(x)?Math.min(1,Math.max(0,x)):0;
const musicRoot='sound/';
const iosSound=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let mixer=null,systemVolume=false,systemConfirmed=false,retryButton=null,mixerTimer=0;
const waiting=new Set();
function refreshRetry(){
 const need=[...waiting].some(t=>t.goal>0&&!t.retired);
 if(!need||document.hidden){retryButton?.remove();return}
 if(!retryButton){
  retryButton=document.createElement('button');
  retryButton.type='button';retryButton.id='resumeSound';
  retryButton.style.cssText='position:fixed;z-index:50;top:max(52px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:max-content;max-width:88vw;padding:10px 16px;min-height:44px;border:1px solid #b5ece9;border-radius:22px;background:#103449;color:white;font:15px/1.5 sans-serif';
  retryButton.onclick=ev=>{
   ev.stopPropagation();
   if(systemVolume)systemConfirmed=true;
   retryAudio(true)
  }
 }
 const parent=$('panel').open?$('panel'):$('box');
 if(retryButton.parentNode!==parent)parent.append(retryButton);
 retryButton.textContent=systemVolume&&!systemConfirmed?'请先调低设备音量，再点此播放':'声音未能播放，点此重试'
}
function audioFail(t,e){
 if(t.retired||!t.goal||document.hidden)return;
 t.playAttempt=false;t.muted=true;t.pause();
 if(t===fingerSound)return; // 瞬时音效不延迟补播
 waiting.add(t);refreshRetry()
}
function retryAudio(manual){
 if(document.hidden||!playing||systemVolume&&!systemConfirmed)return;
 if(mixer&&mixer.state!=='running')wakeMixer();
 let recheck=false;
 for(const t of waiting){
  if(t.error&&!manual)continue;
  waiting.delete(t);
  if(t.error)t.load();
  t.fromTime=performance.now();t.from=0;level(t,0);
  recheck=true
 }
 if(recheck)sound(true);
 refreshRetry()
}
function audioGesture(ev){
 if(!ev.isTrusted||ev.target===retryButton||typeof ready==='undefined'||!ready)return;
 if(ev.type==='keydown'&&(ev.ctrlKey||ev.altKey||ev.metaKey||ev.repeat))return;
 // 首次就点静音或音乐鉴赏，避免先启动两条标题配乐。
 const act=ev.type==='click'?ev.target.closest?.('[data-do]')?.dataset.do:ev.key?.toLowerCase()==='m'?'audio':null;
 if(act==='audio'||act==='music'||ev.target.closest?.('.albumLevel')){playing=true;return}
 if(waiting.size||mixer&&mixer.state!=='running')retryAudio(false)
}
document.addEventListener('click',audioGesture,true);
document.addEventListener('keydown',audioGesture,true);
function wakeMixer(){
 if(!mixer||mixer.state==='running'||mixer.state==='closed'||document.hidden)return;
 const blocked=()=>{
  if(mixer.state==='running'||document.hidden)return;
  for(const t of [...Object.values(tracks),audition?.audio])if(t?.gain&&t.goal)audioFail(t)
 };
 if(!mixerTimer)mixerTimer=setTimeout(()=>{mixerTimer=0;blocked()},1500);
 try{mixer.resume().catch(blocked)}catch{blocked()}
}
function makeAudio(file,loop=true){
 const t=new Audio();
 t.file=file;t.muted=true;t.preload='none';t.loop=loop;t.playsInline=true;
 t.level=0;t.goal=0;t.playAttempt=false;
 // iOS 的 volume 可能始终读到 1，不能用它表示逻辑音量。
 try{t.volume=0;t.adjustable=t.volume===0}catch{t.adjustable=false}
 t.onerror=()=>audioFail(t,t.error);
 return t
}
function connectAudio(t){
 if(t.connected)return;
 t.connected=true;
 const C=window.AudioContext||window.webkitAudioContext;
 if(!systemVolume&&C&&(iosSound||!t.adjustable)){
  try{
   if(!mixer){
    mixer=new C();
    mixer.onstatechange=()=>{
     if(mixer.state==='running'){clearTimeout(mixerTimer);mixerTimer=0}
     else if(!document.hidden&&[...Object.values(tracks),audition?.audio].some(t=>t?.goal&&t.gain&&!waiting.has(t)))wakeMixer()
    }
   }
   const gain=mixer.createGain();
   gain.gain.value=0;
   const source=mixer.createMediaElementSource(t);
   source.connect(gain);gain.connect(mixer.destination);
   t.sourceNode=source;t.gain=gain;
   if(t.adjustable)t.volume=1
  }catch{
   // 不支持音频图而原生音量可用时继续原生播放。
   if(!t.gain&&t.adjustable)t.volume=0
  }
 }
 // 两种方式都不能调音量时，须先由本人确认，且只播一轨。
 if(!t.adjustable&&!t.gain)systemVolume=true
}
function level(t,v){
 t.level=capped(v);
 if(t.gain)t.gain.gain.value=t.level;
 else if(t.adjustable)t.volume=t.level;
 else t.muted=!systemConfirmed||!t.level
}
function startTrack(t){
 if(t.retired||!t.goal||!t.paused||t.playAttempt||waiting.has(t)||document.hidden)return;
 connectAudio(t);
 if(systemVolume&&!systemConfirmed){waiting.add(t);refreshRetry();return}
 if(t.error){audioFail(t,t.error);return}
 if(t.gain&&!mixerTimer)wakeMixer();
 if(!t.getAttribute('src'))t.src=musicRoot+t.file;
 level(t,t.level);
 t.muted=false;
 const request=t.playAttempt={};
 const done=e=>{
  if(request!==t.playAttempt)return;
  t.playAttempt=false;
  if(e)audioFail(t,e);
  else if(!t.goal||t.retired||document.hidden)t.pause()
 };
 try{
  const go=t.play();
  if(go?.then)go.then(()=>done(),done);
  else done()
 }catch(e){done(e)}
}
function stopTrack(t){
 t.playAttempt=false;t.goal=0;level(t,0);t.muted=true;
 if(!t.paused)t.pause();
 if(waiting.delete(t))refreshRetry()
}
function discardPreview(t){
 t.retired=true;t.onerror=t.ontimeupdate=t.onended=t.onloadedmetadata=null;
 stopTrack(t);
 if(t.hasAttribute('src')){t.removeAttribute('src');t.load()}
 t.sourceNode?.disconnect();t.gain?.disconnect()
}
function fader(at){
 fade=0;let hot=false;
 for(const t of Object.values(tracks)){
  if(waiting.has(t))continue;
  if(t.goal===t.level){if(!t.goal&&!t.paused)stopTrack(t);continue}
  const progress=capped((at-t.fromTime)/t.span);
  if(progress===1||Math.abs(t.goal-t.level)<.00008){
   if(!t.goal)stopTrack(t);else level(t,t.goal);
   continue
  }
  const eased=progress*progress*(3-2*progress);
  level(t,t.from+(t.goal-t.from)*eased);hot=true
 }
 if(hot)fade=requestAnimationFrame(fader)
}
function sound(short=false){
 $('audio').textContent=opt.silent?'声音关':'声音开';
 clearTimeout(ambWait);
 const activeSound=playing&&!document.hidden&&!opt.silent;
 const master=activeSound?capped(opt.volume/100):0;
 const now=performance.now();
 if(fingerSound){
  if(!master||audition||!opt.effects)stopTrack(fingerSound);
  else if(!fingerSound.paused)level(fingerSound,master*capped(opt.effects/100)*.98*(fingerSound.weight||1))
 }
 const wanted=[];
 if(master&&!audition)for(const k of [song,rainy]){
  if(!k||!(weather.has(k)?opt.weather:opt.music))continue;
  const t=tracks[k]??=makeAudio(k+'.mp3');
  connectAudio(t);
  wanted.push(k);
  if(systemVolume)break
 }
 for(const [k,t] of Object.entries(tracks)){
  const wet=weather.has(k),target=wanted.includes(k)?master*(wet?capped(opt.weather/100)*(song&&opt.music ? .78 : 1):capped(opt.music/100)*.87):0;
  if(!target&&(systemVolume||!master||audition||!(wet?opt.weather:opt.music)||!t.level||waiting.has(t))){stopTrack(t);continue}
  if(target!==t.goal){
   t.from=t.level;t.goal=target;t.fromTime=now;
   t.span=short?130:(k==='tide'&&!target)?65:wet?840:!song?370:target?1180:810
  }
 }
 if(audition){
  const m=audition,t=m.audio;
  t.goal=playing&&!document.hidden&&!m.muted&&!m.paused?capped(m.level/100)*.9:0;
  if(t.goal){connectAudio(t);level(t,t.goal);startTrack(t)}else stopTrack(t);
  m.refresh()
 }else for(const k of wanted)startTrack(tracks[k]);
 if(!fade)fade=requestAnimationFrame(fader);
 refreshRetry()
}
function prime(){if(!playing){playing=true;sound()}}
function musicFor(n){
 const [k,num]=n.id.split('_'),index=Number(num||1)-1;
 const a=disc.scenes[k];let point=a[0];
 for(let i=1;i<a.length&&a[i][0]<=index;i++)point=a[i];
 return point
}
function cutSample(){
 if(fingerSound)stopTrack(fingerSound);
 previousCue=''
}
function score(n){
 if(previousCue&&previousCue.split('_')[0]!==n.id.split('_')[0])cutSample();
 const [,next,wet]=musicFor(n);
 const changed=next!==song||wet!==rainy;
 song=next;rainy=wet;
 if(isFast()){
  clearTimeout(ambWait);ambWait=setTimeout(()=>sound(),170)
 }else if(changed||ambWait){clearTimeout(ambWait);ambWait=0;sound()}
 const id=disc.samples[n.id];
 if(id&&n.id!==previousCue&&!isFast()&&playing&&!opt.silent&&opt.volume&&opt.effects&&!document.hidden&&!audition&&!systemVolume){
  if(fingerSound && fingerSound.cueId!==id){
   stopTrack(fingerSound);fingerSound=null
  }
  if(!fingerSound){fingerSound=makeAudio(id+'.wav',false);fingerSound.cueId=id}
  fingerSound.weight=disc.weights[n.id]||1;
  fingerSound.goal=capped(opt.volume/100)*capped(opt.effects/100)*.98*fingerSound.weight;
  connectAudio(fingerSound);
  if(systemVolume){stopTrack(fingerSound);previousCue=n.id;return}
  level(fingerSound,fingerSound.goal);
  if(fingerSound.hasAttribute('src'))fingerSound.currentTime=0;
  startTrack(fingerSound)
 }
 previousCue=n.id
}
const prettyClock=s=>Math.floor(Math.max(s,0)/60)+':'+String(Math.floor(Math.max(s,0)%60)).padStart(2,'0');
function finishMusicRoom(){
 if(!audition)return;
 const m=audition;audition=null;
 discardPreview(m.audio);
 $('panel').classList.remove('musicRoom');sound()
}
function musicRoom(){
 if(audition)return;
 const fromSettings=panelType==='setting';
 const resumeTrack=playlist.findIndex(a=>a.k===song);
 popup('音乐鉴赏',p=>{
  $('panel').classList.add('musicRoom');
  const main=elem('div','albumRoom'),artSide=elem('section','albumPlayer'),list=elem('div','playlist');
  const visual=elem('div','albumArt');visual.append(art('title',''));
  const brand=elem('span','trackStamp','');visual.append(brand);
  const name=elem('h3','albumTitle'),note=elem('p','albumNote'),credit=elem('div','albumCredit');
  const ctrl=elem('div','albumBtns');
  const play=btn('播放',()=>{m.paused=!m.paused;sound(true)},'albumPlay');
  const seek=elem('input','albumSeek'),elapsed=elem('span'),end=elem('span');
  Object.assign(seek,{type:'range',min:0,max:1000,step:1,value:0});seek.setAttribute('aria-label','试听进度');
  const times=elem('div','albumTimes');
  const back=btn(fromSettings?'返回设置':'返回',()=>{close();if(fromSettings)settings()},'albumBack');
  const loud=elem('input');Object.assign(loud,{type:'range',min:0,max:100,value:opt.volume});loud.setAttribute('aria-label','音乐音量');
  const mute=btn('静音',()=>{m.muted=!m.muted;sound(true)});mute.title='切换试听静音 M';
  const m={i:resumeTrack<0?0:resumeTrack,paused:false,audio:null,refresh:null,muted:opt.silent,level:opt.volume};
  m.toggleMute=()=>mute.click();
  const meter=elem('div','albumLevel');
  meter.append(mute,loud);
  loud.oninput=()=>{m.level=Number(loud.value);sound(true)};
  const returnNote=elem('p','albumFoot','试听不会改变故事进度。关闭后回到原来的场景和配乐。');
  const choose=(i,initial=false)=>{
   if(m.audio)discardPreview(m.audio)
   m.i=(i+playlist.length)%playlist.length;
   const r=playlist[m.i];
   m.audio=makeAudio(r.k+'.mp3',false);m.paused=false;
   m.audio.onended=()=>{if(audition===m)choose(m.i+1,true)};
   m.audio.ontimeupdate=m.audio.onloadedmetadata=()=>{if(audition===m)m.refresh()};
   name.textContent=r.title;credit.textContent=r.role+'　·　'+r.sound;note.textContent=r.note;
   brand.textContent=pad(m.i+1)+'  /  '+playlist.length;
   Array.from(list.children).forEach((e,i)=>{e.classList.toggle('activeSong',i===m.i);e.setAttribute('aria-pressed',String(i===m.i))});
   const el=list.children[m.i];
   if(el.offsetTop<list.scrollTop||el.offsetTop+el.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=Math.max(0,el.offsetTop-20);
   sound(true)
  };
  m.refresh=()=>{
   const t=m.audio.currentTime||0,d=m.audio.duration||playlist[m.i].duration;
   elapsed.textContent=prettyClock(t);end.textContent=prettyClock(d);
   seek.value=Math.round(t/d*1000);seek.setAttribute('aria-valuetext',prettyClock(t)+' / '+prettyClock(d));
   play.disabled=m.muted||!m.level;
   play.textContent=m.paused||play.disabled?'播放':'暂停';
   mute.textContent=m.muted?'开声音':'静音';
   mute.setAttribute('aria-pressed',String(m.muted));
   const tip=systemVolume&&systemConfirmed?'当前浏览器使用系统音量，静音和暂停仍然可用。':!m.level?'试听音量为零。向右拖动音量滑块。':m.muted?'试听已静音。点「开声音」或按 M 恢复。':'试听不会改动进度或游戏音量。';
   if(returnNote.textContent!==tip)returnNote.textContent=tip
  };
  seek.oninput=()=>{if(m.audio.readyState>=1){m.audio.currentTime=Number(seek.value)/1000*m.audio.duration;m.refresh()}};
  for(const [i,r]of playlist.entries()){
   const item=btn('',()=>choose(i),'trackRow');item.dataset.track=r.k;
   item.append(elem('span','trackNum',pad(i+1)),elem('span','trackTitle',r.title),elem('span','trackRole',r.role),elem('span','trackTime',prettyClock(r.duration)));list.append(item)
  }
  ctrl.append(btn('上一首',()=>choose(m.i-1)),play,btn('下一首',()=>choose(m.i+1)));
  times.append(elapsed,seek,end);artSide.append(visual,name,credit,note,times,ctrl,meter);
  const detail=elem('div','albumOut');detail.append(back,returnNote);
  main.append(artSide,list);p.append(main,detail);
  audition=m;choose(m.i,true)
 },'music')
}
document.getElementById('panel').addEventListener('close',()=>{if(!$('panel').open&&audition)finishMusicRoom();refreshRetry()});
