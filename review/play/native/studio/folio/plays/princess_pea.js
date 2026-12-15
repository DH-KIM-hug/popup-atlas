import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales22'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales22'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales22'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales22'
import {folds} from '../tide.js?v=tales22'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales22'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales22'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales22'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales22'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales22'
import {foreground} from '../stage.js?v=tales22'


const scenes=[null,voyage,storm,welcome,secret,build,bedtime,restless,morning,garden]
export default function play(s){scenes[s.page](s)}
play.high=p=>p>=4&&p<=8
play.width=p=>p===1?10.665:p<=3?10.379:p===9?11.01:11.026
const inkBlue='#283565',pine='#2e654c',boardColor='#764433',lightWood='#a96837',cream='#fff1cf'
const counting=(at,j)=>j===0?at(3)+1.661:j===1?at(3)+2.827:j<10?at(3)+3.242+(j-2)*.394:at(4)+.451+(j-10)*.632
const rungs=11
const upTime=(at,j)=>at(3)+.381+(j+1)*.414
const downTime=(at,j)=>at(1)+.116+(j+1)*.298
// The recorded line says twenty. There are only fourteen padding sounds
// in the shelf, so schedule the same soft sample once per actual landing.
play.score=D=>{
  const stack=D.timeline.scenes[4].lines
  const at=n=>stack[n-1].t0
  const cues=name=>D.plan.filter(x=>x.key.endsWith('/'+name+'.mp3'))
  function sequence(name,n,when){
    const hits=cues(name)
    if(!hits.length)return
    for(let j=0;j<n;j++){
      const event=hits[j]||{...hits[j%hits.length]}
      if(!hits[j])D.plan.push(event)
      Object.assign(event,when(j))
    }
  }
  sequence('cushion',20,j=>({t:counting(at,j),gain:.191+.042*(j%2)}))
  const scenes=D.timeline.scenes
  sequence('step_wood',2*(rungs+1),j=>{
    const up=j<=rungs
    return {t:up?upTime(n=>scenes[5].lines[n-1].t0,j):downTime(n=>scenes[7].lines[n-1].t0,j-rungs-1),gain:.149,rate:up?1.07:.95}
  })
  const swish=cues('swish').filter(q=>q.t>at(4))
  swish.forEach((q,j)=>q.t=at(6)+.078+.636*j)
  const poke=cues('poke')
  if(poke.length)poke[0].t=scenes[3].lines[3].t0+2.719
}
function voyage(s){
  const {t,over,beat,at}=s
  const port=t>=at(2)-.138
  const open=s.actor('c',-2.47,.202,1.189)
  const shelf=s.use('compass table',g=>{
    const map=patch(g,0,.838,.428,rect(1.294,.794),cream,(o,a,r,l)=>{
      r('#7867a2',-.593,.051,1.187,.699)
      o('#f2d29b',-.092,.446,.278,.186)
      o('#f2d29b',.183,.332,.249,.159)
      o('#f2d29b',-.312,.257,.134,.125)
      l('#903a24',.019,[-.272,.251],[-.159,.441],[.18,.327])
      for(let j=0;j<3;j++)o(red,[-.272,-.159,.18][j],[.251,.441,.327][j],.043)
    })
    map.rotation.x=-1.377
    for(let j=0;j<2;j++){
      const p=group(g,.721+.13*j,.856,.049)
      p.rotation.x=pi/2
      folds(s.H)(p,0,0,0,'#f6d99f',[[-.428,.067],[.396,.069]])
      folds(s.H)(p,0,0,0,red,[[-.021,.072],[.048,.074]])
    }
    disk(g,-.812,.881,.357,.172,.169,wood,(o,a)=>{
      o(gold,0,0,.141);o('#422b39',0,0,.116)
      a(cream,[[0,.111],[-.032,0],[.023,-.11],[.036,0]])
    }).rotation.x=-1.124
  })
  if(!port){
    lowTable(s,'maps',-3.286,.751,2.114,.819,'#815037')
    inFrame(shelf,-3.286,.104,.751)
    const gaze=over(1,.261,.694)
    open.yaw=-.536+1.693*gaze
    open.look=-1+2*gaze
    open.nod+=.243-.443*gaze
    open.sad=.246
    arm(open,-1,.391,.86,.407,1-gaze,'point')
    arm(open,1,.102,1.04,.282,gaze,'hold')
    const queen=s.actor('d',-.615,-.168,-.586)
    queen.nod+=.122*sin(3.686*t)
    queen.joy=.345
    queen.yaw+=1.373*gaze
    point(queen,1,beat(1,.494,.822),.165)
    vessel(s,s.sight(.688+.071*gaze,.576,-3.513),.391,.044*sin(t*2.835))
    return
  }
  shelf.visible=false
  const leave=over(3,-.131,.956)
  const hop=over(2,.128,.786)
  const action=over(4,-.062,1.113)
  const drop=over(5,.071,.592)
  const seaState=.197+.803*leave
  scenery(s,leave,action)
  const roll=.081*sin(2.381*t)*seaState
  const hull=vessel(s,V(.624+.413*leave+.412*action,.282+.224*seaState*sin(t*2.463),.254),1.161,roll)
  const p=hull.localToWorld(V(-.817,.578,0))
  go(open,p.x,p.z,hop,.751)
  open.y=mix(.768,p.y,hop)+1.113*arc(hop)
  open.roll=roll*hop
  open.fly=arc(hop)
  open.tilt+=.053*sin(t*3.661)*hop
  open.lean+=.229*arc(hop)
  for(const d of sides)arm(open,d,.637,1.117+.243*arc(hop),.179,arc(hop),'open')
  const look=beat(3,.163,.772)+beat(4,.145,.825)
  arm(open,1,.226,1.539,.257,look,'open')
  open.nod-=.127*look
  open.yaw+=.147*sin(t*1.973)*look
  open.sad=.913*drop;open.nod+=.271*drop
  open.down+=.078*drop;open.shut=.646*beat(5,.592,.812)
  if(leave<.999){
    const pier=s.use('quay',g=>{
      for(let j=0;j<14;j++)block(g,.331*j-2.188,.619,0,.319,.063,1.311,j%2?'#a06a45':wood)
      for(const side of sides)for(const x of [-1.55,-.31,1.083]){
        block(g,x,-.374,side*.443,.166,1.108,.177,'#693b28')
        trim(g,x,.633,side*.443+.109,.181,.06,cream)
      }
    })
    inFrame(pier,-3.46-4.832*leave,floor,.278)
    const a=s.actor('d',-3.68-4.832*leave,.018,.692,.768)
    a.absent=leave>.526
    a.joy=.622
    wave(a,1,over(2,.101,1.51))
  }
}

