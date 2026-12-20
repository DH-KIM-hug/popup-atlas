import {catalog} from '../../catalog.js?v=tales29'
import {programs} from '../tickets.js?v=box1'

const $=id=>document.getElementById(id)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const library=new Map(catalog.map(([id,name,ink,count])=>[id,{id,name:id==='red_car'?'이현이의 빨간 자동차':name,ink,count}]))
const isNew=id=>['three_pigs','red_car'].includes(id)
const image=id=>isNew(id)?id+'.webp':'../../covers/'+id+'.jpg?v=tales29'
const scenes=id=>id==='red_car'?[
  {label:'냠냠, 쌔근',start:25.44,end:34.13,photo:'meal.webp'},
  {label:'나비를 따라',start:40.08,end:58.42,photo:'garden.webp'},
  {label:'잘 자, 친구들',start:410.4,end:436,photo:'dream.webp'}
]:programs[id].tickets.map((item,j)=>({...item,photo:id==='three_pigs'?'pig'+j+'.webp':'../scenes/'+id+'-'+j+'.webp?v=box1'}))
let saved={}
try{saved=JSON.parse(localStorage.getItem('paper-room-trial'))||{}}catch{}
const prefs={music:true,effects:true,captions:true,...saved.prefs}
const likes=new Set(saved.likes),marks=saved.marks||{}
const hash=location.hash.slice(1)
let current=library.has(hash)?hash:library.has(saved.current)?saved.current:'red_car'
let onlyLikes=false,slot,frame,control,timer
function save(){
  try{localStorage.setItem('paper-room-trial',JSON.stringify({prefs,current,marks,likes:[...likes]}))}catch{}
}
for(let i=0;i<17;i++){
  const star=document.createElementNS('http://www.w3.org/2000/svg','path')
  star.setAttribute('d','M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z')
  star.setAttribute('transform','translate('+(32+i*36)+',14) scale('+(i%4?.53:1)+')')
  $('stars').append(star)
}
const input=document.querySelector('#shelf input')
function showBooks(){
  $('all').setAttribute('aria-pressed',!onlyLikes)
  $('likes').setAttribute('aria-pressed',onlyLikes)
  const query=input.value.replaceAll(' ','')
  const entries=[...library.values()].filter(({id,name})=>(!onlyLikes||likes.has(id))&&name.replaceAll(' ','').includes(query))
  const row=$('volumes')
  row.replaceChildren()
  if(!entries.length){
    row.textContent=query?'제목을 다시 확인해 주세요.':'마음에 드는 동화에 하트를 눌러 보세요.'
  }
  let shelf
  for(const [i,{name,id,ink}] of entries.entries()){
    if(i%3===0){
      shelf=document.createElement('div')
      shelf.className='shelfRow'
      row.append(shelf)
    }
    const button=document.createElement('button')
    button.dataset.id=id
    button.setAttribute('aria-current',id===current)
    button.style.setProperty('--cover',ink)
    const cover=new Image()
    cover.alt='';cover.loading='lazy';cover.src=image(id)
    const label=document.createElement('span')
    label.textContent=name
    button.append(cover,label)
    button.onclick=()=>{
      current=id
      if(!input.hidden){input.blur()}
      choose()
      save()
      if(matchMedia('(max-width:789px),(max-aspect-ratio:1/1)').matches)
        window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
    }
    shelf.append(button)
  }
  row.scrollTop=0
}
function choose(){
  const {id,name,count}=library.get(current),mark=marks[id]
  $('title').textContent=name
  $('duration').textContent=(mark?mark.chapter+'장까지 봤어요':count+'장')+' · '+Math.round(programs[id].seconds/60)+'분'
  $('watch').querySelector('span').textContent=mark?'이어 보기':'시작하기'
  $('first').hidden=!mark
  $('like').setAttribute('aria-pressed',likes.has(id))
  $('preview').setAttribute('aria-label',name+' 재생')
  $('hero').src=image(id)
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
$('find').onclick=()=>{
  input.hidden=!input.hidden
  $('find').setAttribute('aria-expanded',!input.hidden)
  if(input.hidden){input.value='';showBooks()}else input.focus()
}
input.oninput=showBooks
$('likes').onclick=()=>{onlyLikes=true;showBooks()}
$('all').onclick=()=>{onlyLikes=false;input.value='';showBooks()}
$('like').onclick=()=>{
  if(likes.has(current))likes.delete(current)
  else likes.add(current)
  save();choose()
  if(onlyLikes)showBooks()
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
  $('loading').querySelector('p').textContent='종이 무대를 펼치고 있어요'
  $('end').hidden=true
  $('show').showModal()
  try{
    window.__nativeAudioCtx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'})
    window.__nativeAudioCtx.resume().catch(()=>{})
  }catch{error('소리를 켤 수 있는 브라우저에서 열어 주세요.');return}
  const path='../../paper.html?v=print6'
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
