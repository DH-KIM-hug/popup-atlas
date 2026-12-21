import {loadPrints} from './gardens.js?v=tales29'
import {dies} from './printshop.js?v=tales29'
import {readings,routeVoices} from './voices.js?v=tales29'
import {boot} from './paper.js?v=tales29'
import {createDirector} from '../../lib/director.js?v=fold3'
import {makeFilm} from './film.js?v=stage1'
import {prepareReader} from './sound_load.js?v=box1'
const appName=document.title
const el=id=>document.getElementById(id)
function report(error){
  el('load').textContent='이야기를 불러오지 못했어요. 다시 열어 주세요.'
  el('load').classList.remove('off')
  console.error(error)
  if(inHouse&&parent.paperHouse.accepts(window,id))parent.paperHouse.error(el('load').textContent)
}
addEventListener('unhandledrejection',event=>report(event.reason))
addEventListener('error',event=>report(event.message))
const query=new URLSearchParams(location.search)
const id=query.get('book')
const bob=query.get('model')==='bob'
const paperCast=bob&&query.get('paper')==='1'
const leafPreview=query.has('pages')||location.pathname.endsWith('/pages.html')||bob
const page=leafPreview&&id!=='three_pigs'?(await import('./repertory/leaf-score.js?v=leaf1')).leaves(id):null
const small=id==='red_car'&&(leafPreview||query.get('cast')==='kay')
const newCut=id==='red_car'&&(leafPreview||query.get('cut')==='fold')
let inHouse=false
if(query.has('house')&&query.has('embed')&&parent!==window){
  try{inHouse=parent.location.origin===location.origin&&parent.paperHouse?.accepts(window,id)}catch{}
}
const seat=inHouse?(await import('./app/seat.js?v=box1')).seat(id):null
if(!Object.hasOwn((await import('./books.js?v=tales29')).books,id))throw Error('동화를 찾을 수 없어요')
const prints=loadPrints(),sheets=dies(id)
const base=new URL('../../tales/'+id+'/script.json',import.meta.url)
const edition=id==='red_hood'?new URL('./scripts/red_hood.json?v=tales29',import.meta.url):base
const source=await (await fetch(edition)).json()
const packed=await readings(source)
const cues=[]
const staging={opening:1.4,tail:3,leads:{},pads:{}}
for(const scene of source.scenes){
  staging.leads[scene.key]=1.21
  for(const line of scene.lines){
    const voices=(line.before||[]).filter(v=>v.startsWith('vo:')).map(v=>source.vo?.[v.slice(3)]).filter(Boolean)
    if(!voices.length)continue
    const pre=Math.max(...voices.map((v,i)=>i*.9+v.dur))+.2
    staging.pads[line.id]={pre}
    voices.forEach((v,i)=>cues.push({id:line.id,v,delta:i*.9-pre+.05}))
  }
}
const title=small?'이현이의 빨간 자동차':source.title
el('title').textContent=title;document.title=small||newCut?title:title+' · '+appName
const production=(leafPreview||query.get('cut')==='stage'||location.pathname.endsWith('/theatre.html'))&&id!=='red_car'&&id!=='three_pigs'
const popup=leafPreview||production||query.get('view')==='popup'
const run=production?await import('./repertory/index.js?v=stage1'):null
const journey=popup&&id!=='three_pigs'?await import('./journey/index.js?v=journey1'):null
const drive=popup&&id==='red_car'?await import('./drive/index-leaf1.js'):null
const turns=drive&&newCut?await import('./drive/turns-leaf1.js'):null
const spreads=turns&&((h,c,tl)=>turns.spreads(h,c,tl,!!page))
const playRoad=turns?(...args)=>drive.motorway(...args,spreads):drive?.motorway
const playVersion=id==='red_car'?'drive2':id==='three_pigs'?'reeds1':'tales29'
const {default:play}=small?await import('./plays/red_car-leaf1.js'):await import('./plays/'+id+'.js?v='+playVersion)
play.prepare?.(staging,source)
const director=createDirector({base,staging,script:source})
const H=boot()
if(bob){
  const {fit}=await import('./atelier/bob/perform-cut1.js')
  H.bob=await fit(H,id,paperCast?'paper':'bob')
}
document.querySelector('canvas').replaceWith(H.renderer.domElement)
H.renderer.domElement.setAttribute('aria-label',small?title:source.title+' · '+appName)
const workshop=bob&&query.get('workshop')
if(workshop||small&&!leafPreview)el('back').textContent='‹ 인형 비교'
el('back').onclick=e=>{
  e.stopImmediatePropagation()
  if(workshop){
    location.href='./atelier/bob/'+(paperCast?'?v=cut1&paper=1#':'?v=fold2#')+id+'/'+encodeURIComponent(workshop)
    return
  }
  if(leafPreview){
    location.href='./app/room/'+(location.pathname.endsWith('/pages.html')?'pages.html':'?pages')+'#'+id
    return
  }
  if(production){location.href='./app/room/?v=stage1#'+id;return}
  location.href=small?'./atelier/?cast=kay&v=print6':'./?v='+(popup?'toktok1':'stage4')+'#'+id
}
const D=await director
for(const {id,v,delta} of cues){
  if(!D.timeline.byId[id])continue
  D.plan.push({url:new URL(v.clip,base).href,key:v.clip,t:D.timeline.byId[id].t0+delta,dur:v.dur,gain:.8,bus:'SFX'})
}
play.score?.(D,production)
journey?.score(D,id)
const company=run?.edition(H,D,id,play,page)
const labels=company?.labels||journey?.labels(D.timeline,id)
if(!D.capture){
  // The review director redirects ordinary sound URLs to the production
  // shelf. Keep these edition-specific effects with their own performance.
  const effects=new Map()
  for(const cue of D.plan){
    if(!cue.url.startsWith(new URL('effects/',import.meta.url).href))continue
    if(!effects.has(cue.url))effects.set(cue.url,fetch(cue.url).then(r=>{
      if(!r.ok)throw Error(cue.key+' '+r.status)
      return r.blob()
    }).then(blob=>URL.createObjectURL(blob)))
  }
  await Promise.all([packed?routeVoices(id,D.plan):null,...effects.values()])
  for(const cue of D.plan)if(effects.has(cue.url))cue.url=await effects.get(cue.url)
}
await prints
// The optional village performance uses this same sound clock and cast.
const road=id==='three_pigs'&&popup
  ?await import('./road/index.js?v=journey1'):null