function vessel(s,p,k,roll){
  const g=s.use('fir sailboat',g=>{
    const flags=[],ribs=[]
    for(const d of sides){
      const hull=patch(g,0,0,.398*d,soft([[-1.801,.668],[-1.124,.508],[.612,.457],[1.981,.864],[1.561,.278],[1.303,-.042],[1.041,-.131],[-1.258,-.097],[-1.573,.113]],1),'#774225',(o,a,r,l)=>{
        for(let j=0;j<4;j++)l('#4f291b',.019,[-1.903,.174*j],[.388,-.137+.177*j],[2.132,.28+.172*j])
        for(let j=0;j<6;j++)o('#c78846',-1.364+.513*j,.275,.021)
      })
      hull.rotation.x=.072*d
      patch(g,0,0,.45*d,soft([[-1.805,.739],[-.393,.524],[.848,.568],[2,.908],[1.938,.799],[.581,.38],[-.661,.437],[-1.764,.623]],1),lightWood)
    }
    block(g,0,.511,0,3.265,.067,.796,'#b66c3b')
    block(g,.028,.374,0,.083,2.973,.074,wood)
    trim(g,.972,1.016,.151,2.064,.086,wood,.059)
    patch(g,.073,1.111,.016,[[0,0],[.04,1.913],[.233,1.539],[1.783,.084]],'#fff1cb',(o,a,r,l)=>{
      for(let i=1;i<4;i++)l('#a3674961',.016,[i*.451,0],[0,1.839])
    })
    for(let j=0;j<5;j++)flags.push(patch(g,.061+.146*j,3.234,.044,[[-.011,.099],[.168,.132],[.18,-.091],[-.016,-.138]],'#c94631'))
    return {flags,ribs}
  })
  inFrame(g,...p.toArray(),k,roll)
  g.userData.parts.flags.forEach((f,j)=>f.position.y=3.219+.055*sin(4.431*s.now+j*.884))
  return g
}
function scenery(s,out,route){
  const g=s.use('distant countries',g=>{
    patch(g,0,0,-3.764,rect(17,8), '#85c7e0',null,0,62)
    const lands=group(g,0,1.431,-3.563)
    for(let j=0;j<8;j++){
      const shore=group(lands,-4.512+j*3.582,0,.057*j)
      patch(shore,0,0,0,soft([[-2.181,-.179],[-.844,.349],[.426,.239],[2.091,-.125]],1),'#8171a7')
      if(j%3===1){
        for(const d of sides)patch(shore,d*.539,.12,.04,[[-.787,0],[0,d>0?1.419:1.087],[1.041,0]],d>0?'#f1bd8d':'#c39792')
      }else for(let i=0;i<3;i++){
        const h=.625+.632*Math.abs(cos(i*2+j))
        const x=(i-1)*.573
        block(shore,x,.091,.038,.558,h,.213,j%2?'#a394c5':'#9d79b3')
        patch(shore,x,h+.087,.058,[[-.364,-.042],[0,.461],[.343,-.031]],'#695985')
        for(const d of sides)trim(shore,x+.093*d,h-.153,.178,.072,.164,'#fff0ca')
      }
    }
    for(let i=0;i<6;i++){
      const c=group(g,-5.176+i*2.077,3.383+.563*sin(i*7.917),-3.527)
      cloud(c)
      c.scale.setScalar(.526+.247*(i%2))
    }
    for(let i=0;i<4;i++){
      const q=[]
      for(let j=0;j<=55;j++)q.push([-8.217+.301*j,.068*sin(1.083*j+i)])
      patch(g,0,1.722-.387*i,-2.244+i*.621,[...q,[8.354,-2.782],[-8.233,-2.782]],['#7e74b2','#636cb1','#5a87b9','#4599c7'][i],null,0,78)
    }
    const m=patch(g,0,.173,.067,rect(18,8,0,-4),'#449ac7',null,0,64)
    m.rotation.x=-pi/2
    return {lands}
  })
  g.userData.parts.lands.position.x=-5.974*out-6.367*route
  for(let i=0;i<5;i++)surf(s,'light froth '+i,V((i-2)*2.978-.333*sin(s.t*1.794),.18+.082*cos(3*s.t+i),.878+.371*(i%3)),1.743,'#3b84b4')
}
function lantern(s,key,p,k=1,angle=0){
  const g=s.use('lantern '+key,g=>{
    const c='#48303a'
    disk(g,0,-.077,0,.122,.114,c,o=>o('#d99539',0,0,.076,.073))
    block(g,0,-.591,0,.299,.386,.239,'#ffca48')
    for(const d of sides){
      const panel=group(g,0,-.387,.124*d)
      disk(panel,0,-.036,0,.072,.146,'#fff2b7')
      for(const j of sides)trim(panel,j*.139,0,.008,.042,.463,c)
      patch(g,0,-.204,d*.157,[[-.249,-.034],[-.086,.103],[.086,.103],[.249,-.034]],'#9a5d31')
    }
    for(const y of [-.641,-.208])block(g,0,y,0,.449,.058,.349,c)
    trim(g,0,-.613,.178,.218,.027,'#ecba4d')
  })
  inFrame(g,...p.toArray(),k,angle)
  return g
}
const doorX=1.824,doorZ=-.627
function gate(s,w,knock=0,wet=1){
  const hinge=s.use('iron on oak',g=>{
    const panels=[]
    for(const d of sides){
      const m=group(g,.768*d,0,0)
      panels.push(m)
      const oak=group(m)
      oak.scale.x=-d
      for(let i=0;i<4;i++){
        const x=i*.193
        const top=x=>1.509+Math.sqrt(Math.max(0,.769**2-(.762-x)**2))
        const edge=Array.from({length:7},(_,j)=>[x+.193*j/6,top(x+.193*j/6)])
        patch(oak,0,0,0,[[x,0],...edge,[x+.193,0]],i%2?'#804429':'#713923',(o,a,r,l)=>{
          l('#422522',.016,[x,0],[x,2.43])
          l('#fff4b132',.019,[x+.126,0],[x+.071,1.256],[x+.076,1.932])
        })
      }
      for(const y of [.355,1.168,1.738]){
        patch(oak,0,y,.063,[[0,-.071],[.619,-.062],[.724,0],[.627,.078],[0,.074]],'#27212e')
        for(let i=0;i<4;i++)disk(oak,.061+i*.165,y,.092,.026,.026,'#796458')
      }
      disk(oak,.617,.922,.061,.082,.109,ink)
      const hook=group(oak,.617,.883,.131)
      for(let j=0;j<18;j++){
        const a=j*pi/9
        trim(hook,.104*sin(a),-.079+.106*cos(a),0,.061,.037,'#241922',-a)
      }
    }
    return {panels}
  })
  inFrame(hinge,doorX,floor,doorZ)
  for(const [j,m] of hinge.userData.parts.panels.entries())m.rotation.y=sides[j]*(w*1.632+.023*knock)
  const lamp=s.use('iron post',g=>{
    block(g,0,0,0,.431,.117,.359,ink)
    block(g,0,.113,0,.303,.193,.289,inkBlue)
    block(g,0,.256,0,.12,1.834,.118,ink)
    for(let i=0;i<3;i++)block(g,0,.326+i*.781,0,.177,.091,.169,inkBlue)
  })
  inFrame(lamp,4.408,floor,-.352)
  lantern(s,'street',V(4.408,2.961,-.352),1.478)
  if(!wet)return
  weather(s,'rain',wet,(x,y,z)=>x>1.027&&x<2.66&&z<-.403,-1.061,128)
  for(const d of sides){
    const x=3.949*d,z=1.412
    const puddle=s.use('in the rain '+d,g=>{
      patch(g,0,0,0,soft([[-1.031,.106],[-.703,.449],[-.512,.368],[-.232,.617],[.252,.541],[.509,.321],[.939,.311],[1.176,-.16],[.608,-.57],[-.177,-.441],[-.587,-.577]],2),'#594e8d').rotation.x=-pi/2
    })
    inFrame(puddle,x,floor+.054,z)
    for(let j=0;j<2;j++)ring(s,'rain at '+(j+2*d),V(x+.418*(j?1:-1),.159,z+.142*j),(s.t*1.763+j*.372)%1,.315,'#ccc2f4')
  }
  for(let j=0;j<2;j++){
    const c=s.use('cloud bank '+j,g=>{
      cloud(g,'#384176')
      const lip=group(g,.123,-.14,.018)
      lip.scale.setScalar(.917)
      cloud(lip,'#272e54')
    })
    inFrame(c,j?.181+.358*cos(tick(s,j)):-3.572+.577*sin(tick(s,j)),j?3.775:3.152,-2.196,j?1.294:1.684)
  }
}
function tick(s,j){return s.now*.462+.197*j}
function dripping(s,o,w){
  o.wet=true
  if(w<=0)return
  s.after(()=>{
    for(let j=0;j<6;j++){
      const u=(s.t*1.033+.493*j)%1,d=j%2?1:-1
      const p=head(o,.442*d,-.381+.08*(j%3),.124)
      p.y=mix(p.y,floor+.04,u*u)
      p.x+=.106*u*d
      const drop=s.use('dripping '+j,g=>patch(g,0,0,0,soft([[0,.092],[-.046,-.031],[-.046,-.078],[.057,-.081],[.048,.002]],2),'#8ad5f9'))
      inFrame(drop,...p.toArray(),w*arc(u))
      if(u>.88)ring(s,'purl '+j,V(p.x,.1,p.z),(u-.88)/.12,.113)
    }
  })
}
function storm(s){
  const {t,over,beat,at,until}=s
  const walk=over(1,-.164,.707)
  const inside=over(1,.626,1.013)
  const c=s.actor('c',-4.716,.701,1.212)
  go(c,doorX,.939,walk,2.775)
  go(c,doorX,-1.901,inside,3.14)
  c.absent=inside>.853
  const rain=over(2,-.086,.421)
  const lightning=until(2)+.001
  const flash=arc(clamp((t-lightning+.183)/.741))+.485*arc(clamp((t-lightning-.631)/.603))
  if(flash>0){
    const bolt=s.use('electric sky',g=>patch(g,0,0,0,[[.079,.08],[-.381,-.737],[-.044,-.666],[-.441,-1.874],[.521,-.44],[.138,-.499],[.588,.061]],'#ffc65a'))
    inFrame(bolt,-2.977,3.387,-2.012,1.269*flash)
    dim(s,.296*flash,'#faeab8')
  }
  const b=s.actor('b',-4.027,1.737,1.018)
  const approach=over(2,.107,1.045)
  const reach=over(3,-.011,.87)
  b.absent=inside<.859
  go(b,-2.413,1.448,approach,1.104)
  go(b,doorX-.894,-.389,reach,2.209)
  b.run=.824*arc(reach)
  b.nod+=.121*rain
  b.sad=.784
  b.lean+=.15*rain
  b.tilt+=.039*sin(t*18.391)*rain
  const brace=1-ease(reach,.619,.915)
  both(b,.077,1.105,.267,brace,'hold')
  arm(b,-1,.153,1.431,.358,flash,'open')
  startle(b,.677*flash)
  const raps=[-.48,-.257,-.059,.223,.459,.738]
  let hand=0
  for(const [j,k] of raps.entries()){
    const delta=t-at(4)-k
    const w=pulse(delta,-.013,.017,.096)
    hand=Math.max(hand,w)
    if(j===0||j===3)halo(s,'knock '+j,V(doorX-.292,1.239,-.442),clamp(delta/.395),gold,5,.288)
  }
  const touch=beat(4,-.163,.256,.465)
  b.twist=.488*touch
  b.yaw+=.119*touch
  b.focus+=.673*touch
  const p=V(doorX-.291,1.203,doorZ+.092+.206*(1-hand))
  grasp(b,-1,p,touch)
  b.shut=.442*touch
  const peek=over(4,.332,.762)
  b.yaw-=.822*peek
  b.nod-=.264*peek
  b.look=1
  dripping(s,b,rain)
  gate(s,over(1,.266,.584)-over(1,.931,1.229),hand,rain)
}
function welcome(s){
  const {t,over,beat,at}=s
  const opening=over(1,-.024,.291)
  const enter=over(6,.031,.913)
  gate(s,opening*(1-.764*over(6,.878,1.223)),0,1-.489*over(5,.268,1))
  const b=s.actor('b',doorX-.894,-.389,1.397)
  const retreat=over(1,-.091,.451)
  go(b,-.992,1.235,retreat,.917)
  b.yaw=1.397-.48*retreat
  b.sad=.591*(1-over(4,-.137,.142))
  const shake=beat(3,.137,.61)
  b.tilt=.036*sin(t*19.17)*shake
  both(b,.117,1.052,.267,shake,'hold')
  b.shut=beat(3,.426,.596)
  b.nod+=.169*shake
  b.joy=.696*beat(4,.082,.323)+.417*over(5,.264,.676)
  const tell=beat(4,.317,.916)
  arm(b,-1,.067,1.068,.222,tell,'open')
  b.lean+=.217*arc(over(5,.327,.867))
  go(b,doorX,1.212,ease(enter,0,.517),2.632)
  go(b,doorX,-2.216,ease(enter,.491,1),3.124)
  b.absent=enter>.941
  dripping(s,b,1-enter)
  const queen=s.actor('d',doorX+.156,-1.476,.232)
  const king=s.actor('a',doorX-.078,-1.494,-.073)
  const exit=over(1,.179,.831)
  go(king,doorX-.069,1.402,ease(exit,0,.483),-.953)
  go(king,.217,.712,ease(exit,.476,1),-.899)
  const follow=over(1,.431,.914)
  go(queen,doorX+.036,1.423,ease(follow,0,.677),.766)
  go(queen,3.229,1.168,ease(follow,.669,1),-.898)
  king.yaw=-.231-.713*ease(exit,.231,.931)
  queen.yaw=.044+.682*arc(follow)-.967*ease(follow,.685,1)
  king.absent=exit<=.124;queen.absent=follow<.117
  king.scale=.886+.084*exit
  queen.scale=.918+.082*follow
  king.nod+=.174*beat(2,.211,.768)
  king.surprise=beat(2,.078,.856)
  const glance=beat(3,.109,.814)
  king.lean+=.168*glance
  king.focus-=.193*glance
  const invite=beat(5,.082,.883)
  queen.focus-=.166*(1-enter)
  queen.lean+=.162*invite
  arm(queen,-1,.594,1.038,.361,invite,'open')
  for(const [a,d] of [[king,-1],[queen,1]]){
    const lift=a===queen?invite:glance
    arm(a,d,.287+.14*ease(a===queen?follow:exit,.366,.833),1.137+.136*lift,.367,1,'hold')
    if(!a.absent)s.after(()=>lantern(s,a.ch,wrist(a,d),.861,.093*sin(t*3.59+a.phase)))
  }
  king.yaw+=1.701*enter
  king.focus-=.161*(1-enter)
  king.look=-1+2*enter
  king.joy=.724*beat(5,.158,.852)
  const wait=over(6,.579,1.213)
  queen.yaw+=.781*wait
  queen.look=-1+wait
  queen.tilt-=.136*beat(6,.696,.92)
  queen.nod+=.109*wait
  arm(queen,-1,.106,1.276,.287,wait,'hold')
  queen.wink=beat(7,.614,.746,.103)>.271?1:0
  queen.joy=.388+.294*invite-.041*wait
  queen.lean+=.157*beat(7,.36,.912)
  if(t>at(7))halo(s,'wink',headStatic(queen),s.progress(7,.695,2.331),gold,4,.239)
}
function headStatic(o){return V(o.x+.429,1.928,o.z+.393)}


