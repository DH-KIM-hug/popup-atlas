// The six faces on wc_cut_parade. A mouth changes colour with the
// candy, independently of walking, laughing, looking back or blinking.
import {formed} from './formed.js?v=tales29'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {paperKit} from '../../cast/paper.js'
import {gaitAt} from '../../cast/rig.js'
import {outfit} from '../../cast/paper-outfit.js?v=fern2'
import {V,group,cut,disk,patch,trim,soft,oval,pi,sin,cos,mix,ease,shade,sides} from './paper.js?v=tales29'
const cream='#fff0cb',sugar='#ffe0b8',rose='#f99683',lemon='#ffcc49',licorice='#291929',felt='#66357b',velvet='#482257',grape='#552865',caramel='#f79323',mint='#59cbbd',aqua='#339d99',cocoa='#5d331e'
const star=(r,x=0,y=0)=>Array.from({length:10},(_,j)=>[sin(j*pi/5)*r*(j%2?.53:1)+x,cos(j*pi/5)*r*(j%2?.53:1)+y])
const clamp=w=>Math.max(0,Math.min(1,w))
// Blush, coat markings and noses share the head print. Only the thin
// eye and mouth cuts have to move when a speaker looks aside or sings.
function facePrint(name){
  const kid=name==='kid',person=kid||name==='witch',bear=name==='bear',cat=name==='cat'
  const y=person?-.039:-.009
  return (o,a,r,l,P)=>{
    if(name==='fox'){
      const half=[[0,-.039],[.077,-.042],[.131,.09],[.224,.119],[.286,.065],[.319,-.059],[.505,-.034],[.477,-.275],[.239,-.409],[0,-.419]]
      const pts=soft([...half,...half.slice(1,-1).reverse().map(([x,y])=>[-x,y])],2)
      a(butter,g=>{g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.closePath();g.fill()})
    }
    if(cat){
      const pts=soft([[-.318,-.138],[-.116,-.036],[0,.134],[.118,-.039],[.304,-.114],[.221,-.328],[0,-.404],[-.238,-.317]],2)
      a(butter,g=>{g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.closePath();g.fill()})
      for(let i=-1;i<=1;i++){
        a('#d45824',g=>{g.beginPath();g.moveTo(.119*i-.046,.401);g.lineTo(.119*i+.05,.401);g.lineTo(.146*i+.021,.167+.041*i*i);g.fill()})
        for(const d of sides)l(russet,.023,[.395*d,-.109+i*.065],[.486*d,-.095+i*.09])
      }
    }
    if(bear)o(cream,0,-.138,.157,.144)
    for(const d of sides)o(name==='rabbit'?'#ffc2ab':rose,d*(person?.241:bear?.266:.293),y-.098,person?.056:.066,person?.051:.062)
    if(person)o('#d5804e',0,y-.064,.018,.016)
    else o(name==='rabbit'?'#a99779':'#50271c',0,-.069,bear?.045:cat?.035:.031,bear?.032:.024)
    if(cat)l('#50271c',.014,[0,-.076],[0,-.128])
  }
}
function candyFace(h,name){
  const person=name==='witch'||name==='kid',cat=name==='cat',bear=name==='bear'
  const dark='#46281e',w=person?.155:bear?.166:.181,y=person?-.039:-.009
  const ink=(p,x,y,z,pts,c=dark,draw=null)=>{
    const m=cut(p,pts,c,draw,x,y,z,{thickness:.004,edgeWidth:0,pxPerUnit:480})
    m.castShadow=false
    return m
  }
  const eyes=sides.map(d=>{
    const x=d*w
    const dot=ink(h,x,y,.248,oval(0,0,.039,.046))
    const lid=ink(h,x,y,.248,soft([[-.054,-.013],[-.033,.025],[0,.036],[.036,.021],[.054,-.018],[.027,.002],[.001,.008],[-.032,-.002]],1))
    const brow=ink(h,x,y+.083,.246,soft([[-.049,-.013],[-.026,.02],[.003,.024],[.039,.013],[.044,-.007],[.008,.006],[-.01,.005],[-.026,.003]],1),cocoa)
    for(const m of [dot,lid,brow])m.rotation.y=.139*d
    return {d,x,dot,lid,brow}
  })
  const corner=person?-.181:-.157
  const mouth=group(h,0,corner,person?.249:.251)
  mouth.rotation.x=.154
  const lip=ink(mouth,0,0,0,cat?soft([[-.09,.016],[-.054,-.034],[-.017,.008],[0,.048],[.018,.005],[.056,-.033],[.088,.019],[.091,-.016],[.056,-.058],[0,-.021],[-.059,-.053],[-.088,-.024]],1):soft([[-.077,.029],[-.037,-.009],[0,-.014],[.038,-.005],[.077,.033],[.067,-.01],[.011,-.044],[-.045,-.032],[-.072,-.009]],1))
  const smile=soft([[-.087,.042],[0,.014],[.085,.043],[.061,-.042],[.023,-.07],[-.035,-.067],[-.077,-.036]],1)
  const laugh=ink(mouth,0,0,0,smile,'#652627',o=>o('#ff9581',0,-.063,.058,.031))
  const talk=ink(mouth,0,0,0,oval(0,0,.047,.052),'#703026',o=>o('#f3957d',0,-.045,.035,.015))
  const spell=ink(mouth,0,0,0,oval(0,0,.046,.054),'#241720')
  const grin=ink(mouth,0,0,0,smile,'#241720')
  return (t,o)=>{
    const blink=1-Math.abs((t+o.phase*.916)%3.793-.142)/.106
    const closed=clamp(Math.max(o.shut,o.sleep,blink))
    const happy=clamp(o.joy),surprise=clamp(o.surprise),speaking=o.open?o.level:0
    const glance=o.gaze??o.look
    for(const {d,x,dot,lid,brow} of eyes){
      dot.position.set(x+.018*glance,y+.014*(o.watch||0)+.005*surprise,.249-.003*glance*d)
      dot.scale.set(1+.036*surprise,(1-.946*closed)*(1+.111*surprise),1)
      dot.visible=!(happy>.682||o.wink===d)
      lid.visible=!dot.visible
      lid.rotation.z=.057*d
      brow.rotation.z=-d*(.136+.51*o.sad-.714*o.angry+.073*glance)
      brow.position.y=y+.081+.02*surprise+.008*speaking+.004*sin(t*2.116+d+o.phase)
      brow.visible=person
    }
    const black=o.shade||0,enchanted=black>.033
    const smiling=happy>.488||!!o.open&&speaking>.44&&surprise<.53
    laugh.visible=smiling&&!enchanted
    grin.visible=enchanted&&o.oo===undefined&&(happy>.431||(bear||cat)&&surprise<.45)
    spell.visible=enchanted&&!grin.visible
    talk.visible=!enchanted&&!laugh.visible&&(!!o.open||surprise>.541)
    lip.visible=!enchanted&&!talk.visible&&!laugh.visible
    lip.rotation.z=o.sad>.44?pi:0
    spell.scale.set(.897+.064*surprise,.824+.197*surprise+.147*speaking+.077*sin(t*5.721+o.phase),1)
    if(o.oo!==undefined)spell.scale.set(.59+.524*o.oo,.226+1.124*o.oo,1)
    spell.scale.multiplyScalar(clamp(black*1.47))
    grin.scale.set(.812+.161*happy,.764+.184*speaking+.089*sin(8.355*t+o.phase),1)
    talk.scale.y=.415+.51*Math.max(surprise,speaking)
    laugh.scale.set(.84+.143*happy,.479+.481*Math.max(happy,speaking)+.053*cos(11.87*t),1)
    mouth.position.y=corner+.006*happy-.006*surprise-.007*bear
  }
}
function curls(h){
  // Keep the long locks behind the upper arms. A centre cut joins the
  // two bunches of curls when the witch turns her back to the window.
  disk(h,0,.027,-.224,.532,.411,aqua)
  const curl=(x,y,z,r,u,shadow=false)=>{
    const g=group(h,x,y,z)
    const c=shadow?'#3eb2ac':u%2?'#75dcca':mint
    const m=patch(g,0,0,0,oval(0,0,r,r*.98),c,(o,a,rct,l)=>{
      const pts=Array.from({length:27},(_,j)=>{
        const q=(j-12)*.217,d=r*(.11+.724*j/26)
        return [d*cos(q),d*sin(q)]
      })
      l('#29787879',r*.144,...pts)
      l('#94e5cd',r*.091,...pts.map(([x,y])=>[x+r*.074,y+r*.044]))
    },0,255)
    m.rotation.z=u
    disk(g,0,0,.018,r*.248,r*.237,c)
  }
  for(const d of sides){
    for(let i=0;i<7;i++){
      const a=i*.499
      curl(d*(.368+.286*sin(a)),.179-i*.094,-.139+.071*cos(a),.159-.017*cos(a),i*d,i>3)
    }
    for(let i=0;i<4;i++){
      const a=i*.834
      curl(d*(.381+.114*sin(a)),.149-.139*i,.118-.063*i,.143,i*d)
    }
    curl(d*.333,-.262,.066,.102,d*2)
  }
  for(let i=-2;i<=2;i++){
    const c=i/2
    curl(c*.344,.229-.048*c*c,.228-.051*c*c+.013*(i%2),.139-.019*c*c,i+2)
  }
}
function fringe(h){
  formed(h,oval(0,0,.463,.384),cocoa,null,.21).position.set(0,.01,-.15)
  for(const d of sides)for(let i=0;i<3;i++){
    const m=disk(h,d*(.308+.047*i),-.076-.02*i,-.104-.042*i,.111,.232-.025*i,cocoa)
    m.rotation.z=d*(.208+.086*i)
  }
  for(const d of sides)patch(h,d*.32,0,.016,soft([[-.091,.252],[.065,.277],[.119,.074],[.092,-.214],[-.031,-.132],[-.068,-.178],[-.041,.011]],2),'#51271d')
  patch(h,0,0,.249,soft([[-.371,-.049],[-.399,.199],[-.232,.361],[-.048,.401],[.239,.382],[.378,.247],[.386,-.012],[.276,.083],[.274,.036],[.164,.191],[.074,.083],[.081,.174],[-.105,.047],[-.069,.154],[-.276,.065],[-.249,.121]],1),cocoa,(o,a,r,l)=>{
    l('#8a4e29',.011,[-.301,.156],[-.126,.226],[-.041,.321])
    l('#824522',.008,[.124,.182],[.209,.238])
  },0,267)
}

