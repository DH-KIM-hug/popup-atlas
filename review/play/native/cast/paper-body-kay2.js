// Pin skeleton for the studio's folded figures. All lengths are in local model
// units. The costume and the renderer never decide where a joint ends.
import * as T from 'three'
import {gaitAt} from './rig.js'

const V=(...a)=>new T.Vector3(...a)
const clamp=T.MathUtils.clamp, forward=V(0,0,1), down=V(0,-1,0)
const RAD=Math.PI/180
function pin(parent,name,x=0,y=0,z=0){
  const p=new T.Group()
  p.name=name;p.position.set(x,y,z);parent.add(p)
  return p
}

// Preserve the lengths even for a goal outside the workspace. The plane of
// the elbow follows the direction of reach, with an outward bias on its side.
function chain(parent,name,upper,lower){
  const base=pin(parent,name+' root')
  const joint=pin(base,name+' hinge',0,-upper)
  const end=pin(joint,name+' end',0,-lower)
  const dir=V(),pole=V(),u=V(),v=V(),swing=new T.Quaternion(),q=new T.Quaternion()
  function aim(target,side){
    dir.subVectors(target,base.position)
    const requested=dir.length()
    if(requested<1e-7)dir.copy(down)
    else dir.divideScalar(requested)
    const d=clamp(requested,Math.abs(upper-lower)+.006,upper+lower-.0002)
    const a=(upper*upper+d*d-lower*lower)/(2*d)
    const b=Math.sqrt(Math.max(0,upper*upper-a*a))
    if(side){
      swing.setFromUnitVectors(forward,dir)
      pole.set(.40*side,-.916515,0).applyQuaternion(swing)
    }else{
      pole.copy(forward).addScaledVector(dir,-dir.z)
      if(pole.lengthSq()<1e-7)pole.set(0,1,0)
    }
    pole.normalize()
    u.copy(dir).multiplyScalar(a).addScaledVector(pole,b).normalize()
    v.copy(dir).multiplyScalar(d-a).addScaledVector(pole,-b).normalize()
    base.quaternion.setFromUnitVectors(down,u)
    q.setFromUnitVectors(down,v)
    joint.quaternion.copy(base.quaternion).invert().multiply(q)
    end.quaternion.copy(q).invert()
    return Math.max(0,requested-d)
  }
  return {base,joint,end,upper,lower,aim}
}

export const standardBody=Object.freeze({
  ankle:.119,hip:.588,stance:.123,thigh:.239,shin:.236,
  shoulder:.249,shoulderY:1.094,shoulderZ:.034,upper:.268,fore:.259,
  step:.354,swing:.164,footRoll:.56,neck:1.19,collar:1.135
})

