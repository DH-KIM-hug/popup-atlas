import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales21'
import {folds} from './tide.js?v=tales21'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,align,finger} from './marionette.js?v=tales21'

import {bentStrip} from './marionette.js?v=tales21'

const cream='#fff7e2',toast='#f4af51',honey='#e59436',truffle='#38221d',blue='#1969b6'
export function harness(body,fold){
  // The blue strap and its return travel with the ribs, leaving the shoulder free.
  for(const at of [.267,.665]){
    const length=at>.5?.304:.267
    fold(body,0,at,0,blue,[[-.067,length+.017,.286],[.056,length+.017,.291]])
    for(const d of sides){
      const buckle=group(body,d*(length+.025),0,.018)
      buckle.rotation.y=d*pi*.5
      trim(buckle,0,at,.016,.168,.193,'#99c0d4')
      trim(buckle,0,at,.029,.109,.128,'#194380')
      trim(buckle,.023,at,.041,.101,.022,'#a8d2e1')
    }
  }
  trim(body,0,.498,-.293,.133,.542,blue)
  trim(body,0,.523,.287,.108,.563,blue)
}
export function puppyFace(h,fold,brown=false){
  const toast=brown?'#8a4b2c':'#f4af51',honey=brown?'#71381e':'#e59436'
  fold(h,0,0,0,cream,[[-.283,.162,.169],[-.136,.354,.298],[.112,.359,.301],[.247,.288,.236],[.336,.141,.123]])
  const ears=[]
  for(const d of sides){
    const side=group(h,.243*d,.078,.167)
    side.rotation.y=d*.756
    const mask=group(side);mask.scale.x=d
    patch(mask,0,0,.05,soft([[-.157,.177],[-.109,.247],[.109,.206],[.187,.084],[.176,-.091],[.012,-.187],[-.144,-.111]],1),d>0?toast:brown?cream:'#f8c16c')
    const ear=group(h,.275*d,.212,-.041)
    const tip=group(ear)
    tip.scale.x=d
    const shape=soft([[-.063,.058],[.148,.066],[.249,-.088],[.202,-.324],[.09,-.418],[-.033,-.36],[-.123,-.042]],1)
    patch(tip,0,0,-.049,shape,honey)
    patch(tip,0,0,.016,shape,toast,(_,a,r,l)=>{
      l('#d58d4b',.014,[.151,-.028],[.189,-.177],[.139,-.231])
      l('#ffe2a3',.018,[.022,-.013],[.112,-.043])
    })
    ears.push(ear)
  }
  const blink=eyes(h,{x:.227,y:.034,z:.298,w:.056,height:.071,yaw:.683,cheek:.071,iris:truffle})
  const muzzle=group(h,0,-.062,.179)
  muzzle.rotation.x=pi/2+.035
  fold(muzzle,0,0,0,cream,[[-.028,.28,.187],[.128,.19,.142],[.269,.146,.089],[.327,.087,.069]])
  const nose=group(h,0,-.029,.484)
  fold(nose,0,0,0,truffle,[[-.081,.046,.046],[-.004,.101,.079],[.069,.066,.063]])
  disk(nose,-.021,.022,.076,.033,.017,'#986d5a')
  const jaw=group(h,0,-.148,.209)
  const mouth=group(jaw);mouth.rotation.x=pi/2+.013
  fold(mouth,0,0,0,cream,[[0,.144,.075],[.171,.124,.072],[.281,.084,.042]])
  fold(mouth,0,0,-.048,truffle,[[0,.114,.068],[.211,.123,.072],[.282,.084,.044]])
  const tongue=group(jaw,0,.036,.198),tip=group(tongue)
  const curl=bentStrip(fold,tongue,'#ee7675',11,u=>.068-.0145*u-.044*u**17)
  return {ears,blink,nose,jaw,tongue,tip,curl}
}
export function puppy(H,spec){
  const {size,name}=spec
  const court=spec.id==='sleeping_beauty'
  const spot=court?'#7d4022':toast
  const root=group(H.scene);root.name=name
  const fold=folds(H),body=group(root)
  fold(body,0,0,0,cream,[[-.211,.134,.137],[-.079,.25,.243],[.101,.29,.286],[.388,.246,.246],[.712,.277,.282],[.864,.237,.222],[.924,.133,.167]])
  for(const d of sides){
    const m=group(body,.269*d,.064,0)
    m.rotation.y=d*1.571
    disk(m,0,.02,.017,court?.167:.105,court?.153:.109,spot)
    disk(m,.123,-.079,-.024,.044,.047,spot)
    disk(m,-.153,.092,-.026,.048,.051,honey)
  }
  if(court){
    fold(body,0,.717,0,red,[[-.054,.287,.293],[.043,.292,.288]])
    disk(body,0,.711,.296,.066,.069,gold)
  }else if(spec.id!=='magic_jar')harness(body,fold)
  const tail=group(root)
  const wag=bentStrip(fold,tail,cream,10,u=>.055+.103*sin(u*3.1)-.035*u)
  const ruff=group(root)
  fold(ruff,0,0,0,cream,[[-.241,.161,.145],[.026,.261,.214],[.298,.174,.171]])
  const h=group(root)
  const {nose,blink,ears,jaw,tongue,tip,curl}=puppyFace(h,fold,court)
  h.scale.setScalar(1.147)
  const limbs=[],links=[]
  for(const fore of [false,true])for(const [i,d] of sides.entries()){
    const paw=group(root)
    fold(paw,0,0,.032,cream,[[-.062,.089,.147],[.011,.113,.158],[.087,.084,.102]])
    for(const j of sides)trim(paw,j*.042,-.023,.176,.009,.041,'#c49c77',-.21*j)
    if(fore)limbs[i].hand=paw
    else limbs.push({foot:paw,armError:0,legError:0})
    const leg=hinge(fold,root,cream,cream,fore?.108:.151,.091,.071,fore?-1:1,fore?.363:.301)
    links.push({fore,paw,i,d,leg})
  }
  function pose(t,o){
    const {walk,yaw,level,sad,sleep,nod,tilt,lean,sniff=0,lick=0,bark=0,sneeze=0,prick=0,stand=0,haunch=0,fly}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const g=gait(o,.487,.473+.181*(o.run||0),.164+.124*(o.run||0))
    const pitch=1.437+.241*lean+.429*sniff-.559*haunch-1.119*stand+.11*sin(9*t)*sneeze
    const hip=V(0,g.hip+.103-.284*haunch-o.down-.369*sleep,-.378+.151*stand)
    const shoulders=hip.clone().add(V(.032*g.q,.747*cos(pitch)+.021*sin(t*4.366),.747*sin(pitch)))
    body.position.copy(hip);body.rotation.set(pitch,0,-.051*g.q)
    tail.position.copy(hip).add(V(0,.049,-.156))
    const wave=sin(t*(4.94+8.571*(o.wag||0)))
    tail.rotation.set(-.291-1.471*sleep-.891*sad+.121*sniff+.112*wave,.064*wave,(.292+.46*(o.wag||0))*wave)
    wag(V(),V(0,.264,-.359),V(0,.676,-.432),V(0,.804,-.124+.127*wave))
    h.position.copy(shoulders).add(V(0,.376-.269*sniff-.239*sleep-.088*lean+.067*bark,.253+.148*sniff-.169*stand+.163*sleep))
    h.rotation.set(-.114+.621*sniff+.156*sad+.076*lean+nod-.32*bark+.349*sneeze,-.316*sin(yaw)+.117*o.look+o.focus+.127*sin(9.108*t)*sniff,tilt+.053*g.q+.33*sleep,'YXZ')
    if(sleep){
      h.rotation.y-=.437*sleep
      h.rotation.z-=.229*sleep
      h.position.x-=.243*sleep
      h.position.z-=.246*sleep
      tail.rotation.set(-1.394*sleep,1.277*sleep,-.601*sleep)
      wag(V(),V(-.119,.195,-.174),V(.174,.381,-.311),V(.388,.171,-.517))
    }
    align(o,h,nose.position.clone().multiplyScalar(h.scale.x),o.feed,o.touch)
    ruff.position.lerpVectors(shoulders,h.position,.338)
    ruff.rotation.set(.341+.856*sniff+.364*lean,0,-.062*g.q)
    ruff.scale.y=Math.max(.714,shoulders.distanceTo(h.position)*1.826)
    for(const {fore,paw,i,d,leg} of links){
      const a=(fore?shoulders:hip).clone()
      a.x+=d*(fore?.173:.164)
      const step=g.feet[fore?1-i:i]
      const q=V(a.x+step.z*sin(walk.dir-yaw),.069+step.y,a.z+step.z*cos(walk.dir-yaw))
      q.z+=fore?.226*sniff+.108*sleep:.23*haunch+.24*sleep
      if(fore)q.lerp(a.clone().add(V(d*.047,-.391,.286)),stand)
      if(fly)q.lerp(a.clone().add(V(d*.058,-.204+d*.132*sin(t*9.21),fore?.378:-.391)),fly)
      leg.pose(a,q)
      paw.position.copy(q)
      paw.rotation.set(-step.pitch*pi/180-.229*fly,.054*d,0)
    }
    for(const [i,ear] of ears.entries())ear.rotation.set(.159-.461*fly-.218*bark-.269*sniff+.128*g.q,.208*sides[i],sides[i]*(.313+.142*cos(7*t+i)+.926*prick+.369*g.q+.371*fly))
    jaw.rotation.x=.073+level*.253+.456*bark+.235*lick+.18*o.joy+.196*sneeze
    const pant=o.pant||0
    tongue.visible=pant+lick>.012
    if(tongue.visible){
      tip.position.set(0,-.108*pant+.576*lick,.168+.12*lick)
      curl(V(),V(0,.016,.096),V(0,-.104*pant+.161*lick,.267+.203*lick),tip.position)
    }
    blink(t,o)
  }
  return {root,body,head:h,nose,tail,tip,jaw,tongue,pose,quad:true,rig:{limbs},muzzle:.449,height:size*1.712}
}


