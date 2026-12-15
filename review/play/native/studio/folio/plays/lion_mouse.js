import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {folds} from '../tide.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales26'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales26'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales26'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales26'
import {foreground} from '../stage.js?v=tales26'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales26'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales26'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales26'


// A right-facing lion in the grass, a left-facing lion in the clearing.
// The same near paw carries the visitor and later pins the end of her tail.
const amber='#edac38',dust='#f1ca8a',ochre='#c7762e',twine='#d7a262',shell='#f5d393',sun='#ffdf80'
const startX=-.812,nearZ=.061,bodyYaw=1.212
const knotCues=[[2,.92],[3,.66],[3,.8],[4,.27]]
export default function play(s){
  const scenes=[null,nap,visit,caught,release,night,net,dawn]
  scenes[s.page](s)
}
play.width=i=>[0,11.518,10.26,10.26,10.26,11.483,10.407,12.59][i]

function sprigs(s,key,p,k,d=1,moon=false){
  const m=s.use(key,g=>{
    for(let j=0;j<9;j++){
      const h=.749+.419*cos(j*5.38)
      const leaf=patch(g,0,0,.026*j,soft([[0,0],[-.187,.346],[-.126,.671],[.076,1.011],[-.017,.585],[.12,.099],[.147,.014]],1),moon?['#353b57','#354849','#203d42'][j%3]:['#9b9a41','#718836','#ce982e','#dfb438'][j%4])
      leaf.position.x=.104*(j-4)
      leaf.scale.y=h
    }
  })
  inFrame(m,...p.toArray(),k)
  m.scale.x*=d
  m.children.forEach((a,j)=>a.rotation.z=-(j-4)*.207+.074*sin(2*s.t+j)+.083*cos(3.867*s.t+p.x))
  return m
}
function ground(s,shake=0){
  for(const d of sides){
    const p=s.sight(d>0?.96:.031,.984,1.913)
    sprigs(s,'green '+d,p,1.38,d)
    const m=s.use('seed tuft '+d,g=>{
      for(let i=0;i<4;i++){
        const stem=group(g,i*.128,0,i*.047)
        trim(stem,0,.478,0,.024,.986,'#859042')
        patch(stem,0,.906,.014,leaf(.131,.382),i%2?amber:ivory)
        stem.rotation.z=.137*i-.301
      }
    })
    inFrame(m,...p.toArray(),1.232,.094*sin(s.t*2.381)+.176*shake)
  }
  if(s.page===1){
    const p=s.sight(.139,.752,-.715)
    const m=s.use('termite mound',g=>{
      const fold=folds(s.H)
      for(const [x,h] of [[-.33,.714],[-.081,1.398],[.244,.942],[.431,.437]]){
        const a=fold(g,x,0,.448*x,x<0?'#ae5126':'#c46931',[[0,.398],[.443,.24],[.531,.17],[.734,.134],[.794,.106],[1,.058]])
        a.scale.y=h;a.rotation.z=-.135*x
      }
    })
    inFrame(m,...p.toArray(),.944)
    sprigs(s,'nest grass',p.clone().add(V(-.413,.013,.317)),.639)
    const limb=s.use('acacia',g=>{
      trim(g,-.686,-.184,0,1.938,.111,wood,.311)
      for(let j=0;j<5;j++){
        const a=group(g,-.386*j,-.103-.127*j,.03*j)
        for(let i=0;i<5;i++)disk(a,.184*sin(i*1.257),.147*cos(i*1.257),i*.026,.209,.124,[fern,'#667831','#8e9d45'][i%3])
        if(j===1||j===3)for(const d of sides){
          trim(a,d*.073,-.224,0,.018,.298,wood,-.157*d)
          patch(a,d*.103,-.288,.042,leaf(.164,.43),'#cf923c').rotation.z=pi-.215*d
        }
      }
    })
    inFrame(limb,...s.sight(.995,-.006,.491).toArray(), .626,.061*sin(2.72*s.t)+.143*shake)
  }
  for(const d of sides)for(let i=0;i<3;i++){
    const p=s.sight(.5+d*(.354+i*.048),.872+.021*sin(i*3.4),1.274)
    p.y+=shake*.064*cos(i+s.t*17.831)
    rock(s,'stone'+d+i,p,.154+.066*i,i%2?'#a17755':'#826857')
  }
}
function sleepBubble(s,a,pop){
  const {t,over}=s
  const v=t-s.at(3),pump=over(3,-.05,.191)
  if(!pump||t>pop+.589)return
  const cycle=.5+.5*cos(v*3.73)
  const radius=.486*pump*(.473+.198*cycle+.401*ease(t,pop-1.34,pop-.066))
  const nose=a.obj.nose.getWorldPosition(V())
  const p=nose.clone().add(V(radius*.802,radius*.692,.174))
  if(t<pop){
    const g=s.use('soap bubble',g=>{
      const main=disk(g,0,0,0,1,1,'#a2dfff',(o,a,r,l)=>{
        o('#597fb7',0,-.079,.899,.87)
        o('#9bceee',.009,-.051,.797,.785)
        o('#fffded',-.413,.481,.174,.136)
        o('#fffded',-.128,.68,.073,.071)
      })
      main.traverse(n=>{
        if(!n.isMesh)return
        for(const m of [].concat(n.material)){m.transparent=true;m.opacity=.83;m.depthWrite=false}
      })
    })
    inFrame(g,...p.toArray(),radius,.468*sin(v*2.061))
    g.scale.y*=1.056+.063*sin(5.68*t)
  }else{
    const u=clamp((t-pop)/.574)
    halo(s,'pop',p,u,'#f0fffa',10,.741)
    sprinkle(s,'foam',p.x,p.y,p.z,u,'#cae9ff',9,.649,1.41,.377)
  }
}
function nap(s){
  const {t,over,beat}=s
  const gust=beat(5,.021,.914)
  const a=s.actor('a',.927,.017,bodyYaw)
  a.rest=1;a.sleep=1
  a.snore=.511+.487*sin((t-s.at(2))*2.494)
  a.nod+=a.snore*.086
  a.wind=gust;a.tilt+=gust*.063
  const pop=s.at(4)+1.02
  a.down+=pulse(t,pop,pop+.063,.129)*.121
  ground(s,gust*sin(t*3.62))
  s.after(()=>{
    sleepBubble(s,a,pop)
    const v=beat(2)
    if(v)for(let j=0;j<3;j++){
      const f=(t/2.682+j/3)%1
      const p=head(a,.751+.573*f,.287+f*.991,.31)
      const m=s.use('snores '+j,g=>{
        for(const d of sides)trim(g,0,.142*d,0,.296,.057,ivory)
        trim(g,0,0,.006,.406,.052,ivory,.773)
      })
      inFrame(m,...p.toArray(),v*(.623+.412*f)*arc(f),.179*cos(5.219*f))
    }
  })
  for(let j=0;j<7;j++){
    const u=over(5,-.284+.081*j,.57+.093*j)
    if(!u||u>=1)continue
    const m=s.use('leaf '+j,g=>{patch(g,0,0,0,leaf(.196,.34),j%2?fern:amber)})
    const p=s.sight(1.056-1.107*u,.161+.314*u+.094*sin(u*9.519+j*2.12),j%2?.274:1.174)
    inFrame(m,...p.toArray(),.96,7.438*u+j)
  }
}

