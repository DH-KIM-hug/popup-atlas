import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {paperKit} from '../../cast/paper.js'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales29'

const fur='#ff8b22',peach='#ffe0a2',coffee='#532920',cheek='#f78564',clay='#8a4423'
function stripe(g,x,y,z,w,h,c=coffee){
  return patch(g,x,y,z,soft([[-w*.67,h*.5],[w*.63,h*.51],[w*.473,h*.128],[w*.156,-h*.341],[0,-h*.611],[-w*.211,-h*.414],[-w*.52,.123*h]],1),c)
}
function tigerHead(fold,h){
  const ears=[]
  for(const d of sides){
    const p=group(h,d*.404,.325,-.093)
    ears.push(p)
    fold(p,0,0,0,coffee,[[-.208,.09,.091],[0,.224,.123],[.187,.134,.077],[.223,.067,.044]])
    disk(p,0,0,.079,.217,.214,coffee)
    disk(p,0,0,.133,.143,.148,peach)
  }
  fold(h,0,0,0,fur,[[-.412,.219,.172],[-.326,.472,.277],[-.181,.562,.33],[.084,.552,.32],[.322,.412,.272],[.427,.224,.167],[.444,.077,.081]])
  disk(h,0,.009,.287,.561,.447,fur)
  fold(h,0,-.155,.055,peach,[[-.283,.214,.137],[-.206,.428,.221],[-.081,.53,.302],[.076,.499,.239]])
  patch(h,0,-.172,.373,soft([[-.553,.065],[-.418,.129],[-.183,.118],[0,.217],[.182,.113],[.33,.137],[.55,.098],[.407,-.144],[.119,-.302],[-.262,-.257],[-.446,-.141]],2),peach)
  const eyes=[]
  for(const d of sides){
    for(let i=0;i<3;i++){
      const x=[.462,.491,.461][i],y=.132-i*.122
      const a=stripe(h,d*x,y,.39,.081,.182)
      a.rotation.z=-d*(1.209+.264*i)
      const b=stripe(h,d*(x+.053),y,.067,.079,.297)
      b.rotation.set(-.301,d*1.563,.37+d*.298)
    }
    disk(h,.321*d,-.101,.397,.081,.082,cheek)
    const eye=group(h,d*.206,.017,.379)
    const pupil=disk(eye,0,0,.025,.046,.058,coffee,o=>o(ivory,-.012,.022,.011))
    const lid=patch(eye,0,0,.028,soft([[-.091,.014],[-.041,-.024],[.031,-.024],[.083,.029],[.074,-.031],[-.037,-.072],[-.082,-.042]],1),coffee)
    const brow=disk(eye,.009*d,.103,.021,.098,.023,coffee)
    const spiral=group(eye,0,0,.043)
    const points=[]
    for(const dir of [1,-1])for(let j=0;j<32;j++){
      const i=dir===1?j:31-j,a=i*.393,r=.021+.00337*i+.012*dir
      points.push([r*cos(a),r*sin(a)])
    }
    patch(spiral,0,0,0,points,coffee)
    const tear=patch(h,.23*d,-.098,.427,soft([[0,.089],[-.067,-.059],[-.021,-.118],[.077,-.115],[.059,-.042]],2),'#65c5ed')
    eyes.push({d,pupil,lid,brow,spiral,tear})
  }
  stripe(h,0,.297,.326,.107,.308)
  for(let j=0;j<2;j++)for(const d of sides)stripe(h,d*.08,.398-j*.112,.343,.067,.167).rotation.z=d*1.273
  const lip=group(h,0,-.191,.406)
  const open=disk(lip,0,-.032,.009,.137,.113,coffee,o=>o('#fa917e',.003,-.088,.091,.051))
  const grin=group(lip)
  for(const d of sides){
    const half=patch(grin,0,0,.026,soft([[-.02,.059],[.031,.057],[.068,.018],[.121,.024],[.165,.076],[.161,-.012],[.099,-.046],[.017,-.032]],1),coffee)
    half.scale.x=d
  }
  const nose=disk(h,0,-.099,.439,.067,.042,coffee)
  const bump=disk(h,0,.426,.126,.137,.126,'#ef7a80')
  return {eyes,nose,lip,pose(t,o){
    const {dizzy=0,sad,shut,angry,cry,surprise,roar=0}=o
    for(const [i,{d,pupil,lid,brow,spiral,tear}] of eyes.entries()){
      const blink=Math.max(shut,o.sleep,1-Math.abs((t+o.phase)%4.167-.165)/.138)
      pupil.visible=blink<.628&&dizzy<.288&&!o.joy
      pupil.position.x=.023*o.look
      pupil.scale.y=(1-.716*blink)*(1+.287*surprise)
      lid.visible=!pupil.visible&&dizzy<.288
      lid.rotation.z=(o.joy?pi:0)+.416*d*sad
      brow.visible=angry+sad+surprise>.275&&dizzy<.288
      brow.rotation.z=d*(.462*angry-.55*sad)
      spiral.visible=dizzy>=.288;spiral.rotation.z=t*4.129
      tear.visible=cry>.163
      tear.position.y=-.096-((2*t+i*.544)%1)**2*.329
      ears[i].rotation.z=d*(-.274+.321*sad+.217*sin(6.171*t)*surprise)
    }
    open.visible=o.open||roar>.19||surprise>.455||cry>.47
    open.scale.y=.636+.539*roar+.624*o.level+.239*surprise
    grin.visible=!open.visible
    grin.rotation.z=sad>.516?pi:0
    bump.visible=o.bump>.037;bump.scale.setScalar(o.bump||.01)
  }}
}


