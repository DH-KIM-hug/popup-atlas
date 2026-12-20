// Folded players for the road to Bremen and the four storybook puppies.
// The nose faces +Z. Only the spine rolls with each step. Feet, head and
// tail are solved against the same two ends of that spine on every seek.
import {V,pi,sin,cos,sides,group,patch,disk,soft,leaf,mix,ease} from './paper.js?v=tales29'
import {paperKit} from '../../cast/paper.js'
import {folds} from './tide.js?v=tales29'
import {hinge,tube,gait,align,bentStrip} from './marionette.js?v=tales29'

const milk='#fff5da',cream='#ffe4ae',apricot='#eda347',brown='#854528',slate='#958d8a'
const ginger='#ffb332',stripe='#e66421',charcoal='#3c3340',cocoa='#401f19',blush='#ff9e8e'
const carmine='#d6312e',yellow='#ffb52c',pink='#fb8382',blue='#1977b4'
const clamp=x=>Math.max(0,Math.min(1,x))
const cut=(p,points,c,z=0)=>patch(p,0,0,z,soft(points,1),c)
function panel(p,d,x,y,z,yaw=pi/2){
  const m=group(p,x*d,y,z)
  m.rotation.y=d*yaw
  return m
}

// Print an uninterrupted illustration across the facets of a folded net.
// s and t are two axes on the finished puppet, e.g. length and belly depth.
// A spot then follows every crease without a separate disc over the face.
function printer(H){
  const K=paperKit(H,{T:.017,ppu:174,bump:.73})
  return (parent,tint,rings,s,t,ink,corner=.55)=>K.tube('pattern',rings.map(([y,w,d=w])=>[y,w,d,Math.min(w,d)*corner]),{
    parent,tint,capTop:true,capBottom:true,paint(P,S){
      S.fill(P,tint)
      S.print(P,(g,f)=>{
        const {ex,ey,o}=f,a=ex[s],b=ex[t],c=ey[s],d=ey[t],det=a*d-b*c
        if(Math.abs(det)<.001)return
        g.transform(d/det,-b/det,-c/det,a/det,(c*o[t]-d*o[s])/det,(b*o[s]-a*o[t])/det)
        ink((color,x,y,w,h=w,r=0)=>{
          g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,r,0,2*pi);g.fill()
        },f)
      })
    }})
}
function eyes(h,x,y,z,r,cat=false,yaw=.785){
  const lids=sides.map(d=>{
    const m=panel(h,d,x,y,z,yaw)
    const pupil=disk(m,0,0,.006,r,r*1.125,cocoa,o=>o('#fff7c8',-.27*r,.37*r,.218*r))
    const arch=cut(m,[[-1.28,-.32],[-.82,.63],[-.18,.97],[.43,.89],[1.19,.42],[1.31,-.36],[.89,-.41],[.34,.24],[-.36,.32],[-.93,-.41]].map(([x,y])=>[x*r,y*r]),cocoa,.012)
    const brow=disk(m,0,1.55*r,0,1.31*r,.203*r,cocoa)
    const cheek=disk(m,d*.091,-.124,.006,r*1.19,r*1.12,blush)
    cheek.scale.z=.47
    return {d,pupil,arch,brow}
  })
  return (t,o)=>{
    const shut=Math.max(o.shut,o.sleep,o.sneeze||0,1-Math.abs((t+o.phase)%4.19-.42)/.103)
    const joy=o.joy>(cat?.387:.72)&&o.sad<.1
    for(const {d,pupil,arch,brow} of lids){
      arch.visible=shut>.71||joy
      arch.rotation.z=joy||o.sneeze>.4?0:pi
      pupil.visible=!arch.visible
      pupil.scale.y=Math.max(.12,1-.876*shut-.37*o.sad+.148*o.surprise)
      pupil.position.x=.014*o.look
      brow.visible=shut<.71&&o.sad+o.angry+o.surprise>.23
      brow.rotation.z=d*(.525*o.angry-.48*o.sad)
      brow.position.y=r*(1.531-.558*o.sad+.323*o.surprise)
    }
  }
}
function muzzle(fold,h,cat,mule){
  const holder=group(h,0,cat?-.027:mule?-.114:-.068,cat?.213:mule?.156:.188)
  holder.scale.setScalar(cat?.668:mule?1.229:1)
  const pale=cat?cream:mule?'#f6dfb9':milk
  const lip=group(holder,0,0,0)
  // Upper lip is narrower toward the tip. The smile is on the two cheeks.
  lip.rotation.x=pi/2
  fold(lip,0,0,0,pale,[[-.068,.188,.134],[.084,.187,.127],[.211,.143,.088],[.304,.097,.069],[.338,.05,.048]])
  const nose=group(h,0,holder.position.y+(mule?.011:.042)*holder.scale.x,holder.position.z+(mule?.279:.309)*holder.scale.x)
  if(!mule){
    fold(nose,0,.02,0,cat?'#913f2b':cocoa,[[-.06,.028,.028],[-.013,.083,.06],[.04,.071,.049],[.055,.038,.03]])
  }else for(const d of sides){
    disk(nose,.076*d,.005,.029,.029,.043,charcoal).rotation.y=d*.632
  }
  const jaw=group(holder,0,-.057,.097),smiles=[]
  fold(jaw,0,-.057,.071,pale,[[-.076,.061,.046],[-.043,.114,.114],[.021,.119,.116]])
  fold(jaw,0,.023,.082,'#60271d',[[-.111,.079,.073],[-.074,.121,.122],[.004,.135,.135],[.084,.122,.073]])
  fold(jaw,0,-.053,.172,pink,[[-.03,.056,.025],[-.005,.08,.043],[.026,.049,.037]])
  for(const d of sides){
    const m=panel(holder,d,.111,-.057,.243,1.063)
    const smile=cut(m,[[-.097,.034],[-.066,-.005],[-.027,-.022],[.016,-.023],[.06,.012],[.086,.061],[.108,.046],[.073,-.023],[.022,-.052],[-.046,-.048]].map(([x,y])=>[x*d,y]),cocoa,.005)
    smile.scale.z=.348
    smiles.push({d,smile})
  }
  const tongue=group(holder,0,-.116,.221),tip=group(tongue)
  const curl=bentStrip(fold,tongue,pink,7,u=>.061-.016*u)
  const pose=(t,o)=>{
    const pant=clamp(o.pant||0),lick=o.lick||0
    const a=clamp(Math.max(o.open?.43:0,o.bark||0,.91*o.level,o.joy*.53,pant*.65,lick*.46,o.sneeze||0))*(1-o.sleep)
    jaw.rotation.x=.399*a
    jaw.scale.y=.572+.473*a
    jaw.visible=a>.126
    for(const {d,smile} of smiles){
      const front=cos(o.yaw+h.rotation.y+1.063*d)
      smile.scale.x=ease(front,-.169,.274)
      smile.visible=!jaw.visible&&smile.scale.x>.01
      smile.rotation.z=o.sad>.57?pi:0
    }
    tongue.visible=lick+pant>.005
    if(tongue.visible){
      const u=clamp(lick+pant)
      tongue.scale.setScalar(Math.max(.02,u))
      tip.position.set(0,.195*lick-(.093+.012*sin(9.347*t))*pant,.169-.026*lick)
      curl(V(),V(0,-.032,.107),V(0,.006+.033*lick,.216),tip.position)
    }
  }
  return {nose,jaw,tip,tongue,pose}
}