function lionInGrass(s){
  const a=s.actor('a',startX,nearZ,bodyYaw)
  a.rest=1
  return a
}
function mouse(s,x,z,yaw=1.096){
  const b=s.actor('b',x,z,yaw)
  b.scale=1.47
  return b
}
function pawGround(a){
  const r=a.size*(a.scale||1)
  const x=-.385*r,z=1.533*r
  return V(a.x+x*cos(a.yaw)+z*sin(a.yaw),floor+.026,a.z-x*sin(a.yaw)+z*cos(a.yaw))
}
function visit(s){
  const {over,beat,t}=s
  ground(s)
  const a=lionInGrass(s)
  const lane=s.sight(.184,.819,1.08)
  const b=mouse(s,-5.518,1.447)
  const peek=over(1,.473,1.217),enter=over(2,-.146,.443),jumpOut=over(3,.011,.963)
  go(b,lane.x-.22,1.294,peek,1.074)
  go(b,-2.125,1.218,enter,.772)
  b.stand=beat(2,.549,.92)
  b.wag=beat(2)
  lookUp(b,b.stand)
  b.surprise=b.stand
  sprigs(s,'tall behind',V(-3.44,floor,.427),1.984)
  sprigs(s,'tall grass',V(-3.64,floor,1.731),1.556)
  for(const d of sides)flower(s,'daisy'+d,V(d*3.542,floor,.081),1.109,'daisy',ivory)
  const along=hops(b,V(.085,floor,1.634),jumpOut,3,.571,.749)
  b.joy=along
  b.fly=along
  const think=beat(4,.164,.578)
  b.nod+=.194*think
  b.tilt+=.223*think
  b.listen=think
  const onPaw=s.step(4,.938,2.912)
  const clamber=clamp((t-s.span(5,.053))/(s.span(5,.986)-s.span(5,.053)))
  const high=beat(6,.024,.513)
  const goDown=s.sc.lines[5].segs[2].t0+.05
  const ride=clamp((t-goDown)/1.842)
  const flyOff=ease(ride,.738,1)
  const startle=s.step(7,.51,.411)
  a.sleep=1-startle
  a.wink=(1-s.step(7,.245,1.592))*startle
  a.surprise=startle
  a.nod+=.194*startle
  a.snore=(.47+.461*sin(t*2.614))*a.sleep
  const phase=clamber*4%1
  const angle=mix(1.337,-.042,clamber)-1.829*ride*ride
  const ascend=ease(clamber,0,.25)
  if(ascend>0&&flyOff<1)a.press=angle
  b.stand+=high*(1-startle)
  b.joy+=beat(6,.029,.213)+beat(6,.691,.956)
  b.surprise+=startle
  b.fly+=arc(onPaw)+sin(pi*phase)**2*.768+arc(flyOff)
  b.yaw+=high*.297
  b.nod+=.246*high
  b.tilt+=sin(t*3.415)*.219*high
  both(b,.381,.889,.254,high,'open')
  b.roll-=.597*arc(ride)
  if(onPaw>0)s.after(()=>{
    const paw=a.obj.paw.localToWorld(V(-.081,.146,.083))
    const q=V(b.x,b.y,b.z).lerp(paw,onPaw)
    q.y+=arc(onPaw)*.63
    const r=.861+.167*sin(pi*phase)**2
    const rim=head(a,-sin(angle)*r,cos(angle)*r,.524)
    rim.y+=.187*arc(ascend)
    q.lerp(rim,ascend)
    const exit=pawGround(a).add(V(.847,-.026,.142))
    q.lerp(exit,flyOff)
    q.y+=.209*arc(flyOff)
    b.x=q.x;b.y=q.y;b.z=q.z
    b.obj.pose(t,b)
    if(flyOff>0)sprinkle(s,'land',exit.x,exit.y,exit.z,clamp((t-goDown-1.692)*1.351),dust,6,.418,.684)
    if(startle>.03)halo(s,'eye',head(a,.265,.15,.484),s.over(7,.196,.568),amber,7,.411)
  })
}
 
