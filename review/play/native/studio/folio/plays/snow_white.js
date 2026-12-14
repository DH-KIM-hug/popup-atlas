import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales15'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales15'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales15'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales15'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales15'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales15'
import {folds} from '../tide.js?v=tales15'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales15'
import {plate,crock,bench,bottle,butterfly} from './supper.js?v=tales15'
import {foreground} from '../stage.js?v=tales15'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales15'
import {T} from '../paper.js?v=tales15'
import {blossom} from './village.js?v=tales15'

const cream='#fff4d8',paper='#fff7e8',bark='#65341f',rust='#a75a2c',umber='#482325',pine='#255437',mist='#d7eaf3',brass='#cf7d27',butter='#ffdb70',skyBlue='#81bbdf'
const hats='cdabefg'.split('')
const blankets=['#c62521','#ec7613','#fbc932','#378247','#519ddd','#5b3887','#854629','#71abea']
const timing=[null,palace,dark,doorstep,dine,beds,returning,promise,makeBed,apple,carry,wake]
export default function play(s){
  timing[s.page](s)
  for(const o of Object.values(s.cast))if(o.obj.human&&!o.portrait){
    o.focus+=.314*sin(o.yaw)
    o.twist=(o.twist||0)+.157*sin(o.yaw)
    if(o.angry>.425)o.frown=true
  }
}
play.width=p=>[0,9.694,10.533,10.754,9.983,11.93,11.93,11.93,11.93,9.694,11.574,11.574][p]
play.prepare=staging=>{
  for(const [line,post] of [['R04_table:5',7.427],['R05_beds:5',2.237],['R08_bigbed:5',1.573]])staging.pads[line]={...staging.pads[line],post}
}
const biteTimes=[0,1,2,3,4,5,6].map(i=>.111+i*1.738)
play.score=D=>{
  const at=(p,n)=>D.timeline.scenes[p-1].lines[n-1].t0
  const sound=key=>D.plan.filter(q=>q.bus==='SFX'&&q.key.endsWith('/'+key+'.mp3')).sort((a,b)=>a.t-b.t)
  const move=(key,page,line,offsets)=>{
    const a=sound(key)
    for(let i=0;i<Math.min(offsets.length,a.length);i++)a[i].t=at(page,line)+offsets[i]
  }
  move('knock',3,5,[1.031,1.757])
  move('knock_2',3,5,[1.394])
  move('creak',3,6,[.171])
  move('squeak',4,6,[3.976])
  move('chomp_2',4,5,[biteTimes[4]+.527])
  move('owl',2,7,[3.707])
  move('boing',5,3,[1.161,7.711])
  for(const [key,dt] of [['chomp',.502],['gulp',1.156]]){
    const [q]=sound(key)
    if(!q)continue
    for(let i=0;i<7;i++){
      const a=i?{...q}:q
      a.t=at(4,5)+biteTimes[i]+dt
      a.gain=i===0?.162:.107
      if(i)D.plan.push(a)
    }
  }
  move('hammer',8,5,[.331,1.034,1.773])
  move('el_carrot_crunch',9,13,[1.637])
  move('chomp_3',9,13,[1.673])
  move('whistle_down',9,14,[.193])
  move('thud',10,10,[2.032])
  const pop=sound('pop')
  if(pop[1])pop[1].t=at(9,12)+1.814
  if(pop[2])pop[2].t=at(10,10)+4.121
  if(pop[3])pop[3].t=at(11,2)+.957
}
function enter(s,ch,x,z,yaw,k=1,y=floor){
  const o=s.actor(ch,x,z,yaw,y)
  o.scale=o.groundScale=k
  return o
}
function face(o,yaw,w){
  o.yaw=mix(o.yaw,yaw,w)
  o.look=mix(o.look,Math.sign(yaw),w)
}
function glint(g,x,y,z,k,c=cream){
  const pts=[[0,k],[.16*k,.218*k],[.816*k,0],[.151*k,-.204*k],[0,-k],[-.173*k,-.213*k],[-.842*k,0],[-.174*k,.221*k]]
  return patch(g,x,y,z,pts,c)
}
// Use the midpoint of the two shoulders each frame. The facing changes
// by a quarter turn at the door, and the hands must not separate.
function guide(s,a,b,w,shake=0){
  if(!w)return
  a.twist=-.314*sin(a.yaw)*w
  b.twist=-.314*sin(b.yaw)*w
  s.after(()=>{
    const p=a.obj.rig.limbs[1].arm.base.getWorldPosition(V())
    const q=b.obj.rig.limbs[0].arm.base.getWorldPosition(V())
    const hold=p.lerp(q,.519).add(V(.017*shake,-.184+.048*shake,.082))
    grasp(a,1,hold,w);grasp(b,-1,hold,w)
    for(const o of [a,b])o.obj.pose(s.t,o)
  })
}
function trimMirror(g){
  const w=1.023,h=1.408
  for(const [i,c] of [brass,gold,butter,brass,butter,'#90aec8','#d4e4ee','#89b9df'].entries()){
    const r=[1.033,1.013,.938,.907,.88,.836,.807,.761][i]
    disk(g,0,0,.032*i,w*r,h*r,c)
  }
  disk(g,-.102,.062,.246,.634,.94,'#aed0e8',(o,a,r,l)=>{
    l('#fef9ed5c',.063,[-.482,.371],[-.372,.581],[-.177,.767])
    l('#fef9ed5c',.029,[-.403,.363],[-.268,.589])
  })
  for(const d of sides){
    patch(g,0,d*1.279,.177,soft([[-.172,0],[-.297,.082*d],[-.263,.223*d],[-.108,.153*d],[-.109,.284*d],[0,.426*d],[.103,.288*d],[.108,.139*d],[.27,.241*d],[.299,.092*d],[.154,.011*d]],1),butter)
    gem(g,0,1.403*d,.191,.148,gold)
    for(let i=-2;i<=2;i++){
      const a=i*.379
      const q=group(g,w*d*cos(a),h*sin(a),.113)
      q.rotation.z=d*a
      patch(q,0,0,0,soft([[0,-.28],[.154*d,-.025],[.074*d,.142],[.193*d,.149],[.192*d,.054],[.246*d,.111],[.186*d,.242],[.066*d,.219],[-.065*d,-.007]],1),i?gold:butter)
    }
  }
}
function mirrorRoom(s,line){
  const {t,step,beat,progress}=s
  const point=s.sight(.278,.366,-1.202)
  const width=s.width/9.694
  const glass=s.use('speaking glass',trimMirror)
  inFrame(glass,...point.toArray(),width)
  const arrive=step(line,1.11,-.131)
  const until=1-step(line+1,1.441,.479)
  const glow=arrive*until
  if(glow>.002){
    const p=s.sight(.278,.366,-.787)
    const j=enter(s,'j',p.x,p.z,.087,1.37*width*glow)
    j.portrait=true
    j.y=p.y-1.607*j.scale*j.size
    j.look=.146
    j.tilt+=.073*sin(t*1.91)
    j.joy=.279
    j.nod+=.054*sin(5.717*t)
  }
  const u=progress(line,1.618,-.3)
  sparks(s,'speaking frame',point.clone().add(V(0,0,.531)),u,1.203,11)
  const hand=s.sight(.643,.131,.132)
  chandelier(s,'purple hall',hand,.993)
  const drop=s.H.scene.getObjectByName('lustre purple hall')
  if(s.page===1)drop.rotation.z+=.157*beat(8)*sin(t*7)
  for(const d of sides){
    const base=s.sight(d<0?.069:.932,.753,-.221)
    const c=s.use('golden candles '+d,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,brass,[[0,.206],[.079,.261],[.144,.118],[.241,.069],[1.08,.042],[1.183,.117]])
      for(let j=-1;j<=1;j++){
        const p=group(g,j*.278,1.736-.241*j*j,0)
        trim(p,-j*.128,-.266,.015,.046,.435,brass,-j*.647)
        disk(p,0,-.092,0,.111,.052,brass)
        trim(p,0,.048,0,.097,.268,cream)
      }
    })
    inFrame(c,base.x,floor,base.z,1)
    for(let i=-1;i<=1;i++)flame(s,'castle '+d+i,V(base.x+i*.278,1.961-.241*i*i,base.z+.021),.497)
  }
}
function queen(s,again){
  const {t,step,progress,beat,at}=s
  const line=again?2:5
  mirrorRoom(s,line+1)
  const ask=beat(line,.053,.973)
  const q=enter(s,'l',again?1.989:5.612,.337,-.374,1.286)
  const walk=again?step(1,3.026,-.196):step(3,5.413,-2.124)
  go(q,-.347,.189,walk,-.941)
  q.absent=q.x>5.217
  const sting=step(line+2,.491,-.153)
  const surprise=arc(progress(line+2,1.164,-.15))
  q.nod-=.137*walk
  q.tilt-=.081*ask
  q.surprise=.881*surprise
  q.lean+=.112*ask-.217*surprise
  q.focus-=.091*ask
  q.angry=.976*sting
  q.redFace=sting*(.799+.073*sin(t*5.711))
  arm(q,1,.389,.872,.191,walk,'hold')
  arm(q,-1,.081,1.284,.314,walk,'hold')
  const look=inGlass(s,q,again,line)
  if(!again){
    q.joy+=.211*look
    q.tilt+=.193*look*sin(1.537*t)
    q.nod+=.089*look*cos(2.081*t)
    q.lean+=.147*look
    const check=beat(4,.231,.775,.472)
    if(check)arm(q,1,.327,1.433,.143,check,'open')
  }
  if(ask)arm(q,-1,.536,1.066+.093*sin(3.43*t),.343,ask,'open')
  if(sting){
    for(const d of sides)arm(q,d,.233,1.026+.085*sin(12.279*t+d),.418,sting,'hold')
    q.tilt+=.053*sin(t*9.211)*sting
  }
  return q
}
function inGlass(s,q,again,line){
  const {t,step,at}=s
  const look=step(again?1:3,1.163,again?1.177:2.411)*(1-step(line+1,.467,-.418))
  if(look>.021){
    const p=s.sight(.279,.371,-.746)
    const portrait=enter(s,'s',p.x,p.z,.432+.136*sin(1.536*t),.896*look)
    portrait.y=p.y-1.612*portrait.size*portrait.scale
    portrait.portrait=true
    portrait.tilt-=.19*look*sin(1.537*t)
    portrait.nod+=.104*look*cos(2.081*t)
    portrait.open=q.open;portrait.level=q.level
  }
  return look
}
function palace(s){
  const {t,step,progress,beat,at,over}=s
  const q=queen(s,false)
  const call=step(9,1.036,.729)
  const leave=step(11,4.983,-.263)
  face(q,.953,call)
  const stamp=beat(8,.045,.771)
  if(stamp){
    const phase=(t-at(8))/.728
    q.nod+=.059*stamp*cos(phase*2*pi)
    q.lean+=.134*stamp
    q.down+=.033*stamp
    const m=q.obj.rig.measure
    q.supports=sides.map((d,i)=>{
      const lift=Math.max(0,sin(phase*pi)*d)*stamp
      const p=V(m.stance*d,.146*lift,.051*lift).multiplyScalar(q.size*q.scale)
      p.applyAxisAngle(V(0,1,0),q.yaw)
      return {p:p.add(V(q.x,floor,q.z)),pitch:-.112*lift}
    })
  }
  if(call){
    const send=beat(10,.034,.846)
    point(q,1,Math.max(send,beat(9,.544,.983)),.232)
    q.lean+=.134*send
    q.redFace*=1-.493*call
    q.focus+=.142*call
    q.nod+=.11*call
  }
  if(t<at(3)+.447){
    const p=enter(s,'m',1.848,1.111,.619,1.28)
    const near=step(1,3.387,.279)
    const land=step(1,3.081,1.773)
    const lift=step(2,2.464,2.211)
    const goAway=step(2,4.176,3.147)
    go(p,.557,.956,near,.644)
    const w=step(1,1.575,2.327)*(1-lift)
    const laugh=beat(2,.143,.643)
    p.joy=.479*land+.287*laugh
    p.nod+=.157*w-.48*lift+.059*sin(t*9.545)*laugh
    p.lean+=.167*w
    arm(p,1,.581,1.097+.087*lift,.333,w,'open')
    arm(p,-1,.094,1.048,.327,laugh)
    const b=enter(s,'o',4.841,-.833,-.885,.926,2.144)
    b.fly=Math.min(1,1-land+lift)
    b.flap=b.fly
    b.tilt+=.114*sin(t*4.731)
    b.level=.44*beat(1,.66,.931)
    s.after(()=>{
      const v=wrist(p,1).add(V(.088,.074,.014))
      const position=V(4.944,2.876,-.444).lerp(v,land).lerp(V(4.651,5.911,-.973),lift)
      position.y+=.258*arc(land)+.093*sin(t*6.144)*b.fly
      b.x=position.x;b.y=position.y;b.z=position.z
      b.yaw+=1.81*lift
      b.absent=lift===1
      b.obj.pose(t,b)
      b.obj.root.visible=!b.absent
      if(land>.937&&lift<.036)music(s,'bird',position.clone().add(V(-.011,.613,.099)),arc(progress(1,3.661,2.851)),3,skyBlue)
    })
    if(goAway){
      go(p,-5.933,1.066,goAway,-1.17)
      p.absent=p.x<-5.141
    }
  }
  if(t>=at(9)+.315){
    const i=enter(s,'i',5.618,.066,-.493,1.138)
    const m=enter(s,'m',6.876,.478,-.544,1.108)
    const approach=step(9,3.93,.792)
    const stand=step(10,3.176,.872)
    go(i,1.636,.157,approach,-.814)
    go(m,2.779,.456,stand,-.912)
    const bow=beat(10,.082,.386)
    bend(i,bow,.37)
    i.nod+=.097*bow
    i.sad=.47*step(10,1.799,1.334)
    m.tilt+=.16*stand
    m.surprise=.562*step(10,.853,3.197)
    face(i,.238,step(10,1.06,3.53))
    if(leave){
      go(i,5.861,1.01,leave,1.336)
      go(m,7.005,1.337,leave,1.227)
    }
    guide(s,i,m,step(10,.864,3.733))
    for(const o of [i,m])o.absent=o.x>5.017
  }
}
const deep='#165644',may='#3a7854'
function vine(g,d,h){
  const v=group(g)
  for(let j=0;j<2;j++){
    const a=group(v,d*.251*j,0,0)
    const length=h*(1-j*.392)
    const inlet=i=>V(d*.116*sin(i*1.053)-d*j*i*.011,-length*i/12,.029*cos(3.761*i))
    for(let i=0;i<12;i++){
      const p=inlet(i),q=inlet(i+1),side=d*(i%2?1:-1)
      const stem=board(a,0,0,0,.021,1,may)
      axis(stem,p,q)
      patch(a,p.x,p.y,p.z+.058,leaf(.259,.357),i%2?fern:may,(o,a,r,l)=>l('#acd677',.011,[0,.044],[.014,.282])).rotation.z=side*(1.762+.378*sin(i))
      if(!j&&i%3===2)patch(a,q.x,q.y,.109,soft([[-.071,0],[.079,.028],[.119,-.143],[.181,-.253],[.063,-.187],[.007,-.294],[-.024,-.216],[-.134,-.254],[-.078,-.105]],1),i===5?'#7c62ae':'#9267c1').rotation.z=.541*side
    }
  }
}
function fernFrond(g){
  for(let i=-1;i<=1;i++){
    const a=group(g,.129*i,0,.158*cos(i*4))
    const h=1.442-.261*i*i
    a.rotation.z=-.624*i
    trim(a,0,h/2,.01,.037,h,deep)
    for(let j=0;j<8;j++){
      for(const d of sides){
        const length=.357*(1+.17*sin(pi*j/5))-.154*j/7
        const shoot=patch(a,0,.096+j*.117*h,-.033*d,leaf(.157-.051*j/7,length),[deep,'#2f7348','#20694f'][i+1],(o,r,a,l)=>l('#79a55d',.009,[0,.015],[0,length*.76]))
        shoot.rotation.z=d*(1.13-j*.065)
        shoot.rotation.x=.441*d
      }
    }
    patch(a,0,h-.224,.017,leaf(.144,.366),deep)
  }
}
function meadow(s,night){
  for(const d of sides){
    const p=s.sight(d<0?(night?.121:.034):.918,-.017,1.01)
    const g=s.use('hanging bluebells '+d,g=>vine(g,d,1.843+.204*d))
    inFrame(g,...p.toArray(),1,.092*sin(s.now*1.659+d))
    const q=s.sight(d<0?.04:.95,1.052,2.223)
    const f=s.use('paper fern '+d,fernFrond)
    const sway=night?s.beat(7,.578,.893):0
    inFrame(f,...q.toArray(),.984,.084*cos(1.71*s.now+d)+sway*(d<0?.227:0)*sin(s.now*8.447))
    if(d>0){
      for(let i=0;i<3;i++)flower(s,'bells '+i,V(3.699+.37*i,floor,.771+.177*i),.826+.333*(i%2),i===1?'daisy':'bell',i===1?paper:'#728ddb',1,1)
    }else{
      const a=s.use('spotted caps',g=>{
        const fold=folds(s.H)
        for(let i=0;i<3;i++){
          const b=group(g,.333*i,0,.102*cos(4*i))
          b.scale.setScalar([1.173,.691,1.021][i])
          b.rotation.z=.18*sin(4*i+1.221)
          fold(b,0,0,0,cream,[[0,.134],[.169,.087],[.326,.1]])
          fold(b,0,.326,0,i===1?'#cf711e':'#b23627',[[-.016,.284],[.069,.272],[.212,.154],[.246,.045]])
          for(let j=-1;j<=1;j++)disk(b,.166*j,.498-.039*j*j,.226-.047*j*j,.049,.041,cream).rotation.set(-.316,j*.877,0)
        }
      })
      inFrame(a,-4.396,floor,1.219,1)
    }
  }
}
function thorns(s,m,tug,notice){
  const thorn=s.use('snag',g=>{
    const branch=group(g,0,.123,0)
    patch(branch,0,0,0,soft([[-.12,0],[.058,.416],[.237,.59],[.526,.62],[.542,.787],[.593,.638],[.655,.723],[.637,.584],[.33,.536],[.127,.331],[.02,.013]],1),bark)
    for(let i=0;i<6;i++){
      const v=group(g,-.658+.159*i,0,.026*i)
      const r=.577+.198*sin(i*5)
      patch(v,0,0,0,leaf(.417,r),i%2?ferngreen:pine).rotation.z=.832*cos(4*i)
    }
    return {branch}
  })
  inFrame(thorn,-3.322,floor,1.404,.881)
  const armature=thorn.userData.parts.branch
  armature.rotation.z=.261-.074*tug+.031*sin(s.t*9.222)*tug
  if(notice){
    const p=armature.localToWorld(V(.539,.696,.031))
    p.y-=.051
    grasp(m,-1,p,notice)
    s.after(()=>{
      const q=m.obj.dress.cloth.localToWorld(V(-.186,.341,.259))
      const strip=s.use('snagged fold',g=>{
        patch(g,0,0,.011,[[-.133,0],[-.082,.153],[-.051,.82],[0,1],[.076,.65],[.147,0]],paper,(o,a,r,l)=>{
          l(skyBlue,.033,[-.117,.008],[0,.926])
          l('#b99475',.019,[.072,.012],[0,.598])
        })
      })
      axis(strip,q,p.lerp(q,1-notice))
    })
  }
}
const ferngreen='#396040'
function nightOwl(s){
  const {step,t,progress,at}=s
  const p=s.sight(.767,.353,-.791)
  const b=s.use('bent oak',g=>{
    patch(g,0,0,0,soft([[-.63,.019],[.256,.016],[1.088,.226],[1.307,.612],[1.52,.699],[1.295,.374],[2.021,.969],[2.486,.728],[3.912,1.626],[3.893,-.487],[2.327,.488],[1.203,.024],[.688,-.106],[.216,-.081],[-.606,-.022]],1),'#63442d')
    for(let i=0;i<6;i++)patch(g,1.291+.139*i,.264+.063*i,.108,leaf(.291,.562),i%2?may:fern).rotation.z=-1.337+.981*sin(i*2.16)
  })
  inFrame(b,...p.toArray(),1)
  const rest=1-step(7,.486,3.112)
  const o=enter(s,'n',p.x,p.z,-.714,1.159,p.y)
  o.shut=rest
  const hoot=Math.max(arc(progress(7,.753,3.707)),arc(progress(7,.717,4.751)))
  o.gape=.716*hoot
  o.y+=.066*hoot
  o.nod+=.292*rest-.289*hoot
  o.tilt+=.17*hoot
  o.flap=.373*hoot
  o.focus-=.281*(1-rest)
  if(hoot)s.after(()=>music(s,'hoot',mouth(o).add(V(-.29,.062,0)),hoot,2,cream))
  for(let j=0;j<13;j++){
    const a=s.use('glowworm '+j,g=>{
      disk(g,0,0,.019,.035,.035,'#ffe783')
      disk(g,-.006,.005,.033,.023,.02,paper)
      for(const m of g.children)for(const material of m.material){
        material.emissive?.set('#ffeb91')
        material.emissiveIntensity=.47
      }
    })
    const u=t*1.482+1.019*j
    const x=-4.016+8.052*((j*.606)%1)+.413*cos(u)
    inFrame(a,x,2.184+1.356*sin(j*4.312)+.217*sin(1.491*u),-.46+sin(3*j),.771+.451*sin(u*3.238))
  }
}
function bough(s){
  const branch=s.use('blackthorn arch',g=>{
    for(const d of sides){
      const a=group(g,4.593*d,0,.183*d)
      const wood='#21243a'
      const outline=[[-.343,-.296],[.852,-.403],[.96,-.914],[1.441,-.961],[.984,-1.034],[1.188,-1.594],[.815,-1.202],[.66,-.724],[.039,-.689],[-.145,-.752]]
      const twigs=[[0,0],[.446,-.092],[.521,-.14],[.992,-.169],[1.187,-.105],[1.458,-.21],[1.204,-.186],[1.081,-.281],[1.376,-.484],[1.209,-.46],[.899,-.274],[.597,-.23],[.694,-.486],[.934,-.644],[.599,-.526],[.446,-.233],[.129,-.214]]
      patch(a,0,0,.036,outline.map(([x,y])=>[-x*d,y]),wood)
      for(let i=0;i<3;i++){
        const v=patch(a,-d*(i*.843+.117),-.216-i*.067,0,twigs.map(([x,y])=>[-x*d,y]),wood)
        v.rotation.z=i===2?.19*d:-.142*d
      }
      for(let j=0;j<10;j++)patch(a,-d*j*.277,.04,.074,petal(8,0,0,.538,.453+.113*sin(j),.127),j%2?'#164040':'#1f4a43')
    }
  })
  const p=s.sight(.5,0,-1.064)
  inFrame(branch,...p.toArray(),1.227)
}
function dark(s){
  const {t,step,beat,progress,at}=s
  meadow(s,true)
  nightOwl(s)
  bough(s)
  const i=enter(s,'i',-2.875,-.973,.762,1.178)
  const m=enter(s,'m',-4.023,-.481,.911,1.081)
  const walk=step(1,4.802,-.317)
  go(i,1.546,.303,walk,-.746)
  go(m,.386,.537,walk,.621)
  const scare=beat(2,.153,.951)
  const release=step(4,.821,.436)
  const tremor=beat(3,.037,.981,.414)
  const shiver=sin(24.291*t)*tremor
  guide(s,m,i,1-release,shiver)
  i.nod+=.149*walk+.137*tremor
  i.sad=.791*step(2,2.713)
  i.lean+=.071*tremor+.067*shiver
  i.tilt+=.047*shiver
  arm(i,1,.087,1.173+.089*shiver,.293,tremor,'hold')
  const pleas=beat(4,.024,.557)
  no(i,progress(4,2.146,-.182))
  const send=beat(4,.648,1.085,.436)
  i.lean+=.234*pleas
  arm(i,1,.173,1.191,.312,pleas,'hold')
  point(i,-1,send,.173)
  m.tilt+=.097*tremor
  m.surprise=.556*scare+.658*pleas
  m.nod-=.426*scare+.186*walk
  m.focus+=.431*scare*sin(1.817*t)
  m.sad=.472*release
  const thank=beat(5,.168,.692,.521)
  bend(m,thank,.831)
  both(m,.099,1.099,.317,thank,'hold')
  const run=step(6,4.529,-.059)
  const snag=step(7,.477,-.534)
  const tug=beat(7,.131,.41,.416)
  const free=step(7,.671,2.522)
  const rush=step(7,2.144,4.411)
  if(run){
    const back=step(6,3.729,.674)
    go(i,5.993,-1.011,back,1.631)
    i.absent=i.x>5.619
    i.focus-=.481*arc(back)
    go(m,-2.819,.92,run,-.814)
    m.run=1
    m.lean+=.143*arc(run)-.154*arc(snag)
    m.tilt+=.104*arc(run)*sin(6.631*t)
  }
  const notice=snag*(1-free)
  m.surprise+=.379*notice
  m.nod+=.456*notice
  m.lean+=.39*notice
  m.down+=.113*notice
  face(m,.207,notice)
  arm(m,1,.16,.902+.129*tug,.341,notice,'hold')
  thorns(s,m,tug,notice)
  m.tilt+=.123*notice*cos(9.248*t)
  m.x+=.057*tug*sin(9.222*t)
  const hear=step(7,.503,3.211)
  face(m,1.261,hear)
  m.nod-=.319*hear
  const jumpAway=progress(7,.76,3.877)
  startle(m,arc(jumpAway))
  jump(m,jumpAway,.19)
  if(rush)go(m,-5.332,1.063,rush,-1.041)
  dim(s,.013+.071*step(2,2.8,.142),'#122445')
}

