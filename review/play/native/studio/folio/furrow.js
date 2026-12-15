import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales21'
import {folds} from './tide.js?v=tales21'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales21'

import {harness,puppyFace} from './puppy.js?v=tales21'

// Turnip · tn2_dog, tn2_cat and tn2_mouse each have different ways of
// bracing. The front feet only change to hands when the hips take the load.
const milk='#fff6e2',toast='#f4b455',tabby='#ffbf36',stripe='#eb7117',umber='#896f61'
const cocoa='#362029',hush='#ffd49f',pink='#f9969a'
function tabbyOrMouse(h,fold,mouse,c){
  const r=mouse?.323:.389
  fold(h,0,0,0,c,[[-.33,.136,.157],[-.206,r*.882,.255],[.012,r,.312],[.186,r*.863,.268],[.295,.189,.174],[.333,.097,.083]])
  const muzzle=group(h,0,-.078,.134)
  muzzle.rotation.x=pi/2+.073
  const end=mouse?.556:.386
  fold(muzzle,0,0,0,mouse?umber:hush,[[0,.276,.196],[.157,.222,.121],[end-.159,.086,.063]])
  const bib=group(muzzle,0,0,.043)
  fold(bib,0,0,0,mouse?'#ffe0aa':'#ffde91',[[0,.253,.129],[.179,.197,.085],[end-.163,.084,.057]])
  const nose=group(h,0,-.064,end)
  fold(nose,0,0,0,mouse?cocoa:'#e16676',[[-.057,.03],[-.006,.077,.058],[.046,.051]])
  disk(nose,-.018,.017,.051,.017,.013,mouse?'#938a92':'#ffb4b5')
  const blink=eyes(h,{x:mouse?.202:.232,y:.027,z:.267,w:mouse?.049:.051,yaw:.806,cheek:mouse?.075:.081,iris:cocoa})
  const ears=[]
  for(const d of sides){
    const ear=group(h,d*(mouse?.301:.23),mouse?.278:.211,mouse?-.158:-.046)
    if(mouse){
      fold(ear,0,0,0,c,[[-.301,.102,.054],[-.15,.249,.089],[.012,.301,.106],[.183,.241,.087],[.302,.089,.036]])
      disk(ear,0,.001,.082,.305,.309,c)
      disk(ear,0,0,.107,.231,.23,pink)
      disk(ear,-.044,.138,.133,.071,.026,'#ffb8ac',null).rotation.z=.44
    }else{
      fold(ear,0,0,0,c,[[-.099,.179,.131],[.126,.189,.114],[.366,.024,.041]])
      patch(ear,0,0,.118,soft([[-.114,.056],[.124,.03],[.02,.316]],1),pink)
      for(let i=0;i<2;i++)disk(h,d*(.066+.104*i),.229-.029*i,.221,.032,.092,stripe).rotation.set(-.434,d*.425,d*(.231+.47*i))
    }
    ears.push(ear)
    for(let i=-1;i<=1;i++){
      const l=trim(h,d*(mouse?.185:.34),-.133+.048*i,mouse?.451:.295,mouse?.186:.242,mouse?.009:.014,mouse?'#b08c6e':'#784327',d*.253*i)
      l.rotation.y=d*.376
    }
  }
  const jaw=group(h,0,-.17,end-.077)
  const open=disk(jaw,0,0,.008,.107,.069,cocoa,o=>o(pink,0,-.031,.073,.034))
  const smile=patch(jaw,0,0,.016,soft([[-.119,.046],[-.052,-.014],[0,-.021],[.055,-.012],[.118,.046],[.097,-.026],[0,-.068],[-.086,-.026]],1),cocoa)
  return {nose,blink,ears,jaw,pose(o){
    const talk=o.open||o.joy>.56||o.surprise>.531||o.call>.23
    open.visible=!!talk;smile.visible=!talk
    open.scale.y=.624+.321*o.joy+.741*o.level+.578*(o.call||0)
    jaw.rotation.set(-.431,0,!talk&&o.sad+o.angry>.444?pi:0)
  }}
}
function tailRibbon(fold,parent,mouse,cat,c){
  const g=group(parent),tip=group(parent)
  // The bands bend with the ginger tail. Eight adjoining sleeves on a
  // common curve keep all the rings together when the mouse tugs on it.
  const strips=[]
  const radius=u=>mouse?.042-.024*u:cat?.077+.045*sin(u*pi*.821)-.066*u**21:.07+.094*sin(u*pi*1.113)-.008*u
  const boundaries=cat?[0,.116,.247,.421,.536,.678,.78,1]:[0,1]
  for(let i=1;i<boundaries.length;i++){
    const a=boundaries[i-1],b=boundaries[i]
    const strip=bentStrip(fold,g,cat&&!(i%2)?stripe:c,cat?4:mouse?28:13,u=>radius(mix(a,b,u)))
    strips.push({a,b,strip})
  }
  function pose(start,end,w,flop,t){
    const sample=(u,p)=>{
      if(mouse){
        if(u<.59){
          const v=u/.59
          p.set(.088*sin(v*3.74),-.07*sin(pi*v)+.268*v*v,-.154*v-.42*sin(v*1.571))
        }else{
          const z=(u-.59)/.41
          p.set(-.05,.268+.284*z+.175*sin(4.68*z),-.574-.176*(1-cos(5.02*z)))
        }
        p.x+=.055*sin(t*3.19)*u
        if(flop)p.y=Math.max(-start.y+.047,p.y)
      }else{
        const sway=sin(t*(cat?3.67:7.32))
        const x=(cat?.105:.216)*sway*u
        const y=(cat?.979:.744)*u**1.38+.093*sin(t*5.89)*u*u
        p.set(x,y,-.203*u-.416*sin(u*(cat?2.93:2.817)))
        p.lerp(V(.349*u,.446*u*u,-.193*u-.145*sin(pi*u)),flop)
        if(w)p.lerp(V().subVectors(end,start).multiplyScalar(u).add(V(0,.09*sin(pi*u),-.069*sin(pi*u))),w)
      }
      return p.add(start)
    }
    for(const {a,b,strip} of strips)strip(null,null,null,null,(u,p)=>sample(mix(a,b,u),p))
    sample(1,tip.position)
  }
  return {tip,g,pose}
}
export function harvestPet(H,{name,size}){
  const dog=name==='dog',cat=name==='cat',mouse=name==='mouse'
  const c=dog?milk:cat?tabby:umber
  const root=group(H.scene),fold=folds(H),body=group(root),neck=group(root),h=group(root)
  root.name=name
  if(mouse){
    fold(body,0,0,0,c,[[-.218,.178,.149],[-.057,.267,.271],[.109,.269,.283],[.307,.218,.201],[.542,.117,.138]])
    fold(body,0,0,.129,'#ffe3ae',[[-.201,.138,.095],[.013,.226,.196],[.164,.219,.186],[.414,.136,.112]])
  }else{
    fold(body,0,0,0,c,[[-.239,.108,.121],[-.138,.244,.229],[.008,.281,.27],[.185,.274,.261],[.39,.253,.227],[.656,.278,.272],[.823,.242,.214],[.907,.116,.15]])
    for(const d of sides){
      const flank=group(body,d*.267,.008,-.012)
      flank.rotation.y=d*pi/2
      if(dog){
        for(const [x,y,r,z] of [[0,.053,.079,.011],[.123,-.041,.057,-.021],[-.092,-.071,.046,-.018],[-.137,.389,.054,-.053],[.138,.408,.049,-.06]]){
          patch(flank,x,y,z,petal(6,0,0,r,r*1.112,.622),toast)
        }
      }else for(let i=0;i<3;i++){
        const side=group(flank,d*.095,.061+i*.206,-.024-.013*i)
        side.rotation.y=d*.471
        patch(side,0,0,0,soft([[d*.13,-.069],[d*.179,.085],[-d*.092,.054],[-d*.211,-.003],[-d*.081,-.031]],1),stripe)
      }
    }
    if(dog)harness(body,fold)
  }
  fold(neck,0,0,0,c,[[-.166,.176,.138],[.106,.202,.176],[.421,.129,.154]])
  const face=dog?puppyFace(h,fold):tabbyOrMouse(h,fold,mouse,c)
  if(dog){
    // The far ear has a white standing shell, a warm inner cut and one
    // small folded tip. It must still read as an ear when seen edge-on.
    const ear=face.ears[1]
    ear.clear()
    fold(ear,0,0,0,milk,[[-.136,.139,.108],[.137,.169,.098],[.384,.066,.045],[.417,.041,.04]])
    const inside=group(ear)
    patch(inside,0,0,.101,soft([[-.117,.069],[.108,.045],[.013,.359]],1),'#ffb5a2')
    const tip=group(ear,0,.373,.007)
    tip.rotation.x=-.664
    fold(tip,0,0,0,toast,[[-.129,.071,.043],[-.034,.136,.071],[.035,.081,.035]])
  }
  h.scale.setScalar(dog?1.109:mouse?.966:1.089)
  const {tip,g:tail,pose:curve}=tailRibbon(fold,root,mouse,cat,c)
  const limbs=[],legs=[]
  for(const d of sides){
    const limb={}
    for(const fore of [true,false]){
      const paw=group(root),m=group(paw)
      m.scale.setScalar(mouse?.767:cat?.946:1)
      fold(m,0,0,.03,mouse?pink:c,[[-.065,.088,.131],[.014,.116,.148],[.085,.081,.107]])
      for(let j=-1;j<=1;j++)disk(m,.058*j,-.007,.158-.022*Math.abs(j),.043,.053,mouse?'#ffa59f':dog?milk:'#ffca64')
      disk(m,.003,-.062,.042,.064,.08,mouse?'#dc7b70':pink).rotation.x=pi/2
      const leg=hinge(fold,root,c,c,fore?.086:.144,.086,mouse?.048:.069,fore?-1:1,fore?(mouse?.304:.396):(mouse?.247:.313))
      legs.push({fore,d,paw,leg,i:d>0?1:0})
      limb[fore?'hand':'foot']=paw
      Object.defineProperty(limb,fore?'armError':'legError',{get:()=>leg.excess})
    }
    limbs.push(limb)
  }
  function pose(t,o){
    const {walk,yaw,lean,tilt,nod,look,focus,sad,angry,fly,down,
      brace=0,sit=0,flop=0,bark=0,earsUp=0,tug=0,ready=0,reachUp=0}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const g=gait(o,mouse?.374:.46,mouse?.413:.494,.274)
    const free=1-Math.max(sit,flop,brace,ready)
    const lunge=mouse?0:.37
    const height=g.hip+(mouse?.037:.092)-down
    const hip=V(0,mix(height,mouse?.204:.255,sit),-lunge+.114*brace+.187*sit)
    hip.lerp(V(0,mouse?.219:.267,mouse?0:.148),flop)
    const pitch=(mouse?.084:1.456)+lean*.514-.449*brace*(mouse?.11:1)-(mouse?.297:.941)*sit-(mouse?.344:1.19)*ready
    const r=mix(pitch,mouse?-.899:-.95,flop),len=mouse?.402:.708
    const shoulders=V(.012*g.q,len*cos(r)+.009*sin(t*5.673),len*sin(r)).add(hip)
    body.position.copy(hip);body.rotation.set(r,0,-.067*g.q)
    const start=hip.clone().add(V(0,mouse?-.054:.052,mouse?-.19:-.149))
    curve(start,tug?root.worldToLocal(o.tailToward.clone()):null,tug,flop,t)
    const glance=.217*bark+.225*earsUp
    h.position.copy(shoulders).add(V(0,mouse?.306:.372,mouse?.067:.231))
    h.position.z+=.079*lean-.129*(brace+sit+ready)+.047*flop-(dog?.206:.117)*brace
    h.position.y+=-.089*lean+.051*bark+.022*sin(t*4.82)
    h.rotation.set(-.084+nod+.153*lean-.232*bark-.329*flop+.106*sad,-.412*sin(yaw)+.149*look+focus,tilt+.072*g.q+.074*flop,'YXZ')
    neck.position.copy(shoulders)
    neck.rotation.x=Math.atan2(h.position.z-shoulders.z,h.position.y-shoulders.y)
    neck.scale.y=h.position.distanceTo(shoulders)/.389
    for(const [i,ear] of face.ears.entries()){
      const d=sides[i],flick=.092*cos(t*5.337+i)+.158*g.q
      ear.rotation.set(dog?.114-.317*fly:.057*sin(t*5.21+i),d*(dog?.244:.516),
        d*(dog?.229+(i===1?1.176:0)+glance+.191*fly+flick-.493*sad:mouse?.344*earsUp+.182*flop+flick:-.187+flick*.572-.421*angry))
    }
    if(dog){
      face.ears[1].rotation.set(-.177*fly,.568,-.36-.193*glance+.211*sad+.114*g.q+.039*sin(t*6.522))
      face.jaw.rotation.x=.057+o.level*.325+.592*bark+.217*o.joy
      face.tongue.visible=o.joy+bark>.593
      face.curl(V(),V(0,.019,.104),V(0,-.073,.203),V(0,-.07,.184))
    }else face.pose(o)
    face.blink(t,o)
    for(const {fore,d,leg,paw,i} of legs){
      const a=(fore?shoulders:hip).clone()
      if(fore&&!mouse)a.y-=.084*sit
      a.x+=d*(mouse?.141:.161)
      const step=g.feet[fore?1-i:i]
      const q=V(a.x+step.z*sin(walk.dir-yaw), .067+step.y,(fore?.492:-lunge)+step.z*cos(walk.dir-yaw))
      if(!fore){
        q.z+=mouse?.036:.051
        q.z+=(d*.176+.045)*brace+.124*sit+.171*ready
        if(fly)q.lerp(a.clone().add(V(.02*d,-.224,-.349*fly)),fly)
        q.lerp(V(d*.164,.255+.172*(1+d)*.5+.088*reachUp,mouse?.37:.548),flop)
      }else{
        if(mouse)q.set(d*.169,.558+step.y,.294+step.z*.367)
        else{
          q.lerp(V(d*.197,.073,.184),sit)
          q.lerp(a.clone().add(V(.062*d,-.178+.436*reachUp,.428)),ready)
          if(fly)q.lerp(a.clone().add(V(.049*d,-.197+.102*d*sin(9.22*t),.445)),fly)
        }
        q.lerp(a.clone().add(V(.071*d,.297+.141*d*reachUp,.31)),flop)
        finger(o,root,i,q)
      }
      leg.pose(a,q,fore&&!mouse?.299+.091*brace+.028*ready:undefined)
      paw.position.copy(q)
      paw.rotation.set(-step.pitch*pi/180*free-.161*fly-(fore?.42:-.042)*brace-(fore?.642:1.114)*flop,.052*d,0)
    }
  }
  return {root,body,head:h,nose:face.nose,tail,tailEnd:tip,pose,rig:{limbs},quad:!mouse,muzzle:dog?.481:mouse?.501:.379,height:size*1.766}
}
