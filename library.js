'use strict';
// 自由查看只读剧本和图像。独立的阅读位置不会进入存档、已读记录或历史。
const routeList=window.RAIN_ROUTES,sectionOf=id=>id.split('_')[0];
let library=null,tour=null,album=null;
function indexText(){
 if(library)return library;
 const groups=new Map(),byId=new Map(),numbers=new Map();
 for(const n of book.nodes){
  const id=sectionOf(n.id);
  if(!groups.has(id)){numbers.set(id,groups.size+1);groups.set(id,[])}
  groups.get(id).push(n);byId.set(n.id,n)
 }
 return library={groups,byId,numbers}
}
function thoughtOf(name=''){
 const role=/^(江天|欧艺茗|杨晓曦)·(?:心声|独白|想象|梦里)$/.exec(name);
 return role?({'江天':'jiang','欧艺茗':'ou','杨晓曦':'yang'})[role[1]]:''
}
function voiceKind(name=''){
 if(!name||name==='江天·叙述'||name==='江天·追忆')return 'narr';
 if(thoughtOf(name))return 'thought';
 if(/群聊|消息|已撤回|纸条|便笺|便签|回信|字条|草稿|未发送|日记|笔记|的信$|手记|群里/.test(name))return 'written';
 if(/·回忆|·前天|·昨晚|·电视|·念消息|·口型|·梦里|·想象|想象中|·模仿|·学江天|录音|电话|语音|的声音|的口信|·录像|·原片|·剪辑版|·转述/.test(name))return 'echo';
 return 'spoken'
}
function viewLabel(n){
 const label=$('label'),name=n.name||'',voice=thoughtOf(name),kind=voiceKind(name);
 label.textContent=name||'旁白';
 label.className=kind==='narr'?'narr':/^杨晓曦(·|的|$)/.test(name)?'yang':/^欧艺茗(·|的|小时候|$)/.test(name)?'ou':/^江天(·|的|$)/.test(name)?'jiang':'guest';
 label.classList.toggle('voice',!!voice);
 label.dataset.kind=kind;
 $('talk').dataset.voice=voice
}
function gallery(){showAlbum('cg')}
function showAlbum(group){
 const artNames={"gatehouse":"雨里的校门","wings":"候场","layover":"末班车以后","moonwalk":"三只纸蝴蝶","nightlane":"路灯下的站牌","fourthfloor":"电梯口","rainhall":"雨中的连廊","rainclass":"午后的骤雨","stormhall":"校庆散场","dressing":"临时化妆间","nightward":"留观的夜里","studio":"校广播站","afterhours":"晚饭以后","shutter":"门缝里的天光","sealed":"没熄的灯","rental":"第一间出租屋","noodles":"乔迁宴",title:'班长和同桌',room:'窗边的教室',sun:'放学时分',hall:'连廊',street:'放学路上',river:'停云河畔',rain:'风雨来时',roof:'天台',cafe:'晴天',home:'卧室',ward:'病房',living:'客厅',window:'雨夜'};
 const looks={};
 for(const [name,tag] of [['欧艺茗','o'],['杨晓曦','y']]){
  const titles=tag==='o'?['平常','悄声','笑意','迟疑','阴翳','落泪','失控']:['平常','课本','迟疑','笑意','冷淡','落泪','暗面'];
  titles.forEach((t,i)=>looks[tag+(i+1)]=name+' · '+t)
 }
 looks.ycoat='杨晓曦 · 散场';
 const albums={cg:[sprites,'剧情 CG'],face:[looks,'角色立绘'],bg:[artNames,'场景与封面']};
 const names=albums[group][0],list=Object.keys(names);
 popup('全部插画',p=>{
  const nav=elem('div','actions galleryTabs');
  for(const [k,[data,title]]of Object.entries(albums)){
   const tab=btn(title+'　'+Object.keys(data).length,()=>showAlbum(k),k===group?'active':'');tab.dataset.category=k;nav.append(tab)
  }
  p.append(nav,elem('p','sub','全部可直接查看，含结局画面。放大后按 ← → 或滑动切换，点击画面返回。'));
  const g=elem('div','grid albumGrid '+(group==='bg'?'scenes':group));
  list.forEach((k,i)=>{
   const b=btn('',()=>{album={list,names,pos:i};displayArt(0);$('zoom').showModal()},'tile');
   b.dataset.art=k;
   const im=art(k,'',true);im.alt=names[k];
   b.append(im,elem('strong','',pad(i+1)+'　'+names[k]));g.append(b)
  });
  p.append(g)
 },'gallery')
}
function displayArt(d){
 if(!album)return;
 album.pos=(album.pos+album.list.length+d)%album.list.length;
 const key=album.list[album.pos],name=album.names[key],pic=$('zoomPic');
 showImage(pic,key,false);pic.alt=name;
 $('picLabel').textContent=pad(album.pos+1)+' / '+pad(album.list.length)+'　'+name;
 $('zoom').classList.toggle('spriteZoom',/^(?:[oy][1-7]|ycoat)$/.test(key));
 galleryPaper85.draw()
}
function attachLibrary(){
 const z=$('zoom');galleryPaper85.init(z);
 z.onclick=e=>{if(e.target.closest('button'))return;if(e.target.id==='picLabel')return;z.close()};
 $('picPrev').onclick=e=>{e.stopPropagation();displayArt(-1)};
 $('picNext').onclick=e=>{e.stopPropagation();displayArt(1)};
 let swipe=null;
 const magnified=()=>(window.visualViewport?.scale||1)>1.01;
 const syncScale=()=>{
  const large=magnified();
  if(large)swipe=null;
  z.classList.toggle('magnified',large)
 };
 window.visualViewport?.addEventListener('resize',syncScale);
 syncScale();
 z.addEventListener('close',()=>{swipe=null});
 z.addEventListener('contextmenu',e=>{
  if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents){e.preventDefault();e.stopPropagation()}
 });
 z.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
 z.addEventListener('touchstart',e=>{
  swipe=null;
  if(e.touches.length!==1||magnified()||e.target.closest('button'))return;
  const t=e.touches[0];
  swipe={id:t.identifier,x:t.clientX,y:t.clientY,at:e.timeStamp}
 },{passive:true});
 z.addEventListener('touchmove',e=>{
  if(!swipe)return;
  const t=e.touches[0];
  if(e.touches.length!==1||t.identifier!==swipe.id||magnified()){swipe=null;return}
  if(e.cancelable&&Math.abs(t.clientX-swipe.x)>6)e.preventDefault()
 },{passive:false});
 z.addEventListener('touchend',e=>{
  const from=swipe;swipe=null;
  if(!from||e.touches.length||magnified()||!z.open)return;
  const t=e.changedTouches[0];
  if(e.changedTouches.length!==1||t.identifier!==from.id)return;
  const dx=t.clientX-from.x,dy=t.clientY-from.y;
  if(e.cancelable&&e.timeStamp-from.at>500)e.preventDefault();
  if(Math.abs(dx)<=Math.max(36,1.25*Math.abs(dy)))return;
  if(e.cancelable)e.preventDefault();
  displayArt(dx<0?1:-1)
 },{passive:false});
 z.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();displayArt(e.key==='ArrowLeft'?-1:1)}
 });
 for(const b of document.querySelectorAll('[data-theater]'))b.onclick=e=>{e.stopPropagation();if(e.detail)b.blur();tourCommand(b.dataset.theater)}
}
const destinations=window.RAIN_DESTINATIONS;
function endingTag(id){
 const d=destinations[id];
 return elem('span','endingTag is-'+d.tone,d.label)
}
function endingNote(id){
 const note=elem('div','endingNote');note.append(endingTag(id),elem('span','endingSummary',destinations[id].summary));return note
}
const bookCopy85={"groups":[["替你回答","有些话可以请别人代劳，有些话还是想亲口说给对方听。"],["给你留座","多年以后再次成为同桌，这回又会一起走多远呢？"],["船长和二副","打了这么多年游戏，老搭档之间还有些话没说出口。"],["各自的明天","毕业以后，大家还会像现在这样常常见面吗？"],["约好的周末","星期三吃年糕，星期六出去玩，还有好多约定等着兑现。"],["放学曲响起","今天放学以后，还有人在等你。"]],"clips":[{"title":"第一次录像·近况","hint":"她原本只想要一张照片","focus":"yFirst","art":"firstview"},{"title":"第二次录像·婚礼","hint":"一张喜帖与被忘记的往事","focus":"ySecond","art":"secondview"},{"title":"第三次录像·米粒五岁","hint":"两声笑，盖住了他的后半句话","focus":"yLast","art":"thirdview"},{"title":"未剪版·可是","hint":"他还欠艺茗十分钟","focus":"yLast_48","art":"cranelook"},{"title":"先找同桌·未寄的信","hint":"算好了回信的日子，却没寄出","focus":"yCut","art":"unsent"},{"title":"先陪米粒·未接来电","hint":"小姨回了电话，他还在等消息","focus":"yWait","art":"callignored"},{"title":"欧艺茗·未写完的信","hint":"写下名字，第二行始终空着","focus":"yLast_33","art":"secondline"},{"title":"杨晓曦·书房里","hint":"她等了多年的那一句话","focus":"yNotice","art":"pillsday"},{"title":"江天·全家福","hint":"一页旧相册，一张新照片","focus":"yPortrait","art":"familynew"}]},covers85=["movingbox","leftear","breakfast","familynew","post","palmrest","ticket","wallring","listen","clock"];
function guideLaunch85(launch,recall){
 const wrap=elem('div','guideJumps85'),film=btn('',()=>reels85(recall()),'routeSearch reelLink85');
 film.append(art('thirdview','',true),elem('strong','','三段录像'),elem('span','','对照原片与寄出的版本'),elem('b','','回看　›'));wrap.append(launch,film);return wrap
}
function storyThemes85(p,filters,tiles,current,update,fits){
 const themes=elem('details','themes85');
 const title=elem('summary','','按六组故事查看'),groups=elem('div','themesGrid85');
 themes.open=bookCopy85.groups.some(([key])=>key===current());
 const render=key=>{
  const group=bookCopy85.groups.find(([name])=>name===key);
  title.textContent=group?'已选择　'+group[0]+'　·　换一组':'按六组故事查看';
  for(const el of groups.children)el.setAttribute('aria-pressed',String(el.dataset.theme===key));
  for(const el of filters.children)el.setAttribute('aria-pressed',String(el.dataset.filter===key));
  for(const el of tiles.children)el.hidden=!fits(routeList[+el.dataset.index],key)
 };
 for(const [name,desc]of bookCopy85.groups){
  const indices=routeList.map((r,i)=>destinations[r.id].topic===name?pad(i+1):'').filter(Boolean);
  const b=btn('',()=>{const v=name===current()?'':name;update(v);render(v);themes.open=false;title.focus({preventScroll:true});title.scrollIntoView({block:'nearest'})});
  b.dataset.theme=name;b.append(elem('small','',indices.join(' / ')),elem('strong','',name),elem('span','',desc));groups.append(b)
 }
 filters.addEventListener('click',()=>render(current()));
 themes.append(title,groups);p.insertBefore(themes,filters);render(current())
}
// 点播读取尚未通关的自动进度，不会改写游戏、收藏和存档。
function replayPath86(){
 if(s)return s.path;
 const save=stored('auto');
 if(save!==null)try{return E.load(book,JSON.parse(save)).path}catch{return []}
 // 与「继续故事」使用相同的旧自动档。仅在内存里验证路线，不在点播时触发迁移写入。
 for(const ed of editions){
  if(ed.version<4)continue;
  const old=oldGet('auto',ed.version);
  if(old?.fingerprint!==ed.fp||old.workId!==book.id||!old.state)continue;
  try{return checkedOldSave(old,ed).path}catch{return []}
 }
 return [];
}
function context86(no,trail=replayPath86()){
 const end=routeList[no-1],candidates=pathsAll().filter(r=>r.id===end.id);
 const code=path=>Array.isArray(path)&&path.every(x=>x==='c1'||x==='c2')?path.map(x=>x[1]).join(''):'';
 const active=code(trail),mark=code(memory.marks?.[end.id]?.path);
 const match=active?candidates.filter(r=>r.code.startsWith(active)):[];
 const recent=candidates.find(r=>r.code===mark);
 const preset=candidates.find(r=>r.code===Object.values(end.picks).join(''))||candidates[0];
 // 换看另一个结局时，先找相同的前文。已经走到的路线仍能单独选回。
 let common=active.length,near=match;
 while(!near.length&&common>0){
  --common;
  if(common)near=candidates.filter(r=>r.code.startsWith(active.slice(0,common)))
 }
 const closest=near.includes(preset)?preset:near[0];
 const current=match.find(r=>r===recent)||match.find(r=>r===preset)||match[0]||recent||closest||preset;
 const compare=common&&!match.length&&closest!==current?closest:null;
 const sameLabel='沿用前 '+common+' 次选择，第 '+(common+1)+' 次改选';
 const origin=match.length?(current.code===active?'本局走法':'沿用本局选择，后续为示例'):recent?'已到达的走法':common?sameLabel:'示例走法';
 return {candidates,current,preset,origin,compare,sameLabel}
}
function replayRoute86(no,trail,example=false){
 const view=context86(no,trail);
 const alternate=example==='compare'&&view.compare;
 const selected=alternate|| (example?view.preset:view.current);
 return {...selected,backLabel86:view.origin===view.sameLabel?'回到本局对照':'用我的走法',basis86:alternate?view.sameLabel:example?'示例走法':view.origin,canSwitch86:view.current!==view.preset,
   other86:!!(view.compare&&view.compare!==view.preset),contrast86:!!(view.compare&&view.compare===view.preset),mode86:alternate?'compare':example?'sample':'current'};
}
function endStart86(r){
 const anchors={oLie_135:'oSlip_55',oTable_150:'oTable',yPortrait_36:'yNotice',ySummer_46:'ySpot',yYard_121:'ySpot',eNo_219:'eglow_29',eEyes_148:'eWake',eDrop_57:'eNight_43',eClock_45:'caught'};
 if(r.id==='oFarewell_21'){
  const which=r.sections.indexOf('oFarewell');
  if(which>0)return r.sections[which-1]
 }
 return anchors[r.id]||r.sections.at(-1);
}
function reelChoice85(){return context86(4)}
// 回忆区标出正在播放的前情，也可单独切换。切换只影响本次点播。
const sisterKeys86={
 '4':['yAsk','直接问艺茗','先问晓曦'],
 '8':['eTell','告诉艺茗','瞒着艺茗']
};
function sisterVersion86(key,trail,forced){
 const info=sisterKeys86[key];if(!info)return null;
 const {current,candidates}=context86(+key,trail);
 const [trigger,yes,no]=info;
 const route=forced===undefined?current:candidates.find(r=>r.sections.includes(trigger)===forced)||current;
 const active=route.sections.includes(trigger);
 return {active,prior:route.sections,label:active?yes:no}
}
function reels85(back,conf,viaNight=false){
 const book85=bookCopy85.clips;
 const {candidates,current}=reelChoice85();
 if(!conf)conf={name:current.sections.includes('yAsk'),egg:current.sections.includes('yEgg'),letter:current.sections.includes('yKeep'),prefix:current.code.slice(0,5),top:0};
 const find=letter=>{
  const choices=candidates.filter(r=>r.sections.includes(conf.name?'yAsk':'yCall')&&r.sections.includes(conf.egg?'yEgg':'yYolk')&&r.sections.includes(letter?'yCut':'yWait'));
  return choices.find(r=>r.code.startsWith(conf.prefix))||choices[0]
 };
 popup('三段录像与未说完的话',p=>{
  const head=elem('div','reelStart85');
  head.append(btn(viaNight?'‹　返回夜话':'‹　返回攻略',back,'reelBack85'),elem('span','','END 04　／　杨晓曦线　·　含剧透'));
  p.append(head,elem('p','sub','先看欧艺茗收到的三段录像，再听江天说完那句「可是」。点选任一片段即可从那里开始回放。'));
  const line=elem('div','reelPrefs85');
  for(const [key,caption,labels]of [['name','出院后写进相册的字',['欧艺茗','同桌']],['egg','那碗面里的卤蛋',['整颗给她','一人一半']],['letter','米粒五岁那年的回答',['先找同桌','先陪米粒']]]){
   const r=elem('div','choice85');r.setAttribute('role','group');r.setAttribute('aria-label',caption);r.append(elem('span','',caption));
   labels.forEach((label,i)=>{
    const b=btn(label,()=>{conf[key]=i===0;conf.top=p.scrollTop;reels85(back,conf,viaNight);p.querySelector('[data-toggle="'+key+i+'"]')?.focus({preventScroll:true})});
    b.dataset.toggle=key+i;b.setAttribute('aria-pressed',String((i===0)===conf[key]));r.append(b)
   });line.append(r)
  }
  p.append(line);
  const grid=elem('div','clipGrid85');
  const showAt=i=>{
   const clip=book85[i],r=find(i===4?true:i===5?false:conf.letter);
   if(!r||!r.sections.includes(sectionOf(clip.focus)))return;
   conf.top=p.scrollTop;
   if(i===4||i===5)conf.letter=i===4;
   startTour(r,()=>reels85(back,conf,viaNight),false,clip.focus)
  };
  [0,1,2,6,3,conf.letter?4:5,7,8].forEach((id,slot)=>{
   const clip=book85[id],b=btn('',()=>showAt(id),'clip85');
   const info=elem('span','clipWords85');
   b.dataset.clip=id;
   info.append(elem('small','',slot<4?'欧艺茗所见':slot===4?'仅玩家可见的原片':slot===5?'本次回放的分支':'后来'),elem('strong','',clip.title),elem('span','',clip.hint));
   b.append(art(clip.art,'',true),info);grid.append(b)
  });
  p.append(grid,elem('p','sub','切换选项只影响本次回放，不会改变存档、已读或收集进度。'));p.scrollTop=conf.top
 },'reels85')
}