function tassel(fold,p){
  const path=Array.from({length:16},()=>V())
  const bands=path.slice(1).map((v,i)=>tube(fold,p,i%4<2||i===14?coffee:fur,.089,.091))
  const end=group(p)
  fold(end,0,0,0,coffee,[[-.079,.045],[-.014,.095],[.069,.081],[.105,.032]])
  return (t,o,y)=>{
    const {wag=0,stand=0,flat=0}=o
    const side=o.yaw<0?1:-1
    const r=.147+.327*stand+.275*flat+.041*wag
    for(const [i,v] of path.entries()){
      const u=i/15
      const a=.215*sin(3.951*t+u*2)*(.423+wag)
      v.set(side*r*u+.106*sin(6.234*u+t)*u,
        y-.11-.274*stand+.855*u*u-.268*sin(u*2*pi)+a*u,
        -.685+.401*stand-1.464*u+.489*u*u+.163*sin(4*t)*u*wag)
      v.y=Math.max(.106,v.y)
      if(i)bands[i-1].place(path[i-1],v)
    }
    end.position.copy(path.at(-1))
  }
}
export function stripedTiger(H,spec){
  const fold=folds(H,.609),root=group(H.scene),frame=group(root),h=group(frame),body=group(frame)
  root.name=spec.name
  // Paint along the longitudinal axis of the folded torso. Project
  // each wedge onto the adjacent facets so its edges meet at a crease.
  const kit=paperKit(H,{T:.019,ppu:182})
  const rows=[[-.395,.187,.544],[-.301,.326,.763],[-.146,.373,.819],[.11,.381,.819],[.356,.264,.658],[.43,.159,.429]]
  kit.tube('striped coat',rows.map(([a,b,c])=>[a,b,c,b*.609]),{parent:body,tint:fur,capTop:true,capBottom:true,paint(P,S){
    S.fill(P,fur)
    S.print(P,(ctx,f)=>{
      if(f.side==='bottom'||f.y1<-.038)return
      ctx.fillStyle=coffee
      for(let i=-2;i<=2;i++){
        const z=i*.239
        if(f.side==='top'){
          ctx.fillRect(-.336,(z-.073-f.o.z)/f.ey.z,.672,.146/f.ey.z)
        }else if(Math.abs(f.ex.z)>.01){
          const point=(a,b)=>{
            const y=f.Y(b)
            return [(z+a-f.o.z-y*f.ey.z)/f.ex.z,y]
          }
          ctx.beginPath()
          ctx.moveTo(...point(-.082,.455))
          ctx.lineTo(...point(.085,.455))
          ctx.quadraticCurveTo(...point(.059,.148),...point(-.017*i,i%2?.076:-.063))
          ctx.quadraticCurveTo(...point(-.082,.189),...point(-.082,.455))
          ctx.fill()
        }
      }
    })
  }})
  fold(body,0,-.147,.011,peach,[[-.266,.181,.384],[-.163,.329,.619],[-.038,.364,.721],[.093,.299,.742]])

  const face=tigerHead(fold,h)
  const legs=[]
  const limbs=[{},{}]
  for(const fore of [true,false])for(const d of sides){
    const chain=hinge(fold,frame,fur,fur,fore?.151:.191,.136,.097,fore?-1:1,.325)
    const paw=group(frame)
    fold(paw,0,0,.039,peach,[[-.093,.104,.156],[-.026,.138,.192],[.048,.133,.186],[.119,.075,.106]])
    for(const side of sides)trim(paw,side*.054,.003,.228,.011,.079,'#985538',side*-.169)
    const hip=group(frame)
    fold(hip,0,0,0,fur,[[-.21,.087,.134],[-.094,.163,.201],[.111,.183,.215],[.23,.103,.131]])
    const tab=stripe(hip,.144*d,.031,.052,.089,.225)
    tab.rotation.y=d*1.366;tab.rotation.z=-.824
    const limb=limbs[d===1?1:0]
    limb[fore?'hand':'foot']=paw
    Object.defineProperty(limb,fore?'armError':'legError',{get:()=>chain.excess})
    legs.push({d,fore,chain,paw,hip})
  }
  const tail=group(frame),sway=tassel(fold,tail)
  function pose(t,o){
    const {yaw,stand=0,walk,flat=0,down,lean,tilt,nod,roar=0,back=0,swim=0,shake=0,wrapped=0}=o
    const k=stand,low=flat
    root.position.set(o.x,o.y,o.z);root.rotation.set(0,0,o.roll,'ZXY')
    frame.rotation.set(0,yaw,0)
    const g=gait(o,.693,.572,.287)
    const reverse=cos(walk.dir-yaw)<0?-1:1
    const high=mix(g.hip+.07,.341,low)-down+.026*sin(2.844*t)
    body.position.set(.029*g.q,high+.219*k,-.085*k)
    body.rotation.set(.066*g.q-1.347*k+.476*lean+.117*swim*cos(6*t),0,.088*shake*sin(t*17))
    body.scale.y=1-.307*low
    const dip=lean*.711
    h.position.set(.032*g.q+.076*shake*sin(t*22.9),high+.356+.679*k-.069*low+.099*roar-dip+.04*g.q,.728-.617*k+.437*k*(1-k)+.188*lean+.136*low)
    h.rotation.set(-.081+nod+.306*lean+.173*swim-.125*roar,-.516*sin(yaw)+o.focus,tilt+.065*g.q+.11*shake*sin(18*t),'YXZ')
    face.pose(t,o)
    for(const {fore,d,paw,chain,hip} of legs){
      const step=g.feet[fore===(d===1)?0:1]
      const z=(fore?.458:-.444)*(1-k)+.054*k
      const joint=V(.236*d,high+(fore?.028:-.077)+(fore?.582:-.008)*k+(fore?-.262:.097)*lean,z)
      const f=V(.228*d+step.z*sin(walk.dir-yaw),.105+step.y+o.fly*.163,z+step.z*cos(walk.dir-yaw)+(fore?.473:-.387)*low)
      const paddle=sin(t*8.86+pi*(d===1)+2*fore)
      if(fore){
        f.lerp(V(d*.443,1.089+.052*paddle,.449),k)
        if(o.eyeCover&&d>0)f.lerp(frame.worldToLocal(h.localToWorld(V(.206,.017,.433))),o.eyeCover)
        if(o.hands?.[d===1?1:0])finger(o,frame,d===1?1:0,f)
      }
      if(back)f.lerp(V(.426*d,.712+.152*paddle,fore?.627:-.548),back)
      if(swim)f.lerp(V(.416*d,.45+.409*paddle,z+.304*cos(t*8.86+pi*(d===1))),swim)
      if(wrapped)f.lerp(V(d*.149,.233,z*.603),wrapped*(1-swim))
      hip.position.copy(joint).lerp(f,.183)
      hip.rotation.x=step.z*.96
      hip.visible=!fore
      chain.pose(joint,f)
      paw.position.copy(f)
      paw.rotation.set(-1.102*back+(fore?-.86*k:0)+step.pitch*pi/282*reverse,.096*d,fore?-.171*k:0)
    }
    sway(t,o,high)
    tail.visible=wrapped<.883
    if(wrapped)tail.scale.setScalar(1-.632*wrapped)
    else tail.scale.setScalar(1)
  }
  return {root,head:h,frame,body,tail,rig:{limbs},pose,quad:true,height:spec.size*1.622,nose:face.nose,lip:face.lip,muzzle:.46}
}


