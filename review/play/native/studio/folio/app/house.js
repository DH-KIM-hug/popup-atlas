import {catalog} from '../catalog.js?v=tales29'
import {programs} from './tickets.js?v=box1'

const appName=document.title
const el=k=>document.getElementById(k)
const stage=el('stage'),shelf=el('shelf'),tickets=el('tickets'),movie=el('movie')
const limit=(v,a,b)=>Math.min(b,Math.max(a,v))
const stateKey='paper-theatre-1'
let state={}
try{state=JSON.parse(localStorage.getItem(stateKey))||{}}catch{}
const prefs={music:true,effects:true,captions:true,reduce:false,...state.prefs}
const bookmarks=state.bookmarks||{},likes=new Set(state.likes)
const index=id=>catalog.findIndex(b=>b[0]===id)
const link=new URL(location.href)
const first=[link.searchParams.get('book'),link.hash.slice(1),state.last,'three_pigs'].map(index).find(i=>i>=0)
let current=first
const selected=()=>catalog[current][0]
const quiet=matchMedia('(prefers-reduced-motion:reduce)')
const reduce=()=>quiet.matches||prefs.reduce
let writeOK=true
function save(){
  try{
    localStorage.setItem(stateKey,JSON.stringify({prefs,bookmarks,likes:[...likes],last:selected()}))
  }catch{
    writeOK=false
    el('storage').textContent='기기 저장 공간을 사용할 수 없습니다. 이 창을 닫으면 기록이 사라집니다.'
  }
}
const icon=id=>'<svg aria-hidden="true"><use href="#i-'+id+'"/></svg>'
for(const svg of document.querySelectorAll('svg'))svg.setAttribute('aria-hidden','true')
let hintTimer
function hint(msg){
  el('hint').textContent=msg
  clearTimeout(hintTimer)
  hintTimer=setTimeout(()=>el('hint').textContent='',2400)
}

// The star is skippable. Do not hold the launch picture for audio, or
// repeat it on returning from a performance, a dialog or the background.
const splash=el('splash')
let firstVisit=true
try{
  firstVisit=!sessionStorage.getItem('paperCurtain')
  sessionStorage.setItem('paperCurtain','up')
}catch{}
if(link.searchParams.has('splash'))firstVisit=true
let opened=false,skip=false
function begin(immediate=false){
  if(opened)return
  opened=true;skip=immediate
  splash.classList.add('dismiss')
  el('home').inert=false
  if(immediate)splash.hidden=true
  else setTimeout(()=>splash.hidden=true,310)
  if(installed)unfold(!immediate)
}
splash.onclick=()=>begin(true)
el('home').inert=true

