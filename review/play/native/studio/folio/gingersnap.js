import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales12b'
import {folds} from './tide.js?v=tales12b'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,align,finger} from './marionette.js?v=tales12b'

const biscuit='#d77a2c',crust='#a7461b',berry='#b72524',raisin='#623222',sugar='#fffae8',candy=['#d52c32','#5b9a3e','#e02825']
function zig(parent,x,y,z,w,angle=0){
  const path=Array.from({length:7},(_,j)=>[(j-3)*w/6,.025*(j%2?-1:1)])
  return patch(parent,x,y,z,[...path,...path.map(([x,y])=>[x,y-.045]).reverse()],sugar).rotation.z=angle
}
function coat(fold,parent,m,icing,c,r){
  const q=group(parent)
  fold(q,0,0,0,c,[[-.09,r*.778,.059],[.017,r*.977,.086],[.269,r,.078],[.409,r*.932,.061],[.453,r*.701,.059],[.491,.036,.036]])
  const gl=group(q,0,.324,.098)
  for(const side of [0,1]){
    const crease=group(gl)
    crease.rotation.y=side*pi
    crease.position.z=-side*.189
    zig(crease,0,0,0,r*1.776)
  }
  m.push({q,gl})
  icing.push(gl)
  return q
}
export function ginger(H,spec){
  const root=group(H.scene),body=group(root),h=group(body)
  const fold=folds(H),icing=[],arms=[],limbs=[]
  root.name=spec.name
  fold(body,0,0,0,biscuit,[[-.299,.312,.122],[-.211,.281,.139],[.027,.309,.136],[.257,.341,.119],[.319,.212,.116]])
  const buttons=candy.map((c,j)=>{
    const m=group(body,0,.159-j*.179,.153)
    disk(m,0,0,0,.078,.081,shade(c,.74))
    disk(m,0,.017,.022,.07,.071,c,o=>o('#ffbdb5',-.027,.022,.014,.012))
    return m
  })
  fold(h,0,0,0,biscuit,[[-.343,.144,.074],[-.291,.257,.134],[-.151,.377,.138],[.029,.401,.127],[.197,.366,.109],[.341,.234,.097],[.386,.117,.062]])
  const expressions=group(h,0,0,.146),lids=[]
  for(const d of sides){
    const eye=group(expressions,.154*d,.059,0)
    disk(eye,0,0,0,.057,.068,'#5f291c',o=>o('#f8d68b',-.016,.017,.012,.016))
    const lid=trim(expressions,.149*d,.049,.014,.114,.028,raisin)
    const brow=patch(expressions,.153*d,.192,.018,soft([[-.097,0],[-.026,.049],[.056,.041],[.101,-.016],[.076,-.032],[.01,-.001],[-.071,-.036]],2),sugar)
    disk(expressions,.269*d,-.065,.007,.068,.07,'#ffb3b1')
    lids.push({eye,lid,brow,d})
  }
  const lips=group(h,0,-.101,.176)
  const smile=patch(lips,0,0,0,soft([[-.201,.076],[-.172,-.031],[-.058,-.114],[.067,-.112],[.165,-.064],[.203,.073],[.154,.014],[.04,-.049],[-.046,-.045],[-.12,.002]],2),sugar)
  const mouth=disk(lips,0,-.014,.018,.149,.12,sugar)
  disk(mouth,0,-.012,.012,.126,.096,'#8e2225',o=>o('#ed6868',.004,-.045,.081,.037))
  const feet=[]
  for(const d of sides){
    const m=coat(fold,root,arms,icing,biscuit,.116)
    const hand=group(m,0,.438,0)
    const foot=group(root)
    const legGroup=group(root)
    const leg=hinge(fold,legGroup,biscuit,biscuit,.147,.131,.115,1,.238)
    const cookie=group(foot)
    fold(cookie,0,.027,.034,biscuit,[[-.123,.079,.113],[-.076,.146,.166],[.053,.144,.092],[.099,.109,.083]])
    const shoe=group(cookie)
    fold(shoe,0,0,.058,sugar,[[-.098,.133,.12],[-.063,.158,.174],[.016,.152,.157],[.071,.126,.121]])
    zig(shoe,0,.177,.078,.241)
    icing.push(shoe)
    feet.push({cookie,shoe,d,foot,leg,legGroup})
    limbs.push({hand,foot,armError:0,legError:0})
  }
  const up=V(0,1,0)
  function pose(t,o){
    const {walk,yaw,nod,look,tilt,fly,roll,lean,press=0,flat=0,burst=0,missing=0,sad,surprise}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(-flat*pi/2,yaw,roll,'ZXY')
    const k=spec.size*(o.scale||1)
    const a=gaitAt(walk.d/k,walk.total/k||.348,{L:.472,step:.52,lift:.169,rho:.744,fly:.074})
    const d=walk.dir-yaw
    const mh=a.hip+.286-o.down-.219*press+.022*cos(t*3.891)*burst
    body.position.set(0,mh,0)
    body.rotation.set(.259*lean+.099*a.env,0,-.062*a.q)
    body.scale.set(1+.133*press,1-.224*press,1)
    h.position.set(.026*a.q,.571+.021*fly,.034)
    h.rotation.set(nod+lean*.269,-.459*sin(yaw)+look*.116+o.focus,tilt+.053*a.q,'YXZ')
    for(const [i,{d:side,foot,shoe,cookie,leg,legGroup}] of feet.entries()){
      const step=a.feet[i]
      const hip=V(.151*side,mh-.162,0)
      const p=V(.184*side+step.z*sin(d)+.134*side*fly,.093+step.y+.245*fly-.061*o.down,step.z*cos(d)+.027+.313*side*fly)
      if(flat>0)p.lerp(V(.249*side,.109,0),flat)
      p.y+=.416*missing
      p.z+=.09*missing
      leg.pose(hip,p)
      foot.position.copy(p)
      foot.rotation.set(-step.pitch*pi/180,.218*side,-.151*side*fly)
      const shoulder=body.localToWorld(V(.277*side,.172,0))
      root.worldToLocal(shoulder)
      const {q}=arms[i]
      const dest=shoulder.clone().add(V(side*(.196+.153*fly),-.357+.747*fly,-side*a.q*.454+.046))
      if(flat)dest.lerp(shoulder.clone().add(V(side*.385,-.192,0)),flat)
      finger(o,root,i,dest)
      q.position.copy(shoulder)
      q.quaternion.setFromUnitVectors(up,dest.sub(shoulder).normalize())
      q.scale.y=1-.431*missing
      shoe.visible=missing<=.019
      cookie.visible=missing<=.189
      legGroup.visible=missing<.412
      q.visible=missing<.654
    }
    const {decorate=4}=o
    lips.visible=decorate>.62
    expressions.visible=decorate>1.467
    for(const [i,m] of buttons.entries())m.visible=decorate>2.11+i*.304&&missing<1-i*.298
    for(const m of icing)m.visible=decorate>3.437&&missing<.09
    for(const {eye,lid,brow,d} of lids){
      eye.visible=o.shut<.536&&(flat>.151||sin(t*2.151)<.993)
      eye.position.x=.142*d+.024*look
      lid.visible=!eye.visible
      lid.rotation.z=-d*.451*sad
      brow.rotation.z=d*(o.angry*.637-sad*.729)+.127*o.surprise
      brow.position.y=.192+.089*o.surprise
    }
    smile.rotation.z=sad>.437?pi:0
    mouth.visible=o.open||surprise>.429||o.joy>.797
    smile.visible=!mouth.visible
    mouth.scale.x=1-.583*surprise
    mouth.scale.y=.682+.423*Math.max(o.level,surprise,o.joy)
  }
  return {root,body,head:h,lips,expressions,buttons,feet,pose,rig:{limbs},height:1.727*spec.size,muzzle:.157}
}

