import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales21'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales21'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales21'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales21'
import {folds} from '../tide.js?v=tales21'
import {foreground} from '../stage.js?v=tales21'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales21'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales21'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales21'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales21'

import {spectrum} from '../prism.js?v=tales21'

export default function play(s){
  const scene=[null,hill,clouds,home,brambles,antlers,waterfall,snack,road,footfall,friend,gift,bed][s.page]
  scene(s)
}
play.airborne=p=>p===11
play.width=n=>[0,10.6,10.46,10.46,10.42,10.42,10.84,10.84,10.681,10.139,10.139,10.477,9.8][n]
function hill(s){
  const {t,now,at,span,beat,over,after}=s
  garden(s);drifting(s)
  const c=s.actor('c',-2.283,-.095,.751)
  const sun=beat(1,.33,.921)+beat(2,.182,.722)
  lookUp(c,.729*sun+.816*beat(4,.084,.775))
  c.look=sin(now*.644+.277)
  for(const d of sides)arm(c,d,.112,1.039,.283,beat(4,-.147,.657,.629),'hold')
  point(c,1,beat(2,.189,.673),.268)
  c.joy=.77*beat(3,.235,.917)
  flutter(s,'hill moth',-3.873+1.157*sin(.373*now),1.253+.671*cos(.783*now),.314,.41,gold)
  const blow=fraction(t,18.61,21.727)
  if(blow>0&&blow<1)breeze(s,'hill',mix(4,-1.053,blow),mix(2.441,.587,blow),.253,arc(blow),-1)
  const land=V(-.712,.199,.182),basket=V(-1.543,floor+handle,.511)
  const drop=fraction(t,19.22,20.875),follow=over(5,-.077,.281),pull=ease(t,23.515,24.392)
  const spin=ease(t,24.114,25.204),lower=ease(t,25.095,25.803),away=ease(t,26.34,27.441)
  const bendDown=ease(t,22.354,23.483)-pull
  const into=ease(t,25.809,26.168),take=ease(t,30.601,31.408)
  const toHandle=ease(t,29.678,30.596)-take
  c.nod+=.511*drop*(1-away)
  c.focus=.321*beat(5,-.263,.532)
  go(c,-.97,-.151,follow,1.063)
  if(spin){
    go(c,-1.188,.106,spin,-.428)
    c.yaw=mix(1.063,-.428,spin)
  }
  if(away){
    go(c,-1.412,.021,away,.684)
    c.yaw=mix(-.428,.684,away)
  }
  c.look=mix(c.look,1-2*spin,drop*(1-away))
  kneel(c,bendDown+lower*(1-away),spin>.63?.713:1.154)
  c.focus-=.522*bendDown
  c.nod-=.416*bendDown+.244*lower*(1-away)
  const reach=ease(t,22.914,23.484),letGo=ease(t,26.107,26.562)
  if(reach>0&&letGo<1){
    const u=ease(t,23.515,24.284)
    const stem=land.clone().lerp(V(-.831-.416*spin,1.161,.312+.138*spin),u).lerp(V(-1.574,.511,.496),lower)
    grasp(c,-1,stem,reach*(1-letGo))
  }
  arm(c,1,.48,.824,.227,bendDown,'open')
  c.joy+=.607*pulse(t,24.084,25.081)
  lookUp(c,beat(6,.11,.486,.662))
  point(c,1,beat(6,.073,.429),.286)
  c.lean+=.164*toHandle
  c.nod+=.332*toHandle
  if(t>=at(7)-.184){
    go(c,2.986,-1.608,fraction(t,at(7)-.184,span(7,1)+.859),1.114)
  }
  if(take>0){
    tote(c)
    c.obj.pose(s.now,c)
    const h=wrist(c,-1)
    grasp(c,-1,basket.clone().lerp(h,take))
  }else grasp(c,-1,basket,toHandle)
  after(()=>{
    const g=handBasket(s,c,basket,take>0?1:0,-1,1-ease(t,26.14,27.317),false)
    if(t>=19.207){
      const q=V(3.466,2.39,.484).lerp(land,drop)
      q.y+=.4*arc(drop)+.174*sin(13.338*drop)*arc(drop)
      q.lerp(wrist(c,-1),ease(t,23.411,23.558))
      q.lerp(basketPos(g),into)
      tulip(s,q,-1.36+1.212*pull+(.883+g.rotation.z)*into+2.59*(1-drop),1-.26*into)
    }
  })
}

function island(s){
  const t=s.t,hop=fraction(t,64.391,65.202),bounce=sin(pi*hop)
  const x=1.297+.073*sin(.829*s.now),y=1.687+.063*cos(1.617*s.now)-.126*bounce
  const p=V(x,y,-.78)
  const g=s.use('floating island',g=>{
    const edge=soft([[-1.14,-.153],[-1.025,.043],[-.74,.112],[-.677,.017],[-.602,.135],[-.358,.202],[-.164,.087],[-.033,.264],[.36,.246],[.567,.157],[.618,.022],[.827,.1],[1.121,-.061],[1.153,-.243],[1.036,-.341],[.874,-.39],[.782,-.294],[.679,-.444],[.364,-.464],[.196,-.347],[.028,-.503],[-.304,-.466],[-.472,-.381],[-.482,-.327],[-.742,-.393],[-.962,-.309]],2)
    for(let j=0;j<3;j++){
      const m=patch(g,0,-.14+.076*j,j*.075,edge,[heather,blue,milk][j])
      m.rotation.x=-.164
    }
    disk(g,0,.089,0,.688,.288,'#fbf0dd').rotation.x=-pi/2
    for(const d of sides)disk(g,.863*d,-.072,.174,.139,.07,'#ffddc6')
  })
  inFrame(g,...p.toArray(),1,-.042*sin(1.206*s.now)+.079*bounce)
  p.y+=.077
  return p
}
function cloudFloor(s){
  const k=bank(s,'wisp',V(-4.21,-.36,1.279),1.346,.785)
  k.position.x+=.129*sin(s.now*.421)
}
function clouds(s){
  const {t,now,at,beat,over,after}=s
  cloudFloor(s)
  const e=s.actor('e',5.415,-1.665,-1.54,.183)
  e.scale=.881
  e.graze=.124+.057*cos(now*.934)
  e.nod+=.095*sin(now*2.391)
  bank(s,'horn cover',V(4.637,-.277,-1.139),1.911,1.029,.257)
  haloPin(s,e,beat(4,.13,.24))
  const p=island(s)
  const c=s.actor('c',-3.055,-.162,1.03)
  const put=ease(t,45.02,46.119),close=ease(t,71.382,72.849),letGo=ease(t,74.216,75.981)
  const call=beat(6,-.279,1),ready=ease(t,57.709,60.988)-close
  const jump=fraction(t,64.526,65.451),bounce=fraction(t,65.451,66.32)
  const slide=ease(t,67.698,71.704),hug=close-letGo
  const cushion=pulse(t,65.437,65.49,.137)+.57*pulse(t,66.306,66.416,.156)
  const d=s.actor('d',p.x,p.z,-.808,p.y)
  const sob=.596+.244*sin(5.881*now)+.133*cos(now*3.17)
  d.seat=1-ease(t,63.764,64.608)
  d.cry=(.4+sob*.6)*(1-ease(t,57.688,61.836))
  d.sad=d.cry
  d.prick=ease(t,58.199,60.212)
  d.nod+=.127*sob*(1-jump)-.11*beat(6,.23,.871)
  d.tilt+=.086*sob*d.sad
  d.shut=beat(3,.195,.428)+beat(4,.141,.301)
  d.down+=.067*pulse(t,64.341,64.449,.176)+.115*cushion
  d.fly=.96*arc(jump)+.8*arc(bounce)+.44*arc(slide)+.479*hug
  d.roll=.229*sin(2*pi*jump)-.199*arc(slide)+.083*sin(14*now)*arc(slide)
  d.x=mix(p.x,.574,jump)-.179*bounce-.866*slide+.329*letGo+.032*hug
  d.y=mix(p.y,.789,jump)+.734*arc(jump)+.392*arc(bounce)-.311*slide-.151*hug-.4*letGo
  d.z=mix(p.z,-.19,jump)+.328*slide-.207*letGo
  d.yaw-=.21*jump+.341*slide-.426*hug
  d.joy=beat(7,.35,.85)+.81*hug
  const ramp=bank(s,'slope',V(.749,-.051,-.347),1.521,.614,.242)
  ramp.scale.y*=1-.128*cushion
  ramp.rotation.z=.087
  const bag=V(-2.552,floor+handle,.371)
  const arrive=over(1,-.171,.914)
  go(c,-2.409,-.066,arrive,.817)
  c.look=1
  c.focus=.51*arrive*(1-jump)
  lookUp(c,(.588+.252*beat(2,.173,.623))*arrive*(1-jump))
  c.sad=beat(3,.193,.99)+beat(4,.466,.923)
  c.nod+=.234*put*(1-ease(t,46.082,46.381))
  const release=ease(t,45.984,46.438)
  if(release<1){
    tote(c)
    c.obj.pose(s.now,c)
    grasp(c,-1,wrist(c,-1).lerp(bag,put),1-release)
  }
  if(t>54.91)go(c,-1.086,-.019,ease(t,54.91,61.764),.947)
  after(()=>handBasket(s,c,bag,1-release))
  arm(c,1,.183,1.116,.217,beat(4,.182,.716),'hold')
  for(const side of sides){
    const width=.564-.283*close
    const h=1.279+.054*sin(now*3.874)*call-.24*jump-.109*slide+.163*close
    arm(c,side,width,h,.339+.128*close,Math.min(1,ready+hug),'open')
  }
  c.yaw+=.438*close
  c.twist=.646*close
  c.lean+=.193*slide-.152*hug
  c.focus-=.913*close
  c.tilt+=.267*hug
  c.nod-=.251*close
  c.nod+=.319*slide-.083*jump
  c.down+=.14*arc(ease(t,71.393,72.514))+.19*arc(letGo)+.049*hug
  c.surprise=.87*arc(jump)
  c.joy=.87*hug
  if(slide>0){
    after(()=>{
      const m=d.obj.fur
      const front=m.localToWorld(V(-.298,.087,.266))
      const near=m.localToWorld(V(.036,-.113,.492))
      for(const [j,q]of [near,front].entries()){
        const side=sides[j]
        grasp(c,side,wrist(c,side).lerp(q,hug))
      }
      c.obj.pose(now,c)
    })
  }
  if(letGo)arm(c,1,.537+.119*sin(6*letGo),1.291,.239,sin(pi*letGo),'open')
}

