import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales26'
import {folds} from './tide.js?v=tales26'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales26'

const milk='#fff6e2',straw='#ffe7ca',vermilion='#d82238',rind='#ffbf26',jet='#452329',leafy='#82b451'
const VERT=pi/2
// Printed facial pieces sit proud of the dome. Fold the ones on the
// far side behind the cheek as soon as they go edge-on.
function sidePrints(h,options){
  const before=h.children.length
  const blink=eyes(h,options)
  const panels=h.children.slice(before)
  const cheeks=h.children.filter(m=>m.name==='rouge')
  return (t,o)=>{
    blink(t,o)
    const view=o.yaw+h.rotation.y+Math.atan2(o.x,10.6-o.z)
    for(const [i,d] of sides.entries()){
      panels[i].visible=cos(view+options.yaw*d)>.438
      cheeks[i].visible=cos(view+.825*d)>.421
    }
  }
}
function smile(h,y,z,r){
  const g=group(h,0,y,z)
  const grin=patch(g,0,0,.006,soft([[-.1,.054],[-.053,-.013],[.007,-.029],[.069,-.009],[.098,.052],[.072,-.033],[.019,-.076],[-.057,-.063]],1),jet)
  const mouth=disk(g,0,-.039,.007,.084,.084,'#932c28',o=>o('#ff8483',0,-.041,.059,.03))
  g.scale.setScalar(r)
  return o=>{
    const w=Math.max(o.level*(o.open?1:0),o.gasp||0,o.chew||0,o.surprise*.952)
    grin.visible=w<.146
    grin.rotation.z=o.sad>.51?pi:0
    mouth.visible=!grin.visible
    mouth.scale.y=.364+.76*w
  }
}
function bow(tie,d,length,shade){
  const g=group(tie,.044*d,.013,.012)
  const a=group(g)
  const b=group(a,.402,0,.006)
  const W=.105
  patch(a,0,0,0,[[-.06,-W*.617],[.127,-W*.94],[.422,-W],[.437,.069],[.094,.083],[0,.057]],shade)
  patch(b,0,0,0,[[-.041,-W],[length*.654,-.078],[length,-.147],[length-.073,-.019],[length+.046,.078],[length*.36,.113],[-.036,.071]],shade)
  return (t,w,drape)=>{
    const flow=cos(t*(3.36+4.856*w)-.419*d)
    // The pin stays sewn to the neck even when the whole body pitches forward.
    g.rotation.set(0,VERT-.221*d,0)
    g.visible=drape<.784
    a.rotation.z=-.398+d*.275+.297*w+.141*w*flow+drape*.361
    b.rotation.z=.11+.304*sin(t*(3.36+4.856*w)-.653*d-.945)+d*.17
  }
}
export function hare(H,spec){
  const {name,size}=spec,fold=folds(H,.936)
  const golden=spec.id==='snow_white'
  const milk=golden?'#d09259':'#fff6e2'
  const root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  if(golden)disk(body,0,.226,.314,.245,.306,'#fff1d1')
  fold(body,0,0,0,milk,[[-.242,.135,.17],[-.114,.284,.311],[.134,.314,.338],[.379,.281,.238],[.614,.228,.216],[.736,.187,.168]])
  if(spec.id==='rabbit')fold(body,0,.627,0,vermilion,[[-.092,.248,.224],[-.034,.3,.271],[.073,.303,.271],[.094,.225,.23]])
  const tuft=group(body,0,-.028,-.372)
  fold(tuft,0,0,0,milk,[[-.147,.098],[0,.197],[.168,.132]])
  for(let i=0;i<7;i++)disk(tuft,.134*cos(.898*i),.134*sin(.898*i),-.016,.094,.088,milk).rotation.y=.096+cos(.898*i)*.767
  const tie=group(root)
  fold(tie,0,0,0,vermilion,[[-.086,.067],[0,.116],[.091,.085]])
  const streamers=sides.map(d=>bow(tie,d,d<0?.426:.574,d<0?'#be1a34':vermilion))
  fold(h,0,0,0,milk,[[-.322,.176,.226],[-.197,.346,.362],[-.038,.414,.392],[.113,.396,.376],[.276,.302,.309],[.383,.167,.174]])
  const nose=group(h,0,-.035,.412)
  disk(nose,0,0,0,.046,.04,'#e85060')
  for(const d of sides){
    const cheek=disk(h,d*.293,-.09,.286,.093,.085,'#f7a3a0')
    cheek.name='rouge';cheek.rotation.y=d*.829
    disk(h,d*.034,-.091,.413,.025,.042,'#fffef4')
    for(let i=0;i<3;i++){
      const patchwork=leaf(.109,.244-i*.031)
      patch(h,d*.316,.066-.059*i,-.18,patchwork,milk,null,d*VERT).rotation.x=-.874-i*.359
    }
  }
  const blink=sidePrints(h,{x:.217,y:.044,z:.332,yaw:.705,w:.052,height:.059,iris:jet,cheek:0})
  fold(h,0,-.081,.318,golden?ivory:milk,[[-.112,.039,.04],[-.061,.151,.097],[.025,.137,.102],[.063,.078,.078]])
  const speak=smile(h,-.103,.424,.726)
  const limbs=[]
  for(const d of sides){
    const ear=group(h,.128*d,.267,-.085)
    fold(ear,0,0,0,milk,[[-.041,.069,.042],[.125,.099,.046],[.406,.13,.073],[.649,.107,.052],[.777,.047,.027],[.796,.012,.019]])
    disk(ear,0,.411,.067,.082,.312,'#f7989c')
    const arm=hinge(fold,root,milk,milk,.117,.091,.071,-1,.232)
    const leg=hinge(fold,root,milk,milk,.162,.155,.108,1,.257)
    const hand=group(root),foot=group(root)
    fold(hand,0,0,.012,milk,[[-.084,.085,.101],[.012,.094,.131],[.091,.064,.092]])
    fold(foot,0,0,.105,milk,[[-.084,.119,.223],[-.017,.139,.251],[.06,.126,.208],[.108,.087,.119]])
    for(let j=-1;j<=1;j++){
      disk(hand,j*.049,-.032,.112,.038,.051,milk)
      disk(foot,j*.073,-.033,.307-.013*j*j,.052,.061,milk)
    }
    disk(foot,0,-.084,.147,.081,.116,'#efb3ac').rotation.x=VERT
    limbs.push({d,ear,hand,arm,foot,leg,get armError(){return arm.excess},get legError(){return leg.excess}})
  }
  function pose(t,o){
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll,'ZXY')
    const g=gait(o,.454,.353,.36)
    const curl=o.curl||0,fly=o.bound||0,bob=.018*sin(3.18*t+o.phase),knees=o.crouch||0
    const pitch=mix(mix(.035+o.lean+.17*knees,1.269,fly),1.575,curl)
    body.rotation.set(pitch,o.twist||0,o.tilt,'ZXY')
    body.position.set(0,mix(.075+g.hip-o.down-.171*knees,.269+bob*.466,curl),-.126*curl)
    const point=(x,y,z)=>V(x,y,z).applyQuaternion(body.quaternion).add(body.position)
    const h0=point(0,.987,.085)
    h0.y+=.137*fly+.251*curl
    h.position.copy(h0)
    h.rotation.set(o.nod+.206*o.lean+.069*curl-.168-.05*fly,(o.focus||0)-.221*sin(o.yaw)+.133*o.look+(.17*o.sad-.368*curl)*sin(o.yaw),o.tilt+.073*sin(3.14*t)*o.joy,'YXZ')
    blink(t,o);speak(o)
    tie.position.copy(point(0,.624,-.224))
    tuft.position.z=-.372+.196*curl
    tuft.visible=(o.cover||0)<.866
    tie.visible=spec.id==='rabbit'&&(o.cover||0)<.761
    const breeze=Math.max(g.env,fly,.283+.419*o.joy)
    for(const pose of streamers)pose(t,breeze,curl)
    for(const [i,{d,ear,hand,arm,foot,leg}] of limbs.entries()){
      const f=g.feet[i],touch=1-curl
      const idle=.061*sin(t*4.16-.58*d)*touch
      const listen=o.ears||0
      ear.rotation.set(mix(mix(-.49+idle+.46*listen-.21*o.sad,-1.256+idle,fly),-1.057+.089*d,curl)+.174*o.surprise+.037*d*o.level,
        .377*d+.103*sin(o.yaw),-d*(.264-.182*listen+.086*cos(3*t)*touch+.242*curl),'YXZ')
      // The hind knees swing forward. The forepaws reach on the long
      // aerial beat and the downstroke pulls them under the breast.
      const hip=point(.134*d,0,-.001)
      const footAim=V(.151*d,.084+f.y,f.z)
      footAim.lerp(V(.164*d,.461+.079*d,-.367+.062*d),fly)
      footAim.lerp(V(.189*d,.087,-.266+.097*d),curl)
      foot.position.copy(footAim)
      foot.rotation.set(f.pitch*.014+.62*fly,.078*d-2.784*fly+.122*d*curl,0,'YXZ')
      leg.pose(hip,footAim)
      const shoulder=point(.233*d,.472,0)
      const paw=shoulder.clone().add(V(.083*d,-.364+.05*o.joy+.033*g.q*g.q,.139-.749*f.z))
      paw.lerp(shoulder.clone().add(V(.02*d,-.264+.086*d,.413+.017*d)),fly)
      paw.lerp(V(.22*d,.088,.86-.083*d),curl)
      finger(o,root,i,paw)
      const reach=shoulder.distanceTo(paw)
      if(reach>.461)paw.lerp(shoulder,1-.461/reach)
      hand.position.copy(paw)
      hand.rotation.x=.774*(1-curl-fly)-o.reach*.631
      arm.pose(shoulder,paw)
    }
  }
  return {root,body,head:h,nose,tie,height:2.528*size,rig:{limbs},pose,muzzle:.423}
}


