import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'
import {foley} from './foley.js?v=tales29'

import {wheel,foldedEdge} from '../motoring.js?v=tales29'
import {T,cut} from '../paper.js?v=tales29'

export default function play(s){
  const scene=[null,room,yard,gate,patrol,rescue,dolls,tracks,garage,tracks,meet,bed][s.page]
  scene(s)
}
play.width=n=>[0,7.24,8.304,8.304,11.27,11.544,11.655,12.524,13.183,13.183,8.241,8.114][n]
const sun='#ffcf37',coral='#f2572c',grass='#769333',teal='#30a39c',blue='#2864b4',pink='#e87295',lilac='#8b51a3',milk='#fff8de',rubber='#252338'
const drive=(s,ch,x,z,scale=1,d=x,yaw=0,y=floor)=>{
  const car=s.actor(ch,x,z,yaw,y)
  car.clock=s.now;car.drive=d;car.scale=scale;car.look=.497;car.nod=0
  return car
}
const fraction=(t,a,b)=>clamp((t-a)/(b-a))
function glide(t,a,b,from,to){
  // A brief acceleration at each end with constant tyre speed between.
  const u=fraction(t,a,b),r=Math.min(.311,.788/(b-a))
  return mix(from,to,(u<r?u*u/(2*r):u>1-r?1-r-(1-u)**2/(2*r):u-r/2)/(1-r))
}
const pop=(o,t,start,h=.196,d=.615)=>{
  const v=fraction(t,start,start+d)
  o.y+=h*arc(v);o.pitch=(o.pitch||0)+.077*sin(2*pi*v)
  o.spring=(o.spring||0)-.038*pulse(t,start+d-.016,start+d+.044,.112)
}
const place=(g,p,k=1,roll=0,yaw=0)=>inFrame(g,...p.toArray(),k,roll,yaw)
const putCar=(o,p,yaw=o.yaw)=>{
  o.x=p.x;o.y=p.y;o.z=p.z;o.yaw=yaw
  o.obj.root.scale.setScalar(o.scale)
  o.obj.pose(o.clock,o)
}
const held=(kid,side=1)=>wrist(kid,side).add(V(0,-.057,.099))
function brick(g,x,y,z,c,n=2){
  const w=n*.314,h=.296
  const b=group(g,x,y,z)
  block(b,0,0,0,w,h,.589,c,(o,a,r,l)=>l('#ffffff78',.011,[-w*.5+.025,h-.035],[w*.5-.042,h-.035]))
  for(let i=0;i<n;i++)for(const d of sides){
    const a=(i-(n-1)*.5)*.314
    const pin=group(b,a,h,d*.145)
    disk(pin,0,.065,0,.107,.107,c).rotation.x=-pi/2
    trim(pin,0,.026,.063,.201,.069,shade(c,.898))
  }
  return b
}
function beachBall(g){
  disk(g,0,0,0,.391,.391,'#41b49c',(_,a)=>{
    const pts=[.077,.292]
    for(const [j,c] of [blue,sun,milk,pink].entries()){
      const edge=Array.from({length:9},(_,k)=>{
        const t=1.678+j*.988+.989*k/8
        return [.397*cos(t),.397*sin(t)]
      })
      a(c,soft([pts,...edge,[.229-.119*(3-j),.064]],1))
    }
  })
  disk(g,.079,.292,.028,.077,.077,ivory)
}
function blackboard(s){
  const g=s.use('cedar chest of bricks',g=>{
    block(g,0,0,0,1.134,.51,.617,'#ca8648',(_,a,rr,l)=>{
      rr('#99633c',-.591,.299,1.171,.029)
      for(const d of sides){
        rr(wood,d*.452-.05,0,.104,.499)
        for(const y of [.075,.409])l('#eeb45e',.027,[d*.454,y],[d*.454,y+.014])
      }
    })
    const lid=group(g,0,.506,-.293)
    block(lid,0,0,0,1.167,.55,.109,'#9f5930')
    board(lid,0,.037,.067,1.017,.454,'#d3945b')
    lid.rotation.x=-.497
    for(let i=0;i<3;i++){
      const b=brick(g,(i-1)*.323,.473,i===1?-.116:.097,[blue,sun,grass][i],1)
      b.rotation.z=[.366,-.377,.224][i];b.rotation.y=.157
    }
    return lid
  })
  inFrame(g,-2.601,floor,1.257,.768,0,.21)
  const ball=s.use('nursery ball',beachBall)
  inFrame(ball,2.613,.441,1.291,.95,.14*sin(s.now*.75))
}
function playthings(s,kid){
  const {now,t,at,beat}=s
  const blocks=s.use('stack on the rug',g=>{
    brick(g,-.226,0,0,blue);brick(g,.404,0,0,sun)
    return brick(g,.021,.311,0,teal)
  })
  inFrame(blocks,.927,floor,-.69,.921,0,.331)
  const show=beat(3,.109,.302,.274)
  blocks.userData.parts.position.y=.31+.167*show
  blocks.userData.parts.rotation.z=.146*show*cos(8*now)
  const clock=now-at(3)
  const w=beat(3,.327,.535)
  const duck=s.use('squeaky duck',g=>{
    const fold=folds(s.H)
    fold(g,0,.014,0,sun,[[.011,.234,.115],[.076,.374,.154],[.211,.323,.144],[.293,.184,.092]])
    patch(g,.244,.184,0,soft([[-.171,.059],[.221,.122],[.101,-.061],[-.093,-.104]],1),sun)
    const head=group(g,-.167,.385,0)
    disk(head,0,0,0,.202,.196,sun)
    disk(head,-.211,-.067,.013,.143,.061,coral)
    disk(head,-.092,.016,.026,.022,.027,ink,o=>o(milk,-.006,.005,.005))
    const wing=patch(g,0,.151,.161,soft([[-.131,-.088],[-.179,.076],[-.074,.09],[.129,.081],[.222,.154],[.152,-.029],[.053,-.11]],1),gold)
    return {head,wing}
  })
  inFrame(duck,.865,floor,.631,1.041,0,.129)
  duck.userData.parts.head.rotation.z=-.146+.166*w*cos(11*clock)
  duck.userData.parts.wing.rotation.z=.224*w*sin(12*clock)
  arm(kid,-1,.445,.878,.249,show,'open')
  kid.look+=w*.413
}
export function greeting(o,t,active=1){
  const a=t%7.697
  const lift=pulse(a,1.047,3.25,.729),bend=pulse(a,1.238,3.157,.554)
  const sweep=t=>.363*sin((t-1.186)*2*pi/.961)*pulse(t,1.254,2.88,.319)
  o.hello={lift:lift*active,bend:bend*active,sweep:sweep(a)*active,follow:.687*(sweep(a-.089)-sweep(a))*active}
  o.signs??=[];o.signs[0]=bend>.316?'open':'rest'
  o.joy=pulse(a,.917,3.228,.397)*active
  o.roll+=.026*lift;o.tilt-=.067*lift
}
// Follow the toy through the first sentence. The waiting cover holds the
// starting pose while the actor breathes. Only the narration lifts the car.
function admireCar(s,kid,intro){
  const lift=s.over(1,.094,.52)
  const tip=s.over(1,.32,.61)
  kid.look+=.87*intro
  kid.focus+=(.344-.069*lift)*intro
  kid.nod+=(.273-.122*lift)*intro
  kid.tilt-=(.036+.094*tip)*intro
  const low=(1-lift)*intro
  arm(kid,1,.282+.056*intro+.029*low,.923-.145*low,.368+.029*intro,1,'hold')
}
function room(s){
  const {now,t,at,until,beat,span,over,poster}=s
  const kid=s.actor('a',-1.076,.214,.362)
  const car=drive(s,'b',-.719,.808,s.motorway?.267:.288,0,-.115)
  if(!s.motorway){blackboard(s);playthings(s,kid)}
  const intro=poster?1:1-ease(t,3.88,5.949)
  const show=over(3,.094,.521)-over(3,.624,.833)
  const release=ease(t,25.693,27.261)
  const routine=kid.obj.root.userData.edition==='kay'&&s.spread?.breakfast
  kid.bedSocks=!!routine
  const rest=routine?0:beat(5,.438,.683,.584)
  const eat=routine?0:beat(5,.119,.239,.574)
  const roll=beat(4,-.281,.866,.716)
  const hand=ease(t,4.722,6.146)-ease(t,25.517,26.981)
  const body=1-intro-release
  kid.lean+=.773*body
  kid.down+=.241*body
  kid.nod+=.055*intro+.051*release-.183*body-.094*show
  kid.look=.584+.269*show-.741*intro
  kid.focus=-.139*intro+.416*show
  kid.yaw+=.364*show
  kid.tilt+=.077*beat(2)-.224*rest
  kid.joy+=.739*beat(2,.283,.938)+.753*beat(4,.065,.57)
  kid.shut=rest
  arm(kid,-1,.108,1.293+.046*cos(7.11*now),.338,eat,'hold')
  arm(kid,-1,.257,1.353,.274,rest,'hold')
  const dx=.213*sin((now-at(4))*3.372)*roll
  const grip=V(-.683+dx,floor+.306,.781)
  if(intro>0&&kid.obj.root.userData.edition==='kay'){
    admireCar(s,kid,intro)
  }else{
    arm(kid,1,.282,.923+.1*beat(5,.656,1.021),.368,1,'hold')
    if(intro>0)greeting(kid,now,intro)
  }
  if(routine&&t>=at(5)-1.215)return routine(s,kid,car,hand,grip)
  if(hand>0){
    // Carry the toy down to the rug. Once the wrist reaches the roof,
    // the wheel pins advance by the amount of the child's push.
    kid.obj.pose(now,kid)
    const p=wrist(kid)
    grasp(kid,1,p.lerp(grip,hand),1)
  }
  s.after(()=>{
    const palm=held(kid)
    palm.y=Math.max(floor,palm.y-.249*hand)
    palm.z-=.099*hand
    putCar(car,palm)
  })
  car.drive=dx
  car.joy=beat(3,.623,.937)
  if(car.joy>0)s.after(()=>shines(s,'little red',car.obj.root.localToWorld(V(0,1.004,.399)),car.joy,.502))
}
function shines(s,key,p,k,r=.863){
  const g=s.use('starry glass '+key,g=>{
    for(let j=0;j<5;j++)patch(g,0,0,0,soft([[0,.216],[.039,.038],[.123,.016],[.038,-.031],[0,-.191],[-.039,-.028],[-.118,.008],[-.041,.031]],1),j%2?milk:sun)
  })
  g.position.copy(p)
  g.children.forEach((m,j)=>{
    const a=.331+j*.602
    const d=(.796+.17*cos(6.127*s.now+j*3.3))*r
    m.position.set(d*cos(a),d*sin(a),.004*j)
    m.scale.setScalar((.652+.284*cos(9.131*s.now+j))*k*r*1.633)
    m.rotation.z=.343*cos(7.282*s.now+j)
  })
}