function nightVersion85(which,screenContext){
 const item=nightBook[which-1];
 if(!item||![6,7,8].includes(which))return item;
 const {current}=screenContext||reelChoice85();
 const egg=current.sections.includes('yEgg'),letter=current.sections.includes('yKeep');
 const alt={}, picks={...item.picks};
 let label='';
 if(which===6){
   if(!egg){alt.yEgg='yYolk';alt.yFilmEgg='yFilmYolk'}
   label=egg?'整颗给她':'一人一半'
 }
 if(which===8){
   if(!letter){alt.yKeep='ySeek';alt.yCut='yWait'}
   label=letter?'先找同桌':'先陪米粒'
 }
 const ranges=item.ranges.map(([start,end])=>{
   const swap=alt[start];
   return swap?[swap,indexText().groups.get(swap).at(-1).id]:[start,end]
 });
 for(const id of Object.keys(picks))picks[id]=current.picks[id]||picks[id];
 return {...item,picks,ranges,prior:current.sections,when:label?item.when+'　·　'+label:item.when}
}

function endingList(){libraryPage('routes')}
function libraryPage(mode,scroll=0,query='',expanded=[],state86={}){
 const lib=indexText();
 popup('攻略与全文',p=>{
  const tabs=elem('div','actions libTabs');
  for(const [key,label]of [['routes','结局与尾声　6＋4'],['all','全部章节　'+lib.groups.size],['points','全部分歧　20'],['drawer','番外夹页　10'],['past','她们的往事'],['night','夜话　8']]){
    const t=btn(label,()=>libraryPage(key),key===mode?'active':'');t.dataset.lib=key;tabs.append(t)
  }
  p.append(tabs);
  let search;
  const recall=()=>{const pos=p.scrollTop,q=search?.value||(mode==='routes'?query:''),open=Array.from(p.querySelectorAll('.guideCard details[open]'),d=>d.dataset.part);return ()=>libraryPage(mode,pos,q,open,state86)};
  if(mode==='night'){nightPage(p,recall)}else if(mode==='past'){pastPage(p,recall,state86)}else if(mode==='drawer'){listPapers(p)}else if(mode==='routes'){
   p.append(elem('p','sub','六个主结局，四段分支尾声。1 选上面，2 选下面。囚禁结局按囚禁者归线。以下含剧透，回看不改存档。'));
   const guideTrail86=replayPath86();
   const launch=btn('',()=>pathMenu(guideTrail86.map(k=>k.slice(1)).join(''),'',recall()),'routeSearch');
   launch.append(elem('strong','','按选择查路线'),elem('span','','查后续章节与结局'),elem('b','',pathsAll().length+' 种走法　›'));p.append(guideLaunch85(launch,recall));
   const filters=elem('div','endingFilters'),tiles=elem('div','guideCards');
   filters.setAttribute('role','group');filters.setAttribute('aria-label','筛选结局');
   const options=[['','全部'],['主结局','主结局'],['分支尾声','分支尾声'],['欧艺茗','欧艺茗线'],['杨晓曦','杨晓曦线'],['good','好结局'],['dark','病娇结局']];
   const fits=(r,key)=>{const d=destinations[r.id];return !key||d.tier===key||d.topic===key||d.who===key||d.tone===key};
   for(const [key,title] of options){
    const choice=btn(title,()=>{
      query=key;
      for(const item of filters.children)item.setAttribute('aria-pressed',String(item===choice));
      for(const el of tiles.children)el.hidden=!fits(routeList[+el.dataset.index],key)
    });
    choice.dataset.filter=key;choice.setAttribute('aria-pressed',String(key===query));
    choice.append(elem('span','filterCount',' '+routeList.filter(r=>fits(r,key)).length));filters.append(choice)
   }
   p.append(filters,tiles);
   storyThemes85(p,filters,tiles,()=>query,key=>{query=key},fits);
   routeList.forEach((entry,i)=>{
    const r=replayRoute86(i+1,guideTrail86,state86['sample'+i]);
    const basis=elem('div','routeBasis86');
    basis.append(elem('span','',r.basis86));
    const switchRoute86=(label,mode,at)=>{
     const change=btn(label,()=>{
      const again=recall();state86['sample'+i]=mode;again();
      const toggle=document.querySelectorAll('.guideCard[data-index="'+i+'"] .routeSwitch86')[at];
      toggle?.focus({preventScroll:true})
     },'routeSwitch86');
     basis.append(change)
    };
    if(r.canSwitch86){
     const label=r.mode86==='sample'?r.backLabel86:r.contrast86?'对照本局（示例）':'看示例走法';
     switchRoute86(label,r.mode86!=='sample',0)
    }
    if(r.other86)switchRoute86(r.mode86==='compare'?'看已走路线':'对照本局',r.mode86==='compare'?false:'compare',r.canSwitch86?1:0);
    const card=elem('article','guideCard'),head=elem('div','guideHeading'),routeName=ends[r.id].title;
    const cover=covers85[i]||lib.byId.get(r.id).scene.bg||'window';
    const thumb=art(cover,'',true);
    const top=elem('div','routeIdentity');
    top.append(elem('span','routeNo',destinations[r.id].tier+' '+pad(i+1)),endingTag(r.id));
    head.append(thumb,top,elem('h3','',routeName));
    card.dataset.index=String(i);card.hidden=!fits(r,query);
    const summary=elem('p','endingSummary',destinations[r.id].summary);
    const seq=elem('div','sequence');seq.setAttribute('aria-label','从头依次选择 '+Object.values(r.picks).join('、'));
    for(const val of Object.values(r.picks))seq.append(elem('span','pick'+val,String(val)));
    const d=elem('details'),steps=elem('ol','walkthrough');d.dataset.part=String(i);d.open=expanded.includes(String(i));
    d.append(elem('summary','','展开每一步的选项原文'));
    for(const [nodeId,which] of Object.entries(r.picks)){
     const n=lib.byId.get(nodeId),li=elem('li');
     li.append(elem('small','',n.chapter),elem('strong','','选 '+which+'　'),document.createTextNode(n.choices[which-1].label));steps.append(li)
    }
    const bar=elem('div','actions routeActions');
    const read=btn('连读全文',()=>readLines(r,recall()),'routeRead');
    const play=btn('整线演出',()=>startTour(r,recall(),false),'routePlay');
    const end=btn('直达结局',()=>startTour(r,recall(),true),'routeEnd');
    bar.append(read,play,end);if(i===3)bar.append(btn('录像回看',()=>reels85(recall(),{name:r.sections.includes('yAsk'),egg:r.sections.includes('yEgg'),letter:r.sections.includes('yKeep'),prefix:r.code.slice(0,5),top:0}),'reelLink85'));d.append(steps);card.append(head,summary,basis,seq,bar,d);tiles.append(card)
   });
  }else{
   p.append(elem('p','sub',mode==='all'?'每章都能单独读，也能看对应演出。可搜索章节、人名或台词。':'这里是全部选择点。点选任一去向即可阅读对应剧情，正常游戏仍按你的选择推进。'));
   search=elem('input','chapterSearch');search.placeholder='搜索章节或台词';search.type='search';search.value=query;search.setAttribute('aria-label',search.placeholder);p.append(search);
   const items=elem('div','chapterGrid');p.append(items);
   const title=elem('p','sub');p.append(title);
   const display=()=>{
    items.replaceChildren();const find=search.value.trim().toLowerCase();let hits=0;
    for(const [id,rows]of lib.groups){
     const last=rows.at(-1);
     if(mode==='points'&&last.choices?.[0].id!=='c1')continue;
     const hit=chapterHit85(rows,find);
     if(!hit)continue;
     const {match,variant}=hit;
     const selected=variant===undefined?undefined:pathSet('',id).filter(r=>r.sections.includes(match.reply.after)===variant);
     if(selected&&!selected.length)continue;
     const choice=single(id,null,selected);
     const heading=sectionTitle(id);
     const li=elem('article','chapterCard');li.append(elem('strong','',heading));
     const excerpt=routeLine(match,choice);li.append(elem('p','',(excerpt.name?excerpt.name+'　':'')+excerpt.text));
     const bar=elem('div','actions');
     if(mode==='points'){
       last.choices.forEach((c,i)=>bar.append(btn('选 '+(i+1)+'　'+c.label,()=>readLines(single(c.to),recall()),'branchLink')))
     }else{
       const lookup=()=>selected?pathMenu(selected[0].code,id,recall(),'这是能看到这句台词的一种走法。'):pathMenu('',id,recall());
       bar.append(btn('读本章',()=>readLines(choice,recall(),find?match.id:''),'chapterRead'),btn('看演出',()=>startTour(choice,recall(),false,find?match.id:''),'chapterPlay'),btn('查走法',lookup,'chapterPath'))
     }
     li.append(bar);items.append(li);hits++
    }
    title.textContent=hits?'共 '+hits+' 处':'没找到这段文字。试试更短的几个字。'
   };
   search.oninput=display;display()
  }
  p.scrollTop=scroll
 },'library')
}
function sectionTitle(id){const lib=indexText();return String(lib.numbers.get(id)).padStart(3,'0')+'　'+lib.byId.get(id).chapter}
function chapterHit85(rows,find){
 const has=text=>text.toLowerCase().includes(find);
 for(const match of rows){
  if(!find||has(match.chapter)||match.choices?.some(c=>has(c.label)))return {match};
  const base=has(match.name+match.text),alt=!!match.reply&&has(match.reply.name+match.reply.text);
  if(base||alt)return {match,variant:match.reply&&base!==alt?alt:undefined}
 }
}
// 只保留能经过本章、且符合此前阅读与搜索条件的路线，不预选之后的分歧。
function single(id,prev,available=prev?.matches||pathsAll()){
 const prior=prev?[...(prev.prior||[]),...prev.sections]:[];
 const matches=available.filter(r=>r.sections.includes(id));
 const possible=new Set(matches.flatMap(r=>r.sections));
 const proven=new Set((matches[0]?.sections||[]).filter(k=>matches.every(r=>r.sections.includes(k))));
 return {sections:[id],picks:{},chapter:id,prior,possible,proven,matches}
}
function routeLine(n,r) {
 if(!n.reply)return n;
 return E.dialogue(n, k=>r.sections?.includes(k)||r.prior?.includes(k)||r.proven?.has(k)||r.cuts?.some(t=>t.id===k))
}
function readLines(r,goBack,focus='',resume=null){
 const lib=indexText(),isCh=!!r.chapter;
 popup(isCh?lib.byId.get(r.chapter).chapter:ends[r.id].title,p=>{
  const a=elem('div','readerNav actions'),nav=elem('select');nav.setAttribute('aria-label','跳到一章');
  a.append(btn('返回目录',goBack,'readerBack'));
  const label=elem('div','pageText');let here=null;
  const chunks=new Map(),paragraphs=[];
  for(const id of r.sections){
   const rows=lib.groups.get(id),sect=elem('article','prose');sect.dataset.group=id;
   const option=elem('option','',lib.byId.get(id).chapter);option.value=id;nav.append(option);
   sect.append(elem('h3','',sectionTitle(id)));chunks.set(id,sect);
   let lastPlace86='';
   for(const raw of rows){const n=routeLine(raw,r);
    const place86=shotLabels[n.id]||'';
    if(place86!==lastPlace86){
      if(place86&&place86!==n.chapter){
       const place=elem('div','sceneBreak86',place86);place.setAttribute('role','heading');place.setAttribute('aria-level','4');
       sect.append(place)
      }else{
       const cut=elem('div','cut86');cut.setAttribute('aria-hidden','true');sect.append(cut)
      }
      lastPlace86=place86
    }
    const voice=thoughtOf(n.name),kind=voiceKind(n.name);
    const line=elem('p',kind==='narr'?'nar':voice?'thought v'+voice[0]:'line');
    line.dataset.kind=kind;
    if(kind==='narr'&&sect.lastElementChild?.firstElementChild?.textContent===n.name)line.classList.add('identical');
    if(n.name)line.append(elem('b','',n.name));
    line.append(document.createTextNode(n.text));
    line.dataset.node=n.id;paragraphs.push(line);
    if(focus===n.id){here=line;line.classList.add('hit')}
    sect.append(line);
    if(isCh&&n.reply&&r.possible?.has(n.reply.after)&&!r.proven?.has(n.reply.after)){
     const alt=elem('p','variantNote');
     alt.append(elem('b','','若走过《'+lib.byId.get(n.reply.after).chapter+'》'),document.createTextNode(n.reply.name+'　'+n.reply.text));sect.append(alt)
    }
    if(r.picks[n.id])sect.append(elem('div','turnLine','选 '+r.picks[n.id]+'　'+n.choices[r.picks[n.id]-1].label));
    if(n.end)sect.append(elem('blockquote','','《'+ends[n.id].title+'》　'+destinations[n.id].label+'　／　'+ends[n.id].quote))
   }
   if(isCh){
    const n=rows.at(-1),links=elem('div','chapterLinks actions');
    if(n.next)links.append(btn('续读　'+sectionTitle(n.next),()=>readLines(single(n.next,r),goBack),'goNext'));
    if(n.choices)n.choices.forEach((c,i)=>{if(r.possible?.size&&!r.possible.has(c.to))return;
     const label=c.id.startsWith('auto')?'分支 '+(i+1)+'　'+sectionTitle(c.to):'选 '+(i+1)+'　'+c.label;
     links.append(btn(label,()=>readLines(single(c.to,r),goBack),'goNext'))
    });sect.append(links)
   }
   label.append(sect)
  }
  // reader-anchor-v83。阅读位置只在这次点播往返中有效，不写存档。
  const panel=$('panel'),oldAnchor=p.style.overflowAnchor;
  const live=()=>panel.open&&a.isConnected&&p.clientHeight>0;
  const shape=()=>[p.clientWidth,p.clientHeight,p.scrollHeight,a.offsetHeight,label.offsetWidth,label.offsetHeight].join('/');
  const scale=()=>p.getBoundingClientRect().width/(parseFloat(getComputedStyle(p).width)||p.offsetWidth||1)||1;
  const edge=()=>a.getBoundingClientRect().bottom;
  let mark=null;
  function visibleIndex(y){
   let lo=0,hi=paragraphs.length;
   while(lo<hi){
    const mid=(lo+hi)>>1;
    if(paragraphs[mid].getBoundingClientRect().bottom<=y+.5)lo=mid+1;else hi=mid
   }
   return Math.min(lo,paragraphs.length-1)
  }
  function remember(i,kind='line',intent=null){
   const y=edge(),top=p.scrollTop,limit=p.scrollHeight-p.clientHeight;
   if(i==null)i=visibleIndex(y);
   const line=paragraphs[i],b=line.getBoundingClientRect(),gap=b.top-y;
   // 窗口变高时浏览器可能把滚动位置夹到页尾。保留读者上次亲自停下的位置。
   const layout=shape();
   mark={id:line.dataset.node,i,kind,top,shape:layout,intent:intent||{
    top,shape:layout,gap:gap/scale(),fraction:gap/Math.max(1,b.height),
    start:top<=.5,tail:top>.5&&limit-top<=1}};
   const id=sectionOf(mark.id);
   if(!isCh&&nav.value!==id)nav.value=id
  }
  // 以实际吸顶栏下沿为零。首句只露一部分时按段落行高比例还原。
  function place(i,kind,saved){
   const line=paragraphs[i],z=scale();
   for(let pass=0;pass<2;pass++){
    const y=edge(),b=line.getBoundingClientRect(),room=Math.max(1,p.getBoundingClientRect().bottom-y);
    let gap;
    if(kind==='hit')gap=Math.max(0,(room-b.height)/2);
    else if(kind==='chapter')gap=b.top-line.parentNode.getBoundingClientRect().top+6*z;
    else gap=saved.gap<0?Math.max(saved.fraction*b.height,2*z-b.height):saved.gap*z;
    if(kind!=='hit'&&i&&gap>0)gap=Math.min(gap,b.top-paragraphs[i-1].getBoundingClientRect().bottom-z);
    gap=Math.min(gap,Math.max(0,room-Math.min(b.height,32*z)));
    const step=(b.top-y-gap)/z;
    if(Math.abs(step)<.5)break;
    const before=p.scrollTop;p.scrollTop=before+step;
    if(p.scrollTop===before)break
   }
   remember(i,kind,saved)
  }
  function restore(saved){
   const i=paragraphs[saved.i]?.dataset.node===saved.id?saved.i:paragraphs.findIndex(l=>l.dataset.node===saved.id);
   if(i<0){remember();return}
   const target=saved.intent,layout=shape();
   if(saved.shape===layout)p.scrollTop=saved.top;
   else if(target.shape===layout)p.scrollTop=target.top;
   else if(saved.kind==='line'&&target.start)p.scrollTop=0;
   else if(saved.kind==='line'&&target.tail)p.scrollTop=p.scrollHeight;
   else return place(i,saved.kind,target);
   const b=paragraphs[i].getBoundingClientRect();
   if(b.bottom<=edge()+.5||b.top>=p.getBoundingClientRect().bottom)return place(i,saved.kind,target);
   remember(i,saved.kind,target)
  }
  function sync(){
   if(!live())return;
   if(!mark)remember();
   else if(mark.shape!==shape())restore(mark);
   else if(Math.abs(mark.top-p.scrollTop)>.25)remember()
  }
  nav.onchange=()=>{
   if(!live())return;
   const first=chunks.get(nav.value)?.querySelector('p[data-node]');
   if(first)place(paragraphs.indexOf(first),'chapter')
  };
  if(!isCh)a.append(nav);
  a.append(btn('看演出',()=>{
   if(!live()||tour)return;
   sync();
   const at=mark;
   startTour(r,()=>readLines(r,goBack,focus,at),false,at.id)
  },'fromText'));
  p.append(a);if(!isCh&&destinations[r.id])p.append(endingNote(r.id));p.append(label,btn('返回目录',goBack,'accent readerBack'));
  // popup 与 close 已有统一的阅读视图清理入口。旧视图不应在下一次打开时抢回滚动位置。
  const resize=new ResizeObserver(sync);
  function detach(){
   resize.disconnect();p.removeEventListener('scroll',sync);panel.removeEventListener('close',closed);
   if(clearLogView===detach){p.style.overflowAnchor=oldAnchor;clearLogView=null}
  }
  function closed(){if(!panel.open)detach()}
  clearLogView=detach;
  panel.addEventListener('close',closed);
  p.style.overflowAnchor='none';
  if(resume)restore(resume);
  else if(here)place(paragraphs.indexOf(here),'hit');
  else remember();
  p.addEventListener('scroll',sync,{passive:true});
  for(const el of [p,a,label])resize.observe(el)
 },'reader')
}
// 点播不接管引擎的正式游玩状态，退出时将原场面复原。
function startTour(r,back,last=false,focus=''){
 if(tour)return;
 const lib=indexText(),nodes=(r.cuts||r.sections.flatMap(k=>lib.groups.get(k))).map(n=>routeLine(n,r)),first=focus|| (last?endStart86(r):'');
 const at=Math.max(0,nodes.findIndex(n=>n.id===first));
 const old={song,rainy,hidden:Object.fromEntries(['novel','hud','prompt','cover','end'].map(k=>[k,$(k).hidden])),label:$('advance').textContent};
 cutSample();stop();pause();close();tour={r,nodes,at,old,back,auto:false,skip:false};
 $('box').classList.add('touring');
 hide('novel',false);hide('hud',false);hide('prompt',true);hide('cover',true);hide('end',true);
 refreshTour()
}
function refreshTour(){
 if(!tour)return;
 const {r,nodes,at}=tour,n=nodes[at],which=r.picks[n.id],end=n.end&&ends[n.id];
 clearTimeout(timer);timer=0;
 const card=pastCardAt(r,at);
 $('chapter').textContent=card?.heading||r.heading?.[n.id]||('自由阅读　·　'+(shotLabels[n.id]||n.chapter));
 viewLabel(n);paint(n);score(n);
 $('speech').textContent=n.text;$('speech').scrollTop=0;
 const more=$('extraLine');
 more.textContent=end?destinations[n.id].tier+'　'+end.title+'　／　'+destinations[n.id].label:which?'选 '+which+'　'+n.choices[which-1].label:'';
 more.hidden=!more.textContent;
 $('advance').textContent='';
 $('tourWhere').textContent=(at+1)+' / '+nodes.length;
 $('tourWhere').title=r.basis86?r.basis86+' · '+r.code:'';
 const last=at===nodes.length-1;
 $('tourPrev').disabled=at===0;
 $('tourNext').querySelector('span').textContent=last?'返回':'继续';
 $('tourNextSec').disabled=card?card.next===undefined:sectionOf(n.id)===sectionOf(nodes.at(-1).id);
 $('tourPrevSec').title=(card?'回段首或上一段':'回章首或上一章')+'　Shift + Page Up';
 $('tourNextSec').title=(card?'下一段':'下一章')+'　Shift + Page Down';
 $('tourSkip').title='单击或按 K 切换快进，按住 Ctrl 临时快进。到本'+(card?'段':'章')+'末停';
 $('tourPrevSec').disabled=at===0;
 $('tourPrevSec').textContent=card?(at===card.start&&at>0?'上一段':'回段首'):r.cuts?(at>0&&sectionOf(nodes[at-1].id)!==sectionOf(n.id)?'上一段':'回段首'):(n.id===sectionOf(n.id)&&at>0?'上一章':'回章首');
 $('tourNextSec').textContent=r.cuts?'下一段':'下一章';
 planTour()
}
function exitTour(){
 if(!tour)return;
 const {old,back}=tour;stop();cutSample();pause();tour=null;$('box').classList.remove('touring');buttons();
 $('extraLine').hidden=true;$('extraLine').textContent='';
 for(const [key,hidden]of Object.entries(old.hidden))hide(key,hidden);
 if(s){
   const n=E.node(book,s);paint(n);viewLabel(n);$('chapter').textContent=shotLabels[n.id]||n.chapter;$('speech').textContent=n.text;
   $('advance').textContent=old.label
 }else{serial++;prevFrame='';$('canvas').replaceChildren()}
 if(!s&&!$('cover').hidden)refreshResume86();
 song=old.song;rainy=old.rainy;sound();back()
}
function tourCommand(action,clock=false){
 if(!tour)return;
 if(!clock&&!playing)prime();
 if($('hud').hidden){hide('hud',false);return}
 const {nodes,at}=tour;
 if(action==='exit')return exitTour();
 // 和工具栏共用同一个可用状态。最后一章按翻章键时，原句和播放状态都保留。
 if((action==='nextSection'&&$('tourNextSec').disabled)||(action==='backSection'&&$('tourPrevSec').disabled))return;
 if(action==='skip'){toggleFast();return}
 if(action==='auto'){const on=!tour.auto;stop();tour.auto=on;planTour();return}
 if(!clock){
  const brake=action==='next'&&(tour.skip||tour.auto);
  stop();if(brake)return
 }
 if(action==='hide'){clearTimeout(timer);hide('hud',true);return}
 if(action==='next'){
  if(at===nodes.length-1)return exitTour();
  tour.at++
 }else if(action==='prev')tour.at=Math.max(0,at-1);
 else if(tour.r.pastCards&&(action==='backSection'||action==='nextSection')){
   const card=pastCardAt(tour.r,at);
   if(action==='backSection')tour.at=at===card.start?card.prev:card.start;
   else tour.at=card.next??at
 }else if(action==='backSection'){
   let i=Math.max(0,at-1);while(i>0&&sectionOf(nodes[i-1].id)===sectionOf(nodes[i].id))i--;tour.at=i
 }else if(action==='nextSection'){
   const here=sectionOf(nodes[at].id);let i=at+1;while(i<nodes.length&&sectionOf(nodes[i].id)===here)i++;if(i<nodes.length)tour.at=i
 }
 refreshTour()
}
function tourKey(e){
 if(e.key==='Tab'||(e.key==='Enter'||e.key===' ')&&document.activeElement?.matches('button:focus-visible'))return;
 if(!e.shiftKey&&['PageUp','PageDown'].includes(e.key)){e.preventDefault();scrollSentence(e.key==='PageUp'?-1:1);return}
 const action={arrowleft:'prev',arrowright:'next',enter:'next',' ':'next',a:'auto',k:'skip',h:'hide',escape:'exit',pageup:'backSection',pagedown:'nextSection'}[e.key.toLowerCase()];
 if(action){e.preventDefault();tourCommand(action)}
}

