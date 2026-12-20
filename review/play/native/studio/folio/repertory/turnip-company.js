// The row stays alive while the next helper crosses the yard.
import {V,pi,sin,cos,mix,ease,group,disk,patch,trim} from '../paper.js?v=tales29'
import {floor,arc,go,arm,grasp} from '../stage.js?v=tales29'

function run(o,x,z,yaw,X,Z,Y,u){
  o.x=x;o.z=z;o.yaw=yaw
  o.walk={d:0,total:0,dir:yaw}
  go(o,X,Z,u,Y)
}
// A bend around the east end of the table. Walk length and bearing
// follow the bend in both directions, including a seek halfway home.
export function porchPath(s,o,u,out){
  const {doorX,doorZ,turnip,bed}=s.farm
  const x=turnip+(out?1.218:.748),z=bed-(out?.367:.291)
  const target=doorZ-.472
  const along=t=>{
    const v=1-t
    return [x*v**3+3*(1.596*v+2.998*t)*v*t+doorX*t**3,
      z*v**3-3*(.223*v+.786*t)*v*t+target*t**3]
  }
  const q=out?1-u:u
  const [X,Z]=along(q),[px,pz]=along(q-.001),[nx,nz]=along(q+.001)
  const dir=out?Math.atan2(px-nx,pz-nz):Math.atan2(nx-px,nz-pz)
  const near=out?-1.189:1.784
  const base=near+(dir-near)*ease(q,0,.071)
  o.x=X;o.z=Z
  o.yaw=base+Math.atan2(sin((out?.116:2.851)-base),cos((out?.116:2.851)-base))*ease(q,.926,1)
  o.walk={d:8.58*u,total:8.58,dir}
  o.look=out?-1:1
}
function spring(o,x,z,y,X,Z,Y,u,lift){
  o.x=mix(x,X,u);o.z=mix(z,Z,u)
  o.y=floor+mix(y,Y,u)+lift*arc(u)
  o.fly=arc(u)
  o.lean+=.154*arc(u)*(2*u-1)
  o.walk={d:0,total:0,dir:o.yaw}
}
function loft(o,t,at){
  const peek=ease(t,at(7,1,.214),at(7,2,.404))
  o.x=5.889;o.z=-3.862;o.y=floor+2.078
  o.yaw=-.262-.522*peek
  o.sit=1-peek
  o.nod+=.207*peek
  o.look=-1
  o.earsUp=peek
}
export function arrivals(s,o,i,x,z,grab){
  const {t,page:n,step,farm:{at}}=s
  if(n===6&&i===3){
    const jump=step(3,1.082,.082)
    const walk=step(4,2.21,.241)
    const peek=step(2,.821)
    o.lean=0
    o.yaw=-.411-.678*peek
    spring(o,3.817,-1.972,0,2.926,-.295,0,jump,.87)
    o.y+=.127*peek*(1-jump)*(.45+.55*cos(t*13))
    o.bark+=peek*(1-jump)*(.7+.28*cos(t*13))
    if(walk)run(o,2.926,-.295,-1.089,x,z,-1.519,walk)
  }
  if(n===7){
    const meet=step(3,1.123,2.581),face=step(4,.685,.211),join=step(5,1.439,1.611)
    if(i<3){
      o.focus+=.374*meet*(1-join)
      return grab
    }
    if(i===3){
      const visit=step(3,1.463,1.776)
      run(o,x,z,-1.519,1.385,.21,1.269,visit)
      if(join)run(o,1.385,.21,1.269,x,z,-1.519,join)
      const turn=step(3,.879,1.46)-step(5,.855,1.318)
      o.yaw=mix(-1.519,1.269,turn)
      grab=(1-step(3,.519,1.151))+step(5,.953,3.074)
    }else{
      const leap=step(3,.946,.102),down=step(3,.822,1.027)
      loft(o,t,at)
      o.yaw-=.238*leap
      if(leap)spring(o,5.889,-3.862,2.078,4.913,-2.638,1.092,leap,.36)
      if(down)spring(o,4.913,-2.638,1.092,3.819,-1.142,0,down,.317)
      const stroll=step(3,1.644,1.868)
      if(stroll)run(o,3.819,-1.142,-1.023,2.745,.138,-1.404,stroll)
      if(join)run(o,2.745,.138,-1.404,x,z,-1.519,join)
      grab=step(5,.846,3.342)
    }
    const glare=face*(1-join)
    o.angry+=.835*glare
    o.lean+=.227*glare
    o.nod+=.055*sin(t*7.13)*glare
    o.focus+=(i===3?.174:-.178)*glare
  }
  if(n===8&&i===5){
    const come=step(3,1.019,.036)
    run(o,4.314,-.162,-.238,4.104,.468,-1.298,come)
    o.y=floor-.203*(1-come)+.071*arc(come)
    o.earsUp=step(2,.77)
    if(t>at(8,3,1.157)){
      run(o,4.104,.468,-1.298,3.94,.926,-1.267,step(3,2.137,1.157))
    }
    if(t>at(8,5,.964)){
      const u=step(5,1.876,.964)
      run(o,3.94,.926,-1.267,x,z,-1.436,u)
    }
  }
  return Math.min(1,Math.max(0,grab))
}