const doorX=.689,winX=-1.393,sill=.844
const path=(r,h,n=14)=>Array.from({length:n+1},(_,i)=>[-r*cos(i*pi/n),h+r*sin(i*pi/n)])
function threshold(g){
  const clay='#bb4b32',plaster='#ffdfac',capstone='#dcb890',cobble='#b69471'
  // A continuous hollow behind both apertures. The visitor can cross the
  // front plane, vanish under the lintel and take a step inside the room.
  board(g,-.286,0,-1.497,4.064,2.17,'#462921')
  for(let j=0;j<11;j++)trim(g,-2.179+.363*j,1.064,-1.466,.352,2.117,j%2?'#513123':'#593528')
  block(g,-.268,-.036,-.72,4.093,.043,1.483,'#744633')
  trim(g,.679,1.216,-1.418,.644,.784,'#2b1916')
  for(const d of sides)for(const a of sides)trim(g,.681+.144*d,1.214+.173*a,-1.393,.261,.309,'#d79741')
  for(const x of [-1.154,.799]){
    block(g,x,.585,-1.251,1.341,.089,.283,umber)
    for(const d of sides)block(g,x+.562*d,0,-1.211,.087,.607,.091,umber)
  }
  // Plaster and bevels. The reveals are separate from the shutters.
  const lintel=2.322
  const w=.573,h=.632
  board(g,winX,0,0,2.022,sill,plaster)
  for(const d of sides){
    const t=(1.011-w)/2
    block(g,winX+d*(w+t),sill,-.081,t*2,lintel-sill,.162,plaster)
  }
  const round=path(w,sill+h)
  const shadow=soft([...round,[w,lintel],[-w,lintel]],1)
  patch(g,winX,0,0,shadow,plaster)
  for(let j=0;j<14;j++){
    const a=round[j],b=round[j+1]
    const p=V(a[0]+winX,a[1],.021),q=V(b[0]+winX,b[1],.021)
    trim(g,(p.x+q.x)/2,(p.y+q.y)/2,.041,.074,.02+p.distanceTo(q),rust,Math.atan2(p.x-q.x,q.y-p.y))
  }
  block(g,winX,sill-.096,.06,1.361,.104,.327,'#c58143')
  for(const d of sides)block(g,winX+d*w,sill,0,.068,h,.134,rust)
  const casement=group(g,winX,sill,-.046)
  trim(casement,0,.664,.032,1.108,.053,'#a0693e')
  trim(casement,0,.583,.035,.061,1.182,'#a0693e')
  const shutters=[]
  for(const d of sides){
    const a=group(g,winX+d*w,sill-.027,.099)
    shutters.push(a)
    for(let j=0;j<3;j++){
      const x=(j+.5)*.167
      trim(a,d*x,.498,.032*j,.157,.981-.027*j,j%2?'#ad5d32':'#c4773f')
    }
    for(const y of [.149,.829])trim(a,d*.252,y,.081,.469,.071,bark)
  }
  const r=.586,shoulder=1.259
  const arch=path(r,shoulder)
  const opening=[[doorX-r,0],...arch.map(([x,y])=>[x+doorX,y]),[doorX+r,0]]
  const shape=[[-.386,0],...opening,[2.106,0],[2.106,2.234],[.691,4.079],[-.389,2.444]]
  patch(g,0,0,.038,shape,'#ffe6c2',(o,a,r,l)=>{
    const x=-.336
    l('#ca9355',.016,[x,.021],[x,2.36])
    for(let i=0;i<11;i++){
      const y=.168+i*.231
      o('#b58d4c79',x+.103+.139*sin(i*124),y,.032,.011)
      o('#b58d4c79',1.62+.12*cos(i*14),y,.028,.014)
    }
  })
  for(const d of sides){
    block(g,doorX+d*(r+.06),0,-.068,.131,shoulder,.292,'#9d7554')
    for(let j=0;j<5;j++){
      trim(g,doorX+d*(r+.109),.126+j*.252,.117,.241,.249,j%2?capstone:cobble,.023*d*cos(j*3))
    }
    for(let j=0;j<6;j++){
      const a=j*.377
      const x=d>0?2.028:-.378
      if(j===1||j===3||j===4)trim(g,x-.036*d+.037*sin(j),a,.123,.241+.064*sin(j*4.17),.193,'#deb286')
    }
  }
  for(let j=0;j<9;j++){
    const a=j*pi/9,b=a+.341
    const stone=(r,a)=>[doorX+r*cos(a),shoulder+r*sin(a)]
    const radius=j===4?.897:.816
    patch(g,0,0,.123,soft([stone(.577,a),stone(radius,a-.012),stone(radius,b+.012),stone(.577,b)],1),j%2?capstone:j===4?'#bc845e':'#caa276')
  }
  const door=group(g,doorX-r,0,-.03)
  const leaf=[[0,0],...arch.map(([x,y])=>[x+r,y]),[2*r,0]]
  for(const d of sides)patch(door,0,0,d*.038,leaf,'#884027',(o,a,r,l)=>{
    for(let i=0;i<8;i++)l('#512719',.026,[.151*i,0],[.151*i,1.861])
    for(let i=0;i<7;i++)l('#f2af6269',.01,[.031+.151*i,.068],[.032+.151*i,1.827])
  })
  for(const y of [.361,1.318]){
    patch(door,0,y,.089,[[-.011,-.063],[.553,-.063],[.681,0],[.548,.064],[0,.067]],'#433132')
    for(const x of [.108,.413])disk(door,x,y,.101,.026,.027,'#846059')
  }
  disk(door,.968,.818,.109,.109,.111,'#643114')
  disk(door,.983,.823,.143,.092,.089,gold)
  disk(door,.957,.863,.156,.029,.027,cream)
  // The ridge, chimney blocks, rows of scalloped red tiles and folded
  // barge boards describe the same asymmetrical gable as the cover.
  const tileRows=6
  for(let j=0;j<7;j++){
    for(let i=0;i<2;i++)trim(g,-1.746+.254*i,3.008+.212*j,-.08,.251,.202,j%2?'#d29969':'#c58d61')
  }
  block(g,-1.619,2.828,-.233,.522,1.548,.296,'#985830')
  block(g,-1.619,4.329,-.19,.648,.143,.581,clay)
  trim(g,-1.619,4.424,.107,.653,.027,'#ed8155')
  const left=[[-2.71,2.216],[-1.693,3.367],[.712,4.121],[-.483,2.197]]
  patch(g,0,0,.219,left,'#913521')
  for(let j=0;j<tileRows;j++){
    const v=j/(tileRows-1)
    const y=2.108+v*1.237
    for(let i=0;i<6;i++){
      const u=(i+.5)/6
      const x=-2.628+v*.912+(2.237+.142*v)*u
      const c=['#c65334','#b0442f','#d6603b','#c64b30'][(j+i*7)%4]
      const a=patch(g,x,y+.542*u*v,.422-.027*j,soft([[-.216,.024],[-.159,-.103],[.035,-.116],[.179,-.021],[.488,.426],[.072,.446]],1),c,(o,a,r,l)=>{
        l('#e77950',.012,[-.111,-.031],[.043,-.061],[.147,-.007])
      })
      a.rotation.z=-.027+sin(3*j*i)*.032
    }
  }
  patch(g,0,0,.482,soft([[-.651,2.145],[-.332,2.359],[.668,4.205],[.759,4.248],[2.383,2.219],[2.256,2.126],[.727,3.877],[-.27,2.117]],1),'#943722')
  patch(g,0,0,.513,soft([[.689,4.263],[.737,4.307],[2.467,2.293],[2.383,2.233],[.698,4.148]],1),clay)
  for(const x of [-2.183,-.482,2.117]){
    const g1=group(g,x,0,.231)
    g1.scale.setScalar(x<0?.557:.756)
    shrub(g1,pine,true)
  }
  return {door,shutters,casement}
}
function cottage(s,open,shutter=1){
  const k=s.page===9?1.129:s.width/10.754*.938
  const a=s.use('house with two holes',threshold)
  if(s.page===9)inFrame(a,-.949,floor,.156,k)
  else inFrame(a,-.216*s.width,floor,-.672,k)
  const {door,shutters,casement}=a.userData.parts
  door.rotation.y=open*1.541
  shutters.forEach((m,i)=>m.rotation.y=-sides[i]*(.566+.797*(1-shutter)))
  casement.visible=shutter<.271
  const local=(x,y,z=0)=>a.localToWorld(V(x,y,z))
  const pane=(x=0,y=0,z=0)=>local(winX+x,sill+y,z)
  return {a,door,k,local,pane}
}
function doorstep(s){
  const {t,step,beat,progress,at,over}=s
  const open=step(6,2.904,.126)
  const house=cottage(s,open)
  const {k,local,pane}=house
  meadow(s,false)
  const m=enter(s,'m',3.534,1.291,-.742,1.118)
  const walk=step(1,5.459,-.295)
  go(m,.553,.599,walk,-.921)
  m.nod-=.143*walk
  m.joy=.451*beat(2,.09,.822)
  m.focus-=.079*walk
  const chimney=beat(2,.016,.326)
  const win=beat(2,.417,.612)
  const front=beat(2,.781,.976)
  m.nod+=.072*win+.184*front-.287*chimney
  if(chimney||win||front)point(m,-1,Math.max(win,front,chimney),.262*chimney-.14*front)
  const climb=step(3,3.309,-.783)
  const creep=local(winX+.246,0,.608)
  go(m,creep.x,creep.z,climb,-2.428)
  const peep=step(3,.844,1.873)*(1-step(4,.734,.118))
  m.toes=.851*peep
  m.nod+=.253*peep
  m.lean+=.242*peep
  for(const d of sides)grasp(m,d,pane(.142+d*.242,.237,.226),peep)
  const approach=step(4,3.515,.123)
  const threshold=local(doorX+1.058,0,.543)
  go(m,threshold.x,threshold.z,approach,-.529)
  m.tilt+=.097*beat(4,.565,.942)
  const ready=step(5,.685,-.283)*(1-step(5,.586,2.112))
  const target=house.door.localToWorld(V(1.004,1.174,.065))
  let tap=0
  for(const delay of [1.031,1.394,1.757])tap+=arc(progress(5,.335,delay-.165))
  const fist=target.clone().add(V(.091-.109*tap,-.041,.264-.218*tap))
  grasp(m,-1,fist,ready)
  m.lean+=.043*ready
  m.nod+=.072*ready
  m.focus-=.511*ready
  const listen=beat(5,.513,.952,.589)
  face(m,-1.114,listen)
  m.tilt+=.176*listen
  m.lean+=.164*listen
  m.surprise=.564*arc(open)
  m.nod-=.122*arc(open)
  const through=step(7,1.777,-.362)
  const enterRoom=step(7,2.921,1.275)
  const duck=step(7,.813,.812)
  const p=local(doorX+.075,0,.66)
  go(m,p.x,p.z,through,-3.052)
  face(m,-3.063,through)
  m.scale=m.groundScale=mix(1.118,.928,duck)
  m.down+=.159*duck
  m.lean+=.166*duck
  const inside=local(doorX+.828*enterRoom**3,.001,.646-1.958*enterRoom)
  go(m,inside.x,inside.z,enterRoom,2.061)
  m.y+=.018*enterRoom
  m.toes+=.273*arc(enterRoom)
  m.focus*=1-duck
  dim(s,.122,'#af4e42')
}