// The side facing the child is a tall, folded bank of leaves. The
// viewer looks between two shorter banks on the near edge of the book.
const toyScale=.267,pocketX=-.237,pocketZ=.756,landingRoll=.419

const droppedAt=s=>s.at(5)+2.293
function yard(s){
  const {t,at,until,sc}=s
  const lift=at(4)-.086,land=lift+3.416,drop=droppedAt(s),dash=drop-1.062,arrive=drop+2.9
  const seek=at(7)+2.858,stoop=seek+1.561
  const leave=until(9)-.717
  const face=q=>.478+.782*ease(q,lift-.611,lift+.331)-.513*ease(q,land-.116,land+.807)
    +.613*ease(q,dash-.533,dash+.223)-1.276*ease(q,at(7)-.511,at(7)+.473)
    +.714*ease(q,at(7)+.898,at(7)+1.498)-1.886*ease(q,seek-1.064,seek+.132)
    +.737*ease(q,stoop,stoop+.892)+1.586*ease(q,leave-.713,leave+.599)
  const start=-2.451,pause=-1.443,stop=2.608,end=1.632
  const kid=s.actor('a',start,-.273,face(t))
  const trial=s.spread&&!!s.spread.breakfast&&s.cast.a?.obj.root.userData.edition==='kay'
  const handCar=o=>trial?held(o,-1).add(V(0,.033,-.097)):held(o,-1)
  function chase(q){
    const section=q<dash?[lift,land,start,pause]:q<seek?[dash,arrive,pause,stop]:
      q<leave?[seek,stoop,stop,end]:[leave,leave+2.617,end,5.278]
    const [a,b,x,z]=section
    const u=ease(q,a,b),d=Math.abs(z-x)
    const walk={dir:Math.sign(z-x)*pi/2,total:d,d:d*u}
    const facingAt=l=>face(mix(a,b,.5-sin(Math.asin(1-2*clamp(l/d))/3)))
    const run=pulse(q,dash+.63,arrive-.487,.539)
    const point=pulse(q,at(3)+.219,lift+.277,.617)
    const reach=pulse(q,land-.225,dash-.275,.521)
    const palm=pulse(q,at(7)+.119,seek-1.039,.566)
    const crouch=pulse(q,stoop+.19,at(8)+.149,.736)
    const wipe=pulse(q,at(8)+1.518,at(9)-.271,.689)
    const ask=pulse(q,at(9)+.785,leave-.497,.713)
    const cry=ease(q,at(8)-.298,at(8)+.668)*(1-.683*ease(q,leave,leave+.731))
    const lost=ease(q,at(7)-.251,at(7)+.466)
    const carry=1-ease(q,drop-.046,drop+.531)
    const free=1-ease(q,drop,drop+.174)
    const o={...kid,x:mix(x,z,u),walk,facingAt,yaw:face(q),lean:.023*sin(q*1.731)+.138*run+.419*crouch,
      down:.142*crouch,look:.813-.59*run-.688*cry-1.681*palm-1.284*crouch,
      focus:.088*reach-.209*palm-.44*crouch+.137*sin(q*2.661)*lost,
      nod:-.266+.452*lost+.05*cos(q*3.222)+.208*palm-.174*wipe-.171*ask,
      tilt:.069*cos(q*2.213)+.142*palm-.094*crouch,
      grips:[free,0],wrist:[-1.95*wipe-1.591*palm,1.943*point+1.623*reach],
      joy:point+reach+.703*run,surprise:palm,sad:cry,shut:.715*wipe,cry}
    if(trial){
      o.cradle={side:0,roll:0}
      o.joy=.323*o.joy+.608*pulse(q,land+.148,land+.354,.201)
    }
    arm(o,-1,.29,.913+.041*cos(q*3.294),.334,carry,free>.46?'hold':'open')
    arm(o,1,.58,1.336,.253,point,'point')
    arm(o,1,.46,1.294,.362,reach,'open')
    arm(o,-1,.394,1.104,.362,palm,'open')
    arm(o,1,.396,.802,.239,palm,'open')
    arm(o,-1,.446,.816,.279,crouch,'open')
    arm(o,-1,.198+.023*sin(7*q),1.378+.035*cos(q*6),.313,wipe,'hold')
    both(o,.532,1.066,.227,ask,'open')
    if(q<dash){
      jump(o,fraction(q,lift+.564,lift+1.627),.161)
      jump(o,fraction(q,lift+1.911,lift+2.941),.136)
    }
    if(q>leave+2.617)o.absent=true
    return o
  }
  let grip
  if(t>=drop){
    // Pose at the instant the fingers part even after a seek that skips it.
    const release=chase(drop)
    kid.obj.pose(drop,release)
    grip=handCar(kid)
  }
  Object.assign(kid,chase(t))
  const red=drive(s,'b',0,0,toyScale,0,-.109)
  const sink=clamp((t-drop)/.43),bounce=clamp((t-drop-.43)/.207),coast=clamp((t-drop-.43)/.673)
  if(!grip)s.after(()=>putCar(red,handCar(kid)))
  else{
    red.drive=(pocketX-grip.x)*(.555*sink+.445*(1-(1-coast)**2))
    red.x=grip.x+red.drive

    red.y=mix(grip.y,floor,sink*sink)+.073*arc(bounce)
    red.z=mix(grip.z,pocketZ,sink)
    red.slope=-.371*sin(pi*sink)+.136*sin(pi*bounce)
    red.sad=.789*ease(t,drop+.196,drop+.927)
    red.look=.987
  }
  if(!s.motorway)yardSet(s,t-drop-.422)
  const approach=ease(t,at(2),at(3)+.574),first=ease(t,lift,land)
  const away=ease(t,dash-.372,arrive-.813),gone=ease(t,at(6)-.105,at(7)-.461)
  if(gone<1)goldWings(s,V(-.633-.624*approach+.99*first+3.481*away+2.23*gone+.206*sin(2.039*t),
    .796+1.245*approach+.184*cos(3.619*t)-.644*ease(t,land-.659,land+.425)*(1-away)+2.157*gone,
    -.196+.218*sin(t*3.112)),.981-.353*gone)
}
// Butterfly in rc_prop_butterfly_{open,fold}. The two yellow leaves close
// around the brown centre seam and turn before the next leap.
function goldWings(s,p,k){
  const g=s.use('orange spots',g=>{
    const wings=sides.map(d=>{
      const a=group(g)
      const pts=soft([[0,-.119],[.092,-.274],[.243,-.262],[.271,-.149],[.234,-.076],[.325,-.037],[.384,.123],[.409,.263],[.321,.34],[.158,.28],[.048,.135],[0,.027]],2)
      patch(a,0,0,0,pts,sun,(o,a,r,l)=>{
        l('#b95d23',.008,[.024,-.042],[.116,.071],[.226,.101])
        l('#b95d23',.008,[.028,-.057],[.172,-.149])
        o('#ef7726',.279,.185,.066,.081)
        o('#f8782a',.171,-.173,.047,.058)
      })
      a.scale.x=d
      trim(g,.047*d,.212,0,.021,.19,wood,-d*.387)
      disk(g,d*.087,.307,0,.023,.023,wood)
      return a
    })
    disk(g,0,0,.027,.046,.208,'#743a2a')
    return wings
  })
  place(g,p,k,.256*sin(2.073*s.now),.287*cos(s.now))
  g.userData.parts.forEach((wing,j)=>wing.rotation.y=sides[j]*(.674+.677*sin(15.141*s.now)))
}
function yardSet(s,dt){
  const x=pocketX,z=pocketZ
  const leaves=s.use('blind side of the flower bed',g=>{
    const b=group(g,.367,0,-.135)
    b.rotation.y=-1.301
    const ridge=soft([[-.671,0],[-.649,.184],[-.541,.397],[-.431,.412],[-.319,.686],[-.192,.602],
      [-.049,.819],[.082,.652],[.238,.711],[.417,.547],[.545,.465],[.62,.202],[.637,0]],1)
    patch(b,0,0,0,ridge,'#397142')
    for(let j=0;j<11;j++){
      const a=group(g,.414+.083*cos(j*2),0,-.618+.093*j)
      a.rotation.z=-.283+.367*cos(j*1.337)
      const h=.745+.177*cos(j*.767)
      patch(a,0,-.008,0,leaf(.282,h),['#237051','#55863d','#819e36'][j%3],(o,m,r,l)=>{
        l('#a7bc66',.012,[0,.061],[0,h*.72])
      },-.344)
    }
    for(let j=0;j<22;j++){
      const left=j<9
      const a=group(g,left?-.414+.055*cos(j):-.573+(j-9)*.091,0,left?-.415+.102*j:.292+.03*sin(j))
      a.rotation.z=.371*cos(j*2.13)+(left?.244:0)
      const h=left?.471+.17*cos(j):.174+.147*Math.abs(a.position.x)+.044*sin(j*1.752)
      const trace=soft([[-.039,0],[-.102,h*.37],[-.073,h*.714],[-.077,h*1.081],[-.012,h*.957],[.064,h*.61],[.058,h*.274],[.034,-.015]],1)
      patch(a,0,-.016,.007*(j%3),trace,['#247346','#789d36','#8aac41'][j%3],
        (o,m,r,l)=>l('#b3cd6b',.009,[0,.028],[-.01,h*.55],[-.04,h*.74]))
    }
    return b
  })
  inFrame(leaves,x,floor,z,1)
  const rustle=dt>0?sin(24.739*dt)*Math.exp(-2.861*dt):0
  leaves.children.forEach((m,i)=>{m.rotation.x=.136*rustle*cos(i*4.71)})
  for(const [j,[dx,dz,k,c]] of [[.488,-.124,.777,sun],[-.479,-.047,.549,milk],[.697,.206,.466,milk]].entries()){
    const g=flower(s,'lost car '+j,V(x+dx,floor,z+dz),k,'daisy',c,1,1)
    g.rotation.z+=.31*rustle
  }
  const box=s.use('tulip trough',g=>{
    block(g,0,0,0,1.497,.26,.41,'#cd8744',(o,a,rr,l)=>{
      l(wood,.029,[-.854,.126],[.863,.126])
      for(const d of sides){
        rr(wood,d*.687-.055,0,.111,.34)
        o(ivory,d*.687,.146,.019)
      }
    })
  })
  inFrame(box,-3.39,floor,-1.237,.936)
  for(const [j,c] of [sun,pink,milk,coral,lilac].entries())
    flower(s,'garden tulip '+j,V(-3.911+.261*j,.278,-1.247),.491,'tulip',c,1,1)
  const bug=s.use('little ladybird',g=>{
    disk(g,0,.133,-.027,.103,.094,ink)
    disk(g,0,0,0,.149,.149,coral,(o,a,r,l)=>{
      l(ink,.011,[0,.177],[0,-.139])
      for(const d of sides)for(const y of [-.071,.061])o(ink,d*.074,y,.026)
    })
  })
  inFrame(bug,-2.407+.21*sin(s.t*.933),.199,-.841,.716,.626*sin(s.t*1.061))
  const snail=s.use('snail in the grass',g=>{
    patch(g,0,.019,0,soft([[-.328,.03],[.11,0],[.241,.073],[.304,.291],[.213,.337],[.088,.137]],2),grass)
    disk(g,-.084,.203,.042,.184,.184,pink,(o,m,r,l)=>{
      const pts=Array.from({length:54},(_,i)=>[.0031*i*cos(.248*i),.0031*i*sin(.248*i)])
      l(milk,.022,...pts)
    })
    for(const d of sides){
      trim(g,.26+.053*d,.336,0,.023,.179,grass,-.391*d)
      disk(g,.273+.093*d,.416,0,.027,.029,grass)
    }
  })
  inFrame(snail,3.42+.163*sin(s.t*.317),floor,s.motorway?-1.34:.604,s.motorway?.64:.878)
}
function gate(s){
  if(s.plate==='rc_bg_yard_v2'){
    yardSet(s,9)
    const b=drive(s,'b',pocketX,pocketZ,toyScale,landingRoll,-.109)
    b.sad=.789;b.look=.987
    return
  }
  portal(s)
}
function flags(s,key,p,w,colors=[blue,sun,pink,lilac,grass,red]){
  const g=s.use('bunting '+key,g=>{
    const pieces=[]
    for(let j=0;j<13;j++){
      const x=(j/13-.5)*w,X=x+w/13
      const y=-.093*w*(1-(x/w*2)**2),Y=-.093*w*(1-(X/w*2)**2)
      const h=group(g,(x+X)/2,(y+Y)/2,0)
      h.rotation.z=Math.atan2(Y-y,X-x)
      trim(h,0,0,0,Math.hypot(X-x,Y-y)+.012,.031,wood)
      const pennant=group(h)
      patch(pennant,0,0,.017,[[-w*.032,0],[w*.032,0],[.004,-w*.083]],colors[j%colors.length])
      pieces.push(pennant)
    }
    return pieces
  })
  g.position.copy(p)
  g.userData.parts.forEach((a,j)=>a.rotation.x=.436*sin(2.722*s.now+j*.681)+.211)
}
function blockArch(s,open){
  const g=s.use('a studded playroom arch',g=>{
    const doors=[]
    const radius=1.142,ledge=1.77
    for(const d of sides){
      for(let j=0;j<5;j++){
        const b=brick(g,d*1.443,j*.353,0,[blue,sun,teal,lilac,'#ffdf53'][j])
        b.scale.y=1.133
      }
      const post=group(g,d*radius,0,0)
      const leaf=group(post,-d*radius*.5,.013,0)
      block(leaf,0,0,0,radius-.023,1.678,.121,'#30748b',(o,a,rr)=>{
        for(let j=0;j<5;j++)rr('#5c9da4',-.555+j*.222,0,.015,1.677)
        for(const y of [.148,1.361]){
          rr('#ffb04d',-.511,y,1.033,.162)
          for(const a of [-.409,0,.409])o(milk,a,y+.077,.037)
        }
        o('#084055',0,.863,.345,.368)
        o('#ffeaa4',0,.863,.302,.323)
        a('#db4b28',petal(5,0,.86,.256,.25,.249))
      })
      disk(leaf,-d*.416,.685,.121,.089,.087,gold)
      doors.push(post)
    }
    for(let j=0;j<7;j++){
      const coords=[[],[]]
      for(let i=0;i<=6;i++)for(let a=0;a<2;a++){
        const angle=pi*(j+i/6)/7
        coords[a].push([(radius+a*.612)*cos(angle),ledge+(.795+a*.527)*sin(angle)])
      }
      const pts=[...coords[0],...coords[1].reverse()]
      const c=[blue,blue,blue,sun,'#60a33b','#60a33b','#60a33b'][j]
      foldedEdge(g,pts,c,.259)
      for(const d of sides)patch(g,0,0,d*.267,pts,c)
    }
    block(g,0,3.03,0,.616,.173,.546,milk)
    trim(g,0,3.472,0,.041,.562,wood)
    patch(g,0,3.737,.025,[[0,0],[.512,0],[.403,-.142],[.511,-.258],[0,-.258]],pink)
    return doors
  })
  inFrame(g,1.612,floor,-.151,.922,0,-.957)
  g.userData.parts.forEach((m,i)=>m.rotation.y=-sides[i]*1.692*open)
  return g
}
function buttons(s){
  const g=s.use('four hole button posies',g=>{
    for(const [j,c] of [pink,sun,blue].entries()){
      const stalk=group(g)
      stalk.rotation.z=(1-j)*.378
      const h=j===1?.988:.782
      trim(stalk,0,.5*h,0,.052,h,grass)
      disk(stalk,0,h,.023,.166,.165,c,(o)=>{
        o(shade(c,.481),0,0,.136);o(c,0,0,.121)
        for(const d of sides)for(const k of sides)o('#704f41',d*.046,.046*k,.022)
      })
      for(const d of sides)patch(stalk,0,.18,.014*d,leaf(.171,.364),d<0?grass:fern).rotation.z=d*.78
    }
    for(let j=0;j<5;j++)patch(g,0,.011,.076,leaf(.159,.463),j%2?fern:grass).rotation.z=.394*(j-2)
  })
  inFrame(g,3.109,floor,1.497,.847,.032*cos(s.now*2.231))
}
function portal(s){
  const {t,at,until,sc,over,beat}=s
  flags(s,'playroom',V(-1.29,3.554,-1.482),6.13)
  const open=ease(t,at(5)-.096,at(5)+2.933)
  blockArch(s,open)
  buttons(s)
  const begin=glide(t,at(2)+2.77,until(3),-2.616,-1.498)
  const set=glide(t,at(4)-1.771,until(4),0,1.376)
  const cross=glide(t,at(6)-.768,sc.tOut+.051,0,3.864)
  const x=begin+set+cross
  const car=drive(s,'b',x,.54-.339*cross,.878,x+.174*cross,-.093+.45*ease(cross,0,1.121))
  car.sad=1-over(2,.17,.503);car.look=-1+2*over(2,.266,.611)
  car.nod=-.328*beat(5,.045,.748)
  car.pitch=.039*sin(42*t)*beat(3,0,.442)+.041*sin(24*t)*beat(4,-.389,.36)
  pop(car,t,at(2)+2.188,.183)
  pop(car,t,at(4)-1.391,.117)
  car.joy=beat(2,.764,1)+beat(6,.093,.811)
  const a=beat(5,.495,.927)
  if(a>0)shines(s,'entry',V(1.748,1.542,-.083),a,1.04)
}
function patrol(s){
  const {t,sc,at,until,beat,over}=s
  const k=.938
  const approach=glide(t,sc.tIn-.155,at(2)+1.427,-6.493,-2.381)
  const rush=glide(t,until(4)-.118,at(6)-.118,0,3.965)
  const leave=glide(t,at(10)-.319,sc.tOut+.676,0,6.339)
  const cop=drive(s,'c',approach+rush+leave,-.151,k,approach+rush+leave,-.063)
  const watch=ease(t,at(7)-1.443,at(7)+.699)
  cop.alert=beat(2,-.35,.811)+beat(4,-.115,.916)+beat(5,.097,1.045)+beat(10)
  cop.look=1-2*watch+2*over(10,0,.481)
  cop.nod+=.33*beat(4,.074,.572)+.164*sin(t*6.228)*beat(9,.184,.668)
  pop(cop,t,at(4)-.054,.114)
  pop(cop,t,at(9)+.204,.193)
  const closer=glide(t,at(7)-.098,until(7),0,2.399)
  const dx=glide(t,sc.tIn,at(1)+2.303,-5.617,-3.194)+closer+glide(t,at(10)+.354,sc.tOut+.751,0,5.31)
  const red=drive(s,'b',dx,.935,.87,dx,-.197+.149*watch)
  red.look=.988
  red.joy=beat(7,.413,.917)+beat(9,.603,1.019)
  red.nod=.353*beat(2,.173,.373)+.489*beat(4,0,.419)
  pop(red,t,at(2)+.197,.093)
  pop(red,t,at(7)+.651,.163)
  pop(red,t,at(8)+.118,.181)
  if(!s.motorway)castle(s)
  thieves(s)
}
function castle(s){
  const tower=s.use('bricks at the foot of the castle',g=>{
    for(let j=0;j<6;j++){
      const b=brick(g,0,j*.326,0,[blue,sun,teal,lilac,grass,milk][j])
      b.rotation.y=(j%2)*.193
    }
    trim(g,0,2.267,0,.047,.758,wood)
    patch(g,0,2.558,0,[[0,.078],[.408,.024],[.294,-.071],[.394,-.216],[0,-.157]],teal)
  })
  inFrame(tower,s.motorway?-4.367:-5.251,floor,s.motorway?-2.717:-1.027,1.074,0,.391)
  const pile=s.use('a pocket of bricks',g=>{
    for(let j=0;j<3;j++)brick(g,(j-1)*.642,0,0,[sun,blue,teal][j])
    brick(g,.314,.314,0,coral)
  })
  inFrame(pile,4.963,floor,s.motorway?-2.258:1.396,.863,0,-.415)
}
function thieves(s){
  const {t,sc,at,beat}=s
  for(const [i,ch] of ['g','h'].entries()){
    const look=pulse(t,at(2)+1.419+i*.396,at(3)+1.663,.57)
    const freeze=at(6)+i*.422-.056
    const dash=at(5)+.22*i-.352
    const stop=at(2)+i*.248+1.721
    const p=s.actor(ch,-4.061+i*.976,-.014+.286*i,1.04)
    go(p,-.116+1.075*i,p.z,ease(t,sc.tIn,stop),.337)
    p.yaw-=1.186*look
    p.look-=1.423*look
    p.tilt+=.208*look*(2*i-1)
    arm(p,-1,.472,1.356,.289,look,'open')
    if(t>dash)go(p,3.381+i*1.046,p.z,ease(t,dash,freeze),-.275)
    const caught=ease(t,freeze,freeze+.598)
    const depart=at(7)-(s.motorway?1.01:0)
    const retire=ease(t,depart+.529*(1-i),depart+2.124+.562*(1-i))
    p.look=mix(p.look,-.943,caught)
    p.shut=pulse(t,freeze+.221,freeze+.46)
    p.nod+=.252*beat(6,.581,.82)
    both(p,.532,1.413,.191,caught*(1-retire),'open')
    jump(p,clamp((t-freeze+.086)/.791),.192)
    if(retire)go(p,6.429+i*.862,.071,retire,1.299)
    if(retire===1)p.absent=true
  }
}




