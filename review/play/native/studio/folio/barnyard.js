import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales16'
import {folds} from './tide.js?v=tales16'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales16'

// Red Hen. The blue triangle at the nape folds into two dotted flaps.
// Each raised wing has its own shoulder, wrist and fan of primary feathers.
const tomato='#db3626',claret='#a42620',flame='#e84d17',sun='#ffcf27',oat='#ffefc8'
const white='#fff9e9',denim='#1374b7',corn='#f39711',jet='#392527',straw='#e2a333'
const sideAngle=Math.PI/2
function ribbon(g,x,y,z,k,c){
  const m=group(g,x,y,z)
  for(const d of sides){
    patch(m,0,0,.041,soft([[0,.023],[d*.131,.179],[d*.218,.123],[d*.194,-.094],[d*.038,-.013]],1),c,(o,a,r,l)=>l(shade(c,.663),.021,[0,0],[.176*d,.062]),d*.267)
    trim(m,d*.072,-.117,.012,.107,.232,c,d*.54)
  }
  disk(m,0,0,.076,.067,.084,shade(c,1.112))
  m.scale.setScalar(k)
  return m
}
function bonnet(h,fold){
  fold(h,0,0,-.162,denim,[[-.362,.176,.113],[-.224,.384,.196],[.041,.452,.214],[.274,.401,.197],[.412,.248,.134],[.453,.122,.066]])
  for(const d of sides){
    const m=group(h,d*.418,0,-.123)
    m.rotation.y=d*(sideAngle-.143)
    patch(m,0,0,0,soft([[-.121*d,-.397],[.517*d,.054],[-.078*d,.434],[-.238*d,.276],[-.244*d,.083],[-.194*d,-.16]],1),denim,(o,a,r,l)=>{
      for(const [x,y] of [[-.046,.261],[.091,.139],[.268,.061],[.092,-.033],[-.036,-.178]])o(white,x*d,y,.042)
      l('#09365e88',.013,[.416*d,.078],[.136*d,-.139],[-.092*d,-.291])
    })
    for(let i=0;i<3;i++)disk(h,d*(.358-.049*i),.187+.085*i,.141,.035,.033,white).rotation.y=d*.581
  }
  fold(h,0,-.357,-.017,denim,[[-.127,.253,.201],[-.061,.329,.239],[.038,.272,.223]])
  ribbon(h,0,-.437,.246,.913,denim)
}
function eyesWithWhites(h,x,y,z,r,turn,bird=false){
  const both=sides.map(d=>{
    const side=group(h,d*x,y,z)
    side.rotation.y=d*turn
    const whitePart=disk(side,0,0,0,r,r*1.226,white)
    const iris=disk(side,0,0,.024,.686*r,.894*r,jet,o=>o(white,-.184*r,.367*r,.201*r))
    const brow=disk(side,0,1.617*r,.019,1.016*r,.204*r,bird?'#982028':jet)
    const shut=disk(side,0,0,.031,r,.16*r,jet)
    const happy=patch(side,0,0,.031,soft([[-1,-.134],[-.926,.287],[-.294,.756],[.429,.65],[.98,.066],[1,-.316],[.404,.179],[-.201,.217]],1).map(([a,b])=>[a*r,b*r]),jet)
    return {d,side,whitePart,iris,brow,shut,happy}
  })
  return (t,o)=>{
    const blink=sin(1.944*t+o.phase)>.998||Math.max(o.shut,o.sleep)>.532
    for(const {d,iris,brow,shut,happy,whitePart} of both){
      happy.visible=o.joy>.584&&o.sleep<.33
      shut.visible=!happy.visible&&blink
      shut.rotation.z=-d*.227*o.sad
      whitePart.visible=iris.visible=!(happy.visible||blink)
      iris.position.x=.312*r*o.look
      iris.position.y=-.072*r-.201*o.nod*r
      iris.scale.y=1-.222*o.angry
      brow.visible=bird||o.sad+o.surprise+o.angry>.124
      brow.rotation.z=d*(-.537*o.sad+.516*o.angry-.052)
      brow.position.y=r*(1.537+.261*o.surprise-.161*o.sad)
    }
  }
}
function plumage(fold,parent,d,chick){
  const c=chick?'#ffdd4b':claret
  const shoulder=tube(fold,parent,c,chick?.123:.152,chick?.161:.148,1.242)
  const fan=group(parent),hand=group(parent)
  const length=chick?.281:.389
  fold(fan,0,0,0,c,[[-.129,.061,.073],[0,.163,.136],[length*.683,.136,.104],[length,.036,.038]])
  const tips=[]
  for(let j=0;j<3;j++){
    const feather=disk(fan,.08*(j-1),length*.643,.052,.073,.201+(j%2)*.042,j%2?shade(c,1.117):c)
    feather.rotation.y=d*.239
    tips.push(feather)
  }
  const anchor=group(parent)
  const fore=tube(fold,parent,c,.131,.089,1.106)
  const axis=V(0,1,0)
  return {d,hand,anchor,pose(a,p,raise,f){
    hand.position.copy(p)
    anchor.position.copy(a)
    const elbow=a.clone().lerp(p,.483)
    const extension=a.distanceTo(p)
    const delta=.176*clamp01(1.144-extension)
    elbow.x+=d*delta
    elbow.y+=.111*raise
    elbow.z-=.117*(1-raise)
    shoulder.place(a,elbow)
    fore.place(elbow,p)
    fan.position.copy(elbow)
    const q=V().subVectors(p,elbow)
    fan.scale.y=(q.length()+.053)/length
    fan.quaternion.setFromUnitVectors(axis,q.normalize())
    fan.rotateY(d*(.47+.414*raise))
    for(const [j,m] of tips.entries())m.rotation.z=(1-j)*(.21+.161*raise)+.079*f
  }}
}
const clamp01=x=>Math.max(0,Math.min(1,x))
function bird(H,spec){
  const {name,kind:k,size}=spec,fold=folds(H,.963)
  const chick=k==='chick',color=chick?sun:tomato,wing=chick?'#f2ad22':claret
  const root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  const tail=group(body,0,.258,chick?-.363:-.421)
  for(let i=-2;i<=2;i++){
    const m=group(tail,.073*i,.018,0)
    const L=chick?.233:.436
    disk(m,0,L*.812,0,chick?.071:.125,L,i%2?wing:chick?'#fcca29':'#b33221').rotation.y=.61*i
    m.rotation.set(-1.217+.131*i,.271*i,-.151*i)
  }
  fold(body,0,0,0,color,chick?[[-.152,.264,.244],[-.047,.401,.38],[.157,.433,.481],[.334,.328,.341],[.512,.149,.121]]:[[-.11,.239,.259],[.018,.392,.463],[.268,.511,.538],[.492,.467,.489],[.762,.294,.281],[.883,.221,.226]])
  if(!chick){
    const apron=group(body,0,0,0)
    const pts=soft([[-.213,.711],[.222,.714],[.311,.328],[.386,-.079],[.245,-.151],[0,-.181],[-.292,-.151],[-.393,-.079],[-.314,.296]],1)
    patch(apron,0,0,.556,pts,oat,(o,a,r,l)=>{
      l('#ecce9c',.012,[-.293,-.087],[0,-.126],[.312,-.089])
      l('#ecd299',.021,[-.338,.243],[.329,.236])
    })
    for(let i=-3;i<=3;i++)disk(apron,.099*i,-.131+.01*i*i,.568,.072,.078,oat)
    patch(apron,0,.173,.591,soft([[-.154,.051],[.154,.051],[.123,-.124],[0,-.171],[-.129,-.121]],1),denim,(o,a,r,l)=>l('#99d7ec',.011,[-.122,.011],[.12,.011]))
    for(const d of sides){
      const shoulder=group(body,d*.214,.749,.356)
      trim(shoulder,0,0,0,.113,.453,ivory,-d*.475).rotation.x=-.829
      patch(body,.286*d,.21,.538,soft([[0,.123],[d*.204,.096],[d*.113,-.254],[0,-.276]],1),oat,null,d*.927)
    }
  }
  fold(h,0,0,0,color,[[-.381,.126,.133],[-.296,.296,.309],[-.126,.391,.388],[.066,.421,.402],[.247,.358,.361],[.377,.256,.221],[.424,.121,.107]])
  if(!chick){
    bonnet(h,fold)
    for(let j=-1;j<=1;j++){
      const m=group(h,0,.399,-.126*j+.07)
      fold(m,0,0,0,flame,[[-.103,.039,.069],[.057,.116,.137],[.156-.016*j,.102,.116],[.213-.031*j,.044,.043]])
      m.rotation.x=-.423*j
      m.rotation.z=.319*j
    }
  }else{
    const c=name==='chick'?red:name==='sky'?denim:'#6da529'
    ribbon(h,-.091,.388,.205,1.023,c).rotation.z=.126
  }
  const chin=group(h,0,-.165,.377)
  const beak=group(h,0,-.086,.323)
  for(const d of sides){
    const m=group(beak)
    if(d<0)chin.add(m)
    m.position.z=d<0?-.033:0
    m.rotation.x=pi/2
    fold(m,0,0,0,d>0?'#ffb024':'#dc7f19',[[0,.151,.071],[.1,.137,.072],[.242,.02,.011]])
    if(!chick){
      disk(h,d*.06,-.29,.335,.078,.143,'#d94520').rotation.z=d*.323
      const blush=disk(h,d*.287,-.111,.287,.091,.088,'#ff9e97')
      blush.rotation.y=d*.643
    }
  }
  const tip=group(beak,0,.007,.24)
  const blink=chick?eyes(h,{x:.21,y:.024,z:.362,w:.048,height:.057,yaw:.55,cheek:.072}):eyesWithWhites(h,.194,.053,.367,.101,.481,true)
  const legs=[],limbs=[]
  for(const d of sides){
    const leg=hinge(fold,root,corn,corn,.059,.041,.037,1,.24)
    const foot=group(root)
    fold(foot,0,0,0,corn,[[-.049,.083,.149],[.007,.078,.134],[.069,.051,.081]])
    for(let j=-1;j<=1;j++){
      const toe=disk(foot,.078*j,-.023,.143,.039,.114,corn)
      toe.rotation.set(-1.424,j*.432,0,'YXZ')
    }
    legs.push({d,foot,leg})
    limbs.push({...plumage(fold,root,d,chick),foot})
  }
  function pose(t,o){
    const g=gait(o,chick?.357:.458,chick?.337:.413,.346)
    const sit=o.seat||0
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll,'YXZ')
    root.updateMatrixWorld(true)
    const pitch=o.lean+.044*g.env
    const bounce=.012*cos(t*3.46+o.phase)
    const yaw=(o.twist||0)-.16*sin(o.yaw)+.047*g.q
    const hip=chick?.391:.496
    const lift=(chick?.357:.458)-g.hip
    body.position.set(.027*g.q,hip-lift-o.down-.26*sit+bounce*.5,0)
    body.rotation.set(pitch,yaw,o.tilt+.043*g.q,'YXZ')
    tail.rotation.x=.359+.179*sin(3.608*t+o.phase)+.226*o.joy
    const point=(x,y,z)=>V(x,y,z).applyQuaternion(body.quaternion).add(body.position)
    h.position.copy(point(0,chick?.717:1.124,.161))
    h.position.y+=bounce+o.level*.047
    h.rotation.set(o.nod+.384*o.lean-.138,(o.focus||0)-.314*sin(o.yaw)+.181*o.look,o.tilt+.052*g.q+.038*sin(2*t+o.phase),'YXZ')
    if(o.feed)align(o,h,V(0,-.079,.56),o.feed,o.dip)
    blink(t,o)
    chin.rotation.x=.146+.689*Math.max(o.bite||0,o.open?o.level:0,o.surprise*.719)
    for(const [i,{foot,leg,d}] of legs.entries()){
      const f=g.feet[i]
      const a=o.walk.dir-o.yaw
      const p=V(d*.149+f.z*sin(a),.055+f.y,f.z*cos(a))
      p.lerp(V(d*.16,.19+d*.076,.158*d),o.fly)
      foot.position.copy(p)
      foot.rotation.set(.009*f.pitch+.28*o.fly,.073*d,0)
      leg.pose(point(d*.149,.007,.039),p)
      const m=limbs[i]
      const start=point(d*(chick?.331:.399),chick?.366:.577,-.032)
      const end=point(d*(chick?.478:.532),chick?.061:.158,.002+f.z*-.296+.086*sin(t*4.167))
      finger(o,root,i,end)
      const reach=start.distanceTo(end)
      m.excess=Math.max(0,reach-(chick?.842:1.066+.281*(o.carryHigh||0)))
      if(m.excess>0)end.lerp(start,m.excess/reach)
      m.armError=m.excess
      m.legError=leg.excess
      m.pose(start,end,Math.max(o.weights?.[i]||0,o.fly),g.q)
    }
  }
  return {root,body,head:h,tip,chin,legs,muzzle:.543,bird:true,height:size*(chick?1.614:2.286),rig:{limbs},pose}
}