function smile(g,k=1){
  g.scale.setScalar(k)
  const blink=eyes(g,{x:.177,y:.023,z:.015,w:.044,height:.047,yaw:.078,cheek:.062,iris:coffee})
  const lip=patch(g,0,-.066,.025,soft([[-.126,.051],[-.039,-.014],[.036,-.013],[.132,.041],[.064,-.071],[-.073,-.07]],1),coffee)
  const open=disk(g,0,-.075,.031,.076,.062,coffee,o=>o('#f58067',0,-.042,.042,.028))
  disk(g,0,-.025,.041,.024,.019,coffee)
  return (t,o)=>{
    blink(t,o)
    lip.rotation.z=o.sad>.307?pi:0
    open.visible=o.open||o.eat>.011||o.surprise>.419
    open.scale.y=.414+.731*o.level+.56*(o.eat||0)+.19*o.surprise
    lip.visible=!open.visible
  }
}
function chestnut(g,fold,h){
  const coat='#8d3922'
  fold(g,0,0,0,coat,[[.027,.201,.119],[.081,.419,.26],[.239,.533,.363],[.47,.487,.314],[.659,.364,.245],[.879,.179,.126],[.94,.084,.053]])
  patch(g,0,.812,.092,soft([[-.327,-.212],[.037,.077],[.104,.352],[.237,.355],[.133,.209],[.21,-.039],[.367,-.219],[.133,-.146],[-.024,-.262],[-.057,-.109]],1),'#b05d34')
  patch(g,0,.116,.303,soft([[-.41,.006],[-.221,.128],[.112,.147],[.426,.057],[.31,-.058],[0,-.103],[-.288,-.058]],1),'#dd985a',(o,a,r,l)=>{
    for(let j=-3;j<=3;j++)l('#ac6739',.014,[j*.063,-.072],[j*.088,.103])
  })
  h.position.set(0,.462,.381)
  return 1.051
}
function bloom(g){
  for(let j=0;j<5;j++){
    const a=j*2*pi/5
    disk(g,.106*sin(a),.106*cos(a),0,.091,.074,'#ff9cb6').rotation.z=a
  }
  disk(g,0,0,.033,.069,.061,gold)
}
function dung(g,fold,h){
  for(let i=0;i<3;i++){
    const w=.537-i*.117
    fold(g,0,.219+i*.244,0,['#8a4a2e','#97502b','#a55b32'][i],[[-.188,w*.694,w*.466],[-.122,w*.949,w*.643],[.007,w,w*.713],[.177,w*.658,w*.488]])
  }
  patch(g,0,.794,0,soft([[-.28,-.114],[-.043,.116],[.053,.317],[.289,-.134]],2),'#a65b33')
  const p=group(g,.169,.824,.174)
  p.scale.setScalar(.741)
  bloom(p)
  h.position.set(0,.354,.406)
  return 1
}
function mill(g,fold,h){
  const ash='#8d8880'
  fold(g,0,0,0,ash,[[.059,.279],[.146,.308],[.205,.411],[.307,.523],[.669,.578]])
  fold(g,0,0,0,'#bab2a4',[[.611,.581],[.693,.581]])
  fold(g,0,0,0,'#52403a',[[.694,.48],[.696,.48]])
  for(let i=-5;i<=5;i++){
    const a=.261*i,r=.547
    const j=group(g,r*sin(a),.421,r*cos(a))
    j.rotation.y=a
    for(let j1=0;j1<4;j1++)disk(j,.033*sin(i*4+j1),-.107+j1*.071,.018,.012,.009,j1%2?'#706561':'#d4cbbe')
  }
  const bat=group(g,.066,.686,0)
  fold(bat,0,0,0,'#a96230',[[-.151,.101],[.433,.112],[.467,.139],[.514,.127],[.536,.09]])
  trim(bat,0,.251,.11,.014,.363,'#d98743',.021)
  g.userData.bat=bat
  h.position.set(0,.454,.593)
  return 1.144
}
function pointFriend(g,fold,h){
  fold(g,0,0,0,'#88807a',[[0,.017],[.456,.052],[.544,.095]])
  fold(g,0,0,0,'#e2a960',[[.517,.096],[.568,.127],[.684,.118],[.831,.243],[1.021,.205],[1.118,.104]])
  disk(g,0,.941,.174,.231,.243,'#f3c485',(o,a,r,l)=>{
    for(let j=-3;j<=3;j++)l('#d79446',.008,[.048*j,-.176],[.056*j+.017,-.026],[.063*j,.166])
  })
  fold(g,0,0,0,'#b8844a',[[.501,.111],[.563,.127]])
  h.position.set(0,.927,.199)
  return .638
}
function carrier(g,fold,h){
  block(g,0,.27,-.012,.733,.847,.218,'#ae7633')
  for(let j=-3;j<=3;j++){
    trim(g,0,.668+j*.091,.119,.694,.058,j%2?'#ecb95e':'#dca347')
    trim(g,.091*j,.676,.136,.016,.809,'#ffe39a')
  }
  const straps=[]
  for(const d of sides){
    const pole=block(g,.394*d,.081,0,.097,1.659,.117,wood)
    pole.rotation.z=.084*d
    const rope=group(g,.262*d,1.214,.117)
    straps.push(rope)
    for(let i=0;i<4;i++)trim(rope,.024*d,-.054*i,.03,.166,.039,'#edbb6a',.169*d)
  }
  for(const y of [.302,1.107,1.549])trim(g,0,y,.082,.89-.144*y,.064,'#603323')
  trim(g,0,1.351,.047,.59,.329,'#cd893d')
  for(const d of sides)disk(g,.221*d,1.454,.081,.022,.021,'#613b23')
  h.position.set(0,1.342,.101)
  return .831
}


