import {forepaws,followWrist} from './paws.js?v=tales29'
import {T,V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from './paper.js?v=tales29'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {gaitAt} from '../../cast/rig.js'
import {paperKit} from '../../cast/paper.js'
import {expression} from './people.js?v=tales29'
const sea='#2a9698',deep='#165869',silk='#234673',cream='#ffefca',jet='#302b34',mandarin='#eb6330',orange='#f69827'

export function folds(H,corner=.868){
  const K=paperKit(H,{T:.019,ppu:154})
  return (p,x,y,z,c,rows)=>{
    const m=K.tube('pleat',rows.map(([y,w,d=w])=>[y,w,d,Math.min(w,d)*corner]),{tint:c,parent:p,capBottom:true,capTop:true})
    m.position.set(x,y,z)
    return m
  }
}
function courtCap(h,fold,y=.316,k=1,scholar=false){
  const m=group(h,0,y,-.021)
  m.scale.setScalar(k)
  fold(m,0,0,0,jet,[[0,.373,.285],[.119,.337,.264],[.256,.244,.242],[.294,.179,.182]])
  if(scholar)disk(m,0,.009,0,.623,.512,jet).rotation.x=-1.538
  else for(const d of sides)disk(m,d*.427,.078,-.062,.232,.078,jet).rotation.z=d*.176
  return m
}
function gloss(p,x,y,z,w=.099){
  const m=group(p,x,y,z)
  disk(m,0,0,0,w,w*1.039,ivory)
  const pupil=group(m,0,.003,.031)
  disk(pupil,0,0,0,.669*w,.694*w,ink,o=>o(ivory,-.229*w,.302*w,.176*w))
  return {m,pupil}
}
function blink(t,o){
  return Math.max(o.shut,o.sleep,Math.max(0,1-Math.abs((t+o.phase)%3.793-.198)/.091))
}
function look(eyes,t,o){
  for(const {m,pupil} of eyes){
    m.scale.y=1-.913*blink(t,o)
    pupil.position.x=.028*o.look
    pupil.position.y=-.039*o.nod
  }
}
function place(root,o,t){
  root.name=o.name
  root.position.set(o.x,o.y,o.z)
  root.rotation.set(0,o.yaw,o.roll,'ZXY')
}
function dragon(H,spec){
  const {name,size}=spec,fold=folds(H)
  const rig=paperBody(H.scene,name,size,{shoulder:.385,shoulderY:1.126,upper:.288,fore:.297,step:.233,swing:.136})
  const {root,body,limbs}=rig
  const h=group(body,0,1.644,.043)
  fold(body,0,0,0,silk,[[.096,.596,.349],[.182,.611,.338],[.68,.495,.329],[1.111,.442,.282],[1.262,.266,.205]])
  fold(body,0,0,0,gold,[[.086,.61,.358],[.127,.619,.357]])
  fold(body,0,0,0,'#297f96',[[.132,.618,.354],[.251,.592,.349]])
  for(let j=-3;j<=3;j++)disk(body,j*.146,.178,.357-.009*j*j,.073,.055,'#74bfc0')
  for(const d of sides)trim(body,d*.136,.996,.302,.071,.614,ivory,-.543*d)
  trim(body,.005,.667,.337,.941,.11,gold)
  disk(body,0,.819,.36,.258,.254,gold)
  disk(body,0,.819,.371,.217,.218,navy,(o,a,r,l)=>{
    l(gold,.056,[-.116,-.041],[.032,-.074],[.105,.056],[.008,.113],[-.063,.036])
    o(gold,-.092,.014,.053)
  })
  for(const {arm,hand,s} of limbs){
    fold(arm.base,0,0,0,silk,[[-.352,.182,.162],[-.079,.221,.216],[.083,.158,.164]])
    fold(arm.joint,0,0,0,silk,[[-.294,.209,.184],[-.065,.182,.174],[.032,.139,.135]])
    for(const [j,c] of [gold,ivory,sea].entries())fold(arm.joint,0,-.229-.034*j,0,c,[[-.024,.211,.189],[.029,.207,.19]])
    disk(arm.base,0,-.128,.202,.123,.101,gold,o=>o(silk,0,.012,.077,.061))
    disk(hand,0,-.02,.061,.128,.118,sea)
    for(let i=-1;i<=1;i++)disk(hand,i*.073,-.112,.071,.042,.082,sea).rotation.z=i*.153
    disk(hand,-s*.092,-.02,.063,.064,.078,sea)
  }
  fold(h,0,0,0,sea,[[-.317,.311,.188],[-.136,.453,.294],[.244,.461,.263],[.404,.299,.221]])
  const crown=group(h,0,.341,0)
  fold(crown,0,0,0,gold,[[0,.327,.246],[.109,.362,.268]])
  for(let j=-2;j<=2;j++){
    const a=j*.761
    const m=group(crown,.323*sin(a),.048,.237*cos(a));m.rotation.y=a
    patch(m,0,0,0,[[-.149,0],[0,.259-.019*Math.abs(j)],[.149,0]],gold)
    disk(m,0,.232-.013*Math.abs(j),0,.063,.059,red)
  }
  const eyes=[],brows=[],feelers=[]
  for(const d of sides){
    const antler=group(h,d*.309,.303,0)
    trim(antler,d*.074,.205,0,.068,.494,gold,-d*.287)
    trim(antler,d*.142,.256,.011,.055,.196,gold,-1.071*d)
    for(let j=0;j<5;j++)disk(h,.389*d,.234-j*.117,.012,.163,.133,j%2?sea:deep).rotation.z=d*(.909-.173*j)
    for(let j=0;j<2;j++)disk(h,.327*d,.214-j*.169,.226,.146,.082,'#4ba7a8').rotation.z=d*.489
    patch(h,.424*d,.202,.036,soft([[0,.077],[d*.286,.232],[d*.148,-.103],[0,-.105]],1),sea)
    eyes.push(gloss(h,d*.181,.052,.309,.096))
    const b=patch(h,d*.198,.194,.333,soft([[-.159,-.039],[-.066,.079],[.106,.076],[.215,.161],[.157,.014],[.062,-.016],[-.048,-.012]],2),ivory)
    b.scale.x=d;brows.push(b)
    const q=group(h,d*.106,-.144,.482)
    q.scale.x=d
    patch(q,0,0,0,soft([[-.019,.036],[.197,.046],[.357,-.198],[.592,-.293],[.533,-.192],[.648,-.278],[.397,-.279],[.225,-.059],[.041,-.047]],2),ivory)
    feelers.push(q)
    disk(h,d*.105,-.094,.381,.139,.106,'#59b6b1')
    disk(h,d*.099,-.097,.431,.039,.028,deep)
  }
  const beard=group(h,0,-.162,.36)
  const tufts=[]
  for(let j=-1;j<=1;j++){
    const a=patch(beard,j*.116,0,-.007*Math.abs(j),soft([[-.182,.022],[-.064,.136],[.164,.063],[.161,-.252],[.001,-.621],[-.079,-.776],[-.113,-.511],[-.141,-.138]],2),j?cream:ivory)
    a.scale.y=j?.773:.979;tufts.push(a)
  }
  const talk=disk(h,0,-.218,.45,.102,.051,'#743033',o=>o('#ffa890',.019,-.044,.062,.024))
  const smile=patch(h,0,-.214,.458,soft([[-.089,.017],[0,-.019],[.089,.017],[0,-.061]],1),deep)
  function pose(t,o){
    const {walk}=o
    root.rotation.z=o.roll
    const {turn}=rig.pose({x:o.x,y:o.y,z:o.z,yaw:o.yaw,dist:walk.d/size,distance:walk.total/size,heading:walk.dir,
      lean:o.lean,down:o.down,roll:o.tilt,twist:o.twist||0,...forepaws(rig,o,size,.484,.252)})
    for(const l of rig.limbs)followWrist(l)
    h.rotation.set(o.nod+.081*o.level-.112,-.411*sin(turn)+.206*o.look+o.focus,.067*o.sad+.031*sin(t*2),'YXZ')
    look(eyes,t,o)
    talk.visible=o.open;talk.scale.y=.519+.74*o.level
    smile.visible=!talk.visible;smile.rotation.z=o.sad>.27?pi:0
    for(const [i,d] of sides.entries()){
      feelers[i].rotation.z=.062*d*sin(4*t)+.096*d*o.level
      brows[i].rotation.z=d*(-.471*o.sad+.302*o.angry+.074*cos(t*2))
    }
    beard.rotation.x=-.083-.36*o.lean-.268*o.nod
    beard.rotation.z=.061*sin(t*2.735)+.176*o.roll
    tufts.forEach((m,i)=>m.rotation.z=(i-1)*.221+.029*sin(5*t+i))
  }
  return {root,pose,head:h,height:size*2.294,rig}
}


export function turtle(H,spec){
  const {id,name,size}=spec
  const official=id==='byeoljubu',fold=folds(H)
  const c=official?'#b29a51':id==='patjuk'?'#b4bc62':'#7faf53',shell=official?'#82432e':id==='patjuk'?'#818139':'#5c8035'
  const root=group(H.scene),body=group(root),legs=[],eyes=[]
  fold(body,0,0,0,'#f7d186',[[.163,.283,.443],[.29,.452,.794],[.39,.473,.836]])
  fold(body,0,0,0,shell,[[.362,.467,.799],[.459,.474,.784],[.647,.417,.679],[.812,.293,.498],[.894,.168,.257],[.921,.064,.101]])
  fold(body,0,0,0,'#be8961',[[.329,.496,.845],[.403,.494,.823]])
  for(const d of sides){
    for(let i=-1;i<=1;i++){
      const m=group(body,(.42-.018*i*i)*d,.65-.046*i*i,i*.329)
      m.rotation.set(-.531,d*(1.558-i*.239),0,'YXZ')
      if(official)disk(m,0,0,.028,.066,.068,'#f1ba54')
      else patch(m,0,0,.007,soft(Array.from({length:6},(_,j)=>[.218*cos(j*1.047),.147*sin(j*1.047)]),1),'#8b9e41')
    }
    for(const j of sides){
      const pivot=group(root,.306*d,.353,.487*j)
      fold(pivot,0,0,0,c,[[-.281,.126,.136],[-.117,.127,.167],[.075,.113,.128]])
      const foot=group(root)
      fold(foot,0,0,.028,c,[[-.086,.152,.178],[.037,.153,.174],[.089,.086,.109]])
      for(let a=-1;a<=1;a++)disk(foot,.081*a,-.055,.171,.026,.028,shade(c,.68))
      legs.push({j,d,pivot,foot})
    }
  }
  const neck=group(body,0,.396,.635)
  fold(neck,0,0,0,c,[[-.093,.226],[.163,.214],[.421,.193],[.569,.147]])
  if(official)for(let i=0;i<3;i++)fold(neck,0,.059+i*.057,0,i===1?gold:navy,[[0,.246],[.058,.228]])
  const h=group(neck,0,.474,.041)
  fold(h,0,0,0,c,[[-.238,.139,.196],[-.143,.283,.28],[.057,.291,.309],[.218,.236,.237],[.267,.15,.162]])
  if(official)courtCap(h,fold,.224,.874)
  if(id==='patjuk')for(const d of sides)disk(h,.237*d,-.067,.234,.084,.072,'#ffb28a').rotation.y=.7*d
  fold(h,0,-.069,.294,c,[[-.093,.117,.137],[-.042,.173,.211],[.048,.124,.202],[.104,.081,.106]])
  const brows=[],cheeks=[]
  for(const d of sides){
    const cheek=group(h,d*.174,.038,.212)
    cheek.rotation.y=d*.742;cheeks.push(cheek)
    eyes.push(gloss(cheek,0,0,.026,.072))
    brows.push(trim(cheek,0,.106,.017,.126,.029,ink))
    disk(h,d*.06,-.063,.474,.022,.031,ink)
  }
  const lips=disk(h,0,-.162,.423,.082,.051,'#852f27',o=>o(rose,0,-.039,.057,.027))
  function pose(t,o){
    place(root,o,t)
    const k=size*(o.scale??1),w=o.walk,swim=o.swim||0
    const gait=gaitAt(w.d/k,w.total/k||.25,{L:.273,step:.248,lift:.291})
    const rear=o.rear||0
    body.rotation.x=-rear*.599+.063*gait.q+.065*sin(4*t)*swim
    body.rotation.z=o.tilt
    body.position.y=.359*rear-o.down-.143*o.sleep+.017*sin(2.32*t+o.phase)
    neck.rotation.x=.893+.365*o.lean+.59*o.sleep-.143*rear+.031*sin(3.219*t)
    h.rotation.set(-.964+o.nod+.227*o.sad+.301*rear+.053*o.level,-.312*sin(o.yaw)+.147*o.look+o.focus,.027*cos(t*3.61),'YXZ')
    look(eyes,t,o)
    lips.scale.y=o.open?.652+.535*o.level:.156+(o.bite||0)*1.096+(o.eat||0)*.728
    lips.rotation.x=-.093
    lips.rotation.z=o.sad>.48?.139:0
    for(let i=0;i<2;i++){
      brows[i].rotation.z=sides[i]*(.071-.493*o.sad+.53*o.angry)
      cheeks[i].visible=sin(o.yaw+h.rotation.y)*sides[i]<.652
    }
    for(const {j,d,pivot,foot} of legs){
      const f=gait.feet[d*j===1?0:1]
      const reach=j===1?rear:0
      const paddle=swim*sin(5.913*t+j*1.416+d*1.571)
      // The shell rocks while the soles hold still. Fold the short sleeve
      // from its socket to the exact landing, preserving the swimming arc.
      const dir=w.dir-o.yaw
      const dry=1-Math.max(swim,reach)
      const socket=V(.306*d,.353,.487*j).applyQuaternion(body.quaternion).add(body.position)
      const target=V(.322*d+f.z*sin(dir),.086+f.y,.487*j+f.z*cos(dir))
      const sweep=V(d*.174*swim,-.257,.012).applyEuler(
        pivot.rotation.set(-1.165*reach-.63*j*swim+.679*paddle,0,d*.186*rear))
      target.lerp(socket.clone().add(sweep),1-dry)
      pivot.position.copy(socket)
      foot.position.copy(target)
      const axis=target.sub(socket)
      pivot.scale.y=axis.length()/.266
      pivot.quaternion.setFromUnitVectors(V(0,-1,0),axis.normalize())
      foot.rotation.set(.58*paddle-.35*j*swim-.263*reach,0,swim*d*.346)
    }
  }
  return {root,back:body,legs,pose,head:h,quad:true,height:size*1.363,muzzle:.398}
}

function carp(H,spec){
  const {name,size}=spec,fold=folds(H),root=group(H.scene),h=group(root,0,.681,.138)
  fold(h,0,0,-.265,orange,[[-.396,.12,.24],[-.287,.263,.436],[.022,.288,.56],[.269,.243,.438],[.356,.136,.32]])
  const tail=group(h,0,0,-.713),fins=[],eyes=[]
  for(const d of sides){
    const plane=group(tail,0,0,0)
    plane.scale.y=d
    patch(plane,0,0,.019*d,soft([[-.103,-.028],[.298,-.103],[.653,.415],[.278,.409],[.133,.232],[-.082,.074]],2),mandarin,(o,a,r,l)=>l(orange,.028,[.148,.053],[.472,.291]),pi/2)
    for(let i=0;i<3;i++)for(let j=-1;j<=1;j++)disk(h,d*(.285-j*j*.036),.163*j,-.147*i-.139+.064*j,.119,.118,(i+j)%2?'#ed7523':'#f7aa32').rotation.y=d*pi/2
    const m=group(h,d*.223,.026,.199);m.rotation.y=d*.713
    eyes.push(gloss(m,0,0,.021,.093))
    trim(m,-d*.006,.147,0,.114,.024,ink,.158*d)
    const hand=group(h,d*.209,-.159,.072)
    patch(hand,0,0,0,soft([[-.086,0],[-.116,-.296],[.063,-.393],[.127,-.104],[.083,.038]],2),mandarin,(o,a,r,l)=>{
      for(const q of sides)l(orange,.021,[q*.041,-.086],[q*.063,-.361])
    })
    fins.push(hand)
  }
  disk(h,0,-.049,.32,.097,.043,mandarin)
  const lip=disk(h,0,-.092,.314,.094,.033,mandarin)
  courtCap(h,fold,.306,.821,true)
  function pose(t,o){
    place(root,o,t)
    root.position.y+=.083*sin(2.653*t+o.phase)
    h.rotation.set(o.nod+.091*sin(2.871*t),o.focus,.047*cos(3.39*t)+o.tilt)
    look(eyes,t,o)
    lip.position.y=-.091-(o.open?.061:0)
    tail.rotation.y=.51*sin(t*6.43)
    for(const [i,m] of fins.entries()){
      m.rotation.x=-.397-.827*o.reach
      m.rotation.z=sides[i]*(.402-.636*o.reach+.124*sin(5*t))
    }
  }
  return {root,pose,head:h,height:1.33*size,fins}
}

function octopus(H,spec){
  const {name,size}=spec,fold=folds(H),root=group(H.scene),h=group(root,0,.988,0),eyes=[],arms=[]
  const c='#ed673c'
  fold(h,0,0,0,c,[[-.519,.302],[-.315,.413],[.074,.517],[.315,.408],[.457,.254],[.488,.163]])
  const hat=courtCap(h,fold,.417,1.018)
  hat.rotation.z=-.144
  disk(hat,.083,.097,.307,.056,.056,gold)
  for(const d of sides){
    eyes.push(gloss(h,d*.193,.032,.481,.129))
    disk(h,d*.314,-.126,.371,.076,.047,rose)
    for(let i=0;i<4;i++){
      const base=group(h,d*(.091+.078*i),-.373+.061*i,.239-.16*i)
      let last=base
      const limb=[]
      for(let j=0;j<7;j++){
        const m=group(last,0,j?-.148:0,0)
        const w=.118-.012*j
        fold(m,0,0,0,c,[[-.162,w*.81],[-.051,w],[.05,w]])
        disk(m,0,-.117,w,.036,.041,'#fec298')
        last=m;limb.push(m)
      }
      arms.push({base,d,i,limb})
    }
  }
  const mouth=group(h,0,-.196,.461)
  disk(mouth,0,0,0,.125,.118,'#fa925f')
  disk(mouth,0,0,.027,.076,.073,'#622833')
  function pose(t,o){
    place(root,o,t)
    const w=o.reach
    h.rotation.set(.191*o.nod,o.focus,o.tilt)
    h.position.y=1.171+.027*sin(t*3.725)+.173*w-o.down
    look(eyes,t,o)
    mouth.scale.setScalar(o.open?1+.344*o.level:.69+.13*cos(t*3))
    for(const {i,d,limb} of arms){
      const rise=(i>=2?w:.046)
      for(const [j,m] of limb.entries()){
        const tick=.129*sin(4.967*t-.779*j+i*2.079+d)
        m.rotation.z=d*(j?j<3?.127+.229*rise+tick:.711+.166*sin(t*4.47+i)-.684*rise:.114+.204*i+1.286*rise+tick)
        m.rotation.x=j?.093*sin(t*2.37-.821*j+i):.346*(i-1.5)
      }
    }
  }
  return {root,head:h,pose,height:size*1.694}
}
function guard(H,spec){
  const {name,size}=spec,fold=folds(H),root=group(H.scene)
  const h=group(root,0,.692,.031),eyes=[],claws=[],legs=[]
  fold(h,0,0,0,mandarin,[[-.352,.251,.148],[-.167,.576,.319],[.053,.639,.324],[.272,.379,.216]])
  disk(h,0,-.181,.321,.313,.139,inks.oat)
  disk(h,0,.04,.342,.081,.036,ink)
  for(const d of sides){
    const stem=group(h,d*.259,.152,0)
    trim(stem,0,.171,0,.105,.407,mandarin)
    disk(stem,0,.373,0,.173,.168,mandarin)
    eyes.push(gloss(stem,0,.373,.089,.128))
    for(let i=0;i<3;i++){
      const m=group(root,d*(.276+.116*i),.56+.023*i,.163-.195*i)
      const l=patch(m,0,0,0,soft([[-.142,0],[.081,.044],[.296,-.279],[.124,-.634],[.119,-.332]],1),mandarin)
      l.scale.x=d;legs.push({m,i,d})
    }
    trim(h,d*.462,.031,.237,.346,.151,navy,-d*.337)
    const m=group(h,d*.506,.052,.019)
    trim(m,d*.185,0,0,.564,.128,mandarin)
    const claw=group(m,d*.436,.077,.033)
    const pinch=patch(claw,0,0,0,soft([[-.194,-.137],[.105,-.142],[.197,.075],[.098,.267],[.048,.061],[-.019,.022],[-.061,.234],[-.212,.088]],1),mandarin)
    pinch.scale.x=d;claws.push(m)
    if(d<0){
      const standard=group(claw,0,-.032,-.072)
      trim(standard,0,.27,0,.063,1.568,gold)
      patch(standard,0,.992,0,leaf(.277,.352),gold)
    }
  }
  function pose(t,o){
    place(root,o,t);look(eyes,t,o)
    h.rotation.z=o.tilt
    h.position.y=.692+.027*sin(2*t)+.056*o.level
    for(const {m,i,d} of legs)m.rotation.z=d*.167*sin(o.walk.d*14.473+i*2.099)
    claws[0].rotation.z=.099*cos(2.432*t)
    claws[1].rotation.z=.151+1.063*o.reach+.113*sin(3*t)
  }
  return {root,pose,head:h,height:size*1.86}
}
function shrimp(H,spec){
  const {name,size}=spec,root=group(H.scene),h=group(root,0,1.147,.217),eyes=[]
  const c='#ff9b64'
  let back=root
  for(let i=0;i<6;i++){
    back=group(back,0,i?-.179:.914,i?-.097:.022)
    const r=.32-i*.027
    disk(back,0,0,0,r,r*.843,c)
    for(const d of sides){
      disk(back,r*.379*d,0,-.037,r*.763,r*.832,'#f78154').rotation.y=d*pi/2
      trim(back,d*r*.526,-.036,.126,.05,.286,'#c95541',-d*.311).rotation.x=-.98
    }
  }
  for(const d of sides){
    disk(back,d*.123,-.066,-.092,.146,.214,c).rotation.z=d*.655
    disk(h,d*.132,.003,.045,.264,.271,c)
    eyes.push(gloss(h,d*.156,.058,.104,.089))
    patch(h,0,.071,.046,soft([[0,0],[d*.303,.541],[d*.654,.627],[d*.487,.616],[d*.282,.441]],1),mandarin)
  }
  disk(h,0,.204,.029,.429,.176,navy)
  trim(h,.391,.222,.059,.279,.111,navy,.433)
  const brush=group(h,.244,-.371,.299)
  trim(brush,0,0,0,.051,.827,wood)
  patch(brush,0,-.376,.002,[[-.067,0],[.051,0],[.041,-.116],[-.083,-.219]],ivory)
  function pose(t,o){
    place(root,o,t);look(eyes,t,o)
    h.rotation.x=o.nod
    h.rotation.z=o.tilt
    brush.rotation.z=.725+.569*o.reach*sin(10.312*t)
    brush.rotation.x=-.471
    brush.position.y=-.354+.068*o.reach*cos(6.129*t)
  }
  return {root,head:h,pose,height:size*1.761,brush}
}
export const court={king:dragon,jara:turtle,doctor:carp,octo:octopus,crab:guard,painter:shrimp}