// Each place has two small portions. The one picked up is also the one
// missing when the miners return. The drink line recedes below the lip.
const places=Array.from({length:7},(_,i)=>-2.097+i*.921)
const tableY=.771
const cupAt=i=>V(places[i]+.211,tableY+.124,-.069)
const biteAt=i=>V(places[i]-.146,tableY+.167,.089)
const plateAt=i=>V(places[i]-.072,tableY,.199)
const chairX=-3.619
function stool(g,special){
  const maple='#c78d53',dark='#83441e'
  for(const d of sides){
    for(const a of sides)block(g,d*.272,0,a*.184,.091,.454,.087,maple)
    block(g,d*.225,.377,-.263,.063,.526,.082,maple)
    disk(g,d*.264,.308,.242,.022,.023,umber)
  }
  block(g,0,.169,0,.521,.073,.079,maple)
  block(g,0,.391,0,.719,.089,.577,'#93542a')
  patch(g,0,.85,-.231,soft([[-.317,-.147],[-.311,.139],[.321,.139],[.321,-.14]],1),dark,(o,a,r,l)=>{
    for(const d of sides)o(umber,d*.241,-.039,.027,.027)
    l('#b36a33',.012,[-.278,.081],[0,.116],[.276,.094])
  })
  if(special)patch(g,0,.825,-.198,soft([[-.119,.046],[-.067,.129],[0,.059],[.077,.121],[.112,.025],[0,-.091]],2),'#92be46')
}
function dining(s,home=false,shuffle=0){
  const table=s.use('pine trestle',g=>{
    for(const d of sides){
      for(const j of sides){
        block(g,d*2.726,0,.068+.299*j,.186,tableY-floor,.139,bark)
        block(g,d*2.726,0,.068+.299*j,.306,.143,.233,rust)
        disk(g,d*2.726,.501,.442,.033,.033,umber)
      }
      block(g,d*2.726,.209,.066,.172,.123,.748,rust)
    }
    block(g,0,.189,.066,5.43,.116,.121,bark)
    for(let j=0;j<4;j++)block(g,0,tableY-floor-.124,-.264+.218*j,6.514,.124,.212,j%2?'#ab6634':'#a65d2d')
    patch(g,0,tableY-floor-.163,.519,rect(6.485,.123),'#844323',(o,a,r,l)=>{
      for(let i=0;i<11;i++)l('#b6723a',.014,[-3+i*.532,.031],[-2.806+i*.532,.002],[-2.61+i*.532,.004])
      for(const d of sides)o(umber,d*2.82,0,.038,.032)
    })
  })
  inFrame(table,.663,floor,0)
  const chairs=[]
  for(let i=0;i<7;i++){
    const special=i===6
    const a=s.use('pine chair '+i,g=>stool(g,special))
    chairs.push(special?inFrame(a,chairX-.192*shuffle,floor,.212+.371*shuffle,1,0,.609+.153*shuffle):
      inFrame(a,-1.657+i*1.011,floor,1.037+.04*cos(3*i),.827,0,sin(i*18)*.083))
  }
  const plateList=[]
  const cups=[]
  const loose=[],remains=[]
  for(let i=0;i<7;i++){
    const plate=s.use('china '+i,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#d8934b',[[0,.169],[.022,.242],[.048,.291]])
      fold(g,0,0,0,paper,[[.045,.299],[.058,.299],[.073,.288]])
      disk(g,0,.078,0,.22,.217,'#f7d59a').rotation.x=-pi/2
    })
    const a=inFrame(plate,...plateAt(i).toArray())
    a.rotation.x=.129
    plateList.push(a)
    const y=s.use('taste '+i,g=>smallFood(g,i))
    inFrame(y,...biteAt(i).toArray())
    y.visible=!home
    loose.push(y)
    const left=s.use('second helping '+i,g=>smallFood(g,i))
    remains.push(left)
    inFrame(left,places[i]+.048,tableY+.154,.217,1.077,.038,-.219)
    const c=s.use('little cup '+i,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#f8d99c',[[-.121,.091],[-.083,.094],[.094,.127]])
      fold(g,0,0,0,paper,[[.078,.138],[.112,.131]])
      const water=disk(g,0,.12,0,.114,.114,'#70b4ce',(o,a,r,l)=>o('#eefbff',-.038,.022,.045,.017))
      water.rotation.x=-pi/2
      trim(g,0,-.047,.108,.146,.016,'#cf9664')
      return {water}
    })
    inFrame(c,...cupAt(i).toArray())
    c.userData.parts.water.scale.setScalar(home?.734:1)
    cups.push(c)
  }
  return {chairs,plateList,cups,loose,remains,sticks:spoons(s,home)}
}
function smallFood(g,i){
  if(i===0||i===6){
    patch(g,0,0,0,soft([[-.112,-.087],[-.113,.036],[-.147,.109],[-.073,.14],[.134,.113],[.126,-.083]],1),'#994120')
    trim(g,0,.019,.021,.186,.149,'#e9ad5a')
    trim(g,0,.038,.042,.168,.106,cream)
  }else if(i===1){
    for(const d of sides){
      const m=group(g,d*.053,.018,.023*d)
      berry(m,'#ca1c30')
      m.scale.setScalar(.413)
    }
  }else if(i===2){
    patch(g,0,0,0,[[-.134,-.067],[.119,-.067],[-.008,.137]],gold,(o,a)=>{
      o('#e49438',-.041,.018,.032,.033)
      o('#e49438',.069,-.053,.019,.021)
    })
  }else if(i===3){
    for(let j=-2;j<=2;j++)patch(g,.018*j,-.071,.022*j,leaf(.181,.192),j%2?fern:'#73a638').rotation.z=-.491*j
  }else if(i===4){
    for(let j=-1;j<=1;j++)disk(g,.064*j,.063-.059*j*j,.026*j,.062,.061,'#4b336b',o=>o('#8a80af',.012,.019,.017,.017))
  }else{
    const m=group(g)
    loaf(m,'#df6827')
    m.scale.set(.323,.49,.411)
  }
}
function oneTaste(s,m,service,i,v){
  const chew=pulse(v,.466,.613,.108)
  const swallow=pulse(v,1.054,1.168,.153)
  const take=pulse(v,.153,.573,.184),sip=pulse(v,.689,1.37,.118)
  const up=ease(v,.152,.457)
  const raise=ease(v,.714,1.029)*(1-ease(v,1.164,1.36))
  m.nod+=.224*take-.182*chew+.246*sip-.346*swallow
  m.tilt+=(.043+.035*cos(4*i))*take-(.053+.031*sin(3*i))*sip
  m.focus+=-.216*take+.217*sip
  m.lean+=.297*take*(1-up)+.148*sip*(1-raise)
  m.joy+=(i%3===2?.452:.678)*chew+.45*swallow
  m.open||=chew>.4||swallow>.487
  m.level+=.267*chew
  const bit=service.loose[i],cup=service.cups[i]
  bit.visible=v<.583
  bit.scale.setScalar(1-ease(v,.495,.581))
  cup.userData.parts.water.scale.setScalar(1-.266*ease(v,1.059,1.266))
  if(!take&&!sip)return
  s.after(()=>{
    const lips=mouth(m)
    const crumb=biteAt(i).lerp(lips,up)
    crumb.z+=.032*arc(up)
    const angle=new T.Euler(-swallow*.351,.214*raise,.236*raise)
    const edge=V(-.054,.112,-.117).applyEuler(angle)
    const rim=cupAt(i).lerp(lips.clone().sub(edge),raise)
    rim.y+=.071*arc(raise)
    grasp(m,-1,crumb.clone().add(V(-.078,-.019,-.056+.092*up)),take)
    grasp(m,1,rim.clone().add(V(.117,-.011,-.022)),sip)
    m.obj.pose(s.t,m)
    bit.position.copy(crumb)
    bit.rotation.z=up*.509
    cup.position.copy(rim)
    cup.rotation.copy(angle)
  })
}
function dine(s){
  const {t,now,at,over,beat,step,progress}=s
  const sit=step(6,.832,3.231)
  const service=dining(s,false,sit)
  const m=enter(s,'m',-4.556,-.792,.902,1.209)
  go(m,-2.253,-.555,step(1,3.867,.016),.573)
  const down=beat(2,.026,.98)
  m.lean+=.321*down
  m.nod+=down*(.239-.095*cos(now*3.941))
  m.focus+=.291*down
  for(const d of sides)arm(m,d,d<0?.318:.201,d<0?.803:.723,.483,.713*down,'open')
  const count=over(3,-.191,1.123)
  go(m,places[6],-.469,count,-.074)
  const scan=beat(3,.01,.974)
  point(m,-1,scan,-.197-.071*sin(now*4.854))
  m.nod+=.332*scan
  m.focus-=.132*scan
  for(let i=0;i<7;i++){
    for(let j=0;j<3;j++){
      const hit=s.span(3,.019+.309*j+.043*i)
      const gleam=arc(clamp((t-hit)/.371))
      if(!gleam)continue
      const p=[plateAt(i),cupAt(i),service.chairs[(i+6)%7].position][j].clone()
      p.y+=[.367,.311,i===0?1.088:.858][j]
      const star=s.use('counting '+j+' '+i,g=>glint(g,0,0,0,.118,butter))
      inFrame(star,...p.toArray(),gleam,gleam*.61)
    }
  }
  const hungry=beat(4,.011,.954)
  both(m,.105,.848,.315,hungry)
  m.nod+=.196*hungry
  m.sad+=.737*beat(4,0,.417)
  m.joy+=.458*beat(4,.74,1)
  m.lean+=.209*beat(4,0,.356)
  m.focus-=.607*beat(4,.326,.759)
  const time=t-at(5)
  for(let j=0;j<7;j++){
    const v=time-biteTimes[j],i=6-j
    if(j>0)go(m,places[i],-.469,ease(v,-.335,.039),-.024)
    oneTaste(s,m,service,i,v)
  }
  const cross=step(6,1.116,-.618)
  go(m,-3.034,-.408,cross,-1.337)
  const bend=beat(6,.122,.43)
  m.nod+=.364*bend
  m.lean+=.198*bend
  const round=step(6,1.288,.419)
  go(m,-2.977,.954,round,-1.026)
  const back=step(6,1.527,1.743)
  go(m,chairX+.131,.461,back,.586)
  m.x-=.148*sit
  m.z+=.371*sit
  m.seat=sit
  m.y+=sit*(.49-.524*m.size*m.scale)+.122*arc(sit)
  m.lean+=.198*arc(sit)
  m.kick=beat(6,.629,.968)
  m.joy+=.559*sit*(1-step(7))
  m.tilt+=.127*arc(sit)
  both(m,.607,.867,.19,arc(sit),'open')
  const yawn=beat(7,.106,.827,.54)
  m.shut+=.982*yawn
  m.level+=.607*yawn
  m.nod-=.224*yawn
  arm(m,-1,.086,1.317,.391,yawn,'hold')
  arm(m,1,.533,1.372,.245,yawn,'open')
  const rub=beat(8,.028,.367)
  both(m,.176,1.458+.049*sin(t*18.751),.324,rub,'hold')
  m.nod+=.144*rub
  const nod=over(8,.321,.989)
  const wave=.5-.5*cos(4.614*pi*nod)
  m.shut+=rub+.734*nod+.519*wave
  m.nod+=.387*wave
  m.lean+=.209*wave
  m.tilt-=.104*wave
}


