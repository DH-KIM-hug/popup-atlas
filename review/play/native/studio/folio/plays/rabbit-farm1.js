import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales29'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales29'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales29'


const milk='#fff7e5',tape='#d52632',berry='#a91630',primrose='#ffdc48',silver='#cec5b9'
const off=(s,n,k=0)=>s.at(n)+k
const knocks=[.103,2.039,3.917,5.791]
const take=(s,n,k,d)=>clamp((s.t-s.at(n)-k)/d)
const glide=(t,a,b,r=.138)=>{
  const u=clamp((t-a)/(b-a))
  return u<r?u*u/(2*r*(1-r)):u>1-r?1-(1-u)**2/(2*r*(1-r)):(u-.5*r)/(1-r)
}
function runner(s,x,z=.251,yaw=1.223,y=floor){return s.actor('a',x,z,yaw,y)}
function slow(s,x,z=.546,yaw=1.077,y=floor){return s.actor('b',x,z,yaw,y)}
function hoof(s,o,p,k,n,h){
  // Land with both hind paws, then swing from the haunches into a long leap.
  const u=k===1?1:(k*n)%1,stretch=arc(clamp((u-.128)/.744))
  const weight=u<.128?sin(pi*u/.128):u>.872?sin(pi*(1-u)/.128):0
  const v=(k===1?n:Math.floor(k*n)+clamp((u-.128)/.744))/n
  o.x=mix(o.x,p.x,v)
  o.z=mix(o.z,p.z,v)
  o.y=mix(o.y,p.y,v)+stretch*h
  o.bound=.953*stretch
  o.crouch=weight
  o.lean+=.38*arc(k)+.08*stretch
  o.nod+=-.106*sin(u*2*pi)*stretch
  o.ears=-.61*stretch
}
function listen(a,w,d){
  a.tilt+=.191*w*d
  a.ears=w
  a.nod-=.071*w
}
function giggle(o,u){
  const w=arc(u),bob=sin(6*pi*u)*w
  o.tilt+=w*.103
  o.lean+=.183*w+.105*bob
  o.nod+=.059*bob
  o.joy=Math.max(o.joy,w);o.gasp=w*.61+.208*bob
  arm(o,1,.139,1.219,.402,w)
  arm(o,-1,.343,.598,.209,w)
}
function hello(o,d,u){
  const w=arc(u),r=sin(pi*5*u)
  arm(o,d,.535+.121*r,1.19-.11*r,.181,w)
  o.joy=w;o.tilt+=d*.064*r*w
}
function wing(s,ch,x,y,z,yaw,scale=.724){
  const o=s.actor(ch,x,z,yaw,y)
  o.scale=scale;o.fly=1
  return o
}
function rays(s,key,p,k,c=primrose){
  const g=s.use(key,g=>{
    for(let i=-1;i<=1;i++)patch(g,.224*i,.004-.091*i*i,0,[[-.02,0],[-.071,.302],[.069,.311],[.026,0]],c).rotation.z=-i*.589
  })
  return inFrame(g,p.x,p.y,p.z,k)
}
function sunshine(s,x,y,z,k,smile,close=0){
  const g=s.use('morning sun',g=>{
    const rim=group(g)
    for(let j=0;j<10;j++){
      const a=pi*j/5
      trim(rim,.482*sin(a),.482*cos(a),0,.079,.181,'#ffbe27',-a)
    }
    disk(g,0,0,.014,.371,.368,primrose)
    const eyes=[]
    for(const d of sides){
      const m=disk(g,.131*d,.014,.051,.028,.046,ink)
      const shut=trim(g,.131*d,.021,.068,.076,.026,ink,.296*d)
      disk(g,.201*d,-.068,.049,.053,.043,'#ff9863')
      eyes.push({m,shut})
    }
    const mouth=disk(g,0,-.083,.05,.079,.052,'#ab3228',o=>o('#ff9297',0,-.029,.053,.022))
    return {rim,mouth,eyes}
  })
  const {rim,mouth,eyes}=g.userData.parts
  rim.rotation.z=s.now*.234
  mouth.scale.y=.153+.874*smile
  for(const {m,shut} of eyes){m.visible=close<.5;shut.visible=!m.visible}
  return inFrame(g,x,y,z,k,.096*sin(2*s.now))
}
function morning(s){
  const t=s.t,poster=s.poster
  const rise=poster?1:s.fit(1,2)
  const v=s.sight(.608,.109,-2.06)
  const day=sunshine(s,v.x,v.y,v.z,.817+.018*rise,s.beat(2,.04,.68),s.beat(2,.39,.45,.08))
  day.userData.parts.rim.visible=false
  for(let j=0;j<2;j++){
    const u=glide(t,off(s,1,.021+j*.734),off(s,3,2.637+j*.838))
    const o=wing(s,'lm'[j],mix(-3.414-.734*j,4.251-.864*j,u),2.739+.276*cos(8*u+j)+.207*j,-1.058,1.145,.432)
    o.fly=ease(u,0,.134)*(1-ease(u,.847,1))
    o.gape=.37*s.beat(2,.44,.96)*(.567+.433*sin(t*9+j))
    if(!j)music(s,'chirp',V(o.x+.081,o.y+.591,o.z),s.beat(2,.42,.94),3,inks.blue)
  }
  const u=poster?1:glide(t,off(s,1,-1.273),s.until(3),.164)
  const b=slow(s,-4.483,-.387,1.37)
  go(b,-1.39,.636,u,.788)
  b.neck=.393*s.beat(3,.407,.897,.61)+.163*s.beat(4,.064,.73)
  b.focus=-.572*s.beat(4,.01,.758)+.156*s.step(5,.56,-.525)
  b.salute=s.beat(4,.146,.536)
  b.joy=s.beat(4,.161,.703)
  b.nod+=.12*arc(s.over(4,.72,1))
  if(t<off(s,5,-.643)&&!poster)return
  const q=poster?1:take(s,5,-.566,3.314)
  const a=runner(s,5.396,.435,-1.461)
  hoof(s,a,V(1.434,floor,.48),q,3,.473)
  a.yaw+=.667*ease(q,.79,1)+.556*s.beat(6,.04,.867)
  a.joy=poster?.737:a.joy
  hello(a,1,s.over(6,0,.953))
  jump(a,take(s,6,2.495,.645),.284)
  if(poster)a.joy=.757
}
function challenge(s){
  const v=s.sight(.608,.109,-2.06)
  sunshine(s,v.x,v.y,v.z,.835,.381+.183*sin(3*s.now)).userData.parts.rim.visible=false
  const u=s.over(1,.179,.827)
  const a=runner(s,1.434,.48,-.806)
  go(a,1.209,.606,u,-.992)
  const b=slow(s,-1.39,.636,.851)
  a.lean+=s.beat(1,.348,.89)*.093
  b.nod-=.153*s.beat(1,.201,.823)
  const bend=s.beat(2,.112,.526,.454)
  a.lean+=.51*bend;a.tilt-=.174*bend;a.nod+=.281*bend
  b.nod+=.427*s.beat(2,.284,.686)
  giggle(a,s.over(2,.527,1))
  const dare=s.beat(3,.193,.84,.41)
  arm(a,-1,.288,1.093,.443,dare)
  arm(a,1,.326,.668,.156,dare)
  a.nod+=.149*arc(s.over(3,.212,.609))
  listen(a,s.beat(3,.746,.974),1)
  b.joy=s.beat(4,.293,.864)
  b.neck=.219*arc(s.over(4,.263,.896))
  b.nod+=.216*arc(s.over(4,.675,.981))
  const promise=s.beat(5,.074,.96)
  b.focus-=.365*promise;b.neck+=.141*promise
  b.nod-=.094*promise
  b.nod+=.174*arc(s.over(5,.507,.859))
  go(b,-.933,1.109,s.over(6,.044,.917),.899)
  const listenFor=s.beat(6,.376,.876)
  a.focus+=.133*listenFor;a.nod+=.235*listenFor
  const call=s.beat(7,.028,.834)
  a.yaw+=.766*call
  arm(a,1,.284,1.297,.336,call)
  hello(a,-1,s.over(7))
  jump(a,take(s,7,2.518,.716),.364)
  s.after(()=>rays(s,'call to friends',head(a,.01,.882,0),call*.759))
}
function letter(s,key,p,k,a){
  const g=s.use('invitation '+key,g=>{
    trim(g,0,0,0,.634,.378,milk)
    patch(g,0,0,.024,[[-.314,.185],[.314,.185],[0,-.066]],berry)
    disk(g,0,-.041,.041,.05,.051,tape)
  })
  inFrame(g,p.x,p.y,p.z,k,a)
}
function cottage(s,i,p,u){
  const g=s.use('little cottage '+i,g=>{
    const door=[[-.286,0],[-.286,.481],...Array.from({length:11},(_,i)=>[-.286*cos(pi*i/10),.467+.244*sin(pi*i/10)]),[.286,0]]
    patch(g,0,0,0,door,'#512e24')
    const hinge=group(g,-.279,0,.021)
    patch(hinge,.279,0,0,door,'#af6537',(o,m,r,l)=>{
      for(let j=-2;j<=2;j++)l('#703527',.015,[j*.098,.001],[j*.098,.667-.036*j*j])
    })
    disk(hinge,.456,.274,.045,.041,.041,gold)
    trim(g,0,-.024,.029,.674,.057,'#ac854a')
    return {hinge}
  })
  inFrame(g,p.x,p.y,p.z)
  g.userData.parts.hinge.rotation.y=-1.903*u
}
function shout(o,u,offset=0){
  o.gape=(.603+.39*sin(17*u+offset))*arc(u)
  o.joy=arc(u)
}
function cheer(o,w,t=0,offset=0){
  for(const d of sides)arm(o,d,.563+.051*sin(7.83*t+d+offset),1.24+.057*d*cos(t*7.816+offset),.223,w)
  o.tilt+=.088*sin(6*t+offset)*w
  o.joy=Math.max(o.joy,w)
  o.gape=Math.max(o.gape||0,(.546+.312*sin(11*t+offset))*w)
}
const boxSeat=[-3.707,-2.923,-2.145,-1.369,1.377,2.257,3.239,4.036]
const crew='efghijdc'
function stands(s){
  for(let j=0;j<8;j++){
    const x=boxSeat[j]
    const walk=glide(s.t,s.at(6)-.239+.096*j,s.at(6)+1.336+.162*j)
    const t=s.t-s.at(7)-.137*j
    const lift=pulse(s.t,off(s,7,.091*j),off(s,9,.147*j),.373)
    const seat=ease(walk,.871,1)*(1-lift)
    if(j===7){
      const owl=wing(s,'c',mix(-.384,x,walk),.831+1.367*(1-walk)+.469*lift,-1.249,-.63,.776)
      owl.fly=1-walk+lift*walk;owl.gape=lift*.548
      continue
    }
    const o=s.actor(crew[j],.99*x+1.1*Math.sign(x),.657,-.317*Math.sign(x))
    go(o,x,-1.234,walk,-.156*Math.sign(x))
    o.scale=.871
    o.seat=seat
    o.y+=.723*ease(walk,.612,1)
    o.nod+=.217*s.beat(9,.641,.966)
    cheer(o,lift,s.t,j)
    if(t>0)jump(o,clamp(t/.612),.317)
  }
}
function post(s){
  if(s.t>=s.at(6)-.18){stands(s);return}
  const t=s.t,doors=[.216,.401,.59,.786].map((u,i)=>s.sight(u,.604+(i===3?.008:0),-1.766))
  const taps=knocks.map(v=>off(s,3,v))
  const guests='efgjhid'
  const x0=doors.map(p=>p.x)
  const beats=taps.concat([off(s,4,.032),off(s,4,1.203),off(s,4,2.366)])
  const first=glide(t,s.at(1)-1.316,s.until(1))
  const carry=glide(t,off(s,2,-.52),taps[0]-.384)
  let x=mix(-4.763,2.724,first)
  x=mix(x,x0[0]-.64,carry)
  let y=mix(2.673+.398*sin(first*9),1.746,carry)
  let z=mix(-1.209,.287,carry)
  let face=mix(1.156,-1.138,ease(first,.849,1))
  face=mix(face,1.264,ease(carry,.703,1))
  const slot=j=>j<4?j:[3,2,1][j-4]
  for(let i=1;i<7;i++){
    const u=ease(t,beats[i-1]+.394,beats[i]-.179)
    x=mix(x,x0[slot(i)]+(i<4?-.639:.64),u)
    y=mix(y,i<4?1.746:1.219,u)+.463*arc(u)
    face=mix(face,i<4?1.266:-1.149,u)
    z=mix(z,i<4?.287:.55,u)
  }
  const parade=s.over(5,.061,1)
  const tap=beats.reduce((w,b)=>w+arc(clamp((t-b+.176)/.413)),0)
  x+=tap*.163*Math.sign(face)
  const owl=wing(s,'c',mix(x,4.536,parade),y+.127*sin(t*5.321)+1.337*parade-.148*tap,z,mix(face,1.178,ease(parade,0,.268)),.828)
  owl.nod=.384*tap+.242*s.beat(2,.459,.822)
  owl.tilt+=.209*sin(3*t)*carry
  for(let i=0;i<4;i++){
    const dt=t-beats[i]
    const w=pulse(t,beats[i]-.025,beats[i]+.073,.487)
    if(!w)continue
    owl.yaw=1.09
    owl.nod+=.349*w
    owl.fly-=.566*w
    s.after(()=>{
      const target=doors[i].clone().add(V(.167,.347,.164+.067*Math.abs(sin(23*dt))))
      const shift=target.sub(owl.obj.tip.getWorldPosition(V()))
      owl.obj.root.position.addScaledVector(shift,w)
    })
  }
  s.after(()=>{
    const p=owl.obj.body.localToWorld(V(0,.003,.408))
    letter(s,'postbag',p,1.048*s.beat(2,.094,.945),-.139)
  })
  for(const [i,p] of doors.entries())cottage(s,i,p,ease(t,taps[i],taps[i]+.489))
  for(let j=0;j<7;j++){
    const time=beats[j],from=doors[slot(j)]
    if(t<time+.138)continue
    const come=ease(t,time+.14,time+(j<4?1.59:1.006))
    const x= [-3.654,-2.506,.148,2.52,3.617,1.367,-1.146][j]
    const z=j===0||j===2||j===4||j===6?1.236:.676
    const k=glide(t,off(s,5,.063*j),off(s,5,3.712+.122*j))
    const o=s.actor(guests[j],from.x,from.z+.138,.051)
    o.y=mix(from.y,floor,come)
    o.scale=mix(.273,.873,come)*ease(t,time+.11,time+.454)
    go(o,x,z,come,-.106*x)
    if(k>0)go(o,x+4.454,z-.983,k,1.135)
    shout(o,clamp((t-time)/1.478),j*.86)
    const w=ease(t,time+.26,time+.76)
    both(o,.186,.94,.416,w)
    o.nod+=.313*pulse(t,time+1.049,time+1.799,.241)
    s.after(()=>{
      const p=wrist(o).lerp(wrist(o,-1),.5)
      const delivery=ease(t,time+.151,time+.823)
      const at=owl.obj.body.localToWorld(V(.094,-.034,.342)).lerp(p,delivery)
      at.y+=.484*arc(delivery)
      letter(s,j,at,.814*(1-.43*k)*w,-.34*arc(delivery)+.123*sin(t*5+j))
    })
  }
}