function hats(head,wrap,kid){
  const crown=group(head,0,.299,-.011)
  crown.rotation.z=kid?.187:-.122
  const tint=kid?felt:grape
  const brim=disk(crown,0,.004,0,kid?.581:.534,.415,tint)
  brim.rotation.x=-1.479
  wrap(crown,'rolled brim',tint,[[.001,.414,.318,.264],[.071,.468,.33,.29],[.142,.469,.348,.301]])
  wrap(crown,'pointed hat',tint,[[.068,.392,.288,.209],[.246,.345,.259,.188,-.021,-.026],
    [.398,.226,.194,.131,-.084,-.041],[.473,.144,.124,.071,-.146,-.046]])
  const crook=group(crown,-.149,.419,-.044)
  crook.rotation.z=.88
  wrap(crook,'floppy crown',tint,[[-.101,.137,.129,.085],[.067,.141,.145,.076],[.176,.092,.111,.063,.012],[.296,.046,.067,.035,.009]])
  // A bent, tapering return, with the star sewn onto its very tip.
  const tip=group(crook,0,.171,.003)
  tip.rotation.z=1.286
  wrap(tip,'hat tip',tint,[[-.072,.103,.098,.068],[.078,.087,.072,.055],[.171,.032,.038,.026]])
  if(kid){
    patch(crown,-.023,.241,.271,soft(star(.13),1),lemon,null,0,353).rotation.z=.103
    return
  }
  const cord=group(tip,.007,.148,0)
  trim(cord,0,-.073,.029,.013,.155,'#e19a38')
  patch(cord,0,-.181,.054,star(.084),lemon)
  return cord
}
function foldsOfSkirt(rig,wrap,kid){
  const g=group(rig.root)
  const r=kid?.401:.503,h=kid?.414:.419
  const fabric=kid?'#ffebb9':grape
  wrap(g,'petticoat',fabric,[[h,r*.962,.31,.213],[h+.121,r*.857,.281,.193],[.673,r*.677,.211,.143],[.843,.224,.156,.105]])
  if(!kid){
    // A circular row of overlapping trapezoids. Each returns under the
    // next fold, and the bodice belt hides the whole top seam on a turn.
    for(let j=-6;j<6;j++){
      const q=j*pi/6
      const m=group(g,.272*sin(q),.815,.272*cos(q))
      m.rotation.y=q
      const blade=patch(m,0,0,0,soft([[-.082,.011],[.081,.013],[.177,-.477],[.032,-.529],[-.138,-.494],[-.182,-.467]],1),j%2?'#632f72':'#713b83',(o,a,r,l)=>{
        l('#572368',.013,[-.058,-.077],[-.133,-.465])
        l('#94519d',.009,[-.031,-.052],[-.086,-.461])
      },0,207)
      blade.rotation.x=-.638
    }
  }
  return {cloth:g,fit(sway,tilt,jump){
    const waist=rig.root.worldToLocal(rig.body.localToWorld(V(0,.811,0)))
    g.position.set(waist.x*.764,waist.y-.811,waist.z*.783)
    const yaw=rig.body.parent.rotation.y
    g.rotation.set(0,yaw*.543-.049*sway,.017*sway+.035*tilt,'YXZ')
    g.scale.set(1+.073*jump,1,1+.084*jump)
  }}
}
function costume(rig,wrap,kid){
  const {body,limbs}=rig
  const skirt=foldsOfSkirt(rig,wrap,kid)
  wrap(body,'bodice',kid?'#ffebc1':grape,[[.643,.264,.162,.101],[.849,.283,.183,.096],[.971,.322,.208,.111],[1.133,.293,.173,.089],[1.219,.146,.111,.071]])
  wrap(body,'neck',sugar,[[1.147,.092,.079,.049],[1.317,.099,.084,.049]])
  const cape=group(body,0,1.136,-.069)
  if(kid){
    wrap(cape,'round travelling cloak',felt,[[-.468,.523,.319,.201,0,-.079],[-.346,.403,.263,.179,0,-.043],[-.158,.337,.259,.17],[.003,.258,.187,.112]])
    for(const d of sides){
      patch(body,0,1.151,.222,soft([[0,0],[.216*d,.017],[.326*d,-.094],[.451*d,-.354],[.258*d,-.362],[.084*d,-.248],[0,-.086]],2),felt)
      patch(body,0,1.066,.262,soft([[0,.016],[d*.149,.077],[d*.148,-.068],[0,-.027]],1),caramel,(o,a,r,l)=>{
        l('#ca591e',.011,[d*.022,0],[d*.094,.01])
      })
      trim(body,.062*d,.977,.244,.064,.16,caramel,d*.456)
    }
    disk(body,0,1.069,.297,.042,.043,caramel)
  }else{
    // The wider collar sweeps under the cheeks, never across the chin.
    for(let j=-2;j<=2;j++){
      const x=j*.081
      disk(body,x,1.112+.069*x*x,.213-.029*Math.abs(j),.086,.063,cream)
    }
    wrap(body,'pumpkin sash',caramel,[[.758,.356,.311,.231],[.897,.327,.276,.21]])
    for(let i=-2;i<=2;i++){
      const a=i*.493
      const m=patch(body,.347*sin(a),.829,.341*cos(a),soft(star(i?.05:.091),1),lemon)
      m.rotation.y=a
    }
  }
  for(const l of limbs){
    const {leg,arm,foot,s}=l
    if(!kid){
      wrap(arm.base,'puff',grape,[[-.195,.114,.093,.069],[-.143,.141,.128,.086],[-.069,.152,.132,.105],[.027,.128,.093,.069],[.062,.044,.054,.038]])
    }
    // The bands are folded right round the shin, including in profile.
    for(const y of [-.178,-.085,.012]){
      const w=.068+(y+.179)*.047
      wrap(leg.joint,'tangerine stripe',caramel,[[y,w,w,.041],[y+.044,w,w,.041]])
    }
    const strap=patch(foot,0,.071,.124,soft([[-.09,-.021],[.089,-.023],[.07,.074],[-.03,.051],[-.082,.081]],1),kid?'#d22d26':'#844328')
    strap.rotation.x=-.402
    if(kid)disk(foot,s*.058,.119,.093,.023,.023,lemon)
  }
  return {skirt,cape}
}


