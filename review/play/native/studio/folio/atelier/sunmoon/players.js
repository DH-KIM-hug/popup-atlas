// Existing plays solve the blocking, stunts and hand targets. The visible
// puppets are separate cut-outs. Project each joint onto its own player's
// plane after the last prop callback, even on seeks from another chapter.
import {T,V,pi,sin,cos,ease,mix,has,shade,petal,soft,inks} from '../../paper.js?v=tales29'
import {handle} from '../rods/frame.js'
import {at,card,circle,curve,tile,ink,cream,pink,gold,skin,red} from '../rods/stock.js'
import {block,hold} from '../rods/acting.js'
import {face,palette,rosette} from '../rods/faces.js'
const sides=[-1,1]
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x))
const deep='#633421'
function span(g,a,b,len=1){
  g.position.x=a.x
  g.position.y=a.y
  g.rotation.z=Math.atan2(b.x-a.x,a.y-b.y)
  g.scale.y=Math.max(.015,Math.hypot(a.x-b.x,a.y-b.y)/len)
}
function fastener(p,x,y,z,w=.042){
  circle(p,x,y,z,w,w,'#e9a849',.016,o=>o(cream,-.009,.01,w*.37,w*.34))
}
function sleeve(p,col,palm,sign,animal){
  const arm=at(p,0,0,.083),hand=at(p,0,0,.136)
  const w=animal?.122:.108
  tile(arm,0,-.31,0,2*w,.78,col,0,3,(o,l,r,line)=>{
    if(!animal)line(cream,.024,[-w,-.533],[w,-.533])
    o(gold,0,-.012,.04)
    o(cream,-.009,0,.014)
  })
  circle(hand,0,0,0,.104,.114,palm,.023,(o,l,r,line)=>{
    if(animal)for(const a of [-.031,.028])line(shade(palm,.51),.012,[a,-.104],[a+.003,-.064])
    else o('#ffefb899',-.017,-.03,.042,.016)
  })
  return (a,b,front)=>{
    arm.position.z=front?.113:-.084
    hand.position.z=front?.157:-.04
    span(arm,a,b,.681)
    hand.position.set(b.x,b.y,hand.position.z)
  }
}
function standing(p,v){
  const {k,name,id,coat,fur,person,girl,hood,local,elder,locks}=v
  const animal=!person,apron=k==='apron'||name==='mom'&&k==='pig'
  const skirt=girl||apron,tailor=k==='hanbok',royal=has(k,'king royal prince soldier')
  const shirt=k==='coat'?'#d1bb81':k==='cookie'?fur:animal&&!has(k,'goat pig beast ant hopper')?fur:coat
  const skirtInk=tailor?(name==='kong'?'#d44833':name==='pat'?'#436747':inks.navy):name==='snow'?'#f3cd58':shirt
  const body=at(p),clothes=at(body,0,0,-.03)
  if(hood||k==='king'||k==='prince'||k==='witch'){
    card(clothes,soft([[-.273,1.326],[-.62,.27],[0,.16],[.609,.213],[.299,1.32]]),hood?'#a11d24':shade(coat,.73),0,0,-.132)
  }
  if(k==='fairy')for(const d of sides)circle(clothes,d*.422,1.006,-.076,.216,.413,'#d5f2ed').rotation.z=-d*.636
  const feet=sides.map(d=>{
    const leg=at(body,0,0,-.071)
    tile(leg,0,-.239,0,.197,.581,animal?shade(fur,.903):skirt?cream:local?'#76604e':'#455575')
    const boot=circle(body,d*.182,.078,-.039,.141,.089,animal?shade(fur,.715):hood?red:deep,.034,(o,l,r,line)=>line('#ffdfa58c',.018,[-.112,-.034],[.118,-.034]))
    return (point,o)=>{
      leg.visible=boot.visible=!o.hideFeet&&k!=='mer'
      if(name==='gown'&&d===-1&&o.lost)boot.visible=false
      span(leg,V(d*.172,.532,0),point,.495)
      boot.position.set(point.x,point.y,-.039)
    }
  })
  const w=skirt?.534:.386,edge=skirt?.218:.39
  const hem=curve([0,1.37],[-.252,1.37,-.37,1.14,-.376,.881],[-.395,.63,-w,edge+.166,-w,edge+.041],[-.277,edge-.068,.292,edge-.068,w,edge+.041],[w,edge+.16,.374,.661,.374,.899],[.372,1.145,.277,1.37,0,1.37])
  const tunic=card(clothes,hem,skirtInk,0,0,0,(o,l,r,line)=>{
    line('#fff2b89e',.022,[-w,edge+.132],[0,edge+.067],[w,edge+.132])
    if(skirt)for(let j=-3;j<=3;j++)o('#fff4c6',j*.119,edge+.163+.043*Math.abs(j/3),.018)
    if(royal)r(gold,-.014,.365,.028,.79)
    if(id==='kkultteok')for(let j=-2;j<=2;j++)for(let i=0;i<3;i++)o(['#ec9931','#3b8b84','#ef635e'][i],j*.133+(i%2)*.035,.63+i*.195,.038)
  })
  const cape=at(clothes,0,0,.094)
  const fin=at(clothes,0,.61,0)
  if(k==='mer'){
    tunic.visible=false
    circle(clothes,0,.952,.032,.33,.396,coat)
    tile(clothes,0,.836,.066,.626,.078,gold)
    card(fin,curve([-.314,.214],[-.466,-.318,-.201,-.689,.305,-.716],[.087,-.501,.407,-.303,.311,.214]),coat,0,0,0,(o,l,r,line)=>{
      for(let i=-2;i<3;i++)for(let j=0;j<5;j++){
        const x=.138*i+(j%2)*.071,y=.124-j*.146
        line('#ffebbd97',.021,[x-.061,y],[x,y-.05],[x+.061,y])
      }
    })
    for(const d of sides)circle(fin,.408,-.728+d*.134,.021,.254,.114,coat).rotation.z=.611*d
  }else if(k==='tiger'){
    card(cape,hem,'#584757')
    tile(cape,0,1.003,.037,.731,.466,'#ee827e')
    for(const d of sides)tile(cape,d*.112,1.032,.069,.071,.443,cream,-.605*d)
    tile(cape,.063,.718,.102,.072,.352,red,.175)
    rosette(cape,.071,.857,.129,.091)
  }else if(tailor){
    tile(clothes,0,1.033,.034,.746,.532,shirt)
    tile(clothes,.076,1.082,.071,.059,.478,cream,-.689)
    tile(clothes,-.057,1.021,.074,.059,.526,cream,.642)
    tile(clothes,.071,.708,.083,.083,.337,red,.192)
    rosette(clothes,.056,.883,.091,.082,red)
  }else if(apron){
    card(clothes,soft([[-.199,1.164],[-.345,.419],[0,.348],[.345,.419],[.211,1.164]]),cream,0,0,.038,(o,l,r,line)=>{
      line('#d69358',.019,[-.175,.733],[-.168,.586],[0,.54],[.17,.599],[.179,.733])
    })
  }else if(k==='cookie'){
    for(let j=0;j<3;j++)circle(clothes,0,.591+j*.211,.032,.078,.081,j===1?'#417a53':red)
    for(let j=0;j<5;j++)circle(clothes,.122*(j-2),.447+.02*(j%2),.029,.057,.03,cream)
  }else if(k==='bear'&&id==='witch_candy'){
    for(let j=-2;j<=2;j++)circle(clothes,j*.172,.709,.059-.015*Math.abs(j),.189,.394-.037*Math.abs(j),j%2?'#ee7b27':'#e26926')
  }else if(animal&&!has(k,'goat pig beast cookie')){
    circle(clothes,0,.754,.033,.254,.314,k==='tiger'?cream:'#ffdca4')
  }else for(let j=0;j<3;j++)fastener(clothes,0,.592+.147*j,.035,k==='cookie'?.068:.034)
  if(k==='pig'&&id==='three_pigs'&&name!=='mom'){
    for(const d of sides)tile(clothes,d*.178,1.049,.044,.078,.447,cream,d*.14)
    tile(clothes,0,.751,.077,.422,.351,shirt)
    for(const d of sides)fastener(clothes,.156*d,.864,.109)
  }
  if(k==='goat'||hood||k==='rabbit'||k==='bear'||k==='tiger'){
    const col=hood?red:k==='rabbit'?'#cc3c38':k==='bear'?'#83a455':coat
    tile(clothes,0,1.161,.084,.753,.193,col,-.051)
    tile(clothes,.282,.974,.074,.15,.39,col,.34)
    if(k==='goat')fastener(clothes,0,.987,.125,.082)
  }
  const arms=sides.map(d=>sleeve(body,k==='pig'&&name!=='mom'?fur:shirt,fur,d,animal))
  const tail=at(p,0,0,-.077)
  if(id==='turnip'&&has(k,'dog cat')){
    tile(tail,0,-.49,0,.156,1.091,k==='dog'?'#d48f54':fur,0,3,(o,l,r)=>{
      if(k==='cat')for(let i=0;i<4;i++)r('#845129',-.081,-.209-i*.184,.163,.07)
    })
  }
  const head=face(p,v)
  return (o,t,dir,point,headAt,onPlane)=>{
    cape.visible=!!o.disguise
    fin.rotation.z=.18*sin(t*3+o.phase)*(.6+(o.stroke??0)*.33)
    if(tail.children.length&&o.obj.tailEnd){
      const tip=point(o.obj.tailEnd)
      span(tail,V(.113,.571),tip)
      tail.visible=!!o.tug||Math.abs(tip.x)>.39
    }
    const dist=Math.hypot(headAt.x,headAt.y)
    const angle=Math.atan2(-headAt.x,headAt.y)
    const h=clamp(dist/1.57,.52,1.14)
    body.rotation.z=angle
    clothes.scale.y=h
    const upright=q=>V(q.x*cos(angle)+q.y*sin(angle),-q.x*sin(angle)+q.y*cos(angle),q.z)
    body.visible=!o.portrait
    for(const [i,d] of sides.entries()){
      const limb=o.obj.rig?.limbs?.[i]
      const precise=o.seat||o.climb||o.ride||o.leap||o.extendedLegs||o.offerSole||o.sleep>.2
      const foot=limb?.leg?.end&&precise?upright(point(limb.leg.end)):V(d*.167,.077)
      feet[i](foot,o)
      const shoulder=V(d*.303,1.069*h)
      const hand=limb?.hand?upright(point(limb.hand)):V(d*.423,.672*h)
      const reaches=o.hands?.[i]||o.weights?.[i]||o.worldHands?.[i]||o.pull||o.reach||o.ride||o.climb
      if(!reaches&&Math.abs(hand.x)<.348&&hand.y<1.06*h)hand.x=d*.39
      hold(v,o,t,d,hand)
      const pin=o.rope?.pins[i]
      if(pin)hand.lerp(upright(onPlane(pin.point.clone(),.157)),pin.weight)
      arms[i](shoulder,hand,pin||o.holdChildren||o.cuddle||!reaches||hand.z>-.16||d*dir<.6)
    }
    head.p.position.set(headAt.x,headAt.y,.121)
    head.p.rotation.z=angle*.77+o.tilt*.53+o.nod*.27+o.rodSwing*.053
    head.act(o,t,dir)
  }
}
function beast(p,v){
  const {k,id,name,fur,bird,coat}=v
  const frog=k==='frog',shell=k==='turtle',long=has(k,'donkey unicorn horse deer fawn cow ox'),small=has(k,'mouse cat dog puppy sheep squirrel')
  const large=has(k,'lion tiger wolf boar')
  const width=long?.922:large?.827:bird?.474:frog?.414:shell?.821:.626
  const ry=long?.467:large?.438:bird?.354:frog?.327:shell?.447:.365
  const y=long?.942:large?.808:bird?.491:frog?.401:shell?.482:.562
  const head=face(p,v),body=at(p),h=bird?.777:frog?1:long?.953:large?1.02:small?.908:.881
  const tail=at(body,0,0,-.094)
  if(!frog&&!shell){
    if(k==='mouse'){
      card(tail,curve([0,0],[-.501,-.57,-.707,-.404,-.641,-.268],[-.582,-.153,-.377,-.318,-.56,-.405],[-.343,-.406,-.115,-.281,.068,.014]),pink)
    }else if(bird){
      for(let i=0;i<3;i++)circle(tail,-.144,.056+.095*i,0,.291,.091,k==='rooster'?['#3d6852','#235254',ink][i]:shade(fur,.911)).rotation.z=-.16-i*.21
    }else{
      const plume=has(k,'fox wolf squirrel dog'),col=k==='unicorn'?'#dd648d':long?deep:fur
      const q=circle(tail,-.119,0,0,plume?.193:.088,k==='squirrel'?.581:.366,col,.027,(o,l,r,line)=>{
        o(k==='fox'?cream:shade(col,.624),0,.311,.146,.136)
      })
      q.rotation.z=long?-.21:.612
    }
  }
  const feet=Array.from({length:bird||frog?2:4},(_,i)=>{
    const left=i%2===0
    const a=at(p,0,0,left?-.143:.016)
    const hoof=bird?'#da862d':long||shell?deep:shade(fur,.773)
    tile(a,0,-.315,0,bird?.079:frog?.182:.19,.746,bird?hoof:shade(fur,left?.72:.969))
    const shoe=circle(p,0,0,left?-.105:.047,bird?.123:frog?.163:.106,.078,hoof)
    return (u,b,bed)=>{
      a.visible=shoe.visible=!bed
      span(a,u,b,.647)
      shoe.position.x=b.x
      shoe.position.y=b.y
    }
  })
  const n=at(p,0,0,-.06)
  tile(n,0,-.347,0,bird?.225:.443,1.02,fur)
  const trunk=at(body)
  circle(trunk,0,0,0,width,ry,shell?'#75934e':fur,.04,(o,l,r,line)=>{
    if(k==='tiger'||k==='cat')for(let i=-2;i<3;i++)o(shade(fur,.216),i*.194,ry*.81,.048,.152,.15*i)
    if(has(k,'deer fawn fox dog'))for(const [x,y] of [[-.22,.19],[-.07,.116],[-.36,.14],[-.278,.01]])o(cream,x,y,.037)
    if(shell)for(let i=-1;i<=1;i++)l(i?'#43613c':'#435c2a',petal(6,i*.385,.028,.193,.231,.09))
    if(k==='frog'||k==='mouse')o(cream,0,-.066,width*.659,ry*.838)
    if(k==='lion')o('#ffe5a6',0,-.27,.61,.155)
  })
  if(k==='sheep')card(trunk,petal(11,0,0,width*1.19,ry*1.29,.092),cream,0,0,.041)
  if(shell)tile(trunk,0,-.208,.068,1.495,.139,'#e6be59')
  const wing=at(trunk,0,0,.077)
  if(bird)card(wing,curve([.179,.068],[.285,-.299,-.276,-.207,-.438,.071],[-.13,.071,.092,.274,.179,.068]),k==='rooster'?'#426758':shade(fur,.782))
  const scarf=at(p,0,0,.064)
  if(k==='dog'||k==='cat'||k==='donkey'||k==='wolf'){
    const c=id==='kkultteok'?'#2678bc':k==='donkey'?'#458778':'#c23c2e'
    tile(scarf,0,0,0,.52,.12,c)
    tile(scarf,-.12,-.107,-.033,.12,.301,c,-.42)
    fastener(scarf,0,-.058,.028,.057)
  }
  const nightshirt=at(p,0,0,.121)
  if(id==='red_hood'&&k==='wolf'){
    tile(nightshirt,0,-.523,0,1.197,1.242,'#be89c4',0,3,(o,l,r)=>{
      for(let i=0;i<10;i++)for(let j=0;j<8;j++)o(cream,i*.142-.633,-j*.147,.019)
    })
    tile(nightshirt,0,-.176,.039,.817,.212,cream)
    rosette(nightshirt,.046,-.371,.066,.128)
  }
  return (o,t,dir,point,a)=>{
    const obj=o.obj
    nightshirt.visible=(o.disguise??0)>.22
    const bed=nightshirt.visible&&o.bed>.48
    body.visible=n.visible=scarf.visible=!bed
    if(nightshirt.visible){
      nightshirt.position.set(a.x,a.y,.113)
      nightshirt.rotation.z=o.roll
    }
    let m=obj.body?point(obj.body):V(0,y)
    if(m.y<.16&&a.y>.44)m.y=y
    if(!obj.body&&a.y<y*.911)m.y=Math.max(.31,a.y*.77)
    const turn=clamp(Math.abs(a.x-m.x)/(width*.92))
    const sign=Math.sign(a.x-m.x)||Math.sign(dir)||1
    const broad=(bird?.84:.671)+(bird?.16:.329)*turn
    body.position.set(m.x,m.y,-.01)
    const swell=frog?1+1.227*(o.puff||0):1
    body.scale.set(sign*broad*swell,swell,1)
    if(frog&&o.puff){
      m.y+=.128*o.puff
      body.position.y=m.y
      a.y+=.184*o.puff
    }
    body.rotation.z=.068*o.rodSwing+.12*o.lean
    tail.position.set(-width*.878,ry*.31,-.09)
    tail.rotation.z=.1*sin(t*3+o.phase)+.19*o.rodSwing
    wing.rotation.z=bird?-.3+(.432+sin(t*13)*.661)*o.fly:0
    span(n,a,m,.71)
    scarf.position.set(mix(m.x,a.x,.674),mix(m.y,a.y,.64),.068)
    scarf.rotation.z=.33*sign
    for(let i=0;i<feet.length;i++){
      const side=i%2?1:-1
      const u=bird||frog?side*.55*swell:(i<2?-.617:.617)+side*.137
      const start=V(m.x+width*u*broad,m.y-.037)
      const leg=obj.legs?.[i]
      const contact=leg?.paw??leg?.foot??obj.feet?.[i]??obj.rig?.limbs?.[i]?.hand
      const q=contact?.getWorldPosition&&!bird&&!frog?point(contact):V(start.x+side*.038,.068)
      if(q.y>start.y||Math.abs(q.x-start.x)>.594||o.walkLift)q.set(start.x+side*.027,.069,0)
      if(bird&&o.fly>.2)q.y+=.204*o.fly
      feet[i](start,q,bed)
    }
    head.p.position.set(a.x,a.y,.132)
    head.p.scale.setScalar(h)
    head.p.rotation.z=.476*o.tilt+.255*o.nod+o.rodSwing*.057
    head.act(o,t,dir)
  }
}

