// wc_ghost and the v6 parade in game/stories/witch_candy/fx.gd.
// The reader sees the seventh marcher a few beats before the six friends do.
import {books} from '../books.js?v=tales29'
import {stepOf} from '../masquerade.js?v=tales29'
import {gaitAt} from '../../../cast/rig.js'
import {paperKit} from '../../../cast/paper.js'
import {T,V,group,disk,patch,soft,ivory,rose,gold,sides,mix,sin,cos,ease,pi} from '../paper.js?v=tales29'
import {clamp,arc,pulse,arm,both,wave,jump,startle,mouth,wrist,inFrame} from '../stage.js?v=tales29'
import {sweet,light} from './sweets.js?v=tales29'
const order='fcaebd'
const line='R08_ghost:4',lap=9.3,flyAt=8.56,flyTime=7.46,vanish=flyAt+flyTime+.466
// The two wordless takes have identical text in Toktok. Keep the solo
// separate from the chorus, including on a seek directly into the street.
const solo='R08_ghost:1',singAt=3.74,soloAfter=.186
const takes={
  ghost_kid:[6.08,'002345556777765532211100011234456899999886665232046424788999996655430000002357787889999987653322100000'],
  ghost_all:[4.342,'0036667666698975565674333755443656643045788799799987777568545548233210000']
}
function sing(o,key,time){
  const [length,env]=takes[key]
  if(time<0||time>=length)return
  const n=time/.06,i=Math.floor(n)
  o.oo=mix(+env[i]||0,+env[i+1]||0,n-i)/9
  o.nod-=.135*o.oo
  o.lean-=.07*o.oo
}
export function prepare(staging){
  staging.pads[solo]={...staging.pads[solo],post:takes.ghost_kid[0]}
  // Allow the wordless punchline and flight to finish before the next voice.
  staging.pads[line]={...staging.pads[line],post:12.82+lap}
}
// Pairs of narration seconds and route seconds. The actors, passing
// houses, footfalls and flight all use the same distance down the road.
const marks=[[0,0],[3.74,3.74],[8,7.82],[11.6,9.43],[15.6,11.84],
             [19,13.68],[20.55,14.93],[21.5,16.74],[22.03,lap+flyAt],
             [25.83,lap+flyAt+flyTime],[26.58,lap+vanish+.48],[28.3,28.3]]
