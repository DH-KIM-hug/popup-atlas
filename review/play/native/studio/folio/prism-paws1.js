import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales29'

// Little faces in the star forest. All four feet have their own sole, two
// tapered folds and a pin. The fawn's three thorns ride on its actual shank.
export const spectrum=['#e2474c','#f5863f','#ffd14d','#62b980','#4b9bcd','#435589','#9866ad']
const milk='#fff9e6',foam='#fffdf6',pinky='#ffa38c',dough='#ffdda4'
const chestnut='#a85c31',chocolate='#63311f',bark='#492626',midnight='#2e3c74'
function puff(f,p,x,y,z,w,h,c,d=w){
  return f(p,x,y,z,c,[[-h,w*.474,d*.448],[-h*.56,w*.893,d*.848],[0,w,d],[h*.622,w*.89,d*.879],[h,w*.414,d*.353]])
}
function curl(g,pts,c,w,h){
  // A single lock is tapered from the fold to a point and scored midway.
  const bends=[],a=pts[0],b=pts[1],p=pts[2],q=pts[3]
  for(let i=0;i<=11;i++){
    const u=i/11,v=1-u
    const x=v**3*a[0]+3*v*v*u*b[0]+3*v*u*u*p[0]+u**3*q[0]
    const y=v**3*a[1]+3*v*v*u*b[1]+3*v*u*u*p[1]+u**3*q[1]
    bends.push([x,y])
  }
  const edge=sign=>bends.map(([x,y],i)=>{
    const [ax,ay]=bends[Math.max(0,i-1)],[bx,by]=bends[Math.min(11,i+1)]
    const r=sign*w*(.612+.446*sin(pi*i/11))*(1-(i/11)**5)/Math.hypot(bx-ax,by-ay)
    return [x+(by-ay)*r,y-(bx-ax)*r]
  })
  const m=patch(g,0,0,h,[...edge(1),...edge(-1).reverse().slice(1)],c,(o,a,r,l)=>{
    l('#fff4cb39',w*.161,...bends.slice(2,-2))
  })
  return m
}
function comb(parent,horse,tail){
  const g=group(parent),palette=horse?['#51241b','#733f2b','#522718','#7f4529','#63301c']:spectrum
  for(const d of sides){
    const cap=group(g,d*(tail?.052:.175),0,0)
    cap.rotation.y=d*pi/2
    cap.scale.x=d
    for(let i=palette.length-1;i>=0;i--){
      const u=i/(palette.length-1)
      const p=tail?
        [[0,.012],[.532+.266*u,.162+.281*u],[.206+.456*u,-.731],[.527+.342*u,-.968+.16*u]]:
        [[-.054,.027],[.221+.394*u,.011+.11*u],[.041+.568*u,-.779+.12*u],[.561+.351*u,-.958+.153*u]]
      curl(cap,p,palette[i],horse?.12:.081,.089-.087*u)
    }
  }
  return g
}
function forelock(f,mane,horse){
  // Join the two side panels with a curved strip down the centre of the
  // mane. Its cut edge should stay coloured when the horse lowers its head.
  const strip=group(mane)
  strip.scale.x=2.221
  const bridge=bentStrip(f,strip,horse?'#673423':'#8d64ac',14,u=>.095-.036*u*u)
  bridge(V(0,-.009,-.029),V(0,.125,-.54),V(0,-.715,-.54),V(0,-.795,-.817))
}
function starHorn(f,h){
  const a=group(h,0,.186,.174)
  a.rotation.x=.52
  f(a,0,0,0,'#ffebac',[[0,.102],[.492,.012]])
  for(let i=0;i<5;i++){
    const w=.111-.021*i
    const b=f(a,0,.086*i,0,i%2?'#fffbdc':'#edb655',[[0,w*.934],[.027,w],[.071,w*.834],[.103,w*.682]])
    b.rotation.x=-.262
  }
  return group(a,0,.495,0)
}
function antler(f,h,d){
  const g=group(h,d*.141,.186,0)
  g.rotation.z=-d*.371
  const line=(a,b,w,k)=>tube(f,g,chocolate,w,k).place(V(...a),V(...b))
  line([0,0,0],[0,.212,-.06],.046,.041)
  line([0,.201,-.057],[d*.038,.386,-.176],.041,.028)
  line([0,.199,-.05],[d*.023,.333,.086],.036,.025)
  line([d*.02,.277,-.105],[d*.054,.322,-.25],.035,.026)
  return group(g,0,.387,-.176)
}
function tie(g,c,k){
  const bow=group(g)
  bow.scale.setScalar(k)
  for(const d of sides){
    patch(bow,0,0,0,soft([[d*.007,.009],[d*.204,.141],[d*.161,-.109],[d*.046,-.06]],1),c)
    patch(bow,0,0,-.026,[[0,0],[d*.118,-.217],[d*.127,-.142],[d*.204,-.168],[d*.054,.009]],c)
    trim(bow,d*.081,.012,.012,.079,.021,'#fff9cf',d*.318)
  }
  disk(bow,0,0,.024,.055,.057,c)
  return bow
}
export function starHerd(H,spec){
  const {name,kind:k,size}=spec,deer=k==='deer',horse=k==='horse',wool=k==='sheep',uni=k==='unicorn'
  const f=folds(H,wool?.713:.831),root=group(H.scene)
  root.name=name
  const coat=wool?foam:deer?'#a45a31':horse?chestnut:foam
  const nose=wool?dough:deer?'#ffe2a6':horse?'#da925f':'#ffead8'
  const front=.375,rear=-.429,depth=wool?.304:.255
  const sh=wool?.621:deer?.805:.914,span=wool?.453:deer?.587:.773
  const fur=group(root),back=group(fur,0,.282,0)
  const belly=f(fur,0,0,0,coat,[[-.736,.106,.09],[-.63,depth*.843,.236],[-.452,depth*1.03,.345],[-.273,depth,.349],[.134,depth*.983,.305],[.417,depth,.286],[.579,.203,.214],[.647,.108,.142]])
  belly.rotation.x=pi/2
  if(deer){
    puff(f,fur,0,-.155,-.081,.226,.186,dough,.526)
    for(const d of sides){
      const dots=group(fur,.251*d,.065,-.408)
      dots.rotation.y=d*pi/2
      for(let i=0;i<7;i++)disk(dots,((i%4)-1.49)*.074,.085*Math.floor(i/4)+.006*sin(2*i),0,.026,.017,dough)
    }
  }
  if(wool)for(let i=0;i<14;i++){
    const a=i*pi/7
    puff(f,fur,.239*cos(a),.024+.059*sin(a*3),.556*sin(a)-.057,.193,.377,i%3?'#fffdf6':'#fff6e3',.235)
  }
  const pivot=group(fur,0,.018,front)
  f(pivot,0,0,0,coat,[[-.146,.183,.231],[.051,.25,.294],[span*.474,.199,.241],[span*.808+.035,.137,.184],[span+.043,.169,.154]])
  if(deer)puff(f,pivot,0,.091,.196,.167,.364,dough,.106)
  if(horse||name==='mother'){
    const blue=horse?'#3c78b0':'#ea6539'
    f(pivot,0,0,0,blue,[[.145,.263,.309],[.248,.243,.283]])
    if(horse){
      for(const d of sides){
        const bow=tie(pivot,blue,.923)
        bow.position.set(d*.211,.178,.132)
        bow.rotation.y=d*1.176
      }
    }else{
      f(pivot,0,.017,.298,gold,[[-.033,.089],[.082,.038]])
      disk(pivot,0,-.037,.309,.033,.042,wood)
    }
  }
  const head=group(pivot,0,span,.109),hair=group(head),ears=[],eyesWet=[]
  const pigment=wool?dough:coat
  puff(f,head,0,0,.043,wool?.347:.286,wool?.316:.303,pigment,wool?.304:.378)
  const muzzle=wool?.356:deer?.475:.602
  if(!wool){
    puff(f,head,0,-.046,muzzle-.237,.201,.207,pigment,.208)
    puff(f,head,0,-.097,muzzle-.108,.168,.131,nose,.142)
  }
  const jaw=group(head,0,-.164,muzzle-.19)
  if(!wool)puff(f,jaw,0,-.046,.062,.136,.046,nose,.147)
  const eye=eyes(head,{x:wool?.163:.249,y:.024,z:wool?.311:.204,w:wool?.046:uni?.068:.052,height:uni?.077:.059,yaw:wool?.523:1.05,cheek:uni?.078:.063,iris:uni?midnight:bark})
  let tip
  for(const d of sides){
    const ear=group(head,d*(wool?.265:.179),wool?.171:.192,-.055)
    ear.rotation.order='YXZ'
    ear.rotation.y=deer?d*.635:.213*d
    ears.push(ear)
    const length=deer?.355:wool?.336:.278,r=deer?.192:wool?.215:.156
    patch(ear,0,0,0,soft([[0,-.034],[-r*.605,length*.433],[-r*.488,length*.871],[0,length],[r*.463,length*.816],[r*.557,length*.406]],1),pigment)
    patch(ear,0,.037,.023,leaf(.611*r,.76*length),deer?dough:wool?'#ffba88':pinky)
    if(deer)tip=antler(f,head,d)
    if(wool){
      const tear=patch(head,.221*d,-.065,.289,soft([[0,.07],[-.052,-.018],[-.034,-.069],[.034,-.069],[.052,-.018]],1),'#6cbfec',o=>o(milk,-.015,-.011,.013),d*.474)
      eyesWet.push(tear)
      trim(head,d*.032,-.087,.326,.074,.017,bark,d*.261)
    }else{
      const snout=group(head,.114*d,-.081,muzzle+.009)
      snout.rotation.y=d*.626
      disk(snout,0,0,0,.026,.018,deer?bark:horse?chocolate:'#b28770').rotation.z=d*.383
      const lip=group(jaw,.123*d,-.019,.071)
      lip.rotation.y=d*1.41
      patch(lip,0,0,0,soft([[-.089,.01],[-.012,-.013],[.092,.014],[0,-.036]]),bark)
    }
  }
  if(deer)disk(head,0,-.036,muzzle+.024,.073,.049,bark,o=>o('#d5ab8a',-.022,.011,.021,.009))
  if(uni)tip=starHorn(f,head)
  if(wool){
    for(let i=0;i<9;i++){
      const a=i*2*pi/9
      puff(f,hair,.28*cos(a),.265+.034*sin(3*a),.192*sin(a)+.066,.142,.142,foam)
    }
    puff(f,hair,0,.321,.044,.23,.131,foam)
  }
  if(horse||uni){
    for(let i=0;i<4;i++){
      const x=i*.093
      curl(hair,[[.133,.256],[.027-x,.373],[-.18-x*.44,.106],[-.325+.167*i,.073+.023*i]],horse?['#612c1d','#723b24','#53271d','#713725'][i]:spectrum[i],.078,.354-.025*i)
    }
  }
  const grin=group(head,0,wool?-.139:-.203,muzzle+(wool?-.034:.004))
  if(wool)patch(grin,0,0,0,soft([[-.066,.018],[0,-.006],[.064,.018],[.044,-.018],[0,-.035],[-.053,-.01]]),bark)
  const talk=disk(head,0,wool?-.137:-.186,muzzle+(wool?-.027:.006),wool?.062:.059,.047,'#642a27',o=>o('#f37a7e',0,-.029,.043,.024))
  const tail=group(fur,0,.156,-.627)
  const mane=group(pivot,0,span+.19,-.013)
  const brooch=group(mane,.386,-.616,-.273)
  if(horse||uni){
    forelock(f,mane,horse)
    comb(mane,horse,false)
    comb(tail,horse,true)
    puff(f,mane,0,-.086,-.143,.197,.087,horse?chocolate:'#feab32',.208)
  }else if(wool)puff(f,tail,0,-.047,-.161,.126,.146,milk)
  else{
    puff(f,tail,0,.01,-.112,.074,.204,coat,.086)
    puff(f,tail,0,.014,-.158,.063,.163,dough,.066)
  }


  const half=wool?.327:deer?.399:.453
  const limbs=sides.map((d,i)=>{
    function ankle(frontLeg){
      const w=wool?.077:deer?.061:.074
      const leg=hinge(f,root,wool?dough:coat,wool?dough:coat,frontLeg?.107:.153,w,.063,frontLeg?-1:1,half)
      const foot=group(root)
      // The fetlock overlaps the shoe, including at full toe-off.
      f(foot,0,.031,0,wool?dough:coat,[[-.039,.067,.072],[.017,.071,.073],[.062,.06,.06]])
      const dark=uni?'#d8a455':wool?'#71422e':bark
      f(foot,0,0,.019,dark,[[-.109,.095,.122],[-.082,.093,.115],[.01,.073,.087],[.028,.061,.073]])
      if(uni)f(foot,0,0,0,'#ffe88b',[[-.036,.087,.109],[.004,.082,.096]])
      return {foot,leg,start:V(d*(wool?.208:.154),frontLeg?-.059:-.062,frontLeg?front:rear)}
    }
    const a=ankle(true),b=ankle(false)
    return {s:d,i,hand:a.foot,foot:b.foot,fore:a,hind:b,get armError(){return a.leg.excess},get legError(){return b.leg.excess}}
  })
  const shin=limbs[1].fore.leg.low
  function pose(t,o){
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll,'ZXY')
    const stride=gait(o.pace?{...o,scale:o.pace}:o,sh-.108,wool?.283:deer?.371:.413,o.run?.429:.276)
    const {q,env}=stride,seat=o.seat||0,lift=o.rear
    const a=o.walk.dir-o.yaw,pause=1-seat,down=seat*(sh-(wool?.407:deer?.373:.337))
    const arch=lift*1.018
    fur.rotation.x=-arch
    fur.position.set(0,sh+pause*(stride.hip-sh+.108)-down-o.down+rear*-sin(arch),rear*(1-cos(arch)))
    const cry=o.cry*Math.abs(sin(4.592*t)),bow=o.graze||0
    const bend=(wool?.261:.274)-.536*(o.guard||0)+bow*1.519+.051*env*q+.106*cry
    pivot.position.z=front-.231*(o.guard||0)-.097*(o.walkBeside||0)
    head.position.z=.109-.085*(o.guard||0)-.115*(o.walkBeside||0)
    pivot.rotation.set(bend,(o.swing||0)+.114*o.focus,.037*sin(t*2.108+o.phase)+o.tilt)
    head.rotation.set((wool?.157:.226)-bend+.639*bow+.025*sin(t*1.78+o.phase)+o.nod+.233*lift,
      (wool?.432:.121)*-sin(o.yaw)+o.focus,.02*cos(t*1.911)+o.tilt,'YXZ')
    if(o.cuddle){
      pivot.rotation.y+=.601*o.cuddle
      head.rotation.y+=.214*o.cuddle
    }
    for(let i=0;i<2;i++){
      const d=sides[i]
      ears[i].rotation.z=-d*((wool?1.816:deer?1.138:.261)+.683*o.sad-(o.prick||0)*.521+.123*sin(5*t+i)+.159*env*q)
      ears[i].rotation.x=(wool?.3:-.203)-.31*o.sad
      if(wool){
        const u=(t*1.08+i*.489)%1
        eyesWet[i].visible=o.cry>.13
        eyesWet[i].position.y=-.077-.37*u*u
        eyesWet[i].scale.setScalar(o.cry*Math.min(1,4.6*(1-u)))
      }
    }
    jaw.rotation.x=.431*Math.max(o.level,o.chew||0)
    jaw.position.z=muzzle-.19+.021*(o.chew||0)
    grin.visible=!(o.open||o.chew||o.surprise>.8)
    grin.rotation.z=o.sad>.418?pi:0
    talk.visible=!grin.visible
    talk.scale.y=.42+.92*Math.max(o.level,o.chew||0,o.surprise)
    eye(t,o)
    mane.rotation.x=.042*cos(t*2.31)+.08*env*q-.672*bow
    tail.rotation.set((o.flourish??(deer?-1.104:-.09))+.192*env+.128*sin(2.155*t)+.174*o.joy,.34*sin(3.019*t+o.phase),.267*cos(t*2.02))
    for(const l of limbs)for(const fore of [true,false]){
      const {foot,leg,start}=fore?l.fore:l.hind
      const s=stride.feet[fore?1-l.i:l.i]
      const u=start.clone().applyQuaternion(fur.quaternion).add(fur.position)
      const p=V(start.x+sin(a)*s.z,.109+s.y,start.z+cos(a)*s.z)
      let angle=s.pitch*pi/180
      if(seat){
        const forward=deer&&fore&&l.i
        const z=forward?1.098:fore?wool?.718:.338:deer?-.01:-.104
        p.lerp(V(l.s*(forward?.299:.227),forward?.115:.109,z),seat)
        if(forward)angle-=.74*seat
      }
      if(lift&&fore){
        p.lerp(V(start.x,u.y-.316+.081*l.s,u.z+.379),lift)
        angle+=lift*1.154
      }
      if(o.fly){
        const edge=fore?1:-1
        p.lerp(V(start.x,u.y-.248+.041*l.s,start.z+edge*(wool?.377:.491)),o.fly)
        angle+=.759*o.fly*-edge
      }
      if(fore&&l.s===(o.leadSide||1)&&o.lead){
        p.lerp(root.worldToLocal(o.lead.clone()),o.together??1)
        angle=-1.057*(o.together??1)
      }
      foot.position.copy(p)
      foot.rotation.set(angle,.046*l.s,0)
      leg.pose(u,p,Math.min(half,.5*u.distanceTo(p)+(wool?.018:fore?.007:.029)))
    }
  }
  return {root,head,tip,pose,rig:{limbs},hair,ears,tail,shin,mane,back,pivot,fur,brooch,muzzle,quad:true,height:size*(sh+span+(uni?.724:.421))}
}
