import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales26'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales26'
import {folds} from '../tide.js?v=tales26'
import {foreground} from '../stage.js?v=tales26'


const milk='#fff0d2',blue='#235bad',scarlet='#c02b20',sun='#ffbe36'
const pages=[null,knock,unwrap,jaw,knot,midnight,parade,slipper,prince,bridge,garden,morning]
export default function play(s){pages[s.page](s)}
play.width=p=>[0,9.34,8.33,7.87,8.18,9.24,8.526,8.526,8.652,10.44,9.844,8.793][p]
play.prepare=staging=>{
  for(const [key,post] of Object.entries({'02:2':.691,'03:1':1.078,'04:4':1.275,'05:2':.58,'06:3':3.226,'08:1':1.346,'09:2':1.052,'10:1':.756,'10:4':1.042}))staging.pads['R'+key]={post}
}
play.score=D=>{
  const at=(n,i)=>D.timeline.scenes[n-1].lines[i-1].t0
  const align=(key,...times)=>{
    const sounds=D.plan.filter(q=>q.key.endsWith('/'+(key[0]==='!'?key.slice(1):'el_nc_'+key)+'.mp3')).sort((a,b)=>a.t-b.t)
    for(const [i,q] of sounds.entries())q.t=times[i]??q.t
  }
  align('lid_ding',at(2,2)+.418)
  align('box_rustle',at(2,1)+.098,at(2,2)-.13)
  align('!pop',at(3,2)-.472,at(7,1)-.143,at(8,1)-.168)
  align('jaw_crack',at(3,2)-.438)
  align('nut_roll',at(3,2)+.153)
  align('cloth_swish',at(4,1)+.581,at(4,2)+.64)
  align('knot_pluck',at(4,2)+3.021)
  align('basket_set',at(4,4)+1.452)
  align('!yawn',at(4,4)+3.751)
  align('clock_bong',at(5,1)+1.586)
  align('wink_ting',at(5,3)+.279)
  align('snare_march',at(6,3)+1.458,at(6,3)+2.538)
  align('slipper_whoosh',at(7,2)+1.651)
  align('slipper_tap',at(7,2)+2.836)
  align('mice_scurry',at(6,2)-.41,at(7,1)+1.577,at(7,4)-.417)
  align('transform_shimmer',at(8,1)+2.119)
  align('cape_flutter',at(8,1)+2.571)
  align('snow_tin',at(9,3)+1.701)
  align('snow_touch',at(9,4)-.146)
  align('gate_wafer',at(10,1)+1.948)
  align('tiptoe_ting',...[0,.603,1.206,1.809].map(dt=>at(10,3)+dt-.258))
  align('!chime_up',at(11,2)+2.642)
  align('warm_chord',at(8,3)+.143,at(11,2)+3.879)
  align('petal_fold',at(10,4)+1.776)
}

function gift(s,p,k,lid=0,yaw=0){
  const q=s.use('red parcel',g=>{
    block(g,0,0,0,.782,.044,.589,'#841930')
    for(const d of sides){
      block(g,.368*d,.012,0,.045,.502,.565,'#9c1632')
      block(g,0,.012,.287*d,.774,.502,.04,scarlet)
    }
    const hinge=group(g,0,.511,-.303)
    block(hinge,0,-.011,.289,.829,.096,.654,scarlet)
    block(hinge,0,.081,.29,.123,.019,.642,sun)
    block(hinge,0,.079,.293,.814,.024,.126,sun)
    trim(hinge,0,.035,.624,.116,.101,sun)
    trim(g,0,.258,.314,.117,.51,sun)
    ribbon(g,sun,.858).position.set(0,.329,.34)
    return {hinge}
  })
  inFrame(q,...p.toArray(),k,0,yaw)
  q.userData.parts.hinge.rotation.x=-lid*1.88
}
function fir(s,p,k){
  const g=s.use('party fir',g=>{
    const fold=folds(s.H,.609)
    fold(g,0,0,0,wood,[[0,.126],[.533,.086]])
    const baubles=[]
    for(let i=0;i<4;i++){
      const branch=group(g,0,.229+i*.517,0),r=1.195-.202*i
      const shade=i%2?'#22633e':'#184f36'
      fold(branch,0,0,0,shade,[[.03,r,.529*r],[.148,r*.901,.491*r],[.77,r*.234,.186*r],[.898,r*.128,.123*r]])
      for(let j=-3;j<=3;j++){
        const x=j*r*.27,z=(.536-.019*j*j)*r
        disk(branch,x,.054,z,r*.196,.155,shade)
        const u=trim(branch,x,.241+.024*j*j,z+.043,.341*r,.066,sun,j*.136)
        u.rotation.y=.11*j
        if(Math.abs(j)%2===i%2){
          const b=group(branch,x,.221+.021*j*j,z+.059)
          disk(b,0,-.137,0,.098,.102,[scarlet,sun,blue][(j+4+i)%3],o=>o(milk,-.027,.026,.024))
          baubles.push(b)
        }
      }
      if(i===2||i===0)ribbon(branch,scarlet,.818).position.set(-.072,.291,.542*r+.063)
    }
    const star=patch(g,0,2.754,0,petal(5,0,0,.266,.278,.417),sun)
    return {star,baubles}
  })
  inFrame(g,...p.toArray(),k)
  const {baubles,star}=g.userData.parts
  star.rotation.z=.177*sin(3.616*s.now)
  for(const [j,b] of baubles.entries())b.rotation.z=.185*sin(s.now*3.44+j*1.119)
}
function knock(s){
  const {sight,over,at,t}=s
  const x=sight(.961,.738,.204),u=ease(t,at(2)-.296,at(2)+1.057)
  const leaf=s.use('oak door',g=>{
    block(g,-.67,0,0,1.345,2.564,.09,'#753922')
    for(let i=0;i<2;i++){
      trim(g,-.671,.658+1.237*i,.055,1.152,1.138,'#52261b')
      trim(g,-.671,.66+1.237*i,.08,1.011,.995,'#874428')
    }
    disk(g,-1.155,1.238,.134,.092,.088,sun)
  })
  inFrame(leaf,x.x,x.y,x.z,.997,0,1.867*u-.034*sin(t*28)*pulse(t,at(2)-.378,at(2)-.108))
  leaf.rotation.z=.064*(1-u)
  fir(s,sight(.174,.769,-.389),1.087)
  for(let i=0;i<3;i++)s.item('gift',-3.592+.621*i,floor,.27,.534+.123*(i%2),0,i*.336,'fir gifts '+i)
  const a=s.actor('a',-.254,.307,-.678),d=s.actor('d',-1.51,-.109,-.75)
  const notice=ease(t,at(2)-.572,at(2)+.25),welcome=over(3,0,.894)
  a.yaw+=notice*1.414;a.look=-1+2*notice;a.joy=.398+.345*notice-.25*arc(notice)
  if(!notice)point(a,-1,.951,.29)
  lookUp(a,1-.601*notice)
  go(a,.76,.59,welcome,.723)
  wave(a,1,clamp((t-at(2)+.039)/1.748))
  d.yaw+=notice*1.765;d.look=-1+2*notice
  jump(d,s.progress(2,.916,-.025),.192)
  d.joy=.698-.486*notice;d.focus=.312*notice
  arm(d,1,.523,1.368,.234,over(2,.219,.399)-over(3,.233,.81),'open')
  const e=s.actor('e',x.x-.692,-.307,-.319,floor)
  e.absent=u<.126
  const walk=ease(t,at(2)+.395,at(3)+1.484)
  go(e,2.012,.344,walk,-.679)
  e.scale=.926+.074*walk;e.groundScale=e.scale
  e.focus=-.346;e.joy=.834;e.nod+=.164*arc(over(3))
  both(e,.277,.899+.157*welcome,.402,1,'hold')
  if(!e.absent)s.after(()=>{const p=between(e);p.y-=.215;gift(s,p,.899,0,-.385)})
}

