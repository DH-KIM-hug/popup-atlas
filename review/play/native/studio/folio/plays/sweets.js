// wc_prop_cauldron, wc_prop_invite, wc_prop_ing_* and wc_cut_all_transform.
// The fire, lid, liquid and swirl turn on separate hinges. The spoon's axis
// is calculated between an actual wrist and a moving point inside the rim.
import {paperKit} from '../../../cast/paper.js'
import {T,V,group,patch,disk,trim,soft,oval,petal,cut,sides,ink,ivory,wood,red,gold,sky,fern,rose,inks,pi,sin,cos,mix,ease} from '../paper.js?v=tales12b'
import {inFrame,axis,arc,wrist} from '../stage.js?v=tales12b'
const orange='#f79520',peel='#e6620d',aubergine='#38263d',honey='#ffd54a'
const stars=(n,r)=>Array.from({length:n*2},(_,j)=>[sin(j*pi/n)*r*(j%2?.416:1),cos(j*pi/n)*r*(j%2?.416:1)])
const colors=[red,'#ffcd11','#349ee0',orange,'#9e57bd','#302039']
export function light(m,k){
  for(const mat of [m.material].flat()){
    mat.emissive.set('#ffffff')
    mat.emissiveMap=mat.map
    mat.emissiveIntensity=k
  }
  return m
}
export function gourd(g,r,stamp=false){
  trim(g,.014,r*.94,0,r*.248,r*.521,fern,-.21)
  for(const s of sides){
    disk(g,r*.405*s,0,0,r*.595,.788*r,orange)
    disk(g,r*.221*s,0,.031,r*.548,.861*r,peel)
  }
  const dome=disk(g,0,0,.062,r*.432,.889*r,orange)
  if(stamp){
    disk(g,-r*.384,0,.094,r*.256,r*.176,ivory)
    trim(g,-r*.384,r*.169,.094,r*.537,r*.072,ivory)
    trim(g,r*.296,-r*.161,.096,r*.064,r*.496,ivory,-.317)
    disk(g,r*.393,r*.191,.108,r*.233,r*.233,ivory,(o,a,rct,l)=>{
      l(orange,.019,...Array.from({length:33},(_,j)=>[r*.0051*j*cos(.337*j),r*.0051*j*sin(.337*j)]))
    })
  }
  return dome
}
export function component(g,k){
  if(k==='snot'){
    patch(g,0,0,0,soft([[-.238,-.224],[.238,-.224],[.243,.091],[.134,.176],[.16,.247],[-.16,.247],[-.133,.171],[-.243,.091]]),'#e4eee7',(o,a)=>{
      for(let i=-1;i<=1;i++)a(red,soft([[i*.118,.126-.052*Math.abs(i)],[i*.118-.064,-.063],[i*.118+.061,-.063]]))
      o('#83b65a',0,-.139,.097,.062)
    })
    trim(g,0,.258,0,.236,.082,wood)
  }else if(k==='lantern'){
    gourd(g,.234)
    disk(g,0,0,.101,.207,.169,'#ffe02e',(o,a,r,l)=>{
      for(const s of sides)a('#f8991b',[[s*.044,.023],[s*.089,.109],[s*.132,.012]])
      l('#ee9023',.036,[-.116,-.04],[0,-.099],[.117,-.036])
    })
  }else if(k==='ladybird'){
    disk(g,0,.032,0,.216,.212,red,(o,a,r)=>{
      for(const s of sides)for(let i=0;i<3;i++)o(ink,s*(i===1?.131:.077),.11-.101*i,.037)
      r(ink,-.009,-.192,.018,.427)
    })
    disk(g,0,-.145,.052,.116,.092,ink,o=>o(ivory,.036,.022,.022))
  }else if(k==='fish'){
    patch(g,.119,0,-.032,[[0,0],[.202,.173],[.208,-.133]],'#294f9c')
    disk(g,-.04,0,0,.214,.189,'#296bcc',(o,a)=>{
      for(let j=0;j<3;j++)o('#a5d9ff',.051+.033*(j%2),.084-.08*j,.03,.039)
      o(ink,-.146,.036,.026)
    })
    disk(g,-.073,-.107,.034,.072,.111,'#27469a').rotation.z=.559
  }else disk(g,0,0,0,.181,.18,colors[k],o=>o(ivory,-.061,.053,.046,.021,-.72))
}
export function sweet(g,k){
  const c=colors[k]
  if(k===5){
    for(const s of sides){
      patch(g,s*.118,0,0,soft([[0,0],[s*.149,.149],[s*.202,.078],[s*.174,.035],[s*.216,-.01],[s*.18,-.116],[s*.144,-.164]],1),ivory,(o,a,r,l)=>{
        for(const j of sides)l('#c3a58e',.011,[0,0],[s*.139,.059*j])
      })
    }
    disk(g,0,0,.028,.159,.153,'#221d2a',(o,a,r,l)=>{
      l('#877f86',.033,[-.17,-.013],[-.051,-.045],[.048,-.057],[.178,-.039])
      o(ivory,-.064,.072,.055,.029,.86)
    })
  }else if(k===4){
    patch(g,0,0,0,[[-.303,.013],[-.227,.134],[-.082,.069],[-.062,.145],[0,.113],[.071,.15],[.092,.066],[.222,.136],[.301,.007],[.206,.013],[.167,-.051],[.098,-.04],[.041,-.118],[-.049,-.118],[-.089,-.047],[-.179,-.072],[-.201,-.006]],c)
    trim(g,0,-.214,-.016,.041,.246,'#edb96e')
  }else{
    for(const s of sides)patch(g,s*.112,0,0,[[0,0],[s*.144,.116],[s*.158,-.096]],ivory)
    if(k===3)gourd(g,.149)
    else disk(g,0,0,.024,.154,.147,c,(o,a,r,l)=>{
      o(ivory,-.058,.062,.04,.018,-.71)
      l(ivory,.024,...Array.from({length:31},(_,j)=>[.0039*j*cos(.32*j),.0039*j*sin(.32*j)]))
    })
  }
}
export function cauldron(s,fire,boil,color,spin=0,flash=0){
  const {now:t,H,use}=s
  const pot=use('star kettle',g=>{
    const woodpile=group(g),flames=[],embers=[],badges=[],bubbles=[]
    for(const j of [-1,0,1]){
      const stick=group(woodpile,j*.302,.096,.033)
      stick.rotation.y=j*.201
      for(const d of sides)trim(stick,d*.087,0,0,.101,.897,'#5c3228').rotation.x=pi/2
      disk(stick,0,0,.445,.134,.106,'#c57e46',(o,a,r,l)=>{
        l('#81412c',.016,...Array.from({length:33},(_,i)=>[.0029*i*sin(i*.531),.0023*i*cos(i*.531)]))
      })
    }
    for(let i=-2;i<=2;i++){
      const x=i*.151
      const flame=group(g,x,.114,.445+.032*(i%2))
      const shape=soft([[-.148,0],[-.107,.33],[.026,.549],[.136,.324],[.111,.121],[.056,.296],[.157,0]],1)
      light(patch(flame,0,0,0,shape,peel),.89)
      const inside=light(patch(flame,0,0,.035,shape,honey),1.22)
      inside.scale.set(.62,.66,1);flames.push(flame)
      embers.push(light(disk(g,x,.261,.541,.024,.039,'#ffb727'),1.394))
    }
    const K=paperKit(H,{T:.025,ppu:213})
    function wrap(label,c,rows){
      K.tube(label,rows.map(([y,w])=>[y,w,w*.899,w*.628]),{parent:g,tint:c,capBottom:true})
    }
    for(const i of [-1,0,1])trim(g,i*.484,.257,i?.131:.524,.118,.433,ink,-.234*i)
    wrap('cauldron',aubergine,[[.356,.424],[.447,.587],[.691,.736],[.896,.709],[1.135,.568]])
    wrap('brass lip','#b47346',[[1.059,.587],[1.106,.642],[1.144,.643],[1.168,.596]])
    for(const d of sides){
      cut(g,oval(0,0,.191,.164),'#70413d',null,d*.703,.92,0,{holes:[oval(0,0,.105,.09)],thickness:.057})
    }
    const liquid=disk(g,0,1.155,0,.57,.518,'#fff9e3')
    liquid.rotation.x=-pi/2
    const whirl=group(g,0,1.179,0)
    for(let i=0;i<23;i++){
      const a=i*.532,d=.074+i*.018
      disk(whirl,sin(a)*d,0,cos(a)*d,.023+i*.005,.023,ivory).rotation.set(-pi/2,-a,0,'YXZ')
    }
    for(const i of [-2,-1,0,1,2]){
      const a=i*.417
      badges.push(patch(g,.713*sin(a),.755,.681*cos(a),stars(5,i?.081:.181),honey,null,a))
      for(const y of [.54,.962])badges.push(disk(g,.641*sin(a),y,.597*cos(a),.024,.024,gold))
    }
    for(let i=0;i<11;i++){
      const b=disk(g,0,0,0,.089,.093,ivory,(o,a,r,l)=>o('#64a6c2',.018,-.012,.061,.058))
      bubbles.push(b)
    }
    return {flames,embers,badges,liquid,whirl,bubbles}
  })
  const p=pot.userData.parts
  inFrame(pot,0,.083,.61)
  p.flames.forEach((m,i)=>{
    m.visible=fire>.01
    m.scale.y=fire*(.645+.18*cos(t*11+i))
    m.rotation.z=.181*sin(t*8+i*6.75)
    const u=(t*1.3+i*.714)%1,v=p.embers[i]
    v.visible=fire>.05
    v.position.y=.193+u*.32*fire;v.position.x=(i-2)*.153+.041*sin(u*pi*2)
    v.scale.setScalar(1.12-u)
  })
  for(const star of p.badges)light(star,fire*.439+flash*1.38)
  for(const m of p.liquid.material)m.color.copy(color)
  p.whirl.rotation.y=spin*4*pi
  p.whirl.visible=spin>.001&&spin<.999
  p.bubbles.forEach((m,i)=>{
    const u=(t*(.596+.167*(i%5))+.537*i)%1
    m.position.set(.413*cos(i*2.22)+.045*sin(t*6+i),1.149+u*(.29+.073*(i%6))*(1+flash),.29*sin(i*2.14))
    m.scale.setScalar((.692+.143*(i%4))*boil*sin(pi*u))
    m.visible=boil>.01&&u>.04&&u<.94
  })
  return pot
}
export function stir(s,witch,u){
  if(!u||u===1)return
  const theta=u*6*pi
  const lift=ease(u,0,.139)*(1-ease(u,.893,1))
  const tip=V(.238*cos(theta),1.28+.431*(1-lift),.612+.262*sin(theta))
  const a=.616+.053*cos(theta),b=1.719+.051*sin(theta*2)
  witch.lean+=lift*(.17+.043*cos(theta));witch.nod+=.139*lift
  witch.hands=[[-a+.182,b-.369,.402+.119*sin(theta)],null]
  witch.weights=[1,0];witch.signs=['hold']
  s.after(()=>{
    const hand=wrist(witch,-1)
    const handle=s.use('ladle handle',g=>trim(g,0,.5,0,.086,1,'#db9456'))
    const ladle=s.use('ladle',g=>{
      disk(g,0,0,0,.144,.081,'#da8a43')
      disk(g,0,.041,.018,.128,.051,'#89452c')
    })
    const start=hand.clone().lerp(tip,-.139)
    axis(handle,start,tip)
    inFrame(ladle,...tip.toArray())
  })
}
export function burst(s,key,center,u,scale=1,rain=false){
  if(u<=0||u>=1)return
  const g=s.use(key,g=>{
    for(let i=0;i<(rain?60:17);i++){
      const color=[honey,rose,'#8be2d1',ivory,'#ff8a44'][i%5]
      if(i%3)trim(g,0,0,0,.052,.118,color)
      else light(patch(g,0,0,0,stars(4,.102),color),.429)
    }
  })
  g.position.copy(center)
  g.children.forEach((m,i)=>{
    const a=i*2.399,q=clamp01((u-.12*(i%4)*.32)/.87)
    const d=(.93+.26*(i%3))*q*scale
    m.position.set(d*cos(a),d*sin(a)+arc(q)*.51-q*q*(rain?3:.413),.361*sin(a*2))
    m.rotation.set(.3,sin(i*6+q*7),a+q*7.91)
    m.scale.setScalar(Math.pow(sin(pi*q),.41))
  })
}
const clamp01=x=>Math.max(0,Math.min(1,x))
export function batWings(g){
  for(const s of sides){
    const wing=group(g,s*.167,.014,0)
    patch(wing,0,0,0,[[0,0],[.173,.504],[.52,.723],[1.123,.718],[.941,.52],[.871,.14],[.659,.258],[.484,.139],[.361,-.049],[.157,.062]].map(([x,y])=>[s*x,y]),'#583476',(o,a,r,l)=>{
      for(const [x,y] of [[.351,-.046],[.842,.139],[1.101,.676]])l('#ab71c5',.033,[0,.131],[s*.361,.496],[x*s,y])
    })
  }
}