export function watchers(s){
  const {t,page:n,farm:{doorX,doorZ,at}}=s
  if(n===3){
    const o=s.actor('c',doorX,doorZ,0)
    const u=stepTime(t,at(3,8,-.216),4.531)
    run(o,doorX,doorZ-.654,-.07,2.573,-1.044,-1.298,u)
    o.run=1
    o.look-=u*.438
    arm(o,-1,.371,1.291,.194,arc(u),'open')
  }
  if(n===4){
    const u=ease(t,at(4,3,-.23),at(4,4,.16))
    const o=s.actor('e',doorX,doorZ-.636,.122)
    go(o,2.982,-1.538,u,-1.298)
    o.run=1
    o.look=-1
  }
  if(n<=7&&!s.cast.a)loft(s.actor('a',5.889,-3.862,0),t,at)
  if(n<=6&&!s.cast.b){
    const dog=s.actor('b',3.817,-1.972,-.411)
    dog.sit=.88*(1-ease(t,at(6,1,.863),at(6,2,-.06)))
  }
  if(n===8&&!s.cast.f){
    const m=s.actor('f',4.314,-.162,-.238)
    m.y=floor-.203
  }
}
const stepTime=(t,start,span)=>ease(t,start,start+span)

const waiting=[
  [-1.602,.537,.865],[-.688,.558,.03],[.133,.586,.03],[1.084,.639,.03],[2.454,.683,.03],[3.655,.743,-1.519]
]
export const places=[
  [-.773,-.151,1.057,.197],[.587,-.173,1.071,-.277],[-3.719,1.329,1.109,.871],
  [-2.379,.961,1.153,.791],[1.798,.645,1.214,-.817],[2.706,1.614,1.626,-.982]
]
function wheelbarrow(s,x,z,roll){
  const g=s.use('one harvest barrow',g=>{
    const wheel=group(g,-.434,.346,0)
    for(const d of [-1,1]){
      disk(wheel,0,0,.344*d,.331,.331,'#683926')
      disk(wheel,0,0,.381*d,.241,.241,'#d39750')
      for(let i=0;i<4;i++)trim(wheel,0,0,.403*d,.04,.47,'#7b4428',pi*i/4)
      disk(wheel,0,0,.428*d,.078,.078,'#f7c860')
      trim(g,.414,.341,d*.257,.094,.512,'#764729',-.177)
      patch(g,-.116,.581,d*.41,[[ -.818,.298],[.897,.298],[.511,-.106],[-.555,-.106]],'#b44531')
      trim(g,-.119,.881,d*.425,1.824,.077,'#f19445')
      trim(g,.692,.771,d*.279,1.451,.084,'#965029',.142)
    }
    return {wheel}
  })
  g.position.set(x,floor,z)
  g.userData.parts.wheel.rotation.z=roll
}
// Keep the same bulb in the barrow on the left of the table. Each member
// takes a distinct path round the trestle instead of walking through it.
export function homeward(s,bulb,hole){
  const {t,farm:{at,a,b,patio,porch,turnip,bed}}=s
  const lift=ease(t,at(9,4,.03),at(9,4,1.236))
  const start=at(9,6,2.756),end=at(10,2,-.47)
  const u=ease(t,start+.473,start+3.746)
  const cartX=-4.654+1.222*lift-.189*u,cartZ=bed-.882*(1-lift)-3.593*u
  wheelbarrow(s,cartX-a,cartZ-b,-3.2*lift-9.118*u)
  if(t<start)return
  for(const [i,ch] of Array.from('dcebaf').entries()){
    const o=s.cast[ch]
    const [x,z,yaw]=waiting[i], [X,Z,k,heading]=places[i]
    const q=ease(t,start+.18*i,end-.106*(5-i))
    if(s.page===10&&q===1)continue
    o.sit=0
    if(i===0){
      // Hold both handles while pulling the cart back alongside the porch.
      // Release them before going around the table to the cutting board.
      const reach=ease(t,start,start+.523)
      const park=ease(t,start+3.746,end-.53)
      const follow=ease(t,start+3.742,start+4.312)
      o.x=cartX-a+1.83-.063*reach
      o.z=cartZ-b-.333*reach
      o.yaw=mix(yaw,2.819,reach)
      o.walk={d:3.62*u,total:3.62,dir:3.19}
      const grip=reach*(1-follow)
      o.lean=.172*grip
      o.joy=.62
      for(const side of [-1,1])grasp(o,side,V(cartX+1.354-a,1.023,cartZ+.276*side-b),grip)
      if(park){
        go(o,porch+X-a,patio+Z-b,park,heading)
        o.scale=mix(1,k,park)
      }
      continue
    }
    const bend=[0,1.7,.255,.358,.097,-.385][i]
    const l=porch+X-x,r=patio+Z-z
    const h=arc(q),delta=4-8*q
    o.x=x-a+l*q+bend*h
    o.z=z-b+r*q+(i===2?.837:i===3?.154:i<2?-.128:.19)*h
    o.scale=mix(1,k,q)
    const dir=Math.atan2(l+bend*delta,r+delta*(i===2?.837:i===3?.154:i<2?-.128:.19))
    const w=ease(q,0,.137)*(1-ease(q,.824,1))
    const base=mix(yaw,heading,ease(q,.243,.884))
    o.yaw=base+Math.atan2(sin(dir-base),cos(dir-base))*w
    const total=Math.hypot(l,r)+Math.abs(bend)*.5
    o.walk={d:q*total,total,dir}
    o.joy=.832
  }
  s.after(()=>{
    hole(s,turnip-a,bed-b,1.213,1)
    bulb(s,cartX-a,1.564+.134*u,cartZ-b,.973,1,-.179+.041*sin(18*u),1)
  })
}
