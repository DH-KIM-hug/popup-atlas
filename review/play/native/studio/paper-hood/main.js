import {boot,sample} from './stock.js?v=folio4'
import { createDirector,buildTimeline } from '../../lib/director.js'
import { STAGING } from '../../tales/red_hood/staging.js'
import { makeFilm } from './film.js?v=folio4'
const el=id=>document.getElementById(id)
const director= createDirector({
  base:new URL('../../tales/red_hood/tale.js',import.meta.url).href,staging:STAGING,
  speakers:{hood:'빨간 모자',mama:'엄마',granny:'할머니',hunter:'사냥꾼',wolf:'늑대'}
})
const H=boot()
document.querySelector('canvas').replaceWith(H.renderer.domElement)
H.renderer.domElement.setAttribute('aria-label','빨간 모자 종이 그림동화')
el('back').onclick=e=>{e.stopImmediatePropagation();location.href='../../../'}
const film=H.flags.TEST?null:makeFilm(H)
const D=await director
// Keep the choreography aligned if audio editing adds a gap anywhere in the narration.
const beats=buildTimeline(D.script,STAGING).segs
function sceneTime(t){
  const i=D.timeline.segs.findIndex(s=>s.t1>=t)
  if(i<0)return t+beats.at(-1).t1-D.timeline.segs.at(-1).t1
  const actual=D.timeline.segs[i]
  if(t>=actual.t0||!i)return t+beats[i].t0-actual.t0
  const prev=D.timeline.segs[i-1].t1
  return beats[i-1].t1+(t-prev)/(actual.t0-prev)*(beats[i].t0-beats[i-1].t1)
}
let time=0,paused=false,seeking=false,poster=true,coverAt=0
const bar=el('progress'),pause=el('pause'),duration=D.timeline.duration
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
bar.max=duration
D.attach(H,{update(t){
  time=t;poster=document.body.classList.contains('idle')&&!paused&&!seeking
  if(!seeking)bar.value=t
  el('clock').textContent=stamp(t)+' / '+stamp(duration)
}})
if(H.flags.TEST)sample(H)
else H.setCameraController((t,dt,ctx)=>{
  const show=poster&&!D.capture&&document.body.classList.contains('idle')
  film.render(sceneTime(t),D.speaking(t),show?coverAt:undefined,ctx)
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
  let last=0
  function idle(now){
    if(!poster)return
    if(now-last>50){coverAt+=1/19;clock.step(0);last=now}
    requestAnimationFrame(idle)
  }
  requestAnimationFrame(idle)
}
await D.ready()