function cottage(s){
  const {t,now}=s,x=3.555,z=-.399
  const e=s.actor('e',3.894,-1.386,-1.428,.311)
  e.scale=.726
  e.graze=.136+.051*sin(1.836*now)
  e.focus=-.121
  e.nod-=.066*ease(t,97.077,98.207)
  const g=s.use('the little door',g=>{
    const yellow='#ffd56a',port='#30847b',roof='#df5831'
    block(g,0,.022,0,2.137,1.307,.286,yellow)
    patch(g,0,1.25,.155,[[-1.05,0],[0,.942],[1.05,0]],yellow)
    for(const d of sides){
      const r=group(g,0,2.189,.156)
      r.rotation.z=-d*.74
      block(r,d*.772,-.147,-.149,1.652,.169,.793,'#ca3e24')
      for(let j=0;j<6;j++){
        for(let i=0;i<3;i++){
          const u=group(r,d*(.146+.268*j),-.053,.326-.283*i)
          u.rotation.x=-1.389
          patch(u,0,0,.079,soft([[-.143,-.063],[-.135,.322],[.13,.322],[.139,-.043],[0,-.154]],1),(i+j)%2?'#e85e36':roof)
          if(!i)disk(r,d*(.145+.271*j),-.099,.333,.148,.116,roof)
        }
      }
    }
    block(g,.727,1.432,-.096,.262,.564,.263,'#fce5ab')
    block(g,.719,1.961,-.104,.376,.086,.337,ivory)
    const arch=soft([[-.329,0],[.33,0],[.33,.813],[.322,.924],[.239,1.087],[.051,1.134],[-.115,1.128],[-.318,.97],[-.33,.796]],1)
    patch(g,-.356,.01,.164,arch,'#573f3c')
    const door=group(g,-.03,.01,.198)
    patch(door,-.326,0,0,arch,port,(o,m,r,l)=>{
      for(let i=-3;i<=3;i++)l('#195d53',.017,[i*.094,0],[i*.094,1.153])
    })
    disk(door,-.554,.492,.023,.063,.062,gold)
    block(g,.517,.403,.184,.493,.484,.04,'#76adbf')
    for(const i of [-1,0,1]){
      trim(g,.517,.645+.235*i,.226,.573,.052,ivory)
      trim(g,.517+.252*i,.645,.228,.048,.537,ivory)
    }
    trim(g,.517,.36,.234,.647,.072,port)
    for(let i=0;i<5;i++){
      const u=1.11+.189*i
      patch(g,u,0,.331,[[0,0],[.117,0],[.121,.412],[.053,.543],[0,.407]],milk)
    }
    for(const y of [.169,.326])trim(g,1.466,y,.354,1.041,.062,ivory)
    for(let i=0;i<9;i++){
      const p=group(g,-1.526+.394*i,-.074,.27)
      disk(p,0,-.051,-.06,.347,.226,blue)
      disk(p,0,.022,.079,.317,.214,milk)
    }
    return {door}
  })
  inFrame(g,x,floor,z,1,0,-.124)
  g.userData.parts.door.rotation.y=1.468*pulse(t,99.149,101.727,1.043)
  for(let j=0;j<4;j++){
    const u=(now*.321+j*.25)%1
    const g=s.use('chimney '+j,g=>cloud(g,milk))
    inFrame(g,x+.764+.52*u,2.016+.859*u,z-.13,.218*arc(u),.25*sin(now*.9))
  }
  return g
}
function home(s){
  const {t,now,at,span,beat,over,after}=s
  cloudFloor(s)
  cottage(s)
  const c=s.actor('c',-2.782,.239,1.237)
  const d=s.actor('d',-3.765,-.418,1.417)
  const together=1-ease(t,89.768,90.86)
  const u=fraction(t,at(1)-.336,span(2,1)+.429)
  const j=fraction(t,at(2),span(2,1))
  const bounce=sin(pi*(j*4%1))**2
  go(c,.663,.239,u,1.277)
  go(d,-.32,-.418,u,1.459)
  c.y+=.217*bounce
  d.y+=.217*bounce
  d.fly+=.43*bounce
  c.leap=.47*bounce
  c.joy=.811*beat(2,.217,.574)
  d.joy=.8*beat(2,.38,.769)
  const turn=ease(t,90.877,93.944),returning=ease(t,97.643,98.451)
  if(turn){
    go(d,1.711,-.323,turn,1.219)
    d.yaw-=2.226*ease(t,93.866,94.691)-2.356*returning
  }
  d.prick=over(3,.062,.511)
  d.nod-=.104*d.prick
  d.tilt+=.264*beat(3,.389,.803)
  c.nod+=.216*beat(1,.045,.581)
  point(c,1,beat(3,.376,.816),.229)
  c.focus+=.321*beat(3,.588,.882)
  const excited=beat(4,.041,.939)
  jump(d,s.progress(4,.82,-.03),.316)
  jump(d,s.progress(4,.861,.878),.244)
  d.joy+=.826*excited
  c.joy+=.787*excited
  if(t>98.445){
    go(d,3.181,.263,fraction(t,98.445,100.117),1.249)
    d.scale=1-.271*ease(t,98.621,100.019)
    d.pace=.861
    if(t>=100.117){
      go(d,3.202,-1.093,fraction(t,100.117,101.531),pi)
      d.yaw=mix(1.249,pi,ease(t,100.117,100.674))
      d.absent=t>101.469
    }
  }
  wave(c,-1,fraction(t,97.379,100.614))
  c.sad=.694*over(5,.483,.877)
  c.look=1-2*over(5,.668,.987)
  c.focus-=.648*over(5,.786,1)
  c.nod+=.173*c.sad
  haloPin(s,s.cast.e,beat(5,.132,.207))
  if(together>0){
    c.twist=.877*together
    c.focus-=.439*together+.438*beat(1,.291,.718)
    d.focus-=.246*together
    d.swing=-.631*together
    d.walkBeside=together
    d.nod-=.283*together
    arm(c,1,.404,.867,-.397,together,'hold')
    // The lamb's off foreleg follows the hand. Three hooves bear the
    // weight until the child lets go. Keep the same pin during the hops.
    after(()=>{
      d.lead=wrist(c,1);d.together=together;d.leadSide=-1
      d.obj.pose(now,d)
    })
  }
  for(let i=0;i<10;i++){
    const x=-3.417+.656*i
    const contact=1-ease(Math.abs(c.x-x),.012,.588)
    const k=s.use('springboard '+i,g=>{
      const skew=.087*sin(i*3.329)
      const fold=folds(s.H,.887)
      fold(g,skew,-.207,-.063,blue,[[-.228,.261,.709],[-.159,.49,.84],[.013,.581,.861],[.108,.388,.706]])
      fold(g,skew,0,-.089,milk,[[-.313,.235,.677],[-.258,.478,.864],[-.141,.531,.915],[.018,.507,.841],[.037,.361,.811]])
      disk(g,.168,-.199,.738,.258,.174,milk)
      disk(g,-.107,-.099,.851,.247,.162,milk)
    })
    k.position.set(x,.021-.041*contact+.056*bounce*contact,.023)
    k.position.z+=.093*sin(i*8.741)
  }
}