// The three nearest beds are red, orange and brown. The yellow to
// violet row is visible through the gaps and over the pillows.
const bedPlan=[[-3.654,1.153],[0,1.153],[-4.363,-1.691],[-1.494,-1.691],[1.396,-1.691],[4.271,-1.691],[3.653,1.153]]
const eight=[[-4.458,-1.657],[-3.634,1.146],[-2.304,-1.657],[-1.473,1.146],[-.139,-1.657],[.731,1.146],[2.019,-1.657],[3.593,1.097]]
function bedFrame(s,g,i){
  const big=i===7
  const pine=big?'#e8b76b':'#934c25'
  const edge=big?'#cb8f46':'#68341a'
  const post=group(g)
  const foot=group(g)
  const frame=group(g)
  const ticking=group(g)
  for(const d of sides){
    const end=d<0?post:foot
    const top=d<0?1.262:.862
    end.position.x=d*1.073
    for(const v of sides){
      const z=.456*v
      block(end,0,0,z,.119,top,.117,pine)
      disk(end,0,top+.046,z,.099,.096,pine)
      disk(end,0,top-.024,z+.061,.021,.022,edge)
      disk(end,0,.324,z+.061,.031,.033,edge)
      block(frame,0,.235,z,2.111,.184,.085,pine)
      trim(frame,0,.394,z+.057,2.097,.029,edge)
    }
    const board=group(end,0,.268,0)
    board.rotation.y=-1.278*d
    patch(board,0,0,0,soft([[-.45,0],[-.45,top-.336],[-.163,top-.189],[.143,top-.19],[.45,top-.355],[.45,0]],1),pine,(o,a,r,l)=>{
      for(let j=-3;j<=3;j++)l(edge,.011,[j*.119,0],[j*.12,top-.256])
      l(edge,.019,[-.417,top-.432],[0,top-.292],[.41,top-.432])
    })
  }
  const fold=folds(s.H,.43)
  fold(ticking,0,.407,0,'#ffe8bf',[[0,1.047,.457],[.112,1.059,.482],[.168,1.036,.453]])
  const pillow=group(ticking,-.667,.645,.034)
  pillow.rotation.z=-.292
  fold(pillow,0,0,0,cream,[[-.139,.289,.342],[-.025,.361,.417],[.079,.339,.404],[.161,.196,.228]])
  trim(pillow,0,.008,.407,.682,.026,'#e3b677')
  const quilt=group(g)
  // A strip of paper folded around the mattress. The dark border and
  // the creases share the same rest shape, including on a backward seek.
  const patches=[]
  const band=(a,b,c,n,lift)=>{
    const rows=Array.from({length:n+1},(_,k)=>{
      const x=mix(a,b,k/n)
      return [x,.106+lift,.51+.018*sin(x*12.332)+lift]
    })
    const sheet=fold(quilt,0,.592,0,c,rows)
    sheet.rotation.z=-pi/2
    const geo=sheet.geometry
    const pos=geo.attributes.position
    const base=pos.array.slice()
    sheet.frustumCulled=false
    patches.push({geo,pos,base})
  }
  band(-.407,1.002,blankets[i],17,0)
  band(.738,.806,shade(blankets[i],.483),2,.011)
  band(-.372,-.346,shade(blankets[i],1.34),2,.009)
  let last=''
  const tuck=(body,knee,toe,breathe,roll)=>{
    const code=[body,knee,toe,breathe,roll].join('/')
    if(code===last)return
    last=code
    for(const {geo,pos,base} of patches){
      for(let j=0;j<base.length;j+=3){
        const u=base[j],x=base[j+1],z=base[j+2]
        const lift=-.012*sin(6.23*x)+body*(.462+.026*cos(4.21*x)+breathe-.308*ease(x,.35,.926))
          +knee*.396*Math.exp(-((x-.281)**2)/.045)
          +toe*.27*ease(x,.64,.972)
        const hang=ease(Math.abs(z),.285,.522)
        const weight=(.516-u*4.053)*(1-.49*hang)+.073
        pos.array[j]=u-lift*weight+.056*hang
        pos.array[j+1]=x-roll*.141*(1-ease(x,-.36,.953))+.028*hang*sin(8*x)
      }
      pos.needsUpdate=true
      geo.computeVertexNormals()
    }
  }
  return {frame,post,foot,ticking,quilt,tuck}
}
function smallBed(s,i,opts={}){
  const {body=0,knee=0,toe=0,breathe=0,roll=0,move=0,shake=0,build=1}=opts
  const a=s.use('quilt '+i,g=>bedFrame(s,g,i))
  const {frame,post,foot,ticking,quilt,tuck}=a.userData.parts
  const [u,v]=bedPlan[i]||eight[i],[x,z]=eight[i]
  const k=mix(1,i===7?1.077:.848,move)
  inFrame(a,mix(u,x,move)+.035*shake,floor,mix(v,z,move),k,0,-.162)
  a.scale.x*=i===7?1.216:1
  if(i===7){
    const w=ease(build,.604,1)
    post.rotation.z=-1.372*(1-ease(build,.203,.417))
    foot.rotation.z=1.369*(1-ease(build,.417,.587))
    frame.position.y=0
    ticking.visible=quilt.visible=w>.001
    ticking.position.y=quilt.position.y=.937*(1-w)
    ticking.scale.y=quilt.scale.y=.114+.886*w
  }
  tuck(body,knee,toe,breathe,roll)
  return a
}
function breathing(t,i=6){
  return .023*sin(t*3.174+.406*i)+.004*sin(t*6.348+.812*i)
}
function nightWindow(s,dawn=0){
  const pos=(x,y)=>s.sight(x,y,-2.847)
  const p=pos(.0975,.299)
  const q=pos(.171,.299)
  const w=q.x-p.x
  const g=s.use('stars behind the casement',g=>{
    const panes=[]
    for(const d of sides)for(const a of sides){
      const h=group(g)
      h.scale.x=d
      const shape=a===1?[[.026,.019],[.483,.019],[.478,.271],[.423,.427],[.288,.544],[.124,.586],[.026,.577]]:rect(.461,.586,.251,-.639)
      const night=patch(h,0,0,0,shape,'#293463')
      const light=patch(h,0,0,.032,shape,'#ffde84')
      const v=glint(h,.273+.061*d*a,.256*a,.071,.091,cream)
      panes.push({night,light,v})
    }
    return {panes}
  })
  inFrame(g,...p.toArray(),w)
  g.userData.parts.panes.forEach(({light,v},i)=>{
    light.scale.y=.001+.997*dawn
    v.scale.setScalar((1-dawn)*(.563+.431*cos(.58*i*s.now+2.971*s.now)))
  })
}
function recline(s,o,a,w,opt={}){
  const {curl=0,roll=0,toe=0,alarm=0,shiver=0,sleep=0,dwarf=false}=opt
  const x=dwarf?.481:.77-.046*curl+.063*toe
  const pt=a.localToWorld(V(x,.722+.039*shiver,(dwarf?0:-.036)+.161*roll))
  o.x=mix(o.x,pt.x,w)
  o.y=mix(o.y,pt.y,w)
  o.z=mix(o.z,pt.z,w)
  o.rotationOrder='ZYX'
  o.roll=mix(o.roll,1.361-.123*curl+.021*toe+.038*shiver,w)
  o.yaw=mix(o.yaw,.124+.247*curl+roll,w)
  o.twist=(o.twist||0)+.061*w
  o.focus+=.132*w
  o.nod-=.095*w
  o.sleep=sleep
  o.shut=Math.max(o.shut,.617*curl*w+.367*sleep)
  o.hideFeet=w>.667
  o.resting=.637*arc(w)
  o.behindCounter=w>.681
  arm(o,-1,.032+.045*curl,1.273+.043*curl+.061*shiver,.134,w,'hold')
  arm(o,1,.237+.118*alarm,1.091+.037*curl-.081*alarm,.38,w,alarm>.314?'open':'hold')
}
function beds(s){
  const {t,at,now,over,beat,step}=s
  const rest=step(8,2.667,.106)
  const curl=over(6,.011,.403)
  const first=step(2,1.341,3.059)*(1-step(3,1.027,3.223))
  const second=step(4,1.032,.204)*(1-step(5,1.437,1.53))
  const last=step(5,1.526,4.544)
  const leg=beat(3,.157,.724)
  const kick=beat(4,.376,.814)
  const nudge=t-at(3)-1.161
  const bump=t-at(3)-7.711
  const shiver=u=>sin(24.154*u)*Math.exp(-2.962*u)*pulse(u,.022,.921,.138)
  const wriggle=shiver(nudge)
  const shake=shiver(bump)
  const bun=beat(7,.141,.81)
  const beds=bedPlan.map((p,i)=>{
    const cover=i===0?{body:first,knee:leg*(.883+.156*cos(t*6.26))+.398*wriggle}:i===1?
      {body:second,toe:kick,shake}:i===6?{body:last,knee:curl*.463,breathe:breathing(now)*last,roll:.397*curl}:{}
    return smallBed(s,i,cover)
  })
  beds[1].userData.parts.foot.rotation.z=-.21*shake
  sprinkle(s,'footboard rings',1.044,1.146,1.49,clamp(bump/.594),butter,4,.38,.315)
  const m=enter(s,'m',-4.722,1.889,.713,1.013)
  go(m,-3.803,1.826,step(1,3.824,.047),.519)
  m.shut=.81*beat(1,.419,.631)
  m.tilt-=.142*beat(1,.434,.841)
  arm(m,-1,.108,1.341,.358,beat(1,.01,.51),'hold')
  m.focus+=.651*beat(2,.096,.513)
  m.nod+=.367*beat(2,.28,.723)
  const across=step(3,1.667,4.214)
  const toBrown=step(5,1.866,2.772)
  go(m,-.147,1.88,across,-.682)
  go(m,3.451,1.86,toBrown,-.628)
  const seated=first+second+last
  m.lean+=.176*arc(seated)
  m.seat=arc(seated)*.28
  m.y+=.262*arc(seated)
  if(first)recline(s,m,beds[0],first,{alarm:leg,shiver:wriggle})
  if(second)recline(s,m,beds[1],second,{toe:kick,alarm:kick,shiver:shake})
  if(last)recline(s,m,beds[6],last,{curl,shiver:bun*.231*sin(t*6.084),sleep:rest})
  m.sad+=.741*Math.max(leg,kick)
  m.surprise+=Math.max(Math.abs(shake),Math.abs(wriggle))
  m.joy+=.307*curl
  const roll=over(5,.063,.266)+over(5,1.127,1.415)
  if(roll>0&&roll<2&&(second||last)){
    m.yaw+=2*pi*roll
    m.y+=.082*sin(pi*roll)**2
    m.shut+=.418*sin(pi*roll)**2
  }
  if(s.world.root.userData.light==='dark'){nightWindow(s);dim(s,.216,'#141d49')}
}


