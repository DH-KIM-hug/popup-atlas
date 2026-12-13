import { T, seed } from './forms.js'
import { createDirector,buildTimeline } from '../../lib/director.js'
import { STAGING } from '../../tales/red_hood/staging.js'
import { makeFilm } from './film.js'
const el=id=>document.getElementById(id)
const canvas=document.querySelector('canvas')
const rand=seed(456), paper=document.createElement('canvas')
paper.width=paper.height=192
const g=paper.getContext('2d')
for(let x=0;x<192;x++)for(let y=0;y<192;y++){
  const c=rand()*255
  g.fillStyle='rgb('+c+','+c+','+c+')';g.fillRect(x,y,1,1)
}
el('grain').style.setProperty('--paper','url('+paper.toDataURL()+')')
el('back').onclick=e=>{e.stopImmediatePropagation();location.href='../../../'}
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
const film=makeFilm(renderer)
const D=await createDirector({
  base:new URL('../../tales/red_hood/tale.js',import.meta.url).href,staging:STAGING,
  speakers:{hood:'빨간 모자',mama:'엄마',granny:'할머니',hunter:'사냥꾼',wolf:'늑대'}
})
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
let time=0,tick,reset,paused=false,seeking=false,poster=true
const bar=el('progress'),pause=el('pause'),duration=D.timeline.duration
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
bar.max=duration
function draw(){
  if(poster&&!D.capture)film.render(0,null,performance.now()*.001)
  else film.render(sceneTime(time),D.speaking(time))
}
function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio,1600/w,1100/h))
  renderer.setSize(w,h,false);film.resize(w/h);draw()
}
window.addEventListener('resize',resize)
D.attach({scene:film.scene,camera:film.camera,onStep:f=>tick=f,onRestart:f=>reset=f})
window.__papercraft={
  restart(){time=0;reset()},
  step(dt){
    time+=dt;tick(time,dt)
    poster=document.body.classList.contains('idle')&&!paused&&!seeking
    draw()
    if(!seeking)bar.value=time
    el('clock').textContent=stamp(time)+' / '+stamp(duration)
    return time
  }
}
resize()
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
    if(now-last>42){draw();last=now}
    requestAnimationFrame(idle)
  }
  requestAnimationFrame(idle)
}
await D.ready()
