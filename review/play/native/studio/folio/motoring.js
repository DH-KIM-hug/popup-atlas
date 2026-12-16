import {T,V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales29'

import {boy} from './ihyeon.js?v=tales29'
import {paperBody} from '../../cast/paper-body.js?v=folio4'

// The playroom and the land beyond the arch use the same toys. Each
// axle, door, reel and boom has a pin in its own model coordinates.
const cream='#fff6d5',blue='#202e61',tangerine='#ff8926',milk='#fffbed',cherry='#e72f1a',ruby='#a91c20',brown='#793522',coal='#33272b'
const sizes={
  red:[1.82,1.029,.225,cherry,ruby],
  police:[2.13,1.101,.225,milk,blue],
  fire:[2.67,1.278,.248,'#ce3526',ruby],
  amb:[2.31,1.353,.246,milk,'#aa2121'],
  tow:[2.21,1.016,.247,tangerine,brown]
}
const edged=(g,x,y,z,w,h,c)=>patch(g,x,y,z,soft(rect(w,h,0,-h*.5),2),c)
export function wheel(g,x,y,z,r,c=blue,hub='#ffde86'){
  const a=group(g,x,y,z)
  patch(a,0,0,0,oval(0,0,r,r,32),c,(o,a,rr,l)=>{
    for(let i=0;i<15;i++){
      const u=2*pi*i/15
      l('#ffffff37',.016,[.842*r*cos(u),.842*r*sin(u)],[.948*r*cos(u+.071),.948*r*sin(u+.071)])
    }
    o('#120e26',0,0,.604*r)
    o('#ffffff58',r*.716,0,r*.077)
  },0,204)
  disk(a,0,0,.025,.468*r,.468*r,hub,(o)=>{
    o(ivory,-.066*r,.078*r,.315*r)
    o('#d89646',.031*r,.016*r,.146*r)
  })
  return a
}
export function foldedEdge(g,pts,c,w){
  // One uninterrupted strip wraps the side. Register the print across
  // its folds so the edges of adjacent boards never score the roof.
  const pos=[],uv=[],tri=[],steps=[]
  let len=0
  for(let i=0;i<=pts.length;i++){
    const [x,y]=pts[i%pts.length]
    if(i)len+=Math.hypot(x-pts[i-1][0],y-pts[i-1][1])
    steps.push(len)
    pos.push(x,y,-w,x,y,w)
    const a=2*i
    if(i)tri.push(a-2,a,a-1,a,a+1,a-1)
  }
  for(const u of steps)uv.push(-.916*w,.023+.976*u,.916*w,.023+.976*u)
  const strip=board(g,0,0,0,w*2,len,c)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(tri);geo.computeVertexNormals()
  geo.addGroup(0,tri.length,0)
  strip.material[0].side=T.DoubleSide
  strip.geometry.dispose();strip.geometry=geo
}
export function vehicle(scene,id){
  const [length,h,r,c,edge]=sizes[id],b=length*.5,w=.352
  const cop=id==='police',fire=id==='fire',amb=id==='amb',tow=id==='tow',truck=tow||fire
  const rear=-b+.365,front=b-.389
  const root=group(scene),pivot=group(root,rear,r,0),bed=group(pivot,-rear,-r,0),body=group(bed)
  root.name=id
  const glass=amb?.787:fire?.747:tow?.552:cop?.625:.574
  const pillar=truck?b-.876:amb?b-.796:cop?.088:.027
  const roof=b-(truck?.38:amb?.369:cop?.438:.456)
  const top=truck?(fire?.855:.55):h
  const pts=soft([[-b,.221],[b,.221],[b,.413],[b-.061,glass-.062],[b-.206,glass-.009],
    [roof,.976*h],[roof-.152,h],[pillar,h],
    ...(truck?[[pillar,h],[pillar,top],[pillar-.112,top],[-b,top],[-b,top-.086]]:amb?
    [[pillar-.189,h],[-b,h],[-b,h-.133]]:cop?
    [[-b+.53,h-.004],[-b+.323,h-.083],[-b+.179,glass],[-b,glass-.038]]:
    [[-b+.617,h],[-b+.339,h-.074],[-b+.184,h-.19],[-b+.028,glass],[-b,.44]])],1)
  foldedEdge(body,pts,c,w)
  const tyres=[],windows=[],lamps=[],lightBars=[]
  const axleHole=group(body,b+.032,.323,.284)
  const head=group(body,pillar+.23,(glass+h)/2,w+.044)
  const door=group(body,.306,.214,w+.049)
  const passenger=group(body,-b+.383,.887,w+.024)
  const flash=group(body)
  for(const d of sides){
    const panel=group(body,0,0,w*d)
    panel.scale.z=d
    patch(panel,0,0,0,pts,c,(o,a,rr,l)=>{
      rr(edge,-b,.212,length,.058)
      if(cop)rr(blue,-b,.298,length,.148)
      if(fire){
        rr(ivory,-b,.388,length,.065)
        for(let i=0;i<3;i++){
          const x=-b+.593+i*.363
          rr(ruby,x,.473,.352,.306)
          rr('#d13a25',x+.016,.486,.316,.284)
          o(ivory,x+(i%2?.074:.264),.545,.034)
        }
        rr('#fba16d',-b+.086,.79,length-.971,.014)
      }
      if(amb){
        rr('#f0c496',-b+.049,.684,.639,.499)
        rr('#72a3c4',-b+.063,.696,.61,.48)
        rr('#de3823',-.376,.836,.423,.147);rr('#de3823',-.235,.693,.147,.427)
      }
      for(const x of [rear,front])o(blue,x,r,1.094*r,1.053*r)
      if(!amb&&!truck)a('#fff1cf',soft([[-b+.188,glass-.018],[pillar-.042,glass-.018],[pillar-.042,h-.092],
        [-b+.47,h-.099],[-b+.292,h-.157]],1))
      if(id==='red')l('#ff915e',.017,[-b+.341,h-.124],[-b+.18,h-.252],[-b+.094,glass])
      l(shade(c,.754),.014,[pillar-.018,glass],[pillar-.018,.451])
    },0,204)
    const window=soft([[pillar+.031,glass-.032],[b-.265,glass-.032],[roof-.027,h-.09],[pillar+.031,h-.09]],1)
    patch(panel,0,0,.018,window,ivory)
    for(const x of [rear,front]){
      const a=wheel(bed,x,r,d*(w+.079),r)
      const tread=group(a,0,0,-.046)
      foldedEdge(tread,oval(0,0,r*.985,r*.985,20),blue,.044)
      if(d<0)a.scale.z=-1
      disk(panel,x,r,.031,r*.83,r*.827,blue)
      a.userData.front=x===front
      tyres.push(a)
    }
    const sight=group(panel,pillar+.23,(h+glass)/2-.067,.047)
    for(const sign of sides){
      const base=group(sight,sign*.084,0,0)
      const dot=disk(base,0,0,0,.047,.056,'#271d20',o=>o(cream,-.012,.017,.009))
      const star=patch(base,0,0,.006,soft([[0,.103],[.023,.031],[.087,0],[.024,-.022],[0,-.105],[-.023,-.023],[-.087,.001],[-.023,.024]],1),coal)
      const lid=patch(base,0,0,.007,soft([[-.064,.014],[0,-.013],[.064,.014],[.039,-.033],[0,-.046],[-.047,-.023]],1),coal)
      windows.push({sight,base,dot,star,lid,sign})
    }
    for(const s of sides)edged(panel,s*(b-.036),.269,.047,.187,.151,edge)
    const light=group(panel,b-.043,glass-.129,.035)
    disk(light,0,0,0,.077,.101,'#d6a958')
    lamps.push(disk(light,0,0,.021,.063,.089,'#fff0b2'))
    if(fire)disk(panel,-b+.296,.633,.029,.207,.211,'#adb5b0',o=>{
      for(let j=5;j;j--)o(j%2?'#607282':'#dadcca',0,0,j*.033)
      o(cream,0,0,.037)
    })
  }
  const sweat=patch(body,pillar-.101,(glass+h)*.5+.074,w+.047,
    soft([[-.054,0],[0,.147],[.06,0],[.046,-.057],[-.023,-.068]],1),sky,
    o=>o(milk,-.011,-.026,.013))
  block(body,b,.208,0,.074,.117,.746,edge)
  const dx=b-.206-roof
  const wind=board(body,b-.207,glass,0,.594,Math.hypot(dx,.976*h-glass)*.805,ivory)
  wind.rotation.order='YXZ';wind.rotation.y=pi/2;wind.rotation.x=-Math.atan2(dx,.976*h-glass)
  const faceGlass=group(wind,0,.489*Math.hypot(dx,.976*h-glass),.035)
  const closed=[]
  for(const s of sides){
    const eye=group(faceGlass,.115*s,-.006,0)
    const dot=disk(eye,0,0,0,.037,.044,ink)
    const lid=patch(eye,0,0,.01,soft([[-.069,.019],[0,-.006],[.066,.023],[.042,-.043],[-.009,-.038],[-.054,-.036]],1),ink)
    closed.push({eye,dot,lid})
    const front=group(body,b+.015,glass-.139,s*.229)
    front.rotation.y=pi/2
    disk(front,0,0,0,.082,.083,'#e3aa52')
    lamps.push(disk(front,0,0,.018,.064,.067,'#ffeaa1',o=>o(milk,-.024,.024,.019)))
  }
  if(id!=='red'){
    const x=truck?pillar+.227:amb?.586:.149
    const base=group(body,x,h-.023,0)
    block(base,0,0,0,cop?.495:.291,.048,.337,tow?brown:edge)
    for(const d of cop?sides:[0]){
      const xx=d*.119,cc=d>0?blue:tow?'#f7ad1b':'#ed392c'
      const bulb=edged(base,xx,.103,.063,.201,.144,cc)
      edged(base,xx,.119,.081,.129,.045,'#ffdfa1')
      lightBars.push(bulb)
      for(let i=0;i<4;i++){
        const a=i*.829+.323
        trim(flash,x+xx+.269*cos(a),h+.109+.237*sin(a),.052+i*.002,.03,.142,d>0?sky:gold,a-pi/2)
      }
    }
  }
  if(amb){
    block(body,-b+.361,.7,w+.017,.622,.045,.069,ivory)
    board(body,-.023,.236,w+.019,.662,.441,'#3a3347')
    board(door,-.331,.011,0,.673,.482,milk,(o,a,rr)=>{
      rr('#f0dfc7',-.19,.314,.376,.032)
      o(blue,-.256,.296,.036)
    })
  }
  const nozzle=group(body,b-.32,.579,w+.135)
  if(fire){
    const ladder=group(body,-.525,.996,0)
    ladder.rotation.z=.064
    for(const s of sides){
      for(const y of [0,.199])trim(ladder,0,y,s*.173,1.662,.054,cream)
      for(let j=-4;j<=4;j++)trim(ladder,j*.189,.101,s*.173,.041,.201,cream)
      for(const x of [-.518,.56])trim(ladder,x,-.104,s*.173,.074,.184,blue)
    }
    patch(body,-b+.289,.553,w+.072,soft([[-.068,.011],[.161,-.134],[.56,-.207],[.98,-.198],[1.676,-.112],[2.081,-.016],[2.122,.065],
      [2.087,.103],[1.784,.023],[.988,-.071],[.519,-.084],[.147,-.03],[.059,.107]],2),'#758899')
    trim(nozzle,.094,0,0,.248,.111,ivory)
    trim(nozzle,.21,0,0,.034,.136,'#b48d5a')
  }
  const spout=group(nozzle,.227,0,.016)
  const boom=group(body,-.002,.501,0)
  const spindle=group(boom,-1.113,0,.189)
  if(tow){
    for(const d of sides){
      edged(boom,-.556,0,d*.113,1.336,.194,brown)
      for(const x of [0,-1.113])disk(boom,x,0,d*.141,.068,.068,'#70302c',o=>o('#bb6950',-.008,.013,.04))
    }
    for(const p of [-1.113,0])block(boom,p,-.044,0,.109,.094,.22,brown)
  }
  function pose(t,o){
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.slope||0,'YXZ')
    pivot.rotation.z=o.lift||0
    body.rotation.z=(o.nod||0)*.157+.031*o.level+(o.pitch||0)
    body.position.y=(o.spring||0)+.018*o.level
    const blink=Math.max(o.shut,Math.max(0,1-Math.abs((t+o.phase)%3.803-.123)/.081))
    for(const a of tyres){
      const run=a.userData.front?(o.frontArc??o.drive):o.drive
      a.rotation.z=-(run||0)/(r*root.scale.x)
    }
    for(const {sight,base,dot,star,lid,sign} of windows){
      sight.visible=!o.park
      base.position.x=.078*sign+.017*o.look;base.position.y=-.092*(o.nod||0)
      dot.scale.y=1-.926*blink
      star.visible=o.joy>.57;lid.visible=!star.visible&&o.sad>.44;dot.visible=!star.visible&&!lid.visible
    }
    sweat.visible=o.sad>.567
    sweat.position.y=.871-.143*((t*.788)%1)
    const on=o.light??true,signal=(o.alert||0)
    faceGlass.visible=!!o.park
    for(const {dot,lid} of closed){
      dot.visible=o.sleep<.48;lid.visible=!dot.visible
      dot.scale.y=1-.864*blink
    }
    for(const m of lamps){
      m.visible=on&&(!o.park||m!==lamps[0]&&m!==lamps[1])
      for(const mat of m.material)if(mat.emissive){
        mat.emissive.set('#ffbb44')
        mat.emissiveIntensity=o.park?1.845:0
      }
    }
    flash.visible=signal>.25&&sin(t*13.63+o.phase)>-.167
    lightBars.forEach((m,i)=>m.material.forEach(mat=>{if(!mat.emissive)return;mat.emissive.set(i?sky:gold);mat.emissiveIntensity=.069+.652*signal*(.5+.5*sin(t*13.63+o.phase+pi*i))}))
    boom.rotation.z=-.655+(o.lower||0)*.399
    nozzle.rotation.z=.31+(o.spray||0)*.544
    door.rotation.y=(o.door||0)*1.422
  }
  return {root,head,pose,tyres,body,pivot,axleHole,spindle,spout,passenger,door,r,front,rear,b}
}