const platform=-.328,depth=-.714,top=.362,thickness=.109,duvet=.084
const roof=top+20*thickness+4*duvet
const sheetColors=['#e6a53b','#fff1d3','#e85f38','#eb8492','#57b99f','#b38acf']
const nook=V(-.921,top+.052,depth+.667)
function pearl(s,p,k=1){
  const g=s.use('one garden pea',g=>{
    folds(s.H)(g,0,0,0,'#28533a',[[-.064,.027],[-.028,.069],[.034,.069],[.065,.036]])
    disk(g,0,0,.082,.073,.073,'#3e7c3b',o=>o('#99c449',-.029,.027,.039,.037))
  })
  return inFrame(g,...p.toArray(),k)
}
function vines(s){
  const g=s.use('climbing pea vines',g=>{
    for(const d of sides)block(g,.334*d,0,0,.068,2.455,.079,lightWood)
    for(let j=0;j<4;j++)block(g,0,.224+.629*j,.037,.805,.059,.076,wood)
    const q=group(g,0,.081,.112)
    for(let j=0;j<18;j++){
      const a=j*.626
      const x=.129*sin(a),y=.128*j,z=.012*sin(j)
      trim(q,x,y,z,.029,.203,pine,-.571*cos(a))
      if(j%2===1){
        const d=j%4===1?-1:1
        patch(q,x,y,z+.038,leaf(.392,.351),j%3===1?'#619452':pine).rotation.z=d*1.066
      }
      if(j%5===0){
        const p=group(q,x,y,.112)
        p.rotation.z=.543*(j%2?1:-1)
        patch(p,0,0,.008,soft([[0,.131],[-.084,.024],[-.072,-.312],[.053,-.459],[.109,-.03]],1),'#468042')
        for(let m=0;m<3;m++)disk(p,.012,-.047-.104*m,.032,.056,.051,'#9dbf42',o=>o('#dfed96',-.019,.028,.017))
      }
    }
  })
  inFrame(g,-4.914,floor,-.907)
}
function bed(s){
  vines(s)
  const g=s.use('bed planks',g=>{
    for(const d of sides)for(const j of sides){
      const m=group(g,1.708*d,0,.613*j)
      const high=d<0?.934:.561
      block(m,0,0,0,.126,high,.147,boardColor)
      trim(m,0,high-.063,.081,.138,.039,'#c58c41')
      folds(s.H)(m,0,high+.047,0,wood,[[-.069,.059],[.021,.091],[.096,.038]])
    }
    for(let j=0;j<7;j++){
      block(g,-1.417+.469*j,.189,0,.456,.091,1.346,j%2?'#ad6c3e':'#c48652')
    }
    block(g,0,.121,.639,3.463,.143,.133,boardColor)
    trim(g,0,.24,.712,3.417,.019,lightWood)
    for(const d of sides)block(g,-1.706,.27+.268*(d+.8),0,.127,.169,1.202,wood)
  })
  inFrame(g,platform,floor,depth)
}
function mattress(g,j){
  const quilt=j>=20
  const c=quilt?'#fff9f4':sheetColors[j%6],r=quilt?duvet:thickness
  const width=3.239
  block(g,0,.009,0,width,r-.013,1.306,c)
  const contour=[]
  const curve=x=>(quilt?.024:.011)*cos(x*(quilt?6.119:3.791)+j*.606)
  for(const d of sides)for(let v=0;v<=32;v++){
    const x=1.612*d*(1-v/16)
    contour.push([x,d*(r*.511+.008)+curve(x)])
  }
  patch(g,0,r*.5,.66,soft(contour,1),c,(o,a,rect,l)=>{
    const w=j%6
    if(quilt){
      for(let m=0;m<9;m++)l('#c4babe',.006,[-1.772+.38*m,-.068],[-1.659+.38*m,.048])
      return
    }
    for(let m=0;m<17;m++){
      const x=.191*(m-8),y=curve(x)
      if(!w)a(cream,[[x-.028,y],[x,y+.031],[x+.029,y],[x,y-.031]])
      if(w===1){
        for(const d of sides)o('#dc8991',x+d*.015,y+.013,.021,.019)
        a('#dc8991',[[x-.035,y+.011],[x,y-.033],[x+.036,y+.011]])
      }
      if(w===2)rect('#f39d50',x-.042,-.098,.089,.19)
      if(w===3)o(ivory,x,y,.025)
      if(w===4)l('#dbf2d3',.029,[x-.104,y],[x+.104,curve(x+.103)])
      if(w===5){
        for(let n=0;n<5;n++)o(cream,x+.022*sin(1.257*n),y+.022*cos(1.257*n),.014)
        o(gold,x,y,.013)
      }
    }
  },0,274)
}
function cover(s,key,p,k,angle=0){
  const a=s.use('bolster '+key,g=>{
    block(g,0,.032,0,.794,.192,.753,cream)
    patch(g,0,.139,.381,soft([[-.456,.147],[-.212,.096],[.366,.111],[.441,.171],[.397,.036],[.426,-.156],[.216,-.121],[-.293,-.116],[-.446,-.17],[-.392,.021]],1),'#fff8de',(o,a,r,l)=>{
      r(pine,-.297,-.143,.064,.281)
      l('#cdac79',.011,[-.413,-.109],[-.207,-.064],[.186,-.072],[.418,-.122])
    })
    const band=block(g,-.264,.219,0,.072,.012,.781,pine)
  })
  return inFrame(a,...p.toArray(),k,angle)
}
function firstPad(s,u,w=1){
  const g=stack(s,0)
  const p=V(2.182,1.643,-.936).lerp(V(platform,top,depth),u)
  p.y+=.798*arc(u)
  inFrame(g,p.x,p.y,p.z,w,mix(1.281,0,u))
}
function stack(s,j){
  return s.use('mattress '+j,g=>mattress(g,j))
}
const rungHeight=(roof-floor)/rungs
const footX=1.989,edge=1.103,slant=(footX-edge)/(roof-floor)
const rungY=j=>floor+j*rungHeight
const rungX=j=>footX-j*rungHeight*slant
const ladderZ=.306,ladderAngle=-.739
function ladder(s,u=1){
  if(u<=0)return
  const a=s.use('eleven rungs',g=>{
    const p=group(g)
    for(const d of sides){
      const m=block(p,-.417,0,.306*d,.092,roof+.347,.09,'#6a3821')
      m.rotation.z=Math.atan(slant)
      m.position.x=0
      m.scale.y*=Math.sqrt(1+slant*slant)
    }
    for(let j=1;j<=rungs;j++){
      const x=-j*rungHeight*slant
      const m=block(p,x,j*rungHeight-.061,0,.181,.061,.688,'#a76738')
      disk(p,x,j*rungHeight-.031,.384,.021,.021,'#e3aa55')
    }
    return {p}
  })
  inFrame(a,footX,floor,ladderZ,Math.min(1,u*3),-1.833*(1-u))
  a.userData.parts.p.rotation.y=ladderAngle
}
function stackAt(s,howMany=24,move=null){
  for(let j=0;j<howMany;j++){
    const p=V(platform,top+Math.min(20,j)*thickness+Math.max(j-20,0)*duvet,depth)
    const g=stack(s,j)
    const {k=1,angle=0,squash=1}=move?.(j,p)||{}
    inFrame(g,...p.toArray(),k,angle)
    g.scale.y*=squash
  }
}
function secret(s){
  const {over,beat,t,at}=s
  bed(s)
  const d=s.actor('d',-3.491,1.036,.781)
  const arrive=over(1,-.193,.49)
  go(d,-2.367,.91,arrive,.683)
  const one=over(1,.196,.487),pillow=over(1,.426,.68),sheet=over(1,.711,.937)
  const show=beat(2,.073,.362)
  firstPad(s,0,sheet)
  const huge=beat(2,.473,.883)
  point(d,1,huge,.16)
  d.yaw+=.508*huge
  lookUp(d,.447*huge)
  const check=over(3,.044,.768),hush=beat(3,.692,.982)
  d.yaw-=1.487*arc(check)
  d.look-=1.779*arc(check)
  arm(d,-1,.174,1.244,.357,hush,'hold')
  d.wink=hush>.689?1:0
  const lift=over(4,.027,.368)
  go(d,-1.391,.613,lift,1.633)
  d.yaw-=.55*lift
  const drop=clamp((t-at(4)-2.019)/.7)
  const sneak=beat(4,.351,.66)
  d.twist+=.428*sneak
  bend(d,sneak,.911)
  const proud=beat(4,.718,.988)
  d.joy=.691*proud
  d.tilt+=.16*proud
  arm(d,1,.366,.968+.253*show-.192*sneak,.321,(1-drop)*(1-huge),'hold')
  const p=V(1.131,top+.071,-.711)
  s.after(()=>{
    const seed=wrist(d,1).add(V(.014,-.07,.072))
    if(huge>0)seed.lerp(wrist(d,-1).add(V(0,-.058,.084)),huge)
    seed.lerp(nook,drop)
    seed.y+=.189*arc(drop)+.103*arc(clamp((t-at(4)-2.719)/.381))
    pearl(s,seed,one*(1.291+.562*show-.291*drop))
    halo(s,'tiny',seed,over(2,.049,.29),gold,5,.276)
    halo(s,'board',seed,s.progress(4,.673,2.716),gold,6,.271)
    cover(s,'top',p,.967*pillow,1.09)
  })
}
function build(s){
  const {at,t,over,beat}=s
  bed(s)
  const d=s.actor('d',-1.395,.613,1.069)
  go(d,-2.857,.423,over(1,.07,.687),1.041)
  d.yaw=.885
  d.tilt-=.116*beat(2,.17,.728)
  d.nod+=.15*beat(1,.473,.936)
  d.joy=.411
  point(d,1,beat(2,.31,.847),.079)
  const high=over(4,.231,.891)
  lookUp(d,.696*high)
  pearl(s,nook)
  const first=ease(t,counting(at,0)-1.309,counting(at,0))
  firstPad(s,first)
  const lift=over(1,.303,.617)-over(2,.129,.48)
  const fold=over(6,.673,1.047)
  const pillow=V(1.131,top+.071,-.711)
  const take=over(1,.553,1.048)
  pillow.lerp(V(-2.951,floor+.031,-.627),take)
  pillow.y+=1.181*arc(take)
  pillow.lerp(V(platform-.794,roof,depth),fold)
  pillow.y+=1.363*arc(fold)
  cover(s,'top',pillow,.967,1.09*(1-take)-.191*arc(fold))
  let push=lift*.566
  for(let j=1;j<24;j++){
    const quilt=j>=20
    const land=quilt?at(6)+.639+.636*(j-20):counting(at,j)
    const flight=quilt?1.188:.947
    if(t<land-flight)continue
    const u=clamp(1+(t-land)/flight)
    const press=arc(clamp((t-land)/.327))
    const g=stack(s,j)
    const start=V(d.x+.323,1.011+.488*high,.866)
    const end=V(platform,top+Math.min(j,20)*thickness+Math.max(0,j-20)*duvet,depth)
    const q=start.lerp(end,1-(1-u)**2)
    const bob=arc(u)
    q.y+=bob*(.813+.557*high)-.034*press
    const k=ease(u,0,.401)
    inFrame(g,...q.toArray(),k,(j%2?-.143:.098)*bob)
    g.scale.y*=1-.218*press
    if(!quilt)push=Math.max(push,arc(clamp(u*2.161)))
  }
  both(d,.312,1.077+.396*push,.388,push,'open')
  const light=beat(5,.022,.34)
  d.joy+=.316*light
  d.tilt-=.11*light
  both(d,.351,1.394,.247,light,'open')
  if(high>0)stars(s,'upper',V(-.275,3.013,-.343),over(5,-.06,.748),4,cream,1.163)
  const tuck=beat(6,.169,.746)
  both(d,.392,1.324,.318,tuck,'open')
  const roll=over(7,.534,.909)
  point(d,1,beat(7,.369,.867),.281)
  ladder(s,roll)
}