function standsBack(s,boost,wave=0,side=false){
  for(let i=0;i<8;i++){
    const x=side&&s.site?boxSeat[i]:s.page===11?[-4.7,-3.924,-3.152,-2.398,1.568,2.363,3.177,4.4][i]:side?[-4.293,-3.718,-3.116,-2.517,1.59,2.238,2.941,3.659][i]:(i-3.5)*.996
    const seats=side&&s.site
    const z=seats?-1.234:side?-1.663+.116*Math.abs(x):-2.143
    const w=typeof boost==='function'?boost(i):boost
    if(i===7){
      const c=wing(s,'c',x,(seats?.831:.063)+.499*w,z,-.549,seats?.776:.704)
      c.fly=w;c.gape=.593*w
    }else{
      const o=s.actor(crew[i],x,z,-.074*x)
      if(seats)o.y+=.723
      o.scale=seats?.871:side?.659:.703
      o.lean+=.318*wave
      o.nod+=.071*wave
      o.seat=1-w
      const wait=s.now+i*.547
      if(s.page===4&&i===2){
        const laugh=take(s,4,2.462,3.186)
        o.lean+=.132*sin(7*pi*laugh)
        o.joy=arc(laugh);o.gape=.764*o.joy
        o.y+=.26*arc(laugh)
      }
      cheer(o,w,s.now,i*1.143)
      o.y+=.117*w*(.5+.5*cos(8.313*wait))
    }
  }
}
function drum(s,key,p,k,tilt=0){
  const g=s.use('parade drum '+key,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,red,[[-.251,.471],[.274,.471]])
    for(const d of sides){
      fold(g,0,.264*d,0,'#f8ca8d',[[-.052,.512],[.05,.512]])
      fold(g,0,.304*d,0,milk,[[-.013,.493],[.019,.493]])
    }
    for(let i=0;i<14;i++){
      const q=group(g,.467*sin(i*pi/7),0,.467*cos(i*pi/7))
      q.rotation.y=i*pi/7
      trim(q,0,0,0,.045,.496,milk,i%2?-.433:.433)
      disk(q,i%2?.104:-.104,.229,.043,.042,.042,wood)
    }
  })
  return inFrame(g,p.x,p.y,p.z,k,tilt)
}
function drummer(s,o,events,atRest){
  const hit=d=>events.reduce((x,t,i)=>Math.max(x,(d<0)===(i%2===0)?pulse(s.t,t-.016,t+.026,.204):0),0)
  const beat=Math.max(hit(-1),hit(1))
  o.nod+=.17*beat-.136*atRest
  o.tilt+=.068*(hit(1)-hit(-1))
  const P=V(o.x,o.y+.311+.104*arc(o.walk.d/(o.walk.total||1)),o.z+.617)
  const drumK=.961
  drum(s,o.ch,P,drumK)
  for(const d of sides){
    const a=hit(d)
    arm(o,d,.363,.982+.226*atRest-.148*a,.353+.046*a,1)
    s.after(()=>{
      const v=wrist(o,d)
      const end=P.clone().add(V(.213*d,.327*drumK+.069,.094*d))
      const up=v.clone().add(V(d*.193,.396+.116*atRest,.106))
      const tip=up.lerp(end,a)
      const heel=v.clone().lerp(tip,-.296)
      cord(s,'drumstick '+o.ch+d,heel,tip,.048,'#ad6233')
      const m=s.use('drum felt '+o.ch+d,g=>{
        const fold=folds(s.H)
        fold(g,0,0,0,gold,[[-.082,.046],[-.01,.084],[.048,.076],[.083,.052]])
      })
      m.position.copy(tip)
      rays(s,'tap drum '+d,tip.clone().add(V(.167*d,.041,0)),a*.787,milk)
    })
  }
}
function start(s){
  const t=s.t
  const goTime=off(s,8,.507)
  const ready=s.beat(7,.244,.911,.4)
  const up=ease(t,goTime,goTime+.419)
  standsBack(s,i=>up*ease(t,goTime+.086*i,goTime+.386+.086*i),ready,true)
  const line=s.use('chalk',g=>{
    board(g,0,0,0,.102,3.235,milk).rotation.x=-pi/2
    for(let i=0;i<16;i++)board(g,0,.005,-.201*i,.09,.118,tape).rotation.x=-pi/2
  })
  line.position.set(.629,floor+.012,1.802)
  const a=runner(s,-2.108,-.251,.519),b=slow(s,-.827,1.117,.864)
  const place=glide(t,s.at(1)-.884,s.until(1)-.063)
  go(b,-.542,1.191,place,.997)
  go(a,-1.744,-.178,place,.745)
  const exercise=s.over(2)
  for(const d of sides)arm(a,d,.638,.964+.247*d*sin(4*pi*exercise),.174,arc(exercise))
  a.tilt+=.213*arc(exercise)*sin(4*pi*exercise)
  a.crouch=.711*sin(pi*2*exercise)**2
  b.tilt+=.156*sin(pi*4*exercise);b.nod+=.228*arc(exercise)
  const prick=s.beat(3,.439,.956,.483)
  a.ears=prick*1.32
  a.nod-=.219*prick;a.joy=prick
  arm(a,-1,.442,1.232,.185,prick)
  arm(a,1,.172,1.239,.238,prick)
  const neck=s.over(4,.317,.874)
  b.neck=(.941*neck+.524*s.over(5,.413,.831))*(1-s.step(6,.734,-.283))
  b.nod-=.217*neck*(1-s.step(6,.845))
  b.focus-=.31*s.beat(5,.212,.931)
  b.joy=s.beat(5,.35,.887)
  const watch=pulse(t,s.until(4)+.352,s.until(5),.342)
  a.nod-=.513*watch;a.surprise=watch
  a.lean-=.213*watch
  s.after(()=>{
    rays(s,'prick',head(a,.071,1.233,0),.671*prick)
    rays(s,'reach',head(b,.021,.389,0),.682*arc(s.over(5)))
  })
  let referee
  if(t>=s.at(6)-.634){
    referee=s.actor('k',5.982,-.941,-1.372)
    go(referee,2.489,-1.261,glide(t,off(s,6,-.511),s.until(6)),-.235)
    drummer(s,referee,[s.at(8)+.031,goTime+.052],ready)
    referee.focus=-.274
    referee.joy=up
  }
  a.yaw+=.338*s.step(6)
  b.focus+=.627*s.beat(7,.011,.956)
  a.nod+=.192*ready;a.lean+=.206*ready
  b.down=.076*ready
  a.crouch+=.84*ready
  const gun=s.at(8)+.541
  if(t>gun){
    const u=clamp((t-gun)/(off(s,9,1.456)-gun))
    a.yaw=mix(a.yaw,1.551,ease(u,0,.141))
    const dash=glide(t,gun+.049,off(s,9,1.138),.211)
    hoof(s,a,V(5.723,floor,-.197),dash,6,.487+.234*u)
    a.lean+=.194*arc(u)
    b.yaw+=.353*ease(u,0,.592)
    b.extend=.104*up
    b.neck=.174*arc(u)
    go(b,1.366,1.114,glide(t,gun+.386,s.until(9)),1.176)
    b.nod+=.196*arc(s.over(9,.331,.857))
  }
}

