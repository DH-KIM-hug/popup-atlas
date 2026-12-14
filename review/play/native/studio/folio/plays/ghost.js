// wc_ghost and the v6 parade in game/stories/witch_candy/fx.gd.
// The reader sees the seventh marcher a few beats before the six friends do.
import {paperKit} from '../../../cast/paper.js'
import {T,V,group,disk,patch,soft,ivory,rose,gold,sides,mix,sin,cos,ease,pi} from '../paper.js?v=tales12b'
import {clamp,arc,pulse,go,arm,both,wave,jump,peek,startle,head,mouth,wrist,inFrame} from '../stage.js?v=tales12b'
import {sweet,light,burst} from './sweets.js?v=tales12b'
const line='R08_ghost:4',flyAt=8.56,flyTime=7.46,vanish=flyAt+flyTime+.466
export function prepare(staging){
  // Allow the wordless punchline and flight to finish before the next voice.
  staging.pads[line]={...staging.pads[line],post:12.82}
}
export function score(D){
  const start=D.L(line).t0
  const sound=(name,t,gain=.277,rate=1)=>{
    const key='effects/'+name+'.mp3'
    const dur=({flutter:.55,giggle_bells:.9,vanish:.35,peekaboo:.6,sting:1,swoosh:.7})[name]
    D.plan.push({url:new URL('../'+key,import.meta.url).href,key,t:start+t,dur:dur/rate,rate,gain,bus:'SFX'})
  }
  for(let j=0;j<11;j++)D.sound('paper.pat',start+j*.474,{gain_db:-11+j*.207,rate:1.038-(j%2)*.183})
  for(const cue of D.plan)if(cue.key.startsWith('sound/pat_')){
    cue.url=new URL('../effects/'+cue.key.split('/').pop(),import.meta.url).href
  }
  sound('flutter',1.317,.168)
  sound('flutter',3.135,.203,1.17)
  sound('flutter',4.031,.213,1.318)
  sound('sting',6.07,.305)
  sound('giggle_bells',7.176,.392)
  sound('peekaboo',7.667,.249)
  for(const [t,rate] of [[0,.91],[1.61,1.17],[3.363,.847],[5.17,1.18],[6.45,.93]])sound('swoosh',flyAt+t,.237,rate)
  sound('peekaboo',flyAt+flyTime-.199,.333,1.145)
  sound('vanish',vanish+.076,.417)
}
function makeVisitor(H,g){
  const stock=paperKit(H,{T:.021,ppu:200})
  const cream='#fff9e7',black='#322136'
  const cowl=stock.tube('moonlit hood',[[-.291,.347,.237,.183],[.078,.343,.239,.19],[.238,.307,.212,.178],[.385,.225,.162,.159],[.452,.126,.117,.107],[.472,.052,.064,.043]],{parent:g,tint:cream,capTop:true,capBottom:true})
  light(cowl,.256)
  const folds=[],arms=[],eyes=[]
  // Bell-shaped paper skirt with five overlapped scallops. They hinge from
  // beneath the hood and lag behind the turn of the head.
  for(let i=-2;i<=2;i++){
    const r=group(g,i*.104,-.075,.154-.014*i*i)
    const pts=soft([[-.154,.069],[.143,.061],[.123+.046*i,-.171],[.123+.059*i,-.341],[.024+.059*i,-.436],[.052*i-.069,-.405],[-.092+.034*i,-.293]],2)
    light(patch(r,0,0,0,pts,i%2?'#f5ebf2':cream),.322)
    folds.push(r)
  }
  const hem=soft([[-.379,-.227],[-.324,.085],[-.306,.249],[-.197,.418],[.006,.502],[.188,.441],[.323,.268],[.343,.051],[.366,-.167],[.44,-.316],[.449,-.418],[.378,-.436],[.281,-.374],[.224,-.511],[.125,-.532],[.023,-.415],[-.102,-.548],[-.207,-.52],[-.289,-.374],[-.418,-.454],[-.461,-.374]],2)
  light(patch(g,0,-.012,.256,hem,cream),.276)
  for(const d of sides){
    const wing=group(g,d*.267,-.056,.082)
    const shape=soft([[-.054,-.126],[.097,-.109],[.276,.051],[.253,.194],[.183,.218],[.108,.191],[-.094,-.023]],2)
    light(patch(wing,0,0,0,shape,cream),.347)
    wing.scale.x=d
    arms.push(wing)
    const x=.133*d
    const dot=disk(g,x,.139,.278,.047,.055,black,o=>o(ivory,-.009,.018,.009))
    const smile=patch(g,x,.127,.28,soft([[-.067,-.019],[-.034,.029],[.011,.041],[.053,.012],[.061,-.024],[0,.01]],1),black)
    light(disk(g,d*.204,.032,.266,.071,.066,'#f997ac'),.153)
    eyes.push({dot,smile})
  }
  const round=disk(g,0,.032,.286,.039,.057,black)
  const laugh=patch(g,0,.031,.288,soft([[-.087,.035],[0,.016],[.084,.041],[.041,-.067],[-.008,-.074],[-.066,-.041]],1),black,o=>o(rose,0,-.052,.058,.028))
  const glow=new T.PointLight('#ffdaa3',.51,1.94,1.31)
  glow.position.set(0,-.028,.432);g.add(glow)
  return {folds,arms,eyes,round,laugh,glow}
}
function visitor(s,pos,swivel,scale,spin,emotion,velocity){
  if(scale<.005)return
  const g=s.use('seventh marcher',g=>makeVisitor(s.H,g))
  const {folds,arms,eyes,round,laugh,glow}=g.userData.parts,t=s.t
  inFrame(g,...pos.toArray(),scale,spin,swivel)
  g.rotation.x=-.117+.052*cos(t*5.5)
  folds.forEach((m,i)=>{
    m.rotation.z=.142*sin(t*6.156-.77*i)-.098*velocity
    m.rotation.x=.124*sin(t*8.297-.924*i)
  })
  arms.forEach((m,i)=>{
    m.rotation.z=sides[i]*(.054+.246*cos(t*5.693+i*.482)+.158*emotion)
    m.rotation.y=sides[i]*(.271*sin(t*5.717)+.376*emotion)
  })
  const smile=emotion>.362
  eyes.forEach(({dot,smile:m})=>{
    dot.visible=!smile;m.visible=smile
    dot.scale.y=1-.864*Math.max(0,1-Math.abs(t%2.849-.756)/.084)
  })
  laugh.visible=smile;round.visible=!smile
  laugh.scale.y=1+.217*cos(t*10.311)
  glow.intensity=scale*(.385+.131*sin(3*t))
}
// The street and all four loops are in the same three-dimensional coordinate
// system. In particular the visitor goes behind the post, then in front of it.
function flight(s,start){
  const set=s.world.root.userData.street
  const landmark=(x,y,z)=>set.localToWorld(V(x,y,z))
  const pts=[start,start.clone().add(V(.391,.589,.155))]
  const loop=(x,y,z,r,h,depth,sign,turns)=>{
    for(let j=0;j<=turns;j++){
      const a=j*2*pi/turns
      pts.push(landmark(x+sign*r*cos(a),y+h*sin(a),z+depth*sin(a)))
    }
  }
  loop(.996,1.119,.046,.468,.391,.391,1,9)
  for(const [x,y] of [[1.731,.774],[2.329,.948],[3.446,1.272],[4.112,1.895],[5.038,2.184],[5.911,1.839],[6.707,1.49]])pts.push(landmark(x,y,.433))
  loop(7.57,1.224,.044,.599,.453,.462,-1,10)
  pts.push(landmark(6.948,1.736,.473),landmark(7.375,2.531,.323))
  loop(8.286,2.803,-.298,.419,.322,.177,-1,10)
  pts.push(landmark(7.534,2.217,.377),V(2.338,2.475,.291),V(2.787,2.63,.941))
  const curve=new T.CatmullRomCurve3(pts)
  curve.arcLengthDivisions=150
  return u=>curve.getPointAt(clamp(u))
}
function trail(s,route,u,clock){
  if(u<=0||clock>flyTime+.643)return
  const stars=s.use('twelve paper sparkles',g=>{
    for(let i=0;i<12;i++){
      const pts=Array.from({length:8},(_,j)=>[sin(j*pi/4)*(j%2?.029:.076),cos(j*pi/4)*(j%2?.029:.085)])
      light(patch(g,0,0,0,pts,[gold,'#ffe5c3','#ffbcbd'][i%3]),.789)
    }
  })
  stars.children.forEach((m,i)=>{
    const lag=.041+i*.047
    m.visible=lag<clock&&clock-lag<flyTime
    if(!m.visible)return
    m.position.copy(route((clock-lag)/flyTime))
    m.position.y+=.068*sin(clock*6.324+i*1.772)-.105*i/12
    m.rotation.z=clock*2.61+i
    m.scale.setScalar((1-i/12)**.61*(.71+.304*sin(clock*10.8+i*2.184)))
  })
}
export function march(s){
  const t=s.t-s.at(4)
  const walk=clamp((t+.399)/5.951)*.613+.387*ease(t,-2.931,5.707)
  const x0=-4.464,tail=mix(x0,-2.179,walk)
  const tip=pulse(t,3.576,3.979,.551)
  const duck=pulse(t,4.282,4.882,.316)
  const appear=ease(t,1.308,2.21)
  const show=ease(t,5.047,5.556)
  const tease=pulse(t,7.233,8.187,.273)
  const bob=sin(2*pi*t/1.014)
  const travel=t-flyAt
  const u=clamp(travel/flyTime),gone=clamp((t-vanish)/.375)
  const ha=pulse(t,flyAt+flyTime-.051,vanish+.326,.197)
  const takeoff=V(-3.683,1.548,.083)
  let p,yaw,spin,velocity=0
  let scale=appear*(1-.623*duck),smile=tease
  if(travel>=0){
    const route=flight(s,takeoff)
    p=route(u)
    const d=route(u+.006).sub(route(u-.006)).normalize()
    velocity=d.x
    yaw=.447*d.x
    spin=-.416*d.x+.098*sin(t*6.387)
    scale=(1-.303*ease(u,0,.116)+.271*ease(u,.816,.987))*(1+.199*arc(gone))*(1-ease(gone,.248,1))
    smile=pulse(u,.127,.91,.066)+ha
    trail(s,route,u,travel)
    burst(s,'the last golden star',p,clamp((t-vanish-.088)/.979),1.01)
  }else{
    const out=mix(.191,1.019,appear),raise=1.077+.114*bob+.118*sin(5*t)
    const sneaking=V(tail-out+.08*sin(t*6),raise,-.013)
    sneaking.lerp(V(tail+.963,2.187+.089*sin(7*t),-.098),tip)
    sneaking.lerp(V(tail-.026,.509,-.227),duck)
    p=sneaking.lerp(takeoff,show)
    p.y+=(.091*sin(t*5.016)*pulse(t,5.757,8.178,.366)+.248*tease*(1+cos(t*10.499)))
    yaw=.253+.181*cos(t*4.715)
    spin=-.149*bob+.366*tease*sin(t*12.837)-.236*tip
  }
  visitor(s,p,yaw,scale,spin,smile,velocity)
  // The rabbit nearly spots it. The witch holds the last pose a little
  // longer than the rest, then the whole line looks back in a ripple.
  const places=[-2.179,-.861,.238,1.278,2.324,3.39]
  const cast=[...'fcaebd'].map((ch,i)=>{
    const x=places[i],z=[.383,.751,.227,.717,.31,.766][i]
    const o=s.actor(ch,x+x0-places[0],z-.142,1.062)
    go(o,x,z,walk,.692)
    const high=.935+.058*sin(t*6.289-i*.323)
    const bob=sin(t*6.191-i*.377),march=1-ease(t,5.013,5.741)
    o.yaw=mix(o.yaw,1.187+.092*bob,march)
    o.tilt+=.081*bob*march
    o.shade=1
    both(o,.663,1.307+.11*bob,.241,high*march,'open')
    o.nod-=.071*march
    const glance=pulse(t,4.282,4.75,.279)*(ch==='e'?1:ch==='c'?.67:0)
    o.look=mix(o.look,-1,glance);o.yaw=mix(o.yaw,-.735,glance)
    o.nod+=glance*.165
    const turn=ease(t,5.39+.067*i,5.91+.067*i)
    const start=5.965+i*.072
    o.yaw=mix(o.yaw,-.952,turn);o.look=mix(o.look,-1,turn)
    const gasp=pulse(t,start+.202,start+.763,.267)
    jump(o,clamp((t-start)/.934),i===0?.289:.394)
    startle(o,gasp)
    const giggle=pulse(t,7.784+i*.069,8.51+i*.04,.253)
    o.tilt+=.115*sin(11*t-i*.349)*giggle
    o.joy=giggle
    jump(o,clamp((t-7.482-i*.071)/.839),i%2?.199:.267)
    if(travel>0){
      const track=ease(travel,0,.684)
      const target=Math.tanh((p.x-o.x)*1.201)
      o.look=mix(-1,target,track)
      o.yaw=mix(o.yaw,.913*target,track)
      o.nod-=.44*track*clamp((p.y-o.size*1.453)/1.473)
      o.tilt+=track*(.065*target+.094*turnToMoon(t,i))
      const follow=pulse(travel,1.476+i*.479,2.029+i*.479,.236)
      arm(o,i<2?-1:1,.546,1.381,.249,follow,'point')
      if(i===5){
        const hello=ease(u,.866,.993)
        o.nod-=.171*hello
        o.joy=Math.max(o.joy,ha)
        arm(o,-1,.561,1.298,.251,hello*(1-gone),'open')
        jump(o,clamp((t-vanish+.312)/.783),.194)
      }else{
        wave(o,1,clamp((travel-5.721-.087*i)/1.734))
        o.joy=Math.max(o.joy,ha)
      }
      o.joy=Math.max(o.joy,gone)
    }
    o.twist=.27*sin(o.yaw)
    o.focus=.188*o.look
    return o
  })
  return cast
}
function turnToMoon(t,i){return sin(t*3.358+i)*pulse(t,14.332,15.563,.568)}
export function sample(s,cast){
  const {t,after,use,at,beat,step,progress,over}=s
  for(const [i,o] of cast.entries()){
    const n=Math.min(3,i+1)
    const start=at(n)+(i===0?-.448:i===1?.523:.203+(i-2)*.576)
    const catchIt=ease(t,start-.499,start+.136),bite=ease(t,start+.136,start+.594)
    const u=ease(t,start+.528,start+.802)
    const mask=pulse(t,start+.194,start+1.214,.329)
    const laugh=pulse(t,start+1.302,start+2.512,.218)
    o.surprise=mask;o.shade=u
    if(i===2)o.haunch=1-u
    o.nod+=.207*arc(bite);o.shut=arc(bite)
    const side=i===1||i===5?-1:1
    arm(o,side,.433-.333*bite,1.191+.193*bite,.342,catchIt*(1-u),'hold')
    jump(o,clamp((t-start-.391)/.906),.214)
    const play=pulse(t,start+.954,start+1.928,.292)
    both(o,.537,1.357+.101*sin(t*6+i),.207,play,'open')
    o.tilt+=.107*play*sin(7*t)
    if(i<2)o.joy=laugh
    if(i===0){
      arm(o,-1,.069,1.332,.351,beat(1,.126,.387),'point')
      wave(o,1,over(1,.574,.994))
      o.yaw-=.449*beat(1,.059,.676)
    }
    if(i>=2){
      const copy=beat(3,.571+i*.058,1.091)
      both(o,.539,1.358+.086*cos(6*t+i),.171,copy,'open')
    }
    if(i>0&&catchIt>0&&bite<1)after(()=>{
      const snack=use('midnight candy'+i,g=>sweet(g,5))
      const pos=V(0,1.239,.767).lerp(wrist(o,side),catchIt).lerp(mouth(o),bite)
      pos.y+=arc(catchIt)*(.754+.377*(i%2))
      inFrame(snack,...pos.toArray(),(1-bite)*.897,pi*2*catchIt)
    })
  }
}
