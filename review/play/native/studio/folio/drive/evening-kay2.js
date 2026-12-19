import {V,mix,ease,sin} from '../paper.js?v=tales29'
import {floor,wrist,arm,arc,go,pulse} from '../stage.js?v=tales29'
import {putCar,shines} from '../plays/red_car.js?v=drive2'
import {cot} from '../plays/household.js?v=tales29'
import {K,human,home,park,roadZ,level,tilt} from './map.js?v=drive2'

export function returnHome(s,c,play){
  const {t,origin}=s,start=c.at(10,6,-.503),stop=c.at(11,1,2.134)
  const left=(park-origin)*human,right=(home-origin)*human
  // Continue carrying all five toys through the doorway. The same pair
  // of wrists supports them until the four friends roll onto the shelf.
  play(s.chapter(10))
  const {a:kid,b:red}=s.cast
  const u=ease(t,start,stop),lie=ease(t,stop+.529,stop+3.421),asleep=ease(t,c.at(11,6),c.end(11,6,-.611))
  if(t>=start){
    kid.x=left+.221;kid.z=.014
    kid.yaw=-.072
    if(s.spread)s.spread.evening(s,kid)
    else go(kid,right+.029,.64,u,.188)
    kid.look=.728-1.37*lie
    kid.shut=asleep
    kid.nod-=.15*u
    kid.tilt+=.067*lie
    kid.lean+=.283*arc(lie)
    if(!s.spread)kid.z+=.576*ease(u,.384,.638)*(1-ease(u,.903,1))
    kid.z-=.554*lie
    kid.x-=.297*lie
    kid.y+=1.055*lie+.271*arc(lie)
    const fold=ease(t,stop-.079,stop+1.637)
    for(const side of [-1,1]){
      arm(kid,side,mix(.458,side>0?.103:.176,fold),.974+.093*fold,.468-.15*fold,1,'hold')
    }
    s.after(()=>{
      kid.obj.root.rotation.z=1.428*lie
      kid.obj.root.updateMatrixWorld(true)
    })
  }
  // Keep the full-size toys. Two take the short back row and three
  // take the front, directly below their respective places in his arms.
  const gather=ease(t,c.end(10,2,-.171),c.at(10,4,.622))
  const swing=ease(t,c.at(10,1,-1.197),c.arrive)
  for(const [i,ch] of [...'fbcde'].entries()){
    const o=s.cast[ch],x=c.tow(t)-K*c.gap[i]
    const back=i===2||i===3
    const z=mix(roadZ*human,.812,swing)
    const depth=mix(z,back?.422:.862,ease(t,c.at(10,2),c.at(10,3,1.123)))
    const startX=(x-park)*human
    o.x=mix(startX,[.924,.207,.573,-.166,-.483][i],gather)
    o.y+=level(x)*human
    o.z=depth;o.slope=tilt(x)
    o.scale=.267;o.yaw=-.093*swing
    o.drive=o.x-startX+(x+.237/human+.419/human+2.366)*human
    if(ch==='b')o.frontArc=o.drive-(c.tow(c.uncouple+.884)-c.truckX)*human
  }
  if(t<start)return
  s.after(()=>{
    for(const [i,ch] of [...'fcde'].entries()){
      const o=s.cast[ch]
      const away=ease(t,stop-.684+.263*i,stop+.547+.293*i)
      const sleep=ease(t,c.at(11,5,-.533+.669*i),c.at(11,5,-.034+.669*i))
      const x=right+.639+.513*i
      const p=V(o.x,o.y,o.z).lerp(V(x,.832,.164),away)
      p.y+=.352*arc(away)
      o.slope*=1-away
      o.park=away>.938;o.sleep=sleep;o.shut=sleep;o.light=sleep<.55
      putCar(o,p,mix(o.yaw,-1.438,away))
    }
    const cradle=ease(t,stop+.139,stop+1.891)
    const palm=wrist(kid,-1).lerp(wrist(kid),.5).add(V(0,-.078,.109))
    const p=V(red.x,red.y,red.z).lerp(palm,cradle)
    red.slope=mix(red.slope,-.089,cradle)
    red.sleep=red.shut=asleep;red.light=asleep<.16
    putCar(red,p,mix(red.yaw,-.223,cradle))
    const smile=pulse(t,c.at(11,2,1.223),c.at(11,2,1.722),.713)
    if(smile)shines(s,'last goodnight',p,smile,.432)
  })
}
export function nightSet(s,c){
  const t=s.t,cover=ease(t,c.at(11,1,2.996),c.at(11,2,2.089))
  const bed=cot(s,'blue quilt',-1.068,.013,'#629acc',cover*.73,1.068)
  const blanket=bed.userData.parts.blanket
  blanket.scale.x=.753
  blanket.position.x=.53
  blanket.position.y-=.071*cover+.012*cover*sin(2.248*t)
}
