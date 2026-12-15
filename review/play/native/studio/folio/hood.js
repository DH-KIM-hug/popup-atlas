import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales21'
import {folds} from './tide.js?v=tales21'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales21'
import {T,cut} from './paper.js?v=tales21'
import {paperKit} from '../../cast/paper.js'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {outfit,bellSkirt} from '../../cast/paper-outfit.js?v=fern2'

// rh_hood_walk, pick, carry and joy share the same little Mary Janes,
// parted fringe, short plaits and butter-coloured edging inside the hood.
const cherry='#e61c22',carmine='#b01120',sun='#ffbf37',cocoa='#603223',skin='#ffd2a0',milk='#fff3d0',lilac='#bd83c8'
export function rims(p,dx,y,z,r=.134,color=ink){
  for(const d of sides){
    cut(p,oval(d*dx,y,r,r),color,null,0,0,z,{holes:[oval(d*dx,y,r-.018,r-.018)],thickness:.016,edgeWidth:.002})
  }
  trim(p,0,y+.01,z,dx*2-r*2+.023,.021,color)
}
function bow(p,x,y,z,k){
  const part=group(p,x,y,z)
  for(const d of sides){
    const a=patch(part,0,0,0,soft([[0,.021],[.098,.088],[.16,.048],[.153,-.061],[.083,-.061],[0,-.016]],1),cherry,o=>o('#ff8070',.089,.039,.036,.013,.397))
    a.scale.x=d
    patch(part,0,-.007,-.022,[[0,0],[.044,-.13],[.069,-.097],[.109,-.109],[.049,.014]],carmine).scale.x=d
  }
  disk(part,0,0,.037,.045,.046,sun)
  part.scale.setScalar(k)
  return part
}
function pointedHood(H,h){
  // A shallow open cylinder around the face, closed by a separately
  // folded point at the back. The scalloped rim stays clear of the eyes.
  const hood=group(h)
  hood.name='red hood'
  const crown=group(hood,0,.047,.178)
  const cloth=paperKit(H,{T:.018,ppu:197})
  const crownFold=cloth.tube('hood crown',[
    [-.054,.525,.54,.31,0,-.014],[.124,.536,.553,.318,0,-.008],
    [.357,.489,.508,.279,-.012,.032],[.561,.353,.372,.206,-.049,.11],
    [.724,.188,.255,.127,-.08,.202],[.813,.075,.181,.052,-.102,.259]
  ],{parent:crown,tint:cherry,inside:carmine,capTop:true,capBottom:false})
  crownFold.rotation.x=-pi/2
  // The neck opening is cut back to the nape. Its edge cannot cross
  // either cheek as the hood rolls up from between the shoulders.
  const pos=crownFold.geometry.getAttribute('position')
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),z=pos.getZ(i)
    if(y<.568&&z<-.196)pos.setY(i,y+(.58-y)*ease(-z,.198,.48)*.856)
  }
  pos.needsUpdate=true
  crownFold.geometry.computeVertexNormals()
  for(const d of sides){
    const flap=patch(hood,.068*d,0,-.275,soft([[-.227,.39],[-.059,.582],[.185,.404],[.402,.423],[.274,.202],[.28,-.124],[-.147,-.311]],1),carmine)
    flap.rotation.y=-pi/2
  }
  const ring=[]
  for(const side of sides)for(let i=0;i<=62;i++){
    const a=pi/2+(i-31)*.066*side
    ring.push([(side<0?.565:.475)*cos(a),.015+(side<0?.592:.513)*sin(a)])
  }
  cut(hood,ring,cherry,(o,a,r,l)=>{
    a('#ff4938',oval(-.021,.047,.514,.566))
    a(milk,petal(37,0,-.003,.521,.552,.028))
  },0,0,.216,{edgeWidth:.009,thickness:.051,pxPerUnit:308})
  const grip=group(hood,-.397,.307,.055)
  grip.name='hood seam'
  return {hood,grip}
}
function mantle(rig,wrap){
  // This yoke is on the neck pin. Only its back pleats swing free.
  const coat=group(rig.collar),fall=group(coat,0,-.024,-.147)
  coat.name='cape clasp';fall.name='cape pleats'
  wrap(coat,'shoulder yoke',cherry,[[-.099,.333,.217,.1],[-.017,.341,.203,.112],[.066,.16,.129,.079]])
  for(let j=-2;j<=2;j++){
    const pleat=group(fall,j*.089,0,-.029*(2-Math.abs(j)))
    const length=.637-.029*j*j
    patch(pleat,0,0,0,soft([[-.058,.044],[.061,.044],[.153,-length+.02],[.146,-length-.01],[-.147,-length-.01],[-.152,-length+.02]],1),j%2?cherry:'#f12623',(o,a,r,l)=>{
      a(carmine,[[.039,.027],[.158,-length],[.12,-length-.03]])
      l('#ff6555',.009,[-.04,.052],[-.127,-length+.011])
      for(let i=-3;i<=3;i++)o(milk,i*.044,-length,.028,.039)
    })
    pleat.rotation.z=j*.272
    pleat.rotation.y=j*.18
  }
  const bibs=[]
  for(const d of sides){
    const hem=soft([[0,.051],[.213,.065],[.358,-.043],[.422,-.201],[.271,-.182],[.103,-.125],[.027,-.047]],1)
    const a=patch(coat,0,-.018,.196,hem,cherry,(o,a,r,l)=>{
      for(let i=0;i<9;i++){
        const u=i/8
        o(milk,.061+.338*u,-.084-.166*u+.057*u*u,.023,.031)
      }
      l(carmine,.008,[.021,-.027],[.197,-.108],[.384,-.143])
    })
    a.scale.x=d;a.rotation.y=.319*d;bibs.push(a)
  }
  disk(coat,0,-.02,.246,.076,.077,sun,o=>{o('#f89e25',0,-.004,.055);o(milk,-.029,.03,.017)})
  return {coat,fall,bibs}
}
function portrait(H,rig,name,wrap){
  const child=name==='hood',old=name==='granny',man=name==='hunter'
  const locks=old?'#ffefd9':man?'#844225':child?'#633628':'#783f24'
  const low=old?'#ceb591':man?'#6f3920':'#48281e',glint=old?'#fffce9':'#a1623b'
  const h=group(rig.neck,0,.406,.015)
  h.name=name+' portrait'
  h.scale.setScalar(child?1:old?.901:man?.79:.849)
  const cap=child?pointedHood(H,h):null,parts=[],eyes=[]
  // Hair, an outer fold around the temples and a printed cheek plate.
  wrap(h,'hair lining',locks,[[-.341,.22,.133,.088,0,-.062],[-.206,.377,.161,.103,0,-.067],[.066,.443,.189,.126,0,-.053],[.348,.334,.149,.093,0,-.019],[.462,.109,.076,.041,0,-.006]])
  if(!child){
    if(old)disk(h,-.019,.42,-.062,.249,.219,locks,(o,a,r,l)=>{
      for(const d of sides)l(low,.011,[-.02,.211],[.15*d,.37],[.171*d,.48],[.02*d,.639])
    })
    else if(!man)disk(h,-.274,-.191,-.156,.268,.241,locks,o=>o(glint,-.32,-.121,.169,.041,.53))
  }
  for(const d of sides){
    disk(h,d*.399,-.111,.111,.069,.085,skin,o=>o('#e88866',0,-.013,.032,.043))
    if(!old)disk(h,d*.399,.023,.098,.056,.155,locks).rotation.z=-.302*d
  }
  const face=cut(h,oval(0,-.022,.421,.403,52),skin,(o,a,r,l)=>{
    for(const d of sides){
      o('#fb947e',.266*d,-.146,.078,.063)
      o('#ffb193',.27*d,-.123,.045,.019)
      if(child)for(let j=0;j<3;j++)o('#b96748',(.235+.024*j)*d,-.147-.014*(j%2),.008,.009)
    }
    o('#e78d65',0,-.127,.029,.022)
    o('#fff1bf',-.006,-.117,.022,.014)
  },0,0,.118,{thickness:.124,edgeWidth:.006})
  // Return the lining across the cut cheek edge. The roots of the
  // plaits sit in these two folds, including in profile.
  if(child){
    for(const d of sides){
      const bridge=group(h,d*.38,-.089,.161)
      bridge.rotation.y=d*.53
      wrap(bridge,'plait fold',locks,[[-.083,.051,.084,.032],[.022,.061,.096,.034],[.119,.049,.051,.032]])
    }
    face.name='cheek card'
  }
  const forelock=child?[[.31,.097],[.19,.221],[.082,.093],[.073,.185],[-.069,.089],[-.158,.059],[-.082,.187],[-.253,.116],[-.414,-.047]]:[[.304,.059],[.173,.135],[.008,.299],[-.138,.115],[-.301,.043],[-.438,-.026]]
  patch(h,0,0,.199,soft([[-.429,-.021],[-.435,.206],[-.249,.424],[-.073,.47],[.136,.438],[.314,.378],[.435,.197],[.426,-.034],...forelock],1),locks,(o,a,r,l)=>{
    for(let j=0;j<3;j++)l(old?'#e1c9af':'#b6794e99',.012,[-.358,.087+.052*j],[-.216,.215+.049*j],[-.108,.357+.024*j])
    l(glint,.017,[.052,.39],[.206,.271],[.321,.221])
  },0,253)
  const smileY=man?-.282:-.223
  if(man){
    patch(h,0,0,.217,soft([[-.442,-.014],[-.353,-.123],[-.211,-.177],[-.017,-.137],[.238,-.179],[.432,-.021],[.438,-.219],[.396,-.264],[.425,-.356],[.357,-.372],[.331,-.464],[.259,-.48],[.201,-.567],[.12,-.549],[0,-.611],[-.115,-.55],[-.216,-.563],[-.247,-.478],[-.351,-.438],[-.337,-.367],[-.434,-.331]],1),locks,(o)=>{
      for(let j=-2;j<=2;j++)o('#b36132',j*.11,-.427+.019*j*j,.058,.088,-j*.125)
      for(const d of sides)o('#592f1d',.112*d,-.189,.146,.044,-.29*d)
    })
    disk(h,0,-.136,.246,.081,.056,'#f59b69',o=>o(skin,-.027,.024,.034,.017))
    const hat=group(h,0,.247,-.003)
    wrap(hat,'felt',wood,[[0,.454,.314,.189],[.202,.393,.231,.178],[.437,.295,.21,.146]])
    wrap(hat,'ribbon',low,[[.003,.463,.329,.216],[.123,.438,.287,.176]])
    disk(hat,0,0,0,.646,.489,'#995127',(o)=>o(low,0,0,.55,.368)).rotation.x=1.392
    patch(hat,.396,.106,.122,soft([[0,0],[-.038,.266],[.046,.502],[.182,.624],[.184,.398],[.13,.33],[.174,.315],[.141,.208],[.073,.157],[.096,.144],[.033,.004]],1),cherry,(o,a,r,l)=>{
      l(carmine,.014,[.01,.01],[.057,.24],[.143,.501])
    }).rotation.z=-.514
    hat.rotation.z=-.101
  }
  for(const d of sides){
    if(child){
      const plait=group(h,d*.368,-.102,.203)
      for(let j=0;j<4;j++)disk(plait,d*.024*(j%2),-j*.061,.003*j,.069,.064,locks,(o)=>o(glint,.011,-.027,.041,.009,.357*d))
      bow(plait,.032*d,-.241,.023,.508)
      patch(plait,.032*d,-.243,.01,soft([[-.033,0],[-.061,-.061],[-.089,-.084],[-.036,-.091],[-.068,-.109],[.009,-.133],[.073,-.086],[.064,-.027],[.031,.008]],1),locks)
      parts.push(plait)
    }
    const eye=group(h,.16*d,-.057,.204)
    const white=group(eye)
    disk(white,0,0,0,.043,.057,ink,o=>{
      o('#965221',.002,-.026,.029,.019)
      o('#fffce9',-.013,.019,.013)
    })
    const lid=patch(eye,0,0,.009,soft([[-.067,-.022],[-.034,.015],[0,.031],[.039,.013],[.067,-.019],[.031,-.006],[0,.004],[-.041,-.009]],1),ink)
    const brow=disk(h,.17*d,.048,.217,.049,.012,low)
    eyes.push({d,eye,white,lid,brow})
  }
  if(old)rims(h,.169,-.067,.254,.14,'#56332c')
  const lips=group(h,0,smileY,man?.258:.209)
  const smile=patch(lips,0,0,0,soft([[-.075,.017],[-.019,-.013],[.031,-.011],[.074,.021],[.047,-.025],[0,-.046],[-.046,-.028]],1),ink)
  const round=disk(lips,0,0,.002,.042,.066,'#642439',o=>o('#ff7a6c',0,-.048,.036,.024))
  const laugh=patch(lips,0,0,.007,soft([[-.095,.031],[-.005,.019],[.098,.036],[.07,-.037],[.019,-.081],[-.041,-.077],[-.071,-.039]],1),'#732434',o=>o('#ff857f',0,-.069,.069,.032))
  function animate(t,o,sway){
    const {look,level,open,joy,sad,surprise,phase}=o
    const smileNow=joy>.54
    const blink=Math.max(o.shut,o.sleep,1-Math.abs((t+.848*phase)%3.74-.191)/.131)
    for(const {d,eye,white,lid,brow} of eyes){
      eye.position.x=.164*d+.024*(o.gaze??look)
      eye.position.y=-.056-.014*o.nod+.015*surprise
      lid.visible=blink>.804||smileNow||o.wink===d
      white.visible=!lid.visible
      white.scale.y=(1-.836*blink)*(1+.123*surprise)
      lid.rotation.z=smileNow||o.wink===d?0:pi
      brow.position.y=.039+.022*surprise+.009*level+.005*sin(t*2.13+d)
      brow.rotation.z=-d*(.096+.43*sad-.388*o.angry)
    }
    round.visible=surprise>.52||open&&level>.79&&!smileNow
    laugh.visible=!round.visible&&(open||smileNow)
    smile.visible=!round.visible&&!laugh.visible
    smile.rotation.z=sad>.387?pi:0
    laugh.scale.set(.753+.246*joy,.399+.615*Math.max(joy,open?level:0),1)
    round.scale.y=.476+.663*Math.max(surprise,open?level:0)
    if(cap){
      const wear=o.hood??1
      cap.hood.visible=wear>.003
      cap.hood.rotation.x=-1.139*(1-wear)
      cap.hood.position.set(-.086*sin(pi*wear),.186*sin(pi*wear)-.287*(1-wear),-.58*(1-wear))
      // Slide into the fold behind her braids before the lace comes down.
      cap.hood.scale.setScalar(1+.041*sin(pi*wear))
      for(const [j,plait] of parts.entries()){
        plait.rotation.y=sides[j]*.417
        plait.rotation.z=sides[j]*( .337+.064*cos(3*t+phase)+.092*o.lean)+.159*sway+.165*(o.spin||0)
        plait.rotation.x=-.062+.039*sin(2.7*t+j)-.246*o.lean
      }
    }
  }
  return {head:h,cap,animate}
}

