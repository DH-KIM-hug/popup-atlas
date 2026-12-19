// The child's pocket, cuffs and finger poses retain the greeting from the car story.
import {formed} from './formed.js?v=tales29'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {outfit} from '../../cast/paper-outfit.js?v=fern2'
import {V,pi,tau,sin,cos,mix,cut,soft,group,board,disk,rect,oval,navy,sky,gold,cream,rose,red,ruby,dark,wood,orange,paperWhite as white,sides} from '../paper-car/stock.js?v=toy1'
const hair='#352624',skin='#ffce98',shirt='#fbc03c',denim='#3066a2'
function original(H,rig){
  const {body,limbs,neck}=rig
  const wrap=outfit(H,rig,{shortSleeve:true,sleeve:shirt,cuff:'#e29626',skin,hose:skin,leather:white,sole:'#bf7544',trim:cream})
  wrap(body,'neck',skin,[[1.1,.101,.075,.051],[1.356,.085,.061,.038]])
  wrap(body,'shorts',denim,[[.52,.206,.14,.067],[.69,.219,.146,.048]])
  wrap(body,'shirt',shirt,[[.629,.248,.167,.071],[.98,.225,.151,.055],[1.111,.242,.144,.066],[1.19,.101,.092,.039]])
  cut(body,soft(rect(.124,.109),1),gold,(o,a,r)=>r(cream,-.07,.076,.146,.014),.104,.894,.166)
  for(const {leg,foot} of limbs){
    wrap(leg.base,'jeans',denim,[[-.151,.111,.102,.041],[.022,.105,.109,.043]])
    wrap(leg.base,'turn up','#5589b8',[[-.159,.115,.111,.044],[-.116,.116,.108,.047]])
    wrap(leg.joint,'sock',white,[[-.247,.067,.067,.032],[-.137,.068,.069,.036]])
    board(foot,0,.071,.189,.081,.019,orange)
  }
  const head=group(neck,0,.401,0),eyes=[],drops=[],brows=[]
  const jaw=soft([[0,.373],[.207,.36],[.384,.209],[.414,-.072],[.359,-.231],[.203,-.316],[0,-.346],[-.203,-.316],[-.359,-.231],[-.414,-.072],[-.384,.209],[-.207,.36]],2)
  formed(head,jaw,skin,o=>{
    for(const d of sides){
      o('#f49a77',d*.231,-.153,.071,.05)
      for(const a of sides)o('#ffca99',d*.231+.019*a,-.152,.007,.016,-.25)
    }
    o('#c26c45',0,-.121,.024,.015)
    o('#ffe0ac',-.004,-.116,.014,.009)
  },.196)
  disk(head,0,.112,-.145,.441,.425,hair)
  wrap(head,'crown',hair,[[.16,.423,.188,.081],[.314,.377,.19,.079],[.439,.271,.17,.051],[.51,.119,.085,.043]])
  for(const s of sides){
    disk(head,s*.41,-.08,.025,.083,.102,skin,(o)=>o('#eb9671',0,0,.044,.056))
    const eye=group(head,.151*s,-.069,.197)
    eye.rotation.y=s*.149
    disk(eye,0,0,0,.038,.049,hair,(o)=>o(cream,-.009,.015,.008))
    eyes.push(eye)
    brows.push(disk(head,s*.156,.026,.205,.063,.011,wood))
    drops.push(cut(head,soft([[-.037,0],[0,.105],[.037,0],[0,-.043]]),sky,(o)=>o(cream,-.008,.016,.009),s*.188,-.2,.229))
  }
  const bangs=[[-.428,-.047],[-.47,.177],[-.392,.339],[-.219,.475],[-.271,.49],[-.078,.532],[.081,.519],[.151,.59],[.16,.509],[.235,.539],[.208,.473],[.402,.368],[.477,.152],[.406,-.042],[.317,.116],[.289,.212],[.247,.105],[.13,.039],[.156,.213],[.057,.088],[-.1,.053],[-.02,.191],[-.165,.1],[-.271,.055],[-.222,.211],[-.327,.136]]
  cut(head,soft(bangs,1),hair,(o,a,r,l)=>{
    for(let j=0;j<3;j++)l('#543328',.013,[-.376+j*.094,.202+j*.022],[-.289+j*.081,.331+j*.02],[-.199+j*.08,.389+j*.02])
  },0,0,.213)
  const smile=cut(head,soft([[-.092,.019],[0,-.021],[.092,.019],[.057,-.029],[0,-.044],[-.062,-.021]],1),hair,null,0,-.188,.214)
  const laugh=disk(head,0,-.204,.218,.073,.058,'#702630',(o)=>o(rose,0,-.039,.054,.026))
  const grin=cut(head,soft([[-.114,.048],[-.052,.027],[.044,.027],[.116,.048],[.084,-.031],[.028,-.07],[-.043,-.06],[-.087,-.029]],1),
    '#712d22',(o)=>o(rose,0,-.059,.083,.039),0,-.19,.217)
  function express(t,o,sp,shut){
    const sad=o.sad||0
    for(const [i,e] of eyes.entries()){
      e.scale.y=1-.898*shut
      e.position.x=sides[i]*.15+.041*(o.look||0)
      brows[i].rotation.z=-sides[i]*sad*.373
      const v=(t*1.6+i*.49)%1
      drops[i].visible=sad>.5
      drops[i].position.y=-.16-.389*v*v
      drops[i].scale.setScalar(sad*(1-v*v))
    }
    smile.rotation.z=sad>.34?pi:0
    grin.visible=!!(o.grin||o.joy)
    laugh.visible=!grin.visible&&(!!o.surprised||(sp?.who==='child'&&sp.open))
    smile.visible=!laugh.visible&&!grin.visible
  }
  return {head,eyes,express}
}
// Both editions use the same shoulder pins, wrist targets and greeting.
export function boy(H,dress=original){
  return dressBoy(H,paperBody(H.scene,'ihyeon'),dress)
}
export function dressBoy(H,rig,dress){
  const {limbs,root}=rig
  const {head,eyes,express}=dress(H,rig)
  function pose(t,o,sp){
    const {turn,sway}=rig.pose(o)
    rig.neck.rotation.x=o.neckPitch||0
    const cycle=t%3.63,shut=Math.max(o.close||0,1-Math.abs(cycle-.157)/.127)
    head.rotation.set((o.nod||0)+.027*cos(3*t),-.48*sin(turn)+(o.look||0),(o.tilt||0)+.036*sway+.024*sin(2*t),'YXZ')
    express(t,o,sp,shut)
    for(const l of limbs){
      const i=l.i
      const kind=o.fingers?.[i]??(o.grips?.[i]?'hold':'rest')
      if(rig.poseArm?.(l,t,o,kind))continue
      if(i===0&&o.hello){
        // A greeting is a swing around the elbow. Set both pin angles
        // directly so the upper arm stays parked during the two passes.
        const {lift,bend,sweep,follow}=o.hello
        const upper=-.241-1.006*lift
        const fore=-.279-2.54*bend+sweep
        l.arm.base.rotation.set(-.19,0,upper,'ZXY')
        l.arm.joint.rotation.set(0,0,fore-upper)
        l.hand.quaternion.copy(l.arm.base.quaternion).multiply(l.arm.joint.quaternion).invert()
        l.gesture.show(kind,0,fore+follow)
      }else{
        const elbow=l.hand.worldToLocal(l.arm.joint.getWorldPosition(V()))
        const drift=Math.atan2(-elbow.x,Math.max(.075,elbow.y))
        l.gesture.show(kind,0,o.wrist?.[i]??(kind==='hold'?0:drift*.72))
      }
    }
  }
  return {root,pose,limbs,head,eyes,hand:i=>limbs[i].hand.getWorldPosition(V())}
}
