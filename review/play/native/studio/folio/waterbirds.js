import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales12b'
import {folds} from './tide.js?v=tales12b'
import {gaitAt} from '../../cast/rig.js'
import {tube,bentStrip,hinge,eyes,gait,align,finger} from './marionette.js?v=tales12b'

const coal='#302832',white='#fff5d9',yellow='#fab51c',toes='#ea7422'
function plumage(wing,d,tail,c,large){
  const length=large?.79:.476
  for(let i=0;i<5;i++){
    const p=group(wing,.014*(4-i)*d,0,-.073)
    const l=length*(.973+.143*cos(3.92*i))
    const span=.096+.051*(i/4)
    const shape=soft([[-.071,.061],[-.061,l*.526],[-.133,l*.849],[0,l],[span,l*.74],[.119,l*.231],[.077,.141]],1)
    const feather=patch(p,0,0,0,shape,i===0||i===4?shade(c,.936):c)
    feather.rotation.y=pi/2
    p.rotation.x=-1.643-.211*i
  }
  disk(wing,.087*d,-.083,-.229,.324,.213,c,(o,a,r,l)=>{
    for(let i=-1;i<=1;i++)l(shade(c,.785),.009,[.085*i-.063,-.027],[.091*i,-.079],[.083*i+.053,-.058])
  }).rotation.y=pi/2
}
function foldedBill(fold,h,long,nose){
  const jaw=group(h,0,-.049,.112)
  if(long){
    const top=group(h,0,-.026,.103)
    for(const [i,g] of [top,jaw].entries()){
      const n=group(g)
      n.rotation.x=pi/2
      const length=nose-.103
      fold(n,0,0,0,i?'#d27619':'#ffbd22',[[0,.083,.063],[.124,.103,.062],[.256,.072,.038],[length-.02,.009,.009],[length,.004,.004]])

    }
  }else{
    for(const [i,g] of [h,jaw].entries()){
      const m=group(g,0,i?-.052:-.021,i?.168:.273)
      fold(m,0,0,0,i?'#cf5717':toes,[[-.035,.137,.198],[.011,.161,.233],[.079,.091,.106]])
      if(!i)for(const d of sides)disk(m,d*.117,.048,.117,.017,.012,wood)
    }
  }
  return jaw
}
export function waterbird(H,spec){
  const {name,kind:k,size}=spec
  const crane=k==='crane',swan=k==='swan',goose=k==='goose'
  const tall=crane||swan||goose
  const c=spec.color==='ivory'?white:inks[spec.color]||white
  const outline=shade(c,.886),legColor=crane?coal:toes
  const root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  const fold=folds(H)
  fold(body,0,0,-.031,c,[[-.326,.16,.247],[-.207,.337,.538],[.023,.385,.607],[.249,.315,.453],[.31,.187,.292]])
  const wings=[],limbs=[],legs=[]
  for(const [i,d] of sides.entries()){
    const tip=group(body,d*.122,.063,-.384)
    for(let j=0;j<4;j++){
      const m=patch(tip,.053*j*d,0,0,leaf(.267,(tall?.638:.386)-j*.033),crane?coal:outline,null,pi/2)
      m.rotateZ(crane?-1.944-j*.179:-.534-j*.204)
    }
    const wing=group(body,.271*d,.169,.186)
    plumage(wing,d,crane,c,tall)
    if(spec.id==='hansel'){
      const outer=group(wing,.117*d,-.164,-.13)
      outer.rotation.y=d*pi/2
      for(let j=0;j<3;j++){
        const vane=disk(outer,d*(.122+j*.031),.082*j,.017*j,.262,.098,j%2?'#ddd4b9':'#e6e0cc')
        vane.rotation.z=d*(j-.9)*.164
      }
    }
    const hand=group(root)
    const reach=tube(fold,root,c,.137,.064)
    const fan=[]
    for(let j=1;j<=3;j++)fan.push(tube(fold,root,j===2?shade(c,.953):c,.106,.073))
    const foot=group(root)
    if(crane){
      for(let j=-1;j<=1;j++){
        const toe=group(foot)
        toe.rotation.y=.287*j
        const toeCard=patch(toe,0,0,0,soft([[-.031,-.11],[-.024,.253],[0,.354],[.029,.257],[.038,-.097]],1),coal)
        toeCard.rotation.x=pi/2
      }
      disk(foot,0,.028,.042,.047,.037,coal)
    }else{
      const shape=soft([[-.066,-.069],[-.161,.253],[-.091,.237],[0,.284],[.094,.237],[.15,.255],[.069,-.064]],1)
      patch(foot,0,.016,0,shape,legColor).rotation.x=pi/2
      disk(foot,0,.028,.077,.114,.045,legColor)
    }
    wings.push({wing,reach,tip,d,hand,fan})
    const r=crane?.041:.053
    legs.push({chain:hinge(fold,root,legColor,legColor,r*1.23,r,r*.871,-1,crane?.534:.197),foot,d})
    limbs.push({hand,foot,armError:0,legError:0})
  }
  const tint=crane?coal:c
  const neck=bentStrip(fold,root,tint,tall?23:10,u=>
    (crane?.095:tall?.122:.15)*(1+.477*(1-u)**6+.251*u**6))
  const r=crane?.241:.314
  fold(h,0,0,0,c,[[-r*.797,r*.533,r*.513],[-r*.461,r*.881,r*.841],[r*.182,r,r*1.041],[r*.837,r*.777,r*.71],[r*1.025,r*.434,r*.466]])
  if(crane){
    fold(h,0,.047,-.129,coal,[[-.193,.137,.107],[.051,.211,.173],[.181,.151,.119]])
    fold(h,0,.198,.068,red,[[-.033,.172,.137],[.029,.177,.137],[.065,.073,.071]])
  }else{
    for(let j=-1;j<=1;j++)patch(h,j*.051,.253,.032,leaf(.118,.179),c).rotation.z=-.553+.321*j
  }
  const blink=eyes(h,{x:r*.825,y:.067,z:r*.623,w:tall?.037:.048,yaw:.97,cheek:.057})
  const nose=crane?.893:.505
  const billSocket=group(h)
  const jaw=foldedBill(fold,billSocket,crane,nose)
  const point=V(0,-.032,nose)
  const tip=group(billSocket,...point.toArray())
  function pose(t,o){
    const footHeight=crane?1.016:.277
    const g=gait(o,footHeight,crane?.732:.299)
    const {yaw,walk,dip=0,fly,tilt,nod}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const dir=walk.dir-yaw
    const y=g.hip+(crane?.158:.239)-o.down+.018*cos(t*2.36+o.phase)-.093*dip
    body.position.set(0,y,.038)
    body.rotation.set(.074*g.env+.186*o.lean+.193*dip-.133*fly,.058*g.q,.117*g.q)
    for(const [i,{chain,foot,d}] of legs.entries()){
      const step=g.feet[i]
      const a=V(d*.116,y-.126,d*.099)
      const p=V(a.x+step.z*sin(dir),.014+step.y,a.z+step.z*cos(dir))
      p.y+=fly*(crane?.376:.208)
      p.z+=fly*d*.393
      if(o.swim){
        p.y+=.158*o.swim;p.z+=sin(t*5+d)*.167*o.swim
        foot.visible=false
      }else foot.visible=true
      chain.pose(a,p)
      foot.position.copy(p)
      foot.rotation.set(-step.pitch*pi/180+.68*fly,.142*d,0)
    }
    for(const [i,{wing,tip,hand,d,reach,fan}] of wings.entries()){
      const up=(o.flap||0)+fly
      const weight=o.weights?.[i]||0
      wing.rotation.set(-.164*g.q+.056*cos(t*3+d)-.919*up,-d*(.171+up*.883+weight*.192),d*(.147+.488*up))
      tip.rotation.x=.116*sin(t*2.869)+.12*g.q
      const a=V(d*.298,y+.119,.183)
      const q=finger(o,root,i,a.clone().add(V(.139*d,-.158,-.307)))
      reach.place(a,q)
      reach.m.visible=weight>.018
      for(const [j,m] of fan.entries()){
        const f=(j+1)*weight
        const low=q.clone().lerp(a,(.133+j*.098)*weight)
        m.place(a.clone().add(V(0,-f*.034,-f*.041)),low.add(V(.022*d,-.073*f,-.028*f)))
        m.m.visible=reach.m.visible
      }
      hand.position.copy(q)
    }
    const pitch=(crane?.349:.083)+nod+.23*o.sad+.057*g.q-.044*o.level
    h.position.set(.029*g.q,y+(crane?1.033:tall?.897:.438)-.167*o.lean-(tall?.399:.081)*o.sad+.049*g.q,.623+.217*o.lean+.088*g.env)
    if(!tall)h.position.z-=.132
    const face=-.258*sin(yaw)+.057*o.look+o.focus
    const flex=(crane?.497:0)*dip
    billSocket.rotation.x=flex
    h.rotation.set(mix(pitch,o.bill??1.241,dip)-flex,face*(1-dip),tilt+.04*g.q,'YXZ')
    align(o,h,point.clone().applyQuaternion(billSocket.quaternion),o.feed,dip)
    const spine=V(0,y+.088,.327)
    const end=h.position.clone().add(V(0,-.018,-.113).applyQuaternion(h.quaternion))
    const long=tall?.731:.229
    const drinking=crane&&o.bill===pi/2?dip:0
    const a=spine.clone().add(V(0,.517+.195*dip,tall?.424-.187*dip-.352*drinking:.216))
    const b=end.clone().add(V(0,mix(.028,tall?.445:.129,dip),-long*(1-.692*dip)+.39*drinking))
    neck(spine,a,b,end)
    blink(t,o)
    jaw.rotation.x=.018+(.286*o.level+(o.open?.133:0)+.191*o.surprise)*(1-dip)
  }
  return {root,head:h,pose,rig:{limbs},tip,body,wings,height:(crane?2.472:tall?1.758:1.276)*size}
}

