// 36 plays for the Goldilocks rod theatre. 16:9 live stage, 28° lens.
// Stock .026 for a 2.12 high player, uncoated fibre 1.58. Warm #ffe9cf
// key from [-.89,1.12,.69], .818 fill. Chestnut #85382b / honey #efae3a /
// red #a32f2b / cream #fff0ce / sky #81bee0 / pine #346751 / skin #ffce98 /
// rose #ff98ab / ink #30241f. Folded houses, trees and tables stay on their
// printed terrain behind a separate wooden apron. No exposed scene swaps.
// Pin joints, fixed feet between strokes, blinks and jaw cues from the score.
// Korean titles and CC outside the cuts. Retain the scored voices, .9 master.
// QA: sample both sides of every change and revisit the same mark backwards.
import {loadPrints} from '../../gardens.js?v=tales29'
import {dies} from '../../printshop.js?v=tales29'
import {readings,routeVoices} from '../../voices.js?v=tales29'
import {boot} from '../../paper.js?v=tales29'
import {createDirector} from '../../../../lib/director.js?v=fold3'
import {makeFilm} from '../../film.js?v=stage1'
import {prepareReader} from '../../sound_load.js?v=box1'
import {curtains} from '../rods/booth.js'
import {V,ease} from '../../paper.js?v=tales29'
import {ensemble} from './players.js?v=whole2'
import {directions} from '../rods/score.js'
const appName=document.title
const el=id=>document.getElementById(id)
function report(error){
  el('load').textContent='이야기를 불러오지 못했어요. 다시 열어 주세요.'
  el('load').classList.remove('off')
  console.error(error)

}
addEventListener('unhandledrejection',event=>report(event.reason))
addEventListener('error',event=>report(event.message))
const query=new URLSearchParams(location.search)
const id='sunmoon'
if(Object.hasOwn(directions,id))await start()
else location.replace('./index.html')