// Raised hexagons follow the slope of the carapace. The small gaps are the
// dark green folds of the shell, visible even at the finish in profile.
function shell(back,fold){
  const deep='#306036'
  fold(back,0,0,0,'#f6d881',[[-.183,.328,.397],[-.078,.478,.713],[.073,.513,.784]])
  fold(back,0,0,0,'#375b2b',[[.038,.536,.796],[.216,.53,.76],[.464,.464,.647],[.673,.32,.501],[.794,.176,.316],[.856,.067,.129]])
  fold(back,0,0,0,deep,[[.016,.493,.797],[.087,.566,.837],[.144,.574,.847],[.178,.531,.829]])
  const shades=['#5b7930','#abc03a','#81a432','#acc33c','#6c8e2c']
  for(const [j,y,r,w,z,tilt,n,height] of [
    [0,.278,.543,.222,.775,-.212,12,.176],
    [1,.511,.443,.216,.647,-.485,10,.206],
    [2,.724,.295,.201,.445,-.896,8,.176]
  ]){
    for(let i=0;i<n;i++){
      const a=2*pi*(i+.5*(j%2))/n
      const m=group(back,r*sin(a),y,z*cos(a))
      m.rotation.set(tilt,a,0,'YXZ')
      const width=w*(.813+.191*sin(a)**2)
      const hex=Array.from({length:6},(_,k)=>[width*cos(k*pi/3),height*sin(k*pi/3)])
      patch(m,0,0,.006,hex,shades[(i*3+j)%5])
    }
  }
  disk(back,0,.862,0,.21,.283,shades[0]).rotation.x=-VERT
  fold(back,0,.011,-.776,leafy,[[-.047,.082],[.1,.116],[.287,.006]]).rotation.x=-1.14
}