// 八段往事只取自正篇。以节点范围切片，不另存一份剧本。
const memoriesByTime=[{"who":"欧艺茗","when":"福利院","title":"多领的一双筷子","quote":"有时候我故意磨蹭到最后一个。那样，一屋子的人都听得见她喊我。","art":"sister","ranges":[["cWindow_14","cWindow_74"]],"length":61},{"who":"欧艺茗","when":"五岁以后","title":"爸爸头一回抱我","quote":"周阿姨，姐姐要是回来接我，你告诉她我住哪儿呀！","art":"pickup","ranges":[["cWindow_75","cWindow_117"]],"length":43},{"who":"欧艺茗","when":"小学四年级","title":"替我留座的两个礼拜","quote":"你也怕呀。……你怎么还敢来呢。","art":"shield","ranges":[["cCorridor","cCorridor_115"],["cTuesday","cTuesday_89"],["cWindow_118","cWindow_130"]],"length":217},{"who":"欧艺茗","when":"初三运动会","title":"看台上还有一个人","quote":"可到了第二天，我又想，就这么一个能来找你的借口。今天用掉了，下回呢？","art":"field","ranges":[["oBox","oBox_64"]],"length":64},{"who":"杨晓曦","when":"初二 · 黑板前","title":"那个没擦干净的圈","quote":"你可千万别问我怎么了啊。","art":"chalk","ranges":[["cMusic_36","cMusic_37"],["cPartner","cPartner_88"]],"length":90},{"who":"杨晓曦","when":"初二 · 星期六","title":"一个月三条咸鱼","quote":"哎，江天！你明天还缺二副吗？","art":"duo","ranges":[["cPartner_89","cPartner_121"]],"length":33},{"who":"杨晓曦","when":"初二 · 那一周","title":"海浪忽然响了","quote":"仓库里闹鬼了。上来陪我守会儿夜呗。","art":"river","ranges":[["cPartner_122","cPartner_200"]],"length":79},{"who":"杨晓曦","when":"高三 · 值日那天","title":"没修好的窗户","quote":"万一……他又去给我买水呢。","art":"cap","ranges":[["late","cCandy_43"]],"length":88}];
function pastCardAt(r,at){
 const cards=r.pastCards;
 if(!cards)return null;
 let i=0;
 while(i+1<cards.length&&cards[i+1].start<=at)i++;
 return {start:cards[i].start,heading:cards[i].heading,prev:cards[i-1]?.start??0,next:cards[i+1]?.start}
}
function pastRoute(which,back){
 const story=memoriesByTime.filter((m,i)=>m.who===which||i+1===which);
 if(!story.length)return;
 const cuts=[],pastCards=[];
 for(const m of story){
  pastCards.push({start:cuts.length,heading:m.who+'　·　'+m.when});
  for(const [start,finish] of m.ranges){
   const from=book.nodes.findIndex(n=>n.id===start),to=book.nodes.findIndex(n=>n.id===finish);
   if(from<0||to<from)return toast('这段往事没能打开，请刷新后重试。');
   for(const n of book.nodes.slice(from,to+1)){
    cuts.push(n)
   }
  }
 }
 startTour({cuts,pastCards,picks:{},sections:[...new Set(cuts.map(n=>sectionOf(n.id)))]},back||(()=>libraryPage('past')))
}
const sisterBook={"9":{"title":"开往文化馆的车","tag":"09","chapters":[["礼拜二也行","cWindow_47","cWindow_74"],["高三 · 天台告白两天后","yBox_39","yBox_134"]]},"4":{"title":"那只旧纸鹤","tag":"04","chapters":[["礼拜二也行","cWindow_47","cWindow_74"],["高三 · 回校那天","yFace","yFace_82"],["楼梯口","yFace_83","yFace_177"]]},"5":{"title":"校庆的锣声","tag":"05 / 06","chapters":[["礼拜二也行","cWindow_47","cWindow_74"],["高三 · 校庆的锣声","yStage_26","yStage_89"]]},"8":{"title":"隔着天井","tag":"08","chapters":[["礼拜二也行","cWindow_47","cWindow_74"],["高三 · 隔着天井","eSeen","eSeen_64"],["次日清晨　·　那两分钟","eWake_31","eWake_70"]]}};
function sisterRoute(key,back,forced){
 const version=sisterVersion86(key,undefined,forced);
 const m=sisterBook[key];if(!m||tour)return;
 const cuts=[],pastCards=[];
 for(const [name,lo,hi] of m.chapters){
  const start=book.nodes.findIndex(n=>n.id===lo),end=book.nodes.findIndex(n=>n.id===hi);
  if(start<0||end<start)return toast('没有找到这一段，请刷新重试。');
  pastCards.push({start:cuts.length,heading:'姐姐的约定　·　'+name+(version&&cuts.length?'　／　'+version.label:'')});
  cuts.push(...book.nodes.slice(start,end+1));
 }
 startTour({cuts,pastCards,picks:{},prior:version?.prior||[],sections:[...new Set(cuts.map(n=>sectionOf(n.id)))]},back||(()=>libraryPage('past')))
}
function sisterPage(p,recall,state86){
 const story=elem('section','sisterPiece'),box=elem('div','sisterWords'),actions=elem('div','sisterChoices');
 const entry=btn('',()=>sisterRoute('9',recall()),'sisterImage');
 entry.setAttribute('aria-label','姐姐的约定，播放'+sisterBook['9'].title);entry.append(art('moonhug','sisterCover',true));
 const trail=replayPath86(),options={},cases=elem('div','sisterCases86');
 cases.append(elem('small','','点播前情'));
 for(const k of ['9','4','5','8']){
  const v=sisterVersion86(k,trail);
  if(v){
   const label=elem('label','','END '+sisterBook[k].tag);
   const select=elem('select');select.dataset.sisterChoice=k;
   for(const [value,title] of [['1',sisterKeys86[k][1]],['0',sisterKeys86[k][2]]]){
    const op=elem('option','',title);op.value=value;select.append(op)
   }
   select.value=state86['sister'+k]??(v.active?'1':'0');options[k]=select;
   select.onchange=()=>{state86['sister'+k]=select.value};
   label.append(select);cases.append(label)
  }
  const m=sisterBook[k],go=btn(m.tag+'　'+m.title,()=>sisterRoute(k,recall(),options[k]?options[k].value==='1':undefined),'sisterPick');
  go.dataset.sister=k;actions.append(go);
 }
 box.append(elem('small','','欧艺茗　／　分支回忆'),elem('h3','','姐姐的约定'),elem('p','','从那双小黄拖鞋开始。艺茗每次醒来，面对的都是不同的选择。含暴力情节与分支剧透。'),actions,cases);
 story.append(entry,box);p.append(story)
}
function pastPage(p,recall,state86){
 p.append(elem('p','sub','按她们各自的年纪，从小读起。最后一段各取自一条分支，含剧透。看完会回到这里，原来的存档会保留。'));
 sisterPage(p,recall,state86);
 const cols=elem('div','memCols');
 for(const who of ['欧艺茗','杨晓曦']){
  const col=elem('section','memCol'),header=elem('div','memHead');
  const play=btn('连看四段　▷',()=>pastRoute(who,recall()),'memAll');
  play.setAttribute('aria-label',who+'，连看四段');
  header.append(elem('h3','',who),play);
  col.append(header);
  memoriesByTime.forEach((m,i)=>{
   if(m.who!==who)return;
   const card=btn('',()=>pastRoute(i+1,recall()),'memCard');
   card.dataset.past=String(i+1);
   const body=elem('span','memBody'),tag=elem('span','memWhen',m.when),label=elem('strong','',m.title);
   body.append(tag,label,elem('span','memWords','「'+m.quote+'」'));
   card.append(art(m.art,'memPic',true),body,elem('span','memGo','›'));col.append(card)
  });
  cols.append(col)
 }
 p.append(cols)
}