function twig(g,x,y,z,angle,len,w,c){
  const h=group(g,x,y,z)
  patch(h,0,0,0,[[-w,0],[-.613*w,.49*len],[-.38*w,len],[.381*w,len],[.764*w,.53*len],[w,0]],c)
  h.rotation.z=angle
  return h
}
function leaves(s){
  const g=s.use('night ferns',g=>{
    for(let j=0;j<7;j++){
      const h=group(g,j*.224,0,.042*cos(j*3))
      const k=.586+.227*sin(j*4.244)
      h.scale.setScalar(k)
      const emerald=['#246444','#274335','#267451'][j%3]
      trim(h,0,.671,-.034,.056,1.362,emerald)
      patch(h,0,1.163,0,leaf(.132,.371),emerald)
      for(let i=1;i<=7;i++)for(const d of sides){
        patch(h,0,.167*i,d*.021,leaf(.129,.231+.151*sin(i*.487)),emerald).rotation.z=d*.969
      }
    }
  })
  inFrame(g,-4.701,floor-.024,1.517,1.259)
  g.children.forEach((h,j)=>h.rotation.z=-.714+.521*sin(j*4.439)+.079*cos(s.now*2.327+.448*j))
}
function starsOver(s,shower=0){
  // Brighten only a few at a time so we keep the inked stars on the sky.
  for(let j=0;j<16;j++){
    const u=.246+.53*((j*.382)%1),v=.054+.297*(1+sin(4.47*j))*.5
    const pulse=.5+.5*cos(2.183*s.now+2.579*j)
    const p=s.sight(u,v,-2.58)
    gleam(s,'overhead '+j,p,.075+j%3*.009,pulse**6)
  }
  for(let j=0;j<15;j++){
    const u=(s.now*.341+.457*j)%1,p=s.sight(.203+.589*(j*.318%1)+.039*sin(2.3*u+j),.206+.535*u,-1.437)
    gleam(s,'falling star '+j,p,.081,shower*arc(u))
  }
}
function pinecone(g,x,y,z){
  const a=group(g,x,y,z)
  for(let i=4;i>=0;i--)for(let j=-1;j<=1;j++){
    const w=.06-.012*Math.abs(2-i)
    disk(a,j*w*1.366,-.328+i*.071+(j%2===0?0:.031),i*.023,w*1.162,.071,['#b96d3b','#86401c','#cd8e55'][(i+Math.abs(j))%3])
  }
}
function pines(s){
  const t=s.now
  const b=s.use('low pine bough',g=>{
    const base=twig(g,0,0,0,2.128,2.081,.081,'#643720')
    for(const [j,x] of [1.063,1.431,1.856].entries()){
      const a=twig(base,0,x,0,-.997+1.918*(j%2),.434,.035,'#633b22')
      for(let i=0;i<13;i++){
        const d=i%2?1:-1
        patch(a,0,.152+i*.029,.031*sin(i),leaf(.092,.373-.093*sin(i*3)),['#225239','#206456','#19352d'][i%3]).rotation.z=d*(1.184-i*.079)
      }
    }
    pinecone(g,-.554,-.439,.13)
    pinecone(g,-1.161,-.827,.127)
  })
  inFrame(b,...s.sight(1.046,-.062,1.044).toArray(),1.014,.037*sin(t*1.97))
  const g=s.use('trunk in front of the unicorn',g=>{
    const f=folds(s.H,.381)
    f(g,0,0,0,'#674127',[[0,.776,.384],[.457,.508,.326],[1.61,.461,.298],[3.124,.454,.323],[6.204,.378,.277]])
    for(let i=-2;i<=2;i++){
      const x=.163*i
      patch(g,x,.043,.363,soft([[-.064,0],[-.024,1.691],[-.072,2.127],[.046,3.168],[.079,4.76],[.092,3.144],[.029,2.135],[.097,1.47],[.067,.264]],1),i%2?'#84532e':'#4b2921')
    }
    for(const d of sides)twig(g,d*.24,2.811,.08,-.956*d,.938,.163,'#573421')
    for(let j=0;j<3;j++)disk(g,-.103,2.133,.417+.017*j,.162-.047*j,.23-.06*j,j%2?'#945937':'#57321e')
  })
  const p=s.sight(.024,.839,-.912)
  g.position.copy(p)
  const e=s.actor('e',p.x-.386+.063*cos(2.18*t),-1.781,1.42,.061)
  e.scale=.851
  e.focus-=.141
  e.graze=.084+.159*ease(t,112.604,114.01)
  e.nod+=.138*sin(.858*t)
  haloPin(s,e,pulse(s.t,151.417,151.743))
  leaves(s)
}
function bush(s,moon=false){
  const g=s.use(moon?'holly':'thicket',g=>{
    for(let j=0;j<6;j++){
      const b=twig(g,-.714+.274*j,.201,.043,-.536*cos(j*3.24),.673+.407*(1+sin(j*4.62)),.054,'#623520')
      for(const d of sides)twig(b,0,.52,.001,d*.939,.436,.042,'#73432a')
    }
    for(let i=0;i<17;i++){
      const x=sin(i*17.936)*.912,y=Math.sqrt(1-.78*x*x)*(.397+.387*(1+sin(i*3.873)))
      disk(g,x,y,.067+.019*i,.493,.391,['#245442','#1a453b','#326849'][i%3])
      for(let j=0;j<4;j++)patch(g,x,y-.126,.24+i*.017,leaf(.211,.281+.194*sin(j*2.311)),['#215641','#286544','#347043'][(i+j)%3]).rotation.z=.734*(j-1.5)
      if(moon&&i%2)for(let j=-1;j<=1;j++)disk(g,x+.07*j,y+.058*cos(j*3),.584,.061,.062,'#cf3c46')
    }
  })
  return inFrame(g,moon?4.222:4.031,-.029,moon?.543:-.572,moon?1.34:.934,.014*sin(s.now*2.3))
}
function forest(s){
  const {t,now}=s
  pines(s)
  starsOver(s,pulse(t,110.172,113.913,1.131))
  bush(s)
  for(let j=0;j<9;j++){
    const p=V(3.751*sin(j*3.9)+.492*cos(now*.967+j),1.482+.868*sin(.84*now+j*1.84),-1.167+.322*cos(j*1.041))
    gleam(s,'firefly '+j,p,.093,.52+.477*cos(now*3.031+2.761*j),'#ffdc5c')
  }
}
const pullTimes=[132.441,133.351,134.251]
function thornPosition(deer,j){
  // The longer point is tucked into the coat. Its blunt foot is held
  // between the fingers, one thorn at a time from hoof toward knee.
  return deer.obj.shin.localToWorld(V(.052,.908-.356*j,.034))
}
function pluck(s,c,deer){
  const {t,now}=s
  let w=0
  for(const [i,start] of pullTimes.entries()){
    const base=thornPosition(deer,i)
    const h=V(-.055,.185,.029)
    const grip=base.clone().add(h)
    const arrive=ease(t,start-(i?.492:1.586),start-.23)
    const away=ease(t,start+.227,start+.466)
    const a=arrive-away
    if(a>0){
      const lift=ease(t,start-.198,start+.167)
      grip.x-=.091*lift;grip.y+=.209*lift
      grip.z+=.037*lift
      const pin=wrist(c,-1).lerp(grip,a)
      grasp(c,-1,pin)
      c.obj.pose(now,c)
      w=a
    }
    const g=s.use('thorn '+i,g=>{
      patch(g,0,0,0,[[0,0],[-.102,.178],[-.111,.224],[.009,.201]],'#65331a',(o,m,r,l)=>l('#bc8049',.015,[-.007,.032],[-.033,.161]))
      trim(g,-.059,.209,.032,.143,.048,'#934d26',-.134)
    })
    const plucked=ease(t,start-.21,start-.141)
    const p=base.clone().lerp(grip.clone().sub(h),plucked)
    const drop=fraction(t,start+.231,start+.786)
    p.lerp(V(-.331+.204*i,.142,.796+.137*i),drop)
    p.y+=.113*arc(drop)
    inFrame(g,...p.toArray(),1,-1.311*drop)
    gleam(s,'fleck '+i,grip,.158,arc(fraction(t,start,start+.51)))
  }
  return w
}
function brambles(s){
  const {t,now,over,beat,at}=s
  forest(s)
  const c=s.actor('c',-3.196,-.161,1.158)
  const a=s.actor('a',1.057,-.012,-1.294)
  const recover=ease(t,135.384,136.827)
  a.seat=1-recover
  const flinch=pullTimes.reduce((v,u)=>v+pulse(t,u-.051,u+.129,.143),0)
  a.sad=(.44+.438*beat(4,-.248,.961))*(1-recover)
  a.shut=beat(4,.174,.429)+.84*flinch
  a.nod+=.254*beat(4,-.2,.99)+.123*(1-recover)+.082*flinch
  a.focus+=.054*beat(6,.097,.378)
  a.graze=.111*beat(5,-.373,.586)
  a.joy=over(8,.378,.661)
  jump(a,s.progress(8,.841,1.319),.291)
  go(c,-2.236,-.087,over(1,-.106,.853),.763)
  lookUp(c,beat(2,.091,.562))
  point(c,1,beat(2,.453,.798),.283)
  if(t>=at(3)-.11)go(c,-.992,.165,over(3,-.017,.914),1.312)
  c.surprise=beat(3,.714,1.038)
  c.sad=beat(4,-.034,1)+beat(5,.281,.807)
  c.nod+=.313*beat(5,.014,.719)
  arm(c,-1,.206,1.04,.331,beat(4,.121,.768),'open')
  if(t>=123.302)go(c,-.321,.206,ease(t,123.302,125.626),1.203)
  const crouch=ease(t,125.117,127.011)-ease(t,135.713,137.26)
  kneel(c,crouch,1.128)
  c.yaw+=.277*crouch
  c.twist+=.126*crouch
  a.guard=1.164*ease(t,121.089,125.357)*(1-ease(t,136.984,138.409))
  a.focus+=.384*a.guard
  a.nod-=.192*a.guard
  if(t>137.203){
    const aside=ease(t,137.203,138.342)
    go(c,-.685,.232,aside,1.208)
    c.yaw=1.208
    c.look=1
  }
  c.focus-=.334*crouch
  c.nod+=.096*crouch-.132*flinch
  c.tilt-=.04*flinch
  arm(c,-1,.279,.807,.403,crouch,'hold')
  arm(c,1,.432,1.078,.411,crouch,'open')
  c.joy=.708*beat(8,.289,.924)
  s.after(()=>pluck(s,c,a))
}
function antlers(s){
  const {t,now,over,beat,at}=s
  forest(s)
  const c=s.actor('c',-.685,.232,1.208)
  const a=s.actor('a',1.062,-.015,-1.299)
  const curious=beat(2,.043,.901,.713)
  lookUp(c,.631*curious)
  point(c,1,curious,.249)
  c.focus+=.267*curious
  c.tilt+=.117*curious
  c.sad=beat(3,.116,.925)
  c.nod+=.354*c.sad
  const nod=over(4,.01,.442)
  a.graze=.258*(1-cos(4*pi*nod))*.5
  a.joy=beat(4,.047,.386)
  const turn=ease(t,157.633,158.766)
  a.yaw+=2.598*turn
  a.focus-=.164*turn
  if(t>158.766)go(a,6.193,-1.317,fraction(t,158.766,162.841),1.764)
  wave(c,1,fraction(t,158.456,161.512))
  c.look=1-1.21*ease(t,161.681,162.782)
  s.after(()=>{
    gleam(s,'antler tips',pos(a.obj.tip).add(V(0,.031,.106)),.131,beat(2,.413,.494))
    pluck(s,c,a)
  })
}


