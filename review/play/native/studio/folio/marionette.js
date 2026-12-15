import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales24'
import {folds} from './tide.js?v=tales24'
import {gaitAt} from '../../cast/rig.js'

// A section of folded tubing with two socket ends. Its local +Y runs
// from the first crease to the next. In profile it keeps its thickness.
const up=V(0,1,0)
export function tube(fold,parent,c,a,b=a,r=1){
  const m=group(parent)
  fold(m,0,0,0,c,[[-.068,a*.931,a*r],[.112,a,a*r],[.935,b,b*r],[1.068,b*.849,b*r]])
  const delta=V()
  return {m,place(p,q){
    delta.subVectors(q,p)
    const length=delta.length()
    m.position.copy(p)
    m.visible=length>.000001
    m.scale.y=length
    if(m.visible)m.quaternion.setFromUnitVectors(up,delta.multiplyScalar(1/length))
  }}
}
export function hinge(fold,parent,c,d,r1,r2,r3,sign,length){
  const top=tube(fold,parent,c,r1,r2),low=tube(fold,parent,d,r2,r3)
  const join=group(parent)
  fold(join,0,0,0,c,[[-r2*.826,r2*.666],[0,r2*1.069],[r2*.811,r2*.742]])
  const direction=V(),joint=V()
  let excess=0
  return {low:low.m,get excess(){return excess},show(on){top.m.visible=low.m.visible=join.visible=on},pose(p,q,projection=length){
    const delta=direction.subVectors(q,p)
    excess=Math.max(0,delta.length()-2*length)
    const height=Math.sqrt(Math.max(.0001,projection**2-.25*delta.lengthSq()))
    joint.lerpVectors(p,q,.5)
    direction.set(0,delta.z,-delta.y).normalize()
    joint.addScaledVector(direction,height*sign)
    join.position.copy(joint)
    top.place(p,joint);low.place(joint,q)
  }}
}
export function eyes(h,{x,y,z,w=.043,height=w*1.189,yaw=1.061,cheek=.061,iris=ink,shine=true}){
  const eyes=[]
  for(const d of sides){
    const side=group(h,d*x,y,z)
    side.rotation.y=d*yaw
    if(cheek)disk(side,d*w*.864,-height*1.497,-.013,cheek,cheek*.937,'#ff9290')
    const pupil=disk(side,0,0,.009,w,height,iris,shine?o=>o('#fff8e7',-.212*w,.362*height,w*.29,height*.266):null)
    const crescent=patch(side,0,0,.021,soft([[-1.6,-.326],[-.988,.519],[-.358,.914],[.316,.946],[1.171,.514],[1.514,-.326],[1.116,-.341],[.401,.163],[-.18,.244],[-.916,-.278]],1).map(([a,b])=>[a*w,b*height]),iris)
    const lid=disk(side,0,-.136*height,.018,1.241*w,.247*height,iris)
    const brow=disk(side,0,2.111*height,.011,w*1.279,.231*height,iris)
    eyes.push({side,pupil,crescent,lid,brow,d})
  }
  return (t,o)=>{
    const happy=(o.joy||0)>.596
    const closed=o.shut>.517||o.sleep>.517||sin(t*1.833+o.phase)>.998
    for(const {pupil,crescent,lid,brow,d} of eyes){
      crescent.visible=happy&&!o.sleep
      pupil.visible=!closed&&!happy
      pupil.scale.set(1+.261*o.surprise,1-.289*o.angry+.31*o.surprise,1)
      pupil.position.x=.207*w*o.look
      lid.visible=closed&&!happy
      lid.rotation.z=-d*o.sad*.44
      brow.visible=o.angry+o.sad+o.surprise>.12
      brow.rotation.z=d*(.421*o.angry-.527*o.sad)
      brow.position.y=height*(2.241+.429*o.surprise)
    }
  }
}
export function gait(o,length,step,lift=.242){
  const {walk}=o
  const size=o.size*Math.max(.06,o.scale??1)
  return gaitAt(walk.d/size,walk.total/size||.4,{L:length,step,lift})
}
export function align(o,h,local,world,w){
  if(!world||!w)return
  const p=o.obj.root.worldToLocal(world.clone())
  h.position.lerp(p.sub(local.clone().applyQuaternion(h.quaternion)),w)
}
export function finger(o,root,i,p){
  const w=o.weights?.[i]||0
  if(w>0){
    const target=o.worldHands?.[i]
    if(target)p.lerp(root.worldToLocal(V(...target)),w)
    else if(o.hands?.[i])p.lerp(V(...o.hands[i]),w)
  }
  return p
}


// Long flexible strips (necks, reeds, plaits) bend as a single printed
// sheet. Save its original cross sections and transport them along a curve.
// The rings always start in their rest positions, including on rewind.
export function bentStrip(fold,root,c,n,radius){
  const ring=Array.from({length:n+1},(_,j)=>[j/n,radius(j/n),radius(j/n)])
  const mesh=fold(root,0,0,0,c,ring)
  mesh.frustumCulled=false
  const {position,normal}=mesh.geometry.attributes
  const rest=position.clone(),base=normal.clone()
  const centers=ring.map(()=>V()),shapes=ring.map(()=>mesh.quaternion.clone())
  const tangent=V(),delta=V()
  const keys=Uint16Array.from({length:rest.count},(_,i)=>Math.round(n*Math.min(1,Math.max(0,rest.getY(i)))))
  return (a,b,c,d,path=null)=>{
    if(path){
      for(let j=0;j<=n;j++)path(j/n,centers[j])
      for(let j=0;j<=n;j++){
        tangent.subVectors(centers[Math.min(n,j+1)],centers[Math.max(j-1,0)])
        shapes[j].setFromUnitVectors(up,tangent.normalize())
      }
    }else for(let j=0;j<=n;j++){
      const u=j/n,v=1-u
      centers[j].copy(a).multiplyScalar(v*v*v).addScaledVector(b,3*v*v*u).addScaledVector(c,3*v*u*u).addScaledVector(d,u*u*u)
      tangent.subVectors(b,a).multiplyScalar(v*v).addScaledVector(delta.subVectors(c,b),2*u*v).addScaledVector(delta.subVectors(d,c),u*u)
      shapes[j].setFromUnitVectors(up,tangent.normalize())
    }
    for(let i=0;i<rest.count;i++){
      const j=keys[i]
      delta.set(rest.getX(i),rest.getY(i)-j/n,rest.getZ(i)).applyQuaternion(shapes[j]).add(centers[j])
      position.setXYZ(i,delta.x,delta.y,delta.z)
      delta.fromBufferAttribute(base,i).applyQuaternion(shapes[j])
      normal.setXYZ(i,delta.x,delta.y,delta.z)
    }
    position.needsUpdate=normal.needsUpdate=true
  }
}
