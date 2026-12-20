import {T,V,ease,sin,cos,pi,mix} from '../paper.js?v=tales29'
import {floor,pulse,inFrame} from '../stage.js?v=tales29'
import {lightCue} from '../lighting.js?v=tales29'
import {blackboard,playthings,yardSet,blockArch,castle as castleSet,crayonVillage,plushVillage,
  clinicDoor,littleTrain,sandpit,flags} from '../plays/red_car.js?v=drive2'
import {cues,seat,stations,room,gate,castle,fire,clinic,park,home,human,level,roadZ} from './map.js?v=drive2'
import {act} from './actors-leaf1.js'
import {returnHome,nightSet} from './evening-kay2.js'
import {town} from './town-kay2.js'

// Props on a neighbouring spread can be in shot before its first line.
// Give them their own dialogue clock and express their pins in the current
// playing space. There is only one stock item per name, never two copies.
function clock(s,tl,page){
  const sc=tl.scenes[page-1],t=s.t
  const at=n=>sc.lines[n-1].t0,until=n=>sc.lines[n-1].t1
  const span=(n,p=0)=>mix(at(n),until(n),p)
  const beat=(n,a=0,b=1,r=.29)=>pulse(t,span(n,a),span(n,b),r)
  const over=(n,a=0,b=1)=>ease(t,span(n,a),span(n,b))
  return {...s,page,sc,at,until,span,beat,over}
}
function props(s,c,x){
  function at(p,origin,k,fn){
    const a=s.chapter(p),items=new Set()
    a.use=(name,make)=>{
      const g=s.use(name,make)
      if(!items.has(g)){items.add(g);inFrame(g,0,0,0)}
      return g
    }
    fn(a)
    const ratio=s.unit/k
    for(const g of items){
      g.scale.multiplyScalar(ratio)
      g.position.x=g.position.x*ratio+(origin-s.origin)*s.unit
      g.position.y=floor+(g.position.y-floor)*ratio+(level(origin)-level(s.origin))*s.unit
      g.position.z*=ratio
    }
  }
  const {t}=s
  if(x<-5)at(1,room,human,q=>{
    blackboard(q)
    playthings(q,s.page===1?s.cast.a:{look:0,reach:0})
  })
  if(x>-25&&x<20)at(2,0,human,q=>yardSet(q,t-q.at(5)-2.715))
  if(x>-9&&x<26)at(3,gate,1,q=>{
    const open=ease(t,c.open,c.open+3.029)
    inFrame(blockArch(q,open),0,floor,roadZ,.954,0,-1.182)
    flags(q,'playroom',V(-2.23,3.467,-1.848),5.976)
  })
  if(x>10&&x<40)at(4,castle,1,castleSet)
  if(x>25&&x<56)at(5,fire,1,crayonVillage)
  if(x>41&&x<73)at(6,clinic,1,q=>{
    plushVillage(q)
    clinicDoor(q,pulse(t,q.at(4)+2.712,q.at(4)+5.901,.744))
  })
  if(x>63&&x<100){
    const train=94-(t-c.at(7,1))*1.043
    littleTrain({...s.chapter(7),train:train-s.origin})
  }
  if(x>147&&x<190)at(10,park,human,sandpit)
  if(x>home-28)at(11,home,human,q=>nightSet(q,c))
}
export function motorway(H,tl,play,turns){
  const c=cues(tl),land=town(H,!!turns)
  const book=turns?.(H,c,tl)
  const day=lightCue([0,'rc_bg_yard_v2','sun',60,18,14])
  const amber=lightCue([0,'rc_bg_gate_v2','amber',66,26,41])
  const night=lightCue([0,'rc_bed_wide','glow',62,27,33])
  const sky=[0x8ccbe6,0xffc996,0x46537a].map(x=>new T.Color(x))
  for(const cue of [day,amber,night])Object.assign(cue.post,{
    focusBand:.548,ramp:.29,maxBlur:6.6,hazeAmount:.29,hazeStart:3.971,hazeEnd:19.16,haze:'#d4e1cd',
    exposure:.995,contrast:1.054,saturation:.973,falloff:.079
  })
  Object.assign(night,{key:'#ffd197',ki:2.075,fill:'#a7b7ed',fi:.899,sky:'#7d91bc',si:.811})
  Object.assign(night.post,{exposure:.912,tint:[.95,.92,1.088],haze:'#8881ac'})
  const {camera}=H
  return {
    draw(ctx,lens,direct){
      const {idx,t,world}=ctx
      // Pull back into the child's scale on the same stretch of road.
      // An instant unit change here shifts haze and shadows at the park.
      const arrive=idx===8?ease(t,c.at(9,5,1.414),tl.scenes[9].tIn):0
      const toy=idx<8?ease(t,c.at(3,1),c.at(3,4,-.38)):idx===8?1-arrive:0
      const unit=mix(human,1,toy)
      const origin=mix(stations[idx],park,arrive)
      const spread=book?.sample(idx,t)
      const [x,y,z,width,pitch,yaw]=spread?.bedView??seat(c,spread?.cameraTime??t)
      const span=width*unit
      const d=span/(2*Math.tan(14*pi/180)*(16/9))
      lens.target.set((x-origin)*unit,floor+(y-level(origin))*unit,z*unit)
      camera.position.set(d*cos(pitch)*sin(yaw),d*sin(pitch),d*cos(pitch)*cos(yaw)).add(lens.target)
      camera.near=.044;camera.far=160
      camera.lookAt(lens.target);camera.updateProjectionMatrix();camera.updateMatrixWorld()
      lens.setFocus(...lens.target.toArray())
      const dusk=ease(t,c.at(10,5),c.at(10,6,2)),late=ease(t,c.at(10,6,2),c.at(11,2))
      const asleep=ease(t,c.at(11,5),c.end(11,6))
      night.ki=2.075-.884*asleep
      night.post.exposure=.912-.136*asleep
      if(late>0)H.mixMood(amber,night,late)
      else H.mixMood(day,amber,dusk)
      world.root.userData.foldLight=late>.5?night:dusk>.5?amber:day
      H.scene.background.copy(sky[0]).lerp(sky[1],dusk).lerp(sky[2],late)
      land.show(t,c,x,unit,origin,spread)
      book?.turn(spread,d)
      lens.fitShadow(lens.lights,lens.target)
      return direct(s=>{
        Object.assign(s,{motorway:true,unit,origin,spread,release:c.uncouple,chapter:n=>clock(s,tl,n)})
        if(s.page===11&&book?.bedtime)return book.bedtime(s)
        if(s.page>=10)returnHome(s,c,play)
        else act(s,c,play)
        props(s,c,x)
        book?.stage(s)
      },ctx)
    },
    hide(){land.hide();book?.hide()}
  }
}
