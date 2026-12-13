import {T,V,pi,tau,sin,cos,group,ball,dot,stick,line,batch,flower,food,ease,mix,cream,dark,gold,red,leaf} from './forms.js'
import {person,wolf,hamper} from './cast.js'
import {outdoors,interior} from './sets.js'

// Ease only the short acceleration and braking intervals, so a long walk keeps its cadence.
function journey(t,a,b,x,z,X,Z,scale=1){
  const v=Math.min(1,Math.max(0,(t-a)/(b-a))),e=Math.min(.26,.48/(b-a))
  const u=(v<e?v*v/(2*e):v>1-e?1-e-(1-v)**2/(2*e):v-e/2)/(1-e)
  return {x:mix(x,X,u),z:mix(z,Z,u),yaw:Math.atan2(X-x,Z-z),dist:Math.hypot(X-x,Z-z)*u/scale,walk:ease(v,0,e)*ease(v,1,1-e)}
}
function flutter(scene){
  const p=group(scene)
  ball(p,dark,0,0,0,.023,.098,.017)
  const wings=[-1,1].map(s=>{
    const w=group(p)
    ball(w,0xf78523,s*.107,.061,0,.117,.087,.02).rotation.z=s*.53
    ball(w,gold,s*.076,-.034,0,.073,.071,.017)
    for(let i=0;i<3;i++)dot(w,cream,s*(.126+i*.016),.092-i*.034,.021,.013)
    return w
  })
  return {p,at(t,x,y,z){
    p.visible=true;p.position.set(x,y,z)
    p.rotation.z=.42*sin(4*t)
    wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*1.22*sin(t*24))
  }}
}
function critters(scene){
  const bird=group(scene),squirrel=group(scene)
  ball(bird,0x397a87,0,0,0,.153,.121,.127);ball(bird,0xf1943b,.066,-.022,.031,.114,.094,.099)
  ball(bird,0x32667a,.123,.107,0,.106)
  ball(bird,dark,.16,.128,.091,.021)
  ball(bird,gold,.235,.101,0,.076,.029,.043)
  ball(bird,0x2a5b79,-.155,.047,0,.135,.034,.064).rotation.z=-.37
  const wing=ball(bird,0x58a9bc,-.043,.043,.095,.151,.068,.035)
  ball(squirrel,0xac4a1c,0,.237,0,.161,.24,.131)
  ball(squirrel,cream,.038,.21,.074,.116,.171,.092)
  ball(squirrel,0xc26028,.049,.463,.035,.175,.153,.144)
  for(const s of [-1,1]){
    ball(squirrel,0xa9491e,s*.094+.041,.594,.021,.048,.094,.052)
    ball(squirrel,dark,.071+.083*s,.484,.155,.024)
    ball(squirrel,0x9e4215,s*.112,.067,.049,.084,.062,.139)
  }
  ball(squirrel,cream,.101,.411,.15,.075,.058,.071)
  ball(squirrel,dark,.116,.43,.209,.029)
  line(squirrel,0xaf4f20,.119,[[-.067,.166,0],[-.314,.221,0],[-.372,.549,0],[-.268,.734,0],[-.16,.641,0]])
  return {bird,squirrel,wing}
}
export function makeFilm(renderer){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.08,66)
  scene.background=new T.Color(0x92d6de)
  const fog=new T.FogExp2(0xfff1c3,.047)
  const hemi=new T.HemisphereLight(0xfffaf0,0xffd0ba,1.59)
  const sun=new T.DirectionalLight(0xffedc9,2.06),rim=new T.DirectionalLight(0xffefca,.951)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-6,right:6,bottom:-6,top:6,near:1,far:29})
  sun.shadow.radius=3;sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.013;sun.shadow.bias=-.00027
  rim.position.set(3,4,-6);scene.add(hemi,sun,sun.target,rim)
  const forest=outdoors(scene,false),yard=outdoors(scene,true),home=interior(scene,true),room=interior(scene,false)
  const girl=person(scene,'hood'),mama=person(scene,'mama'),gran=person(scene,'granny'),man=person(scene,'hunter'),w=wolf(scene)
  const gift=hamper(scene),items=[0,1,2].map(i=>food(scene,i))
  const butterfly=flutter(scene),{bird,squirrel,wing}=critters(scene)
  const blooms=[red,gold,0x3481cf].map((c,i)=>flower(scene,.254+i*.222,0,1.317,.472+.066*i,c))
  const feather=group(man.limbs[1].hand)
  stick(feather,cream,.013,[0,0,0],[.024,.183,.534])
  for(let i=0;i<11;i++)ball(feather,0xf16b3f,.024,.095+i*.013,.241+i*.032,.091-i*.004,.024,.036).rotation.y=.361
  batch(feather)
  const steam=[0,1,2].map(i=>ball(scene,cream,0,0,0,.036,.073,.036))
  const actors=[girl,mama,gran,man,w],sets=[forest,yard,home,room]
  let framing=1
  function cameraAt(x,y,z,d,yaw=0,pitch=.11){
    const dist=d*Math.max(1,1.47/camera.aspect)*framing
    camera.position.set(x+dist*sin(yaw)*cos(pitch),y+dist*sin(pitch),z+dist*cos(yaw)*cos(pitch))
    camera.lookAt(x,y,z)
    sun.target.position.set(x,0,z)
    sun.position.set(x-5,9,z+5)
  }
  function render(t,sp,posterTime){
    const cover=posterTime!==undefined
    if(cover)t=posterTime
    // The dialogue strip occupies the lower fifth. Keep grounded feet in view.
    const travel=!cover&&((t>56.98&&t<93.38)||(t>148.38&&t<178.2)||(t>191.56&&t<210.4)||(t>249.6&&t<265))
    framing=cover?1:travel?1.175:1.091
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[9]-=cover?0:travel?.146:.064
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    for(const a of actors)a.root.visible=false
    for(const m of [bird,squirrel,butterfly.p,gift.b,...blooms,...items,...steam])m.visible=false
    const stage=cover?yard:t<64.24?home:t<162.4?forest:t<178.2?yard:t<191.56?room:t<210.4?yard:t<282.33?room:t<289?yard:t<387.48?room:yard
    sets.forEach(s=>s.p.visible=s===stage)
    const outside=stage===forest||stage===yard
    stage.update?.(t)
    scene.fog=outside?fog:null
    const E=(a,b)=>ease(t,a,b), during=(a,b,r=.42)=>E(a,a+r)*E(b,b-r)
    const tension=cover?0:during(236,280,2)
    hemi.intensity=1.55-.48*tension;sun.intensity=(outside?2.26:2.02)-.37*tension
    hemi.color.set(outside?0xfffaff:0xfffaf2).lerp(new T.Color(0xbac6ff),tension)
    const kid=o=>girl.pose(t,{bag:true,...o},sp),wolfAt=o=>w.pose(t,o,sp)
    const adult=(a,o)=>a.pose(t,o,sp)
    const go=(...args)=>journey(t,...args)
    const cam=cameraAt
    const closet=u=>room.doors.forEach((door,i)=>door.rotation.y=(i?1:-1)*u*1.493)
    closet(0);room.table.visible=!cover&&t>=340.77;home.table.visible=false
    room.quilt.userData.frame.visible=room.quilt.visible=!room.table.visible
    room.quilt.position.x=1.702;room.quilt.position.y=.731
    yard.door.rotation.y=0
    feather.visible=t>300&&t<318.7
    if(cover){
      const narrow=camera.aspect<1.25
      kid({x:narrow?-.863:-1.06,z:1.21,yaw:.37,look:.093*sin(t),nod:-.053,tilt:-.063,
        hands:[null,[.613,1.395+.058*sin(5*t),.274+.052*sin(3*t)]]})
      wolfAt({x:narrow?1.413:1.97,z:-.18,yaw:-.63,look:-.106,tilt:.152,sleep:.53})
      butterfly.at(t,-.19+.26*sin(t),2.031+.131*cos(t*2),1.46)
      cam(narrow?.023:.183,1.22,.832,narrow?4.924:5.71,-.031,.053)
    }else if(t<64.24){
      const offer=E(4.1,8.4),pack=E(17,18),hat=E(24,26.6),spin=E(27.1,29.7)
      const promise=during(52.7,56.97)
      const leaving=go(57.3,63.9,.72,0,5.71,1.36)
      const receiving=during(5.2,10.5)
      const handoff=[.232,.948,.464]
      const linkHands=promise>0
      const maPoint=[-.073,1.232,.538],kidPoint=[.042,1.241,.538]
      const tip=during(24.1,27)
      const nod=during(50.1,52.51)*sin((t-50.1)*7)
      const pick=[18.8,20.6,22.3].map(a=>during(a-1.02,a+.56))
      const girlHand=promise?[.222,1.201,.517]:receiving?[.188,1,.478]:[.148,.951,.465]
      kid({...leaving,yaw:mix(-.76+.563*pack+tau*spin-.619*E(38,41),leaving.yaw+tau,E(56.9,57.6)),
        look:t<23?-.116:t<32?.076:-.231*E(57,56),cap:hat>.181,capLift:hat>.181?.293*(1-hat):0,bag:t>=8.36,
        count:[18.8,20.6,22.3].filter(a=>a<t).length,nod:-.138+.42*during(17,23.65)+.195*nod,
        tilt:.088*during(10,15),hands:[linkHands?null:t<24?[-.23,.937,.384]:null,girlHand],
        worldHands:linkHands?[kidPoint,null]:receiving?[[.112,1.066,.326],null]:null,
        reach:Math.max(receiving,promise,...pick,during(8.4,23.8)),pinky:promise>.5?0:-1})
      adult(mama,{x:-.775+.408*tip,z:-.091-.31*tip,yaw:.753,look:.101,nod:.236+.081*sin(3*t),lean:.045+.073*tip,
        hands:[tip?[-.17,1.31,.491]:null,t<10?handoff:[.441,1.282,.284]],
        worldHands:linkHands?[null,maPoint]:t<10?[null,[mix(-.29,.112,offer),mix(1.295,1.066,offer),.368]]:tip?[null,[.251,1.827+.16*(1-hat),.181]]:null,
        reach:Math.max(during(2,9.97),during(12,16.61),tip,promise,during(42,49.41),during(57,64)) ,pinky:promise>.5?1:-1})
      if(t<8.36){
        gift.b.visible=true;gift.goods.forEach(g=>g.visible=false)
        const start=mama.limbs[1].hand.getWorldPosition(V()),end=girl.limbs[0].hand.getWorldPosition(V())
        gift.b.position.copy(start.lerp(end,offer));gift.b.rotation.y=-.76*offer
      }
      items.forEach((item,i)=>{
        if(!pick[i]||t>=[18.8,20.6,22.3][i])return
        item.visible=true;const frac=E([17.83,19.63,21.33][i],[18.8,20.6,22.3][i])
        item.position.copy(girl.limbs[1].hand.getWorldPosition(V()).lerp(girl.basket.goods[i].getWorldPosition(V()),frac))
        item.position.y+=.292*sin(frac*pi)
      })
      if(t<17.34)cam(-.033,1.27,.061,6.79-1.17*E(0,15),.19-.319*E(0,16))
      else if(t<23.82)cam(.53,1.091,.27,3.746-.69*E(17.34,23),-.19,.293)
      else if(t<38.94)cam(.061,1.239,0,5.48+.391*sin(t*.6),.272*sin((t-24)*.259))
      else if(t<52.82)cam(.037,1.425,0,5.976-.872*E(39,49),.215-.413*E(39,52))
      else if(t<56.98)cam(.039,1.371,.25,4.37-.363*promise,.013,.173)
      else cam(leaving.x*.824,1.249,leaving.z,6.226,-.147+.492*E(57,64))
    }else if(t<115.32){
      const stroll=go(64.24,80.61,-10.63,.139,.015,.116)
      const turns=E(80,83),greet=E(88,90)
      kid({...stroll,yaw:1.564-.758*turns+.188*greet,look:-.3+.372*greet,
        nod:-.23*during(71.5,76.2)+.224*during(103,107)+.173*during(108,113)*sin(t*6),
        tilt:.179*during(81,88),shock:t>82&&t<88.9,hands:[null,[.376,1.269,.38]],reach:Math.max(during(73,76),during(94,97),during(108,112))})
      const creep=go(84.72,90.7,3.44,-1.12,2.182,.019)
      if(t>77.8)wolfAt({...creep,x:creep.x-1.076*E(86,84),z:creep.z-1.23*E(86,84),yaw:2.91-4.258*E(84.23,86.37)+.349*E(86,90),tail:.284,look:-.242,tilt:.083*sin(t),nod:-.103+.34*during(102.6,107),
        lick:during(99.2,101.4)*(.55+.44*sin(6*t)),roar:.175*during(98,102),wide:during(98,102)})
      if(t>70&&t<79){
        bird.visible=squirrel.visible=true
        bird.position.set(-5.417+1.173*(t-71),2.4+.263*sin(t*4),.167);wing.rotation.z=1.024*sin(t*27)
        squirrel.position.set(-1.618,.12*Math.abs(sin(5*t)),-.72);squirrel.rotation.y=-.345
      }
      if(t<77.73)cam(stroll.x+.59,1.203,.049,5.419+.558*cos(t*.6),.862-.61*E(65,76),.092)
      else if(t<85.38)cam(stroll.x+1.184+.253*turns,1.042,-.398,6.473-.76*turns,.134,.11)
      else if(t<93.38)cam(1.358,1.127,0,5.713-.59*greet,-.163+.377*greet,.074)
      else if(t<98.1)cam(.147,1.461,.169,3.446-.428*E(93.38,98),.454,.062)
      else if(t<103.5)cam(1.542,1.296,.281,2.954-.316*E(98.1,103),-.476,.042)
      else cam(.953,1.145,.203,4.78+.27*sin(t),.222-.47*E(104,114))
    }else if(t<148.38){
      const roam=go(116.7,122.4,-2.856,-.537,-.298,.848)
      const count=[130.4,132.26,133.84].filter(a=>a<t).length
      const pick=Math.max(...[130.4,132.26,133.84].map(a=>during(a-.919,a+.64,.577)))
      const admire=during(139.5,146.9)
      kid({...roam,yaw:roam.yaw-.793*E(120,123),down:.231*pick,lean:.253*pick,nod:.277-.451*during(134,139)+.152*pick,
        hands:[null,[.509,.536+.593*admire,.429]],reach:Math.max(pick,admire),blooms:count===3?5:count,tilt:.136*admire})
      blooms.forEach((b,i)=>b.visible=i>=count)
      if(t<123)wolfAt({x:2.098,z:-1.4,yaw:-.918,look:-.164})
      if(t>133)butterfly.at(t,.584+.656*sin(t*1.45),1.868+.377*cos(t*1.91),1.144+.462*sin(t*2))
      if(t<122.6)cam(roam.x+.476,1.086,roam.z,5.312,.206)
      else if(t<128.68)cam(.46,.518,1.276,2.038+.571*E(122,128),-.191,.235)
      else cam(-.013,t<134?.881:1.273,1.013,4.964-.856*E(128,146),.281*sin(t*.485),.124)
    }else if(t<162.4){
      const race=go(148.5,162.4,-11,.54,11,.54)
      wolfAt({...race,run:true,nod:-.136})
      if(t<154)kid({x:-7.17,z:-1.113,yaw:-.305,blooms:5,nod:.385})
      cam(race.x+.528,.944,.377,5.722-.763*E(150,161),.128+.346*sin(t*.641),.055)
    }else if(t<178.2){
      const approach=go(162.4,166.85,-1.627,2.914,.13,-.854)
      const enter=go(170.4,172.94,.13,-.854,0,-3.963)
      const knock=during(166.85,170.5)
      yard.door.rotation.y=-1.44*during(170.1,173.61,.603)
      if(t<172.52)wolfAt({...t<170.4?approach:enter,knock:knock*(.911+.124*sin(8*t)),yaw:2.827,look:.151})
      const gulp=during(174,177)*sin(t*20)
      cam(0,1.441+.035*gulp,-1.312,10.831-5.623*E(162.4,167)+3.702*E(171,174),.674-.615*E(168,176))
    }else if(t<191.56){
      wolfAt({x:2.462,y:.783,z:-.936,yaw:-.687,cap:true,sleep:E(182,186)*.667,tilt:.143})
      room.quilt.position.x+=.261*E(183,187)
      cam(2.084,1.358,-.836,5.295-1.566*E(179,190),-.38,.249)
    }else if(t<210.4){
      const approach=go(191.56,199.2,-1.011,3.76,.232,-1.586)
      const enter=go(208.6,210.4,.232,-1.586,0,-2.727)
      yard.door.rotation.y=-1.46*E(208.52,209.63)
      kid({...t<208.6?approach:enter,yaw:2.957,blooms:5,nod:-.147,hands:[[-.243,1.261,.495+.083*sin(7*t)],null],reach:during(199.1,204.1)})
      cam(0,1.192,-1.03,10.216-4.981*E(192,200),-.397-.306*E(194,207))
    }else if(t<249.6){
      const enter=go(210.4,216,-1.752,1.222,.495,.267)
      const fear=E(239.1,241.3),back=go(241.53,244,.495,.267,-.319,.671)
      const ears=during(222,228),eyes=during(228,234),nose=during(234,239)
      kid({...t<241.53?enter:back,yaw:1.748-.541*fear,look:-.117,tilt:.151*ears-.114*eyes,nod:-.113,
        shock:!!fear,bag:!fear,blooms:fear?0:5,hands:[[-.211,1.336,.394],[.297,1.356,.343]],reach:Math.max(fear,ears*.7,eyes*.7,nose*.7)})
      wolfAt({x:2.492-.302*fear,y:.729,z:-.879+.231*fear,yaw:-.739,cap:true,look:-.141,perk:ears*(.31+.648*sin(6*t)),wide:eyes+fear,
        nod:.165-.236*fear+.09*sin(t*3),rise:-.246+.42*fear,roar:fear*(.816+.145*sin(t*7))})
      room.quilt.position.x-=.711*fear
      if(t<221.87)cam(enter.x+.976,1.265,-.26,6.565-1.186*E(213,221),-.26,.146)
      else if(t<242.8)cam(1.952,1.877-.157*nose,-.381,4.156-.954*E(222,238)+.331*fear,-.516+.185*E(222,238),.115)
      else cam(.472,1.237,.233,5.038+.865*E(243,248),-.148)
    }else if(t<282.33){
      const chase=go(251.2,256.47,-.319,.671,-2.461,.126)
      const hide=go(257.47,259.59,-2.461,.126,-2.421,-1.511)
      const retreat=go(253.2,262.36,1.317,.352,-1.019,.191)
      const open=during(255,261,1.66),peek=during(263.7,274,1)
      closet(Math.max(open,.523*peek))
      if(t<261||peek)kid({...t<257.47?chase:hide,yaw:mix(-1.61,0,E(257.52,259.99)),y:.183*E(257,259),bag:false,
        shock:true,hands:[[-.295,1.252,.361],[.285,1.273,.334]],reach:.93,tilt:.172*peek})
      const jump=E(249.6,252.778)
      wolfAt({...retreat,x:mix(2.191,retreat.x,jump),z:mix(-.646,retreat.z,jump),y:.732*(1-jump)+.743*sin(jump*pi),yaw:-1.218+1.087*E(263,276),
        cap:t<253,nod:.307+.245*sin(t*5)*during(261,266),sleep:E(273,277),look:.216*sin(t*2)})
      if(t<265)cam(.177-1.671*E(251,258),1.217,.058,7.852-1.307*E(252,261),.067,.152)
      else if(t<273.68)cam(-2.433,1.641,-1.055,3.453-.761*peek,.006)
      else cam(-1.02,.821,.312,4.131+.446*E(274,281),-.61,.23)
    }else if(t<289){
      const passing=go(282.33,286.38,-4.882,1.653,-1.244,-.694,1.44)
      adult(man,{...passing,yaw:2.21+.743*E(285,287),tilt:.191*E(285,287)})
      cam(passing.x+.454,1.431,passing.z,7.115,.51)
    }else if(t<340.77){
      const arrive=go(289,296,3.747,1.152,.504,.439,1.44)
      const tickle=during(301.684,308.846,.87)
      const hiccup=during(308.386,317)*Math.abs(sin(t*5.16))
      const emerge=E(311.18,314.27)
      const flee=go(318.447,324.524,-1.019,.191,-.191,-3.38)
      const hug=E(333,336.2)
      adult(man,{...arrive,x:arrive.x+1.104*E(312,315),yaw:-1.13,nod:.268,lean:.26*tickle,tilt:.19*during(296,300),
        hands:[null,tickle?[.179,.586+.115*sin(t*19),.477]:[.166,1.296,.378]],reach:Math.max(tickle,during(296,300),during(316,322))})
      if(t<324.094)wolfAt({...flee,yaw:-.129-2.819*E(317.41,319.2),sleep:1-E(307.43,309.8),y:.426*hiccup+1.628*sin(pi*E(321.3,325.69)),
        roar:.86*during(310,315),wide:hiccup,tilt:.25*hiccup})
      if(emerge)adult(gran,{x:-.991+.916*emerge-1.093*hug,y:1.072*sin(emerge*pi),z:1.167-.667*emerge,yaw:-.023-.703*hug,shock:t<316.24,
        nod:.164*hug,shut:hug>.94,hands:[[-.291,1.012,.418],[.314,.957,.406]],worldHands:hug?[[-1.926,1.01,.778],[-1.879,1.009,.201]]:null,reach:Math.max(hug,during(312,316))})
      const reveal=during(326.41,335,1.43)
      closet(reveal)
      if(t>=326.6){
        const run=go(327.72,335.931,-2.418,-1.521,-1.938,.494)
        kid({...run,y:.183*E(329,327.89),bag:false,yaw:.189+.891*E(330,335),shut:hug>.92,nod:-.142,look:.177,
          hands:[[-.16,1.202,.423],[.263,1.204,.39]],worldHands:hug?[[-1.376,1.034,.834],[-1.344,1.074,.247]]:null,reach:hug})
      }
      if(t<301.82)cam(arrive.x*.53-.289,1.188,.44,7.357-1.38*E(289,300),.237,.152)
      else if(t<311.2)cam(-.493,1.304+.435*hiccup,.501,5.783+1.186*hiccup,.136,.24)
      else if(t<326.48)cam(.038,1.357,.361,7.53+.54*sin(t*.8),-.146)
      else cam(-1.272,1.244,-.166,6.07-1.27*hug,.181)
    }else if(t<387.48){
      const vow=during(381.843,387.48,.954),sad=during(366.723,373.681)
      adult(gran,{x:-1.217,z:-.624,yaw:.64,nod:.133,tilt:.113,hands:[null,[.267,.994,.461]],reach:Math.max(vow,during(353,356)),worldHands:vow?[null,[-.739,1.318,-.113]]:null,pinky:vow>.5?1:-1})
      kid({x:-.081,z:-.657,bag:false,yaw:-.523,look:-.316,nod:.416*sad-.09+.096*sin(t*5)*during(373,381),sad:sad>.33,
        hands:[[-.261,1.173,.436],[.299,1.093,.382]],reach:Math.max(vow,during(356,359),during(374,380)),worldHands:vow?[[-.632,1.319,-.113],null]:null,pinky:vow>.5?0:-1})
      adult(man,{x:1.384,z:-.388,yaw:-.667,nod:.247,tilt:-.109,hands:[[-.193,.919,.49],null],reach:during(358,361)})
      steam.forEach((m,i)=>{m.visible=true;m.position.set(.363+.046*sin(4*t+i),1.516+((t*.22+i*.139)%.412),-.007)})
      if(t<366.74)cam(.043,1.533,0,6.635-.48*E(341,360),.246*sin(t*.231),.197)
      else cam(-.633,1.624,-.314,4.291-.289*vow,-.31+.49*E(367,386),.089)
    }else{
      cam(0,1.778,-1.096,7.955+4.372*E(387.48,392.78),.244*E(387.48,392.78),.118)
      butterfly.at(t,-1.26+sin(t),1.18+.352*cos(3*t),1.7)
    }
    renderer.render(scene,camera)
  }
  return {render,scene,camera,resize(ratio){camera.aspect=ratio;camera.updateProjectionMatrix()}}
}