// Two kinds of pocket puppets. A and B have woollen caps and alternating
// stripes. The two patients wear their own little stitched dressings.
function pocket(H,{name,size}){
  const bandit=name==='stripe'||name==='cocoa',rabbit=name==='rabbit'
  const fold=folds(H),cloth=bandit?'#252435':rabbit?'#ffefce':'#95532d'
  const stripe=name==='stripe'?'#373d88':'#935130',skin=bandit?'#ffd9a4':cloth
  const rig=paperBody(H.scene,name,size,{shoulder:.279,shoulderY:1.033,stance:.139,step:.331})
  const {root,body,neck,limbs}=rig
  const head=group(neck,0,.341,.033)
  fold(body,0,0,0,cloth,[[.447,.237,.171],[.623,.321,.188],[.894,.294,.166],[1.124,.206,.124]])
  if(bandit){
    for(let i=0;i<3;i++){
      const y=.514+.207*i
      fold(body,0,y,0,stripe,[[0,i===2?.292:.314,.193],[.093,i===2?.269:.32,.196]])
    }
  }else disk(body,0,.746,.18,.199,.241,rabbit?'#fff7e5':'#e9af74')
  for(const {s,leg,arm,hand,foot} of limbs){
    fold(leg.base,0,0,0,cloth,[[-.263,.108,.111],[.048,.11,.104]])
    fold(leg.joint,0,0,0,cloth,[[-.266,.097,.104],[.054,.106,.11]])
    fold(foot,0,0,.042,cloth,[[.005,.131,.192],[.101,.144,.182],[.184,.113,.121]])
    if(!bandit)disk(foot,0,.087,.206,.089,.066,rabbit?rose:'#e29e63')
    for(const p of [arm.base,arm.joint]){
      fold(p,0,0,0,cloth,[[-.271,.094,.098],[.025,.104,.108]])
      if(bandit)fold(p,0,0,0,stripe,[[-.182,.099,.113],[-.076,.107,.113]])
    }
    fold(hand,0,0,0,skin,[[-.127,.066,.037],[-.04,.117,.092],[.044,.108,.089],[.131,.034,.046]])
    if(!bandit){
      disk(head,.328*s,rabbit?.522:.332,-.04,rabbit?.172:.206,rabbit?.455:.196,cloth,o=>o(rabbit?'#ecb4aa':'#cf9063',0,0,.122,rabbit?.33:.121)).rotation.z=-s*(rabbit?.246:.157)
    }
  }
  fold(head,0,0,0,skin,[[-.375,.191,.138],[-.256,.381,.226],[-.011,.476,.26],[.253,.409,.254],[.389,.199,.161]])
  const eyes=[]
  if(bandit){
    const hat=group(head,0,.104,.013)
    hat.rotation.z=.181
    fold(hat,0,0,0,cloth,[[-.014,.487,.282],[.195,.417,.264],[.35,.256,.162],[.417,.067,.059]])
    disk(hat,0,.451,.011,.109,.114,cloth)
    edged(hat,0,.052,.283,1.029,.164,'#333343')
    edged(head,0,-.03,.264,.846,.198,'#22202e')
  }else{
    if(!rabbit){
      disk(head,0,-.179,.253,.173,.154,'#efc188')
      disk(head,0,-.106,.284,.058,.037,coal)
    }
    const rag=group(head,rabbit?0:.259,.224,.276)
    rag.rotation.z=rabbit?.138:-.653
    edged(rag,0,0,0,rabbit?.923:.294,.118,milk)
    if(rabbit){
      for(const d of sides)disk(rag,-.278+d*.067,0,.027,.085,.062,milk).rotation.z=-d*.584
    }else{
      trim(rag,0,0,.021,.037,.095,red)
      trim(rag,0,0,.035,.095,.037,red)
    }
  }
  for(const s of sides){
    const eye=group(head,s*.167,-.032,.285)
    disk(eye,0,0,0,.038,.045,bandit?milk:coal)
    eyes.push(eye)
  }
  function pose(t,o){
    const k=root.scale.x
    const {sway,turn}=rig.pose({...o,distance:o.walk.total/k,dist:o.walk.d/k,heading:o.walk.dir})
    head.rotation.set(o.nod,-.65*sin(turn)+.188*o.look+o.focus,.057*sway+o.tilt,'YXZ')
    for(const e of eyes)e.scale.y=1-.874*Math.max(o.shut,sin(t*1.971+o.phase)>.995?1:0)
  }
  return {root,head,pose,rig}
}
export function toys(H,spec){
  if(spec.kind==='car')return vehicle(H.scene,spec.name)
  if(spec.kind!=='child')return pocket(H,spec)
  return directChild(boy(H))
}
export function directChild(kid){
  const {root,head,limbs}=kid
  // Retain the locked-elbow greeting from the studio. World goals and
  // planted steps use the same skeleton when he reaches down to the floor.
  function pose(t,o){
    const k=root.scale.x
    kid.pose(t,{...o,look:.187*o.look+o.focus,dist:o.walk.d/k,distance:o.walk.total/k,heading:o.walk.dir,
      fingers:o.signs,grin:o.joy>.46,joy:0,close:o.shut,surprised:o.surprise>.5},
      o.speaking?{who:'child',open:o.open}:null)
  }
  return {root,head,rig:{limbs},eyes:kid.eyes,pose,human:true}
}
