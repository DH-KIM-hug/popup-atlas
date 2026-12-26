import {catalog} from '../../catalog-peek1.js'
import {directions} from './score.js'
import {seconds} from './times.js'
const el=id=>document.getElementById(id)
const priority=['bremen','lion_mouse','three_pigs','red_hood','turnip','unicorn','witch_candy','goldilocks']
const rank=([id])=>priority.includes(id)?priority.indexOf(id):priority.length
const cards=[]
const filter=el('filter')
function clean(s){return s.normalize('NFC').replaceAll(/\s+/g,'')}
for(const [id,original,,n] of [...catalog].sort((a,b)=>rank(a)-rank(b))){
  const title=id==='red_car'?'이현이의 빨간 자동차':original
  const gold=id==='goldilocks'
  const sec=Math.round(gold?376.711:seconds[id])
  const href=gold?'https://dh-kim-hug.github.io/popup-atlas/review/play/native/studio/folio/atelier/goldilocks/?v=rods2':'play.html?v=peek1&book='+id
  const [t,,,label]=gold?[262.7,null,null,'엄마 품에 안긴 아기곰']:directions[id]
  const a=document.querySelector('template').content.firstElementChild.cloneNode(true)
  const q=s=>a.querySelector(s)
  a.id=id
  q('img').src='posters/'+id+'.webp'
  q('img').loading=cards.length<8?'eager':'lazy'
  q('.whole').href=href
  q('.whole').setAttribute('aria-label',title+' 처음부터, '+n+'장')
  q('.time').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
  q('h2').textContent=title
  q('.chapters').textContent=n+'장'
  q('.moment').href=href+'&t='+t
  q('.moment span').textContent=label
  q('.moment').setAttribute('aria-label',title+' · '+label+'부터 보기')
  cards.push([a,clean(title+original)])
  el('list').append(a)
}
function show(){
  let n=0
  for(const [a,title] of cards){
    a.hidden=!title.includes(clean(filter.value))
    if(!a.hidden)n++
  }
  el('total').textContent=n+'편'
  el('empty').hidden=n>0
}
filter.oninput=show
el('empty').querySelector('button').onclick=()=>{filter.value='';show();filter.focus()}
show()
const previous=document.getElementById(location.hash.slice(1))
if(previous?.tagName==='ARTICLE'){
  previous.scrollIntoView({block:'center'})
  previous.querySelector('a').focus({preventScroll:true})
}