function caught(s){
  const {over,t,beat}=s
  const a=lionInGrass(s)
  const strike=s.at(1)+3.12
  const raise=ease(t,strike-2.31,strike-.824)
  const land=ease(t,strike-.296,strike)
  const kick=pulse(t,strike+.065,strike+.139,.104)
  a.lift=(raise-land)*1.132
  a.nod+=.247*raise-.131*beat(2)
  a.tilt-=.118*a.lift
  a.stamp=kick
  a.down+=.074*kick
  a.yawn=pulse(t,s.at(2)+1.44,s.sc.lines[1].segs[1].t0+.83,.634)
  a.nod-=.331*a.yawn
  a.shut=a.yawn
  a.focus=.167*raise
  a.angry=beat(2,.573,.968)
  a.surprise=beat(6,.511,.91)
  a.tilt+=.171*beat(5)
  ground(s,kick)
  const tip=pawGround(a)
  const turn=over(2,.147,.767)
  const b=mouse(s,tip.x+.847,tip.z+.142)
  go(b,tip.x+1.132,tip.z+.196,raise,.841)
  b.yaw-=1.858*turn
  b.look=1-2*turn
  b.stand=over(2,.027,.433)
  b.pinned=ease(t,strike-.613,strike-.108)
  b.tailTo=tip
  b.surprise=beat(1,.719,1.177)
  b.sad=over(2,.429,.786)-over(6,.126,.376)
  b.listen=beat(6)
  const tremble=beat(4)
  b.roll+=.073*tremble*sin(31.3*t)
  b.x+=.026*tremble*sin(27.13*t)
  const pray=over(3,.163,.636)-over(6,.163,.478)
  b.tilt+=.197*beat(5,.157,.337)
  lookUp(b,b.stand*.921)
  both(b,.087,.891,.427,pray,'hold')
  b.teeth=over(6,.143,.429)
  arm(b,-1,.139,.995,.651,b.teeth,'point')
  b.focus+=.573*b.teeth
  b.nod+=.427*b.teeth
  const hit=clamp((t-strike)/.691)
  sprinkle(s,'sand',tip.x,tip.y,tip.z,hit,dust,13,.722,1.362)
  halo(s,'tap',tip,hit,sun,6,.522)
  s.after(()=>{
    sparks(s,'front teeth',b.obj.tooth.getWorldPosition(V()),over(6,.392,.866),.492,8)
  })
}
 
