// An alternate, folded suit for the red car story. Measured against the
// KayKit Rogue silhouette (47% head). Keep the wrists and heel pins in the
// book's coordinates. Free arms follow the sampled KayKit directions.
// Stock .016, 252 px/unit. 2.10 high, .954 crown to jaw, .59 chest.
// rc_child_stand, turn, run and bed supply the shirt, cuff and shoe colours.
import {cut,soft,rect} from '../paper.js?v=tales29'
import {paperKit} from '../../../cast/paper.js'
import {paperBody} from '../../../cast/paper-body-kay2.js'
import {makeHand} from './kay-hand-kay2.js'
import {perform} from './kay-arm-kay2.js'
import {dressBoy} from '../ihyeon-kay4.js'
import {directChild} from '../motoring.js?v=press1'
import {portraitOf} from './child-kay2.js'

const skin='#ffd09a',lemon='#ffca39',honey='#f3a326',blue='#397cb3',cream='#fff4d4'
const pattern={
  ankle:.132,hip:.558,stance:.156,thigh:.222,shin:.215,step:.325,footRoll:.494,
  toeLength:.244,heelLength:.116,neck:1.108,collar:1.074,
  shoulder:.307,shoulderY:1.019,shoulderZ:.055,upper:.251,fore:.244,restX:.421,restY:.56
}
function suit(H,rig){
  const {body,neck,limbs}=rig
  const kit=paperKit(H,{T:.016,ppu:252,depth:.188})
  const wrap=(parent,name,tint,rings)=>kit.tube(name,rings,{parent,tint,capTop:true,capBottom:true})
  const round=(y,r,d=r)=>[y,r,d,.62*Math.min(r,d)]
  const stitch={edgeWidth:.002,thickness:.009,pxPerUnit:411}
  wrap(body,'neck',skin,[round(1.01,.113,.096),round(1.26,.128,.102)])
  wrap(body,'shorts',blue,[round(.463,.246,.168),round(.539,.28,.189),round(.659,.266,.185)])
  wrap(body,'shirt',lemon,[round(.558,.311,.214),round(.644,.333,.219),round(.842,.317,.203),
    round(.982,.329,.183),round(1.037,.303,.165),round(1.096,.172,.127)])
  wrap(body,'hem','#efaa2b',[round(.544,.317,.217),round(.565,.32,.219)])
  wrap(body,'folded collar',honey,[round(1.081,.206,.139),round(1.115,.153,.116)])
  const pocket=cut(body,soft([[-.071,.063],[.071,.063],[.064,-.042],[.001,-.073],[-.063,-.042]],1),
    '#ffdb5c',(o,a,r,l)=>{
      l('#ca7825',.009,[-.069,.041],[.068,.041])
      for(let j=0;j<3;j++)l('#df9a24',.005,[-.048+.035*j,-.035],[-.029+.035*j,-.041])
      o('#cc4837',.034,.045,.015,.015)
    },.131,.872,.203,stitch)
  pocket.rotation.x=-.125
  for(const l of limbs){
    const {arm,leg,foot,s}=l,a=arm.upper,b=arm.lower,c=leg.upper,d=leg.lower
    wrap(arm.base,'round sleeve',lemon,[round(-.166,.134,.116),round(-.091,.144,.122),
      round(.009,.127,.112),round(.057,.094,.091),round(.079,.046,.054)])
    wrap(arm.base,'turned sleeve',honey,[round(-.174,.135,.117),round(-.148,.139,.12)])
    wrap(arm.base,'upper arm',skin,[round(-a-.065,.044,.038),round(-a,.091,.078),round(-.12,.1,.084)])
    wrap(arm.joint,'forearm',skin,[round(-b-.025,.062,.048),round(-b+.039,.075,.057),
      round(-.099,.093,.078),round(.002,.09,.077),round(.048,.062,.05)])
    makeHand(l,skin)
    wrap(leg.base,'thigh',skin,[round(-c-.061,.068),round(-c,.098,.1),round(.015,.121,.115)])
    wrap(leg.base,'denim',blue,[round(-.152,.142,.137),round(-.053,.148,.144),round(.039,.134,.139)])
    wrap(leg.base,'folded denim','#5d9ec7',[round(-.163,.146,.143),round(-.134,.147,.144)])
    wrap(leg.joint,'calf',skin,[round(-d,.081,.077),round(-.108,.092,.091),round(.005,.098,.097),round(.061,.065)])
    wrap(leg.joint,'sock',cream,[round(-d-.008,.085,.083),round(-d+.082,.094,.095)])
    wrap(leg.joint,'sock rib','#fff9ed',[round(-d+.059,.097,.099),round(-d+.081,.097,.099)])
    // The sole is built around the ankle pivot. No offset is applied after
    // walking, so contact remains on the same floor when the toes roll.
    const sock=wrap(foot,'bed sock',cream,[[0,.076,.109,.058,0,.036],[.032,.085,.135,.066,0,.056],
      [.092,.092,.138,.071,0,.059],[.129,.088,.117,.071,0,.033],[.157,.081,.084,.061]])
    wrap(foot,'outsole','#b5693c',[[0,.111,.163,.074,0,.057],[.027,.124,.18,.081,0,.062]])
    wrap(foot,'foxing','#f1cd8c',[[.025,.124,.18,.083,0,.062],[.054,.126,.18,.081,0,.062]])
    wrap(foot,'canvas sneaker','#fff9e6',[[.052,.125,.181,.081,0,.062],[.096,.124,.174,.087,0,.059],
      [.131,.116,.151,.079,0,.046],[.156,.107,.112,.072,0,.013],[.172,.098,.099,.062]])
    for(let j=0;j<2;j++){
      const strap=cut(foot,soft(rect(.166,.037),1),j?'#ffeab8':'#ffdf92',null,0,.122+.025*j,.216-.052*j,stitch)
      strap.rotation.x=-.96;strap.rotation.z=.073*s
    }
    const badge=cut(foot,soft(rect(.093,.036),1),'#d65536',null,s*.123,.088,.057,stitch)
    badge.rotation.y=s*Math.PI/2
    l.socks=on=>{for(const layer of foot.children)layer.visible=(layer===sock)===on}
    l.socks(false)
  }
  const result=portraitOf(neck)
  result.head.position.set(0,.443,.006)
  result.head.scale.set(1.093,1.081,1.077)
  return result
}
export function littleDriver(H){
  const rig=paperBody(H.scene,'ihyeon',1,pattern)
  rig.poseArm=(l,t,o,kind)=>{
    if(l.i===1&&o.toGrip<1){
      // Roll the cupped hand up the side of the car as the knees fold.
      // Carry and hold use different wrist axes. Blend their actual frames.
      const {wrist,carry,show}=l.gesture
      carry(0)
      const from=wrist.children[0].children.map(p=>p.quaternion.clone())
      const palm=wrist.quaternion.clone()
      show('hold',0,o.wrist[1])
      wrist.quaternion.slerp(palm,1-o.toGrip)
      for(const [i,p] of wrist.children[0].children.entries())p.quaternion.slerp(from[i],1-o.toGrip)
      return true
    }
    return perform(l,t,o,kind,pattern.step)
  }
  const actor=directChild(dressBoy(H,rig,suit))
  const pose=actor.pose
  actor.pose=(t,o)=>{
    for(const l of rig.limbs)l.socks(!!o.bedSocks)
    pose(t,o)
  }
  actor.root.userData.edition='kay'
  return actor
}
