// A single printed silhouette rides each stick. Poses change on a spoken
// beat and travel as one piece. Even on a seek there is no tween between poses.
import {V,sin,group,mix} from '../../../paper.js?v=tales29'
import {sheets} from './paper.js?v=whole2'

// Square number, horizontal handle line and baseline (pixels within the
// square), printed height and the two painted fist centres, upper first.
const book={
  boy:{
    rest:[0,230,417], pray:[1,199,417], fear:[9,230,417], cheer:[12,231,417],
    climb:[2,168,412,2.19,[[296,143],[268,213]]]
  },
  girl:{
    rest:[3,235,414], pray:[4,202,414], fear:[10,200,416], cheer:[13,200,417],
    climb:[5,173,412,2.18,[[64,96],[65,161]]]
  },
  tiger:{
    rest:[6,215,410], pray:[7,185,410], prowl:[11,206,415],
    climb:[8,177,410,2.23,[[321,132],[292,202]]],
    tumble:[14,183,381,2.18], land:[15,222,403,2.13], bump:[16,199,403,2.12], run:[17,190,401,2.15]
  }
}

export async function load(){
  const cut=await sheets()
  return (parent,{name},paper)=>{
    if(!Object.hasOwn(book,name))return null
    const p=group(parent)
    const poses=new Map()
    for(const [key,art] of Object.entries(book[name]))poses.set(key,cut(p,paper,key,art))
    let active
    return {group:p,poses,pose(o,t,dir,onPlane){
      const {pose,angle=0,grip,weight=0}=o.rope.card
      if(active)active.face.visible=false
      active=poses.get(pose)
      active.face.visible=true
      // Read the line by rocking the shaft, never by stretching the mouth.
      p.position.set(0,0,.094)
      p.rotation.set(0,.056*dir,angle+.041*o.level+.024*sin(2.27*t+o.phase))
      if(grip){
        const [hi,lo]=active.hands
        const middle=hi.clone().lerp(lo,.5)
        const depth=p.position.z+middle.z
        const target=onPlane(grip.clone(),depth)
        const top=onPlane(grip.clone().add(V(0,1,0)),depth)
        const tilt=Math.atan2(hi.x-lo.x,hi.y-lo.y)-Math.atan2(top.x-target.x,top.y-target.y)
        p.rotation.set(0,p.rotation.y*(1-weight),mix(p.rotation.z,tilt,weight))
        const offset=middle.clone().applyAxisAngle(V(0,0,1),tilt)
        p.position.x=(target.x-offset.x)*weight
        p.position.y=(target.y-offset.y)*weight
      }
      const socket=V(0,.757,0).applyEuler(p.rotation).add(p.position)
      return socket
    }}
  }
}