function paradeTime(seconds,inverse=0){
  if(seconds<=0||seconds>=marks.at(-1)[inverse])return seconds
  const i=marks.findIndex(a=>a[inverse]>=seconds),a=marks[i-1],b=marks[i]
  return mix(a[1-inverse],b[1-inverse],(seconds-a[inverse])/(b[inverse]-a[inverse]))
}
export function score(D,production=false){
  const offset=D.plan.length
  const start=D.L(line).t0+lap
  const sound=(name,t,gain=.277,rate=1)=>{
    const key='effects/'+name+'.mp3'
    const dur=takes[name]?.[0]??({theremin_wobble:1.6,flutter:.55,giggle_bells:.9,vanish:.35,peekaboo:.6,sting:1,swoosh:.7})[name]
    D.plan.push({url:new URL('../'+key,import.meta.url).href,key,t:start+t,dur:dur/rate,rate,gain,bus:'SFX'})
  }
  footsteps(D)
  for(const cue of D.plan)if(cue.key.startsWith('sound/pat_')){
    cue.url=new URL('../effects/'+cue.key.split('/').pop(),import.meta.url).href
  }
  sound('ghost_kid',D.L(solo).t1+soloAfter-start,.766)
  sound('theremin_wobble',.48-lap,.19)
  sound('ghost_all',singAt-lap,.838)
  sound('theremin_wobble',.23,.393,.906)
  sound('flutter',3.041-lap,.168)
  sound('flutter',3.135,.203,1.17)
  sound('flutter',4.031,.213,1.318)
  sound('sting',6.07,.305)
  sound('giggle_bells',7.176,.392)
  sound('peekaboo',7.667,.249)
  for(const [t,rate] of [[0,.91],[1.315,1.17],[2.668,.89],[4.011,1.057],[5.282,1.18],[6.587,.93]])sound('swoosh',flyAt+t,.237,rate)
  sound('peekaboo',flyAt+flyTime-.199,.333,1.145)
  sound('vanish',vanish+.076,.417)
  if(production){
    const zero=D.L(line).t0
    for(const cue of D.plan.slice(offset)){
      if(cue.t>=zero&&!cue.key.includes('ghost_all'))cue.t=zero+paradeTime(cue.t-zero,1)
    }
    sound('ghost_all',21.5-lap,.668,1.035)
  }
}
function makeVisitor(H,g){
  const stock=paperKit(H,{T:.021,ppu:200})
  const cream='#fff9e7',black='#322136'
  const cowl=stock.tube('moonlit hood',[[-.291,.347,.237,.183],[.078,.343,.239,.19],[.238,.307,.212,.178],[.385,.225,.162,.159],[.452,.126,.117,.107],[.472,.052,.064,.043]],{parent:g,tint:cream,capTop:true,capBottom:true})
  light(cowl,.256)
  const folds=[],arms=[],eyes=[]
  // The original has a single wavy edge. Two hinged underskirts just
  // peep past it as the hood banks, without looking like little feet.
  const hem=soft([[-.343,.045],[-.319,.232],[-.254,.361],[-.156,.449],[.004,.49],
    [.154,.451],[.267,.342],[.325,.238],[.346,.081],[.342,-.147],
    [.384,-.248],[.466,-.359],[.467,-.402],[.428,-.429],[.351,-.402],
    [.287,-.359],[.213,-.446],[.152,-.5],[.077,-.482],[0,-.403],
    [-.078,-.472],[-.161,-.505],[-.238,-.424],[-.29,-.356],[-.364,-.407],
    [-.456,-.421],[-.477,-.362],[-.385,-.241],[-.343,-.141]],2)
  for(const d of sides){
    const r=group(g,0,-.089,.192)
    const pts=soft([[-.043,.17],[.307,.117],[.316,-.051],[.378,-.198],
      [.466,-.319],[.413,-.369],[.311,-.288],[.21,-.396],[.132,-.431],
      [.016,-.323],[-.077,-.294]],2).map(([x,y])=>[d*x,y])
    light(patch(r,0,0,0,pts,'#eee4ec'),.282)
    folds.push(r)
  }
  light(patch(g,0,-.012,.256,hem,cream),.276)
  for(const d of sides){
    const wing=group(g,d*.267,-.056,.082)
    const shape=soft([[-.054,-.131],[.102,-.114],[.298,.031],[.311,.202],[.25,.281],[.162,.268],[.127,.191],[-.094,-.023]],2)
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
function visitor(s,pos,swivel,scale,spin,emotion,velocity,clock){
  if(scale<.005)return
  const g=s.use('seventh marcher',g=>makeVisitor(s.H,g))
  const {folds,arms,eyes,round,laugh,glow}=g.userData.parts,t=s.t
  inFrame(g,...pos.toArray(),scale,spin,swivel)
  g.rotation.x=-.117+.052*cos(t*5.5)
  folds.forEach((m,i)=>{
    m.rotation.z=.098*sin(t*6.156-1.177*i)-.174*velocity
    m.rotation.x=.124*sin(t*8.297-.924*i)
  })
  arms.forEach((m,i)=>{
    // Swing the two paper tabs up in front of the eyes as the line
    // lands. One opens a little earlier, on the first giggle.
    const d=sides[i],cover=pulse(clock,7.072+.041*i,7.326+.154*i,.264)
    const imitate=pulse(clock,-5.314,3.674,.263)
    const wave=.103+.291*cos(t*5.693+i*.482)+.163*emotion
    const echo=pulse(clock+lap,5.806,6.604,.29)+pulse(clock+lap,10.076,10.749,.293)
    const up=wave+.136*imitate*sin(6.191*clock+d*.446)-.721*echo
    m.position.z=.082+.251*ease(cover,.09,.555)
    m.rotation.z=d*mix(up,1.596,cover)
    m.rotation.y=d*mix(.271*sin(t*5.717)+.376*emotion,-.106,cover)
    m.rotation.x=.131*arc(cover)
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
// The street and all three loops are in the same three-dimensional coordinate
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
  loop(.996,1.267,.073,.436,.369,.438,1,10)
  // Climb above the witch's hat before the low pass by the windows.
  // The near return on the right clears Dahyun's hat by its own height.
  for(const [x,y] of [[1.574,1.931],[2.121,2.356],[2.949,2.279],[3.763,1.557],
    [4.294,1.417],[5.233,1.948],[5.919,2.259],[6.717,1.923]])pts.push(landmark(x,y,.372))
  loop(7.57,1.568,.097,.597,.376,.437,-1,11)
  pts.push(landmark(7.296,2.147,.331))
  loop(8.237,2.799,-.278,.446,.302,.182,-1,12)
  pts.push(landmark(7.584,2.328,.308),V(2.667,2.816,.316),V(2.976,2.746,.845))
  const curve=new T.CatmullRomCurve3(pts)
  curve.arcLengthDivisions=330
  return u=>{
    const k=clamp(u)
    // Ease away from the hover and brake above the pointed hat.
    const b=.084,f=x=>x*x/(2*b)
    return curve.getPointAt((k<b?f(k):k>1-b?1-b-f(1-k):k-b*.5)/(1-b))
  }
}
const paths=new WeakMap()
function routeFor(s,start){
  const street=s.world.root.userData.street
  const stamp=street.position.z
  if(paths.get(street)?.stamp!==stamp)paths.set(street,{stamp,route:flight(s,start)})
  return paths.get(street).route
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
    m.position.z-=.423
    m.position.y+=.068*sin(clock*6.324+i*1.772)-.105*i/12
    m.rotation.z=clock*2.61+i
    m.scale.setScalar((1-i/12)**.61*(.71+.304*sin(clock*10.8+i*2.184)))
  })
}
// Eight punched paper stars fan out from behind the visitor on the poof.
function vanishingStars(s,p,u){
  if(u<=0||u>=1)return
  const g=s.use('eight sparks above Dahyun',g=>{
    for(let i=0;i<8;i++){
      const path=Array.from({length:10},(_,j)=>{
        const r=j%2?.051:.121
        return [r*sin(j*pi/5),r*cos(j*pi/5)]
      })
      light(patch(g,0,0,0,path,[gold,ivory,'#ffab8e','#ffe787'][i%4]),.773)
    }
  })
  g.position.copy(p)
  g.children.forEach((m,i)=>{
    const a=i*pi/4+.134
    const reach=ease(u,-.136,.87)
    const r=(.794+.243*(i%2))*reach
    m.position.set(r*cos(a),.655*r*sin(a)+.221*reach+.103*arc(u),-.347+.237*cos(2*a))
    m.rotation.set(.192,sin(i*.738+u*8),a+u*4.917)
    m.scale.setScalar(.977*Math.pow(sin(pi*u),.626))
  })
}
// Leave the shop with the children between the window and the reader.
// Their file bends towards us at the web. The return has two staggered
// ranks so everyone, even the small cat, can see the surprise.
const finish=[[-2.179,.383],[-.861,.751],[.238,.227],[1.278,.717],[2.324,.31],[3.39,.766]]
const roadEnd=5.252
function lane(i){
  const [end,z]=finish[i],tail=i===0
  const near=tail?.689:i===1?1.044:1.328
  const a=[3.611,2.463,1.496,.567,-.36,-1.277][i]
  const nodes=[[a,-.733],[-1.855,-.862],[-2.793,-.774],[-3.364,-.48],
    [-3.598,tail?-.101:.031],[-3.438,tail?.279:.667],[-2.849,near-.027]]
  if(!tail)nodes.push([-2.183,near+.007])
  if(i>2)nodes.push([-.949,near-.019])
  if(i>3)nodes.push([.221,near-.027])
  if(i>4)nodes.push([1.314,near-.103])
  nodes.push([end,z])
  const curve=new T.CatmullRomCurve3(nodes.map(([x,z])=>V(x,0,z)))
  // The far lane follows the scale of the little cottages. Integrate
  // the length in local puppet units: changing perspective cannot change
  // the number of steps or make the shoes skate at the bend.
  const samples=[]
  let length=0
  for(let j=0;j<=420;j++){
    const u=j/420,pos=curve.getPoint(u),v=curve.getTangent(u)
    const scale=.742+.258*ease(u,2.528/(nodes.length-1),6.453/(nodes.length-1))
    const yaw=1.469*Math.tanh(1.022*Math.atan2(v.x,v.z))
    const prev=samples[j-1]
    if(j)length+=pos.distanceTo(prev.pos)*2/(scale+prev.scale)
    samples.push({length,pos,scale,yaw,dir:Math.atan2(v.x,v.z)})
  }
  function place(dist){
    let lo=0,hi=samples.length-1
    while(hi-lo>1){
      const m=(lo+hi)>>1
      if(samples[m].length<dist)lo=m
      else hi=m
    }
    const l=samples[lo],r=samples[hi]
    const f=clamp((dist-l.length)/(r.length-l.length))
    // Open the final two steps towards the audience, always keeping
    // a forward component in each leg's own coordinate system.
    const dir=mix(l.dir,r.dir,f)
    const yaw=Math.max(dir-1.019,mix(l.yaw,r.yaw,f)*(1-.621*ease(dist,length-1.048,length)))
    return {x:mix(l.pos.x,r.pos.x,f),z:mix(l.pos.z,r.pos.z,f),scale:mix(l.scale,r.scale,f),yaw,dir}
  }
  return {length,place}
}
const routes=finish.map((_,i)=>lane(i))
function progressAt(i,t){
  const end=roadEnd-.063*(i-2)
  const run=clamp((t+lap+.317)/(lap+end+.317))
  const k=.091
  const u=(run>1-k?1-k*.5-(1-run)**2/(2*k):run)/(1-k*.5)
  // The leader rounds the corner first and takes a few quicker steps.
  // The gap closes again as the parade comes to a soft stop.
  const lead=[0,.004,.033,.071,.103,.137][i]
  return u+lead*arc(u)**2
}
function lineUp(i,t){
  const {length,place}=routes[i]
  const dist=length*progressAt(i,t)
  const here=place(dist)
  return {...here,walk:{d:dist,total:length,dir:here.dir,place}}
}

// Score the actual landing points from the same path and step count as
// gaitAt. Pick out the red shoes and, in the gaps, the witch's heavier
// steps. Playing six complete footfall tracks would obscure the flutter.
function footsteps(D){
  const contacts=[]
  for(const i of [5,0]){
    const {size,name}=books.witch_candy.cast[order[i]]
    const count=Math.round(routes[i].length/(stepOf(name)*size))
    for(let j=0;j<count;j++){
      const strike=(j+.5)/count
      let a=0,b=lap+roadEnd+.2
      for(let k=0;k<18;k++){
        const t=(a+b)/2
        if(progressAt(i,t-lap)<strike)a=t
        else b=t
      }
      if(b<.015||contacts.some(c=>Math.abs(c-b)<.143))continue
      contacts.push(b)
      const scale=lineUp(i,b-lap).scale
      const rate=(i===5?1.09:.888)+.052*cos(j*2.871)
      D.sound('paper.pat',D.L(line).t0+b,{gain_db:(i===5?-9.1:-12.6)-14*(1-scale),rate})
    }
  }
}

export function march(s){
  const live=s.H.performanceScore?.active,voice=s.t-s.at(4)
  const elapsed=live?paradeTime(voice):voice,t=elapsed-lap
  const tail=lineUp(0,t)
  const peek=ease(t,2.379,3.312)*(1-ease(t,3.797,4.259))
  const duck=pulse(t,4.206,4.926,.387)
  const appear=live?ease(voice,15.54,16.25):ease(elapsed,3.016,3.754)
  const show=ease(t,5.047,5.556)
  const tease=pulse(t,7.233,8.187,.273)
  const bob=sin(2*pi*t/1.014)
  const travel=t-flyAt
  const u=clamp(travel/flyTime),gone=clamp((t-vanish)/.375)
  const ha=pulse(t,flyAt+flyTime-.363,vanish+.326,.207)
  const takeoff=V(-3.683,1.548,.083)
  let p,yaw,spin,velocity=0
  let scale=appear*(1-.623*duck),smile=tease
  if(travel>=0){
    const route=routeFor(s,takeoff)
    p=route(u)
    const d=route(u+.006).sub(route(u-.006)).normalize()
    const bank=ease(u,0,.037)*(1-ease(u,.946,1))
    velocity=d.x*bank
    yaw=.426*velocity+.239*(1-bank)*(1-2*u)
    spin=-.36*velocity+.115*sin(t*6.387)*bank
    scale=(1-.303*ease(u,0,.116)+.271*ease(u,.816,.987))*(1+.199*arc(gone))*(1-ease(gone,.248,1))
    smile=pulse(u,.127,.91,.066)+ha
    trail(s,route,u,travel)
    vanishingStars(s,p,clamp((t-vanish-.139)/.888))
  }else{
    // For several steps the child watching already knows. The visitor
    // flutters into the empty space behind the witch and copies her sway.
    // It floats a little higher to round the bend, passes the lamp,
    // and finally ventures into the gap between the last two hats.
    const lift=pulse(t,-2.496,2.543,1.083)
    const x=tail.x+mix(.136,1.169,appear)+.219*lift
    const rise=.092*bob+.109*sin(5*t)
    const height=1.135+rise+.657*lift+.449*ease(t,.141,2.711)
    const sneaking=V(x+.061*sin(t*6),height,tail.z-.424)
    sneaking.lerp(V(tail.x+1.146,2.268+.089*sin(7*t),tail.z-.482),peek)
    sneaking.lerp(V(tail.x+.059,.632,tail.z-.771),duck)
    if(live){
      const fox=lineUp(1,t)
      const gap=V((tail.x+fox.x)*.5,2.23+.083*sin(voice*5),tail.z-.453)
      sneaking.lerp(gap,(1-duck)*(1-ease(t,3.62,4.107)))
    }
    scale*=mix(.661,1,ease(t,.555,3.238))
    smile+=.946*pulse(elapsed,5.951,6.575,.336)+.788*pulse(elapsed,10.311,10.734,.171)
    p=sneaking.lerp(takeoff.clone(),show)
    p.y+=(.091*sin(t*5.016)*pulse(t,5.757,8.178,.366)+.248*tease*(1+cos(t*10.499)))
    yaw=.239+.181*cos(t*4.715)*(1-ease(t,8.168,flyAt))-.349*pulse(t,-5.674,1.812,.522)
    spin=(-.149*bob+.366*tease*sin(t*12.837)-.236*peek)*(1-ease(t,8.194,flyAt))
  }
  if(travel>0)s.world.root.userData.street.userData.wake(p,1-ease(u,.931,.998))
  visitor(s,p,yaw,scale,spin,smile,velocity,t)
  // The rabbit nearly spots it. The witch holds the last pose a little
  // longer than the rest, then the whole line looks back in a ripple.
  const cast=[...order].map((ch,i)=>{
    const r=i?lineUp(i,t):tail
    const o=s.actor(ch,r.x,r.z,r.yaw)
    o.walk=r.walk
    o.scale=r.scale
    o.groundScale=1
    o.look=sin(r.dir)
    const m=o.obj.rig.measure
    const gait=gaitAt(o.walk.d/o.size,o.walk.total/o.size||m.step,{L:m.thigh+m.shin,step:m.step,lift:m.swing})
    const bob=sin(t*6.191-i*.377),march=1-ease(t,5.013,5.741)
    // Each pair of arms briefly droops, then opens with the laugh.
    // The same phrase travels from Dahyun to the witch to the visitor.
    const mimic=elapsed-(5-i)*.276
    const loose=pulse(mimic,3.125,3.489,.357)+pulse(mimic,7.215,7.599,.445)
    const high=pulse(mimic,4.09,4.674,.249)+pulse(mimic,8.246,8.719,.321)
    o.lean+=.067*march+.106*loose
    o.nod+=.079*loose-.065*high
    o.tilt+=(.052*bob-.043*gait.q)*march
    o.shade=1-ease(gone,.1,1)
    const girl=i===5,witch=i===0
    o.imitate=march
    sing(o,'ghost_all',voice-singAt-.019*i)
    if(live)sing(o,'ghost_all',(voice-21.5)*1.035-.019*(5-i))
    for(const d of sides){
      // Keep the ghost pose, but sweep each wrist against its own foot.
      const swing=-d*gait.q
      const lift=witch?1.416:girl?1.399:m.shoulderY+.583*(m.upper+m.fore)
      const x=witch?.748:girl?.648:m.shoulder+.671*(m.upper+m.fore)
      const up=lift+.033*bob+.063*swing-.334*loose+.114*high
      const z=(witch?.235:girl?.179:.181)+.119*swing+.056*loose
      const span=(m.upper+m.fore)*(girl||witch?1.018:.981)
      const maxUp=Math.sqrt(Math.max(0,span**2-(z-m.shoulderZ)**2))
      const y=Math.min(up,m.shoulderY+maxUp*.901)
      const room=Math.sqrt(Math.max(0,maxUp**2-(y-m.shoulderY)**2))
      arm(o,d,Math.min(x-.031*bob,m.shoulder+room),y,z,march,'open')
    }
    o.nod-=.071*march
    const glance=pulse(t,4.282,4.75,.279)*(ch==='e'?1:ch==='c'?.53:0)
    // She listens over her shoulder without turning either sole against
    // the direction of the parade.
    o.look=mix(o.look,-1,glance)
    o.nod+=glance*.198
    o.surprise=Math.max(o.surprise,glance*.74)
    const turn=ease(t,5.39+.067*i,5.91+.067*i)
    const start=5.965+i*.072
    // Hear it first, turn the shoulders, and swivel the feet in the
    // air. Once the friends land only their necks and waists track it.
    const hop=t-start
    const pivot=ease(hop,.178,.705)
    const skip=t-7.482-i*.071
    const faceFront=ease(skip,.164,.65)
    const home=-.063-.041*i
    o.yaw=mix(mix(o.yaw,-.952,pivot),home,faceFront)
    o.look=mix(o.look,-1,turn)
    const gasp=pulse(t,start+.202,start+.763,.267)
    jump(o,clamp((t-start)/.934),i===0?.289:.394)
    startle(o,gasp)
    // The jump brings the paws in to the cheeks at different heights.
    // For the cat the near paw goes under the chin, clear of the whiskers.
    const [width,height]=[[.454,1.363],[.413,1.256],[.489,1.248],[.466,1.221],[.316,1.201],[.374,1.288]][i]
    for(const d of sides)arm(o,d,width+.028*d,height-.049*d,.29+.021*d,gasp,'open')
    const giggle=pulse(t,7.784+i*.069,8.51+i*.04,.253)
    o.tilt+=.115*sin(11*t-i*.349)*giggle
    // Each friend slips into a grin at a different beat of the imitation.
    const grin=pulse(elapsed,.237+.233*i,1.56+.233*i,.271)+pulse(elapsed,4.821-.257*i,6.093-.257*i,.294)
      +pulse(t,.648+.297*i,1.277+.297*i,.242)
      +pulse(t,3.193+.167*i,3.737+.167*i,.187)
    o.joy=Math.max(giggle,grin*(1-glance)*.796)
    jump(o,clamp(skip/.839),i%2?.199:.267)
    if(travel>0){
      const track=ease(travel,0,.684)
      const target=Math.tanh((p.x-o.x)*1.201)
      o.look=mix(-1,target,track)
      const height=clamp((p.y-o.size*1.453)/1.473)
      o.watch=height*track
      o.gaze=mix(-1,target,track)
      o.nod-=.386*track*height
      o.tilt+=track*(.065*target+.094*turnToMoon(t,i))
      o.joy=Math.max(o.joy,.728*pulse(travel,2.124+.545*i,2.797+.545*i,.286))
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
    const shoulder=turn*(1-pivot)
    const present=pulse(t,3.221,5.247,.655)*(1-glance)
    o.twist=(.15-.059*march)*sin(o.yaw)-.677*glance-.594*shoulder-.234*present
    o.focus=(.127+.074*march)*o.look-.217*glance-.106*shoulder-.147*present
    if(faceFront){
      o.twist+=faceFront*(.284*o.look-.47*home)
      o.focus+=faceFront*.176*o.look
    }
    return o
  })
  return cast
}
function turnToMoon(t,i){return sin(t*3.358+i)*pulse(t,14.332,15.563,.568)}
export function sample(s,cast){
  const {t,after,use,at,beat,step,progress,over}=s
  for(const [i,o] of cast.entries()){
    const n=Math.min(3,i+1)
    const start=at(n)+(i===0?-.981:i===1?.523:.203+(i-2)*.576)
    const catchIt=ease(t,start-.499,start+.136),bite=ease(t,start+.136,start+.594)
    const u=ease(t,start+.528,start+.802)
    const mask=pulse(t,start+.194,start+1.214,.329)
    const laugh=pulse(t,start+1.302,start+2.512,.218)
    o.surprise=mask;o.shade=u
    if(i===2)o.haunch=1-u
    if(i!==0){
      const spot=beat(1,-.064+.043*i,.754+.037*i)
      const turn=i===2?1:-1
      o.look=mix(o.look,turn,spot)
      o.focus+=turn*spot*.391
      o.yaw=mix(o.yaw,turn*.747,spot)
      o.surprise=Math.max(o.surprise,spot*.952)
      o.tilt+=turn*.15*spot
      const handsUp=beat(1,.303+.045*i,.587+.036*i)
      arm(o,-turn,.203,1.198,.393,handsUp,'hold')
      const witch=beat(2,.276+.028*i,1.001)
      if(i>1){
        o.focus+=witch*.242
        o.look=mix(o.look,1,witch)
        o.joy=Math.max(o.joy,.744*witch)
      }
      o.nod+=.207*arc(bite)
      o.shut=arc(bite)
    }
    const side=i===1||i===5?-1:1
    const call=t-s.until(1)-soloAfter
    const listen=pulse(call,-.205,takes.ghost_kid[0]+.27,.092)
    if(i&&listen>0){
      const dx=cast[0].x-o.x
      o.look=mix(o.look,Math.sign(dx),listen)
      o.focus+=.23*listen*Math.sign(dx)
      o.tilt+=.132*listen*sin(call*3.095-i*.653)
      o.joy=Math.max(o.joy,listen*ease(call,1.13+i*.28,2.67+i*.28))
    }
    if(i)arm(o,side,.433-.333*bite,1.191+.193*bite,.342,catchIt*(1-u),'hold')
    jump(o,clamp((t-start-.391)/.906),.214)
    const play=pulse(t,start+.954,start+1.928,.292)
    both(o,.537,1.357+.101*sin(t*6+i),.207,play,'open')
    o.tilt+=.107*play*sin(7*t)
    if(i<2)o.joy=laugh
    if(i===0){
      o.surprise=Math.max(o.surprise,beat(1,-.19,.364))
      o.joy=beat(1,.488,.937)
      arm(o,-1,.092,1.288,.381,beat(1,.067,.387),'point')
      wave(o,1,over(1,.574,.994))
      sing(o,'ghost_kid',call)
      if(listen>0){
        for(const d of sides)arm(o,d,.432+.092*sin(call*3.21+d),1.284+.14*(o.oo||0)+.123*d*sin(call*3.14),.271,listen,'open')
        o.tilt+=.213*sin(call*3.14)*listen
        o.joy*=1-listen
      }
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