// The front and sides are the printed apron of the same table on all three pages.
function top(s){
  const q=s.sight(.509,.633,.577)
  foreground(s,'supper table',[[.148,.652],[.229,.589],[.768,.589],[.848,.657],[.848,.703],[.149,.703]],.526)
  return q
}
function school(s,ch,x,yaw,z=-.065){
  const a=s.actor(ch,x,z,yaw,.411)
  a.hideFeet=true
  a.behindCounter=true
  a.look=Math.sign(yaw)
  a.focus=.248*a.look
  return a
}
function unwrap(s){
  const {over,t,at}=s,p=top(s)
  p.x=-.146
  const send=over(1,.114,.896),lid=over(2,-.061,.391),up=over(2,.285,.763),hop=arc(up)
  const a=school(s,'a',-1.249,.619)
  const e=school(s,'e',.513,-.371,.027)
  const d=school(s,'d',2.135,-.81)
  go(d,1.757,-.315,over(1,.115,.798),-.738)
  d.nod+=.159;peek(d,over(2,0,.326)-over(3,.296,.883))
  e.joy=.773;e.lean+=.232*arc(send);e.nod+=.233*arc(over(1))
  const q=V( .362,1.041,.286).lerp(p,send)
  q.y+=.09*arc(send)
  e.x-=.163*arc(send)
  e.down+=.115*arc(send)
  const letGo=1-over(1,.343,.763)
  for(const sign of sides)grasp(e,sign,q.clone().add(V(.354*sign,.158,0)),letGo)
  if(!letGo)point(e,-1,s.beat(3,.026,.837),-.059)
  gift(s,q,.999,lid)
  const b=s.actor('b',q.x,q.z,-.447,q.y+.068+.301*up+.305*hop)
  b.scale=.401+.599*up;b.tilt=.122*hop;b.absent=lid<.12
  b.chew=s.beat(3,.332,.665)*(.523+.441*sin(11.61*t))
  b.shut=1-up
  b.nod+=.152*arc(over(4,.135,.687));b.wink=s.beat(4,.542,.82)>.75?1:0
  a.nod+=.182*(1-.599*up)
  both(a,.257,1.144,.335,over(1,.551,.98),'open')
  a.joy=.179+over(3,.62,.949)*.632
  a.surprise=hop
  const reach=ease(t,at(2)-.611,at(2)+.006)*(1-over(2,.166,.639))
  a.x+=.248*reach
  a.z+=.141*reach
  bend(a,reach,.523)
  // A corner of the lid traces a circle about its back hinge.
  grasp(a,1,V(q.x-.388,q.y+.52+.273*sin(1.88*lid),q.z-.303+.273*cos(1.88*lid)),reach)
  if(t>at(4)-.379)wave(a,1,s.progress(4,1.791,-.236))
  halo(s,'spring',p.clone().add(V(0,.803,0)),over(2,.44,.895),sun,9,.488)
}
function perch(s){
  const p=top(s)
  const g=s.use('stand',g=>{
    for(const [i,w] of [.761,.691].entries())block(g,0,i*.054,0,w,.06,.438,i?sun:'#aa5529')
    trim(g,0,.073,.226,.694,.049,scarlet)
    for(let i=-2;i<=2;i++)disk(g,.132*i,.072,.248,.023,.024,sun)
    trim(g,0,.413,-.201,.368,.728,'#e09c44')
    disk(g,0,.782,-.204,.184,.132,'#df9b3a')
  })
  inFrame(g,...p.toArray())
  const b=s.actor('b',p.x,p.z,-.163,p.y+.11)
  b.scale=.978
  return b
}
function jaw(s){
  const {t,at,over}=s,b=perch(s),a=school(s,'a',-1.298,.671),d=school(s,'d',1.333,-1.097,.149)
  const walk=over(1,.132,.852)
  const feed=ease(t,at(1)+1.156,at(2)-1.553)
  const press=ease(t,at(2)-1.478,at(2)-.48)
  const crack=ease(t,at(2)-.474,at(2)-.311)
  const recoil=pulse(t,at(2)-.281,at(2)+.856,.25)
  const roll=clamp((t-at(2)+.399)/1.582)
  go(d,.72,.251,walk,-1.427)
  d.twist=-.692*walk*(1-crack)
  d.tilt=-.171*feed*(1-crack)
  d.joy=.81*(1-feed);d.focus=.219-.315*crack
  d.nod+=.183*press
  d.lean-=.065*feed*(1-recoil)
  d.sad=crack
  const sorry=over(3,.123,.829)
  d.look=-1
  if(crack>0)startle(d,recoil)
  both(d,.062,.749,.333,over(2,.489,.859),'hold')
  const bow=.784*arc(sorry)+.341*over(3,.008,.266)
  bend(d,bow,.845)
  b.yaw=.289-.482*crack
  b.chew=feed*(1-press)
  b.broken=crack
  b.tilt=.136*crack+.119*sin((t-at(2))*14)*recoil
  b.sad=crack
  b.nod+=.106*press
  const nut=s.use('walnut',g=>{
    const fold=folds(s.H,.569)
    fold(g,0,0,0,'#9e5227',[[-.133,.029],[-.083,.107],[0,.134],[.084,.107],[.132,.018]])
    disk(g,0,0,.103,.129,.119,'#9e5227',(o,a,r,l)=>{
      for(let i=-1;i<2;i++)l('#662f1c',.012,[-.072,.063*i],[-.014,.063*i+.016],[.048,.063*i])
    })
    trim(g,0,0,.119,.262,.021,'#e39546')
  })
  if(!crack){
    arm(d,1,.315,1.083+.129*arc(walk),.381,1,'hold')
    arm(d,-1,.341,1.16,.276,feed,'open')
  }
  a.surprise=recoil;a.sad=crack;a.joy=.762*(1-walk);a.focus+=.117*walk
  go(a,-.941,.087,over(2,.413,.936),.613)
  startle(a,recoil)
  arm(a,-1,.126,1.214,.281,over(2,.279,.772))
  arm(a,1,.497,.928,.31,over(2,.463,.871),'open')
  bend(a,over(3,-.196,.471),.57)
  s.after(()=>{
    const mouth=b.obj.load.getWorldPosition(V())
    const dest=mouth.clone().add(V(.114,-.043,-.051))
    if(crack<1){
      grasp(d,1,dest,feed*(1-crack))
      grasp(d,-1,b.obj.key.getWorldPosition(V()),feed*(1-crack))
      d.obj.pose(s.now,d)
    }
    const p=wrist(d,1).lerp(mouth,feed)
    p.z+=.078*(1-feed)
    const drop=clamp(roll*2.216)
    p.lerp(V(b.x-.991,b.y+.016,b.z+.274),drop)
    p.y+=.168*arc(drop)+.044*Math.abs(sin(roll*pi*4.429))*(1-roll)
    p.x-=.739*(1-(1-roll)**2)
    inFrame(nut,...p.toArray(),.89,-roll*7.13)
    halo(s,'crack',mouth,clamp((t-at(2)+.47)/.751),sun,7,.326)
  })
}