let desk,installed=false,serial=0,raf=0,fold=1,angle=0,activeDrag
function paint(){
  if(!installed||movie.open)return
  desk.render(fold,angle,0)
}
function unfold(animate){
  cancelAnimationFrame(raf)
  const duration=!animate||reduce()?0:1200
  const start=performance.now()
  function open(now){
    fold=duration?limit((now-start)/duration,0,1):1
    paint()
    if(fold<1)raf=requestAnimationFrame(open)
  }
  open(start)
}
function still(){
  installed=false
  cancelAnimationFrame(raf)
  el('still').src='../covers/'+selected()+'.jpg?v=tales29'
  el('still').hidden=false
  el('name').classList.add('visible')
  stage.style.visibility='hidden'
}
function describe(){
  const [id,title,,chapters]=catalog[current],mark=bookmarks[id],liked=likes.has(id)
  const where=mark?mark.chapter+'장부터':chapters+'장'
  const span=el('watch').querySelector('span')
  span.textContent=mark?'이어 보기':'이야기 시작'
  if(mark){
    const small=document.createElement('small')
    small.textContent=where
    span.append(small)
  }
  el('watch').setAttribute('aria-label',title+' '+span.textContent)
  el('restart').hidden=!mark
  el('name').textContent=title
  el('position').textContent=chapters+'장 · 약 '+Math.max(1,Math.round(programs[id].seconds/60))+'분'
  el('love').setAttribute('aria-pressed',liked)
  el('love').setAttribute('aria-label',title+' 좋아요')
  el('moments').setAttribute('aria-label',title+' 장면표')
  document.title=title+' · '+appName
}
async function choose(n,initial=false){
  current=(n+catalog.length)%catalog.length
  const i=current,book=catalog[i],[id]=book,stamp=++serial
  cancelAnimationFrame(raf)
  activeDrag=null;angle=0;installed=false;describe();save()
  const address=new URL(location.href)
  address.searchParams.delete('book');address.searchParams.delete('splash')
  address.hash=id
  history.replaceState(null,'',address)
  const wait=setTimeout(()=>{if(stamp===serial&&!installed)still()},350)
  const cover=new Image(),print=new Image()
  cover.src='../covers/'+id+'.jpg?v=tales29'
  print.src='../players/'+id+'.webp?v=stage4'
  try{
    const [{theatre}]=await Promise.all([import('../theatre.js?v=toktok1'),cover.decode(),print.decode()])
    if(stamp!==serial)return
    desk??=theatre(stage,136)
    desk.dress(book,i,cover,print)
    installed=true
    el('still').hidden=true;stage.style.visibility=''
    el('name').classList.remove('visible')
    if(!opened){fold=0;paint()}
    else if(initial)unfold(!skip)
    else{
      fold=1;paint()
      if(!reduce())stage.animate([{opacity:.65},{opacity:1}],{duration:200,easing:'cubic-bezier(.16,1,.3,1)'})
    }
  }catch(e){
    if(stamp===serial)still()
  }finally{clearTimeout(wait)}
}
el('prev').onclick=()=>choose(current-1)
el('next').onclick=()=>choose(current+1)
stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  activeDrag=[e.pointerId,e.clientX,e.clientY]
  stage.setPointerCapture(e.pointerId)
})
stage.addEventListener('pointermove',e=>{
  if(activeDrag?.[0]!==e.pointerId||reduce()||fold!==1)return
  angle=limit((e.clientX-activeDrag[1])/innerWidth,-.18,.18)
  paint()
})
function release(e){
  if(activeDrag?.[0]!==e.pointerId)return
  const x=e.clientX-activeDrag[1],y=e.clientY-activeDrag[2]
  activeDrag=null;angle=0;paint()
  if(e.type!=='pointerup')return
  if(Math.abs(x)>Math.max(38,.09*innerWidth)&&Math.abs(x)>Math.abs(y))choose(current-Math.sign(x))
  else if(Math.abs(x)+Math.abs(y)<10&&e.clientX>innerWidth*.23&&e.clientX<innerWidth*.77){
    if(fold<1)unfold(false)
    else el('watch').click()
  }
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,release)
new ResizeObserver(()=>{if(desk&&stage.clientWidth){desk.resize();paint()}}).observe(stage)
stage.addEventListener('webglcontextlost',e=>{e.preventDefault();still()})
stage.addEventListener('webglcontextrestored',()=>choose(current))
function motion(){
  document.documentElement.classList.toggle('quiet',reduce())
  if(reduce()&&installed)unfold(false)
}
quiet.addEventListener('change',motion)
el('love').onclick=()=>{
  const id=selected()
  if(likes.has(id))likes.delete(id)
  else likes.add(id)
  describe();save()
}
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!opened){begin(true);return}
  if(!opened||document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();choose(current+(e.key==='ArrowLeft'?-1:1))
  }else if((e.key===' '||e.key==='Enter')&&e.target===document.body){
    e.preventDefault();el('watch').click()
  }
})