// Feet touch each rung at its upper edge. A foot stays there until
// the opposite foot is secure. On the way down the same contacts run
// in reverse, including the short step that brings the feet together.
function rail(n,z=0,back=0){
  const x=-n*rungHeight*slant+back
  return V(footX+cos(ladderAngle)*x+sin(ladderAngle)*z,rungY(n),ladderZ+cos(ladderAngle)*z-sin(ladderAngle)*x)
}
const front=ladderAngle-pi*.5
function climb(s,b,index,w){
  if(w<=0)return
  const j=Math.min(rungs,Math.floor(index))
  const u=index-j
  const left=j%2===0
  const settle=ease(u,.033,.965)
  const low=mix(Math.max(0,j-1),j,settle)
  const high=mix(j,Math.min(rungs,j+1),settle)
  const center=rail(low,0,.214)
  b.x=mix(b.x,center.x,w);b.y=mix(b.y,center.y-.048,w);b.z=mix(b.z,center.z,w)
  b.yaw=mix(b.yaw,front,w)
  b.look=-1
  b.twist=.543*sin(front)*w
  b.lean+=.207*w
  b.nod-=.149*w
  b.focus+=1.119*w
  b.tilt+=.061*sin(index*pi)*w
  b.resting=.473*w
  const feet=[]
  for(const d of sides){
    const swing=left===(d<0)
    const old=Math.max(0,j-1),next=Math.min(rungs,j+1)
    const n=swing?mix(old,next,settle):j
    const p=rail(n,d*.109,.071+(swing?.17*arc(settle):0))
    const lift=swing?.046*arc(settle):0
    p.y+=lift
    feet.push(p)
    const move=swing?j:mix(old,next,ease(u,0,.783))
    const fix=Math.min(rungs+1.056,move+3.414)
    const contact=rail(fix,d*.278,.053+(swing?0:.076*arc(settle)))
    const free=1-ease(high,8.207,11.017)
    contact.y+=.064
    grasp(b,d,contact,w*free)
    if(free<1)arm(b,d,.331,.83+.244*free,.368,w*(1-free),'hold')
  }
  s.after(()=>{
    const {root,rig}=b.obj
    for(const [n,l] of rig.limbs.entries()){
      const p=root.worldToLocal(feet[n]).add(V(0,rig.measure.ankle,0))
      l.legError=l.leg.aim(l.support.clone().lerp(p,w),0)
    }
  })
}
function furnished(s){
  bed(s)
  stackAt(s)
  pearl(s,nook)
  ladder(s)
  cover(s,'top',V(platform-.794,roof,depth),.967)
}
function bedtime(s){
  const {t,at,over,beat}=s
  furnished(s)
  const entry=over(1,-.114,.794)
  const d=s.actor('d',-4.08,1.149,.819)
  go(d,-2.897,.301,entry,.904)
  d.joy=.545
  const b=s.actor('b',-2.76,1.473,.664)
  go(b,2.841,.983,entry,-1.037)
  const high=beat(2,.503,.939)
  const bottom=beat(2,.082,.319)
  point(d,1,high,.297);point(d,1,bottom,-.217)
  d.nod+=.327*bottom
  b.surprise=.811*arc(ease(t,at(1)+3.667,at(2)+2.12))
  const prep=over(2,.43,.973)
  const land=rail(0,0,.214)
  go(b,land.x,land.z,prep,front)
  lookUp(b,.994*high+.58*beat(1,.7,.91))
  const k=clamp((t-at(3)-.381)/(.414*(rungs+1)))*(rungs+1)
  const up=over(3,.934,1.133)
  const grip=over(3,-.073,.053)*(1-up)
  if(up>0){
    b.x=mix(rail(rungs).x,.756,up)
    b.y=roof+.081*arc(up);b.z=mix(rail(rungs).z,depth,up)
    b.yaw=-.491
    b.joy=.859*beat(4,.053,.988)
    wave(b,1,over(4,.24,.948))
  }
  climb(s,b,k,grip)
  const raise=over(3,.211,.879)
  lookUp(d,.834*raise+.758*high)
  d.nod+=.084*sin(s.now*6.31)*arc(raise)
  d.shut=.711*beat(4,.111,.338)
  wave(d,1,over(4,.031,.724))
}