function portrait(h,fold,print,{mule,cat,royal,plain,spotted,coat,earColor}){
  const ears=[],whiskers=[]
  const headRings=[[-.297,.144,.154],[-.228,.27,.249],[-.113,.348,.332],[.098,.346,.33],[.225,.279,.251],[.302,.147,.138],[.315,.064,.054]]
  print(h,coat,headRings,'x','y',(dot,f)=>{
    if(spotted||royal){
      for(const d of sides){
        if(royal&&d<0)continue
        dot(royal?brown:apricot,d*.29,.064,.206,.202,-.31*d)
        if(spotted){dot(apricot,d*.314,-.037,.122,.088);dot(milk,d*.198,-.173,.119,.142)}
      }
    }
    if(cat&&f.n.z>.1)for(const d of [-1,0,1])dot(stripe,.099*d,.252,.029,d?.092:.126,.139*d)
  })
  const blink=eyes(h,.192,.064,.297,mule?.042:.05,cat)
  const lips=muzzle(fold,h,cat,mule)
  if(mule)for(const d of [-1,0,1]){
    const forelock=patch(h,.091*d,.319,.196,leaf(.176,.229),charcoal)
    forelock.rotation.set(-.904,0,pi+.531*d+.231)
  }
  for(const d of sides){
    const ear=group(h,.213*d,.205,-.08)
    ears.push(ear)
    if(plain&&d===1){
      cut(ear,[[-.129,-.064],[-.103,.184],[.016,.313],[.143,.177],[.134,-.043]],milk)
      cut(ear,[[-.077,.013],[-.057,.169],[.034,.241],[.09,.104],[.082,-.024]],pink,.018)
    }else if(mule){
      const outer=[[0,-.066],[-.099,.114],[-.111,.331],[-.067,.516],[0,.637],[.083,.459],[.119,.264],[.075,.055]]
      cut(ear,outer,coat)
      cut(ear,outer.map(([x,y])=>[x*.61,y*.764+.051]),'#fa9b9f',.018)
    }else if(cat){
      cut(ear,[[-.214,0],[.087,.287],[.176,.016],[.143,-.125]].map(([x,y])=>[x*d,y]),ginger)
      cut(ear,[[-.116,.021],[.067,.208],[.119,.036],[.121,-.068]].map(([x,y])=>[x*d,y]),pink,.02)
      const cheek=panel(h,d,.276,-.091,.212,.732)
      whiskers.push(cheek)
      for(let j=0;j<3;j++){
        const hair=patch(cheek,d*.051,-.017*j,.023,leaf(.028,.226),milk)
        hair.rotation.z=-d*(1.478+j*.29)
        hair.scale.z=.23
      }
    }else{
      fold(ear,0,-.027,.009,royal?brown:milk,[[-.109,.088,.101],[.014,.127,.124],[.097,.081,.087]])
      // One fold rises from the skull, the other folds back across the ear.
      const back=panel(ear,d,.114,-.034,.042,.954)
      back.scale.set(1.261,1.157,1)
      const flap=[[-.114,-.037],[-.079,.122],[.052,.141],[.284,-.086],[.244,-.191],[.044,-.143]].map(([x,y])=>[d*x,y])
      cut(back,flap,royal?brown:milk)
      const leaflet=cut(back,flap.map(([x,y])=>[x*.91,y*.94+.009]),earColor,.037)
      leaflet.rotation.x=-.179
      if(!royal)cut(back,[[-.115,-.033],[-.046,.096],[.012,.084],[-.037,-.023]].map(([x,y])=>[x*d,y]),'#ffb8a1',.046)
    }
  }
  return {...lips,pose(t,o,g){
    blink(t,o);lips.pose(t,o)
    for(const [i,m] of whiskers.entries()){
      m.scale.x=ease(cos(o.yaw+h.rotation.y+sides[i]*.732),-.359,.21)
      m.visible=m.scale.x>.01
    }
    const flick=.103*g.q+.041*sin(4.7*t)+.357*o.fly
    for(const [i,ear] of ears.entries()){
      const d=sides[i]
      if(mule)ear.rotation.set(-.131-.416*o.sad+flick,d*.922,-d*(.283+.317*(o.perk||0)+.099*o.sad+.476*o.sleep+flick*.66))
      else if(cat)ear.rotation.set(-.077+flick,.411*d,-d*(.079+.572*o.sad+.316*o.sleep))
      else if(plain&&d===1)ear.rotation.set(-.152+flick,.312,-.355)
      else ear.rotation.set(-.13+.541*o.fly+.124*g.q,d*.143,-d*(.083+.207*o.sad-.527*(o.prick||0)+flick))
    }
  }}
}

