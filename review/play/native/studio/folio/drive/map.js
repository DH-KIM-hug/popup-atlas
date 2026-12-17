// The road is measured in toy-car units. A child sees exactly the same
// length of ribbon on the other side of the gate as the little car does.
import {mix,ease} from '../paper.js?v=tales29'
import {glide} from '../plays/red_car.js?v=drive2'
export const K=.841, human=.267/K
export const room=-26,gate=10,castle=25,fire=41,clinic=57,hill=107,park=169,home=195
export const stations=[room,0,0,castle,fire,clinic,clinic,hill,hill,park,home]
export const roadZ=.551
const slope=.103
// Integral of a rounded ramp. Both axles have the same tangent where the
// cars wait on the hill. The long return grade ends before the playground.
function ramp(x){
  if(x<=0)return 0
  if(x>=4)return x-2
  return x*x/8
}
export const level=x=>slope*(ramp(x-93)-ramp(x-119)-ramp(x-129)+ramp(x-155))
export const tilt=x=>Math.atan((level(x+.06)-level(x-.06))/.12)
export function cues(tl){
  const line=(p,n)=>tl.scenes[p-1].lines[n-1]
  const at=(p,n,d=0)=>line(p,n).t0+d,end=(p,n,d=0)=>line(p,n).t1+d
  const open=at(3,5,-.096),exit=at(3,6,-.768)
  const off=at(4,10,-.319),away=at(5,8,.046)
  const depart=at(6,7,.207),stop=at(8,2,3.69),effort=at(8,10,-.297)
  const uncouple=end(9,5,.539),arrive=end(10,1)
  const stopX=hill+1.897,truckX=stopX+K*2.621
  const parking=park+(-1.143+1.025)/human
  // One common odometer through both long runs, including the two page
  // boundaries on each run. Constant speed between rounded ends.
  const coast=(t,a,b,x,y,r)=>{
    const dt=Math.max(0,Math.min(t-a,b-a)),d=b-a
    return mix(x,y,(dt<r?dt*dt/(2*r):dt>d-r?d-r-(d-dt)**2/(2*r):dt-r*.5)/(d-r))
  }
  const friends=(t,i=0)=>coast(t,depart,stop,clinic+.127,stopX,3.16)-[0,2.35,5.073,7.882][i]*K
  const tow=t=>truckX+glide(t,effort+1.047,effort+2.317,0,.522)
    +coast(t,effort+2.623,arrive,0,parking-truckX-.522,3.24)
  const through=t=>glide(t,at(3,2,2.77),end(3,3),-.237/human,3.14)
    +glide(t,at(3,4,-1.771),end(3,4),0,3.527)
    +coast(t,exit,at(4,1,2.303),0,castle-3.194-6.667,1.62)
  const pairs=(t,i=0)=>coast(t,off+.386*i,at(5,2,-4)-.223*i,castle+1.584-i*2.379,fire-2.208-i*2.055,1.73)
  const departFire=(t,i)=>coast(t,away+.387*i,at(6,2,-.475),fire+[.131,-2.208,-4.263][i],clinic+[.127,.127-2.723*K,.127-5.073*K][i],1.64)
  const gap=[0,2.621,4.971,7.694,10.503]
  return {at,end,open,exit,off,away,depart,stop,effort,uncouple,arrive,stopX,truckX,
    parking,friends,tow,through,pairs,departFire,gap}
}
// Target coordinates, stage width, pitch and azimuth. Repeat the whole
// seat to hold it. The eye rides the same distance curve as the wheels.
export function seat(c,t){
  const {at,end,exit,through,off,pairs,away,departFire,depart,friends,stop,effort,tow,arrive}=c
  let p
  function frame(a,b,x,y,z,w,el,az,k=1,origin=0){
    if(t<a&&p)return
    const u=p?ease(t,a,b):1
    const key=[origin+x/k,y/k,z/k,w/k,el,az]
    p=p?key.map((v,i)=>mix(p[i],v,u)):key
  }
  const child=(a,b,X,x,y,z,w,el,az)=>frame(a,b,x,y,z,w,el,az,human,X)
  child(0,0,room,-.17,1.07,.11,6.94,.24,-.127)
  child(at(1,5,4.38),at(2,1,2.7),0,-.25,1.14,.04,8.23,.268,.117)
  child(at(2,3,-2.971),at(2,3,-.09),0,-.4,1.18,.24,7.17,.243,.046)
  child(at(2,5,-1),at(2,6),0,.473,1.146,.201,7.727,.223,-.046)
  child(end(2,9,.09),at(3,2,1.246),0,.048,.41,.766,3.441,.319,-.143)
  frame(at(3,2,2.1),end(3,3),through(t)+2.021,1.109,3.778,9.596,.253,.146)
  frame(at(3,4,-2.461),at(3,4,-.014),6.733,1.237,2.443,10.389,.231,.244)
  frame(exit-1,exit+2,through(t)+1.542,1.253,.634,9.963,.216,.133)
  frame(at(4,1,-2),at(4,1,2.4),castle-.51,1.355,.14,11.873,.259,-.166)
  frame(at(4,7,-3.473),at(4,7,-.043),castle-.397,1.065,.312,9.592,.205,.143)
  frame(off-.087,off+2.19,pairs(t)+.05,1.136,.36,9.021,.236,.231)
  frame(at(5,1,-.124),at(5,2,-3.96),fire,1.497,.02,12.622,.264,-.093)
  frame(at(5,4,-3.161),at(5,4,-.102),fire+.072,1.519,-.025,12.886,.175,-.144)
  frame(away-.851,away+1.431,departFire(t,1)+.71,1.162,.459,10.782,.242,.281)
  frame(at(6,1),at(6,2,-.43),clinic,1.456,.168,12.561,.29,.12)
  frame(at(6,3),at(6,4),clinic+.156,1.341,.31,13.461,.268,-.111)
  frame(depart-1,depart+2.351,friends(t)-1.754,1.318,.459,12.681,.353,.135)
  frame(at(7,1),at(7,2),friends(t)-2.829,1.395,.26,12.609,.304,.193)
  frame(at(7,2),at(7,2,3.581),friends(t)-3.63,1.211,.32,12.895,.404,.117)
  frame(at(7,4,-1),at(7,5,1),friends(t)-2.917,1.267,.516,13.756,.352,-.233)
  frame(at(8,1,-2),stop,hill-.976,1.286,.552,12.858,.204,.042)
  frame(at(8,6,-1.412),at(8,6,3.21),hill+.48,1.423,.485,14.263,.236,.106)
  frame(at(8,8,2.685),at(8,9,1),hill+.014,1.19,.551,12.768,.219,.099)
  frame(effort+1,effort+4,tow(t)-3.982,1.266,.538,13.811,.238,.112)
  frame(at(9,2),at(9,3),tow(t)-3.997,1.349,.525,13.581,.285,.321)
  frame(at(9,4,-2),at(9,4,3.6),tow(t)-4.089,1.308,.531,14.367,.209,-.223)
  child(at(9,5,1.414),arrive,park,.024,1.041,.157,7.644,.265,-.075)
  child(at(10,4,-.649),at(10,4,2.287),park,.179,.947,.336,6.537,.255,.076)
  child(at(10,6,-.503),at(11,1,2.134),home,-.112,1.031,.106,6.05,.272,-.078)
  child(at(11,2),at(11,3,-.081),home,-.02,1.018,.093,5.246,.295,-.139)
  p[1]+=level(p[0])
  return p
}