function iris(g,full=false){
  const rim=full?pi*2-.001:pi
  for(let j=0;j<7;j++){
    const gap=full?.067:.081,r=1-j*gap,c=spectrum[j],points=[]
    const step=full?80:40
    for(let i=0;i<=step;i++)points.push([r*cos(rim*i/step),r*sin(rim*i/step)])
    for(let i=step;i>=0;i--)points.push([(r-gap-.005)*cos(rim*i/step),(r-gap-.005)*sin(rim*i/step)])
    patch(g,0,0,j*.021,points,c).rotation.z=full?pi/2:0
  }
}
function spray(s){
  const {now,t}=s
  // Leave the water on the cliff alone. The printed crest and our paper
  // spray meet here, where the light blue part meets the pool.
  const center=s.sight(.841,.707,-1.158)
  const e=s.actor('e',center.x+.583,-1.691,-1.382,center.y-.893)
  e.scale=.654
  e.nod+=.063*sin(now*1.37)
  e.graze=.048*cos(1.76*now)
  foreground(s,'pond',[[.72,.731],[.778,.706],[.943,.699],[.999,.732],[.998,.91],[.744,.918]],-1.287)
  const g=s.use('at the foot of the falls',g=>{
    for(const d of sides){
      for(let j=0;j<4;j++){
        const stream=group(g,.334*d,0,j*.026)
        stream.scale.x=d
        stream.rotation.z=-d*j*.205
        const lobe=soft([[0,0],[.021,.343],[.216,.691],[.507,.872],[.643,.806],[.541,.657],[.269,.434],[.191,.246],[.07,0]],2)
        patch(stream,0,0,0,lobe,j%2?'#83cfdd':'#bcf0fb')
        disk(stream,.593,.92,.08,.052,.116,'#74cadb').rotation.z=-.634
      }
    }
    for(let i=-8;i<=8;i++){
      const x=i*.136
      const col=[milk,'#d5ebf2','#a2d7ed',milk]
      for(let j=0;j<3;j++){
        const y=.135+.091*j+.117*sin(2.839*i+j)+.052*cos(i)
        disk(g,x,y,.402-j*.066,.199,.159,col[(j+Math.abs(i))%4])
      }
    }
  })
  g.position.copy(center)
  g.scale.y=1+.04*sin(now*3.773)
  for(let j=0;j<22;j++){
    const u=(now/(1.083+.163*(j%3))+.169*j)%1
    const d=j%2?1:-1
    const p=V(center.x+d*(.627+.342*u+.263*sin(2.34*j)),center.y+.316+(.314+.508*(j%3)*.56)*arc(u),center.z+.376)
    const r=s.use('drop '+j,g=>disk(g,0,0,0,.063+.023*(j%3),.097,j%2?milk:'#81d1ec'))
    inFrame(r,...p.toArray(),arc(u),-.613*d)
    if(j%5===0)gleam(s,'foam '+j,p,.122,arc(u)**3)
  }
  ring(s,'pool',center.clone().add(V(-.064,-.03,.538)),now*.832%1,1.289,milk)
  const p=s.sight(.658,.618,-2.132)
  const bow=s.use('rainbow over the lake',g=>iris(g))
  inFrame(bow,p.x,p.y,p.z,2.231)
  for(let j=0;j<9;j++){
    const a=pi*(j+.5)/9
    const c=V(p.x+1.979*cos(a),p.y+1.979*sin(a),p.z+.213)
    gleam(s,'iris '+j,c,.123,pulse(t,182.588+.391*j,182.717+.391*j,.362))
  }
  garden(s,-1,.486)
}
const grassBasket=()=>V(-3.045,floor+handle,.539)
function waterfall(s){
  const {t,now,beat,over,at,after}=s
  spray(s)
  const c=s.actor('c',-4.511,-.079,1.253)
  const b=s.actor('b',-.819,.124,-1.311)
  const appear=over(1,-.157,.797)
  dim(s,.332*(1-appear),'#3f426b')
  const come=ease(t,168.297,176.452)
  go(c,-2.749,.019,come,.838)
  const place=ease(t,177.466,178.319),release=ease(t,178.264,178.814)
  const bag=grassBasket()
  c.lean+=.192*place*(1-release)
  c.nod+=.181*place*(1-release)
  c.down+=.097*place*(1-release)
  if(release<1){
    tote(c)
    if(place>0){
      c.obj.pose(s.now,c)
      grasp(c,-1,wrist(c,-1).lerp(bag,place),1-release)
    }
  }
  after(()=>handBasket(s,c,bag,1-release))
  lookUp(c,.717*beat(2,.073,.768)+.476*beat(4,.084,.631))
  point(c,1,beat(4,.271,.55),.238)
  c.focus+=.461*beat(5,.107,.769)
  c.surprise=.868*beat(7,.06,.931)
  c.tilt+=.183*beat(6,.219,.883)
  c.sad+=.69*over(8,.377,.726)
  arm(c,1,.132,.991,.306,beat(8,.125,.883),'hold')
  const growl=pulse(t,190.686,192.418,.59)
  b.x+=.204
  b.sad=.684+.237*growl
  b.graze=.414+.123*sin(t*1.08)-.139*beat(4,.701,.95)+.228*over(8,.149,.883)
  b.swing=.074*growl
  b.nod+=.083*growl*sin(t*11.52)
  b.down+=.079*growl*(1+.274*sin(t*14.16))
  b.shut=growl
  const r=s.use('rumbling tummy',g=>{
    for(const d of sides)for(let i=0;i<2;i++){
      const pts=[]
      for(let j=-8;j<=8;j++)pts.push([d*(.262+.104*i+.067*cos(.19*j)),.029*j])
      patch(g,0,0,0,[...pts,...pts.slice().reverse().map(([x,y])=>[x+.023*d,y])],honey)
    }
  })
  after(()=>{
    const p=b.obj.fur.localToWorld(V(.294,-.116,-.065))
    inFrame(r,...p.toArray(),growl*(.94+.142*sin(t*15.41)),.156*sin(t*11.77))
    r.visible=growl>.012
  })
}
function carrotPoint(s,key,p,upper,scale,rotation){
  const g=s.use('bite '+key,g=>carrot(g,upper))
  g.visible=scale>.007
  inFrame(g,...p.toArray(),scale,rotation)
  return g
}
function snack(s){
  const {t,now,beat,over,after,at}=s
  spray(s)
  const c=s.actor('c',-2.749,.019,.838),b=s.actor('b',-.819,.124,-1.311)
  const lean=ease(t,204.712,205.833)-ease(t,206.385,207.564)
  const up=ease(t,206.319,207.663),lid=ease(t,205.387,206.119)-ease(t,213.26,214.247)
  const pick=ease(t,205.751,206.361)
  const crack=ease(t,208.351,208.709),meet=ease(t,207.386,208.148)
  const offer=ease(t,208.971,210.683),hold=offer-ease(t,211.761,212.629)
  const chew=pulse(t,211.113,213.196,.42),neigh=pulse(t,222.179,222.883,.517)
  b.sad=.789*(1-over(2,.038,.688))
  b.graze=.506+.117*cos(t*1.713)-.373*beat(2,.121,.927)
  const take=ease(t,210.959,211.371)
  const hungry=ease(t,208.621,210.004)-ease(t,211.438,212.946)
  b.graze=mix(b.graze,.461,hungry)
  b.x+=.204*(1-hungry)*(1-ease(t,215.12,218.503))
  b.yaw+=.067*(1-hungry)
  b.graze*=1-ease(t,212.413,214.34)
  b.yaw-=.114*hungry
  b.focus-=.057*hungry
  b.chew=Math.abs(cos(t*6.631))*chew
  b.nod+=.092*b.chew-.169*neigh
  b.joy=.828*chew+beat(5,.316,.956)
  b.rear=.824*neigh
  const turn=ease(t,223.276,224.4)
  b.yaw+=2.784*turn
  if(t>=224.4){
    b.run=1
    go(b,6.884,-1.922,fraction(t,224.4,228.868),1.764)
    // Clear the water on the crest of the rainbow. The front pair
    // fold on take-off and stretch for the bank on the other side.
    const vault=fraction(t,224.589,228.672)
    const bound=fraction(t,224.761,225.988)
    const canter=sin(pi*4*fraction(t,225.988,228.472))**2
    b.y+=2.541*arc(vault)+.279*arc(bound)+.092*canter
    b.fly=.88*arc(bound)+.429*canter
    b.roll+=.456*sin(2*pi*vault)
    b.nod-=.134*canter
  }
  const bag=grassBasket()
  c.joy=beat(2,.024,.931)+beat(5,.146,.706)
  point(c,1,beat(2,.014,.548),-.246)
  c.yaw-=.883*lean
  kneel(c,lean,.777)
  c.nod+=.294*lean
  const hand=V(-2.924,.422,.585)
  if(t>=204.51&&t<208.971){
    const p=V(-3.000,.661,.519)
    p.y+=.107*lid
    p.lerp(hand,pick)
    p.lerp(V(-2.697,1.10,.386),up)
    p.x-=.171*crack
    p.y+=.114*crack
    grasp(c,-1,p,ease(t,204.781,205.368))
  }
  if(offer>0){
    c.yaw+=.546*hold
    c.lean+=.169*hold
    c.twist=.347*hold
    c.nod+=.136*hold
    c.focus-=.127*hold
  }
  const share=meet-ease(t,212.674,213.316)
  if(share>0){
    const nibble=ease(t,211.403,212.697)
    const p=V(-2.497+.183*crack,1.101-.13*crack,.398-.118*crack)
    if(nibble>0){
      c.obj.pose(now,c)
      p.lerp(mouth(c),nibble)
    }
    grasp(c,1,p,share)
  }
  c.sad+=.862*beat(6,.224,.962)
  c.nod+=.362*c.sad
  wave(c,1,fraction(t,224.227,228.793))
  after(()=>{
    const g=hamper(s,bag,{lid,carrotOut:pick})
    storedTulip(s,g)
    if(pick<=0)return
    const muzzle=mouth(b)
    const transfer=V(-2.868,1.214,.386)
    if(offer>0&&t<212.637){
      const target=muzzle.clone().add(V(-.149,-.019,.022))
      transfer.lerp(target,offer)
      grasp(c,-1,transfer,1-ease(t,211.764,212.632))
      c.obj.pose(now,c)
    }
    const h=wrist(c,-1),d=wrist(c,1)
    const theta=pi*.469+.079*offer
    const nibble=ease(t,212.209,213.043)
    const p=pos(g.userData.parts.snack).lerp(h,pick)
    p.lerp(muzzle,take)
    carrotPoint(s,'green',p,true,(.81+.131*up)*(1-ease(t,211.691,213.396)),mix(-.271,theta,up))
    const q=h.clone().add(V(.207*sin(mix(-.271,theta,up)),-.207*cos(mix(-.271,theta,up)),.015))
    q.lerp(d,meet)
    carrotPoint(s,'tip',q,false,pick*(.789+.161*up)*(1-nibble),-.271+up*1.779-1.701*crack)
    halo(s,'snap',V(-2.536,1.117,.388),fraction(t,208.404,208.972),honey,6,.324)
  })
}