const film=makeFilm(H,D.timeline,id,await sheets,play,road?.village,drive?null:company?()=>company:journey?.direction,playRoad)
const reader=page?(await import('./repertory/leaf.js?v=leaf1')).bindBook(H,D,film,page):null
seat?.mix(D)
const render=reader?.render??film.render
if(query.get('cast')==='earth'&&(id==='red_car'||id==='three_pigs')){
  const {fitCast}=await import('./atelier/figures.js?v=press1')
  fitCast(H,id,film.actors)
}
if(small){
  const {littleDriver}=await import('./atelier/kay-print6.js')
  film.actors.a=littleDriver(H)
}
if(id==='three_pigs'&&(leafPreview||query.get('cast')==='print')){
  const {family}=await import('./atelier/family-print6.js')
  family(H,film.actors)
}
if(D.capture)window.folio={H,film,D}
let time=0,paused=false,seeking=false,poster=true,coverAt=0
const bar=el('progress'),pause=el('pause'),duration=D.timeline.duration
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
bar.max=duration
// A link from the comparison opens on that spread. Use the director's
// measured dialogue clock so a replacement recording keeps the same link.
const chapter=D.timeline.scenes[Number(query.get('chapter'))-1]
const line=chapter?.lines[Number(query.get('line'))-1]
const offset=Number(query.get('t'))
const leaf=reader?.list[Number(query.get('turn'))-1]
const requested=leaf?Math.max(.001,leaf.t-3.4):Number.isFinite(offset)&&offset>0&&offset<duration?offset
  :line?Math.max(chapter.tIn,line.t0-.173):chapter?.tIn??0
