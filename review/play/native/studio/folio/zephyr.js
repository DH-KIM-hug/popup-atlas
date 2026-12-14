import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales17'
import {folds} from './tide.js?v=tales17'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales17'
// Two weather puppets. The cloud has three separate trailing papers.
// Both can unfold one arm from the edge of their silhouette.
const salt='#fff8e9',dawn='#ffe06a',ray='#ffc61f',blue='#8db1d9'
const black='#352123',poppy='#ff8e84'
const circle=(r,n=42)=>Array.from({length:n},(_,i)=>[r*cos(2*pi*i/n),r*sin(2*pi*i/n)])
function curl(g,i){
  const flap=group(g,-.554,.217-i*.209,-.089-i*.012)
  const sign=i===2?-1:1
  const len=i===1?.916:i===2?.629:.525
  const edge=d=>Array.from({length:54},(_,j)=>{
    const u=j/53
    const thick=.059-.026*u
    if(u<.409){
      const t=u/.409
      return [-len*t,.051*sin(pi*(t+.25))+d*thick]
    }
    const t=(u-.409)/.591,r=.185*(1-.879*t)
    const a=1.602+2.066*pi*t
    return [-len+(r-d*thick)*cos(a),.151-(r-d*thick)*sin(a)]
  })
  patch(flap,0,0,0,[...edge(1),...edge(-1).reverse()],blue)
  flap.scale.y=sign*(i===1?.817:1)
  return flap
}
function cumulus(h){
  const crown=[[-.092,.236,.439],[-.439,.143,.292],[-.663,-.027,.267],[-.403,-.235,.247],[.024,-.209,.378],[.382,-.187,.261],[.546,.063,.308],[.327,.257,.296],[0,.057,.573]]
  const outline=Array.from({length:158},(_,i)=>{
    const a=i*2*pi/158,x=cos(a),y=sin(a)
    let r=0
    for(const [u,v,s] of crown){
      const l=u*x+v*y,d=s*s+l*l-u*u-v*v
      if(d>=0)r=Math.max(r,l+Math.sqrt(d))
    }
    return [x*r,y*r]
  })
  const wisps=[0,1,2].map(i=>curl(h,i))
  patch(h,-.057,-.111,-.043,outline,blue)
  patch(h,-.012,-.03,.006,outline,'#e4e2db')
  patch(h,0,0,.041,outline,salt)
  disk(h,-.685,-.037,.066,.253,.227,salt)
  disk(h,-.076,.24,.029,.442,.421,salt)
  disk(h,.034,-.173,.024,.406,.345,salt)
  return (t,o)=>{
    const air=o.breath||0
    wisps.forEach((p,i)=>{
      p.rotation.z=.102*sin(2.16*t+i*.797)+.079*sin(t*7.671+i)*air
      p.scale.x=(.976+.058*sin(t*2.43+i)+.199*air)*(1-.187*(o.pant||0))
    })
  }
}
function sunburst(h){
  const blades=group(h)
  for(let i=0;i<14;i++){
    const v=group(blades,0,0,-.034*(i%2))
    v.rotation.z=i*pi/7+.023
    const c=i%2?'#ff912a':'#ffce23'
    patch(v,0,.396,0,soft([[-.165,.076],[-.131,.278],[-.026,.494],[.034,.495],[.156,.277],[.151,.086]],2),c)
  }
  patch(h,0,0,.011,circle(.656),'#efa22d')
  patch(h,0,.014,.042,circle(.653),ray)
  patch(h,0,.017,.081,circle(.563),dawn)
  return (t,o)=>{
    blades.rotation.z=.029*sin(t*.837)+(o.spin||0)
    blades.scale.setScalar(1+.068*(o.light||0)+.026*sin(t*3.01))
  }
}
function emotions(h,sun){
  const halo=group(h,0,0,.125)
  const eyes=sides.map(d=>{
    const g=group(halo,d*.25,.054)
    const cheek=disk(g,d*.093,-.178,.016,.099,.098,poppy,o=>o('#ffba9b',.046*d,.041,.022,.013))
    const pupil=disk(g,0,0,.034,.086,.097,black,o=>o(salt,-.016,.038,.029))
    const happy=patch(g,0,0,.043,soft([[-.108,-.029],[-.081,.048],[-.023,.089],[.049,.083],[.104,.006],[.105,-.047],[.078,-.043],[.024,.016],[-.036,.017],[-.088,-.052]],1),black)
    const squint=group(g,0,.011,.044)
    for(const i of sides)trim(squint,0,i*.032,0,.174,.044,black,d*i*.412)
    const weary=patch(g,0,-.011,.048,soft([[-.108,.077],[.012,.013],[.124,-.016],[.064,-.095],[-.044,-.102],[-.109,-.039]],1),black,o=>o(salt,-.015,-.029,.019))
    weary.scale.x=d
    const drop=patch(g,.245*d,.151,.055,soft([[.024,.141],[-.073,-.044],[-.05,-.107],[.017,-.134],[.076,-.077]],2),'#63b9f1',o=>o('#bce1fa',-.029,-.055,.011,.031))
    return {d,g,cheek,pupil,happy,squint,weary,drop}
  })
  disk(halo,0,-.015,.063,.031,.032,sun?'#f18215':black)
  const lip=group(halo,0,-.153,.069)
  const smile=patch(lip,0,0,0,soft([[-.156,.049],[-.122,.06],[-.044,-.004],[.052,0],[.124,.063],[.159,.047],[.131,-.023],[0,-.091],[-.093,-.062]],1),black)
  const laugh=patch(lip,0,0,0,soft([[-.142,.069],[0,.037],[.148,.069],[.094,-.077],[.012,-.108],[-.087,-.091]],1),black,o=>o('#f87f74',0,-.09,.092,.047))
  const blow=disk(lip,0,0,.039,.081,.09,black,o=>o(salt,0,0,.043,.059))
  const pant=group(lip)
  patch(pant,0,0,.016,soft([[-.16,-.054],[-.114,.04],[0,.096],[.099,.056],[.166,-.073],[.117,-.059],[0,-.025],[-.101,-.059]],1),black)
  const tongue=patch(pant,0,-.023,.051,soft([[-.081,0],[-.049,-.166],[.037,-.212],[.136,-.182],[.124,-.058],[.082,.019],[0,.033]],1),'#ed7583',(o,a,r,l)=>l('#a93546',.012,[0,.021],[.039,-.07],[.042,-.118]))
  return (t,o)=>{
    const breath=o.breath||0,tired=o.pant||0
    const sigh=.5+.5*sin(8.439*t)
    const surprise=o.surprise>.51
    const blink=Math.max(o.shut,1-Math.abs((t+o.phase)%4.02-.253)/.131)
    for(const {d,g,cheek,pupil,happy,squint,weary,drop} of eyes){
      squint.visible=breath>.559&&!!o.strain
      weary.visible=tired>.117
      happy.visible=!squint.visible&&!weary.visible&&!surprise&&(sun&&o.joy>-.1||o.joy>.485)
      pupil.visible=!squint.visible&&!weary.visible&&!happy.visible
      pupil.scale.y=(1-.882*blink)*(1+o.surprise*.156)
      pupil.position.x=.023*o.look
      pupil.position.y=-.024*o.nod
      cheek.scale.setScalar(1+breath*.571-.43*tired)
      cheek.position.y=-.178+.007*breath-.031*tired
      drop.visible=weary.visible
      drop.position.y=.216-.142*((t*.824+.239*d)%1)
      drop.rotation.z=.219*d
      drop.scale.setScalar(tired)
    }
    pant.visible=tired>.117
    tongue.scale.y=.517+.458*sigh
    tongue.rotation.z=.129*sin(t*7.683)
    blow.visible=!pant.visible&&(breath>.088||surprise)
    blow.scale.setScalar(.784+.369*breath+.128*sigh)
    laugh.visible=!pant.visible&&!blow.visible&&o.open
    laugh.scale.y=.673+.47*o.level
    smile.visible=!blow.visible&&!pant.visible&&!laugh.visible
    halo.position.y=-.039*o.nod-.044*tired
    halo.position.x=.062*o.look
  }
}

