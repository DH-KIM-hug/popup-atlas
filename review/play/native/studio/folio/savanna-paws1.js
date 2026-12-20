import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales29'

const honey='#ffb323',belly='#ffdc84',chocolate='#57302b',coral='#fa8988',tan='#d17a26',rust='#cd491d',apricot='#ff8122'
const earPink='#fca4a7',dark='#312633',cotton='#faebce'

function paw(fold,root,front){
  const g=group(root)
  const r=front?.201:.187
  fold(g,0,0,.064,honey,[[-.101,r*.843,.192],[-.059,r,.211],[.063,r,.219],[.123,.153,.141],[.146,.086,.108]])
  disk(g,0,-.108,.009,.107,.087,chocolate).rotation.x=pi*.5
  for(let i=0;i<4;i++){
    const x=i*.094-.141
    fold(g,x,0,.202-2*x*x,honey,[[-.093,.056,.106],[.002,.073,.111],[.094,.053,.083]])
    disk(g,x,-.105,.216,.041,.047,chocolate).rotation.x=pi*.5
  }
  for(let i=-1;i<=1;i++){
    const x=.096*i
    const seam=trim(g,x,.031,.289-1.536*x*x,.009,.091,'#b3651f',.07)
    seam.rotation.x=-.397;seam.rotation.y=.68
  }
  return g
}
function mane(h,fold){
  const skirt=group(h,0,0,-.041)
  fold(skirt,0,0,0,rust,[[-.689,.246,.197],[-.445,.559,.258],[0,.743,.329],[.426,.609,.253],[.726,.171,.116]])
  const petals=[]
  for(let j=0;j<15;j++){
    const angle=j*pi*2/15
    const m=group(skirt,-sin(angle)*.353,cos(angle)*.353,.163+.039*(j%3))
    const c=['#f45b1e','#f8761f','#ed5117','#ff8623','#ef6519'][j%5]
    patch(m,0,0,.013,soft([[-.084,-.119],[-.211,.138],[-.204,.484],[-.13,.605],[.051,.677],[.178,.583],[.227,.417],[.178,.131],[.103,-.109]],2),c,(o,a,r,l)=>{
      l('#ffe09d42',.012,[-.149,.427],[-.096,.537],[-.019,.566])
    })
    fold(m,0,0,-.087,shade(c,.891),[[-.093,.089,.043],[.194,.194,.129],[.431,.197,.135],[.583,.131,.091],[.629,.054,.032]])
    petals.push({m,angle})
  }
  return (t,o)=>{
    const {wind=0,laugh=0,shake=0,press=-6}=o
    for(const [j,{m,angle}] of petals.entries()){
      const d=Math.abs(Math.atan2(sin(angle-press),cos(angle-press)))
      const w=press===-6?0:Math.max(0,1-d*1.973)
      const ripple=.035*sin(3.21*t+j*.817)+.236*wind*sin(5.747*t+j*.341)+.071*laugh*sin(16.32*t+j*.828)+.113*shake*cos(19*t+j)
      m.rotation.set(-.116-.208*(j%2)+ripple-.435*w,.164*sin(j*1.754)+ripple,angle+ripple*.631,'ZXY')
      m.scale.y=1+.068*sin(j*2.816)-.154*w
    }
  }
}
function lionsMouth(h,fold){
  const pad=group(h,0,-.158,.345)
  fold(pad,0,0,0,'#ffe2a0',[[-.213,.088,.085],[-.168,.211,.113],[-.023,.271,.137],[.107,.242,.112],[.162,.127,.082]])
  disk(pad,0,-.046,.109,.258,.195,'#ffe6ad')
  const nose=group(pad,0,.068,.169)
  patch(nose,0,0,0,soft([[-.107,.062],[.106,.062],[.102,.02],[.024,-.075],[-.017,-.072],[-.111,.027]],1),chocolate,o=>o('#926058',-.037,.037,.024,.011))
  const lips=group(pad,0,-.062,.147)
  trim(lips,0,.057,.002,.02,.118,chocolate)
  for(const d of sides){
    const half=group(lips);half.scale.x=d
    patch(half,0,0,.016,soft([[-.019,.01],[.011,.017],[.065,-.04],[.117,-.006],[.162,.048],[.164,.012],[.113,-.058],[.056,-.068],[-.014,-.009]],1),chocolate)
  }
  const open=group(pad,0,-.106,.161)
  patch(open,0,0,0,soft([[-.177,.114],[0,.071],[.168,.113],[.113,-.125],[-.019,-.146],[-.124,-.1]],2),'#58232b')
  disk(open,0,-.083,.017,.088,.044,coral)
  const teeth=[]
  for(const d of sides)teeth.push(patch(open,.096*d,.074,.026,[[-.022,.019],[.031,.023],[0,-.062]],ivory))
  const sad=patch(pad,0,-.138,.16,soft([[-.132,-.034],[-.102,.059],[-.049,.103],[.056,.082],[.127,.023],[.127,-.041],[.015,.006],[-.039,.023]],2),chocolate)
  return {nose,pose(t,o){
    const yawn=o.yawn||0,laugh=o.laugh||0,roar=o.roar||0
    const k=Math.max(yawn,roar,o.surprise*.413,o.open?.3+.45*o.level:0,laugh)
    lips.visible=k<=.086&&o.sad<.47
    open.visible=k>.086;sad.visible=!lips.visible&&!open.visible
    open.scale.set(.771+.316*laugh+.267*roar,.409+k*1.027,1)
    open.position.y=-.059-.063*k
    pad.scale.y=1+.101*k
    for(const m of teeth)m.visible=yawn+roar>.21
  }}
}

