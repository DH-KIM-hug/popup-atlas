import {T,pi,sin,cos,boot} from '../paper.js?v=tales29'
import {books} from '../books.js?v=tales29'
import {stage,wave} from '../stage.js?v=tales29'
import {concert} from '../plays/playthings.js?v=tales29'
import {greeting} from '../plays/red_car.js?v=press1'
import {figure} from './figures.js?v=press1'

const $=id=>document.getElementById(id)
const box=$('stage'),dial=$('angle')
const kay=new URLSearchParams(location.search).get('cast')==='kay'
const pilot=kay?await import('./kay-print6.js'):null
if(kay){
  document.querySelector('.brand').lastChild.textContent='이현이의 빨간 자동차'
  document.querySelector('nav').hidden=true
  document.querySelector('nav').style.display='none'
  document.querySelector('.names').innerHTML='<div>기존 2.4등신</div><div>새 2.2등신</div>'
}
const cast={
  red_car:['a','손인사','이현이의 앞머리와 손바닥'],
  three_pigs:['b','피리','첫째의 접힌 귀와 주둥이'],
  pigb:['c','바이올린','둘째의 멜빵과 발굽'],
  pigc:['d','손인사','셋째의 모자와 꼬리'],
  mom:['a','손인사','엄마의 머릿수건과 앞치마']
}
const H=boot(),{renderer,scene}=H
for(const m of scene.children)if(!m.isLight)m.visible=false
renderer.shadowMap.enabled=false
const ambient=new T.HemisphereLight(0xfffcf4,0xffdaca,1.92)
const key=new T.DirectionalLight(0xffefd3,2.07),rim=new T.DirectionalLight(0xfff4f0,1.67)
key.position.set(-3,5,4);rim.position.set(4,2,-3)
scene.add(ambient,key,rim)
scene.background=new T.Color('#faf0d9')
const canvas=renderer.domElement
canvas.setAttribute('aria-label','왼쪽은 기존 인형, 오른쪽은 새 인형')
box.append(canvas)
const camera=new T.OrthographicCamera(-2,2,1,-1,.1,40)
const shadow=document.createElement('canvas')
shadow.width=shadow.height=128
const g=shadow.getContext('2d'),fade=g.createRadialGradient(64,64,0,64,64,64)
fade.addColorStop(0,'#5d3025ad');fade.addColorStop(.53,'#90462654');fade.addColorStop(1,'#a4582c00')
g.fillStyle=fade;g.fillRect(0,0,128,128)
const shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false})
const floor=new T.PlaneGeometry(1.37,.168)
const players=new Map()
let show,who,action=kay?'pose':'act',angle=+dial.value,zoom=false
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
let start=0,seconds=1.64,previous=0
function pair(id,ch){
  const sample={...books[id].cast[ch],size:1}
  return [-1,1].map(side=>{
    const root=new T.Group(),stand=new T.Group()
    scene.add(stand);stand.add(root)
    const ground=new T.Mesh(floor,shade)
    ground.position.y=.018;ground.rotation.x=-.15;stand.add(ground)
    const local={scene:root,paper:H.paper,renderer,THREE:T}
    const actors=pilot?{a:side===1?pilot.littleDriver(local):figure(local,sample)}
      :side===1?{a:figure(local,sample)}:{}
    const direct=stage(local,{cast:{a:sample}},actors,{})
    return {stand,root,side,direct}
  })
}
function display(){
  const aspect=box.clientWidth/box.clientHeight
  const width=zoom?Math.max(2.78,aspect*1.57):Math.max(3.84,aspect*2.57)
  const scale=width/aspect,cy=zoom?1.52:1.12
  camera.left=-width/2;camera.right=width/2
  camera.top=scale/2;camera.bottom=-scale/2
  camera.position.set(0,cy+1.08,14);camera.lookAt(0,cy,0)
  camera.updateProjectionMatrix()
  const t=seconds-start
  for(const {stand,root,side,direct} of show){
    // Solve the action in the same space on both pages. Turn the entire
    // page after attaching the instrument at the two solved wrists.
    stand.position.x=0;root.rotation.y=0;stand.updateMatrixWorld(true)
    direct(s=>{
      const o=s.actor('a',0,0,0,0)
      o.look=.2*sin(1.76*t)
      if(action==='pose'){
        o.tilt=.038*sin(1.91*t);o.nod=.027*cos(2.76*t)
        o.focus=.086*sin(t*1.4)
      }else if(action==='walk'){
        const length=who==='red_car'?.354:.253
        o.walk={d:length*(4+(t*2.57)%20),total:28*length,dir:0}
        o.lean=.057
      }else if(who==='red_car'){greeting(o,t%4.508);o.hello.at=t%4.508}
      else if(who==='three_pigs'||who==='pigb')concert(s,o,who==='three_pigs'?'flute':'fiddle',.51+.47*cos(2.62*t))
      else wave(o,1,t%3.9/3.9)
    },{idx:0,t,voices:[],poster:false})
    root.rotation.y=angle*pi/180
    stand.position.x=side*width/4
  }
  renderer.render(scene,camera)
}
function resize(){
  const w=box.clientWidth,h=box.clientHeight
  if(!w||!h)return
  renderer.setPixelRatio(Math.min(2.5,1760/w))
  renderer.setSize(w,h,false)
  if(show)display()
}
function choose(name){
  if(kay||!Object.hasOwn(cast,name))name='red_car'
  if(who===name)return
  who=name
  const [ch,label,copy]=cast[name]
  const id=who==='red_car'?who:'three_pigs'
  if(show)for(const p of show)p.stand.visible=false
  if(!players.has(who))players.set(who,pair(id,ch))
  show=players.get(who)
  for(const p of show)p.stand.visible=true
  for(const b of document.querySelectorAll('[data-who]'))b.setAttribute('aria-pressed',b.dataset.who===name)
  $('story').href=kay?'../paper.html?v=print6&cast=kay&cut=fold&book=red_car&view=popup'
    :'../play.html?v=press1&cast=earth&book='+id+'&view=popup'
  $('hint').textContent=copy+' · 좌우로 밀어 돌려 보세요.'
  $('act').textContent=label
  document.title=kay?'이현이의 빨간 자동차 · 인형 비교':document.querySelector('nav [aria-pressed=true]').textContent+' · 인형 비교 · 톡톡팝업동화'
  resize()
}
function setPlaying(value){
  playing=value
  const text=value?'멈추기':'재생'
  $('pause').setAttribute('aria-label',text);$('pause').title=text
  $('pause').querySelector('path').setAttribute('d',value?'M8 5v14m8-14v14':'M7 4 19 12 7 20Z')
}
function rotate(a){
  angle=Math.round(a);dial.value=angle
  dial.setAttribute('aria-valuetext',angle+'도')
  if(!playing)display()
}
for(const b of document.querySelectorAll('[data-who]'))b.onclick=()=>{
  history.replaceState(null,'','#'+b.dataset.who)
  choose(b.dataset.who)
}
window.addEventListener('hashchange',()=>choose(location.hash.slice(1)))
function selectPose(){
  for(const b of document.querySelectorAll('[data-pose]'))b.setAttribute('aria-pressed',b.dataset.pose===action)
}
selectPose()
for(const b of document.querySelectorAll('[data-pose]'))b.onclick=()=>{
  action=b.dataset.pose
  selectPose()
  start=seconds-(playing?0:1.653)
  display()
}
$('pause').onclick=()=>setPlaying(!playing)
$('zoom').onclick=()=>{
  zoom=!zoom
  $('zoom').setAttribute('aria-pressed',zoom)
  $('zoom').title=zoom?'전신 보기':'얼굴 가까이 보기'
  $('zoom').setAttribute('aria-label',$('zoom').title)
  $('plus').style.display=zoom?'none':''
  display()
}
$('front').onclick=()=>rotate(0)
$('side').onclick=()=>rotate(90)
dial.oninput=()=>rotate(+dial.value)
let drag
box.onpointerdown=e=>{
  drag=[e.clientX,angle];box.setPointerCapture(e.pointerId)
}
box.onpointermove=e=>{
  if(!drag)return
  const a=drag[1]+(e.clientX-drag[0])*360/box.clientWidth
  rotate((a+900)%360-180)
}
box.onlostpointercapture=()=>drag=null
function frame(now){
  if(playing&&now-previous>=1000/40-1){
    seconds+=Math.min(.066,(now-previous)/1000);previous=now
    display()
  }
  requestAnimationFrame(frame)
}
setPlaying(playing)
choose(location.hash.slice(1))
$('loading').remove()
new ResizeObserver(resize).observe(box)
requestAnimationFrame(frame)
