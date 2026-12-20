import {boot,T,V,ease,pi} from '../../paper.js?v=tales29'
import {companion} from '../../companions.js?v=paws1'
import {villager} from '../../hood.js?v=tales29'
import {fit} from './perform.js?v=fold1'

const $=id=>document.getElementById(id),stage=$('stage'),scrub=document.querySelector('input')
const H=boot(),renderer=H.renderer,canvas=renderer.domElement
renderer.setAnimationLoop(null)
stage.append(canvas)
renderer.autoClear=false
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
const camera=new T.OrthographicCamera(-1,1,1,-1,.01,40)
const base=new T.Scene()
base.background=new T.Color('#e1f2eb')
const light=new T.DirectionalLight('#fff5df',2.08)
light.position.set(-2.3,5,4)
light.shadow.mapSize.set(1024,1024)
Object.assign(light.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:14})
light.shadow.normalBias=.007
light.shadow.bias=-.0003
light.castShadow=true
const sky=new T.HemisphereLight(0xfffffa,0xffdfd2,1.78)
const edge=new T.DirectionalLight(0xffffff,.81)
edge.position.set(1,3,-3)
base.add(light,sky,edge)
const table=new T.Group()
base.add(table)
for(const [y,r,t,c] of [[-.098,1.41,.126,0x4d887f],[-.051,1.433,.057,0xceab71],[-.023,1.448,.045,0xffedc5]]){
  const m=new T.Mesh(new T.CylinderGeometry(r,r,t,80),new T.MeshStandardMaterial({color:c,map:H.paper.map,roughness:1}))
  m.position.y=y
  m.receiveShadow=true
  table.add(m)
}
let dog=true,degree=46,drag=0,held=false
let running=!matchMedia('(prefers-reduced-motion:reduce)').matches
let half=false,actors,previous=0,clock=0
const store=new Map()
const buttons=[...document.querySelectorAll('[data-yaw]')]
const phone=matchMedia('(max-width:550px) and (orientation:portrait)')
const duration=7.4
function sync(){
  $('stop').textContent=running?'멈춤':'재생'
  $('speed').textContent=half?'0.5×':'1×'
  $('speed').setAttribute('aria-label',half?'보통 속도로':'절반 속도로')
  $('puppy').setAttribute('aria-pressed',dog)
  $('child').setAttribute('aria-pressed',!dog)
  buttons.forEach(b=>b.setAttribute('aria-pressed',Math.abs(degree-Number(b.dataset.yaw))<1))
}
function pose(actor,t){
  const distance=dog?3.776:2.488
  const w=ease(t,.08,3.92)
  const greeting=ease(t,4.1,4.9)*(1-ease(t,5.65,6.54))
  const sniff=ease(t,5.24,6.14)*(1-ease(t,6.32,7.35))
  const o={obj:actor,size:1,scale:1,phase:.15,x:0,y:0,z:0,yaw:0,
    walk:{d:distance*w,total:distance,dir:0},level:0,open:false,lean:0,
    nod:dog?-.11*greeting:.055*Math.sin(2*t),look:.37*greeting,tilt:0,roll:0,reach:0,down:0,focus:(dog?-.57:-.35)*greeting,
    sleep:0,shut:0,joy:.12,angry:0,sad:0,surprise:0,fly:0,spin:0,hood:1,
    wag:.77,pant:dog?.72*(1-sniff):0,sniff:dog?.88*sniff:0,
    hands:[null,[.522,1.229+.069*Math.sin(t*8.47),.219]],weights:[0,greeting],
    signs:['rest',greeting>.45?'open':'rest']}
  actor.pose(t,o)
  actor.root.rotation.y=degree*pi/180
  actor.root.updateMatrixWorld(true)
}
function draw(){
  if(!actors)return
  const stack=phone.matches,W=stage.clientWidth,H=stage.clientHeight
  const w=stack?W:Math.floor(W/2),h=stack?Math.floor(H/2):H
  const a=w/h,view=Math.max((dog?1.16:1.44),1.51/a)
  const center=dog?.84:1.09
  Object.assign(camera,{top:view,bottom:-view,left:-view*a,right:view*a})
  camera.position.set(0,center+1.31,10)
  camera.lookAt(0,center+(stack?.018:.099),0)
  camera.updateProjectionMatrix()
  renderer.setScissorTest(true)
  actors.forEach((actor,i)=>{
    const left=stack?0:(i?W-w:0),bottom=stack?(i?0:H-h):0
    const width=stack?W:(i?w:W-w),height=stack?(i?H-h:h):h
    renderer.setScissor(left,bottom,width,height)
    renderer.setViewport(left,bottom,width,height)
    base.add(actor.root)
    pose(actor,clock)
    renderer.clear()
    renderer.render(base,camera)
    base.remove(actor.root)
  })
  renderer.setScissorTest(false)
  scrub.value=Math.round(clock/duration*1000)
}
function resize(){
  renderer.setPixelRatio(Math.min(2,Math.max(1.65,devicePixelRatio)))
  renderer.setSize(stage.clientWidth,stage.clientHeight,false)
  draw()
}
const local=!location.href.includes('/review/play/')
if(local)document.querySelector('header a').href='../../app/room/?pages'
async function change(){
  const name=location.hash==='#red_hood'?'red_hood':'kkultteok'
  dog=name==='kkultteok'
  actors=null
  const headline=dog?'꿀떡이의 걸음':'빨간 모자의 망토'
  $('progress').hidden=false
  sync()
  document.title=headline+' · 톡톡 종이극장'
  document.querySelector('h1').textContent=headline
  $('note').textContent=dog?'걸음을 멈추고 고개를 돌리는 순간을 보세요. 두 인형의 귀와 주둥이, 파란 가슴줄이 어떻게 다른지 볼 수 있어요. 그림을 끌면 돌아갑니다.':'양쪽 어깨가 목 앞의 단추에 고정됩니다. 팔을 들어 올릴 때 망토의 움직임을 보세요. 그림을 끌면 돌아갑니다.'
  $('next').href='../../'+(local?'theatre.html?pages':'pages.html?v=fold1')+'&model=bob&book='+name+'&t='+(dog?'5.2':'36')
  $('book').href='../../app/room/'+(local?'?pages':'pages.html?v=ink1')+'&splash=0#'+name
  if(!store.has(name)){
    const make=dog?companion:villager
    const spec=dog?{name:'dog',kind:'dog',size:1,id:name}:{name:'hood',kind:'hood',size:1,id:name}
    store.set(name,fit(H,name).then(parts=>{
      const pair=[make({...H,bob:null},spec),make({...H,bob:parts},spec)]
      for(const a of pair)a.root.removeFromParent()
      return pair
    }))
  }
  const pair=await store.get(name)
  if((location.hash==='#red_hood')!==(name==='red_hood'))return
  actors=pair
  clock=0
  $('progress').hidden=true
  resize()
}
function start(){
  change().catch(e=>{$('progress').textContent='인형을 불러오지 못했어요. 새로고침해 주세요.';console.error(e)})
}
$('puppy').onclick=()=>location.hash='kkultteok'
$('child').onclick=()=>location.hash='red_hood'
window.addEventListener('hashchange',start)
$('stop').onclick=()=>{running=!running;sync()}
$('speed').onclick=()=>{half=!half;sync()}
buttons.forEach(b=>b.onclick=()=>{degree=Number(b.dataset.yaw);sync();draw()})
scrub.oninput=()=>{running=false;clock=duration*Number(scrub.value)/1000;sync();draw()}
stage.onpointerdown=e=>{drag=e.clientX;held=true;stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{
  if(!held)return
  degree=(degree+(e.clientX-drag)*.57+360)%360
  drag=e.clientX
  sync();draw()
}
stage.onlostpointercapture=()=>held=false
new ResizeObserver(resize).observe(stage)
window.addEventListener('resize',resize)
function frame(t){
  if(running&&actors){
    clock=(clock+Math.min(.075,(t-previous)/1000)*(half?.5:1))%duration
    draw()
  }
  previous=t
  requestAnimationFrame(frame)
}
start()
requestAnimationFrame(frame)