function lantern(s,o,d,swing,raise=0,shine=1,rest=0){
  const angle=.303*swing+.075*sin(s.now*4.767+o.phase)
  arm(o,d,.379+.084*swing*d,1.447+.079*swing+.027*raise,.319,1-rest,'hold')
  const land=V(-.792,tableY+.508,-.074)
  if(rest>0)grasp(o,d,land,arc(rest))
  s.after(()=>{
    const p=wrist(o,d).lerp(land,rest)
    const g=s.use('miner lantern '+o.ch,g=>{
      for(const d of sides){
        patch(g,0,0,.012*d,soft([[-.024,.018],[-.146,-.109],[-.109,-.215],[-.071,-.187],[-.114,-.109],[0,-.007],[.115,-.108],[.084,-.194],[.12,-.212],[.167,-.108],[.034,.026]],1),umber)
        patch(g,0,-.194,d*.154,soft([[-.238,-.061],[-.078,.052],[.097,.052],[.241,-.074]],1),bark)
        disk(g,0,-.405,.148*d,.098,.147,'#fff0ab')
        for(const j of sides)trim(g,j*.165,-.418,.149*d,.043,.376,umber)
      }
      block(g,0,-.571,0,.313,.319,.284,'#ffc33b')
      block(g,0,-.626,0,.425,.079,.364,umber)
      trim(g,0,-.576,.184,.321,.022,brass)
    })
    inFrame(g,...p.toArray(),.807,angle*(1-rest),.172*d)
    const q=g.localToWorld(V(0,-.543,.189))
    flame(s,o.ch+' lamp',q,.518*shine)
    const light=s.use('lamp glow '+o.ch,g=>{
      const light=new T.PointLight(0xffac51,1.119,1.553,1.163)
      g.add(light)
      return {light}
    })
    inFrame(light,q.x,q.y+.077,q.z+.134)
    light.userData.parts.light.intensity=(1.253+.067*cos(s.now*12.714))*shine
  })
}
function spoons(s,cutlery){
  const sticks=[]
  for(const d of sides){
    const i=d<0?2:3
    const g=s.use('washed silver '+d,g=>{
      trim(g,0,-.044,0,.036,.354,'#b2ae93')
      disk(g,0,-.219,0,.027,.046,paper)
      if(d<0)disk(g,0,.143,0,.094,.106,'#ebdfb9',o=>o('#928676',-.018,.016,.057,.068))
      else{
        trim(g,0,.098,0,.156,.078,'#cbbca2')
        for(const x of [-.064,0,.064])trim(g,x,.167,0,.031,.13,paper)
      }
    })
    inFrame(g,places[i]-.391,tableY+.037,-.071,1)
    g.rotation.set(-1.515,.01,cutlery?.128*d:0)
    sticks.push(g)
  }
  return sticks
}
function clue(s,crew,service){
  const {chairs,cups,plateList,sticks,remains}=service
  const {t,at,beat}=s
  const ask=(ch,n)=>{
    const o=crew[ch]
    const take=beat(n,.176,.717,.276)
    const show=beat(n,.332,.593,.318)
    if(!take)return
    o.nod+=.143*take-.206*show
    o.surprise=.791*show
    o.tilt+=.071*show
    const i=n-4
    if(i===0){
      const r=chairs[6]
      const wiggle=.079*show*sin(t*12.043)
      r.position.x+=wiggle
      r.rotation.y+=wiggle
      o.lean+=.203*take
      grasp(o,1,r.localToWorld(V(-.247,.934,-.221)),take)
      o.focus+=.372*show
    }else if(i===1){
      const a=plateList[1],b=remains[1]
      a.position.y+=.265*show
      a.position.z-=.148*show
      a.rotation.x=.129+.291*show
      b.position.copy(a.localToWorld(V(.114,.155,.014)))
      b.rotation.x=.291*show
      for(const d of sides)grasp(o,d,a.localToWorld(V(.224*d,.068,-.161)),take)
    }else if(i===2){
      const a=remains[0]
      a.position.y+=.295*show
      a.position.z-=.313*show
      a.position.x+=.157*show
      a.rotation.z+=.284*show
      grasp(o,1,a.position.clone().add(V(.056,-.036,-.104)),take)
      point(o,-1,show,-.126)
    }else if(i<5){
      const a=sticks[i-3]
      a.rotation.x+=1.291*show
      a.rotation.z+=(.341+.319*sin(t*9.3))*show
      a.position.y+=.392*show
      a.position.z-=.161*show
      grasp(o,-1,a.localToWorld(V(-.004,-.099,-.046)),take)
      o.focus-=.392*show
      arm(o,1,.471,.693,.107,show)
    }else{
      const a=cups[5]
      a.position.y+=.327*show
      a.position.z+=.028*show
      a.rotation.set(.517*show,0,-.177*show)
      grasp(o,1,a.position.clone().add(V(.106,-.024,-.023)),take)
      o.nod+=.199*show
      o.focus+=.321*show
    }
  }
  ;[...'abcdef'].forEach((ch,i)=>ask(ch,4+i))
}
function backInside(s){
  const {t,at,step,over,beat,progress}=s
  const service=dining(s,true,1)
  const crew={}
  const rows=[['a',-4.29,.167],['c',-2.162,-.398],['b',-1.174,-.391],['d',-.259,-.461],['e',.637,-.468],['f',2.452,-.461],['g',3.746,-.512]]
  for(const [j,[ch,x,z]] of rows.entries()){
    const o=crew[ch]=enter(s,ch,-5.038-(6-j)*1.093,-1.363-.139*(j%2),1.236,1.344)
    const arrival=step(1,9.114,-.918+.193*(6-j))
    go(o,x,z,arrival,ch==='a'?.661:ch==='g'?-.35:.014)
    const looking=beat(3,.017,.947)
    o.focus+=.566*sin(o.phase+2.493*t)*looking
    o.nod+=arrival*(.32+.061*cos(s.now*4.269+o.phase))
    const turn=beat(4+j,.191,.783)
    if(ch==='b'||ch==='f')o.focus+=.19*turn
    for(let i=0;i<6;i++){
      const talk=beat(i+4,.231,.773)
      if(ch!==String.fromCharCode(97+i))o.focus+=.797*Math.sign(i-.19-j)*talk
    }
    const ask=ch.charCodeAt(0)-93
    if(ch!=='g'){
      const notice=beat(ask,.119,.924)
      o.lean+=.122*notice
      o.nod+=.118*notice
      o.tipHat=notice*.621
    }
    if('cbg'.includes(ch)){
      lantern(s,o,ch==='c'?-1:1,sin(s.now*5.687+o.phase)*(1-.79*arrival+.614*beat(2,.089,.943)),looking,1,ch==='b'?step(3,1.113,.042):0)
    }
  }
  clue(s,crew,service)
  const sky=s.use('after work',g=>{
    patch(g,0,0,0,rect(.985,1.106,0,-.475),'#121d3a')
    trim(g,0,.03,.019,.051,1.108,bark)
    trim(g,0,0,.019,1,.061,bark)
    for(let j=0;j<5;j++)glint(g,.314*cos(3.792*j),.305*sin(5.628*j)-.031,.039,.061)
  })
  inFrame(sky,...s.sight(.158,.303,-2.826).toArray())
  dim(s,.153,'#191643')
}
const beside=[[-4.752,-.339],[-3.35,-.126],[-2.199,.795],[-1.311,-.261],[-.174,-.177],[.999,-.312],[1.938,1.283]]
function found(s,morning=false){
  const {step,over,beat,now,t,at}=s
  const sun=morning?step(1,3.296,-.226):0
  const open=morning?step(2,.89,-.033):0
  const up=morning?step(2,2.348,.76):0
  const beds=bedPlan.map((p,i)=>smallBed(s,i,i===6?
    {body:1-.31*up,knee:.463*(1-up),breathe:breathing(now),roll:.397+1.091*up}:{}))
  const m=enter(s,'m',3.286,1.101,-.728,1.013,floor+.233)
  m.seat=up
  m.behindCounter=up>.03
  m.hideFeet=true
  recline(s,m,beds[6],1-up,{curl:1,sleep:1-open})
  if(up>.146){
    m.hideFeet=true
    m.behindCounter=true
  }
  const crew={}
  for(const [i,ch] of hats.entries()){
    const [x,z]=beside[i]
    const a=enter(s,ch,x,z,.873,1.216)
    crew[ch]=a
    const notice=morning?1:step(10,.429,.21*(6-i))
    const lean=morning?beat(3,.043,.658):beat(11,.001,.346)
    a.lean+=.136*notice+.106*lean
    a.nod+=.152*notice-.237*up
    a.surprise+=.795*notice*(1-(morning?1:step(11)))
    a.look=1
    a.focus+=.167*notice
    if(!morning){
      const hush=step(11,.456,2.271+.094*i)
      const reveal=step(10,1.611,.061*(6-i)-.347)
      go(a,x+(i===6?-.098:.218),z+.041,reveal,.712)
      a.tilt+=.134*notice-.311*hush
      a.joy+=.671*beat(11,.056,.426)
      a.lean+=.081*hush
      if(i===6)point(a,1,beat(10,.156,.791),.089)
      if('cb'.includes(ch))lantern(s,a,-1,.36*cos(now*4.899+i))
      else arm(a,-1,.043,1.438,.371,hush,'point')
      if(hush>0)a.fingerAngle=.299
    }
  }
  nightWindow(s,sun)
  dim(s,.216*(1-sun),'#141d49')
  return {crew,m,up,open,beds}
}
function returning(s){
  if(s.plate==='sw_bg_house_table2')backInside(s)
  else found(s)
}


// Light passes through the four actual panes on the bedroom wall.
function windowLight(s,weight){
  if(weight<=0)return
  const g=s.use('morning over the quilts',g=>{
    for(let i=0;i<2;i++){
      const a=s.sight(.063+.038*i,.227,-2.548)
      const b=s.sight(.093+.038*i,.228,-2.548)
      const c=s.sight(.841+.131*i,.94,1.784)
      const d=s.sight(.623+.147*i,.94,1.784)
      const geo=new T.BufferGeometry().setFromPoints([a,d,b,c,b,d])
      const material=new T.MeshBasicMaterial({color:0xffe07b,side:T.DoubleSide,depthWrite:false,transparent:true})
      g.add(new T.Mesh(geo,material))
    }
  })
  g.children.forEach(m=>m.material.opacity=weight*.113)
  for(let j=0;j<8;j++){
    const u=(s.now*.169+j*.224)%1
    const x=.091+.461*u+.037*sin(j*3.6)
    const p=s.sight(x,.26+.485*u+.018*cos(j*3.3),-.761+.113*j)
    const a=s.use('floating dust '+j,g=>glint(g,0,0,0,.067,cream))
    inFrame(a,...p.toArray(),weight*arc(u),.115*s.now+j)
  }
}
function miningTool(s,o,i,lift,swing=0){
  const tool=s.use('mining tool '+o.ch,g=>{
    trim(g,0,.101,0,.057,.818,'#914e26')
    trim(g,-.019,.107,.018,.012,.779,'#dd9b56')
    patch(g,0,.453,.012,soft([[-.348,-.139],[-.231,.012],[-.079,.071],[.113,.065],[.278,.016],[.357,-.121],[.138,-.032],[-.011,-.031],[-.231,-.064]],1),'#3d4652')
    trim(g,0,.481,.039,.122,.129,'#776e67')
    disk(g,0,.486,.062,.021,.022,butter)
  })
  const w=lift
  arm(o,-1,.418-.116*swing,1.172+.244*w-.357*swing,.302+.08*swing,1,'hold')
  s.after(()=>{
    const p=wrist(o,-1)
    const yaw=mix(.194,-.187,w)
    inFrame(tool,...p.toArray(),(s.page===8?.527*o.scale/.669:.943),1.011*w-1.982*swing+.074*sin(s.now*4.23+i),yaw)
  })
}
function leaving(s){
  cottage(s,0,.127)
  meadow(s,false)
  const m=enter(s,'m',-.119,.231,.693,1.113)
  m.joy=.437
  wave(m,1,s.over(7,.102,.704))
  arm(m,-1,.122,1.043,.306,s.beat(7,.679,.944),'hold')
  m.nod+=.264*arc(s.over(7,.721,.931))
  const d=s.over(7,-.072,1.156)
  for(let i=0;i<7;i++){
    const x=3.519-1.094*i
    const o=enter(s,hats[i],x,1.387+.114*(i%2),1.119,1.076)
    go(o,x+7.466,1.071+.096*cos(4*i),d,1.231)
    o.nod+=.056*cos(s.now*5.184+i)
    o.joy=.381
    const back=s.beat(7,.071+.062*i,.191+.063*i)
    if(i>=3){
      o.focus-=1.179*back
      arm(o,1,.548,1.498+.09*sin(s.now*12),.217,back,'open')
    }
    miningTool(s,o,i,1)
  }
}
function promise(s){
  if(s.plate==='sw_bg_house_front_v2')return leaving(s)
  const {crew,m,up}=found(s,true)
  const {t,over,step,beat}=s
  windowLight(s,step(1,2.717,.081)*(1-.68*step(3,2.9,.049)))
  const stretch=beat(2,.561,.859)
  both(m,.439,1.456,.164,stretch,'open')
  m.nod-=.16*stretch
  m.tilt+=.117*stretch
  const look=beat(3,.082,.931)
  m.focus+=.526*look*cos(1.561*t)
  m.nod+=.232*look
  const surprise=beat(4,.013,.124)
  startle(m,surprise)
  const who=beat(4,.213,.479)
  arm(m,-1,.088,1.052,.313,who,'open')
  m.tilt+=.119*who
  m.sad+=.866*beat(4,.458,.639)
  m.lean+=.186*beat(4,.489,.956)
  const stay=beat(4,.691,.986)
  both(m,.123,.969,.411,stay,'hold')
  m.nod-=.117*stay
  const answer=beat(5,.018,.218)
  m.joy+=.439*answer
  m.nod+=.132*beat(5,.354,.962)
  for(const [i,ch] of hats.entries()){
    const a=crew[ch]
    const agree=arc(over(5,-.014+.016*i,.153+.018*i))
    a.lean+=.223*agree
    a.joy+=.682*agree
    const warn=beat(5,.494+.016*i,.893+.013*i)
    a.nod+=.139*agree
    a.focus-=.226*warn
    a.tilt+=.091*warn*sin(t*8.279+i)
    a.fingerAngle=.214+.264*cos(7.26*t+.277*i)
    if(i%2===0)arm(a,-1,.437+.072*cos(7.26*t+i),1.267,.307,warn,'point')
    else{
      a.sad=.621*warn
      a.focus+=.373*warn*sin(7.093*t)
      arm(a,-1,.429,1.053,.375,warn,'open')
    }
  }
  const swear=beat(6,.166,.821)
  m.joy+=.782*swear
  arm(m,-1,.483,1.379,.218,swear,'point')
  m.fingerAngle=.099
  arm(m,1,.107,1.143,.278,swear,'hold')
  m.nod+=.264*arc(over(6,.271,.794))
}


function hillside(s,w){
  if(w<=0)return
  const hills=s.use('a cutaway to the mountain',g=>{
    for(const d of sides){
      block(g,d*2.272,-.664,-.414,.136,1.078,.373,'#844326')
      const brace=trim(g,1.989*d,-.244,-.163,.134,1.235,'#974920')
      brace.rotation.z=-.694*d
      disk(g,2.251*d,-.522,-.117,.057,.052,brass)
    }
    block(g,0,-.042,-.036,5.694,.154,.893,wood)
    trim(g,0,.041,.415,5.746,.039,'#dda549')
    const cloud=soft([[-2.821,.118],[-2.883,1.619],[-2.047,1.884],[-1.226,2.739],[.187,2.584],[1.456,2.961],[2.689,2.301],[2.851,.054]],2)
    patch(g,0,0,-.771,cloud,'#9bc6c6')
    disk(g,1.364,2.192,-.731,.362,.348,butter)
    for(let j=0;j<5;j++){
      const a=group(g,-2.176+j*1.11,0,-.64+.061*j)
      const ht=[1.624,2.219,1.966,1.492,1.832][j]
      patch(a,0,0,0,soft([[-.734,.05],[-.748,ht*.723],[.148,ht+.107],[.88,ht*.396],[.775,.062]],1),j%2?'#5f9166':'#387e68')
      patch(a,0,0,.033,soft([[-.619,.149],[-.412,ht-.646],[.055,ht-.234],[.236,.623],[.326,.023]],1),j%2?'#417858':'#2b6b54')
      if(j===0||j===4)for(let i=-1;i<2;i++){
        trim(a,i*.237,1.32,.109,.052,.721,bark)
        for(let u=0;u<3;u++)patch(a,i*.237,1.338-.227*u+.068*i,.142+.031*u,[[-.212-.049*u,0],[.018,.536],[.195+.064*u,0]],u===1?'#518543':'#205636')
      }
    }
    for(const [y,z,c] of [[.727,-.32,'#8b7664'],[.259,.19,'#896049']]){
      block(g,0,y-.231,z,5.653,.24,.603,c)
      for(let i=-3;i<4;i++)disk(g,i*.801,y-.152,z+.312,.419,.139,c)
    }
  })
  inFrame(hills,2.119,1.304-.967*(1-w),-.63,1)
  hills.scale.y=w
  for(const [i,ch] of hats.entries()){
    const back=i%2===0
    const x=2.119+(i-3)*.72
    const z=back?-.902:-.398
    const y=hills.position.y+(back?.729:.247)*w
    const o=enter(s,ch,x,z,.279,.669*w,y)
    const swing=.5+.5*sin(s.t*5.613+i*1.794)
    o.lean+=.299*swing
    o.nod+=.268*swing
    o.down+=.086*swing
    arm(o,1,.389,.827,.284,1,'hold')
    const stone=s.use('quartz '+i,g=>{
      patch(g,0,0,0,soft([[-.241,0],[-.197,.224],[-.068,.358],[.164,.281],[.208,0]],1),'#8d8984')
      patch(g,0,.054,.026,[[0,0],[-.128,.118],[-.071,.196],[.114,.116]],i%2?'#efb832':'#8bd5e4')
    })
    inFrame(stone,x+.258*w,y,z+.214,w)
    const hit=arc(Math.max(0,(swing-.657)/.344))
    const a=s.use('rock flash '+i,g=>glint(g,0,0,0,.174,butter))
    inFrame(a,x+.177,y+.434*w,z+.387,w*hit)
    miningTool(s,o,i,.818,swing)
  }
}
function chores(s){
  const {step,beat,over,now,t}=s
  const stove=s.use('brick stove',g=>{
    block(g,0,0,0,1.331,.462,.794,bark)
    for(let i=0;i<2;i++)for(let j=0;j<4;j++){
      if(j===0||j===3||i===1)trim(g,(j-1.5)*.334,.113+i*.231,.421,.318,.221,(j+i)%2?'#ac512b':'#964721')
    }
    block(g,0,.463,0,1.516,.091,.911,'#403337')
    trim(g,-1.533,.469,.168,1.532,.141,wood)
    for(const d of sides)block(g,-1.533+.661*d,0,0,.123,.446,.318,rust)
    for(let i=0;i<3;i++){
      const bowl=group(g,-1.896+i*.043,.611+.071*i,0)
      disk(bowl,0,0,0,.234,.08,ivory)
      trim(bowl,0,.061,.023,.445,.028,'#4c7a90')
    }
  })
  inFrame(stove,1.757,floor,.327)
  const heat=step(2,1.43,.816)
  flame(s,'under soup',V(1.757,.093,.783),.454+.201*heat)
  const pot=V(1.757,.628,.287)
  crock(s,'broth',pot,.767,1,true,1.191*t)
  steam(s,'broth',V(1.757,1.23,.287),.508+.483*heat,.737,1.941)
  const m=enter(s,'m',-4.147,.612,.491,1.212)
  const clean=step(2,1.084,.597)
  const sweepTo=step(1,6.914,-.152)
  go(m,-.964,.629,sweepTo,.781)
  m.nod+=.271*(1-clean)
  const dust=1-step(2,.393,.298)
  sweep(s,m,over(1,0,.507)+over(1,.507,1.337),dust)
  if(m.hands?.[0]){
    m.hands[0][0]=Math.min(.078,m.hands[0][0])
    m.hands[0][1]=.846
    m.hands[0][2]=.421
  }
  for(let j=0;j<6;j++){
    const x=-3.522+.48*j
    const u=ease(m.x,x-.906,x-.441)
    const a=s.use('floor scraps '+j,g=>patch(g,0,0,0,leaf(.128,.143),j%2?rust:brass))
    inFrame(a,mix(x,-.767+.107*cos(j),u),floor+.015+arc(u)*.171,1.359+.17*sin(j),.831*dust,u*pi*2)
    a.rotation.x=-1.413+.714*arc(u)
  }
  const far=beat(1,.391,.797,.714)
  hillside(s,far)
  const wipe=beat(2,.203,.426)
  go(m,.399,-.363,clean,.476)
  m.lean+=.441*wipe
  m.nod+=.136*wipe
  m.down+=.197*wipe
  if(wipe){
    const pos=V(.401+.314*sin(t*9.241),.698,.118)
    grasp(m,-1,pos,wipe)
    s.after(()=>{
      const g=s.use('dustcloth',g=>patch(g,0,0,0,soft([[-.237,.132],[.174,.164],[.206,-.097],[.133,-.181],[-.139,-.128],[-.224,-.073]],1),skyBlue))
      inFrame(g,...wrist(m,-1).add(V(0,-.068,.042)).toArray(),wipe)
      g.rotation.x=-1.493
    })
  }
  const stir=step(2,.616,2.571)
  go(m,1.214,-.288,step(2,.677,2.294),.289)
  m.lean+=.146*stir
  m.nod+=.296*stir
  if(stir){
    const p=V(1.742+.213*sin(6.49*t),1.251,.301+.124*cos(6.49*t))
    const q=V(1.57+.121*sin(6.49*t),1.587,.093+.088*cos(6.49*t))
    grasp(m,1,q,stir)
    s.after(()=>{
      const spoon=s.use('broth ladle',g=>{
        trim(g,0,.317,0,.055,.731,bark)
        disk(g,0,.018,.019,.132,.078,rust)
      })
      const u=wrist(m,1)
      inFrame(spoon,...p.toArray(),stir)
      spoon.quaternion.setFromUnitVectors(V(0,1,0),u.sub(p).normalize())
    })
    m.joy=.489*stir
  }
}
function makeBed(s){
  if(s.plate==='sw_bg_house_table2')return chores(s)
  carpenters(s)
}

