// The sentence about eating and sleeping is one little change of scenery.
// The same child stays at the same pin while the furniture folds on the rug.
import {V,ease,mix,pi,sin,group,cut,soft,block,disk} from '../paper.js?v=tales29'
import {arm,grasp,wrist,floor,inFrame,pulse} from '../stage.js?v=tales29'
import {putCar} from '../plays/red_car.js?v=drive2'
import {formed} from '../formed.js?v=tales29'
import {tuck,sit} from './bedtime-kay5.js'

const honey='#efaf61',pine='#b66d3c',cream='#fff9df'
function furniture(g){
  const chair=group(g,0,0,.192),table=group(g,0,0,.88)
  for(const d of [-1,1]){
    block(chair,d*.297,0,-.263,.072,1.089,.076,pine)
    block(chair,d*.297,0,.083,.072,.366,.076,pine)
    for(const z of [-.222,.221])block(table,d*.734,0,z,.116,.675,.112,pine)
  }
  block(chair,0,.787,-.263,.65,.251,.081,honey)
  block(chair,0,.333,-.064,.715,.079,.426,honey)
  block(table,0,.64,0,1.731,.091,.694,honey,(o,a,r,l)=>{
    l('#ffe1a2',.011,[-.837,.072],[.837,.072])
    r(pine,-.87,0,1.74,.027)
  })
  const mat=disk(table,-.291,.744,.051,.413,.251,'#339989',(o,a,r,l)=>{
    for(let i=-6;i<7;i++)l('#9bd9bf',.01,[.051*i,-.21],[.051*i,.21])
  })
  mat.rotation.x=-pi/2
  const bowl=group(table,-.236,.748,-.042)
  cut(bowl,soft([[-.219,.158],[-.208,.057],[-.078,0],[.077,0],[.206,.057],[.219,.158]],1),
    '#eb5938',(o,a,r,l)=>{
      l('#ffce62',.016,[-.229,.114],[.229,.114])
      for(const d of [-1,0,1])o(cream,d*.073,.066,.014,.014)
    },0,0,.091,{thickness:.14})
  disk(bowl,0,.158,.031,.202,.066,cream,o=>{
    for(let j=-2;j<=2;j++)o('#e8c59c',.062*j,.029*sin(j*2.132),.019,.012)
  })
  return {chair,table}
}
function spoon(g){
  const handle=group(g)
  cut(handle,soft([[-.055,-.024],[.938,-.016],[.938,.016],[-.055,.024],[-.082,0]],1),honey,null,0,0,0,{thickness:.018})
  const tip=group(g)
  disk(tip,0,0,0,.081,.039,'#d69955')
  const rice=disk(tip,0,.021,.011,.065,.032,cream)
  return {handle,tip,rice}
}
function feed(s,kid,u){
  const prop=s.use('One spoonful',spoon)
  const {tip,handle,rice}=prop.userData.parts
  const lift=ease(u,.274,.961),back=ease(u,1.457,1.995)
  const bite=lift-back
  const scoop=V(-1.312,1.015,.908)
  const lips=kid.obj.head.localToWorld(V(0,-.205,.224))
  const start=wrist(kid,-1)
  start.x+=.043;start.y-=.049;start.z+=.036
  const end=scoop.lerp(lips,bite)
  end.y+=.052*sin(pi*bite)
  inFrame(prop,...start.toArray())
  tip.position.copy(end.sub(start))
  handle.scale.x=tip.position.length()
  handle.quaternion.setFromUnitVectors(V(1,0,0),tip.position.clone().normalize())
  tip.rotation.z=.133*bite
  rice.scale.setScalar(1-ease(u,1.102,1.359))
  prop.scale.setScalar(ease(u,-.181,.223)*(1-ease(u,1.901,2.155)))
}