const ledge=[[-1.67,0],[-1.422,.16],[-.821,.728],[-.546,.804],[.379,1.025],[.711,.981],[1.323,.363],[1.598,0]]
const incline=[[-5.8,0],[-3.806,0],[-2.711,.245],[-1.241,.709],[.051,1.281],[1.117,1.449],[2.021,1.469],[3.016,1.237],[4.741,.511],[5.674,0]]
function surface(profile,x){
  const j=profile.findIndex(([u])=>u>x)
  if(j<=0)return 0
  const [a,b]=profile[j-1],[c,d]=profile[j]
  return mix(b,d,(x-a)/(c-a))
}
// Parameterize the cut by seam length. A stance spans the same length
// of paper whether it lies horizontally or slopes up the boulder.
function pathAlong(points){
  const p=[[-8,0],...points,[8,0]].map(([x,y])=>({x,y}))
  let len=0
  for(const [i,q] of p.entries()){
    if(i)len+=Math.hypot(p[i-1].x-q.x,p[i-1].y-q.y)
    q.s=len
  }
  const sample=(prop,u)=>{
    const i=Math.max(1,p.findIndex(q=>q[prop]>=u))
    const a=p[i-1],b=p[i],v=(u-a[prop])/(b[prop]-a[prop])
    return {x:mix(a.x,b.x,v),y:mix(a.y,b.y,v),s:mix(a.s,b.s,v)}
  }
  return {distance:x=>sample('x',x).s,point:d=>sample('s',d)}
}
const stoneCourse=ledge.map(([x,y])=>[.093+x*1.167,y*1.932])
const climb=pathAlong(stoneCourse),uplands=pathAlong(incline)
function foldedPath(s,key,points,p,k,grass=false){
  const g=s.use(key,g=>{
    const A=grass?'#7cae38':'#85766b',B=grass?'#b3cd56':'#ab9b89'
    const length=1.118
    const z=.5*length
    const pts=points.map(([x,y])=>[x,y-.014])
    patch(g,0,0,z,pts,A,(o,a,r,l)=>{
      const peak=points[4]
      if(grass){
        a('#9ebf45',[[-3.756,-.15],[.815,1.705],[6.03,.071],[5.184,-.21]])
        for(let i=0;i<52;i++){
          const x=4.802*cos(i*5.706)
          const y=surface(points,x)*(.152+.613*(.5+.5*cos(i*14.113)))
          l(i%3?'#80a63e':'#d2da64',.034,[x,y],[x-.057,y+.108],[x,y+.025],[x+.052,y+.089])
        }
      }else{
        a('#5e534b',[peak,points[5],points[6],points[7],[.619,-.152],[-.165,.103]])
        a('#ab9a8c',[points[1],points[2],points[3],[.194,.752],[-.747,.266]])
        l('#655749',.025,[.572,.718],[.461,.627],[.414,.422],[.276,.297])
      }
    })
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[c,d]=points[i]
      const m=group(g,a,b-.016,z)
      m.rotation.z=Math.atan2(d-b,c-a)
      board(m,Math.hypot(c-a,d-b)/2,0,0,Math.hypot(c-a,d-b)+.025,length,B).rotation.x=-pi/2
    }
  })
  inFrame(g,p.x,p.y,p.z,k)
}
function brook(s){
  const g=s.use('little brook',g=>{
    const stream=group(g)
    stream.rotation.x=-pi/2
    const bank=[[1.187,-4.079],[.767,-2.508],[.42,-1.919],[.47,-1.09],[.495,-.544],[.522,.187],[.283,.923],[.11,1.313],[-.223,2.486],[-.493,2.676],[-.348,1.128],[-.596,.364],[-.38,-.287],[-.771,-1.643],[-.724,-1.992],[-.254,-2.764],[-.833,-4.083]]
    patch(stream,0,0,0,soft(bank,1),'#4fbed1',(o,a,r,l)=>{
      for(let j=-7;j<=4;j++)l(j%2?milk:'#25879e',.067,[.174-.03*j,.51*j],[.122-.03*j,.56*j+.18],[.02-.03*j,.502*j+.27])
    })
    for(const d of sides)for(let j=0;j<4;j++){
      const x=.59*d-.046*j+.073*j*j*.232
      const z=.18+.69*j
      const fold=folds(s.H)
      fold(g,x,.028,z,j?'#a08a78':'#756959',[[0,.132,.128],[.084,.128,.109],[.146,.059,.051]])
      if(j>1)for(let i=-1;i<=1;i++)patch(g,x+d*.129,.031,z,leaf(.116,.221+.05*i),i?fern:'#a8b136').rotation.z=i*.542
    }
  })
  g.position.set(1.078,floor+.019,.219)
}
function yawn(a,u){
  const w=arc(u)
  a.nod-=.327*w
  a.tilt+=.127*w;a.gasp=Math.max(a.gasp||0,w)
  a.shut=Math.max(a.shut,w)
  arm(a,-1,.102,1.297,.431,w)
  arm(a,1,.541,1.215,.211,w)
}
function dash(s){
  foldedPath(s,'short rock',ledge,V(-1.713,floor,.42),.438)
  brook(s)
  const a=runner(s,-4.932,.288,1.447)
  const hops=[
    [s.at(1)-.936,s.at(2)-.302,-3.083,.387,.546,2],
    [s.at(2)-.302,off(s,2,1.777),-.437,.49,1.132,1],
    [off(s,2,1.777),off(s,2,3.644),2.331,.237,1.285,1],
    [off(s,2,3.644),off(s,2,4.676),3.571,.09,.549,1]
  ]
  let phase=0
  for(const [t0,t1,x,z,h,count] of hops){
    const k=clamp((s.t-t0)/(t1-t0))
    hoof(s,a,V(x,floor,z),k,count,h)
    if(k<1){phase=k;break}
  }
  const rush=s.beat(1,.119,.942)*.811+.93*s.beat(2,.066,.737)
  if(rush>.01){
    const g=s.use('rushing wind',g=>{
      for(let i=0;i<3;i++)patch(g,-.343*i,.285*i,0,[[0,-.029],[-1.364,.024],[0,.033]],milk)
    })
    inFrame(g,a.x-.502,a.y+.382,a.z-.172,rush,-.056)
  }
  const rest=s.over(3,.038,.812)
  if(rest>0)go(a,2.494,-.216,rest,.731)
  a.yaw+=(-1.899)*s.over(4,.041,.454)
  a.look=Math.sign(a.yaw)
  const seek=s.beat(4,.263,.897,.409)
  a.focus-=.208*seek
  arm(a,-1,.232,1.628,.392,seek)
  a.lean+=.265*seek;a.nod+=.122*seek
  if(s.t>off(s,2,4.78))a.ears=.791*seek
  giggle(a,s.over(5,.567,.986))
  yawn(a,s.over(6,.017,.534))
  a.nod+=.18*s.over(6,.714,.959)
  a.shut=Math.max(a.shut,.78*s.beat(6,.641,.852))
  if(s.t>s.until(6)-.496)go(a,1.461,-.392,glide(s.t,s.until(6)-.496,s.sc.tOut),-1.146)
}