// Joint locations are measured from each shoe to the peak of its own
// picture. The little cape, tiered skirt, hat tip and charm hang separately.
// Wrist positions when walking and when waiting, in the character's
// own pattern. The bear folds its arms around a broad pumpkin.
const rest={
  kid:[.382,.654,.196,.101,.789,.36],witch:[.51,.579,.207,.51,.579,.208],
  rabbit:[.369,.653,.153,.148,.793,.324],bear:[.516,.619,.214,.162,.822,.431],
  fox:[.376,.633,.161,.147,.767,.342],cat:[.352,.637,.165,.183,.651,.231]
}
function restingHands(rig,o,unit,name){
  const [radius,height,front,x,y,z]=rest[name]
  // Keep the resting palms in front of flared paper. Only the free part
  // of a gesture receives the counter-swing. A world grip is left intact.
  const hands=[...(o.hands||[null,null])],weights=[...(o.weights||[0,0])]
  const m=rig.measure,w=o.walk
  const gait=w.total?gaitAt(w.d/unit,w.total/unit,{L:m.thigh+m.shin,step:m.step,lift:m.swing}):null
  const forward=Math.cos(w.dir-o.yaw)<0?-1:1
  const together=(1-(gait?.env||0))*(1-clamp(o.change||0))*(1-clamp(o.crawl||0))
  for(const {s,i} of rig.limbs){
    if(o.worldHands?.[i]||weights[i]===1)continue
    const swing=gait?-.743*gait.feet[i].z*forward:0
    const free=[s*mix(radius,x,together),mix(height+1.81*swing*swing,y,together),mix(front+swing,z,together)]
    hands[i]=free.map((v,j)=>mix(v,hands[i]?.[j]??v,weights[i]))
    weights[i]=1
  }
  return {hands,weights}
}
// On a bend the next footprint has a different position and toe angle
// from the hip above it. Keep the shoe on the same point of the road for
// its entire supporting step, including the change of scale at the bend.
function paradeFeet(rig,o){
  const {place,d,total}=o.walk
  if(!place||d>=total-.0001||d<=0)return
  const m=rig.measure,unit=o.size*o.scale
  const c=cos(o.yaw),s=sin(o.yaw)
  const L=m.thigh+m.shin-.0003
  let hip=m.hip
  for(const l of rig.limbs){
    const spot=place(d+l.stride*o.size)
    const side=l.s*m.stance*spot.scale*o.size
    const dx=spot.x+side*cos(spot.yaw)-o.x
    const dz=spot.z-side*sin(spot.yaw)-o.z
    l.toe=spot.yaw-o.yaw
    l.support.x=(c*dx-s*dz)/unit
    l.support.z=(s*dx+c*dz)/unit
    const r2=(l.support.x-l.s*m.stance)**2+l.support.z**2
    hip=Math.min(hip,l.leg.base.position.y,l.support.y+Math.sqrt(Math.max(0,L*L-r2)))
  }
  rig.body.parent.position.y=hip
  for(const l of rig.limbs){
    l.leg.base.position.y=hip
    l.legError=l.leg.aim(l.support,0)
    l.leg.end.rotateY(l.toe+l.s*.054).rotateX(l.pitch)
  }
}

