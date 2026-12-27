'use strict';
const $=id=>document.getElementById(id), E=window.SkyEngine, ends=window.RAIN_ENDS;
const PN='beforeRain.v8.6.',pad=i=>String(i).padStart(2,'0');
const sprites={"firstview":"近况","secondview":"请的是我","thirdview":"下一句话","oldalbum":"给同桌留的那一页","unsent":"等一封没寄出的信","bunnysocks":"从三个月到两岁","staircase":"这回是谁站在他身后","lapel":"只留给我们俩","nineminutes":"九分半","littleoath":"这次还坐一块儿","twominutes":"你别走，我有两分钟","firstsat":"第一个星期六","slipped":"谁都说没看见","crackedchestnut":"一人一半","daredelete":"你自己删","secondsat":"又一个星期六","palmrest":"谁帮我拍一张就好了","potato":"还没吃到","lookaway":"没看见","scent":"把手机凑近点，闻闻","calendar":"最后一页","snipped":"只剩半根红绳","clearcase":"她留下的第一张","greencheck":"晴天的第四桌","chensmile":"咱们选上啦","sunnyvows":"又回到晴天","leftear":"今天就我一个人","chenstage":"替我讲完的三分钟","chenhurt":"我还以为你肯说实话","quietvoice":"那本字典还在吗","threads":"断掉前的那根丝","cuff":"他还站在桌边","speakup":"就咱们仨听啊","pillsday":"梳子旁边，还没装进去","closelid":"摁紧了盖","familynew":"原地转了三十七圈","tornpink":"我就在你跟前哭呢","chenphoto":"陈舟站在我左边","elbowline":"给胳膊肘让个弯","chenback":"收回箱底的合影","blockright":"等一等，人还没到齐呢","micdown":"她还没出声","twentyrims":"第二十根发卡 · 镜框旁边","pointarm":"换只手呀","blockleft":"我腾出右手，冲她招了招","drawcircle":"粉笔画了个圈","pinklaugh":"第三排，还留着笑声","chalkghost":"擦不干净的浅白印","askchair":"请问，这儿有人坐吗？","pinkseat":"第三排的空位","stopaudio":"录到这儿就好了","pinkline":"举起来的三八线","pullhem":"她还是没有转身","findson":"巷口的照片","cupreturn":"窗台挡住了她","familyseated":"有，一直给你留着呢。","eraserdown":"放到她手边","lasttea":"最后一杯奶茶","highledge":"谁把板擦放上去的","outloud":"再大点儿声","beforelaugh":"开口之前","meantthem":"我看他们呢！","bagseat":"没人肯挪的书包","uncapped":"倒了三遍的水","sayitagain":"你再骂一遍","dontask":"你可千万别问我怎么了","passwhole":"先帮我咬一口","splitforher":"大的那半给你","hiring":"你也来应聘啊？","dropback":"啪嗒一声","eyesclosed":"来，闭眼","wholefilm":"还怕她不够吃","wholeorange":"星期六我要吃整个的","yolkfilm":"她一笑，碗也翻了","secondmate":"船上还缺个二副","wipeglass":"擦不到的地方","duenote":"婚礼 · 报告翻过来以后","cranegiggle":"米粒五岁 · 左边又短了一截","firstegg":"近况 · 你分，我先挑","cranelook":"米粒五岁 · 亲爱的，你还惦记吗","shirtbutton":"米粒五岁 · 下一帧","firstwrap":"近况 · 看得见发旋儿","ringback":"等回音 · 床头灯先亮了","leanumbrella":"楼下 · 湿了半边肩膀","callignored":"散会之后 · 她等铃声自己停下","nightvoyage":"开一趟船","pinkelastic":"书房门口 · 米粒扎的那一撮","backoncourse":"《雨港》 · 快撞上桥了","onering":"只响了一声","dinnertable":"爸爸没放下筷子","silverdrive":"银色U盘","wetshoulder":"爸爸让开半步","crossing":"绿灯亮了","redticket":"替我留张票根","firstrow":"第一排正中间","secondline":"空着的第二行","unsenttext":"还没松开的充电线","letterfront":"他写的那个「茗」","hiswarmhand":"掌心里的话","straightbraid":"歪了的小辫","asktwice":"第二次开口","unclesdoor":"临走前的那一问","oldbadge":"江天同学","phonelist":"翻了半天通讯录","tearonwrist":"顺着他的手腕","weddingdrive":"你爸看过这份吗？","dodgebow":"给你妈也扎一个","dadssleeve":"爸，就咱们俩去吧","carryaway":"喊一声就听得见","askagain":"那你再叫一声呀","chatproof":"那句话，我今天头一回见","busstop":"我在你家巷口对面","muffledring":"布袋里传来两声咳嗽","halfcord":"白色翻盖机上的半截红绳","shoewipe":"再也不叫我爸为了我去求人","dryseat":"半张长椅，干干爽爽的","snatchback":"你跟她爸爸也这么熟呀","speakerphone":"免提还开着","twoearlier":"分针往回拨两格","redcoat":"那边那位阿姨","spoonfall":"我一下松了手","softanswer":"还差最后一个字","practicedsmile":"哎呀，又不像了","lastbeacon":"转过去，又转回来","frontdraft":"她连这句话都练过","untasted":"她手里还端着那个饭盒","bothphones":"谁也没挂电话","waitforword":"万一我说好呢","unraisedeyes":"她头都没抬","reversedraft":"那行字底下，整整半页空白","stillconnected":"通话时间又跳了两秒","twosteps":"就差两步了","withdrew":"纸落在她脚边","thinquestion":"那个问号底下的一点","tuesdays":"我也等了三个礼拜","movingbox":"纸箱的最底下","aisleseat":"第三排","parcelchair":"迟到的贺礼","smallwave":"让他自己喊","littleshoes":"大小刚刚好","latchmoon":"门开了一半","officehour":"回过头的人","silverline":"袖口下面","moonhug":"她真的来接我了","unworn":"下一回还穿","schoolnap":"再睡五分钟","afterbell":"校庆的锣声","peelopen":"封口破了","latchwait":"我说行，你开门吗","imprint":"把袖子拉下来","flinch":"刚才你躲的是我","lozenge":"一只圆铁盒","holdtime":"礼堂里的笑声","amberfold":"按停录音以后","amberpillow":"最后一盏灯","duveteyes":"只剩一双眼睛","armrest":"第七回","warmthumb":"再问我一遍","bluevow":"这次你来追我","nightcot":"摸黑来牵我的手","bluejar":"少了半截的翅膀","spilt":"半碗汤","broth":"你也慢一点","stopped":"纸巾停在半路","nobolt":"开了门，你就走了","tornstrip":"没撕干净的胶带","cartcase":"透明胶下的头发","backseat":"没一句在调上","mirror":"镜子碎了","spilled":"墙上的小黑点","reserved":"还差一个人","peach":"两盒黄桃酸奶",hero:'课桌上的清晨',meet:'空着的邻座',ruler:'一个胳膊肘',shield:'挡在前面',crane:'一只短翅膀',redbook:'红皮字典',part:'车窗两边',chalk:'那个没擦干净的圈',duo:'双人模式',field:'看台上拍的第一张',sister:'茗茗，这边！',seat:'这儿有人啦',pickup:'来接我的人',banquet:'再试一道吧',dream:'玻璃里的家',duty:'放学后',rival:'擦肩而过',cap:'又替我拧松了',yconf:'反锁的教室',oconf:'换个说法',father:'校门口的雨',table:'省着点儿喊',hug:'雨停以前',breakfast:'给你留着',photos:'蓝色卡盒',glass:'她看见的',empty:'雨声太大',rooftalk:'风把话送回来',lock:'餐桌上的两副筷子',listen:'静下来',pills:'白页',injury:'病房的清晨',wedding:'两个爸爸都应了',play:'小小的翅膀',family:'合照',screen:'放映室',stage:'水袖',umbrella:'借伞',post:'迟来的信',kitchen:'多一副碗筷',welcome:'等你回家',finale:'最后一声鼓',chair:'风中的耳机',ticket:'合上的门',mute:'交出去的手机',clock:'提前两分钟',o8:'雨中的笑容',y8:'原片',"twenty":"第二十根发卡","closekiss":"再尝一口","dawnquilt":"谁拿我鼻子当门铃按啊","curtain":"拉严实了吧","quiltblue":"没录上的那一句","earcup":"只放厨房那段","earwhisper":"悄悄话","yesagain":"你接着亲我呀","tenant":"给他留半分钟","splice":"剪掉的那一截","keymark":"掌心的钥匙","doorvoice":"妈，我想回家","wallring":"墙上的铁环","unasked":"别亲我","recoil":"我说了，别亲我！","awake":"隔壁的两声回敲","folded":"听见了","sixsteps":"等她走完第六步","pocket":"别碰","pencilwait":"一天削一支","withdraw":"她把手缩了回去","lapelbefore":"还剩一句","overmonitor":"肩后那张照片","acrosslane":"巷子对面的灯","tiltedblind":"歪了一片","lastbus":"隔着雨水","noticebelow":"贴在电线杆上的照片","lookabove":"他抬头了","busaway":"末班车的尾灯","firstseat":"上车坐第一排","leftwaiting":"伸出去的手","longtake":"没有停下的海浪声","pausehand":"我按了暂停","bluecover":"看不见他的脸","bonejam":"卡住的伞骨","halfcurtain":"帘子拉了一半","blueclips":"她的蓝发夹","daykitchen":"对面的厨房","rainkitchen":"隔着巷子","rainblur":"隔着两层玻璃","daydesk":"窗下的小书桌","sewagain":"再缝一道","newsill":"树后的放学曲","finalbell":"最后一门考完","icecups":"黄桃和香草","nightchair":"椅背上的校服","repeatcall":"再打一次","keptbox":"没出过这扇门","stationlane":"站牌旁的雨","nightcase":"床头的药盒","firsthug":"扑进怀里","lobbydoor":"楼下的两分钟"};
let book,s=null,auto=false,skip=false,typing=0,timer=0,atChoice=false,panelType='',serial=0,prevFrame='',noteTimer,ready=false;
let cache={},failed=false;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('up');clearTimeout(noteTimer);noteTimer=setTimeout(()=>$('toast').classList.remove('up'),2400)}
// 多标签页共享同一组存档。浏览器拒绝写入时，保留本页最新的临时副本。
const sessionOnly=new Set();
function stored(k){
 if(sessionOnly.has(k))return cache[k]??null;
 try{return localStorage.getItem(PN+k)}catch{return cache[k]??null}
}
function get(k,d=null){try{const v=stored(k);return v?JSON.parse(v):d}catch{return d}}
// 收集记录与故事进度分开。一个坏标记不能让别的图片或有效的存档跟着失效。
// 对照实际的章节表合并。书签的选择、在第几句和所到达的节点必须是同一条路。
let markIndex86;
function validatedPoint86(key,value){
 if(!book || value?.node!==key || !Array.isArray(value.path) || value.path.length>20 ||
    !value.path.every(c=>c==='c1'||c==='c2') || !Number.isInteger(value.at) ||
    value.at<0 || value.at>=book.nodes.length)return;
 if(!markIndex86){
  markIndex86=new Map();
  const chapters=[...indexText().groups.values()];
  for(const [code,list] of window.RAIN_PATHS){
   let taken=0,offset=-1;
   for(const i of list){
    const chapter=chapters[i],last=chapter.at(-1);
    offset+=chapter.length;
    if(!last.end && last.choices?.[0]?.id!=='c1')continue;
    markIndex86.set(last.id+'#'+code.slice(0,taken),offset);
    ++taken;
   }
  }
 }
 const address=key+'#'+value.path.map(c=>c[1]).join('');
 if(markIndex86.get(address)!==value.at)return;
 return {node:key,path:value.path,at:value.at,label:indexText().byId.get(key).chapter};
}
function mergeReading(target,raw){
 if(!raw||raw===cache.memory||!book)return;
 let latest;
 try{latest=JSON.parse(raw)}catch{return}
 const nodes=indexText().byId;
 for(const field of ['seen','pics','chosen','ends','marks']){
  const from=latest?.[field];
  if(!from||typeof from!=='object'||Array.isArray(from))continue;
  const dest=target[field]??={};
  for(const [key,value] of Object.entries(from)){
   if(field==='marks'){
    const mark=validatedPoint86(key,value);
    if(mark)dest[key]=mark;
   }else if(value===true){
    if(field==='pics'&&Object.hasOwn(sprites,key))dest[key]=true;
    if(field==='ends'&&Object.hasOwn(ends,key))dest[key]=true;
    if(field==='chosen'){
     const [id,choice,...more]=key.split('.');
     if(!more.length&&nodes.get(id)?.choices?.some(c=>c.id===choice&&/^c[12]$/.test(choice)))dest[key]=true;
    }
    if(field==='seen'){
     if(nodes.has(key)){dest[key]=true;continue}
     const [id,after,...more]=key.split('_v_');
     if(!more.length&&after&&nodes.get(id)?.reply?.after===after)dest[key]=true;
    }
   }
  }
 }
}