// The crayons draw an ochre wall, violet door and zigzag blue roof.
// The three flame hinges fold in the order the water reaches them.
function crayonVillage(s){
  const hut=s.use('the crayon house',g=>{
    block(g,0,0,0,2.041,1.802,1.192,'#ffdf51',(o,a,rr,l)=>{
      for(let i=-12;i<37;i++){
        const x=-.924+i*.094
        l('#b78227a1',.027,[x-1.17,.018],[x-.597,.543],[x-.028,1.227],[x+.608,1.79])
      }
      l('#cb9238',.02,[-1.031,.937],[1.037,.937])
      rr('#663875',-.318,0,.593,.835)
      for(let j=0;j<6;j++)l('#965a87',.018,[-.312,.117*j],[.232,.137*j+.282])
      o('#ffca4e',.198,.441,.061)
    })
    board(g,.51,1.136,.623,.48,.469,'#28307b',(o,a,rr)=>{
      rr(ivory,-.013,-.015,.023,.504);rr(ivory,-.246,.211,.511,.025)
    })
    const tri=[[-1.298,1.797],[1.296,1.797],[.034,3.016]]
    foldedEdge(g,tri,blue,.753)
    for(const d of sides)patch(g,0,0,d*.741,tri,'#408ad3',(o,a,r,l)=>{
      for(let j=0;j<3;j++){
        const y=1.873+j*.291
        for(let i=-4;i<=4;i++){
          const x=i*.292
          l('#1f589bd3',.054,[x-.144,y],[x+.096,y+.179],[x-.077,y+.008],[x+.144,y+.148])
        }
      }
    })
    return tri
  })
  inFrame(hut,3.264,floor,-1.436,1.046,0,-.115)
  const crayons=s.use('two drawing sticks',g=>{
    const fold=folds(s.H)
    for(const [j,c] of [lilac,'#75b641'].entries()){
      const a=group(g,j*.446,0,0)
      fold(a,0,0,0,c,[[0,.16],[1.179,.16],[1.514,.026]])
      fold(a,0,0,0,'#eab374',[[.299,.166],[.958,.166]])
      for(const y of [.296,.397,.869])fold(a,0,y,0,wood,[[0,.168],[.036,.168]])
      a.rotation.z=j===0?.257:-.046
    }
  })
  inFrame(crayons,-4.813,floor,s.motorway?-2.029:1.611,.819)
}
function flare(s,p,w,i){
  if(w<=0)return
  const fire=s.use('roof flame '+i,g=>{
    const pts=soft([[-.036,0],[-.281,.107],[-.429,.446],[-.34,.923],[-.193,.652],[.009,.974],[-.061,1.396],[.341,.934],[.247,.739],[.469,.829],[.455,.32],[.194,.015]],2)
    for(const [j,c] of ['#fa6625','#d3341c','#ffcc38'].entries()){
      patch(g,0,.014*j,.053*j,pts,c).scale.setScalar(1-.235*j)
    }
  })
  place(fire,p,w,.037+.123*sin(s.t*7.38+2.16*i))
  fire.scale.y*=1+.148*cos(s.t*8.441-i)
  fire.rotation.x=1.451*(1-w)
  if(w>.02){
    const smoke=s.use('little smoke on roof '+i,g=>{
      for(let j=0;j<4;j++)disk(g,0,0,.029*j,.173,.186,j%2?'#b79a80':'#c7ae96')
    })
    smoke.position.copy(p);smoke.position.z-=.154
    smoke.children.forEach((m,j)=>{
      const u=(s.t*.581+j*.25+i*.147)%1
      m.position.x=.141*sin(s.t*2.047+j)+.339*u
      m.position.y=.718+u*1.68
      m.scale.setScalar((1.13+.374*sin(j))*arc(u)*w)
    })
  }
}
function splashArc(s,p,targets,age){
  if(age<0||age>4.414)return
  const aim=t=>{
    const j=ease(t,.766,1.303),k=ease(t,2.042,2.631)
    return targets[0].clone().lerp(targets[1],j).lerp(targets[2],k)
  }
  const drops=s.use('water over the paper roof',g=>{
    const flow=board(g,0,0,0,.193,4.03,'#4eb8d0',(o,m,rr,l)=>{
      l('#cbfffc',.019,[-.041,.05],[-.049,2.183],[-.061,4.013])
      l('#2c93b2',.016,[.056,.15],[.071,1.097],[.055,3.98])
    })
    const geo=new T.BufferGeometry(),xyz=[],tri=[],uv=[]
    for(let j=0;j<=48;j++){
      const a=j*2
      if(j)tri.push(a-2,a,a-1,a,a+1,a-1)
      xyz.push(0,0,0,0,0,0)
      uv.push(-.088,.017+4*j/48,.091,.017+4*j/48)
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setIndex(tri);geo.addGroup(0,tri.length,0)
    flow.geometry.dispose();flow.geometry=geo;flow.frustumCulled=false
    flow.material[0].side=T.DoubleSide
    const spray=[]
    for(let j=0;j<12;j++)
      spray.push(patch(g,0,0,0,soft([[0,.186],[-.079,-.014],[0,-.092],[.076,-.031]],2),j%3?'#70c7ed':'#9cdfef'))
    return {geo,flow,spray}
  })
  const {geo,flow,spray}=drops.userData.parts
  const start=clamp((age-3.436)/.501),end=clamp(age/.501)
  flow.visible=end-start>.003
  const bar=geo.attributes.position
  const point=u=>{
    const q=aim(age-.501*u)
    const v=p.clone().lerp(q,u)
    v.y+=arc(u)*(.746+.036*sin(age*6.261))
    v.z+=.162*arc(u)
    return v
  }
  if(flow.visible){
    for(let j=0;j<=48;j++){
      const u=mix(start,end,j/48),v=point(u)
      const dir=point(u+.004).sub(point(u-.004)).normalize()
      const w=.038+.045*u+.009*sin(21*age-33*u)
      bar.setXYZ(j*2,v.x-w*dir.y,v.y+w*dir.x,v.z)
      bar.setXYZ(j*2+1,v.x+w*dir.y,v.y-w*dir.x,v.z)
    }
    bar.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
  }
  spray.forEach((m,j)=>{
    const offset=j*.073
    const u=((age+offset)/.626)%1
    const launch=age-u*.626
    m.visible=launch>.498&&launch<3.958
    m.position.copy(aim(launch-.494));m.position.y+=.476*arc(u)-.447*u*u
    m.position.x+=sides[j%2]*(.557+.139*sin(j*2.44))*u
    m.position.z+=.17+.043*(j%5)
    m.rotation.z=-sides[j%2]*u*2.938
    m.scale.setScalar(1.054*arc(u))
  })
}
function rescue(s){
  const {t,at,until,beat,sc}=s
  if(!s.motorway)crayonVillage(s)
  const arrive=glide(t,sc.tIn-.611,at(2)-1.223,-4.37,-2.208)
  const depart=glide(t,at(8)+.046,sc.tOut+.634,0,6.273)
  const police=drive(s,'c',arrive-1.92+depart,.534,.819,arrive+depart,-.193)
  const red=drive(s,'b',arrive+depart,.628,.845,arrive+depart,-.162)
  const stop=glide(t,at(2)-3.283,at(3)+.421,-7.52,.131)
  const engine=drive(s,'d',stop+depart,-.413,1,stop+depart,-.011)
  const water=at(5)+.681
  const on=pulse(t,water,water+3.907,.521)
  engine.alert=pulse(t,at(2)-3.177,water+4.581,.429)
  engine.spray=on*(1.652-.261*ease(t,water+.783,water+1.278)-.313*ease(t,water+2.065,water+2.621));engine.look=1-1.981*pulse(t,at(6),until(7),.587)
  const watch=pulse(t,at(2)-2.58,until(5),.474)
  police.nod=-.413*watch;red.nod=-.564*watch
  red.joy=beat(6,.148,.738)+beat(7,.081,.634)
  pop(red,t,at(6)+.062,.183)
  pop(engine,t,at(7)+.421,.163)
  pop(police,t,at(7)+1.458,.144)
  engine.nod=-.726*on+.331*beat(4,.014,.378)
  const targets=[V(2.463,2.312,-.331),V(3.223,2.881,-.352),V(4.011,2.041,-.186)]
  for(const [j,q] of targets.entries()){
    const start=water+j*1.306
    const w=1-ease(t,start+.551,start+1.361)
    flare(s,q,w,j)
    const fizz=pulse(t,start+1.018,start+1.843,.469)
    if(fizz)steam(s,'steam from roof '+j,q,fizz,.762,1.07,milk,4)
  }
  s.after(()=>{
    const p=engine.obj.spout.getWorldPosition(V())
    splashArc(s,p,targets,t-water)
  })
}

// A blanket-stitch outline circles each of the waiting felt toys.
function sewn(g,x,y,z,w,h,c){
  return disk(g,x,y,z,w,h,c,(o,a,rr,l)=>{
    const n=10+Math.round((w+h)*17)
    for(let j=0;j<n;j++){
      const u=2*pi*j/n,v=u+3.21/n
      l('#fff6d8bd',.013,[.91*w*cos(u),.914*h*sin(u)],[.91*w*cos(v),.914*h*sin(v)])
    }
  })
}
function plushVillage(s){
  const {t,at}=s
  const teddy=s.use('sewn bear with a heart',g=>{
    const fur='#c08147',warm='#f9cea5'
    sewn(g,0,1.032,0,.752,.859,fur)
    disk(g,0,.877,.034,.479,.574,warm)
    patch(g,0,.878,.077,soft([[0,-.236],[-.303,.042],[-.194,.281],[0,.131],[.188,.28],[.314,.041]],2),pink)
    for(const d of sides){
      sewn(g,d*.69,2.611,.02,.313,.311,fur)
      disk(g,d*.69,2.611,.044,.209,.204,warm)
      sewn(g,d*.517,.415,.081,.379,.479,fur).rotation.z=d*.448
      disk(g,d*.521,.382,.115,.246,.321,warm).rotation.z=d*.448
      sewn(g,d*.638,1.148,.034,.214,.551,fur).rotation.z=d*.315
    }
    sewn(g,0,2.089,.081,.914,.824,fur)
    disk(g,0,1.88,.11,.307,.244,warm)
    disk(g,0,1.988,.146,.098,.07,ink)
    for(const d of sides){
      disk(g,d*.283,2.19,.164,.053,.066,ink,o=>o(milk,0,.021,.014))
      disk(g,d*.146,1.359,.14,.16,.105,lilac).rotation.z=d*.18
    }
    disk(g,0,1.364,.166,.096,.091,'#b691d2')
    trim(g,.545,.476,.161,.132,.327,sun,-.547)
  })
  inFrame(teddy,-4.926,floor,s.motorway?-2.208:-1.044,.821,-.031)
  for(let i=0;i<3;i++){
    const g=s.use('sewn little neighbour '+i,g=>{
      const c=[lilac,sun,'#8aaede'][i]
      if(i===2){
        for(const d of sides){
          sewn(g,d*.326,.698,-.052,.25,.29,c)
          disk(g,d*.361,.698,-.016,.169,.207,pink)
        }
      }
      if(i===0)for(const d of sides)sewn(g,d*.13,1.036,-.035,.114,.336,c).rotation.z=-d*.228
      sewn(g,0,.366,-.017,.233,.308,i?c:teal)
      sewn(g,0,.728,.029,.348,.31,c)
      for(const d of sides)disk(g,d*.116,.712,.069,.028,.032,ink)
      const feet=sides.map(d=>{
        const a=group(g,.112*d,.192,.023)
        disk(a,0,-.076,.047,.105,.129,i===1?coral:c)
        return a
      })
      if(i===1){
        disk(g,-.242,.627,.081,.179,.086,coral)
        trim(g,0,.457,.098,.457,.097,blue,.052)
      }
      if(i===2)patch(g,-.212,.631,.103,soft([[-.229,.066],[-.286,.249],[-.161,.266],[-.132,.124],[.131,.106],[.178,-.073],[0,-.151]],2),c)
      return feet
    })
    const u=ease(t,at(1),at(2)+3.511)
    const pace=u*8*pi
    const x=[-.318-1.126*u,.885-.933*u,5.466][i]
    const y=floor+(i<2?.042*Math.abs(sin(pace+i)):0)
    inFrame(g,x,y,s.motorway?-1.733:-1.153,i===0?.784:.912,.031*sin(3.24*t+i))
    g.userData.parts.forEach((foot,j)=>foot.rotation.z=i===2?0:sides[j]*.477*sin(pace+i))
  }
  const yarn=s.use('soft wool and buttons',g=>{
    disk(g,0,.367,0,.371,.365,pink,(o,a,rr,l)=>{
      for(let i=-3;i<=3;i++){
        l('#ef995f',.025,[-.385,.035+i*.109],[.371,.374+i*.123])
        l('#ffcdc4',.029,[.287,.36+i*.13],[-.302,-.013+i*.109])
      }
    })
    for(const [j,c] of [sun,teal,lilac].entries()){
      const a=group(g,.253*j,.177+.231*(j%2),.031*j+.021)
      sewn(a,0,0,0,.189,.187,c)
      for(const d of sides)for(const k of sides)disk(a,d*.046,.039*k,.03,.023,.023,wood)
    }
  })
  inFrame(yarn,4.616,floor,s.motorway?-1.98:1.736,.978)
}
function clinicDoor(s,u){
  // Cut at the door's embroidered arch. Its stationary return hides
  // each patient only as they cross the threshold.
  const g=s.use('a navy door in the clinic',g=>{
    const outline=[[-.538,0],[-.533,.946],...Array.from({length:16},(_,i)=>[-.531*cos(i*pi/15),.942+.467*sin(i*pi/15)]),[.535,.946],[.526,0]]
    patch(g,0,0,-.031,outline,'#352531')
    const hinge=group(g,.531,0,0)
    patch(hinge,-.531,0,0,outline,'#233d72',(o,a,rr,l)=>{
      for(let j=0;j<8;j++)for(const d of sides)l('#eee1cd',.015,[d*.469,.12*j+.015],[d*.469,.12*j+.07])
      for(let j=0;j<11;j++){
        const u=pi*j/11,v=u+.136
        l(milk,.018,[.471*cos(u),.93+.408*sin(u)],[.471*cos(v),.93+.408*sin(v)])
      }
    })
    disk(hinge,-.827,.555,.044,.104,.099,ivory)
    return hinge
  })
  inFrame(g,3.336,.078,-1.225,1.004)
  g.userData.parts.rotation.y=1.72*u
}
function dolls(s){
  const {t,at,until,sc,beat}=s
  if(!s.motorway)plushVillage(s)
  const join=glide(t,at(7)+.207,sc.tOut+.23,0,4.873)
  const approach=glide(t,sc.tIn-.658,at(2)-.475,-4.436,-.528)
  const z=1.342
  for(const [i,ch] of ['b','c','d'].entries()){
    const x=approach+[0,-1.691,-3.589][i]+join
    const o=drive(s,ch,x,z-.113*i,.743,x,-.06)
    if(!i)pop(o,t,at(5)+.107,.162)
    o.joy=beat(6,.641,.927)
    o.nod-=.328*beat(3,.472,.941)
  }
  const x=glide(t,at(2)-1.418,at(4)-.498,-6.511,1.568)+join
  const ambulance=drive(s,'e',x,-.127,.977,x,0)
  const entry=at(4)
  ambulance.door=pulse(t,entry+.548,entry+3.193,.641)
  ambulance.alert=pulse(t,at(2)-1.396,entry-.387,.572)
  ambulance.look=1-2*pulse(t,entry-.18,until(6),.651)
  pop(ambulance,t,at(6)+.14,.133)
  ambulance.joy=beat(7,.174,.659)
  if(!s.motorway)clinicDoor(s,pulse(t,entry+2.712,entry+5.901,.744))
  for(const [i,ch] of ['i','j'].entries()){
    const begin=entry+.464+i*1.396
    const a=ease(t,begin,begin+.885)
    const b=ease(t,begin+.885,begin+2.53)
    const c=ease(t,begin+2.528,begin+4.222)
    const k=i?.438:.479
    const doll=s.actor(ch,0,0,-.189)
    doll.scale=mix(k,1,a)
    doll.focus=-.41*arc(b)
    doll.shut=beat(3,.073+i*.147,.451+i*.196)
    doll.tilt+=.113*cos(2.41*t+i)
    if(a<1){
      s.after(()=>{
        const p=ambulance.obj.passenger.localToWorld(V(i?.156:-.132,-.147,.068))
        p.lerp(V(1.54,floor,.873),a)
        p.y+=.127*arc(a);p.z+=.34*arc(a)
        doll.obj.root.position.copy(p)
      })
    }else{
      doll.x=1.54;doll.z=.873
      go(doll,3.298,.872,b,.741)
      if(c>0)go(doll,3.554,-1.971,c,2.897)
      doll.lean+=.144*sin(pi*b)
      if(!i)arm(doll,-1,.243,1.389,.211,arc(b),'hold')
      else arm(doll,1,.433,1.036,.264,arc(b),'open')
      if(c>=.947)doll.absent=true
    }
  }
}

function littleTrain(s){
  // The back line of the double track runs out of the right-hand tunnel.
  // Register the engine and the loaded wagon separately on the curve.
  const {t,sc}=s
  const travel=glide(t,sc.tIn-.619,sc.tOut+1.81,.966,-.203)
  const z=s.motorway?-3.16:-3.021
  const bogies=[]
  for(const [i,c] of [grass,'#e474aa'].entries()){
    const part=s.use('club train '+i,g=>{
      const wheels=[]
      block(g,0,.172,0,1.232,i?.414:.484,.54,c)
      if(i){
        for(const d of sides)block(g,d*.249,.587,0,.449,.389,.41,lilac)
      }else{
        block(g,.253,.61,0,.69,.603,.548,blue,draw=>draw(milk,0,.311,.184))
        block(g,.243,1.195,0,.874,.112,.672,blue)
        block(g,-.382,.623,0,.139,.201,.161,sun)
        block(g,-.379,.811,0,.271,.141,.221,sun)
        disk(g,-.563,.478,.284,.113,.114,gold,o=>o(ivory,0,.01,.052))
      }
      for(const d of sides)wheels.push(wheel(g,d*.374,.216,.324,.211,'#72392a','#ffe2b1'))
      return wheels
    })
    const u=travel+.0791*i,fall=ease(u,.843,.925)
    const point=s.motorway?V(s.train+1.173*i,floor+.146,z):s.sight(u,.585-.042*fall,z)
    const k=.869
    place(part,point,k,s.motorway?0:.147*arc(fall))
    for(const w of part.userData.parts)w.rotation.z=-point.x/(.211*k)
    bogies.push(point)
  }
  for(const p of bogies)p.y+=.195
  cord(s,'rail coupling',...bogies,.058,'#623e28')
  const f=pulse(travel,.156,.814,.081)
  if(f)steam(s,'chimney of the toy train',bogies[0].clone().add(V(-.321,.69,.021)),f,.741,1.066,milk,4)
  if(s.motorway)return
  foreground(s,'east wall of the tunnel',[[.918,.221],[.927,.216],[.937,.24],[.94,.342],[.965,.36],[.986,.437],[1,.437],[1,.578],[.963,.568],[.94,.531],[.918,.54]],-2.51)
  for(const d of sides)flags(s,'railway '+d,V(s.width*.281*d,s.width*.433,-1.667),s.width*.568)
}
// An endless paper road rolls on the page. Its offset and the car's
// translation give the actual arc travelled by the tyres under each axle.
function ribbonRoad(s,d){
  const road=s.use('an endless road drawn on cotton tape',g=>{
    for(let j=-6;j<7;j++){
      const flap=group(g)
      const m=board(flap,0,0,1.879,1.536,2.71,'#f0cf94',(o,a,r,l)=>{
        for(const y of [.119,2.539]){
          l('#d6a45e',.039,[-.771,y],[.771,y])
          r('#fff3cb',-.574,y-.043,1.148,.08)
        }
        l('#eac386',.012,[-.739,.128],[-.739,2.56])
        l('#e0b67257',.017,[-.593,.288],[-.36,.291],[-.214,.339])
        o('#f7d896',.273,1.941,.071,.141,.683)
      })
      m.rotation.x=-pi/2
      flap.position.x=j*1.518
    }
  })
  road.position.set(-d%1.518,floor-.001,0)
}
function tracks(s){
  const {page,t,at,until,beat,sc}=s
  if(!s.motorway)littleTrain(s)
  const pals=page===7
  const odometer=(t-sc.tIn)*1.131+glide(t,at(2),sc.tOut,0,14.086)
  if(!s.motorway)ribbonRoad(s,odometer)
  const lead=glide(t,sc.tIn-.371,until(1),-3.472,-.758)
  const fly=glide(t,at(2),until(4),0,1.034)
  const out=glide(t,at(5)+1.327,sc.tOut+.195,0,3.418)
  const crank=lead+fly+out
  if(pals){
    const calls=[at(4)-1.61,at(3)-4.183,at(3)-3.217,at(3)-2.226]
    const echo=[at(4)+.14,at(3)+.268,at(3)+2.486,at(3)+4.477]
    for(const [i,ch] of ['b','c','d','e'].entries()){
      const pitch=t*1.037-i*1.783
      const x=crank+[3.598,1.394,-1.092,-3.823][i]+.113*cos(pitch)
      const k=.861
      const o=drive(s,ch,x,.748+.228*cos(i*pi),k,odometer+x,-.043)
      o.spring=.018*sin(5.633*x+odometer*5.77)
      o.alert=pulse(t,calls[i],calls[i]+1.741,.773)+pulse(t,echo[i],echo[i]+1.014,.239)
      o.look=.173+.746*sin(pitch)
      o.joy=beat(2,.189+i*.125,.413+i*.125)+beat(5,.36,.87)
      pop(o,t,calls[i]-.116,.156)
      pop(o,t,echo[i],.151)
      if(i>0)pop(o,t,at(5)+.345*i,.128)
    }
  }else{
    const k=.841
    const x=4.764+crank
    const truck=drive(s,'f',x,.551,k,odometer+x)
    const red=drive(s,'b',x-k*2.621,.551,k,odometer+x)
    truck.alert=beat(3,.167,.676)
    truck.pitch=.026*cos(4.572*t)*beat(3,.084,.913)
    truck.spring=.018*sin(4.287*odometer)
    red.joy=beat(2,.191,.83)+beat(4,.234,.871)
    red.nod=-.151*beat(3,.116,.554)
    red.frontArc=0
    if(!s.motorway)link(s,truck,red,1,1)
    else{
      const clear=ease(t,s.release,s.release+.884)
      if(clear<1)link(s,truck,red,1-clear,1-clear)
    }
    for(const [i,ch] of ['c','d','e'].entries()){
      const dx=[-4.971,-7.694,-10.503][i]*k
      const a=x+dx+.046*cos(2.109*t-i*1.354)
      const o=drive(s,ch,a,.551,k,a+odometer)
      o.spring=.02*sin(a*3.117+3.541*odometer)
      const call=at(5)+i*.419-1.134
      o.alert=pulse(t,call,call+1.417,.514)
      pop(o,t,at(4)+1.61+i*.373,.139)
      pop(o,t,call,.155)
    }
  }
}
function link(s,truck,red,lower,raise){
  truck.lower=lower-.36*raise
  red.lift=.216*raise
  const anchor=s.use('the silver hook and six links',g=>{
    const links=[]
    for(let j=0;j<6;j++){
      const m=group(g)
      // Actual eyes in the chain, rather than an opaque line of dots.
      const ring=cut(m,oval(0,0,.054,.086,20),'#979593',null,0,0,0,{holes:[oval(0,0,.026,.055,20)],thickness:.024})
      ring.rotation.y=j%2?.997:-.228
      links.push(m)
    }
    const hook=group(g)
    const outline=soft([[-.021,.22],[.067,.193],[.063,.027],[.119,-.018],[.136,-.094],
      [.032,-.184],[-.114,-.119],[-.139,.065],[-.082,.061],[-.04,-.046],[.021,-.054],[-.029,.015]],1)
    patch(hook,0,.037,0,outline,'#6d6970')
    patch(hook,0,.04,.025,outline,'#babbb6',(o,a,r,l)=>l(ivory,.022,[.037,.169],[.016,.051],[.084,-.01]))
    return {links,hook}
  })
  s.after(()=>attach(anchor,truck,red,lower,s.t,s.unit))
}
// Re-evaluate the chain from the two live axles on the slope as well
// as on the level road. A cached hook transform would miss the hole.
play.cross=(m,cast,t)=>{
  if(m.name==='the silver hook and six links'&&cast.has('f')&&cast.has('b'))attach(m,cast.get('f'),cast.get('b'),1,t)
}
function attach(anchor,truck,red,lower,time,unit=1){
    const a=truck.obj.spindle.getWorldPosition(V())
    const locked=red.obj.axleHole.getWorldPosition(V())
    const hanging=a.clone().add(V(.091*sin(time*5.616),-.553,.021).multiplyScalar(unit))
    const at=hanging.lerp(locked,lower)
    const {links,hook}=anchor.userData.parts
    place(hook,at,.856*unit)
    const dest=at.clone().add(V(.018,.173,.009).multiplyScalar(unit))
    const d=dest.distanceTo(a),n=6
    const angle=Math.atan2(dest.x-a.x,a.y-dest.y)
    links.forEach((m,i)=>{
      m.visible=i<n
      if(!m.visible)return
      const u=(i+.503)/n
      m.position.copy(a).lerp(dest,u)
      m.rotation.z=angle
      m.scale.set(1.073*unit,1.058*d/(.097*n),unit)
    })

}
function ramp(s){
  const g=s.use('mechanic ramp',g=>{
    const face=[[-7.718,0],[7.716,0],[7.716,1.233],[-7.718,.097]]
    patch(g,0,0,1.548,face,'#9b7969',(o,a,r,l)=>{
      for(let j=0;j<56;j++){
        const x=-7.046+j*.277
        const y=.591+.074*x
        l(j%2?'#785547':'#d8a364',.045,[x-.046,y-.059],[x+.046,y-.185])
      }
      for(let j=0;j<11;j++){
        const x=j*1.587-7.235
        o('#654938',x,.395+.074*x,.067)
        o('#e2ba72',x,.404+.074*x,.038)
      }
    })
    const a=group(g)
    a.rotation.z=.0735
    const top=board(a,0,0,1.543,15.46,1.958,'#ac9c8a',(o,a,r,l)=>{
      for(const x of sides)r('#ffd766',-7.76,.948+.867*x,15.52,.09)
      for(let i=-8;i<=8;i++)l('#887c73',.034,[i*.837,.1],[i*.837,1.823])
    })
    top.rotation.x=-pi/2
  })
  g.position.y=.059
  g.children[1].position.y=.666
  const stack=s.use('two spare wheels and a wrench',g=>{
    const fold=folds(s.H)
    for(let j=0;j<2;j++){
      const a=group(g,0,j*.314,0)
      fold(a,0,0,0,rubber,[[0,.418],[.044,.456],[.266,.451],[.311,.401]])
      disk(a,0,.322,0,.212,.211,gold).rotation.x=-pi/2
      for(let j=0;j<12;j++){
        const h=group(a)
        h.rotation.y=j*pi/6
        trim(h,0,.132,.464,.046,.218,'#3a3446')
      }
    }
    const tool=group(g,.493,.064,.287)
    tool.rotation.z=.35
    trim(tool,0,.31,0,.102,.62,'#b3b8b5')
    patch(tool,0,.728,0,soft([[-.101,-.111],[-.158,.032],[-.064,.169],[-.051,.04],[.039,.021],[.052,.197],[.169,.037],[.104,-.136]],1),'#e0dacf')
    disk(tool,0,0,0,.091,.091,'#b5b5ad',o=>o(rubber,0,0,.053))
  })
  inFrame(stack,5.118,floor,1.996,.786)
}
function garage(s){
  const {t,at,until,sc,beat,over}=s
  if(!s.motorway)ramp(s)
  const tilt=.0735,base=.752
  const k=.835,stop=at(2)+3.69
  const xStop=1.897
  const x=glide(t,sc.tIn-.438,stop,xStop-5.637,xStop)
  const wobble=fraction(t,stop-.139,stop+.947)
  const effort=at(10)-.297
  const lift= ease(t,effort,effort+1.741)
  const lower=ease(t,at(9)+1.326,at(9)+3.786)
  const pull=glide(t,effort+1.047,effort+2.317,0,.522)+glide(t,effort+2.623,sc.tOut+.126,0,4.21)
  const jig=.099*arc(wobble)*cos(14.628*wobble)
  const toy=(ch,d,z)=>{
    const o=drive(s,ch,d*cos(tilt),z,k,d,0,base+sin(tilt)*d)
    o.slope=tilt
    return o
  }
  const car=toy('b',x+pull+jig,.536)
  const tired=pulse(t,stop+.308,effort+1.166,.699)
  car.sad=tired
  car.pitch=-.111*arc(wobble)-.028*tired
  car.nod=.277*beat(4,.197,.866)+.302*beat(5,.178,.661)
  car.spring=.03*tired*sin(7.114*t)-.021*beat(5,.282,.912)
  car.joy=beat(11,.086,.827)
  car.frontArc=x+jig
  const breath=beat(3,.011,.268)+beat(3,.534,.722)+beat(5,.107,.794)
  if(breath)steam(s,'phew',V(x+.613,s.motorway?floor+1.16:1.362,.873),breath,.794,.915,milk,4)
  for(const [i,ch] of ['c','d','e'].entries()){
    const q=t-.182*(i+1)
    const w=glide(q,sc.tIn-.438,stop,xStop-5.637,xStop)
    const o=toy(ch,w+pull-k*[2.336,5.089,7.949][i],.536)
    o.nod=-.323*beat(3,.226,.762)
    o.alert=beat(6,.408+i*.101,.567+i*.101)
    o.joy=beat(11,.454,.887)
    o.spring=.026*sin(t*7+i)*beat(10,.178,.83)
  }
  const truckX=xStop+2.621*k
  const d=glide(t,at(6)-.353,at(8)+2.886,7.947,truckX)+pull
  const truck=toy('f',d,.536)
  truck.alert=pulse(t,at(6),at(8)+.269)+beat(10,.15,.68)
  truck.look=-1+2*over(10,0,.439)
  truck.joy=beat(7,.094,.714)
  truck.nod=.151*sin(t*4.182)*beat(10,.123,.641)
  truck.spring=.035*beat(6,.157,.87)*sin(15.412*t)*cos(5.942*t)
  link(s,truck,car,lower,lift)
  const click=at(9)+3.81
  const snap=clamp((t-click)/.643)
  if(snap>0&&snap<1)s.after(()=>shines(s,'caught',car.obj.axleHole.getWorldPosition(V()),arc(snap),.534))
}



function sandpit(s){
  const pail=s.use('bucket and spade',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,blue,[[0,.219],[.489,.318]])
    fold(g,0,0,0,'#6dadcc',[[.47,.346],[.554,.342]])
    disk(g,0,.563,0,.306,.298,navy).rotation.x=-pi/2
    const pts=[]
    for(let j=0;j<=16;j++)pts.push([.311*cos(j*pi/16),.468-.269*sin(j*pi/16)])
    patch(g,0,0,.346,[...pts,...pts.map(([x,y])=>[x*.886,y+.031]).reverse()],gold)
    const m=group(g,.487,0,0)
    trim(m,0,.418,0,.067,.814,gold)
    patch(m,0,0,.036,soft([[-.157,.261],[.143,.261],[.154,-.013],[-.143,-.013]],1),sun)
    cut(m,soft(rect(.254,.184),1),sun,null,0,.774,0,{holes:[rect(.168,.083,0,.061)]})
    m.rotation.z=.277
    for(let j=0;j<6;j++)disk(g,.086*j,.007,.393+.016*sin(j),.131,.071+.042*cos(j*2.811),'#ecc77f')
  })
  inFrame(pail,-3.074,floor,s.motorway?-1.047:1.273,s.motorway?.704:.965)
  for(let j=0;j<3;j++){
    const c=[milk,sun,pink][j]
    flower(s,'slide posy '+j,V(3.081+.234*j,floor,1.269+.136*sin(j)),.464+.15*sin(j*2.6),'daisy',c,1,1)
  }
}
function meet(s){
  const {t,at,until,span,beat,over,sc}=s
  if(!s.motorway)sandpit(s)
  const stack=at(4)+1.211,reach=stack-.87,hold=stack+1.299
  const latch=ease(t,stack,hold)
  const upright=ease(t,hold,hold+1.324)
  const crouch=ease(t,reach-.621,stack+.132)-upright
  const recognize=ease(t,at(1)+1.454,at(1)+2.558)
  const home=at(6)-.503
  const kid=s.actor('a',1.462,.024,-.429)
  const walk=ease(t,at(3)+1.055,reach-.438)
  go(kid,.221,.014,walk,-.072)
  const leave=ease(t,home,sc.tOut+.091)
  if(leave>0)go(kid,3.424,.014,leave,1.268)
  kid.look=-1+1.121*walk+.647*ease(t,home-.628,home+.512)
  kid.sad=.696*(1-recognize)
  kid.surprise=beat(1,.631,.943)
  kid.yaw-=.376*beat(2,.073,.687)
  kid.lean+=.934*crouch+.036*recognize
  kid.down+=.251*crouch
  kid.nod+=.198+.233*recognize-.513*crouch-.516*upright+.217*beat(5,.289,.734)
  kid.tilt+=.101*beat(2,.246,.676)+.149*sin(t*1.933)*beat(5)
  kid.joy=beat(2,.294,.997)+beat(3,.192,.71)+beat(4,.39,1.02)+beat(5,.219,.875)+beat(6,.006,.822)
  kid.shut=beat(4,.627,.773)
  const greet=beat(2,.091,.911,.601)
  both(kid,.561,1.292,.226,greet,'open')
  arm(kid,-1,.542,.854,.328,beat(3,.066,.514),'point')
  jump(kid,fraction(t,at(2)+.266,at(2)+1.197),.203)
  for(const d of sides){
    const u=ease(t,reach-.441,stack+.064)
    const near=ease(t,stack,hold-.052)
    arm(kid,d,s.motorway?mix(.496,.458,near):mix(.424,.371,near)-.058*upright,.812+.162*upright,.384+.084*upright,u,'open')
  }
  jump(kid,fraction(t,at(4)+4.008,at(4)+4.866),.31)
  jump(kid,fraction(t,at(4)+4.953,at(4)+5.956),.264)
  const approach=glide(t,sc.tIn-.54,until(1),-4.541,-1.143)
  const lineup=glide(t,until(2)-.171,reach+.321,0,1.313)
  kid.wrist=[1.707*latch,-1.707*latch]
  const scale=s.motorway?.267:.171
  const toys=[]
  const order=['e','d','c','b','f']
  const station=[-1.101,-.546,.014,.52,1.025]
  for(const [i,ch] of order.entries()){
    const x=approach+station[i]+lineup
    const o=drive(s,ch,x,.813,scale,x,-.093)
    const call=[.503,.244,.017,0,.761][i]
    const tick=i===3?at(2)+.017:span(3,call)
    o.joy=pulse(t,tick+.241,tick+.554,.177)+beat(5,.11+.13*i,.219+.133*i)
    o.alert=beat(5,.096+.133*i,.154+.137*i,.227)
    pop(o,t,tick,.164)
    toys.push(o)
  }
  if(s.spread?.carry&&kid.obj.root.userData.edition==='kay'){
    s.spread.carry(s,kid,toys,stack,hold)
    const rush=clamp((t-at(4)-4.216)/1.48)
    if(rush>0&&rush<1)for(const d of sides)sprinkle(s,'meeting '+d,kid.x+d*.814,1.221,.053,rush,sun,8,1.387,.646)
    const call=beat(5,.157,.664,.474)
    if(call)s.after(()=>shines(s,'horns',toys[3].obj.root.localToWorld(V(0,.492,.533)),call,.807))
    return
  }
  if(t<stack-.092)return
  s.after(()=>{
    // Centre the little pyramid on both hands every time the player
    // samples, even while the knees are compressed and on the way home.
    const a=wrist(kid,-1),b=wrist(kid,1),middle=a.clone().lerp(b,.5)
    const right=b.clone().sub(a).normalize()
    const front=V(-right.z,0,right.x).normalize()
    const yaw=Math.atan2(front.x,front.z)
    const offsets=s.motorway?
      [[-.576,-.132,.064],[-.338,.158,.016],[.302,.158,.006],[0,-.116,.082],[.573,-.132,.059]]:
      [[.229,.071,-.114],[-.219,.084,-.106],[-.353,-.103,-.109],[0,-.061,-.046],[.367,-.103,-.104]]
    for(const [i,o] of toys.entries()){
      const u=ease(t,stack-.092+.081*[0,1,3,2,4][i],hold-.242+.039*[0,1,3,2,4][i])
      const [x,y,z]=offsets[i]
      const pos=middle.clone().addScaledVector(right,x).addScaledVector(front,z)
      pos.y+=y+.021*arc(latch)
      const begin=V(o.x,o.y,o.z)
      begin.lerp(pos,u);begin.y+=arc(u)*(.119+(i<2?.119:0))
      o.slope=[-.134,.092,-.152,-.037,.126][i]*u
      if(!s.motorway)o.drive=mix(o.drive,[1.63,1.321,1.144,1.443,1.974][i],u)
      putCar(o,begin,mix(o.yaw,yaw+[.137,.137,-.072,-.021,-.197][i],u))
    }
    const jumpForJoy=at(4)+4.216
    const rush=clamp((t-jumpForJoy)/1.48)
    if(rush>0&&rush<1)for(const d of sides)sprinkle(s,'meeting '+d,kid.x+d*.814,1.221,.053,rush,sun,8,1.387,.646)
    const call=beat(5,.157,.664,.474)
    if(call)shines(s,'horns',middle.clone().add(V(0,-.154,.171)),call,.802)
  })
}