function restless(s){
  const {at,step,beat,t,over}=s
  bed(s)
  ladder(s)
  const sit=over(1,.022,.346),lieDown=over(1,.321,.893)
  const perch=sit*(1-lieDown)
  const left=over(2,.189,.408)-over(2,.631,.853)
  const right=over(5,.094,.287)-over(5,.511,.687)
  const back=left+right
  const fidget=arc(back)
  const complain=beat(3,.059,.823,.566)
  const press=beat(4,.023,.874,.471)
  const tired=over(5,.724,.967)
  let poke=0
  for(let k=0;k<3;k++){
    const u=clamp((t-at(4)+.163-k*1.629)/1.66)
    const strength=arc(u)
    if(!strength)continue
    const pulse=clamp((u-.601)/.361)
    poke+=arc(pulse)
    const p=nook.clone()
    p.y+=.023+.712*ease(u,.01,.344)+1.714*ease(u,.287,.649)
    p.z=.157
    for(let j=0;j<4;j++){
      const a=s.use('pea trace '+j,g=>patch(g,0,0,0,petal(4,0,0,.037,.045,.09),'#ecf899'))
      inFrame(a,p.x+.149*sin(j+12*u),p.y-.083*j,p.z,strength*(1-.139*j))
    }
    halo(s,'pinch '+k,V(nook.x,roof+.109,-.006),pulse,'#ffe282',5,.48)
  }
  pearl(s,nook,1+press*(.471+.411*sin(t*5.264)))
  // Each layer follows the pressure just after the one underneath.
  // The little traveling ridge can be read without leaving the wide shot.
  stackAt(s,24,(j,p)=>{
    const phase=(t-at(4)+.163-.043*j)%1.629
    const wave=t>at(4)-.163+.043*j?arc(clamp(phase/.614))*press:0
    const h=(j/23)**2
    p.y+=.019*wave
    p.x+=h*.034*fidget*sin(t*5.39)
    return {angle:-.033*wave+.018*h*fidget*sin(t*4.142)}
  })
  const pillow=V(platform-.794,roof-.039*lieDown+.054*poke,depth)
  cover(s,'top',pillow,.967,-.038*lieDown)
  const b=s.actor('b',.756,depth,-.491,roof)
  b.rotationOrder='ZXY'
  const tilt=Math.max(complain*.57,tired*.611,poke*.421)
  const shift=.169*fidget
  b.x-=.417*sit+.084*lieDown-.047*back
  b.seat=perch
  b.down=.302*perch
  b.y+=.234*lieDown-.084*arc(lieDown)+.074*fidget+.131*poke
  b.roll=lieDown*(1.328-.332*tilt+.041*sin(1.961*t))
  b.yaw+=lieDown*(.577-pi*back+.268*fidget)
  b.z+=shift
  b.look=1-2*left
  b.shut=lieDown*(1-.897*complain-.612*press-.639*tired)
  b.sad=over(2,.034,.325)
  b.surprise=poke
  b.tilt+=.147*fidget+.077*sin(t*8.131)*poke
  b.focus-=.354*fidget
  b.nod+=.04*complain-.218*lieDown
  arm(b,-1,.435,.648,.063,perch,'open')
  both(b,.143,.909,.371,lieDown,'hold')
  arm(b,1,.224,1.392,.306,fidget,'hold')
  arm(b,-1,.15,1.071,.201,complain,'hold')
  arm(b,1,.331,.779,.247,poke,'open')
  b.leap=.297*fidget
  if(lieDown>0)s.after(()=>{
    const {root,rig}=b.obj
    for(const l of rig.limbs){
      const p=l.foot.getWorldPosition(V())
      p.y=mix(p.y,roof+.089+.144*ease((l.s*cos(pi*back)+1)/2,.069,.976)+.106*fidget,lieDown)
      l.legError=l.leg.aim(root.worldToLocal(p).add(V(0,rig.measure.ankle,0)),0)
    }
  })
  const breeze=s.use('candle in window',g=>{
    const q=group(g)
    trim(q,0,0,0,.043,.116,'#ffcb5b')
    patch(q,0,0,.016,leaf(.129,.273),'#fff1b7')
    return {q}
  })
  inFrame(breeze,...s.sight(.054,.516,-3.088).toArray(),.717+.111*cos(t*8.231),.117*sin(t*5.171))
}
function morning(s){
  const {at,t,over,beat,step}=s
  furnished(s)
  const child=s.actor('b',.756,depth,-.954,roof)
  const count=rungs+1
  const k=count*(1-clamp((t-at(1)-.116)/(.298*count)))
  const first=over(1,-.109,.039)
  const last=over(1,.931,1.073)
  const remove=over(2,-.033,.401)
  const home=rail(0,0,.214)
  child.x=mix(child.x,home.x,last)
  child.y=mix(child.y,home.y,last)
  child.z=mix(child.z,home.z,last)
  child.yaw=mix(child.yaw,-.692,last)
  go(child,2.714,1.029,remove,-.869)
  climb(s,child,k,first*(1-last))
  const yawn=beat(2,.36,.827,.484)
  const talk=beat(6,.069,.914)
  const eyes=over(1,.684,.982)
  child.shut=Math.min(.94,eyes*(.34+.694*yawn+.51*beat(6,.513,.779)))*(1-over(7,.207,.866))
  child.surprise=.912*yawn
  child.sad=.586*eyes*(1-over(7,.114,.482))
  child.nod+=.134*eyes-.368*yawn+.051*sin(t*2.911)*talk
  child.tilt+=.113*yawn
  arm(child,-1,.091,1.276,.352,yawn,'hold')
  arm(child,1,.068,1.039,.241,yawn,'open')
  const d=s.actor('d',-2.813,.258,.971)
  const prince=s.actor('c',-4.137,-.091,.638)
  const greet=over(3,-.159,.814)
  go(prince,-2.129,1.373,greet,.772)
  go(d,.402,1.468,greet,.857)
  const listen=arc(over(4,.064,.998))
  d.lean+=.258*listen
  d.joy=.403+.24*beat(5)
  arm(d,1,.527,1.121,.391,beat(5,.067,.722),'open')
  const sore=beat(6,.376,.699)
  arm(child,-1,.062,1.089,.283,talk,'hold')
  arm(child,1,.322,.772,-.157,sore,'hold')
  child.twist-=sore*.227
  child.lean+=.221*sore
  const shock=beat(7,.231,.719)
  startle(d,shock)
  d.twist-=.29*shock
  const recognize=over(8,.478,.883)
  const explain=beat(8,.057,.462)
  d.yaw-=1.423*explain
  point(d,-1,explain,-.286)
  d.joy+=.39*recognize
  prince.joy=.722*recognize
  prince.surprise=.723*shock
  both(prince,.134,1.089,.369,explain,'hold')
  const gather=over(9,-.142,.625),press=over(9,.494,.762)
  go(d,.914,1.434,gather,.897)
  go(child,1.739,1.642,gather,-1.056)
  child.joy=.853*press
  child.shut=Math.max(child.shut,.854*press)
  d.nod+=.066*press
  child.nod-=.192*press
  child.focus+=.253*press;d.focus-=.068*press
  d.tilt+=.079*press
  d.twist=.385*press;child.twist-=.306*press
  child.tilt-=.112*press
  d.lean+=.016*press
  child.lean+=.022*press
  const join=over(9,.421,.714)
  if(join>0){
    const mid=(child.x+d.x)*.5
    grasp(d,1,V(mid+.189,.941,1.551),join)
    grasp(d,-1,V(mid-.042,1.027,1.813),join)
    grasp(child,-1,V(mid-.109,1.053,1.467),join)
    grasp(child,1,V(mid+.054,.896,1.861),join)
  }
  for(let j=0;j<2;j++){
    const hop=over(10,.118+.401*j,.495+.401*j)
    jump(prince,hop,.486-.062*j)
    both(prince,.547,1.364,.244,Math.min(1,arc(hop)*1.4),'open')
  }
  go(prince,-.394,1.349,over(9,.146,.914),.397)
  if(t>at(10))halo(s,'hooray',V(prince.x,prince.y+1.615,prince.z-.31),over(10,.112,.907),gold,8,.941)
}