function quilt(s,a,cover,slide=0){
  // Two folds on either side of the midrib bridge the round back.
  // They open on the way down, instead of turning into a flat green disc.
  if(cover<=0)return
  s.after(()=>{
    const g=s.use('oak quilt',g=>{
      const halves=[]
      for(const d of sides){
        const m=group(g)
        const hem=group(m,0,.305*d,0)
        patch(m,0,0,0,[[-.852,0],[-.566,.263*d],[-.343,.308*d],[.411,.309*d],[.746,.205*d],[.973,0]],d<0?'#91b93d':'#a4bc4d',(o,a,r,l)=>{
          for(let j=-2;j<=2;j++)l('#3c762e',.025,[.231*j,0],[.243*j-.164,.316*d])
        })
        patch(hem,0,0,0,soft([[-.522,-d*.043],[-.46,d*.219],[-.18,d*.367],[.142,d*.43],[.41,d*.281],[.594,-d*.043]],2),d<0?'#79aa3d':'#92ac40',(o,a,r,l)=>{
          for(let j=-1;j<=1;j++)l('#427c2b',.027,[j*.253-.061,0],[j*.252-.179,d*.265])
        })
        halves.push({d,m,hem})
      }
      trim(g,0,0,.025,1.796,.054,'#366528')
      trim(g,1.002,-.054,.024,.379,.067,'#48702a',-.216)
      return {halves}
    })
    const rest=a.obj.root.localToWorld(V(.016,.747,.046))
    const glide=1-cover
    const shiver=.018*sin(2.9*s.now)*cover
    inFrame(g,rest.x+2.107*glide+.347*sin(glide*8.631)+.867*slide,rest.y+2.792*glide+shiver-.657*slide,
      rest.z+.446*glide-.091*slide,Math.max(.012,ease(cover,0,.19))*.948,.017+glide*.794+.093*slide,a.yaw+pi/2-.104)
    if(slide>0){
      g.position.lerp(V(1.438,.202,.142),slide)
      g.rotation.y=-.215*slide+(1-slide)*(a.yaw+pi/2-.104)
    }
    g.rotation.order='YXZ'
    g.rotation.x=-1.665+.372*glide-.006*slide
    for(const {d,m,hem} of g.userData.parts.halves){
      m.rotation.x=-d*(.269*cover+.106*sin(8*cover))
      hem.rotation.x=-d*(.96*cover-.984*slide+.173*sin(7.96*glide))
    }
  })
}
function snore(s,a,w){
  if(w<=0)return
  a.nod+=.038*cos(3.6*s.t)
  a.gasp=Math.max(a.gasp||0,w*(.302+.223*sin(3.6*s.t)))
  s.after(()=>{
    const v=a.obj.nose.getWorldPosition(V())
    for(let i=0;i<2;i++){
      const f=(.452*s.now+.371*i)%1
      const g=s.use('little sigh '+i,g=>{
        disk(g,0,0,.016,.115,.108,'#bcdef6')
        disk(g,0,0,.041,.096,.087,'#89bbdb')
        disk(g,-.039,.031,.063,.024,.021,milk)
      })
      inFrame(g,v.x-.67*f,v.y+1.059*f,v.z,w*(.342+.741*i)*arc(f))
    }
  })
}
function shadeLeaf(s,k,owl=0){
  const p=s.sight(.187,.238,-1.83)
  const sun=sunshine(s,p.x,p.y,p.z,.911,.946-.61*k,k)
  const g=s.use('covering cloud',g=>cloud(g,'#d8cee9'))
  inFrame(g,mix(-6.123,p.x+.33,k),p.y-.431+.052*cos(3.012*s.now),-.573,1.238,.029*sin(3*s.now))
  dim(s,k*.097,'#494872')
  const swing=s.use('swing',g=>block(g,0,0,0,.857,.089,.37,'#87502b'))
  const at=s.sight(.385,.594,-1.642)
  inFrame(swing,at.x,at.y,at.z,.923,.022*sin(3*s.t)+.026*owl)
  flutter(s,'pair',2.926+.694*sin(s.t*1.06),1.63+.318*cos(2.032*s.t),-.634,.536,rose)
}
function sleepAt(s,x,z,curl,eyes,cover,slide=0){
  const a=runner(s,x,z,-1.18)
  a.curl=curl
  a.cover=cover
  a.sleep=eyes
  a.shut=eyes
  snore(s,a,eyes)
  quilt(s,a,cover,slide)
  return a
}
function shadeTree(s){
  const t=s.t
  const stroll=s.over(1,-.209,.307)
  const settle=s.over(1,.303,.713)
  const sleepy=s.over(4,.367,.926)
  const close=Math.max(sleepy,.834*s.beat(4,.242,.297,.25),.777*s.beat(4,.552,.643,.214))
  const cover=ease(t,off(s,2,-.394),s.until(2)-.406)
  const a=sleepAt(s,2.572,-.31,settle,close,cover)
  go(a,.442,-.382,stroll,-1.185)
  a.crouch=arc(settle)*.875
  a.nod+=.156*arc(settle)
  const y=arc(s.over(1,.531,.987))
  a.nod-=.243*y;a.shut=y;a.gasp=y
  arm(a,1,.193,.232,1.021,settle*y)
  const sun=s.over(5,-.051,.807)
  const call=off(s,3,-.676)
  const inFlight=glide(t,call-.845,call+2.474)
  const out=glide(t,off(s,5,.713),s.until(5)+.124)
  if(t>call-.881&&out<1){
    const x=4.484-6.619*inFlight-4.288*out
    const owl=wing(s,'c',x,2.511-.75*inFlight+.25*sin(6*t)*(1-inFlight)+1.983*out,-1.031,-1.159+1.86*inFlight-1.874*out,.825)
    owl.fly=1-inFlight+.176*sin(t*2.246)**2+out
    owl.nod+=.309*inFlight-.072*cos(5.7*t)
    owl.gape=(.53+.401*sin(9.381*t))*inFlight
    owl.shut=s.beat(4,.066,.451)
    music(s,'lullaby',V(owl.x+.16,owl.y+.749,owl.z+.054),s.beat(3,.06,1)+s.beat(4,0,.825),4,'#cab1f0')
  }
  shadeLeaf(s,sun,inFlight*(1-out))
}
function rostrum(s,k=1,dream=false){
  const g=s.use(dream?'moon podium':'podium',g=>{
    for(let j=-1;j<=1;j++){
      const c=dream?['#90a559','#fedc75','#d66136'][j+1]:gold
      const h=!j?.743:j<0?.476:.373
      block(g,1.159*j,0,0,1.151,h,1.014,c)
      block(g,1.159*j,h-.021,0,1.165,.069,1.03,milk)
      if(!j){
        disk(g,0,.371,.536,.277,.269,'#c98524')
        trim(g,0,.369,.575,.074,.334,milk)
        trim(g,-.041,.474,.574,.062,.161,milk,-.799)
      }
    }
  })
  inFrame(g,0,floor,dream?-1.04:-.35,k)
}
function carrot(s,p,k,tilt,bite){
  const g=s.use('carrot cup',g=>{
    const fold=folds(s.H)
    const tip=group(g)
    fold(tip,0,0,0,'#f47817',[[0,.042],[.248,.121]])
    fold(g,0,0,0,'#ff7717',[[.239,.116],[.798,.225],[.951,.182],[.994,.12]])
    for(let i=0;i<5;i++)trim(g,i%2?.083:-.063,.262+.133*i,.114+.021*i,.13,.017,'#d95d11',-.109)
    for(let i=-2;i<=2;i++){
      const a=group(g,0,.949,-.021)
      a.rotation.z=i*.394
      trim(a,0,.174,0,.039,.394,fern)
      for(let j=0;j<3;j++)disk(a,.056*(j-1),.344-.096*Math.abs(j-1),0,.061,.153,i%2?'#6b9824':'#469141').rotation.z=(1-j)*.674
    }
    return {tip}
  })
  g.userData.parts.tip.visible=!bite
  inFrame(g,...p.toArray(),k,tilt)
}
function dream(s){
  if(s.t>=s.at(4)-.18){
    shadeLeaf(s,1)
    sleepAt(s,.442,-.382,1,1,1)
    return
  }
  const up=s.over(1,-.184,.451)
  rostrum(s,1,true)
  const a=runner(s,-1.612,-1.03,.834,floor+.527)
  go(a,0,-1.037,up,.061)
  a.y+=.263*up+.445*arc(up)
  a.joy=s.beat(1,.418,.888)
  cheer(a,s.beat(1,.467,.966),s.t)
  sprinkle(s,'gold prizes',0,2.736,-.622,s.over(1,.246,1),gold,16,1.411,3.396)
  const take=s.over(2,.121,.772)
  const cup=s.use('carrot trophy',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,gold,[[0,.29],[.113,.303],[.21,.094],[.352,.084],[.532,.289],[.668,.336]])
    for(const d of sides){
      disk(g,.333*d,.469,-.133,.178,.192,gold)
      disk(g,.341*d,.474,-.095,.123,.135,'#a97434')
    }
  })
  const z=-.562,cy=floor+.421
  inFrame(cup,1.131,cy,z,ease(take,0,.264))
  const lift=ease(take,.312,.86)
  const bite=ease(s.t,s.at(3)-.774,s.at(3)+.122)
  const eat=bite*(1-s.over(3,.21,.631))
  const hold=ease(take,.257,.604)
  a.yaw+=.994*arc(take)
  const raise=s.beat(2,.116,.493)
  arm(a,1,.481,1.074,.362,raise)
  const wave=ease(take,.451,.901)
  both(a,.171,1.018+.212*eat,.463-.02*eat,wave)
  a.joy=s.beat(3,.237,.902)
  a.nod+=.292*eat-.127*a.joy
  a.chew=.892*s.beat(3,.019,.149)+s.beat(3,.244,.914)*.453*sin(11*s.t)**2
  s.after(()=>{
    const hand=wrist(a,1).lerp(wrist(a,-1),.5)
    const p=V(1.131,cy+.496,z)
    p.lerp(hand,lift)
    const angle=mix(-.109,-.778,hold)-1.369*eat
    p.y+=arc(lift)*.651
    const length=.337
    p.x+=length*sin(angle)*lift
    p.y-=length*cos(angle)*lift
    const mouthPin=head(a,.014,-.131,.431)
    p.lerp(mouthPin,eat)
    const nibbled=s.t>=s.at(3)+.222
    if(nibbled)p.addScaledVector(V(-sin(angle),cos(angle),0),-.239*eat)
    const k=.908*ease(take,0,.287)
    // The right paw follows the cut end as the carrot rolls towards the lips.
    const holdBy=p.clone().addScaledVector(V(-sin(angle),cos(angle),0),k*.426).add(V(0,-.047,.09))
    if(lift>.011){
      grasp(a,1,holdBy,lift)
      arm(a,-1,.117,1.043,.281,lift)
      a.obj.pose(s.now,a)
    }
    carrot(s,p,k,angle,nibbled)
    halo(s,'carrot shine',p.clone().add(V(.22,.631,0)),take,gold,7,.813)
    sprinkle(s,'crunch',mouthPin.x,mouthPin.y,mouthPin.z,s.over(3,.065,.373),'#ff8324',6,.436,.713)
  })
}