function cloth(s,key,p,k,turn,c){
  if(k<.01)return
  const g=s.use(key+' folded square',g=>{
    patch(g,0,0,0,soft([[-.341,0],[0,-.319],[.341,0]],1),c,(o,a,r,l)=>{
      l(shade(c,1.5),.011,[-.271,-.03],[0,-.266],[.271,-.03])
      for(const d of sides)o(shade(c,1.47),d*.021,-.207,.012,.03,d*.603)
    })
    trim(g,0,-.012,.013,.612,.023,shade(c))
  })
  inFrame(g,...p.toArray(),k)
  g.rotation.x=turn
}
function knot(s){
  if(s.plate==='nc_bg_chair_evening'){tuck(s);return}
  const {over,t,at}=s,b=perch(s),d=school(s,'d',1.787,-.839)
  const a=school(s,'a',-1.19,.385,.199)
  a.y+=.164
  const reach=over(1,.017,.294),pick=over(1,.23,.674),wrap=over(2,.044,.486),tight=over(2,.468,.697)
  const done=over(2,.69,.96),snug=over(3,.328,.874)
  d.sad=1-.943*done;d.joy=.573*done
  both(d,.083,.953,.275,.901)
  d.nod+=.166*(1-done)+.15*arc(snug)
  go(a,-.586,.236,ease(t,at(1)+1.692,at(2)+.52),1.281)
  const moveIn=pick*(1-wrap)
  a.x+=.172*wrap+.166*moveIn
  a.z+=.187*wrap+.169*moveIn
  a.lean+=.235*wrap-.096*tight;a.twist=.127*wrap*(1-snug)
  a.tilt=.139*wrap
  a.sad=1-.928*tight;a.joy=.726*done
  a.nod+=.173*(1-pick)+.149*arc(snug)
  b.broken=1-tight;b.tied=tight
  b.tilt=.167*b.broken
  b.nod+=.236*arc(done);b.shut=.989*snug
  b.yaw=-.451
  const yellow=top(s).add(V(1.471,.056,.073))
  cloth(s,'yellow',yellow,.964,-1.456,'#ffd04d')
  const start=V(-1.113,yellow.y,.588)
  const held=start.clone().lerp(V(-.612,1.473,.762),pick)
  const take=over(3,.091,.662)
  b.y+=.279*take;b.x-=.095*take;b.z+=.281*take
  b.roll=1.24*(1-(1-take)**2);b.rotationOrder='ZXY'
  if(take>0){
    b.x+=.169*take
    const back=over(3,.142,.537)
    a.x-=.091*back;a.z+=.099*back;a.yaw-=.572*back
    a.tilt+=.174*back;a.focus-=.239*back;a.nod+=.114*back
    b.y-=.101*take
    b.yaw+=.52*take
  }
  s.after(()=>{
    const neck=head(b,0,-.25,.281)
    held.lerp(neck,wrap)
    for(const side of sides){
      const tug=held.clone().add(V(side*(.224-.139*tight+.053*arc(tight)),.058*side*arc(tight),0))
      tug.lerp(b.obj.rig.body.localToWorld(V(-.119,.899-.479*side,.079)),take)
      grasp(a,side,tug,reach)
    }
    a.obj.pose(s.now,a)
    const left=wrist(a,-1),right=wrist(a,1)
    const p=start.clone().lerp(left.clone().lerp(right,.5),reach).lerp(neck,wrap)
    cloth(s,'blue',p,1-.987*tight,-1.471*(1-pick),blue)
    if(wrap>0&&done<1){
      for(const [i,end] of [left,right].entries())cord(s,'silk '+i,end,neck,.066,blue).scale.x=1-.881*done
    }
    halo(s,'secured',neck,clamp((t-at(2)-2.937)/.869),milk,6,.214)
  })
}
function basket(s,night=false){
  const [cx,rim,x1,x2]=night?[.876,.699,.816,.936]:[.788,.674,.712,.862]
  foreground(s,'linen',[[x1,rim],[x2,rim],[x2,rim+.031],[x2-.009,.799],[x2-.027,.838],[x1+.019,.838],[x1+.003,.789]],1.179)
  return s.sight(cx,rim,.782)
}
function nest(s,night=false,wake=0){
  const p=basket(s,night)
  const b=s.actor('b',p.x+.46-.41*wake,p.z,-.147-.346*wake,p.y+.041-.142*wake+.146*arc(wake))
  b.tied=1;b.scale=night?.968:1.089
  b.rotationOrder='ZXY';b.roll=1.509*(1-wake)
  b.sleep=1-wake;b.nod+=.066*arc(wake)
  both(b,.152,.966,.338,1-wake)
  return b
}
function tuck(s){
  const {at,step,t,sight}=s
  const b=nest(s),a=s.actor('a',1.283,.534,1.083)
  const close=step(4,.772,-.125),lower=step(4,.955,.568)
  const walk=step(4,2.66,1.889),sit=step(4,.826,4.48),doze=step(4,1.326,4.959)
  const yawn=pulse(t,at(4)+4.047,at(4)+4.825,.365)
  go(a,1.704,.683,close,1.228)
  const seat=sight(.19,.816,.272)
  go(a,seat.x,seat.z,walk,.273)
  a.y=mix(a.y,seat.y,sit)
  a.seat=sit;a.kick=sit*(1-doze)
  const bendDown=pulse(t,at(4)+1.083,at(4)+1.466,.426)
  bend(a,bendDown,.852)
  a.nod+=.299*doze+.103*lower*(1-walk)
  a.sleep=doze;a.shut=yawn;a.surprise=yawn
  a.tilt=-.234*doze+.189*(1-walk)
  both(a,.139,.776,.321,sit)
  arm(a,-1,.081,1.328,.344,yawn)
  if(walk===0){
    b.x=mix(a.x+.748,b.x,lower)
    b.y=mix(.794,b.y,lower)+.132*arc(lower)
    b.roll=mix(1.273,b.roll,lower);b.z=mix(.913,b.z,lower)
    const w=1-step(4,.361,1.459)
    s.after(()=>{
      for(const sign of sides)grasp(a,sign,b.obj.root.localToWorld(V(-.069,1.122-sign*.453,.068)),w)
      a.obj.pose(s.now,a)
    })
  }
}
function midnight(s){
  const {over,sight,t,at}=s,ring=clamp((t-at(1)-1.548)/1.847)
  const wake=over(1,.527,.939),grow=over(2,-.144,.767),wink=over(3,-.487,.239)
  const p=sight(.241,.777,.146),a=s.actor('a',p.x,p.z,.224+.527*grow,p.y)
  a.seat=1;a.sleep=1-wake;a.nod+=.285*(1-wake)
  a.tilt=-.231*(1-wake);a.surprise=arc(grow)
  a.scale=1-.256*grow
  a.y+=.134*grow
  both(a,.147,.749,.274,1-wake)
  arm(a,-1,.283,1.499,.275,arc(wake))
  point(a,1,arc(grow),.284)
  lookUp(a,wake*(1-wink))
  a.look=2*grow-1
  a.focus=-.851*wake+1.138*grow
  const face=sight(.108,.213,-.866)
  const hands=s.use('twelve',g=>{
    trim(g,0,.237,0,.048,.495,sun)
    disk(g,0,.011,.012,.065,.072,sun)
  })
  inFrame(hands,...face.toArray(),1,-.193*(1-wake)-.174*sin(pi*ring*7)*arc(ring))
  halo(s,'strike',face,ring,sun,12,1.014)
  const foot=sight(.677,.704,-.542)
  const tree=foreground(s,'growing fir',[[.511,.696],[.535,.654],[.509,.627],[.556,.561],[.53,.557],[.593,.464],[.554,.461],[.63,.344],[.584,.328],[.643,.247],[.618,.235],[.665,.167],[.651,.15],[.655,.092],[.673,.071],[.688,.124],[.715,.152],[.685,.171],[.735,.243],[.715,.26],[.759,.312],[.74,.359],[.798,.476],[.766,.481],[.819,.569],[.782,.586],[.837,.635],[.797,.656],[.829,.697]],foot.z)
  tree.children[0].position.copy(foot).negate()
  tree.position.copy(foot)
  tree.scale.set(1+.081*grow,1+.128*grow,1)
  for(const [i,[x,y]] of [[.592,.466],[.631,.562],[.684,.288],[.733,.429],[.649,.618],[.773,.557]].entries()){
    const q=sight(x,y,-.42)
    q.sub(foot).multiply(tree.scale).add(foot)
    const bead=s.use('fir berry '+i,g=>disk(g,0,0,0,.079,.081,i%2?scarlet:blue))
    inFrame(bead,...q.toArray(),1+.211*cos(5.39*t+i*1.941))
    halo(s,'fir bell '+i,q,clamp((grow-i*.11)*2.416),milk,5,.273)
  }
  const b=nest(s,true,wink)
  b.wink=s.beat(3,.131,.404)>.587?-1:0
  if(wink)wave(b,-1,s.progress(3,1.322,.243))
}



