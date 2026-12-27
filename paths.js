'use strict';
// 仅在打开攻略时生成索引。这里没有正常游戏的状态写入。
let pathCache;
function pathsAll(){
 if(pathCache)return pathCache;
 const lib=indexText(),keys=Array.from(lib.groups.keys());
 return pathCache=window.RAIN_PATHS.map(([code,ix])=>{
  const sections=ix.map(i=>keys[i]),last=sections.map(k=>lib.groups.get(k).at(-1));
  const turns=last.filter(n=>n.choices?.[0]?.id==='c1');
  const picks=Object.fromEntries(turns.map((n,i)=>[n.id,Number(code[i])]));
  return {sections,id:last.at(-1).id,turns,picks,code}
 })
}
function pathSet(prefix,target){
 return pathsAll().filter(r=>r.code.startsWith(prefix)&&(!target||r.sections.includes(target)))
}
function pathMenu(prefix='',target='',goBack=endingList,notice=''){
 const lib=indexText(),actual=s?.path.map(c=>c.slice(1)).join('')||'';
 const stay=s?'游戏还停在「'+E.node(book,s).chapter+'」。':'这里只试选，不会写入进度。';
 popup('按选择查路线',p=>{
  const tabs=elem('div','pathsTabs');
  tabs.append(btn('‹ 返回目录',goBack),btn('重新选',()=>pathMenu('','',goBack),'pathReset'));
  if(s?.path.length)tabs.append(btn('沿用本次选择',()=>pathMenu(s.path.map(c=>c.slice(1)).join(''),'',goBack),'fromRun'));
  const label=elem('label','pathSelect'),select=elem('select');select.setAttribute('aria-label','想经过的章节');
  const un=elem('option','','不限章节');un.value='';select.append(un)
  for(const [k]of lib.groups)select.append(Object.assign(elem('option','',sectionTitle(k)),{value:k}))
  select.value=target;
  select.onchange=()=>{
   const k=select.value;
   let common=prefix;
   while(common&&!pathSet(common,k).length)common=common.slice(0,-1)
   const matched=pathSet(common,k);
   const explain=common===prefix?'':'想看这章，得从第 '+(common.length+1)+' 次改选 '+matched[0].code[common.length]+'。'+stay;
   pathMenu(common,k,goBack,explain)
  };
  label.append(elem('span','','想经过的章节'),select);
  const lst=pathSet(prefix,target),bar=elem('div','pathTrail'),undo=btn('撤回一步',()=>pathMenu(prefix.slice(0,-1),target,goBack),'pathUndo');
  undo.disabled=!prefix;
  bar.append(elem('span','',prefix?(actual.startsWith(prefix)?'本局已选':'试选'):'从头开始'));
  for(let i=0;i<prefix.length;i++){
    const b=btn(prefix[i],()=>pathMenu(prefix.slice(0,i),target,goBack),'fixedStep');
    b.setAttribute('aria-label','重选第 '+(i+1)+' 步');b.title=lst[0].turns[i].choices[+prefix[i]-1].label;bar.append(b)
  }
  bar.append(undo);
  const main=elem('div','pathMain'),step=elem('section','pathStep'),to=elem('section','pathEnds'),current=lst[0].turns[prefix.length];
  p.append(tabs,label);
  if(notice){const msg=elem('p','pathNotice',notice);msg.setAttribute('role','status');p.append(msg)}
  const available=routeList.map((r,i)=>[i,lst.filter(x=>x.id===r.id)]).filter(([,a])=>a.length);
  const resume=()=>pathMenu(prefix,target,goBack,notice);
  const details=rows=>routeDetails(rows,0,prefix,target,resume)
  if(target){
    const quick=available.length===1?btn('查看'+destinations[available[0][1][0].id].tier+' '+pad(available[0][0]+1)+' 的走法　›',()=>details(available[0][1]),'pathQuick'):btn('查看本章的 '+available.length+' 种走向　↓',()=>{to.scrollIntoView({block:'start'});to.querySelector('button')?.focus({preventScroll:true})},'pathQuick')
    p.append(quick)
  }
  p.append(bar,main);
  main.append(step,to)
  if(current){
    step.append(elem('h3','','第 '+(prefix.length+1)+' 次选择　·　'+current.chapter),elem('p','pathQuote',current.text))
    current.choices.forEach((c,i)=>{
     const code=prefix+(i+1),next=lst.filter(r=>r.code.startsWith(code));
     const b=btn('',()=>pathMenu(code,target,goBack),'pathOption')
     b.disabled=!next.length;
     const no=routeList.map((r,j)=>next.some(x=>x.id===r.id)?pad(j+1):'').filter(Boolean)
     b.append(elem('b','',String(i+1)),elem('div','',c.label),elem('small','',no.length?'可到结局　'+no.join(' · '):'不经过所选章节'));step.append(b)
    })
    step.append(elem('p','sub','这里可以放心试选。点已选的数字可以从那一步重来，也可以直接点结局查看完整走法。'))
  }else{
    step.append(elem('h3','','这条路已经选完了'),elem('p','pathQuote',ends[lst[0].id].quote));
    const again=resume;
    const row=elem('div','actions pathLast');row.append(btn('连读全文',()=>readLines(lst[0],again)),btn('整线演出',()=>startTour(lst[0],again)),btn('直达结局',()=>startTour(lst[0],again,true)));
    step.append(endingNote(lst[0].id),row)
  }
  const mainCount=available.filter(([,r])=>destinations[r[0].id].tier==='主结局').length;
  const shortCount=available.length-mainCount;
  const counts=[mainCount&&mainCount+' 个主结局',shortCount&&shortCount+' 段尾声',lst.length+' 种走法'].filter(Boolean);
  to.append(elem('h3','',counts.join('　·　')))
  for(const [i,rows]of available){
    const b=btn('',()=>details(rows),'possibleEnd')
    const ident=elem('span','pathIdentity',destinations[rows[0].id].tier+'　'+ends[rows[0].id].title);
    ident.append(endingTag(rows[0].id));
    b.dataset.end=pad(i+1);b.append(elem('b','',pad(i+1)),ident,elem('small','',rows.length+' 种  〉'));to.append(b)
  }
 },'path')
}
function routeDetails(rows,i,prefix,target,goBack){
 const lib=indexText(),r=rows[i],actual=s?.path.map(c=>c.slice(1)).join('')||'',again=()=>routeDetails(rows,i,prefix,target,goBack)
 popup(ends[r.id].title,p=>{
  const bar=elem('div','pathsTabs'),select=elem('select');select.setAttribute('aria-label',rows.length>1?'同结局的其他走法':'当前走法');select.disabled=rows.length===1;
  rows.forEach(({code},j)=>select.append(Object.assign(elem('option','',(j+1)+' / '+rows.length+'　'+code),{value:j})))
  select.value=i;select.onchange=()=>routeDetails(rows,+select.value,prefix,target,goBack)
  bar.append(btn('‹ 返回选路',goBack,'pathsReturn'),select);p.append(bar)
  const hint=elem('p','sub',(target?'途经「'+lib.byId.get(target).chapter+'」。':'')+(rows.length>1?'可以换一条走法，看看其他细节。':'当前条件下只有这一条走法。')+'1 选上面，2 选下面。')
  const go=elem('div','actions pathLast')
  if(target)go.append(btn('从这一章演出',()=>startTour(r,again,false,target),'targetScene'))
  go.append(btn('连读全文',()=>readLines(r,again),'pathRead'),btn('整线演出',()=>startTour(r,again),'pathPlay'),btn('直达结局',()=>startTour(r,again,true),'pathEnd'))
  p.append(endingNote(r.id),hint,go)
  const steps=elem('ol','pathSteps');
  r.turns.forEach((n,j)=>{
    const li=elem('li',j<prefix.length?'entered':'')
    li.append(elem('small','',pad(j+1)+'　'+n.chapter+(j<prefix.length?(actual.startsWith(prefix.slice(0,j+1))?'　·　本局已选':'　·　试选'):'')),elem('b','','选 '+r.code[j]+'　'),document.createTextNode(n.choices[r.code[j]-1].label));steps.append(li)
  })
  p.append(steps)
 },'pathDetail')
}
