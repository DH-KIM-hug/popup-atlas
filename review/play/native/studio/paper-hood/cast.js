import {paperBody} from '../../cast/paper-body.js'
import {outfit} from '../../cast/paper-outfit.js'
import {T,V,pi,tau,sin,cos,mix,ease,red,ruby,cream,gold,dark,wood,leaf,ink,rose,blue,group,put,cut,soft,oval,rect,petal,paint} from './stock.js'
const skin='#ffcb99',hair='#67331e',sides=[-1,1],snow='#fff4d8'
const patch=(p,c,x,y,z,w,h=w,draw)=>cut(p,oval(0,0,w,h),c,draw,x,y,z)
function ribbon(p,x,y,z,size){
  const part=group(p,x,y,z)
  for(const s of sides){
    patch(part,red,.071*s,.012,0,.072,.051).rotation.z=.41*s
    cut(part,[[0,0],[.041,-.129],[.065,-.103],[.1,-.116],[.046,0]],ruby,null,0,0,-.034).scale.x=s
  }
  patch(part,gold,0,0,.037,.043)
  part.scale.setScalar(size)
}
function glasses(p,sep,y,z){
  for(const s of sides)cut(p,oval(s*sep,y,.131,.131),dark,null,0,0,z,{holes:[oval(s*sep,y,.113,.113)],thickness:.014,edgeWidth:.003})
  cut(p,rect(2*sep-.247,.019),dark,null,0,y,z)
}
function portrait(p,id){
  const kid=id==='hood',old=id==='granny',man=id==='hunter',locks=old?'#ead7bc':hair
  const h=group(p,0,.42,0),rear=group(h),front=group(h),braids=[],eyes=[]
  h.scale.setScalar(kid?1:old?.89:.827)
  if(old||id==='mama')patch(h,locks,old?0:-.292,old?.434:-.191,-.11,.232,.204,(o)=>o(old?cream:wood,-.057,.047,.141,.095))
  patch(h,locks,0,.042,-.047,.443,.464)
  // Bonnet's peak and liner are separate stock. Only the liner has an opening.
  if(kid){
    const cap=soft([[-.45,-.28],[-.574,.36],[-.61,.565],[-.21,.664],[.267,.607],[.554,.337],[.514,-.352],[0,-.593]])
    for(const z of [-.183,-.133,-.085])cut(rear,cap,z===-.183?red:ruby,(o,a)=>a(red,soft([[-.56,.282],[-.48,.607],[.166,.68],[.327,.298],[-.18,.098]])),0,0,z)
    const rim=oval(0,.026,.526,.551)
    cut(rear,rim,red,(o,a)=>{
      a('#ef4934',oval(-.059,.085,.474,.522))
      a(cream,petal(38,0,0,.471,.485,.034))
    },0,0,.112,{holes:[oval(0,-.015,.421,.433)],edgeWidth:.009})
  }
  patch(front,skin,0,-.03,.04,.426,.401,(o,a,r,l)=>{
    for(const s of sides){
      o('#f28b70',s*.271,-.164,.078,.054)
      for(let j=0;j<3;j++)o('#c56241',s*(.245+.026*j),-.154+.013*(j%2),.007)
    }
    o('#dc8253',0,-.137,.027,.018)
    if(!man)l(ink,.018,[-.077,-.208],[-.04,-.241],[.009,-.248],[.048,-.238],[.081,-.21])
  })
  for(const s of sides){
    const bang=soft([[0,.424],[.225,.429],[.425,.257],[.439,-.046],[.312,.062],[.181,.113],[-.024,.345]])
    const part=cut(front,bang,locks,(o,a)=>o(old?cream:'#8c4926',.251,.251,.153,.031,-.712),0,0,.077)
    part.scale.x=s
    const eye=group(front,.174*s,-.052,.077)
    patch(eye,dark,0,0,0,.037,.055,(o)=>o(snow,-.009,.022,.011))
    const wink=patch(front,dark,.174*s,-.069,.074,.048,.009)
    const brow=patch(front,old?wood:hair,.178*s,.051,.074,.053,.011)
    eyes.push({eye,wink,brow})
    if(kid){
      const b=group(h,.374*s,-.143,.151)
      cut(b,soft([[-.056,.052],[.072,.053],[.178,-.248],[.076,-.24]]),hair,(o)=>{
        for(let i=0;i<4;i++)o(i%2?wood:hair,.022+i*.031,-.012-i*.062,.056,.049,i%2?.56:-.56)
      })
      patch(b,hair,.155,-.298,0,.051,.091).rotation.z=.378
      ribbon(b,.127,-.247,.04,.571)
      b.scale.x=s;braids.push(b)
    }
  }
  if(kid)cut(front,soft([[-.361,.109],[-.287,.316],[.114,.438],[.21,.373],[.063,.158],[-.123,.093],[-.05,.206]]),hair,(o)=>o(wood,-.107,.294,.145,.02,.442),0,0,.118)
  if(old)glasses(front,.167,-.065,.141)
  if(man){
    cut(front,soft([[-.447,-.044],[-.263,-.171],[0,-.102],[.236,-.165],[.432,-.052],[.41,-.353],[.23,-.584],[-.131,-.626],[-.413,-.453]]),hair,(o)=>{
      for(let i=-2;i<=2;i++)o(wood,i*.113,-.39+i*i*.025,.087,.143,-i*.15)
      for(let s of sides)o('#a45327',s*.104,-.203,.133,.044,-s*.28)
    },0,0,.123)
    cut(front,soft([[-.62,.227],[-.421,.329],[-.309,.731],[.297,.701],[.404,.321],[.654,.222],[.477,.176],[-.503,.136]],1),wood,(o,a,r)=>{
      r(ink,-.444,.283,.9,.127);o('#a56339',-.048,.61,.294,.065);o(ink,0,.189,.602,.037)
      r(gold,-.057,.303,.122,.089)
    },0,0,.174)
    patch(front,red,.433,.562,.216,.072,.245).rotation.z=-.505
  }
  const mouth=patch(front,dark,0,man?-.257:-.228,.174,.082,.059,(o)=>o(rose,0,-.041,.061,.028))
  return (t,o,sp,turn)=>{
    const active=sp?.who===id&&sp.open,blink=o.shut||sin(t*2.3+(kid?0:1.78))>.994
    eyes.forEach(({eye,wink,brow},i)=>{
      eye.visible=!blink;wink.visible=!!blink
      brow.rotation.z=(i?1:-1)*(o.sad?-.4:.2)
      brow.position.y=.05+(o.shock?.028:0)+(active?.01:0)
    })
    mouth.visible=!!(o.shock||o.sad||active)
    mouth.rotation.z=o.shock?.43:0
    h.rotation.set(.022*sin(2.74*t)+(o.nod||0)*.72+(active?.06*sp.level:0),turn+(o.look||0)*.46,(o.tilt||0)+.027*sin(2.4*t),'YXZ')
    rear.visible=o.cap!==false;rear.position.y=o.capLift||0
    braids.forEach((b,i)=>b.rotation.x=.167*(o.sway||0)+.073*sin(t*3+i))
  }
}
export function food(p,i){
  if(!i)return patch(p,'#c67231',0,0,0,.163,.094,(o)=>{for(const x of [-.075,0,.075])o('#ffce71',x,.034,.018,.056,-.427)})
  if(i===1)return cut(p,soft([[-.073,0],[.073,0],[.073,.175],[.037,.221],[.051,.303],[-.051,.303],[-.037,.221],[-.073,.175]],1),snow,(o,a,r)=>{r(blue,-.072,.257,.144,.049);r('#e5b879',-.072,.059,.144,.079);o(cream,0,.096,.032)})
  return cut(p,soft([[-.108,.076],[0,.08],[.039,.169],[.111,.168],[.083,.113],[.039,.085],[.116,.056],[.085,-.104],[-.076,-.101]]),red,(o,a,r)=>{r(leaf,-.13,.089,.26,.098);o(rose,-.043,.036,.019,.03)})
}
export function flower(p,x,y,z,h,c){
  const f=group(p,x,y,z)
  cut(f,soft([[-.014,0],[.014,0],[.028,h*.347],[.104,h*.644],[.012,h*.513],[.009,h],[-.011,h],[-.013,h*.423],[-.113,h*.521],[-.028,h*.234]],1),leaf,(o)=>o('#a2b143',.047,.501*h,.015,.059,-.471))
  cut(f,petal(7,0,0,.111,.112,.208),c,(o)=>{o(gold,0,0,.046);o(cream,-.01,.011,.021)},0,h,.028)
  return f
}
export function hamper(p){
  const b=group(p)
  const lip=soft([[-.317,-.303],[.317,-.303],[.222,-.573],[-.219,-.573]],1)
  cut(b,lip,wood,null,0,0,-.139)
  cut(b,oval(0,-.322,.296,.342),wood,(o)=>o('#c38239',0,-.316,.28,.329),0,0,-.01,{holes:[oval(0,-.335,.253,.311)]})
  const goods=[0,1,2].map(i=>put(b,food(b,i),[-.127,.035,.146][i],[-.274,-.43,-.257][i],.052+i*.036))
  cut(b,lip,'#c68138',(o,a,r,l)=>{
    for(let i=0;i<6;i++)for(let j=-5;j<=5;j++)r((i+j)%2?'#efb964':'#ac622c',.062*j,-.564+i*.042,.058,.034)
    r(wood,-.313,-.351,.626,.043)
  },0,0,.166)
  cut(b,[[0,-.489],[-.179,-.301],[.157,-.301]],cream,(o,a,r)=>{
    for(let i=0;i<5;i++)for(let j=-4;j<4;j++)if((i+j)%2)r(red,j*.041,-.505+.041*i,.041,.041)
  },0,0,.204)
  return {b,goods}
}
// A full stride is two support lengths. The planted sole counter-translates
// the root, while the other shoe rolls from toe to heel through the swing.
function step(d,size,side,amount){
  const u=((d/size+side)%2+2)%2,v=Math.max(0,u-1)
  return [size*(.5-u+2*v*v*(3-2*v))*amount,sin(v*pi)**2*amount]
}
function mantle(rig,wrap){
  const coat=group(rig.collar)
  // The folded yoke encloses the shoulders. Only the cloth below it swings.
  wrap(coat,'yoke',red,[[-.111,.335,.199,.104],[-.019,.336,.201,.108],[.098,.153,.142,.071]])
  const fall=group(coat,0,-.046,-.182)
  const skirt=soft([[-.259,.015],[-.455,-.244],[-.573,-.487],[-.41,-.557],[0,-.603],[.41,-.557],[.573,-.487],[.455,-.244],[.259,.015]],1)
  cut(fall,skirt,red,(o,a,r,l)=>{
    for(const s of sides){
      a(ruby,[[s*.169,-.01],[s*.453,-.56],[s*.371,-.57]])
      a('#ef4731',[[s*.064,-.077],[s*.24,-.593],[s*.178,-.593]])
    }
    for(let i=-9;i<=9;i++)o(cream,i*.055,-.567+.00099*i*i,.014)
  })
  for(const s of sides){
    const flap=cut(coat,soft([[-.022,.053],[.172,.068],[.331,-.03],[.364,-.155],[.154,-.128],[.024,-.075]],1),red,(o,a,r,l)=>{
      l(ruby,.024,[.016,-.062],[.178,-.12],[.356,-.146])
      for(let j=0;j<6;j++)o(cream,.061+j*.049,-.052-.012*j,.012)
    },0,0,.213)
    flap.scale.x=s
    flap.rotation.y=s*.22
  }
  ribbon(coat,0,-.016,.261,.92)
  return {coat,fall}
}
export function person(H,id){
  const kid=id==='hood',man=id==='hunter',old=id==='granny'
  const dress=kid?'#894321':man?'#57633b':old?'#ae78b3':'#d95b27',sleeve=kid?cream:dress
  const rig=paperBody(H.scene,id,kid?1:man?1.44:old?1.202:1.33)
  const {body,limbs}=rig,face=portrait(rig.neck,id)
  const wrap=outfit(H,rig,{sleeve,cuff:kid?'#edba77':cream,skin,hose:man?ink:cream,
    leather:kid?'#bd2e21':'#703421',sole:dark,trim:kid?'#ed5634':wood,boots:man})
  const cape=kid?mantle(rig,wrap):null
  wrap(body,'neck',skin,[[1.105,.071,.055,.039,0,-.035],[1.324,.064,.047,.034,0,-.035]])
  if(!man){
    for(const s of sides)patch(body,cream,.084*s,1.153,.153,.109,.049).rotation.z=-s*.38
  }
  const hem=man?.654:kid?.4:.219
  const skirt=soft([[-.405,hem],[.405,hem],[.228,.941],[.29,1.158],[0,1.286],[-.29,1.158],[-.228,.941]],1)
  for(const z of [-.112,-.052,.006,.065,.124])cut(body,skirt,dress,z===.124?(o,a,r,l)=>{
    r(sleeve,-.35,.863,.7,.336)
    if(!man){
      for(let j=-5;j<=5;j++)o(cream,j*.069,hem+.03,.043)
      for(let j=-2;j<=2;j++)l(kid?'#a55a2c':cream,.014,[j*.066,.83],[j*.13,hem+.077])
      if(!kid){
        a(snow,soft([[-.23,hem+.14],[.23,hem+.14],[.172,.878],[.123,1.223],[-.131,1.223],[-.172,.878]]))
        r(wood,-.29,.852,.591,.041)
      }
    }else r(wood,-.29,.752,.591,.089)
    for(let j=0;j<3;j++)o(gold,0,.914+j*.091,.025)
  }:null,0,0,z,{thickness:.056})
  for(const limb of limbs){
    const {s,hand,foot}=limb
    if(kid){
      const buckle=patch(foot,gold,s*.043,.114,.124,.021,.016,(o)=>o(cream,-.006,.005,.006))
      buckle.rotation.x=-.7
    }
    patch(hand,skin,0,0,.047,.077,.079,(o,a,r,l)=>l('#db8153',.008,[s*.041,-.018],[s*.065,-.013]))
    const thumb=patch(hand,skin,-s*.053,.018,.063,.028,.047)
    thumb.rotation.z=-s*.71
    const pinky=cut(hand,soft([[-.034,.022],[-.019,.146],[.056,.159],[.056,.107],[.017,.087],[.025,.028]]),skin,null,0,0,.059)
    pinky.scale.x=s
    limb.pinky=pinky
  }
  const basket=kid?hamper(limbs[0].hand):null
  const flowers=group(limbs[1].hand)
  if(kid)for(let i=0;i<5;i++)flower(flowers,0,-.101,.026*i,.411+.052*(i%2),[red,gold,blue,cream,rose][i]).rotation.z=(i-2)*.341
  function pose(t,o,sp){
    const {walk=0,lean=0}=o
    const {sway,turn}=rig.pose(o)
    face(t,{...o,sway},sp,-.361*sin(turn)-.61*(o.twist||0))
    for(const limb of limbs){
      limb.pinky.visible=o.pinky===limb.i
      // A raised open hand follows the forearm, a carrying hand stays level.
      const {hand,s,i}=limb
      const raised=(i?o.blooms:o.bag)||o.pinky===i?0:ease(limb.target.y,1.02,1.32)
      hand.rotation.z=raised*s*(.29+.166*sin(5*t))
      hand.rotation.y=-s*.31*raised
    }
    if(kid){
      cape.coat.visible=o.cap!==false
      cape.fall.rotation.x=.212+.21*walk+.057*sway-.46*lean
      basket.b.visible=!!o.bag
      basket.b.rotation.set(-lean+.135*sway,-.21*sin(turn),-rig.body.parent.rotation.z)
      basket.goods.forEach((g,i)=>g.visible=i<(o.count??3))
      flowers.visible=!!o.blooms;flowers.rotation.z=-.183+.132*sway
      flowers.children.forEach((g,i)=>g.visible=i<o.blooms)
    }
  }
  return {...rig,pose,basket,cape}
}
// A profile cut of the long muzzle keeps the eyes and teeth readable. Left
// and right legs sit on different sides of the grey and honey belly panels.
export function wolf(scene){
  const root=group(scene),trunk=group(root),head=group(trunk,.413,1.232,.147)
  const grey='#928683',ash='#5b505a',sand='#faddaa',nose='#273249'
  const flank=soft([[-.733,.34],[-.906,.881],[-.687,1.144],[-.17,1.083],[.074,1.352],[.508,1.442],[.819,.96],[.59,.349],[.192,.501],[-.28,.524]])
  for(const z of [-.142,-.081,-.019,.043,.105])cut(trunk,flank,z<.1?ash:grey,(o,a)=>{
    a(sand,soft([[-.684,.388],[-.342,.712],[.211,.685],[.719,.944],[.728,.349],[-.338,.246]]))
    for(let i=0;i<4;i++)o('#ada29b',-.627+i*.129,.948-.031*(i%2),.067,.031,-.471)
  },0,0,z,{thickness:.06})
  const tail=group(trunk,-.667,.719,-.082)
  cut(tail,soft([[0,0],[-.307,-.218],[-.649,-.183],[-.961,.075],[-1.151,.655],[-.927,.542],[-.91,.668],[-.647,.472],[-.72,.677],[-.419,.478],[-.377,.074],[-.049,.189]],1),grey,(o,a)=>{
    a(ash,[[-1.21,.851],[-1.21,.119],[-.87,.014],[-.952,.154],[-.657,.12],[-.819,.243],[-.542,.328],[-.77,.432],[-.411,.452],[-.532,.732]])
    o('#b7aaa1',-.402,-.031,.233,.047,.31)
  })
  const ears=[0,1].map(i=>{
    const e=group(head,i?.016:-.21,.32,i?.027:-.083)
    cut(e,soft([[-.118,0],[-.186,.35],[-.115,.693],[.11,.358],[.149,.032]]),ash,(o,a)=>a(rose,soft([[-.068,.042],[-.108,.538],[.092,.106]])))
    return e
  })
  // Three overlapping leaves fan out from the same pin as the chin.
  // At rest the muzzle and chin completely cover the folded fan.
  const mouth=group(head,.131,-.117,0)
  const lining=[0,1,2].map(i=>{
    const leaf=group(mouth,0,0,-.046+.017*i)
    cut(leaf,[[0,0],[.588,.089],[.612,.018],[.593,-.066]],dark,null,0,0,0,{thickness:.006,edgeColor:dark,edgeWidth:0})
    return leaf
  })
  const jaw=group(mouth)
  const tongue=group(jaw,.274,-.028,.012)
  cut(tongue,soft([[-.02,0],[.032,.071],[.139,.079],[.232,.059],[.256,.016],[.191,-.014],[.052,-.021]]),
    '#d86660',(o,a,r,l)=>l('#f59883',.011,[.118,.061],[.178,.052],[.21,.038]),0,0,0,{thickness:.012})
  cut(jaw,soft([[-.151,.047],[.002,.004],[.522,.012],[.656,.03],[.629,-.041],[.443,-.11],[.217,-.132],[-.061,-.11]]),sand,
    (o,a,r,l)=>l('#c88d58',.012,[.181,-.113],[.46,-.086],[.597,-.041]),0,0,.039,{thickness:.023})
  cut(head,soft([[-.433,.074],[-.377,.407],[-.133,.544],[.224,.512],[.382,.192],[.897,.151],[1.043,.026],[.794,-.084],[.369,-.119],[.129,-.119],[-.369,-.302],[-.272,-.172],[-.626,-.116],[-.377,-.029],[-.629,.059]],1),grey,(o,a,r,l)=>{
    a(sand,soft([[-.419,-.027],[-.169,.068],[.332,.066],[1.053,.173],[1,-.136],[-.167,-.356]]))
    o(rose,-.148,-.043,.092,.076)
    l(ink,.016,[.052,-.047],[.126,-.108],[.366,-.11],[.791,-.078])
    for(let i=0;i<3;i++)o(ink,.602+.06*i,.027-.023*(i%2),.011)
  },0,0,.079)
  patch(head,nose,.932,.094,.139,.128,.136,(o)=>o('#52607b',.048,.048,.038,.026))
  const eyes=[0,1].map(i=>{
    const e=group(head,.086+i*.206,.195,.128)
    patch(e,cream,0,0,0,.095,.111,(o)=>{o('#d9a835',.013,-.002,.064,.096);o(nose,.027,.008,.037,.074);o(cream,.045,.041,.014)})
    const brow=patch(head,ash,.091+i*.201,.297,.163,.137,.027)
    const shut=patch(head,ink,.089+i*.208,.185,.138,.093,.014)
    return {e,brow,shut}
  })
  const bonnet=group(head)
  cut(bonnet,soft([[-.475,.212],[-.447,.51],[-.214,.692],[.183,.655],[.336,.379],[.048,.367]]),snow,(o,a)=>{
    for(let i=-4;i<4;i++)o(cream,i*.111,.363+.038*i,.073,.082)
    o('#dcc6a6',-.302,.534,.091,.136,-.368)
  },0,0,.201)
  glasses(group(bonnet,.189),.134,.18,.207)
  const legs=[0,1,2,3].map(i=>{
    const leg=group(root),calf=group(leg,0,-.342,0)
    cut(leg,soft([[-.155,.117],[.151,.127],[.074,-.393],[-.081,-.402]]),i%2?grey:ash)
    cut(calf,soft([[-.079,.061],[.078,.061],[.068,-.341],[-.079,-.361]]),i%2?grey:ash,null,0,0,.034)
    const foot=patch(calf,sand,.051,-.342,.074,.153,.077,(o,a,r,l)=>{
      for(const x of [.017,.074])l(ink,.011,[x,-.082],[x,-.046])
    })
    return {leg,calf,foot}
  })
  return {root,mouth,jaw,tongue,pose(t,o,sp){
    const {x=0,y=0,z=0,walk=0,dist=0,sleep=0,yaw=0}=o
    root.visible=true;root.position.set(x,y,z)
    const s=o.facing??(sin(yaw)>0?1:-1)
    root.rotation.y=o.profile??s*(Math.min(.42,Math.max(-.33,pi/2-Math.abs(yaw))))
    root.scale.set(s*(o.size||1),o.size||1,1)
    const breathing=.026*sin(t*3.2),bounce=.076*walk*sin(dist*pi/.592)**2+.014*sleep*sin(t*3)
    trunk.position.y=bounce-.325*sleep
    head.position.y=1.231+(o.rise||0)-.348*sleep
    head.rotation.z=-(o.nod||0)-.076+(o.tilt||0)+breathing
    head.rotation.y=-.165+.25*(o.look||0)
    tail.rotation.z=.104*sin(3.41*t)-.18-.42*walk+(o.tail||0)
    ears.forEach((e,i)=>e.rotation.z=.34+(1-i)*.503+.072*sin(t*3+i)+.372*walk+.328*(o.perk||0))
    eyes.forEach(({e,shut,brow},i)=>{
      e.visible=sleep<.85&&sin(2.9*t)<.994
      shut.visible=!e.visible
      brow.rotation.z=(i?1:-1)*(o.wide?-.187:.192)
      brow.position.y=.283+.063*(o.wide||0)
    })
    bonnet.visible=!!o.cap
    const lick=o.lick||0
    const speech=sp?.who==='wolf'&&sp.open?.081+.141*sp.level:0
    const gape=Math.max(.4*lick,.442*(o.roar||0),speech,.065*walk)
    jaw.rotation.z=-gape
    lining.forEach((leaf,i)=>leaf.rotation.z=-gape*(i+.5)/lining.length)
    tongue.visible=lick>.05
    tongue.rotation.z=-.345+.551*lick
    legs.forEach(({leg,calf,foot},i)=>{
      const front=i<2,[u,v]=step(dist,.592,i%2+(front?0:1),walk)
      leg.position.set((front?.428:-.567)+.122*(i%2),.673+.009*walk*sin(dist*pi/.592)**2-.311*sleep,i%2?.201:-.211)
      // Solve for a planted paw under two rigid paper segments.
      const dz=u+.033*(i%2?1:-1)
      const h=leg.position.y-.074-v*.173
      const angle=(front?-1:1)*Math.acos(Math.min(1,Math.hypot(h,dz)/.684))
      leg.rotation.z=angle+Math.atan2(dz,h)
      if(i===1&&o.knock)leg.rotation.z+=1.54*o.knock
      calf.rotation.z=-2*angle;foot.rotation.z=-leg.rotation.z+2*angle
    })
  }}
}
