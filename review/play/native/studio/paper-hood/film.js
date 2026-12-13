import {T,V,pi,tau,sin,cos,mix,ease,red,ruby,cream,gold,dark,wood,leaf,ink,rose,blue,group,put,cut,soft,oval,rect,petal,paint,seed,slotted,fold,boxFold,rise} from './stock.js?v=folio4'
import {person,wolf,food,flower,hamper} from './cast.js?v=folio4'
import {outdoors,interior} from './sets.js?v=folio4'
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
  const brush=group(squirrel,-.049,.198,-.063)
  cut(brush,soft([[.046,-.018],[-.242,-.19],[-.53,-.01],[-.666,.353],[-.577,.719],[-.382,.817],[-.119,.646],[-.353,.481],[-.151,.185]],1),
    '#a64c24',(o,a,r,l)=>{
      a('#da7631',soft([[-.203,-.022],[-.517,.087],[-.611,.434],[-.511,.647],[-.246,.658],[-.478,.444],[-.378,.223]]))
      l('#ffcb74',.026,[-.317,.162],[-.47,.311],[-.498,.517])
    })
  cut(squirrel,soft([[-.23,.022],[-.235,.279],[.014,.448],[.016,.723],[.144,.613],[.261,.62],[.406,.454],[.208,.354],[.198,.063],[.311,0],[-.249,0]],1),
    '#ad5323',(o,a,r,l)=>{o('#ee8e40',-.092,.152,.139,.14);o(cream,.146,.237,.109,.148)
      o(dark,.197,.513,.039);o(cream,.202,.528,.012);o(ink,.357,.458,.04)})
  cut(squirrel,oval(.264,.222,.093,.107),wood,(o)=>o('#d88839',.256,.202,.077,.07),0,0,.037)
  cut(squirrel,oval(.159,.242,.101,.049),'#da7631',null,0,0,.071).rotation.z=-.141
  return {bird,squirrel,wing,brush}
}
export function makeFilm(H){
  const {scene,camera}=H
  scene.background.set('#fae8ae')
  const forest=outdoors(H,false),yard=outdoors(H,true),home=interior(H,true),room=interior(H,false)
  const girl=person(H,'hood'),mama=person(H,'mama'),gran=person(H,'granny'),man=person(H,'hunter'),w=wolf(H)
  const gift=hamper(H,scene),items=[0,1,2].map(i=>food(scene,i))
  const butterfly=flutter(scene),{bird,squirrel,wing,brush}=critters(scene)
  const stems=[[-.052,1.084],[.109,1.115],[.252,1.078]]
  const blooms=[red,gold,blue].map((c,i)=>flower(scene,stems[i][0],0,stems[i][1],.557+.123*(i%2),c))
  // A new tableau may reset the entire cast. Inside it, even camera
  // cuts must preserve the continuity of the puppets' movement.
  const tableaux=[64.24,115.32,148.38,162.4,178.2,191.56,210.4,249.6,282.33,289,340.77,387.48]
  // The tail is all that peeks from behind the first tree.
  const tipOnly=w.tail.clone()
  scene.add(tipOnly)
  const feather=group(man.limbs[1].hand)
  cut(feather,soft([[-.014,0],[.017,0],[.019,.144],[.117,.337],[0,.71],[-.121,.34],[-.015,.142]]),red,(o,a,r)=>r(cream,-.012,0,.024,.639))
  feather.rotation.x=1.221
  const steam=[0,1,2].map(i=>cut(scene,oval(0,0,.023,.067),cream))
  const actors=[girl,mama,gran,man,w],sets=[forest,yard,home,room]
  let framing=1, lens, exterior=false
  function cameraAt(x,y,z,d,yaw=0,pitch=.11){
    pitch+=(exterior?.271:.151)+.108*ease(d,5,11)
    const dist=1.134*d*Math.max(1,1.395/camera.aspect)*framing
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
    tipOnly.visible=false
    gift.bouquet.visible=false
    gift.b.rotation.set(0,0,0)
    const stage=cover?yard:t<64.24?home:t<162.4?forest:t<178.2?yard:t<191.56?room:t<210.4?yard:t<282.33?room:t<289?yard:t<387.48?room:yard
    sets.forEach(s=>s.p.visible=s===stage)
    const outside=stage===forest||stage===yard
    stage.update?.(t,cover)
    exterior=outside
    const E=(a,b)=>ease(t,a,b), during=(a,b,r=.42)=>E(a,a+r)*E(b,b-r)
    const tension=cover?0:during(236,280,2)
    lens.post.o.focusBand=cover?.55:travel?.454:.556
    lens.lights.key.intensity=3.06-.479*tension
    lens.post.o.hazeAmount=outside?.236:.038
    lens.lights.key.shadow.normalBias=.009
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
        wave:[0,.25*sin(5*t)],hands:[null,[.593,1.312+.058*sin(5*t),.274+.052*sin(3*t)]]})
      wolfAt({x:narrow?1.31:1.702,z:.718,yaw:-1.135,profile:-.282,look:-.106,tilt:-.047,size:narrow?.619:.723})
      butterfly.at(t,-.19+.26*sin(t),2.031+.131*cos(t*2),1.46)
      cam(narrow?.023:.183,1.22,.832,narrow?4.924:5.71,-.031,.053)
    }else if(t<64.24){
      const offer=E(4.1,8.4),hat=E(24,26.6),spin=E(27.1,29.7)
      const promise=during(52.7,56.97)
      const leaving=go(57.3,63.9,.72,0,5.71,4.72)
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
      // Turn to the stool, reach for one piece at a time, then release
      // into the open basket. All positions are sampled from the same clock.
      const prep=t<20?go(15.49,17.29,.72,0,1.307,0):go(22.53,24.03,1.307,0,.72,0)
      const load=during(15.56,24.1,1.67)
      const slots=[[1.794,.831,.341],[1.978,.852,.121],[2.018,.843,.355]]
      const lifted=[17.78,19.52,21.26],done=[18.83,20.57,22.31]
      const which=done.filter(a=>a<=t).length
      const index=Math.min(which,2),grab=lifted[index],land=done[index]
      const supply=V(...slots[index]),start=V(1.333,.915,.349)
      const pickup=E(grab-.69,grab),swing=E(grab,land-.23)
      const goal=start.clone().lerp(supply,pickup).lerp(start,swing)
      goal.y+=.184*(sin(pi*pickup)+sin(pi*swing))
      const packing=during(16.92,22.88,.568)
      const nest=V(...handover).lerp(V(prep.x-.147,1.023,.412),load)
      const waiting=receiving?[.188,1,.478]:null
      const facing=q=>mix(-.76+.563*ease(q,17,18)+tau*spin-.619*E(38,41)
        +.5*ease(q,15.56,17.23)*ease(q,24.1,22.43),leaving.yaw+tau,E(56.54,57.3))
      kid({...turning(t<25?prep:leaving,facing),pivot:during(27.1,29.7,.68),
        look:t<24?-.116+.44*load*(pickup-swing):t<32?.076:-.231*E(57,56),cap:hat>.181,capLift:hat>.181?.293*(1-hat):0,bag:t>=8.36,
        count:which,nod:-.138+.42*during(17,23.65)+.195*nod,
        tilt:.088*during(10,15),hands:[null,waiting],
        gestures:[null,t>=grab&&t<land-.23?'hold':null],
        worldHands:linkHands?[kidPoint,null]:t<24?[nest.toArray(),packing?goal.toArray():null]:null,
        weights:[Math.max(receiving,promise,during(8.4,23.8)),Math.max(packing,receiving)],pinky:promise>.5?0:-1})
      adult(mama,{...fitting,gestures:[null,t<9.91?'hold':t>41&&t<50?'point':null],wave:[0,.19*sin(t*4)],yaw:.753,look:.101,nod:.236+.081*sin(3*t),lean:.045+.073*tip,
        hands:[tip?[-.17,1.31,.491]:null,t<10?handoff:[.441,1.282,.284]],
        worldHands:linkHands?[null,maPoint]:t<10?[null,handle]:tip?[null,[.251,1.827+.145*(1-hat),.167]]:null,
        reach:Math.max(during(2,9.97),during(12,16.61),tip,promise,during(42,49.41),during(57,64)) ,pinky:promise>.5?1:-1})
      if(t<8.36){
        gift.b.visible=true;gift.goods.forEach(g=>g.visible=false)
        const start=mama.limbs[1].hand.getWorldPosition(V()),end=girl.limbs[0].hand.getWorldPosition(V())
        gift.b.position.copy(start.lerp(end,E(7.63,8.36)));gift.b.rotation.y=-.514*offer
      }
      items.forEach((item,i)=>{
        if(i<which)return
        item.visible=true
        item.position.set(...slots[i])
        if(t>=lifted[i]){
          const release=E(done[i]-.23,done[i])
          item.position.copy(girl.limbs[1].hand.getWorldPosition(V()))
          item.position.y-=i===1?.097:.044
          item.position.z-=.041
          item.position.lerp(girl.basket.goods[i].getWorldPosition(V()),release*release)
        }else if(i===1)item.position.y=.73
      })
      if(t<17.34)cam(.326,1.276,.061,6.26,.038)
      else if(t<23.82)cam(.537,1.325,.27,5.54,-.079,.232)
      else if(t<52.82)cam(.317,1.294,0,5.81,.058)
      else if(t<56.98)cam(.039,1.36,.25,5.17,.013,.173)
      else cam(leaving.x*.923,1.371,leaving.z,6.11,-.237)
    }else if(t<115.32){
      const stroll=go(64.24,80.61,-10.63,.139,.015,.116)
      const greet=E(88,90)
      kid({...turning(stroll,q=>1.564-.758*ease(q,80,83)+.188*ease(q,88,90)),look:-.3+.372*greet,
        nod:-.23*during(71.5,76.2)+.224*during(103,107)+.173*during(108,113)*sin(t*6),
        tilt:.179*during(81,88),shock:t>82&&t<88.9,hands:[null,[.319+.047*sin(t*4),1.221,.431]],reach:Math.max(during(73,76),during(94,97),during(108,112))})
      const creep=go(83.84,90.14,5.077,-1.513,2.182,.019)
      if(t>77.78&&t<83.84){
        tipOnly.visible=true
        tipOnly.position.set(3.792+.927*E(82.93,83.84),.61,-1.515)
        tipOnly.rotation.set(.062*sin(t*4),0,.229+.147*sin(t*3.86))
      }
      if(t>=83.84)wolfAt({...creep,facing:-1,profile:mix(creep.heading+pi/2,-.115,E(90.14,91.65)),tail:.284,look:-.242,tilt:.083*sin(t),nod:-.103+.34*during(102.6,107),
        lick:during(99.08,99.67,.26)+.91*during(99.76,100.46,.307),wide:during(98,102)})
      if(t>70&&t<79){
        bird.visible=squirrel.visible=true
        bird.position.set(-4.867+1.173*(t-71),2.449+.144*sin(t*4),-.273);wing.rotation.z=1.024*sin(t*27)
        const hop=E(72.4,73.1)+E(73.28,74.06)+E(76.11,76.88)
        squirrel.position.set(-2.671+.461*hop,.196*Math.abs(sin(pi*hop)),-.644)
        squirrel.rotation.set(0,-.178,.056*sin(t*2.1)-.117*sin(tau*hop))
        brush.rotation.z=.117*sin(3*t)+.191*sin(pi*hop-.39)
      }
      if(t<77.73)cam(stroll.x+.66,1.203,.049,5.45,.468,.092)
      else if(t<93.38)cam(stroll.x+1.325,1.113,-.398,6.27,.134,.11)
      else if(t<98.1)cam(.147,1.413,.169,3.497,.388,.062)
      else if(t<103.5)cam(1.542,1.296,.281,2.872,-.476,.042)
      else cam(.953,1.145,.203,4.88,.059)
    }else if(t<148.38){
      const roam=go(116.7,122.4,-2.856,-.537,-.298,.848)
      const times=[130.4,132.26,133.84]
      const count=times.filter(a=>a<t).length
      const next=times.findIndex(a=>t<a+.64)
      const pick=Math.max(...times.map(a=>during(a-.919,a+.64,.577)))
      const admire=during(139.5,146.9)
      kid({...turning(roam,q=>roam.yaw-.793*ease(q,120,123)),down:.231*pick,lean:.253*pick,nod:.277-.451*during(134,139)+.152*pick,
        hands:[null,[.391,1.031,.39]],worldHands:pick?[null,[stems[next][0],.477,stems[next][1]]]:null,
        reach:Math.max(pick,admire),blooms:count,tilt:.136*admire})
      blooms.forEach((b,i)=>{
        b.visible=t<times[i]+.34
        if(!b.visible)return
        if(i<count)girl.flowers.children[i].visible=false
        const u=E(times[i],times[i]+.34)
        const goal=girl.flowers.children[i]
        b.position.set(stems[i][0],0,stems[i][1]).lerp(goal.getWorldPosition(V()),u)
        b.quaternion.identity().slerp(goal.getWorldQuaternion(new T.Quaternion()),u)
      })
      if(t<123)wolfAt({x:2.098,z:-1.4,yaw:-.918,profile:-.24,look:-.164})
      if(t>133)butterfly.at(t,.882+.423*sin(t*1.45),1.989+.377*cos(t*1.91),1.144+.462*sin(t*2))
      if(t<122.6)cam(roam.x+.476,1.086,roam.z,5.312,.206)
      else if(t<128.68)cam(.165,.433,1.225,2.32,.104,.263)
      else cam(-.185,1.059,1.021,4.362,.114,.034)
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
      kid({...t<208.6?approach:enter,yaw:2.957,packed:true,nod:-.147,gestures:[null,'hold'],hands:[null,[.239,1.195,.483+.077*sin(7*t)]],reach:during(199.1,204.1)})
      if(t<196)cam(-.311,1.108,.475,10.879,-.227,.05)
      else cam(0,1.192,-1.03,6.447,-.426,.08)
    }else if(t<249.6){
      const enter=go(210.4,216,-1.752,1.222,.495,.267)
      const fear=E(239.1,241.3),back=go(241.53,244,.495,.267,-.319,.671)
      const ears=during(222,228),eyes=during(228,234),nose=during(234,239)
      kid({...t<241.53?enter:back,yaw:1.748-.541*fear,look:-.117,tilt:.151*ears-.114*eyes,nod:-.113,
        shock:!!fear,grips:[1-fear,0],bag:t<239.84,packed:true,hands:[[-.387,1.235,.352],[.42,1.216,.303]],
        weights:[fear,Math.max(fear,ears*.7,eyes*.7,nose*.7)]})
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
        shock:true,hands:[[-.387,1.235,.352],[.42,1.216,.303]],reach:.93,tilt:.172*peek})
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
      adult(man,{...(t<312?arrive:stepBack),gestures:[null,t>300&&t<318.7?"hold":null],yaw:-1.13,nod:.268,lean:.26*tickle,tilt:.19*during(296,300),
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
      if(t<301.82)cam(.72,1.319,.44,7.47,.237,.152)
      else if(t<311.2)cam(-.293,1.295,.501,6.552,.136,.158)
      else if(t<317.43)cam(.038,1.608,.361,7.91,-.146)
      else if(t<321.68)cam(-.364,1.386,-1.766,6.064,-.702,.061)
      else if(t<326.48)cam(.038,1.357,.361,7.53,-.146)
      else cam(-.447,1.436,-.166,6.773,.134)
    }else if(t<387.48){
      const vow=during(381.843,387.48,.954),sad=during(366.723,373.681)
      adult(gran,{x:-1.217,z:-.624,yaw:.64,nod:.133,tilt:.113,hands:[null,[.267,.994,.461]],reach:Math.max(vow,during(353,356)),worldHands:vow?[null,[-.739,1.318,-.216]]:null,pinky:vow>.5?1:-1})
      kid({x:-.081,z:-.657,bag:false,yaw:-.523,look:-.316,nod:.416*sad-.09+.096*sin(t*5)*during(373,381),sad:sad>.33,
        hands:[[-.261,1.173,.436],[.299,1.093,.382]],reach:Math.max(vow,during(356,359),during(374,380)),worldHands:vow?[[-.632,1.319,-.216],null]:null,pinky:vow>.5?0:-1})
      adult(man,{x:1.384,z:-.388,yaw:-.667,nod:.247,tilt:-.109,hands:[[-.193,.919,.49],null],reach:during(358,361)})
      if(t>=366.74)man.root.visible=false
      steam.forEach((m,i)=>{m.visible=true;m.position.set(.363+.046*sin(4*t+i),1.516+((t*.22+i*.139)%.412),-.007)})
      if(t<366.74)cam(.043,1.564,0,6.78,.076,.197)
      else cam(-.598,1.58,-.314,4.355,-.054,.08)
    }else{
      cam(0,1.741,-1.87,9.53,.071,.118)
      butterfly.at(t,-1.26+sin(t),1.18+.352*cos(3*t),1.7)
    }
    // The startled child lets go. Keep the same basket on the floor
    // until the family sets the table, even if playback seeks backward.
    if(!cover&&t>=239.84&&t<340.77&&stage===room){
      const fall=Math.min(1,(t-239.84)/.386)
      const released=girl.basket.b
      gift.b.visible=gift.bouquet.visible=true
      gift.goods.forEach(g=>g.visible=true)
      gift.b.position.set(2.344,.573,.231)
      gift.b.rotation.set(0,-.455,.008)
      if(fall<1){
        gift.b.position.lerp(released.getWorldPosition(V()),1-fall*fall)
        gift.b.quaternion.slerp(released.getWorldQuaternion(new T.Quaternion()),1-fall)
      }
    }
    return tableaux.find(end=>t<end)??Infinity
  }
  return {render,actors,props:{gift,items,blooms}}
}