function plume(fold,parent,mule,cat,coat,royal,plain){
  const pivot=group(parent)
  if(cat){
    // A curved tail with an independent hooked tip and three printed rings.
    let p=pivot
    const links=[]
    for(let i=0;i<9;i++){
      const k=i===8?.062:.088
      p=group(p,0,i?.112:0,0)
      fold(p,0,0,0,i%2&&i<7?stripe:coat,[[-.018,k],[.078,k],[.121,i===8?.029:k*.94]])
      links.push(p)
    }
    return (start,wave,o)=>{
      pivot.position.copy(start)
      pivot.rotation.set(-.644-1.071*o.sad-.838*o.sleep,.12*wave+.991*o.sleep,.151*wave)
      links.forEach((l,i)=>l.rotation.x=.19*cos(i*.56-.783)-.492*ease(i,5,9)+.089*wave)
    }
  }
  if(mule){
    fold(pivot,0,0,0,coat,[[-.677,.028],[-.34,.04],[.046,.077]])
    for(const d of [-1,0,1]){
      const tassel=patch(pivot,.034*d,-.57+.021*d,.034*d,leaf(.19,.326),charcoal,null,1.25)
      tassel.rotation.x=pi+.16*d
    }
    return (start,wave,o)=>{
      pivot.position.copy(start)
      pivot.rotation.set(.334+.164*wave+1.15*o.sleep+.845*(o.kick||0),.15*wave+.968*o.sleep,.131*wave)
    }
  }
  const c=royal?brown:coat
  // Three cut ends overlap the folded core of the brush.
  const core=group(pivot)
  core.rotation.x=-.541
  fold(core,0,0,0,c,[[-.05,.052,.051],[.187,.072,.073],[.407,.069,.124],[.544,.02,.078]])
  for(const d of [-1,0,1]){
    const p=group(pivot,d*.032,.043,-.012)
    p.rotation.y=pi/2
    cut(p,[[0,-.033],[.227,.113],[.363,.342],[.296,.641-d*.079],[.249,.472],[.104,.31]],c)
    if(!royal&&!plain)disk(p,.24,.318,.017,.045,.062,'#f7c77b')
    p.rotation.z=.106*d
  }
  if(plain)pivot.scale.setScalar(.75)
  return (start,wave,o)=>{
    pivot.position.copy(start)
    pivot.rotation.set(-.147-o.sad*.979-.916*o.sleep+.087*wave,.087*wave+.797*o.sleep,(.19+.454*clamp(o.wag||0))*wave)
  }
}