export function disguise(g,i){
  // Body cuts are fastened to the waist. Headdresses ride the neck pin.
  const waist=group(g),hat=group(g),dye=['#e33f48','#7db942','#ffd432','#69408d','#378fd2','#f48c12'][i]
  if(i===0){
    const strawberry=soft([[0,.391],[-.534,.476],[-.615,.127],[-.483,-.222],[-.186,-.463],[0,-.513],[.264,-.444],[.598,-.071],[.592,.436]])
    patch(waist,0,0,.046,strawberry,dye,o=>{
      for(const s of sides)for(let j=0;j<3;j++)for(let k=0;k<2;k++)o(ivory,s*(.097+.211*k+.073*(j%2)),.262-j*.228,.036,.063,s*.26)
    })
    patch(hat,0,.412,.061,petal(5,0,0,.288,.177,.302),fern)
    trim(hat,.066,.553,.079,.057,.152,fern,-.41)
  }
  if(i===1){
    disk(waist,0,-.032,.026,.443,.399,dye,o=>o('#edf198',0,-.068,.309,.278))
    disk(hat,0,.334,0,.539,.172,dye)
    for(const s of sides)disk(hat,s*.287,.503,.049,.192,.207,dye,o=>{o(ivory,0,.019,.139);o(ink,0,.024,.083)})
  }
  if(i===2){
    disk(waist,0,0,0,.567,.422,dye)
    for(const s of sides)disk(waist,s*.441,.039,.064,.177,.292,honey).rotation.z=-s*.824
    disk(hat,0,.38,.024,.43,.18,dye)
    disk(hat,0,-.152,.043,.26,.107,'#f38d22',(o,a,r,l)=>l('#bf5810',.017,[-.24,0],[.24,0]))
  }
  if(i===3)batWings(waist)
  if(i===4){
    disk(waist,.031,.046,0,.612,.416,dye,(o,a,r,l)=>{
      for(let j=0;j<=6;j++)o('#aae6fc',.372-.131*j,.101-.117*(j%2),.072,.093)
    })
    for(const s of sides)disk(waist,.578,.137*s,.034,.107,.296,'#256ab3').rotation.z=-s*.652
    patch(hat,0,.347,0,soft([[-.344,0],[.103,.341],[.211,.203],[.344,0]]),dye)
  }
  if(i===5){
    gourd(waist,.487)
    disk(hat,.014,-.184,.048,.115,.033,'#794034')
    for(const s of sides)disk(hat,s*.138,-.172,.062,.129,.059,'#6d341f').rotation.z=s*.441
  }
  return {waist,hat}
}
