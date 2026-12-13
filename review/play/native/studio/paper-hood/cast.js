import {paperKit} from '../../cast/paper.js'
import {gaitAt} from '../../cast/rig.js'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {outfit,bellSkirt} from '../../cast/paper-outfit.js?v=folio4'
import {T,V,pi,tau,sin,cos,mix,ease,red,ruby,cream,gold,dark,wood,leaf,ink,rose,blue,group,put,cut,soft,oval,rect,petal,paint} from './stock.js?v=folio4'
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
function portrait(p,id,wrap){
  const kid=id==='hood',old=id==='granny',man=id==='hunter',locks=old?'#ead7bc':hair
  const h=group(p,0,.42,0),rear=group(h),front=group(h),braids=[],eyes=[]
  h.scale.setScalar(kid?1:old?.89:.827)
  if(old||id==='mama')patch(h,locks,old?0:-.292,old?.434:-.191,-.11,.232,.204,(o)=>o(old?cream:wood,-.057,.047,.141,.095))
  wrap(h,'hair backing',locks,[[-.404,.171,.089,.062,0,-.025],[-.298,.358,.126,.104,0,-.035],
    [-.064,.436,.161,.13,0,-.041],[.182,.409,.157,.129,0,-.048],[.355,.316,.113,.084,0,-.051],[.469,.117,.075,.041,0,-.032]])
  patch(h,locks,0,.042,-.119,.443,.464)
  for(const s of sides)patch(h,skin,s*.399,-.098,.072,.064,.083,(o)=>o('#d87d54',s*.012,-.002,.027,.044))
  // Bonnet's peak and liner are separate stock. Only the liner has an opening.
  if(kid){
    const cap=soft([[-.45,-.28],[-.574,.36],[-.61,.565],[-.21,.664],[.267,.607],[.554,.337],[.514,-.352],[0,-.593]])
    wrap(rear,'hood lining',ruby,[[-.462,.215,.127,.093,0,-.079],[-.294,.416,.172,.142,0,-.068],
      [.033,.506,.199,.154,0,-.069],[.334,.459,.185,.139,0,-.072],[.543,.264,.141,.111,0,-.079]])
    cut(rear,cap,red,(o,a)=>a(red,soft([[-.56,.282],[-.48,.607],[.166,.68],[.327,.298],[-.18,.098]])),0,0,-.232,{thickness:.082})
    const rim=oval(0,.026,.526,.551)
    cut(rear,rim,red,(o,a)=>{
      a('#ef4934',oval(-.059,.085,.474,.522))
      a(cream,petal(38,0,0,.471,.485,.034))
    },0,0,.163,{thickness:.07,holes:[oval(0,-.015,.421,.433)],edgeWidth:.009})
  }
  cut(front,oval(0,-.03,.426,.401),skin,(o,a,r,l)=>{
    for(const s of sides){
      o('#f28b70',s*.271,-.164,.078,.054)
      for(let j=0;j<3;j++)o('#c56241',s*(.245+.026*j),-.154+.013*(j%2),.007)
    }
    o('#df8551',.002,-.134,.032,.022)
    o('#ffe1b2',-.005,-.124,.023,.014)
    for(const s of sides)l('#bc6a42',.009,[s*.31,-.151],[s*.296,-.169])
  },0,0,.087,{thickness:.115})
  for(const s of sides){
    const bang=soft([[0,.424],[.225,.429],[.425,.257],[.439,-.046],[.312,.062],[.181,.113],[-.024,.345]])
    const part=cut(front,bang,locks,(o,a)=>o(old?cream:'#8c4926',.251,.251,.153,.031,-.712),0,0,.172)
    part.scale.x=s
    const eye=group(front,.171*s,-.055,.17)
    patch(eye,dark,0,0,0,.046,.062,(o)=>{
      o('#935039',0,-.018,.034,.035);o('#39202a',0,.004,.032,.044)
      o(snow,-.012,.025,.014);o('#ffd489',.016,-.024,.007)
    })
    const wink=cut(front,soft([[-.056,.014],[-.018,-.011],[.018,-.011],[.056,.014],[.042,-.014],[0,-.03],[-.042,-.014]],1),
      dark,null,.171*s,-.056,.173,{thickness:.016,edgeWidth:.002})
    const brow=patch(front,old?wood:hair,.178*s,.051,.171,.053,.011)
    eyes.push({eye,wink,brow})
    if(kid){
      const b=group(h,.374*s,-.143,.21)
      cut(b,soft([[-.056,.052],[.072,.053],[.178,-.248],[.076,-.24]]),hair,(o)=>{
        for(let i=0;i<4;i++)o(i%2?wood:hair,.022+i*.031,-.012-i*.062,.056,.049,i%2?.56:-.56)
      })
      patch(b,hair,.155,-.298,0,.051,.091).rotation.z=.378
      ribbon(b,.127,-.247,.04,.571)
      b.scale.x=s;braids.push(b)
    }
  }
  if(kid)cut(front,soft([[-.361,.109],[-.287,.316],[.114,.438],[.21,.373],[.063,.158],[-.123,.093],[-.05,.206]]),hair,(o)=>o(wood,-.107,.294,.145,.02,.442),0,0,.211)
  if(old)glasses(front,.167,-.065,.213)
  if(man){
    cut(front,soft([[-.447,-.044],[-.263,-.171],[0,-.102],[.236,-.165],[.432,-.052],[.41,-.353],[.23,-.584],[-.131,-.626],[-.413,-.453]]),hair,(o)=>{
      for(let i=-2;i<=2;i++)o(wood,i*.113,-.39+i*i*.025,.087,.143,-i*.15)
      for(let s of sides)o('#a45327',s*.104,-.203,.133,.044,-s*.28)
    },0,0,.202)
    cut(front,soft([[-.62,.227],[-.421,.329],[-.309,.731],[.297,.701],[.404,.321],[.654,.222],[.477,.176],[-.503,.136]],1),wood,(o,a,r)=>{
      r(ink,-.444,.283,.9,.127);o('#a56339',-.048,.61,.294,.065);o(ink,0,.189,.602,.037)
      r(gold,-.057,.303,.122,.089)
    },0,0,.232)
    patch(front,red,.433,.562,.268,.072,.245).rotation.z=-.505
  }
  const lips=group(front,0,man?-.275:-.229,man?.243:.165)
  const smile=cut(lips,soft([[-.083,.034],[-.034,-.012],[.03,-.014],[.085,.03],[.066,-.004],[.021,-.035],[-.021,-.035],[-.066,-.006]],1),
    dark,null,0,0,0,{thickness:.015,edgeWidth:.002})
  const mouth=cut(lips,soft([[-.081,.032],[-.02,.018],[.08,.039],[.054,-.044],[0,-.065],[-.055,-.048]]),dark,
    o=>o(rose,0,-.053,.054,.027),0,0,.005,{edgeWidth:.002,thickness:.018})
  const gasp=patch(lips,dark,0,0,0,.039,.048)
  const blinkOffset={hood:.62,mama:1.93,granny:3.51,hunter:5.28}[id]
  return (t,o,sp,turn)=>{
    const active=sp?.who===id&&sp.open
    const blink=o.shut||sin(2.18*t+blinkOffset+.51*sin(t*.94+blinkOffset))>.994
    const worry=o.sad||o.shock
    eyes.forEach(({eye,wink,brow},i)=>{
      eye.visible=!blink;wink.visible=!!blink
      eye.position.x=(i?1:-1)*.171+.018*Math.tanh(4*(o.gaze??o.look??0))
      eye.position.y=-.055-.018*Math.tanh(3*(o.nod||0))
      brow.rotation.z=(i?1:-1)*(worry?-.34:.093)+.048*sin(t*2.5+i)
      brow.position.y=.061+(o.shock?.036:0)+(active?.014*sp.level:0)
    })
    const round=o.shock||(active&&sp.level>.78)
    smile.visible=!active&&!round
    smile.rotation.z=o.sad?pi:0
    mouth.visible=!!active&&!round
    gasp.visible=!!round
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
export function hamper(H,p){
  const b=group(p),kit=paperKit(H,{T:.024,ppu:245})
  // Fold the woven print around the corners and put both ends of the
  // handle through the side walls. The prop's origin is the grip.
  kit.tube('willow basket',[[-.566,.225,.145,.081],[-.333,.307,.189,.087],[-.299,.31,.19,.088]],
    {parent:b,tint:wood,inside:'#743d25',capBottom:true,paint(P,S){
      S.fill(P,wood)
      S.print(P,(c,f)=>{
        if(f.kind!=='side')return
        if(f.i){c.fillStyle='#d58a41';c.fillRect(-.4,.009,.8,.013);return}
        const n=Math.max(2,Math.round(2*f.h1/.049))
        for(let j=0;j<6;j++){
          const h=f.L/6,w=2*(f.h0+(f.h1-f.h0)*(j+.5)/6)/n
          for(let i=-1;i<=n;i++){
            const x=(i-n*.5+(j%2)*.5)*w
            c.fillStyle=(i+j)%2?'#d5893f':'#f3b758'
            c.fillRect(x,j*h+.004,w-.002,h-.006)
            c.fillStyle='#ffdc81';c.fillRect(x,j*h+.008,w-.002,.005)
          }
        }
      })
    }})
  cut(b,oval(0,-.319,.308,.338),wood,(o)=>o('#c38239',0,-.326,.293,.334),
    0,0,-.015,{holes:[oval(0,-.329,.265,.308)],thickness:.026})
  const goods=[0,1,2].map(i=>put(b,food(b,i),[-.13,.014,.142][i],[-.287,-.444,-.277][i],[-.018,-.065,.048][i]))
  const napkin=cut(b,[[0,-.483],[-.167,-.294],[.161,-.294]],cream,(o,a,r)=>{
    for(let i=0;i<5;i++)for(let j=-4;j<4;j++)if((i+j)%2)r(red,j*.041,-.505+.041*i,.041,.041)
  },0,0,.263,{thickness:.017})
  napkin.rotation.x=.193
  const bouquet=group(b,.163,-.265,-.104)
  for(let i=0;i<3;i++)flower(bouquet,0,-.092,.029*i,.404+.073*(i%2),[red,gold,blue][i]).rotation.z=-(i-.12)*.42
  bouquet.visible=false
  return {b,goods,bouquet}
}
// A profile cut advances along its local +X. Rotate that axis onto the
// actual route, including its depth. Mirroring changes the yaw sign too.
function wolfStride(root,legs,o){
  const {dist=0,distance=0,size=1,run=false,yaw=0,rest=0}=o
  const moving=distance>0&&dist>0&&dist<distance
  const direction=moving?o.heading:yaw
  const side=o.facing??(sin(direction)>0?1:-1)
  const heading=Math.atan2(-side*cos(direction),side*sin(direction))
  root.rotation.y=moving?heading:(o.profile??heading)
  root.scale.set(side*size,size,size)
  const length=.684
  // Diagonal pairs take turns. A running pair has a short flight phase.
  const gait=gaitAt(dist/size,distance/size||.44,{L:length,step:run?.523:.406,
    lift:run?.213:.151,rho:run?.84:1,fly:run?.067:0})
  const bounce=(gait.hip-length)*(run?.81:.47)
  const sink=.301*rest
  for(const [i,l] of legs.entries()){
    const {leg,calf,foot}=l,front=i<2,near=i%2
    const contact=gait.feet[front?near:1-near]
    const shoulder=(front?.413:-.541)+.089*near
    leg.position.set(shoulder,.656+bounce-sink,near?.214:-.214)
    const stride=contact.z+(near?.022:-.022)
    const reach=mix(stride,front?.13+.045*near:.17-.062*near,rest)
    const dx=mix(reach,front?.316:-.215,o.air||0)
    const dy=leg.position.y-.078-contact.y
    const fold=(front?-1:1)*Math.acos(Math.min(1,Math.hypot(dy,dx)/length))
    const knock=i===1?(o.knock||0):0
    leg.rotation.z=fold+Math.atan2(dx,dy)+1.54*knock
    calf.rotation.z=-2*fold
    foot.rotation.z=-leg.rotation.z-calf.rotation.z+.43*knock
    l.planted=moving&&contact.y<1e-7&&!knock&&!o.air
  }
  return bounce-sink
}
function mantle(rig,wrap){
  const coat=group(rig.collar)
  // The folded yoke encloses the shoulders. Only the cloth below it swings.
  wrap(coat,'yoke',red,[[-.111,.335,.199,.104],[-.019,.336,.201,.108],[.05,.162,.09,.066]])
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
  const {body,limbs}=rig
  const wrap=outfit(H,rig,{sleeve,cuff:kid?'#edba77':cream,skin,hose:man?ink:cream,
    leather:kid?'#bd2e21':'#703421',sole:dark,trim:kid?'#ed5634':wood,boots:man})
  const face=portrait(rig.neck,id,wrap)
  const cape=kid?mantle(rig,wrap):null
  wrap(body,'neck',skin,[[1.105,.071,.055,.039,0,-.035],[1.324,.064,.047,.034,0,-.035]])
  const skirtShell=man?null:bellSkirt(H,rig,{hem:kid?.391:.226,dress,trim:cream,apron:kid?null:snow})
  // A folded bodice continues under the waist. The collar and apron
  // are separate cuts laid on the wide front panel.
  wrap(body,'bodice',sleeve,[[man?.649:.773,man?.262:.184,.139,.072],
    [.899,.208,.154,.057],[1.092,.247,.151,.055],[1.145,.213,.126,.046],[1.197,.098,.078,.027]])
  if(!man){
    if(!kid)cut(body,soft([[-.168,.854],[.168,.854],[.132,1.124],[.066,1.164],[-.066,1.164],[-.132,1.124]],1),
      snow,(o,a,r,l)=>{
        for(const s of sides)l('#d49563',.009,[.141*s,.877],[.107*s,1.107])
      },0,0,.16,{thickness:.024})
    for(const s of sides){
      const bib=cut(body,soft([[0,0],[.074,.038],[.176,-.043],[.126,-.096],[.046,-.084]],1),cream,
        (o,a,r,l)=>l('#ce8c4d',.007,[.027,-.057],[.105,-.081],[.148,-.046]),0,1.182,.187,{thickness:.021})
      bib.scale.x=s
    }
  }
  for(let j=0;j<3;j++)patch(body,gold,0,.926+j*.073,.192,.018)
  if(man){
    wrap(body,'belt',ink,[[.754,.25,.146,.069],[.83,.237,.155,.068]])
    cut(body,rect(.121,.094),gold,(o,a,r)=>r(wood,-.038,.019,.076,.054),0,.744,.164)
  }
  for(const limb of limbs){
    const {s,foot}=limb
    if(kid){
      const buckle=patch(foot,gold,s*.043,.114,.124,.021,.016,(o)=>o(cream,-.006,.005,.006))
      buckle.rotation.x=-.7
    }
  }
  const basket=kid?hamper(H,limbs[0].hand):null
  const flowers=group(limbs[1].hand,0,0,-.018)
  if(kid)for(let i=0;i<3;i++)flower(flowers,0,-.119,.027*i,.432+.081*(i%2),[red,gold,blue][i]).rotation.z=(i-1)*.555
  function pose(t,o,sp){
    const {walk=0,lean=0}=o
    const {sway,turn}=rig.pose(o)
    skirtShell?.fit()
    face(t,{...o,sway},sp,-.361*sin(turn)-.61*(o.twist||0))
    for(const limb of limbs){
      const {i,gesture,target}=limb
      const held=i?o.blooms:o.bag
      const kind=o.pinky===i?'promise':held?'hold':o.gestures?.[i]??(target.y>1.055?'open':'rest')
      gesture.show(kind,o.wave?.[i]||0)
    }
    if(kid){
      cape.coat.visible=o.cap!==false
      cape.fall.rotation.x=.212+.21*walk+.057*sway-.46*lean
      basket.b.visible=!!o.bag;basket.bouquet.visible=!!o.packed
      basket.b.rotation.set(-lean*.77+.088*sway,-.15*sin(turn),-rig.body.parent.rotation.z-.058*walk*sway,'ZXY')
      basket.goods.forEach((g,i)=>g.visible=i<(o.count??3))
      flowers.visible=!!o.blooms
      flowers.rotation.z=-.183+.132*sway
      flowers.children.forEach((g,i)=>g.visible=i<o.blooms)
    }
  }
  return {...rig,pose,basket,cape,skirtShell,flowers}
}
// A profile cut of the long muzzle keeps the eyes and teeth readable. Left
// and right legs sit on different sides of the grey and honey belly panels.
export function wolf(H){
  const root=group(H.scene),trunk=group(root),head=group(trunk,.413,1.232,.147)
  const grey='#928683',ash='#5b505a',sand='#faddaa',nose='#273249'
  const flank=soft([[-.733,.34],[-.906,.881],[-.687,1.144],[-.17,1.083],[.074,1.352],[.508,1.442],[.819,.96],[.59,.349],[.192,.501],[-.28,.524]])
  const jacket=paperKit(H,{T:.024,ppu:213})
  jacket.tube('folded wolf body',[[.485,.609,.142,.091,-.07],[.83,.768,.159,.12,-.029],
    [1.032,.624,.136,.12,-.081],[1.152,.243,.112,.076,.217]],
    {parent:trunk,tint:grey,capTop:true,capBottom:true})
  for(const side of sides)cut(trunk,flank,side>0?grey:ash,(o,a,r,l)=>{
    a(sand,soft([[-.684,.388],[-.342,.712],[.211,.685],[.719,.944],[.728,.349],[-.338,.246]]))
    for(let i=0;i<4;i++)o('#b3a597',-.627+i*.129,.948-.031*(i%2),.069,.031,-.471)
    l('#716066',.017,[-.66,.774],[-.474,.698],[-.372,.774],[-.242,.717])
  },0,0,.173*side,{thickness:.035})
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
    const shut=cut(head,soft([[-.093,.019],[-.034,-.018],[.037,-.02],[.097,.027],[.048,-.04],[-.037,-.043]]),ink,null,.089+i*.208,.185,.138)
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
    const foot=group(calf,0,-.342,.056)
    cut(foot,soft([[-.081,.064],[-.012,.089],[.044,.033],[.118,.044],[.193,.008],[.186,-.06],
      [.131,-.077],[-.059,-.077],[-.097,-.033]],1),sand,(o,a,r,l)=>{
        for(const x of [.068,.127])l(ink,.009,[x,-.078],[x+.006,-.042])
        o('#ffefca',.097,.009,.059,.016)
    })
    return {leg,calf,foot}
  })
  return {root,mouth,jaw,tongue,legs,head,trunk,tail,pose(t,o,sp){
    const {x=0,y=0,z=0,walk=0,sleep=0,rest=sleep,bed=0}=o
    root.visible=true;root.position.set(x,y,z)
    const motion=wolfStride(root,legs,{...o,rest})
    const breath=sin(t*2.57)
    trunk.position.y=motion+rest*.012*breath
    // Lower the chest between folded knees and lay the cheek on the
    // forepaws. A tucked neck leaves the muzzle clear of the blanket.
    head.position.set(.413+.268*rest,1.231+(o.rise||0)-.511*rest+.074*bed,.201+.075*rest)
    head.rotation.z=mix(-(o.nod||0)-.076+(o.tilt||0),-.072+.054*bed,rest*.82)+.022*breath
    head.rotation.y=-.165+.25*(o.look||0)+.193*rest
    tail.rotation.z=mix(.104*sin(3.41*t)-.18-.42*walk+(o.tail||0),.251,rest)
    tail.rotation.y=-bed*2.77
    tail.rotation.z+=.095*walk*sin(2*pi*(o.dist||0)/.992+.81)
    tail.rotation.x=.09*walk*breath
    ears.forEach((e,i)=>e.rotation.z=.34+(1-i)*.503+.072*sin(t*3+i)+.372*walk+.328*(o.perk||0)+.46*rest)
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
  }}
}