const ranks=[['j',-1.953,1.287],['k',-1.435,1.165]]
const mice=[['f',.773,1.079],['h',1.604,.766],['i',2.109,1.379]]
function battalion(s,march){
  const {t,at}=s
  for(const [i,[ch,x,z]] of ranks.entries()){
    const p=march?ease(t,at(3)+1.389-.267*i,at(3)+4.074-.142*i):1
    const o=s.actor(ch,-4.652-.47*(1-i),z,1.455)
    o.absent=march&&p<.052
    o.groundScale=o.scale=1.162
    go(o,x,z,p,2.319-.112*i)
    o.twist=.223;o.focus=.258
    const salute=march?clamp((t-at(3)-3.891)/.871):0
    arm(o,1,.399,1.436,.298,arc(salute),'hold')
    if(march)o.nod+=.118*arc(salute)
    else o.lean-=.249*s.beat(2,.698,.951)
  }
  const b=s.actor('b',-.887,1.306,1.193)
  b.tied=1;b.scale=1.219
  b.focus=.292
  if(march){
    b.yaw-=2.15*(s.over(3,-.291,.192)-s.over(3,.861,1.931))
    b.look=Math.sign(b.yaw)
    const call=pulse(t,at(3)+.339,at(3)+2.657,.561)
    point(b,-1,call,.137)
    b.nod-=.128*call
  }else{
    const duck=s.beat(2,.399,.779)
    b.down+=.196*duck;b.lean+=.635*duck;b.shut=duck
    b.yaw-=1.914*s.over(4,.713,.959)
    wave(b,-1,s.progress(4,1.21,2.486))
  }
}
function hole(s){
  foreground(s,'mouse arch',[[.795,.487],[.999,.487],[.999,.652],[.9,.652],[.9,.6],[.89,.573],[.869,.57],[.851,.581],[.842,.606],[.842,.648],[.795,.648]],-1.149)
  return s.sight(.873,.652,-1.581)
}
function parade(s){
  const {sight,over,t,at}=s
  const p=sight(.233,.768,-.14)
  const a=s.actor('a',p.x,p.z,.638,p.y+.144)
  a.scale=.744;a.seat=1;a.kick=.348
  a.focus=.331;a.nod+=.213
  a.surprise=over(1,.163,.423)-over(2,.158,.719)
  arm(a,-1,.173,1.236,.312,over(1,.223,.694))
  arm(a,1,.134,.769,.316)
  const mouth=hole(s)
  for(const [i,[ch,x,z]] of mice.entries()){
    const k=i===0
    const start=k?at(1)-.077:at(2)+.429*(i-1)-.439
    const peek=ease(t,start,start+.81),out=ease(t,start+(k?1.571:.463),start+(k?3.681:2.056))
    const m=s.actor(ch,mouth.x,mouth.z-.232+.497*peek,-.088,mouth.y)
    m.absent=peek<.006
    const show=peek*.515+.485*out
    m.scale=.075+.925*show
    const meet=ease(t,at(3)-.69+.22*i,at(3)+1.671+.294*i)
    m.look=-1;m.focus=-.121
    go(m,x+.994,z-1.26,out,-1.179)
    m.y=mix(mouth.y,floor,out)
    go(m,x,z,meet,-.831)
    m.wag=.843
    m.stand=(k?over(2,-.299,.089)*(1-over(2,.722,1.188))+meet:i===1?meet:0)
    m.listen=s.beat(3,0,.569)
    if(k){
      const call=s.beat(2,.096,.632,.415)
      m.joy=.712*call
      arm(m,1,.317,.964,.212,call,'open')
      arm(m,-1,.449,.878,.263,call,'open')
      m.nod-=.174*call
      m.tilt=.183*sin(8.82*t)*arc(peek)
    }else{
      m.nod+=.278*arc(out)*(.5+.5*cos(t*13.662))
      if(i===2)m.nod+=.235*meet*(1+.369*cos(t*10.31))
    }
    if(k)m.focus-=.203*arc(out)
  }
  battalion(s,true)
}
function shoe(s,p,yaw,tilt,size=1){
  const q=s.use('satin shoe',g=>{
    const fold=folds(s.H,.612)
    fold(g,0,0,0,'#943953',[[0,.282,.127],[.032,.309,.133]])
    fold(g,0,0,0,milk,[[.026,.304,.135],[.079,.299,.132],[.124,.241,.113]])
    fold(g,.147,0,0,milk,[[.099,.132,.113],[.175,.074,.091]])
    disk(g,-.092,.123,0,.179,.092,'#cc7955').rotation.x=-1.575
    const bow=ribbon(g,'#ef9a73',.303)
    bow.position.set(.101,.191,.091)
    return {bow}
  })
  inFrame(q,...p.toArray(),1.124*size,tilt,yaw)
}
function slipper(s){
  const {t,over,at,sight}=s
  const lift=over(1,.388,.826),step=over(1,.619,1.142)
  const wind=over(2,.011,.321),cast=ease(t,at(2)+1.216,at(2)+1.685)
  const fly=clamp((t-at(2)-1.663)/1.173),land=clamp((t-at(2)-2.836)/.415)
  const done=over(2,.624,.908)
  const p=sight(.233,.768,-.14),a=s.actor('a',p.x,p.z,.638,p.y+.144*(1-lift))
  a.seat=1-lift;a.scale=.744;a.groundScale=a.scale
  a.y=mix(a.y,floor,step)
  go(a,-2.387,.412,step,.513)
  a.nod+=.198*(1-wind)-.238*arc(fly)
  a.focus+=.447;a.joy=.762*over(4,.171,.966)
  const follow=cast-done
  a.twist=-.523*(wind-cast)+.482*follow
  a.lean+=.561*follow-.134*(wind-cast)
  a.tilt+=.175*(wind-cast)-.18*follow
  both(a,.138,.844,.323,1-lift,'hold')
  arm(a,-1,.449,1.076,.347,wind-done,'open')
  const poseY=.889+.544*wind-.3*cast
  arm(a,1,.355+.107*cast,poseY,.301-.322*wind+.39*cast,1-done,fly?'open':'hold')
  const target=V(-.206,floor+.013,1.634)
  if(fly<1)s.after(()=>{
    const live=wrist(a,1)
    const p=live.lerp(V(-1.937,1.063,.59),ease(fly,0,.237))
    p.x+=.056;p.z+=.061
    p.lerp(target,fly)
    p.y+=1.19*arc(fly)
    shoe(s,p,-.127-.259*sin(fly*pi),-.262*wind*(1-fly)-2*pi*fly)
  })
  else{
    target.y+=.072*arc(land)
    shoe(s,target,-.127,.149*arc(land))
    halo(s,'tap',target.clone().add(V(.036,.127,.021)),land,milk,7,.392)
  }
  battalion(s,false)
  const home=hole(s)
  for(const [i,[ch,x,z]] of mice.entries()){
    const shock=clamp((t-at(2)-2.803-.052*i)/(.769-.071*i))
    const turn=ease(t,at(3)+.491+.201*i,at(3)+1.432+.193*i)
    const run=clamp((t-at(4)+.642-.791*i)/1.804)
    const bend=clamp((run-.695)/.305)
    const exit=clamp((t-at(4)-1.127-.791*i)/.623)
    const m=s.actor(ch,x,z,-.831+2.048*turn)
    m.look=-1+2*turn;m.focus=-.115*(1-turn)
    m.stand=(i===2?0:1-ease(turn,0,.774))
    m.wag=.517+.48*turn
    m.surprise=arc(shock)
    m.listen=arc(shock)
    m.sad=turn
    m.nod+=i===2?.281*(1-shock):-.103*arc(shock)
    if(!i)both(m,.089,.782,.339,s.beat(3,-.617,.56))
    jump(m,shock,i===1?.449:i===2?.131:.287)
    go(m,home.x,home.z+.344,run,pi)
    m.yaw+=.218*arc(bend)
    m.y+=run*(home.y-floor)
    if(exit>0){
      m.z-=.89*exit
      m.walk={d:.89*exit,total:.89,dir:pi}
    }
    m.scale=1-.468*bend-.518*exit
    m.absent=exit>.981
  }
}



