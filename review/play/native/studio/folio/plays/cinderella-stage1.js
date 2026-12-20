import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales29'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales29'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales29'

import {squash,coach,transform,depart} from './carriage.js?v=tales29'
import {dressUp,shoe,kneel,fitShoe} from './slipper.js?v=tales29'

function parlor(s){
  const a=s.sight(.95,.588,-1.167)
  const flowers=s.use('roses',g=>{
    block(g,0,0,0,.119,.763,.189,wood)
    disk(g,0,.738,0,.331,.298,wood).rotation.x=-pi/2
    disk(g,0,.887,0,.163,.191,ivory)
    for(let i=-2;i<=2;i++){
      const m=group(g,0,1.026,0)
      m.rotation.z=i*.486
      trim(m,0,.161,0,.023,.349,fern)
      patch(m,0,.32,.065,petal(6,0,0,.154,.157,.151),i%2?red:rose)
      disk(m,0,.318,.091,.056,.057,gold)
    }
  })
  inFrame(flowers,a.x,floor,-1.228,.87)
}
function hearth(s){
  const {actor,beat,over,t}=s
  const c=actor('a',-1.671,.548,.47),m=actor('f',1.337,.183,-.674)
  const d=actor('d',3.511,.2,-.492),e=actor('e',2.197,.423,-.517)
  const p=s.sight(.216,.58,-1.166)
  flame(s,'hearth',p,.554)
  c.joy=beat(1)
  wave(c,1,over(1,.017,.822))
  for(const [i,o] of [d,e,m].entries()){
    const walk=over(2,.094*i,.651+.137*i)
    const shift=[.443,.408,.11][i]
    o.x+=shift
    go(o,o.x-shift,o.z,walk,o.yaw)
    if(i<2){
      o.joy=beat(6)
      const j=over(6,i*.311,.308+i*.412)
      point(o,-1,arc(j))
      o.nod+=.24*sin(8.3*t)*arc(j)
      bend(o,arc(j)*.752)
    }
  }
  go(m,.498,.668,over(3,.081,.731),-.687)
  m.angry=beat(4)
  point(m,-1,beat(4),-.166)
  c.sad=over(4,.117,.788)
  bend(c,beat(4,.626,.919))
  const work=over(5,.033,.558),mop=over(5,.552,.975)
  go(c,-2.413,.326,work,-.432)
  sweep(s,c,work,beat(5,.021,.517))
  const down=beat(5,.569,.941)
  kneel(c,down)
  bend(c,down,1.156)
  arm(c,1,.327+.192*sin(6*pi*mop),.629,.423,down,'hold')
  if(down>.012)s.after(()=>{
    const a=wrist(c,1)
    const rag=s.use('dusty rag',g=>{
      patch(g,0,0,0,soft([[-.349,.097],[-.121,.216],[.31,.157],[.262,-.133],[.079,-.166],[-.321,-.094]]),'#dfbf96').rotation.x=-1.343
    })
    inFrame(rag,a.x,floor+.064,a.z,down)
  })
  c.nod+=.307*beat(6)
  arm(c,-1,.144,1.318,.373,beat(7,.238,.814))
}
function invitation(s){
  parlor(s)
  const {actor,beat,over,t,progress}=s
  const a=actor('a',-5.467,.787,1.061),d=actor('d',-.419,.652,.129),e=actor('e',1.042,.188,-.574)
  const m=actor('f',3.139,.073,-.46)
  const arrive=over(1,.092,.915)
  both(d,.221,.963,.406,beat(2)+.732*arc(arrive),'hold')
  d.nod+=.316*beat(2);d.joy=over(2,.49,.82)
  bend(e,beat(2,.279,.748))
  go(e,.539,.539,over(2,.013,.418),-.519)
  go(e,1.59,.326,over(3,-.07,.48),-.49)
  for(const [j,o] of [d,e].entries()){
    jump(o,progress(3,.824,.096+.438*j),.333)
    jump(o,progress(3,.826,1.38+.41*j),.391)
    wave(o,j?1:-1,over(3,.331,.941))
  }
  const leave=over(4,-.098,.184)
  if(leave<1)s.after(()=>{
    const from=s.sight(.813,.465,-.697)
    const q=from.lerp(between(d),arrive)
    const letter=s.use('royal seal',g=>{
      patch(g,0,0,0,rect(.641,.414,0,-.211),ivory,(o,a,r,l)=>{
        l(wood,.012,[-.313,.181],[0,-.082],[.318,.185])
      })
      disk(g,0,-.063,.031,.079,.078,inks.wine)
      patch(g,0,-.079,.062,[[-.041,0],[-.047,.047],[0,.031],[.048,.049],[.04,0]],gold)
    })
    inFrame(letter,q.x,q.y+arc(arrive)*.527,q.z+.06,1-leave,.373*sin(3*pi*arrive))
  })
  d.yaw-=.721*beat(4)
  wave(d,-1,over(4,.145,.814))
  a.absent=t<s.at(4)
  go(a,-1.467,.573,over(4,.15,1.104),.782)
  arm(d,-1,.424,1.359,.243,beat(5,.115,.812),'point')
  bend(a,beat(6,.181,.668))
  const braid=over(7,.129,.666)
  go(a,-1.276,.532,over(7,-.079,.158),.781)
  d.nod+=.23*beat(7)
  d.yaw-=.451*beat(7)
  for(const side of sides)arm(a,side,.265+.048*side*cos(6*pi*braid),1.185+.234*braid+.091*sin(6*pi*braid+side),.379,beat(7,.157,.824),'hold')
  const flower=over(7,.423,.763)
  if(flower>.01&&flower<1)s.after(()=>{
    const q=wrist(a,1).lerp(head(d,.438,.305,.17),ease(flower,.761,1))
    inFrame(s.use('bow to tie',g=>{ribbon(g,red,.768)}),...q.toArray(),arc(flower))
  })
  sparks(s,'puff',V(-.083,1.903,.742),over(7,.689,.945),.476)
  jump(d,progress(8,.73,.197),.176)
  d.tilt+=.182*beat(8);d.shut=beat(8,.421,.719)
  go(m,3.619,-.736,over(9,.029,.346),-.419)
  for(const [i,o] of [e,d].entries()){
    go(o,6.118,.829+.365*i,over(9,.109+.133*i,.757+.268*i),1.102)
  }
  wave(a,1,over(9,.316,.932))
}
function kitchen(s){
  const {over,beat,t,actor}=s
  const a=actor('a',-1.011,.533,.287)
  const f=actor('b',1.776,.209,-.443)
  const p=s.sight(.219,.579,-1.523)
  flame(s,'hearth',p,.258)
  a.sad=1-over(6,.136,.779)
  const appear=over(4,.192,.937)
  seat(s,-1.198,.097,a,1-over(6,.448,.826),wood,.884,.277)
  const cry=over(2,.011,.413)-over(4,.307,.718)
  both(a,.172,1.259+.042*sin(t*9),.391,cry,'hold')
  a.nod+=cry*.393
  a.cry=cry;a.shut=.821*cry
  a.tilt=.066*sin(6.31*t)*cry
  a.surprise=beat(5);lookUp(a,beat(4,.578,.96))
  f.y+=2.863*(1-appear)
  f.scale=ease(appear,0,.642)
  f.absent=appear<.031
  wand(s,f,-1,appear,arc(appear),false)
  dim(s,.134*arc(appear),'#ffefb4')
  sparks(s,'present',V(1.711,1.397,.821),appear,1.737,28)
  arm(f,1,.433,1.206,.247,beat(6),'open')
  go(f,.821,.397,over(6,.063,.41),-.642)
  hug(a,beat(6,.672,.901))
}
function garden(s){
  const g=s.use('pumpkin patch',g=>{
    for(let j=0;j<6;j++){
      const a=group(g,j*.258,.19*cos(j),.016*j)
      patch(a,0,.17,0,leaf(.468,.616),j%2?fern:inks.olive).rotation.z=-.981+.297*j
      if(j%2)disk(a,0,.145,.036,.189,.156,inks.rust)
      else patch(a,.051,.372,.062,petal(6,0,0,.132,.139,.137),ivory)
    }
  })
  inFrame(g,-4.879,.015,1.581,.798)
  const p=s.sight(.926,.541,-1.031)
  flutter(s,'moth',p.x+.211*sin(1.56*s.t),p.y+.356*cos(1.946*s.t),p.z,.233,ivory)
}
function pumpkin(s){
  garden(s)
  const {actor,over,beat,t}=s
  const a=actor('a',-2.989,.657,.907),f=actor('b',-4.241,-.189,.964)
  go(f,-2.356,.301,over(1,.137,.843),.78)
  go(a,-.968,.673,over(1,.054,.739),.618)
  const towards=over(2,.326,1.083),push=over(3,.112,.878)
  const spell=over(5,.046,.737)
  const x=mix(2.326,.316,push)
  go(a,3.45,.432,towards,-1.011)
  go(a,1.389,.643,push,-.968)
  const w=beat(3,.096,.861)
  bend(a,w)
  for(const d of sides)grasp(a,d,V(x+.654,.894,.522+.234*d),w)
  go(a,2.761,.549,over(4,.135,.759),-.575)
  if(spell<.661)squash(s,x,.772,.411,.887*(1-ease(spell,.203,.659)),push*2.899+3.384*over(4,.227,.934))
  if(spell>.21)coach(s,x,.247,.981*ease(spell,.21,.997))
  wand(s,f,1,1,clamp(beat(2,.268,.811)*.639+beat(4,.322,.937)+.692*arc(spell)),false)
  sparks(s,'gold',V(x,1.124,.644),spell,1.628,22)
  halo(s,'coach',V(x,1.184,.643),over(5,.473,.983),gold,11,1.773)
  startle(a,.492*beat(5,.417,.672))
}
function mice(s){
  garden(s)
  const {actor,over,beat,t}=s
  const f=actor('b',-1.181,.879,.914),a=actor('a',4.453,.181,-.718)
  coach(s,-3.506,-.279,.941)
  bend(f,beat(1,.269,.897))
  const tip=V(.529,.997,1.629)
  const tap=beat(3,.32,.852)*.454+.546*(arc(over(3,.396,.59))+arc(over(3,.593,.816)))
  go(f,-1.003,1.037,over(3,.013,.319),.904)
  wand(s,f,1,1,tap,false,tip)
  for(const [i,q] of [.494,.704].entries())sparks(s,'knock'+i,tip,over(3,q,q+.133),.284,4)
  f.nod+=.261*beat(3)
  const magic=over(4,.054,.978)
  go(f,-4.641,.841,ease(magic,.019,.481),.64)
  transform(s,magic,over(6,.064,.928))
  startle(a,.668*beat(4,.429,.759))
  a.joy=over(5,.173,.817)
  wave(a,-1,over(6,.398,.886))
}
function magicDress(s){
  garden(s)
  const {actor,over,beat,t}=s
  const f=actor('b',3.372,1.088,-.631)
  const wonder=over(3,.081,.866)
  const a=actor(wonder<.547?'a':'g',1.071,1.542,.12)
  a.yaw+=2*pi*wonder
  a.roll+=.073*arc(wonder)
  both(a,.593,.998,.156,beat(3)+.711*beat(4),'open')
  a.nod+=.453*beat(4,.142,.866)
  sparks(s,'dress',V(1.073,1.195,1.563),wonder,1.139,26)
  dim(s,.112*arc(wonder),'#fff8d3')
  wand(s,f,-1,1,clamp(beat(1)+beat(3)*.916),false)
  a.yaw+=.611*over(4,.617,.928)
  a.joy=beat(5)
  bend(a,beat(5,.068,.6));hug(a,beat(5,.576,.921))
  arm(f,1,.534,1.326,.277,beat(6),'point')
  const clock=beat(6,.226,.938)
  if(clock>.02)clockFace(s,'warning',V(2.021,2.932,-.265),clock*.817,720)
  lookUp(a,clock)
  a.nod+=.147*beat(7)*sin(5.473*t)
  const to=over(8,.041,.604),aboard=over(8,.523,.888)
  go(f,4.79,.881,over(8,.221,.976),-.78)
  const exit=over(9,.052,1.15)
  const x=-3.181+9.571*exit
  const y=-.654,k=.889
  const open=over(8,-.038,.376)-over(8,.877,1.043)
  coach(s,x,y,k,(x+3.181)/k,open)
  go(a,-3.222,.457,to,.173)
  a.x=mix(a.x,x,aboard)
  a.y+=arc(aboard)*.664+.073*aboard
  a.z=mix(a.z,y+.017,aboard)
  a.scale=1-.323*aboard
  a.portrait=aboard>.961
  a.y+=.354*aboard
  depart(s,x,y,k,exit*9.571)
}