export const stepOf=name=>name==='kid'?.332:name==='witch'?.368:.288

export function sorceress(H,{name,size}){
  const kid=name==='kid',c=kid?felt:grape
  const rig=paperBody(H.scene,name,size,{
    shoulder:kid?.248:.296,shoulderY:1.101,shoulderZ:.079,
    upper:kid?.259:.316,fore:kid?.248:.306,step:stepOf(name),
    swing:.158,footRoll:.486,stance:kid?.128:.147
  })
  const {body,root,neck,limbs}=rig
  const wrap=outfit(H,rig,{sleeve:c,cuff:c,shortSleeve:true,skin:sugar,hose:cream,leather:kid?'#cd3025':'#6a371f',sole:kid?'#76342c':'#452323',trim:kid?'#bc261d':'#7e462b'})
  for(const {arm} of limbs){
    for(const node of [arm.base,arm.joint])for(const m of node.children){
      if(m.isMesh&&(m.name==='upper arm'||m.name==='forearm'))m.scale.x=1.13
    }
    if(kid){
      // The butter-coloured sleeves end at the two wrist pins.
      wrap(arm.joint,'long cuff','#ffe7ae',[[-arm.lower+.013,.092,.069,.034],[-.078,.081,.059,.031],[.031,.074,.059,.033]])
      wrap(arm.joint,'hem','#f7d48c',[[-arm.lower+.017,.094,.071,.034],[-arm.lower+.035,.092,.072,.036]])
    }
  }
  const {skirt,cape}=costume(rig,wrap,kid)
  const head=group(neck,0,.355,.001)
  head.scale.setScalar(kid?1.126:1.084)
  const profile=soft([[-.393,.066],[-.336,.279],[-.145,.362],[.13,.37],[.331,.286],[.397,.112],[.391,-.123],[.29,-.283],[.12,-.35],[-.116,-.35],[-.294,-.284],[-.402,-.125]],2)
  formed(head,profile,sugar,facePrint(name),.25,kid?cocoa:aqua)
  for(const d of sides)disk(head,d*.382,-.095,.043,.068,.072,sugar)
  if(kid)fringe(head)
  else curls(head)
  const charm=hats(head,wrap,kid)
  const animate=H.printFace?H.printFace(head,{name,kind:'witch',depth:.25,height:-.051,lip:-.185}):candyFace(head,name)
  function pose(t,o){
    const {x,y,z,walk,yaw,phase,lean,tilt,look,down}=o
    const unit=size*(o.groundScale??o.scale??1)
    root.rotation.z=o.roll
    const target=restingHands(rig,o,unit,name)
    const goals={x,y,z,yaw,heading:walk.dir,dist:walk.d/unit,distance:walk.total/unit,lean,down,
      roll:tilt*.509+.016*sin(t*2+phase),twist:o.twist||0,...target,worldHands:o.worldHands}
    // Resolve a partial hand-hold from this frame's hanging palm.
    if(o.worldHands?.some((p,i)=>p&&o.weights[i]<1)){
      rig.pose({...goals,...restingHands(rig,{...o,worldHands:null,weights:[0,0]},unit,name),worldHands:null})
      goals.worldHands=o.worldHands.map((p,i)=>{
        if(!p||o.weights[i]>=1)return p
        const palm=limbs[i].hand.getWorldPosition(V())
        goals.weights[i]=1
        return palm.lerp(V(...p),o.weights[i]).toArray()
      })
    }
    const {turn,sway}=rig.pose(goals)
    paradeFeet(rig,o)
    // When the strawberry rolls, draw both ankles up in front of
    // the fruit with the same knee solver used for the march.
    if(kid&&o.change){
      const roll=ease(o.change,.116,.963)
      for(const l of limbs){
        const {s,leg,support}=l
        support.lerp(V(s*.158,.487+.055*s*sin(t*5.3),.433),roll)
        l.legError=leg.aim(support,0)
        leg.end.rotateY(.19*roll+s*.101).rotateX(-.518*roll).rotateZ(-s*.095*roll)
        l.planted=false
      }
    }
    skirt.cloth.visible=!kid||!(o.change>.619)
    skirt.fit(sway,tilt,o.fly)
    cape.rotation.x=.063+.109*Math.abs(sway)+.171*o.fly-.151*lean
    cape.rotation.z=.094*sway+.047*sin(2.771*t)
    head.rotation.set(-.058+.017*cos(t*2.147)+.064*o.level+o.nod-.163*lean,-.421*sin(turn)+.169*look+o.focus,
      .036*sway+.386*tilt+.026*sin(t*2.23+phase),'YXZ')
    if(charm)charm.rotation.z=-2.055+.133*sin(t*4.146)+.303*sway-.339*tilt
    for(const l of limbs){
      const w=o.weights?.[l.i]||0
      const gesture=o.signs?.[l.i]||(w>.547?'open':'rest')
      const d=l.hand.position.clone().applyQuaternion(l.arm.joint.quaternion).applyQuaternion(l.arm.base.quaternion)
      const angle=gesture==='point'?l.s*(o.fingerAngle??1.569):Math.atan2(d.x,-d.y)
      l.gesture.show(gesture,.121*sway,angle)
      const scale=1.06+.071*(o.imitate||0)
      l.gesture.wrist.scale.set(l.s*scale,scale,1)
    }
    animate(t,o)
  }
  return {rig,root,head,dress:skirt,human:true,height:size*(kid?2.41:2.387),muzzle:.261,pose}
}