function autumn(s,wind){
  const {t,now}=s
  const g=s.use('bare branch',g=>{
    const wood='#5d3327',m=twig(g,0,0,0,-2.028,3.341,.124,wood)
    for(let i=0;i<6;i++){
      const d=i%2?1:-1
      const b=twig(m,0,.862+.397*i,.063,d*.667,.891-i*.056,.061,wood)
      twig(b,0,.429,.042,-d*.62,.402,.042,wood)
      if(i%3)twig(b,0,.312,.029,d*.576,.219,.036,wood)
    }
  })
  inFrame(g,...s.sight(-.042,.038,1.189).toArray(),1.136,.013*cos(now*2.712)+.087*wind*sin(now*5.31))
  for(let i=0;i<6;i++){
    const p=s.use('beech leaf '+i,g=>{
      patch(g,0,0,0,soft([[0,.058],[-.087,-.019],[-.154,-.146],[-.101,-.129],[-.123,-.218],[-.069,-.21],[-.034,-.311],[0,-.287],[.049,-.321],[.101,-.178],[.142,-.197],[.13,-.059],[.083,-.114]],1),['#9b5029','#de903c','#c77726'][i%3],(o,a,r,l)=>{
        l('#733518',.014,[0,.05],[.019,-.251])
        for(const d of sides)l('#713b1f',.009,[0,-.051],[d*.078,-.136])
      })
      trim(g,0,.049,0,.027,.172,'#5d3327')
    })
    const b=g.children[0].children[i+1]
    const q=b.localToWorld(V(0,.891-i*.056,.052))
    const start=237.612+i*.351
    const u=fraction(t,start,start+3.568+.358*(i%3))
    const land=V(-2.416+i*.92,.111,.041+.68*sin(i*3.821))
    if(i%2){
      q.lerp(land,u)
      q.y+=arc(u)*(.516+.316*cos(2*pi*u))
      q.x+=.338*arc(u)*sin(3*u*pi)
    }
    inFrame(p,...q.toArray(),1,.413*sin(t*4.13+i)*(1-u)+2.138*pi*u,.818*sin(12*u+i))
    p.rotation.x=-1.374*ease(u,.878,1)
  }
}
function weary(c,s,w){
  c.sad=.741*w
  c.nod+=.381*w+.075*cos(s.now*4.219)*w
  c.lean+=.129*w
  c.tilt+=.042*sin(s.now*3.647)*w
  c.focus-=.076*w
  tote(c,1,1)
  s.after(()=>handBasket(s,c,V(),1,1))
}
function road(s){
  const {t,now,beat,over}=s
  const wind=pulse(t,237.806,240.822,.894)
  autumn(s,wind)
  const c=s.actor('c',3.582,.072,-1.273)
  go(c,1.783,.047,over(1,-.211,1.146),-1.166)
  c.look=-1
  const tired=.361+.263*over(2,.408,.957)+.376*over(4,.319,.856)
  const blink=pulse(t,253.499,253.734,.16)+pulse(t,254.481,254.879,.22)+ease(t,255.66,256.906)-ease(t,257.089,257.622)
  c.shut=.667*wind+blink
  arm(c,-1,.246,1.34,.347,wind,'open')
  c.tilt-=.161*wind
  c.nod+=.092*blink
  lookUp(c,beat(4,.051,.684)*.487)
  if(t>=247.07){
    const slow=.653*fraction(t,247.07,252.518)+.347*fraction(t,252.518,258.366)
    go(c,-2.417,-.016,slow,-1.045)
  }
  weary(c,s,tired)
  for(let j=0;j<3;j++){
    const u=fraction(t,237.628+j,240.917+j)
    if(u>0&&u<1)breeze(s,'road '+j,mix(-5.531,4.141,u),1.976-.486*j-.418*u,.627,arc(u))
  }
  dim(s,.155*over(2,.156,.936)+.128*over(6,.211,.978),'#541e3a')
}
function footfall(s){
  const {t,now,beat}=s
  leaves(s)
  starsOver(s)
  const hedge=bush(s,true)
  const rustle=pulse(t,268.713,269.183,.381)+pulse(t,272.525,272.947,.338)+pulse(t,273.835,274.227,.397)+pulse(t,275.286,275.62,.362)
  hedge.rotation.z+=.033*rustle*sin(t*14.76)
  const c=s.actor('c',1.877,.107,-1.385)
  const who=ease(t,282.484,283.448)
  const heard=ease(t,268.661,269.717)
  go(c,-.656,.051,fraction(t,260.033,268.732),-1.136)
  const turn=sin(pi*who)
  c.yaw+=2.308*who
  c.look=-1+2*who
  c.y+=.137*turn
  c.leap=turn
  c.surprise=.254*heard+.649*who
  c.focus+=.191*heard+.257*who
  c.tilt+=.104*heard+.124*beat(5,.039,.862)
  c.nod-=.139*heard+.179*rustle
  c.shut=beat(2,.16,.306,.18)
  arm(c,-1,.376,1.327,.221,beat(4,.115,.811),'open')
  weary(c,s,.889*(1-heard))
  const emerge=fraction(t,279.531,281.617),rise=ease(t,276.431,278.943)
  const e=s.actor('e',4.637,-.527,1.471-2.909*rise)
  e.seat=1-rise
  e.graze=.364*(1-rise)
  e.flourish=.916*(1-rise)
  e.x+=.516*arc(rise)-.789*(1-rise)
  e.nod+=.084*rustle
  if(emerge)go(e,2.379,-.412,emerge,-1.239)
  haloPin(s,e,beat(5,.213,.466))
}