export function skyFriends(H,spec){
  const root=group(H.scene),head=group(root),sun=spec.kind==='sun'
  root.name=spec.name
  const drift=sun?sunburst(head):cumulus(head),face=emotions(head,sun)
  const fold=folds(H,.63),skin=sun?ray:salt
  const limbs=sides.map((d,i)=>{
    const holder=group(root),hand=group(holder)
    const fore=bentStrip(fold,holder,skin,8,t=>.086-.019*t)
    const palm=group(hand)
    disk(palm,0,0,0,.117,.099,skin)
    for(let j=0;j<4;j++)disk(palm,d*(.064+.017*sin(j)),-.074+j*.039,.024+j*.002,.079,.026,skin).rotation.z=-.289*d
    disk(palm,d*.078,.08,.076,.074,.035,skin).rotation.z=.464*d
    return {d,i,fore,hand,holder,palm}
  })
  const pose=(t,o)=>{
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll)
    head.rotation.set(-.172+o.nod,-.726*o.yaw+o.focus,o.tilt,'YXZ')
    const pant=o.pant||0
    head.scale.set(1+o.puff*.086-.039*pant,1+o.puff*.079-.089*pant+.035*pant*sin(t*8.439),1)
    drift(t,o)
    face(t,o)
    for(const {d,i,fore,hand,holder,palm} of limbs){
      const w=o.weights?.[i]||0
      holder.visible=w>.021
      if(!holder.visible){hand.position.set(0,0,0);continue}
      const p=V(d*(sun?.479:.604),-.137,.004)
      const q=finger(o,root,i,p.clone())
      const bend=o.scratch?.[i]||0
      const a=p.clone().lerp(q,.251),b=p.clone().lerp(q,.697)
      a.y-=.158*w
      b.y-=.064*w
      a.x+=d*(.077+.51*bend)
      b.x+=d*(.015+.42*bend)
      a.z+=bend*.145
      b.z+=bend*.236
      fore(p,a,b,q)
      hand.position.copy(q)
      palm.scale.setScalar(ease(w,.113,.797))
      palm.rotation.z=d*(.129+1.526*bend)
    }
  }
  return {root,head,height:sun?1.873:1.397,hands:limbs.map(l=>l.hand),pose}
}