export function paperBody(scene,name,scale=1,proportions={}){
  const m={...standardBody,...proportions}
  const root=pin(scene,name),pelvis=pin(root,'pelvis',0,m.hip),body=pin(pelvis,'torso',0,-m.hip)
  const collar=pin(body,'collar',0,m.collar),neck=pin(body,'neck',0,m.neck)
  root.scale.setScalar(scale)
  const limbs=[-1,1].map((s,i)=>{
    const arm=chain(body,'arm '+s,m.upper,m.fore)
    const leg=chain(root,'leg '+s,m.thigh,m.shin)
    const foot=pin(leg.end,'sole',0,-m.ankle)
    return {s,i,arm,leg,foot,hand:arm.end,rest:V(),target:V(),support:V(),excess:V()}
  })
  function pose(o){
    const {x=0,y=0,z=0,yaw=0,dist=0,down:dip=0,lean=0,roll=0}=o
    root.visible=true;root.position.set(x,y,z);root.rotation.y=yaw
    if(o.pivot)root.position.add(V(.39*m.stance*o.pivot*scale,0,0).applyQuaternion(root.quaternion))
    const length=m.thigh+m.shin
    const gait=gaitAt(o.distance?dist:0,o.distance||m.step,{L:length,step:m.step,lift:m.swing})
    const dir=Number.isFinite(o.heading)?o.heading:yaw
    const reverse=clamp(Math.cos(dir-yaw)*2,-1,1)
    const strideDir=V(Math.sin(dir-yaw),0,Math.cos(dir-yaw))
    const sway=gait.q*reverse
    const turn=Math.atan2(Math.sin(yaw),Math.cos(yaw))
    const twist=-.54*Math.sin(turn)+.04*sway+(o.twist||0)
    const hipY=m.hip-dip+gait.hip-length
    pelvis.position.set(0,hipY,0)
    pelvis.rotation.set(lean*.77,twist,.025*sway+roll,'YXZ')

    let hipLimit=hipY
    for(const l of limbs){
      const {i,s,leg,support,rest}=l
      const f=gait.feet[i]
      // In a pivot turn the inside foot carries the weight while the
      // outside foot steps around it. Both soles settle at the end.
      const pivot=o.pivot||0
      const lift=f.y+(i?.079*pivot:0)
      const pitch=f.pitch*RAD*m.footRoll+(i?.193*pivot:0)
      l.planted=lift<1e-6
      l.stride=f.z*reverse
      // The foot rolls about the ankle, with extra lift at toe-off to
      // clear the longer front of the shoe. The sole is flat in support.
      const clearance=Math.max((m.toeLength??.205)*Math.sin(pitch),-(m.heelLength??.105)*Math.sin(pitch),0)
      support.copy(strideDir).multiplyScalar(f.z)
      // Evaluate facing at the footprint, not at the passing hip.
      // The contact point and toe direction then stay put through turns.
      const offset=s*m.stance*(1-(i?.06:.61)*pivot)
      l.toe=gait.env&&o.facingAt?o.facingAt(dist+f.z)-yaw:0
      support.x+=offset*Math.cos(l.toe)
      support.z-=offset*Math.sin(l.toe)
      support.y=m.ankle+lift+clearance*.52
      const offset2=(support.x-s*m.stance)**2+support.z**2
      hipLimit=Math.min(hipLimit,support.y+Math.sqrt(Math.max(0,(length-.0003)**2-offset2)))
      leg.base.position.set(s*m.stance,hipY,0)
      const grip=o.grips?.[i]??Number(!!(i?o.blooms:o.bag))
      const carry=(m.restX??.355)+.072*grip
      const swing=-l.stride*(.795-.245*grip)
      rest.set(s*carry,T.MathUtils.lerp((m.restY??.61)+.031*gait.env,.848+.019*sway,grip),.116+.151*grip+swing)
      l.free=!grip&&(!(o.hands?.[i]||o.worldHands?.[i])||!(o.weights?.[i]??o.reach??1))
      l.walking=gait.env>0
      l.pitch=pitch
    }
    pelvis.position.y=hipLimit
    for(const l of limbs){
      const {s,leg,arm,support}=l
      leg.base.position.y=hipLimit
      l.legError=leg.aim(support,0)
      leg.end.quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(l.pitch,l.toe+s*.054,0,'YXZ')))
      arm.base.position.set(s*m.shoulder,m.shoulderY,m.shoulderZ)
    }
    // Both goals contribute to the same weight shift. World-space goals
    // (a shared handle, a hug) are resolved again after the body follows.
    const shift=V()
    function goal(l){
      const point=o.worldHands?.[l.i],local=o.hands?.[l.i]
      const weight=o.weights?.[l.i]??o.reach??1
      if(point)body.worldToLocal(l.target.set(...point))
      else if(local)l.target.set(...local)
      else l.target.copy(l.rest)
      l.target.lerp(l.rest,1-clamp(weight,0,1))
      return l.target
    }
    for(const l of limbs){
      const v=l.excess.subVectors(goal(l),l.arm.base.position)
      v.setLength(Math.max(0,v.length()-m.upper-m.fore+.012))
      if(o.worldHands?.[l.i])shift.add(v)
    }
    shift.clampLength(0,.089)
    pelvis.position.addScaledVector(shift.clone().setY(0).applyQuaternion(pelvis.quaternion),.46)
    pelvis.rotation.z-=shift.x*.61
    pelvis.rotation.x+=shift.z*.63
    for(const l of limbs){
      const target=goal(l)
      l.arm.base.position.add(l.excess.clone().clampLength(0,.041))
      l.armError=l.arm.aim(target,l.s)
    }
    return {sway,turn,twist}
  }
  return {root,body,collar,neck,limbs,pose,measure:m}
}
