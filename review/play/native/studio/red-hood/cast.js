import {T,V,pi,tau,sin,cos,ease,mix,group,ball,dot,cyl,box,stick,link,line,lathe,batch,shade,flower,food,cream,red,dark,gold,leaf} from './forms.js'
const skin=0xffbc8a, cocoa=0x663320, coffee=0x47232a, rose=0xf67669, white=0xfff9e7
const sides=[-1,1]
function bow(p,x,y,z,size,c=red){
  const b=group(p,x,y,z);b.scale.setScalar(size)
  for(const s of sides){
    ball(b,c,.068*s,.02,0,.065,.042,.032).rotation.z=.34*s
    ball(b,c,.043*s,-.058,0,.025,.083,.019).rotation.z=.48*s
  }
  ball(b,gold,0,0,.025,.037)
}
function bonnet(p){
  const hat=group(p)
  ball(hat,cream,0,.285,-.065,.46,.28,.395)
  for(let i=0;i<22;i++)ball(hat,white,.41*sin(i*tau/22),.204,.35*cos(i*tau/22),.08,.079,.082)
  bow(hat,0,.215,.432,.72,0xa66eb6)
  return batch(hat)
}
function hood(p){
  const h=group(p)
  // Slanted opening, deep cowl and a little peak folded over the back.
  const shell=lathe(h,red,[[-.37,.47,.49,.018],[-.32,.516,.538,.01],[-.15,.565,.592],[.13,.552,.579],[.37,.456,.508,-.033],[.55,.33,.37,-.095],[.74,.16,.19,-.225],[.82,.055,.075,-.195],[.84,0,0,-.16]])
  shell.rotation.x=-pi/2
  const rim=[]
  for(let i=0;i<46;i++){
    const a=i*tau/46,x=.465*sin(a),y=.478*cos(a)-.008,z=.368+.036*cos(a)
    rim.push([x,y,z])
    dot(h,cream,x,y,z,.041,.041,.035)
  }
  line(h,red,.055,rim.map(([x,y,z])=>[x*1.092,y*1.092,z-.043]),true)
  return batch(h)
}
function spectacles(p,z,y,sep,r){
  for(const s of sides)line(p,coffee,.011,Array.from({length:16},(_,i)=>[s*sep+r*cos(tau*i/16),y+r*sin(tau*i/16),z]),true)
  stick(p,coffee,.011,[-sep+r,y,z],[sep-r,y,z])
}
function face(p,id){
  const girl=id==='hood',old=id==='granny',man=id==='hunter'
  const h=group(p,0,1.608,.012),base=group(h)
  const hair=old?0xf4dfc8:man?0x773721:cocoa
  ball(base,hair,0,.054,-.065,.48,.485,.412)
  ball(base,skin,0,-.03,.04,.451,.416,.404)
  ball(base,skin,0,-.133,.055,.427,.312,.375)
  const eyes=[],braids=[]
  for(const s of sides){
    ball(base,skin,s*.427,-.116,.02,.077,.088,.049)
    ball(base,rose,s*.282,-.161,.336,.081,.05,.025).rotation.y=.68*s
    for(let i=0;i<3;i++)dot(base,0xbb5436,s*(.245+.028*i),-.159+.023*(i%2),.372-.02*i,.009)
    const e=group(h,s*.173,-.065,.418);e.rotation.y=s*.36
    ball(e,dark,0,0,0,.038,.055,.021)
    ball(e,white,-.009,.022,.019,.012)
    if(!man)stick(e,dark,.009,[s*.024,.018,0],[s*.047,.035,0])
    const brow=line(h,hair,.014,[[s*.117,.041,.426],[s*.174,.066,.412],[s*.224,.053,.38]])
    eyes.push({e,brow})
    const bang=ball(base,hair,.18*s,.268,.292,.271,.136,.112)
    bang.rotation.z=-.57*s
    ball(base,hair,s*.374,.112,.177,.096,.222,.138).rotation.z=s*.32
    if(girl){
      const braid=group(h,s*.378,-.155,.186)
      for(let i=0;i<5;i++)ball(braid,i%2?0x804526:hair,s*(.045+.045*i),-.064*i,.084+i*.022,.09-i*.006,.078,.08).rotation.z=s*(i%2?.83:-.37)
      bow(braid,.235*s,-.284,.216,.58)
      ball(braid,hair,s*.273,-.347,.185,.048,.08,.054).rotation.z=.46*s
      braids.push(batch(braid))
    }
  }
  ball(base,hair,-.114,.25,.35,.255,.113,.098).rotation.z=.51
  ball(base,skin,0,-.142,.449,man?.075:.04,man?.057:.032,.044)
  if(man){
    ball(base,hair,0,-.293,.19,.427,.275,.29)
    for(let i=-3;i<=3;i++)ball(base,hair,i*.105,-.428+.015*i*i,.302-.013*i*i,.105,.122,.13)
    for(const s of sides)ball(base,0x8b4525,s*.112,-.204,.457,.136,.045,.057).rotation.z=-s*.24
    ball(base,0x673c28,0,.324,0,.642,.074,.559)
    lathe(base,0x915531,[[.33,.43],[.61,.338],[.65,.316],[.65,0]])
    cyl(base,coffee,0,.41,0,.422,.081,.422)
    ball(base,red,.429,.597,.097,.084,.29,.042).rotation.z=-.49
    stick(base,cream,.009,[.325,.372,.14],[.52,.78,.14])
  }else if(old){
    spectacles(base,.464,-.084,.177,.14)
    ball(base,hair,0,.443,-.182,.254,.233,.232)
  }else if(!girl)ball(base,hair,-.28,-.264,-.261,.25,.2,.205)
  const smile=line(h,dark,.013,[[-.094,-.221,.411],[0,-.261,.407],[.094,-.221,.411]])
  const mouth=group(h,0,-.251,man?.486:.412)
  ball(mouth,0x631e24,0,0,0,.076,.069,.02)
  ball(mouth,rose,0,-.031,.013,.046,.026,.012)
  batch(base)
  const cap=girl?hood(h):null
  if(!girl)h.scale.setScalar(old?.91:.835)
  return {h,pose(t,o,sp){
    const talk=sp?.who===id,am=talk?sp.level:0,open=talk&&sp.open
    const blink=sin(2.05*t+(girl?0:1.92))>.995
    eyes.forEach(({e,brow},i)=>{
      e.scale.y=(blink||o.shut)?.105:o.shock?1.23:1
      brow.position.y=(o.shock?.044:o.sad?.017:0)+.014*am
      brow.rotation.z=o.sad?(i?-.19:.19):0
    })
    smile.visible=!(open||o.shock||o.sad||man)
    mouth.visible=!smile.visible
    mouth.scale.set(o.shock?.58:1,open?.54+am:o.shock?.88:.2,1)
    h.rotation.set((o.nod||0)+.032*sin(3*t)+am*.093,(o.look||0)+.033*sin(1.6*t),.045*sin(t*1.9)+(o.tilt||0),'YXZ')
    if(girl){
      cap.visible=o.cap!==false
      cap.position.y=o.capLift||0
      cap.rotation.x=-(o.capLift||0)*.6
      braids.forEach((b,i)=>b.rotation.x=.12*sin(t*3+i)+.26*(o.sway||0))
    }
  }}
}
export function hamper(p){
  const b=group(p),weave=group(b)
  line(weave,0x975023,.023,[[-.28,-.335,0],[-.23,-.091,0],[0,0,0],[.23,-.091,0],[.28,-.335,0]])
  lathe(weave,0xb76831,[[-.579,0],[-.579,.19,.15],[-.551,.219,.17],[-.324,.302,.22]])
  for(let i=0;i<24;i++){
    const a=tau*i/24
    stick(weave,0xe39a4a,.014,[.21*sin(a),-.563,.167*cos(a)],[.298*sin(a),-.33,.22*cos(a)])
  }
  for(let i=0;i<7;i++){
    const y=-.553+i*.038,r=.223+i*.013
    line(weave,i===6?0x88411d:0xce8139,i===6?.025:.012,Array.from({length:24},(_,k)=>[r*sin(k*tau/24),y,r*.754*cos(k*tau/24)]),true)
  }
  for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)box(weave,(i+j)%2?0xe34131:cream,i*.043,-.312-j*.037,.23-.003*i*i,.044,.038,.014)
  batch(weave)
  const goods=[0,1,2].map(i=>food(b,i))
  goods[0].position.set(-.11,-.289,.048);goods[0].rotation.z=-.51
  goods[1].position.set(.05,-.422,-.089);goods[2].position.set(.13,-.293,.074)
  return {b,goods}
}
// z advances along a character's own forward axis. During support, foot travel
// cancels root travel exactly. During swing, the sole clears the floor.
export function stride(distance,length,offset,amount){
  const u=((distance/length+offset)%2+2)%2,v=Math.max(0,u-1)
  return [length*(.5-u+2*v*v*(3-2*v))*amount,sin(pi*v)**2*amount]
}
function hinge(a,b,reach,forward){
  const u=V(...a),v=V(...b),dir=v.clone().sub(u).normalize()
  const bend=V(0,0,forward);bend.addScaledVector(dir,-bend.dot(dir)).normalize()
  const side=Math.sqrt(Math.max(.0005,reach**2-u.distanceToSquared(v)/4))
  return u.lerp(v,.5).addScaledVector(bend,side).toArray()
}
export function person(scene,id){
  const girl=id==='hood',old=id==='granny',man=id==='hunter',color=man?0x5d6334:old?0xa077bf:girl?0x743b28:0xdb5523
  const root=group(scene),body=group(root),clothes=group(body),mantle=group(body),head=face(body,id)
  root.scale.setScalar(girl?1:man?1.44:old?1.202:1.33)
  shade(root,0,.01,.58,.353)
  const top=girl?cream:color
  lathe(clothes,top,[[.713,.234,.172],[.91,.197,.151],[1.09,.252,.184],[1.18,.214,.142],[1.23,0]])
  if(!man){
    lathe(clothes,color,[[.41,.407,.34],[.438,.417,.35],[.655,.325,.273],[.9,.199,.158]],.034)
    for(let i=0;i<27;i++)dot(clothes,cream,.371*sin(tau*i/27),.41,.318*cos(tau*i/27),.054,.044,.044)
    if(!girl){
      ball(clothes,cream,0,.694,.221,.274,.284,.066).rotation.x=-.39
      box(clothes,cream,0,1,.165,.281,.251,.045)
      for(const s of sides)ball(clothes,cream,s*.146,1.091,.143,.039,.16,.038).rotation.z=-.29*s
    }
  }else{
    cyl(clothes,0x6a3825,0,.791,0,.272,.092,.224)
    box(clothes,gold,0,.792,.218,.124,.076,.02)
    for(const s of sides)ball(clothes,0x754325,.165*s,1,.13,.09,.25,.036)
  }
  for(let j=0;j<3;j++)ball(clothes,gold,0,.956+j*.083,.199,.021)
  if(girl){
    const cape=lathe(mantle,red,[[-.643,.583,.246,-.166],[-.52,.521,.24,-.115],[-.25,.433,.236,-.04],[0,.283,.196],[.067,.134,.146]],.033)
    mantle.position.set(0,1.19,-.098)
    cape.rotation.x=.264
    for(let i=0;i<32;i++)dot(cape,cream,.576*sin(tau*i/32),-.633,-.166+.214*cos(tau*i/32),.051,.035,.03)
    for(let s of sides)ball(mantle,red,.221*s,-.072,.21,.177,.082,.134).rotation.z=-s*.423
    bow(mantle,0,-.098,.387,1.32)
  }
  batch(mantle);batch(clothes)
  const limbs=sides.map(s=>{
    const shoe=group(root),sock=man?0x473925:cream,leather=girl?red:coffee
    ball(shoe,leather,0,.079,.048,.098,.078,.173)
    ball(shoe,coffee,0,.035,.043,.098,.034,.171)
    ball(shoe,sock,0,.131,0,.074,.06,.087)
    box(shoe,leather,0,.153,.048,.16,.034,.035)
    dot(shoe,gold,.079*s,.149,.05,.021)
    const hand=group(body)
    ball(hand,skin,0,0,0,.079,.093,.072)
    ball(hand,skin,-s*.049,.024,.049,.049,.051,.043)
    const pinky=line(hand,skin,.024,[[0,.045,0],[0,.127,.002],[0,.163,.039],[0,.143,.073],[0,.11,.077]])
    const limb=(c,r,p=body)=>cyl(p,c,0,0,0,r,1,r)
    return {s,shoe:batch(shoe),leg:limb(sock,.063,root),thigh:limb(sock,.084,root),knee:ball(root,sock,0,0,0,.067),hand,pinky,
      sleeve:limb(top,.094),shoulder:ball(body,top,.256*s,1.095,0,.118,.13,.116),elbow:ball(body,top,0,0,0,.094),cuff:limb(top,.079)}
  })
  const basket=girl?hamper(limbs[0].hand):null
  const flowers=group(limbs[1].hand)
  if(girl)for(let i=0;i<5;i++)flower(flowers,0,-.099,0,.42+.052*(i%2),[red,gold,0x488ed6,cream,rose][i]).rotation.z=(i-2)*.36
  for(const stem of flowers.children)batch(stem)
  function pose(t,o,sp){
    const {x=0,y=0,z=0,yaw=0,walk=0,dist=0,lean=0,down=0}=o
    root.visible=true;root.position.set(x,y,z);root.rotation.y=yaw
    const phase=dist/.438*pi,sway=walk*sin(phase)
    body.position.y=.04*walk*sin(phase)**2-down+.008*sin(t*3)
    body.rotation.set(lean,.048*walk*cos(phase),.037*sway+(o.roll||0))
    head.pose(t,{...o,sway},sp);mantle.visible=o.cap!==false
    mantle.rotation.x=.12*walk+.081*sway
    limbs.forEach(({s,shoe,leg,thigh,knee,hand,pinky,sleeve,elbow,cuff},i)=>{
      const [step,lift]=stride(dist,.438,i,walk)
      const hip=[s*.113,.694+body.position.y,0],ankle=[s*.117,.119+.134*lift,step]
      const k=hinge(hip,ankle,.31,1)
      shoe.position.set(ankle[0],ankle[1]-.119,step)
      shoe.rotation.x=-step*1.9*lift;knee.position.set(...k)
      link(leg,ankle,k);link(thigh,k,hip)
      const shoulder=[s*.251,1.096,0],grip=i?o.blooms:!!o.bag
      const rest=[s*(grip?.487:.409),grip?.89+.037*sway:.635+.067*walk,.106-step*(grip?.51:.98)+(grip?.164:0)]
      const point=o.worldHands?.[i]
      const target=point?body.worldToLocal(V(...point)).toArray():o.hands?.[i],u=o.reach??1
      const palm=target?rest.map((a,j)=>mix(a,target[j],u)):rest
      const joint=hinge(shoulder,palm,.264,-1)
      joint[0]+=.044*s
      hand.position.set(...palm);elbow.position.set(...joint)
      hand.rotation.z=o.pinky===i?-s*.39:0
      link(sleeve,shoulder,joint);link(cuff,joint,palm)
      pinky.visible=o.pinky===i
    })
    if(basket){
      basket.b.visible=!!o.bag;basket.b.rotation.set(-lean+.147*walk*sin(phase-.61),0,-limbs[0].hand.rotation.z)
      basket.goods.forEach((g,i)=>g.visible=i<(o.count??3))
      flowers.visible=!!o.blooms
      flowers.children.forEach((g,i)=>g.visible=i<o.blooms)
      flowers.rotation.z=-.22+.154*sway
    }
  }
  return {root,body,limbs,pose,basket,head}
}
export function wolf(scene){
  const root=group(scene),body=group(root),torso=group(body),head=group(body,0,1.19,.569),face=group(head)
  const fur=0x807a79,ash=0x504955,belly=0xffdfae,nose=0x26253b
  shade(root,0,0,.59,1.19)
  ball(torso,fur,0,.754,-.06,.374,.39,.769)
  ball(torso,belly,0,.622,.079,.351,.296,.6)
  ball(torso,fur,0,.965,.442,.404,.497,.387)
  for(let i=-2;i<=2;i++)ball(torso,belly,i*.113,.873+.035*Math.abs(i),.69-.02*i*i,.115,.235,.107).rotation.z=i*.2
  const tail=group(body,0,.798,-.673),tuft=group(tail)
  tuft.rotation.x=-.956
  lathe(tuft,fur,[[0,.063],[.261,.148],[.581,.231],[.85,.181]])
  lathe(tuft,ash,[[.849,.181],[1,.135],[1.234,0]])
  ball(face,fur,0,.121,0,.423,.409,.405)
  const ears=[],eyes=[]
  for(const s of sides){
    const ear=group(head,s*.243,.353,0)
    lathe(ear,ash,[[0,.166,.111],[.23,.126,.075,-.044],[.55,.004,.003,-.139]])
    ball(ear,0xed9286,0,.203,.046,.073,.218,.032).rotation.x=-.293
    ears.push(ear)
    for(let i=0;i<3;i++)ball(face,i===0?fur:belly,s*(.367-.02*i),.109-.11*i,.049,.218,.093,.16).rotation.z=s*(.24-i*.393)
    const eye=group(head,s*.17,.167,.356)
    ball(eye,0xffdf9b,0,0,0,.092,.112,.056)
    ball(eye,nose,-.021*s,.004,.047,.042,.076,.034)
    ball(eye,white,-.026*s,.043,.075,.013)
    const brow=ball(head,ash,s*.17,.285,.36,.119,.027,.035)
    eyes.push({eye,brow})
    ball(face,rose,s*.294,-.007,.283,.075,.049,.029).rotation.y=.55*s
  }
  ball(face,belly,0,-.02,.362,.282,.172,.536)
  ball(face,fur,0,.061,.405,.188,.116,.431)
  ball(face,nose,0,.064,.868,.13,.119,.113)
  ball(face,0x6c6680,-.043,.108,.961,.034,.023,.016)
  const jaw=group(head,0,-.128,.236)
  ball(jaw,belly,0,-.047,.242,.205,.094,.401)
  ball(jaw,coffee,0,.019,.236,.207,.051,.403)
  const tongue=ball(jaw,rose,0,.046,.49,.113,.044,.14)
  for(const s of sides){
    for(let i=0;i<3;i++)dot(face,ash,s*(.205-.018*i),.026*(i%2)-.028,.679+i*.032,.013)
    const fang=group(face,s*.149,-.221,.597)
    lathe(fang,cream,[[0,0],[.122,.048]])
  }
  const cap=bonnet(head),glasses=group(head)
  spectacles(glasses,.449,.174,.167,.126)
  batch(face);batch(torso)
  const legs=[0,1,2,3].map(i=>{
    const paw=group(root)
    ball(paw,belly,0,0,.034,.097,.078,.141)
    for(let x=-1;x<=1;x++)dot(paw,belly,x*.055,-.015,.153,.045,.052,.063)
    return {paw:batch(paw),upper:cyl(root,fur,0,0,0,.116,1,.116),lower:cyl(root,fur,0,0,0,.072,1,.072),joint:ball(root,fur,0,0,0,.114)}
  })
  function pose(t,o,sp){
    const {x=0,y=0,z=0,yaw=0,walk=0,dist=0,sleep=0,run=false,cap:hat=false}=o
    root.visible=true;root.position.set(x,y,z);root.rotation.y=yaw
    const phase=pi*dist/.592,breath=sin(t*(sleep?2:3.7)),talk=sp?.who==='wolf'
    const bounce=walk*.085*sin(phase)**2+.029*breath-.377*sleep
    body.position.y=bounce
    head.rotation.set(.046*sin(t*2)+(o.nod||0)+.07*walk*sin(phase*2),o.look||0,.038*breath+(o.tilt||0),'YXZ')
    head.position.y=1.19-.269*sleep+(o.rise||0)
    tail.rotation.x=.35+.111*breath+.36*walk
    tail.rotation.y=.43*sin(t*4)+.44*walk+(o.tail||0)
    jaw.rotation.x=.037+(talk&&sp.open?.226+sp.level*.18:0)+(o.roar||0)*.78+.09*walk+.089*sleep
    tongue.position.z=.49+.366*(o.lick||0)
    cap.visible=glasses.visible=hat
    ears.forEach((e,i)=>{
      e.rotation.z=(i?-1:1)*(.372+.067*sin(t*4+i)+.36*(o.perk||0))
      e.rotation.x=.147*sin(t*3+i)-walk*.436
      eyes[i].eye.scale.y=sleep>.85||sin(3*t)>.994?.084:1+(o.wide||0)*.35
      eyes[i].brow.rotation.z=(i?1:-1)*(o.wide?-.23:.32)
    })
    legs.forEach(({paw,upper,lower,joint},i)=>{
      const s=i%2?1:-1,front=i<2,a=[.21*s,.745+bounce,front?.44:-.486]
      const [step,lift]=stride(dist,.592,(i%2)+(front?0:1),walk)
      const foot=[.224*s,.078+lift*(run?.283:.15),a[2]+step+.23*sleep]
      if(i===1&&o.knock){foot[1]+=o.knock;foot[2]+=.783}
      const k=hinge(a,foot,.367,front?-1:1)
      link(upper,a,k);link(lower,k,foot);joint.position.set(...k);paw.position.set(...foot)
    })
  }
  return {root,pose}
}