function put(k,x){
 if(k==='memory')mergeReading(x,stored(k));
 const z=JSON.stringify(x);cache[k]=z;
 try{localStorage.setItem(PN+k,z);sessionOnly.delete(k)}
 catch{sessionOnly.add(k);if(!failed){toast('浏览器未能保存进度，请在存档页导出备份');failed=true}}
}
const opt={volume:36,music:100,weather:60,effects:85,delay:24,interval:26,size:100,alpha:90,silent:false,seenOnly:false,rate:24,markPause:true,...get('options',oldGet('options',8.5)||oldGet('options',8.4)||oldGet('options',8.3)||oldGet('options',8.2)||oldGet('options',8.1)||oldGet('options',8)||oldGet('options',7)||oldGet('options',6)||oldGet('options',5)||oldGet('options',4)||oldGet('options',3)||oldGet('options',2)||{})};
const memory={seen:{},pics:{},ends:{},chosen:{},marks:{}};
window.addEventListener('storage',e=>{
 if(e.key===PN+'memory')mergeReading(memory,stored('memory'));
 if(ready&&!s&&!tour&&!$('cover').hidden&&(e.key===null||/^beforeRain\.v[0-9.]+\.auto$/.test(e.key))){
  // 另一页快进时可能连写许多次，只检查最后一份。
  clearTimeout(refreshResume86.timer);refreshResume86.timer=setTimeout(()=>{
   if(!s&&!tour&&!$('cover').hidden)refreshResume86()
  },40)
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();flush()}sound()});
function prefs(short=false){const p=document.documentElement.style;p.setProperty('--size',opt.size/100);p.setProperty('--alpha',opt.alpha/100);put('options',opt);sound(short)}
// opfix12:save
function flush(){
 // 正文每次换句时已写入自动档。旧页关闭、失焦、点播时只合并已读，不能回写旧进度。
 if(s)put('memory',memory)
}
window.addEventListener('pagehide',flush);
function pause(){clearTimeout(timer);clearTimeout(typing);timer=typing=0;$('speech').removeAttribute('data-line-tail')}
function hide(el,yes){$(el).hidden=!!yes}
function elem(tag,css='',text=''){const e=document.createElement(tag);e.className=css;e.textContent=text;return e}
function btn(label,fn,css=''){const b=elem('button',css,label);b.onclick=fn;return b}
const mediaPath=(k,small=false)=>(small?'thumb/':'art/')+k+'.webp?r=9a11838ce2af';
const artFocus={"firstview":0.86,"secondview":0.86,"thirdview":0.86,"oldalbum":0.72,"unsent":0.87,"bunnysocks":0.84,"staircase":0.71,"lapel":0.75,"nineminutes":0.92,"littleoath":0.86,"twominutes":0.86,"firstsat":0.95,"slipped":0.86,"crackedchestnut":0.86,"daredelete":0.86,"secondsat":0.95,"palmrest":0.93,"potato":0.86,"lookaway":0.86,"scent":0.86,"calendar":0.86,"snipped":0.9,"clearcase":0.84,"greencheck":0.86,"chensmile":0.86,"sunnyvows":0.86,"leftear":0.86,"chenstage":0.86,"chenhurt":0.86,"quietvoice":0.86,"threads":0.86,"cuff":0.86,"speakup":0.86,"pillsday":0.86,"closelid":0.86,"familynew":0.86,"tornpink":0.86,"chenphoto":0.86,"elbowline":0.86,"chenback":0.86,"blockright":0.86,"micdown":0.86,"twentyrims":0.86,"pointarm":0.86,"blockleft":0.86,"drawcircle":0.86,"pinklaugh":0.97,"chalkghost":0.86,"askchair":0.86,"pinkseat":0.97,"stopaudio":0.86,"pinkline":0.94,"pullhem":0.86,"findson":0.86,"cupreturn":0.86,"familyseated":0.86,"eraserdown":0.86,"lasttea":0.86,"highledge":0.94,"outloud":0.86,"beforelaugh":0.86,"meantthem":0.86,"bagseat":0.86,"uncapped":0.86,"sayitagain":0.86,"dontask":0.86,"passwhole":0.86,"splitforher":0.86,"hiring":0.86,"dropback":0.86,"eyesclosed":0.86,"wholefilm":0.86,"wholeorange":0.86,"yolkfilm":0.86,"secondmate":0.86,"wipeglass":0.86,"duenote":0.8,"cranegiggle":0.86,"firstegg":0.86,"cranelook":0.86,"shirtbutton":0.86,"firstwrap":0.86,"ringback":0.86,"leanumbrella":0.86,"callignored":0.86,"nightvoyage":0.86,"pinkelastic":0.86,"backoncourse":0.86,"onering":0.86,"dinnertable":0.86,"silverdrive":0.86,"wetshoulder":0.86,"crossing":0.86,"redticket":0.86,"firstrow":0.86,"secondline":0.86,"unsenttext":0.86,"letterfront":0.86,"hiswarmhand":0.86,"straightbraid":0.86,"asktwice":0.86,"unclesdoor":0.86,"oldbadge":0.86,"phonelist":0.86,"tearonwrist":0.86,"weddingdrive":0.86,"dodgebow":0.86,"dadssleeve":0.86,"carryaway":0.86,"askagain":0.86,"chatproof":0.91,"busstop":0.86,"muffledring":0.86,"halfcord":0.86,"shoewipe":0.86,"dryseat":0.86,"snatchback":0.86,"speakerphone":0.86,"twoearlier":0.86,"redcoat":0.86,"spoonfall":0.86,"softanswer":0.86,"practicedsmile":0.86,"lastbeacon":0.86,"frontdraft":0.86,"untasted":0.86,"bothphones":0.86,"waitforword":0.86,"unraisedeyes":0.86,"reversedraft":0.86,"stillconnected":0.86,"twosteps":0.86,"withdrew":0.86,"thinquestion":0.86,"tuesdays":0.85,"movingbox":1,"aisleseat":0.96,"parcelchair":0.96,"smallwave":0.9,"littleshoes":1,"latchmoon":0.8,"officehour":1,"silverline":0.9,"moonhug":0.8,"unworn":0.72,"schoolnap":0.9,"afterbell":0.9,"peelopen":0.8,"latchwait":0.8,"imprint":0.9,"flinch":1,"lozenge":0.64,"holdtime":0.72,"amberfold":0.64,"amberpillow":0.64,"duveteyes":0.64,"armrest":0.64,"warmthumb":0.72,"bluevow":0.9,"nightcot":0.9,"bluejar":0.64,"tornstrip":0.72,"cartcase":1,"backseat":0.8,"mirror":0.9,"spilled":1,"reserved":0.9,"peach":0.8,"hero":1,"meet":1,"ruler":0.64,"shield":0.64,"crane":0.64,"redbook":0.9,"part":0.64,"chalk":0.64,"duo":0.8,"field":0.72,"sister":0.9,"seat":0.72,"pickup":0.64,"banquet":0.64,"dream":0.64,"duty":1,"rival":0.72,"cap":0.9,"yconf":0.9,"oconf":0.8,"father":0.64,"table":0.64,"hug":0.8,"breakfast":0.9,"photos":1,"glass":0.64,"empty":0.64,"rooftalk":0.64,"lock":0.9,"listen":0.9,"pills":0.8,"injury":0.8,"wedding":0.9,"play":1,"family":0.8,"screen":0.64,"stage":0.64,"umbrella":0.9,"post":0.8,"kitchen":0.9,"welcome":0.64,"finale":0.8,"chair":0.8,"ticket":0.9,"mute":0.8,"clock":0.9,"o8":0.72,"y8":1,"twenty":0.64,"closekiss":0.64,"dawnquilt":0.64,"curtain":0.9,"quiltblue":0.8,"earcup":0.9,"earwhisper":0.9,"yesagain":0.8,"tenant":1,"splice":1,"keymark":1,"doorvoice":0.9,"wallring":0.8,"unasked":0.64,"recoil":1,"awake":0.8,"folded":0.8,"sixsteps":0.9,"pocket":0.9,"pencilwait":1,"withdraw":0.9,"lapelbefore":1,"overmonitor":0.88,"acrosslane":0.9,"tiltedblind":0.72,"lastbus":0.76,"noticebelow":0.82,"lookabove":0.82,"busaway":0.76,"firstseat":0.72,"leftwaiting":0.88,"longtake":0.92,"pausehand":0.92,"bluecover":0.86,"bonejam":0.82,"halfcurtain":0.86,"blueclips":0.82,"daykitchen":0.87,"rainkitchen":0.9,"rainblur":0.84,"daydesk":0.84,"sewagain":0.85,"newsill":0.85,"finalbell":0.85,"icecups":0.85,"nightchair":0.86,"repeatcall":0.86,"keptbox":0.84,"stationlane":0.86,"nightcase":0.84,"firsthug":0.85,"lobbydoor":0.74,"spilt":1,"broth":1,"stopped":1,"nobolt":1},roomFlip=new Set(["lock","spilt","broth","stopped","nobolt","keymark","doorvoice","firstsat","secondsat"]);
function showImage(im,k,small){
 im.toggleAttribute('data-room-flip',roomFlip.has(k));
 const link=mediaPath(k,small);
 let failures=0;
 im.onload=()=>{im.classList.remove('lostWebImage')};
 im.onerror=()=>{
  if(im.getAttribute('src')!==link)return;
  if(++failures===1){
   setTimeout(()=>{if(im.getAttribute('src')===link)im.src=link},450);
   return
  }
  if(small){showImage(im,k,false);return}
  im.classList.add('lostWebImage');
  if(im.classList.contains('actor')||im.classList.contains('bg'))prevFrame='';
  if(im.isConnected)toast('插画没能加载，联网后可重试')
 };
 im.src=link
}
function art(k,cls,small=false){
 const im=new Image;im.alt='';im.className=cls;
 if(small){im.loading='lazy';im.decoding='async'}
 showImage(im,k,small);return im
}
const filmCues={"cMeet_31":"schoolline","cPartner_40":"sharetea","cPartner_41":"sharetea","cPartner_42":"sharetea","cPartner_43":"sharetea","cPartner_139":"jump","oLie_95":"proofOpen","oLie_96":"proofAsk","oLie_97":"proofBoth","oLie_98":"proofBoth","oLie_99":"proofBlank","oLie_100":"proofBlank","oLie_101":"proofSent","oLie_102":"proofFail","oDays_11":"laughing","oDays_97":"chestnut","oDays_98":"chestnut","yYes_28":"draft86Show","yYes_29":"draft86Read","yYes_30":"draft86Smile","yYes_111":"stillCall","yFirst_9":"justegg","yFirst_10":"justegg","yFilm":"wiping","ySecond":"weddingview","ySecond_2":"weddingview","ySecond_3":"weddingview","ySecond_24":"note","ySecond_25":"note","ySecondReply":"counter","ySecondReply_2":"counter","ySecondReply_3":"counter","ySecondReply_4":"counter","ySecondReply_5":"counter","ySecondReply_6":"counter","yBook_2":"album","yBook_3":"album","yBook_4":"album","yBook_5":"album","yLast_20":"lips","yLast_21":"jump","yLast_22":"jump","yLast_23":"jump","yLast_27":"jump","yLast_31":"lips","yLast_32":"jump","yLast_35":"letterhead","yLast_36":"letterhead","yLast_37":"letterhead","yLast_38":"letterhead","yLast_39":"letterhead","yLast_40":"letterhead","yLast_42":"numbers","yLast_47":"eyes86","yLast_48":"jump","yLast_56":"jump","yLast_57":"jump","yLast_61":"jump","yLast_62":"jump","yLast_63":"jump","yLast_64":"jump","yCut_11":"pencil","yCut_12":"pencil","yCut_13":"pencil","yCut_27":"letterfront","yCut_28":"letterfront","yNotice_51":"jump","yNotice_52":"jump","yNotice_53":"jump","yNotice_54":"jump","yNotice_55":"jump","yNotice_56":"jump","yNotice_57":"jump","yNotice_58":"jump","yNotice_59":"jump","yNotice_60":"jump","yNotice_61":"jump","yPortrait_34":"album","yPortrait_35":"album","yPortrait_36":"photo","yStay_65":"chipphoto","yYard_81":"fieldtrip","yYard_82":"fieldtrip","yYard_121":"lastgaze","eNo_214":"console","eNo_215":"console","eNo_218":"month","eNo_219":"year","eSeen_25":"badge","eSeen_26":"badge","eSeen_29":"clear","eSeen_30":"draft","eSeen_31":"draft","eSeen_32":"clear","eEyes_140":"jump","eEyes_141":"jump","eEyes_142":"jump","eEyes_143":"jump","blind_69":"flipIdle","blind_70":"flipIdle","blind_71":"flipRing","blind_72":"flipDad","blind_92":"rescue","blind_93":"rescue","blind_94":"rescue","blind_95":"rescue","caught_54":"draft86Question","caught_55":"draft86Blank","caught_56":"draft86Blank","caught_57":"draft86Blank","eClock_31":"draft86Fell","eClock_37":"draft86Years","eClock_38":"draft86Dot","yEye_77":"firstEdit86","yEye_78":"firstEdit86","yEye_79":"firstEdit86","yEye_80":"firstEdit86","yEye_81":"firstEdit86","yEye_82":"firstEdit86","yEye_83":"firstEdit86","yEye_84":"firstEdit86","yEye_85":"firstEdit86","yEye_86":"firstEdit86","yEye_87":"firstEdit86","yEye_88":"firstEdit86","yEye_89":"firstEdit86","yEye_90":"firstEdit86","yEye_91":"firstEdit86","yEye_92":"firstEdit86","yEye_93":"firstEdit86","yEye_94":"firstEdit86","yEye_95":"firstEdit86","yEye_96":"firstEdit86","yWedding_168":"invite86","yWedding_169":"invite86","yWedding_170":"invite86","yPortrait":"portraitWait86","yPortrait_2":"portraitWait86","yPortrait_3":"portraitWait86","yPortrait_4":"littleCrane86","yPortrait_5":"littleCrane86","yPortrait_6":"littleCrane86","yPortrait_7":"littleCrane86","yPortrait_8":"littleCrane86","yPortrait_9":"littleCrane86","yPortrait_10":"littleCrane86","yPortrait_11":"littleCrane86","yPortrait_12":"shutter86","cTuesday_16":"landing86","cTuesday_17":"landing86","cTuesday_18":"doorJamb86","cTuesday_19":"doorJamb86","cTuesday_20":"doorJamb86","cTuesday_21":"doorJamb86","cTuesday_22":"doorJamb86","cTuesday_23":"doorJamb86","cTuesday_24":"doorJamb86","cTuesday_25":"doorJamb86","cTuesday_26":"passage86","cTuesday_27":"passage86","cTuesday_28":"passage86","cTuesday_29":"passage86","cTuesday_47":"doorJamb86","cTuesday_48":"doorJamb86","cTuesday_49":"doorJamb86","cTuesday_50":"doorJamb86","cTuesday_51":"doorJamb86","cTuesday_52":"doorJamb86","cTuesday_53":"doorJamb86","cTuesday_54":"doorJamb86","cTuesday_55":"doorJamb86","cTuesday_56":"doorJamb86","cTuesday_57":"doorJamb86","cTuesday_58":"doorJamb86","cTuesday_59":"landing86","cTuesday_60":"landing86","cTuesday_61":"canal86","cTuesday_62":"canal86","cTuesday_63":"canal86","cTuesday_64":"canal86","cTuesday_65":"canal86","cTuesday_66":"canal86","cTuesday_67":"canal86","cTuesday_68":"canal86","cTuesday_69":"canal86","cTuesday_70":"canal86","cTuesday_71":"canal86","cTuesday_72":"canal86","cTuesday_73":"canal86","cTuesday_74":"canal86","cTuesday_75":"canal86","cTuesday_76":"canal86","cTuesday_77":"canal86","cTuesday_78":"canal86","late_17":"wrist86","late_18":"wrist86","cCandy_38":"broom86","cCandy_39":"broom86","yFilm_16":"curtainHand86","yFilm_17":"curtainHand86","yFilm_18":"curtainHand86","yFilm_23":"listener86","yFilm_24":"listener86","yWedding_38":"afterDinner86","yWedding_39":"afterDinner86","yWedding_40":"afterDinner86","yWedding_41":"afterDinner86","yWedding_42":"afterDinner86","yWedding_43":"afterDinner86","yWedding_44":"afterDinner86","yWedding_45":"lapelMic86","yWedding_46":"lapelMic86","yWedding_47":"lapelSmile86","yWedding_48":"lapelSmile86","yWedding_49":"lapelSmile86","ySecond_15":"lapelBowl86","ySecond_16":"lapelBowl86","ySecond_17":"listener86","ySecond_18":"listener86","ySecond_19":"lapelHand86","yLast_43":"numbers","yLast_44":"numbers","yLast_45":"numbers","yLast_46":"numbers","yFilm_38":"pencil86","yFilm_39":"desks86","yFilm_40":"desks86","yFilm_41":"desks86","yFilm_42":"wheel86","yFilm_43":"wheel86","eNo_195":"voice86","eNo_196":"voice86","eNo_197":"voice86","eNo_198":"voice86","eNo_199":"voice86","eWake_48":"stunned86","eWake_49":"stunned86","eWake_50":"stunned86","eWake_51":"stunned86","eWake_54":"silence86","eWake_55":"silence86","eDrop_18":"heels86","eDrop_20":"threshold86","eDrop_21":"threshold86","eDrop_22":"threshold86","eClock_7":"withdraw86","eClock_8":"withdraw86","eClock_9":"guard86","eClock_10":"guard86","oBox_67":"fridge86","oBox_68":"fridge86","oTable_2":"restMic86","oBox_78":"typebox86","oBox_79":"typebox86","oBox_80":"typebox86","yCut_17":"riverShower86","yCut_18":"riverShower86","yCut_19":"riverShower86","yCut_20":"riverShower86","yCut_21":"riverShower86","yCut_22":"porchLamp86","yCut_23":"porchLamp86","eYes_60":"acrossLight86","eNo_93":"napkin86","eSeen_37":"courtyard86","eSeen_38":"courtyard86","eSeen_39":"courtyard86","eSeen_40":"onePane86","eSeen_41":"onePane86","eSeen_42":"onePane86","eSeen_43":"onePane86","eSeen_44":"onePane86","eRed_55":"listen86","eEyes_60":"drawback86","eEyes_61":"handOff86","eEyes_62":"handOff86","eEyes_63":"handOff86","eEyes_98":"ring86","eEyes_99":"ring86","eEyes_102":"awakeFace86","eEyes_108":"awakeFace86","eEyes_109":"awakeFace86","eEyes_110":"awakeFace86","eEyes_111":"awakeFace86","eEyes_112":"awakeFace86","eEyes_113":"ring86","yStay_47":"tornnote86","yStay_49":"callher86","yStay_80":"whitehandle86","eWake_2":"basketball86","eWake_3":"glassCrane86","eWake_4":"glassCrane86","eWake_85":"keyIn86","ySpot":"sidecans86","ySpot_2":"beforeFan86","ySpot_3":"beforeFan86","ySpot_4":"recordControl86","yLaugh":"recordControl86","ySummer_40":"busShelter86","ySummer_41":"busShelter86","ySummer_43":"onWetStreet86","ySummer_44":"onWetStreet86","ySummer_45":"onWetStreet86","caught_49":"sleeve86","caught_50":"notThere86","caught_99":"seam86","caught_100":"seam86","caught_101":"seam86","caught_37":"emptyPillow86","caught_38":"emptyPillow86","blind_54":"knot86","blind_55":"knot86","eNight_73":"heardAtNight86","eNight_74":"heardAtNight86","eDrop_8":"pull86","caught_51":"heardAtNight86","caught_52":"paperlight86","caught_53":"narrowLight86","yFound_6":"levelphone86","yFound_7":"levelphone86","yFound_8":"levelphone86","eWake_59":"lobbywindow86","eWake_63":"lobbywindow86","eWake_68":"upstairs86","ySummer_35":"postbox86","ySummer_36":"bluebird86","ySummer_37":"bluebird86","ySummer_38":"flyseal86","ySummer_39":"flynote86","yYard_48":"voice86_48","yYard_49":"voice86_49","yYard_50":"voice86_50","yYard_51":"voice86_51","yYard_52":"voice86_52","yYard_53":"voice86_53","yYard_54":"voice86_54","yYard_55":"voice86_55","yYard_56":"voice86_56","yYard_57":"voice86_57","yYard_58":"voice86_58","yYard_89":"voice86_89","yYard_100":"voice86_100","yYard_101":"voice86_101","yYard_102":"voice86_102","eSheet_16":"print86Full","eSheet_17":"print86Ink","eSheet_18":"print86Look","eSheet_19":"print86Look","eSheet_37":"print86Full","caught_11":"redial86Unlock","caught_12":"redial86Log","caught_13":"redial86Log","caught_14":"redial86Log","caught_15":"redial86Ring","caught_16":"redial86Lost","caught_17":"redial86Lost","caught_18":"redial86Ring","caught_19":"redial86Lost"},shotLabels={"oLie_95":"陈舟发来的截图 · 校庆当天","oLie_96":"陈舟发来的截图 · 校庆当天","oLie_97":"陈舟发来的截图 · 校庆当天","oLie_98":"陈舟发来的截图 · 校庆当天","oLie_99":"江天回忆 · 校庆那晚","oLie_100":"江天回忆 · 校庆那晚","oLie_101":"江天回忆 · 校庆那晚","oLie_102":"江天回忆 · 校庆那晚","oLie_103":"江天回忆 · 高三","oLie_104":"江天回忆 · 高三","oLie_105":"江天回忆 · 高三","yYes_52":"欧艺茗 · 她听见的练习","yYes_53":"欧艺茗 · 她听见的练习","yYes_54":"欧艺茗 · 她听见的练习","yFirst":"欧艺茗 · 第一段录像《近况》","yFirst_2":"欧艺茗 · 第一段录像《近况》","yFirst_3":"欧艺茗 · 第一段录像《近况》","yFirst_4":"欧艺茗 · 第一段录像《近况》","yFirst_5":"欧艺茗 · 第一段录像《近况》","yFirst_6":"欧艺茗 · 第一段录像《近况》","yFirst_7":"欧艺茗 · 第一段录像《近况》","yFirst_8":"欧艺茗 · 第一段录像《近况》","yFirst_9":"欧艺茗 · 第一段录像《近况》","yFirst_10":"欧艺茗 · 第一段录像《近况》","yFirst_11":"欧艺茗 · 第一段录像《近况》","yFilmEgg":"欧艺茗 · 第一段录像《近况》","yFilmEgg_2":"欧艺茗 · 第一段录像《近况》","yFilmEgg_3":"欧艺茗 · 第一段录像《近况》","yFilmYolk":"欧艺茗 · 第一段录像《近况》","yFilmYolk_2":"欧艺茗 · 第一段录像《近况》","yFilm":"欧艺茗 · 第一段录像《近况》","yFilm_2":"欧艺茗 · 第一段录像《近况》","yFilm_3":"欧艺茗 · 第一段录像《近况》","yFilm_4":"欧艺茗 · 第一段录像《近况》","yFilm_5":"欧艺茗 · 第一段录像《近况》","yFilm_6":"欧艺茗 · 第一段录像《近况》","yFilm_7":"欧艺茗 · 第一段录像《近况》","yFilm_8":"欧艺茗 · 第一段录像《近况》","yFilm_9":"欧艺茗 · 第一段录像《近况》","yFilm_10":"欧艺茗 · 第一段录像《近况》","yFilm_11":"欧艺茗 · 第一段录像《近况》","yFilm_12":"欧艺茗 · 第一段录像《近况》","yFilm_13":"欧艺茗 · 第一段录像《近况》","yFilm_14":"欧艺茗 · 第一段录像《近况》","yFilm_15":"欧艺茗 · 第一段录像《近况》","yFilm_16":"欧艺茗 · 第一段录像《近况》","yFilm_17":"欧艺茗 · 第一段录像《近况》","yFilm_18":"欧艺茗 · 第一段录像《近况》","yFilm_19":"欧艺茗 · 第一段录像《近况》","yFilm_20":"欧艺茗 · 第一段录像《近况》","yFilm_21":"欧艺茗 · 第一段录像《近况》","yFilm_22":"欧艺茗 · 第一段录像《近况》","yFilm_23":"欧艺茗 · 第一段录像《近况》","yFilm_24":"欧艺茗 · 第一段录像《近况》","yFilm_25":"欧艺茗 · 第一段录像《近况》","yFilm_26":"欧艺茗 · 第一段录像《近况》","yFilm_27":"欧艺茗 · 第一段录像《近况》","yFilm_28":"欧艺茗 · 第一段录像《近况》","yFilm_29":"欧艺茗 · 第一段录像《近况》","yFilm_30":"欧艺茗 · 第一段录像《近况》","yFilm_31":"欧艺茗 · 第一段录像《近况》","yFilm_32":"欧艺茗 · 第一段录像《近况》","yFilm_33":"欧艺茗 · 第一段录像《近况》","yFilm_34":"欧艺茗 · 第一段录像《近况》","yFilm_35":"欧艺茗 · 第一段录像《近况》","yFilm_36":"欧艺茗 · 第一段录像《近况》","yFilm_37":"欧艺茗 · 第一段录像《近况》","yFilm_38":"欧艺茗 · 第一段录像《近况》","yFilm_39":"欧艺茗 · 第一段录像《近况》","yFilm_40":"欧艺茗 · 第一段录像《近况》","yFilm_41":"欧艺茗 · 第一段录像《近况》","yFilm_42":"欧艺茗 · 第一段录像《近况》","yFilm_43":"欧艺茗 · 第一段录像《近况》","yFilm_44":"欧艺茗 · 第一段录像《近况》","yFilm_45":"欧艺茗 · 第一段录像《近况》","yFilm_46":"欧艺茗 · 第一段录像《近况》","yEye_77":"杨晓曦 · 电脑里的录像","yEye_78":"杨晓曦 · 电脑里的录像","yEye_79":"杨晓曦 · 电脑里的录像","yEye_80":"杨晓曦 · 电脑里的录像","yEye_81":"杨晓曦 · 电脑里的录像","yEye_82":"杨晓曦 · 电脑里的录像","yEye_83":"杨晓曦 · 楼梯口的回忆","yEye_84":"杨晓曦 · 电脑里的录像","yEye_85":"杨晓曦 · 电脑里的录像","yEye_86":"杨晓曦 · 电脑里的录像","yEye_87":"杨晓曦 · 电脑里的录像","yEye_88":"杨晓曦 · 寄出去的版本","yEye_89":"杨晓曦 · 寄出去的版本","yEye_90":"杨晓曦 · 寄出去的版本","yEye_91":"杨晓曦 · 寄出去的版本","yEye_92":"杨晓曦 · 寄出去的版本","yEye_93":"杨晓曦 · 寄出去的版本","yEye_94":"杨晓曦 · 寄出去的版本","yEye_95":"杨晓曦 · 寄出去的版本","yEye_96":"杨晓曦 · 第一次托人送录像","yEye_97":"杨晓曦 · 第一次托人送录像","yEye_98":"杨晓曦 · 第一次托人送录像","yEye_99":"杨晓曦 · 第一次托人送录像","yEye_100":"杨晓曦 · 第一次托人送录像","yEye_101":"杨晓曦 · 第一次托人送录像","yEye_102":"杨晓曦 · 第一次托人送录像","yEye_103":"杨晓曦 · 第一次托人送录像","yEye_104":"杨晓曦 · 第一次托人送录像","yEye_105":"杨晓曦 · 第一次托人送录像","yEye_106":"杨晓曦 · 第一次托人送录像","yEye_107":"杨晓曦 · 第一次托人送录像","yEye_108":"杨晓曦 · 第一次托人送录像","yEye_109":"杨晓曦 · 第一次托人送录像","yEye_110":"杨晓曦 · 第一次托人送录像","yEye_111":"杨晓曦 · 第一次托人送录像","yEye_112":"杨晓曦 · 第一次托人送录像","yEye_113":"杨晓曦 · 第一次托人送录像","yEye_114":"杨晓曦 · 第一次托人送录像","yLast":"欧艺茗 · 收到的录像","yLast_2":"欧艺茗 · 收到的录像","yLast_3":"欧艺茗 · 收到的录像","yLast_4":"欧艺茗 · 收到的录像","yLast_5":"欧艺茗 · 收到的录像","yLast_6":"欧艺茗 · 收到的录像","yLast_7":"欧艺茗 · 收到的录像","yLast_8":"欧艺茗 · 收到的录像","yLast_9":"欧艺茗 · 收到的录像","yLast_10":"欧艺茗 · 收到的录像","yLast_11":"欧艺茗 · 收到的录像","yLast_12":"欧艺茗 · 收到的录像","yLast_13":"欧艺茗 · 收到的录像","yLast_14":"欧艺茗 · 收到的录像","yLast_15":"欧艺茗 · 收到的录像","yLast_16":"欧艺茗 · 收到的录像","yLast_17":"欧艺茗 · 收到的录像","yLast_18":"欧艺茗 · 收到的录像","yLast_19":"欧艺茗 · 收到的录像","yLast_20":"欧艺茗 · 收到的录像","yLast_21":"欧艺茗 · 收到的录像","yLast_22":"欧艺茗 · 收到的录像","yLast_23":"欧艺茗 · 收到的录像","yLast_24":"欧艺茗 · 收到的录像","yLast_25":"欧艺茗 · 收到的录像","yLast_26":"欧艺茗 · 收到的录像","yLast_27":"欧艺茗 · 收到的录像","yLast_28":"欧艺茗 · 收到的录像","yLast_29":"欧艺茗 · 收到的录像","yLast_30":"欧艺茗 · 收到的录像","yLast_31":"欧艺茗 · 收到的录像","yLast_32":"欧艺茗 · 收到的录像","yLast_33":"欧艺茗 · 收到的录像","yLast_34":"欧艺茗 · 收到的录像","yLast_35":"欧艺茗 · 九分半","yLast_36":"欧艺茗 · 九分半","yLast_37":"欧艺茗 · 九分半","yLast_38":"欧艺茗 · 九分半","yLast_39":"欧艺茗 · 九分半","yLast_40":"欧艺茗 · 九分半","yLast_41":"欧艺茗 · 九分半","yLast_42":"欧艺茗 · 九分半","yLast_43":"欧艺茗 · 九分半","yLast_44":"欧艺茗 · 九分半","yLast_45":"欧艺茗 · 九分半","yLast_46":"欧艺茗 · 九分半","yLast_47":"欧艺茗 · 九分半","yLast_48":"杨晓曦 · 手机里的原片","yLast_49":"杨晓曦 · 手机里的原片","yLast_50":"杨晓曦 · 手机里的原片","yLast_51":"杨晓曦 · 手机里的原片","yLast_52":"杨晓曦 · 手机里的原片","yLast_53":"杨晓曦 · 手机里的原片","yLast_54":"杨晓曦 · 手机里的原片","yLast_55":"杨晓曦 · 手机里的原片","yLast_56":"杨晓曦 · 手机里的原片","yLast_57":"杨晓曦 · 手机里的原片","yLast_58":"杨晓曦 · 寄出去的版本","yLast_59":"杨晓曦 · 寄出去的版本","yLast_60":"杨晓曦 · 寄出去的版本","yLast_61":"杨晓曦 · 寄出去的版本","yLast_62":"杨晓曦 · 寄出去的版本","yLast_63":"杨晓曦 · 寄出去的版本","yLast_64":"杨晓曦 · 寄出去的版本","yLast_65":"杨晓曦 · 寄出去的版本","yLast_66":"杨晓曦 · 留下的原片","yLast_67":"杨晓曦 · 留下的原片","yCut":"杨晓曦 · 明天再寄","yCut_2":"杨晓曦 · 那封信","yCut_3":"杨晓曦 · 那封信","yCut_4":"杨晓曦 · 那封信","yCut_5":"杨晓曦 · 那封信","yCut_6":"杨晓曦 · 那封信","yCut_7":"杨晓曦 · 那封信","yCut_8":"杨晓曦 · 那封信","yCut_9":"杨晓曦 · 那封信","yCut_10":"杨晓曦 · 那封信","yCut_11":"杨晓曦 · 那封信","yCut_12":"杨晓曦 · 那封信","yCut_13":"杨晓曦 · 那封信","yCut_14":"杨晓曦 · 那封信","yCut_15":"杨晓曦 · 那封信","yCut_16":"杨晓曦 · 那封信","yCut_17":"杨晓曦 · 等回信的星期天","yCut_18":"杨晓曦 · 等回信的星期天","yCut_19":"杨晓曦 · 等回信的星期天","yCut_20":"杨晓曦 · 等回信的星期天","yCut_21":"杨晓曦 · 等回信的星期天","yCut_22":"杨晓曦 · 等回信的星期天","yCut_23":"杨晓曦 · 等回信的星期天","yCut_24":"杨晓曦 · 等回信的星期天","yCut_25":"杨晓曦 · 等回信的星期天","yCut_26":"杨晓曦 · 等回信的星期天","yCut_27":"杨晓曦 · 等回信的星期天","yCut_28":"杨晓曦 · 等回信的星期天","yWait":"杨晓曦 · 回想剪录像那晚","yWait_2":"杨晓曦 · 回想剪录像那晚","yWait_3":"杨晓曦 · 回想剪录像那晚","yWait_4":"杨晓曦 · 回想剪录像那晚","yWait_5":"杨晓曦 · 回想剪录像那晚","yWait_6":"杨晓曦 · 回想剪录像那晚","yWait_7":"杨晓曦 · 回想剪录像那晚","yWait_8":"杨晓曦 · 回想剪录像那晚","yWait_9":"杨晓曦 · 回想剪录像那晚","yWait_10":"杨晓曦 · 回想剪录像那晚","yWait_11":"杨晓曦 · 回想剪录像那晚","yWait_12":"杨晓曦 · 回想剪录像那晚","yWait_13":"杨晓曦 · 回想剪录像那晚","yWait_14":"杨晓曦 · 交出录像那天","yWait_15":"杨晓曦 · 交出录像那天","yWait_16":"杨晓曦 · 交出录像那天","yWait_17":"杨晓曦 · 交出录像那天","yWait_18":"杨晓曦 · 交出录像那天","yWait_19":"杨晓曦 · 交出录像那天","yWait_20":"杨晓曦 · 交出录像那天","yWait_21":"杨晓曦 · 交出录像那天","yWait_22":"杨晓曦 · 交出录像那天","yWait_23":"杨晓曦 · 交出录像那天","yPortrait_13":"江天 · 拍完全家福那天晚上","yPortrait_14":"江天 · 拍完全家福那天晚上","yPortrait_15":"江天 · 拍完全家福那天晚上","yPortrait_16":"江天 · 拍完全家福那天晚上","yPortrait_17":"江天 · 拍完全家福那天晚上","yPortrait_18":"江天 · 拍完全家福那天晚上","yPortrait_19":"江天 · 拍完全家福那天晚上","yPortrait_20":"江天 · 拍完全家福那天晚上","yPortrait_21":"江天 · 拍完全家福那天晚上","yPortrait_22":"江天 · 拍完全家福那天晚上","yPortrait_23":"江天 · 拍完全家福那天晚上","yPortrait_24":"江天 · 拍完全家福那天晚上","yPortrait_25":"江天 · 拍完全家福那天晚上","yPortrait_26":"江天 · 拍完全家福那天晚上","yPortrait_27":"江天 · 拍完全家福那天晚上","yPortrait_28":"江天 · 拍完全家福那天晚上","yPortrait_29":"江天 · 拍完全家福那天晚上","yPortrait_30":"江天 · 拍完全家福那天晚上","eSeen_30":"欧艺茗 · 未发送","caught_23":"江天 · 巷口的回忆","caught_24":"江天 · 巷口的回忆","caught_25":"江天 · 巷口的回忆","caught_26":"江天 · 巷口的回忆","caught_27":"江天 · 巷口的回忆","caught_39":"欧艺茗 · 最后一个星期天与那一夜","caught_40":"欧艺茗 · 最后一个星期天与那一夜","caught_41":"欧艺茗 · 最后一个星期天与那一夜","caught_42":"欧艺茗 · 最后一个星期天与那一夜","caught_43":"欧艺茗 · 最后一个星期天与那一夜","caught_44":"欧艺茗 · 最后一个星期天与那一夜","caught_45":"欧艺茗 · 最后一个星期天与那一夜","caught_46":"欧艺茗 · 最后一个星期天与那一夜","caught_47":"欧艺茗 · 最后一个星期天与那一夜","caught_48":"欧艺茗 · 巷子里","caught_49":"欧艺茗 · 巷子里","caught_50":"欧艺茗 · 巷子里","eClock_40":"江天 · 想象中的那两分钟","eClock_41":"江天 · 想象中的那两分钟","eClock_42":"江天 · 想象中的那两分钟","eClock_43":"江天 · 想象中的那两分钟","eClock_44":"江天 · 想象中的那两分钟","eClock_45":"江天 · 想象中的那两分钟","yEye_115":"杨晓曦 · 《近况》送去以后","yEye_116":"杨晓曦 · 《近况》送去以后","yEye_117":"杨晓曦 · 《近况》送去以后","yEye_118":"杨晓曦 · 《近况》送去以后","yEye_119":"杨晓曦 · 《近况》送去以后","yEye_120":"杨晓曦 · 《近况》送去以后","yEye_121":"杨晓曦 · 《近况》送去以后","yEye_122":"杨晓曦 · 《近况》送去以后","yEye_123":"杨晓曦 · 《近况》送去以后","yEye_124":"杨晓曦 · 《近况》送去以后","yEye_125":"杨晓曦 · 《近况》送去以后","yEye_126":"杨晓曦 · 《近况》送去以后","yEye_127":"杨晓曦 · 《近况》送去以后","yEye_128":"杨晓曦 · 《近况》送去以后","yEye_129":"杨晓曦 · 《近况》送去以后","yEye_130":"杨晓曦 · 《近况》送去以后","yEye_131":"杨晓曦 · 《近况》送去以后","yEye_132":"杨晓曦 · 《近况》送去以后","yEye_133":"杨晓曦 · 《近况》送去以后","yEye_134":"杨晓曦 · 《近况》送去以后","yEye_135":"杨晓曦 · 《近况》送去以后","yEye_136":"杨晓曦 · 《近况》送去以后","yEye_137":"杨晓曦 · 《近况》送去以后","yEye_138":"杨晓曦 · 《近况》送去以后","yEye_139":"杨晓曦 · 《近况》送去以后","yEye_140":"杨晓曦 · 《近况》送去以后","yEye_141":"杨晓曦 · 《近况》送去以后","yEye_142":"杨晓曦 · 《近况》送去以后","yEye_143":"杨晓曦 · 《近况》送去以后","yEye_144":"杨晓曦 · 《近况》送去以后","yEye_145":"杨晓曦 · 《近况》送去以后","yEye_146":"杨晓曦 · 《近况》送去以后","yEye_147":"杨晓曦 · 《近况》送去以后","yEye_148":"杨晓曦 · 《近况》送去以后","yEye_149":"杨晓曦 · 《近况》送去以后","yEye_150":"杨晓曦 · 《近况》送去以后","yEye_151":"杨晓曦 · 《近况》送去以后","yEye_152":"杨晓曦 · 《近况》送去以后","yEye_153":"杨晓曦 · 《近况》送去以后","yEye_154":"杨晓曦 · 《近况》送去以后","yEye_155":"杨晓曦 · 《近况》送去以后","yEye_156":"杨晓曦 · 《近况》送去以后","yEye_157":"杨晓曦 · 《近况》送去以后","yEye_158":"杨晓曦 · 《近况》送去以后","yEye_159":"杨晓曦 · 《近况》送去以后","yEye_160":"杨晓曦 · 《近况》送去以后","yEye_161":"杨晓曦 · 《近况》送去以后","yEye_162":"杨晓曦 · 《近况》送去以后","yEye_163":"杨晓曦 · 《近况》送去以后","yEye_164":"杨晓曦 · 《近况》送去以后","yEye_165":"杨晓曦 · 《近况》送去以后","yWedding_89":"杨晓曦 · 新婚之夜","yWedding_90":"杨晓曦 · 新婚之夜","yWedding_91":"杨晓曦 · 新婚之夜","yWedding_92":"杨晓曦 · 新婚之夜","yWedding_93":"杨晓曦 · 新婚之夜","yWedding_94":"杨晓曦 · 新婚之夜","yWedding_95":"杨晓曦 · 新婚之夜","yWedding_96":"杨晓曦 · 新婚之夜","yWedding_97":"杨晓曦 · 新婚之夜","yWedding_98":"杨晓曦 · 新婚之夜","yWedding_99":"杨晓曦 · 新婚之夜","yWedding_100":"杨晓曦 · 新婚之夜","yWedding_101":"杨晓曦 · 新婚之夜","yWedding_102":"杨晓曦 · 新婚之夜","yWedding_103":"杨晓曦 · 新婚之夜","yWedding_104":"杨晓曦 · 新婚之夜","yWedding_105":"杨晓曦 · 新婚之夜","yWedding_106":"杨晓曦 · 新婚之夜","yWedding_107":"杨晓曦 · 新婚之夜","yWedding_108":"杨晓曦 · 新婚之夜","yWedding_109":"杨晓曦 · 新婚之夜","yWedding_110":"杨晓曦 · 新婚之夜","yWedding_111":"杨晓曦 · 新婚之夜","yWedding_112":"杨晓曦 · 新婚之夜","yWedding_113":"杨晓曦 · 新婚之夜","yWedding_114":"杨晓曦 · 新婚之夜","yWedding_115":"杨晓曦 · 新婚之夜","yWedding_152":"江天 · 婚后第一个春天","yWedding_153":"江天 · 婚后第一个春天","yWedding_154":"江天 · 婚后第一个春天","yWedding_155":"江天 · 婚后第一个春天","yWedding_156":"江天 · 婚后第一个春天","yWedding_157":"江天 · 婚后第一个春天","yWedding_158":"江天 · 婚后第一个春天","yWedding_159":"江天 · 婚后第一个春天","yWedding_160":"杨晓曦 · 第三份孕检报告","yWedding_161":"杨晓曦 · 第三份孕检报告","yWedding_162":"杨晓曦 · 第三份孕检报告","yWedding_163":"杨晓曦 · 第三份孕检报告","yWedding_164":"杨晓曦 · 第三份孕检报告","yWedding_165":"杨晓曦 · 第三份孕检报告","yWedding_166":"杨晓曦 · 第三份孕检报告","yWedding_167":"杨晓曦 · 第三份孕检报告","yWedding_168":"杨晓曦 · 第三份孕检报告","yWedding_169":"杨晓曦 · 第三份孕检报告","yWedding_170":"杨晓曦 · 第三份孕检报告","yWedding_171":"杨晓曦 · 第三份孕检报告","yWedding_172":"杨晓曦 · 第三份孕检报告","yWedding_173":"杨晓曦 · 第三份孕检报告","eNo_25":"回去的车","eNo_26":"回去的车","eNo_27":"回去的车","eNo_28":"回去的车","eNo_29":"回去的车","eNo_30":"回去的车","eNo_31":"回去的车","eNo_32":"回去的车","eNo_33":"回去的车","eNo_34":"回去的车","eNo_35":"回去的车","eNo_36":"回去的车","eNo_37":"回去的车","eNo_38":"回去的车","eNo_39":"回去的车","eNo_40":"回去的车","eNo_41":"旧车站 · 路口","eNo_42":"旧车站 · 路口","eNo_43":"旧车站 · 路口","eNo_44":"旧车站 · 路口","eNo_45":"旧车站 · 路口","eNo_46":"旧车站 · 路口","eNo_47":"旧车站 · 路口","eNo_48":"老公寓 · 门口","eNo_49":"老公寓 · 门口","eNo_50":"老公寓 · 门口","eNo_51":"老公寓 · 门口","eNo_52":"老公寓 · 门口","eNo_53":"老公寓 · 门口","eNo_54":"老公寓 · 门口","eNo_55":"老公寓 · 门口","eNo_56":"老公寓 · 门口","eNo_57":"老公寓 · 门口","eNo_58":"老公寓 · 门口","eNo_59":"老公寓 · 门口","eNo_60":"老公寓 · 门口","eNo_61":"老公寓 · 卧室","eNo_62":"老公寓 · 卧室","eNo_63":"老公寓 · 卧室","eNo_64":"老公寓 · 卧室","eNo_65":"老公寓 · 卧室","eNo_66":"老公寓 · 卧室","eNo_67":"老公寓 · 卧室","eNo_68":"老公寓 · 卧室","eNo_69":"老公寓 · 卧室","eNo_70":"老公寓 · 卧室","eNo_71":"老公寓 · 卧室","eNo_72":"老公寓 · 卧室","eNo_73":"老公寓 · 卧室","eNo_74":"老公寓 · 卧室","eNo_75":"老公寓 · 卧室","eNo_76":"老公寓 · 卧室","eNo_77":"老公寓 · 卧室","eNo_78":"老公寓 · 卧室","eNo_79":"老公寓 · 卧室","eNo_80":"老公寓 · 卧室","eNo_81":"老公寓 · 卧室","eNo_82":"老公寓 · 卧室","eNo_83":"老公寓 · 卧室","eNo_84":"老公寓 · 卧室","eNo_85":"老公寓 · 卧室","eNo_86":"老公寓 · 卧室","eNo_87":"老公寓 · 卧室","eNo_88":"老公寓 · 卧室","eNo_89":"老公寓 · 卧室","eNo_90":"老公寓 · 卧室","eNo_91":"老公寓 · 卧室","eNo_92":"老公寓 · 卧室","eNo_93":"老公寓 · 卧室","eNo_94":"老公寓 · 卧室","eNo_95":"老公寓 · 卧室","eNo_96":"老公寓 · 卧室","eNo_97":"老公寓 · 卧室","eNo_98":"老公寓 · 卧室","eNo_99":"老公寓 · 卧室","eNo_100":"老公寓 · 卧室","eNo_101":"老公寓 · 卧室","eNo_102":"老公寓 · 卧室","eNo_103":"老公寓 · 卧室","eNo_104":"老公寓 · 卧室","eNo_105":"老公寓 · 卧室","eNo_106":"老公寓 · 卧室","eNo_107":"老公寓 · 夜里","eNo_108":"老公寓 · 夜里","eNo_109":"老公寓 · 夜里","eNo_110":"老公寓 · 夜里","eNo_111":"老公寓 · 夜里","eNo_112":"老公寓 · 夜里","eNo_113":"老公寓 · 夜里","eNo_114":"老公寓 · 夜里","eNo_115":"老公寓 · 夜里","eNo_116":"老公寓 · 夜里","eNo_117":"老公寓 · 夜里","eNo_118":"老公寓 · 夜里","eNo_119":"老公寓 · 夜里","eNo_120":"老公寓 · 夜里","eNo_121":"老公寓 · 夜里","eNo_122":"老公寓 · 夜里","eNo_123":"老公寓 · 夜里","eNo_124":"老公寓 · 夜里","eNo_125":"老公寓 · 夜里","eNo_126":"老公寓 · 夜里","eNo_127":"老公寓 · 夜里","eNo_128":"老公寓 · 夜里","eNo_129":"老公寓 · 夜里","eNo_130":"老公寓 · 夜里","eNo_131":"老公寓 · 夜里","eNo_132":"老公寓 · 夜里","eNo_133":"老公寓 · 夜里","eNo_134":"老公寓 · 夜里","eNo_135":"老公寓 · 夜里","eNo_136":"老公寓 · 夜里","eNo_137":"老公寓 · 夜里","eNo_138":"老公寓 · 夜里","eNo_139":"老公寓 · 夜里","eNo_140":"老公寓 · 夜里","eNo_141":"老公寓 · 夜里","eNo_142":"老公寓 · 夜里","eNo_143":"老公寓 · 夜里","eNo_144":"老公寓 · 夜里","eNo_145":"老公寓 · 夜里","eNo_146":"老公寓 · 夜里","eNo_147":"老公寓 · 夜里","eNo_148":"老公寓 · 夜里","eNo_149":"老公寓 · 夜里","eNo_150":"老公寓 · 夜里","eNo_151":"老公寓 · 夜里","eNo_152":"老公寓 · 夜里","eNo_153":"老公寓 · 夜里","eNo_154":"老公寓 · 夜里","eNo_155":"老公寓 · 天亮了","eNo_156":"老公寓 · 天亮了","eNo_157":"老公寓 · 天亮了","eNo_158":"老公寓 · 天亮了","eNo_159":"老公寓 · 天亮了","eNo_160":"老公寓 · 天亮了","eNo_161":"老公寓 · 天亮了","eNo_162":"老公寓 · 天亮了","eNo_163":"老公寓 · 天亮了","eNo_164":"老公寓 · 天亮了","eNo_165":"老公寓 · 天亮了","eNo_166":"老公寓 · 天亮了","eNo_167":"老公寓 · 天亮了","eNo_168":"老公寓 · 天亮了","eNo_169":"老公寓 · 天亮了","eNo_170":"老公寓 · 天亮了","eNo_171":"老公寓 · 天亮了","eNo_172":"江天 · 小学时的作业本","eNo_173":"江天 · 小学时的作业本","eNo_174":"江天 · 小学时的作业本","eNo_175":"老公寓 · 早上","eNo_176":"老公寓 · 早上","eNo_177":"老公寓 · 早上","eNo_178":"老公寓 · 早上","eNo_179":"老公寓 · 早上","eNo_180":"老公寓 · 早上","eNo_181":"老公寓 · 早上","eNo_182":"老公寓 · 早上","eNo_183":"老公寓 · 早上","eNo_184":"老公寓 · 早上","eNo_185":"老公寓 · 早上","eNo_186":"老公寓 · 早上","eNo_187":"老公寓 · 早上","eNo_188":"老公寓 · 早上","eNo_189":"老公寓 · 早上","eNo_190":"老公寓 · 早上","eNo_191":"老公寓 · 早上","eNo_192":"老公寓 · 早上","eNo_193":"老公寓 · 早上","eNo_194":"老公寓 · 早上","eNo_195":"老公寓 · 早上","eNo_196":"老公寓 · 早上","eNo_197":"老公寓 · 早上","eNo_198":"老公寓 · 早上","eNo_199":"老公寓 · 早上","eNo_200":"老公寓 · 早上","eNo_201":"老公寓 · 下午","eNo_202":"老公寓 · 下午","eNo_203":"老公寓 · 下午","eNo_204":"老公寓 · 下午","eNo_205":"老公寓 · 下午","eNo_206":"老公寓 · 下午","eNo_207":"老公寓 · 下午","eNo_208":"老公寓 · 下午","eNo_209":"老公寓 · 下午","eNo_210":"老公寓 · 下午","eNo_211":"下个星期六","eNo_212":"下个星期六","eNo_213":"下个星期六","eNo_214":"下个星期六","eNo_215":"下个星期六","eNo_216":"又一个星期六","eNo_217":"又一个星期六","eNo_218":"又一个星期六","eNo_219":"又一个星期六","eRed":"中午 · 小卖部","eRed_2":"中午 · 小卖部","eRed_3":"中午 · 小卖部","eRed_4":"午休以后 · 空着的座位","eRed_5":"午休以后 · 空着的座位","eRed_6":"午休以后 · 空着的座位","eRed_7":"午休以后 · 空着的座位","eRed_8":"午休以后 · 空着的座位","eRed_9":"午休以后 · 空着的座位","eRed_10":"午休以后 · 空着的座位","eRed_11":"午休以后 · 空着的座位","eRed_12":"午休以后 · 空着的座位","eRed_13":"午休以后 · 空着的座位","eRed_14":"午休以后 · 空着的座位","eWake_25":"欧艺茗 · 初三的运动会","eWake_26":"欧艺茗 · 初三的运动会","eWake_27":"欧艺茗 · 初三的运动会","eWake_28":"欧艺茗 · 初三的运动会","eWake_29":"欧艺茗 · 初三的运动会","eWake_30":"欧艺茗 · 窗台下","eWake_59":"昨天中午 · 旧楼一层","eWake_60":"昨天中午 · 旧楼一层","eWake_61":"昨天中午 · 旧楼一层","eWake_62":"昨天中午 · 旧楼一层","eWake_63":"昨天中午 · 旧楼一层","eWake_64":"欧艺茗 · 福利院的那一晚","eWake_65":"欧艺茗 · 福利院的那一晚","eWake_66":"欧艺茗 · 福利院的那一晚","eWake_67":"欧艺茗 · 福利院的那一晚","eWake_68":"昨天中午 · 旧楼一层","eWake_69":"昨天中午 · 旧楼一层","eWake_70":"昨天中午 · 旧楼一层","eEyes_6":"江天 · 五年前的旧车站","eEyes_7":"江天 · 五年前的旧车站","eEyes_8":"江天 · 五年前的旧车站","eEyes_9":"江天 · 五年前的旧车站","eEyes_10":"江天 · 五年前的旧车站","eEyes_11":"江天 · 五年前的旧车站","eEyes_12":"江天 · 五年前的旧车站","eEyes_13":"江天 · 醒来的地方","eEyes_14":"江天 · 醒来的地方","eNight":"旧车站 · 楼下的声音","eNight_2":"旧车站 · 楼下的声音","eNight_3":"旧车站 · 楼下的声音","eNight_4":"旧车站 · 楼下的声音","eNight_5":"旧车站 · 楼下的声音","eNight_6":"旧车站 · 楼下的声音","eNight_7":"旧车站 · 楼下的声音","eNight_8":"旧车站 · 楼下的声音","eNight_9":"旧车站 · 楼下的声音","eNight_10":"旧车站 · 楼下的声音","eNight_11":"旧车站 · 楼下的声音","eNight_12":"旧车站 · 楼下的声音","eNight_13":"旧车站 · 楼下的声音","eNight_14":"旧车站 · 楼下的声音","eNight_15":"旧车站 · 楼下的声音","eNight_16":"旧车站 · 楼下的声音","eNight_17":"旧车站 · 楼下的声音","eNight_18":"旧车站 · 楼下的声音","eNight_19":"旧车站 · 楼下的声音","eNight_20":"江天 · 初二那天","eNight_21":"江天 · 初二那天","eNight_22":"老公寓 · 敲门声","eNight_23":"老公寓 · 敲门声","eNight_24":"老公寓 · 敲门声","eNight_25":"老公寓 · 敲门声","eNight_26":"老公寓 · 敲门声","eNight_27":"老公寓 · 敲门声","eNight_28":"老公寓 · 敲门声","eNight_29":"老公寓 · 敲门声","eNight_30":"老公寓 · 门外的人","eNight_31":"老公寓 · 门外的人","eNight_32":"老公寓 · 门外的人","eNight_33":"老公寓 · 门外的人","eNight_34":"老公寓 · 门外的人","eNight_35":"老公寓 · 两条消息","eNight_36":"老公寓 · 两条消息","eNight_37":"老公寓 · 两条消息","eNight_38":"老公寓 · 两条消息","eNight_39":"老公寓 · 两条消息","eNight_40":"老公寓 · 两条消息","eNight_41":"老公寓 · 两条消息","eNight_42":"老公寓 · 两条消息","eNight_43":"老公寓 · 这两天","eNight_44":"老公寓 · 这两天","eNight_45":"老公寓 · 这两天","eNight_46":"老公寓 · 这两天","eNight_47":"老公寓 · 这两天","eNight_48":"老公寓 · 这两天","eNight_75":"入冬以后 · 楼道里","eNight_76":"入冬以后 · 楼道里","eNight_77":"入冬以后 · 楼道里","eNight_78":"入冬以后 · 楼道里","eNight_79":"入冬以后 · 楼道里","eNight_80":"入冬以后 · 楼道里","eNight_81":"入冬以后 · 楼道里","eNight_82":"入冬以后 · 楼道里","eNight_83":"入冬以后 · 楼道里","eNight_84":"入冬以后 · 楼道里","eNight_85":"入冬以后 · 楼道里","eNight_86":"入冬以后 · 楼道里","eNight_87":"入冬以后 · 楼道里","eNight_88":"入冬以后 · 楼道里","eNight_89":"入冬以后 · 楼道里","eNight_90":"入冬以后 · 楼道里","eNight_91":"入冬以后 · 楼道里","eNight_92":"入冬以后 · 楼道里","eNight_93":"入冬以后 · 楼道里","eNight_94":"入冬以后 · 楼道里","eNight_95":"入冬以后 · 那天夜里","eNight_96":"入冬以后 · 那天夜里","eNight_97":"入冬以后 · 那天夜里","eNight_98":"入冬以后 · 那天夜里","eNight_99":"入冬以后 · 那天夜里","eNight_100":"入冬以后 · 那天夜里","eNight_101":"入冬以后 · 那天夜里","eNight_102":"入冬以后 · 那天夜里","eNight_103":"入冬以后 · 那天夜里","eNight_104":"入冬以后 · 那天夜里","eNight_105":"入冬以后 · 那天夜里","eNight_106":"入冬以后 · 那天夜里","eDrop_9":"江天 · 旧车站的年初一","eDrop_10":"江天 · 旧车站的年初一","eDrop_11":"江天 · 旧车站的年初一","eDrop_12":"江天 · 旧车站的年初一","eDrop_13":"江天 · 旧车站的年初一","eDrop_14":"江天 · 旧车站的年初一","eDrop_15":"江天 · 旧车站的年初一","eDrop_16":"江天 · 旧车站的年初一","eDrop_17":"江天 · 旧车站的年初一","eDrop_18":"江天 · 旧车站的年初一","caught_20":"江天 · 巷口的回忆","caught_21":"江天 · 巷口的回忆","caught_22":"江天 · 巷口的回忆","caught_58":"第二天 · 电视新闻","caught_59":"第二天 · 电视新闻","caught_60":"第二天 · 电视新闻","caught_61":"第二天 · 电视新闻","caught_62":"第二天 · 电视新闻","caught_63":"第二天 · 电视新闻","caught_64":"第二天 · 电视新闻","caught_65":"第二天 · 电视新闻","caught_66":"第二天 · 电视新闻","caught_67":"第二天 · 电视新闻","caught_68":"第二天 · 电视新闻","caught_69":"第二天 · 电视新闻","caught_70":"第二天 · 电视新闻","caught_71":"第二天 · 电视新闻","caught_72":"第二天 · 电视新闻","caught_73":"第二天 · 电视新闻","caught_74":"第二天 · 电视新闻","caught_75":"第二天 · 电视新闻","caught_76":"第二天 · 电视新闻","caught_77":"那年秋天 · 门缝里的光","caught_78":"搬家以后","caught_79":"搬家以后","caught_80":"搬家以后","caught_81":"搬家以后","caught_82":"第二年六月 · 高考散场","caught_83":"第二年六月 · 高考散场","caught_84":"第二年六月 · 高考散场","caught_85":"第二年六月 · 高考散场","caught_86":"第二年六月 · 高考散场","caught_87":"第二年六月 · 高考散场","caught_88":"第二年六月 · 高考散场","caught_89":"第二年六月 · 高考散场","caught_90":"第二年六月 · 高考散场","caught_91":"第二年六月 · 高考散场","caught_92":"第二年六月 · 高考散场","caught_93":"第二年六月 · 高考散场","caught_94":"第三年 · 新衬衫","caught_95":"第三年 · 新衬衫","caught_96":"第三年 · 新衬衫","caught_97":"第三年 · 新衬衫","caught_98":"第三年 · 新衬衫","caught_99":"第三年 · 新衬衫","caught_100":"第三年 · 新衬衫","caught_101":"第三年 · 新衬衫","caught_102":"第五年 · 车站的消息","caught_103":"第五年 · 车站的消息","caught_104":"第五年 · 车站的消息","caught_105":"第五年 · 车站的消息","caught_106":"第五年 · 车站的消息","caught_107":"又过了两年","caught_108":"又过了两年","caught_109":"又过了两年"};
function paint(n){
 const {bg,actor,face}=n.scene;
 const leftWindow86=(bg==='shutter'||bg==='daydesk')&&/^eEyes_1(?:1[4-9]|20)$/.test(n.id);
 const frame=[bg,actor,face,leftWindow86,filmCues[n.id],bg==='oldalbum'?albumSubject(n):''].join(':');
 if(frame===prevFrame)return;prevFrame=frame;
 const host=$('canvas'),layer=elem('div','layer '+(face?'duo':actor?'solo':''));
 const uid=++serial;
 if(bg==='stationlane')layer.classList.add('stationLane86');
 if(['y7','o7'].includes(actor)&&!face)layer.classList.add('close');
 if(!actor&&!face&&artFocus[bg]){
  layer.classList.add('sceneArt');
  layer.style.setProperty('--artEnd',artFocus[bg]);
  if(roomFlip.has(bg))layer.classList.add('flipSide')
  if(bg==='bluevow'||bg==='warmthumb')layer.classList.add('keepsake')
 }
 if(actor==='y2')layer.classList.add('book');
 if(['sun','river','roof'].includes(bg))layer.classList.add('dusk');
 if(['rain','home','window','sealed','dressing','stormhall','wings','layover','nightward','nightlane','afterhours','noodles','spilled','mirror'].includes(bg))layer.classList.add('night');
 if(bg){const still=art(bg,'bg');if(leftWindow86){still.toggleAttribute('data-room-flip',true);layer.classList.add('flipSide')}layer.append(still);layer.style.setProperty('--still','url("'+mediaPath(bg)+'")')}
 else layer.style.background='#040810';
 [actor,face].forEach(k=>{if(k)layer.append(art(k,'actor'))});
 const imgs=Array.from(layer.children);
 Promise.all(imgs.map(im=>im.decode().catch(()=>{}))).then(()=>{
  if(uid!==serial)return;
   if(imgs.some(im=>!im.naturalWidth))prevFrame='';
  while(host.childElementCount>1)host.firstChild.remove();
  const old=host.lastChild;
  host.append(layer);decorate85(layer,n);
  if(old){if(old.classList.contains('redialScene86')||old.classList.contains('draft86Scene')||old.classList.contains('print86Scene')||old.classList.contains('audioTake86')||old.classList.contains('letterRain86')||isFast()||!opt.delay||layer.classList.contains('instant85'))old.remove();else setTimeout(()=>old.remove(),340)}
 });
}
function active(){return !tour&&s&&!$('novel').hidden&&$('end').hidden&&!$('panel').open&&!$('zoom').open}
// 只在标题检查能否接着读。本版有自动进度时，不暗中切到另一个版本。
// 这里只在内存还原，不导入存档，也不改变玩家的已读与收集。
function refreshResume86(){
 const button=$('resume'),present=stored('auto');
 const show=(caption,enabled,hint='')=>{
  button.disabled=!enabled;button.textContent=caption;button.title=hint;
 };
 if(present!==null){
  try{E.load(book,JSON.parse(present));return show('继续阅读',true)}
  catch{return show('进度需检查',false,'自动进度无法读取，可从读档页选择手动存档或导入备份。')}
 }
 for(const ed of editions){
  const line=oldGet('auto',ed.version);
  if(line?.fingerprint!==ed.fp||line.workId!==book.id||!line.state)continue;
  try{checkedOldSave(line,ed);return show('接续旧版',true)}
  catch{return show('旧档需检查',false,'这份自动进度无法接续，原档仍在。请从读档页查看其他存档。')}
 }
 show('继续阅读',false)
}
function menu(){
 jumpOrigin=null;cutSample();pause();stop();flush();s=null;atChoice=false;serial++;prevFrame='';destroyPaper();$('canvas').replaceChildren();hide('end',true);hide('novel',true);hide('cover',false);refreshResume86();song='line';rainy='pane';previousCue='';sound()
}
function jump(st,instant=false,keepJump=false){
 if(!keepJump)jumpOrigin=null;
 cutSample();close();pause();stop();s=st;atChoice=false;
 hide('cover',true);hide('end',true);hide('novel',false);hide('hud',false);render(instant)
}
function render(instant=false){
 pause();atChoice=false;hide('prompt',true);$('prompt').replaceChildren();const n=E.node(book,s);
 if(skip&&opt.seenOnly&&!memory.seen[lineKey(n)]){stop();toast('已到未读段落')}
 $('chapter').textContent=shotLabels[n.id]||n.chapter;
 viewLabel(n);
 $('advance').textContent='';
 document.querySelector('[data-do=prev]').disabled=!s.history.length;
 document.querySelector('[data-do=back]').disabled=!s.path.length;
 if(!skip||n.end)buttons();
 paint(n);score(n);
 if(sprites[n.scene.bg]&&!memory.pics[n.scene.bg]){memory.pics[n.scene.bg]=true;put('memory',memory)}
 put('auto',E.save(book,s));
 const chars=Array.from(n.text);let pos=0;$('speech').textContent='';$('speech').scrollTop=0;
 function tick(){
  const c=chars[pos++],speech=$('speech');speech.textContent+=c;speech.dataset.lineTail=chars.slice(pos).join('');
  if(pos>=chars.length)return finish();
  typing=setTimeout(tick,speakDelay(c,chars[pos]))
 }
 if(!opt.delay||skip||instant)finish();else tick();
}
function finish(){
 pause();const n=E.node(book,s);
 $('speech').textContent=n.text;memory.seen[lineKey(n)]=true;
 if(s.history.length%12===0)put('memory',memory);
 const opts=E.options(book,s);
 atChoice=!!(opts.length&&!opts[0].id.startsWith('auto'));
 $('advance').textContent=atChoice?'':n.end?'◇':'▾';
 if(atChoice){
  keepMark(n.id,n);stop();presentChoices(opts);
 }else if(n.end&&skip)stop();else schedule();
}
function schedule(){
 clearTimeout(timer);
 if(!active()||atChoice||typing||$('hud').hidden)return;
 if(auto||skip)timer=setTimeout(()=>{if(active()&&!atChoice)advance(true)},skip?fastDelay():opt.interval*100+E.node(book,s).text.length*59)
}
function pick(id){if(!active()||!atChoice)return;jumpOrigin=null;stop();memory.chosen??={};memory.chosen[s.nodeId+'.'+id]=true;put('memory',memory);s=E.choose(book,s,id);render()}
function advance(byTimer=false,instant=false){
 if(!active())return;
 if($('hud').hidden){hide('hud',false);return}
 if(!byTimer&&(skip||auto)){stop();return}
 if(!byTimer)stop();
 if(typing)return finish();
 if(atChoice)return;
 const n=E.node(book,s);
 if(n.end){jumpOrigin=null;ending(n);return}
 const opts=E.options(book,s);
 s=opts.length?E.choose(book,s,opts[0].id):E.next(book,s);render(instant)
}
function ending(n){
 pause();stop();const data=ends[n.id];memory.ends[n.id]=true;keepMark(n.id,n);flush();
 hide('hud',true);hide('end',false);
 $('eno').textContent=destinations[n.id].tier+'   /   '+pad(Object.keys(ends).indexOf(n.id)+1);
 $('etype').replaceChildren(endingTag(n.id));$('ename').textContent=data.title;const last04=n.id.startsWith('yPortrait');$('end').classList.toggle('black85',last04);$('equote').textContent=last04?'':data.quote;
}
function back(){
 if(!s||!s.path.length){toast('前面还没有做过选择');return}
 jump(E.back(book,s),true)
}
function restore(r){try{const st=E.load(book,r);jump(st)}catch(e){popup('无法读取',p=>p.append(elem('p','',e.message)))}}
let clearLogView=null;
function close(){clearLogView?.();finishMusicRoom();if($('zoom').open)$('zoom').close();if($('panel').open)$('panel').close();panelType=''}
function popup(title,fill,type=''){
 clearLogView?.();
 if(audition&&type!=='music')finishMusicRoom();
 stop();if(active()&&typing)finish();panelType=type;
 const wrap=$('content');wrap.onscroll=null;wrap.replaceChildren();$('pTitle').textContent=title;
 if(!$('panel').open)$('panel').showModal();
 wrap.scrollTop=0;fill(wrap);
}
function ask(title,txt,yes,no=close,origin=null){
 popup(title,p=>{
  p.append(elem('p','',txt));
  const bar=elem('div','actions');
  // 旧卡片与确认键有时叠在同一点。既查按下也查抬起，避免连击或按住后松手造成误存。
  const repeated=e=>origin?.detail>0&&Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)<=26&&
    (e.detail>1||e.timeStamp-origin.timeStamp<480);
  let early=false;
  const ok=btn('确定',e=>{
   if(e.detail&&(early||repeated(e))){
    early=false;e.preventDefault();e.stopPropagation();return
   }
   close();yes()
  });
  if(origin?.detail>0)ok.addEventListener('pointerdown',e=>{early=repeated(e)});
  bar.append(ok,btn('取消',no));p.append(bar)
 })
}
function keepMark(key,n){
 const point={path:s.path.slice(),node:n.id,at:s.history.length,label:n.chapter};
 memory.marks??={};
 if(!memory.marks[key]){memory.marks[key]=point;put('memory',memory)}
}
function traverse(mark){
 let st=E.start(book),j=0;
 for(let i=0;i<mark.at;i++){
 const o=E.options(book,st);st=o.length?E.choose(book,st,o[0].id.startsWith('auto')?o[0].id:mark.path[j++]):E.next(book,st)
 }
 if(st.nodeId!==mark.node)throw Error('这个位置属于较早的版本');
 return st;
}
function reopen(mark){
 let st=traverse(mark);
 if(ends[mark.node]){
  const first=mark.node.replace(/_\d+$/,'');
  const index=st.history.findIndex(h=>h.nodeId===first);
  if(index>=0)st=E.rewind(book,st,index);
 }
 jump(st,true);
}
function revisit(key){
 const mark=memory.marks[key];
 const go=()=>{try{reopen(mark)}catch(e){toast('无法还原这条路线')}};
 if(s||stored('auto')!==null)ask('回到这条路线','将用这次回忆更新自动进度，手动存档会保留。',go,ends[key]?endingList:branches);else go()
}
function branches(){
 popup('已读分歧',p=>{
 const list=book.nodes.filter(n=>n.choices?.[0].id==='c1');
 const known=list.filter(n=>memory.marks?.[n.id]);
 p.append(elem('p','sub','已发现 '+known.length+' / '+list.length+' 处选择。选中一处即可回到初次抵达时的状态，之前的决定也会一起还原。'));
 const bar=elem('div','actions');
 bar.append(btn('攻略与全文 · 剧透',endingList),btn('看全部分歧',()=>libraryPage('points')));p.append(bar);
 if(!known.length)p.append(elem('p','entry','抵达第一个选项后，这里会自动记下你走过的路。'));
 const w=elem('div','recap');
 for(const n of known){
  const b=btn('',()=>revisit(n.id));
  b.append(elem('b','',pad(list.indexOf(n)+1)+'　'+n.chapter),elem('div','',n.choices.map(c=>(memory.chosen?.[n.id+'.'+c.id]?'◆ ':'◇ ')+c.label).join('　 /　 ')));
  w.append(b)
 }
 p.append(w,elem('p','sub','◆ 选过　　◇ 尚未选择　　同一个场景可能因前面的决定而走向不同结局。'))
 },'branches')
}