export function lion(H,spec){
  const root=group(H.scene),h=group(root),body=group(root),fold=folds(H)
  root.name=spec.name
  fold(body,0,0,0,honey,[[-.446,.203,.61],[-.276,.414,.847],[-.076,.461,.924],[.19,.43,.879],[.391,.324,.695],[.449,.207,.501]])
  fold(body,0,-.176,.084,belly,[[-.256,.241,.553],[-.181,.396,.726],[-.036,.445,.731],[.071,.416,.622]])
  const fan=mane(h,fold)
  const ears=[]
  for(const d of sides){
    const pin=group(h,d*.417,.353,.301)
    disk(pin,0,0,0,.19,.191,honey)
    disk(pin,0,0,.057,.112,.11,'#87462c')
    fold(pin,0,0,-.045,honey,[[-.181,.067,.067],[0,.172,.091],[.173,.067,.065]])
    ears.push(pin)
  }
  fold(h,0,0,.123,honey,[[-.464,.17,.161],[-.382,.369,.218],[-.149,.529,.264],[.121,.536,.279],[.371,.419,.217],[.481,.239,.138],[.519,.118,.089]])
  disk(h,0,0,.363,.524,.48,honey)
  const eyes=[]
  for(const d of sides){
    const eye=group(h,d*.207,.065,.396)
    const pupil=disk(eye,0,0,.012,.054,.067,dark,o=>o(ivory,-.017,.021,.013))
    const lid=patch(eye,0,0,.032,soft([[-.083,.044],[-.055,-.018],[.013,-.038],[.063,.018],[.085,.046],[.093,.013],[.05,-.047],[-.012,-.061],[-.074,-.022]],1),chocolate)
    const brow=disk(eye,0,.153,.021,.087,.02,chocolate)
    const cheek=disk(h,d*.326,-.078,.397,.106,.089,coral)
    const tear=patch(h,.287*d,-.082,.443,soft([[0,.107],[-.057,-.041],[0,-.098],[.067,-.043]],1),'#71d5f6')
    eyes.push({eye,pupil,lid,brow,tear,d})
  }
  const face=lionsMouth(h,fold)
  const legs=[]
  for(const fore of [true,false])for(const d of sides){
    const leg=hinge(fold,root,honey,honey,fore?.166:.22,fore?.142:.176,.119,fore?-1:1,.398)
    const foot=paw(fold,root,fore)
    const hip=group(root)
    if(!fore)fold(hip,0,0,0,honey,[[-.297,.131,.173],[-.124,.212,.319],[.096,.223,.294],[.264,.153,.188]])
    legs.push({fore,d,leg,foot,hip})
  }
  const tail=bentStrip(fold,root,honey,11,u=>.052-.014*u)
  const tuft=group(root)
  patch(tuft,0,0,0,soft([[-.183,.127],[-.093,.073],[-.049,.27],[.047,.154],[.131,.262],[.19,.066],[.169,-.083],[.013,-.173],[-.137,-.104]],1),chocolate)
  fold(tuft,0,0,0,chocolate,[[-.128,.058,.053],[-.057,.155,.101],[.11,.132,.102],[.171,.062,.035]])
  const back=group(body,0,.41,-.05)
  const handle=group(body,0,.549,.238)
  function pose(t,o){
    const {walk,yaw,nod,tilt,level,down,rest=0,lift=0,stamp=0,wind=0,sleep,laugh=0,shake=0,roar=0,run=0}=o
    const g=gait(o,.831,.667+.167*run,.252+.113*run)
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const breath=.027*sin(t*2.852+o.phase)+.071*(o.snore||0)
    const y=mix(g.hip+.261,.457,rest)+breath-down+.116*run*Math.abs(g.q)
    body.position.set(.029*g.q,y,0)
    body.rotation.set(-.069*lift+.044*g.q-.074*roar,-.024*g.q,.039*shake*sin(t*19))
    body.scale.y=1+breath
    const high=mix(1.455,1.247,rest)-.394*sleep+.124*roar
    const a=.075*laugh*sin(13.63*t)
    h.position.set(.031*g.q,high+.067*g.q+.159*run*Math.abs(g.q)+breath+a-down,.712+.17*rest+.037*level+.066*shake*cos(14.41*t))
    h.rotation.set(nod-.056*sleep+.024*g.q-.204*roar,-.987*sin(yaw)+.064*o.look+o.focus,tilt-.177*sleep+.049*g.q+.047*sin(t*2.738)+a,'YXZ')
    fan(t,o);face.pose(t,o)
    for(const [i,{d,pupil,lid,brow,tear}] of eyes.entries()){
      const joy=o.joy>.623||laugh>.424
      const shut=(i?o.wink:0)||o.shut||sleep
      const blink=sin(t*1.38+o.phase)>.996
      lid.visible=shut>.48||joy||blink;pupil.visible=!lid.visible
      pupil.position.x=.023*o.look
      pupil.scale.set(1+.292*o.surprise,1+.267*o.surprise-.274*o.angry,1)
      lid.rotation.z=joy?pi:0
      brow.visible=o.angry+o.sad+o.surprise>.18
      brow.rotation.z=d*(.538*o.angry-.56*o.sad)
      brow.position.y=.138+.068*o.surprise
      tear.visible=(o.cry||0)>.11
      tear.position.y=-.053-.202*((t+.46*i)*1.24%1)
      ears[i].rotation.z=d*(-.371*o.sad+.164*sin(t*3.815+i)+.156*wind)
    }
    for(const [i,{fore,d,leg,hip,foot}] of legs.entries()){
      const step=g.feet[fore===(d===1)?0:1]
      const hold=fore&&d===-1
      const p=V(d*.302,y-.069-.098*rest,fore?.516:-.533)
      const dir=walk.dir-yaw
      const q=V(d*.287+step.z*sin(dir),.134+step.y,step.z*cos(dir)+(fore?.531:-.519))
      q.lerp(V(d*(fore?.385:.36), .128,fore?hold?1.414:1.476:-.742),rest)
      if(hold){
        q.y+=.697*lift-.032*stamp
        q.x-=.079*lift
        q.z-=.093*lift
        if(o.pin)q.lerp(root.worldToLocal(o.pin.clone()),o.pinW??1)
      }
      if(o.raisePaws){
        const r=o.raisePaws[i]||0
        q.y+=.513*r;q.z+=.104*r
      }
      if(o.otherPaw&&fore&&d===1)q.lerp(V(.338,.446,.812),o.otherPaw)
      if(o.holdBelly&&fore)q.lerp(V(.305*d,.377,.884),o.holdBelly)
      leg.pose(p,q)
      hip.position.copy(p).lerp(q,.262)
      foot.position.copy(q)
      foot.rotation.set(-step.pitch*pi/180+(hold?-.911*lift:0),d*.073,-lift*.112*d)
    }
    const near=-sin(yaw)
    const end=V(near*(.525+.155*sin(t*3.7)),y+.714+.239*sin(t*2.602)+.251*run,-1.306+.216*cos(t*2.431)-.286*run)
    tail(V(0,y+.079,-.697),V(.251*near,y-.077,-1.249),V(.678*near,y+.038,-1.536),end)
    tuft.position.copy(end)
    tuft.rotation.set(.131,-yaw-.126*cos(t*6),-.247+.518*cos(t*2.79))
  }
  return {root,body,head:h,pose,quad:true,nose:face.nose,muzzle:.456,height:spec.size*2.498,legs,back,handle,paw:legs[0].foot}
}