// Take the slack out of a continuous walk without changing either endpoint.
// Lower the stick first, lift the entire cutout, then let it settle. A reach,
// a climb or an animal already supporting a passenger keeps its contact pins.
function stroke(o,k){
  o.rodSwing=0
  const w=o.walk
  if(!w||w.total<.18||w.d<=0||w.d>=w.total||o.fly||o.ride||o.climb||o.swim||o.pull||o.seat||o.sleep||k==='car')return
  const size=o.size*(o.scale||1)
  const n=clamp(Math.round(w.total/Math.max(.27,.67*size)),1,38)
  const u=w.d*n/w.total,f=u-Math.floor(u),p=ease(f,.105,.867)
  const delta=(p-f)*w.total/n
  const lift=4*p*(1-p)
  o.x+=delta*sin(w.dir)
  o.z+=delta*cos(w.dir)
  o.y+=size*lift*(k==='rabbit'?.209:.128)
  o.rodSwing=(Math.floor(u)%2?1:-1)*lift
  o.tilt+=.069*o.rodSwing
  o.walkLift=true
  o.walk={d:0,total:0,dir:w.dir}
}
function shape(v){
  const {k,id,name}=v
  if(id==='sunmoon'&&k==='tiger'||id==='byeoljubu'&&k==='squirrel'||id==='cinderella'&&has(name,'driver mouse'))return standing
  if(v.person||has(k,'beast ant hopper cookie')||id==='witch_candy'||id==='three_pigs'||id==='wolf_goats')return standing
  if(id==='rabbit'&&k!=='turtle'&&!v.bird||id==='turnip'||has(k,'rabbit bear'))return standing
  if(v.bird||has(k,'lion mouse tiger donkey cat dog puppy turtle deer fawn horse sheep unicorn boar pig ox cow fox frog squirrel wolf'))return beast
  return null
}
export function ensemble(H,id,print=null){
  const players=new Map(),camera=H.camera
  function dress(obj,spec){
    if(players.has(obj))return
    const v=palette(spec),cut=shape(v),pose=obj.pose
    const g=at(H.scene)
    g.name='rod '+spec.name
    g.visible=false
    const trial=print?.(g,v,H.paper)
    const original=trial?at(g):g
    const draw=cut?.(original,v)
    const upper=handle(g,.086,1.51,0,.79,-.183,{card})
    const info={g,draw,v,upper,cut,trial,original}
    players.set(obj,info)
    obj.pose=function(t,o){
      if(o.rodSwing===undefined){
        block(H,spec,t,o)
        stroke(o,spec.kind)
      }
      return pose.call(this,t,o)
    }
  }
  const sticks=[]
  function set(cast,t){
    for(const {g} of players.values())g.visible=false
    sticks.length=0
    let max=0
    for(const o of cast){
      const obj=o.obj,root=obj.root
      if(!root.visible)continue
      const info=players.get(obj)
      if(!info)continue
      const {g,draw,v,upper,cut,trial,original}=info
      const anchor=root.getWorldPosition(V())
      const s=Math.abs(root.getWorldScale(V()).x)
      if(!Number.isFinite(s)||s<.005)continue
      const base=camera.worldToLocal(anchor.clone())
      if(base.z>-.2)continue
      const onPlane=(q,layer=0)=>{
        const b=camera.worldToLocal(q)
        const z=base.z+layer*s
        return V((b.x*z/b.z-base.x)/s,(b.y*z/b.z-base.y)/s,(b.z-base.z)/s)
      }
      const point=node=>onPlane(node.getWorldPosition(V()))
      const head=point(obj.head)
      const dir=clamp(onPlane(root.localToWorld(V(0,0,1))).x*.91+.31*o.look,-1,1)
      g.visible=true
      g.position.copy(anchor)
      g.quaternion.copy(camera.quaternion)
      g.scale.setScalar(s)
      let socket
      if(draw){
        root.visible=false
        if(trial){
          trial.group.visible=!!o.rope
          original.visible=!o.rope
        }
        if(trial&&o.rope)socket=trial.pose(o,t,dir,onPlane)
        else draw(o,t,dir,point,head,onPlane)
      }
      const size=s/(-base.z*Math.tan(camera.fov*pi/360)*2)
      const ground=anchor.clone().project(camera)
      const eligible=ground.x> -1.05&&ground.x<1.05&&ground.y> -1.09&&ground.y<.56
      const high=o.y>.92&&ground.y>-.18||id==='bremen'&&o.y>.72
      const hidden=o.holdChildren&&v.name!=='father'||o.bed||o.hideFeet||o.ride||o.seat>.5||
        id==='three_pigs'&&v.k==='pig'&&o.y>.2||id==='red_hood'&&v.k==='wolf'&&o.disguise||
        id==='bremen'&&v.name==='miller'&&t>26
      upper.visible=o.rope?!o.rope.behind&&eligible&&size>.048:
        !!(eligible&&!high&&!hidden&&!o.portrait&&!o.swim&&o.y>-.31&&size>.048)
      upper.position.y=socket?.y??(cut===standing?.79:Math.min(.888,Math.max(.365,head.y*.78)))
      upper.position.x=socket?.x??(cut===standing?head.x*.302:0)
      const angle=.023*sin(1.71*t+o.phase)+.085*o.rodSwing
      upper.rotation.z=angle
      if(upper.visible){
        // Start at the hem. The pit is drawn in front of the stage floor.
        const join=socket?(o.rope.card.grip?-.775:-.704):.106-upper.position.y
        const rod=upper.localToWorld(V(0,join,0)).project(camera)
        const scale=camera.view?.enabled?16/camera.view.width:1
        sticks.push({x:rod.x,y:rod.y,w:size*.086*scale,angle})
      }
      if(eligible)max=Math.max(max,size*(head.y+.54))
    }
    return max
  }
  return {dress,set,players,sticks}
}
