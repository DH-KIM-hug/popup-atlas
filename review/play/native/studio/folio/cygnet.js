import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales28'
import {folds} from './tide.js?v=tales28'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales28'


// Three silhouettes for the same child. The hatchling has a dark bill,
// the young bird a longer buff neck and the adult a black mask and white
// flights. The palette includes the separate top layer of folded feathers.
const clamp=x=>Math.min(1,Math.max(0,x))
const milk='#fff9eb',dawn='#fff7de',duck='#fff4d8',soot='#322e35',coral='#f89490'
const plumage={
  baby:    ['#ab9d98','#897b74','#877b77','#716563','#5d5557','#ff802e','#413b42'],
  young:   ['#d2c3b4','#93867d','#827670','#746865','#675853','#413835','#9f7665'],
  swan:    [milk,'#fffaec','#ebeaf0','#c5cfe1','#c5cee1',soot,'#fa7b25'],
  goose:   ['#f6e7c7','#a58670','#8d6a59','#392f31','#342933','#3f3838','#353239'],
  duck:    [milk,'#f0e4d4','#ecdfcc','#dfd0c1',milk,'#f58019','#ff8820'],
  chick:   ['#ffda49','#f6b21f','#ffbd22','#e5a31a','#f9bb20','#f27a19','#ff7c1c'],
  rooster: [dawn,'#f1debe','#edd7b1','#e4c090',soot,'#e89423','#f1a31a'],
  hen:     ['#d39360','#985135','#945236','#793922','#814421','#eca126','#e49227']
}
function bill(h,fold,k,c){
  const swan=k==='swan',small=k==='chick',long=has(k,'swan young goose'),hen=has(k,'rooster hen')
  const w=hen?.104:long?.097:small?.163:.157
  const z=long?.553:hen?.461:small?.421:.49
  const p=group(h,0,-.038,long?.152:.188)
  const len=z-p.position.z
  const tip=group(p,0,-.041,len)
  const beak=group(p)
  beak.rotation.x=pi/2+.087
  fold(beak,0,0,0,c,hen?
    [[0,.124,.098],[len*.46,.08,.059],[len,.009,.009]]:
    [[0,w,.113],[len*.42,w*.932,.063],[len*.847,w,.048],[len*.98,w*.745,.037],[len,.026,.017]])
  const jaw=group(p,0,-.037,.034)
  const plate=group(jaw)
  plate.rotation.x=pi/2+.211
  fold(plate,0,0,0,shade(c,.699),[[0,w*.832,.078],[len*.592,w*.931,.041],[len-.044,hen?.021:w*.673,.024]])
  fold(plate,0,0,-.033,'#5c2723',[[.053,w*.88,.027],[len-.054,hen?.022:w*.652,.019]])
  fold(plate,0,0,-.052,'#e47670',[[.096,w*.718,.021],[len-.082,w*.459,.016]])
  if(swan){
    fold(p,0,0,.037,soot,[[-.083,.117,.13],[.081,.132,.106],[.134,.071,.086]])
    for(const d of sides)disk(h,.124*d,.009,.186,.083,.052,soot).rotation.set(0,d*.624,.397*d)
  }
  if(!hen)for(const d of sides){
    const q=disk(p,w*.91*d,.031,len*.436,.022,.012,shade(c,.369))
    q.rotation.y=d*1.238
    q.rotation.z=d*.235
  }
  return {jaw,tip,p}
}
function curls(g,k,c){
  const cock=k==='rooster',hen=k==='hen',baby=k==='baby'
  if(hen||cock){
    for(let i=0;i<3;i++){
      const m=group(g,.011*i,.247+.082*sin(i*1.875),.129-.137*i)
      disk(m,0,0,.014,.132,.183,red).rotation.z=(i-1)*.426
      disk(m,0,0,0,.131,.18,i===1?'#ee3c30':'#d83227').rotation.y=pi*.5
    }
    for(const d of sides)disk(g,.067*d,-.212,.234,.083,.139,red).rotation.z=d*.346
  }else if(k!=='goose'){
    for(const i of [-1,0,1]){
      const u=group(g,i*.071,baby?.293:has(k,'swan young')?.226:.264,-.041)
      if(has(k,'swan young'))u.scale.setScalar(.667)
      u.rotation.set(-.618+i*.418,0,.548-.617*i)
      patch(u,0,0,0,leaf(.169,baby?.269:.162),c)
      patch(u,0,0,0,leaf(.101,baby?.229:.16),c,null,1.571)
    }
  }
  if(baby){
    // Frayed little paper points at cheek and nape only.
    for(const d of sides){
      const r=group(g,d*.237,-.067,-.072)
      r.rotation.y=d*1.439
      patch(r,0,0,-.016,soft([[-.19,-.018],[.103,.261],[.21,.153],[.151,.15],[.245,.027],[.152,.039],[.223,-.077],[.123,-.063],[.212,-.178],[.108,-.136],[.098,-.221],[-.064,-.163]],1),c)
    }
  }
}
function tailFan(body,k,c){
  const tail=group(body,0,.082,-.384)
  const cock=k==='rooster'
  if(cock){
    for(let i=0;i<5;i++){
      const p=group(tail,.021*i,0,0)
      p.rotation.set(.812-i*.289,1.488,0,'XYZ')
      const pts=soft([[0,0],[.152,.424],[.441,.69],[.751,.706],[.951,.435],[.734,.531],[.554,.488],[.239,.231],[.016,-.136]],2)
      patch(p,0,0,.012*i,pts,[soot,'#e33024','#ffba2f',soot,'#c32e21'][i])
      p.scale.setScalar(.872-i*.078)
    }
  }else{
    const tall=has(k,'swan young goose')
    for(let i=-2;i<=2;i++){
      const f=group(tail,.061*i,.011*cos(i),-.061)
      const w=.191,h=(tall?.536:.47)-.052*Math.abs(i)
      const points=soft([[-.129,-.023],[-w*.712,h*.55],[-.078,h*.832],[0,h],[.113,.879*h],[.133,h*.56],[.08,.014]],2)
      patch(f,0,0,0,points,shade(c,.96+.02*i))
      if(!(i%2))patch(f,0,0,0,points,c,null,1.571)
      f.rotation.set((tall?-1.333:k==='hen'?-.644:-.967)+.17*cos(i*2.363),0,.218*i)
    }
  }
  return tail
}
// A wing opens at the shoulder, then at the wrist. The long feathers
// follow the wrist a fraction later on both beats. All pivots are local
// so even a banking bird carries its folded edges with it.
function fanWing(body,d,fold,colors,long,chick){
  const [cover,mid,tip]=colors
  const hinge=group(body,d*.286,.145,.178)
  const side=group(hinge)
  side.scale.x=d
  const panel=group(side)
  const wrist=group(side,.398,.081,.037)
  const pin=group(wrist,.502,-.066,.016)
  const shoulder=soft([[-.133,.062],[.018,.181],[.386,.132],[.546,-.011],[.484,-.223],[.212,-.304],[-.019,-.23],[-.113,-.127]],2)
  patch(panel,0,0,.035,shoulder,cover,(o,e,r,l)=>{
    for(let i=0;i<3;i++){
      const x=.072+.108*i
      l(shade(cover,.817),.011,[x,-.079],[x+.043,-.136],[x+.107,-.118])
    }
  })
  fold(panel,.131,-.096,.042,cover,[[-.157,.062,.047],[-.072,.167,.088],[.028,.206,.086],[.149,.149,.054],[.178,.069,.029]])
  const fingers=[]
  for(let j=0;j<6;j++){
    const feather=group(wrist,0,-j*.039,-j*.009)
    const core=group(feather)
    const w=.109-j*.002
    const l=long?.773-j*.031:.484-j*.023
    patch(core,0,0,-.042,soft([[-.116,.019],[.087,w],[.636*l,.79*w],[l,.043],[l-.043,-.313*w],[.71*l,-w],[.074,-w],[-.053,-.067]],2),tip)
    patch(core,0,0,-.023,soft([[-.163,.048],[.162,w+.013],[.68*l,.098],[.766*l,.048],[.598*l,-.076],[.084,-.099],[-.12,-.071]],2),mid)
    fingers.push(feather)
  }
  const k=chick?.691:long?.897:.808
  return {hinge,wrist,pin,update(o,i,u,spread,soar,hug,wrap){
    const open=clamp(spread)
    const wave=soar?cos(u):0
    // In the closed pose the wrist turns back and the primaries tuck
    // under the handle of the wing instead of jutting through the tail.
    const raise=mix(-.047+.067*sin(u*.486),long?.428:.812,open)
    const angle=mix(raise,.208+.796*wave,soar)+.068*(i?1:-1)*o.tilt
    const front=Math.max(hug,wrap)
    const direction=mix(1.453-.091*open,long?.237+.346*soar:.504,open)-front*(2.774+.297*wrap)
    hinge.rotation.set(.093*open,d*direction,d*mix(angle,.21*hug-.227*wrap,front),'YXZ')
    side.scale.set(d*k,k,k)
    const reach=(long?.806:.899)+open*(long?.461:.167)
    wrist.scale.set(reach,1,1)
    wrist.rotation.set(.163*open,.22+wrap*.253+.257*hug,.276+.091*open-.378*soar*cos(u-.693))
    if(wrap){
      // The shoulder travels forward and the wrist turns back in.
      // Only the ends meet at the breast. Both eyes stay above the fold.
      hinge.rotation.y=mix(hinge.rotation.y,-1.586*d,wrap)
      hinge.rotation.z=mix(hinge.rotation.z,(-.057+.159*(o.shiver||0))*d,wrap)
      wrist.rotation.y=mix(wrist.rotation.y,-.997,wrap)
      wrist.rotation.z=mix(wrist.rotation.z,.086,wrap)
      wrist.scale.x=mix(wrist.scale.x,long?.566:.706,wrap)
    }
    const cradle=o.cradle||0
    if(cradle&&d===1){
      hinge.rotation.y=mix(hinge.rotation.y,-.684,cradle)
      hinge.rotation.z=mix(hinge.rotation.z,-.694,cradle)
      wrist.rotation.y=mix(wrist.rotation.y,-1.073,cradle)
      wrist.rotation.z=mix(wrist.rotation.z,.293,cradle)
      wrist.scale.x=mix(wrist.scale.x,1.266,cradle)
    }
    fingers.forEach((f,j)=>f.rotation.z=.198-.129*j+open*(.126-.116*j))
  }}
}
function webbedFeet(g,k,fold,c){
  if(has(k,'hen rooster')){
    for(const j of [-1,0,1]){
      const p=group(g)
      p.rotation.y=j*.491
      const m=patch(p,0,0,0,soft([[-.039,-.079],[-.046,.09],[-.01,.272],[.043,.153],[.036,-.082]],1),c)
      m.rotation.x=pi/2
    }
  }else{
    const shape=soft([[-.074,-.083],[-.186,.243],[-.087,.19],[0,.288],[.105,.198],[.178,.243],[.074,-.065]],1)
    const m=patch(g,0,0,0,shape,c,(o,e,r,l)=>{
      for(const j of [-1,0,1])l(shade(c,.784),.014,[.031*j,-.037],[.129*j,.189])
    })
    m.rotation.x=pi/2
  }
  fold(g,0,.017,0,c,[[-.026,.067,.073],[.016,.086,.081],[.061,.041,.044]])
}
export function marshBird(H,spec){
  const {kind:k,size,name}=spec,fold=folds(H,.903)
  const baby=k==='baby',chick=k==='chick',swan=k==='swan',young=k==='young',goose=k==='goose'
  const long=young||goose||swan,hen=has(k,'hen rooster')
  const [c,top,mid,end,tailInk,shoe,beak]=plumage[k]
  const root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  const warm=goose?soot:c,wings=[],legs=[],limbs=[]
  const chest=group(body)
  const weight=swan?1.176:chick?.84:1
  chest.scale.set(1,1,weight)
  fold(chest,0,0,0,c,[[-.331,.124,.267],[-.273,.251,.485],[-.124,.353,.599],[.061,.354,.591],[.224,.304,.437],[.297,.182,.272]])
  if(hen||goose){
    for(const d of sides){
      const p=group(chest,.234*d,.116,.342)
      p.rotation.y=d*.831
      for(let j=0;j<4;j++){
        const a=group(p,d*(.046-.051*j),-.033*(j%2),.016*j)
        disk(a,0,0,0,.087,.132,shade(c,.871))
        disk(a,0,.016,.012,.082,.125,c)
        a.rotation.z=-.401*d
      }
    }
  }
  const tail=tailFan(chest,k,tailInk)
  for(const [i,d] of sides.entries()){
    const wing=fanWing(body,d,fold,[top,mid,end],long,chick)
    const foot=group(root)
    webbedFeet(foot,k,fold,shoe)
    const chain=hinge(fold,root,shoe,shoe,.056,.044,.04,-1,long?.232:.201)
    legs.push({chain,foot,d})
    limbs.push({hand:wing.pin,foot,armError:0,get legError(){return chain.excess}})
    wings.push(wing)
  }
  const spine=bentStrip(fold,root,warm,long?19:9,u=>{
    const w=long?.122:hen?.231:.204
    return w*(1+.506*(1-u)**6+.241*u**5)
  })
  const radius=baby?.351:long?.247:.326
  const r=radius
  fold(h,0,0,0,c,[[-r*.89,.448*r,.532*r],[-r*.637,r*.843,r*.867],[-r*.121,r,r],[.36*r,r*.944,r*.936],[.826*r,r*.661,r*.737],[.986*r,.372*r,.458*r]])
  if(goose){
    fold(h,0,.004,-.056,soot,[[-.204,.084,.124],[-.053,.248,.208],[.096,.239,.246],[.219,.181,.182],[.253,.104,.103]])
    for(const d of sides){
      const m=group(h,d*.192,-.039,.083)
      m.rotation.y=d*1.187
      disk(m,0,0,.026,.153,.154,'#ffecd2')
      disk(m,d*.044,-.026,.027,.124,.127,'#ffecd2')
    }
  }
  curls(h,k,warm)
  const {tip,p:billPin,jaw}=bill(h,fold,k,beak)
  const faces=h.children.length
  const blink=eyes(h,{x:r*.772,y:.049,z:r*.616,w:long?.037:.047,height:long?.045:.054,yaw:.898,cheek:long?.052:.072,iris:'#342123'})
  const profiles=h.children.slice(faces)
  const sight=V(),normal=V(),rotation=new h.quaternion.constructor()
  const perch=group(h,0,r*.858,-.022)
  const shoulder=group(body,0,.175,.184)
  const contacts=[group(body,-.249,-.158,.142),group(body,.249,-.158,.142)]
  function pose(t,o){
    const {yaw,walk,look,nod,tilt,fly,lean=0,sleep=0,level,landing=0,swim=0,
      flight=0,wrap=0,spread=0,liftOff=0,rate=4.573,snug=0,dip=0,brood=0,fluff=0,
      shiver=0,soar=0,flap=0,call=0,swirl=0,stretch=0,bank=0,tremble=0}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const length=long?.35:.284
    const g=gait(o,length,long?.424:.331,long?.329:.336)
    const mood=Math.max(0,o.sad)
    const a=t*rate+o.phase
    const passing=sin(t*26.41+o.phase)*shiver
    const beat=Math.max(flight*(1-soar),flap)
    const dir=walk.dir-yaw
    const sway=.183*g.q+.031*sin(t*3.941+o.phase)*swim
    const y=g.hip+.239-o.down+.01*sin(t*3.67+o.phase)-.056*lean-.178*brood+.031*sin(a-.713)*beat
    body.position.set(.016*passing,y,.039)
    body.rotation.set(.07*g.env+.199*lean-.209*liftOff+.112*flight+.194*dip+.044*passing-.061*fluff,.076*g.q,sway+bank*.231)
    chest.scale.set(1+.113*fluff,1+.062*fluff,weight)
    tail.rotation.set(-.311*mood-.176*brood+.277*flight+.105*cos(t*3.992)+.049*g.q,.133*swim*sin(t*5.312)+.168*fluff*sin(t*9.23),.051*g.q)
    for(const [i,{foot,d,chain}] of legs.entries()){
      const step=g.feet[i]
      const a=V(d*.128,y-.137,d*.039)
      const p=V(a.x+sin(dir)*step.z,.027+step.y,a.z+cos(dir)*step.z)
      p.z+=.128*brood+.058*landing
      if(fly)p.lerp(a.clone().add(V(0,-.196,d*.177)),fly)
      if(flight||snug){
        const tuck=Math.max(flight,snug)
        p.lerp(a.clone().add(V(.029*d,-.129,-.322)),tuck)
      }
      if(swim){
        p.y+=.016*swim
        p.z+=.095*d*swim*cos(t*5.141)
      }
      if(o.iceAngle)p.applyAxisAngle(V(0,1,0),o.iceAngle)
      chain.pose(a,p)
      foot.position.copy(p)
      foot.rotation.set(-.00872*step.pitch+.188*fly+2.983*flight-1.203*snug-.244*brood,d*.139+(o.iceAngle||0),0)
      foot.visible=swim<.21&&brood<.76&&!o.tucked
      chain.show(foot.visible)
    }
    for(const [i,wing] of wings.entries()){
      const up=clamp(Math.max(spread,flight,flap,liftOff))
      const hug=i?o.nearWing||0:o.farWing||0
      wing.update(o,i,a,up,beat,hug,wrap)
    }
    const neckH=long?(swan?1.031:young?.941:.814):hen?.62:chick?.437:.467
    const reach=long?(swan?.748:young?.603:.616):.402
    const atRest=V(.018*g.q,y+neckH,.399+.049*g.env)
    const lower=clamp(mood*.237+dip*.664+lean*.249+wrap*.169+snug*.116+sleep*.196)
    const side=V(.021*g.q+.026*passing,
      atRest.y-lower*reach+.127*stretch+.024*cos(t*3.183+o.phase)+.013*g.env,
      (long?.453:chick?.298:.346)+.116*lean+.229*dip+.139*lower-.112*wrap-.106*snug)
    side.lerp(V(.013,y+.346+bank*.033,1.348),flight)
    if(sleep)side.lerp(V(.133,y+.299,.346),sleep*.469)
    if(o.shelter)side.lerp(V(.068,y+.421,.717),o.shelter)
    h.position.copy(side)
    h.rotation.set(-.028+nod+.174*mood+.208*lean+.148*lower+.312*dip-.101*flight-.129*stretch-.131*call,
        -.369*sin(yaw)+.154*look+o.focus+.025*passing+.108*g.q+.093*tremble*sin(t*21),tilt+.069*g.q+.056*passing+bank*.349+.182*sleep,'YXZ')
    if(o.nuzzle)align(o,h,V(0,-.083,.192),o.nuzzle,o.huddle??1)
    // An S in profile at rest becomes a single extended line in flight.
    const start=V(0,.047,.274).applyQuaternion(body.quaternion).add(body.position)
    const end=h.position.clone().add(V(0,-.122,-.071).applyQuaternion(h.quaternion))
    const b=start.clone().add(V(0,(long?.391:.21)+.063*stretch,long?.361:.154))
    const e=end.clone().add(V(0,-.11+.114*lower,long?-.444:-.17))
    b.lerp(start.clone().lerp(end,.366),flight)
    e.lerp(start.clone().lerp(end,.736),flight)
    spine(start,b,e,end)
    billPin.rotation.x=hen?-.136:0
    jaw.rotation.x=.03+.361*call+.321*level+.182*o.surprise+.083*o.joy+(o.open?.114:0)
    blink(t,o)
    // A cut paper eyelid has thickness. Hide the far contour as it
    // rounds the face so it cannot hang beside the bill in profile.
    if(root.scale.x>.001)for(const side of profiles){
      side.getWorldPosition(sight)
      sight.sub(H.camera.position).normalize()
      normal.set(0,0,1).applyQuaternion(side.getWorldQuaternion(rotation))
      const weight=ease(-normal.dot(sight),.039,.289)
      side.visible=weight>.012
      side.scale.x=Math.max(.01,weight)
    }
  }
  return {root,body,head:h,pose,tip,perch,contacts,shoulder,wings,rig:{limbs},height:(long?1.89:1.389)*size}
}