function tailor(H,rig,name){
  const girl=name==='hood',man=name==='hunter',old=name==='granny'
  const good=girl?'#82492c':old?lilac:man?'#a5762e':'#ed732e'
  const sleeve=girl?milk:good
  const {body,limbs}=rig
  const wrap=outfit(H,rig,{sleeve,cuff:man?'#794022':milk,skin,hose:man?'#614326':milk,
    leather:girl?cherry:man?'#643623':old?'#8f3d6e':cocoa,sole:girl?carmine:'#462728',trim:girl?cherry:old?'#bf6681':man?'#8e4b28':milk,boots:man})
  for(const {arm,foot} of limbs){
    // Returning the edges hides the joint when a sleeve turns sideways.
    wrap(arm.base,'inner pleat',sleeve,[[-arm.upper-.031,.041,.039,.02,0,-.021],[-arm.upper+.069,.066,.051,.026,0,-.023],[-.071,.078,.065,.033,0,-.023],[.03,.049,.052,.018,0,-.024]])
    wrap(arm.joint,'inner cuff',sleeve,[[-arm.lower+.038,.042,.039,.017,0,-.012],[-.109,.055,.056,.023,0,-.02],[-.012,.066,.051,.023,0,-.023],[.028,.041,.047,.016,0,-.026]])
    if(girl){
      disk(foot,.074,.109,.061,.022,.021,sun).rotation.y=1.07
      disk(foot,0,.071,.183,.045,.011,'#fb8e6a').rotation.x=-.584
      wrap(foot,'strap',cherry,[[.083,.088,.041,.022,0,.073],[.132,.083,.021,.012,0,.058]])
    }
    if(man)wrap(foot,'boot top','#7d4225',[[.218,.081,.088,.024],[.284,.094,.091,.027]])
  }
  const skirt=man?null:bellSkirt(H,rig,{hem:girl?.357:.249,dress:good,trim:milk,apron:name==='mama'?milk:null})
  wrap(body,'neck',skin,[[1.068,.087,.072,.037],[1.35,.067,.063,.036]])
  wrap(body,'blouse',sleeve,[[man?.614:.781,man?.247:.201,.146,.052],[.904,.21,.139,.071],[1.081,.24,.151,.061],[1.135,.213,.121,.054],[1.191,.09,.077,.036]])
  if(name==='mama'){
    patch(body,0,0,.163,soft([[-.17,.868],[.174,.862],[.127,1.148],[.074,1.166],[-.075,1.173],[-.121,1.148]],1),milk,(o,a,r,l)=>{
      o('#cb6127',0,1.047,.078,.036)
      o(milk,0,1.07,.077,.039)
      for(const d of sides)l('#d5914d',.011,[.133*d,.881],[.108*d,1.125])
    })
  }
  if(man){
    for(const d of sides){
      const vest=patch(body,0,0,.173,soft([[.047,.677],[.282,.651],[.208,1.137],[.105,1.162],[.062,.986]],1),'#754322',(o,a,r,l)=>{
        l('#b1773d',.009,[.079,.68],[.117,1.101])
        r('#64341d',.131,.692,.104,.086)
      })
      vest.scale.x=d
    }
    wrap(body,'belt','#502b1b',[[.779,.259,.187,.052],[.871,.243,.185,.055]])
    trim(body,0,.826,.201,.15,.121,sun)
    trim(body,0,.829,.228,.091,.061,cocoa)
  }
  if(old)for(const d of sides){
    const shawl=patch(body,0,0,.193,soft([[.029,1.153],[.195,1.142],[.326,1.061],[.36,.909],[.278,.757],[.197,.806],[.086,.897]],1),milk,(o,a,r,l)=>{
      l('#d8af76',.011,[.076,1.107],[.142,.972],[.226,.86],[.283,.819])
      for(let j=0;j<4;j++)l('#c9a579',.01,[.163+j*.033,.876+j*.018],[.161+j*.03,.915+j*.018])
      for(let j=0;j<=6;j++)o('#fff9e5',.089+j*.035,.926-.026*j,.026)
    })
    shawl.scale.x=d
  }
  if(!man)for(const d of sides){
    const lapel=patch(body,0,1.174,.173,soft([[0,.007],[.09,.02],[.17,-.032],[.113,-.11],[.028,-.074]],1),milk)
    lapel.scale.x=d
  }
  for(let j=0;j<3;j++)disk(body,0,.911+.062*j,.193,.019,.018,man?cocoa:sun)
  const cape=girl?mantle(rig,wrap):null
  const portraiture=portrait(H,rig,name,wrap)
  return {skirt,cape,...portraiture}
}
export function villager(H,{name,size}){
  const child=name==='hood',man=name==='hunter'
  const rig=paperBody(H.scene,name,size,{step:man?.396:child?.311:.281,swing:man?.171:.111,footRoll:man?.51:.365,upper:.278,fore:.267})
  const {root,limbs}=rig
  const {head,cap,cape,skirt,animate}=tailor(H,rig,name)
  let casement=null
  function pose(t,o){
    if(o.opening||casement?.visible){
      if(!casement){
        // The outfit shares some paper edges with other actors. A
        // private set of materials keeps the window on this figure only.
        const mesh=[],copies=new Map()
        const copy=m=>{
          if(!copies.has(m))copies.set(m,m.clone())
          return copies.get(m)
        }
        root.traverse(node=>{
          if(!node.isMesh)return
          const base=node.material
          const cut=Array.isArray(base)?base.map(copy):copy(base)
          mesh.push({node,base,cut})
        })
        casement={mesh,copies,visible:false}
      }
      if(o.opening)for(const m of casement.copies.values()){
        m.clippingPlanes=o.opening
        m.clipShadows=true
      }
      casement.visible=!!o.opening
      for(const {node,base,cut} of casement.mesh)node.material=o.opening?cut:base
    }
    const unit=size*Math.max(.06,o.groundScale??o.scale??1)
    const {yaw,walk,phase,lean,tilt}=o
    const toePitch=.385*(o.toes||0)
    const heelLift=unit*(.194*sin(toePitch)-rig.measure.ankle*(1-cos(toePitch)))
    const {turn,sway}=rig.pose({x:o.x,y:o.y+heelLift,z:o.z,yaw,dist:walk.d/unit,distance:walk.total/unit,heading:walk.dir,
      pivot:o.spin,grips:o.grips,lean,roll:tilt*.535+.016*sin(t*2+phase),down:o.down,twist:o.twist||0,
      hands:o.hands,weights:o.weights,worldHands:o.worldHands})
    if(skirt){
      skirt.fit()
      // Lift the hem a little before the bent knee takes the weight.
      const tuck=o.tuck||0,flare=.13*(o.spin||0)+.051*o.fly
      skirt.cloth.scale.set(1+flare+.034*tuck,1-.18*tuck,1+flare+.06*tuck)
      skirt.cloth.position.y+=.881*.18*tuck
    }
    if(cape){
      const spread=o.hood??1
      cape.coat.visible=spread>.001
      const k=ease(spread,0,.626)
      cape.coat.scale.set(.843+.157*k,.27+.73*k,.93+.07*k)
      cape.fall.rotation.set(.394+.192*Math.abs(sway)+.11*o.fly+.47*(o.spin||0)+.043*sin(t*2.9+phase)-lean*.276,-.079*sway,.079*sway+.152*(o.spin||0),'YXZ')
      for(const {i,s,target} of limbs){
        const high=ease(target.y,.82,1.284)
        cape.bibs[i].rotation.z=s*(.404*high+.047*sin(t*2.205+i))
      }
    }
    if(o.toes)for(const l of limbs)l.leg.end.rotateX(toePitch)
    for(const l of limbs){
      const {i,s}=l
      const w=o.weights?.[i]||0
      const style=o.signs?.[i]||(w>.37?'open':'rest')
      const angle=style==='point'?s*(o.fingerAngle??1.523):style==='promise'?-s*.179:style==='hold'?.194*s:undefined
      l.gesture.show(style,0,angle)
      if(o.leap){
        const goal=V(s*.148,.192+(i?.044:.09),i?.181:-.192)
        l.legError=l.leg.aim(l.support.clone().lerp(goal,o.leap),0)
        l.leg.end.rotateX((i?-.264:.527)*o.leap)
      }
      l.leg.base.visible=!o.hideFeet
    }
    head.rotation.set(-.061+.018*sin(t*2.43+phase)+o.nod+.057*o.level-.199*lean,
      -.413*sin(turn)+.189*o.look+o.focus,.031*sway+tilt*.479+.022*sin(2.296*t+phase),'YXZ')
    animate(t,o,sway)
  }
  return {root,pose,rig,head,cap,cape,dress:skirt,human:true,muzzle:.255,height:(child?2.207:2.159)*size}
}