// The three helpers sleep on their bellies, sit to answer, and free both
// front paws to carry food. The same bodies reach up to the kitchen sill.
const ginger='#efb64f',fur='#b0a091',charcoal='#4d3d39',blush='#ffa6a1',mud='#793d2b'
function spots(p,c,a){
  for(const [x,y,z,r,t] of a)disk(p,x,y,z,r,.867*r,c).rotation.y=t
}
function plumes(p,d,f){
  for(let i=0;i<4;i++)patch(p,0,.027*i,0,leaf(.114,.321),i%2?white:'#ffe6b3',null,.275*d).rotation.z=d*(.362+.229*i)
}
function muzzle(fold,h,k){
  const pig=k==='pig',dog=k==='dog'
  const g=group(h,0,-.102,.349)
  const jaw=group(g,0,-.049,.05)
  const lips=disk(jaw,0,0,.104,.094,.072,'#692323',o=>o('#fb817d',0,-.029,.067,.046))
  const smile=patch(jaw,0,-.017,.114,soft([[-.096,.031],[0,-.025],[.093,.025],[.047,-.039],[0,-.057],[-.064,-.032]]),jet)
  const tongue=group(jaw,0,-.026,.108)
  if(dog){
    disk(tongue,0,-.051,.039,.061,.082,'#f46f5c').rotation.x=.546
    trim(tongue,0,-.021,.061,.01,.062,'#c4433e')
  }
  if(pig){
    fold(g,0,.069,.081,'#fa947c',[[-.118,.117,.098],[-.046,.206,.131],[.076,.189,.133],[.153,.099,.079]])
    for(const d of sides)disk(g,d*.074,.086,.212,.027,.051,mud).rotation.y=d*.256
  }else{
    for(const d of sides)disk(g,.09*d,-.013,.058,.146,.107,white).rotation.y=d*.404
    if(dog)fold(g,0,.073,.174,'#332d2b',[[-.058,.054,.038],[-.012,.106,.084],[.071,.09,.061]])
    else patch(g,0,.047,.129,soft([[-.072,.043],[.072,.043],[0,-.052]],2),'#ef8d8d')
  }
  const tip=group(g,0,-.109,.198)
  return {tip,pose(t,o){
    const say=Math.max(o.open?o.level:0,o.surprise||0,o.bite||0,o.joy*.21)
    lips.visible=say>.134
    smile.visible=!lips.visible
    smile.rotation.z=o.sad>.29?pi:0
    jaw.position.y=-.079-.056*say
    jaw.scale.y=lips.visible?.597+.689*say:1
    tongue.visible=dog&&lips.visible&&o.joy>.583&&!o.bite&&o.sleep<.378
    tongue.rotation.z=.216*sin(t*6.14)
    jaw.rotation.x=-.18*say
  }}
}
function friend(H,spec){
  const {name,kind:k,size}=spec
  const pig=k==='pig',dog=k==='dog',cat=k==='cat'
  const c=pig?blush:dog?'#fff3d0':fur
  const fold=folds(H,.959)
  const root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  const x=pig?.426:.352,z=pig?.394:.334
  fold(body,0,0,0,c,[[-.221,.193,.183],[-.121,x*.962,z*.767],[.093,x,z],[.416,x*.916,z*.921],[.689,.244,.246],[.744,.169,.122]])
  const rear=group(body,0,.039,-.286)
  const tails=[]
  if(cat){
    for(let i=0;i<11;i++)tails.push(tube(fold,root,i%2?charcoal:fur,.094-.0017*i,.093-.0016*i))
  }else if(dog){
    rear.rotation.x=-.76
    fold(rear,0,0,0,white,[[0,.068],[.231,.116],[.427,.131],[.653,.033]])
    for(const d of sides)plumes(group(rear,0,.276,.033),d)
    disk(rear,.041,.317,.101,.083,.112,ginger)
  }else{
    const coil=bentStrip(fold,rear,'#e97675',21,()=>.033)
    coil(null,null,null,null,(u,v)=>v.set(.114*sin(u*2.97*pi),u*.173+.102*cos(u*2.97*pi),-.294*u))
  }
  fold(h,0,0,0,c,[[-.379,.201,.154],[-.269,.384,.269],[-.071,.461,.389],[.179,.421,.358],[.366,.303,.24],[.451,.136,.094]])
  const ears=[]
  for(const d of sides){
    const side=group(h,.329*d,.231,-.013)
    ears.push(side)
    if(pig){
      const ear=soft([[-.119,0],[-.139,.161],[.024,.314],[.187,.294],[.244,.203],[.117,.155],[.092,-.084]],1)
      patch(side,0,0,.031,ear.map(([x,y])=>[x*d,y]),'#ff9692')
      patch(side,0,0,.067,soft([[-.057,.227],[.126,.221],[.106,-.069],[-.112,-.006]].map(([x,y])=>[x*d,y]),1),'#e47859')
      patch(side,0,0,.095,soft([[-.037,.294],[.213,.247],[.273,.061],[.062,.124],[-.071,.173]].map(([x,y])=>[x*d,y]),1),blush)
    }else if(cat){
      patch(side,0,0,.079,soft([[-.218,.076],[.081,.376],[.189,-.091],[-.059,-.169]].map(([x,y])=>[d*x,y]),1),fur)
      patch(side,0,0,.104,[[-.146,.062],[.061,.263],[.126,-.014]].map(([x,y])=>[d*x,y]),'#f5a39c')
      for(let j=0;j<3;j++){
        const shape=soft([[-.06,.034],[-.091,.126],[0,0],[.024,-.191],[-.039,-.109]].map(([x,y])=>[d*x,y]),1)
        patch(h,d*(.109+.046*j),.39-.048*j,.171+.029*j,shape,charcoal,null,d*.166)
        patch(h,d*.392,.108-j*.093,.192,[[-.123,-.033],[.06,.074],[.056,-.016]].map(([x,y])=>[d*x,y]),charcoal,null,d*.724)
        patch(body,d*.268,.124+.107*j,-.164,[[0,-.189],[.182,.211],[.061,.286]].map(([x,y])=>[d*x,y]),charcoal,null,-d*.453)
        trim(h,d*.314,-.137-.049*j,.368,.283,.016,jet,d*(.167-.211*j))
      }
    }else{
      if(d===-1){
        patch(side,0,0,0,soft([[-.141,.093],[-.046,.323],[.14,.46],[.184,.143],[.078,-.113]],1),c)
        patch(side,0,0,.033,soft([[-.094,.096],[.132,.348],[.114,.069]]),'#ffa298')
        disk(side,.066,.301,.076,.243,.127,ginger).rotation.z=.255
      }else{
        fold(side,.062,-.183,0,c,[[-.341,.083,.076],[-.263,.19,.148],[-.09,.175,.156],[.196,.13,.108],[.274,.077,.037]])
        spots(side,ginger,[[.058,-.306,.146,.066,.168],[.141,-.156,.141,.058,.208],[.056,-.038,.128,.071,.157],[.211,-.268,.028,.071,1.3]])
      }
    }
    const cheek=disk(h,d*.321,-.101,.283,.083,.079,pig?'#f68b89':'#ff9b93')
    cheek.rotation.y=d*.677
    const flank=group(body,(x-.005)*d,.089,-.008)
    flank.rotation.y=d*sideAngle
    if(!cat){
      spots(flank,pig?mud:ginger,[[-.041*d,.062,-.019,pig?.138:.099,0],[.093*d,.115,-.039,.104,d*.239],[.106*d,-.067,-.007,.063,d*.11],[-.034*d,.291,-.058,.082,0]])
      if(dog)disk(h,d*.156,.116,.33,.145,.217,ginger).rotation.y=d*.417
    }
  }
  if(!pig){
    disk(body,0,.211,z,.232,.314,white)
    fold(body,0,.678,0,cat?'#ecac2d':denim,[[-.093,.291,.293],[.016,.261,.261]])
    if(cat)disk(body,0,.536,.326,.072,.079,gold,(o,a,r,l)=>{o(wood,0,-.011,.018);l(wood,.012,[0,-.021],[0,-.079])})
  }
  const blink=pig?eyes(h,{x:.212,y:.038,z:.351,w:.047,height:.056,yaw:.415,cheek:0}):eyesWithWhites(h,.206,.046,.373,.092,.51)
  const lips=muzzle(fold,h,k)
  const limbs=[],feet=[]
  for(const d of sides){
    for(const hand of [false,true]){
      const cuff=group(root),dye=pig?mud:cat?white:c
      if(pig){
        fold(cuff,0,0,0,mud,[[-.097,.104,.108],[.074,.093,.086],[.094,.074,.071]])
        trim(cuff,0,-.046,.109,.012,.085,'#492425')
      }else{
        fold(cuff,0,0,0,dye,[[-.097,.091,.102],[-.036,.127,.154],[.072,.109,.118],[.116,.076,.063]])
        for(let i=-1;i<=1;i++)disk(cuff,.062*i,-.032,.097,.05,.057,white).rotation.y=i*.523
      }
      const joint=hinge(fold,root,c,c,hand?.111:.133,hand?.112:.129,.089,hand?-1:1,hand?.344:.29)
      if(hand)limbs.push({d,hand:cuff,foot:feet[limbs.length].foot,joint})
      else feet.push({d,foot:cuff,joint})
    }
  }
  function pose(t,o){
    const g=gait(o,.474,.394,.369)
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll,'YXZ')
    root.updateMatrixWorld(true)
    const sit=o.seat||0,prone=o.prone||0,low=o.sniff||0,down=Math.max(prone,low)
    const gasping=.019*sin(4.381*t+o.phase)
    body.rotation.set(o.lean-.197*sit+1.392*down,-.248*sin(o.yaw)+.071*g.q+(o.twist||0),o.tilt+.03*g.q,'YXZ')
    body.position.set(0,.092+g.hip-.299*sit-(pig?.147:.209)*prone-o.down+.046*low+gasping*.349,-.431*down)
    const point=(x,y,z)=>V(x,y,z).applyQuaternion(body.quaternion).add(body.position)
    h.scale.setScalar(cat?1.098:dog?1.079:1.036)
    h.position.copy(point(0,.999,.11))
    h.position.y+=.101*prone+.076*low+gasping
    h.rotation.set(o.nod-.133+.167*o.lean,(o.focus||0)-.263*sin(o.yaw)+.211*o.look,o.tilt+.079*g.q+.061*sin(t*2.41)*o.joy,'YXZ')
    blink(t,o)
    lips.pose(t,o)
    for(let i=0;i<2;i++){
      const d=sides[i],f=g.feet[i],angle=o.walk.dir-o.yaw
      ears[i].rotation.z=-d*(.034+gasping+.154*g.env*g.q+.113*o.sad+.276*(o.ear||0))
      ears[i].rotation.x=.158*g.q*g.env+.1*o.joy
      const a=point(.169*d,.034,0)
      const q=V(.167*d+sin(angle)*f.z,.101+f.y,cos(angle)*f.z)
      q.lerp(V(d*.289,.107,.419),sit)
      q.lerp(V(d*.218,.102,-.631),down)
      q.lerp(V(.19*d,.194+.082*d,.093+.253*d),o.fly)
      feet[i].foot.position.copy(q)
      feet[i].foot.rotation.set(f.pitch*.009-.126*sit,.129*d,0)
      feet[i].joint.pose(a,q)
      const hand=limbs[i].hand
      const base=point(.287*d,.529,.04)
      const p=point(.364*d,.076,.337-.687*f.z)
      p.lerp(V(.288*d,.247,.393),sit)
      p.lerp(V(.271*d,.119,.697),prone)
      p.lerp(V(.227*d,.106,.264),low)
      finger(o,root,i,p)
      const length=base.distanceTo(p)
      limbs[i].excess=Math.max(0,length-.786)
      if(length>.786)p.lerp(base,1-.786/length)
      hand.position.copy(p)
      hand.rotation.set(-.49*(o.weights?.[i]||0),.211*d,0)
      limbs[i].joint.pose(base,p)
      limbs[i].armError=limbs[i].excess
      limbs[i].legError=feet[i].joint.excess
    }
    const wag=.33*sin(t*(dog?10.39:3.614)+o.phase)*(1-o.sleep)
    if(cat){
      const at=u=>point(.056+.347*u+.112*sin(pi*u)+wag*u*.371,.102+.744*u-.643*prone*u,-.227-.892*u+.456*u*u)
      tails.forEach((tail,i)=>tail.place(at(i/11),at((i+1)/11)))
    }else rear.rotation.set(dog?-.987+.114*wag:-.344,0,.313+wag)
  }
  return {root,body,head:h,rig:{limbs},feet,ears,tip:lips.tip,pose,muzzle:.53,height:size*2.029}
}
export function barnyard(H,spec){
  return has(spec.kind,'hen chick')?bird(H,spec):friend(H,spec)
}