function backPattern(print,body,style,span,r){
  const {cat,mule,coat,spotted,royal,harness}=style
  const s=span/2
  print(body,coat,[[-s-.223,.099,r*.42],[-s-.097,r*.833,r*.91],[-s,r*.925,r],
    [s*.2,r*.879,r],[s,r*.959,r],[s+.13,r*.837,r*.84],[s+.241,.108,.135]],'y','z',dot=>{
    if(mule)dot('#f4dfc4',0,.357,.497,.136)
    if(cat){
      for(const j of [-1,0,1])dot(stripe,j*.214,-.221,.068,.216,j*.17-.264)
      dot(cream,.036,.285,.457,.098)
    }
    if(spotted){
      for(const [x,y,w] of [[-.39,-.112,.075],[-.279,-.268,.062],[-.162,-.121,.063],[.002,-.303,.111],[.109,.052,.036],[-.459,.029,.039]])dot('#f5c472',x,y,w,w*.94)
    }
    if(royal){dot(brown,-.356,-.177,.203,.181);dot(brown,.117,-.292,.15,.12)}
    if(harness){
      dot(blue,.078,.017,.052,.332,.204)
      dot(blue,.372,-.123,.366,.052,.357)

    }
  })
  if(harness)for(const d of sides){
    const buckle=panel(body,d,.272,.094,-.006)
    buckle.rotation.z=.22
    cut(buckle,[[-.063,-.074],[.052,-.074],[.052,.068],[-.063,.068]],'#e2e7d6')
    cut(buckle,[[-.054,-.047],[.052,-.047],[.052,.04],[-.054,.04]],blue,.018)
  }
}