function bunting(s){
  const g=s.use('two festival strings',g=>{
    const flags=[]
    for(const d of sides){
      const line=group(g,d*3.11,4.387,-2.579)
      const poles=Array.from({length:13},(_,j)=>V(j*.528-3.168,-.702*arc(j/12),0))
      for(let j=0;j<12;j++){
        const a=poles[j],b=poles[j+1]
        const thread=block(line,0,0,0,.021,1,.022,'#905226')
        axis(thread,a,b)
        const tab=group(line,...a.clone().lerp(b,.5).toArray())
        tab.rotation.z=Math.atan2(b.y-a.y,b.x-a.x)
        const color=[gold,rose,'#335792',ivory][(j+d+1)%4]
        const flag=patch(tab,0,0,.02,[[-.233,0],[.233,0],[.021,-.457]],color)
        if(j%4===1)patch(tab,0,-.134,.054,petal(5,0,0,.063,.063,.091),gold)
        flags.push(tab)
      }
    }
    return {flags}
  })
  for(const [j,m] of g.userData.parts.flags.entries())m.rotation.x=.201+.271*sin(3.562*s.t+j*.652)
}
function courtyard(s){
  bunting(s)
  const arch=s.use('rose arch',g=>{
    for(const d of sides){
      block(g,d*.806,0,0,.119,1.963,.128,'#ecd495')
      block(g,d*.806,0,0,.34,.186,.328,'#e1b682')
    }
    for(let j=0;j<25;j++){
      const a=Math.min(pi,Math.max(0,(j-8)*pi/8))
      const x=-.809*cos(a),y=.196+.215*Math.min(8,j,24-j)+.833*sin(a)
      const m=group(g,x,y,.011*(j%3))
      m.rotation.z=-a
      for(const d of sides)trim(m,.093*d,-.078,.078,.029,.272,pine,-1.122*d)
      trim(m,0,0,.067,.041,.37,fern)
      block(m,0,-.188,0,.119,.362,.091,'#faedbe')
      for(const d of sides)patch(m,.093*d,-.147,.08,leaf(.223,.325),d>0?fern:pine).rotation.z=-.917*d
      if(j%3!==0){
        const r=group(m,.067*(j%2?1:-1),0,.133)
        for(let i=0;i<5;i++)disk(r,.081*sin(i*1.2566),.081*cos(i*1.2566),.009*i,.102,.086,j%3===1?'#e8465e':'#ff96a0')
        disk(r,0,0,.067,.096,.084,'#c9295a',o=>o('#ffc0a5',-.019,.014,.044))
      }
    }
  })
  inFrame(arch,-4.222,floor,-1.289,1.061)
  const fountain=s.use('fountain of flowers',g=>{
    const f=folds(s.H)
    for(const [y,r] of [[.087,.815],[.95,.513]]){
      f(g,0,y-.053,0,'#d2c49e',[[0,.367*r],[.159,.617*r],[.339,r],[.444,r]])
      f(g,0,y+.314,0,'#f5e7ce',[[0,1.064*r],[.101,1.054*r]])
      f(g,0,y+.429,0,'#958fcf',[[0,.916*r],[.014,.921*r]])
      f(g,0,y+.443,0,'#ab996c',[[0,.146],[.099,.117],[.302,.105],[.454,.206]])
    }
    const drops=[]
    for(let j=0;j<10;j++)drops.push(patch(g,0,0,0,leaf(.156,.271),'#66b2e2'))
    return {drops}
  })
  inFrame(fountain,4.238,floor,-1.024,.969)
  for(const [j,m] of fountain.userData.parts.drops.entries()){
    const u=(s.t*1.187+.5912*j)%1
    m.position.set(.512*u*sin(j*2.336),1.746+.517*arc(u)-.398*u,.216*cos(4.187*j))
    m.scale.setScalar(arc(u))
    m.rotation.z=.918*cos(j)*u
  }
  for(let j=0;j<9;j++)flower(s,'garden '+j,V(-4.998+j*.241,floor,1.077+.216*sin(j)),.463+.138*(j%3),j%3?'tulip':'daisy',[cream,'#df2949','#eea122'][j%3],1,1)
}
function showCase(s,u){
  if(u<=0)return
  const g=s.use('glass vitrine',g=>{
    const lid=group(g,0,2.167,-.39)
    for(const d of sides){block(lid,0,0,.39+d*.396,1.16,.034,.066,'#f4c461');block(lid,.545*d,0,.391,.06,.034,.818,'#f3bf53')}
    block(lid,0,.046,.764,.241,.049,.057,'#c78b2a')
    block(g,0,0,0,1.046,.728,.808,'#6d4032')
    block(g,0,.718,0,1.186,.122,.951,'#cf8d35')
    block(g,0,.826,0,1.111,.047,.92,'#f6df86')
    for(const d of sides){
      for(const z of [-.389,.393])block(g,.522*d,.876,z,.038,1.296,.038,'#d7e9ec')
      for(const y of [.891,2.167]){
        block(g,0,y,d*.383,1.059,.027,.032,ivory)
        block(g,d*.522,y,0,.036,.029,.795,'#e1f1f6')
      }
    }
    block(g,0,1.021,-.408,1.012,1.124,.041,'#b8cddd')
    trim(g,.336,1.513,.423,.044,.623,'#e5eff4',-.237)
    trim(g,-.386,1.092,.417,.062,.393,'#e2faf5',-.318)
    disk(g,0,.394,.423,.214,.17,gold,o=>o('#886638',0,0,.156,.128))
    patch(g,0,.393,.446,petal(5,0,0,.047,.061,.118),'#ebbb6c')
    block(g,0,.877,0,.439,.127,.347,'#923255')
    block(g,0,1.001,0,.528,.032,.433,'#d89540')
    return {lid}
  })
  inFrame(g,0,floor,1.245)
  g.scale.y=u
  const shutter=1-s.over(6,.026,.427)
  g.userData.parts.lid.rotation.x=-.857*shutter
  const p=V(0,floor+u*1.231+.53*arc(u),1.317)
  pearl(s,p,2.682*ease(u,.353,1))
  const glow=s.over(6,.036,.899)
  sparks(s,'museum',p.clone().add(V(0,.207,.117)),glow,.896,12)
  halo(s,'pea glow',p,s.over(6,.162,.678),cream,6,.39)
}
function garden(s){
  const {over,beat}=s
  courtyard(s)
  const arrive=over(1,-.104,.663),join=over(2,.012,.411)
  const part=over(5,-.097,.873)
  const dance=beat(4,.116,.906)
  weather(s,'cherry',.877*beat(4,.152,.781,1.66),null,.831,55)
  const prince=s.actor('c',-.653,-1.753,.148)
  const b=s.actor('b',.611,-1.956,-.277)
  const king=s.actor('a',-2.426,-.513,.426)
  const d=s.actor('d',2.439,-.396,-.422)
  for(const [a,side] of [[b,1],[prince,-1]]){
    go(a,side*.727,.388,arrive,-.511*side)
    a.x-=.161*side*join
    a.joy=.34+.322*join
    a.look=-side
    a.nod+=.088*arc(arrive)
    if(part>0){
      go(a,side*1.371,.944,part,-.611*side)
      a.yaw=-.503*side
      a.nod+=.196*part
    }
    a.tilt-=.089*side*dance
    wave(a,side,over(7,-.26,1.751))
  }
  prince.joy-=.541*beat(3,.034,.934)
  arm(prince,-1,.11,1.101,.211,beat(3,.058,.913),'open')
  b.shut=beat(3,.189,.649)
  holdTogether(s,prince,b,join*(1-ease(part,.017,.453)))
  d.joy=king.joy=.738
  d.nod+=.133*beat(3,.271,.467)
  for(const a of [king,d]){
    const clap=.5+.5*cos(13.09*s.now+a.phase)
    both(a,.088+.122*clap,1.035+.037*clap,.391,dance,'hold')
    a.tilt+=.081*dance*sin(s.now*6.563)
    a.nod+=.11*part
    wave(a,a===king?-1:1,over(7,-.482,1.682))
  }
  showCase(s,ease(part,.39,.995))
}


