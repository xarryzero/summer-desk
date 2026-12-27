'use strict';
// 每张纸有正反两面，独立于游戏状态。索引依照路线的正式编号。
const inserts=[["mute","没写完的盘套","陈舟","校庆当天","广播站借用登记","《放学以后》　母带一张。试听碟两张，陈舟、江天各一张。\n江天同学，给你的这张音量调小了。上次说耳机里有人擤鼻涕，吓一跳。\n听出来没有？就是你自己。\n~听完记得给我打电话。","我把你那张也领回来了。\n换讲解人那天，我在楼梯口没回头，实在是气坏了。你要是追下来，我非拿笔杆敲你脑袋不可。\n今天校庆散了场，我去收线，一边收一边往门口看。\n六米长的线，缠了二十分钟。\n!陈舟　写在两张光盘中间的一片纸上"],["chair","一年响两次","江天","上大学以后","手机日历","!提醒事项　　每年重复\n今天艺茗生日。晚上九点以后再打，她周四有课。\n~问问她寒假坐哪趟车。\n买瓶水放手边。上次没说几句嗓子就哑了，人家还以为我哭了。","!打电话以前翻到了四个月前的日记\n她在电话里跟我说，小江天，生日快乐呀。\n我说，谢谢，也祝你生日快乐。\n她乐了好半天。\n你提前这么多，等我过生日，你还打不打来呀？\n我说，打啊。刚才那句你可别算。"],["familyseated","一人一半","江家姐弟","星期四的早晨","小学生数学练习","妈妈有一块年糕，姐姐和弟弟平分。每个人能分到多少？\n!铅笔\n一人半块。\n!红笔\n对。算式呢？\n!铅笔\n妈妈呢？","!四个人的字挤在最后一行\n爸爸再煎。\n你爸就会这一招。\n妈妈你是不是还不走呀？\n嗯。等你把这口咽下去。\n!这页有一块油印，正好盖住「平分」两个字。"],["familynew","藏好了吗","杨晓曦","米粒五岁","写在照片背后","米粒今天学会骗人了。\n往沙发后头藏一只拖鞋，自己躲在爸爸的轮椅后面。爸爸装模作样找了三遍，小家伙憋得直打嗝。\n我说，亲爱的，你闺女跟谁学的呀？这么会骗你。\n他说，像你呗。","他讲的是上礼拜我俩开船那回。\n我拿胳膊肘捅捅他，哎，快看，后头有条鲸鱼！趁他转过去，把他钓的鱼一股脑倒进了自己的桶里。\n他一边说，一边学我当时的样子。米粒快笑岔气了。\n我也想笑来着。\n我刚才松了好大一口气。"],["post","响了半声","杨晓曦","高考那两天","草稿箱","~最后那道题，辅助线画了没有？\n~你去哪个门？我爸说可以捎上你。\n~我刚刚手滑了。你怎么也手滑了？\n!以上三条，都没发出去。","有一回我俩说好，放假那天谁先给谁打电话，谁请客。\n我忍到八点零三分。响了半声，他就接起来，劈头盖脸的一句，杨晓曦，你可真能睡啊！\n我说，你几点醒的？\n六点。\n那还行。我五点半就醒了。\n!最后一条草稿\n小江天，那顿早饭，我好像还欠着你呢。"],["finale","留一拍","江天","校庆彩排","录音值班本","!开机检查\n左耳返有杂音。换线。\n门口那台电扇太响。唱之前关，唱完记得开。\n晓曦说，最后一记鼓敲完，等一拍再停录。\n!蓝色圆珠笔，写在页边\n先摸准结束键。省得她看过来，我正低着头找。","!彩排结束　交班\n接收器一台，腰包一个，电池两对。\n~杨晓曦那支麦我去收。\n!广播站的陈舟在下面添了两句\n我去。你坐一会儿。\n给你放了瓶水在桌子上。瓶盖我拧松了。"],["ticket","四路车票","欧艺茗","头两个星期六","台历背面","小江天，今天我一回家，就看见你坐在门口，连鞋都穿好了。\n我还以为你来接我了。\n我问你是不是饿了。你说嗯。\n我问你有没有想我。你说嗯。","第二个星期六，我一个人把四路车坐了个来回。\n去的时候坐最后一排。回来的时候也坐最后一排。\n买了两张票。我拿胶水把它们贴进了本子。\n这样并排一贴，看着就像咱俩一块儿去的。\n我拿修正液把发车时间涂掉了。"],["glass","两把勺","江天","那天中午","小卖部购物小票","黄桃酸奶　　两盒　　　　¥ 8.00\n第二件半价　　　　　　− ¥ 2.00\n小勺　　　　两把　　　　¥ 0.00\n实付　¥ 6.00　　　12:47\n!请带好随身物品。","我都掀起门帘了，才想起伞还靠在冰柜边上。\n回去拿了伞，经过收银台，我又问了一遍，阿姨，麻烦多给我一把勺呗。\n她说，袋子里放了一把呀。还有一把，刚才跟小票一块儿给你的。\n我低头一看，手里真攥着一把勺。跟这张小票攥在一块儿。\n我说，不好意思啊，今天脑子有点儿乱。\n走到门帘底下，我站了好一会儿。\n我想听她问我一句，怎么啦？"],["rain","借伞","江天妈妈","又下雨了","写给奶茶店的便条","老板娘，上回借给我儿子那把伞，他还回来的时候，伞骨歪了一根。他没注意，我回家路上才想起来。\n这把新的放您这儿。要是有孩子赶上下雨没带伞，您借给他用。\n!正面只写到这里。","~他再来，别让他站在外头。\n~他再来，麻烦您给我打个电话。\n他要是再来，您就说我在家挺好的。别说我天天来。\n!底下留了一个电话号码。"],["clock","靠窗第三排","杨晓曦","下周一换座","值日表下压着半张方格纸","!换座之前要办的事\n问老师。班长到底能不能自己挑座位？\n问欧艺茗。她要是不肯换，不许摆脸色。\n问小江天还看不看得清黑板。\n~问他，想不想跟我坐。","最后这一条干吗要划掉啊，杨晓曦。\n就因为怕他随口说一句，坐哪儿不都一样吗？\n你就不能跟他说，你不一样啊。\n~我想一扭头就能看见你。\n我想上课的时候，悄悄碰一下你的胳膊。\n!纸边画了两张小课桌，中间留了一条窄窄的缝。"]];
function listPapers(p){
 const lead=elem('p','sub','有些话写在背面。每个结局都有一张夹页，随时可以打开。翻看不会改变你的进度。');
 const rack=elem('div','paperRack');p.append(lead,rack)
 inserts.forEach(([pic,title,who,,kind],i)=>{
  const card=btn('',()=>{const y=p.scrollTop;openPaper(i,()=>libraryPage('drawer',y))},'paperCover')
  const corner=elem('div','paperThumb');corner.append(art(pic,'',true));
  const label=elem('div','paperCaption');
  label.append(elem('small','','END '+pad(i+1)+'　'+ends[routeList[i].id].title),endingTag(routeList[i].id),elem('strong','',title),elem('span','',who+'　·　'+kind))
  card.append(corner,label);rack.append(card)
 })
}
function openPaper(i,back){
 const [pic,title,who,time,kind,front,rear]=inserts[i];
 popup('番外夹页',p=>{
  const page=elem('article','paperRead'),edge=elem('aside','paperMargin'),photo=elem('div','instant');
  const artwork=art(pic,'');artwork.alt=ends[routeList[i].id].title;
  photo.append(artwork,elem('small','','END '+pad(i+1)+'　/　'+ends[routeList[i].id].title),endingTag(routeList[i].id))
  edge.append(photo,elem('div','paperOwner',time));
  const sheet=elem('div','paperStock'),head=elem('header','paperHead'),words=elem('div','paperLines');
  const face=elem('span','paperFace'),caption=elem('strong','paperName',title)
  head.append(caption,face)
  const meta=elem('div','paperAbout',kind+'　·　'+who);
  const actions=elem('div','paperBar');
  let verso=false;
  const flip=btn('翻到背面',()=>{verso=!verso;draw();p.scrollTop=0;flip.focus({preventScroll:true})},'turnPage')
  const leave=btn(back?'返回夹页目录':'放回去',back||close,'putBack')
  const all=btn('全部夹页',()=>libraryPage('drawer'),'openOther')
  if(!back)actions.append(all);
  actions.append(leave,flip)
  words.setAttribute('aria-live','polite')
  function draw(){
   sheet.classList.toggle('verso',verso)
   face.textContent=verso?'背面':'正面'
   flip.textContent=verso?'翻回正面':'翻到背面'
   flip.setAttribute('aria-pressed',String(verso))
   words.replaceChildren()
   for(let line of (verso?rear:front).split('\n')){
    const kind=line[0]==='~'?'crossed':line[0]==='!'?'caption':''
    words.append(elem('p',kind,kind?line.slice(1):line))
   }
  }
  sheet.append(head,meta,words);draw()
  const right=elem('div','paperRight');right.append(sheet,actions);
  page.append(edge,right);p.append(page)
 },'paper')
}
function endPaper(){
 const i=routeList.findIndex(r=>r.id===s?.nodeId)
 if(i>=0)openPaper(i)
}
document.addEventListener('keydown',e=>{
 if(!$('panel').open||panelType!=='paper'||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return;
 const b=document.querySelector('.turnPage');if(!b)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();const toBack=e.key==='ArrowRight';if(toBack!==(b.getAttribute('aria-pressed')==='true'))b.click()
 }
})