function mallet(s,a,bed,work){
  if(work<=.001)return
  const age=s.t-s.at(5)
  const stamps=[.331,1.034,1.773]
  let tilt=0,index=0
  for(const [j,t] of stamps.entries()){
    const swing=ease(age,t-.226,t)*(1-ease(age,t+.04,t+.345))
    const contact=clamp((age-t)/.413)
    tilt+=swing
    if(contact>0&&contact<1){
      const p=bed.localToWorld(V(-.767+.114*j,.426,.469))
      sprinkle(s,'wood chips '+j,p.x,p.y,p.z,contact,butter,5,.407,.284)
    }
    if(j)index+=ease(age,t-.416,t-.174)
  }
  const g=s.use('wooden mallet',g=>{
    trim(g,.152,0,0,.743,.073,'#8e4e28')
    block(g,.438,-.177,0,.231,.354,.182,'#98532f')
    trim(g,.449,0,.106,.169,.266,'#c38346')
    trim(g,.447,0,.134,.116,.081,bark)
  })
  const angle=1.32-1.736*tilt
  const face=V(.438,-.177,0).applyAxisAngle(V(0,0,1),angle)
  const impact=bed.localToWorld(V(-.767+.114*index,.447,.448))
  const pin=impact.clone().sub(face)
  const reach=V(a.x+.216,1.211,a.z-.193).lerp(pin,tilt)
  a.lean+=.292*tilt
  a.nod+=.222*tilt
  a.down+=.107*tilt
  grasp(a,1,reach,work)
  s.after(()=>{
    const p=wrist(a,1)
    inFrame(g,...p.toArray(),work,angle)
  })
}
const shop=[[-4.467,-.093],[-3.344,-.121],[1.944,1.684],[4.099,.976],[-2.289,-.112],[-1.131,-.063],[.368,-.006]]
function oakRail(g){
    patch(g,0,0,0,rect(2.489,.222,0,-.114),'#d79a60',(o,a,r,l)=>{
      for(let j=0;j<3;j++)l('#ae6836',.011,[-1.201,.061*j-.083],[-.823,.061*j-.064],[-.437,.061*j-.083],[1.182,.061*j-.059])
      for(const d of sides)o(bark,.925*d,.011,.026,.026)
    })
  }
function assemble(s,crew,bed){
  const {t,step,beat,over,at}=s
  const age=t-at(5)
  const show=step(4,.622,2.272)
  const sort=step(4,1.165,3.752)
  const set=step(5,.579,1.976)
  const a=crew.a,b=crew.b
  const r=bed.userData.parts
  const timber=s.use('long oak rail',oakRail)
  const land=bed.localToWorld(V(0,.32,.515))
  if(show<.006){
    bed.visible=false
    timber.visible=false
  }else{
    const ready=step(4,.711,4.548)
    const done=step(5,1.367,.308)
    b.z+=.302*ready
    const here=V(b.x-.263,.917,b.z+.243)
    const center=here.lerp(land,ready)
    const rail=inFrame(timber,...center.toArray(),1,.227*(1-ready)+.04*sin(4*t)*(1-sort),-.162)
    rail.scale.y=show
    const grip=show*(1-step(5,.353,.079))
    b.genuflect=ready*(1-step(5,.621,.465))
    b.down+=.281*b.genuflect
    b.lean+=.254*grip+.156*b.genuflect
    b.nod+=.198*sort
    for(const d of sides){
      const x=mix(.29,.541,ready)+.19*d
      grasp(b,d,rail.localToWorld(V(x,0,-.027)),grip)
    }
    go(b,4.352,-.067,done,-.817)
    mallet(s,a,bed,show*(1-set))
    a.tilt+=.161*(1-sort)
    a.focus-=.157*(1-sort)
    const spring=step(5,1.254,2.481)
    const g=s.use('fold in the blue quilt',g=>glint(g,0,0,0,.196,butter))
    inFrame(g,3.87,1.361+.512*spring,1.537,arc(spring),.772*spring)
    r.frame.visible=sort>.016
    r.post.visible=age>.123
    r.foot.visible=age>.482
  }
}
function carpenters(s){
  const {t,step,beat,now,at,progress,over}=s
  const age=t-at(5)
  const join=step(5,.377,.289)*.342+step(5,.436,.987)*.163+step(5,.632,1.718)*.197+step(5,1.341,2.137)*.298
  const night=step(9,2.842,-.179)
  const goodnight=beat(8,.115,.916)
  const crew={},beds=[]
  for(let i=0;i<8;i++){
    const wait=step(9,1.752,.117*i-.116)
    const asleep=step(9,.833,.152*i+1.246)
    const a=smallBed(s,i,{move:1,build:join,body:wait*(i===7?1:.749),breathe:wait*breathing(now,i)*1.386,knee:wait*.12,roll:wait*.22})
    beds.push(a)
    const glimmer=arc(progress(6,.637,.012+i*.378))
    if(glimmer){
      const star=s.use('count quilt '+i,g=>glint(g,0,0,0,.196,butter))
      inFrame(star,...a.localToWorld(V(.136,1.292,.611)).toArray(),glimmer,.453*glimmer)
    }
    if(i===7)continue
    const ch=hats[i]
    const [x,z]=shop[i]
    const w=i===2||i===3
    const o=enter(s,ch,x-1.546-.227*(i%2),z-.342,.683,1.182)
    go(o,x,z,step(3,3.877,.076+i*.136),ch==='b'?-.492:.663)
    crew[ch]=o
    const small=beat(4,.048,.381)
    const idea=beat(4,.473,.776)
    o.nod+=.236*small-.136*idea
    o.joy+=.59*idea
    if(!w){
      both(o,.203+.072*small,.998,.338,small,'open')
      arm(o,1,.591,1.174,.237,idea,'point')
      for(const stamp of [.331,1.034,1.773])o.nod+=.184*arc(clamp((age-stamp+.019)/.306))
    }
    const [u,v]=eight[i]
    // The two carpenters take opposite aisles after the last blow.
    if(t>=at(6)&&ch==='b'){
      o.x=4.352
      o.z=-.067
      o.yaw=-.817
      go(o,-.318,.039,step(6,2.961,-.024),-.713)
    }
    if(t>=at(6)&&ch==='a')go(o,1.873,-.102,step(6,1.262,.225),-1.027)
    const line=ch==='b'?step(6,2.143,2.943):ch==='a'?step(6,2.804,1.502):step(6,2.994,.017+.113*i)
    go(o,u-.231,v+.694,line,.121)
    o.focus-=.153*line
    o.joy+=.661*beat(7,.073,.849)
    o.nod+=.332*arc(over(7,.178,.789))
    if(goodnight)wave(o,1,over(8,.107,.813))
    if(wait){
      o.scale=o.groundScale=mix(1.182,.948,wait)
      o.y+=.323*arc(wait)
      o.noHat=wait>.42
      recline(s,o,a,wait,{sleep:asleep,dwarf:true})
      o.nod-=.093*asleep
    }
  }
  if(t<at(6))assemble(s,crew,beds[7])
  else{
    const rail=s.use('long oak rail',oakRail)
    inFrame(rail,...beds[7].localToWorld(V(0,.32,.515)).toArray(),1,0,-.162)
    const a=step(6,2.852,.48)
    const m=enter(s,'m',6.665,1.879,-.993,1.102)
    go(m,4.291,1.936,a,-.811)
    m.surprise+=.817*beat(6,.571,.861)
    m.joy+=.681*beat(7,.115,.959)
    const bow=arc(over(7,.22,.979))
    m.lean+=.459*bow
    m.nod+=.34*bow
    both(m,.121,.947,.31,beat(7,.181,.881),'hold')
    const dream=step(9,1.948,.754)
    m.tilt+=.162*goodnight
    wave(m,-1,over(8,.018,.563))
    m.joy+=.461*beat(8,.464,.921)
    both(m,.091,1.078,.329,beat(8,.633,.934),'hold')
    m.y+=.347*arc(dream)
    if(dream)recline(s,m,beds[7],dream,{sleep:step(9,1.117,1.823),curl:.347})
  }
  if(s.world.root.userData.light==='dark'){
    nightWindow(s)
    dim(s,.182*night,'#141d49')
  }
}



const ruby='#ce1923'
function appleCut(g,bitten=false){
  const side=bitten?[[.119,.144],[.138,.116],[.083,.098],[.071,.069],[.097,.047],[.073,.021],[.089,-.021],[.127,-.036],[.192,-.029]]:[[.113,.171],[.184,.127],[.208,.063],[.204,-.042]]
  const skin=soft([[.006,.131],[.064,.164],...side,[.154,-.128],[.082,-.179],[.021,-.164],[-.031,-.187],[-.121,-.154],[-.209,-.021],[-.208,.076],[-.157,.156],[-.083,.17]],1)
  for(let j=-2;j<3;j++){
    const a=j===2?1:.964-.041*j*j
    patch(g,0,0,.049*j,skin.map(([x,y])=>[a*x,a*y]),j<1?'#a81321':ruby)
  }
  if(bitten)patch(g,0,0,.101,soft([[.119,.134],[.14,.112],[.081,.099],[.071,.057],[.086,.037],[.062,.017],[.096,-.026],[.128,-.032],[.167,-.017],[.139,-.064],[.027,-.035],[-.006,.058],[.037,.102]],1),cream)
  trim(g,-.014,.171,0,.021,.117,bark,.229)
  patch(g,-.008,.196,.003,leaf(.144,.164),'#459742').rotation.z=-1.029
  disk(g,-.071,.067,.117,.029,.053,'#ffac8d').rotation.z=-.508
}
function fruit(s,p,bitten,angle,k=1){
  const g=s.use('ruby apple '+bitten,g=>appleCut(g,bitten))
  return inFrame(g,...p.toArray(),k,angle,-.122)
}
function wicker(s,h,sway){
  if(h.absent)return
  arm(h,1,.592,.864+.057*sway,.137,1,'hold')
  s.after(()=>{
    const basket=s.use('orchard basket',g=>{
      const fold=folds(s.H,.611)
      for(let j=0;j<5;j++){
        const y=j*.064-.717,r=.231+.016*j
        fold(g,0,y,0,j%2?'#b9713a':'#c88649',[[0,r],[.021,r+.024],[.063,r+.021]])
        
      }
      disk(g,0,-.377,0,.318,.318,'#6f371c').rotation.x=-pi/2
      patch(g,0,0,.008,soft([[-.326,-.422],[-.308,-.161],[-.186,.001],[0,.042],[.221,-.039],[.332,-.192],[.332,-.428],[.283,-.433],[.262,-.179],[.171,-.067],[.03,-.022],[-.154,-.053],[-.239,-.168],[-.268,-.416]],1),'#b46e38')
      fold(g,0,-.421,0,'#9e542b',[[0,.339],[.028,.351],[.057,.338]])
    })
    inFrame(basket,...wrist(h,1).toArray(),1.07,sway*.249,.228*sin(h.yaw))
  })
}
function disguise(s){
  const q=queen(s,true)
  const {step,t,beat,progress}=s
  const turn=step(4,1.567,1.672)
  const spin=arc(turn)
  const idea=beat(4,.294,.468)
  q.focus+=1.223*idea
  arm(q,1,.401,1.391,.187,idea,'point')
  if(idea)q.fingerAngle=.219
  q.yaw+=2*pi*turn
  q.absent=turn>.526
  if(turn>.526){
    const h=enter(s,'h',q.x,q.z,-.941+2*pi*turn,1.238)
    h.lean+=.386-.254*spin
    h.nod-=.164
    h.joy=.429
    wicker(s,h,spin)
    arm(h,-1,.362,1.061,.358,1,'hold')
    s.after(()=>fruit(s,wrist(h,-1).add(V(-.032,.147,.067)),false,.032))
  }
  if(spin>.001){
    for(let j=0;j<10;j++){
      const a=s.use('smoke fold '+j,g=>{
        const rhomb=soft([[-.51,-.688],[-.354,.356],[.162,.804],[.496,-.466],[.361,-.824]],2)
        patch(g,0,0,0,rhomb,j%2?'#635174':'#8f7294',(o,r,b,l)=>{
          l('#dca86b',.024,[-.393,-.506],[.116,.531],[.276,-.052])
        })
        glint(g,-.039,.044,.036,.117,butter)
      })
      const y=.241+j*.246+.279*sin(pi*2*turn+1.196*j)
      const angle=(j+4.9*turn)*2.4
      inFrame(a,q.x+.717*sin(angle)*spin,y,q.z+.912+.23*cos(angle),spin*.971,.781*sin(angle))
    }
  }
}
function apple(s){
  if(s.plate==='sw_bg_queen_room_v2')return disguise(s)
  const {step,over,at,t,now,beat}=s
  const fall=step(14,1.932,.169)
  const house=cottage(s,0,1-step(14,.817,2.236))
  const {pane}=house
  meadow(s,false)
  const h=enter(s,'h',3.016,1.244,-.924,1.267)
  const near=step(5,6.445,-.186)
  go(h,-.932,.807,near,-1.147)
  const call=beat(6,.268,.869)
  const coax=beat(7,.106,.891)
  const listen=beat(8,.09,.853)
  const offer=beat(9,.136,.917)
  const spell=beat(10,.107,.823,.637)
  const polish=beat(11,.069,.976)
  const give=step(12,1.113,-.129)
  const release=step(12,.655,1.691)
  const into=step(12,1.161,2.081)
  const bitten=t>at(13)+1.637
  const munch=step(13,1.053,.473)*(1-step(13,.802,1.916))
  const drowse=step(13,2.031,2.867)
  const withdraw=step(14,6.134,2.663)
  const leave=step(14,1.058,1.768)
  h.lean+=.126+.037*near+.072*coax+.097*offer-.061*listen+.171*give-.216*release
  h.nod-=.071+.151*call+.117*coax
  h.nod+=.241*spell+.171*munch
  h.tilt+=.114*coax-.079*spell+.108*listen
  h.focus+=.067*spell-.084*call+.154*release
  h.joy=.429*coax+.661*fall
  go(h,5.786,1.448,withdraw,1.36)
  h.absent=h.x>5.614
  if(!withdraw)face(h,1.246,leave)
  const sway=sin(5.143*now)*(.716*arc(near)+.729*arc(withdraw)+.092)
  wicker(s,h,sway)
  arm(h,-1,.382,1.066+.113*coax+.146*offer+.044*sin(now*4.291),.297+.128*near,1-release,'hold')
  const appear=step(6,1.19,1.089)
  const foot=pane(-.117,.052,-.307)
  const m=enter(s,'m',foot.x,foot.z,.564,1.106,foot.y-.787-1.451*(1-appear)-1.563*fall)
  m.behindCounter=m.hideFeet=true
  m.y-=.041*appear
  m.z-=.278*fall
  m.absent=appear<.016||fall>.969
  m.tilt+=.073*appear-.182*drowse-.342*fall
  m.nod+=.143*appear+.124*coax+.201*give-.269*munch+.274*drowse
  m.lean+=.066*appear+.061*coax+.096*offer+.134*give-.082*into+.048*fall
  m.focus+=.104*coax-.401*munch
  m.shut=drowse
  m.sleep=fall
  m.joy=.457*munch
  m.open||=munch>.846
  m.level+=.432*munch
  const hands=appear*(1-step(14,.388,.017))
  for(const d of sides)grasp(m,d,pane(-.106+d*.234,.112,.096),hands)
  const refuse=beat(8,.083,.813)
  if(refuse){
    m.focus+=.428*sin(t*8.172)*refuse
    m.sad=.649*refuse
    arm(m,1,.388,1.145,.311,refuse,'open')
  }
  if(listen||spell)h.tilt+=.13*listen-.081*spell
  s.after(()=>{
    const meet=pane(.477,.311,.208)
    const gripH=V(-.076,.143,.076)
    const gripM=V(-.109+.173*into,-.103,-.061)
    const reach=hands*step(12,.938,.367)
    const hold=give*(1-step(12,.556,1.795))
    if(hold){
      const q=wrist(h,-1).lerp(meet.clone().add(V(.114,-.141,-.052)),hold)
      grasp(h,-1,q,1)
      h.obj.pose(s.t,h)
    }
    const lips=mouth(m)
    const snack=pane(.066,.329,.054).lerp(lips.clone().add(V(.091,-.063,.14)),munch)
    const pit=meet.clone().lerp(snack,into)
    if(reach){
      grasp(m,1,wrist(m,1).lerp(pit.clone().add(gripM),reach),hands)
      grasp(m,-1,wrist(m,-1).lerp(pit.clone().add(V(-.155,-.081,-.035)),into),hands)
      m.obj.pose(s.t,m)
    }
    const p=give<1?wrist(h,-1).add(gripH.lerp(V(-.114,.141,.052),give)):pit.clone()
    const drop=step(13,1.133,4.521)
    p.x-=.231*drop
    p.y-=.529*drop
    p.z-=.393*drop
    if(drop<.949){
      const body=fruit(s,p,bitten,.196*(1-munch)*sin(t*2.913)+.867*drop,.987-.174*munch)
      if(spell||polish){
        for(let j=0;j<5;j++){
          const a=t*(j%2?3.912:4.369)+j*2.394
          const v=.491+.474*sin(a)
          const g=s.use('glaze '+j,g=>glint(g,0,0,0,.086,j%2?'#ffeca6':'#fff8f1'))
          inFrame(g,p.x+.24*cos(a),p.y+.238*sin(a),p.z+.167,v*polish,.34*a)
        }
        body.rotation.y+=.29*spell*sin(3.271*t)
      }
    }
  })
}


