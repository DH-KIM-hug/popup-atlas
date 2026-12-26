import {collections} from './groups-peek1.js'
import {catalog} from '../../catalog-peek1.js'
import {programs} from '../tickets-farm1.js'

const $=id=>document.getElementById(id)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const library=new Map(catalog.map(([id,name,ink,count])=>[id,{id,name:id==='red_car'?'이현이의 빨간 자동차':name,ink,count}]))
const pilot=id=>['three_pigs','red_car'].includes(id)
const paws=new Set(['bremen','kkultteok','turnip','byeoljubu','magic_jar','rapunzel','ugly_duckling','sleeping_beauty','snow_white'])
const lane=new Set('bremen goldilocks frog gingerbread kkultteok red_hood magpie lion_mouse magic_jar sleeping_beauty ugly_duckling fox_crane hansel'.split(' '))
const photo=(id,part='')=>'repertory/'+id+part+(lane.has(id)?'-path1.webp':paws.has(id)?'-paws1.webp':['rabbit','red_hen','ant_grasshopper'].includes(id)?'-farm1.webp':'.webp?v=stage1')
// Jacket art is typeset independently. Only the three scene tickets use stills.
const jacket=(id,small=false)=>'ink/jackets/'+id+(small?'-small':'')+'.webp'
const scenes=id=>id==='red_car'?[
  {label:'냠냠, 쌔근',start:25.44,end:34.13,photo:'meal.webp'},
  {label:'나비를 따라',start:40.08,end:58.42,photo:'garden.webp'},
  {label:'잘 자, 친구들',start:410.4,end:436,photo:'dream.webp'}
]:programs[id].tickets.map((item,j)=>({...item,photo:id==='three_pigs'?'pig'+j+'.webp':photo(id,'-'+j)}))
let saved={}
try{saved=JSON.parse(localStorage.getItem('paper-room-trial'))||{}}catch{}
const prefs={music:true,effects:true,captions:true,...saved.prefs}
const likes=new Set(saved.likes),marks=saved.marks||{}
const hash=location.hash.slice(1)
let current=library.has(hash)?hash:library.has(saved.current)?saved.current:'red_car'
const volumes=$('volumes')
const input=document.querySelector('#shelf input')
// Keep unavailable entries on disk, including when a different book is read.
const recent=()=>(saved.recent||[]).filter(id=>library.has(id)).slice(0,8)
let section=new URLSearchParams(location.search).has('all')?'books':'shelf'
let slot,frame,control,timer,returnTo=0
function save(){
  try{localStorage.setItem('paper-room-trial',JSON.stringify({...saved,prefs,marks,likes:[...likes]}))}catch{}
}
function groups(){
  const ids=recent()
  return ids.length?[['recent','최근 본 동화',ids],...collections]:collections
}
const compact=value=>value.normalize('NFC').replace(/\s/g,'')
function create(tag,text){
  const node=document.createElement(tag)
  if(text!=null)node.textContent=text
  return node
}
function icon(key){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const shape=document.createElementNS(svg.namespaceURI,'use')
  shape.setAttribute('href','#'+key)
  svg.setAttribute('aria-hidden','true')
  svg.append(shape)
  return svg
}
function cover(id){
  const {name,ink}=library.get(id)
  const button=create('button'),img=new Image()
  button.dataset.id=id
  button.setAttribute('aria-current',id===current)
  button.style.setProperty('--cover',ink)
  img.alt='';img.loading='lazy';img.src=jacket(id,true)
  button.setAttribute('aria-label',name)
  button.append(img)
  button.onclick=()=>{
    saved.current=current=id
    input.blur()
    choose()
    save()
    if(matchMedia('(max-width:789px),(max-aspect-ratio:1/1)').matches)
      window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
  }
  return button
}
function collection(key,title,ids){
  const box=create('section'),head=create('h3'),button=create('button'),track=create('div')
  box.dataset.group=key
  track.className='bookList strip'
  button.append(icon(key),create('span',title),create('small',ids.length+'권'),icon('forward'))
  button.setAttribute('aria-label',title+' '+ids.length+'권 모두 보기')
  button.onclick=()=>openSection(key)
  head.append(button)
  track.append(...ids.map(cover))
  box.append(head,track)
  return box
}
function showBooks(){
  const query=compact(input.value)
  const grouped=section==='shelf'&&!query
  $('all').setAttribute('aria-pressed',grouped)
  $('likes').setAttribute('aria-pressed',section==='likes'&&!query)
  $('browse').setAttribute('aria-pressed',!grouped&&section!=='likes'&&!query)
  volumes.replaceChildren()
  if(grouped){
    volumes.append(...groups().map(g=>collection(...g)))
  }else{
    // Search the library, not the repeated appearances on home.
    let [key,title,ids]=groups().find(([id])=>id===section)||['books','모든 동화',[...library.keys()]]
    if(section==='likes') [key,title,ids]=['heart','좋아요',[...likes].filter(id=>library.has(id))]
    if(query) [key,title,ids]=['search','검색 결과',[...library.keys()].filter(id=>compact(library.get(id).name).includes(query))]
    const bar=create('h3'),back=create('button')
    bar.className='subTitle'
    back.append(icon('forward'),create('span',title),create('small',ids.length+'권'))
    back.setAttribute('aria-label',title+' '+ids.length+'권, 내 책장으로 돌아가기')
    back.onclick=()=>openSection('shelf',true)
    bar.append(back)
    volumes.append(bar)
    if(ids.length){
      const grid=create('div')
      grid.className='bookList grid'
      grid.append(...ids.map(cover))
      volumes.append(grid)
    }else{
      const msg=create('p',query?'찾는 동화가 없어요. 제목을 확인해 주세요.':'마음에 드는 동화에 하트를 눌러 보세요.')
      msg.setAttribute('role','status')
      volumes.append(msg)
    }
  }
  volumes.scrollTop=0
}
function openSection(key,restore=false){
  if(section==='shelf'&&!input.value)returnTo=volumes.scrollTop
  section=key
  input.hidden=true;input.value=''
  $('find').setAttribute('aria-expanded','false')
  showBooks()
  if(restore)volumes.scrollTop=returnTo
  if(key!=='shelf')volumes.querySelector('.subTitle button').focus({preventScroll:true})
  else $('all').focus({preventScroll:true})
}
$('browse').onclick=()=>{
  const all=['books','모든 동화',[...library.keys()]]
  $('kinds').replaceChildren(...[all,...groups()].map(([id,name,ids])=>{
    const item=create('button')
    item.append(icon(id),create('span',name),create('small',ids.length+'권'))
    item.dataset.kind=id
    item.onclick=()=>{$('directory').close();openSection(id)}
    return item
  }))
  $('directory').showModal()
}
$('find').onclick=()=>{
  input.hidden=!input.hidden
  $('find').setAttribute('aria-expanded',!input.hidden)
  if(input.hidden){input.value='';showBooks()}else input.focus()
}
input.oninput=showBooks
input.onkeydown=e=>{
  if(e.key==='Escape'&&!e.isComposing){e.preventDefault();$('find').click();$('find').focus()}
}
$('likes').onclick=()=>openSection('likes')
$('all').onclick=()=>openSection('shelf')
$('like').onclick=()=>{
  if(likes.has(current))likes.delete(current)
  else likes.add(current)
  save();choose()
  if(section==='likes')showBooks()
}
function remember(){
  // Only successful playback enters history. Changing the cover is not a read.
  if(saved.recent?.[0]===current&&saved.current===current)return
  saved.current=current
  // Limit the visible shelf to eight titles without evicting hidden records.
  let visible=0
  saved.recent=[current,...(saved.recent||[]).filter(id=>id!==current)]
    .filter(id=>!library.has(id)||++visible<=8)
  save()
  if(section==='shelf'&&!compact(input.value)){
    const row=collection('recent','최근 본 동화',recent())
    const before=volumes.querySelector('[data-group="recent"]')
    if(before)before.replaceWith(row)
    else volumes.prepend(row)
  }else if(section==='recent'&&!compact(input.value))showBooks()
}
function choose(){
  const {id,name,count}=library.get(current),mark=marks[id]
  $('title').textContent=name
  $('duration').textContent=(mark?mark.chapter+'장까지 봤어요':count+'장')+' · '+Math.round(programs[id].seconds/60)+'분'
  $('watch').querySelector('span').textContent=mark?'이어 보기':'시작하기'
  $('first').hidden=!mark
  $('like').setAttribute('aria-pressed',likes.has(id))
  $('preview').setAttribute('aria-label',name+' 재생')
  $('hero').src=jacket(id)
  for(const b of document.querySelectorAll('[data-id]'))b.setAttribute('aria-current',b.dataset.id===id)
  $('scenes').replaceChildren(...scenes(id).map((s,i)=>{
    const button=document.createElement('button'),img=new Image()
    img.alt='';img.src=s.photo
    const label=document.createElement('span'),seq=document.createElement('b')
    seq.textContent=i+1;label.textContent=s.label
    button.append(img,seq,label);button.onclick=()=>watch(s)
    return button
  }))
}
$('parentBtn').onclick=()=>$('options').showModal()
for(const field of document.querySelectorAll('#options input')){
  field.checked=prefs[field.name]
  field.onchange=()=>{prefs[field.name]=field.checked;save()}
}
function unmount(){
  clearTimeout(timer)
  const old=frame
  frame=control=null
  if(old){
    old.contentWindow.__tale?.stop()
    old.remove()
  }
  window.__nativeAudioCtx?.close().catch(()=>{})
  window.__nativeAudioCtx=null
}
function leave(){
  unmount()
  $('show').close()
  slot=null;choose()
  $('watch').focus({preventScroll:true})
}
function error(message){
  unmount()
  $('end').hidden=true
  $('loading').hidden=false
  $('loading').querySelector('p').textContent=message
  $('exit').focus()
}
function watch(part=null,start=0){
  if(frame)return
  slot=part
  $('loading').hidden=false
  $('loading').querySelector('p').textContent='동화책을 펼치고 있어요'
  $('end').hidden=true
  $('show').showModal()
  try{
    window.__nativeAudioCtx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'})
    window.__nativeAudioCtx.resume().catch(()=>{})
  }catch{error('소리를 켤 수 있는 브라우저에서 열어 주세요.');return}
  const pages=new URLSearchParams(location.search).has('pages')||location.pathname.endsWith('/pages.html')
  const path=pages?'../../pages.html?v=peek1':pilot(current)?'../../paper.html?v=print6':'../../theatre.html?v=stage1'
  const variant=current==='red_car'?'&cast=kay&cut=fold':current==='three_pigs'?'&cast=print':''
  const f=frame=document.createElement('iframe')
  f.title=library.get(current).name;f.allow='autoplay; fullscreen'
  f.src=path+'&view=popup&house&embed&book='+current+variant+'&t='+(part?.start??start)+'&cap='+Number(prefs.captions)
  f.inert=true
  timer=setTimeout(()=>error('이야기를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.'),60000)
  $('show').append(f)
}
$('exit').onclick=$('home').onclick=leave
$('show').oncancel=e=>{e.preventDefault();leave()}
$('preview').onclick=$('watch').onclick=()=>watch(null,marks[current]?.start||0)
$('first').onclick=()=>watch()
$('again').onclick=()=>{
  $('end').hidden=true
  frame.inert=false
  control.restart(slot?.start||0,slot)
}
// Keep playback, captions, seeking and the audio clock in one director.
// The experiment changes only which controls are visible while reading.
function readingView(doc){
  const sheet=doc.createElement('link')
  sheet.rel='stylesheet'
  sheet.href=new URL('reading.css',import.meta.url).href
  doc.head.append(sheet)
  const bar=doc.querySelector('#controls')
  let hide
  function reveal(){
    clearTimeout(hide)
    doc.body.classList.remove('quiet')
    hide=setTimeout(()=>{
      if(frame?.contentWindow.__tale?.playing&&!bar.matches(':focus-within'))doc.body.classList.add('quiet')
    },2300)
  }
  for(const event of ['pointerdown','pointermove','keydown','focusin'])doc.addEventListener(event,reveal)
  doc.addEventListener('pointerup',e=>{if(e.target.matches('button,input'))e.target.blur()})
  doc.getElementById('back').textContent='‹ 책장'
  doc.getElementById('pause').onblur=reveal
  reveal()
}
window.paperHouse={
  prefs,get short(){return slot},
  accepts:(w,id)=>id===current&&w===frame?.contentWindow,
  note(mark){if(!slot&&$('end').hidden){marks[current]=mark;save()}},
  loaded(api){
    clearTimeout(timer)
    remember()
    control=api
    readingView(frame.contentDocument)
    $('loading').hidden=true
    frame.inert=false;frame.focus()
  },
  error,leave,showTickets:()=>{},
  finish(){
    if(!slot){delete marks[current];save()}
    $('end').querySelector('h2').textContent=slot?slot.label+' · 끝':'이야기 끝'
    frame.inert=true;$('end').hidden=false;$('again').focus()
  }
}
window.__closeNative=leave
window.addEventListener('pagehide',()=>{if(frame)leave()})
showBooks();choose()