function circlet(s,w){
  const {now}=s
  const g=s.use('around the moon',g=>{
    iris(g,true)
    for(let i=0;i<8;i++){
      const a=i*pi/4
      patch(g,1.121*cos(a),1.121*sin(a),.142,star(),spectrum[i%7]).scale.setScalar(.077)
    }
  })
  const p=s.sight(.855,.169,-1.823)
  const r=s.sight(.855,.388,-1.823).distanceTo(p)
  g.position.copy(p);g.quaternion.copy(s.H.camera.quaternion)
  g.scale.setScalar(r)
  g.visible=w>.005
  for(const [i,m] of g.children.entries()){
    const a=i>6?1-w:ease(1-w,0,1)
    m.scale.setScalar(i>6?.086*(1-a)*(.838+.236*sin(now*3.476+i*2.716)):1)
    m.visible=w>.092+i*.047
  }
}
function kindness(s){
  const {t,now}=s
  const g=s.use('three memories',g=>{
    for(let i=0;i<3;i++){
      const spot=group(g,-3.397+.971*i,2.902+.437*sin(i*1.407),-.782)
      const c=['#71b69f','#f29c3c','#c4a1df'][i]
      patch(spot,0,0,0,star(5,.591),c)
      if(i===0){
        disk(spot,0,-.071,.057,.239,.24,'#f6c58e')
        for(const d of sides){
          disk(spot,d*.247,.086,.063,.165,.079,ivory).rotation.z=-d*.785
          disk(spot,d*.099,-.066,.089,.033,.039,ink)
        }
        for(let j=-1;j<=1;j++)disk(spot,.131*j,.112-.043*j*j,.092,.137,.131,milk)
      }else if(i===1){
        for(const d of sides){
          trim(spot,d*.167,.043,.061,.043,.436,wood,-d*.416)
          trim(spot,d*.204,.071,.088,.19,.037,wood,d*.471)
        }
        disk(spot,0,-.147,.099,.216,.194,'#935031')
        disk(spot,0,-.244,.139,.129,.068,ivory)
        for(const d of sides)disk(spot,.082*d,-.109,.137,.031,.037,ink)
      }else{
        for(const d of sides){
          patch(spot,0,0,.087,soft([[0,0],[d*.329,.192],[d*.36,-.141],[d*.084,-.089]],1),'#296fa7')
          trim(spot,d*.139,-.184,.062,.098,.317,'#2866a1',d*.631)
        }
        disk(spot,0,0,.139,.092,.074,blue)
      }
    }
  })
  g.children.forEach((h,i)=>{
    const u=pulse(t,s.at(5)+.436+i*.971,303.894+.086*i,.434)
    h.rotation.z=.14*sin(now*2.613+i)
    h.scale.setScalar(.592*u)
    h.visible=u>.013
  })
}
function sparkleHug(s,u){
  if(u<.003||u>.997)return
  for(let i=0;i<11;i++){
    const a=pi*(.226+.146*i)-.812*u
    const p=V(1.022+.538*u+(1.177+u*.942)*cos(a),1.457+sin(a)*(1.082+.441*u)+.518*u,-.827)
    const g=s.use('hug stars '+i,g=>patch(g,0,0,0,star(),spectrum[i%7]))
    const w=arc(clamp(u*1.24-.025*i))
    inFrame(g,...p.toArray(),(.133+.049*sin(2.138*i))*w,.547*sin(1.687*i+3*u))
  }
}
function friend(s){
  const {t,now,over,beat,after}=s
  const c=s.actor('c',-.769,.116,1.147)
  const e=s.actor('e',2.172,-.182,-1.309)
  e.scale=1.084
  starsOver(s)
  circlet(s,over(1,-.092,.789))
  kindness(s)
  const move=ease(t,312.429,313.693),cuddle=ease(t,313.061,314.137)
  const slow=over(2,.14,.84)
  const awake=beat(6,.137,1.012)
  const heart=pulse(t,307.774,311.642,.793)
  const p=.5-.5*cos(12.686*t)
  e.graze=.079+.063*sin(1.386*t)+.077*beat(3,.083,.712)+.127*beat(4,.181,.893)
  e.tilt-=.137*beat(2,.052,.858)
  e.joy=.774*beat(4,.123,.347)+.997*cuddle
  e.graze=e.graze*(1-cuddle)+-.109*cuddle
  e.focus+=.096*beat(5,.083,.732)
  e.swing=.071*cuddle
  e.nod-=.021*cuddle
  e.x-=.297*slow
  c.focus=.472-.161*heart-1.124*cuddle
  c.nod-=.166+.048*p*heart
  c.surprise=.849*beat(1,.051,.782)+awake
  c.joy=.752*beat(7,.158,.416)+.995*cuddle
  const drop=ease(t,304.649,306.291)
  const bag=V(-.366,floor+handle,-.239)
  if(drop<1){
    tote(c,1,1)
    c.obj.pose(now,c)
    grasp(c,1,wrist(c,1).lerp(bag,drop),1-ease(t,306.117,306.309))
  }
  c.lean+=.21*arc(drop)
  after(()=>handBasket(s,c,bag,1-ease(t,306.03,306.291),1))
  arm(c,-1,.263,1.054,.326,beat(2,.173,.881),'hold')
  for(const d of sides)arm(c,d,.126,1.068+.052*p,.307,heart,'hold')
  c.toes=.539*awake
  if(heart){
    after(()=>{
      for(const d of sides)gleam(s,'wonder '+d,head(c,d*.187,-.019,.247),.076,heart*(.344+.659*p))
    })
  }
  haloPin(s,e,beat(1,.43,.691)+beat(6,.166,.51))
  if(move){
    go(c,.941,.154,move,1.378)
    c.twist=.66*cuddle
    c.nod+=.153*cuddle
    c.tipBack=cuddle
    c.toes=0
    c.lean+=.131*cuddle
    c.tilt+=.309*cuddle
    c.down+=.075*cuddle
    const reach=ease(t,312.544,313.286)
    both(c,.48-.229*cuddle,1.264-.087*cuddle,.369+.094*cuddle,reach,'open')
    after(()=>{
      for(const d of sides){
        const q=e.obj.pivot.localToWorld(V(-d*.246,-.014,.192))
        grasp(c,d,wrist(c,d).lerp(q,cuddle))
      }
      c.obj.pose(now,c)
    })
  }
  sparkleHug(s,fraction(t,313.21,316.818))
}