async function start(){
  if(!query.has('aspect')&&!query.has('size')){
    query.set('aspect','16:9')
    history.replaceState(null,'','?'+query)
  }
  const small=id==='red_car'
  const prints=loadPrints(),sheets=dies(id)
  const base=new URL('../../../../tales/'+id+'/script.json',import.meta.url)
  const edition=id==='red_hood'?new URL('../../scripts/red_hood.json?v=tales29',import.meta.url):base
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
  el('title').textContent=title;document.title=title+' | '+appName

  const production=!small&&id!=='three_pigs'
  const run=production?await import('../../repertory/index.js?v=stage1'):null
  const journey=id!=='three_pigs'?await import('../../journey/index.js?v=journey1'):null
  const drive=small?await import('../../drive/index.js?v=kay4'):null
  const road=id==='three_pigs'?await import('../../road/index.js?v=journey1'):null
  const playVersion=id==='red_car'?'drive2':id==='three_pigs'?'reeds1':'tales29'
  const {default:original}=small?await import('../../plays/red_car.js?v=kay5'):await import('../../plays/'+id+'.js?v='+playVersion)
  const rope=id==='sunmoon'?await import('./sunmoon.js?v=whole2'):null
  const printsForRope=rope
    ?await (await import('./print/sunmoon.js?v=whole2')).load():null
  const play=rope?rope.stage(original,!!printsForRope):original
  play.prepare?.(staging,source)
  const director=createDirector({base,staging,script:source})
  const H=boot()

  const cast=ensemble(H,id,printsForRope)
  H.bob={dress:cast.dress}
  document.querySelector('canvas').replaceWith(H.renderer.domElement)
  H.renderer.domElement.setAttribute('aria-label',title+' | '+appName)
  el('back').onclick=e=>{
    e.stopImmediatePropagation()
    window.top.location.href='../../app/room/matinee/?v=matinee4#sunmoon'
  }
  const D=await director
  for(const {id,v,delta} of cues){
    if(!D.timeline.byId[id])continue
    D.plan.push({url:new URL(v.clip,base).href,key:v.clip,t:D.timeline.byId[id].t0+delta,dur:v.dur,gain:.8,bus:'SFX'})
  }
  play.score?.(D,production)
  journey?.score(D,id)
  const company=run?.edition(H,D,id,play,()=>true)

  if(!D.capture){
    // The review director redirects ordinary sound URLs to the production
    // shelf. Keep these edition-specific effects with their own performance.
    const effects=new Map()
    for(const cue of D.plan){
      if(!cue.url.startsWith(new URL('../../effects/',import.meta.url).href))continue
      if(!effects.has(cue.url))effects.set(cue.url,fetch(cue.url).then(r=>{
        if(!r.ok)throw Error(cue.key+' '+r.status)
        return r.blob()
      }).then(blob=>URL.createObjectURL(blob)))
    }
    await Promise.all([packed?routeVoices(id,D.plan):null,...effects.values()])
    for(const cue of D.plan)if(effects.has(cue.url))cue.url=await effects.get(cue.url)
  }
  await prints

  const film=makeFilm(H,D.timeline,id,await sheets,play,road?.village,drive?null:company?()=>company:journey?.direction,drive?.motorway)

  for(const event of film.tracks)event.continuous=true
  const duration=D.timeline.duration, scenes=D.timeline.scenes
  const booth=curtains(H,id,film,duration,cast.sticks)
  const bar=el('progress'),pause=el('pause'),chapters=el('chapters')
  const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
  const first=scenes[8].tIn+.001,last=scenes[9].tOut-.035
  bar.min=first;bar.max=last;bar.step=.01
  for(const [i,scene] of scenes.entries()){
    const name=scene.card==='R12_healed'?'용왕님의 회복':scene.card
    chapters.add(new Option((i+1)+'장  '+name,i))
  }
  const offset=Number(query.get('t'))
  const requested=offset>=first&&offset<last-.25?offset:387.41
  const posterAt=requested<scenes[9].tIn?399.5:431.63
  let time=0,paused=false,seeking=false,chapter=-1,poster=true
  function ui(t){
    if(!seeking)bar.value=t
    el('clock').textContent=stamp(t)+' / '+stamp(duration)
    const i=Math.max(0,scenes.findLastIndex(s=>t>=s.tIn))
    if(i===chapter)return
    chapters.value=String(chapter=i)
    el('prev').disabled=false
    el('next').disabled=false
  }
  function frame(t,lens,still=false){
    H.camera.clearViewOffset()
    const bodies=film.render(t,D.speakingAll(t),undefined,lens)
    H.camera.updateMatrixWorld()
    const [mark,subjects,mag]=directions[id]
    const push=ease(t,mark-2.16,mark-.66)*(1-ease(t,mark+.93,mark+2.37))
    if(push>0&&mag>1){
      const group=subjects.split(' ')
      const heads=bodies.filter(o=>group.includes(o.name)&&o.obj.root.visible)
      if(heads.length){
        const aim=V()
        for(const o of heads)aim.add(o.obj.head.getWorldPosition(V()).project(H.camera))
        aim.divideScalar(heads.length)
        const k=(1-1/mag)*push
        const unit=x=>Math.min(1,Math.max(-1,x))
        H.camera.setViewOffset(16,9,8*k*(1+unit(aim.x*1.67)),4.5*k*(1-unit(aim.y*1.63-.32)),16*(1-k),9*(1-k))
      }
    }
    rope?.frame(H.camera,bodies)
    const size=cast.set(bodies,t)/(H.camera.view?.enabled?H.camera.view.width/16:1)
    booth.pose(t,lens,size,still,!D.capture&&window.__tale?.playing)
    return bodies
  }
  D.attach(H,{update(t){
    time=t
    poster=!D.capture&&document.body.classList.contains('idle')&&!paused&&!seeking
    ui(poster?requested:t)
  }})
  H.setCameraController((t,dt,lens)=>{
    if(D.capture)window.folio={H,film,D,booth,cast,frame:at=>frame(at,lens)}
    const show=poster&&!D.capture&&document.body.classList.contains('idle')
    if(!D.capture&&!show&&!seeking&&!paused&&window.__tale?.playing)film.prepare(t,lens)
    frame(show?posterAt:t,lens,show)
  })
  H.start()
  const clock=window.__papercraft,advance=clock.step.bind(clock)
  clock.step=sec=>advance(sec,1/Math.max(1,sec))
  clock.step(0)
  window.addEventListener('resize',()=>clock.step(0))
  if(D.capture)document.body.classList.add('capture')
  function sample(at){
    clock.restart()
    clock.step(Math.max(.00001,at))
  }
  function hold(){
    const at=time
    paused=true
    window.__tale.stop()
    document.body.classList.remove('idle')
    el('start').classList.remove('on')
    sample(at)
    pause.textContent='▶'
    pause.setAttribute('aria-label','재생')
  }
  function resume(at=time){
    paused=false
    pause.textContent='Ⅱ'
    pause.setAttribute('aria-label','일시 정지')
    window.__tale.play(at<first||at>=last?first:at)
  }
  function jump(i){
    if(!window.__tale.ready)return; i=Math.max(8,Math.min(9,i))
    const at=scenes[i].tIn
    if(window.__tale.playing)window.__tale.stop()
    resume(at)
  }
  chapters.onchange=()=>jump(Number(chapters.value))
  el('prev').onclick=()=>jump(8)
  el('next').onclick=()=>jump(9)
  el('start').querySelector('.go').textContent='공연 보기'
  el('start').addEventListener('click',e=>{
    e.stopImmediatePropagation()
    if(window.__tale.ready&&!window.__tale.playing)resume(requested)
  })
  pause.onclick=()=>paused?resume():hold()
  bar.oninput=()=>{
    const at=Number(bar.value)
    if(!seeking){seeking=paused?'stay':'play';if(!paused)hold()}
    sample(at)
  }
  bar.onchange=()=>{const play=seeking==='play';seeking=false;if(play)resume()}
  window.addEventListener('keydown',e=>{
    if(!window.__tale?.ready||e.target!==document.body)return
    if(e.code==='Space'){
      e.preventDefault()
      if(poster)el('start').click()
      else if(window.__tale.finished)el('again').click()
      else pause.click()
    }
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')jump(chapter+(e.key==='ArrowLeft'?-1:1))
  })
  if(!D.capture){
    el('again').addEventListener('click',e=>{e.stopImmediatePropagation();resume(first)})
    let ending=false
    const finish=()=>{
      if(!ending&&window.__tale?.playing&&window.__tale.time>=last){
        ending=true
        hold()
        sample(last)
        el('end').classList.add('on')
      }else if(!window.__tale?.playing||window.__tale.time<last)ending=false
      requestAnimationFrame(finish)
    }
    requestAnimationFrame(finish)
  }
  await prepareReader(D)
  document.body.classList.add('ready')
}