// 从旧存档卡片或旧版目录接续，都先说明新版自动档将被替换。旧档本身只读。
function loadPrior86(entry,returnTo,origin,guard=()=>false){
 const [slot,r,ed]=entry,slotName=slot?'save'+slot:'auto',autoAtOpen=stored('auto');
 const updated=()=>{
  if(guard())return true;
  const old=oldGet(slotName,ed.version);
  if(stored('auto')===autoAtOpen&&JSON.stringify(old)===JSON.stringify(r))return false;
  returnTo();
  const notice=elem('p','entry','另一页的进度刚刚更新。请看一下新的进度，再选一次。');
  notice.setAttribute('role','alert');$('content').prepend(notice);
  return true
 };
 if(updated())return;
 try{checkedOldSave(r,ed)}catch(e){popup('无法读取',q=>q.textContent=e.message);return}
 ask('接续旧进度','会更新新版的自动进度，手动存档不变。',()=>{
  if(updated())return;
  try{importOld(r,oldGet('memory',ed.version))}catch(e){popup('无法读取',q=>q.textContent=e.message)}
 },returnTo,origin)
}

// 存储空间不足时，stored() 优先显示本页临时副本。另存首次失败前的原值，只留在内存。
const manualOriginal86=new Map();
function temporaryChanged86(k){
 if(!manualOriginal86.has(k)||!sessionOnly.has(k))return false;
 try{return localStorage.getItem(PN+k)!==manualOriginal86.get(k)}catch{return false}
}
function manualAlert86(text){
 storePage(true);
 const info=elem('p','entry',text);
 info.setAttribute('role','alert');$('content').prepend(info)
}
// 只锁这一个手动格。读档、自动进度、导入和别的格子都不排队。
function saveManual86(k,i,revision,stale){
 const owner=s,record=E.save(book,owner),slot='第 '+pad(i)+' 格';
 const pending=elem('p','entry','正在保存'+slot+'…关闭会取消本次保存。');
 pending.setAttribute('role','status');
 popup('保存进度',p=>p.append(pending),'save');
 let ended=false;
 // 退出等待页、切换面板或超时后，迟来的锁不能写入，也不能拉回旧界面。
 function take(){
  if(ended)return false;
  ended=true;clearTimeout(timeout);
  return pending.isConnected&&$('panel').open&&panelType==='save'&&s===owner&&!tour
 }
 const timeout=setTimeout(()=>{
  if(take())manualAlert86(slot+'保存等待超时，本页未写入。请再试一次。')
 },1600);
 function write(){
  // 检查时使用面板初开时的原始字符串。拿到锁之前别页可能已经写完。
  if(!take()||stale())return;
  put(k,record);
  if(sessionOnly.has(k)){
   if(!manualOriginal86.has(k))manualOriginal86.set(k,revision);
   manualAlert86(slot+'只保存在当前页面。关闭前请先导出进度。');return
  }
  manualOriginal86.delete(k);
  const written=cache[k];
  storePage(true);
  // 旧浏览器或同时打开旧页面时，别页可能没有锁。存后复查，不自动回写。
  const grid=$('content').querySelector('.progressGrid');
  let warned=false;
  function verify(){
   if(warned||cache[k]!==written||sessionOnly.has(k)||stored(k)===written)return;
   warned=true;
   const text=slot+'刚在另一页更新了。要保留本页进度，请另选一格。';
   if(grid?.isConnected&&$('panel').open&&panelType==='save')manualAlert86(text);
   else toast(text)
  }
  for(const ms of [70,400,1200])setTimeout(verify,ms)
 }
 let locks;
 try{locks=navigator.locks;if(typeof locks?.request!=='function')locks=null}catch{locks=null}
 if(!locks){write();return}
 try{
  const task=locks.request(PN+k,{mode:'exclusive',ifAvailable:true},lock=>{
   if(!lock){
    if(take())manualAlert86('另一页正在更新'+slot+'。本页未写入，请核对后再选。');
    return
   }
   write()
  });
  // 部分浏览器暴露了 API，却拒绝在本地文件或隐私模式下使用。
  Promise.resolve(task).catch(write)
 }catch{write()}
}
function storePage(saving=false){
 if(!s)saving=false;
 popup(saving?'保存进度':'读取存档',p=>{
 const a=elem('div','actions');
 if(s)a.append(btn(saving?'切换到读档':'切换到存档',()=>storePage(!saving)));
 if(s||get('auto'))a.append(btn('导出当前进度',exportSave));
 a.append(btn('导入进度文件',()=>$('file').click()));
 const older=saving?[]:oldSlots();
  if(older.length)a.append(btn('接续旧版进度',offerOld));
 p.append(a,elem('p','sub','存档保存在当前浏览器。换手机、切换浏览器或清理网站数据前请先导出。可导入本版和第 2 至 8.5 版的进度文件。读取旧版时，原档不变。'));
 const g=elem('div','grid progressGrid');
 for(let i=saving?1:0;i<=8;i++){
 const k=i?'save'+i:'auto',prior=older.find(([slot,,ed])=>slot===i&&ed.version>=4);
 const revision=stored(k),current=get(k),r=revision===null?prior?.[1]:current;
 let damaged=false;
 if(revision!==null){try{E.load(book,current)}catch{damaged=true}}
 // 打开面板后、按确认前均可有其他页面改写这格。此时要求重新查看，不能沿用旧的确认。
 const stale=()=>{
  if(saving&&temporaryChanged86(k)){
   manualAlert86('第 '+pad(i)+' 格已在另一页更新。本页仍保留临时存档，请另选一格或导出进度。');return true
  }
  if(stored(k)===revision)return false;
  storePage(saving);
  const notice=elem('p','entry','这个存档刚在另一页更新了。请看一下新内容，再选一次。');
  notice.setAttribute('role','alert');$('content').prepend(notice);return true
 };
 const b=btn('',ev=>{
 if(stale())return;
 if(saving){
 let sent=false;const save=()=>{if(sent||stale())return;sent=true;saveManual86(k,i,revision,stale)};
 if(revision!==null)ask('覆盖存档',damaged?'第 '+pad(i)+' 格的存档无法读取。覆盖后，这一格的原始内容会丢失。确定替换吗？':'要用当前进度替换第 '+pad(i)+' 格吗？',save,()=>storePage(true),ev);else save()
 }else if(damaged)popup('无法读取',q=>q.textContent='这份存档无法读取。原始内容还在，其他存档不会受影响。你可以在读档页选择其他进度或导入备份。');else if(current)restore(r);else if(prior)loadPrior86(prior,()=>storePage(false),ev,stale)
 },'tile');
 b.disabled=!saving&&!r&&!damaged;
 if(damaged){
  const mark=elem('div','slotScene');
  mark.append(elem('span','saveStamp',i?'存档 '+pad(i):'自动'));
  b.append(mark,elem('strong','','存档需检查'),elem('span','saveQuote',saving?'原档无法读取。点此确认是否覆盖。':'原档无法读取，请选其他存档。'));
 }else if(r){
 const rawLine=current?indexText().byId.get(r.state?.nodeId):oldTarget(prior[2],r.state?.nodeId);
 const line=rawLine&&E.dialogue(rawLine,k=>Array.isArray(r?.state?.history)&&r.state.history.some(h=>h?.nodeId===k));
 const scene=line?.scene;const bg=scene?.bg;
 const origin=current?'':prior[2].version===8.5?'上版':'第 '+prior[2].version+' 版';
  const stamp=elem('span','saveStamp',i?(origin||'存档')+' '+pad(i):origin+'自动');
 const pending=line?.choices?.[0]?.id==='c1';if(pending)stamp.classList.add('paused');
 if(pending)stamp.textContent+='　待选择';else if(line?.end)stamp.textContent+='　结尾';
 const excerpt=elem('span','saveQuote');
 if(line){
  excerpt.append(elem('b','',line.name||'旁白'),document.createTextNode('　'+line.text));
  b.title=(line.name||'旁白')+'　'+line.text
 }
 const thumb=elem('div','slotScene');
 if(bg&&/^[a-z][a-z0-9]*$/i.test(bg))thumb.append(art(bg,'slotBg',true));
 for(const face of [scene?.actor,scene?.face]){
   if(typeof face==='string'&&/^(?:[oy][1-7]|ycoat)$/.test(face))thumb.append(art(face,'slotFace',true))
 }
 const picks=Array.isArray(r.state?.path)?r.state.path.filter(c=>/^c[1-9]$/.test(c)).map(c=>c.slice(1)).join(''):'';
 const route=elem('span','saveRoute',picks?'已选 '+picks:'尚未选择');
 if(picks){route.title='按先后顺序选择的选项编号';b.title+='\n已选 '+picks}
 const time=new Date(r.savedAt),date=elem('small','saveDate');
 if(Number.isFinite(+time)){
   date.append(elem('span','',time.getFullYear()+'-'+pad(time.getMonth()+1)+'-'+pad(time.getDate())),
               elem('span','',[time.getHours(),time.getMinutes(),time.getSeconds()].map(pad).join(':')))
 }
 thumb.append(stamp);
 b.append(thumb,elem('strong','',line?.chapter||r.chapter),excerpt,route,date)
 }else b.append(elem('div','empty',i?pad(i):'自动'),elem('strong','','空存档'));
 g.append(b)
 }p.append(g)
 },saving?'save':'load')
}
// 旧版只读。旧行号用于核验，新行号仅用于重建当前位置和阅读记录。
const editions=window.RAIN_EDITIONS;
const oldEdition=editions.at(-1);
function editionFor(r){return editions.find(a=>r?.fingerprint===a.fp)}
function oldGet(key,version=2) {
 try {return JSON.parse(localStorage.getItem('beforeRain.v'+version+'.'+key)||'null')}catch{return null}
}
function oldSlots(){
 const slots=[];
 for(const ed of editions)for(let i=0;i<=8;i++){
  const r=oldGet(i?'save'+i:'auto',ed.version);
  if(r?.fingerprint===ed.fp&&r.workId===book.id&&r.state)slots.push([i,r,ed])
 }
 return slots;
}
function oldLineId(sec,i){return i===1?sec:sec+'_'+i}
function oldTarget(ed,id,exact=false,forCheck=false){
 if(typeof id!=='string')return null;
 const [sec,num]=id.split('_'),i=num?Number(num):1,len=ed.count[sec];
 if(!Number.isSafeInteger(len)||!Number.isSafeInteger(i)||i<1||i>len||oldLineId(sec,i)!==id)return null;
 const group=indexText().groups.get(sec),last=group?.at(-1);
 if(!last)return null;
 // 分歧、结局书签永远指向新版实际的选择或末屏。普通对白按原句表接续。
 if(i===len&&(last.end||last.choices?.[0]?.id==='c1'))return last;
 if(!forCheck&&ed.rewind?.[id])return indexText().byId.get(ed.rewind[id]);
 if(exact)return null;
 return group[ed.version===2?0:ed.map[sec][i-1]-1]||null
}
function retrace(id,path,at,history=null,exact=false,ed=oldEdition){
 const invalid=()=>{throw Error('旧进度和本作的分支不相符，未修改原存档。')};
 const goal=oldTarget(ed,id,exact,true), rewind=ed.rewind?.[id];let resume=null;
 if(!goal||!Array.isArray(path)||path.length>50||!path.every(k=>typeof k==='string'&&/^c[1-9]$/.test(k))||!Number.isInteger(at)||at<0||at>8192)invalid();
 if(history!==null&&(!Array.isArray(history)||history.length!==at))invalid();
 const numAt=Number(id.split('_')[1])||1;
 let st=E.start(book),j=0,prior=0;
 const match=(sec,howMany,action)=>{
  if(!Object.hasOwn(ed.count,sec))invalid();
  if(history)for(let k=1;k<=howMany;k++){
   const row=history[prior+k-1];
   if(row?.nodeId!==oldLineId(sec,k)||row.timedOut!==false||row.choiceId!==(k===ed.count[sec]?action:null)||Object.keys(row).length!==3)invalid()
  }
  prior+=howMany
 };
 for(let step=0;step<book.nodes.length;step++){
  const n=E.node(book,st),sec=sectionOf(n.id);
  if(n.id===rewind)resume=st;
  if(n.id===goal.id){
   match(sec,numAt-1,null);
   if(j!==path.length||prior!==at||rewind&&!resume)invalid();
   return resume||st
  }
  if(n.end)invalid();
  const o=E.options(book,st),choice=o.length?(o[0].id.startsWith('auto')?o[0].id:path[j++]):null;
  if(Object.hasOwn(ed.count,sec)&&(o.length||sectionOf(n.next)!==sec))match(sec,ed.count[sec],choice);
  st=o.length?E.choose(book,st,choice):E.next(book,st)
 }
 invalid()
}
function checkedOldSave(r,ed){
 const a=r?.state;
 if(r?.format!==1||r.workId!==book.id||!ed||r.fingerprint!==ed.fp||!Array.isArray(a?.history))throw Error('未识别出旧版存档。');
 const invalid=()=>{throw Error('旧版存档与原章节、画面或选项不符，原存档已保留。')};
 if(!Number.isSafeInteger(r.savedAt)||r.savedAt<0||r.savedAt>8640000000000000||Object.keys(r).length!==6)invalid();
 // 各版正文均为单屏无计时，没有分页位置或倒数状态。
 if(a.page!==0||a.offset!==0||a.remainingMs!==null||Object.keys(a).length!==8)invalid();
 const st=retrace(a.nodeId,a.path,a.history.length,a.history,false,ed),n=E.node(book,st);
 const [sec,num]=a.nodeId.split('_'),pos=Number(num)||1;
 const same=(left,right)=>left&&typeof left==='object'&&!Array.isArray(left)&&Object.keys(left).length===Object.keys(right).length&&Object.keys(right).every(k=>Object.hasOwn(left,k)&&left[k]===right[k]);
 const [,bg,actor,face]=ed.frames[sec].findLast(row=>row[0]<=pos);
 if(!same(a.vars,st.vars)||!same(a.scene,{bg,actor,face,cg:null})||r.chapter!==(ed.chapters[sec]??n.chapter))invalid();
 if(st.path.length!==a.path.length||!st.path.every((k,i)=>k===a.path[i]))invalid();
 return st
}
function importOld(r,m){
 const ed=editionFor(r),st=checkedOldSave(r,ed);
 const blocked=new Set(ed.unread||[]),changedVariant=new Set(ed.variantUnread||[]);
 const merge={seen:{},pics:{},ends:{},marks:{},chosen:{}};
 for(const k of Object.keys(sprites))if(m?.pics?.[k]===true)merge.pics[k]=true;
 for(const [sec,len] of Object.entries(ed.count)){
  // 同一个位置的两种分支是两个已读项。老版本只继承与当前正文一致的那一项。
  if(ed.version>=4&&m?.seen)ed.map[sec].forEach((to,i)=>{
   const src=oldLineId(sec,i+1),dst=oldLineId(sec,to);
   if(!blocked.has(src)&&Object.hasOwn(m.seen,src)&&m.seen[src]===true)merge.seen[dst]=true;
   if(ed.version!==8.5||changedVariant.has(src))return;
   const alternate=indexText().byId.get(dst)?.reply;
   if(!alternate)return;
   const key=src+'_v_'+alternate.after;
   if(Object.hasOwn(m.seen,key)&&m.seen[key]===true)merge.seen[dst+'_v_'+alternate.after]=true
  });
  const oldId=oldLineId(sec,len),mark=m?.marks?.[oldId];
  if(!mark||mark.node!==oldId)continue;
  try{
   const saved=retrace(oldId,mark.path,mark.at,null,true,ed),n=E.node(book,saved);
   if(!n.end&&n.choices?.[0]?.id!=='c1')continue;
   if(!memory.marks?.[n.id])merge.marks[n.id]={node:n.id,path:saved.path,at:saved.history.length,label:n.chapter};
   if(n.end&&m.ends?.[oldId]===true)merge.ends[n.id]=true;
   for(const opt of n.choices||[])if(m.chosen?.[oldId+'.'+opt.id]===true)merge.chosen[n.id+'.'+opt.id]=true
  }catch{}
 }
 for(const key of Object.keys(merge))Object.assign(memory[key]??={},merge[key]);
 put('memory',memory);jump(st);toast(ed.version>=4?'已接续原句。新增对白仍按未读处理，原档保留。':'已接到对应章节，原存档保留。')
}
function offerOld(){
 popup('旧版进度',p=>{
  p.append(elem('p','sub','第 4 至 8.5 版会从原句或相邻段落接续，保留已读记录。新增对白仍是未读。第 3 版接回相同或相近的对白，第 2 版通常从本节开头接续。原存档保留。'));
  const wrap=elem('div','recap');
  for(const [i,r,ed] of oldSlots()){
   const b=btn('',ev=>loadPrior86([i,r,ed],offerOld,ev));
   b.append(elem('b','',ed.label+(i?' '+pad(i):' · 自动')),document.createTextNode(r.chapter+'　'+new Date(r.savedAt).toLocaleString('zh-CN',{hour12:false})));wrap.append(b)
  }
  p.append(wrap,btn('返回新版读档',()=>storePage(false),'replay'))
 },'old')
}
function importProgress(input){
 const obj=JSON.parse(input);
 if(obj?.version==='rain-backup-1'&&editionFor(obj.save))return importOld(obj.save,obj.collection);
 if(editionFor(obj))return importOld(obj,null);
 if(obj.version!=='rain-backup-1')return restore(input);
 const st=E.load(book,obj.save);
 const m=obj.collection||{};
 for(const k of Object.keys(sprites))if(m.pics?.[k]===true)memory.pics[k]=true;
 for(const n of book.nodes){
  if(m.seen?.[n.id]===true)memory.seen[n.id]=true;
  if(n.reply){const k=n.id+'_v_'+n.reply.after;if(m.seen?.[k]===true)memory.seen[k]=true}

  if(!n.end&&!n.choices)continue;
  if(n.choices?.[0].id.startsWith('auto'))continue;
  const savedMark=validatedPoint86(n.id,m.marks?.[n.id]);if(!savedMark)continue;
  memory.marks??={};memory.marks[n.id]??=savedMark;
  if(n.end&&m.ends?.[n.id]===true)memory.ends[n.id]=true
  for(const c of n.choices||[]){memory.chosen??={};const k=n.id+'.'+c.id;if(m.chosen?.[k]===true)memory.chosen[k]=true}
 }
 put('memory',memory);jump(st)
}
function exportSave(){
 const save=s?E.save(book,s):get('auto');if(!save)return;
 const a=elem('a');const uri=URL.createObjectURL(new Blob([JSON.stringify({version:'rain-backup-1',save,collection:memory})],{type:'application/json'}));a.href=uri;a.download='班长和同桌-存档-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(uri),3000)
}
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>2097152)throw Error('文件超过 2 MB');importProgress(await f.text())}catch(e){popup('无法读取',p=>p.textContent=e.message)}
};
function log(){
 if(!s)return;
 popup('走过的故事',p=>{
  const rows=E.history(book,s);rows.push(E.node(book,s));
  const bar=elem('section','logTools'),search=elem('input','logSearch');
  search.type='search';search.placeholder='搜台词、人名或章节';search.autocomplete='off';
  search.setAttribute('aria-label','搜索本局走过的故事');
  const nav=elem('div','logFilters'),count=elem('span','logCount');
  count.setAttribute('role','status');
  const wrap=elem('div','recap storyLog');
  const normalize=text=>text.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'');
  const all=rows.map((row,index)=>{
    const id=row.nodeId||row.id,n=indexText().byId.get(id);
    const role=thoughtOf(row.name);
    const decision=n.choices?.[0]?.id==='c1';
    const key=normalize([n.chapter,row.name||'旁白',row.text,row.choice||''].join(' '));
    return {row,index,id,n,decision,role,key}
  });
  const tabs=[['all','全部'],['yang','晓曦心声'],['ou','艺茗心声'],['jiang','江天心声'],['choice','选择']];
  let mode='all',frame=0,anchor=null,buttonsShown=[];
  // 内容少也保持搜索栏位置不变。改变窗口尺寸时留住正在读的那句话。
  const size=()=>[p.clientWidth,p.clientHeight,bar.offsetHeight].join('/');
  let dimensions='';
  function rememberRow(){
    if(frame||panelType!=='log'||!p.clientHeight||size()!==dimensions)return;
    const limit=p.scrollHeight-p.clientHeight;
    if(limit<=1||p.scrollTop<1){anchor=null;return}
    if(limit-p.scrollTop<3){anchor={bottom:true};return}
    const y=bar.getBoundingClientRect().bottom;
    let left=0,right=buttonsShown.length;
    while(left<right){
     const m=(left+right)>>1;
     if(buttonsShown[m].getBoundingClientRect().bottom<=y)left=m+1;else right=m
    }
    const b=buttonsShown[left];if(!b){anchor={bottom:true};return}
    const box=b.getBoundingClientRect();
    anchor={b,offset:(box.top-y)/box.height}
  }
  const resize=new ResizeObserver(()=>{
   if(frame||panelType!=='log'||!bar.isConnected||size()===dimensions)return;
   dimensions=size();
   if(anchor?.bottom)p.scrollTop=p.scrollHeight;
   else if(anchor?.b?.isConnected){
    const box=anchor.b.getBoundingClientRect();
    p.scrollTop+=box.top-bar.getBoundingClientRect().bottom-box.height*anchor.offset
   }else p.scrollTop=0
  });
  p.addEventListener('scroll',rememberRow,{passive:true});
  const detach=()=>{
    cancelAnimationFrame(frame);resize.disconnect();p.removeEventListener('scroll',rememberRow);
    $('panel').removeEventListener('close',onCloseLog);clearLogView=null
  };
  function onCloseLog(){if(!$('panel').open)detach()}
  clearLogView=detach;
  $('panel').addEventListener('close',onCloseLog);
  resize.observe(p);resize.observe(bar);
  function paintLog(){
   const q=normalize(search.value),result=document.createDocumentFragment();
   let total=0,chapter='';anchor=null;buttonsShown=[];
   for(const [j,b]of Array.from(nav.children).entries())b.setAttribute('aria-pressed',String(mode===tabs[j][0]));
   for(const {row,index,id,n,decision,role,key}of all){
     if(mode!=='all'&&(mode==='choice'?!decision:mode!==role)||q&&!key.includes(q))continue;
     total++;
     if(n.chapter!==chapter){chapter=n.chapter;result.append(elem('h3','logChapter',chapter))}
     const b=btn('',()=>jump(E.rewind(book,s,index),true,jumpOrigin&&index>jumpOrigin.history.length));
     b.dataset.line=id;buttonsShown.push(b);
     if(role)b.classList.add('thought-'+role[0]);
     b.dataset.kind=voiceKind(row.name);
     if(index===all.length-1)b.setAttribute('aria-current','step');
     b.append(elem('b','',row.name||'旁白'),document.createTextNode(row.text));
     if(decision)b.append(elem('em','',row.choice?'◇　已选　'+row.choice:'◇　待选择'));
     result.append(b);
   }
   count.textContent=total+' 句';
   if(!total)result.append(elem('p','entry logNone',q?'这一段里没找到。试试缩短关键词，或切到「全部」。':'这一路暂时还没有这样的句子。'));
   if(total)result.append(elem('p','logTip sub','点一句回到那里。之后的选择可以重选。'));
   wrap.replaceChildren(result);
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
    frame=0;
    if(bar.isConnected&&panelType==='log'){
     dimensions=size();p.scrollTop=!q&&mode==='all'?p.scrollHeight:0;rememberRow()
    }
   })
  }
  for(const [k,t] of tabs)nav.append(btn(t,()=>{if(mode!==k){mode=k;paintLog()}}));
  search.addEventListener('input',e=>{if(!e.isComposing)paintLog()});
  search.addEventListener('compositionend',paintLog);
  search.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&search.value){e.preventDefault();e.stopPropagation();search.value='';paintLog()}
  });
  const fields=elem('div','logFields');fields.append(search,count);
  bar.append(fields,nav);p.append(bar,wrap);paintLog()
 },'log')
}