// Under the hat the flyaway ends lie flat. Once the brim leaves, they
// lift in three layers and follow the breeze, including at the stream.
export function onTheRoad(h,body,wrap,limbs,hair){
  for(const child of h.children)if(['hair','nape','temple'].includes(child.name)){
    const a=child.geometry.attributes.position
    for(let i=0;i<a.count;i++){
      const t=ease(a.getY(i),.063,.39)
      a.setXYZ(i,a.getX(i)*(1-.205*t),a.getY(i)*(1-.206*t),a.getZ(i)*(1-.283*t))
    }
    a.needsUpdate=true
    child.geometry.computeVertexNormals()
  }
  const fringe=patch(h,0,0,.205,soft([[-.422,-.066],[-.433,.121],[-.328,.226],[-.126,.334],[.168,.313],[.342,.236],[.413,.104],[.395,-.051],[.269,.089],[.173,.149],[.217,.068],[.028,.107],[-.071,.179],[-.068,.073],[-.21,.121],[-.272,.075],[-.253,.151],[-.346,.026]],1),hair,(o,a,r,l)=>{
    for(let i=0;i<3;i++)l('#694432',.009,[-.306+.05*i,.113],[-.276+.064*i,.166],[-.146+.052*i,.227])
  })
  const ruffle=group(h,0,.047,0)
  wrap(ruffle,'lifted locks',hair,[[.033,.407,.213,.153,0,-.022],[.172,.421,.254,.174,0,-.029],[.313,.343,.204,.146,0,-.034],[.438,.21,.173,.117],[.461,.123,.076,.046]])
  patch(ruffle,0,0,.198,soft([[-.404,.015],[-.432,.157],[-.503,.124],[-.416,.294],[-.256,.354],[-.384,.368],[-.158,.469],[.015,.452],[.107,.564],[.105,.467],[.33,.557],[.278,.478],[.517,.412],[.352,.342],[.561,.207],[.429,.197],[.492,.047],[.284,.139],[.246,.044],[.11,.18],[-.105,.099],[-.288,.164]],1),hair)
  for(let i=0;i<5;i++){
    const m=patch(ruffle,-.312+.147*i,.14+.041*sin(i),.228+i*.006,soft([[.023,-.153],[-.077,.013],[-.068,.145],[.089,.264],[.061,.134],[.084,-.041]],1),i%2?hair:'#533221')
    m.rotation.z=-.548+.324*i
  }
  for(const {foot} of limbs)foot.getObjectByName('instep').visible=false
  const edge='#507438'
  wrap(body,'ribbed T shirt',edge,[[.57,.243,.167,.079],[.606,.245,.166,.078]])
  disk(body,0,1.114,.147,.118,.084,edge)
  disk(body,0,1.142,.159,.099,.07,'#ffca9e')
  h.userData.style=(t,o)=>{
    fringe.scale.x=1-.051*(o.brim||0)
    fringe.rotation.z=-.113*(o.brim||0)
    fringe.position.y=-.029*(o.brim||0)
    fringe.scale.y=1-.089*(o.brim||0)
    const freedom=o.bareHead??ease(o.hatAway||0,.013,.197)
    ruffle.visible=freedom>.02
    ruffle.scale.y=.548+.447*freedom
    ruffle.rotation.z=freedom*(-.083*(o.whip||0)+.03*sin(t*8.488))
    ruffle.children.forEach((g,i)=>{
      if(i>1)g.rotation.z=-.548+.324*(i-2)+.219*freedom*sin(8.326*t+i)*((o.whip||0)+.247)
    })
  }
}