function fishes(s,b,u){
  // Follow three different wakes. The fish nearer the reader can pass
  // in front of both the wave and the swimmer.
  for(let i=0;i<3;i++){
    const g=s.use('paddle fish '+i,g=>{
      const c=['#f9ba20','#ac83d4','#fb8025'][i],dark=shade(c,.764)
      const fin=group(g,-.244,0,.017)
      for(const d of sides)patch(fin,0,0,0,soft([[.059,0],[-.282,.217*d],[-.161,.026*d],[-.279,-.187*d]],1),c)
      for(const d of sides)disk(g,-.05,.191*d,0,.064,.137,dark).rotation.z=.734*d
      disk(g,0,0,.013,.314,.225,c,(o,m,r,l)=>{
        o(ink,.178,.048,.042)
        l(ink,.022,[.182,-.053],[.221,-.082],[.254,-.047])
        for(const j of [-1,0,1]){
          o(dark,-.063-.084*Math.abs(j),j*.107,.089,.074)
          o(c,-.044-.086*Math.abs(j),j*.107,.089,.074)
        }
      })
      return {fin}
    })
    const a=s.now*3+i*1.972
    const x=b.x+[-1.496,.421,1.796][i]+.342*sin(a*.494)
    const q=.731+.051*i
    const v=s.sight(.5,.816+.033*i+.027*sin(a),2.257+i*.068)
    inFrame(g,x*.824,v.y,v.z,(.726+.201*i)*ease(u,0,.44),.173*cos(a))
    g.userData.parts.fin.rotation.y=.834*cos(a*2.521)
  }
}
function swim(s){
  const jump=s.over(6,.343,.824)
  const u=glide(s.t,s.at(6)-.21,s.until(8),.165)
  const b=slow(s,mix(-4.44,3.48,u),.587+.169*sin(s.now*2.793),1.336)
  b.y+=.211+.339*arc(jump)+.057*sin(7*s.now)
  if(s.site)b.y-=.369*jump
  b.scale=1.142;b.swim=jump
  b.nod+=.373*arc(jump)-.18*s.beat(7,.119,.525)
  b.focus-=.761*s.beat(8,.294,.804)
  b.joy=s.beat(8,.269,.888)
  const crest=Array.from({length:57},(_,i)=>[i/56,.747+.009*cos(i*.723)])
  if(!s.world.onLand)foreground(s,'toward shore',[...crest,[1,1],[0,1]],1.767)
  for(let j=0;j<3;j++){
    const f=clamp((s.t-s.at(7)+.561-j*.83)/1.121)
    splash(s,'paddle'+j,V(b.x+.644,.41,1.855),f,.719,'#94deef')
  }
  const drop=s.over(6,.55,.962)
  splash(s,'jump in',V(b.x,.291,1.825),drop,.881,'#d6f8ff')
  fishes(s,b,s.over(7,-.36,.722))
  for(let i=0;i<5;i++){
    const k=(s.now*.703+i/5)%1
    const g=s.use('water wake '+i,g=>disk(g,0,0,0,.162,.038,milk))
    inFrame(g,b.x-.226-1.256*k,.364+.116*sin(6.12*s.now+i),1.938,arc(k)*jump)
  }
}
function course(s){
  if(s.t>=off(s,6,-.18)&&s.t<off(s,9,-.18)){swim(s);return}
  const hill=s.t>=off(s,9,-.18)
  const points=hill?incline:stoneCourse
  const z=hill?.042:-.197
  const a=hill?-4.316:-4.064
  const b=slow(s,a,z,1.514)
  const x1=hill?1.853:2.936
  const t=s.t
  const first=glide(t,s.at(1)-1.163,s.until(4)-.343,.088)
  const last=glide(t,off(s,5,-.483),s.until(5)+.553)
  const x=hill?mix(a,x1,glide(t,off(s,9,-.219),s.until(11)-.324,.13)):mix(mix(a,-2.282,first),x1,last)
  b.scale=hill?1.132:1.061
  const rail=hill?uplands:climb
  const s0=rail.distance(a),s1=rail.distance(x1),sd=rail.distance(x)
  b.rail=rail
  b.seam=sd
  b.stride=hill?.243:.216
  b.x=x
  b.walk={d:sd-s0,total:s1-s0,dir:pi/2}
  b.yaw=pi/2
  b.look=1
  b.focus-=.063
  foldedPath(s,hill?'hill path':'real boulder',points,V(0,floor,z),1,hill)
  if(!hill){
    b.neck=.154*s.beat(2,.056,.783)
    const what=s.beat(4,.118,.774)
    b.nod+=.162*arc(s.over(3))-.19*what+.206*arc(last)
    b.surprise=what
    b.neck+=.132*what
    b.lean+=.276*arc(last)
    b.joy=ease(last,.743,.961)
    s.after(()=>rays(s,'stone surprise',head(b,.03,.442,0),.739*what))
    for(let i=0;i<5;i++){
      const k=clamp((t-off(s,5,.19)-.513*i)/.836)
      sprinkle(s,'dust '+i,x-.47,.271+surface(points,x-.47),z+.397,k,'#e1b077',3,.206,.348)
    }
  }else{
    b.nod-=.298*s.beat(9,.155,.939)
    b.lean+=.22*arc(s.over(10))
    b.neck=.208*ease(t,s.at(11),s.until(11))
    b.focus-=.853*s.step(11,1.36,2.964)
    b.tilt+=.057*sin(t*5)
    b.joy=s.beat(11,.593,.945)
    s.after(()=>halo(s,'crest',head(b),s.over(11,.449,.947),primrose,6,.643))
  }
}
function tiptoe(s){
  const dusk=s.t>=s.at(5)-.18
  if(!dusk){
    shadeLeaf(s,1)
    const a=sleepAt(s,.452,-1.179,1,1,1)
    a.y+=.185
    const x0=-4.481
    const pass=s.at(3)-.641
    const t=s.t
    const b=slow(s,x0,1.689,1.371)
    const x=mix(mix(mix(x0,-1.908,glide(t,s.at(1)-.991,pass,.128)),.639,glide(t,pass,s.until(3))),3.976,glide(t,s.until(3),s.until(4)+.431))
    b.x=x
    b.walk={d:x-x0,total:3.976-x0,dir:pi/2}
    b.yaw=pi/2
    b.scale=.863
    b.tiptoe=s.beat(3,-.096,1)
    b.nod+=.366*b.tiptoe
    b.down=.061*b.tiptoe
    const see=s.beat(2,.416,.896)
    b.focus+=.687*see
    b.nod-=.349*see
    b.joy=s.beat(4,.244,.941)
    b.focus-=.426*b.joy
    if(t<s.until(2))a.tilt+=.053*arc(s.over(2,.108,.861))
    return
  }
  const k=s.t-s.at(6)
  const wake=ease(k,4.879,5.627)
  const a=sleepAt(s,.422,.319,1-wake,1-ease(k,4.349,4.773),1,wake)
  a.nod-=.179*arc(wake)
  a.surprise=ease(k,4.346,4.664)*(1-ease(k,8.316,9.431))
  a.ears=a.surprise
  a.y+=.361*arc(wake)
  both(a,.372,1.084,.311,a.surprise*wake)
  const crow=s.actor('h',-2.781,-.759,.433,floor+.791)
  const rail=s.use('fencepost',g=>{
    for(const d of sides){
      block(g,d*.647,0,0,.169,.999,.181,'#864325')
      trim(g,d*.647,1.009,.106,.221,.082,'#cd7934')
    }
    for(const y of [.16,.643])block(g,0,y,0,2.144,.148,.174,'#ad6030')
  })
  inFrame(rail,crow.x,floor,crow.z)
  const cry=pulse(k,3.972,6.142,.45)
  crow.lean-=.246*cry;crow.nod-=.211*cry;crow.gape=.953*cry
  crow.seat=1-cry
  cheer(crow,cry,s.now)
  s.after(()=>{
    const v=head(crow,.128,.044,.401)
    rays(s,'cry',v.clone().add(V(.321,.176,0)),cry).rotation.z=-1.296
    rays(s,'startled ears',head(a,0,1.062,.019),arc(wake)*1.047)
  })
  a.yaw+=2.543*s.over(7,.442,.727)
  if(s.t>off(s,7,3.163)){
    const run=glide(s.t,off(s,7,3.163),s.sc.tOut+.372)
    hoof(s,a,V(5.919,floor,.328),run,3,.592)
  }
}