function comingHome(s){
  const home=cottage(s,0,.139)
  meadow(s,false)
  dim(s,.162,'#b03741')
  const {step,over}=s
  const places=[[-2.376,.169],[-1.488,1.306],[-.481,.398],[.416,1.406],[1.213,.293],[2.11,1.335],[2.917,.267]]
  for(const [i,ch] of hats.entries()){
    const [x,z]=places[i]
    const o=enter(s,ch,x+3.77,z,-1.161,1.108)
    go(o,x,z,step(1,2.193,-.597+.121*i),-.915)
    o.nod-=.167
    const u=over(1,.474+.041*i,.697+.037*i)
    o.tilt-=.102*u
    startle(o,u)
    o.sad=.466*u
    o.focus-=.483*u
    if(i===0)point(o,-1,u,.146)
  }
}
function prone(m,w,rest=0){
  m.rotationOrder='ZYX'
  m.roll=1.52-.128*rest
  m.yaw=.091+.087*rest
  m.sleep=w
  m.nod-=.16
  m.look=0
  m.shut=w
  arm(m,-1,mix(.303,.071,rest),mix(.729,.963,rest),mix(.224,.375,rest),1,'hold')
  arm(m,1,mix(.124,.057,rest),.99,.397,1,'hold')
}
function beneathWindow(s){
  const {t,step,beat,over}=s
  const move=step(4,2.009,2.848)
  const lift=step(4,1.471,1.451)
  const hold=step(4,1.217,.343)
  const approach=step(2,2.521,-.076)
  const sad=step(3,.666,2.743)
  const dx=1.416*move
  const m=enter(s,'m',.707+dx,1.319,.253,1.211,.452+.347*lift+.018*sin(t*7.615)*arc(move))
  prone(m,1,.662*lift)
  m.nod-=.091*lift
  m.frown=true
  const plate=fruit(s,V(-1.546,floor+.145,1.682),true,-.576,.842)
  plate.rotation.y=-.235
  const crew=[]
  for(const [i,ch] of hats.entries()){
    const front=i<3
    const x=front?[-1.061,-.279,.494][i]:[-2.224,-1.819,1.477,2.389][i-3]
    const z=front?.984:[1.14,-.157,.747,-.129][i-3]
    const o=enter(s,ch,x+(x<0?-.513:1.435),z-.789,x<0?.926:-.946,front?1.339:1.232)
    go(o,x,z,approach,front?.027:x<0?.741:-.682)
    if(front){
      go(o,x+1.416,z,move,.149)
      o.yaw*=1-.931*arc(move)
    }else{
      go(o,x+1.339,z,move,-.492)
      o.focus+=Math.sign(-x)*.184*move
    }
    crew.push(o)
    const bend=approach*(1-lift)
    o.nod+=.169*bend+.071*approach
    o.lean+=(front?.287:.211)*bend+.076*lift
    o.sad=.866*approach
    o.cry=sad
    o.shut+=.681*sad*((.5+.5*cos(t*6.742+i))**5)
    o.tilt+=(.147*sin(t*5.718+i))*sad
    if(front){
      o.genuflect=bend*(.384+.616*hold)
      o.down+=.317*o.genuflect
      o.nod+=.084*sin(t*5.846+i)*beat(3)
      if(i===0)arm(o,-1,.441,.749,.298,beat(2,.622,.966),'open')
      if(i===1)arm(o,1,.089,1.358,.347,beat(3,.044,.879),'open')
      if(hold)for(const d of sides){
        const p=V(m.x+[-1.762,-.988,-.211][i]+.14*d,m.y-.089,1.223)
        grasp(o,d,p,hold)
      }
    }else{
      const call=beat(3,.012+.081*(i-3),.821+.027*(i-3))
      arm(o,1,.138,1.38+.032*sin(t*12.368),.327,Math.max(call,sad),'hold')
      arm(o,-1,.212,1.302,.346,call,'open')
    }
  }
  const oak=s.use('dining room by the sill',g=>{
    for(let i=0;i<3;i++)block(g,1.416*i,0,0,.128,.682,.187,bark)
    block(g,1.384,.603,0,3.49,.136,.682,rust)
    const fold=folds(s.H)
    for(let i=0;i<7;i++)fold(g,.46*i,.745,.097,paper,[[0,.074],[.161,.094]])
    for(let i=0;i<3;i++){
      const a=group(g,.227+i*1.126,0,.763)
      stool(a,false)
      a.rotation.y=.214
    }
  })
  inFrame(oak,2.53,floor,-1.733,1,0,.354)
  dim(s,.162,'#542348')
}
function carry(s){
  if(s.plate==='sw_bg_house_front_v2')return comingHome(s)
  if(s.plate==='sw_bg_house_table2')return beneathWindow(s)
  hill(s,false)
}

// A translucent faceted lid hinged at the rear rail. The lower glass,
// flower garland and handles are fixed to the box when the lid opens.
const reach=1.732,depth=.607,lip=1.366
function pane(g,a,b,c,d,opacity=.183){
  const geometry=new T.BufferGeometry().setFromPoints([a,b,c,a,c,d])
  const mat=new T.MeshBasicMaterial({color:0xa2ddff,opacity,transparent:true,side:T.DoubleSide,depthWrite:false})
  const mesh=new T.Mesh(geometry,mat)
  mesh.renderOrder=5
  g.add(mesh)
}
function fillet(g,p,q,c,w=.047){
  const rail=group(g)
  trim(rail,0,.5,0,w,1,c)
  axis(rail,p,q)
}
function crystal(g){
  const flax='#e2bb6b',dye='#c1883a'
  const base=group(g)
  block(base,0,0,0,3.651,.326,1.311,'#f2d998')
  block(base,0,.324,0,3.741,.065,1.373,flax)
  block(base,0,.382,0,3.442,.081,1.133,cream)
  trim(base,0,.076,.671,3.649,.046,dye)
  for(const d of sides){
    for(let i=0;i<4;i++)patch(g,d*(.073+i*.301),.187,.729,leaf(.169,.337),i%2?pine:fern).rotation.z=d*(i%2?2.064:1.107)
    trim(base,d*1.508,.171,.685,.491,.039,dye)
    disk(base,d*1.713,.178,.702,.064,.063,bark)
    for(const a of sides){
      const r=group(g,d*reach,0,depth*a)
      block(r,0,.293,0,.046,lip-.258,.046,flax)
      disk(r,0,lip,.052,.064,.066,butter)
      block(r,d*.099,.292,-a*.209,.267,.082,.059,dye)
    }
    block(g,d*(reach+.237),.303,0,.067,.073,depth*1.398,bark)
    pane(g,V(d*reach,.33,-depth),V(d*reach,lip,-depth),V(d*reach,lip,depth),V(d*reach,.33,depth))
    pane(g,V(-reach,.33,d*depth),V(-reach,lip,d*depth),V(reach,lip,d*depth),V(reach,.33,d*depth),d>0?.134:.279)
    block(g,0,lip-.01,d*depth,3.579,.054,.069,flax)
    block(g,d*reach,lip-.01,0,.054,.055,2*depth,flax)
  }
  for(let i=-3;i<=3;i++){
    const x=i*.33
    const f=group(g,x,.206+.027*cos(i*2),.748)
    const c=i===0?red:i%2===0?'#ffe8b2':Math.abs(i)===3?'#bd322e':gold
    patch(f,0,0,0,petal(5,0,0,.161,.158,.191),c)
    disk(f,0,0,.028,.044,.041,i%2?cream:brass)
  }
  const lid=group(g,0,lip,-depth)
  const a=reach-.231,b=.282,z=depth-.224,h=.441
  for(const d of sides){
    block(lid,0,b,depth+d*z,2*a,.046,.048,flax)
    block(lid,d*a,b,depth,.042,.048,2*z,flax)
    const l=V(-reach,.033,depth*(1+d)),r=V(reach,.033,depth*(1+d))
    const u=V(-a,b,depth+d*z),v=V(a,b,depth+d*z)
    pane(lid,l,r,v,u,d<0?.266:.158)
    fillet(lid,l,u,flax);fillet(lid,r,v,flax)
    pane(lid,V(reach*d,.026,0),V(reach*d,.026,depth*2),V(d*a,b,depth+z),V(d*a,b,depth-z))
    block(lid,0,.018,(1+d)*depth,3.598,.041,.054,dye)
  }
  pane(lid,V(-a,b,depth-z),V(-a,b,depth+z),V(a,b,depth+z),V(a,b,depth-z),.237)
  const stripe=group(g,0,.755,.622)
  for(let j=0;j<2;j++)trim(stripe,.132*j,0,0,j?.041:.112,.636,'#dcf6ff',-.43)
  stripe.traverse(m=>{
    if(m.isMesh)for(const mat of [].concat(m.material)){
      mat.transparent=true
      mat.opacity=.499
      mat.depthWrite=false
    }
  })
  return {base,lid,stripe}
}
function box(s,p,angle,open){
  const g=s.use('glass and marquetry',crystal)
  inFrame(g,...p.toArray(),1,angle)
  const {lid,stripe}=g.userData.parts
  lid.rotation.x=-1.719*open
  const now=s.now
  const light=s.page===11?s.beat(1,.018,.454):s.beat(7,.018,.609)
  stripe.visible=light>.006
  stripe.position.x=mix(-1.443,1.379,s.over(s.page===11?1:7,.001,.49))
  stripe.scale.y=light
  for(let j=0;j<6;j++){
    const a=s.use('glass glint '+j,g=>glint(g,0,0,0,.143,paper))
    const v=.714+.273*cos(now*5.713+j)
    const pulse=Math.max(0,cos(3.274*now+j*1.274))
    const p=g.localToWorld(V((j%3-1)*1.431,j<3?lip:.431,.722))
    inFrame(a,...p.toArray(),pulse*(.43+.91*light)*v,now*.557)
  }
  return g
}
const vigil=[[-4.308,-1.878],[-3.396,-1.568],[-2.522,-1.739],[-4.759,.468],[-3.927,.916],[-3.011,.997],[-1.998,1.033]]
const centre=.447
function hillsideCast(s,awake,rise,grip,shift){
  const {beat,step,over,t,at}=s
  const gang=[]
  const lower=awake?1:step(5,1.737,.016)
  for(const [i,ch] of hats.entries()){
    const [x,z]=vigil[i]
    const back=i<3
    const k=back?1.127:1.142
    const o=enter(s,ch,x+shift*(i===6?1:.09*i),z,.456+.094*(i%3),k)
    gang.push(o)
    if(!awake&&back){
      const place=[-.399,.343,1.137][i]
      o.x=place
      o.z=.246
      const away=step(5,3.173,1.524+.34*i)
      go(o,place,-1.839,step(5,1.148,1.497+.341*i),-1.625)
      go(o,x,z,step(5,2.631,2.627+.334*i),.527)
      o.lean+=.341*lower*(1-away)
      o.nod+=.116*lower*(1-away)
      both(o,.155,1.233-.362*lower,.423,1-away,'hold')
    }
    o.nod+=.172*(1-rise)
    o.sad=.782*(1-rise)
    o.cry=(awake?0:1-step(6,2.467,.914))*(i%2?.745:.966)
    o.focus+=.372*(1-rise)
    if(!awake&&i>=3){
      const weep=beat(5,.391,.744)
      arm(o,i%2?1:-1,.137,1.338,.357,weep,'hold')
      o.tilt+=.135*weep*cos(t*5.124+i)
      o.nod+=.062*cos(t*3.64+i)*weep
      const bird=beat(7,.393+.038*(i-3),.873)
      o.nod-=.343*bird
      o.focus-=.139*bird
      o.nod-=.21*beat(9,.108,.862)
    }
    if(awake){
      const surprise=beat(2,.177+.054*i,.713+.033*i)
      o.surprise+=.836*surprise
      o.nod-=.269*rise
      o.lean+=.17*surprise
      arm(o,-1,.096,1.391,.246,surprise,'hold')
    }
  }
  let k=null
  if(awake||t>=at(8)){
    const walk=awake?1:step(8,3.888,-.022)
    k=enter(s,'k',6.221,.019,-1.147,1.206)
    go(k,2.897+shift,.812,walk,-.951)
    k.nod+=.204*walk
    k.sad=.486*(1-rise)
    k.lean+=.098*walk
    if(!awake){
      const plead=beat(9,.089,.824)
      const bow=arc(over(9,.542,.976))
      k.lean+=.316*bow
      k.nod+=.126*bow
      arm(k,1,.056,1.107,.323,plead,'hold')
      arm(k,-1,.461,1.052,.419,plead,'open')
    }
  }
  return {gang,k}
}
function carryGlass(s,g,gang,k,grip,lift){
  if(!k||!grip)return
  const o=gang.at(-1)
  face(o,1.418,grip)
  o.x+=.14*grip
  o.z-=.061*grip
  o.genuflect=grip*(.887-.754*lift)
  o.down+=o.genuflect*.285
  o.lean+=.171*grip
  o.tilt-=.073*grip
  face(k,-1.239,grip)
  k.genuflect=grip*(1-.194*lift)
  k.down+=k.genuflect*.279
  k.lean+=.371*grip
  k.nod+=.081*grip
  for(const d of sides){
    grasp(o,d,g.localToWorld(V(-reach-.237,.346,.025-d*.177)),grip)
    grasp(k,d,g.localToWorld(V(reach+.23,.346,.051+d*.206)),grip)
  }
}
function fragment(s,m,x){
  const chip=s.use('one red crescent',g=>{
    patch(g,0,0,0,soft([[-.121,.149],[-.124,-.066],[-.047,-.131],[.126,-.166],[.155,-.081],[.052,-.041],[.039,.01],[-.033,.031],[-.091,.11]],1),ruby)
    patch(g,0,0,.031,soft([[-.121,.149],[-.061,.084],[.013,.077],[.041,.011],[.101,.019],[.139,-.041],[.183,-.069],[.133,-.123],[-.02,-.087],[-.096,-.007]],1),cream)
  })
  const t=s.page===10?s.t-s.at(10)-4.121:9
  if(t<0){chip.visible=false;return}
  const u=clamp(t/1.149)
  const roll=ease(t,1.149,1.933)
  const p=mouth(m).lerp(V(-.789,floor+.149,2.018),u)
  p.y+=arc(u)*1.174+arc(roll)*.156
  p.x-=.298*roll
  const k=.862*ease(t,-.096,.078)
  inFrame(chip,...p.toArray(),k,4.812*u+2.407*roll,.21)
}
function hill(s,awake){
  const {step,progress,t,at,beat,over}=s
  const age=awake?0:t-at(10)-2.032
  const jolt=awake?0:pulse(age,0,.697,.093)*sin(age*15.414)*Math.exp(-age*2.83)
  const grip=awake?0:step(10,.686,-.202)*(1-step(10,.963,4.938))
  const lift=awake?0:step(10,.632,.459)*(1-step(10,.966,3.739))
  const shift=awake?.437:.437*step(10,1.359,.838)+.152*jolt
  const open=awake?step(1,2.49,.312):1-step(5,1.454,1.978)+.462*step(10,.74,1.999)*(1-step(10,.769,5.198))
  const enterRoom=awake?1:step(5,1.799,-.138)
  const sit=awake?step(3,2.662,-.823):0
  const eyes=awake?step(3,.891,-.669):0
  const ground=floor+.086
  processionHill(s)
  const g=box(s,V(centre+shift,ground+.252*lift+.123*jolt,.984),jolt*.102,open)
  const p=g.localToWorld(V(1.274-1.176*sit,.801+.651*(1-enterRoom)-.805*sit,.117-.192*sit))
  const m=enter(s,'m',p.x,p.z,.191,1.281,p.y)
  prone(m,1-eyes,1)
  m.roll+=.124+.144*jolt
  m.nod+=.109*jolt
  m.tilt+=.061*jolt
  m.clothPlane=g.position.y+.463
  const {gang,k}=hillsideCast(s,awake,sit,grip,shift)
  carryGlass(s,g,gang,k,grip,lift)
  s.after(()=>fragment(s,m,shift))
  orchard(s,g,awake,sit,open)
  if(awake)morningOnHill(s,g,m,gang,k,eyes,sit)
}

