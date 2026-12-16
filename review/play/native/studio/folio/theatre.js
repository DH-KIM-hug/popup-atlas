// A horizontal spine. All the extra leaves stow against the inside of the lid
// or into the slots in the front page. The same hinges run in reverse to shut.
import * as T from 'three'
import {hinge} from 'papercraft/lib/paperkit-3d.js'
import {rng} from 'papercraft/lib/paperkit-2d.js'
import * as press from './bindery.js?v=toktok1'
import {bill} from './bill.js?v=stage4'

const half=Math.PI/2,sides=[-1,1]
const ease=(v,a=0,b=1)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
const mix=(a,b,t)=>a+(b-a)*t
function at(parent,obj,x=0,y=0,z=0){
  parent.add(obj);obj.position.set(x,y,z)
  return obj
}
const group=()=>new T.Group()
function block(parent,x,y,z,w,h,d,color){
  const o=at(parent,new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.88})),x,y,z)
  o.castShadow=o.receiveShadow=true
  return o
}
function ink(surface){
  const map=surface instanceof T.Texture?surface:new T.CanvasTexture(surface)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
}
function panel(parent,x,y,z,w,h,surface,unlit=false){
  const opts={map:ink(surface),side:T.DoubleSide,forceSinglePass:true,alphaTest:unlit?.013:.362,transparent:unlit,alphaToCoverage:!unlit}
  const material=unlit?new T.MeshBasicMaterial(opts):new T.MeshLambertMaterial(opts)
  const mesh=at(parent,new T.Mesh(new T.PlaneGeometry(w,h),material),x,y,z)
  mesh.castShadow=!unlit
  mesh.receiveShadow=!unlit
  return mesh
}
// Print on one side. As the fold comes up the unprinted face is visible
// through the same cut, including the spaces between an actor's limbs.
function backing(o){
  o.material.forceSinglePass=true
  o.material.onBeforeCompile=shader=>{
    const sample='#include <map_fragment>'
    shader.fragmentShader=shader.fragmentShader.replace(sample,sample+'\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.769,.492,.205);')
  }
  return o
}
function printed(parent,x,y,z,w,h,draw,unlit=false,res=1.8){
  return panel(parent,x,y,z,w,h,press.sheet(100*w,100*h,draw,res),unlit)
}
function flap(parent,x,y,z){
  const fold=hinge(group(),{at:new T.Vector3(x,y,z)})
  parent.add(fold.group)
  return fold.pivot
}
function drop(parent,x,z,w,d,opacity){
  const c=press.sheet(170,170,g=>{
    const shadow=g.createRadialGradient(85,85,1,85,85,84)
    shadow.addColorStop(0,'#190912');shadow.addColorStop(.49,'#190912ab');shadow.addColorStop(1,'#19091200')
    g.fillStyle=shadow;g.fillRect(0,0,170,170)
  },1)
  const material=new T.MeshBasicMaterial({map:ink(c),transparent:true,opacity,depthWrite:false})
  const o=at(parent,new T.Mesh(new T.PlaneGeometry(w,d),material),x,.014,z)
  o.rotation.x=-half
  return o
}
function discard(parent){
  parent.traverse(m=>{
    if(!m.isMesh)return
    m.material.map?.dispose()
    m.material.dispose();m.geometry.dispose()
  })
  parent.removeFromParent()
}
function desk(scene){
  const texture=ink(press.sheet(1200,1200,press.wood,1.35))
  texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(5,5)
  const table=at(scene,new T.Mesh(new T.PlaneGeometry(116,116),new T.MeshStandardMaterial({map:texture,roughness:.68})) ,0,-.292,0)
  table.rotation.x=-half;table.rotation.z=-.034;table.receiveShadow=true
  const confetti=at(scene,group(),0,-.286,0),r=rng(4324)
  const foil=['#ffce64','#f9d899','#c53131','#e2a240','#f9e9b7'].map(color=>new T.MeshLambertMaterial({color,side:T.DoubleSide}))
  const flake=new T.PlaneGeometry(.082,.14)
  for(let i=0;i<104;i++){
    const x=26*r()-13,z=20*r()-13
    if(Math.abs(x)<4.8&&z>-3.9&&z<3.8)continue
    const m=at(confetti,new T.Mesh(flake,foil[i%foil.length]),x,0,z)
    m.rotation.set(-half,0,r()*Math.PI);m.scale.setScalar(.735+r()*.86)
  }
}
// One small shower when the audience opens the theatre. Each scrap tumbles
// about its centre, settles on the apron and stays there until the book shuts.
function shower(board){
  const r=rng(247)
  const plane=new T.PlaneGeometry(.086,.14)
  const colours=['#ffe097','#df4438','#ffdda2','#79cbbb','#f5b847']
  const materials=colours.map(color=>new T.MeshLambertMaterial({color,side:T.DoubleSide}))
  const bits=Array.from({length:43},(_,i)=>({
    mesh:at(board,new T.Mesh(plane,materials[i%materials.length])),
    side:i%2?1:-1,delay:r()*.218,tilt:r()*Math.PI,spin:6+r()*9,
    offset:r(),speed:4.9+r()*2.65,distance:1.19+r()*2.13
  }))
  return (time,open)=>{
    for(const {mesh,side,delay,tilt,spin,offset,speed,distance} of bits){
      const t=time-delay
      mesh.visible=t>0&&open>.782
      if(!mesh.visible)continue
      const run=(speed+Math.sqrt(speed*speed+2*13*2.81))/13
      const u=Math.min(t,run),s=u/run
      const bounce=Math.max(0,(t-run)/.165)
      const y=2.81+speed*u-6.5*u*u
      const slip=Math.sin(7*u+tilt)*.18*(1-s)
      mesh.position.set(side*(3.65-distance*s+slip),.012+Math.max(0,y)+.285*bounce*Math.max(0,1-bounce),1.16+s*(1.66+offset*.51))
      mesh.rotation.set(half+(1-s)*spin*u,(1-s)*(tilt+u*spin),tilt+u*spin)
      mesh.scale.setScalar(ease(open,.804,.99))
    }
  }
}
function bind(root){
  const blue='#171131',ruby='#83192c',gold='#bc8d48',ivory='#fff1ce'
  const board=at(root,group(),0,0,-3.1)
  block(board,0,-.229,3.1,8.68,.116,6.25,blue)
  block(board,0,-.156,3.1,8.6,.029,6.21,gold)
  block(board,0,-.089,3.1,8.53,.104,6.12,ivory)
  block(board,0,-.027,3.1,8.59,.046,6.18,ruby)
  const endpaper=printed(board,0,0,3.1,8.57,6.18,press.leaf)
  endpaper.rotation.x=-half
  drop(board,0,1.9,8.8,1.2,.65)
  const lid=flap(board,0,.058,0)
  block(lid,0,3.1,-.05,8.62,6.21,.106,ruby)
  for(let i=0;i<6;i++)block(lid,0,3.1,-.12-i*.036,8.49,6.14,.036,i%2?ivory:'#af7b52')
  block(lid,0,3.1,-.346,8.66,6.24,.106,blue)
  block(lid,0,3.1,-.396,8.62,6.22,.018,gold)
  const cover=at(lid,group(),0,6.2,-.409)
  cover.rotation.x=Math.PI
  printed(cover,0,3.1,0,8.6,6.2,press.cloth,true)
  printed(cover,0,3.1,.103,8.6,6.2,press.frontMask)
  printed(lid,0,3.1,.012,8.6,6.2,press.arch)
  const crown=flap(lid,0,6.142,.061)
  printed(crown,0,.811,.01,3.4,1.67,press.fan)
  const wings=sides.map(s=>{
    const fold=flap(lid,4.255*s,.42,.093)
    printed(fold,s*.863,2.165,0,1.727,4.33,(...a)=>press.balcony(...a,s))
    block(fold,s*1.72,2.17,-.023,.034,4.34,.066,gold)
    return fold
  })
  // An independent frame lifts the drapes away from the painted cyclorama.
  const rail=flap(board,0,.036,.613)
  for(const s of sides){
    const curtain=backing(printed(rail,3.42*s,2.481,0,1.34,4.96,press.curtain))
    curtain.scale.x=-s
    block(rail,s*4.102,2.48,-.01,.038,4.96,.076,gold)
  }
  block(rail,0,4.972,0,8.18,.064,.073,gold)
  for(const s of sides){
    const decor=backing(printed(rail,s*2.28,3.514,.014,1.43,1.54,press.ornaments))
    decor.scale.x=-s
  }
  const grove=flap(board,0,.046,1.2)
  const foot=flap(board,0,.018,2.521)
  backing(printed(foot,0,.158,.05,6.91,.319,press.footlights,true))
  return {board,lid,cover,crown,wings,rail,grove,foot}
}
function casting({lid,cover,board,rail,grove,foot},[id,title,,chapters],index,photo,cast){
  const [letters,theme,sizes]=bill[id],n=letters.length
  const fronts=at(cover,group()),back=at(lid,group()),sign=at(rail,group()),apron=at(foot,group()),sideset=at(grove,group()),company=at(board,group())
  printed(fronts,0,3.1,.043,8.6,6.2,(...a)=>press.picture(...a,photo),true)
  printed(fronts,0,3.1,.052,8.6,6.2,(...a)=>press.jacket(...a,title,index),true)
  const ticket=printed(fronts,3.104,2.149,.173,2.04,.882,(...a)=>press.ticket(...a,chapters,index))
  ticket.rotation.z=.291
  printed(back,0,2.877,.033,7.58,4.87,(...a)=>press.landscape(...a,theme,id))
  backing(printed(sign,0,4.808,.079,6.54,1.55,(...a)=>press.stageSign(...a,title),true))
  for(const s of sides){
    const string=block(sign,s*2.5,5.412,.021,.021,.518,.022,'#c5914b')
    string.rotation.z=s*.146
  }
  backing(printed(apron,0,.529,.02,7.07,1.08,(...a)=>press.frieze(...a,theme)))
  for(const s of sides){
    const tree=backing(printed(sideset,s*2.755,.989,.005,1.705,1.964,(...a)=>press.wingset(...a,theme)))
    tree.scale.x=-s
  }
  const players=sizes.map((size,i)=>{
    const dir=i-(n-1)*.5
    const goats=id==='wolf_goats'
    const x=goats?(i<2?(i?1.243:-1.262):(i-5)*.868):dir*(n===2?2.37:n===3?1.765:1.436)
    const z=goats?(i<2?1.445:2.315):1.83-(n===2?.185*i:.178*Math.abs(dir))
    const pivot=flap(company,x,.031,z)
    const mat=ink(cast)
    mat.repeat.x=(1-2/384)/n;mat.offset.x=(i+1/384)/n
    const player=backing(panel(pivot,0,size*.494,0,size,size,mat))
    player.rotation.y=-dir*.012
    drop(company,x,z,size*.98,.49,.72)
    return pivot
  })
  return {
    players,dispose(){for(const part of [fronts,back,sign,apron,sideset,company])discard(part)}
  }
}
export function theatre(canvas,basePad=96){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.1,115)
  scene.background=new T.Color('#27160f')
  scene.fog=new T.FogExp2('#1f100d',.013)
  scene.add(new T.HemisphereLight(0xffeedf,0xf2b997,1.63))
  const key=at(scene,new T.DirectionalLight(0xfff2de,2.23),-6,11,6)
  key.castShadow=true
  Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.1,far:38})
  key.shadow.mapSize.set(1536,1536);key.shadow.radius=4.3;key.shadow.bias=-.00034;key.shadow.normalBias=.012
  const wash=at(scene,new T.PointLight(0xfff5df,10,12),1.4,5,2.15)
  desk(scene)
  const root=at(scene,group()),binding=bind(root)
  drop(at(root,group(),.15,-.298,.12),0,0,13.7,10.4,.8)
  const {lid,rail,grove,foot,wings,crown}=binding
  const celebrate=shower(binding.board)
  const local=new T.Vector3()
  let company,aspect=1
  function resize(){
    const {clientWidth:w,clientHeight:h}=canvas
    const scale=Math.min(devicePixelRatio,2,Math.sqrt(2700000/(w*h)))
    renderer.setPixelRatio(scale);renderer.setSize(w,h,false)
    cam.aspect=aspect=w/h;cam.updateProjectionMatrix()
  }
  resize()
  return {
    resize,
    dispose(){
      company?.dispose()
      const used=new Set()
      function release(item){
        if(!item||used.has(item))return
        used.add(item)
        item.dispose?.()
      }
      scene.traverse(node=>{
        release(node.geometry)
        for(const m of [].concat(node.material||[])){release(m.map);release(m)}
        release(node.shadow)
      })
      renderer.dispose()
    },
    dress(book,index,photo,print){
      company?.dispose()
      company=casting(binding,book,index,photo,print)
    },
    render(open,yaw,tilt,shift=0,curtainCall=0){
      if(!company)return
      const amount=ease(open,.025,.93)
      const raised=ease(open,.08,.695)
      lid.rotation.x=half*(1-raised)
      lid.position.y=.058+.109*(1-raised)*ease(open,.04,.16)
      crown.rotation.x=Math.PI*(1-ease(open,.484,.94))
      for(let i=0;i<2;i++)wings[i].rotation.y=-sides[i]*mix(Math.PI-.023,.303,ease(open,.45,.949))
      rail.rotation.x=half*(1-ease(open,.232,.788))
      rail.position.y=.036+.103*Math.sin(rail.rotation.x)
      grove.rotation.x=half*(1-ease(open,.355,.804))
      foot.rotation.x=half*(1-ease(open,.413,.805))
      foot.position.y=.018+.058*Math.sin(foot.rotation.x)
      for(let i=0;i<company.players.length;i++){
        const actor=company.players[i]
        const order=i%3
        const u=ease(open,.451+order*.056,.853+order*.045)
        const bow=ease(curtainCall,.44+.071*i,.79+.071*i)*(1-ease(curtainCall,.79+.071*i,1.28+.071*i))
        actor.rotation.x=half*(1-u)-.047*Math.sin(Math.PI*u)*u+.221*bow*u
      }
      // A folded stack is hidden by the boards until its seam opens.
      rail.visible=grove.visible=foot.visible=open>.16
      for(const p of company.players)p.visible=open>.16
      for(const w of wings)w.visible=crown.visible=open>.18
      celebrate(curtainCall,open)
      root.rotation.y=mix(.126,0,amount)+yaw
      root.position.x=shift*mix(13,16,amount)
      wash.intensity=amount*13
      const pitch=mix(.996,.335,amount)+tilt
      const portrait=ease(1/aspect,.84,1.71)
      const pad=1/(1-Math.min(.222,basePad/canvas.clientHeight))
      const turn=Math.abs(yaw)*.116+Math.abs(tilt)*.129
      const height=mix(Math.max(7.63*pad,(11.75-1.176*portrait)/aspect),Math.max(10.55*pad,(13.88-1.201*portrait)/aspect),amount)
        *(1+turn+Math.sin(Math.PI*amount)*.095)
      const radius=height/(2*Math.tan(cam.fov*Math.PI/360))
      scene.fog.density=.173/radius
      local.set(0,mix(.247,3.06,amount),mix(.17,-.86,amount))
      cam.position.copy(local)
      cam.position.y+=Math.sin(pitch)*radius
      cam.position.z+=Math.cos(pitch)*radius
      cam.lookAt(local)
      cam.setViewOffset(canvas.width,canvas.height,0,Math.round(canvas.height*(Math.min(.063,31/canvas.clientHeight)+portrait*.023)),canvas.width,canvas.height)
      renderer.render(scene,cam)
    }
  }
}