function settings(){
 popup('游戏设置',p=>{
 const a=elem('div','actions');a.append(btn(opt.silent?'打开声音':'静音',()=>{toggleSound();settings()}),btn('全屏',full),btn(opt.seenOnly?'快进范围 · 仅读过':'快进范围 · 全文',()=>{opt.seenOnly=!opt.seenOnly;prefs();buttons();settings()}));
 a.append(btn('音乐鉴赏',musicRoom),btn('分享与离线',()=>openShare(true)));if(s)a.append(btn('已读分歧',branches));a.append(btn('全部插画 · 剧透',gallery),btn('攻略与全文 · 剧透',endingList));p.append(a);
 const reader=elem('div','readingPrefs');
 const toggleLine=btn('',()=>{
   if(opt.delay){opt.lastDelay=opt.delay;opt.delay=0}else opt.delay=opt.lastDelay||24;
   prefs();buttons();p.querySelector('[data-pref=delay]').value=opt.delay;
   p.querySelector('[data-pref=delay]').dispatchEvent(new Event('input'))
 },'showLine');
 const marks=btn('',()=>{opt.markPause=!opt.markPause;prefs();redraw()},'pauseMarks');
 function redraw(){
  toggleLine.textContent=opt.delay?'逐字显示':'整句显示';toggleLine.setAttribute('aria-pressed',String(!opt.delay));
  toggleLine.title=opt.delay?'点击改为一次显示整句话':'点击恢复逐字显示';
  marks.textContent=opt.markPause?'标点停顿 · 开':'标点停顿 · 关';marks.disabled=!opt.delay;
  marks.setAttribute('aria-pressed',String(!!opt.markPause))
 }
 redraw();reader.append(elem('strong','','阅读'),toggleLine,marks);p.append(reader);
 for(const [k,label,min,max,unit] of [['rate','快进速度',6,48,' 句/秒'],['delay','逐字间隔',0,65,' ms'],['interval','自动等待',8,60,' 秒'],['size','文字大小',85,125,'%'],['alpha','对话框浓度',55,100,'%'],['volume','总音量',0,100,'%'],['music','背景音乐',0,100,'%'],['weather','环境声',0,100,'%'],['effects','敲击声',0,100,'%']]){
  if(k==='volume')p.append(elem('strong','prefTitle','声音'));
 const row=elem('label','opt',label),input=elem('input'),out=elem('output');
 Object.assign(input,{type:'range',min,max,value:opt[k]});input.dataset.pref=k;input.setAttribute('aria-label',label);
 const draw=()=>out.textContent=(k==='interval'?(opt[k]/10).toFixed(1):opt[k])+unit;draw();
 input.oninput=()=>{opt[k]=+input.value;draw();prefs(true);if(k==='delay'){buttons();redraw()}};row.append(input,out);p.append(row)
 }
 p.append(elem('p','sub','「叙述」和「独白」标明谁在讲故事。「心声」只有你能听见。消息、纸条和回忆里的话会单独署名。'));
 const help=elem('div','entry keyguide');
 help.append(elem('b','','操作'));
 for(const [key,tip] of [
  ['滚轮 ↑ ↓','上下滚动各翻一句，立即显示整句。Page Up、Page Down 也能逐句翻。点播时加按 Shift 翻章。菜单里正常滚动。'],
  ['K · 按住 Ctrl','点快进或按 K 切换，按住 Ctrl 临时快进。遇到选择会停，点播时到本章末停。'],
  ['J · B','J 跳到下个选择或末句，仅读过模式遇到未读句也停。选路前再按可撤回。B 重选。'],
  ['空格 · 回车 · →','先补全当前句，再前进。← 回上句，数字 1、2 选择。'],
  ['A · Esc','A 自动阅读。点画面或按 Esc 可以停下。'],
  ['L · S · D','回看、存档、读档。回看可搜台词、筛选心声或选择，点一句回到那里。'],
  ['H · M · F','隐藏界面、静音、全屏。右键也可隐藏界面。']
 ]){const row=elem('p','');row.append(elem('strong','',key),elem('span','',tip));help.append(row)}
 p.append(help);
 const warning=elem('details','entry');warning.append(elem('summary','','内容提示（含剧情信息）'),elem('p','sub','《班长和同桌都是病娇，我该选谁？》　校园恋爱与心理惊悚　·　内容涉及欺凌、家庭暴力、跟踪、囚禁、成年人亲密关系、性侵、死亡及自杀。剧中的记忆实验纯属虚构。'));p.append(warning)
 },'setting')
}
function toggleSound(){opt.silent=!opt.silent;prefs()}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('此浏览器不支持全屏，可试试添加到主屏幕')}}
const act={
 new:()=>{const begin=()=>jump(E.start(book));if(stored('auto')!==null)ask('开始新的故事','将更新自动进度，手动存档和收集记录都会保留。',begin);else begin()},
 continue:()=>{
  const before=$('resume').textContent;
  refreshResume86();
  if($('resume').disabled||before!==$('resume').textContent){
   toast($('resume').title||'自动进度已变化，请重新选择。');return
  }
  const pending=stored('auto');
  if(pending!==null){
   let record;
   try{record=JSON.parse(pending)}catch{refreshResume86();return}
   return restore(record)
  }
  const last=oldSlots().find(([i,,ed])=>!i&&ed.version>=4);
  if(last){
   try{importOld(last[1],oldGet('memory',last[2].version))}catch{offerOld()}
  }else offerOld()
 },home:menu,close,load:()=>storePage(false),save:()=>storePage(true),setting:settings,
 log,gallery,endingList,branches,full,endPaper,music:musicRoom,audio:toggleSound,back,
 prev:previousSentence,jump:toDecision,
 hide:()=>{stop();hide('hud',!$('hud').hidden)},forward:()=>advance(),
 auto:()=>{if(atChoice)return;const on=!auto;stop();auto=on;buttons();schedule()},
 skip:()=>toggleFast(),
 zoomClose:()=>$('zoom').close()
};
function command(k){
 if(!ready)return;
 prime();
 if(act[k])act[k]()
}
attachLibrary();bindReading();
// 读档、回看或关闭菜单后，屏幕同一处的第二击不能落在刚出现的下一句上。
let lastPanelHit=null;
document.addEventListener('click',ev=>{
 const from=lastPanelHit,inPanel=ev.target.closest('#panel');
 lastPanelHit=inPanel&&ev.detail?{x:ev.clientX,y:ev.clientY,t:ev.timeStamp}:null;
 if(!from||inPanel||!ev.detail||ev.target.closest('dialog')||(!tour&&!active()))return;
 const dt=ev.timeStamp-from.t;
 if(dt>=0&&dt<(ev.detail>1?650:260)&&Math.hypot(ev.clientX-from.x,ev.clientY-from.y)<=18){
  ev.preventDefault();ev.stopImmediatePropagation()
 }
},true);
$('panel').addEventListener('click',e=>{if(e.target===$('panel')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
// WebKit 需要正文区域接收轻触。点按仍由下方统一处理，净图恢复时只显示对白。
$('novel').addEventListener('click',()=>{});
document.addEventListener('click',e=>{
 if(ready&&e.isTrusted&&!playing)prime();
 const b=e.target.closest('button');
 if(b){if(e.detail)b.blur();if(b.dataset.do)command(b.dataset.do);return}
 if(e.target.closest('dialog'))return;
 if(tour)tourCommand('next');else if(active())advance()
});
document.addEventListener('contextmenu',e=>{e.preventDefault();if($('zoom').open)$('zoom').close();else if($('panel').open)close();else if(tour)tourCommand('hide');else if(active())act.hide()});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||!ready||$('zoom').open)return;
 if(audition&&e.key.toLowerCase()==='m'){e.preventDefault();if(!e.repeat)audition.toggleMute();return}
 if($('panel').open)return;
 if(e.repeat&&e.key!=='ArrowRight')return;
 const k=e.key.toLowerCase();
 if(k==='m'||k==='f'){e.preventDefault();command(k==='m'?'audio':'full');return}
 if(k==='escape'&&(isFast()||auto||tour?.auto)){e.preventDefault();stop();return}
 if(tour){tourKey(e);return}
 if(!$('end').hidden&&k==='pageup'){e.preventDefault();scrollSentence(-1);return}
 if(!$('end').hidden){if(['b','l','escape'].includes(k)){e.preventDefault();command({b:'back',l:'log',escape:'home'}[k])}return}
 if(!active())return;
 if(e.key==='Tab')return;
 if((k==='enter'||k===' ')&&document.activeElement.matches('button:focus-visible'))return;
 if($('hud').hidden){e.preventDefault();hide('hud',false);return}
 if(k==='pageup'||k==='pagedown'){e.preventDefault();scrollSentence(k==='pageup'?-1:1);return}
 if(atChoice&&/^[1-9]$/.test(k)){const c=E.options(book,s)[+k-1];if(c)pick(c.id);return}
 const map={' ':'forward',enter:'forward',arrowright:'forward',arrowleft:'prev',b:'back',a:'auto',k:'skip',j:'jump',d:'load',l:'log',s:'save',h:'hide',escape:'setting'};
 if(map[k]){e.preventDefault();command(map[k])}
});
document.addEventListener('pointerdown',()=>{if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()});
(async()=>{
 try{
 if(document.readyState==='loading')await new Promise(done=>document.addEventListener('DOMContentLoaded',done,{once:true}));
 if(window.rainLoadFailed){window.rainRetry();return}
 book=await E.compile(window.RAIN_BOOK);mergeReading(memory,stored('memory'));
 if(window.RAIN_EDITIONS.some(v=>v.fp===book.fingerprint)){window.rainRetry();return}
 ready=true;prefs();menu();document.getElementById('webLoading')?.remove();
 // 同页切换与首次加载共用分派。快速前进或后退时以地址栏的当前值为准。
 let currentBookmark85=location.hash;
 window.addEventListener('hashchange',()=>{
  const hash=location.hash;
  if(currentBookmark85===hash)return;
  currentBookmark85=hash;
  close();
  // 旧演出的返回动作可能打开攻略或阅读菜单，切换书签时只退出旧演出。
  if(tour){tour.back=()=>{};exitTour()}
  menu();
  hide('prompt',true);$('prompt').replaceChildren();
  $('speech').textContent='';$('label').textContent='';$('chapter').textContent='';
  openBookmark85(hash)
 });
 openBookmark85(currentBookmark85);
 }catch(e){$('notice').textContent='启动失败。'+e.message;window.showLaunchError?.()}
})();