for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close()
let favorites=false
const filterText=t=>t.replace(/\s/g,'').normalize('NFC')
function browse(){
  const q=filterText(el('search').value)
  el('all').setAttribute('aria-pressed',!favorites)
  el('likes').setAttribute('aria-pressed',favorites)
  const books=el('books');books.replaceChildren()
  catalog.forEach(([id,title,ink],i)=>{
    if((favorites&&!likes.has(id))||!filterText(title).includes(q))return
    const button=document.createElement('button')
    button.style.setProperty('--cover',ink)
    button.setAttribute('aria-current',i===current)
    button.innerHTML='<img loading="lazy" alt="" src="../covers/'+id+'.jpg?v=tales29">'+(likes.has(id)?icon('heart'):'')+'<span></span>'
    button.lastChild.textContent=title
    button.onclick=()=>{shelf.close();choose(i);el('watch').focus({preventScroll:true})}
    books.append(button)
  })
  el('empty').textContent=books.children.length?'':q?'다른 제목으로 찾아보세요.':'책 아래 하트를 눌러 좋아하는 책을 모아 보세요.'
  shelf.scrollTop=0
}
el('library').onclick=()=>{
  el('search').value='';favorites=false
  browse();shelf.showModal()
  el('books').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'})
}
el('search').oninput=browse
el('search').onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();el('books').firstChild?.click()}
}
el('all').onclick=()=>{favorites=false;browse()}
el('likes').onclick=()=>{favorites=true;browse()}
function showTickets(){
  const id=selected()
  el('scenes').replaceChildren()
  programs[id].tickets.forEach((part,i)=>{
    const b=document.createElement('button')
    b.innerHTML='<img alt="" src="scenes/'+id+'-'+i+'.webp?v=box1"><strong></strong><span>'+icon('play')+Math.round(part.end-part.start)+'초</span>'
    b.querySelector('strong').textContent=part.label
    b.onclick=()=>{tickets.close();watch(part)}
    el('scenes').append(b)
  })
  tickets.showModal()
}
el('moments').onclick=showTickets

function hold(node,duration,act,help){
  node.style.setProperty('--hold',duration+'ms')
  let timer,pressed
  function cancel(){
    clearTimeout(timer);pressed=false;node.classList.remove('holding')
  }
  function press(){
    if(pressed)return
    pressed=true;node.classList.add('holding')
    timer=setTimeout(()=>{cancel();act()},duration)
  }
  function end(){if(pressed)help();cancel()}
  node.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    node.setPointerCapture(e.pointerId);press()
  }
  node.onpointermove=e=>{
    if(!pressed)return
    const r=node.getBoundingClientRect()
    if(e.clientX<r.left-6||e.clientX>r.right+6||e.clientY<r.top-6||e.clientY>r.bottom+6)cancel()
  }
  node.oncontextmenu=e=>e.preventDefault()
  node.onpointerup=end;node.onpointercancel=node.onlostpointercapture=node.onblur=cancel
  node.onkeydown=e=>{
    if(!['Enter',' '].includes(e.key))return
    e.preventDefault()
    if(!e.repeat)press()
  }
  node.onkeyup=e=>{if(['Enter',' '].includes(e.key))end()}
  return cancel
}
let gateClean=[]
function challenge(){
  gateClean.forEach(f=>f());gateClean=[]
  const num=()=>3+Math.floor(Math.random()*7)
  const a=num(),b=num(),answers=new Set([a*b])
  while(answers.size<4)answers.add((num()+1)*num())
  el('sum').textContent=a+' × '+b+' = ?'
  el('answers').replaceChildren()
  for(const answer of [...answers].sort((a,b)=>a-b)){
    const node=document.createElement('button')
    node.textContent=answer
    gateClean.push(hold(node,1500,()=>{
      if(!el('gate').open)return
      if(answer!==a*b){
        el('try').textContent='새 문제의 답을 골라 주세요.'
        challenge()
        el('answers').firstChild.focus()
      }else{
        el('gate').close()
        el('options').showModal()
      }
    },()=>el('try').textContent='아래 선이 끝에 닿을 때까지 눌러 주세요.'))
    el('answers').append(node)
  }
}
hold(el('parent'),1000,()=>{
  hint('');el('try').textContent='';challenge();el('gate').showModal()
},()=>hint('보호자님은 1초 동안 길게 눌러 주세요.'))
el('gate').onclose=()=>gateClean.forEach(f=>f())
for(const key of ['captions','music','effects','reduce']){
  const input=el(key)
  input.checked=prefs[key]
  input.onchange=()=>{prefs[key]=input.checked;save();motion()}
}

