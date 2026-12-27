'use strict';
// 正常进度与点播进度分开。所有可持续的操作共用一个计时器，遇到选择、失焦或打开窗口就停。
let ctrlPending=0,heldSkip=false,jumpOrigin=null;
const isFast=()=>tour?!!tour.skip:skip;
function clearHold(){
 clearTimeout(ctrlPending);ctrlPending=0;heldSkip=false
}
function fastDelay(){
 return Math.round(1000/Math.max(6,Math.min(48,Number(opt.rate)||24)))
}
function speakDelay(ch,next){
 if(!opt.markPause||!next)return opt.delay;
 let beat=0;
 if((ch==='…'&&next!=='…')||(ch==='—'&&next!=='—'))beat=5;
 else if('。？！'.includes(ch)&&!'？！…」”'.includes(next))beat=3.5;
 else if('，、：'.includes(ch))beat=1.35;
 return opt.delay+Math.round(Math.min(27,opt.delay)*beat)
}
function chapterLast(){
 if(tour.r.pastCards){
  const card=pastCardAt(tour.r,tour.at);
  return tour.at+1===(card.next??tour.nodes.length)
 }
 return tour.at===tour.nodes.length-1||sectionOf(tour.nodes[tour.at].id)!==sectionOf(tour.nodes[tour.at+1].id)
}
function markAction(id,pressed,label,symbol,blocked=false){
 const b=$(id);if(!b)return;
 b.classList.toggle('on',!!pressed);
 if(pressed!==null)b.setAttribute('aria-pressed',String(!!pressed));
 const t=b.querySelector('span');if(t&&t.textContent!==label)t.textContent=label;
 const icon=b.querySelector('use'),href='#r-'+symbol;
 if(icon&&icon.getAttribute('href')!==href)icon.setAttribute('href',href);
 if(b.disabled!==!!blocked)b.disabled=!!blocked
}
function buttons(){
 const speed=isFast(),moving=tour?tour.auto:auto;
 $('box').classList.toggle('fast',speed||opt.delay===0);
 const badge=$('modeFlag');
 badge.hidden=!speed&&!moving;
 let state=speed?(heldSkip?'松开 Ctrl 即停':tour?.r.pastCards?'快进中 · 到段末停':tour?'快进中 · 到章末停':opt.seenOnly?'快进中 · 仅读过':'快进中 · 到选择停'):moving?'自动阅读中':'';
 if(badge.textContent!==state)badge.textContent=state;
 if(tour){
  const last=tour.at===tour.nodes.length-1;
  markAction('tourAuto',moving,moving?'暂停':'自动',moving?'pause':'auto',last);
  markAction('tourSkip',speed,speed?'停止':'快进',speed?'pause':'skip',last);
  return
 }
 const final=!!(s&&book&&E.node(book,s).end),blocked=atChoice||final;
 markAction('auto',auto,auto?'暂停':'自动',auto?'pause':'auto',atChoice);
 markAction('skip',skip,skip?'停止':'快进',skip?'pause':'skip',blocked);
 $('skip').title=atChoice?'选好后可继续快进':final?'这是最后一句':'单击或按 K 切换，按住 Ctrl 临时快进。到选择处停';
 markAction('forward',null,atChoice?'请选择':'继续','next',atChoice);
 markAction('jumpNext',null,jumpOrigin?'撤回跳转':opt.seenOnly?'到未读':'下个选择',jumpOrigin?'back':'jump',!jumpOrigin&&blocked);
 $('jumpNext').classList.toggle('undo',!!jumpOrigin);
 $('jumpNext').title=jumpOrigin?'回到刚才跳转前的位置　J':opt.seenOnly?'在未读句、下个选择或最后一句处停，可撤回　J':'跳到下个选择或最后一句，可撤回　J'
}
function stop(){
 const fast=isFast();
 auto=skip=false;
 if(tour)tour.skip=tour.auto=false;
 clearTimeout(timer);timer=0;clearHold();buttons();
 if(fast&&ambWait){clearTimeout(ambWait);ambWait=0;sound()}
}
function toggleFast(held=false){
 if(!tour&&!active())return;
 if(isFast()){if(!held)stop();return}
 if($('hud').hidden)return;
 if(tour){
  if(tour.at>=tour.nodes.length-1)return;
  const fromEdge=chapterLast();
  clearTimeout(timer);timer=0;
  tour.auto=false;tour.skip=true;heldSkip=held;cutSample();buttons();
  if(fromEdge)tourCommand('next',true);else planTour();
  return
 }
 if(atChoice){if(!held)toast('选好以后就能继续快进');return}
 if(E.node(book,s).end){if(typing)finish();return}
 if(opt.seenOnly&&!memory.seen[lineKey(E.node(book,s))]){stop();
   if(typing)finish();
   toast('这一句还没读过。可在设置中改成全文快进');return
 }
 auto=false;skip=true;heldSkip=held;cutSample();buttons();
 if(typing)finish();else schedule()
}
function planTour(){
 clearTimeout(timer);timer=0;
 if(!tour)return;
 if(tour.at===tour.nodes.length-1||tour.skip&&chapterLast()){stop();return}
 buttons();
 if(!tour.auto&&!tour.skip)return;
 const n=tour.nodes[tour.at];
 const delay=tour.skip?fastDelay():opt.interval*100+(n.text.length+$('extraLine').textContent.length)*59;
 timer=setTimeout(()=>{if(tour&&(tour.skip||tour.auto)&&!document.hidden&&!$('hud').hidden&&!$('panel').open)tourCommand('next',true)},delay)
}
// 使用正常的分支判断逐句前推，跳过的台词不会自动记为已读。绝不替玩家作选择。
function toDecision(){
 if(!active())return;
 stop();
 if(jumpOrigin){
  const prev=jumpOrigin;jumpOrigin=null;
  jump(prev,true);return
 }
 if(atChoice||E.node(book,s).end)return;
 if(typing)finish();
 if(atChoice)return;
 const start=s;
 let target=s,unread=false;
 while(true){
  const n=E.node(book,target),choices=E.options(book,target);
  if(n.end||choices.some(c=>!c.id.startsWith('auto')))break;
  if(opt.seenOnly&&!memory.seen[lineKey(n)]){unread=true;break}
  target=choices.length?E.choose(book,target,choices[0].id):E.next(book,target)
 }
 if(start===target)return;
 cutSample();s=target;jumpOrigin=start;render(true);buttons();
 if(unread)toast('停在第一句未读的内容')
}
function previousSentence(){
 if(!active())return;stop();
 if(s.history.length){
  const target=E.rewind(book,s,s.history.length-1);
  jump(target,true,jumpOrigin&&target.history.length>jumpOrigin.history.length)
 }
 else if(typing)finish()
}
function scrollSentence(delta){
 if(tour){
  stop();
  if($('hud').hidden){hide('hud',false);return}
  if(delta<0?tour.at>0:tour.at<tour.nodes.length-1)tourCommand(delta<0?'prev':'next');
  return
 }
 if(!$('end').hidden){if(delta<0&&s)jump(s,true);return}
 if(!active())return;
 stop();
 if($('hud').hidden){hide('hud',false);return}
 if(delta<0)return previousSentence();
 if(atChoice)return;
 // 如果当前台词带选项，即使滚轮发生在逐字播放中也只能显示选项。
 if(typing)finish();
 if(!atChoice)advance(false,true)
}
function cancelControl(){
 clearTimeout(ctrlPending);ctrlPending=0;
 if(heldSkip)stop()
}
function readingKeys(e){
 if(!ready)return;
 if(e.key!=='Control'){
  if(e.ctrlKey||e.altKey||e.metaKey||ctrlPending||heldSkip)cancelControl();
  return
 }
 if(e.repeat||e.altKey||e.metaKey||e.shiftKey||$('panel').open||$('zoom').open||$('hud').hidden||document.hidden||(!active()&&!tour)||isFast())return;
 clearTimeout(ctrlPending);
 // 等待组合键，避免复制、查找、缩放或切换窗口时误跳。
 ctrlPending=setTimeout(()=>{
  ctrlPending=0;
  if(!document.hidden&&!$('panel').open&&!$('zoom').open&&!$('hud').hidden&&(tour||active()))toggleFast(true)
 },180)
}
let wheelFine=false,wheelAt=-1000,wheelWay=0,wheelMoved=false,slip=0;
function readingWheel(e){
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey){cancelControl();return}
 if(!ready||document.hidden||e.defaultPrevented||$('panel').open||$('zoom').open||
    (!active()&&!tour&&$('end').hidden)||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const way=Math.sign(e.deltaY),dy=Math.abs(e.deltaY);
 const content=e.target.closest?.('#speech,#extraLine');
 if(content&&content.scrollHeight>content.clientHeight+2&&
   (way<0?content.scrollTop>1:content.scrollTop<content.scrollHeight-content.clientHeight-1))return;
 e.preventDefault();
 const now=performance.now(),gap=now-wheelAt;wheelAt=now;
 if(gap>155||way!==wheelWay){wheelFine=wheelMoved=false;slip=0}
 wheelWay=way;
 // 像素级触控板有很长的惯性尾巴。普通滚轮按档响应，触控板同一方向的一次滑动只翻一句。
 if(e.deltaMode===0&&dy<38)wheelFine=true;
 if(e.deltaMode===0&&wheelFine){
  slip+=dy;
  if(wheelMoved||slip<5)return
 }
 wheelMoved=true;
 scrollSentence(way)
}
// 保护刚出现的选项。按下早、抬手晚的长按也属于前一次操作，键盘和辅助设备无需等待。
function presentChoices(opts){
 const holder=$('prompt');
 // 主线程忙时从画面真正有机会呈现的那帧起算。按下时间用事件自己的时间戳，避免排队的操作被当作新操作。
 let acceptAfter=Infinity;
 requestAnimationFrame(()=>{acceptAfter=performance.now()+250});
 holder.replaceChildren();
 for(const [i,c] of opts.entries()){
   let tooSoon=false;
   const b=btn(c.label,ev=>{
     ev.stopPropagation();
     if(ev.detail&&(tooSoon||ev.timeStamp<acceptAfter)){tooSoon=false;return}
     pick(c.id)
   });
   b.addEventListener('pointerdown',ev=>{
     tooSoon=ev.timeStamp<acceptAfter;
     if(tooSoon)ev.preventDefault()
   });
   b.prepend(elem('i','',pad(i+1)));holder.append(b)
 }
 hide('prompt',false)
}
function bindReading(){
 document.addEventListener('wheel',readingWheel,{passive:false});
 document.addEventListener('keydown',readingKeys,true);
 document.addEventListener('keyup',e=>{if(e.key==='Control')cancelControl()},true);
 window.addEventListener('blur',stop);
 window.addEventListener('pagehide',stop);
 document.addEventListener('pointerdown',()=>{if(ctrlPending)cancelControl()},true);
}