const spread=!D.capture&&requested>0&&D.timeline.scenes.find(s=>s.tOut>requested)
if(spread){
  const start=el('start')
  start.querySelector('.go').textContent='이 장면부터 재생'
  el('chapter').textContent=(spread.index+1)+'장 · '+spread.card
  // Only chapter links need a custom offset. The director handles ?t,
  // pause and replay, including a full replay from the first chapter.
  if(offset!==requested)start.addEventListener('click',e=>{
    e.stopImmediatePropagation()
    if(!window.__tale.playing)window.__tale.play(requested)
  })
}
D.attach(H,{update(t){
  time=t;poster=document.body.classList.contains('idle')&&!paused&&!seeking
  if(!seeking)bar.value=t
  el('clock').textContent=stamp(t)+' / '+stamp(duration)
  seat?.update(t,paused||seeking)
}})
let rehearsal=null
H.setCameraController((t,dt,ctx)=>{
  if(rehearsal!==null){
    film.render(rehearsal,[],undefined,ctx)
    return
  }
  if(D.capture)window.folio.frame=at=>film.render(at,D.speakingAll(at),undefined,ctx)
  const show=poster&&!D.capture&&document.body.classList.contains('idle')
  if((!D.capture||query.has('preview'))&&!seeking&&!paused&&window.__tale?.ready){
    film.prepare(show?requested:t,ctx)
  }
  if(show&&spread){
    render(Math.min(spread.tOut-.001,requested+.357),[],undefined,ctx)
  }else render(t,D.speakingAll(t),show?coverAt:undefined,ctx)
})
H.start()
// All moving folds and joints are analytic. Large seeks can sample the final pose directly.
const clock=window.__papercraft,advance=clock.step.bind(clock)
clock.step=sec=>advance(sec,1/Math.max(1,sec))
clock.step(0)
window.addEventListener('resize',()=>clock.step(0))
if(D.capture)document.body.classList.add('capture')
function hold(){
  const at=time
  paused=true;window.__tale.stop()
  document.body.classList.remove('idle');el('start').classList.remove('on')
  window.__papercraft.restart();window.__papercraft.step(at)
  pause.textContent='▶';pause.setAttribute('aria-label','재생')
}
function resume(){
  paused=false;pause.textContent='Ⅱ';pause.setAttribute('aria-label','일시 정지')
  window.__tale.play(time>=duration?0:time)
}
pause.onclick=()=>paused?resume():hold()
bar.oninput=()=>{
  const at=Number(bar.value)
  if(!seeking){seeking=paused?'stay':'play';if(!paused)hold()}
  window.__papercraft.restart();window.__papercraft.step(at)
}
bar.onchange=()=>{const play=seeking==='play';seeking=false;if(play)resume()}
window.addEventListener('keydown',e=>{
  if(e.code==='Space'&&e.target===document.body){
    e.preventDefault()
    if(poster)el('start').click()
    else if(window.__tale.finished)el('again').click()
    else pause.click()
  }
})
if(!D.capture&&!spread){
  let last=null
  function idle(now){
    if(!poster)return
    if(last===null||!window.__tale?.ready)last=now
    if(now-last>=1000/65){
      coverAt+=Math.min(.066,(now-last)/1000)
      clock.step(0)
      last=now
    }
    requestAnimationFrame(idle)
  }
  requestAnimationFrame(idle)
}
const performanceMenu=road||journey
if(!seat&&performanceMenu&&!D.capture)performanceMenu.controls(D.timeline,{
  jump(t){
    bar.value=t
    bar.oninput()
    bar.onchange()
  },
  view(active){
    reader?.enable(active)
    film.select(active)
    clock.step(0)
  }
},labels)
if(production){
  const now=document.querySelector('.views [value="now"]')
  if(now)now.textContent='기존 연출'
}
if(newCut||production){
  const view=document.querySelector('.views [value="original"]')
  if(view)view.textContent=page?'책장 넘김':'새 연출'
}
const ready=prepareReader(D)
// Draw folded sets while the voice recordings load. This only changes the
// frame shown behind the loading card. Neither clock advances during it.
if(!D.capture&&play.rehearse){
  for(const at of play.rehearse(D.timeline)){
    rehearsal=at
    clock.step(0)
  }
  rehearsal=null
  clock.step(0)
}
await ready
seat?.connect(D,{
  pause(){if(!paused)hold()},
  play(t){
    paused=false;seeking=false;poster=false
    pause.textContent='Ⅱ';pause.setAttribute('aria-label','일시 정지')
    window.__tale.stop()
    window.__tale.play(t)
  }
})
