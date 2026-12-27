import {catalog} from '../../../catalog-peek1.js'
import {collections} from '../groups-peek1.js'
import {programs} from './tickets.js'
import {performanceView} from './performance.js'

const $=id=>document.getElementById(id)
const order=['bremen','red_hood','three_pigs','lion_mouse','red_car','witch_candy','unicorn','rabbit','cinderella','turnip','kkultteok','goldilocks']
const rank=id=>order.includes(id)?order.indexOf(id):order.length
const books=new Map([...catalog].sort(([a],[b])=>rank(a)-rank(b)).map(([id,name,,count])=>[id,{id,name,count}]))
const ids=[...books.keys()]
const labels=id=>'letters/'+id+(['rabbit','princess_pea'].includes(id)?'.svg':'.webp')
const art=(id,small=false)=>'scenery/'+id+(small?'-small':'')+'.webp'
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const stage=$('stage'),search=document.querySelector('[type=search]'),searchline=search.parentElement
const result=document.querySelector('.result')
const normalize=s=>s.normalize('NFC').replace(/\s/g,'')
// Seed the preview from the reader without writing over its history.
const key='paper-matinee-preview'
function read(){
  try{return JSON.parse(localStorage.getItem(key)??localStorage.getItem('paper-room-trial'))||{}}catch{return {}}
}
function save(changes){
  try{localStorage.setItem(key,JSON.stringify({...read(),...changes}))}catch{}
}
const likes=new Set(read().likes)
const prefs={music:true,effects:true,captions:true,...read().prefs}
const recent=()=>(read().recent||[]).filter(id=>books.has(id)).slice(0,8)
const groups=new Map([['all',['모든 공연',ids]],...collections.map(([id,title,list])=>[id,[title,list.filter(k=>books.has(k))]])])
function initial(){
  const pinned=location.hash.slice(1)
  if(books.has(pinned))return pinned
  const last=read().current
  return books.has(last)?last:ids[0]
}
let current,requested,shown,revision=0,mode='all'
const posters=new Map()
function image(src,small=false){
  const img=new Image()
  img.alt=''
  if(small)img.loading='lazy'
  img.src=window.matineeImages?.[src]??src
  return img
}
function poster(id){
  const b=document.createElement('button')
  b.className='poster'
  b.dataset.id=id
  b.setAttribute('aria-label',books.get(id).name)
  b.append(image(art(id,true),true),image(labels(id),true),$('like').firstElementChild.cloneNode(true))
  b.children[1].className='letters'
  b.onclick=()=>{select(id);window.scrollTo({top:0,behavior:'instant'})}
  posters.set(id,b)
  return b
}
function refresh(){
  if(!current)return
  for(const [id,b] of posters){
    b.setAttribute('aria-current',String(id===current))
    b.lastElementChild.style.display=likes.has(id)?'block':'none'
  }
  $('like').setAttribute('aria-pressed',String(likes.has(current)))
  const mark=read().marks?.[current]
  $('watch').querySelector('span').textContent=mark?'이어 보기':'공연 보기'
  const length=programs[current].seconds
  $('length').textContent=(mark?mark.chapter+'장까지 봤어요':books.get(current).count+'장')+' · '+Math.round(length/60)+'분'
}
function filter(next=mode){
  mode=next
  const find=mode==='search',liked=mode==='liked'
  const term=normalize(search.value)
  const query=id=>normalize(books.get(id).name).includes(term)||
    (id==='red_car'&&normalize('이현이의 빨간 자동차').includes(term))
  shown=find?ids.filter(query):liked?ids.filter(id=>likes.has(id)):mode==='recent'?recent():groups.get(mode)[1]
  $('find').setAttribute('aria-expanded',String(find))
  $('likes').setAttribute('aria-pressed',String(liked))
  searchline.hidden=!find
  result.hidden=!liked
  result.querySelector('h2').textContent='좋아요 '+shown.length+'편'
  $('genres').hidden=find||liked
  for(const b of $('genres').children){
    b.setAttribute('aria-pressed',String(b.dataset.genre===mode))
    if(b.dataset.genre==='recent')b.hidden=!recent().length
  }
  $('posters').replaceChildren(...shown.map(id=>posters.get(id)||poster(id)))
  $('empty').hidden=shown.length>0
  $('empty').textContent=liked?'좋아하는 공연에 하트를 눌러 보세요.':'찾는 공연이 없어요. 제목을 확인해 주세요.'
  refresh()
}
const paint=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
async function select(id,{saveChoice=true}={}){
  if(!books.has(id)||requested===id)return
  const token=++revision
  requested=id
  $('notice').hidden=true
  stage.setAttribute('aria-busy','true')
  const picture=image(art(id)),title=image(labels(id))
  const {name}=books.get(id)
  title.alt=name
  const changing=!!current&&!reduced.matches
  // In reduced motion, conceal only the atomic swap, with no travel.
  if(changing)stage.classList.add('closed')
  // Wait for the actual travel, including an interrupted reversal. Never
  // uncover an old title over a new scene, even after rapid selections.
  const travel=()=>Promise.all([...stage.querySelectorAll('.traveller')].flatMap(el=>el.getAnimations().map(a=>a.finished.catch(()=>{}))))
  try{
    await Promise.all([picture.decode(),title.decode(),changing?travel():null])
    if(token!==revision)return
    if(changing)await paint()
    if(token!==revision)return
    if(current&&!changing)stage.classList.add('closed')
    current=id
    $('picture').replaceChildren(picture)
    $('picture').setAttribute('aria-label',name+' 공연 보기')
    stage.querySelector('h1').replaceChildren(title)
    if(saveChoice){
      history.replaceState(null,'','#'+id)
      save({current})
    }
    refresh()
  }catch{
    if(token!==revision)return
    requested=current
    $('notice').textContent='무대 그림을 불러오지 못했어요. 다시 골라 주세요.'
    $('notice').hidden=false
  }finally{
    if(token===revision){
      if(changing)await paint()
      if(token===revision){
        stage.classList.remove('closed')
        stage.setAttribute('aria-busy','false')
      }
    }
  }
}
function step(d){
  const list=shown.length>1?shown:ids
  const i=list.indexOf(requested)
  select(list[i===-1?(d===1?0:list.length-1):(i+d+list.length)%list.length])
}
$('logo').onclick=e=>{
  e.preventDefault()
  cancel()
  select(ids[0])
}
$('prev').onclick=()=>step(-1)
$('nextShow').onclick=()=>step(1)
let touch
stage.addEventListener('touchstart',e=>touch=e.touches.length===1?e.touches[0]:null,{passive:true})
stage.addEventListener('touchend',e=>{
  if(!touch)return
  const point=e.changedTouches[0],dx=point.clientX-touch.clientX,dy=point.clientY-touch.clientY
  if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.5)){e.preventDefault();step(dx<0?1:-1)}
  touch=null
},{passive:false})
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||e.target===search)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    step(e.key==='ArrowLeft'?-1:1)
    window.scrollTo({top:0})
  }
})
for(const [id,[name]] of [...groups,['recent',['최근 본 공연']]]){
  const b=document.createElement('button')
  b.dataset.genre=id;b.textContent=name
  if(id==='all'){
    const count=document.createElement('small')
    count.textContent=ids.length
    b.append(count)
  }
  b.onclick=()=>filter(id)
  $('genres').append(b)
}
$('like').onclick=()=>{
  if(!current||current!==requested)return
  if(likes.has(current))likes.delete(current)
  else likes.add(current)
  save({likes:[...likes]})
  mode==='liked'?filter():refresh()
}
$('likes').onclick=()=>{
  filter(mode==='liked'?'all':'liked')
  if(mode==='liked')$('house').scrollIntoView({block:'start'})
}
$('find').onclick=()=>{
  if(mode==='search'){cancel();return}
  search.value=''
  filter('search')
  search.focus({preventScroll:true})
  searchline.scrollIntoView({block:'start'})
}
function cancel(){filter('all');$('find').focus({preventScroll:true});window.scrollTo({top:0})}
$('cancel').onclick=$('all').onclick=cancel
search.oninput=()=>filter()
search.onkeydown=e=>{if(e.key==='Escape'&&!e.isComposing){e.preventDefault();cancel()}}
$('parentBtn').onclick=()=>$('options').showModal()
for(const field of document.querySelectorAll('#options input')){
  field.checked=prefs[field.name]
  field.onchange=()=>{prefs[field.name]=field.checked;save({prefs})}
}
$('scenes').onclick=()=>{
  if(!current||current!==requested)return
  $('actTitle').textContent=books.get(current).name
  const photo=(id,i)=>{
    if(id==='red_car')return '../'+['meal','garden','dream'][i]+'.webp'
    if(id==='three_pigs')return '../pig'+i+'.webp'
    const lane='bremen goldilocks frog gingerbread kkultteok red_hood magpie lion_mouse magic_jar sleeping_beauty ugly_duckling fox_crane hansel'.split(' ')
    const paws='bremen kkultteok turnip byeoljubu magic_jar rapunzel ugly_duckling sleeping_beauty snow_white'.split(' ')
    const version=lane.includes(id)?'-path1':paws.includes(id)?'-paws1':['rabbit','red_hen','ant_grasshopper'].includes(id)?'-farm1':''
    return '../repertory/'+id+'-'+i+version+'.webp'
  }
  const moments=current==='red_car'?[{label:'냠냠, 쌔근',ch:1,start:25.44,end:34.13},{label:'나비를 따라',ch:2,start:40.08,end:58.42},{label:'잘 자, 친구들',ch:11,start:410.4,end:436}]:programs[current].tickets
  $('moments').replaceChildren(...moments.map(({label,start,end,ch},i)=>{
    const item=document.createElement('button'),text=document.createElement('span'),chapter=document.createElement('small')
    chapter.textContent=ch+'장'
    text.append(chapter,label);item.append(image(photo(current,i)),text)
    item.onclick=()=>{ $('acts').close();watch(start,end) }
    return item
  }))
  $('acts').showModal()
}
const perform=performanceView($,prefs,read,save,()=>{filter();$('watch').focus({preventScroll:true})})
function watch(start,end){
  if(!current||current!==requested)return
  perform(books.get(current),start??read().marks?.[current]?.start??0,end)
}
$('first').onclick=()=>{$('acts').close();watch(0)}
$('picture').onclick=$('watch').onclick=()=>watch()
addEventListener('hashchange',()=>select(initial()))
await select(initial(),{saveChoice:false})
filter()