// 每一段读取同一份正篇。不同结局的事件不串播，点播不写存档。
const nightBook=[{"when":"END 08　隔音玻璃","short":"夜话 01　·　23 岁","title":"强吻与钥匙声","quote":"吃馄饨那天，咱俩躲在菜单后头那回，我先问了你。你点了头，我才敢亲的。艺茗，我刚才摇头了啊。","art":"recoil","ranges":[["eEyes","eEyes_121"]],"length":121,"picks":{},"jump":{"refusal":"eEyes_43","dawn":"eEyes_75"}},{"when":"END 07　已经订满的周末","short":"夜话 02","title":"没发出去的那句语音","quote":"妈，我想回家。","art":"doorvoice","ranges":[["eNo_75","eNo_217"]],"length":143,"picks":{},"jump":{}},{"when":"END 09　雨水敲打玻璃的声音","short":"夜话 03","title":"等她走完第六步","quote":"怕吵醒你，我没穿拖鞋呀。你一叫我，我还以为你想让我再陪你躺会儿呢。","art":"sixsteps","ranges":[["eDrop","eDrop_57"]],"length":57,"picks":{},"jump":{}},{"when":"END 10　提前两分钟","short":"夜话 04","title":"胸前的口袋","quote":"……为什么这回我说一句「别碰」，她就肯停了啊？","art":"pocket","ranges":[["eClock","eClock_38"]],"length":38,"picks":{},"jump":{}},{"when":"END 03　欧艺茗 · 新婚","short":"夜话 05","title":"第二十根发卡","quote":"你走回来的声音，我还没听过呢。","art":"twenty","ranges":[["oTable","oTable_122"]],"length":122,"picks":{},"jump":{}},{"when":"END 04　录像一 · 同居","short":"夜话 06","title":"两声晓曦","quote":"到他拿筷子擦墙那儿就停。后面那段，求您了，别再放了。","art":"curtain","ranges":[["yMove_18","yMove_29"],["yEgg","yEgg_5"],["yPoint","yPoint_23"],["yFirst","yFirst_11"],["yFilmEgg","yFilmEgg_3"],["yFilm","yFilm_54"],["yEye","yEye_165"],["yWedding","yWedding_7"]],"length":280,"picks":{"yMove_29":1},"jump":{}},{"when":"END 04　录像二 · 婚礼","short":"夜话 07","title":"话筒忘了收","quote":"……我还没让你追过我呢。","art":"earwhisper","ranges":[["yWedding_8","yWedding_173"],["ySecond","ySecond_40"],["ySecondReply","ySecondReply_10"]],"length":216,"picks":{},"jump":{}},{"when":"END 04　录像三 · 米粒五岁","short":"夜话 08","title":"还欠她十分钟","quote":"我最多只能讲九分半。最后那半分钟得留给他呀。","art":"splice","ranges":[["yBed","yBed_24"],["yKeep","yKeep_8"],["yFound","yFound_9"],["yLast","yLast_67"],["yCut","yCut_28"],["yNotice","yNotice_23"]],"length":159,"picks":{"yBed_24":1},"jump":{}}];
function nightRoute(which,back,focus=''){
 const item=nightVersion85(which);
 if(!item||tour)return;
 const cuts=[],heading={};
 for(const [first,last] of item.ranges){
  const start=book.nodes.findIndex(n=>n.id===first),end=book.nodes.findIndex(n=>n.id===last);
  if(start<0||end<start)return toast('这段没能打开，请刷新后重试。');
  const span=book.nodes.slice(start,end+1);
  for(const n of span){cuts.push(n);heading[n.id]=item.short+'　·　'+item.title}
 }
 const sections=[...new Set(cuts.map(n=>sectionOf(n.id)))];
 startTour({cuts,heading,picks:item.picks,sections,prior:item.prior},back||(()=>libraryPage('night')),false,item.jump[focus]||'')
}
function nightPage(p,recall){
 const activeReplay86=reelChoice85();
 const notice=elem('p','sub','四段囚禁来自四个不同结局。晓曦线的三次录像按时间排列。含强吻、囚禁、性侵后果和自杀情节。点播不动存档。');
 p.append(notice);
 const shortcut85=elem('p','sub night85');
 shortcut85.append(elem('span','','夜话 06、08 优先沿用本次选择。想看另一种走法？'),btn('切换录像版本',()=>reels85(recall(),null,true),'reelLink85'));
 p.append(shortcut85);
 const cols=elem('div','memCols nightCols');
 for(const [start,title,hint]of [[0,'欧艺茗 · 囚禁','四条独立分支'],[4,'婚夜与录像','两场婚礼，三次放映']]){
  const col=elem('section','memCol'),head=elem('div','memHead');
  head.append(elem('h3','',title),elem('small','nightHint',hint));col.append(head);
  nightBook.slice(start,start+4).forEach((m,j)=>{
    m=nightVersion85(start+j+1,activeReplay86);
   const no=start+j+1,card=btn('',()=>nightRoute(no,recall()),'memCard nightCard');
   card.dataset.night=String(no);
   const body=elem('span','memBody');
   body.append(elem('span','memWhen',m.when),elem('strong','',m.title),elem('span','memWords','「'+m.quote+'」'));
   const pic=art(m.art,'memPic',true);
   card.append(pic,body,elem('span','memGo','›'));
   if(no===1){
    const wrap=elem('div','nightFirst'),jumps=elem('div','nightJumps');
    for(const [k,label] of [['refusal','从拒绝前读'],['dawn','从次日清晨读']]){
     const shortcut=btn(label,()=>nightRoute(no,recall(),k),'nightJump');
     shortcut.dataset.jump=k;jumps.append(shortcut)
    }
    wrap.append(card,jumps);col.append(wrap)
   }else col.append(card)
  });
  cols.append(col)
 }
 p.append(cols)
}