function release(s){
  const {over,beat,t}=s
  const a=lionInGrass(s)
  const tip=pawGround(a)
  const b=mouse(s,tip.x+1.132,tip.z+.196,-1.017)
  const laugh=pulse(t,s.at(3)+1,s.at(4)+.21,.519)
  let rumble=0
  for(const [i,hit] of [3,3.22,3.62].entries()){
    const u=clamp((t-s.at(3)-hit)/.842)
    rumble+=arc(clamp(u*4.34))

    sprinkle(s,'dirt'+i,a.x,.138,1.241,u,'#a4753e',8,.41,2.357)
  }
  ground(s,rumble)
  for(const d of sides)sprigs(s,'thump'+d,V(d*2.174,.082,-.146),.717,d).rotation.z+=.137*d*rumble
  a.tilt+=.212*sin(t*2.75)*beat(2)
  a.nod+=.246*beat(1)+.18*beat(2)-.286*laugh
  a.lean+=.137*laugh
  a.laugh=laugh*(.75+.24*sin(t*13.63))
  a.joy=laugh+over(4,.422,.921)*.774
  a.shake=laugh
  a.down+=.117*rumble
  // Keep the paw on the pink tip while the far arm folds to his belly.
  const letGo=s.step(4,.689,1.898)
  a.lift=letGo*(1-over(5,.596,.994))
  a.focus+=.321*(1-laugh)
  a.tilt-=.261*beat(5)
  a.raisePaws=[0,laugh*(.493+.283*cos(13.63*t)),0,0]
  a.otherPaw=laugh
  const spring=s.step(5,.886,.119)
  const free=V(tip.x+1.584,floor,tip.z+.083)
  const run=over(6,.063,.852)
  b.pinned=1-letGo;b.tailTo=tip
  b.wag=letGo
  b.stand=1-over(6,-.076,.221)
  lookUp(b,b.stand)
  b.sad=1-over(4,.317,.655)
  b.surprise=laugh
  b.lean-=.074*laugh
  b.tilt+=.191*beat(2)
  b.joy=beat(5,.158,.919)
  both(b,.113,.887,.384,1-over(3,.297,.512))
  b.y+=.127*rumble
  hops(b,free,spring,1,.568,-.983)
  bowToLion(b,over(5,.379,.83))
  const stalk=s.sight(.978,.924,1.79)
  sprigs(s,'burrow',stalk,1.12*over(5,.611,.916),-1)
  go(b,5.487,1.055,run,1.316)
  if(b.x>5.179)b.absent=true
  if(run>.034&&run<.86)sprinkle(s,'run',b.x-.261,.127,b.z,(t*1.79)%1,dust,6,.263,.361)
}
function bowToLion(b,u){
  const w=sin(pi*u)
  b.lean+=.559*w;b.nod+=.391*w
  both(b,.117,.673,.432,w)
}

 
// A pair of woven panels. Their front cords leave one large diamond around
// the face. Four lashings along the left edge are separate pieces of paper.
function darkEdge(s,listen=0){
  sprigs(s,'moon fern',s.sight(.042,1.046,1.611),1.514,1,true)
  sprigs(s,'fern',s.sight(.944,1.041,1.546),1.625,-1,true)
  sprigs(s,'hide',V(-3.933,floor,1.504),.91-listen*.563,1,true)
  for(let j=0;j<8;j++){
    const u=(s.t*.689+j*.267)%1
    const p=s.sight(j%2?.786+.034*j:.056+.037*j,.446+.125*cos(2.357*j)+.022*cos(u*6.283),-1.827)
    const m=s.use('firefly '+j,g=>{
      disk(g,0,0,0,.068,.068,'#eaac32')
      disk(g,0,0,.02,.042,.042,'#fff4a7')
    })
    inFrame(m,...p.toArray(),.864*arc(u))
  }
}
function knot(s,key,p,k=1){
  const m=s.use('twist '+key,g=>{
    for(const d of sides){
      const a=group(g)
      a.rotation.z=d*.79
      trim(a,0,.004,d*.012,.074,.212,d>0?shell:twine)
      for(const j of sides)trim(a,0,.043*j,.036,.079,.012,'#b9763b',-.218)
    }
  })
  inFrame(m,...p.toArray(),k)
}
const weave=[
  [[-1.944,-1.071,-.186,.715,1.617,2.518,3.433],.147,1.485],
  [[-1.617,-.653,.242,1.185,2.099,3.061],.692,1.47],
  [[-1.322,-.264,.739,1.657,2.623],1.269,1.434],
  [[-1.008,.636,1.361,2.18],1.927,1.187],
  [[-.736,.043,.829,1.701],2.538,.775],
  [[-.477,.387,1.153],3.086,.271],
  [[-.061,.651],3.518,-.174]
]
function mesh(s,up,shake,cutTimes=[],unravel=0){
  const {t}=s
  const grid=[],ties=[]
  const knotWeight=j=>cutTimes.length?ease(t,cutTimes[j],cutTimes[j]+.346):0
  const edge=(a,b,k,w=1,deep=false)=>{
    const m=cord(s,'mesh '+k,a,b,deep?.051:.078,deep?'#a36e4a':twine,7)
    m.scale.x=w
    if(w<.025)m.visible=false
  }
  for(const [row,[line,y,z]] of weave.entries()){
    const points=[]
    for(let col=0;col<line.length;col++){
      const x=line[col]
      const depth=z-.241*Math.abs(x-.231)
      const loosen=ease(unravel,Math.min(.442,.097*col),.745+.046*col)
      const d=up*(1-loosen)
      const p=V(x+.081*d*shake*sin(t*12.081+y)+loosen*(x-.151)*.217,
        .134+(y-.134)*d+.264*sin(row+1.321*col)*arc(d)+.074*d*shake*sin(t*12.611+x*2.645),
        mix(2.046-.063*row,depth,d)+.051*sin(t*13.057+row)*shake)
      if(col===0&&row>0&&row<=4){
        const j=4-row,w=knotWeight(j)
        ties[j]=p.clone()
        p.x+=.431*w
        p.y-=.254*w
      }
      points.push(p)
    }
    grid.push(points)
  }
  // As the ties give way, the two hems drag across the ground and
  // bunch on the far side. No slats remain projecting through the feet.
  const settle=ease(unravel,.472,1)
  const back=grid.map((line,r)=>line.map((p,c)=>{
    const x=p.x,y=p.y
    p.x=mix(p.x,2.128+.473*x+.096*sin(3.98*r),settle)
    p.z=mix(p.z,1.164-.258*r+.157*cos(c*2.21),settle)
    p.y+=settle*(.109+.076*sin(r*2.768+c))
    return V(mix(x,2.36+.441*x,settle),y+settle*.053,mix(-2.184-.182*sin(c)+.267*r,-1.148+.226*r,settle))
  }))
  for(const [r,line] of grid.entries()){
    for(const [j,p] of line.entries()){
      if(!(r===3&&j===0))knot(s,'r'+r+' '+j,p,1-.392*unravel)
      if(!r&&j){
        edge(line[j-1],p,'hem '+j)
        edge(back[0][j-1],back[0][j],'rear hem '+j,1,true)
      }
      if(r===grid.length-1&&j)edge(p,line[0],'crown')
      if(j===0||j===line.length-1||r>=5)edge(p,back[r][j],r+' bridge '+j,1,true)
      if(r)for(const offset of [0,1]){
        const c=Math.min(grid[r-1].length-1,j+offset)
        const q=grid[r-1][c]
        const tag=[r,j,offset].join('.')
        if(r===4&&j===0&&offset===1)continue
        // Frame the eyes between the two strands, without moving the camera.
        if(r===3&&j===0&&offset===1)continue
        edge(q,p,'front '+tag)
        edge(back[r-1][c],back[r][j],'rear '+tag,1,true)
      }
    }
  }
  edge(grid[2][1],grid[3][0],'cheek')
  for(let j=0;j<4;j++){
    const p=ties[j],q=grid[4-j][0]
    p.lerp(q,settle)
    const k=knotWeight(j)
    const pin=p.clone().add(V(-.278+.173*k,-.226-.186*k,.057))
    const hem=p.clone().lerp(q,.5)
    edge(pin,hem,'seam '+j,1-k)
    knot(s,'tie '+j,p,1.331*(1-k))
    const end=pin.clone().add(V(.226-1.114*k,-.718-.186*k,.06))
    if(j<3)edge(pin,grid[3-j][0].clone().lerp(end,k),'side '+j)
    else edge(pin,grid[0][0],'foot '+j)
    if(k>0&&k<1){
      sprinkle(s,'fibre '+j,p.x,p.y,p.z,k,shell,8,.432,.641,.462)
      halo(s,'cut '+j,p,k,'#ffdb5e',6,.338)
    }
  }
  for(const [j,p] of grid[0].entries()){
    const post=s.use('stake '+j,g=>{
      trim(g,0,.117,0,.107,.312,wood,.132)
      for(let j=0;j<2;j++)trim(g,0,.129+j*.038,.018,.155,.024,twine)
    })
    inFrame(post,p.x,floor,p.z,.91*(1-unravel))
  }
  return ties
}
function snared(s){
  const a=s.actor('a',1.13,-.516,-1.247)
  a.rest=1
  a.scale=.928
  return a
}
function night(s){
  const {t,beat,over}=s
  const a=snared(s)
  const trap=s.span(1,.5)
  const up=ease(t,trap-.113,trap+.524)
  const panic=beat(3,.013,.927)
  const lunge=Math.pow(.5+.5*sin(t*7.178),2)*panic
  a.surprise=beat(1,.589,1.12)
  a.rest=over(1,.464,.913)
  a.shake=panic
  a.lean+=.297*up
  a.down+=.143*beat(4,.259,.936)-.073*lunge
  a.tilt+=.157*panic*cos(9.42*t)
  a.x+=.11*panic*sin(t*7.137)
  a.sad=over(1,.71,.98)
  a.cry=beat(5,.119,.893)
  a.raisePaws=[lunge,.648*(panic-lunge),.293*lunge,0]
  for(const gap of [.117,1.017]){
    const roar=clamp((t-s.at(5)-gap)/.782)
    a.roar=(a.roar||0)+arc(roar)
    s.after(()=>halo(s,'cry'+gap,head(a,0,-.124,.536),roar,'#ffdb94',8,1.082))
  }
  a.nod+=.166*beat(4)
  a.shut=beat(4,.321,.819)
  mesh(s,up,panic+.851*beat(2)+.767*arc(up))
  const hear=over(6,.027,.349)
  const b=mouse(s,-3.931,1.013)
  b.absent=hear<=0
  const come=over(7,-.176,.912)
  darkEdge(s,hear)
  b.y+=arc(hear)*.285
  b.stand=hear-come+over(7,.764,1.035)
  b.listen=hear*(1-come)
  b.surprise=beat(6,.211,.804)
  b.tilt-=.28*beat(6,.519,.912)
  go(b,-2.612,1.3,come,1.019)
  lookUp(b,hear)
  a.focus-=.196*come
  arm(b,1,.446,1.032,.421,beat(8,.119,.881),'open')
  a.surprise+=.713*beat(8)
  s.after(()=>halo(s,'listen',head(b,0,.266,.121),over(6,.191,.527),gold,6,.539))
}

 
function net(s){
  const {t,over,beat}=s
  const cuts=knotCues.map(([line,k])=>s.span(line,k))
  const a=snared(s)
  darkEdge(s,1)
  const last=cuts[3],open=over(4,.412,.946),jumpAway=ease(t,last+.084,last+.963)
  const knots=mesh(s,1,.034,cuts,open)
  const climb=over(1,.041,.772)
  const b=mouse(s,-2.612,1.3)
  const p=V(b.x,b.y,b.z)
  const up=clamp((t-s.span(1,.058))/(s.span(1,.792)-s.span(1,.058)))
  const effort=up*4
  for(let j=0;j<4;j++){
    const grip=knots[3-j]
    const u=ease(effort,j,j+.942)
    p.lerp(grip.clone().add(V(-.364,-.465,-.061)),u)
  }
  if(up>0&&up<1){
    const i=3-Math.min(3,Math.floor(effort))
    const ahead=knots[i]
    for(const d of sides){
      const motion=clamp(.451+.5*sin((effort-.272)*pi)*d)
      const q=p.clone().add(V(.346,.391+.119*d,.047*d)).lerp(ahead,.587*motion)
      grasp(b,d,q)
    }
  }
  let moving=arc(climb),chew=0,hold=0
  for(const [j,time] of cuts.entries()){
    const start=j?cuts[j-1]+.056:s.at(1)
    const u=j?ease(t,start,Math.min(start+.787,time-.213)):climb
    const grip=j?ease(t,start+.174,Math.min(start+.651,time-.187)):ease(t,s.span(1,.643),s.span(1,.857))
    if(j)moving+=arc(u)
    if(j)p.lerp(knots[j].clone().add(V(-.364,-.465,-.061)),u)
    const action=grip*(1-ease(t,time,time+.197))
    if(action){
      b.bite=knots[j].clone()
      b.biteW=action
      hold=action
      chew=action*(.526+.462*sin(23.163*t))
      for(const d of sides)grasp(b,d,b.bite.clone().add(V(-.18,-.168,-.113*d)),action)
    }
  }
  p.y+=.113*arc(effort%1)+.056*sin(t*13.23)*moving+.026*chew
  p.lerp(V(-2.716,floor,1.494),jumpAway)
  p.y+=.671*arc(jumpAway)
  b.x=p.x;b.y=p.y;b.z=p.z
  b.yaw=1.31-.345*jumpAway
  b.stand=1
  b.focus+=.348*hold
  b.lean+=.126*hold;b.roll+=.086*moving
  b.fly=arc(jumpAway)
  b.nod+=.062*chew
  b.chew=chew;b.teeth=hold
  b.tilt+=.052*sin(24.621*t)*chew
  b.shut=chew
  b.wag=.656
  b.joy=beat(5,.074,.612)+beat(8,.072,.72)
  if(!hold&&up===1){
    lookUp(b,.89)
    for(const d of sides)arm(b,d,.257,.856+d*.144*sin(12.212*t),.474,moving,'hold')
  }
  both(b,.497,1.123,.227,beat(5,.017,.641),'open')
  wave(b,1,over(8,-.025,.932))
  a.focus-=.284
  a.sad=1-open
  a.surprise=beat(4,.375,.69)
  a.nod+=.178*over(2,.394,.884)-.317*beat(5)
  a.tilt+=.143*beat(1,.446,.977)
  a.joy=.825*beat(5,.23,.917)
  a.rest=1-over(5,-.116,.627)+over(6,.162,.654)
  a.scale+=.072*open
  const free=over(5,.197,.883)
  jump(a,free,.386)
  const step=over(6,.054,.589)
  go(a,.305,-.336,step,-1.19)
  const close=over(7,.167,.849)
  a.down+=.184*close
  a.nod+=.144*close
  a.tilt-=.098*close
  lookUp(b,open)
  go(b,-1.967,1.063,over(6,.367,.978),1.029)
  bowToLion(b,over(7,.538,.997))
  halo(s,'loose',V(-.106,1.467,.051),over(5,.121,.797),sun,11,1.72)
}

 
// The camera stays fixed. Drive the feet by the length of the ellipse,
// and the rider by the back and the mane sockets after the gait is solved.
const course=u=>V(3.437*cos(2*pi*u+pi/2),floor,1.808*sin(2*pi*u+pi/2)-.442)
const distance=[0]
for(let i=1;i<=480;i++)distance[i]=distance[i-1]+course(i/240).distanceTo(course((i-1)/240))
function dawn(s){
  const {t,over,beat}=s
  const rise=over(1,.041,.883)
  const sunUp=s.use('rising sun',g=>{
    patch(g,0,0,0,petal(15,0,0,.792,.793,.132),'#ffbe32')
    disk(g,0,0,.047,.572,.567,'#ffeb9a')
    disk(g,0,0,.067,.527,.529,'#fff4b8')
  })
  const horizon=s.sight(.313,.398,-2.449)
  const high=s.sight(.313,.168,-2.449)
  inFrame(sunUp,...horizon.lerp(high,rise).toArray(),.46+.517*rise,-.146+.459*rise)
  const hill=s.use('sunrise ridge',g=>{
    patch(g,0,0,0,soft([[-4.324,0],[-4.319,.415],[-2.68,.764],[-.173,.87],[1.44,.518],[3.14,.196],[4.834,0]],2),'#c69153')
  })
  inFrame(hill,-2.078,.031,-4.222,1)
  const run0=s.at(3)-.173,run1=s.span(5,.774),delta=run1-run0
  const x=clamp((t-run0)/delta),easeIn=.083
  const lap=(x<easeIn?x*x/(2*easeIn):x>1-easeIn?1-easeIn-(1-x)**2/(2*easeIn):x-easeIn*.5)/(1-easeIn)
  const pos=course(lap*2)
  const yaw=Math.atan2(-3.437*cos(lap*4*pi),-1.808*sin(lap*4*pi))
  const d=mix(distance[Math.floor(lap*480)],distance[Math.ceil(lap*480)],lap*480%1)
  const go=ease(x,0,easeIn)-ease(x,1-easeIn,1)
  const face=over(2,.276,.891)-over(6,.038,.624)
  const a=s.actor('a',pos.x,pos.z,mix(-1.047,yaw,face))
  a.scale=.936
  a.walk={d,total:distance[480],dir:yaw}
  a.rest=1-over(2,.358,.892)+over(6,.164,.717)
  a.run=go
  a.joy=beat(2,.381,.868)+beat(5,.029,.814)+beat(6,.341,.961)
  a.tilt+=.067*sin(t*4.891)
  a.wind=go
  a.nod-=.079*go
  a.y+=.061*go*Math.abs(sin(2.894*d))
  const b=mouse(s,2.26,1.678,-1.136)
  const ready=over(2,.044,.522)
  const part=over(6,.078,.531)
  const ride=ready*(1-part)
  b.stand=1
  b.wag=1
  b.carry=ease(ride,.841,1)
  b.joy=.469*ride+beat(4,.672,.961)+beat(6,.478,.91)
  b.lean+=.212*go
  b.nod+=.121*go*sin(t*6.825)
  b.tilt-=go*.121
  b.fly=arc(ready)+arc(part)
  const goodbye=over(6,.591,.952)
  arm(b,-1,.406+.065*sin(5*pi*goodbye),.921,.193,sin(pi*goodbye),'open')
  b.groundScale=b.scale
  b.yaw=mix(-1.136,a.yaw,ride)
  const waveTime=over(4,.43,1.053)
  const cheer=sin(pi*waveTime)
  s.after(()=>{
    const q=a.obj.back.localToWorld(V(.052,-.066,-.191))
    const dest=V(-2.411,floor,1.751)
    const base=V(b.x,b.y,b.z).lerp(q,ready).lerp(dest,part)
    base.y+=arc(ready)*1.415+arc(part)*1.821
    base.z+=.821*arc(part)
    b.x=base.x;b.y=base.y;b.z=base.z
    if(part>0)b.yaw+=part*2.171
    for(const d of sides){
      const hold=a.obj.handle.localToWorld(V(d*.082,.149,-.301))
      grasp(b,d,hold,ease(ride,.951,1)*(d===1?1-cheer:1))
    }
    if(cheer>.001)arm(b,1,.452,1.242,.146,cheer,'open')
    b.obj.pose(t,b)
    if(go>.033){
      for(const [i,{foot}] of a.obj.legs.entries()){
        const p=foot.getWorldPosition(V())
        const u=(t*1.708+i*.27)%1
        if(p.y<.327)sprinkle(s,'earth'+i,p.x,floor+.01,p.z,u,'#ffd17b',4,.217,.361)
      }
    }
  })


}