// Keep the audio context resumed by the user's original tap. Tear down
// that context, the child renderer and its event listeners together.
let frame,control,timeout,short,at
function teardown(){
  clearTimeout(timeout)
  const old=frame
  frame=null;control=null
  if(old){
    try{old.contentWindow.__tale?.stop()}catch{}
    old.remove()
  }
  const audio=window.__nativeAudioCtx
  window.__nativeAudioCtx=null
  audio?.close().catch(()=>{})
}
function leave(){
  teardown()
  if(movie.open)movie.close()
  short=null
  describe();paint();el('watch').focus({preventScroll:true})
}
function error(msg){
  teardown()
  el('load').hidden=false
  el('status').textContent=msg
  el('retry').hidden=false
  el('retry').focus()
}
function finish(){
  if(!short){
    delete bookmarks[selected()];save()
  }
  frame.inert=true
  el('endTitle').textContent=short?short.label:'이야기 끝'
  el('keep').hidden=!short||short.end>=programs[selected()].seconds-1
  el('outro').hidden=false;el('again').focus()
}
function resume(next){
  const offset=next?short.end:short?.start||0
  if(next)short=null
  frame.inert=false
  el('outro').hidden=true
  control.restart(offset,short)
}
el('again').onclick=()=>resume(false)
el('keep').onclick=()=>resume(true)
el('more').onclick=()=>{leave();showTickets()}
el('return').onclick=el('cancel').onclick=leave
movie.oncancel=e=>{e.preventDefault();leave()}
el('retry').onclick=()=>watch(short,at)
function watch(part=null,start=0){
  if(frame)return
  short=part;at=short?.start??start
  el('retry').hidden=el('outro').hidden=true
  el('load').hidden=false;el('status').textContent='무대를 준비하고 있어요'
  if(!movie.open)movie.showModal()
  el('cancel').focus()
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC){error('소리를 켤 수 있는 브라우저에서 열어 주세요.');return}
  try{
    const audio=window.__nativeAudioCtx=new AC({latencyHint:'playback'})
    audio.resume().catch(()=>{})
  }catch{error('소리를 준비하지 못했어요.');return}
  const f=frame=document.createElement('iframe')
  f.title=catalog[current][1];f.allow='autoplay; fullscreen'
  f.src='../play.html?v=toktok1&house&embed&view=popup&book='+selected()+'&t='+at+'&cap='+(prefs.captions?1:0)
  f.inert=true
  f.onload=()=>{
    if(frame!==f||control)return
    if(!f.contentDocument?.getElementById('start'))error('동화를 불러오지 못했어요. 연결을 확인해 주세요.')
  }
  timeout=setTimeout(()=>{if(f===frame&&!control)error('연결이 느려요. 다시 열어 주세요.')},45000)
  movie.prepend(f)
}
el('watch').onclick=()=>watch(null,bookmarks[selected()]?.start||0)
el('restart').onclick=()=>watch()
window.paperHouse={
  prefs,get short(){return short},
  accepts:(w,id)=>frame?.contentWindow===w&&id===selected(),
  loaded(api){
    clearTimeout(timeout)
    control=api
    el('load').hidden=true;frame.inert=false;frame.focus()
  },
  note(mark){
    if(!short&&frame&&el('outro').hidden){bookmarks[selected()]=mark;save()}
  },
  leave,error,finish,showTickets
}
window.__closeNative=leave
window.addEventListener('pagehide',e=>{
  if(movie.open)leave()
  if(!e.persisted)desk?.dispose()
})
window.addEventListener('hashchange',()=>{
  const i=index(location.hash.slice(1))
  if(i<0||i===current)return
  if(movie.open)leave()
  for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close()
  choose(i)
})
window.addEventListener('offline',()=>hint('동화를 새로 열려면 인터넷에 연결해 주세요.'))
motion()
choose(current,true)
if(!writeOK)hint('기기 저장 공간을 사용할 수 없어요.')
if(firstVisit&&!reduce()){
  splash.focus({preventScroll:true})
  setTimeout(()=>begin(),1000)
}else begin(true)
const measure=document.createElement('span')
measure.className='measure'
measure.ariaHidden='true'
document.body.append(measure)
new ResizeObserver(([entry])=>{
  document.documentElement.classList.toggle('large',entry.contentRect.width>20)
}).observe(measure)