export function breakfast(s,kid,car,hand,grip){
  const u=s.t-s.at(5)
  kid.atTable=true
  const seated=ease(u,-.938,.158)
  const serve=ease(u,-.45,.212)
  const clear=ease(u,1.95,2.664)
  const rest=ease(u,2.154,3.043)
  const lift=pulse(u,.982,1.402,.616)
  const lean=sin(pi*lift)
  const bite=pulse(u,.991,1.241,.202)
  kid.lean=mix(kid.lean,.094+.055*lean-.051*bite,seated)
  kid.down*=1-seated
  kid.y+=.088*seated
  kid.yaw=mix(kid.yaw,-.117,seated)
  kid.look=mix(kid.look,-.573+.73*lift,seated)
  kid.focus=mix(kid.focus,-.113+.12*lift,seated)
  kid.nod=mix(kid.nod,.216-.159*lift+.051*bite,seated)
  kid.joy=bite
  kid.shut=.863*pulse(u,1.221,1.579,.189)
  arm(kid,-1,.446-.124*lift,.948+.235*lift+.035*lean,.416-.037*lift,serve*(1-clear),'hold')
  arm(kid,1,.282+.102*seated,.923+.039*seated,.368+.022*seated,1,'hold')
  if(!rest)kid.cradle={side:1,roll:hand}
  if(hand>0){
    kid.obj.pose(s.now,kid)
    grasp(kid,1,wrist(kid).lerp(grip,hand))
  }
  if(rest<1){
    const props=s.use('Kitchen on the rug',furniture)
    inFrame(props,-1.076,floor,0)
    const {chair,table}=props.userData.parts
    const chairUp=ease(u,-.959,-.103)*(1-rest)
    chair.visible=chairUp>0
    chair.scale.y=Math.min(1,chairUp+.036*rest)
    chair.position.z=.192-.29*rest
    const up=serve*(1-clear)
    table.visible=up>0
    table.scale.y=up
    table.position.z=.88+.325*(1-up)
  }
  if(rest===0){
    s.after(()=>{
      for(const {i} of kid.obj.rig.limbs)sit(kid,i,-1.626,1.502,-.04,seated)
      if(u>-.181&&u<2.155)feed(s,kid,u)
      const p=wrist(kid)
      p.y=Math.max(floor,p.y-.249*hand-.057)+.033*(1-hand)
      p.z+=.002*(1-hand)
      p.x+=.058*hand-.253*sin(pi*hand)
      putCar(car,p)
    })
    return
  }
  const bed=tuck(s,kid,car,{
    day:true,entry:rest,catchHem:ease(u,2.537,3.153),
    legs:ease(u,3.111,4.012),tug:ease(u,3.135,4.557),
    rest:ease(u,3.211,4.975),cuddle:ease(u,4.818,5.867),
    sleep:ease(u,3.785,4.558),breath:sin(2.209*u),look:0
  })
  s.after(()=>{
    const unfold=ease(u,2.174,3.101)
    bed.visible=unfold>0
    bed.position.z=.146*(1-unfold)
    bed.position.y-=.033*(1-unfold)
    bed.scale.set(.296+.704*unfold,1,.113+.887*unfold)
    const head=bed.userData.parts.head
    head.rotation.x=-(1-ease(u,2.364,3.268))*pi*.5
    head.visible=u>2.364
  })
}

// The five toys roll into two rows on a folded carrier. Its tabs sit
// between the palms. Wheels rest on the paper even during the two hops.
function carrier(g){
  block(g,0,-.045,0,1.894,.045,.692,'#ce894c')
  block(g,0,0,-.155,1.845,.103,.314,'#d49447')
  block(g,0,-.055,.35,1.917,.099,.032,'#269590',(o,a,r,l)=>{
    l('#9dcfab',.009,[-.928,.02],[.928,.02])
    for(let i=-5;i<=5;i++)o('#ffe7a4',i*.17,.066,.011,.011)
  })
  for(const d of [-1,1]){
    block(g,d*.942,-.036,.015,.049,.153,.69,'#41978a')
    block(g,d*.509,-.074,-.273,.215,.071,.164,'#ae6736')
  }
}
export function lowerArms(kid,reach,up){
  kid.wrist=[.904,-.904]
  for(const d of [-1,1])arm(kid,d,.505,.67+.12*up,.321+.074*up,reach,'hold')
}
export function carry(s,kid,toys,stack,hold){
  const {t}=s
  if(t<stack-1.277)return
  const tray=s.use('Little toy carrier',carrier)
  const lift=ease(t,hold-.321,hold+.284)
  const unfold=ease(t,stack-1.277,stack-.102)
  const grasp=ease(t,stack-1.277,stack+.37)
  lowerArms(kid,grasp,ease(t,hold,hold+1.18))
  if(t<hold+1.283)kid.nod-=.123*grasp*(1-ease(t,hold,hold+1.283))
  s.after(()=>{
    const left=wrist(kid,-1),right=wrist(kid,1)
    const span=right.clone().sub(left)
    const angle=Math.atan2(-span.z,span.x)*lift
    const middle=left.lerp(right,.5)
    middle.x+=.163*sin(angle)
    middle.y-=.073
    middle.z+=.163*Math.cos(angle)
    const base=V(.212,floor+.044,.691).lerp(middle,lift)
    inFrame(tray,...base.toArray(),1,0,angle)
    tray.scale.set(unfold,unfold,unfold)
    tray.visible=unfold>0
    for(const [i,o] of toys.entries()){
      const back=i===1||i===2
      const x=[-.59,-.345,.344,0,.591][i]
      const u=ease(t,stack-.643+.102*i,hold-.58+.05*i)
      const dest=tray.localToWorld(V(x,back?.103:0,back?-.155:.147))
      const p=V(o.x,o.y,o.z).lerp(dest,u)
      p.y+=.046*sin(pi*u)
      o.slope=0
      putCar(o,p,mix(o.yaw,angle,u))
    }
  })
}