function four(H,spec){
  const {kind,id,size}=spec
  const mule=kind==='donkey',cat=kind==='cat',royal=id==='sleeping_beauty',plain=id==='magic_jar'
  const dog=!mule&&!cat,spotted=dog&&!royal&&!plain,harness=id==='kkultteok'||id==='turnip'
  const coat=mule?slate:cat?ginger:milk
  const style={mule,cat,plain,royal,spotted,harness,coat,earColor:royal?brown:plain?'#e6ac59':apricot}
  const fold=folds(H,.56),print=printer(H)
  const root=group(H.scene),body=group(root),h=group(root)
  const span=mule?1.121:cat?.667:.776,thick=mule?.363:cat?.266:.306
  const height=mule?.959:cat?.595:.655
  const stride=mule?.604:cat?.389:.472,sole=mule?.111:.078
  const deck=group(body,0,mule?-.147:cat?-.043:-.085,-thick)
  const model=id==='kkultteok'&&H.bob?.dog?.(body,root,h,fold)
  if(!model)backPattern(print,body,style,span,thick)
  const face=model?.face??portrait(h,fold,print,style)
  h.scale.setScalar(mule?1.039:cat?1.063:1.085)
  const neck=model?.neck??group(root)
  if(!model)fold(neck,0,0,0,coat,[[-.147,.221,.199],[.19,.25,.249],[.741,.209,.218],[1.089,.156,.147]])
  if(mule){
    for(let j=0;j<6;j++){
      const lock=cut(neck,[[-.151,-.082],[.028,.062],[.249,-.146],[.129,-.133],[.194,-.227],[-.083,-.119]],charcoal)
      lock.position.set(0,.411+.121*j,-.232)
      lock.rotation.y=pi/2
    }
    fold(neck,0,.04,.144,'#e7d2b7',[[0,.076,.064],[.417,.15,.117],[.95,.07,.058]])
  }else if(!model){
    for(const d of sides){
      const ruff=panel(neck,d,.119,.446,.177,.519)
      cut(ruff,[[-.156,.47],[-.303,-.162],[-.206,-.113],[-.127,-.359],[-.072,-.329],[.061,-.463],[.14,-.207],[.216,-.278],[.177,.371]].map(([x,y])=>[d*x,y]),cat?cream:milk)
    }
    if(royal||harness)fold(neck,0,royal?.419:.212,0,royal?carmine:blue,[[-.127,.282],[.071,.289],[.099,.283]])
  }
  const tail=model?.tail??plume(fold,root,mule,cat,coat,royal,plain)
  const limbs=[{},{}],legs=[]
  for(const fore of [false,true])for(const [i,d] of sides.entries()){
    const paw=group(root)
    if(model){
      limbs[i][fore?'hand':'foot']=paw
      legs.push({d,i,fore,paw,joint:model.leg(paw,fore,d)})
      continue
    }
    const foot=group(paw,0,0,mule?.016:.034)
    const reach=mule?.512:.369
    const ankle=mule?.073:cat?.069:.079
    const joint=hinge(fold,root,coat,coat,(fore?.113:.155)*(mule?1.21:1),mule?.094:.089,ankle,fore?-1:1,reach)
    if(mule){
      fold(foot,0,0,0,charcoal,[[-sole,.112,.151],[-.049,.109,.142],[.057,.085,.101]])
    }else{
      fold(foot,0,0,0,cat?'#ffcc70':coat,[[-sole,.09,.125],[-.017,.108,.151],[.045,.097,.126],[.078,.054,.071]])
      for(const k of sides){
        const crease=disk(foot,k*.036,-.032,.148,.006,.027,cat?'#b45720':'#bc8a5f')
        crease.scale.z=.22
        crease.rotation.x=.244
      }
    }
    limbs[i][fore?'hand':'foot']=paw
    legs.push({d,i,fore,paw,joint})
  }
  function pose(t,o){
    const {walk,yaw,phase,fly,tilt,sad,nod,sleep,lean,stand=0,sniff=0,sneeze=0,bark=0,kick=0}=o
    const sit=clamp(o.haunch||0)*(1-sleep)
    const stack=clamp(o.stack||0),loose=1-stack
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'YXZ')
    const run=clamp(o.run||0),g=gait(o,height-sole,stride+run*.152,.207+.113*run)
    const bob=loose*(g.hip+sole-height+.013*sin(3.317*t+phase))
    const half=span/2
    const slope=loose*(-.041+.234*lean+.343*sniff-.511*sit-.932*stand+.086*sneeze+.323*kick)*(1-sleep)
    const hip=V(0,mix(height+bob-((height-thick)*.911)*sit-o.down+.153*kick,thick+.047,sleep),-half+.136*stand+.094*sit)
    const shoulder=V(.019*g.q,-sin(slope)*span,cos(slope)*span).add(hip)
    body.position.lerpVectors(hip,shoulder,.5)
    body.rotation.set(pi/2+slope,0,-.037*g.q*loose)
    const base=V(0,-half-.094,-.062).applyQuaternion(body.quaternion).add(body.position)
    tail(base,sin(t*(4.137+5.17*(o.wag||0))+phase),o)
    const rise=mule?.727:cat?.322:.369
    h.position.copy(shoulder).add(V(0,rise-.284*sniff-.115*lean+.061*bark,(mule?.354:.232)+.136*sniff-.149*stand))
    h.position.lerp(V(.037,mule?.464:.377,half+.309),sleep)
    h.rotation.set(-.073+.659*sniff+.146*sad+.123*lean+nod-.329*bark+.257*sneeze-.109*sleep,
      -.277*sin(yaw)+.088*o.look+o.focus+.079*sin(8.697*t)*sniff-.457*sleep,tilt+.036*g.q+.125*sleep,'YXZ')
    // Lower the nose to the scent, but never drive the folded chin through the path.
    if(sniff)h.position.y=Math.max(h.position.y,.124-face.nose.position.clone().multiplyScalar(h.scale.x).applyQuaternion(h.quaternion).y)
    face.pose(t,o,g)
    align(o,h,face.nose.position.clone().multiplyScalar(h.scale.x),o.feed,o.touch)
    if(o.kiss){
      const tip=h.worldToLocal(face.tip.getWorldPosition(V())).multiplyScalar(h.scale.x)
      align(o,h,tip,o.kiss,o.contact)
    }
    neck.position.copy(shoulder)
    const line=h.position.clone().sub(shoulder)
    neck.scale.y=Math.max(.093,line.length())/(model?.435:1)
    neck.quaternion.setFromUnitVectors(V(0,1,0),line.normalize())
    for(const {d,i,fore,paw,joint} of legs){
      const step=g.feet[fore?1-i:i],side=d*(mule?.189:cat?.144:.159)
      const a=(fore?shoulder:hip).clone();a.x+=side
      const spread=mix(Math.abs(side),cat?.085:.122,stack)*d
      const q=V(spread+step.z*sin(walk.dir-yaw),sole+step.y,(fore?1:-1)*half*(1-.18*stack)+step.z*cos(walk.dir-yaw))
      q.z+=fore?.173*sniff-.103*sit:.22*sit+.171*stand
      if(fore&&stand)q.lerp(a.clone().add(V(d*.018,-.269,.389)),stand)
      if(fly){
        // Front paws reach the sill a fraction before the haunches settle.
        const extend=fore&&o.land?1-ease(o.land,.74,.96):1
        q.lerp(a.clone().add(V(d*.032,-.197+.069*d,fore?.424:-.412)),fly*extend)
        if(fore&&o.land)q.y-=Math.min(.104*fly,.12*ease(o.land,.56,.88))
      }
      if(!fore&&kick)q.lerp(a.clone().add(V(d*.061,-.127,-.941)),kick)
      if(sleep)q.lerp(V(d*(mule?.257:.192),sole,fore?half+.316:-half+.292),sleep)
      if(fore&&o.scratch&&d===1){
        const v=root.worldToLocal(o.scratch.clone()).sub(a).clampLength(0,.689)
        q.lerp(v.add(a),o.swipe)
      }
      const lift=step.y/(height-sole)
      const bend=(fore?.039:.118)+.133*lift+(mule?.194:.091)*sleep+.061*stand
      joint.pose(a,q,Math.hypot(a.distanceTo(q)*.5,bend))
      paw.position.copy(q)
      paw.rotation.set(-step.pitch*pi/180-.177*fly+(fore?-.37*stand:.719*kick),.067*d,0)
    }
  }
  return {root,body,deck,span,back:body,head:h,nose:face.nose,tip:face.tip,tongue:face.tongue,jaw:face.jaw,
    pose,quad:true,rig:{limbs},legs,muzzle:mule?.559:.471,height:size*(mule?2.55:1.644),backHeight:height+thick,sole}
}
export const companion=(H,spec)=>spec.kind==='rooster'?rooster(H,spec):four(H,spec)

