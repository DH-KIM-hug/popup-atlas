import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {gaitAt} from '../../cast/rig.js'
import {tube,bentStrip,hinge,eyes,gait,align,finger} from './marionette.js?v=tales29'

const pine='#336844',pear='#acd042',wheat='#ffe8b8',pink='#ffa099'
function toeFan(parent,r,c){
  const g=group(parent)
  disk(g,0,.018,.001,.784*r,.754*r,c)
  for(let j=-1;j<=1;j++){
    const joint=group(g)
    joint.rotation.z=j*.665
    trim(joint,0,r*.838,0,.519*r,1.827*r,c)
    disk(joint,0,1.693*r,.004,.455*r,.532*r,c)
  }
  return g
}
function frogEyes(h,c){
  const pairs=[]
  for(const d of sides){
    const eye=group(h,.327*d,.216,.113)
    eye.rotation.y=.29*d
    disk(eye,0,0,0,.201,.218,c)
    disk(eye,0,0,.041,.156,.167,ivory)
    const pupil=disk(eye,0,0,.069,.082,.091,ink,o=>o(ivory,-.034,.031,.019))
    const spiral=disk(eye,0,0,.069,.127,.128,ivory,(o,a,r,l)=>{
      const points=Array.from({length:32},(_,i)=>[.00356*i*sin(i*.43),.00356*i*cos(i*.43)])
      l(ink,.022,...points)
    })
    const lid=patch(eye,0,-.016,.087,soft([[-.107,.059],[0,-.041],[.103,.053],[.093,-.007],[.031,-.066],[-.034,-.066],[-.086,-.035]],1),ink)
    const squeeze=group(eye,0,0,.074)
    for(const sign of sides)trim(squeeze,0,.043*sign,0,.041,.156,ink,sign*d*.859)
    const brow=trim(eye,0,.186,.049,.136,.027,ink)
    pairs.push({pupil,spiral,lid,squeeze,brow,d})
  }
  return (t,o)=>{
    const {joy,surprise,shut,sleep,look,dizzy=0,sad,blow=0}=o
    const closed=shut>.43||sleep>.42||joy>.72||(t+o.phase)%3.812<.139
    for(const {pupil,spiral,lid,squeeze,brow,d} of pairs){
      spiral.visible=dizzy>.051
      spiral.rotation.z=t*6.701
      squeeze.visible=!spiral.visible&&blow>.516
      lid.visible=!spiral.visible&&!squeeze.visible&&closed
      lid.rotation.z=joy>.729&&!sleep?pi:.17*d*sad
      pupil.visible=!lid.visible&&!squeeze.visible&&!spiral.visible
      pupil.position.set(.049*look-.027*d,.017+.04*(o.gaze||0),.079)
      pupil.scale.setScalar(1+.174*surprise)
      brow.visible=sad+o.angry+surprise>.193
      brow.rotation.z=d*(o.angry*.508-sad*.575)
    }
  }
}
export function frog(H,spec){
  const {id,name,size}=spec
  const mom=name==='mom',uncle=name==='uncle',prince=id==='frog_prince'
  const c=mom?'#517e3e':prince||uncle?pine:pear
  const chest=prince?'#a2bd4d':wheat
  const root=group(H.scene)
  root.name=name
  const fold=folds(H)
  const body=group(root)
  fold(body,0,0,0,c,[[-.41,.23,.18],[-.312,.391,.323],[-.033,.46,.373],[.258,.414,.31],[.382,.314,.22]])
  const bib=group(body,0,-.022,.246)
  fold(bib,0,0,0,chest,[[-.348,.119,.081],[-.294,.228,.112],[-.166,.321,.154],[.003,.343,.164],[.184,.305,.151],[.288,.216,.126],[.34,.109,.104]])
  const h=group(root)
  fold(h,0,0,0,c,[[-.322,.21,.172],[-.212,.452,.297],[.017,.564,.362],[.178,.436,.298],[.251,.251,.216]])
  const blink=frogEyes(h,c)
  if(id==='kongjwi')for(const d of sides){
    for(let j=0;j<4;j++)disk(body,.364*d,-.211+j*.113,.227,.038,.051,'#587c21').rotation.y=.57*d
    for(let j=0;j<2;j++)disk(h,(j?.138:.061)*d,.206-j*.082,.262+j*.05,.041,.04,'#5d8023')
  }
  const cheeks=[]
  for(const d of sides){
    const a=group(h,d*.367,-.069,.26)
    a.rotation.y=.471*d
    disk(a,0,0,0,.102,.11,pink)
    cheeks.push(a)
    disk(h,d*.064,.036,.356,.021,.025,'#293724')
    if(mom){
      const m=patch(h,d*.013,.227,.236,leaf(.196,d===-1?.347:.267),d<0?'#9cc342':'#6f9b33',(o,a,r,l)=>l('#3b7324',.016,[0,0],[0,.216]))
      m.rotation.z=-.619*d
    }
    if(uncle){
      const wing=group(h,0,-.352,.346)
      wing.scale.x=d
      patch(wing,0,0,0,soft([[.016,.027],[.183,.131],[.206,.077],[.19,-.127],[.058,-.048]],1),'#8d4425')
      disk(wing,0,0,.019,.058,.064,'#623633')
    }
  }
  const lips=group(h,0,-.081,.358)
  const smile=patch(lips,0,0,0,soft([[-.182,.053],[-.102,-.018],[.016,-.037],[.121,.008],[.178,.063],[.142,-.028],[.061,-.083],[-.062,-.089],[-.147,-.029]],1),ink)
  const open=disk(lips,0,-.013,.027,.123,.117,'#5a242b',o=>o('#eb757a',-.006,-.062,.078,.035))
  const limbs=[]
  for(const d of sides){
    const foot=toeFan(root,.097,c),hand=toeFan(root,.081,c)
    const upper=tube(fold,root,c,.143,.119,.846)
    const lower=tube(fold,root,shade(c,.894),.116,.07,.986)
    const elbow=hinge(fold,root,c,c,.091,.083,.068,1,.287)
    limbs.push({foot,hand,upper,lower,elbow,d,armError:0,legError:0})
  }
  const anchor=group(h,0,-.088,.391)
  function pose(t,o){
    const {yaw,lean,fly,down,nod,sad,roll,level,tilt,shut,sleep,puff=0,blow=0,croak=0}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,roll,'ZXY')
    const q=sin(t*2.628+o.phase)
    const swell=puff+.081*croak
    const height=.48+.327*swell+.015*q-down-.088*sleep+.139*fly
    body.position.set(0,height,0)
    body.rotation.x=.441*lean+.398*sleep+.089*fly
    body.scale.set(1+1.323*swell,1+.837*swell+.036*q,1+.922*swell)
    bib.scale.set(1+.017*swell,1+.031*swell,1+.061*swell)
    h.position.set(0,height+.439+.443*swell+.023*q-.216*sleep-.086*lean,.129+.24*lean+.331*sleep+.157*fly+.193*swell)
    h.rotation.set(-.061+nod+.517*lean+.253*sleep+.073*level,-.36*sin(yaw)+.063*o.look+o.focus,tilt-.29*sleep,'YXZ')
    for(const m of cheeks)m.scale.setScalar(1+.671*blow+.193*croak)
    blink(t,o)
    open.visible=!sleep&&!!(o.open||o.surprise>.381||croak>.164||blow>.284||o.joy>.753)
    smile.visible=!open.visible
    smile.rotation.z=sad>.411?pi:0
    open.scale.set((blow>.39?.364:1)+.128*level,(blow>.39?.38:.55)+.64*Math.max(level,croak,o.surprise))
    for(const [i,{foot,hand,upper,lower,elbow,d}] of limbs.entries()){
      const hip=V((.27+.348*swell)*d,height-.124-.211*swell,-.053)
      const knee=V((.584+.638*swell+.137*fly)*d,.378+.141*swell-.66*down-.063*sleep+.068*fly,.077-.171*fly)
      const ankle=V((.442+.586*swell+.431*fly)*d,.068-.121*fly,.17-.746*fly)
      upper.place(hip,knee)
      lower.place(knee,ankle)
      foot.position.copy(ankle)
      foot.rotation.set(1.49+.951*fly,.216*d,-.643*d)
      const shoulder=V(d*(.353+.536*swell),height+.177+.102*swell,.186+.279*swell)
      const p=V((.314+.383*swell+.391*fly)*d,.154-.091*sleep+.94*fly,.34+.235*swell+.158*fly)
      if(puff)p.lerp(V(d*(.294+.321*swell),height-.081,.416+.423*swell),Math.min(1,1.52*puff))
      if(sleep)p.lerp(V(.233*d,.126,.567),sleep)
      finger(o,root,i,p)
      elbow.pose(shoulder,p)
      hand.position.copy(p)
      const high=ease(p.y,shoulder.y-.217,shoulder.y+.216)
      hand.rotation.set(-1.022*(1-high),.132*d,-d*(2.653-1.998*high))
    }
  }
  return {root,head:h,pose,rig:{limbs},muzzle:.378,anchor,body,height:size*1.358}
}