const soot='#4c4656',nosePink='#ffa0a4',milk='#fffaf0'
function bills(variant){
  // The folded outline encloses all the lobes. Keep the face on the broad
  // front sheet, so eyes stay level when the belly inflates around it.
  const p=[[0,.243,.452],[.386,.152,.389],[-.386,.155,.388],[.636,-.064,.33],[-.636,-.064,.33],[.297,-.192,.343],[-.297,-.192,.343],[0,-.163,.382]]
  if(variant===1)p[0]=[0,.179,.383]
  if(variant===2)p.push([.37,.279,.356],[-.37,.279,.356],[0,.378,.443])
  const points=[]
  for(let i=0;i<88;i++){
    const a=i*pi/44,x=cos(a),y=sin(a),k=variant===1?.823:1
    let r=0
    for(const [u,v,s] of p){
      const vd=x*u+y*v,den=vd*vd+s*s-u*u-v*v
      if(den>0)r=Math.max(r,vd+Math.sqrt(den))
    }
    points.push([x*r,k*y*r])
  }
  return points
}
export function raincloud(H,{name,size}){
  const root=group(H.scene);root.name=name
  const h=group(root)
  const p=bills(name==='second'?2:name==='third'?1:0)
  const layers=[]
  for(const c of [soot,milk]){
    const g=group(h)
    layers.push(g)
    for(let i=0;i<3;i++){
      const m=patch(g,.023*i,.026*i,-.118+.064*i,p,i===2?c:shade(c,.662+i*.18))
      m.scale.setScalar(1-i*.034)
    }
  }
  const face=group(h,0,-.057,.115)
  const blink=eyes(face,{x:.278,y:.062,z:.052,w:.067,height:.074,yaw:.024,cheek:0,iris:'#18111b',shine:true})
  const lip=group(face,0,-.147,.07)
  disk(face,0,-.048,.082,.039,.034,nosePink)
  const smile=patch(lip,0,0,.02,soft([[-.15,.075],[-.032,-.026],[.031,-.026],[.143,.071],[.119,-.037],[.032,-.091],[-.071,-.087],[-.122,-.023]],1),'#331d25')
  const talk=disk(lip,0,-.006,.037,.126,.097,'#271c21',o=>o('#f48888',.003,-.083,.09,.055))
  const tear=patch(face,.31,-.018,.147,soft([[0,.096],[.08,-.061],[.051,-.112],[-.038,-.127],[-.091,-.059]],1),'#7fcbfb')
  const cheeks=sides.map(d=>disk(face,.418*d,-.114,.092,.124,.117,nosePink))
  function pose(t,o){
    const {x,y,z,yaw,sad,level,open,puff,joy,cry,white=0,huddle=0}=o
    root.position.set(x,y,z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    h.rotation.set(o.nod-.246+.094*huddle,o.focus,o.tilt,'YXZ')
    h.scale.set(1+.369*puff+.17*huddle,1+.546*puff-.232*huddle+.034*sin(4.232*t+o.phase),1)
    for(const [i,g] of layers.entries()){
      g.visible=i===0?white<.996:white>.003
      g.scale.setScalar(i===1?white:1)
      g.position.z=i===1?.047:0
    }
    face.position.y=.032+.067*huddle+.022*sin(4.791*t+o.phase)
    lip.rotation.z=sad>.426?pi:0
    lip.position.y=-.151-(sad>.426?.046:0)
    smile.visible=!open&&o.surprise<.716||o.sleep>.316
    talk.visible=!smile.visible
    talk.scale.set(1-.283*o.surprise,.461+.782*level+.419*o.surprise,1)
    blink(t,o)
    for(const c of cheeks)c.scale.setScalar(1+.193*joy)
    tear.visible=cry>.001
    tear.position.set(.296+.088*cry,-.026-.414*cry*cry,.149)
    tear.scale.setScalar(.976*sin(pi*cry))
  }
  return {root,head:h,lip,tear,cheeks,pose,height:1.281*size}
}