// The guests on the bench keep their own costumes in the kitchen.
// The cat can gather its back feet and sit before joining the line.
const orange='#ff932b',tangerine='#f3771d',butter='#fff5d7',russet='#be6035',chestnut='#643826',pumpkin='#f67314',leaf='#40833d'
function cap(h){
  for(let j=-2;j<=2;j++){
    const hue=j%2?'#f28115':'#ff992b'
    const m=patch(h,j*.091,.389,.177-.018*j*j,soft([[-.052,.097],[.053,.098],[.133,.022],[.105,-.094],[-.098,-.089],[-.116,.006]],1),hue)
    m.rotation.z=-.261*j
  }
  patch(h,0,.456,.186,soft([[-.162,-.019],[-.074,.043],[-.068,.113],[.019,.157],[.044,.063],[.139,.017],[0,-.039]],2),leaf)
}
function animalHead(h,wrap,name,c){
  const bunny=name==='rabbit',bear=name==='bear',cat=name==='cat',fox=name==='fox'
  const light='#ffe0a6'
  const ears=[]
  for(const d of sides){
    const ear=group(h,d*(bunny?.196:.337),.257,-.044)
    ears.push(ear)
    if(bear){
      disk(ear,0,.067,0,.181,.167,c)
      disk(ear,0,.067,.032,.102,.103,light)
    }else{
      const shape=bunny?soft([[-.069,-.122],[-.153,.267],[-.117,.506],[0,.752],[.108,.553],[.144,.321],[.076,-.077]],2):
        soft([[-.166,-.051],[-.157,.242],[-.037,.439],[.112,.307],[.184,.139],[.193,-.069]],1).map(([x,y])=>[d*x,y])
      patch(ear,0,0,0,shape,c)
      const inside=patch(ear,0,.008,.038,shape,bunny?light:butter)
      inside.scale.set(.657,.743,1)
    }
  }
  if(fox){
    const edge=[[0,.395],[.249,.366],[.429,.216],[.461,.084],[.556,.01],[.478,-.026],[.539,-.092],[.439,-.11],[.476,-.189],[.368,-.229],[.281,-.341],[0,-.381]]
    formed(h,[...edge,...edge.slice(1,-1).reverse().map(([x,y])=>[-x,y])],c,facePrint(name))
    const hat=group(h,-.057,.334,.111)
    hat.rotation.z=.197
    disk(hat,0,0,.094,.301,.103,cream).rotation.x=-.901
    patch(hat,0,.041,.082,soft([[-.241,-.073],[-.146,.237],[-.063,.343],[.151,.394],[.067,.235],[.13,.093],[.204,.034],[.214,-.018]],2),cream,(o,a,r,l)=>{
      l('#ecbf6b',.014,[-.243,.003],[-.082,-.011],[.151,.018],[.204,.033])
    })
  }else{
    const cheeks=soft([[0,.394],[.24,.351],[.408,.211],[.485,-.016],[.469,-.216],[.298,-.345],[0,-.383],[-.295,-.345],[-.46,-.216],[-.482,-.016],[-.41,.217],[-.239,.355]],2)
    formed(h,bear?oval(0,0,.488,.393):cheeks,c,facePrint(name))
    if(bear){const stem=group(h,0,-.021,.019);stem.name='pumpkin bonnet';cap(stem)}
  }
  return ears
}
function neckRibbon(g){
  // Rolled loops have punched centres, so the dress shows through.
  for(const d of sides){
    const path=soft([[.005,-.014],[.071,.086],[.158,.076],[.158,-.046],[.099,-.052]],2)
    cut(g,path,lemon,null,0,0,.041,{thickness:.029,holes:[oval(.089,.013,.041,.019,14)],pxPerUnit:233}).scale.x=d
    trim(g,.061*d,-.079,0,.053,.197,lemon,d*.536)
  }
  disk(g,0,0,.068,.029,.036,lemon)
}
function costumes(h,body,wrap,name,c){
  const bunny=name==='rabbit',bear=name==='bear',cat=name==='cat',fox=name==='fox'
  const belly=bear?pumpkin:c
  wrap(body,'tummy',belly,[[.308,.177,.123],[.367,.271,.177],[.586,.347,.243],[.879,.317,.214],[1.031,.266,.176],[1.131,.241,.143]])
  const coat=group(body,0,1.091,-.081),tail=group(body,0,.621,-.187)
  if(bear){
    wrap(body,'pumpkin suit',pumpkin,[[.319,.239,.183],[.389,.394,.267],[.553,.488,.306],[.844,.452,.298],[1.039,.292,.216]])
    for(const d of sides){
      disk(body,d*.214,.682,.245,.214,.357,'#ee6114').rotation.z=d*.183
      disk(body,d*.227,.676,.277,.142,.349,orange).rotation.z=d*.261
    }
    disk(body,0,.693,.327,.192,.391,'#fc7411')
    disk(body,0,.694,.349,.151,.38,'#ff931a')
  }
  if(bunny||fox){
    const a=bunny?lemon:grape
    const seam=bunny?-.362:-.593
    wrap(coat,'short cape',a,[[seam,.448,.229],[seam+.047,.41,.217],[-.078,.336,.24],[.043,.253,.169]])
    coat.position.z=-.169
    for(const d of sides){
      const m=patch(body,0,1.079,.253,soft([[0,.041],[d*.255,.041],[d*.363,-.131],[d*.481,-.343],[d*.342,-.381],[d*.139,-.253]],1),a)
      m.rotation.y=d*.386
      if(bunny)patch(body,d*.272,.881,.237,star(.061),cream)
    }
    if(bunny)neckRibbon(group(body,0,1.046,.277))
    else{
      disk(body,0,1.029,.293,.063,.061,lemon)
      disk(body,0,.701,.259,.211,.29,butter)
    }
  }
  if(cat){
    patch(body,0,.748,.266,soft([[-.123,.367],[.036,.422],[.145,.36],[.221,.22],[.179,.232],[.25,.084],[.194,.132],[.219,-.093],[.162,-.028],[.087,-.225],[.033,-.302],[-.048,-.157],[-.118,-.037],[-.171,-.095],[-.173,.083],[-.231,.013],[-.193,.191],[-.223,.141],[-.139,.289]],1),butter)
    for(const d of sides)for(let j=0;j<3;j++){
      const m=patch(body,d*.293,.544+.142*j,.146,soft([[-.106,.038],[.108,.046],[.084,-.049],[0,-.016]],1),russet)
      m.rotation.y=d*.789
    }
    const arch=soft([[0,0],[-.298,-.261],[-.608,-.199],[-.746,.141],[-.867,.422],[-.967,.661],[-.836,.748],[-.696,.68],[-.568,.186],[-.418,-.014],[-.11,.14]],2)
    const brush=patch(tail,0,0,0,arch,c,(o,a,r,l)=>{
      for(let j=0;j<5;j++){
        const y=-.212+.188*j
        l('#cb521b',.094,[-.438-.03*j,y],[-1.041,y+.135])
      }
    })
    brush.rotation.y=-.609
  }
  if(fox){
    const plume=patch(tail,0,0,0,soft([[.048,.037],[-.198,-.302],[-.668,-.262],[-.972,.089],[-1.092,.561],[-.863,.413],[-.466,.391],[-.27,.069]],1),tangerine,(o,a,r,l)=>{
      a(butter,[[-1.151,.611],[-.566,.51],[-.691,.323],[-.801,.349],[-.796,.211],[-.917,.249],[-.913,.108],[-1.099,.041]])
    })
    plume.rotation.y=-1.071
  }
  if(bunny)disk(tail,0,0,-.086,.144,.144,butter)
  return {coat,tail}
}
export function paradeGuest(H,{name,size}){
  const bunny=name==='rabbit',cat=name==='cat',fox=name==='fox',bear=name==='bear'
  const c=bunny?butter:bear?'#cf9051':fox?tangerine:orange
  const rig=paperBody(H.scene,name,size,{hip:.443,stance:.156,ankle:.089,thigh:.183,shin:.178,
    shoulder:bear?.343:cat?.258:.271,shoulderY:bear?1.002:1.023,shoulderZ:bear?.152:.093,upper:bear?.252:bunny?.217:fox?.229:.224,fore:bear?.234:bunny?.202:fox?.214:.208,step:stepOf(name),swing:.242,footRoll:.414})
  const {body,root,limbs}=rig,K=paperKit(H,{T:.021,ppu:162})
  const wrap=(p,n,col,rows)=>K.tube(n,rows.map(([y,w,d])=>[y,w,d,.77*Math.min(w,d)]),{parent:p,tint:col,capBottom:true,capTop:true})
  const h=group(body,0,1.453,.042),ears=animalHead(h,wrap,name,c)
  const {coat,tail}=costumes(h,body,wrap,name,c)
  const animate=H.printFace?H.printFace(h,{name,kind:name,animal:true,depth:.25,spread:bear?.166:.178,height:-.009,lip:-.163}):candyFace(h,name)
  const bonnet=bear?h.getObjectByName('pumpkin bonnet'):null
  const toe=cat?c:bunny?'#c73729':chestnut
  const paw=fox?chestnut:c
  for(const {arm,leg,hand,foot,s} of limbs){
    for(const chain of [arm,leg]){
      const w=chain===arm?(bear?.118:cat?.107:.092):.118
      for(const [p,b] of [[chain.base,chain.upper],[chain.joint,chain.lower]]){
        wrap(p,'fold',c,[[-b-.048,w*.64,w*.53],[-b+.02,w*.934,w*.68],[-b*.48,w,w*.695],[.012,w*.964,w*.775],[.056,w*.74,w*.55]])
      }
    }
    const shape=cat?oval(0,.034,.106,.111):soft([[-.074,-.049],[-.102,.047],[-.092,.117],[-.059,.137],[-.031,.123],[-.004,.157],[.034,.15],[.046,.122],[.076,.138],[.107,.092],[.091,.029],[.071,-.054]],1)
    cut(hand,shape,paw,(o,a,r,l)=>{
      if(cat)for(const d of sides)l(russet,.011,[.031*d,.052],[.043*d,.141])
    },0,0,.003,{edgeWidth:.003,thickness:.086,pxPerUnit:260})
    wrap(foot,cat?'paw':'shoe',toe,[[0,.118,.138],[.043,.134,.163],[.083,.139,.176],[.143,.114,.102]]).position.z=.035
    disk(foot,0,.071,.179,.129,.071,toe,(o,a,r,l)=>{
      if(cat)for(const d of sides)l(russet,.012,[.033*d,-.065],[.039*d,.007])
    })
    if(fox)wrap(foot,'boot top',cocoa,[[.119,.138,.139],[.181,.137,.13]])
    if(fox||bear)wrap(foot,'sole',shade(toe,.784),[[0,.14,.177],[.025,.141,.177]]).position.z=.039
  }
  function pose(t,o){
    const {x,y,z,yaw,walk,lean,tilt,look,phase}=o
    const unit=size*(o.groundScale??o.scale??1)
    root.rotation.z=o.roll
    const magic=o.change||0
    if(bonnet)bonnet.visible=magic<.433
    if(cat){
      const hide=magic>.524
      for(const m of body.children)if(m!==h)m.visible=!hide
      for(const {leg} of limbs)leg.base.visible=!hide
    }
    const seated=cat?clamp(o.haunch||0):0
    const {hands,weights}=restingHands(rig,o,unit,name)
    const {sway,turn}=rig.pose({x,y,z,yaw,lean:lean+.323*(o.crawl||0),down:o.down+.218*seated,roll:tilt,
      dist:walk.d/unit,distance:walk.total/unit,heading:walk.dir,hands,weights,
      worldHands:o.worldHands,twist:o.twist||0})
    paradeFeet(rig,o)
    h.rotation.set(-.061+o.nod+.06*o.level,-.41*sin(turn)+.189*look+o.focus,
      .061*sway+.031*sin(t*2+phase)+.095*o.sad,'YXZ')
    tail.rotation.set(.049+.226*sway,.209+.231*cos(3.017*t+phase),
      -.139+.247*seated+.161*sin(t*3.568+phase)+.154*sway)
    coat.rotation.set(.103+Math.abs(sway)*.151,.013,.116*sway-.23*tilt)
    for(const {s,i,hand,arm} of limbs){
      const d=hand.position.clone().applyQuaternion(arm.joint.quaternion).applyQuaternion(arm.base.quaternion)
      hand.rotation.z=Math.atan2(-d.x,d.y)
      const ear=ears[i]
      ear.visible=!(bunny&&magic>.636)
      ear.scale.y=bunny?1-.84*ease(magic,0,.673):1
      ear.rotation.z=-s*((bunny?.358:.166)-.157*o.surprise+.081*o.sad)+.077*sway
      ear.rotation.x=.087*sin(t*3.715+phase+i)+.147*o.joy-.274*o.sad
    }
    animate(t,o)
  }
  return {rig,root,head:h,height:2.02*size,pose,quad:false,muzzle:.266}
}