function orchard(s,g,awake,sit,open){
  const {t,now,beat,over,step,progress}=s
  for(const d of sides){
    blossom(s,'cloud of blossom '+d,d,d<0?.807:.934)
    for(let i=0;i<3;i++){
      const p=s.sight((d<0?.012:.987)-d*.033*i,1.037-.015*cos(i),2.487)
      flower(s,'border '+d+' '+i,p,.697+.21*sin(i*4.14+d),['cosmos','daisy','bell'][i],[red,paper,'#7185d9'][i],1,1)
    }
  }
  // The birds launch from the same branches they fly back to after the
  // jolt. The rim stays clear of feet until the lid is wide open.
  for(const [i,d] of sides.entries()){
    const tree=s.sight(d<0?.108:.884,d<0?.132:.105,.916)
    const fly=awake?step(2,1.672,.968+.446*i):
      step(7,2.017,2.243+i*.459)*(1-step(10,1.758,1.156+.211*i))
    const aim=g.localToWorld(V(d*(awake?1.277:1.248),lip+(awake?.039:.326),awake?.604:.173))
    const p=tree.clone().lerp(aim,fly)
    const wing=arc(fly)
    p.y+=wing*(.788+.237*cos(7.476*now+d))
    p.z+=.684*wing
    const o=enter(s,i?'p':'o',p.x,p.z,-.984*d,.863,p.y)
    o.fly=Math.sqrt(wing)
    if(!awake)face(o,d*1.217,beat(10,.255,.463))
    o.flap=o.fly
    o.lean+=.21*fly
    o.nod+=.186+.073*cos(t*5.193+i)
    o.tilt+=.19*cos(t*3.212+1.644*i)
    o.gape=.441*Math.max(0,cos(t*9.186+i)*fly)
    if(awake){
      const happy=beat(7,.014,.882)
      o.flap+=.88*happy
      o.y+=.087*happy*sin(9*t+i)**2
    }
  }
  const q=enter(s,'q',4.106,-.274,-.369,.796)
  const r=enter(s,'r',5.514,-1.822,-.952,.762)
  r.graze=awake?1-step(2,.861,.684):1-step(7,.984,2.334)
  r.nod+=.094*sin(t*3.732)
  q.tilt+=.117*cos(t*2.567)
  q.crouch=.781
  if(awake){
    const joy=step(3,.588,-.121)
    q.joy+=.884*joy
    r.perk=joy
    q.x+=.477*step(2,1.123,1.719)
    jump(q,progress(2,1.123,1.719),.421)
    jump(q,progress(3,.946,.035),.359)
    jump(r,progress(3,1.001,.455),.302)
  }else{
    r.focus-=.307*beat(8,.119,.796)
    q.lean+=.117*beat(7,.173,.711)
  }
  const opening=awake?2:5
  const n=awake?17:2
  for(let j=0;j<n;j++){
    const right=j%2===0
    const u=progress(opening,5.639+1.5*sin(j*1.218),.627+(awake?.521:1.647)*j)
    if(u===0||u===1)continue
    const p=s.sight(right?.867:.121,.051,1.968)
    const a=s.use('falling petals '+j,g=>{
      patch(g,0,0,0,soft([[-.056,-.094],[-.119,.061],[-.036,.116],[.061,.091],[.073,-.111]],1),j%2?'#ffc8c3':'#f38ba2')
    })
    p.x+=(right?-1:1)*(1.165+.277*(j%6))*u+.266*sin(14*u+j)
    p.y=mix(p.y,floor,u)
    inFrame(a,...p.toArray(),.784*arc(u)**.443,9.213*u+j*.18,2.716*sin(u*3.284))
  }
  for(let j=0;j<(awake?3:2);j++){
    const speed=now*1.342+(awake?.849*Math.max(0,t-s.at(3)):0)
    const x=(j%2?-1:1)*(3.973+.448*sin(now*1.317+j))
    const y=2.896+.441*cos(speed+j)
    flutter(s,'hill '+j,x+(j===2?-1.218:0),y,.55+.146*sin(t*2.59),.547,j%2?'#ee8a21':'#ffbf1b')
  }
}


// A separate crease for each finger. The palm stays pinned to the same
// wrist while the ring and little fingers uncurl a beat after the index.
function fingers(s,m){
  const {t,beat,step,at}=s
  const wake=step(2,1.144,.077)*(1-step(3,.788,-.821))
  if(!wake)return
  const phase=t-at(2)
  const flex=(.5-.5*cos(phase*5.864))
  arm(m,1,.411+.081*flex,1.011+.081*sin(phase*4.991),.296,wake,'open')
  s.after(()=>{
    const limb=m.obj.rig.limbs[1]
    limb.gesture.show('bending')
    const g=s.use('snow wakes',g=>{
      const skin='#ffcca1'
      patch(g,0,0,0,soft([[-.047,-.04],[-.068,.036],[-.052,.106],[.054,.112],[.063,.058],[.031,-.022]],1),skin)
      const joints=[]
      for(let j=0;j<4;j++){
        const a=group(g,(j-1.5)*.029,.077,.009)
        const len=[.076,.089,.081,.059][j]
        patch(a,0,0,0,soft([[-.017,0],[-.014,len*.56],[.017,len*.595],[.017,0]],1),skin)
        const b=group(a,0,len*.475,.004)
        disk(b,0,len*.225,0,.015,len*.329,skin)
        joints.push({a,b})
      }
      const thumb=group(g,-.045,.029,.024)
      disk(thumb,0,.034,.018,.024,.053,skin)
      return {joints,thumb}
    })
    const {joints,thumb}=g.userData.parts
    inFrame(g,...wrist(m,1).toArray(),1.12+.181*wake,-1.388+1.107*wake+.23*flex,.221)
    for(const [j,{a,b}] of joints.entries()){
      const curl=.5+.5*cos(phase*5.864-.794*j)
      a.rotation.set(.243+1.04*curl,.071*j,(1.5-j)*(.189+.096*curl))
      b.rotation.x=1.274*curl
    }
    thumb.rotation.z=.771+.39*flex
  })
}
function applaud(s,o,i){
  const {t,at,beat,progress}=s
  const wave=beat(6,.039+i*.039,.912)
  both(o,.508,1.396,.212,wave,'open')
  o.joy+=.747*wave
  o.tilt+=.137*wave*cos(t*5.881+i)
  const age=t-at(7)-.089*i
  const ready=pulse(age,.019,3.748,.272)
  const time=Math.max(age,0)
  if(ready){
    const u=(time%.977)/.977
    const lift=arc(u)
    jump(o,u,.267+.044*cos(i))
    const gap=.089+.287*sin(time*2*pi/.977)**2
    both(o,gap,1.093+.087*lift,.395,ready,'open')
    o.joy=.866*ready
    o.nod+=.087*lift
    if(o.weights)s.after(()=>{
      for(const l of o.obj.rig.limbs)l.gesture.show('open',0,-1.573*l.s)
      const hat=o.obj.head.userData.hat
      hat.rotation.z+=.147*lift
    })
  }
}
const lane=u=>.352-.017*sin(pi*u)+.008*cos(u*2*pi)
function processionHill(s){
  const g=s.use('track through the hills',g=>{
    const samples=Array.from({length:21},(_,i)=>i/20)
    const ridge=(x,y,z)=>s.sight(.238+.606*x,lane(x)+y,z).toArray().slice(0,2)
    const strip=(base,width,z,c)=>{
      const pts=[...samples.map(x=>ridge(x,base,z)),...samples.slice().reverse().map(x=>ridge(x,base+width*sin(x*pi)**.381+.0001,z))]
      patch(g,0,0,z,pts,c)
    }
    const slope=Array.from({length:57},(_,i)=>i/40-.2)
    const hem=x=>.213+.013*sin(x*pi*4.42)-.021*sin(x*pi)
    const base=[...slope.map(x=>ridge(x,.002+.192*((x-.5)*1.427)**4,-3.118)),...slope.slice().reverse().map(x=>ridge(x,hem(x),-3.118))]
    patch(g,0,0,-3.118,base,'#adc367')
    for(let i=0;i<50;i++){
      const u=-.176+.0274*i
      const [x,y]=ridge(u,hem(u)-.003+.01*sin(i*5.231),-2.776)
      disk(g,x,y,-2.776+i*.0007,.223+.044*cos(i*3.21),.151+.061*cos(i*4.981),['#78a24b','#678940','#709448','#8bad52'][i%4])
    }
    for(let i=1;i<28;i++){
      const u=.022*i+.314*cos(i*5.33)+.224
      const [x,y]=ridge(u,.095+.035*sin(i*5.318),-2.801)
      for(let j=-1;j<=1;j++)disk(g,x+.047*j,y+.017*sin(j*4.1),-2.801+.0007*i+.0001*j,.019,.027,i%2?'#ffe292':'#f8f3dc')
    }
    strip(-.008,.053,-3.023,'#b3ba60')
    strip(.001,.011,-2.965,'#edca70')
    for(const d of sides)for(let i=0;i<5;i++){
      const u=d<0?.039+.014*i:.949-.011*i
      const p=s.sight(.238+.606*u,lane(u)+.047,-2.154)
      const tree=group(g,...p.toArray())
      const h=.471+.137*sin(i*4.392)
      trim(tree,0,.117,0,.042,.239,bark)
      patch(tree,0,.068,.029,soft([[-.202,0],[-.097,.353],[.021,h],[.189,0]],1),i%2?'#60904b':'#407749')
    }
  })
}
function farewell(s){
  const {step,at,progress,t}=s
  if(t<at(8)-.477)return
  const u=step(8,5.188,-.466)
  const scale=1-step(8,.693,4.221)
  const p=s.sight(.273,lane(0),-2.537)
  const queen=enter(s,'l',p.x,p.z,1.14,.431*scale*step(8,.534,-.477),p.y)
  const q=s.sight(.808,lane(1),-2.537)
  go(queen,q.x,q.z,u,1.739)
  queen.y=s.sight(.273+.535*u,lane(u)+.006,-2.537).y
  queen.nod+=.247
  queen.sad=.89
  queen.lean+=.194
}
function morningOnHill(s,g,m,gang,k,eyes,sit){
  const {t,step,beat,over,at}=s
  fingers(s,m)
  const wonder=beat(3,.021,.769)
  m.roll=mix(m.roll,.012,sit)
  face(m,1.268,sit)
  m.focus-=.436*sit
  m.extendedLegs=sit
  m.y-=.177*arc(sit)*ease(sit,.219,.687)+.018*sit
  m.lean+=.213*arc(sit)
  m.nod+=.324*arc(sit)
  m.focus+=.174*beat(5,.106,.907)-.956*beat(6,.138,.913)
  m.surprise=.753*wonder
  if(sit>0){
    arm(m,1,.247,.953,.251,sit,'open')
    arm(m,-1,.121,1.226,.333,wonder,'hold')
    m.nod+=.093*sit
    m.nod-=.261*beat(4,.132,.912)
    m.joy+=.713*beat(6,.151,.938)
    const smile=beat(7,.041,.934)
    m.joy+=.474*smile
    both(m,.092+.117*sin(t*6.112)**2,1.126,.369,smile,'hold')
    m.tilt+=.094*sin(t*6.113)*smile
  }
  const kneel=step(1,2.027,1.861)
  k.genuflect=kneel
  k.x-=.027*kneel
  k.down+=.279*kneel
  k.lean+=.186*kneel-.147*sit
  k.nod+=.086*beat(2,.196,.731)-.331*sit
  k.tilt-=.159*beat(4,.229,.842)
  k.joy+=.439*sit
  const ask=beat(5,.039,.969)
  arm(k,-1,.572,1.091,.341,ask,'open')
  arm(k,1,.13,1.159,.297,ask,'hold')
  arm(m,1,.369,1.04,.358,ask,'open')
  for(const [i,o] of gang.entries()){
    const notice=beat(3,.017,.816)
    o.joy+=.472*notice
    arm(o,i%2?-1:1,.16,1.378,.307,notice,'hold')
    applaud(s,o,i)
  }
  if(sit)halo(s,'morning',V(.939,1.831,.447),over(3,-.112,1.071),butter,12,1.338)
  farewell(s)
}



function wake(s){hill(s,true)}