function bed(s){
  const {t,at,beat,over}=s
  const key=at(5)-.596
  // Park in the recess of rc_bed_wide. The lining covers the printed
  // toys. Keep the frame, sill, moon and curtain in their original places.
  s.use('inside the bedside garage',g=>{
    const z=-1.743
    const contour=[[.539,.451],[.968,.474],[.966,.768],[.541,.749]].map(([u,v])=>{
      const p=s.sight(u,v,z)
      return [p.x,p.y]
    })
    patch(g,0,0,z,contour,'#542d21')
    const face=[V(.341,.153,.388),V(3.764,.153,.388),V(4.527,.153,-1.623),V(.391,.153,-1.623)]
    const shelf=patch(g,0,.149,0,face.map(({x,z})=>[x,-z]),'#76432e')
    shelf.rotation.x=-pi/2
  })
  for(const [i,ch] of ['f','c','d','e'].entries()){
    const k=[.601,.608,.541,.558][i]
    const start=at(1)+.563*i
    const u=ease(t,start-.052,start+1.657)
    const x=[.856,1.624,2.411,3.224][i]
    const z=[-.223,-.207,-.271,-.191][i]
    const on=1-ease(t,key+.65*i,key+.65*i+.396)
    const roll=.689*(1-u)
    const o=drive(s,ch,x-.122*(1-u),z+roll,k,roll,-1.487-i*.039+.12*(1-u),.171)
    o.shut=1-on
    o.park=true;o.light=on>.516;o.sleep=1-on
    o.spring=.033*sin(pi*4*u)*arc(u)+.006*cos(t*2+i)
    o.nod=.104*beat(i%2?3:4)
    s.after(()=>{
      const shade=s.use('under the parked tyres '+i,g=>{
        const m=disk(g,0,0,0,.38,.499,'#1c1323')
        for(const mat of m.material){mat.depthWrite=false;mat.transparent=true;mat.opacity=.766}
        m.rotation.x=-pi/2
      })
      inFrame(shade,x-.122*(1-u),.155,z+roll+.068,1)
      if(on<=0)return
      const g=s.use('warm puddle in bay '+i,g=>{
        for(const d of sides){
          const m=new T.Mesh(new T.PlaneGeometry(.441,.438),new T.ShaderMaterial({
            uniforms:{lit:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
            vertexShader:'varying vec2 xy;void main(){xy=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
            fragmentShader:'varying vec2 xy;uniform float lit;void main(){float f=clamp(1.-dot(xy,xy),0.,1.);gl_FragColor=vec4(1.,.49,.122,lit*f*f);}'
          }))
          g.add(m)
          m.rotation.x=-pi/2
        }
      })
      g.children.forEach((m,j)=>{
        m.position.copy(o.obj.body.localToWorld(V(o.obj.b+.043,-.003,sides[j]*.205)))
        m.material.uniforms.lit.value=.598*on
      })
    })
  }
  const breaths=sin(t*1.972+3.801)
  const lamps=1-ease(t,key+2.61,key+3.011)
  if(lamps>0){
    const g=s.use('the last little lamp in his hand',g=>{
      const m=disk(g,0,0,0,.044,.044,'#fee17d')
      for(const mat of m.material)if(mat.emissive){mat.emissive.set('#ffc469');mat.emissiveIntensity=1.321}
    })
    place(g,s.sight(.273,.463-.003*breaths,.116),lamps*(.914+.111*sin(3.11*t)))
  }
  const tuck=over(2,.162,.826)
  const sleep=over(6,.114,.761)
  const star=s.use('two little brass stars',g=>{
    for(const d of sides)patch(g,0,0,0,petal(5,0,0,.151,.167,.211),gold)
  })
  star.children.forEach((m,i)=>{
    m.position.copy(s.sight(i?.164:.116,i?.131:.088,.128))
    m.rotation.z=.27*sin(2*t+i)
    m.scale.setScalar((i?.487:.763)*(.86+.143*sin(t*3.14+i))*(1-.912*sleep))
  })
  const hand=beat(2,.137,.745)
  if(hand)shines(s,'his last toy',s.sight(.312,.441,.153),hand,.481)
  dim(s,.075+.081*tuck+.14*sleep,'#0d1240')
}



// Reuse the working hinges, wrist constraints and prop animations on the open road.
export {blackboard,playthings,held,putCar,drive,glide,pop,shines,yardSet,blockArch,
  castle,crayonVillage,plushVillage,clinicDoor,littleTrain,link,sandpit,flags,goldWings}

// This reading comes with its own calls. Keep those recordings in place.
// A few generic effect cues in the old edition all fired on a line break.
play.score=D=>{
  const line=(page,n)=>D.timeline.scenes[page-1].lines[n-1].t0
  const select=name=>D.plan.filter(p=>p.bus==='SFX'&&p.key.endsWith('/'+name+'.mp3')).sort((a,b)=>a.t-b.t)
  const move=(name,i,t)=>{const p=select(name)[i];if(p)p.t=t}
  move('whistle_down',0,line(2,5)+2.235)
  move('paper_down',0,line(2,5)+2.697)
  select('water_pour_1').forEach((p,i)=>{
    p.t=line(5,5)+.67+i*1.291
    p.dur=Math.min(p.dur,1.486);p.gain=Math.min(.314,p.gain)
  })
  move('whistle_down',1,line(8,2)+3.104)
  move('thud',0,line(8,2)+3.689)
  move('latch_click',0,line(8,9)+3.783)
  move('tada',0,line(10,4)+4.187)
  move('paper_up',1,line(10,4)+2.311)
}