function orange(g){
  disk(g,0,0,0,.138,.131,inks.rust)
  disk(g,0,.012,.023,.128,.116,'#ff9326')
  patch(g,-.042,.102,.041,leaf(.112,.113),fern).rotation.z=-1.291
}
function party(s,last){
  const {over,beat,actor,t,fit}=s
  for(const d of sides){
    const p=s.sight(.53+d*.296,.081,-1.737)
    chandelier(s,'ball'+d,p,.816)
  }
  const midnight=last?over(4,.117,.568):over(9,.008,.484)
  const min=last?mix(711,719,fit(1,3))+midnight:mix(648,716,fit(1,8))+2*midnight
  clockFace(s,'gallery',s.sight(.525,.267,-1.941),1.217,min,last?beat(4,.381,.988):0)
  const a=actor('g',last?-.58:-4.218,.552,.756),p=actor('c',last?.526:1.014,.517,-.648)
  if(!last){
    go(a,-1.448,.593,over(1,.029,.906),.41)
    go(p,-.311,.548,over(3,.046,.728),-.798)
    bend(a,beat(2,.147,.64))
    bend(p,.331*beat(4,.211,.799))
    arm(p,-1,.559,.904,.393,beat(3,.6,1)+beat(4),'open')
  }
  const w=last?over(1,.518,.963)-over(5,.161,.688):over(4,.604,.981)-over(6,.021,.213)
  const spin=last?fit(2,3):over(5,.089,.931)
  if(w>0)twirl(s,a,p,spin,w,last?2:1)
  if(last){
    if(midnight>0){
      for(let j=0;j<3;j++)halo(s,'stroke'+j,s.sight(.529,.257,-1.522),over(4,.29+.232*j,.573+.224*j),gold,9,1.026)
    }
    for(const o of [p,a])lookUp(o,beat(4,.248,.984))
    startle(a,beat(5,.181,.819))
    go(a,-6.114,.41,over(6,.18,1.46),-1.244)
    go(p,-2.331,.228,over(7,.053,.948),-1.028)
    arm(p,-1,.71,1.236,.294,beat(7,.306,.98)+beat(8),'open')
    p.sad=over(8,.021,.667)
    return
  }
  const d=actor('d',2.217,.134,-.527),e=actor('e',3.59,.123,-.606)
  const sisters=[d,e]
  const basket=V(.493,.089,1.391)
  const b=s.use('orange basket',g=>{
    for(let i=-1;i<=1;i++)orange(group(g,.214*i,.284,.04))
    orange(group(g,.052,.487,-.011))
    patch(g,0,0,.11,[[-.442,.314],[.427,.314],[.322,.014],[-.34,0]],inks.ochre,(o,a,r,l)=>{
      for(const y of [.069,.151,.241])l(gold,.024,[-.474,y],[.402,y])
    })
  })
  inFrame(b,...basket.toArray())
  for(const [i,o] of sisters.entries()){
    lookUp(o,.367*beat(2))
    o.surprise=beat(2,.246,.882)
    jump(o,s.progress(2,.638,.563+.323*i),.136)
    o.nod+=.059*sin(4.117*t)*beat(5)
  }
  go(p,-1.952,-.267,over(6,.004,.421),.476)
  go(a,.926,.629,over(6,.053,.422),.744)
  const reach=over(6,.24,.448),pass=over(6,.478,.868)
  kneel(a,.427*arc(reach))
  bend(a,arc(reach))
  for(const [i,o] of sisters.entries()){
    const u=over(6,.203,.576)
    go(o,i?3.312:2.078,i?.984:.013,u,-.875)
    const g=over(6,.268,.929)-over(8,.667,.924)
    arm(a,i?1:-1,.422,.839,.425,beat(6,.293,.766),'hold')
    arm(o,-1,.363,1.003,.416,g,'hold')
    o.focus-=.292*beat(6,.218,.817)
    o.nod+=.211*beat(6,.718,.998)
    o.joy=beat(7)
    bend(o,beat(7,.182+.239*i,.49+.218*i))
    if(reach>0)s.after(()=>{
      const f=basket.clone().add(V(i*.197,.348,0))
      f.lerp(wrist(a,i?1:-1),reach)
      f.lerp(wrist(o,-1),i?ease(pass,.437,.991):ease(pass,0,.616))
      f.y+=i?.418*arc(ease(pass,.437,.991)):0
      f.y+=.083+.198*arc(pass)
      inFrame(s.use('orange '+i,g=>{orange(g)}),f.x,f.y,f.z+.099,1.17)
    })
  }
  e.tilt=-.14*beat(8)
  d.yaw+=.959*beat(8)
  d.focus+=.283*beat(8)
  lookUp(a,beat(9,.014,.369))
  go(a,-5.939,.861,over(9,.448,1.094),-1.291)
}
function stepPoint(s,v){
  const u=clamp(v)
  // In the layered night cut the red runner runs diagonally from the
  // doorway to the foot of the stairs. Work on its own depth plane.
  const z=mix(-1.511,.289,u)
  const p=s.sight(mix(.808,.456,u),mix(.345,.684,u),z)
  p.y=mix(p.y,floor,ease(u,.917,1))
  p.y+=.041*sin(19*pi*u)**2
  return p
}
function stairs(s){
  const {t,over,beat,actor}=s
  const run=.087+.245*over(1,.016,.94)+.668*over(2,.018,.915)
  const loss=ease(run,.491,.627),spell=over(3,.307,.837)
  const out=over(4,.047,.976)
  const a=actor(spell>.55?'a':'g',0,0,-1.029)
  const p=actor('c',0,0,-1.071)
  function down(o,u,j){
    const v=stepPoint(s,u)
    const k=.633+.116*u
    o.scale=k
    o.x=v.x;o.y=v.y;o.z=v.z
    o.walk={d:4.617*u,total:4.617,dir:-1.034}
    o.nod+=.198
    o.lean+=.096
  }
  down(a,run)
  a.lost=run>=.491?1:0
  const rush=over(3,-.069,.512)
  go(a,-2.862,.537,rush,-1.116)
  go(a,-6.063,.612,out,-1.174)
  a.absent=out>.972
  const reach=over(5,.027,.385)
  const u=.137*over(1,.529,1.11)+.192*over(2,.421,.959)+.125*reach
  down(p,u)
  p.absent=over(1,0,.421)<.61
  p.y+=.013
  arm(p,-1,.649,1.169,.183,beat(1,.236,.941),'open')
  const light=s.sight(.898,.728,-.986)
  sparks(s,'fountain',light,(t*.413)%1,.547,11)
  const v=stepPoint(s,.508)
  v.y+=.025
  v.z+=.101
  sparks(s,'glass',v,over(2,.529,.864),.579,8)
  if(spell<.663)coach(s,-3.761,-.167,.627*(1-ease(spell,.175,.663)))
  if(spell>.341)squash(s,-3.78,.42,-.129,.542*ease(spell,.343,.878))
  sparks(s,'gone',V(-3.511,.951,.462),spell,1.552,16)
  sparks(s,'ashes',V(a.x,.84,a.z+.103),spell,1.123,19)
  const pick=over(5,.496,.903)
  const take=over(5,.243,.474)-over(5,.527,.808)
  kneel(p,take)
  p.lean+=.33*take
  p.down+=.151*take
  both(p,.116,.952,.465,over(5,.697,.86),'hold')
  for(const d of sides)grasp(p,d,v.clone().add(V(.051,.03,.091*d)),take)
  p.yaw+=.619*pick
  p.nod+=.253*beat(6)
  if(a.lost)s.after(()=>{
    const q=a.obj.rig.limbs[1].foot.getWorldPosition(V()).lerp(v,loss)
    q.y+=.213*arc(loss)
    q.lerp(between(p),pick)
    q.y+=.077*pick
    shoe(s,'left behind',q,.782+.129*loss+.19*pick,1.486,arc(loss)*2.39)
    sparks(s,'moonlight',q,over(6,.065,.929),.473,7)
  })
}
function fitting(s){
  parlor(s)
  const {actor,beat,over,t}=s
  const p=actor('c',5.141,.649,-1.418),a=actor('a',-1.711,.322,.472)
  const d=actor('d',-.542,.763,.519),e=actor('e',-1.148,-.815,.538),m=actor('f',-3.393,-.123,.433)
  a.z=1.113;a.x=-2.303
  both(p,.144,.948,.449,1,'hold')
  lowTable(s,'stool',.176,.294,.722,.569,wood).scale.z=.603
  // Let the viewer see the slipper on the first spoken line, then wait
  // at the right end of the bench until the sisters clear a place.
  if(s.H.performanceScore?.active){
    const enter=over(1,-.08,.61),sit=over(2,.08,.877)
    go(p,3.511,.602,enter,-.934)
    go(p,1.549,.563,sit,-.868)
  }else go(p,1.549,.563,over(2,-.096,.877),-.868)
  p.nod+=.241*beat(1)
  const takeA=over(3,.218,.84)-over(4,.735,1.093)
  const takeB=over(5,-.219,.227)-over(6,.119,.694)
  const takeC=over(8,.339,.912)
  const tryA=over(4,-.034,.871),tryB=over(5,.173,.996),tryC=over(9,.083,.984)
  go(d,-1.115,.945,over(4,.766,1.073),.547)
  go(e,-.214,-.692,over(4,.194,.813),.69)
  const active=takeC>.003?a:takeB>.003?e:d
  for(const [i,g] of [d,e,a].entries()){
    const w=[takeA,takeB,takeC][i]
    if(!w)continue
    const walk=ease(w,.005,.729)
    go(g,.299,.484,walk,.931)
    if(i===1)g.x-=.53*arc(walk)
    if(i===1)g.z+=.81*arc(walk)
    g.seat=ease(w,.641,.997)
    g.y+=.084*g.seat
    g.nod+=.279*g.seat
    const lift=i===2?ease(tryC,.018,.386):arc(i===0?tryA:tryB)
    if(lift>.01)g.bare=1
    if(i<2){
      g.surprise=lift
      g.angry=beat(6)
    }
  }
  no(m,over(6,.074,.739))
  wave(a,1,over(7,.059,.636))
  for(const [i,o] of [d,e].entries()){
    if(i===0){
      const move=over(6,.109,.672)
      go(o,-2.021,-.197,move,.357)
      // Back away while still watching the second fitting.
      if(move>0)o.yaw=mix(.547,.357,move)
    }
    if(i===1){
      go(o,-.996,.135,over(6,.642,.978),.526)
      const rise=over(6,.152,.647)
      if(rise>0)o.yaw=mix(.931,.526,rise)
    }
    o.joy=beat(8,.065,.318)
    o.tilt+=.133*beat(8,.066,.334)
    o.surprise=beat(10)
  }
  p.nod+=.19*sin(t*5.681)*beat(8,.135,.49)
  a.joy=beat(10)
  const pocket=over(11,.141,.661)
  arm(a,-1,.322,.677+.451*pocket,.448,beat(11),'hold')
  dressUp(s)
  fitShoe(s,p,active,active===d?tryA:active===e?tryB:tryC,active===a,active.ch)
  if(pocket>.004)s.after(()=>{
    const q=wrist(a,-1).add(V(0,.041,.103))
    shoe(s,'other',q,1.189*pocket,1.544,.15*arc(pocket))
    sparks(s,'matched',q,pocket,.578,6)
  })
}
function farewell(s){
  parlor(s)
  const {actor,over,beat,t}=s
  const change=over(2,.076,.867)
  const f=actor('b',3.424,-.077,-.684),p=actor('c',2.191,.101,-.694)
  const a=actor(change<.536?'a':'g',.425,.522,.018)
  const d=actor('d',-.898,.488,.412),e=actor('e',-2.07,.231,.746),m=actor('f',-3.47,-.049,.592)
  const enter=over(1,.189,.737)
  f.y+=1.983*(1-enter);f.scale=enter
  f.absent=enter<.012
  wand(s,f,-1,enter,arc(change),false)
  sparks(s,'again',V(.431,1.193,.597),change,1.466,26)
  a.yaw+=pi*2*change
  for(const [i,o] of [d,e].entries()){
    o.sad=beat(3)+beat(4)
    bend(o,beat(4,.147+.17*i,.527+.241*i))
    both(o,.126,.89,.349,beat(4),'hold')
  }
  const come=over(5,.024,.49),part=over(7,.147,.797)
  go(e,-1.639,-1.024,over(4,.688,.974),1.271)
  go(e,1.348,-.956,over(5,-.163,.246),.319)
  go(e,1.339,.809,over(5,.233,.492),-.731)
  go(d,-.485,.834,come,.728)
  const close=come-part
  for(const [i,o] of [d,e].entries()){
    go(o,i?1.444:-.972,.559,part,i?-.377:.437)
    o.x+=(i?-.159:.171)*close
    o.shut=close
    o.tilt+=(i?1:-1)*.231*close
    arm(o,i?1:-1,.286,1.092,.426,close,'hold')
  }
  both(a,.629,1.049,.384,close,'open')
  a.shut=close
  for(const [j,o] of [f,p,a,d,e,m].entries()){
    o.joy=over(6,.582,.939)
    jump(o,s.progress(8,.762,.109+.231*j),.159)
  }
  const garland=s.use('garland',g=>{
    for(let i=-7;i<=7;i++){
      const m=group(g,i*.482,.011*i*i)
      for(const h of sides)patch(m,0,0,0,leaf(.223,.368),fern).rotation.z=h*1.226
      patch(m,0,.051,.066,petal(6,0,0,.182,.198,.114),i%2?rose:'#c64456')
      disk(m,0,.056,.102,.062,.067,gold)
    }
  })
  inFrame(garland,0,3.747,-.607)
}
const pages=[null,hearth,invitation,kitchen,pumpkin,mice,magicDress,s=>party(s,false),s=>party(s,true),stairs,fitting,farewell]
export default function play(s){
  pages[s.page](s)
  if(s.page!==10)dressUp(s)
}
play.width=p=>[0,9.848,9.772,9.183,10.857,11.891,11.977,10.468,9.724,11.644,9.188,10.373][p]
play.prepare=staging=>{
  for(const [line,post] of [['R05_mice:4',.717],['R06_gown:8',.766],['R10_slipper:9',.633]]){
    staging.pads[line]={...staging.pads[line],post}
  }
}
