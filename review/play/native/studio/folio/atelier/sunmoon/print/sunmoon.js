import {T,V,pi,sin,cos,mix,ease,group} from '../../../paper.js?v=tales29'
import {circle} from '../../rods/stock.js'
import {sheet} from './paper.js'

const {clamp}=T.MathUtils
const parting=y=>clamp(510-.54*(y-690),465,534)
const faces={
  boy:{
    head:[[5,1,469,431],[245,233],354],
    eyes:[169,289,330,289],lips:[249,345,39,0],
    coat:[[469,44,817,418],[643,71],403],
    leg:[[1007,63,1213,420],[1109,98],592],
    sleeve:[825,64,992,411],pins:[[883,135],[919,237],[895,354]]
  },
  girl:{
    head:[[0,439,534,833],[268,637],329],
    eyes:[197,697,351,697],lips:[272,746,32,0],
    coat:[[470,443,892,841],[686,469],368],
    leg:[[1040,532,1198,812],[1129,550],545],
    crop:{left:y=>clamp(871+(y-660)*.35,853,895)-852},sleeve:[852,467,1028,807],pins:[[911,535],[952,638],[944,751]]
  },
  tiger:{
    head:[[1,845,458,1246],[237,1056],333],
    eyes:[163,1068,323,1068],lips:[243,1128,58,1],
    coat:[[458,871,737,1234],[596,898],337],
    leg:[[882,911,1076,1230],[982,941],529],
    sleeve:[728,893,882,1210],pins:[[786,952],[825,1055],[804,1157]]
  }
}

