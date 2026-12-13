import {T,V,pi,tau,sin,cos,mix,ease,red,ruby,cream,gold,dark,wood,leaf,ink,rose,blue,group,put,cut,soft,oval,rect,petal,paint,seed,slotted,fold,boxFold,rise} from './stock.js?v=linen3'
import {person,wolf,food,flower,hamper} from './cast.js?v=linen3'
import {outdoors,interior} from './sets.js?v=linen3'
// Ease only the short acceleration and braking intervals, so a long walk keeps its cadence.
function journey(t,a,b,x,z,X,Z,scale=1){
  const v=Math.min(1,Math.max(0,(t-a)/(b-a))),e=Math.min(.26,.48/(b-a))
  const u=(v<e?v*v/(2*e):v>1-e?1-e-(1-v)**2/(2*e):v-e/2)/(1-e)
  const heading=Math.atan2(X-x,Z-z),distance=Math.hypot(X-x,Z-z)/scale
  // Inverse of the distance curve, used to sample a turn at footfall.
  function timeAt(d){
    const p=Math.max(0,Math.min(1,d/distance))*(1-e)
    const phase=p<e/2?Math.sqrt(2*e*p):p>1-1.5*e?1-Math.sqrt(2*e*(1-e-p)):p+e/2
    return mix(a,b,phase)
  }
  return {heading,distance,x:mix(x,X,u),z:mix(z,Z,u),yaw:heading,dist:distance*u,
    walk:ease(v,0,e)*ease(v,1,1-e),timeAt}
}