export function fieldMouse(H,spec){
  const nut=spec.id==='nutcracker'
  const mouseFur=nut?({king:'#bd8767',brown:'#985c40',grey:'#9e8c8a'})[spec.name]:'#987d70',feet=nut?'#ffdeb4':'#ee8587'
  const root=group(H.scene),body=group(root),h=group(root),fold=folds(H)
  root.name=spec.name
  fold(body,0,0,0,mouseFur,[[-.388,.113,.185],[-.217,.248,.279],[.027,.266,.302],[.27,.22,.227],[.404,.147,.176]])
  fold(body,0,-.041,.184,cotton,[[-.295,.103,.071],[-.202,.171,.081],[.05,.198,.132],[.317,.114,.059]])
  const ears=[]
  for(const d of sides){
    const a=group(h,.284*d,.294,-.133)
    fold(a,0,0,0,mouseFur,[[-.213,.161,.096],[0,.264,.097],[.174,.202,.075],[.25,.08,.066]])
    disk(a,0,0,.078,.255,.263,mouseFur)
    disk(a,0,0,.106,.176,.176,earPink)
    ears.push(a)
  }
  fold(h,0,0,0,mouseFur,[[-.285,.16,.212],[-.177,.306,.261],[.089,.336,.281],[.239,.224,.219],[.306,.113,.118]])
  const snout=group(h,0,-.064,.138)
  snout.rotation.x=pi/2
  fold(snout,0,0,0,mouseFur,[[0,.287,.198],[.189,.203,.13],[.38,.084,.069],[.427,.037,.047]])
  const nose=group(h,0,-.052,.549)
  fold(nose,0,0,0,nut?'#fa8b89':dark,[[-.068,.042],[0,.078],[.066,.041]])
  const blink=eyes(h,{x:.216,y:.035,z:.241,w:.042,height:.048,yaw:.833,cheek:.084,iris:dark})
  for(const d of sides){
    const cheek=group(h,.283*d,-.104,.159)
    cheek.rotation.y=d*1.031
    disk(cheek,0,0,.013,.09,.088,earPink)
  }
  if(nut){
    if(spec.name==='king'){
      const crown=group(h,0,.267,.027)
      crown.rotation.z=-.139
      for(let i=0;i<6;i++){
        const a=i*pi/3
        patch(crown,.155*sin(a),0,.155*cos(a),[[-.095,-.04],[.095,-.04],[.114,.066],[0,.189],[-.114,.066]],gold,(o,a,r)=>r('#e39624',-.095,.009,.19,.018),a)
      }
    }
    for(const d of sides)for(let j=-1;j<=1;j++)trim(h,.263*d,-.094+j*.044,.369,.225,.012,ivory,d*(.22*j+.111)).rotation.y=d*.505
  }
  const jaw=group(h,0,-.16,.339)
  const opened=disk(jaw,0,0,0,.119,.063,chocolate,o=>o(rose,0,-.039,.079,.033))
  const smile=patch(jaw,0,0,.016,soft([[-.13,.046],[-.025,-.007],[.052,-.012],[.136,.046],[.1,-.03],[0,-.056],[-.1,-.017]],1),chocolate)
  const incisors=group(jaw,0,.021,.034)
  for(const d of sides)trim(incisors,d*.034,-.027,0,.062,.105,ivory,-.093*d)
  const tooth=group(incisors,0,-.054,.015)
  const legs=[]
  const limbs=[]
  for(const fore of [true,false])for(const d of sides){
    const chain=hinge(fold,root,mouseFur,mouseFur,fore?.081:.127,fore?.062:.096,fore?.053:.068,fore?-1:1,fore?.23:.215)
    const paw=group(root)
    fold(paw,0,0,.034,feet,[[-.057,.064,.123],[.013,.081,.143],[.069,.062,.099]])
    for(let i=-1;i<=1;i++)disk(paw,i*.048,.007,.172,.031,.042,earPink)
    if(fore)limbs.push({hand:paw,get armError(){return chain.excess}})
    else Object.assign(limbs[d===1?1:0],{foot:paw})
    legs.push({fore,d,chain,paw})
  }
  for(let i=0;i<2;i++)Object.defineProperty(limbs[i],'legError',{get:()=>legs[i+2].chain.excess})
  const tail=bentStrip(fold,root,earPink,12,u=>.044-.016*u)
  const curl=bentStrip(fold,root,earPink,8,u=>.029-.011*u)
  const end=group(root)
  function pose(t,o){
    const {walk,yaw,stand=0,tilt,nod,fly,down,lean,carry=0,chew=0,wag=0}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const g=gait(o,.342,.297,.237)
    const w=stand,high=g.hip+.111+.153*w-down-.128*o.sleep
    body.position.set(.023*g.q,high,-.075*w-.1*carry)
    body.rotation.set((1-w)*1.327+lean+.121*fly+.117*g.q,0,tilt*.221)
    const z=.459-.331*w+.18*lean
    h.position.set(.031*g.q,high+.179+.397*w-.092*o.sleep+.021*sin(4.21*t)+.033*g.q-.18*lean,z+.041*chew)
    h.rotation.set(nod-.042+.162*lean-.086*fly+.059*chew,-.379*sin(yaw)+o.focus,tilt+.056*g.q,'YXZ')
    const show=o.teeth||chew||0
    incisors.visible=show>.009;incisors.scale.setScalar(1+.335*show)
    const talk=o.open||o.surprise>.48||show>.031
    opened.visible=!!talk;smile.visible=!talk
    opened.scale.y=.576+o.level*.551+chew*.529+.31*o.surprise
    jaw.position.y=-.158-.043*o.level-.027*chew
    jaw.rotation.set(-.217,-.091*o.look,o.sad>.521&&!talk?pi:0)
    for(const [i,a] of ears.entries()){
      const d=sides[i]
      a.rotation.set(-.22-.163*sin(6.611*t+i)-.223*o.sad+.394*(o.listen||0),d*(.386+.071*g.q),d*(.082*sin(8.1*t+i)+.302*(o.listen||0)))
    }
    if(o.bite)align(o,h,h.worldToLocal(tooth.getWorldPosition(V())),o.bite,o.biteW??1)
    blink(t,o)
    for(const [i,{fore,d,chain,paw}] of legs.entries()){
      const step=g.feet[fore===(d===1)?0:1]
      const a=V(d*.139,high+.011+(fore?.138*w:-.157*w),(fore?.24:-.245)*(1-w)-.034*w)
      const p=V(d*.147+step.z*sin(walk.dir-yaw),.066+step.y+fly*.134,(fore?.243:-.261)*(1-w)+step.z*cos(walk.dir-yaw)+.091*w+(fore?.301:-.183)*fly)
      if(fore){
        p.lerp(V(d*.171,.621-.088*lean,.339),w)
        finger(o,root,i,p)
      }else if(carry)p.lerp(V(d*.308,.121,-.116),carry)
      chain.pose(a,p)
      paw.position.copy(p)
      paw.rotation.set(fore?w*-.519:-.013+.64*fly,.139*d,.076*d)
    }
    const near=-sin(yaw)
    const base=V(0,high-.143,-.298-.078*(1-w))
    const c=V(near*.177,high+.286+.219*sin(t*3.221)*wag,-.964-.132*cos(t*5.217))
    const tip=V(near*.126,high+.348,-1.154-.147*wag)
    const k=o.pinned||0
    if(k>0){
      const hit=root.worldToLocal(o.tailTo.clone())
      tip.lerp(hit,k)
      c.lerp(hit.clone().lerp(base,.163),k)
      c.y=mix(c.y,hit.y+.012,k)
    }
    tail(base,base.clone().add(V(near*.077,-.157,-.386)),c.clone().add(V(0,-.471*(1-k),-.04)),c)
    const q=V(near*.248,high+.712+wag*.216*sin(t*5),-.938)
    const r=V(near*.168,high+.631,-1.363+.164*sin(t*3.129))
    q.lerp(c.clone().lerp(tip,.313),k);r.lerp(c.clone().lerp(tip,.669),k)
    curl(c,q,r,tip)
    end.position.copy(tip)
  }
  return {root,body,head:h,pose,quad:true,muzzle:.402,nose,tooth,rig:{limbs},height:spec.size*1.557,tail:end}
}
