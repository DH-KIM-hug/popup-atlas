import {formed} from './formed.js?v=tales28'
// Six hinged cut legs for the ants. The front pair can trade walking for
// a shared load. The long folded hind knees and veined wings belong to Hop.
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {paperKit} from '../../cast/paper.js'
import {V,pi,sin,cos,group,soft,patch,trim,disk,ivory,rose,red,fern,gold,ink,shade,sides} from './paper.js?v=tales28'
import {expression} from './people.js?v=tales28'
export function insect(H,spec){
  const {name,size,kind}=spec,hop=kind==='hopper'
  const redAnt=name==='baby'?'#e6432a':'#c83825',shell=hop?'#a8c943':redAnt
  const dark=hop?'#4c8837':'#902621',cream='#fff3cd'
  const rig=paperBody(H.scene,name,size,{hip:hop?.603:.44,thigh:hop?.381:.204,shin:hop?.365:.184,
    ankle:.065,stance:.177,shoulder:.204,shoulderY:hop?.996:.909,shoulderZ:.145,upper:hop?.281:.346,fore:hop?.248:.364,step:hop?.456:.292,swing:.271})
  const {limbs,body,root}=rig
  const K=paperKit(H,{T:.021,ppu:150})
  function bead(g,x,y,z,w,h,d,c){
    const rows=[-.981,-.841,-.573,-.175,.163,.467,.763,.94,.993].map(v=>{
      const f=Math.sqrt(1-v*v)
      return [h*v,w*f,d*f,.96*Math.min(w,d)*f]
    })
    const bead=K.tube('fold',rows,{parent:g,tint:c,capBottom:true,capTop:true})
    bead.position.set(x,y,z)
    return bead
  }
  const h=group(body,0,hop?1.432:1.302,hop?.237:.249)
  const abdomen=group(body,0,hop?.783:.571,-.392)
  if(hop){
    bead(abdomen,0,.03,-.174,.306,.304,.654,'#e3d758')
    for(const d of sides){
      const wing=group(abdomen,.218*d,.301,.326)
      const sheet=patch(wing,0,0,0,soft([[0,.088],[-.238,.043],[-.59,-.171],[-1.378,-.335],[-1.523,-.559],[-1.316,-.678],[-.667,-.501],[-.261,-.431],[0,-.144]],2),'#326738',(o,a,r,l)=>{
        l('#a7c355',.027,[-.083,-.013],[-.409,-.222],[-1.322,-.534])
        for(let j=0;j<3;j++)l('#81a451',.023,[-.398-j*.291,-.19-.121*j],[-.522-.243*j,-.512-.077*j])
      })
      sheet.rotation.y=-pi*.5
      if(d>0){sheet.rotation.y=pi*.5;sheet.scale.x=-1}
      wing.rotation.y=-d*.073
    }
    bead(body,0,.787,.026,.286,.398,.262,'#dae060')
    for(let j=0;j<3;j++)trim(body,0,.613+.154*j,.257,.421,.019,'#a7ab3c')
  }else{
    bead(abdomen,0,.071,-.145,.346,.364,.454,redAnt)
    for(const d of sides)for(let j=0;j<2;j++){
      const band=disk(abdomen,d*.324,.071,-.097-.18*j,.061,.266,dark)
      band.rotation.y=pi*.5*d;band.rotation.x=-.124
    }
    bead(body,0,.778,0,.277,.283,.278,redAnt)
  }
  const coat=group(body,0,.767,.063)
  const mustard='#edac28'
  bead(coat,0,0,0,.347,.372,.319,mustard)
  for(const d of sides)patch(coat,.133*d,.202,.286,[[-.111,.036],[.111,.062],[.028,-.137]],'#f6c63c')
  for(let j=0;j<2;j++)disk(coat,0,.027-.156*j,.333,.034,.043,ink)
  const pivots=[]
  for(const l of limbs){
    const {s,arm,leg,foot,hand}=l
    for(const [p,length] of [[leg.base,leg.upper],[leg.joint,leg.lower],[arm.base,arm.upper],[arm.joint,arm.lower]]){
      const width=hop&&p===leg.base?.12:hop?.046:.043
      bead(p,0,-.498*length,0,width,length*.711,.057,hop&&p===leg.base?'#86b438':dark)
      disk(p,0,0,.018,.051,.055,dark)
    }
    disk(hand,0,0,.032,.067,.073,dark)
    disk(foot,0,.053,.056,.103,.048,dark).rotation.y=s*.283
    disk(foot,0,.055,.115,.089,.05,dark)
    if(!hop){
      const back=group(body,.168*s,.633,-.444)
      bead(back,0,-.146,0,.041,.193,.042,dark)
      const shank=group(back,0,-.311)
      bead(shank,0,-.143,0,.038,.188,.039,dark)
      disk(shank,0,-.294,.049,.086,.043,dark)
      pivots.push([back,shank,l])
    }
  }
  const width=hop?.388:.412
  formed(h,Array.from({length:44},(_,i)=>[width*cos(i*pi/22),.383*sin(i*pi/22)]),shell,o=>{
    for(const d of sides){
      o(hop?'#f09d71':'#ef8159',d*.233,-.088,.068,.044)
      for(const j of sides)o(cream,.236*d+j*.021,-.087,.008,.014,.26)
    }
  },.253)
  const feelers=[],whites=[]
  for(const d of sides){
    const pivot=group(h,.16*d,.302,.031)
    const side=group(pivot)
    side.scale.x=d
    const f=hop?.437:.336
    patch(side,0,0,0,soft([[-.018,-.05],[-.037,f*.56],[.111,f*1.08],[.322,f],[.328,f*.819],[.257,f*.817],[.244,f*.95],[.068,f*.72],[.019,f*.405],[.034,-.026]],2),hop?'#8dbc3e':dark)
    if(!hop)disk(side,.258,f*.937,.015,.061,.064,redAnt)
    feelers.push(pivot)
    if(!hop)whites.push(disk(h,d*.167,.006,.246,.072,.085,cream))
  }
  const face=expression(h,hop?.24:.258,.154,.006,kind,{insect:true})
  const muffler=group(body,0,hop?1.034:.931,.281)
  bead(muffler,0,0,0,.339,.104,.279,'#ed7022')
  trim(muffler,.204,-.19,.146,.122,.416,'#ec6726',.344)
  for(let j=0;j<4;j++)trim(muffler,.213+j*.036,-.394+.013*j,.146,.012,.091,ivory,.346)
  const cap=group(h,0,.272,.149)
  disk(cap,0,.151,0,.398,.326,'#ffe2aa',(o,a,r,l)=>{
    for(let j=-3;j<=3;j++)l('#d9a466',.012,[j*.105,.066],[j*.059,.366])
  })
  disk(cap,0,.475,.079,.111,.112,red)
  trim(cap,0,.039,.237,.82,.137,'#ac1b23')
  const snow=group(h,0,.284,.241)
  for(let j=-2;j<=2;j++)disk(snow,.134*j,.076-.023*j*j,.016*j,.116,.06,'#fffbed')
  function pose(t,o){
    const {walk,phase}=o
    const low=o.rest||0
    root.rotation.order='ZXY';root.rotation.z=o.roll
    const {sway,turn}=rig.pose({x:o.x,y:o.y,z:o.z,yaw:o.yaw,roll:o.tilt,lean:o.lean-.061*low,
      down:o.down-.009*o.fly+.166*low,dist:walk.d/size,distance:walk.total/size,heading:walk.dir,
      hands:o.hands,weights:o.weights||[0,0],worldHands:o.worldHands,twist:o.twist||0})
    for(const [a,b,l] of pivots){
      a.rotation.x=.532-1.763*l.stride
      a.rotation.z=l.s*.312
      b.rotation.x=-.75+1.121*l.stride;b.scale.y=1.104-.157*Math.max(0,l.stride)
    }
    h.rotation.set(-.076+o.nod-.137*low+.072*o.level,-.334*sin(turn)+.036*o.look+o.focus-.126*low,.083*sway+.021*cos(2.78*t+phase),'YXZ')
    abdomen.rotation.x=.052*cos(3.799*t+phase)+.128*sway+.316*low-(hop?.106:0)
    abdomen.rotation.y=.196*sin(turn)+(hop?.543*Math.tanh(turn*4+.149):0)
    feelers.forEach((m,j)=>{
      m.rotation.z=sides[j]*(.108*sin(t*3.417+j)+.15*sway-.522*o.sad)
      m.rotation.x=.212*sway+.442*o.sad
    })
    for(const [p,k] of [[muffler,o.warm],[cap,o.warm],[coat,o.coat],[snow,o.snow]]){
      p.visible=k>.006
      p.scale.setScalar(k||0)
    }
    if(hop)for(const l of limbs){
      const goal=V(l.s*.126,.241+.091*sin(t*4+l.s),.537)
      if(low)l.leg.aim(l.support.clone().lerp(goal,low),0)
    }
    for(const m of whites)m.visible=!(o.joy>.51||o.shut>.36)
    face(t,o)
  }
  return {rig,root,head:h,height:2.18*size,pose,quad:false}
}