// The captured reading included pauses for counting. Time its existing
// effects to the four knots in the performance, leaving every voice alone.
play.score=D=>{
  const line=id=>D.timeline.byId[id]
  const cues=file=>D.plan.filter(q=>q.bus==='SFX'&&q.key.endsWith('/'+file+'.mp3')).sort((x,y)=>x.t-y.t)
  function match(file,times){
    for(const [i,p] of cues(file).entries())if(Number.isFinite(times[i]))p.t=times[i]
  }
  const when=(id,k)=>mix(line(id).t0,line(id).t1,k)
  match('pop',[line('R01_nap:4').t0+1.02])
  match('surprise_sting',[line('R02_walk:7').t0+.411])
  match('thud',[line('R03_caught:1').t0+3.12,line('R04_laugh:3').t0+3,when('R07_gnaw:5',.792)])
  match('el_net_drop',[when('R06_night:1',.5)])
  match('creak',[line('R04_laugh:3').t0+1.417])
  const sounds=cues('el_gnaw')
  const snaps=knotCues.map(([n,k])=>when('R07_gnaw:'+n,k))
  const beats=snaps.flatMap((end,i)=>{
    const n=[6,4,1,2][i],first=i?snaps[i-1]+(i===2?.437:.686):line('R07_gnaw:2').t0
    return Array.from({length:n},(_,j)=>[mix(first,end,j/n),(end-first)/n])
  })
  for(const [i,p] of sounds.entries()){
    const marker=beats[i]
    if(!marker)continue
    const [time,span]=marker
    p.t=time
    p.gain*=.738
    p.dur=Math.min(p.dur,span)
    p.cut=true;p.fadeOut=.055
  }
}