const finishX=1.133
const finishGap=.219
function checked(g,x,y,z,k){
  const flag=group(g,x,y,z)
  for(let j=0;j<3;j++)for(let i=0;i<7;i++)trim(flag,(i+.5)*k,(j+.5)*k,.018*sin(i),k+.004,k+.004,(i+j)%2?milk:ink)
  return flag
}
function strip(s,part,start,end,u){
  const g=s.use('finish tape '+part,g=>{
    for(let i=0;i<9;i++){
      const points=i<8?[[0,-.093],[1,-.093],[1,.093],[0,.093]]:
        [[0,-.093],[1.04,-.093],[.893,-.041],[1,0],[.879,.034],[1.083,.093],[0,.093]]
      patch(g,0,0,0,points,i===6?'#e83334':tape)
    }
  })
  const tip=V()
  function bend(u,p){
    const t=p*pi
    tip.lerpVectors(start,end,p)
    tip.x+=.036*sin(2*t)+.307*sin(t)*u*sin(1.886*t+4.216*u)
    tip.y+=-.063*sin(t)+u*.163*sin(t)*sin(t*2.821+2.931*u)
    tip.z+=sin(t)*.151*u*cos(1.581*t+4.616*u)
    return tip.clone()
  }
  let a=bend(u,0)
  for(const [i,m] of g.children.entries()){
    const b=bend(u,(i+1)/9)
    m.position.copy(a)
    m.scale.x=a.distanceTo(b)+(i===8?0:.009)
    m.quaternion.setFromUnitVectors(V(1,0,0),b.clone().sub(a).normalize())
    a=b
  }
}
function gate(s,p,t){
  const fall=ease(t,0,.783)
  for(const d of sides){
    const end=V(finishX+(d<0?.438:.11),floor,d===1?2.24:-1.314)
    const g=s.use('finish post '+d,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#793d25',[[0,.064],[1.381,.058]])
      for(let i=0;i<4;i++)fold(g,0,.093+.311*i,0,milk,[[0,.072],[.156,.073]])
      disk(g,0,1.394,0,.087,.093,gold)
      if(d===-1)checked(g,0,1.008,0,.119)
    })
    // The split strips curl back against their own stakes.
    const yaw=d*.153*fall
    inFrame(g,end.x,end.y,end.z,d<0?1.195:.52,yaw)
    const from=g.localToWorld(V(0,d<0?.844:.997,0))
    const target=p.clone()
    if(t>0){
      const dest=from.clone().add(V(-.449*d,.237-(d>0?.393:.734)*fall,-.081*d))
      target.lerp(dest,ease(t,0,.827))
      target.y+=.524*arc(fall)
    }
    strip(s,d,from,target,fall)
  }
}
function photoPose(a,b,w){
  const settle=(o,x,v)=>o[x]=mix(o[x]||0,v,w)
  for(const o of [a,b]){
    settle(o,'lean',0);settle(o,'tilt',0)
    settle(o,'nod',o===a?.196:-.032)
    settle(o,'focus',o===a?-.217:-.149)
    settle(o,'yaw',1.492)
    o.look=1
  }
  settle(a,'bound',.882)
  settle(a,'ears',-.74)
  settle(a,'surprise',1)
  settle(b,'neck',.109)
  settle(b,'extend',.17)
  settle(b,'stepOut',1)
  settle(b,'joy',.228)
}
// Use the actual cut nose on each puppet, including the scarf-side
// turn of the face. The paper photograph uses this same pose and clock.
function lineUp(o,time,x,w){
  if(w<=0)return
  o.obj.pose(time,o)
  const p=o.obj.nose.getWorldPosition(V())
  o.obj.root.position.x+=(x-p.x)*w
}
function picture(s,when){
  const t=s.t
  const u=ease(t,off(s,6,.415),off(s,6,1.772))*(1-s.over(8,.346,.781))
  if(!u)return
  const x=-1.857-5.674*(1-u)
  const y=.532+.246*arc(u)
  const g=s.use('finish photograph',g=>{
    block(g,0,0,0,4.416,3.331,.056,milk)
    board(g,0,.329,.049,4.124,2.868,'#7fc5e5',(o,a,r,l)=>{
      o(milk,1.366,2.496,.485,.104)
      o(milk,1.254,2.544,.304,.189)
      o(milk,-1.718,2.161,.28,.141)
      a('#79ac3f',[[-2.11,.457],[-1.47,.985],[.241,1.071],[1.667,1.206],[2.133,1.44],[2.114,0],[-2.118,0]])
      r('#bc7140',0,0,4.119,.667)
      l(milk,.034,[-2.114,.134],[2.114,.173])
      for(let i=0;i<3;i++){
        const h=1.827+.259*i
        a(milk,[[-2.167,h],[-.859,h-.247],[-2.167,h+.086]])
      }
    })
    trim(g,1.366,1.589,.088,.051,2.442,berry)
    checked(g,1.364,2.478,.159,.083)
    for(const d of sides)trim(g,1.611*d,3.222,.081,.184,.594,gold,-.81*d)
    disk(g,-.018,.178,.083,.089,.089,ink)
  })
  inFrame(g,x,y,-.414)
  const a=s.actor('n',x,.112,1.486,y+1.519)
  const b=s.actor('o',x,.781,1.486,y+.681)
  a.scale=b.scale=.751
  photoPose(a,b,1)
  const nose=x+.996
  s.after(()=>{
    for(const [o,d] of [[a,-1],[b,1]])lineUp(o,when,nose-(d===1?0:finishGap*.751),1)
    const p=b.obj.nose.getWorldPosition(V())
    const q=p.clone().add(V(-.101,-.116,.272))
    strip(s,'photo',q.clone().add(V(-1.561,-.173,.04)),q,.043)
    strip(s,'photo end',q,q.clone().add(V(.933,.154,-.138)),.084)
    const center=p.clone().add(V(.036,.071,.144))
    halo(s,'nose in print',center,s.over(7,.197,.716),primrose,8,.398)
    const circle=s.use('photo annotation',g=>{
      for(let i=0;i<16;i++){
        const a=i*pi/8
        trim(g,.283*cos(a),.283*sin(a),.039,.047,.092,berry,a)
      }
    })
    inFrame(circle,center.x,center.y,center.z,s.beat(7,.563,.944))
  })
}
function finish(s){
  const t=s.t,hit=s.until(5),dt=t-hit
  const gather=s.over(1,.263,.821)
  const wait=s.over(2,.033,.526)
  const still=pulse(t,hit+.384,s.at(8)-.18,.326)
  const triumph=s.over(8,.114,.406)
  standsBack(s,i=>Math.max(wait*ease(t,s.at(2)+i*.136,s.at(2)+.617+i*.136)*(1-still),triumph),gather*(1-wait))
  const b=slow(s,-3.913,1.017,1.322)
  const approach=glide(t,s.at(1)-.973,s.at(5)+.232,.156)
  go(b,-.987,1.017,approach,1.442)
  b.tilt+=.054*sin(t*4.34)*arc(approach)
  b.nod-=.149*s.beat(4,.114,.838)
  const inhale=s.beat(5,.247,.592,.782)
  b.neck=.242*inhale
  b.down=.039*inhale
  b.gasp=.717*inhale
  breath(s,b,1,s.over(5,.391,.693),'one last breath',1.168,milk)
  const stamp=ease(t,hit-1.449,hit)
  const runOut=ease(t,hit+.552,hit+2.713)
  const contact=stamp*(1-runOut)
  const a=runner(s,-6.37,-.54,1.409)
  const rush=glide(t,s.at(3)-.539,hit-.802,.088)
  if(t>=s.at(3)-.562)hoof(s,a,V(-.866,floor,-.501),rush,8,.421+.134*rush)
  else a.absent=true
  if(stamp>0){
    b.x+=.577*stamp
    b.walk={d:.564*stamp,total:.564,dir:pi/2}
    b.stepOut=stamp
    a.y+=1.108*stamp
  }
  if(runOut>0){
    b.x=mix(b.x,1.914,runOut);b.z-=.416*runOut
    a.x=mix(a.x,3.631,runOut)
    a.y-=1.108*runOut
    a.y+=.152*arc(runOut)
    b.walk={d:2.61*runOut,total:2.61,dir:pi/2}
    b.yaw-=.638*runOut
    b.focus-=.782*runOut
    a.yaw-=2.35*ease(runOut,.722,1)
    a.look=Math.sign(a.yaw)
    a.nod+=.216*s.beat(6,.63,.928)
    a.surprise=Math.max(still*.712,.45*runOut)
    b.joy=s.beat(8,.341,.952)
    b.nod+=.183*arc(s.over(8))
  }
  photoPose(a,b,contact)
  s.after(()=>{
    lineUp(a,hit,finishX-finishGap,contact)
    lineUp(b,hit,finishX,contact)
    const target=b.obj.nose.getWorldPosition(V())
    const p=V(finishX,.966,1.059)
    p.set(finishX,mix(.966,1.06,stamp),mix(1.059,1.345,stamp))
    if(dt>=0&&dt<.552)p.copy(target)
    gate(s,p,dt)
    if(dt>=-.027&&dt<.849){
      sprinkle(s,'snap',finishX,1.032,1.471,clamp(dt/.707),gold,9,.581,.673)
    }
  })
  dim(s,.643*Math.max(0,1-Math.abs(t-off(s,6,.01))/.185),'#fff9db')
  picture(s,hit)
  if(s.t>=s.at(8))for(const d of sides)sprinkle(s,'champion '+d,1.96+1.079*d,1.153,.539,s.over(8,-.068,.981),d>0?primrose:rose,12,2.178,1.376)
}