// The cuff and shoulder share the illustrated elbow. Solve on the audience
// plane, then swing each card on a real hinge, even when seeking backwards.
function sleeve(piece,p,art,d){
  const [a,b,c]=art.pins,region=art.sleeve
  const top=piece(p,'sleeve '+d,region,a,426,{...art.crop,end:b,joint:'elbow'})
  const cuff=piece(p,'cuff '+d,region,b,426,{...art.crop,end:c,joint:'wrist'})
  const hand=group(cuff.mesh,0,-cuff.length,0)
  hand.name='hand '+d
  const paw=art===faces.tiger
  const closed=group(p)
  const tone=paw?'#ffebc4':'#ffbc89'
  const width=paw?.131:.118
  circle(closed,0,0,0,width+.014,width,tone,.034,(o,l,r,line)=>{
    for(const v of [-.038,.027])line(paw?'#a76939':'#d78463',.012,[width,v],[.061,v-.008])
  })
  circle(closed,-.066,.07,.025,.075,.056,tone,.021)
  // Keep the hand and cuff at their natural length. The upper pin can
  // slide underneath the jacket. The elbow stays on one side of the wrist
  // throughout each pull, including a direct seek into the middle of it.
  const span=.363
  for(const {mesh,length} of [top,cuff])mesh.scale.set(d,span/length,1)
  return (root,target,bend,flex,z,pin,side,high)=>{
    const x=target.x-root.x,y=target.y-root.y
    const r=Math.hypot(x,y)
    const angle=Math.atan2(x,-y)
    const turn=bend*Math.acos(clamp(r/(2*span),0,.983))
    // Keep the leading sleeve above the other one. The thumb closes onto
    // the braid only after the wrist has travelled most of the way there.
    const hold=pin?.weight||0
    const facing=side*((high?1.662:1.94)+.72*(target.y-root.y))
    const free=angle-turn
    const wrist=free+Math.atan2(sin(facing-free),cos(facing-free))*hold
    const elbow=V(target.x-span*sin(wrist),target.y+span*cos(wrist))
    const relaxed=angle+turn
    const drawing=side*(pi/2+Math.asin(clamp((elbow.y-root.y)/span,-.82,.82)))
    const shoulder=relaxed+Math.atan2(sin(drawing-relaxed),cos(drawing-relaxed))*hold
    top.mesh.position.set(elbow.x-span*sin(shoulder),elbow.y+span*cos(shoulder),z-.041)
    top.mesh.rotation.z=shoulder
    cuff.mesh.position.set(elbow.x,elbow.y,z)
    cuff.mesh.rotation.z=wrist
    const shut=ease(hold,.654,.941)*(1-.123*(pin?.away||0))
    cuff.fist.value=shut
    closed.visible=shut>.004
    closed.position.set(target.x,target.y,z+.029)
    closed.scale.set(side*shut,shut,1)
    top.curl.set(.013+flex,.124)
    cuff.curl.set(.018-flex,.116)
  }
}
function puppet(piece,parent,{name}){
  const a=faces[name]
  if(!a)return
  const girl=name==='girl',tiger=name==='tiger'
  const p=group(parent)
  p.name='printed '+name
  const coat=piece(p,'coat',...a.coat,girl?{left:y=>parting(y)-470,right:y=>clamp(865+.28*(y-660),829,892)-892}:{})
  const head=piece(p,'face',...a.head,{face:a,...(girl?{right:y=>parting(y)-534}:{})})
  const tail=tiger?piece(p,'tail',[1095,862,1244,1235],[1135,1197],359):null
  const bump=tiger?circle(p,0,1.99,.018,.173,.172,'#ed7651'):null
  const limbs=[-1,1].map(d=>{
    const leg=piece(p,'leg '+d,...a.leg)
    leg.mesh.scale.x=-d
    return {d,leg,arm:sleeve(piece,p,a,d)}
  })
  return {group:p,pose(o,t,dir,onPlane){
    const {pins,ask,offer=0,hold=0,cycle=0,side=0,fly=0,fall=0,jump=0,run=0}=o.rope
    const seated=o.seat||0,stride=sin(21*run*pi),moving=ease(run,0,.12)*(1-ease(run,.937,1))
    const sway=.023*sin(2.51*t+o.phase)+.045*o.rodSwing+o.roll
    const rock=sin(cycle)*hold
    const cheer=sin(jump*pi),y=-.154*seated+.012*cos(4*t+o.phase)
    const hip=V(.046*rock,.524+y)
    const chest=V(hip.x-sway*.53+side*hold*.057,1.105+y+.026*rock)
    coat.mesh.position.set(chest.x,chest.y+.092,.016)
    coat.mesh.rotation.z=sway
    coat.mesh.rotation.y=dir*.162
    coat.curl.set(.021+.024*rock,.164+.052*cheer)
    const skull=head.mesh
    skull.position.set(chest.x-.39*sway+.036*dir-.109*hold*side,1.587+y+.025*rock+.069*cheer,.294)
    skull.rotation.set(.04-.117*ask,dir*.192,sway*.63+o.tilt+.047*sin(t*2.3+o.phase)+o.nod)
    head.curl.set(.018,-.042)
    const blink=(t+.7*o.phase)%3.916
    const open=Math.max(o.open?.34+.66*o.level:0,(o.surprise||0)*.988)
    head.expression.set(open,+(o.shut>.5||blink<.115),+(o.sad>.29||o.cry>.18),0)
    if(tiger){
      tail.mesh.position.set(hip.x-.27,.536+y,-.136)
      tail.mesh.rotation.z=.17+.347*sin(t*3.7)+.64*fly
      tail.mesh.scale.x=-1
      tail.curl.set(.087*sin(t*4),-.17)
      bump.visible=o.bump>.001
      bump.scale.setScalar(o.bump||.001)
      bump.position.set(skull.position.x+.041,skull.position.y+.554,.251)
    }
    for(const [i,{d,leg,arm}] of limbs.entries()){
      const step=hold*(.5+.5*d*cos(.5*cycle))
      leg.mesh.position.set(hip.x+d*(tiger?.183:.151),hip.y+.026+.036*step,-.049)
      leg.mesh.rotation.z=d*(.038+.52*step+.226*cheer+1.09*seated+.52*fly)+.45*d*moving*stride-sway*.35
      leg.mesh.rotation.x=-.08-.156*step
      leg.curl.set(.024*step,.067)
      const front=d===side
      const shoulder=V(chest.x+mix(d*.265,side*.137+.081*d,hold),chest.y-.127+(front?.081:-.115)*hold)
      const rub=d<0&&tiger?(o.rope.rub||0):0
      const z=(front?.157:.103)+.365*rub
      const palm=V(chest.x+d*(.453+.036*sin(4*t+o.phase)),chest.y-.719+.031*d*cos(t*4))
      if(ask)palm.lerp(V(chest.x+d*.078,chest.y-.147),ask)
      if(offer)palm.lerp(V(chest.x+d*(.75+.09*cos(t*5)),chest.y+.146+.111*sin(t*7)),offer)
      if(cheer)palm.lerp(V(chest.x+d*.756,chest.y+.274),cheer)
      if(fly){
        palm.lerp(V(chest.x+d*(.79+.068*sin(16*fall)),chest.y+.169+.139*d*cos(16*fall)),fly)
        palm.x+=d*.115*sin(pi*fly)
      }
      if(rub){
        palm.lerp(V(chest.x-.572+.035*sin(6*t),chest.y+.226+.054*cos(6*t)),rub)
        palm.x-=.359*sin(pi*rub)
      }
      if(moving)palm.y+=.198*moving*(1+d*stride)
      const pin=pins[i]
      if(pin){
        const u=pin.weight
        palm.lerp(onPlane(pin.point.clone(),z),u)
        palm.y-=(front?.032:.106+.201*fly)*sin(u*pi)
        palm.x+=side*.089*sin(u*pi)
      }
      else if(o.worldHands?.[i])palm.lerp(onPlane(V(...o.worldHands[i]),z),o.weights[i])
      const raised=Math.max(offer,cheer,fly,rub)
      const bend=mix(d,-d,Math.max(raised,front?hold:0))
      arm(shoulder,palm,bend,.017*rock+.019*fly,z,pin,side,front)
    }
  }}
}

export async function load(){
  const piece=await sheet(new URL('./sunmoon.png',import.meta.url))
  return (g,v)=>puppet(piece,g,v)
}
