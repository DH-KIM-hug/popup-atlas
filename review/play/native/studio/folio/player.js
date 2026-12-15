import {dies} from './printshop.js?v=tales20'
import {readings,routeVoices} from './voices.js?v=tales20'
import {boot} from './paper.js?v=tales20'
import {createDirector} from '../../lib/director.js?v=fold3'
import {makeFilm} from './film.js?v=tales20'
const el=id=>document.getElementById(id)
function report(error){
  el('load').textContent='이야기를 불러오지 못했어요. 다시 열어 주세요.'
  el('load').classList.remove('off')
  console.error(error)
}
addEventListener('unhandledrejection',event=>report(event.reason))
addEventListener('error',event=>report(event.message))
const id=new URLSearchParams(location.search).get('book')
if(!Object.hasOwn((await import('./books.js?v=tales20')).books,id))throw Error('동화를 찾을 수 없어요')
const sheets=dies(id)
const base=new URL('../../tales/'+id+'/script.json',import.meta.url)
const edition=id==='red_hood'?new URL('./scripts/red_hood.json?v=tales20',import.meta.url):base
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
el('title').textContent=source.title;document.title=source.title+' · 종이 극장'
const scripts=['witch_candy','goldilocks','three_pigs','wolf_goats','sunmoon','ant_grasshopper','beauty_beast','bremen','byeoljubu','cinderella','elves_shoemaker','fox_crane','frog','frog_prince','gingerbread','hansel','heungbu','kkultteok','kongjwi','lion_mouse','little_mermaid','magic_jar','magpie','night_before','nutcracker','patjuk','princess_pea','rabbit','rapunzel','red_hen','sleeping_beauty','snow_white','sun_wind','turnip','ugly_duckling','unicorn','red_car','red_hood']
const play=scripts.includes(id)?(await import('./plays/'+id+'.js?v=tales20')).default:null
play?.prepare?.(staging,source)
const director=createDirector({base,staging,script:source})
const H=boot()
document.querySelector('canvas').replaceWith(H.renderer.domElement)
H.renderer.domElement.setAttribute('aria-label',source.title+' 종이 그림동화')
el('back').onclick=e=>{e.stopImmediatePropagation();location.href='./'}
const D=await director
for(const {id,v,delta} of cues){
  if(!D.timeline.byId[id])continue
  D.plan.push({url:new URL(v.clip,base).href,key:v.clip,t:D.timeline.byId[id].t0+delta,dur:v.dur,gain:.8,bus:'SFX'})
}
play?.score?.(D)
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
const film=makeFilm(H,D.timeline,id,await sheets,play)
if(D.capture)window.folio={H,film,D}
let time=0,paused=false,seeking=false,poster=true,coverAt=0
const bar=el('progress'),pause=el('pause'),duration=D.timeline.duration
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
bar.max=duration
D.attach(H,{update(t){
  time=t;poster=document.body.classList.contains('idle')&&!paused&&!seeking
  if(!seeking)bar.value=t
  el('clock').textContent=stamp(t)+' / '+stamp(duration)
}})
let rehearsal=null
H.setCameraController((t,dt,ctx)=>{
  if(rehearsal!==null){
    film.render(rehearsal,[],undefined,ctx)
    return
  }
  if(D.capture)window.folio.frame=at=>film.render(at,D.speakingAll(at),undefined,ctx)
  const show=poster&&!D.capture&&document.body.classList.contains('idle')
  film.render(t,D.speakingAll(t),show?coverAt:undefined,ctx)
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
if(!D.capture){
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
const ready=D.ready()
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