function goldMedal(s,b,judge=null){
  const done=!judge
  const rise=done?1:s.over(3,.112,.815)
  const hang=done?1:s.over(4,.123,.649)
  if(!rise)return
  if(judge){
    const lift=(1-hang)*rise
    arm(judge,-1,.423,.961+.307*lift,.318,lift)
    arm(judge,1,.284,.984+.159*lift,.387,lift)
    judge.nod-=.153*lift
  }
  s.after(()=>{
    const v=head(b,.094,-.499,.077)
    const width=.111*sin(4.72*s.now)
    // Both red ties start on the band of the real neck and travel
    // through the eyelet. They stay there when the head turns to answer.
    const p=done?v:wrist(judge,-1).lerp(wrist(judge,1),.5).lerp(v,hang)
    p.y+=1.083*arc(hang)
    p.z+=.042*hang+.263*arc(hang)
    for(const d of sides){
      const corner=V(.173*d,.36,.023).add(p).lerp(head(b,d*.206,-.208,-.172),hang)
      cord(s,'red tie '+d,p.clone().add(V(.021*d,.187,0)),corner,.073*rise,tape)
    }
    const medal=s.use('champion medal',g=>{
      disk(g,0,.204,0,.068,.082,'#d38a1b')
      disk(g,0,0,.015,.217,.218,'#db8617')
      disk(g,0,0,.046,.203,.201,primrose)
      disk(g,0,0,.073,.154,.157,'#eea927')
      patch(g,0,0,.106,Array.from({length:10},(_,j)=>{
        const r=j%2?.068:.145
        return [r*sin(j*pi/5),r*cos(j*pi/5)]
      }),milk)
    })
    inFrame(medal,...p.toArray(),rise*1.091,width)
    if(!done)halo(s,'medal shine',p,s.over(4,.604,.99),primrose,8,.447)
  })
}
function bell(s,key,o,d,energy,jingle=false){
  const shake=sin(s.t*11.954+o.phase)
  arm(o,d,.482,1.181+.153*shake*energy,.209,1)
  s.after(()=>{
    const p=wrist(o,d)
    const g=s.use('bell '+key,g=>{
      const fold=folds(s.H)
      trim(g,0,0,0,.049,.22,wood,-.219*d)
      for(const n of jingle?[-1,0,1]:[0]){
        const b=group(g,n*.136,.243+.063*n*n,0)
        const c=n?primrose:gold
        if(jingle)trim(b,0,-.153,0,.037,.278,tape,-.598*n)
        fold(b,0,0,0,c,[[-.154,.064],[.012,.1],[.082,.14]])
        disk(b,0,.071,.052,.071,.071,'#643521')
        if(jingle)b.scale.setScalar(.637)
      }
      if(jingle)for(const d of sides)disk(g,.061*d,.113,.034,.079,.044,tape).rotation.z=.56*d
    })
    inFrame(g,p.x,p.y,p.z,.729,d*(.359+energy*.528*shake))
  })
}
function playBlocks(s,o,r){
  const p=V(o.x,o.y+.583,o.z+.391)
  const g=s.use('wooden bars',g=>{
    block(g,0,0,0,.829,.059,.268,'#7d452b')
    for(const [i,c] of [red,gold,'#3471ac',milk].entries()){
      block(g,(i-1.5)*.194,.057,0,.174,.073,.325-.033*i,c)
      disk(g,(i-1.5)*.194,.132,.057,.018,.017,jet).rotation.x=-1.57
    }
  })
  inFrame(g,...p.toArray(),1,-.054)
  for(const d of sides){
    const beat=r*(.5+.5*d*cos(11.94*s.t))
    arm(o,d,.271,.943-.154*beat,.324)
    s.after(()=>{
      const a=wrist(o,d)
      const tip=V(d*.204,.521,.041).add(p).lerp(p.clone().add(V(d*.146,.166,0)),beat)
      cord(s,'bar beater '+d,a,tip,.031,wood)
      const m=s.use('red beater '+d,g=>disk(g,0,0,0,.047,.047,red))
      m.position.copy(tip)
    })
  }
}
const jet='#45312b'
function concertina(s){
  const u=s.over(8,.047,.887)
  const r=ease(s.t,s.at(9)-.316,s.at(9)+.419)
  const t=s.t
  const a=runner(s,-.678,.294,.381)
  const b=slow(s,.879,.488,-.483)
  a.joy=b.joy=.952
  a.tilt=.085*sin(t*5.882);b.tilt=.134*cos(t*5.882)
  b.nod+=.12*sin(t*6.11)
  b.neck=.096+.082*sin(t*6)
  a.crouch=.314+.306*sin(t*5.97)
  b.down=.065*sin(t*5.937)**2
  cheer(a,.548+.348*sin(t*3.74),t)
  goldMedal(s,b)
  const judge=s.actor('k',-2.415,.347,.139)
  drummer(s,judge,Array.from({length:9},(_,i)=>off(s,9,.184+.526*i)),u)
  const xs=[-4.156,-3.624,-1.806,.081,1.033,2.123,3.323]
  for(let i=0;i<7;i++){
    const front=i===0||i===6
    const o=s.actor(crew[i],xs[i],front?.133:-1.752,front?-.29*Math.sign(xs[i]):0)
    o.scale=front?.965:.871
    const wave=r*(.529+.461*sin(t*6.016+i))
    o.tilt+=.106*sin(t*5.94+i)*u
    o.nod+=.164*wave
    o.joy=.944;o.gape=.454*wave
    if(i===0)playBlocks(s,o,r)
    else if(i===3){
      both(o,.182,1.195,.281,1)
      s.after(()=>{
        const q=wrist(o).lerp(wrist(o,-1),.5)
        const f=s.use('flute',g=>{
          trim(g,0,0,0,.583,.067,'#ba8bd6')
          for(let i=-2;i<=2;i++)disk(g,.089*i,0,.031,.018,.019,ink)
        })
        inFrame(f,...q.toArray(),1,.063+.22*wave)
      })
    }else if(i===1||i===4||i===6){
      bell(s,i,o,1,r,i!==4)
      if(i!==1)bell(s,'left'+i,o,-1,r)
    }else{
      cheer(o,.836,t,i)
      jump(o,(t*.953+i/7)%1,wave*.27)
    }
  }
  const c=wing(s,'c',3.294+.234*sin(2.92*t),1.771+.321*sin(4.177*t),-.791,-.863,.768)
  c.gape=r*.42
  for(const d of sides){
    music(s,'band'+d,V(d*2.136,1.329,.228),r*.906,7,d>0?gold:sky)
    sprinkle(s,'encore'+d,2.638*d,1.163,-.096,s.over(10,.026,.986),d<0?rose:primrose,18,2.318,2.136)
  }
}
// Take diagonal pairs off the floor in turn. Each new pair clears
// the vertical edge before the paws swing over the higher board.
function stepsToPrize(b,u){
  const toes=[-2.416,-2.013,-1.511,-1.124,-.812,-.341,.049,.46265]
  const heels=[-3.341,-2.893,-2.453,-1.974,-1.519,-1.178,-.794,-.46265]
  const height=x=>x< -1.74?0:x<-.582?.524:.791
  const up=Math.min(13.999999,u*14)
  const four=[]
  for(const row of sides)for(const d of sides){
    const path=row===1?toes:heels
    const cycle=Math.min(6,Math.floor(up/2))
    const a=path[cycle],c=path[cycle+1]
    const t=clamp(up-cycle*2-(row*d>0?0:1))
    const rise=height(c)-height(a)
    const f=ease(t,rise?.267:0,1)
    const x=mix(a,c,f)
    const y=floor+height(a)+rise*ease(t,0,.572)+.092*arc(t)
    four.push({x,y})
  }
  b.landings=four
  const [p,q,r,h]=four
  b.slope=-Math.atan2(r.y+h.y-p.y-q.y,r.x+h.x-p.x-q.x)
  b.x=(p.x+q.x+r.x+h.x)/4
  b.y=(p.y+q.y+r.y+h.y)/4
}
function musicHall(s){
  if(s.t>=off(s,8,-.18)){concertina(s);return}
  const t=s.t
  const wave=i=>arc(take(s,2,.064+.382*i,1.122))
  const cheerUp=i=>Math.max(wave(i),s.beat(4,.459,.852),s.beat(7,.668,.974))
  standsBack(s,cheerUp)
  rostrum(s)
  const up=glide(t,off(s,1,-.918),s.until(1)-.266,.062)
  const b=slow(s,0,-.35,mix(pi/2,.276,ease(t,s.until(1)-.244,s.at(2)+.202)),floor+.791)
  if(up<1)stepsToPrize(b,up)
  const bow=s.beat(4,.073,.437)
  b.lean+=.38*bow;b.nod+=.413*bow
  b.shut=bow
  b.focus+=.35*s.beat(3,.107,.818)
  b.neck=.143*s.beat(2,.128,.711)+.216*s.beat(4,.611,.969)
  b.joy=s.beat(2,.242,.926)+s.beat(4,.526,.989)
  const judge=s.actor('k',3.552,.46,-.867)
  const deliver=s.over(3,-.246,.644)
  go(judge,1.486,.529,deliver,-.623)
  if(t>off(s,4,3.423))go(judge,2.829,.428,glide(t,off(s,4,3.423),off(s,5,1.194)),-.441)
  judge.joy=.724
  goldMedal(s,b,judge)
  const claps=s.beat(6,.224,.814)
  both(judge,.202+.126*cos(t*11),.973,.342,claps)
  if(t<off(s,5,-.791))return
  const a=runner(s,-5.568,.779,1.462)
  const inNow=glide(t,off(s,5,-.632),s.until(5)-.204)
  hoof(s,a,V(-1.461,floor,.638),inNow,3,.373)
  a.yaw-=.65*ease(inNow,.751,1)
  b.yaw-=.973*s.step(5,1.604,.153)
  b.focus-=.156*s.beat(6,.142,.876)
  b.nod+=.269*arc(s.over(6,.664,.98))
  const sorry=arc(s.over(6,.184,.843))
  a.lean+=.344*sorry;a.nod+=.172*sorry
  a.sad=.716*sorry;a.joy=s.beat(6,.011,.136)
  both(a,.173,1.034,.321,sorry)
  const offer=s.beat(7,.197,.764,.396)
  b.shake=offer
  b.focus-=.229*offer
  b.neck=.169*offer
  const step=s.over(7,-.127,.192)
  if(step>0)go(a,-1.222,.431,step,.749)
  b.nod+=.188*offer*sin(t*6.284)
  a.joy=Math.max(a.joy,offer)
  b.joy=offer
  s.after(()=>{
    if(offer<=.001)return
    const paw=b.obj.feet.find(f=>f.row===1&&f.d<0).foot.getWorldPosition(V())
    grasp(a,1,paw,offer)
    a.obj.pose(t,a)
    halo(s,'new friends',paw,s.over(7,.419,.857),primrose,7,.456)
  })
  const hop=take(s,7,3.922,.724)
  jump(a,hop,.301);jump(b,hop,.209)
}

