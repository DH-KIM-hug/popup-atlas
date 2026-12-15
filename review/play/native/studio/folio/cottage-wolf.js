import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales20'
import {folds} from './tide.js?v=tales20'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales20'
import {cut,T} from './paper.js?v=tales20'

// rh_wolf_peek and whisper have a long ivory muzzle, pink pointed ears,
// a dark tail brush and light feet. The cap and nightgown move on pins
// on the same wolf all the way through sleep, the tumble and the exit.
const fur='#969199',cream='#ffedc5',soot='#464150',blush='#ff9991',nose='#203662',pink='#ef777d',milk='#fff6d9'
const violet='#ab78c7',orchid='#c798dd',plum='#825095',inkBlue='#232333'
export function brush(p){
  const t=group(p)
  t.name='wolf brush'
  for(const d of sides){
    const half=patch(t,d* .029,0,0,soft([[0,0],[-.194,-.114],[-.422,-.13],[-.698,-.054],[-.655,-.022],[-.972,.164],[-.89,.17],[-1.175,.507],[-1.012,.464],[-1.157,.682],[-.894,.551],[-.913,.718],[-.627,.517],[-.692,.683],[-.361,.413],[-.311,.443],[-.143,.225],[0,.073]],1),fur,(o,a,r,l)=>{
      a(soot,[[-1.31,-.138],[-.708,-.114],[-.524,.083],[-.669,.078],[-.524,.279],[-.697,.207],[-.544,.48],[-.742,.383],[-.633,.767],[-1.347,.828]])
      l('#fff1c347',.026,[-.092,.044],[-.37,.163],[-.493,.286])
    },-pi/2,199)
    half.rotateX(-.084*d)
  }
  return t
}
function mask(g,fold){
  const h=group(g),eyes=[],ears=[]
  h.name='wolf mask'
  fold(h,0,0,0,fur,[[-.28,.123,.154],[-.207,.234,.26],[-.019,.319,.279],[.129,.308,.27],[.249,.217,.207],[.311,.117,.101]])
  for(const d of sides){
    const whisker=group(h,d*.211,-.072,-.005)
    whisker.rotation.y=d*.308
    const fringe=[[-.14,.212],[-.438,.089],[-.317,.061],[-.567,-.082],[-.386,-.062],[-.557,-.196],[-.352,-.171],[-.448,-.315],[-.213,-.242],[-.139,-.321],[.156,-.208],[.222,-.011]]
    patch(whisker,0,0,0,soft(fringe,1),fur,(o,a)=>a('#686574',[[.087,-.134],[-.417,-.22],[-.181,-.108],[-.537,-.118],[-.179,-.007]]),-pi/2)
    patch(whisker,.056*d,-.042,0,soft([[.19,.105],[-.099,.084],[-.324,.015],[-.181,-.003],[-.373,-.133],[-.164,-.102],[-.234,-.214],[-.021,-.179],[.243,-.096],[.302,-.018]],1),cream,o=>{
      o(blush,-.061,-.019,.089,.071)
      o('#ffba95',-.091,-.005,.024,.01)
    },-pi/2)
    const ear=group(h,.163*d,.177,-.071)
    const flap=group(ear)
    const edge=soft([[-.114,-.055],[-.146,.168],[-.114,.379],[-.036,.603],[.064,.404],[.135,.169],[.123,-.046]],1)
    patch(flap,0,0,0,edge,soot,(o,a,r,l)=>{
      a(fur,[[-.17,-.063],[-.119,.29],[-.031,.569],[.083,.124],[.054,-.06]])
    })
    patch(flap,0,.047,.028,edge,blush,(o,a,r,l)=>l('#e17783',.027,[.019,.084],[-.042,.324],[-.041,.455])).scale.set(.597,.674,.884)
    flap.rotation.y=d*.762
    ears.push({d,ear,flap})
    const eye=group(h,d*.194,.094,.257)
    eye.rotation.y=d*.723
    const open=group(eye)
    const almond=disk(open,0,0,0,.134,.147,milk)
    const pupil=disk(open,-.031*d,-.007,.022,.061,.076,inkBlue,o=>{
      o('#7d5140',0,-.036,.037,.031)
      o('#fff8d7',-.018,.029,.019)
    })
    const lid=patch(eye,0,0,.046,soft([[-.112,.011],[-.049,-.016],[.045,-.018],[.106,.01],[.058,-.032],[.011,-.052],[-.062,-.039]],1),inkBlue)
    const brow=disk(eye,0,.155,.044,.126,.023,soot)
    const droop=patch(eye,0,0,.054,soft([[-.133,.027],[.13,.017],[.081,.127],[-.047,.144],[-.128,.11]],1),fur,(o,a,r,l)=>l(soot,.019,[-.142,.035],[.142,.015]))
    eyes.push({d,eye,open,almond,pupil,lid,brow,droop})
  }
  const jaw=group(h,0,-.131,.162)
  // The tip and the two jaws describe the same shallow upturned curve.
  const strip=(p,x,y,z,c,r,u=1)=>{
    const m=fold(p,x,y,z,c,[[0,.168,r],[.155*u,.179,.942*r],[.388*u,.142,.641*r],[.561*u,.108,.597*r],[.675*u,.102,.71*r]])
    const pos=m.geometry.getAttribute('position')
    for(let j=0;j<pos.count;j++){
      const f=pos.getY(j)/.675
      pos.setZ(j,pos.getZ(j)+.038*sin(pi*f)-.071*f**3)
    }
    pos.needsUpdate=true;m.geometry.computeVertexNormals()
    m.rotation.x=pi/2-.044
    return m
  }
  strip(h,0,-.059,.13,cream,.098)
  strip(jaw,0,-.047,-.01,cream,.047,.893)
  strip(jaw,0,-.017,0,'#572331',.037,.901)
  // The lick is a hinged petal. The root stays inside the lower jaw and
  // only the curved tip rolls past the corner of his mouth for a beat.
  const lick=group(jaw,0,.009,.442)
  const tongue=patch(lick,0,0,0,soft([[-.07,0],[-.071,.213],[-.037,.26],[.033,.263],[.077,.205],[.063,0]],2),pink,(o,a,r,l)=>{
    l('#aa3141',.008,[0,.017],[.002,.148])
  })
  tongue.rotation.x=1.227
  for(const d of sides){
    for(let j=0;j<3;j++)disk(h,d*(.143-.01*j),-.074+j%2*.019,.548+j*.053,.009,.012,'#ad7c54').rotation.y=pi/2
    const curl=patch(h,d*.154,-.158,.133,soft([[-.192,.096],[-.105,.012],[.147,-.021],[.358,-.01],[.046,-.051],[-.101,-.016]],1),inkBlue,null,-pi/2)
    curl.rotation.y=-pi/2-d*.072
  }
  const tip=group(h,0,.064,.852)
  tip.name='blue nose'
  fold(tip,0,0,0,nose,[[-.139,.063,.062],[-.081,.117,.113],[.041,.133,.121],[.124,.088,.072],[.147,.044,.04]])
  disk(tip,.073,.072,.087,.034,.019,'#9eafd4').rotation.y=.674
  const glasses=group(h,0,0,.385)
  for(const d of sides){
    const rim=group(glasses,d*.197,0,0)
    cut(rim,oval(0,0,.149,.154),inkBlue,null,0,0,0,{holes:[oval(0,0,.128,.133)],edgeWidth:.003,thickness:.019})
    rim.rotation.y=.682*d
    trim(glasses,d*.334,0,-.146,.332,.018,inkBlue).rotation.y=1.372*d
  }
  trim(glasses,0,.022,.081,.185,.02,inkBlue)
  const bonnet=group(h,0,.158,-.072)
  fold(bonnet,0,0,0,milk,[[0,.336,.325],[.138,.371,.307],[.257,.319,.287],[.306,.213,.232]])
  const ribbon=group(bonnet,0,.244,-.068)
  patch(ribbon,0,0,0,soft([[-.095,.074],[-.252,.019],[-.446,-.034],[-.644,-.437],[-.599,-.682],[-.542,-.346],[-.317,-.269],[-.072,-.172]],1),milk,null,-1.571)
  disk(ribbon,0,-.561,-.599,.112,.115,cream)
  for(let j=0;j<16;j++){
    const a=j*pi/8
    disk(bonnet,.338*sin(a),.013,.328*cos(a),.091,.068,milk).rotation.y=a
  }
  function animate(t,o,waking,lie){
    const {look,nod,focus,level,angry,sad,surprise,joy}=o
    const night=o.disguise??0
    const asleep=Math.max(o.shut,o.sleep,1-Math.abs((t+.103)%3.337-.142)/.102)
    const cap=o.bonnet??night
    bonnet.visible=glasses.visible=cap>.001
    bonnet.position.y=.189+.142*(1-cap)
    bonnet.scale.set(.72+.28*cap,.074+.926*cap,.843+.157*cap)
    glasses.scale.setScalar(Math.min(1,cap*1.672))
    ribbon.rotation.x=.136*sin(3.16*t)+.328*lie
    glasses.position.y=.095+.086*(1-cap)-.015*lie+.038*waking
    const see=o.see||0
    glasses.position.y-=.142*see
    glasses.rotation.x=.121*see
    const sneer=(o.sneer??.607)*(1-.93*surprise)
    for(const {d,eye,open,almond,pupil,lid,brow,droop} of eyes){
      const close=asleep>.76||o.wink===d
      open.visible=!close;lid.visible=close
      eye.scale.set(1+.381*see,1+.381*see,1)
      eye.rotation.y=.499*d-.321*sin(o.yaw)
      const far=Math.max(0,d*sin(o.yaw))
      eye.position.set(d*(.194-.058*far),.102,.26-.033*far)
      open.scale.y=(1-.815*asleep)*(1+.112*surprise)
      almond.material[0].color.setRGB(1,1-.18*see,1-.94*see)
      pupil.position.x=-.029*d+.016*look
      pupil.position.y=-.013+.018*surprise+.069*nod
      brow.rotation.z=d*(.388*angry+.143*sneer-.584*sad)
      brow.position.y=.154+.053*surprise-.043*sneer
      droop.position.y=.142-.138*sneer
      droop.visible=!close&&sneer>.164
      droop.rotation.z=.371*angry*d
    }
    for(const {d,ear,flap} of ears){
      const perk=(o.perk||0)+(o.listen||0)*(.468+.367*sin(t*12.14+d*1.571))
      flap.rotation.y=-.997*sin(o.yaw)+.171*d
      ear.position.set(.19*d,.203+.137*night,-.089)
      ear.rotation.set(-.553-.334*angry-.424*sad+.258*surprise+.118*cos(3.11*t+d)+.598*perk+.138*night,0,
        -d*(.356+.266*angry+.271*sad-.241*perk))
    }
    const taste=o.lick||0
    jaw.rotation.x=.013+.263*(o.open?Math.max(.59,level):0)+.107*sad+.148*surprise+.302*taste+.648*(o.roar||0)+.125*(o.snore||0)
    lick.visible=taste>.043
    lick.rotation.set(-.927*taste,-.526*taste*Math.sign(o.yaw),.208*taste)
    lick.position.z=.281+.212*taste
    h.rotation.set(-.067+nod+.159*o.lean-.106*lie,-.341*sin(o.yaw)+focus+.052*look,.083*joy+o.tilt,'YXZ')
  }
  return {h,animate,tip,jaw,lick,glasses,eyes,ears}
}