window.addEventListener('online',()=>{
 for(const im of document.querySelectorAll('img.lostWebImage'))im.src=im.src;
 const n=tour?tour.nodes[tour.at]:s&&E.node(book,s);
 if(n&&ready){prevFrame='';paint(n)}
});

function openBookmark85(hash){
 const point=hash.match(/^#(end|read|play)-(10|[1-9])$/);
 if(hash==='#gallery')gallery();
 else if(hash==='#guide')endingList();
 else if(hash==='#reels')reels85(endingList);
 else if(/^#sister(?:-[4589])?$/.test(hash))sisterRoute(hash.split('-')[1]||'9');
 else if(hash==='#past')libraryPage('past');
 else if(hash==='#night')libraryPage('night');
 else if(/^#night-[1-8]$/.test(hash))nightRoute(Number(hash.slice(7)));
 else if(/^#night-(refusal|dawn)$/.test(hash))nightRoute(1,null,hash.slice(7));
 else if(/^#past-[1-8]$/.test(hash))pastRoute(Number(hash.slice(6)));
 else if(hash==='#paths')pathMenu();
 else if(hash==='#drawer')libraryPage('drawer');
 else if(/^#paper-(10|[1-9])$/.test(hash))openPaper(Number(hash.slice(7))-1,()=>libraryPage('drawer'));
 else if(/^#line8[56](?:-|$)/.test(hash))openLine85(hash);
 else if(/^#(?:scene|line8)-[a-zA-Z0-9_]+$/.test(hash)){
  const [prefix,raw]=hash.split('-'),v=prefix==='#scene'?8.3:8.4;
  const target=oldTarget(editions.find(e=>e.version===v),raw)?.id||'',section=sectionOf(target);
  if(indexText().byId.has(target))startTour((/^yCut(?:_|$)/.test(raw)&&section==='yLast'?pathsAll().find(z=>z.sections.includes('yKeep')):single(section)),()=>libraryPage('all'),false,target)
  else bookmarkError85('这一版里找不到旧书签对应的台词。请从全部章节重新查找。')
 }else if(/^#(?:scene|line8)(?:-|$)/.test(hash)){
  bookmarkError85('旧书签格式有误。请检查台词编号。')
 }else if(point){
  const r=replayRoute86(Number(point[2]));
  if(point[1]==='read')readLines(r,endingList);
  else startTour(r,endingList,point[1]==='end')
 }
}

function bookmarkError85(message){
 return popup('无法打开这段演出',p=>{
  const note=elem('p','',message),bar=elem('div','actions');
  note.setAttribute('role','alert');
  bar.append(btn('查看全部章节',()=>libraryPage('all')),btn('返回标题',close));
  p.append(note,bar)
 });
}

function openLine85(hash){
 const fail=bookmarkError85;
 const parts=/^#line8[56]-([A-Za-z0-9_]+)(?:~([12]{1,20}))?$/.exec(hash);
 if(!parts)return fail('链接格式有误。请检查台词编号和后面的选项数字。');
 const [,target,code]=parts,section=sectionOf(target);
 if(!indexText().byId.has(target))return fail('这一版里找不到这句台词。请从全部章节重新查找。');
 const back=()=>libraryPage('all');
 if(!code)return startTour(single(section),back,false,target);
 const matches=pathSet(code,section);
 if(!matches.length)return fail(pathSet(code).length?'按链接里的选法走不到这一章。请核对选项和章节。':'链接里的选法无效。请核对选项的顺序和个数。');
 if(matches[0].code===code)return startTour(matches[0],back,false,target);
 // 只需确定本章实际用到的选择。相册题字不取决于后来怎样分卤蛋。
 const choice=single(section,null,matches);
 const undecided=indexText().groups.get(section).some(n=>n.reply&&choice.possible.has(n.reply.after)&&!choice.proven.has(n.reply.after));
 if(undecided)return fail('按目前的选法，还不能确定这一章的前情。请补全选项后再打开。');
 startTour(choice,back,false,target)
}

function lineKey(n){return n.played?n.id+'_v_'+n.played:n.id}
// 图片均参照绘图组母版坐标。立绘、手机旋转、隐藏对话框时重算留白。
let paperObserver85=null;
function destroyPaper(){if(paperObserver85){paperObserver85.disconnect();paperObserver85=null}}
function albumSubject(n){
 if(n.id.startsWith('yBook'))return '同桌';
 if(n.id.startsWith('yAsk'))return '欧艺茗';
 const yes=tour?(tour.r.sections?.includes('yAsk')||tour.r.prior?.includes('yAsk')||tour.r.proven?.has('yAsk')||tour.r.cuts?.some(h=>h.id==='yAsk')):s?.history?.some(h=>h.nodeId==='yAsk');
 return yes||n.played==='yAsk'?'欧艺茗':'同桌'
}

/* rain-lens-86 */
const cropTable86={"firstEdit86":["splice",0.202,0.037,0.478,0.92],"invite86":["weddingdrive",0.238,0.303,0.549,0.456],"portraitWait86":["family",0.304,0.111,0.4,0.257],"littleCrane86":["family",0.344,0.611,0.302,0.296],"landing86":["fourthfloor",0.288,0.459,0.337,0.54],"doorJamb86":["fourthfloor",0.803,0.275,0.194,0.464],"passage86":["fourthfloor",0.302,0.001,0.258,0.22],"canal86":["street",0.852,0.102,0.147,0.392],"wrist86":["rival",0.378,0.397,0.367,0.453],"broom86":["rival",0.014,0.018,0.222,0.457],"curtainHand86":["curtain",0.005,0.087,0.319],"listener86":["screen",0.292,0.012,0.422],"afterDinner86":["lapelbefore",0.0,0.001,0.949,0.971],"lapelMic86":["lapelbefore",0.336,0.38,0.236,0.302],"lapelSmile86":["lapel",0.221,0.002,0.507,0.716],"lapelBowl86":["lapelbefore",0.0,0.417,0.541,0.58],"lapelHand86":["lapel",0.336,0.38,0.236,0.302],"eyes86":["nineminutes",0.488,0.028,0.403],"pencil86":["pencilwait",0.065,0.13,0.344],"desks86":["pencilwait",0.115,0.126,0.727],"wheel86":["wipeglass",0.006,0.557,0.389],"voice86":["doorvoice",0.215,0.134,0.328,0.518],"threshold86":["sixsteps",0.672,0.319,0.327],"guard86":["withdraw",0.137,0.51,0.417,0.46],"fridge86":["bluejar",0.695,0.015,0.302,0.301],"restMic86":["micdown",0.534,0.676,0.387,0.317],"typebox86":["overmonitor",0.363,0.054,0.573,0.575],"riverShower86":["leanumbrella",0.735,0.25,0.265,0.485],"porchLamp86":["leanumbrella",0.001,0.007,0.26,0.455],"napkin86":["broth",0.001,0.347,0.32,0.356],"console":["firstsat",0.462,0.215,0.437,0.455],"courtyard86":["glass",0.002,0.003,0.504,0.96],"onePane86":["glass",0.742,0.114,0.235,0.556],"listen86":["o8",0.195,0.066,0.64,0.37],"drawback86":["flinch",0.598,0.768,0.39,0.23],"handOff86":["flinch",0.701,0.034,0.267,0.47],"ring86":["wallring",0.002,0.1,0.35,0.81],"awakeFace86":["wallring",0.308,0.005,0.5,0.705],"tornnote86":["leftwaiting",0.121,0.318,0.2,0.36],"callher86":["leftwaiting",0.074,0.003,0.432,0.665],"whitehandle86":["leftwaiting",0.544,0.306,0.448,0.506],"basketball86":["tiltedblind",0.499,0.172,0.493,0.523],"glassCrane86":["tiltedblind",0.002,0.454,0.48,0.539],"keyIn86":["tiltedblind",0.002,0.128,0.278,0.516],"sidecans86":["finale",0.02,0.012,0.362,0.524],"beforeFan86":["finale",0.426,0.0,0.573,0.671],"recordControl86":["finale",0.23,0.555,0.564,0.425],"busShelter86":["busaway",0.114,0.006,0.446,0.445],"onWetStreet86":["busaway",0.12,0.502,0.493,0.487],"sleeve86":["twosteps",0.06,0.487,0.455,0.498],"notThere86":["twosteps",0.047,0.112,0.625,0.598],"seam86":["sewagain",0.232,0.287,0.66,0.69],"emptyPillow86":["nightchair",0.001,0.535,0.363,0.448],"knot86":["dryseat",0.074,0.268,0.251,0.353],"heardAtNight86":["sealed",0.118,0.024,0.372,0.876],"pull86":["sixsteps",0.121,0.2,0.2,0.447],"heels86":["sixsteps",0.496,0.503,0.312,0.33],"paperlight86":["sealed",0.239,0.371,0.267,0.48],"narrowLight86":["sealed",0.264,0.536,0.183,0.222],"levelphone86":["firsthug",0.118,0.001,0.693,0.693],"lobbywindow86":["lobbydoor",0.012,0.083,0.445,0.445],"upstairs86":["lobbydoor",0.544,0.241,0.301,0.41],"postbox86":["post",0.01,0.006,0.224,0.434],"bluebird86":["post",0.503,0.331,0.267,0.457]};
function frameShot86(layer,im,n,cue){
 if(cue==='shutter86'||cue==='silence86'||cue==='stunned86'||cue==='withdraw86'){
   layer.classList.add('instant85');
   return true
 }
 const rule=cropTable86[cue];
 if(!rule)return false;
 // 替换为新画时不沿用旧原图的局部坐标。
 if(n.scene.bg!==rule[0])return true;
 layer.classList.add('sceneArt','lens86','instant85');
 layer.style.setProperty('--artEnd','1');
 const mirror=im.hasAttribute('data-room-flip');
 let lastW=-1,lastH=-1,move;
 const compose=()=>{
   const w=im.clientWidth,h=im.clientHeight;
   if(!w||!h||!im.naturalWidth||!layer.isConnected||(lastW===w&&lastH===h))return;
   const first=lastW===-1;
   if(move){move.cancel();move=null}
   lastW=w;lastH=h;
   const ratio=Math.min(w/im.naturalWidth,h/im.naturalHeight);
   const iw=im.naturalWidth*ratio,ih=im.naturalHeight*ratio;
   const x=(w-iw)/2,y=(h-ih)/2;
   const view=([,u,v,sw,sh=sw])=>{
     const a=x+iw*u,b=y+ih*v,c=iw*sw,d=ih*sh,mag=Math.min(w/c,h/d);
     const dx=mirror?-mag:mag,tx=w/2-(a+c/2)*dx,ty=h/2-(b+d/2)*mag;
     return {transform:'translate('+tx+'px,'+ty+'px) scale('+dx+','+mag+')',
       clipPath:'inset('+b+'px '+Math.max(0,w-a-c)+'px '+Math.max(0,h-b-d)+'px '+a+'px)'}
   };
   const dest=view(rule);
   im.style.transformOrigin='0 0';
   Object.assign(im.style,dest);
   if(first&&cue==='desks86'&&n.id==='yFilm_39'&&opt.delay&&!isFast()&&
      !matchMedia('(prefers-reduced-motion: reduce)').matches&&im.animate){
     move=im.animate([view(['pencilwait',.075,.066,.837]),dest],
      {duration:5100,easing:'cubic-bezier(.23,.16,.29,1)'});
   }
 };
 compose();
 if(typeof ResizeObserver==='function'){paperObserver85=new ResizeObserver(compose);paperObserver85.observe(im)}
 return true
}
function decorate85(layer,n){
 destroyPaper();
 const cue=filmCues[n.id],im=layer.querySelector('img.bg');
 if(!cue||!im)return;
 layer.dataset.frame=cue;
 if(cue==='acrossLight86'){
   if(n.scene.bg!=='acrosslane')return;
   layer.classList.add('instant85','sceneArt','lens86');
   layer.style.setProperty('--artEnd','1');
 }
 if(['postbox86','bluebird86','flyseal86','flynote86'].includes(cue)){
   if(n.scene.bg!=='post')return;
   layer.classList.add('letterRain86','sceneArt','lens86','instant85');
   layer.style.setProperty('--artEnd','1')
 }
 if(cue.startsWith('voice86_')){
   if(n.scene.bg!==(cue==='voice86_58'?'pausehand':'longtake'))return;
   layer.classList.add('sceneArt','lens86','instant85','audioTake86');
   layer.style.setProperty('--artEnd','1')
 }
 if(cue.startsWith('print86')){
   if(n.scene.bg!=='halfcurtain'||n.scene.actor||n.scene.face)return;
   layer.classList.add('sceneArt','lens86','instant85','print86Scene');
   layer.style.setProperty('--artEnd','1')
 }
 if(draftViews86[cue]){
   if(n.scene.bg!==draftViews86[cue][0]||n.scene.actor||n.scene.face)return;
   layer.classList.add('sceneArt','lens86','instant85','draft86Scene');
   layer.style.setProperty('--artEnd','1')
 }
 if(cue.startsWith('redial86')){
   if(n.scene.bg!=='repeatcall'||n.scene.actor||n.scene.face)return;
   layer.classList.add('sceneArt','lens86','instant85','redialScene86');
   layer.style.setProperty('--artEnd','1')
 }
 if(frameShot86(layer,im,n,cue))return;
 if(['jump','lips'].includes(cue))layer.classList.add('instant85');
 if(['jump','eyes','counter','waiting','pencil'].includes(cue))return;
 const crops={fallen:[.251,.398,.289],chestnut:[.075,.315,.41],wiping:[.057,.214,.468],chipphoto:[.317,.21,.432],justegg:[.086,.424,.396],lastgaze:[.266,.018,.498],schoolline:[.335,.005,.414],laughing:[.51,.06,.49],sharetea:[.106,.041,.534],lips:[.307,.155,.34],console:[.465,.229,.44],weddingview:[.55,.001,.431]};
 if(crops[cue]){
   const [left,top,span]=crops[cue];
   const crop=()=>{
    const w=im.clientWidth,h=im.clientHeight,k=Math.min(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*k,dh=im.naturalHeight*k;
    const startX=(w-dw)*.5,startY=(h-dh)*.5;
    im.style.transformOrigin='0 0';
    im.style.transform='translate('+(startX-(startX+dw*left)/span)+'px,'+(startY-(startY+dh*top)/span)+'px) scale('+1/span+')';
    im.style.clipPath='inset('+(startY+dh*top)+'px '+(startX+dw*(1-left-span))+'px '+(startY+dh*(1-top-span))+'px '+(startX+dw*left)+'px)';
   };
   crop();
   if(typeof ResizeObserver==='function'){paperObserver85=new ResizeObserver(crop);paperObserver85.observe(im)}
   return
 }
 const arrange=drawPaper85(layer,im,n,cue);
 if(typeof ResizeObserver==='function'){paperObserver85=new ResizeObserver(arrange);paperObserver85.observe(im);paperObserver85.observe(layer)}
}


// 每个镜头仅由本屏 cue 决定。图鉴不改动原图元素，切换净图、切图时随图层一起清除。
function drawPrint86(layer,im,cue){
 const gallery=layer.classList.contains('zoomPaper85'),close=cue==='print86Ink'&&!gallery;
 const stage=elem('div','paper85 print86Stage'),stock=elem('div','print86Stock');
 stage.setAttribute('aria-hidden','true');
 const photo=elem('div','print86Image');
 photo.style.backgroundImage='url('+JSON.stringify(im.src)+')';
 stock.append(photo);stage.append(stock);
 if(close||gallery){
  stock.classList.add('print86Written');
  const note=elem('div','print86Notes');
  note.setAttribute('aria-label','急诊室\n小江天睡着了。\n帘子只拉了一半。');
  // 原文只给过运动会那张的年月。日期栏保留虚焦笔迹，不把别张的日子填进来。
  const date=elem('div','print86Date');
  const trace=(wide,path)=>{
   const ns=document.querySelector('svg').namespaceURI,s=document.createElementNS(ns,'svg'),ink=document.createElementNS(ns,'path');
   s.setAttribute('viewBox','0 0 '+wide+' 38');s.setAttribute('width',wide);s.setAttribute('height','38');
   ink.setAttribute('d',path);s.append(ink);return s
  };
  date.append(trace(105,'M5 28 Q20 8 15 19 L10 31 Q19 25 27 28 Q18 18 32 11 Q42 15 31 28 L47 12 M48 29 Q65 5 65 16 Q63 24 52 30 L67 27 M74 28 C61 12 92 5 85 22 L80 29 Q90 24 99 26'),
    elem('i','','年'),trace(30,'M6 18 Q13 5 21 13 Q23 21 9 18 Q16 16 22 20 Q16 28 6 28'),
    elem('i','','月'),trace(52,'M6 19 Q21 4 16 20 L11 28 Q17 30 23 27 M29 19 Q34 8 41 10 Q45 23 29 29 L47 26'),
    elem('i','','日'),elem('b','','急诊室'));
  note.append(date);
  for(const [j,txt] of ['小江天睡着了。','帘子只拉了一半。'].entries()){
    const row=elem('div','print86Row');
    for(const [k,ch] of [...txt].entries()){
     const mark=elem('i','',ch),v=(k+j*3)%7;
     mark.style.transform='translateY('+[0,-2,2,-1,0,1,-2][v]+'px) rotate('+[-3,2,-1,1,-2,3,-2][v]+'deg)';
     row.append(mark)
    }
    note.append(row)
  }
  stock.append(note)
 }
 layer.append(stage);
 const position=()=>{
  if(!layer.isConnected)return;
  const w=im.clientWidth,h=im.clientHeight;
  if(!w||!h)return;
  Object.assign(stage.style,{left:im.offsetLeft+'px',top:im.offsetTop+'px',width:w+'px',height:h+'px'});
  // 画面保持原始宽高比。全幅看床与帘，放大后锚定相纸下沿，回看时稍向床头收。
  const tilt=gallery?0:close?-.6:-.72;
  let scale=Math.min((w-14)/1728,(h-18)/(gallery?1216:1000));
  let left=(w-1728*scale)/2,top=(h-(gallery?1216:1000)*scale)/2;
  if(close){
   scale=Math.min((w-20)/795,(h-16)/458);
   left=Math.min(-2,Math.max(w+2-1728*scale,w*.5-646*scale));
   if(1728*scale<w+4)left=(w-1728*scale)/2;
   top=h-1216*scale-Math.max(9,12*scale)
  }else if(!gallery&&cue==='print86Look'){
   scale*=1.124;
   left=(w-1644*scale)/2;top=(h-960*scale)/2
  }
  stock.style.transform='translate('+left+'px,'+top+'px) rotate('+tilt+'deg) scale('+scale+')'
 };
 position();return position
}

// 画面与笔迹共用原画坐标。翻页、读档或回看均只由当前句决定显影，不等待异步计时。
const draftViews86={
 draft86Show:['frontdraft',0,0,1672,941],
 draft86Read:['frontdraft',410,335,736,414],
 draft86Smile:['frontdraft',0,0,1672,941],
 draft86Question:['reversedraft',350,170,960,540],
 draft86Blank:['reversedraft',0,0,1672,941],
 draft86Fell:['withdrew',420,374,488,275],
 draft86Years:['thinquestion',0,0,1672,941],
 draft86Dot:['thinquestion',576,273,624,351]
};
function drawDraft86(layer,im,n,cue){
 const [art,u,v,c,d]=draftViews86[cue],story=layer.classList.contains('layer');
 const fell=art==='withdrew',old=art==='thinquestion',front=fell||art==='frontdraft';
 const plane=elem('div','paper85 draft86Paper'),ink=elem('div','draft86Ink');
 plane.setAttribute('aria-hidden','true');plane.append(ink);
 if(fell)ink.classList.add('draft86Faded');
 if(old)ink.classList.add('draft86Old');
 const svg=(host,cls,x,y,w,h,paths)=>{
  const ns=document.querySelector('svg').namespaceURI,s=document.createElementNS(ns,'svg');
  s.setAttribute('class',cls);s.setAttribute('viewBox','0 0 '+w+' '+h);
  s.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
  for(const line of paths){
   const p=document.createElementNS(ns,'path');p.setAttribute('d',line);s.append(p)
  }
  host.append(s);return s
 };
 const line=(text,x,y,size,deg,seed,cls='')=>{
  const row=elem('div','draft86Line '+cls);
  row.style.cssText='left:'+x+'px;top:'+y+'px;font-size:'+size+'px;transform:rotate('+deg+'deg) skewX(-5deg)';
  for(const [i,ch] of [...text].entries()){
   const mark=elem('i','',ch),k=(i+seed)%9;
   mark.style.transform='translateY('+[-.02,.04,0,-.03,.02,-.04,.03,0,-.01][k]+'em) rotate('+[-3,2,0,3,-2,2,-1,1,-3][k]+'deg)';
   if('，。？'.includes(ch))mark.style.width='.78em';
   row.append(mark)
  }
  ink.append(row)
 };
 if(front){
  // 晓曦已经说过的几句话。原画上圈画在小字右边，最后一行不能盖住圈。
  const first=['江天，我喜欢你。','有多喜欢呢？','刚跟你说完明天见，关了电脑，','还没走到床边，我就有点想你了。','江天，做我男朋友，好不好？'];
  const pos=[[522,159,42,-1.0,0],[535,224,38,-.6,3],[548,288,38,-1.4,5],[537,351,38,-.4,1],[540,424,39,-1.2,6]];
  first.forEach((text,i)=>line(text,...pos[i]));
  if(cue==='draft86Show'){
   // 玩家尚未读到小字。这里只留下随手写的墨迹，画面与替代文字都没有下一句。
   let strokes='';
   for(let i=0;i<18;i++){
    const x=5+i*23+(i%3),y=6+((i*7)%5);
    strokes+='M'+x+' '+y+[
     'l15 -2m-9 0l2 15m-7 -10l14 -1 -2 7 -8 0 3 -9m-7 15l11 -10 6 8',
     'q5 4 0 14l-2 1m6 -11l11 -3 -4 6 -6 8m8 -14l-3 17',
     'l2 8 7 -4m-10 7l8 -4m-2 -6l-1 14m6 -14l6 0 -4 7 1 9m-5 -8l10 6',
     'q13 -9 15 3m-17 4l14 -4 -7 7 5 6m-1 -16l-6 13',
     'l7 -3 -4 9m-3 3l8 -6 -4 12 14 -13m-6 -3l-2 11 8 3'
    ][i%5];
   }
   svg(ink,'draft86Unclear',509,520,425,30,[strokes])
  }else{
   const final=book.nodes.find(t=>t.id==='yYes_29').text;
   line(final,506,518,24,-.5,4,'draft86Last');
   first.push(final)
  }
  ink.setAttribute('aria-label',first.join('\n'));
  if(fell){
   // 地上露出的是同一张纸的正面。按四个纸角投影，保留原有折痕与纸张的旧色。
   svg(ink,'draft86Circles',943,485,120,90,[
    'M19 67 C-19 49 49 2 85 6 C134 10 90 79 37 81 C-3 83 10 40 58 18 C111 -5 137 36 83 65 C43 88 -6 68 24 37 C50 9 113 3 109 34 C106 59 33 82 17 61 C4 40 72 -4 98 25 C118 48 50 85 24 67'
   ])
  }
 }else{
  // 门缝的光与七年后的白天。两次见到的问号和下面的空白都在同一位置。
  const question=book.nodes.find(t=>t.id===(old?'eClock_37':'caught_54')).text;
  ink.setAttribute('aria-label',question);
  line(question.replace(/？$/,''),612,377,53,-.7,2,'draft86Ask');
  svg(ink,'draft86Hook',932,373,57,78,[
   'M9 19 C11 4 38 2 42 15 C47 31 20 30 24 48',
   'M23 64 Q27 61 29 65 Q26 70 23 66 Z'
  ])
 }
 layer.append(plane);
 const position=()=>{
  if(!layer.isConnected||!im.naturalWidth)return;
  const w=im.clientWidth,h=im.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*scale,ih=im.naturalHeight*scale;
  const a=(w-iw)/2,b=(h-ih)/2,x=iw/1672,y=ih/941;
  if(!story){
   plane.style.transform='translate('+(im.offsetLeft+a)+'px,'+(im.offsetTop+b)+'px) scale('+x+','+y+')';return
  }
  const k=Math.min(w/(c*x),h/(d*y)),dx=w/2-(u+c/2)*x*k,dy=h/2-(v+d/2)*y*k;
  im.style.transformOrigin='0 0';
  im.style.transform='translate('+(dx-a*k)+'px,'+(dy-b*k)+'px) scale('+k+')';
  im.style.clipPath='inset('+(b+v*y)+'px '+(a+(1672-u-c)*x)+'px '+(b+(941-v-d)*y)+'px '+(a+u*x)+'px)';
  plane.style.clipPath='inset('+v+'px '+(1672-u-c)+'px '+(941-v-d)+'px '+u+'px)';
  plane.style.transform='translate('+(im.offsetLeft+dx)+'px,'+(im.offsetTop+dy)+'px) scale('+(x*k)+','+(y*k)+')'
 };
 position();return position
}

// 旧车站旁。没有实际计时或拨号，回翻、重播和读档都只按当前镜头绘制。
function drawRedial86(layer,im,cue){
 const plane=elem('div','paper85 redialPlane86'),story=layer.classList.contains('layer');
 plane.setAttribute('aria-hidden','true');
 const ns=document.querySelector('svg').namespaceURI,screen=document.createElementNS(ns,'svg');
 screen.setAttribute('class','redialScreen86');
 screen.setAttribute('viewBox','0 0 374 738');
 screen.setAttribute('focusable','false');
 const add=(tag,attrs,t='')=>{
   const node=document.createElementNS(ns,tag);
   for(const [key,val] of Object.entries(attrs))node.setAttribute(key,val);
   if(t)node.textContent=t;
   screen.append(node)
 };
 const ink='#fffaff',soft='#c4cced',red='#ff9394',ice='#95e5db',rule='#8896c477';
 const type=(t,x,y,size,color=ink,anchor='middle',weight=500)=>
   add('text',{x,y,fill:color,'font-size':size,'font-weight':weight,'text-anchor':anchor},t);
 const icon=(d,stroke=ink,w=4,fill='none')=>
   add('path',{d,stroke,fill,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});
 const circle=(cx,cy,r,fill)=>add('circle',{cx,cy,r,fill});
 let words;
 if(cue==='redial86Unlock'){
   words='指纹解锁';
   icon('M144 437 C155 402 206 396 226 428 M133 462 C137 407 197 384 236 424 M146 477 C137 418 204 402 218 446 Q229 477 210 505 M158 490 Q152 477 156 451 C165 417 210 426 209 459 Q210 482 197 505 M175 500 Q160 480 167 451 Q171 440 184 440 Q199 442 197 461 Q195 482 183 493 M177 477 Q185 465 181 453 M231 445 Q237 475 225 489',soft,4);
   type(words,187,561,32,soft)
 }else if(cue==='redial86Log'){
   words='最近通话\n妈妈　未接\n妈妈　未接\n……\n晓曦　拨出　5 小时前';
   type('最近通话',187,189,35,ink,'middle',600);
   icon('M52 164 L40 177 L52 190',soft);
   icon('M28 212 H346 M82 290 H346 M82 368 H346 M28 424 H346',rule,1.6);
   for(const y of [261,339]){
     icon('M33 '+(y-24)+' l17 17 16 -17 M33 '+(y-24)+' h14 M33 '+(y-24)+' v14',red,4);
     type('妈妈',84,y,40,red,'start',600);
     type('未接',334,y-2,32,red,'end')
   }
   for(const x of [172,187,202])circle(x,396,3.4,soft);
   icon('M36 479 L61 454 M42 454 H61 V473',ice,4);
   type('晓曦',84,483,40,ink,'start',600);
   type('拨出',276,481,31,ice,'end');
   type('5 小时前',84,528,32,soft,'start')
 }else{
   const waiting=cue==='redial86Ring',state=waiting?'正在呼叫':'未接通';
   words='晓曦\n'+state;
   type('晓曦',187,267,58,ink,'middle',600);
   type(state,187,342,39,waiting?soft:red);
   circle(187,510,45,waiting?'#ee4456':'#4f5471');
   icon('M160 509 Q160 497 187 497 Q214 497 214 509 L214 516 Q214 519 210 519 L203 519 Q199 519 199 516 L199 510 Q187 505 175 510 L175 516 Q175 519 171 519 L164 519 Q160 519 160 516 Z','none',0,ink);
   if(!waiting){
     icon('M165 487 L209 532','#4f5471',9);
     icon('M165 487 L209 532',ink,4)
   }
 }
 screen.setAttribute('aria-label',words);
 plane.append(screen);layer.append(plane);
 // 屏幕上方的裂纹和右下侧的拇指都留在文字区以外。
 // 仅在剧情中对窄屏拉近构图，图鉴及其净图保留完整原画。
 const position=()=>{
   if(!layer.isConnected||!im.naturalWidth)return;
   const w=im.clientWidth,h=im.clientHeight;
   if(!w||!h)return;
   const base=Math.min(w/1672,h/941),x=(w-1672*base)/2,y=(h-941*base)/2;
   const s=story?Math.min(w/682,h/620,Math.max(base,.46)):base;
   const axis=(a,span,mid)=>span<=a?(a-span)/2:Math.max(a-span,Math.min(0,a/2-mid*s));
   const dx=axis(w,1672*s,943),dy=axis(h,941*s,370);
   if(story){
     const ratio=s/base;
     im.style.transformOrigin='0 0';
     im.style.transform='translate('+(dx-x*ratio)+'px,'+(dy-y*ratio)+'px) scale('+ratio+')';
     im.style.clipPath='inset('+[Math.max(0,y-dy/ratio),Math.max(0,w-x-(w-dx)/ratio),Math.max(0,h-y-(h-dy)/ratio),Math.max(0,x-dx/ratio)].join('px ')+'px)';
     plane.style.clipPath='inset('+[Math.max(0,-dy/s),Math.max(0,1672-(w-dx)/s),Math.max(0,941-(h-dy)/s),Math.max(0,-dx/s)].join('px ')+'px)'
   }
   plane.style.transform='translate('+(im.offsetLeft+dx)+'px,'+(im.offsetTop+dy)+'px) scale('+s+')'
 };
 position();return position
}
function drawPaper85(layer,im,n,cue,subject){
 if(cue.startsWith('redial86')&&n.scene.bg==='repeatcall')return drawRedial86(layer,im,cue);
 if(draftViews86[cue]&&n.scene.bg===draftViews86[cue][0])return drawDraft86(layer,im,n,cue);
 if(cue.startsWith('print86')&&n.scene.bg==='halfcurtain')return drawPrint86(layer,im,cue);
 const plane=elem('div','paper85');
 plane.setAttribute('aria-hidden','true');
 const place=(str,x,y,size,cls='',px=null)=>{
   const mark=elem('span',cls,str);
   mark.style.cssText='left:'+x+'px;top:'+y+'px;font-size:'+size+'px';
   if(px)mark.style.width=px+'px';
   plane.append(mark);return mark
 };
 if(cue.startsWith('voice86_')){
   // 病房直板机。全部坐标按原画上的液晶屏，回退与读档均以当前句子为准。
   const step=Number(cue.slice(8)),paused=step===58;
   const progress={48:3,49:6,50:8,51:10,52:13,53:22,54:24,55:27,56:30,57:33,58:33,89:35,100:1,101:3,102:5}[step];
   const volume=step===102 ? .10 : step>=89 ? .28 : .74;
   const ns=document.querySelector('svg').namespaceURI,svg=document.createElementNS(ns,'svg');
   const state=paused?'已暂停':'播放中';
   svg.setAttribute('class','voice86');
   svg.setAttribute('aria-label','剪辑版（短）\n原录音（长）　'+state+'　「删除」');
   svg.setAttribute('viewBox','0 0 346 737');
   if(paused)svg.style.clipPath='polygon(0 0,100% 0,100% 347px,310px 345px,276px 342px,247px 342px,233px 344px,226px 349px,222px 356px,221px 364px,222px 375px,226px 385px,235px 394px,247px 401px,269px 410px,310px 418px,100% 424px,100% 100%,0 100%)';
   plane.append(svg);
   const add=(tag,attrs,word='')=>{
     const item=document.createElementNS(ns,tag);
     for(const [key,value] of Object.entries(attrs))item.setAttribute(key,value);
     if(word)item.textContent=word;
     svg.append(item)
   };
   const ink='#223c4b',muted='#506673',teal='#086474',light='#9aa6ab',rule='#bfc7c4',red='#a13632';
   const type=(s,x,y,px,color=ink,anchor='start')=>add('text',{x,y,fill:color,'font-size':px,'font-weight':600,'text-anchor':anchor},s);
   const line=(x1,y1,x2,y2,stroke,w=2)=>add('line',{x1,y1,x2,y2,stroke,'stroke-width':w,'stroke-linecap':'round'});
   const icon=(d,stroke,w=4,fill='none')=>add('path',{d,fill,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});
   const dot=(cx,cy,r,fill)=>add('circle',{cx,cy,r,fill});
   const triangle=(x,y,w,c)=>add('polygon',{points:[x,y-w,x,y+w,x+w*1.6,y].join(' '),fill:c});
   icon('M43 31L29 45L43 59',teal,5);
   type('录音',173,58,38,ink,'middle');
   [286,299,312].forEach(x=>dot(x,45,3.5,teal));
   line(24,84,322,84,rule);
   // 上面的短版只留哭诉到「全忘了」，所以它的波形取自下方原录音中间的一截。
   const peaks=[31,28,46,12,26,39,18,11,31,19,27,12,21,35,46,29,17,39,52,31,22,37,14,10,23,32,24,41,19,12,28,35,22,18,14,25,33,23,32,21,28,12];
   type('剪辑版',25,133,34,muted);
   peaks.slice(6,22).forEach((h,i)=>line(28+i*7.05,169-h*.34,28+i*7.05,169+h*.34,muted,4));
   dot(292,150,26,muted);triangle(285,150,12,'#fbfaf4');
   line(24,202,322,202,rule);
   type('原录音',25,253,38,teal);
   peaks.forEach((h,i)=>line(28+i*7.05,297-h*.5,28+i*7.05,297+h*.5,i<progress?teal:light,4.4));
   const now=28+(progress-.5)*7.05;
   line(now,267,now,327,teal,2);dot(now,267,5,teal);
   type(state,25,384,35,teal);
   dot(215,371,42,teal);
   if(paused)triangle(201,371,19,'#fbfaf4');
   else [203,219].forEach(x=>add('rect',{x,y:353,width:9,height:36,rx:2,fill:'#fbfaf4'}));
   line(24,448,322,448,rule);
   icon('M27 495H36L49 484V520L36 509H27Z',muted,3,muted);
   if(volume>.2)icon('M57 493Q65 502 57 511',muted,3.5);
   if(volume>.5)icon('M64 486Q78 502 64 518',muted,3.5);
   line(94,502,313,502,rule,7);line(94,502,94+219*volume,502,teal,7);dot(94+219*volume,502,11,teal);
   // 「删除」只是手机里现有的按钮，无确认、消失或自动执行。
   icon('M110 614H142M121 608H131M114 620L116 641H136L138 620M123 623V635M130 623V635',red,3.2);
   type('删除',158,638,34,red);
   line(114,709,232,709,'#5a6263',7);
 }else if(cue==='rescue'){
   place('120',836,295,52,'emergency85');
 }else if(cue==='stillCall'){
   place('晓曦',836,338,58,'call85');
   const call=place('03:16',836,468,38,'call85 duration85');
   if(layer.classList.contains('layer')){
     const elapsed=Date.now(),tick=()=>{
       if(!call.isConnected)return;
       const sec=Math.max(0,Math.min(2,Math.floor((Date.now()-elapsed)/1000)));
       call.textContent='03:1'+(6+sec);
       if(sec<2)setTimeout(tick,Math.max(65,elapsed+(1+sec)*1000-Date.now()))
     };
     setTimeout(tick,1000)
   }else call.textContent='03:18';
 }else if(cue==='promise'){
   place('江天，我喜欢你。',638,251,41,'wishes85');
   place('有多喜欢呢？',610,314,37,'wishes85');
   place('刚跟你说完明天见，关了电脑，',778,368,35,'wishes85');
   place('还没走到床边，我就有点想你了。',820,423,35,'wishes85');
   place('江天，做我男朋友，好不好？',769,481,34,'wishes85');
   place('要是他不答应，就大大方方地祝他幸福。',690,536,25,'wishes85');
 }else if(cue==='whatIf'){
   place('万一他说好呢？',818,351,53,'whatif85');
 }else if(cue==='flipDad'||cue==='flipRing'){
   const full=cue==='flipDad';
   place('未接来电',836,full?313:337,full?27:33,'led85');
   if(full)place(n.text,836,359,43,'led85');
 }else if(cue.startsWith('proof')){
   // 陈舟截的是她的聊天画面。切回江天自己的回忆后，我方气泡换边。
   const other=['proofOpen','proofAsk','proofBoth'].includes(cue);
   const lookup=kind=>book.nodes.find(r=>filmCues[r.id]===kind)?.text||'';
   const topbar=elem('div','phoneTop85');
   topbar.append(elem('b','','‹'),elem('strong','',other?'江天':'陈舟'),elem('b','','···'));
   plane.append(topbar);
   const panel=elem('div','msgStack85');
   const bubble=(role,line,right,fail=false)=>{
     const entry=elem('div','msgRow85'+(right?' outgoing85':''));
     const who=elem('span','portraitMsg85'+(role==='舟'?' msgChen85':''),role);
     entry.append(who,elem('div','msgBubble85',line));
     if(fail)entry.append(elem('b','failed85','!'));
     panel.append(entry)
   };
   plane.append(panel);
   if(other){
     bubble('舟',lookup('proofAsk'),true);
     if(cue==='proofBoth')bubble('江',lookup('proofBoth'),false)
   }else if(cue==='proofSent'||cue==='proofFail'){
     bubble('江',lookup('proofSent'),true,cue==='proofFail')
   }
 }else if(cue==='draft'||cue==='clear'){
   layer.classList.add('instant85');
   const word=place(cue==='draft'?'好呀。':'',622,275,42,'type85');
   word.setAttribute('aria-hidden','true');
   for(const [y,x,row] of [[380,609,'QWERTYUIOP'],[436,628,'ASDFGH  L'],[493,681,'ZXCVBN ']]){
    [...row].forEach((ch,j)=>{if(ch!==' ')place(ch,x+j*51.55,y,26,'phoneKey85')});
   }
   for(const [x,y,txt] of [[617,493,'⇧'],[632,551,'123'],[821,551,'空 格'],[1007,551,'换行']])place(txt,x,y,24,'phoneKey85');
 }else if(cue==='badge'){
   place('江天',1139,516,34,'badge85');
 }else if(cue==='letterfront'){
   place('欧',643,408,112,'ink85');place('艺',788,404,112,'ink85');
   const g=place('茗',930,406,112,'ink85 smallkou85');
   g.setAttribute('aria-label',g.textContent);
   g.innerHTML='<svg viewBox="0 0 108 114" width="112" height="118" fill="none" stroke="currentColor" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21Q52 21 95 14 M31 7L37 30 M74 3L68 27 M49 32Q39 50 19 62 M43 42L79 37Q56 71 8 81 M33 55L48 63 M47 84L50 100 M48 84L68 81L67 98 M50 99L68 98"/></svg>';
   place('收',1082,415,57,'ink85');
   place('江天',1177,551,37,'ink85');
   place('10.21　→　10.24',1138,592,23,'ink85 dates85');
   place('10.27　←　10.24',1138,627,23,'ink85 dates85');
 }else if(cue==='album'||cue==='photo'){
   place(subject??albumSubject(n),842,399,73,'ink85 name85');
   if(cue==='photo'){
     const photo=art('familynew','portrait85');
     if(isFast()||!opt.delay)photo.classList.add('still85');
     plane.append(photo);
   }else if(subject===undefined){const pre=new Image();pre.src=mediaPath('familynew')}
 }else if(cue==='letterhead'){
   const dear=place('杨晓曦',550,178,56,'ink85 dear85');
   dear.style.transform='rotate(-1deg)'
 }else if(cue==='note'){
   place('艺茗，你说叫米粒好不好听？',830,516,51,'ink85 report85')
 }else if(cue==='flynote86'||cue==='flyseal86'){
   const notice=book.nodes.find(t=>t.id==='ySummer_39')?.text||'';
   place(notice,654,585,15,cue==='flyseal86'?'flynote86 noteyet86':'flynote86',364);
 }else if(cue==='acrossLight86'){
    const shutters=elem('div','blockLight86');
    // 纱窗前的球鞋和自己房间的灯不变，只让对面两扇窗熄灭。
    plane.append(shutters);
    if(!isFast()&&opt.delay&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      shutters.style.setProperty('--readBeforeLights',Math.min(2300,450+27*opt.delay)+'ms');
      shutters.classList.add('goDark86')
    }
   }else if(cue==='fieldtrip'){
   place('初三 · 春游',1122,633,25,'ink85 date85')
 }else if(cue==='numbers'){
    const slip=elem('div','minutes85');
    for(const [what,how] of [['凤仙花','一分半'],['走廊上摔破膝盖','两分钟'],['骗我周末坐窗边','两分钟'],['警车开走那天','四分钟'],['','']]){
     const row=elem('div');row.append(elem('span','',what),elem('span','',how));slip.append(row)
    }
    plane.append(slip)
 }else if(cue==='month'||cue==='year'){
   const xs=[305,447,594,740,887,1031,1206],ys=[127,219,314,410,512];
   for(let d=1;d<=31;d++){
     const idx=d+3;
     place(String(d),xs[idx%7]+9,ys[Math.floor(idx/7)]+5,24,'day85'+(idx%7>=5?' weekend85':''))
   }
   place('十二月',258,560,27,'month85');
   if(cue==='year')place(n.text,836,656,48,'ink85 remember85')
 }
 layer.append(plane);
 const arrange=()=>{
   if(!layer.isConnected||!im.naturalWidth)return;
   const w=im.clientWidth,h=im.clientHeight,scale=Math.min(w/im.naturalWidth,h/im.naturalHeight);
   
   if((cue==='flyseal86'||cue==='flynote86')&&w&&h){
     const [u,v,c,d]=cue==='flyseal86'?[146,308,1140,566]:[395,445,518,280];
     const iw=im.naturalWidth*scale,ih=im.naturalHeight*scale,
       a=(w-iw)/2,b=(h-ih)/2,x=iw/1672,y=ih/941,k=Math.min(w/(c*x),h/(d*y)),
       dx=w/2-(u+c/2)*x*k,dy=h/2-(v+d/2)*y*k;
     im.style.transformOrigin='0 0';
     im.style.transform='translate('+(dx-a*k)+'px,'+(dy-b*k)+'px) scale('+k+')';
     im.style.clipPath='inset('+(b+v*y)+'px '+(a+(1672-u-c)*x)+'px '+(b+(941-v-d)*y)+'px '+(a+u*x)+'px)';
     plane.style.transform='translate('+(im.offsetLeft+dx)+'px,'+(im.offsetTop+dy)+'px) scale('+(x*k)+','+(y*k)+')';
     return;
   }
 const smartFrame=layer.classList.contains('layer')&&(cue.startsWith('voice86_')||cue.startsWith('proof')||cue.startsWith('flip')||['rescue','stillCall','whatIf','promise'].includes(cue));
   const boost=smartFrame?Math.max(1,Math.min(cue.startsWith('voice86_')?2.25:cue.startsWith('proof')?2.10:1.65,h*.965/(im.naturalHeight*scale)||1)):1;
   if(smartFrame){im.style.transformOrigin='center';im.style.transform=boost===1?'':'scale('+boost+')'}
   const dw=im.naturalWidth*scale*boost,dh=im.naturalHeight*scale*boost;
   plane.style.transform='translate('+(im.offsetLeft+(w-dw)*.5)+'px,'+(im.offsetTop+(h-dh)*.5)+'px) scale('+(dw/1672)+','+(dh/941)+')'
 };
 arrange();
 return arrange
}
