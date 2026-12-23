// The foreground is locked to the audience. The set and actors can be
// replaced at any depth behind the braid without moving the proscenium.
import {T,V,ease,rect} from '../../paper.js?v=tales29'
import {theatre,handle} from './frame.js'
import {at,card,circle,curve,wood} from './stock.js'
import {changes} from './score.js'
export function curtains(H,id,film,duration,sticks){
  const scene=new T.Scene(),eye=new T.PerspectiveCamera(26,16/9,.12,60)
  const key=new T.DirectionalLight('#fff1d5',2.75)
  key.position.set(.72,1.08,1.3)
  scene.add(key,new T.HemisphereLight('#fff4ea','#fbc695',1.86))
  eye.position.set(0,3.074+.134*15.5,.33+Math.sqrt(1-.134**2)*15.5)
  eye.lookAt(0,3.074,.33)
  const frame=at(scene),wings=theatre({scene:frame,at,card,circle,curve,wood},0)
  const rail=frame.children[0]
  for(const [i,p] of wings.entries()){
    const sign=i?1:-1
    for(let k=0;k<9;k++){
      const x=sign*(2.298+k*.542)
      card(p,rect(.711,10,0,-5),['#741928','#962327','#b72e2c'][k%3],x,3.19,-.032*(k%3),null,.082,70).rotation.z=.016*sign
    }
  }
  frame.traverse(o=>{o.castShadow=false;o.receiveShadow=false})
  const cuts=Array.from(new Set([...film.tracks.map(e=>e.t),...changes[id]||[]])).sort((a,b)=>a-b)
  const shafts=[]
  // The tabletop hides the lower ends of the rods. Continue each dowel
  // in the pit at exactly the width and angle of its upper half.
  function pit(){
    const height=2*17.4*Math.tan(eye.fov*Math.PI/360)
    for(const m of shafts)m.visible=false
    for(const [i,{x,y,w,angle}] of sticks.entries()){
      const m=shafts[i]??=handle(scene,.106,10,0,0,0,{card})
      m.visible=true
      m.quaternion.copy(eye.quaternion)
      m.rotateZ(angle)
      m.position.set(x*height*8/9,y*height/2,-17.4).applyQuaternion(eye.quaternion).add(eye.position)
      m.scale.x=w*height/.106
    }
  }
  const state={closed:false,cover:0,away:0}
  // A slow GPU can skip the closed beat. Commit a solid frame first even
  // in that case. Scrubbing and chapter starts are absolute-time poses.
  let last=-1,opaque=false,installed=false
  function pose(t,lens,size,poster,live){
    let k=cuts.findIndex(at=>at>t)
    if(k<0)k=cuts.length
    const a=cuts[k-1]??.19,b=cuts[k]??duration-.28
    let cover=poster?0:Math.max(1-ease(t,a+.17,a+.69),ease(t,b-.635,b-.17))
    if(!poster&&b-a<.82&&t>=a&&t<=b)cover=1
    if(live&&last!==-1&&last!==k&&!opaque)cover=1
    last=k
    const away=(1-cover)*ease(size,.5,.69)
    rail.position.y=.615-away*.95
    wings.forEach((w,i)=>w.position.x=(i?1:-1)*(4.76+away*1.79-cover*5.42))
    Object.assign(state,{cover,closed:cover===1,away,k})
    pit()
    if(installed)return
    installed=true
    const {post}=lens,r=H.renderer,draw=post.render.bind(post)
    post.render=time=>{
      if(!state.closed)draw(time)
      r.setRenderTarget(null)
      if(state.closed){
        const old=r.getClearColor(new T.Color()),a=r.getClearAlpha()
        r.setClearColor(0x761c24,1)
        r.clear()
        r.setClearColor(old,a)
      }
      const auto=r.autoClear
      r.autoClear=false
      r.clearDepth()
      r.render(scene,eye)
      r.autoClear=auto
      opaque=state.closed
    }
  }
  return {pose,cuts,state}
}