function gift(s){
  const {t,now,beat,after}=s
  garden(s)
  const c=s.actor('c',-2.636,.186,1.316)
  const e=s.actor('e',1.552,-.159,-1.311)
  e.scale=1.029
  const bag=V(-1.602,floor+handle,.658)
  const begin=ease(t,318.138,320.996),put=ease(t,321.021,321.793)
  const reach=ease(t,322.993,324.334),stand=ease(t,324.454,325.613)
  const approach=fraction(t,325.623,328.516)
  const touch=ease(t,328.011,329.146)
  const release=ease(t,329.568,330.469),away=fraction(t,330.427,332.936)
  const turn=sin(pi*approach)
  go(c,-1.412,.154,begin,.598)
  c.lean+=.199*arc(put)
  c.down+=.133*put*(1-reach)
  c.nod+=.217*put*(1-stand)
  if(approach){
    go(c,1.589,.621,approach,-1.098)
    c.yaw=mix(.598,1.274,ease(approach,0,.131))-2.372*ease(approach,.741,1)
    c.focus+=.207*turn
  }
  if(away){
    go(c,-.624,.196,away,.981)
    c.yaw=mix(-1.098,-1.426,ease(away,0,.174))+2.407*ease(away,.744,1)
    c.look=-1+2*ease(away,.586,1)
  }
  const bend=reach-stand
  c.yaw-=.896*bend
  kneel(c,bend,1.069)
  c.twist+=-.341*(touch-release)
  c.toes=.684*(touch-release)
  c.lean+=.167*(touch-release)
  c.focus+=.298*stand-.417*touch+.624*away
  c.nod-=.146*stand
  c.joy=.813*beat(1,.227,.803)+.794*beat(4,.213,.817)
  e.graze=.062+.09*beat(1,.384,.923)+.378*(ease(t,326.671,328.26)-ease(t,330.131,331.688))
  e.nod+=.184*beat(3,.176,.412)+.104*beat(4,.291,.588)
  e.joy=.85*beat(2,.721,.961)+.867*beat(4,.394,.964)
  e.swing=-.326*(ease(t,326.716,328.523)-ease(t,330.677,332.044))
  e.focus=.147*sin(1.27*t)
  const b=hamper(s,bag)
  const flowerSeat=basketPos(b)
  if(put<1){
    tote(c)
    c.obj.pose(now,c)
    grasp(c,-1,wrist(c,-1).lerp(bag,put))
  }else if(approach===0){
    const goal=bag.clone().lerp(flowerSeat,reach)
    goal.lerp(V(-1.558,.979,.589),stand)
    grasp(c,-1,goal)
  }else arm(c,-1,.32,1.078,.436,1-release,'hold')
  wave(c,1,fraction(t,332.771,335.157))
  after(()=>{
    const pin=pos(e.obj.brooch)
    const pitch=.542*c.toes
    const rise=c.size*(.196*sin(pitch)-c.obj.rig.measure.ankle*(1-cos(pitch)))
    const hold=pin.clone().add(V(0,-rise,0))
    if(touch>0&&release<1){
      grasp(c,-1,wrist(c,-1).lerp(hold,touch*(1-release)))
      c.obj.pose(now,c)
    }
    if(t<324.321){
      handBasket(s,c,bag,put<1?1:0)
      return
    }
    const q=wrist(c,-1).lerp(pin,ease(t,329.146,329.302))
    const rot=mix(.74,-.477,stand)+.797*touch-.59*away
    tulip(s,q,rot,.742+.183*stand-.044*touch)
    gleam(s,'rose',pin.clone().add(V(-.061,.315,.119)),.167,arc(fraction(t,329.129,330.226)))
  })
}
// The final wide print includes both cameos and the quilt. Three die cuts
// breathe with the same audio clock. A single light is passed to the sky.
function bed(s){
  const {t,now}=s
  const p=s.sight(.816,.359,-1.092)
  const q=s.sight(.735,.331,-1.092)
  const horn=pulse(t,352.076,352.594,.649)
  const flash=ease(t,352.494,353.936)
  const fly=fraction(t,352.423,353.287)
  gleam(s,'dream horn',p,.221,.134+.857*horn)
  const m=p.clone().lerp(q,fly)
  m.y+=.107*arc(fly)
  gleam(s,'a wish',m,.076,arc(fly))
  const starLight=s.use('goodnight star',g=>{
    patch(g,0,0,0,star(4,.279),'#ffe18a')
    disk(g,0,0,.049,.149,.146,milk)
  })
  inFrame(starLight,...q.toArray(),flash*(.15+.018*cos(now*3.863)))
  starLight.visible=flash>.002
  dim(s,.398*ease(t,358.476,362.821),'#0e1329')
}