// The turnip company needs its own bracing and tail attachments. Share
// the printed face and hinged ears while retaining the six linked bodies.
export function farmPortrait(H,h,cat){
  return portrait(h,folds(H,.56),printer(H),{cat,spotted:!cat,coat:cat?ginger:milk,earColor:apricot})
}

// The cock stands on two grasping feet. His tail is a fan of scythe-shaped
// cards, carried by the keel. The wings open from the shoulders as he calls.
function rooster(H,{size}){
  const root=group(H.scene),body=group(root),h=group(root)
  const fold=folds(H,.57),wing=[],feet=[],fan=group(body,0,.07,-.305)
  fold(body,0,0,0,milk,[[-.403,.144,.226],[-.319,.266,.354],[-.136,.353,.436],[.119,.349,.426],[.291,.231,.312],[.337,.124,.156]])
  for(let i=0;i<6;i++){
    const length=1-.091*i
    const p=panel(fan,1,.036*i-.085,.057*i,0,pi/2)
    p.rotation.z=.513-.204*i
    p.scale.setScalar(length)
    cut(p,[[-.063,-.093],[.119,.292],[.397,.517],[.706,.557],[.972,.382],[1.013,.139],[.802,.318],[.554,.334],[.327,.197],[.139,-.039]],[charcoal,carmine,yellow,charcoal,carmine,yellow][i])
  }
  const neck=tube(fold,root,milk,.243,.201)
  fold(h,0,0,0,milk,[[-.344,.286,.287],[-.139,.228,.237],[.07,.232,.222],[.208,.177,.171],[.253,.099,.086]])
  const lower=group(h,0,-.035,.225)
  for(const [i,p] of [lower,h].entries()){
    const a=group(p,0,i?-.005:0,i?.219:0)
    a.rotation.x=pi/2
    fold(a,0,0,0,i?yellow:'#eb8c1d',[[0,.107,.063],[.109,.068,.044],[.224,.012,.009]])
  }
  for(const j of [-1,0,1]){
    disk(h,0,.256+.041*j,-.089+.132*j,.137,.167,carmine).rotation.y=pi/2
  }
  const blink=eyes(h,.154,.039,.184,.04,false)
  for(const d of sides){
    const w=group(body,d*.286,.079,.127)
    wing.push(w)
    for(let j=0;j<4;j++){
      const feather=panel(w,d,.061-.019*j,-.033*j,.029*j,pi/2)
      feather.rotation.z=d*(-.013-.207*j)
      cut(feather,[[-.102,.014],[.078,.159],[.419,.177],[.628,-.02],[.405,-.096],[.091,-.116]].map(([x,y])=>[x*d,y]),j%2?'#fff1cb':'#ffedc5')
    }
    const ruff=panel(h,d,.169,-.193,-.024,1.142)
    for(let j=0;j<3;j++)disk(ruff,d*(j-1)*.177,-.069,.013,.122,.163,milk).rotation.z=d*.272
    disk(h,d*.058,-.224,.292,.092,.153,carmine).rotation.z=-.302*d
    const paw=group(root),leg=tube(fold,root,yellow,.043,.031)
    fold(paw,0,0,0,yellow,[[-.035,.063,.074],[.041,.039,.052]])
    for(let j=-1;j<=1;j++){
      const toe=group(paw)
      toe.rotation.y=.741*j
      const nail=fold(toe,0,0,0,yellow,[[0,.039,.037],[.133,.034,.028],[.216,.012,.013]])
      nail.rotation.x=pi/2
    }
    feet.push({leg,paw,d})
  }
  function pose(t,o){
    const {yaw,walk,fly,sleep,level}=o
    const g=gait(o,.419,.379,.361)
    root.position.set(o.x,o.y,o.z);root.rotation.set(0,yaw,o.roll,'YXZ')
    const call=Math.max(level,o.open?.43:0)
    body.position.set(0,.248+g.hip-o.down-.214*sleep+.011*sin(t*4),0)
    body.rotation.set(-.061+.193*o.lean,0,.045*g.q)
    h.position.copy(body.position).add(V(0,.481+.083*call-.267*sleep+.04*g.q,.336+.197*o.lean))
    h.rotation.set(o.nod-.093-.112*call,-.36*sin(yaw)+.146*o.look+o.focus,o.tilt+.182*sleep,'YXZ')
    neck.place(body.position.clone().add(V(0,.084,.21)),h.position)
    lower.rotation.x=.61*call
    fan.rotation.x=.086*sin(3.38*t)-.213*call
    for(const [i,{d,leg,paw}] of feet.entries()){
      const f=g.feet[i]
      paw.position.set(.143*d+f.z*sin(walk.dir-yaw),.037+f.y+.16*fly,f.z*cos(walk.dir-yaw)+.13*sleep)
      paw.rotation.set(-f.pitch*pi/180+.469*fly,.137*d,0)
      leg.place(body.position.clone().add(V(.132*d,-.192,0)),paw.position)
      wing[i].rotation.set(.196+.417*call,0,d*(.119+.729*o.reach+fly*(1.314+.711*sin(14.36*t))))
    }
    blink(t,o)
  }
  return {root,body,head:h,feet,bird:true,muzzle:.391,height:size*1.619,pose}
}