export function tortoise(H,spec){
  const {name,size}=spec,fold=folds(H,.844)
  const root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  shell(body,fold)
  const neck=bentStrip(fold,root,leafy,10,u=>.239-.046*sin(pi*u))
  const breast=bentStrip(fold,root,'#f4d97c',10,u=>.157-.053*sin(pi*u))
  fold(h,0,0,0,leafy,[[-.273,.143,.172],[-.185,.276,.292],[.008,.344,.357],[.192,.277,.301],[.263,.17,.196],[.3,.078,.119]])
  fold(h,0,.144,0,rind,[[0,.319,.346],[.071,.29,.303]])

  const tails=[]
  for(const d of sides){
    const m=group(h,.073*d,.182,-.282)
    patch(m,.004,0,0,[[-.016,-.038],[.23,-.073],[.179,.003],[.231,.079],[0,.039]],rind,null,VERT)
    tails.push(m)
    const cheek=disk(h,d*.228,-.086,.225,.078,.073,'#ffab85')
    cheek.name='rouge';cheek.rotation.y=d*.785
    disk(h,d*.064,-.031,.362,.016,.017,ink)
  }
  const blink=sidePrints(h,{x:.176,y:.026,z:.303,yaw:.668,cheek:0,w:.043,height:.053,iris:jet})
  const speak=smile(h,-.084,.349,.836)
  const nose=group(h,0,-.028,.384)
  const feet=[]
  for(const row of sides)for(const d of sides){
    const c=d===row?leafy:'#779e43'
    const leg=hinge(fold,root,c,c,.132,.114,.097,-row,.224)
    const foot=group(root)
    fold(foot,0,0,.038,c,[[-.093,.144,.178],[-.019,.161,.181],[.099,.099,.12]])
    for(let i=-1;i<=1;i++)disk(foot,i*.092,-.055,.194-.031*i*i,.042,.051,'#ffe597')
    feet.push({d,row,foot,leg})
  }
  function pose(t,o){
    const walk=o.walk,k=size*Math.max(.06,o.scale??1)
    const swim=o.swim||0,stretch=o.neck||0,soft=o.tiptoe||0
    const g=gait(o,.318,o.stride||.282,.321+.207*soft)
    const rail=o.rail
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll,'ZXY')
    const target=V()
    for(const {row,d,foot} of feet){
      const f=g.feet[row*d===1?0:1]
      const stride=walk.dir-o.yaw
      const paddle=swim*sin(5.712*t+row*1.492+1.571*d)
      const x=d*(.362+.197*swim)+f.z*sin(stride)
      const z=row*(.487+.105*swim)+f.z*cos(stride)+.171*paddle
      target.set(x,.093+f.y+.156*swim+.104*paddle+.223*(o.salute||0)*(d===-1&&row===1),z)
      if(o.shake&&d===-1&&row===1)target.lerp(V(-.351,.233,.812),o.shake)
      if(o.stepOut&&d===1&&row===1){
        target.y+=.207*sin(o.stepOut*pi)
        target.z+=.225*o.stepOut
      }
      let incline=0
      if(rail){
        const where=o.seam+z*k
        const p=rail.point(where),a=rail.point(where-.079),b=rail.point(where+.079)
        incline=-Math.atan2(b.y-a.y,b.x-a.x)
        const sole=.093+f.y
        target.set(x,p.y/k+sole*cos(incline),(p.x-o.x)/k+sole*sin(incline))
      }
      if(o.landings){
        const point=o.landings[feet.findIndex(l=>l.foot===foot)]
        target.z=(point.x-o.x)/k
        target.y=.093+(point.y-o.y)/k
      }
      foot.position.copy(target)
      foot.rotation.set(incline+f.pitch*.011-.248*swim,rail?0:d*(.106+.512*swim),.415*paddle-.123*d*soft)
    }
    let pitch=0
    body.position.set(0,.456-.127*swim-o.down+.014*sin(2.874*t)+.049*soft,0)
    if(rail){
      const a=rail.point(o.seam-.468*k),b=rail.point(o.seam+.468*k)
      pitch=-Math.atan2(b.y-a.y,b.x-a.x)
      const high=.449+.012*cos(2.872*t)
      body.position.y=.5*(a.y+b.y)/k+high*cos(pitch)
      body.position.z=(.5*(a.x+b.x)-o.x)/k+high*sin(pitch)
    }
    if(o.landings){
      pitch=o.slope
      body.position.y-=Math.abs(sin(pitch))*.151+.072*Math.abs(o.landings[0].y-o.landings[1].y)
      body.position.z+=.067*sin(pitch)
    }
    const legs=o.landings
    const bank=legs ? .77*(legs[1].y+legs[3].y-legs[0].y-legs[2].y):0
    body.rotation.set(pitch+.026*g.q-.021*o.rear+.045*sin(t*4.825)*swim,0,o.tilt+.025*g.q+bank,'XYZ')
    const local=(x,y,z)=>V(x,y,z).applyQuaternion(body.quaternion).add(body.position)
    for(const {d,row,foot,leg} of feet){
      // The socket can travel inside the shell. Keep the lifted side
      // tucked in and let the downhill limb out before the sole rolls.
      const p=local(.294*d,-.034,row*.404)
      const reach=p.distanceTo(foot.position)
      if(reach>.433)p.lerp(foot.position,Math.min(.103,reach-.433)/reach)
      leg.pose(p,foot.position)
    }
    const yaw=-.279*sin(o.yaw)+.129*o.look+o.focus
    const chin=local(0,.472+.877*stretch+.061*o.rear+.069*swim-.271*o.lean+.027*sin(3*t)+.043*g.q,
      1.001+.145*o.lean+.103*stretch+.142*swim+(o.extend||0))
    chin.x+=.377*sin(yaw)
    chin.y+=.23*Math.max(0,pitch)
    chin.x+=.219*(o.shake||0)
    h.position.copy(chin)
    h.rotation.set(o.nod-.091+.19*pitch+.051*o.level,yaw,o.tilt+.04*sin(3*t),'YXZ')
    const a=local(0,-.04,.534),b=local(0,.043,.851),c=chin.clone().add(V(-.08*sin(yaw),-.147,-.102)),end=chin.clone().add(V(0,0,-.04))
    neck(a,b,c,end)
    const v=V(0,-.124,.126)
    breast(a.add(v),b.add(v),c.add(v),end.add(V(0,-.104,.054)))
    blink(t,o);speak(o)
    tails.forEach((m,j)=>m.rotation.x=(j?-.201:.581)+.17*sin(6*t+j))
  }
  return {root,back:body,head:h,nose,feet,pose,quad:true,height:1.344*size,muzzle:.383}
}