function prince(s){
  const {t,at,over}=s
  const start=at(1)+2.173,u=ease(t,start,start+1.461)
  const a=s.actor('a',-1.036,.641,.494)
  const shoeBack=clamp((t-at(1)+.649)/.681)
  const foot=V(-.109,floor+.009,1.376).lerp(V(a.x+.096,floor+.009,.803),shoeBack)
  foot.y+=.289*arc(shoeBack)
  if(shoeBack<1)shoe(s,foot,.059,-pi*2*shoeBack,1-ease(shoeBack,.741,1))
  a.focus=.327;a.nod+=.277*(1-u)
  a.scale=.744+.256*u
  a.joy=.553*(1-u)
  a.offerSole=.553*arc(shoeBack)
  const cut=u<.5
  const g=s.actor(cut?'b':'g',.573,.741,-.637+2*pi*u)
  g.look=-1;g.focus=-.34+.317*arc(u)
  g.scale=cut?1.219+.913*u:.923+.077*u
  g.tied=1
  const bow=over(2,-.116,.474)
  bend(g,arc(bow),.917)
  g.joy=.673-.309*arc(bow)
  const thank=1-over(2,.275,.637)
  arm(g,-1,.061,1.032,.312,thank)
  g.nod+=.242*arc(over(1))+.146*arc(u)
  startle(a,arc(u))
  const see=s.beat(2,.076,.929)
  a.surprise=see;a.joy+=.724*over(3,.063,.711)
  arm(a,-1,.078,1.169,.281,see)
  point(a,1,s.beat(2,.471,.977),.037)
  if(!cut){
    const touch=s.beat(3,0,.271)
    if(touch)s.after(()=>{
      grasp(g,1,g.obj.knot.getWorldPosition(V()),touch)
      g.obj.pose(s.now,g)
    })
  }
  const reach=over(3,.263,.796)
  go(g,.136,.703,reach,-.622)
  arm(g,-1,.584,1.017,.266,reach,'open')
  const shake=over(4,-.352,.447)
  holdTogether(s,a,g,shake)
  jump(a,s.progress(4,.862,.11),.117)
  const center=V(.551,1.422,.849)
  halo(s,'turn',center,u,milk,11,1.166)
  if(u<=0||u>=1)return
  for(let i=0;i<9;i++){
    const m=s.use('red wood '+i,g=>patch(g,0,0,0,[[-.095,-.069],[.115,-.023],[.129,.193],[-.148,.119]],i%3?scarlet:sun))
    const f=u*8.22+2*pi*i/9
    inFrame(m,.574+.887*cos(f),.127+arc(u)*(1.269+.459*sin(i))+.066*i,.759+.617*sin(f),arc(u),f-.416,f/2)
  }
}
function decking(x){return .341+.264*(1-(x/3.277)**2)}
function span(s){
  const g=s.use('snow bridge',g=>{
    const w=.386
    for(let i=-8;i<=8;i++){
      const x=i*w,y=decking(x)
      const plank=block(g,x,y-.112,.492,w+.013,.112,1.618,i%3?'#985739':'#914627')
      plank.rotation.z=-.047*x
    }
    const arch=Array.from({length:13},(_,i)=>{const x=(i-6)*.547;return [x,decking(x)]})
    for(const d of sides){
      const z=.492+d*.792
      patch(g,0,0,z,[...arch,...arch.map(([x,y])=>[x,y-.128-.047*x*x]).reverse()],'#663720')
      for(let i=-2;i<=2;i++){
        const x=i*1.582,y=decking(x)
        block(g,x,y-.057,z,.146,d===1?.139:.941,.155,'#723522')
        if(d===1)continue
        disk(g,x,y+.894,z,.117,.109,wood)
        disk(g,x,y+.948,z+.017,.111,.078,milk)
      }
      if(d===-1)for(const [h,c] of [[.402,'#824628'],[.804,'#874529'],[.857,milk]]){
        patch(g,0,h,z+.104,[...arch,...arch.map(([x,y])=>[x,y-(c===milk?.062:.117)]).reverse()],c)
      }
    }
    for(let j=0;j<3;j++){
      const x=-1.892+.74*j
      trim(g,x,.131,1.603,1.191,.061,wood,j===1?.147:-.033)
      trim(g,x,.193,1.607,1.067,.063,milk,j===1?.147:-.033)
    }
  })
  g.position.y=.02
}
function flake(s,key,p,k,turn){
  const g=s.use('crystal '+key,g=>{
    for(let j=0;j<6;j++){
      const arm=group(g)
      arm.rotation.z=j*pi/3
      trim(arm,0,.117,0,.039,.221,'#faffff')
      for(const d of sides)trim(arm,d*.038,.165,0,.028,.123,'#f6fbff',-d*.741)
    }
    disk(g,0,0,.026,.066,.063,'#ceeeff')
  })
  inFrame(g,...p.toArray(),k,turn)
}
function bridge(s){
  const {t,at,over}=s
  weather(s,'snow',.811,null,.214,27)
  span(s)
  const a=s.actor('a',1.491,.598,.516),g=s.actor('g',2.541,.536,-.521)
  const move=ease(t,at(2)+.776,at(3)+1.416)
  const hold=over(2,.049,.349)
  go(a,-1.738,.603,move,-.613)
  go(g,-.681,.55,move,-.486)
  const u=clamp((t-at(3)-1.69)/(at(4)-.229-at(3)-1.69))
  const settle=clamp((t-at(4)+.215)/.827)
  const offer=over(3,.567,.906)
  g.tied=1
  for(const o of [a,g]){
    o.y=decking(o.x)+.027
    o.focus-=offer*.22
    o.joy=.226
    const link=ease(move,0,.036)*(1-ease(move,.946,1))
    o.twist=.785*link
    o.focus-=.69*link
    lookUp(o,.832*arc(u))
  }
  point(g,-1,s.beat(1,0,.832),.131)
  a.look=1-2*move
  const hand=V((a.x+g.x)*.5,(a.y+g.y)*.5+.819+.031*sin(t*5.34),.694)
  grasp(a,1,hand,hold);grasp(g,-1,hand,hold)
  a.surprise=arc(u)
  arm(a,-1,.625,1.156+.077*arc(settle),.252,offer,'open')
  g.joy+=.456*settle;a.joy+=.387*settle
  a.nod+=.147*settle
  const other=clamp((t-at(3)-1.846)/3.746)
  flake(s,'branch',V(-.504+.963*other,.304+2.438*arc(other),1.744),.641*(1-other),other*5.117)
  s.after(()=>{
    const palm=wrist(a,-1).add(V(-.064,.127,.048))
    const p=V(-.022,decking(0)+1.103,-.173).lerp(palm,ease(u,0,1))
    p.y+=1.475*arc(u)
    p.x+=.278*sin(3*pi*u)*arc(u)
    flake(s,'palm',p,1-.263*u,pi*2.687*u+.114*sin(5*t))
    halo(s,'touch',p,settle,milk,6,.339)
  })
}