function flutter(scene){
  const p=group(scene)
  const wings=[-1,1].map(s=>{
    const w=group(p)
    cut(w,soft([[0,-.069],[.11,-.132],[.17,-.046],[.119,0],[.241,.173],[.144,.194],[0,.082]]),gold,(o)=>{
      o('#e87526',.131,.102,.064,.055);o(cream,.101,-.048,.033)
    }).scale.x=s
    return w
  })
  return {p,at(t,x,y,z){
    p.visible=true;p.position.set(x,y,z)
    p.rotation.z=.416*sin(4*t)
    wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*1.1*sin(t*24))
  }}
}
function critters(scene){
  const bird=group(scene),squirrel=group(scene)
  cut(bird,soft([[-.25,.134],[0,.117],[.132,.257],[.184,.14],[.323,.091],[.194,.034],[.151,-.093],[-.068,-.149]]),blue,(o,a,r)=>{o(gold,.071,-.031,.131,.084);o(dark,.149,.119,.021);r(gold,.208,0,.18,.178)})
  const wing=cut(bird,oval(-.103,.009,.164,.069),leaf,(o)=>o(blue,-.106,.037,.12,.032),0,0,.039)
  cut(squirrel,soft([[0,0],[-.377,.141],[-.527,.515],[-.298,.954],[-.17,.751],[-.057,.347],[.053,.631],[.091,.719],[.192,.557],[.341,.518],[.171,.359],[.274,.005]],1),wood,(o,a)=>{
    o('#bf612c',-.269,.447,.155,.304);o(cream,.115,.248,.096,.146);o(dark,.161,.516,.031);o(ink,.279,.461,.031)
  })
  return {bird,squirrel,wing}
}
export function makeFilm(H){
  const {scene,camera}=H
  const forest=outdoors(H,false),yard=outdoors(H,true),home=interior(H,true),room=interior(H,false)
  const girl=person(H,'hood'),mama=person(H,'mama'),gran=person(H,'granny'),man=person(H,'hunter'),w=wolf(scene)
  const gift=hamper(scene),items=[0,1,2].map(i=>food(scene,i))
  const butterfly=flutter(scene),{bird,squirrel,wing}=critters(scene)
  const blooms=[red,gold,blue].map((c,i)=>flower(scene,.254+i*.222,0,1.317,.472+.066*i,c))
  // A new tableau may reset the entire cast. Inside it, even camera
  // cuts must preserve the continuity of the puppets' movement.
  const tableaux=[64.24,115.32,148.38,162.4,178.2,191.56,210.4,249.6,282.33,289,340.77,387.48]
  const feather=group(man.limbs[1].hand)
  cut(feather,soft([[-.014,0],[.017,0],[.019,.144],[.117,.337],[0,.71],[-.121,.34],[-.015,.142]]),red,(o,a,r)=>r(cream,-.012,0,.024,.639))
  feather.rotation.x=1.221
  const steam=[0,1,2].map(i=>cut(scene,oval(0,0,.023,.067),cream))
  const actors=[girl,mama,gran,man,w],sets=[forest,yard,home,room]
  let framing=1, lens, exterior=false
  function cameraAt(x,y,z,d,yaw=0,pitch=.11){
    pitch+=(exterior?.355:.151)+.108*ease(d,5,11)
    const dist=1.134*d*Math.max(1,1.47/camera.aspect)*framing
    camera.position.set(x+dist*sin(yaw)*cos(pitch),y+dist*sin(pitch),z+dist*cos(yaw)*cos(pitch))
    camera.lookAt(x,y,z)
    lens.target.set(x,y,z);lens.setFocus(x,y,z)
    lens.fitShadow(lens.lights,lens.target)
  }
  function render(t,sp,posterTime,ctx){
    lens=ctx;camera.near=.13;camera.far=92;camera.fov=28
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
    stage.update?.(t,cover)
    exterior=outside
    const E=(a,b)=>ease(t,a,b), during=(a,b,r=.42)=>E(a,a+r)*E(b,b-r)
    const tension=cover?0:during(236,280,2)
    lens.post.o.focusBand=cover?.55:travel?.454:.556
    lens.lights.key.intensity=3.06-.479*tension
    const kid=o=>girl.pose(t,{bag:true,...o},sp),wolfAt=o=>w.pose(t,o,sp)
    const adult=(a,o)=>a.pose(t,o,sp)
    const go=(...args)=>journey(t,...args)
    const turning=(path,angle)=>({...path,yaw:angle(t),facingAt:d=>angle(path.timeAt(d))})
    const cam=cameraAt
    const closet=u=>room.doors.forEach((door,i)=>door.rotation.y=(i?1:-1)*u*1.493)
    const windowShot=t>=317.43&&t<321.68
    room.doors[0].parent.visible=!windowShot
    const openWindow=during(317.2,327.55,.879)
    room.panes.forEach((pane,i)=>pane.rotation.y=(i?1:-1)*-1.541*openWindow)
    closet(0);room.table.visible=!cover&&t>=340.77;home.table.visible=false
    room.quilt.userData.frame.visible=room.quilt.visible=!room.table.visible
    room.quilt.position.set(2.069,.736,-.922)
    room.quilt.rotation.z=0
    room.quilt.visible=!cover&&t>=178.2&&t<249.6
    yard.door.rotation.y=0
    feather.visible=t>300&&t<318.7
    if(cover){
      const narrow=camera.aspect<1.25
      kid({x:narrow?-.863:-1.06,z:1.21,yaw:.37,look:.093*sin(t),nod:-.053,tilt:-.063,
        hands:[null,[.593,1.312+.058*sin(5*t),.274+.052*sin(3*t)]]})
      wolfAt({x:narrow?1.31:1.702,z:.718,yaw:-1.135,profile:-.282,look:-.106,tilt:-.047,size:narrow?.619:.723})
      butterfly.at(t,-.19+.26*sin(t),2.031+.131*cos(t*2),1.46)
      cam(narrow?.023:.183,1.22,.832,narrow?4.924:5.71,-.031,.053)
    }else if(t<64.24){
      const offer=E(4.1,8.4),pack=E(17,18),hat=E(24,26.6),spin=E(27.1,29.7)
      const promise=during(52.7,56.97)
      const leaving=go(57.3,63.9,.72,0,5.71,1.36)
      const receiving=during(6.52,10.5,1.32)
      const handle=[mix(-.29,.094,offer),mix(1.295,1.078,offer),.352]
      const hold=E(8.36,10.5)
      const handover=handle.map((p,i)=>mix(p,[.376,.937,.447][i],hold))
      const handoff=[.232,.948,.464]
      const linkHands=promise>0
      const maPoint=[-.021,1.221,.362],kidPoint=[.091,1.228,.362]
      const tip=during(24.1,27,.69)
      const fitting=t<25.67?go(23.86,24.81,-.775,-.091,-.352,-.372,1.33)
        :go(26.31,27.26,-.352,-.372,-.775,-.091,1.33)
      const nod=during(50.1,52.51)*sin((t-50.1)*7)
      const pick=[18.8,20.6,22.3].map(a=>during(a-1.02,a+.56))
      const girlHand=receiving?[.188,1,.478]:[.148,.951,.465]
      kid({...leaving,pivot:during(27.1,29.7,.68),yaw:mix(-.76+.563*pack+tau*spin-.619*E(38,41),leaving.yaw+tau,E(56.54,57.3)),
        look:t<23?-.116:t<32?.076:-.231*E(57,56),cap:hat>.181,capLift:hat>.181?.293*(1-hat):0,bag:t>=8.36,
        count:[18.8,20.6,22.3].filter(a=>a<t).length,nod:-.138+.42*during(17,23.65)+.195*nod,
        tilt:.088*during(10,15),hands:[null,girlHand],
        worldHands:linkHands?[kidPoint,null]:t<24?[handover,null]:null,
        weights:[Math.max(receiving,promise,during(8.4,23.8)),Math.max(...pick,receiving)],pinky:promise>.5?0:-1})
      adult(mama,{...fitting,yaw:.753,look:.101,nod:.236+.081*sin(3*t),lean:.045+.073*tip,
        hands:[tip?[-.17,1.31,.491]:null,t<10?handoff:[.441,1.282,.284]],
        worldHands:linkHands?[null,maPoint]:t<10?[null,handle]:tip?[null,[.251,1.827+.145*(1-hat),.167]]:null,
        reach:Math.max(during(2,9.97),during(12,16.61),tip,promise,during(42,49.41),during(57,64)) ,pinky:promise>.5?1:-1})
      if(t<8.36){
        gift.b.visible=true;gift.goods.forEach(g=>g.visible=false)
        const start=mama.limbs[1].hand.getWorldPosition(V()),end=girl.limbs[0].hand.getWorldPosition(V())
        gift.b.position.copy(start.lerp(end,E(7.63,8.36)));gift.b.rotation.y=-.514*offer
      }
      items.forEach((item,i)=>{
        if(!pick[i]||t>=[18.8,20.6,22.3][i])return
        item.visible=true;const frac=E([17.83,19.63,21.33][i],[18.8,20.6,22.3][i])
        item.position.copy(girl.limbs[1].hand.getWorldPosition(V()).lerp(girl.basket.goods[i].getWorldPosition(V()),frac))
        item.position.y+=.292*sin(frac*pi)
      })
      if(t<17.34)cam(-.033,1.27,.061,6.13,.038)
      else if(t<23.82)cam(.53,1.091,.27,4.19,-.19,.293)
      else if(t<52.82)cam(.061,1.239,0,5.71,.098)
      else if(t<56.98)cam(.039,1.371,.25,4.85,.013,.173)
      else cam(leaving.x*.824,1.249,leaving.z,6.226,.14)
    }else if(t<115.32){
      const stroll=go(64.24,80.61,-10.63,.139,.015,.116)
      const greet=E(88,90)
      kid({...turning(stroll,q=>1.564-.758*ease(q,80,83)+.188*ease(q,88,90)),look:-.3+.372*greet,
        nod:-.23*during(71.5,76.2)+.224*during(103,107)+.173*during(108,113)*sin(t*6),
        tilt:.179*during(81,88),shock:t>82&&t<88.9,hands:[null,[.319+.047*sin(t*4),1.221,.431]],reach:Math.max(during(73,76),during(94,97),during(108,112))})
      const creep=go(83.84,90.14,4.173,-1.078,2.182,.019)
      if(t>77.8)wolfAt({...creep,facing:-1,profile:mix(creep.heading+pi/2,-.115,E(90.14,91.65)),tail:.284,look:-.242,tilt:.083*sin(t),nod:-.103+.34*during(102.6,107),
        lick:during(99.08,99.67,.26)+.91*during(99.76,100.46,.307),wide:during(98,102)})
      if(t>70&&t<79){
        bird.visible=squirrel.visible=true
        bird.position.set(-4.867+1.173*(t-71),2.449+.144*sin(t*4),-.273);wing.rotation.z=1.024*sin(t*27)
        squirrel.position.set(-1.618,.12*Math.abs(sin(5*t)),-.72);squirrel.rotation.y=-.345
      }
      if(t<77.73)cam(stroll.x+.66,1.203,.049,5.45,.468,.092)
      else if(t<93.38)cam(stroll.x+1.325,1.113,-.398,6.27,.134,.11)
      else if(t<98.1)cam(.147,1.461,.169,3.29,.454,.062)
      else if(t<103.5)cam(1.542,1.296,.281,2.872,-.476,.042)
      else cam(.953,1.145,.203,4.88,.059)
    }else if(t<148.38){
      const roam=go(116.7,122.4,-2.856,-.537,-.298,.848)
      const count=[130.4,132.26,133.84].filter(a=>a<t).length
      const pick=Math.max(...[130.4,132.26,133.84].map(a=>during(a-.919,a+.64,.577)))
      const admire=during(139.5,146.9)
      kid({...turning(roam,q=>roam.yaw-.793*ease(q,120,123)),down:.231*pick,lean:.253*pick,nod:.277-.451*during(134,139)+.152*pick,
        hands:[null,[.426,.72+.409*admire,.354]],reach:Math.max(pick,admire),blooms:count===3?5:count,tilt:.136*admire})
      blooms.forEach((b,i)=>b.visible=i>=count)
      if(t<123)wolfAt({x:2.098,z:-1.4,yaw:-.918,profile:-.24,look:-.164})
      if(t>133)butterfly.at(t,.882+.423*sin(t*1.45),1.989+.377*cos(t*1.91),1.144+.462*sin(t*2))
      if(t<122.6)cam(roam.x+.476,1.086,roam.z,5.312,.206)
      else if(t<128.68)cam(.46,.518,1.276,2.37,-.191,.235)
      else cam(-.013,1.077,1.013,4.91,.103,.124)
    }else if(t<162.4){
      const race=go(148.5,162.4,-11,.54,11,.54)
      wolfAt({...race,run:true,nod:-.136})
      if(t<154)kid({x:-7.17,z:-1.113,yaw:-.305,blooms:5,nod:.385})
      cam(race.x+.412,1.054,.377,5.469,.166,.055)
    }else if(t<178.2){
      const approach=go(162.4,166.85,-1.627,2.914,.13,-.854)
      const enter=go(170.4,172.94,.13,-.854,.373,-3.963)
      const knock=during(166.85,170.5)
      yard.door.rotation.y=-1.44*during(170.1,173.61,.603)
      if(t<172.52)wolfAt({...t<170.4?approach:enter,knock:knock*(.911+.124*sin(8*t)),look:.151,facing:1,profile:mix(approach.heading,enter.heading,E(169.45,170.4))-pi/2,nod:.034})
      if(t<165.85)cam(-.583,1.148,.126,9.316,.419,.068)
      else cam(-.016,1.149,-1.763,5.939,.39,.062)
    }else if(t<191.56){
      const settle=E(181,184.4)
      wolfAt({x:2.536,y:.746,z:-.936,profile:-.064,cap:true,bed:1,rest:settle,sleep:.96*E(184.3,186.2)})
      room.quilt.position.y-=.838*(1-settle)
      cam(2.069,1.55,-.836,5.12,-.122,.13)
    }else if(t<210.4){
      const approach=go(191.56,199.2,-1.011,3.76,.232,-1.586)
      const enter=go(208.6,210.4,.232,-1.586,0,-2.727)
      yard.door.rotation.y=-1.46*E(208.52,209.63)
      kid({...t<208.6?approach:enter,yaw:2.957,blooms:5,nod:-.147,hands:[[-.243,1.261,.495+.083*sin(7*t)],null],reach:during(199.1,204.1)})
      if(t<196)cam(-.311,1.108,.475,10.879,-.227,.05)
      else cam(0,1.192,-1.03,6.447,-.426,.08)
    }else if(t<249.6){
      const enter=go(210.4,216,-1.752,1.222,.495,.267)
      const fear=E(239.1,241.3),back=go(241.53,244,.495,.267,-.319,.671)
      const ears=during(222,228),eyes=during(228,234),nose=during(234,239)
      kid({...t<241.53?enter:back,yaw:1.748-.541*fear,look:-.117,tilt:.151*ears-.114*eyes,nod:-.113,
        shock:!!fear,grips:[1-fear,1-fear],bag:fear<.5,blooms:fear<.5?5:0,hands:[[-.211,1.336,.394],[.297,1.356,.343]],reach:Math.max(fear,ears*.7,eyes*.7,nose*.7)})
      const alert=E(214,219)
      wolfAt({x:2.536-.345*fear,y:.746,z:-.936+.29*fear,profile:mix(-.064,-.236,fear),bed:1-fear,
        rest:(1-.28*alert)*(1-fear),sleep:1-alert,cap:true,look:-.141,perk:ears*(.31+.648*sin(6*t)),wide:eyes+fear,
        nod:.165-.236*fear+.09*sin(t*3),rise:.124*alert+.061*fear,roar:fear*(.816+.145*sin(t*7))})
      room.quilt.position.y-=.835*fear
      if(t<221.87)cam(1.044,1.265,-.26,6.759,.103,.138)
      else if(t<242.8)cam(1.594,1.613,-.347,4.914,.093,.127)
      else cam(.716,1.237,.233,6.379,-.148)
    }else if(t<282.33){
      const chase=go(251.2,256.47,-.319,.671,-2.461,.126)
      const hide=go(257.47,259.59,-2.461,.126,-2.421,-1.511)
      const retreat=go(251.15,257.4,1.317,.352,-1.019,.191)
      const open=during(255,261,1.66),peek=during(263.7,274,1)
      closet(Math.max(open,.523*peek))
      if(t<261||peek)kid({...turning(t<257.47?chase:hide,q=>mix(-1.61,0,ease(q,257.52,259.99))),y:.183*E(257,259),bag:false,
        shock:true,hands:[[-.295,1.252,.361],[.285,1.273,.334]],reach:.93,tilt:.172*peek})
      const jump=E(249.6,251.04)
      wolfAt({...retreat,x:mix(2.191,retreat.x,jump),z:mix(-.646,retreat.z,jump),y:.732*(1-jump)+.743*sin(jump*pi),facing:-1,profile:mix(-.236,retreat.heading+pi/2,jump)+.233*E(260,263),
        cap:t<253,nod:.307+.245*sin(t*5)*during(261,266),sleep:E(273,277),look:.216*sin(t*2)})
      if(t<265)cam(.011,1.217,.058,7.852,-.147,.152)
      else if(t<273.68)cam(-2.433,1.641,-1.055,3.453,.006)
      else cam(-.996,.708,.312,4.612,-.089,.112)
    }else if(t<289){
      const passing=go(282.33,286.38,-4.882,1.653,-1.244,-.694,1.44)
      adult(man,{...turning(passing,q=>2.21+.743*ease(q,285,287)),tilt:.191*E(285,287)})
      cam(passing.x+.454,1.431,passing.z,7.115,.51)
    }else if(t<340.77){
      const arrive=go(289,296,3.747,1.152,.504,.439,1.44)
      const tickle=during(301.684,308.846,.87)
      const hiccup=during(308.386,317)*Math.abs(sin(t*5.16))
      const emerge=E(311.18,314.27)
      const flee=go(318.447,319.75,-1.019,.191,-.782,-.809)
      // Leave the last planted stride at takeoff. Keep the same heading
      // and carry the folded paws through the window in one arc.
      const flight=Math.min(1,Math.max(0,(t-319.75)/1.63))
      const air=4*flight*(1-flight)
      const landingX=flee.x+.237*flight*4.85
      const landingZ=flee.z-flight*4.85
      const hug=E(333.4,336.2)
      const stepBack=go(312,315,.504,.439,1.608,.439,1.44)
      const reunion=go(332.76,336.2,-.075,.5,-1.168,.5,1.202)
      adult(man,{...(t<312?arrive:stepBack),yaw:-1.13,nod:.268,lean:.26*tickle,tilt:.19*during(296,300),
        hands:[null,tickle?[.179,.785+.075*sin(t*19),.36]:[.166,1.296,.378]],reach:Math.max(tickle,during(296,300),during(316,322))})
      if(t<321.38)wolfAt({...flee,x:landingX,z:landingZ,air,run:true,facing:-1,profile:mix(.233+Math.atan2(.161,2.336),flee.heading-1.5*pi,E(316.72,318.447)),sleep:1-E(307.43,309.8),y:.426*hiccup+1.574*air,rest:Math.max(1-E(307.43,309.8),.652*air),
        roar:.86*during(310,315),wide:hiccup,tilt:.25*hiccup})
      if(emerge)adult(gran,{...turning(reunion,q=>-.023-.703*ease(q,333.4,336.2)),x:reunion.x-.916*(1-emerge),twist:-.752*hug,y:1.072*sin(emerge*pi),z:1.167-.667*emerge,shock:t<316.24,
        nod:.164*hug,shut:hug>.94,hands:[[-.291,1.012,.418],[.314,.957,.406]],worldHands:hug?[[-1.788,1.098,.216],[-1.563,1.114,.791]]:null,reach:Math.max(hug,during(312,316))})
      const reveal=during(326.41,335,1.43)
      closet(reveal)
      if(t>=326.6){
        const run=go(327.72,335.931,-2.418,-1.521,-1.938,.494)
        kid({...turning(run,q=>.189+.891*ease(q,330,335)),y:.183*E(329,327.89),bag:false,twist:.529*hug,shut:hug>.92,nod:-.142,look:.177,
          hands:[[-.16,1.202,.423],[.263,1.204,.39]],worldHands:hug?[[-1.533,1.034,.834],[-1.429,1.074,.247]]:null,reach:hug})
      }
      if(t<301.82)cam(.72,1.188,.44,7.47,.237,.152)
      else if(t<311.2)cam(-.493,1.134,.501,6.187,.136,.24)
      else if(t<317.43)cam(.038,1.357,.361,7.53,-.146)
      else if(t<321.68)cam(-.364,1.386,-1.766,6.064,-.702,.061)
      else if(t<326.48)cam(.038,1.357,.361,7.53,-.146)
      else cam(-1.272,1.244,-.166,5.77,.181)
    }else if(t<387.48){
      const vow=during(381.843,387.48,.954),sad=during(366.723,373.681)
      adult(gran,{x:-1.217,z:-.624,yaw:.64,nod:.133,tilt:.113,hands:[null,[.267,.994,.461]],reach:Math.max(vow,during(353,356)),worldHands:vow?[null,[-.739,1.318,-.216]]:null,pinky:vow>.5?1:-1})
      kid({x:-.081,z:-.657,bag:false,yaw:-.523,look:-.316,nod:.416*sad-.09+.096*sin(t*5)*during(373,381),sad:sad>.33,
        hands:[[-.261,1.173,.436],[.299,1.093,.382]],reach:Math.max(vow,during(356,359),during(374,380)),worldHands:vow?[[-.632,1.319,-.216],null]:null,pinky:vow>.5?0:-1})
      adult(man,{x:1.384,z:-.388,yaw:-.667,nod:.247,tilt:-.109,hands:[[-.193,.919,.49],null],reach:during(358,361)})
      steam.forEach((m,i)=>{m.visible=true;m.position.set(.363+.046*sin(4*t+i),1.516+((t*.22+i*.139)%.412),-.007)})
      if(t<366.74)cam(.043,1.533,0,6.51,.076,.197)
      else cam(-.633,1.624,-.314,4.21,-.081,.089)
    }else{
      cam(0,1.741,-1.87,9.53,.071,.118)
      butterfly.at(t,-1.26+sin(t),1.18+.352*cos(3*t),1.7)
    }
    return tableaux.find(end=>t<end)??Infinity
  }
  return {render,actors}
}