export default function play(s){
  ;[null,morning,challenge,post,start,dash,shadeTree,dream,course,tiptoe,finish,musicHall][s.page](s)
}
play.width=p=>[0,9.714,9.656,10.89,10.749,10.748,9.537,9.656,10.748,10.64,10.748,10.861][p]


// Audio already in the shelf. Door 4 missed its knock when the four
// invitations were placed in a single short gap by the original reader.
play.score=D=>{
  const at=(page,line)=>D.timeline.scenes[page-1].lines[line-1].t0
  const FX=D.plan.filter(x=>x.bus==='SFX')
  const uses=(stem,a=-1,b=Infinity)=>FX.filter(x=>x.key.endsWith('/'+stem+'.mp3')&&x.t>=a&&x.t<b)
  const sequence=(stem,list,a,b,gain=.286)=>{
    const qs=uses(stem,a,b)
    if(!qs.length)return
    for(let i=0;i<list.length;i++){
      const q=qs[i]||{...qs[i%qs.length]}
      if(!qs[i])D.plan.push(q)
      q.t=list[i];q.gain=gain
    }
  }
  const door=knocks.map(t=>at(3,3)+t)
  sequence('knock',[door[0]-.086,door[2]-.086],at(3,1),at(3,5))
  sequence('knock_2',[door[1]-.081,door[3]-.081],at(3,1),at(3,5))
  for(const [j,file] of ['duck','cow','pig','dog'].entries()){
    const q=uses(file,at(3,1),at(3,5))[0]
    if(q)Object.assign(q,{t:door[j]+.489,gain:.346})
    else{
      const hit=uses(file)[0]
      if(hit)D.plan.push({...hit,t:door[j]+.489,gain:.346})
    }
  }
  const wave=[3,4,10,10].map((p,i)=>at(p,[7,8,2,8][i]))
  for(const q of FX){
    if(q.key.includes('/animals/')&&wave.some(t=>Math.abs(q.t-t)<1.372))q.gain*=.317
    if(q.key.includes('/animals/rooster')&&Math.abs(q.t-at(9,7))<2.192)q.gain*=.396
  }
  sequence('el_turtle_step',[.891,2.387,3.869,5.362,6.893],0,at(2,1),.216)
  sequence('el_turtle_step',[.047,.793,1.541,2.266].map(k=>at(10,5)-2.984+k),at(10,1),at(10,6),.219)
  sequence('el_start_drum',[.01,.537].map(d=>at(4,8)+d).concat(Array.from({length:9},(_,i)=>at(11,9)+.169+.526*i)),0,at(5,1),.374)
  sequence('el_jingle',[at(11,3)+.064,...[.428,1.481,2.524,3.579,4.641].map(t=>at(11,9)+t)],0,Infinity,.321)
  sequence('el_camera_click',[at(10,6)-.012],0,Infinity,.533)
}
