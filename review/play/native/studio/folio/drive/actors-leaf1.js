// All blocking comes from the recording clock. A seek on either side of
// a page turn samples the very same walk, wheel angle or tow connection.
import {V,pi,ease,mix,sin,cos} from '../paper.js?v=tales29'
import {floor,clamp,arm,pulse,arc} from '../stage.js?v=tales29'
import {drive,held,putCar,glide,pop,shines,goldWings} from '../plays/red_car.js?v=drive2'
import {K,human,room,castle,fire,clinic,hill,park,tilt,level,roadZ} from './map.js?v=drive2'

function firstWalk(s,c){
  const {a:kid,b:car}=s.cast,{t}=s
  const start=c.at(1,5,4.86),finish=c.at(2,1,2.477)
  if(t<start-1||t>=finish)return
  if(s.spread){
    s.spread.morning(s)
    return
  }
  const x0=room*human-1.076,x1=-2.451
  const u=ease(t,start,finish),grab=ease(t,start-.92,start+.417),settle=ease(t,finish-.898,finish)
  const turn=ease(t,start-.37,start+1.089)
  const dist=Math.hypot(x1-x0,.487)
  kid.x=mix(x0,x1,u)-s.origin*human
  kid.z=mix(.214,-.273,u)
  kid.walk={d:dist*u,total:dist,dir:Math.atan2(x1-x0,-.487)}
  kid.yaw=.362+1.112*turn-.996*settle
  kid.look=mix(kid.look,.81,grab)
  kid.shut*=1-grab
  kid.nod=mix(kid.nod,-.266+.05*cos(t*3.222),turn)
  kid.lean=mix(kid.lean,.023*sin(t*1.731)+.084*arc(u),turn)
  kid.tilt=mix(kid.tilt,.069*cos(t*2.213),turn)
  const pass=arc(grab)
  if(s.page===1){
    // The butterfly traces a path from the opening door to its perch
    // in the garden. Its last pose is the first pose of the chase.
    const flight=ease(t,start+.757,s.sc.tOut)
    if(flight>0){
      const x=mix(4.38,-room*human-.633,flight)+.206*sin(2.039*t)
      goldWings(s,V(x,1.973-1.177*flight+.184*cos(3.619*t),-.196+.218*sin(t*3.112)),
        .981*ease(t,start+.757,start+1.136))
    }
    arm(kid,1,.282-.21*pass,.923+.094*pass,.368+.095*pass,1,'hold')
    kid.weights[1]=1-ease(t,start+.171,start+1.124)
    arm(kid,-1,.29-.22*pass,.913+.041*cos(t*3.294)+.094*pass,.334+.13*pass,grab,'hold')
  }
  car.scale=.267
  car.yaw=mix(-.115,-.109,grab)
  s.after(()=>putCar(car,held(kid).lerp(held(kid,-1),ease(grab,.169,.855))))
}