function rosebud(s,key,p,k,bloom,sway){
  const g=s.use('rose '+key,g=>{
    trim(g,0,.274,0,.055,.593,'#4d9663')
    for(const sign of sides)patch(g,0,.076,.016,leaf(.29,.394),'#68a976').rotation.z=sign*1.032
    const crown=group(g,0,.645,.018)
    const tips=[]
    for(let i=0;i<5;i++){
      const pivot=group(crown)
      const blade=patch(pivot,0,0,-.011*i,soft([[-.051,.006],[-.202,.146],[-.213,.29],[-.095,.409],[.045,.433],[.189,.369],[.222,.198],[.136,.047],[.081,.011]],2),i%2?'#ffacaa':'#f49193',(o,a,r,l)=>{
        l('#af4c653e',.014,[.022,.07],[-.045,.195],[.021,.34])
      })
      tips.push({pivot,blade})
    }
    const center=disk(crown,0,0,.053,.131,.135,sun)
    return {tips,center}
  })
  const {tips,center}=g.userData.parts
  inFrame(g,...p.toArray(),k,sway)
  for(const [i,{pivot,blade}] of tips.entries()){
    pivot.rotation.z=(i-2)*(.213+.344*pi*bloom)
    blade.rotation.y=(i-2)*.312*(1-bloom)
    blade.scale.x=.755+.245*bloom
  }
  center.scale.setScalar(.147+.878*bloom)
}
function wafers(s,open){
  for(const d of sides){
    const g=s.use('wafer '+d,g=>{
      for(let i=0;i<8;i++){
        const c=i%2?'#f69f5b':'#ffe490'
        block(g,0,.289*i,0,.478,.3,.238,c)
        for(let j=-1;j<=1;j++)trim(g,.129*j,.289*i+.144,.131,.023,.314,'#be6829',.371)
        trim(g,0,.289*i+.273,.146,.487,.048,milk)
      }
      for(let i=0;i<9;i++){
        const a=i*pi/16
        const w=group(g,d*1.021*(cos(a)-1),2.293+.807*sin(a),0)
        w.rotation.z=d*a
        block(w,0,-.126,0,.481,.253,.231,i%2?'#e68d41':'#ffcf64')
        trim(w,0,-.089,.137,.474,.043,'#ffecb4')
      }
      for(let j=0;j<7;j++)disk(g,.162*cos(j),2.369+.135*sin(j),.218+.011*j,.168,.152,j%2?'#e56573':'#fb97a4')
      disk(g,0,2.397,.306,.135,.104,scarlet)
    })
    const z=-1.282
    inFrame(g,.834+d*(1.021+2.439*open),.072,z-.531*open,1-.494*open,0,-d*1.367*open)
    g.visible=open<.996
  }
}
function garden(s){
  const {t,at,over}=s
  const open=ease(t,at(1)+1.753,at(2)+.433)
  wafers(s,open)
  const a=s.actor('a',-2.836,.213,.613),g=s.actor('g',-1.609,.174,.437)
  a.focus=.492;g.focus=.439;g.tied=1
  point(g,1,s.beat(1,.063,.877),.216)
  const rise=over(2,-.285,.235),sway=over(2,.231,.904)
  const spin=ease(t,at(3)-.522,at(3)+2.754)
  const finish=over(4,.047,.697)
  const c=s.actor('c',.836,-1.544,-.819)
  go(c,.974,.516,rise,-.438)
  c.absent=rise<.017;c.scale=.25+.75*rise
  c.groundScale=c.scale
  const pointFoot=ease(spin,0,.113)*(1-ease(spin,.863,1))
  c.toes=pointFoot
  c.pirouette=pointFoot
  const angle=4*pi*spin
  // The toe of the supporting shoe is the centre of the turn.
  const offset=V(.119,0,.193).applyAxisAngle(V(0,1,0),angle-.438)
  c.x+=pointFoot*(.031-offset.x)+.332*sway
  c.z+=pointFoot*(.216-offset.z)
  c.yaw+=angle
  c.shut=pointFoot;c.joy=.87;c.tilt=.126*sin(angle+.441)
  c.twist=.336*sin(angle)*pointFoot
  c.nod-=.067*pointFoot
  const curtsy=over(4,.014,.787)
  bend(c,arc(curtsy),.881)
  const welcome=s.beat(2,.052,.763)
  for(const d of sides){
    arm(c,d,.635,1.256,.247,welcome,'open')
    const reach=d<0?.241*sin(4*pi*spin):.264+.146*cos(4*pi*spin)
    arm(c,d,.656-.139*reach,1.102+reach,.177,pointFoot,'open')
    arm(c,d,.399,.753,.193,arc(curtsy),'hold')
    arm(c,d,.084,.829,.216,finish,'hold')
  }
  a.joy=.823*rise;g.joy=.785*sway
  const clap=pulse(t,at(2)+.269,at(4)-.321,.547)
  both(a,.16+.112*cos(10.438*t),1.094+.063*sin(t*7.212),.339,clap,'open')
  a.tilt=.067*clap*sin(6*t)
  g.nod+=.157*arc(sway)+.144*arc(curtsy)
  arm(g,-1,.091,1.046,.232,rise)
  if(finish){
    both(a,.122,1.083,.376,finish)
    bend(g,arc(finish),.482)
  }
  for(const [i,x] of [-.536,.38,2.299,3.141].entries()){
    const start=at(3)-.318+.601*i
    const bud=ease(t,start,start+.79)
    const close=i===3?over(4,.501,.846):0
    const wave=.157*bud*sin((t-start)*5.637)*(1-finish)
    rosebud(s,i,V(x,floor,1.262-.374*(i%2)),[.858,.743,1,.927][i],bud*(1-close),wave)
    halo(s,'rose sugar '+i,V(x,.732,1.27),bud,sun,7,.488)
  }
}


