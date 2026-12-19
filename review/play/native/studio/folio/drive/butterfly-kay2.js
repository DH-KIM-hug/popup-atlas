// A moving flower carries the body of the folded butterfly.
// Timing is relative to the second line of the garden scene.
const limit = x => Math.min(1, Math.max(0, x))
const blend = (a,b,t) => a+(b-a)*t
function rise(t,a,b) {
  const u=limit((t-a)/(b-a))
  return u*u*(3-2*u)
}
function burst(t,a,b,c,d) {
  return rise(t,a,b)*(1-rise(t,c,d))
}

// The curve has a first hovering loop, a pause for the pointing hand, two
// little climbs above the hops, then a low pass ahead of the running child.
// Timestamps below measure seconds from the line where he spots the butterfly.
function route(t,flower) {
  const stops=[
    [.94,flower.x,flower.y+.156,flower.z],
    [1.88,-.365,1.484,.516],
    [2.67,-.664,1.895,.263],
    [3.74,-1.086,1.704,.092],
    [5.18,-1.291,2.014,-.032],
    [6.71,-1.037,1.936,-.075],
    [7.35,-.964,1.767,-.094],
    [8.22,-.444,2.259,-.244],
    [9.11,-.181,1.946,-.084],
    [9.94,.173,2.217,.074],
    [11.02,.126,1.733,.125],
    [11.87,-.238,1.542,.165],
    [13.15,-.152,1.438,.07],
    [14.26,.189,1.685,-.014],
    [15.22,1.014,2.061,-.203],
    [16.15,2.042,1.853,-.276],
    [17.36,3.324,2.19,-.139],
    [18.65,3.548,1.896,-.08],
    [19.47,3.728,2.375,-.513],
    [20.66,4.823,2.667,-1.23],
    [22.06,6.026,3.958,-2.64]
  ]
  let i=0
  while(i+2<stops.length && t>stops[i+1][0])i++
  const l=stops[i],r=stops[i+1],dt=r[0]-l[0],u=limit((t-l[0])/dt)
  const slope=(j,k)=>{
    if(j===0||j===stops.length-1)return 0
    const x=stops[j-1],z=stops[j+1]
    return (z[k]-x[k])/(z[0]-x[0])
  }
  const coord=k=>blend(l[k],r[k],u*u*(3-2*u))+
    dt*u*(1-u)*((1-u)*slope(i,k)-u*slope(i+1,k))
  return flower.clone().set(coord(1),coord(2),coord(3))
}

export function garden(s) {
  if(s.page!==2)return
  const t=s.t-s.at(2),kid=s.cast.a
  const wing=s.H.scene.getObjectByName('orange spots')
  if(!wing?.visible||t>22.46)return
  const flower=s.H.scene.getObjectByName('sprout lost car 1')
  const bud=flower.userData.parts.blossom
  const vec=(x,y,z)=>wing.position.clone().set(x,y,z)
  const pin=bud.localToWorld(vec(0,.019,.073))
  const arrive=rise(t,-5.12,-2.55)
  const launch=rise(t,.94,1.71)
  const perch=arrive*(1-launch)
  // A short flurry leads motion off the petal. On descents the wings
  // open wide, while the body and the direction of travel carry on.
  const brake=burst(t,-2.75,-2.17,.49,1.016)
  const glide=Math.max(...[2.53,4.91,8.26,9.95,12.05,15.34,17.56,19.91]
    .map(a=>burst(t,a-.21,a+.122,a+.448,a+.721)))
  const open=rise(t,-5.16,-4.36)
  const active=(1-brake)*(1-.921*glide)
  const phase=2*Math.PI*(3.54*t+.134*Math.sin(2.93*t)+.062*Math.sin(5.37*t))
  const a=route(t-.075,pin),b=route(t+.075,pin)
  const velocity=b.sub(a).multiplyScalar(1/.15)
  const speed=Math.min(1,velocity.length())
  const oldScale=wing.scale.x
  const scale=blend(.829,.928,launch)-.341*rise(t,18.67,22.34)
  wing.scale.setScalar(blend(oldScale,scale,open))
  const oldRoll=wing.rotation.z,oldYaw=wing.rotation.y
  const bank=-.527*Math.tanh(velocity.x)+.113*Math.sin(2.7*t)
  const yaw=.416*Math.tanh(velocity.x)+.16*Math.cos(2.38*t)
  wing.rotation.set(
    open*blend(-.118+.187*Math.tanh(velocity.y),-.163,perch),
    blend(oldYaw,blend(yaw,.444,perch),open),
    blend(oldRoll,blend(bank,-.22+flower.rotation.z,perch),open),'YXZ')
  const onFlower=pin.clone().sub(vec(0,-.208,0).multiplyScalar(wing.scale.x).applyQuaternion(wing.quaternion))
  const pos=route(t,pin)
  pos.y+=launch*(.045*active*Math.sin(phase-.51)+.064*Math.sin(t*4.383)*(1-.5*speed))
  pos.z+=launch*.054*Math.sin(3.21*t)
  if(t<.94){
    wing.position.lerp(onFlower,arrive)
    wing.position.y+=.214*Math.sin(arrive*Math.PI)**2
  }else wing.position.copy(onFlower.lerp(pos,launch))
  const spread=blend(.251,.689+.556*Math.sin(phase),active)
  wing.userData.parts.forEach((side,i)=>{
    const sign=i===0?-1:1
    const rest=.832+.185*Math.cos(2.371*t)+.054*sign
    const ang=blend(spread,rest,brake)+sign*.074*Math.tanh(velocity.x)
    side.rotation.y=blend(side.rotation.y,sign*ang,open)
    side.rotation.z=sign*.079*active*open*Math.sin(phase-.68)
  })
  // Let the child's gaze find the insect before his pointing hand rises.
  // No alteration to the wrist, shoulder, walk, fall or sight-line solver.
  const notice=burst(t,-.621,.086,19.678,21.772)
  const target=route(t-.113,pin)
  const dy=target.y-(kid.y+1.583)
  const dx=Math.max(.31,target.x-kid.x)
  kid.focus+=notice*(.341+.174*Math.cos(t*1.361)-.169*speed)
  kid.nod=blend(kid.nod,-.61*Math.atan2(dy,dx)+.018*Math.sin(t*3.96),notice)
  kid.tilt+=.096*notice*Math.sin(1.514*t+.646)
}