function flowerRun(s,c){
  const {t}=s
  const b=drive(s,'b',0,0,K)
  const w=ease(t,c.at(3,2,.21),c.at(3,2,2.4))
  const go=c.at(3,2,2.77),x=c.through(t)
  // Slip out through the open front of the flower bed. Turn back towards
  // the doors only once the rear axle has passed the daisy stems.
  const out=ease(x,-.237/human,1.963),back=ease(x,2.222,8.714)
  const z=mix(.756/human,4.941,out)-(4.941-roadZ)*back
  const yaw=-.109-.985*ease(t,go-.68,go+.609)+1.094*ease(out,.395,1)
    +.692*ease(x,2.02,3.138)-.692*ease(x,5.75,8.554)
  b.sad=.789*(1-w);b.joy=w*(1-ease(t,c.exit+1.6,c.exit+4))
  b.look=.987-.83*arc(w)
  b.nod=.32*pulse(t,c.at(3,1,1.1),c.at(3,1,2.68),.688)-.178*w
  b.pitch=.033*sin(36*t)*(s.beat(3)+s.beat(4))
  pop(b,t,go-.582,.138)
  pop(b,t,c.at(3,4,-1.393),.107)
  const glint=s.beat(5,.495,.927)
  if(glint)shines(s,'entry',V(9.686,1.542,.571),glint,1.04)
  onRoad(s,b,x,z,yaw)
}
function onRoad(s,o,x,z,yaw=0,jump=o.y-floor){
  const k=s.unit
  o.scale=K*k
  o.x=(x-s.origin)*k
  o.y=floor+(level(x)-level(s.origin)+jump)*k
  o.z=z*k;o.yaw=yaw;o.slope=tilt(x)
  // Retain the wheel orientation from the landing and don't restart the
  // odometer on arrival at a new landmark.
  o.drive=(x+.237/human+.419/human+1.04*ease(x,-.747,1.963)+1.326*ease(x,2.222,8.714))*k
}
function patrol(s,c){
  const {b,c:cop,g,h}=s.cast,{t}=s
  const move=ease(t,c.off,c.off+2.424)
  const behind=ease(t,c.at(4,1,-.503),c.at(4,1,2.3))
  const closer=glide(t,c.at(4,7,-.098),c.end(4,7),0,2.399)
  const rx=t<c.off?c.through(t)+closer:c.pairs(t,1)
  onRoad(s,b,rx,mix(roadZ,1.287,behind)-.171*move,-.061*behind)
  const approach=glide(t,c.at(4,2,-5.721),c.at(4,2,1.427),-6.615,-1.213)
  const rush=glide(t,c.end(4,4,-.118),c.at(4,6,-.118),0,2.797)
  const px=t<c.off?castle+approach+rush:c.pairs(t)
  const merge=ease(t,c.off+.821,c.off+4.09)
  const enter=ease(t,c.at(4,2,-6.451),c.at(4,2,-2.041))
  onRoad(s,cop,px,.056+.981*merge-2.418*(1-enter),-1.276*(1-enter)-.102*arc(merge))
  // The two thieves come from behind the watchtower, out of the lane.
  for(const [i,a] of [g,h].entries()){
    a.z-=1.194
    a.x+=castle-s.origin
    a.z-=1.973*ease(t,c.at(4,7),c.at(4,7,2.119))
  }
}
function fireCall(s,c){
  const {t,cast}=s
  const leaving=t>=c.away
  const start=glide(t,s.sc.tIn,c.at(5,3,.421),-21.184,.131)
  const merge=ease(t,c.away-.43,c.away+4.081)
  onRoad(s,cast.b,leaving?c.departFire(t,2):c.pairs(t,1),1.116+.23*merge,-.061)
  onRoad(s,cast.c,leaving?c.departFire(t,1):c.pairs(t),1.037+.267*merge,-.047*merge)
  onRoad(s,cast.d,fire+start+(leaving?c.departFire(t,0)-fire-.131:0),-.413+1.628*merge,-.105*arc(merge))
}
const fleet='bcde'
function hospital(s,c){
  const {t,cast}=s
  // The three visitors pass the parked ambulance together. Its wheels
  // start only once there is space to join the tail. The red car and
  // then the police car overtake on separate stretches of the long road.
  const wait=c.at(6,4,-.498)
  const amb=glide(t,c.at(6,1,-.821),c.at(6,3),-20.683,.584)
    +glide(t,c.at(6,3),wait,0,.984)
  const pass=ease(t,c.at(7,2,-1.627),c.at(7,2,4.279))
  const next=ease(t,c.at(7,2,4.544),c.at(7,3,1.582))
  const rest=ease(t,c.at(7,3,1.731),c.at(7,3,4.271))
  const lead=c.friends(t),tail=c.friends(t,3)
  const behind=tail-clinic-1.568
  const join=behind<=-.7?0:behind>=.7?behind:(behind+.7)**2/2.8
  const road=ease(t,c.depart+2.912,c.depart+6.41)
  for(const [j,ch] of [...fleet].entries()){
    const stop=j===3?clinic+amb:c.departFire(t,2-j)
    const dx=[5.073*(1-pass),2.723+2.35*pass-2.723*next,2.35*pass+2.723*next,7.882][j]
    const x=j===3?stop+join:t<c.depart?stop:lead-K*dx
    const z=[1.346,1.304,1.215,-.49][j]
    const lane=[2.018,.858,-.193,-1.21][j]
    const near=mix(z,lane,j===3?ease(t,wait,c.depart):road)
    const merge=j===3?ease(behind,.639,3.749):rest
    const target=roadZ+.167+.318*cos(j*pi)
    onRoad(s,cast[ch],x,mix(near,target,merge),-.064*arc(road)+.061*arc(merge))
  }
}
function convoy(s,c){
  const {t,cast}=s
  if(s.page<8||t<c.effort){
    const d=1-ease(t,c.at(7,5),c.at(8,1))
    const wobble=clamp((t-c.stop+.139)/1.086)
    for(const [i,ch] of [...fleet].entries()){
      const o=cast[ch],jig=i?0:.031*arc(wobble)*cos(14.628*wobble)
      onRoad(s,o,c.friends(t,i)+jig,roadZ+d*(.167+.318*cos(i*pi)),0,s.page===7?o.y-floor:0)
      o.frontArc=o.drive
    }
    if(s.page===8){
      // Stop within earshot before speaking, then inch backwards until
      // the silver hook hangs directly above the red car's towing eye.
      const x=glide(t,c.at(8,6,-.353),c.at(8,7,-.151),hill+13.82,hill+5.762)
        +glide(t,c.at(8,8,-.148),c.at(8,8,2.886),0,c.truckX-hill-5.762)
      onRoad(s,cast.f,x,roadZ,0,0)
    }
  }else{
    const x=c.tow(t)
    for(const [i,ch] of [...'fbcde'].entries()){
      const o=cast[ch]
      const lift=s.page===9?o.y-floor:0
      onRoad(s,o,x-K*c.gap[i],roadZ,0,lift)
      if(ch==='b'){
        // The front wheels stop turning during the lift. Resume at the
        // very same spoke when they touch down at the playground.
        o.frontArc=o.drive-(Math.min(x,c.tow(c.uncouple+.884))-c.truckX)*s.unit
      }
    }
  }
}
export function act(s,c,play){
  const {t,page}=s
  if(page===3){
    if(t>c.exit-2){
      const q=s.chapter(4)
      play(q)
      patrol(q,c)
    }
    return flowerRun(s,c)
  }
  if(page===9&&t>=c.at(9,5,-3)){
    play(s.chapter(10))
    const a=s.cast.a
    a.scale=s.unit/human
    a.x=(park-s.origin)*s.unit+a.x*a.scale
    a.z*=a.scale
    a.y=floor-level(s.origin)*s.unit
  }
  if(page>9)return
  play(s)
  if(page<=2)firstWalk(s,c)
  else if(page===4)patrol(s,c)
  else if(page===5)fireCall(s,c)
  else if(page<8&&t<c.at(7,3,4.271))hospital(s,c)
  else convoy(s,c)
}