// The same laced sheet rests in the yard, opens under the tiger and
// travels on the frame. Every row turns around the previous reed.
function straw(g,h){
  const rows=[],n=27,len=.168
  for(let i=0;i<n;i++){
    const row=group(g)
    rows.push(row)
    block(row,0,-.028,0,1.634,.055,len+.021,i%2?'#db9638':'#eba947')
    for(let j=-1;j<=1;j++)block(row,j*.539,-.047,0,.079,.094,len+.023,j?'#f3c675':'#ffe2a1')
    for(const d of sides){
      const m=group(row,d*.825,-.012,0)
      m.rotation.y=d*pi/2
      trim(m,0,0,0,len,.05,'#a46321')
    }
  }
  const ends=[]
  for(const d of sides){
    const end=group(g)
    end.rotation.y=d*pi/2
    disk(end,0,0,0,.498,.498,'#c4822c',(o,a,r,l)=>{
      const points=[]
      for(let j=0;j<=72;j++){
        const a=j*pi/11,r=.044+j*.006
        points.push([r*cos(a),r*sin(a)])
      }
      l('#854717',.054,...points)
      l('#fcbc60',.023,...points)
    })
    ends.push(end)
  }
  return (t,o)=>{
    const curl=o.curl??1,inside=o.inside||0
    const weight=1+.321*inside
    const r=.504*weight
    const mid=.5*(n-1)
    for(const [i,v] of rows.entries()){
      const a=(i-mid)*len*curl/r
      const dist=(i-mid)*len
      const tangent=r/Math.max(.001,curl)
      v.position.set(0,.069+(1-cos(a))*tangent,curl<.001?dist:sin(a)*tangent)
      v.rotation.x=-a
    }
    for(const [i,end] of ends.entries()){
      end.visible=inside<.39&&curl>.938
      end.position.set(sides[i]*.818,r+.062,0)
      end.scale.setScalar(weight)
    }
    h.position.set(0,r+.158,r+.062)
    h.visible=curl>.718
    h.scale.setScalar(1.052)
  }
}
const builds={bam:chestnut,ddong:dung,jeolgu:mill,jige:carrier,songgot:pointFriend}
const paints={bam:'#87431d',ddong:'#934a27',jeolgu:'#938d85',jige:'#e9b765',myeongseok:'#8b4c26',songgot:'#f8c273'}
export function solstice(H,spec){
  const {size,name}=spec
  const root=group(H.scene),body=group(root),fold=folds(H,.589)
  root.name=name
  const h=group(body),mat=name==='myeongseok',jige=name==='jige',pin=name==='songgot'
  const roll=mat?straw(body,h):null
  const k=mat?1.122:builds[name](body,fold,h)
  const blink=smile(h,k)
  const limbs=[],fur=paints[name]
  const spread=mat?.531:jige?.389:pin?.112:.288
  for(const d of sides){
    const foot=group(root)
    if(!pin)fold(foot,0,0,.06,jige?wood:shade(fur),[[-.077,.078,.093],[.001,.119,.176],[.102,.074,.119]])
    const leg=tube(fold,root,jige?wood:fur,jige?.067:.082)
    if(pin)leg.m.visible=false
    const hand=group(root)
    fold(hand,0,0,.018,fur,[[-.084,.048],[0,.097],[.087,.059]])
    const arm=hinge(fold,root,fur,shade(fur,.911),jige?.079:.062,.057,.046,-1,jige?.353:pin?.137:.222)
    limbs.push({d,leg,foot,arm,hand,get armError(){return arm.excess},legError:0})
  }
  function pose(t,o){
    const {walk,eat=0,folded=0,lean,flat=0,tilt,yaw,nod,wiggle=0}=o
    const stride=gait(o,.321,jige?.483:.329,.417)
    const hide=pin?1:Math.max(folded,flat)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    root.position.set(o.x,o.y,o.z)
    const hop=.135*Math.abs(stride.q)
    body.position.set(0,(jige?.271:.149)*(1-hide)+hop+(jige?.327*(o.carry||0):0)-o.down+.012*sin(3.22*t),0)
    body.rotation.set(lean+.116*eat,.029*stride.q,tilt+.071*stride.q)
    body.scale.set(1+.244*flat,1-.733*flat,1+.331*flat)
    h.rotation.x=.17*nod
    if(body.userData.bat)body.userData.bat.rotation.z=-.526+.181*sin(t*4.7)+.368*wiggle
    if(roll)roll(t,o)
    blink(t,o)
    for(const [i,{d,leg,foot,arm,hand}] of limbs.entries()){
      const step=stride.feet[i],s=1-Math.max(folded,flat)
      foot.visible=leg.m.visible=hide<.925
      const p=V(d*(spread+.137*(o.carry||0)),.087+step.y+.121*o.fly,step.z)
      if(pin){foot.visible=false;leg.m.visible=false}
      else{
        leg.place(V(d*spread,body.position.y+.161,0),p)
        leg.m.visible=hide<.925
        foot.position.copy(p)
        foot.rotation.x=step.pitch*pi/269
      }
      const a=V(d*(jige?.296:spread),body.position.y+(jige?1.233:pin?.696:mat?.636:.322),pin?.035:mat?.391:.151)
      const target=V(d*(jige?.464:pin?.241:spread+.122),body.position.y+(jige?.619:pin?.567:.186)+.117*wiggle*sin(t*7+i),pin?.094:jige?.211:.354)
      target.z-=.468*step.z
      target.lerp(V(d*.211,h.position.y+.096,h.position.z+.105),eat)
      finger(o,root,i,target)
      target.lerp(a,1-s)
      arm.pose(a,target)
      arm.show(s>.374)
      hand.position.copy(target)
      hand.visible=s>.374
    }
  }
  return {root,head:h,body,pose,height:size*(jige?2.047:1.343),muzzle:.056,rig:{limbs}}
}