;
// 画册只借用正篇的排字坐标。大图、图片切换和清理各自维护，不改正篇的上下文或观察器。
const galleryPaper85=(()=>{
 let tip,bar,layer,pic,zoom,plain,change,observer,resize,frame=0,load,session;
 let bindings,material;
 function entries(){
  if(bindings&&book===material)return bindings;
  material=book;bindings=new Map();
  const cues=new Set(['draft','badge','letterfront','album','letterhead','note','fieldtrip','numbers','year','proofBoth','flipDad','promise','whatIf','rescue','stillCall']);
  for(const node of book.nodes){
   const cue=filmCues[node.id],image=node.scene.bg;
   if(cue==='redial86Ring'&&image==='repeatcall'&&!bindings.has(image))bindings.set(image,{cue,node});
   if(['draft86Read','draft86Question','draft86Years','draft86Fell'].includes(cue)&&image===draftViews86[cue][0]&&!bindings.has(image))bindings.set(image,{cue,node});
   if(cue==='print86Ink'&&image==='halfcurtain'&&!bindings.has(image))bindings.set(image,{cue,node});
   if((cues.has(cue)||(cue==='voice86_54'&&image==='longtake')||(cue==='voice86_58'&&image==='pausehand'))&&!bindings.has(image))bindings.set(image,{cue,node})
  }
  return bindings
 }
 function detach(){
  if(observer){observer.disconnect();observer=null}
  if(resize){window.removeEventListener('resize',resize);resize=null}
  if(load){pic.removeEventListener('load',load);load=null}
  if(frame){cancelAnimationFrame(frame);frame=0}
  layer.replaceChildren();layer.hidden=true;
  tip.hidden=true;tip.textContent='';
  pic.removeAttribute('aria-description')
 }
 function text(cue){
  const part=s=>Array.from(layer.querySelectorAll(s),e=>e.getAttribute('aria-label')||e.textContent);
  if(cue.startsWith('voice86_'))return part('.voice86').join('');
  if(cue==='print86Ink')return part('.print86Notes').join('');
  if(cue.startsWith('draft86'))return part('.draft86Ink').join('');
  if(cue==='redial86Ring')return part('.redialScreen86').join('');
  if(cue==='proofBoth')return part('.msgBubble85').map((s,i)=>(i?'江天账号　':'陈舟　')+s).join('\n');
  if(cue==='numbers')return Array.from(layer.querySelectorAll('.minutes85 > div'),row=>
   Array.from(row.children,t=>t.textContent).filter(Boolean).join('　')).filter(Boolean).join('\n');
  if(cue==='letterfront'){
   const fields=part('.ink85:not(.dates85)');
   return [fields.slice(0,3).join('')+'　'+fields[3],fields[4],...part('.dates85')].join('\n')
  }
  return part('.paper85 > span:not(.day85):not(.phoneKey85)').join('\n')
 }
 function draw(){
  detach();
  session=album;
  const key=album.list[album.pos],entry=entries().get(key);
  bar.hidden=!entry;
  if(!entry)return;
  const {cue,node}=entry;
  const bare=!!album.bare85,who=album.name85||'同桌';
  plain.textContent=bare?'显示文字':'看净图';
  plain.setAttribute('aria-label',bare?'显示剧情中的文字':'看净图，隐藏剧情文字');
  change.hidden=bare||cue!=='album';
  change.textContent=who==='同桌'?'换成欧艺茗':'换成同桌';
  if(bare)return;
  layer.hidden=false;
  const arrange=drawPaper85(layer,pic,node,cue,who);
  const words=text(cue);
  tip.textContent=words;
  pic.setAttribute('aria-description',words);
  const fit=()=>{
   if(!zoom.open||session!==album||!pic.naturalWidth||!pic.clientWidth||!pic.clientHeight)return;
   arrange();
   // 超窄竖屏上的小字只占数个像素。真实图片下有足够留白时再排一版便于阅读的字。
   const scale=Math.min(pic.clientWidth/pic.naturalWidth,pic.clientHeight/pic.naturalHeight);
   const dh=pic.naturalHeight*scale,dw=pic.naturalWidth*scale;
   const spare=(pic.clientHeight-(cue==='print86Ink'?Math.min(pic.clientHeight,(pic.clientWidth-14)*1216/1728):dh))/2;
   tip.hidden=true;
   if(dw>=740||spare<64||!words)return;
   tip.hidden=false;
   tip.classList.remove('compact85');
   if(spare<tip.offsetHeight+26)tip.classList.add('compact85');
   const h=tip.offsetHeight;
   if(spare<h+26){tip.hidden=true;return}
   tip.style.top=Math.round(pic.offsetTop+pic.clientHeight-spare+Math.min(30,(spare-h)/2))+'px'
  };
  load=fit;pic.addEventListener('load',fit);
  if(typeof ResizeObserver==='function'){
   observer=new ResizeObserver(fit);observer.observe(pic);observer.observe(zoom)
  }else{resize=fit;window.addEventListener('resize',fit)}
  fit();
  frame=requestAnimationFrame(()=>{frame=0;fit()})
 }
 function init(z){
  zoom=z;pic=$('zoomPic');
  layer=elem('div','zoomPaper85');layer.hidden=true;
  tip=elem('div','paperCaption85');tip.hidden=true;tip.setAttribute('aria-hidden','true');
  bar=elem('div','paperBar85');bar.hidden=true;
  plain=btn('看净图',e=>{e.stopPropagation();album.bare85=!album.bare85;draw()},'paperPlain85');
  change=btn('换成欧艺茗',e=>{e.stopPropagation();album.name85=album.name85==='欧艺茗'?'同桌':'欧艺茗';draw()},'paperName85');
  bar.append(plain,change);
  pic.after(layer,tip);zoom.append(bar);
  zoom.addEventListener('close',()=>{if(!zoom.open){detach();bar.hidden=true;session=null}})
 }
 return {init,draw}
})();