function gown(spine,fold){
  const cloth=group(spine)
  const pocket=group(cloth,0,.313,.135)
  cloth.name='nightgown'
  pocket.name='folded tummy'
  fold(cloth,0,0,0,violet,[[-.153,.31,.264],[.076,.311,.25],[.481,.289,.243],[.739,.318,.262],[.871,.18,.168]])
  fold(cloth,0,-.158,0,milk,[[0,.316,.269],[.055,.319,.272]])
  for(let i=0;i<13;i++){
    const a=2*pi*i/13
    disk(cloth,.246*sin(a),.843,.255*cos(a),.092,.082,milk).rotation.y=a
  }
  for(let j=0;j<2;j++)disk(cloth,0,.586+.108*j,.261,.043,.041,milk)
  fold(pocket,0,0,0,violet,[[-.605,.186,.194],[-.531,.361,.373],[-.389,.457,.495],[-.177,.503,.563],[.063,.521,.581],[.263,.458,.524],[.398,.342,.404],[.467,.171,.307]])
  const tab=group(pocket,0,.023,.584)
  tab.name='stitched opening'
  const lining=patch(tab,0,0,0,oval(0,0,.398,.371),'#542850')
  const leaves=[]
  for(const d of sides){
    const edge=group(tab,.404*d,0,.012)
    patch(edge,0,0,0,soft([[0,-.186],[-.232,-.361],[-.423,-.371],[-.432,.371],[-.194,.34],[0,.243]],1),orchid,(o,a,r,l)=>{
      for(let j=-4;j<=4;j++)l(milk,.016,[-.367,j*.069-.015],[-.367,j*.069+.018])
      for(let j=0;j<3;j++)o(plum,-.393,j*.164-.157,.037)
    }).scale.x=d
    leaves.push({edge,d})
  }
  return {cloth,pocket,tab,lining,leaves}
}
function paws(root,fold,limbs){
  const legs=[]
  for(const front of [false,true])for(const d of sides){
    const paw=group(root)
    paw.name=(front?'front paw ':'hind paw ')+d
    const chain=hinge(fold,root,fur,fur,front?.085:.107,.064,.049,front?-1:1,.398)
    const sleeve=front?hinge(fold,root,violet,violet,.122,.084,.084,-1,.398):null
    if(sleeve)fold(sleeve.low,0,0,0,milk,[[.773,.091],[.976,.094]])
    fold(paw,0,0,.063,cream,[[-.079,.091,.129],[-.034,.106,.154],[.029,.096,.129],[.078,.076,.089]])
    disk(paw,0,-.011,.162,.093,.061,cream,(o,a,r,l)=>{
      for(const s of sides)l('#8b5837',.008,[.023*s,-.067],[.029*s,-.016],[.042*s,.006])
    }).rotation.x=-.511
    const limb=limbs[d>0?1:0]
    limb[front?'hand':'foot']=paw
    legs.push({paw,chain,sleeve,front,d,limb})
  }
  return legs
}
export function cottageWolf(H,{name,size}){
  const root=group(H.scene),spine=group(root),fold=folds(H,.712)
  root.name=name
  const {h,animate,tip,jaw,lick,glasses,eyes,ears}=mask(root,fold)
  const tail=brush(root)
  const limbs=[{},{}]
  const legs=paws(root,fold,limbs)
  fold(spine,0,0,0,fur,[[-.174,.124,.143],[-.011,.207,.217],[.331,.211,.191],[.659,.239,.221],[.778,.26,.235],[.915,.155,.154]])
  const bib=fold(spine,0,0,.128,cream,[[0,.127,.087],[.315,.176,.105],[.727,.193,.151],[.883,.101,.112]])
  const neck=tube(fold,root,fur,.173,.191)
  const chest=group(h,0,-.214,-.064)
  for(const d of sides){
    patch(chest,.084*d,0,.076,soft([[-.166,.136],[-.286,-.103],[-.21,-.082],[-.175,-.308],[-.068,-.271],[.078,-.477],[.071,-.371],[.223,-.293],[.144,-.242],[.231,-.231],[.168,-.089],[.254,-.021],[.174,.088]],1),cream,null,-1.571+.427*d)
  }
  const {cloth,pocket,tab,lining,leaves}=gown(spine,fold)
  const shoulder=V(),hip=V(),chord=V()
  function pose(t,o){
    const {walk,yaw,phase,lean,roll,down}=o
    const rise=o.stand||0,rest=o.bed||0,flop=o.fallen||0
    const lie=Math.max(rest,flop),bulk=o.belly||0
    const up=o.raised||0,night=o.disguise||0
    const facing=walk.dir-yaw
    const scale=size*Math.max(.06,o.scale??1)
    const run=!!o.run,heavy=!!o.heavy
    const gait=gaitAt(walk.d/scale,walk.total/scale||.48,{L:.614,step:heavy?.387:run?.741:.524,
      rho:run?.776:1,fly:run?.063:0,lift:heavy?.207:run?.318:.19})
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,roll,'ZXY')
    const breathe=.014*sin(3.47*t+phase)+.056*(o.snore||0)
    const jolt=(heavy?.135*gait.q:0)+(o.stagger||0)
    const hipY=gait.hip+.074-down
    hip.set(jolt*.431,mix(hipY,.265-.026*flop,lie),-.411*(1-rise)+.023*lean)
    const upright=.098+lean*.356-.402*bulk+(o.weightShift||0)
    const pitch=mix(mix(1.525+.084*lean,upright,rise),-.854+.622*up-.668*flop,lie)
    spine.position.copy(hip)
    spine.rotation.set(pitch,.028*gait.q,-jolt,'ZXY')
    shoulder.copy(hip).add(chord.set(0,.795+breathe,0).applyQuaternion(spine.quaternion))
    h.position.copy(shoulder).add(V(.042*gait.q,mix(.371+.078*rise-.113*lean,.392+.071*up-.354*flop,lie)+.021*gait.q,
      mix(.232-.19*rise,-.073-.122*flop,lie)))
    neck.place(shoulder,h.position)
    animate(t,o,up,lie)
    h.rotateX(-1.221*flop)
    chest.visible=flop<.53
    tail.position.copy(hip).add(V(0,.057,-.107))
    tail.rotation.set(.083+.143*sin(t*3.938+phase)-.174*o.sad+.205*gait.q-.166*lie-.321*flop+.149*lean,
      .104*sin(3.37*t+phase)+-.727*rest*(Math.sign(yaw)||1)-pi*flop,0)
    bib.visible=night<.025
    cloth.visible=night>.002
    cloth.scale.y=.137+.863*night
    cloth.position.y=.86*(1-cloth.scale.y)
    const r=.194+.687*bulk
    pocket.visible=night>.002&&bulk>.086
    pocket.scale.set(r,r+.016*sin(5.8*t),r+breathe)
    pocket.position.y=.309-.156*lie+.026*up
    pocket.position.z=.148+.028*bulk
    const gap=o.gap||0
    // Put the embroidered pocket on the visible panel of the gown,
    // rather than on the far side of the curve.
    tab.position.set(.341,.023,.475)
    tab.rotation.y=.747
    tab.visible=gap>.002||!!o.seam
    lining.visible=gap>.19
    for(const {edge,d} of leaves)edge.rotation.y=d*1.554*gap
    for(const {front,d,paw,chain,sleeve,limb} of legs){
      const i=d>0?1:0
      const step=gait.feet[front?1-i:i]
      const a=(front?shoulder:hip).clone()
      a.x+=d*(front?.201+.137*bulk:.147)
      const lift=step.y
      const anchorZ=(front?.384:-.411)*(1-rise)
      const b=V(d*(front?.202:.163)+step.z*sin(facing),.079+lift,anchorZ+step.z*cos(facing))
      if(front){
        const high=V(.305*d,a.y-.563,.23-.22*d*gait.q)
        if(heavy)high.set(.482*d+.781*shoulder.x,a.y-.486,.225+.049*gait.q)
        // The paws leave the ground as the chest starts to lift. Using
        // the same weight as the spine would pull the wrists off the arms.
        const tuck=rise+.542*(1-rise)*sin(pi*rise)
        b.lerp(high,tuck*(1-rest))
        b.lerp(V((.326+.155*bulk)*d,.762+.178*up,-.054+.368*up),rest)
        b.lerp(V(d*.422,.156,-.082),flop)
        // As he rolls onto his back the sleeve follows the shoulder
        // until the elbow is near the floor, then the paw can settle.
        const turning=4*flop*(1-flop)
        b.z-=.279*turning
        b.y+=.18*turning
        finger(o,root,i,b)
      }else{
        b.lerp(V(d*.202,.163,.698),rest)
        b.lerp(V(d*.173,.082,.752),flop)
      }
      if(o.fly)b.lerp(a.clone().add(V(.156*d,.143*d,front?.584:-.509)),o.fly)
      const drape=front&&night>.03
      chain.pose(a,b);chain.show(!drape)
      if(sleeve){
        if(drape)sleeve.pose(a,b)
        sleeve.show(drape)
      }
      limb[front?'armError':'legError']=chain.excess
      paw.position.copy(b)
      const gesture=front&&(o.weights?.[i]||0)
      paw.rotation.set(-.0097*step.pitch-.487*(gesture||0)+.067*rise+.362*lie,.103*d,.089*d*rise)
      if(o.hideFeet&&!front){chain.show(false);paw.visible=false}
      else paw.visible=true
      // Actual footfall samples are also used to check orientation.
      if(!front){limb.advance=step.z;limb.planted=lift<1e-7&&!lie&&!o.fly;limb.step=step}
    }
  }
  return {root,head:h,pose,rig:{limbs},eyes,quad:true,muzzle:.845,height:2.21*size,
    hip,shoulder,jaw,lick,tail,tip,glasses,ears,spine,pocket,tab}
}