const milk='#fff9ee',mist='#d6e7f2',heather='#d2bddf',blue='#a8cce1',honey='#e4a947',caramel='#98511f',leafgreen='#458655'
const pos=m=>m.getWorldPosition(V())
const fraction=(t,a,b)=>clamp((t-a)/(b-a))
function star(n=5,w=.456){
  return Array.from({length:n*2},(_,i)=>{
    const r=i%2?w:1
    return [r*sin(i*pi/n),r*cos(i*pi/n)]
  })
}
function gleam(s,key,p,r,w=1,c='#fff196'){
  if(w<.006)return
  const g=s.use('shine '+key,g=>{
    patch(g,0,0,0,star(4,.26),c)
    patch(g,0,0,.053,star(4,.273),milk).rotation.z=pi/4
    disk(g,0,0,.085,.215,.222,'#fff9df')
  })
  inFrame(g,...p.toArray(),r*w,.164*sin(s.now*2.47))
  g.children[1].scale.setScalar(.561)
}
function haloPin(s,o,w,k=.16){
  if(w>.002)s.after(()=>gleam(s,'ivory horn',pos(o.obj.tip).add(V(0,0,.064)),k,w))
}
function kneel(o,w,b=.81){
  o.genuflect=w;o.down+=.249*w;o.lean+=b*w
  o.twist=.54*sin(o.yaw)*w
  o.nod-=.325*w
  o.clothPlane=o.y-.001
}
function breeze(s,key,x,y,z,k,drift=1){
  const g=s.use('gust '+key,g=>{
    for(let j=0;j<3;j++){
      const pts=[]
      for(let a=0;a<=24;a++){
        const u=a/24
        pts.push([u*(1.46-.178*j),sin(u*6+j*.8)*.069+.182*j])
      }
      const band=pts.map(([x,y],i)=>[x,y-.029*sin(pi*i/24)])
      patch(g,0,0,0,[...pts,...band.slice(1,-1).reverse()],milk)
    }
  })
  inFrame(g,x,y,z,k,-.164)
  g.scale.x*=drift
}
function garden(s,side=-1,move=0){
  const x=side*(4.241+move)
  for(let i=0;i<13;i++){
    const p=V(x+.871*cos(i*2.31),floor-.048,.966+.328*sin(i*1.743))
    const g=flower(s,'bank'+side+i,p,.401+.269*(1+sin(i*4.87)),['tulip','cosmos','daisy','bell'][i%4],['#de5151','#ec87af','#fff7e4','#bcabed','#ffcc54'][i%5],1,1)
    g.rotation.z=.282*sin(1.21*i)+.106*sin(2.71*s.now-i)
  }
  const blades=s.use('long blades'+side,g=>{
    for(let i=0;i<33;i++)patch(g,-1.097+.067*i,0,-.385*cos(i*3.87),leaf(.153,.437+.236*sin(i*2.19)),[fern,leafgreen,'#689739','#2b6453'][i%4])
  })
  blades.position.set(x,floor-.031,1.12)
  blades.children.forEach((m,i)=>m.rotation.z=sin(3.2*i)*.527+.216*sin(3*s.now+.36*i))
}
// Seven plies on a curved handle. The handle pin at the top is the origin.
// Put it down first, allow the knuckles to open, then move the hand away.
const handle=.584
function carrot(g,button){
  const c=button?'#ff9635':'#f78026'
  patch(g,0,0,0,button?soft([[-.055,-.134],[-.085,.081],[-.037,.119],[.066,.105],[.097,.049],[.061,-.136]],1):soft([[-.057,.126],[.068,.127],[.024,-.126],[-.009,-.163]],1),c,(o,a,r,l)=>{
    for(const d of sides)l('#9e411baa',.011,[-.071+.038*d,d*.052],[.011+d*.014,d*.044])
  })
  if(button)for(const d of [-1,0,1])patch(g,0,.104,-.006,leaf(.084,.164-.042*d*d),d===0?fern:leafgreen).rotation.z=d*.574
}
function hamper(s,p,opts={}){
  const {lid=0,carrotOut=0,tilt=0,yaw=0}=opts
  const g=s.use('picnic',g=>{
    const p=group(g,0,-handle,0)
    const f=folds(s.H,.721)
    f(p,0,0,0,'#c58236',[[0,.216,.141],[.214,.282,.182],[.262,.276,.19]])
    f(p,0,0,0,caramel,[[.223,.29,.194],[.269,.294,.199]])
    for(const d of sides){
      const face=group(p,0,0,.181*d)
      face.rotation.y=d>0?0:pi
      face.rotation.x=.214
      patch(face,0,.112,0,[[-.211,-.112],[-.268,.128],[.268,.128],[.211,-.112]],honey,(o,a,r,l)=>{
        for(let row=0;row<4;row++){
          const y=-.112+.061*row
          l('#9a531d',.009,[-.28,y],[.28,y])
          for(let j=-3;j<=3;j++){
            const u=j*.087+.042*(row%2)
            l('#8d4f25',.012,[u,y],[u*1.046,y+.06])
            l('#f9cc67',.009,[u+.013,y+.009],[u+.086,y+.009])
          }
        }
      },0,276)
    }
    const arc=[]
    for(let i=0;i<=20;i++)arc.push([sin(-pi/2+i*pi/20)*.263,.259+cos(-pi/2+i*pi/20)*.325])
    patch(p,0,0,-.017,[...arc,...arc.slice().reverse().map(([x,y])=>[.866*x,y-.038])],caramel,(o,a,r,l)=>l('#edb35a',.011,...arc.map(([x,y])=>[.957*x,y-.016])))
    const cover=group(p,0,.269,-.176)
    const lid=disk(cover,0,0,.169,.299,.195,'#e5a34b',(o,a,r,l)=>{
      for(let i=-3;i<=3;i++)l(caramel,.021,[-.31,.047*i],[.31,.047*i])
    })
    lid.rotation.x=pi/2
    const snack=group(p,.117,.275,.063)
    carrot(snack,true);snack.scale.setScalar(.717);snack.rotation.z=-.374
    disk(p,-.103,.27,.101,.101,.095,'#c54437')
    patch(p,-.11,.351,.105,leaf(.064,.103),leafgreen).rotation.z=.641
    const grip=group(g)
    return {grip,cover,snack,flower:group(p,-.143,.226,.149)}
  })
  inFrame(g,...p.toArray(),1,tilt,yaw)
  const {cover,snack}=g.userData.parts
  cover.rotation.x=-1.34*lid
  snack.visible=carrotOut<.991
  snack.scale.setScalar(.717*(1-carrotOut))
  return g
}
function handBasket(s,c,place,take,side=-1,lid=0,hasGift=true){
  const q=wrist(c,side)
  const p=place.clone().lerp(q,take)
  const swing=c.walk.total?sin(c.walk.d*12.981)*sin(pi*c.walk.d/c.walk.total):0
  const g=hamper(s,p,{lid,tilt:take*(.073*swing+.023*sin(1.9*s.now)),yaw:.289*side*take})
  if(hasGift)storedTulip(s,g)
  return g
}
function tote(c,w=1,side=-1){
  const swing=c.walk.total?sin(c.walk.d*12.981)*sin(pi*c.walk.d/c.walk.total):0
  arm(c,side,.515,.794,.153+.077*swing,w,'hold')
}
function basketPos(g){return pos(g.userData.parts.flower)}
function tulip(s,p,tilt,scale=1){
  const g=s.use('one red tulip',g=>{
    trim(g,0,.036,0,.037,.438,'#387145')
    for(const d of sides){
      patch(g,0,-.054+.058*d,.003,leaf(.118,.223),d>0?leafgreen:fern).rotation.z=d*.937
      patch(g,0,.186,.014,leaf(.182,.248),d>0?'#dd3532':'#b0292a').rotation.z=d*.494
    }
    patch(g,0,.189,.038,leaf(.185,.234),'#ee4741')
    disk(g,-.066,.32,.054,.013,.031,'#ff9e80').rotation.z=.585
  })
  return inFrame(g,...p.toArray(),scale,tilt)
}
function storedTulip(s,g){tulip(s,basketPos(g),.74+g.rotation.z,.74)}
// The cover cloud, like a tunnel in the book, really sits nearer than
// the pony. Its coloured top edges drift together across the horizon.
function bank(s,key,p,k,height=1,slant=0){
  const g=s.use('bank '+key,g=>{
    for(let j=0;j<3;j++){
      const row=group(g,0,.107*(2-j),.046*j)
      const c=[blue,'#faead7',milk][j]
      const cloudEdge=[[-1.109,0],[-1.155,.082]]
      // Trace the outer contour where the round puffs overlap.
      const puffs=[[-.881,.147,.278],[-.517,.312,.348],[-.087,.438,.389],[.419,.28,.372],[.873,.151,.284]]
      for(let i=0;i<=92;i++){
        const x=-1.154+i*.025081
        let top=.155
        for(const [cx,h,r] of puffs)if(Math.abs(x-cx)<r)top=Math.max(top,h+Math.sqrt(r*r-(cx-x)**2))
        cloudEdge.push([x,top+slant*(x+1)])
      }
      cloudEdge.push([1.165,.064])
      for(let i=4;i>=-4;i--){
        const x=i*.25
        cloudEdge.push([x+.117,-.023],[x+.102,-.117],[x,-.172+.052*sin(i*2)],[x-.092,-.103],[x-.112,-.072])
      }
      patch(row,0,0,-.028,soft(cloudEdge,1),c)
    }
  })
  g.position.copy(p);g.scale.set(k,k*height,1)
  return g
}
function drifting(s){
  const z=-1.46,t=s.now,x=.737+.047*sin(t*.197+.436),y=.331+.016*cos(.431*t)
  const p=s.sight(x,y,z)
  const e=s.actor('e',p.x+.579,z-.51,-1.514,p.y+.128)
  e.scale=.573;e.graze=.51;e.flourish=1.617
  e.obj.tail.name='peeking ponytail'
  e.tilt=.128
  bank(s,'wind',p,1.488,.787)
  const g=s.use('cumulus',g=>cloud(g,milk))
  inFrame(g,...s.sight(.286+.063*sin(.186*t-1),.342,z-1).toArray(),.632)
}

