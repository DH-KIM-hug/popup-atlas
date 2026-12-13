import {boot} from './stock.js?v=toy1'
import {createDirector} from '../../lib/director.js'
import {makeFilm} from './film.js?v=fern2'
const el=id=>document.getElementById(id)
const base=new URL('../../tales/red_car/tale.js',import.meta.url)
const source=await (await fetch(new URL('script.json',base))).json()
const cues=[]
const staging={opening:1.4,tail:3,leads:{},pads:{}}
for(const scene of source.scenes){
  staging.leads[scene.key]=1.21
  for(const line of scene.lines){
    const voices=(line.before||[]).filter(v=>v.startsWith('vo:')).map(v=>source.vo[v.slice(3)]).filter(Boolean)
    if(!voices.length)continue
    const pre=Math.max(...voices.map((v,i)=>i*.9+v.dur))+.2
    staging.pads[line.id]={pre}
    voices.forEach((v,i)=>cues.push({id:line.id,v,delta:i*.9-pre+.05}))
  }
}
const director=createDirector({base,staging,speakers:{child:'이현이',red:'빨간 자동차',police:'경찰차',fire:'소방차',amb:'구급차',tow:'견인차'}})
const H=boot()
document.querySelector('canvas').replaceWith(H.renderer.domElement)
H.renderer.domElement.setAttribute('aria-label','나의 빨간 자동차 종이 그림동화')
el('back').onclick=e=>{e.stopImmediatePropagation();location.href='../../../'}
const D=await director
for(const {id,v,delta} of cues){
  D.plan.push({url:new URL(v.clip,base).href,key:v.clip,t:D.timeline.byId[id].t0+delta,dur:v.dur,gain:.8,bus:'SFX'})
}
const film=makeFilm(H,D.timeline)
let time=0,paused=false,seeking=false,poster=true,coverAt=0
const bar=el('progress'),pause=el('pause'),duration=D.timeline.duration
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
bar.max=duration
D.attach(H,{update(t){
  time=t;poster=document.body.classList.contains('idle')&&!paused&&!seeking
  if(!seeking)bar.value=t
  el('clock').textContent=stamp(t)+' / '+stamp(duration)
}})
H.setCameraController((t,dt,ctx)=>{
  const show=poster&&!D.capture&&document.body.classList.contains('idle')
  film.render(t,D.speaking(t),show?coverAt:undefined,ctx)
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
await D.ready()