// The forest guide points with his snout. Keep the flat triangular crest
// and cream tusks legible against the equally dark wood behind him.
export function forestBoar(H,{size}){
  const root=group(H.scene),body=group(root),h=group(root)
  const fold=folds(H,.618),hide='#82614e',mane='#503b36',hoof='#432c2a'
  const legs=[]
  fold(body,0,0,0,hide,[[-.771,.149,.211],[-.593,.323,.335],[-.274,.367,.379],[.265,.39,.436],[.494,.363,.411],[.666,.181,.249]])
  const ridge=group(body,0,0,-.372)
  const edge=[[-.54,.115],[-.241,.156],[-.359,.209],[.164,.173],[.003,.28],[.44,.205],[.664,.123],[.49,-.114],[-.504,-.123]]
  for(const d of sides)patch(ridge,d*.068,0,0,soft(edge,1),mane,null,pi/2).rotation.z=pi/2
  const tail=group(body,0,-.69,-.064)
  const stem=group(tail)
  stem.rotation.x=-.917
  fold(stem,0,0,0,mane,[[-.382,.025],[0,.039]])
  patch(stem,0,-.293,0,leaf(.155,.259),mane,null,1.37).rotation.x=pi
  fold(h,0,0,0,hide,[[-.444,.176,.182],[-.218,.361,.34],[.084,.434,.399],[.278,.319,.32],[.401,.201,.196]])
  const snout=group(h,0,-.093,.628)
  const bridge=group(h,0,-.116,.151)
  bridge.rotation.x=pi/2-.095
  fold(bridge,0,0,0,hide,[[0,.326,.288],[.264,.229,.219],[.498,.167,.133]])
  fold(snout,0,0,.012,'#ce8b78',[[-.139,.084,.05],[-.063,.171,.079],[.052,.168,.081],[.124,.119,.059],[.145,.081,.043]])
  const ears=[]
  for(const d of sides){
    const ear=panel(h,d,.251,.242,-.017,.834)
    ears.push(ear)
    cut(ear,[[-.126,0],[.283,.321],[.203,.028],[.041,-.129]].map(([x,y])=>[d*x,y]),mane)
    cut(ear,[[-.063,.018],[.217,.244],[.115,.019],[.023,-.047]].map(([x,y])=>[d*x,y]),'#c58376',.017)
    disk(snout,.069*d,.006,.077,.029,.059,hoof)
    const tusk=panel(h,d,.201,-.209,.397,1.14)
    cut(tusk,[[-.091,-.137],[.076,-.096],[.137,.059],[.109,.176],[.042,.053],[-.067,.029]].map(([x,y])=>[x*d,y]),milk)
    const fringe=panel(h,d,.302,-.151,-.047,1.222)
    cut(fringe,[[-.065,.225],[.139,.294],[.258,.116],[.163,.126],[.229,-.053],[.137,-.032],[.091,-.221],[-.079,-.104]].map(([x,y])=>[x*d,y]),'#795441')
  }
  const blink=eyes(h,.256,.063,.337,.05)
  const lips=disk(h,0,-.265,.383,.136,.064,hoof)
  for(const fore of [false,true])for(const d of sides){
    const paw=group(root)
    fold(paw,0,0,.016,hoof,[[-.084,.118,.126],[-.029,.108,.126],[.061,.084,.081]])
    const joint=hinge(fold,root,hide,mane,.189,.111,.072,fore?-1:1,.317)
    legs.push({fore,d,paw,joint})
  }
  function pose(t,o){
    const g=gait(o,.557,.484,.247),angle=o.walk.dir-o.yaw
    const y=g.hip+.145
    root.position.set(o.x,o.y,o.z);root.rotation.set(0,o.yaw,o.roll,'YXZ')
    body.position.y=y;body.rotation.x=pi/2-.048+.047*g.q
    tail.rotation.z=.33*sin(5.21*t)+.19*g.q
    h.position.set(0,y+.266+.037*g.q,.655)
    h.rotation.set(-.177+o.nod+.253*o.lean,-.319*sin(o.yaw)+o.focus,.047*g.q+o.tilt,'YXZ')
    blink(t,o);lips.scale.y=o.open?.666+o.level:.147
    for(const [i,m] of ears.entries())m.rotation.z=-sides[i]*(.064*sin(4.1*t)+.125*g.q)
    for(const {fore,d,paw,joint} of legs){
      const step=g.feet[fore===(d===1)?0:1],z=fore?.417:-.434
      const q=V(.229*d+step.z*sin(angle),.084+step.y,z+step.z*cos(angle))
      const a=V(.206*d,y-.069,z)
      joint.pose(a,q,Math.hypot(a.distanceTo(q)/2,fore?.051:.113))
      paw.position.copy(q);paw.rotation.x=-step.pitch*pi/180
    }
  }
  return {root,pose,head:h,legs,quad:true,height:size*1.514,muzzle:.703}
}