// A springing squirrel, from the quiet stretch with the two bluebirds.
export function nutkin(H,{name,size}){
  const auburn='#b34d22',sienna='#773420',butter='#ffcc83'
  const root=group(H.scene),spine=group(root),h=group(root),tail=group(spine,0,.051,-.277)
  const fold=folds(H,.751)
  root.name=name
  fold(spine,0,0,0,auburn,[[-.233,.172,.259],[-.035,.264,.394],[.122,.251,.32],[.263,.133,.183]])
  fold(spine,0,-.021,.158,butter,[[-.237,.141,.163],[-.063,.197,.268],[.137,.182,.145]])
  const tuft=soft([[0,-.113],[-.373,-.164],[-.789,.048],[-.938,.491],[-.872,.821],[-.64,1.002],[-.273,.994],[-.004,.791],[-.085,.557],[-.217,.481],[-.403,.522],[-.456,.654],[-.543,.515],[-.459,.307],[-.283,.226],[.013,.144]],2)
  const limbs=[]
  for(const d of sides){
    patch(tail,.068*d,0,0,tuft,auburn,(o,a,r,l)=>{
      l(sienna,.11,[-.082,.013],[-.399,.066],[-.642,.263],[-.731,.564],[-.643,.759],[-.433,.832],[-.227,.733])
      l(butter,.043,[-.043,.059],[-.372,.097],[-.598,.276],[-.688,.544],[-.622,.721],[-.417,.801],[-.251,.716])
    },-pi/2)
    patch(spine,d*.225,.045,-.007,soft([[-.351,.012],[-.214,.158],[.124,.153],[.307,.067],[.196,-.088],[-.267,-.082]],1),sienna,(o,a,r,l)=>{
      l(butter,.053,[-.297,.036],[-.067,.063],[.285,.027])
    },-pi/2)
    const ear=group(h,d*.201,.212,-.052)
    disk(ear,0,0,0,.101,.151,auburn,o=>o('#ff9280',0,.008,.061,.088))
    ear.rotation.y=.661*d;ear.rotation.z=-d*.234
  }
  fold(h,0,0,0,auburn,[[-.235,.171,.184],[-.089,.324,.303],[.088,.297,.301],[.258,.159,.145]])
  fold(h,0,-.114,.135,butter,[[-.097,.14,.168],[.004,.263,.217],[.092,.153,.126]])
  disk(h,0,-.044,.344,.067,.043,ink)
  const face=eyes(h,{x:.217,y:.013,z:.211,w:.059,height:.075,cheek:.062})
  for(const d of sides)for(const f of [0,1]){
    const limb=hinge(fold,root,auburn,f?butter:auburn,f?.074:.109,.067,.048,f?-1:1,.231)
    const paw=group(root)
    fold(paw,0,0,.039,butter,[[-.045,.062,.096],[.052,.063,.097]])
    limbs.push({d,f,limb,paw})
  }
  function pose(t,o){
    const w=o.walk.d/(size*(o.scale||1)),len=o.walk.total/(size*(o.scale||1))
    const gait=gaitAt(w,len||.4,{L:.364,step:.651,lift:.462,fly:.339,rho:.67})
    const y=gait.hip+.041
    root.position.set(o.x,o.y,o.z);root.rotation.y=o.yaw
    spine.position.set(0,y,0)
    spine.rotation.x=.123*gait.q
    tail.rotation.x=.161*gait.q+.177*cos(6.41*t)
    h.position.set(0,y+.305-.052*gait.q,.291)
    h.rotation.set(o.nod,-.364*sin(o.yaw),.083*gait.q)
    face(t,o)
    for(const {d,f,limb,paw} of limbs){
      const step=gait.feet[d*(f?-1:1)>0?1:0]
      const p=V(d*.176,y-.012,f?.166:-.17)
      const q=V(p.x,step.y+.047,p.z+step.z)
      limb.pose(p,q)
      paw.position.copy(q);paw.rotation.x=-.007*step.pitch
    }
  }
  return {root,pose,head:h,quad:true,height:size*1.217}
}
