import {boot,T,ease,pi} from '../../paper.js?v=tales29'
import {books} from '../../books.js?v=tales29'
import {catalog} from '../../catalog-peek1.js'
import {stage as direct} from '../../stage.js?v=tales29'
import {printFace,flatten} from '../../repertory/ink.js?v=stage1'
import {fit} from './perform-cut1.js'
import {program} from './program.js?v=fold2'

const $=id=>document.getElementById(id),stage=$('stage'),scrub=document.querySelector('input')
const paper=new URLSearchParams(location.search).get('paper')==='1'
if(paper){
  const [before,after]=stage.querySelectorAll('b')
  before.textContent='입체 인형'
  after.textContent='오린 종이 인형'
}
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
let degree=46,drag=0,held=false,half=false,actors,previous=0,clock=0,revision=0
let running=!matchMedia('(prefers-reduced-motion:reduce)').matches
const titles=new Map(catalog.map(([id,title])=>[id,title]))
titles.set('red_car','이현이의 빨간 자동차')
const ids=Object.keys(program).filter(id=>titles.has(id))
const menu=$('stories'),buttons=[...document.querySelectorAll('[data-yaw]')]
const phone=matchMedia('(max-width:550px) and (orientation:portrait)')
const duration=7.4
for(const id of ids)menu.add(new Option(titles.get(id),id))
function sync(){
  $('stop').textContent=running?'멈춤':'재생'
  $('speed').textContent=half?'0.5×':'1×'
  $('speed').setAttribute('aria-label',half?'보통 속도로':'절반 속도로')
  buttons.forEach(b=>b.setAttribute('aria-pressed',Math.abs(degree-Number(b.dataset.yaw))<1))
}
function rehearsal(H,def,prepared){
  const {name,kind,id}=def
  const cast={a:{...def,size:1}}
  const actors=prepared?{a:prepared}:{}
  const direction=direct(H,{id,cast},actors,{})
  return t=>{
    const w=ease(t,.08,3.92)
    const greeting=ease(t,4.1,4.9)*(1-ease(t,5.65,6.54))
    const sniff=ease(t,5.24,6.14)*(1-ease(t,6.32,7.35))
    const [o]=direction(s=>{
      const a=s.actor('a',0,0,0,0)
      const canine=kind==='dog',avian=['crane','duck','bird','rooster','magpie','swallow','owl','swan','baby','chick','young','goose','bluebird','hen'].includes(kind)
      const distance=canine?3.776:a.obj.quad?3.46:2.488
      const walk=['wind','sun','mer','snake'].includes(kind)?0:distance
      a.phase=.15
      a.walk={d:walk*w,total:walk,dir:0}
      a.nod=canine?-.11*greeting:.055*Math.sin(2*t)
      a.look=.37*greeting
      a.focus=(canine?-.57:-.35)*greeting
      a.joy=.12
      if(canine){a.wag=.77;a.pant=.72*(1-sniff);a.sniff=.88*sniff}
      if(avian){a.flap=greeting;a.spread=greeting;a.soar=.4*greeting}
      if(name==='wind')a.breath=sniff
      if(name==='sun')a.spin=sniff*.27
      if(name==='lion')a.roar=sniff
      if(kind==='frog')a.croak=greeting
      if(kind==='mer'){a.stroke=1;a.curl=.4}
      if(id==='red_hood')a.hood=1
      if(a.obj.human||id==='red_hood'||kind==='goat'||kind==='bear'||kind==='beast'){
        a.hands=[null,[.522,1.229+.069*Math.sin(t*8.47),.219]]
        a.weights=[0,greeting]
        a.signs=['rest',greeting>.45?'open':'rest']
      }
    },{idx:0,t,voices:[],poster:false})
    const root=o.obj.root
    root.removeFromParent()
    root.rotation.y=degree*pi/180
    root.updateMatrixWorld(true)
    return root
  }
}
function measure(pair){
  const v=new T.Vector3()
  let up=1.25,across=1.16,low=0
  const saved=degree
  degree=0
  for(const sample of pair)for(const t of [0,2.3,5.1]){
    const root=sample(t)
    root.traverseVisible(m=>{
      if(!m.isMesh)return
      const p=m.geometry.attributes.position
      for(let i=0;i<p.count;i++){
        v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
        if(!Number.isFinite(v.lengthSq()))throw Error('Invalid rehearsal pose '+root.name)
        across=Math.max(across,Math.hypot(v.x,v.z))
        up=Math.max(up,v.y)
        low=Math.min(low,v.y)
      }
    })
  }
  degree=saved
  pair.center=(up+low)*.5
  pair.radius=across
  pair.height=(up-low)*.63+.15
  table.position.y=low
  table.scale.setScalar(Math.max(1,across*.81))
}
function draw(){
  if(!actors)return
  const stack=phone.matches,W=stage.clientWidth,H=stage.clientHeight
  const w=stack?W:Math.floor(W/2),h=stack?Math.floor(H/2):H
  const a=w/h,view=Math.max(actors.height,actors.radius*1.14/a)
  const center=actors.center
  Object.assign(camera,{top:view,bottom:-view,left:-view*a,right:view*a})
  camera.position.set(0,center+1.31,10)
  camera.lookAt(0,center+.057,0)
  camera.updateProjectionMatrix()
  renderer.setScissorTest(true)
  actors.forEach((sample,i)=>{
    const left=stack?0:(i?W-w:0),bottom=stack?(i?0:H-h):0
    const width=stack?W:(i?w:W-w),height=stack?(i?H-h:h):h
    renderer.setScissor(left,bottom,width,height)
    renderer.setViewport(left,bottom,width,height)
    const root=sample(clock)
    base.add(root)
    renderer.clear()
    renderer.render(base,camera)
    base.remove(root)
  })
  renderer.setScissorTest(false)
  scrub.value=Math.round(clock/duration*1000)
}
function resize(){
  renderer.setPixelRatio(Math.min(2,Math.max(1.5,devicePixelRatio)))
  renderer.setSize(stage.clientWidth,stage.clientHeight,false)
  draw()
}
const local=!location.href.includes('/review/play/')
if(local)document.querySelector('header a').href='../../app/room/?pages'
function retire(pair){
  if(!pair)return
  const used=new Set()
  const dispose=o=>{if(o&&!used.has(o)){o.dispose();used.add(o)}}
  for(const sample of pair){
    const root=sample(0)
    root.traverse(m=>{
      if(!m.isMesh)return
      dispose(m.geometry)
      for(const mat of [m.material].flat()){
        if(mat.map!==H.paper.map)dispose(mat.map)
        dispose(mat)
      }
    })
  }
}
async function change(){
  const token=++revision
  const [hash,requested]=location.hash.slice(1).split('/')
  const id=titles.has(hash)&&Object.hasOwn(program,hash)?hash:'kkultteok'
  const [note,...cast]=program[id]
  const choices=cast.map(s=>s.split(' '))
  const [role,label,at]=choices.find(c=>c[0]===requested)||choices[0]
  const def=Object.values(books[id].cast).find(s=>s.name===role)
  const old=actors
  actors=null
  delete stage.dataset.ready
  $('progress').hidden=false
  $('progress').textContent='인형을 불러오고 있어요'
  $('count').textContent=(ids.indexOf(id)+1)+' / '+ids.length
  menu.value=id
  document.title=titles.get(id)+' · '+label+' · 톡톡종이극장'
  document.querySelector('h1').textContent='종이 인형 공방'
  $('roles').replaceChildren(...choices.map(([name,title])=>{
    const b=document.createElement('button')
    b.textContent=title
    b.dataset.role=name
    b.setAttribute('aria-pressed',role===name)
    b.onclick=()=>{location.hash=id+'/'+name}
    return b
  }))
  $('note').textContent=note+' 그림을 끌면 두 인형이 함께 돌아갑니다.'
  const play=local?'theatre.html?pages':paper?'pages.html?v=cut1':'pages.html?v=fold2'
  $('next').href='../../'+play+(paper?'&paper=1':'')+'&model=bob&book='+id+'&t='+at+'&workshop='+role
  $('book').href='../../app/room/'+(local?'?pages':'pages.html?v=peek1')+'&splash=0#'+id
  retire(old)
  const versions=await fit(H,id,paper?'pair':'workshop')
  const make=id==='red_car'?(await import('../kay.js?v=print6')).littleDriver:
    id==='three_pigs'?(await import('../family.js?v=print6')).family:null
  if(token!==revision)return
  const pair=versions.map(bob=>{
    const env={...H,bob,scene:new T.Scene()}
    let prepared
    if(id==='red_car')prepared=make(env)
    else if(id==='three_pigs'){
      const family={}
      make(env,family)
      prepared=family[Object.keys(books[id].cast).find(ch=>books[id].cast[ch].name===role)]
      for(const a of Object.values(family))a.root.removeFromParent()
    }else Object.assign(env,{printFace,pressHead:flatten})
    return rehearsal(env,def,prepared)
  })
  measure(pair)
  actors=pair
  clock=0
  sync()
  resize()
  $('progress').hidden=true
  stage.dataset.ready=id+'/'+role
}
function start(){
  const task=change(),token=revision
  task.catch(e=>{
    if(revision!==token)return
    $('progress').textContent='인형을 불러오지 못했어요. 새로고침해 주세요.'
    console.error(e)
  })
}
menu.onchange=()=>location.hash=menu.value
$('prev').onclick=()=>location.hash=ids[(menu.selectedIndex+ids.length-1)%ids.length]
$('forward').onclick=()=>location.hash=ids[(menu.selectedIndex+1)%ids.length]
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
