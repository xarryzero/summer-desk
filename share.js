window.rainOfflineEnabled="summer-desk-gh-86-fee88050f40172ba";
'use strict';
/* 分享的网址只带游戏入口或固定路线编号。存档留在浏览器。 */
function enableBrowserTools(){
 const share=btn('分享',()=>openShare(),'shareButton');
 share.setAttribute('aria-label','分享游戏与离线保存');share.title='分享与离线';share.id='shareGame';
 $('quick').prepend(share);
 if(!document.fullscreenEnabled&&!document.documentElement.requestFullscreen){
  const b=document.querySelector('#quick [data-do=full]');if(b)b.hidden=true
 }
}
function shareBox(title,url){
 const block=elem('div','copyArea'),input=elem('input','shareURL'),note=elem('span','shareStatus');
 input.type='text';input.value=url;input.readOnly=true;input.setAttribute('aria-label',title);
 input.onclick=()=>input.select();note.setAttribute('role','status');
 const links=elem('div','actions shareActions');
 links.append(btn('复制链接',async()=>{
  let copied=false;
  try{await navigator.clipboard.writeText(url);copied=true}catch{
   input.focus();input.select();input.setSelectionRange(0,input.value.length);
   try{copied=document.execCommand('copy')}catch{}
  }
  note.textContent=copied?'已复制':'长按或选中网址就能复制'
 },'accent copyGame'));
 if(navigator.share)links.append(btn('系统分享',async()=>{
  try{await navigator.share({title,url})}catch(e){if(e.name!=='AbortError')note.textContent='请改用复制链接'}
 },'nativeShare'));
 links.append(note);block.append(input,links);return block
}
function publicRoot(){return new URL('./',location.href).href}
function openShare(fromSettings=false){
 popup('分享与离线',p=>{
  const root=publicRoot(),title='班长和同桌都是病娇，我该选谁？';
  const card=elem('section','shareSheet'),qr=elem('img','shareQR'),side=elem('div','shareInfo');
  qr.width=200;qr.height=200;qr.alt='扫码打开游戏首页';qr.src='qr.png';
  side.append(elem('h3','',title),elem('p','sub','打开链接或扫码就能玩。朋友会从标题页开始，看不到你的存档和选择。'),shareBox(title,root));
  card.append(qr,side);p.append(card);
  const walk=elem('details','shareGuide');walk.append(elem('summary','','分享攻略、往事、夜话或结局（剧透）'));
  const sel=elem('select','shareSelect');sel.setAttribute('aria-label','选择要分享的页面');
  const option=(label,hash)=>sel.append(Object.assign(elem('option','',label),{value:hash}));
  option('六组故事的攻略与全文','#guide');
  option('杨晓曦线　·　三段录像与未说完的话（剧透）','#reels');
  routeList.forEach((r,i)=>option(destinations[r.id].tier+' '+pad(i+1)+'　'+destinations[r.id].label+'　｜　'+ends[r.id].title,'#end-'+(i+1)));
  option('她们的往事　·　八段回忆','#past');
  memoriesByTime.forEach((m,i)=>option(m.who+'　·　'+m.when+'　｜　'+m.title,'#past-'+(i+1)));
  for(const k of ['9','4','5','8'])option('姐姐的约定　·　'+sisterBook[k].title,'#sister-'+k);
  option('夜话　·　四段囚禁、婚夜与三次录像','#night');
  nightBook.forEach((m,i)=>option('夜话 '+pad(i+1)+'　'+m.when+'　｜　'+m.title,'#night-'+(i+1)));
  const links=elem('div','routeCopy'),refresh=()=>links.replaceChildren(shareBox(title+' · '+sel.selectedOptions[0].textContent,root+sel.value));
  sel.onchange=refresh;refresh();walk.append(sel,links);p.append(walk);
  const pack=elem('div','shareOffline');pack.append(elem('strong','','在这台设备上玩'));
  pack.append(elem('p','sub','iPhone 可用 Safari 的「分享 → 添加到主屏幕」。安卓可在 Chrome 菜单里添加到主屏幕。存档跟随当前浏览器，换设备前请在「读取存档」里导出当前进度。'));
  if('serviceWorker' in navigator&&'caches' in window&&window.isSecureContext&&window.rainOfflineEnabled){
   const row=elem('div','actions shareActions'),state=elem('span','offlineState'),save=btn('保存离线版',beginOffline,'saveOffline');
   state.setAttribute('aria-live','polite');row.append(save,state);pack.append(row);offlineUI={state,save};showOfflineProgress();
   readOfflineStatus().catch(()=>{})
  }
  p.append(pack);
  if(fromSettings)p.append(btn('返回设置',settings,'accent'))
 },'share')
}
let offlineUI=null,preparing=false,offlineCopyReady=false,progressText='';
function showOfflineProgress(){
 if(!offlineUI)return;
 const {state,save}=offlineUI;
 state.textContent=progressText||(offlineCopyReady?'已保存。可以在此浏览器离线重开游戏。':'约 131 MB，建议连接 Wi-Fi 后保存。');
 save.disabled=preparing;save.textContent=preparing?'保存中…':offlineCopyReady?'检查离线文件':'保存离线版'
}
const offlineEntries85=["app.webmanifest","art/acrosslane.webp","art/afterbell.webp","art/afterhours.webp","art/aisleseat.webp","art/amberfold.webp","art/amberpillow.webp","art/armrest.webp","art/askagain.webp","art/askchair.webp","art/asktwice.webp","art/awake.webp","art/backoncourse.webp","art/backseat.webp","art/bagseat.webp","art/banquet.webp","art/beforelaugh.webp","art/blockleft.webp","art/blockright.webp","art/blueclips.webp","art/bluecover.webp","art/bluejar.webp","art/bluevow.webp","art/bonejam.webp","art/bothphones.webp","art/breakfast.webp","art/broth.webp","art/bunnysocks.webp","art/busaway.webp","art/busstop.webp","art/cafe.webp","art/calendar.webp","art/callignored.webp","art/cap.webp","art/carryaway.webp","art/cartcase.webp","art/chair.webp","art/chalk.webp","art/chalkghost.webp","art/chatproof.webp","art/chenback.webp","art/chenhurt.webp","art/chenphoto.webp","art/chensmile.webp","art/chenstage.webp","art/clearcase.webp","art/clock.webp","art/closekiss.webp","art/closelid.webp","art/crackedchestnut.webp","art/crane.webp","art/cranegiggle.webp","art/cranelook.webp","art/crossing.webp","art/cuff.webp","art/cupreturn.webp","art/curtain.webp","art/dadssleeve.webp","art/daredelete.webp","art/dawnquilt.webp","art/daydesk.webp","art/daykitchen.webp","art/dinnertable.webp","art/dodgebow.webp","art/dontask.webp","art/doorvoice.webp","art/drawcircle.webp","art/dream.webp","art/dressing.webp","art/dropback.webp","art/dryseat.webp","art/duenote.webp","art/duo.webp","art/duty.webp","art/duveteyes.webp","art/earcup.webp","art/earwhisper.webp","art/elbowline.webp","art/empty.webp","art/eraserdown.webp","art/eyesclosed.webp","art/family.webp","art/familynew.webp","art/familyseated.webp","art/father.webp","art/field.webp","art/finalbell.webp","art/finale.webp","art/findson.webp","art/firstegg.webp","art/firsthug.webp","art/firstrow.webp","art/firstsat.webp","art/firstseat.webp","art/firstview.webp","art/firstwrap.webp","art/flinch.webp","art/folded.webp","art/fourthfloor.webp","art/frontdraft.webp","art/gatehouse.webp","art/glass.webp","art/greencheck.webp","art/halfcord.webp","art/halfcurtain.webp","art/hall.webp","art/hero.webp","art/highledge.webp","art/hiring.webp","art/hiswarmhand.webp","art/holdtime.webp","art/home.webp","art/hug.webp","art/icecups.webp","art/imprint.webp","art/injury.webp","art/keptbox.webp","art/keymark.webp","art/kitchen.webp","art/lapel.webp","art/lapelbefore.webp","art/lastbeacon.webp","art/lastbus.webp","art/lasttea.webp","art/latchmoon.webp","art/latchwait.webp","art/layover.webp","art/leanumbrella.webp","art/leftear.webp","art/leftwaiting.webp","art/letterfront.webp","art/listen.webp","art/littleoath.webp","art/littleshoes.webp","art/living.webp","art/lobbydoor.webp","art/lock.webp","art/longtake.webp","art/lookabove.webp","art/lookaway.webp","art/lozenge.webp","art/meantthem.webp","art/meet.webp","art/micdown.webp","art/mirror.webp","art/moonhug.webp","art/moonwalk.webp","art/movingbox.webp","art/muffledring.webp","art/mute.webp","art/newsill.webp","art/nightcase.webp","art/nightchair.webp","art/nightcot.webp","art/nightlane.webp","art/nightvoyage.webp","art/nightward.webp","art/nineminutes.webp","art/nobolt.webp","art/noodles.webp","art/noticebelow.webp","art/o1.webp","art/o2.webp","art/o3.webp","art/o4.webp","art/o5.webp","art/o6.webp","art/o7.webp","art/o8.webp","art/oconf.webp","art/officehour.webp","art/oldalbum.webp","art/oldbadge.webp","art/onering.webp","art/outloud.webp","art/overmonitor.webp","art/palmrest.webp","art/parcelchair.webp","art/part.webp","art/passwhole.webp","art/pausehand.webp","art/peach.webp","art/peelopen.webp","art/pencilwait.webp","art/phonelist.webp","art/photos.webp","art/pickup.webp","art/pills.webp","art/pillsday.webp","art/pinkelastic.webp","art/pinklaugh.webp","art/pinkline.webp","art/pinkseat.webp","art/play.webp","art/pocket.webp","art/pointarm.webp","art/post.webp","art/potato.webp","art/practicedsmile.webp","art/pullhem.webp","art/quietvoice.webp","art/quiltblue.webp","art/rain.webp","art/rainblur.webp","art/rainclass.webp","art/rainhall.webp","art/rainkitchen.webp","art/recoil.webp","art/redbook.webp","art/redcoat.webp","art/redticket.webp","art/rental.webp","art/repeatcall.webp","art/reserved.webp","art/reversedraft.webp","art/ringback.webp","art/rival.webp","art/river.webp","art/roof.webp","art/rooftalk.webp","art/room.webp","art/ruler.webp","art/sayitagain.webp","art/scent.webp","art/schoolnap.webp","art/screen.webp","art/sealed.webp","art/seat.webp","art/secondline.webp","art/secondmate.webp","art/secondsat.webp","art/secondview.webp","art/sewagain.webp","art/shield.webp","art/shirtbutton.webp","art/shoewipe.webp","art/shutter.webp","art/silverdrive.webp","art/silverline.webp","art/sister.webp","art/sixsteps.webp","art/slipped.webp","art/smallwave.webp","art/snatchback.webp","art/snipped.webp","art/softanswer.webp","art/speakerphone.webp","art/speakup.webp","art/spilled.webp","art/spilt.webp","art/splice.webp","art/splitforher.webp","art/spoonfall.webp","art/stage.webp","art/staircase.webp","art/stationlane.webp","art/stillconnected.webp","art/stopaudio.webp","art/stopped.webp","art/stormhall.webp","art/straightbraid.webp","art/street.webp","art/studio.webp","art/sun.webp","art/sunnyvows.webp","art/table.webp","art/tearonwrist.webp","art/tenant.webp","art/thinquestion.webp","art/thirdview.webp","art/threads.webp","art/ticket.webp","art/tiltedblind.webp","art/title.webp","art/tornpink.webp","art/tornstrip.webp","art/tuesdays.webp","art/twenty.webp","art/twentyrims.webp","art/twoearlier.webp","art/twominutes.webp","art/twosteps.webp","art/umbrella.webp","art/unasked.webp","art/uncapped.webp","art/unclesdoor.webp","art/unraisedeyes.webp","art/unsent.webp","art/unsenttext.webp","art/untasted.webp","art/unworn.webp","art/waitforword.webp","art/wallring.webp","art/ward.webp","art/warmthumb.webp","art/wedding.webp","art/weddingdrive.webp","art/welcome.webp","art/wetshoulder.webp","art/wholefilm.webp","art/wholeorange.webp","art/window.webp","art/wings.webp","art/wipeglass.webp","art/withdraw.webp","art/withdrew.webp","art/y1.webp","art/y2.webp","art/y3.webp","art/y4.webp","art/y5.webp","art/y6.webp","art/y7.webp","art/y8.webp","art/ycoat.webp","art/yconf.webp","art/yesagain.webp","art/yolkfilm.webp","bird.svg","destinations.js","editions.js","endings.css","engine.js","icon-180.png","icon-192.png","icon-512.png","index.html","launch.js","library.js","music.css","music.js","papers.css","papers.js","paths.css","paths.js","qr.png","rain.css","rain.js","reading.css","reading.js","routes.js","score.js","share.js","sound/desk.mp3","sound/glass.mp3","sound/home.mp3","sound/knock.wav","sound/latch.mp3","sound/letters.mp3","sound/line.mp3","sound/lovely.mp3","sound/pane.mp3","sound/paper.mp3","sound/rain.mp3","sound/reel.mp3","sound/reply.wav","sound/ribbon.mp3","sound/seat.mp3","sound/shore.mp3","sound/slice.mp3","sound/storm.mp3","sound/tide.mp3","sound/waltz.mp3","story.js","thumb/acrosslane.webp","thumb/afterbell.webp","thumb/afterhours.webp","thumb/aisleseat.webp","thumb/amberfold.webp","thumb/amberpillow.webp","thumb/armrest.webp","thumb/askagain.webp","thumb/askchair.webp","thumb/asktwice.webp","thumb/awake.webp","thumb/backoncourse.webp","thumb/backseat.webp","thumb/bagseat.webp","thumb/banquet.webp","thumb/beforelaugh.webp","thumb/blockleft.webp","thumb/blockright.webp","thumb/blueclips.webp","thumb/bluecover.webp","thumb/bluejar.webp","thumb/bluevow.webp","thumb/bonejam.webp","thumb/bothphones.webp","thumb/breakfast.webp","thumb/broth.webp","thumb/bunnysocks.webp","thumb/busaway.webp","thumb/busstop.webp","thumb/cafe.webp","thumb/calendar.webp","thumb/callignored.webp","thumb/cap.webp","thumb/carryaway.webp","thumb/cartcase.webp","thumb/chair.webp","thumb/chalk.webp","thumb/chalkghost.webp","thumb/chatproof.webp","thumb/chenback.webp","thumb/chenhurt.webp","thumb/chenphoto.webp","thumb/chensmile.webp","thumb/chenstage.webp","thumb/clearcase.webp","thumb/clock.webp","thumb/closekiss.webp","thumb/closelid.webp","thumb/crackedchestnut.webp","thumb/crane.webp","thumb/cranegiggle.webp","thumb/cranelook.webp","thumb/crossing.webp","thumb/cuff.webp","thumb/cupreturn.webp","thumb/curtain.webp","thumb/dadssleeve.webp","thumb/daredelete.webp","thumb/dawnquilt.webp","thumb/daydesk.webp","thumb/daykitchen.webp","thumb/dinnertable.webp","thumb/dodgebow.webp","thumb/dontask.webp","thumb/doorvoice.webp","thumb/drawcircle.webp","thumb/dream.webp","thumb/dressing.webp","thumb/dropback.webp","thumb/dryseat.webp","thumb/duenote.webp","thumb/duo.webp","thumb/duty.webp","thumb/duveteyes.webp","thumb/earcup.webp","thumb/earwhisper.webp","thumb/elbowline.webp","thumb/empty.webp","thumb/eraserdown.webp","thumb/eyesclosed.webp","thumb/family.webp","thumb/familynew.webp","thumb/familyseated.webp","thumb/father.webp","thumb/field.webp","thumb/finalbell.webp","thumb/finale.webp","thumb/findson.webp","thumb/firstegg.webp","thumb/firsthug.webp","thumb/firstrow.webp","thumb/firstsat.webp","thumb/firstseat.webp","thumb/firstview.webp","thumb/firstwrap.webp","thumb/flinch.webp","thumb/folded.webp","thumb/fourthfloor.webp","thumb/frontdraft.webp","thumb/gatehouse.webp","thumb/glass.webp","thumb/greencheck.webp","thumb/halfcord.webp","thumb/halfcurtain.webp","thumb/hall.webp","thumb/hero.webp","thumb/highledge.webp","thumb/hiring.webp","thumb/hiswarmhand.webp","thumb/holdtime.webp","thumb/home.webp","thumb/hug.webp","thumb/icecups.webp","thumb/imprint.webp","thumb/injury.webp","thumb/keptbox.webp","thumb/keymark.webp","thumb/kitchen.webp","thumb/lapel.webp","thumb/lapelbefore.webp","thumb/lastbeacon.webp","thumb/lastbus.webp","thumb/lasttea.webp","thumb/latchmoon.webp","thumb/latchwait.webp","thumb/layover.webp","thumb/leanumbrella.webp","thumb/leftear.webp","thumb/leftwaiting.webp","thumb/letterfront.webp","thumb/listen.webp","thumb/littleoath.webp","thumb/littleshoes.webp","thumb/living.webp","thumb/lobbydoor.webp","thumb/lock.webp","thumb/longtake.webp","thumb/lookabove.webp","thumb/lookaway.webp","thumb/lozenge.webp","thumb/meantthem.webp","thumb/meet.webp","thumb/micdown.webp","thumb/mirror.webp","thumb/moonhug.webp","thumb/moonwalk.webp","thumb/movingbox.webp","thumb/muffledring.webp","thumb/mute.webp","thumb/newsill.webp","thumb/nightcase.webp","thumb/nightchair.webp","thumb/nightcot.webp","thumb/nightlane.webp","thumb/nightvoyage.webp","thumb/nightward.webp","thumb/nineminutes.webp","thumb/nobolt.webp","thumb/noodles.webp","thumb/noticebelow.webp","thumb/o1.webp","thumb/o2.webp","thumb/o3.webp","thumb/o4.webp","thumb/o5.webp","thumb/o6.webp","thumb/o7.webp","thumb/o8.webp","thumb/oconf.webp","thumb/officehour.webp","thumb/oldalbum.webp","thumb/oldbadge.webp","thumb/onering.webp","thumb/outloud.webp","thumb/overmonitor.webp","thumb/palmrest.webp","thumb/parcelchair.webp","thumb/part.webp","thumb/passwhole.webp","thumb/pausehand.webp","thumb/peach.webp","thumb/peelopen.webp","thumb/pencilwait.webp","thumb/phonelist.webp","thumb/photos.webp","thumb/pickup.webp","thumb/pills.webp","thumb/pillsday.webp","thumb/pinkelastic.webp","thumb/pinklaugh.webp","thumb/pinkline.webp","thumb/pinkseat.webp","thumb/play.webp","thumb/pocket.webp","thumb/pointarm.webp","thumb/post.webp","thumb/potato.webp","thumb/practicedsmile.webp","thumb/pullhem.webp","thumb/quietvoice.webp","thumb/quiltblue.webp","thumb/rain.webp","thumb/rainblur.webp","thumb/rainclass.webp","thumb/rainhall.webp","thumb/rainkitchen.webp","thumb/recoil.webp","thumb/redbook.webp","thumb/redcoat.webp","thumb/redticket.webp","thumb/rental.webp","thumb/repeatcall.webp","thumb/reserved.webp","thumb/reversedraft.webp","thumb/ringback.webp","thumb/rival.webp","thumb/river.webp","thumb/roof.webp","thumb/rooftalk.webp","thumb/room.webp","thumb/ruler.webp","thumb/sayitagain.webp","thumb/scent.webp","thumb/schoolnap.webp","thumb/screen.webp","thumb/sealed.webp","thumb/seat.webp","thumb/secondline.webp","thumb/secondmate.webp","thumb/secondsat.webp","thumb/secondview.webp","thumb/sewagain.webp","thumb/shield.webp","thumb/shirtbutton.webp","thumb/shoewipe.webp","thumb/shutter.webp","thumb/silverdrive.webp","thumb/silverline.webp","thumb/sister.webp","thumb/sixsteps.webp","thumb/slipped.webp","thumb/smallwave.webp","thumb/snatchback.webp","thumb/snipped.webp","thumb/softanswer.webp","thumb/speakerphone.webp","thumb/speakup.webp","thumb/spilled.webp","thumb/spilt.webp","thumb/splice.webp","thumb/splitforher.webp","thumb/spoonfall.webp","thumb/stage.webp","thumb/staircase.webp","thumb/stationlane.webp","thumb/stillconnected.webp","thumb/stopaudio.webp","thumb/stopped.webp","thumb/stormhall.webp","thumb/straightbraid.webp","thumb/street.webp","thumb/studio.webp","thumb/sun.webp","thumb/sunnyvows.webp","thumb/table.webp","thumb/tearonwrist.webp","thumb/tenant.webp","thumb/thinquestion.webp","thumb/thirdview.webp","thumb/threads.webp","thumb/ticket.webp","thumb/tiltedblind.webp","thumb/title.webp","thumb/tornpink.webp","thumb/tornstrip.webp","thumb/tuesdays.webp","thumb/twenty.webp","thumb/twentyrims.webp","thumb/twoearlier.webp","thumb/twominutes.webp","thumb/twosteps.webp","thumb/umbrella.webp","thumb/unasked.webp","thumb/uncapped.webp","thumb/unclesdoor.webp","thumb/unraisedeyes.webp","thumb/unsent.webp","thumb/unsenttext.webp","thumb/untasted.webp","thumb/unworn.webp","thumb/waitforword.webp","thumb/wallring.webp","thumb/ward.webp","thumb/warmthumb.webp","thumb/wedding.webp","thumb/weddingdrive.webp","thumb/welcome.webp","thumb/wetshoulder.webp","thumb/wholefilm.webp","thumb/wholeorange.webp","thumb/window.webp","thumb/wings.webp","thumb/wipeglass.webp","thumb/withdraw.webp","thumb/withdrew.webp","thumb/y1.webp","thumb/y2.webp","thumb/y3.webp","thumb/y4.webp","thumb/y5.webp","thumb/y6.webp","thumb/y7.webp","thumb/y8.webp","thumb/ycoat.webp","thumb/yconf.webp","thumb/yesagain.webp","thumb/yolkfilm.webp","touch.css"];
async function complete85(){
 const key=window.rainOfflineEnabled;
 if(!key||!(await caches.keys()).includes(key))return false;
 const c=await caches.open(key);
 const list=new Set((await c.keys()).map(r=>r.url));
 return list.has(new URL('./__complete__',location.href).href)
   &&offlineEntries85.every(file=>list.has(new URL(file,location.href).href))
}
let checkId85=0;
async function readOfflineStatus(){
 if(preparing)return;
 const check=++checkId85;
 const last=offlineCopyReady;
 const ok=!!navigator.serviceWorker.controller&&await complete85().catch(()=>false);
 if(check!==checkId85||preparing)return;
 offlineCopyReady=ok;
 if(last&&!ok)progressText='这个浏览器里的离线文件不全，请联网后重新保存。';
 if(ok)progressText='';
 showOfflineProgress()
}
async function beginOffline(){
 if(preparing)return;
 checkId85++;preparing=true;progressText='准备中，请保持页面打开。';showOfflineProgress();
 let workerChannel;
 try{
  const registration=await navigator.serviceWorker.register('./sw.js?release='+encodeURIComponent(window.rainOfflineEnabled),{scope:'./',updateViaCache:'none'});
  const waitReady=new Promise((_,r)=>setTimeout(()=>r(Error('timeout')),25000));
  const sw=await Promise.race([navigator.serviceWorker.ready,waitReady]);
  let worker=registration.installing||registration.waiting||registration.active||sw.active;
  if(worker&&worker.state!=='activated'){
   await Promise.race([new Promise((done,fail)=>{
    const changed=()=>{if(worker.state==='activated')done();if(worker.state==='redundant')fail(Error('version'))};
    worker.addEventListener('statechange',changed);changed()
   }),waitReady])
  }
  if(!worker)throw Error('activation');
  workerChannel=new MessageChannel();
  await new Promise((resolve,reject)=>{
   let timeout;
   function reset(){clearTimeout(timeout);timeout=setTimeout(()=>reject(Error('timeout')),65000)}
   reset();
   workerChannel.port1.onmessage=({data})=>{
    clearTimeout(timeout);
    if(data.done){resolve();return}
    if(data.error){reject(Error(data.error));return}
    progressText='已保存 '+data.n+' / '+data.total+' 项，请保持页面打开。';showOfflineProgress();reset()
   };
   worker.postMessage({type:'save',version:window.rainOfflineEnabled},[workerChannel.port2])
  });
  if(!await complete85())throw Error('empty');
  offlineCopyReady=true;progressText='已保存。断网后，用这个浏览器打开原网址即可。'
 }catch(e){
  offlineCopyReady=await complete85().catch(()=>false);
  progressText=e.message==='version'?'游戏刚更新，请刷新页面再保存。':'离线版未保存完整。请检查网络和可用空间，连网后重试。可在存档页点「导出当前进度」备份存档。'
 }finally{preparing=false;workerChannel?.port1.close();showOfflineProgress()}
}
enableBrowserTools();
