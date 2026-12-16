// A forepaw hangs from its actual shoulder, clear of the curve of the
// animal's flank. Resolve the unguided part of the gesture before IK.
import {gaitAt} from '../../cast/rig.js'
import {V,mix} from './paper.js?v=tales28'

export function forepaws(rig,o,size,radius,front,gesture=o.hands,strength=o.weights){
  const m=rig.measure,w=o.walk
  const step=w.total?gaitAt(w.d/size,w.total/size,{L:m.thigh+m.shin,step:m.step,lift:m.swing}):null
  const dir=Math.max(-1,Math.min(1,2*Math.cos(w.dir-o.yaw)))
  const hands=[null,null],weights=[0,0]
  for(const l of rig.limbs){
    const {s,i}=l
    const a=strength?.[i]??Number(!!gesture?.[i]||!!o.worldHands?.[i])
    l.counter=false
    if(o.worldHands?.[i]){weights[i]=a;continue}
    const swing=step?-.758*step.feet[i].z*dir:0
    const z=front+swing,wide=radius+.035*(step?.env||0)
    const drop=Math.sqrt(Math.max(.01,((m.upper+m.fore)*.926)**2-(wide-m.shoulder)**2-(z-m.shoulderZ)**2))
    const down=[s*wide,m.shoulderY-drop,z]
    hands[i]=down.map((v,j)=>mix(v,gesture?.[i]?.[j]??v,a))
    weights[i]=1
    l.flank=front
    l.counter=!a&&!!step
  }
  return {hands,weights,worldHands:o.worldHands}
}
const dir=V()
export function followWrist({hand,arm}){
  dir.copy(hand.position).applyQuaternion(arm.joint.quaternion).applyQuaternion(arm.base.quaternion)
  hand.rotation.z=Math.atan2(dir.x,-dir.y)
}
