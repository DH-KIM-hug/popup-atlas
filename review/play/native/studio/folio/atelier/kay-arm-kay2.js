// The toy, tears and flowers need exact targets. On a free arm only,
// retarget KayKit directions onto the two existing constant-length links.
// Seeking is stateless, including the first/last pose in Waving.
import {T,V,mix,ease} from '../paper.js?v=tales29'
import {Waving,Idle_A,Walking_B} from './kay-motion-kay2.js'

function sample(clip,frame,side){
  const j=Math.floor(frame),a=clip[j],b=clip[Math.min(j+1,clip.length-1)]
  const vector=k=>V(...[0,1,2].map(axis=>{
    const n=side*12+k+axis
    return mix(a[n],b[n],frame-j)
  })).normalize()
  return [vector(0),vector(3),vector(6),vector(9)]
}
const down=V(0,-1,0)
const quat=()=>new T.Quaternion()
function palm(axis,normal){
  const y=axis.clone().negate(),x=V().crossVectors(y,normal).normalize()
  return quat().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y)))
}
function blend(src,dst,k){
  for(let i=0;i<src.length;i++)src[i].lerp(dst[i],k).normalize()
}
export function perform(l,t,o,kind,step){
  const {arm,hand,gesture,i}=l
  const hold=Boolean(o.grips?.[i])
  const reach=hold?1:(o.hands?.[i]||o.worldHands?.[i])?(o.weights?.[i]??o.reach??1):0
  if(reach>=1){
    if(o.cradle?.side===i){
      gesture.carry(o.cradle.roll)
      return true
    }
    return false
  }
  const goal=sample(Idle_A,(t*30)%(Idle_A.length-1),i)
  // The toy actor has a much narrower shoulder girdle and its forearms
  // hang in front of the shirt. Bring the idle elbows in under the cuffs.
  goal[0].x*=.51;goal[1].x*=.28
  goal[0].normalize();goal[1].normalize()
  if(l.walking){
    const n=Math.max(1,Math.round(o.distance/step)),d=o.dist*n/o.distance
    const phase=((d-.5)*.5+1)%1
    const stride=sample(Walking_B,phase*(Walking_B.length-1),i)
    const fade=ease(Math.min(d,n-d),0,.6)
    // Retain the planted-foot counter-swing. Walking_B has a pronounced
    // rear bias at the wrists that otherwise puts both arms behind him.
    const swing=-l.stride/.495
    for(let j=0;j<2;j++){
      stride[j].x*=j?.31:.44
      stride[j].z=mix(stride[j].z,swing,.57)+.058
      stride[j].normalize()
    }
    blend(goal,stride,fade*.81)
  }
  let open=0
  if(!i&&o.hello){
    const time=o.hello.at??t,start=1.04,end=start+(Waving.length-1)/30
    const weight=ease(time,.354,start)*(1-ease(time,end,3.952))
    if(weight>0){
      const f=T.MathUtils.clamp((time-start)*30,0,Waving.length-1)
      const wave=sample(Waving,f,0)
      // The paper ears protrude further than the mannequin's. Keep the
      // palm clear of the cheek at each inward extreme without pausing.
      const near=ease(wave[1].x,-.86,-.15)
      wave[0].y*=.88
      wave[1].x-=.391*near
      wave[2].x-=.11*near
      blend(goal,wave,weight)
      open=ease(time,.672,1.245)*(1-ease(time,3.112,3.751))
    }
  }
  const [upper,lower,axis,normal]=goal
  const ikUpper=arm.base.quaternion,ikLower=ikUpper.clone().multiply(arm.joint.quaternion)
  const a=quat().setFromUnitVectors(down,upper).slerp(ikUpper,reach)
  const b=quat().setFromUnitVectors(down,lower).slerp(ikLower,reach)
  arm.base.quaternion.copy(a)
  arm.joint.quaternion.copy(a).invert().multiply(b)
  hand.quaternion.copy(b).invert()
  const wrist=palm(axis,normal)
  if(reach>0){
    const elbow=V(0,1,0).applyQuaternion(ikLower)
    const drift=Math.atan2(-elbow.x,Math.max(.075/arm.lower,elbow.y))
    gesture.show(kind,0,o.wrist?.[i]??(kind==='hold'?0:drift*.72))
    wrist.slerp(gesture.wrist.quaternion,reach)
    open=mix(open,kind==='open'?1:0,reach)
  }
  gesture.wrist.quaternion.copy(wrist)
  gesture.curl(open,kind==='hold'?reach:0,kind==='point'&&reach>.5)
  return true
}
