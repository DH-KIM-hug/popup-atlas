import {catalog} from './catalog.js?v=tales29'
const appName=document.title
const el=id=>document.getElementById(id)
const library=el('library'),reader=el('reader'),canvas=el('gl'),q=el('q')
const count=catalog.length
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function remember(k,v){
  try{
    if(v===undefined)return sessionStorage.getItem(k)
    sessionStorage.setItem(k,v)
  }catch{}
}
const indexFor=id=>catalog.findIndex(b=>b[0]===id)
const url=new URL(location.href)
const player=url.searchParams.get('v')==='stage4'?'play.html?v=tales29&book=':'play.html?v=toktok1&view=popup&book='
const initial=indexFor(url.searchParams.get('book')||location.hash.slice(1)||remember('folioBook'))
let index=Math.max(0,initial),stage,ready=false,serial=0,plain=false
let curtainCall=0,open=0,want=0,yaw=0,tilt=0,shift=0,request=0,last=0,drag=null
const cards=catalog.map(([id,title,ink,n],i)=>{
  const card=document.createElement('a')
  card.href=player+id
  card.style.setProperty('--ink',ink)
  const img=new Image()
  img.alt='';img.loading='lazy';img.src='covers/'+id+'.jpg?v=tales29'
  const text=document.createElement('strong')
  text.textContent=title
  card.append(img,text)
  card.setAttribute('aria-label',title+' · '+n+'장')
  card.onclick=e=>{
    if(plain||e.button||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
    e.preventDefault();library.close();choose(i)
  }
  el('shelf').append(card)
  return card
})
function filter(){
  const normalize=s=>s.normalize('NFC').replaceAll(/\s/g,'')
  const query=normalize(q.value)
  let found=0
  for(let i=0;i<count;i++){
    const [id,title]=catalog[i]
    const alias={red_car:'이현이의빨간자동차',byeoljubu:'토끼와자라 토끼와자라의이야기',witch_candy:'사탕마녀의할로윈'}[id]
    cards[i].hidden=!normalize(title).includes(query)&&!alias?.includes(query)
    if(!cards[i].hidden)found++
  }
  document.querySelector('output').textContent=found+'편'
  el('empty').hidden=found!==0
}
q.value=remember('folioQuery')||''
q.oninput=()=>{remember('folioQuery',q.value);filter()}
q.form.onsubmit=e=>{e.preventDefault();cards.find(a=>!a.hidden)?.click()}
filter()
function browse(){
  library.showModal()
  el('close').focus({preventScroll:true})
  if(!cards[index].hidden)cards[index].scrollIntoView({block:'center'})
}
el('all').onclick=browse
el('close').onclick=()=>library.close()
library.onclick=e=>{
  const b=library.getBoundingClientRect()
  if(e.target===library&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))library.close()
}
function focusControls(){
  const shown=!!want
  el('play').hidden=el('shut').hidden=!shown
  el('open').hidden=shown
  el('open').disabled=!ready
  el('play').disabled=!ready
}
function draw(now){
  request=0
  const step=reduced.matches?1:Math.max(0,Math.min(.069,(now-last)*.001))
  last=now
  if(open!==want)open+=Math.sign(want-open)*Math.min(Math.abs(want-open),step/(reduced.matches?1:want?1.88:1.36))
  if(shift)shift-=Math.sign(shift)*Math.min(Math.abs(shift),step*3.2)
  if(!drag&&!want){
    yaw*=Math.max(0,1-step*11);tilt*=Math.max(0,1-step*11)
    if(Math.abs(yaw)+Math.abs(tilt)<.001)yaw=tilt=0
  }
  const applause=want&&open>=.885&&!reduced.matches&&curtainCall<2.1
  if(applause)curtainCall+=step
  if(open<.78||reduced.matches)curtainCall=0
  stage?.render(open,yaw,tilt,shift*easeOut(Math.abs(shift)),curtainCall)
  if(applause||open!==want||shift||(!drag&&!want&&(yaw||tilt)))request=requestAnimationFrame(draw)
}
function easeOut(u){return u*(2-u)}
function paint(){
  if(request)return
  last=performance.now();request=requestAnimationFrame(draw)
}
function unfold(target){
  if(!ready)return
  want=target
  drag=null
  const keyboard=document.activeElement.closest('footer')
  focusControls()
  if(keyboard)el(target?'play':'open').focus({preventScroll:true})
  paint()
}
function fallback(){
  plain=true
  el('loading').textContent='전체 책장에서 동화를 골라 주세요'
  el('loading').hidden=false
  document.querySelector('nav').hidden=document.querySelector('footer').hidden=true
  if(!library.open)browse()
}
async function choose(i,direction=0){
  if(plain)return
  index=(i+count)%count
  const book=catalog[index],[id,title]=book
  const current=++serial
  ready=false;drag=null;curtainCall=want=open=tilt=yaw=shift=0
  el('name').textContent=title
  el('count').textContent=(index+1)+' / '+count
  document.title=title+' · '+appName
  remember('folioBook',id)
  cards.forEach((c,i)=>c.setAttribute('aria-current',String(i===index)))
  el('motion').href='./motion.html?v=tales29#'+id+'/flow1'
  el('compare').href='./views/?v=tales29#'+id
  el('open').setAttribute('aria-label',title+' 책 펼치기')
  el('play').setAttribute('aria-label',title+' 이야기 시작')
  focusControls()
  const hint=setTimeout(()=>{if(current===serial&&!ready)el('loading').hidden=false},430)
  const photo=new Image(),players=new Image()
  photo.src='covers/'+id+'.jpg?v=tales29'
  players.src='players/'+id+'.webp?v=stage4'
  try{
    const [{theatre}]=await Promise.all([import('./theatre.js?v=toktok1'),photo.decode(),players.decode()])
    if(current!==serial)return
    stage??=theatre(canvas)
    stage.dress(book,index,photo,players)
    shift=reduced.matches?0:direction*.59
    stage.render(0,0,0,shift)
    ready=true
    focusControls()
    el('loading').hidden=true
    if(direction)paint()
    if(i!==initial||url.searchParams.has('book')||location.hash){
      url.searchParams.delete('book')
      url.hash=id
      history.replaceState(null,'',url)
    }
  }catch(err){
    if(current===serial){console.error(err);fallback()}
  }finally{clearTimeout(hint)}
}
el('open').onclick=()=>unfold(1)
el('shut').onclick=()=>unfold(0)
el('prev').onclick=()=>choose(index-1,-1)
el('next').onclick=()=>choose(index+1,1)
canvas.onpointerdown=e=>{
  if(!ready||!e.isPrimary||e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,yaw,tilt}
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  yaw=clamp(drag.yaw+dx/(want?310:740),want?-1.18:-.28,want?1.18:.28)
  tilt=clamp(drag.tilt+dy/412,want?-.215:-.31,want?.541:.279)
  paint()
}
canvas.onpointerup=e=>{
  if(!drag||!e.isPrimary)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  drag=null
  if(!want&&Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.25){
    const sign=Math.sign(dx)
    choose(index-sign,-sign);return
  }
  if(Math.hypot(dx,dy)<6){
    if(!want)unfold(1)
    else {yaw=tilt=0;curtainCall=0;paint()}
  }
  paint()
}
canvas.onpointercancel=()=>{drag=null;paint()}
addEventListener('resize',()=>{stage?.resize();paint()})
addEventListener('keydown',e=>{
  if(library.open||reader.open||e.altKey||e.ctrlKey||e.metaKey||plain)return
  if(e.key==='ArrowRight')choose(index+1,1)
  else if(e.key==='ArrowLeft')choose(index-1,-1)
  else if(e.key==='Escape'&&want)unfold(0)
  else if((e.key==='Enter'||e.key===' ')&&document.activeElement===document.body){
    e.preventDefault();el(want?'play':'open').click()
  }
})
// The existing native director accepts a context resumed in this click.
// Keep only one film alive and discard it immediately on leaving the seat.
let film
function leave(){
  if(!film)return
  film.contentWindow.__tale?.stop()
  film.remove();film=null
  const audio=window.__nativeAudioCtx
  window.__nativeAudioCtx=null
  audio?.close().catch(()=>{})
  reader.close();el('play').focus({preventScroll:true})
  paint()
}
window.__closeNative=leave
el('cancel').onclick=leave
reader.oncancel=e=>{e.preventDefault();leave()}
el('play').onclick=()=>{
  if(!ready||film)return
  const [id,title]=catalog[index]
  const AC=window.AudioContext||window.webkitAudioContext
  if(AC){
    const audio=window.__nativeAudioCtx=new AC({latencyHint:'playback'})
    audio.resume().catch(()=>{})
  }
  reader.showModal()
  el('cancel').hidden=false
  const frame=film=document.createElement('iframe')
  frame.title=title
  frame.allow='autoplay; fullscreen'
  frame.src=player+id+'&embed'
  frame.onload=()=>{
    if(film!==frame)return
    const child=frame.contentWindow
    const back=child.document.getElementById('back')
    if(!back)return
    back.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();leave()},true)
    child.addEventListener('keydown',e=>{if(e.key==='Escape')leave()})
    el('cancel').hidden=true;frame.focus()
  }
  reader.append(frame)
}
addEventListener('pagehide',leave)
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
canvas.addEventListener('webglcontextrestored',()=>{plain=false;location.reload()})
choose(index)