function morning(s){
  const {over,sight,t,at}=s,p=sight(.19,.809,.364)
  const a=s.actor('a',p.x,p.z,.27,p.y)
  const wake=over(1,.332,.656),rise=over(1,.791,1.039)
  const reach=over(2,.023,.576),pick=over(2,.623,.893),hold=over(2,.827,1.006)
  const stretch=arc(over(1,.303,.866))
  a.seat=1-rise;a.sleep=1-wake;a.tilt=-.211*(1-wake)
  a.kick=stretch;a.y=mix(p.y,floor,rise)
  a.nod+=.289*(1-wake)-.172*stretch
  a.joy=.692*wake
  both(a,.131,.839,.307,1-wake)
  if(stretch)both(a,.493,1.488,.152,stretch,'open')
  go(a,2.043,.699,reach,1.229)
  go(a,1.103,.954,hold,.391)
  bend(a,arc(pick)*.716,.936)
  const b=nest(s)
  b.x-=.438*pick;b.y+=.134*pick+.087*arc(hold)-.421*hold;b.z+=.14*pick+.315*hold
  b.roll-=1.939*pick;b.yaw-=.238*pick
  b.sleep=.962
  b.x-=.312*hold
  a.tilt+=.231*hold
  a.shut+=.905*hold
  const grab=over(2,.45,.681)
  if(grab)s.after(()=>{
    for(const side of sides){
      const q=b.obj.rig.body.localToWorld(V(side*.216,1.079-.213*side,.148))
      grasp(a,side,q.lerp(a.obj.rig.body.localToWorld(V(.153*side,.948+.065*side,.392)),pick),grab)
    }
    a.obj.pose(t,a)
    // Lift at the elbows, then turn away from the basket with the doll.
    const anchor=b.obj.rig.body.localToWorld(V(0,.955,-.055))
    b.obj.root.position.addScaledVector(between(a).sub(anchor),pick)
  })
  halo(s,'last wink',sight(.673,.31,-.744),clamp((t-at(1)-.197)/2.284),milk,7,.759)
  if(hold===1&&t>at(2)+4.108&&t<at(2)+4.681){b.sleep=0;b.wink=-1}
}