const clay='#bd612d',cocoa='#663625',jet='#462f2e',cream='#f6c88a'
function horns(fold,parent,d){
  const m=group(parent,d*.288,.278,-.031)
  const horn=bentStrip(fold,m,ivory,12,u=>.096*(1-u*u)+.009)
  horn(V(),V(d*.244,.051,.042),V(d*.332,.314,.061),V(d*.143,.451,.12))
  return m
}
// Back light the animal one group at a time. The close look at a hoof,
// horn or tail is made by revealing the part on the same moving figure.
function shadowInks(root,names){
  const groups=new Map()
  const collect=(m,key)=>{
    key=names.get(m)||key
    if(m.isMesh){
      const clone=src=>{
        if(!src.color)return src
        const mat=src.clone()
        if(!groups.has(key))groups.set(key,[])
        groups.get(key).push([mat.color,src.color.clone()])
        return mat
      }
      m.material=Array.isArray(m.material)?m.material.map(clone):clone(m.material)
    }
    for(const n of m.children)collect(n,key)
  }
  collect(root,'all')
  return weights=>{
    for(const [part,inks] of groups)for(const [color,base] of inks){
      color.copy(base).multiplyScalar(.033+.967*Math.max(weights?.all??1,weights?.[part]||0))
    }
  }
}
export function bull(H,spec){
  const root=group(H.scene),fold=folds(H),body=group(root),h=group(root)
  root.name=spec.name
  const named=new Map()
  const black=spec.id==='kongjwi'
  const clay=black?'#30313b':'#bd612d'
  const cocoa=black?'#1a1422':'#663625'
  const cream=black?'#f7c997':'#f6c88a'
  fold(body,0,0,0,clay,[[-.49,.187,.593],[-.381,.392,.791],[-.131,.468,.893],[.168,.467,.876],[.433,.348,.727],[.517,.236,.591]])
  fold(body,0,-.369,0,cream,[[-.142,.186,.536],[-.089,.306,.671],[.001,.377,.708]])
  fold(body,0,.181,.542,clay,[[-.362,.312,.36],[-.023,.458,.417],[.354,.37,.33],[.557,.26,.18]])
  const tail=group(body,0,.22,-.779),tuft=group(tail)
  named.set(tail,'tail')
  const cord=bentStrip(fold,tail,clay,15,u=>.049-.013*u)
  for(let j=-1;j<=1;j++){
    const lock=patch(tuft,0,0,.022*j,leaf(.162,.413),cocoa,null,pi/2)
    lock.rotateZ(pi+.376*j)
  }
  fold(tuft,0,0,0,cocoa,[[-.36,.016,.014],[-.227,.093,.095],[-.088,.079,.072],[.041,.027,.029]])
  fold(h,0,0,0,clay,[[-.416,.191,.174],[-.281,.384,.346],[.041,.432,.385],[.293,.389,.31],[.418,.213,.266]])
  const muzzle=group(h,0,-.251,.278)
  fold(muzzle,0,0,0,cream,[[-.246,.145,.132],[-.149,.307,.214],[.017,.342,.251],[.171,.269,.195],[.197,.162,.123]])
  const mouth=group(muzzle,0,-.084,.233)
  const smile=patch(mouth,0,0,0,soft([[-.154,.051],[-.118,-.023],[0,-.086],[.119,-.026],[.15,.062],[.066,-.007],[-.049,-.019]],1),jet)
  const open=disk(mouth,0,-.006,.021,.083,.068,'#7d2c36',o=>o(rose,0,-.028,.049,.026))
  const blink=eyes(h,{x:.213,y:.061,z:.343,w:.049,height:.057,cheek:0,yaw:.581})
  const legs=[],ears=[],tips=[]
  for(const d of sides){
    const ear=group(h,d*.342,.211,.024)
    ear.scale.x=d
    const path=soft([[-.067,.031],[.127,.136],[.282,.084],[.361,.011],[.171,-.139],[.029,-.095]],2)
    patch(ear,0,0,0,path,clay)
    patch(ear,0,0,.024,path,cream).scale.set(.827,.628,1)
    ears.push(ear)
    const horn=horns(fold,h,d)
    named.set(horn,'horn')
    tips.push(group(horn,d*.143,.451,.121))
    disk(h,d*.321,-.048,.236,.079,.086,pink).rotation.y=d*.762
    disk(muzzle,.114*d,.068,.226,.039,.049,cocoa).rotation.y=.352*d
    for(const fore of [false,true]){
      const hoof=group(root)
      named.set(hoof,'hoof')
      for(const way of sides)fold(hoof,.073*way,0,.039,jet,[[-.069,.072,.154],[-.028,.074,.147],[.109,.061,.116],[.139,.053,.093]])
      const chain=hinge(fold,root,clay,clay,.217,.123,.103,fore?1:-1,.431)
      legs.push({d,fore,hoof,chain})
    }
  }
  for(let j=-1;j<=1;j++)patch(h,.103*j,.371,.326,leaf(.264,.216+.072*cos(j*1.732)),black?'#201d28':'#823b1c').rotation.z=pi+.633*j
  if(black){
    fold(body,0,.018,.475,'#bc7538',[[-.348,.404,.431],[.012,.513,.493],[.361,.378,.404]])
    for(const d of sides){
      const yoke=group(body,.455*d,.023,.451)
      yoke.rotation.y=pi*.5*d
      disk(yoke,0,0,.068,.116,.123,'#653719')
      disk(yoke,0,0,.099,.058,.059,'#ffdf7a')
    }
    for(let j=-1;j<=1;j++)disk(h,.167*j,.371,.187,.162,.136,cocoa)
  }
  // Capture the actual materials after the optional ear and forelock fitting.
  let shadow=black?()=>{}:null
  function pose(t,o){
    const {walk,yaw,nod,tilt,fly,level,kneel=0,down,wag=0,stamp=0}=o
    const g=gait(o,.82,.654)
    root.position.set(o.x,o.y,o.z);root.rotation.set(0,yaw,o.roll,'ZXY')
    const d=walk.dir-yaw
    const high=g.hip+.251-.559*kneel-down
    body.position.set(0,high,0)
    body.rotation.set(.017*g.env+.041*g.q-.161*fly+.024*kneel,.016*g.q,.042*stamp)
    h.position.set(0,high+.352-.173*kneel+.057*g.q+.037*sin(2.343*t),.793+.132*kneel)
    h.rotation.set(.214+nod+.247*kneel+.058*level-.243*fly,-.612*sin(yaw)+.087*o.look+o.focus,tilt+.044*g.q,'YXZ')
    for(const [i,ear] of ears.entries())ear.rotation.z=sides[i]*(.128+.128*cos(4.17*t+i)+.24*o.surprise)
    for(const {fore,d:sign,hoof,chain} of legs){
      const p=V(sign*.258,high-.172,fore?.488:-.496)
      const step=g.feet[fore===(sign===1)?0:1]
      const lift=fore?Math.max(sign*stamp,0):0
      const q=V(p.x+step.z*sin(d),.071+step.y+.354*lift,p.z+step.z*cos(d)+.216*lift)
      q.z+=kneel*(fore?.283:.21)
      q.y+=.253*fly
      q.z+=(fore?.41:-.351)*fly
      chain.pose(p,q)
      hoof.position.copy(q)
      hoof.rotation.set(-step.pitch*pi/180+.198*lift+.514*fly,.056*sign,0)
    }
    const f=2.363*t+2.616*wag*sin(3.394*t)
    const wave=.607*wag
    const end=V((.141+wave)*sin(f),-.791+.423*wag,-.281-.227*wag+.082*sin(f))
    tuft.position.copy(end)
    tuft.rotation.set(.427+wave,.049,-end.x)
    cord(V(),V(0,-.012,-.273),V(.071*sin(f-.21),-.34,-.423),end)
    blink(t,o)
    open.visible=o.open||o.surprise>.612;smile.visible=!open.visible
    open.scale.y=.524+level
    smile.rotation.z=o.sad>.43?pi:0
    shadow??=shadowInks(root,named)
    shadow(o.light)
  }
  return {root,head:h,body,pose,tips,tuft,legs,quad:true,muzzle:.476,height:spec.size*2.174}
}
