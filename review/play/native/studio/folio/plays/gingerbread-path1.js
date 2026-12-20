import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales29'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales29'


const castIron='#535274',edge='#777899',iron='#343453',cinnamon='#d9742d',butter='#ffc954'
const icing='#fff8e7',bark='#844423',mint='#3e7d36',wool='#e7af39'
const kitchenSnow=s=>{
  const g=s.use('snow through window',g=>{
    for(let i=0;i<24;i++)disk(g,0,0,0,.029,.032,ivory)
  })
  for(const [i,m] of g.children.entries()){
    const v=(i*.173+s.now*(.293+.072*(i%3)))%1
    const x=.077+(i*.615%1)*.188+.007*sin(v*pi*2+i)
    const y=.246+.318*v
    m.visible=Math.abs(x-.159)>.008&&Math.abs(y-.412)>.014
    m.position.copy(s.sight(x,y,-1.765))
    m.scale.setScalar(.911+.256*sin(i))
  }
}
function snow(s,n=51){
  weather(s,'snow',.813,null,.571,n)
}
function ironRange(s,p,angle=0,heat=0,k=1){
  const g=s.use('oven',g=>{
    const fold=folds(s.H)
    const door=group(g,0,.366,.495)
    const lit=group(g,0,0,-.303)
    const panel=soft([[-.786,0],[-.784,1.457],[-.608,1.714],[-.168,1.821],[.486,1.776],[.766,1.529],[.779,.001]],1)
    const arch=soft([[-.64,.049],[-.638,.799],[-.487,1.101],[0,1.253],[.487,1.104],[.638,.801],[.637,.053]],2)
    for(const d of sides){
      block(g,.614*d,0,.046,.163,.419,.614,iron)
      block(g,.727*d,.353,.058,.207,1.421,.831,castIron)
      trim(g,.639*d,.995,.474,.104,1.282,edge)
      disk(g,.718*d,.478,.503,.036,.044,iron)
    }
    patch(g,0,.289,-.392,panel,castIron)
    block(g,0,.277,0,1.637,.188,.918,castIron)
    block(g,0,1.672,0,1.695,.227,.893,castIron)
    block(g,0,1.867,0,1.811,.113,.967,edge)
    fold(g,0,1.974,-.078,castIron,[[0,.234],[.713,.196]])
    fold(g,0,2.644,-.078,edge,[[0,.237],[.091,.232]])
    patch(lit,0,.356,0,arch,'#fc7b19')
    patch(lit,0,.374,.028,arch,'#ffbf33').scale.set(.874,.923,1)
    for(let j=0;j<2;j++)block(g,0,.497+.286*j,.032,1.292,.038,.699,iron)
    block(door,0,-.024,-.047,1.518,1.423,.157,castIron)
    patch(door,0,.031,.061,arch,edge)
    patch(door,0,.071,.098,arch,castIron).scale.set(.929,.879,1)
    patch(door,0,.48,.144,arch,iron).scale.set(.446,.483,1)
    for(const d of sides)disk(door,.136*d,.723,.171,.028,.031,edge)
    disk(door,-.431,.381,.176,.105,.104,inks.ochre)
    trim(door,-.493,.391,.196,.324,.081,gold,.167)
    return {door,lit}
  })
  const {door,lit}=g.userData.parts
  inFrame(g,...p.toArray(),k)
  door.rotation.x=angle*1.636
  lit.scale.setScalar(.894+.088*heat)
  return door
}
function tray(s,p,k,tilt){
  const g=s.use('baking tray',g=>{
    patch(g,0,0,0,soft(rect(1.673,1.969,0,-.97),1),edge)
    patch(g,0,0,.033,soft(rect(1.502,1.788,0,-.879),1),iron)
    patch(g,0,0,.054,soft(rect(1.443,1.721,0,-.842),1),castIron)
    for(const d of sides){
      trim(g,.846*d,0,.023,.21,.741,edge)
      trim(g,.883*d,0,.047,.064,.474,iron)
    }
  })
  inFrame(g,...p.toArray(),k)
  g.rotation.x=-tilt*pi/2
  return g
}
function cutting(s,p,k,tilt){
  const g=s.use('cutter',g=>{
    const path=soft([[-.141,.362],[-.342,.424],[-.396,.646],[-.236,.926],[0,.955],[.246,.897],[.378,.717],[.335,.424],[.148,.351],[.696,.308],[.736,.059],[.578,.017],[.31,.048],[.277,-.082],[.527,-.673],[.405,-.839],[.211,-.824],[0,-.507],[-.194,-.817],[-.371,-.848],[-.49,-.697],[-.278,-.069],[-.3,.041],[-.567,-.026],[-.757,.102],[-.687,.306]],1)
    for(const [i,[x,y]] of path.entries()){
      const [a,b]=path[(i+1)%path.length]
      const m=block(g,x,y,0,.056,Math.hypot(x-a,y-b)+.024,.112,'#c6bcb0')
      m.rotation.z=Math.atan2(x-a,b-y)
    }
  })
  inFrame(g,...p.toArray(),k)
  g.rotation.x=-tilt*pi/2
}
function couple(s,dX=-.78,cX=1.542){
  const d=s.actor('d',dX,-.184,.193)
  const c=s.actor('c',cX,-.171,-.583)
  c.noHat=true
  kitchenSnow(s)
  return {c,d}
}
function kitchen(s){
  const {beat,over,t}=s
  const {c,d}=couple(s,-2.788,1.316)
  const k=V(3.321,floor,-.541)
  ironRange(s,k,0,0,.87)
  const ask=over(3,-.261,.379)
  go(d,-.467,-.048,ask,.101)
  d.yaw-=1.133*(1-ask)
  d.nod-=.15*beat(1)
  d.sad=beat(2);c.sad=beat(2)
  d.nod+=.349*beat(2,.238,.847)
  c.lean+=.167*beat(2)
  seat(s,1.276,-.271,c,1-over(4,.334,.836),wood,1.039,-.571)
  c.nod+=.196*sin(5.841*t)*beat(4,.114,.756)
  const taste=beat(1,.071,.682)
  arm(c,-1,.087,.796+.43*taste,.398)
  s.after(()=>{
    const q=wrist(c,-1)
    const mug=s.use('warm tea',g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,ivory,[[-.071,.091],[.046,.117],[.172,.119]])
      disk(g,0,.176,0,.106,.106,inks.cocoa).rotation.x=-pi/2
      disk(g,.124,.056,-.027,.069,.061,ivory)
    })
    inFrame(mug,q.x-.088,q.y,q.z+.091,1-over(4,.187,.39),.293*taste)
  })
  arm(d,1,.529,1.041,.328,beat(3,.393,.88),'open')
  c.joy=beat(4);d.joy=beat(3)
  lowTable(s,'work',-.372,.723,2.814,.827,'#da9a4b')
  const flour=s.use('flour',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,ivory,[[0,.226],[.393,.251],[.464,.246]])
    fold(g,0,0,0,sky,[[.104,.251],[.328,.268]])
    disk(g,0,.427,0,.269,.249,ivory).rotation.x=-pi/2
    fold(g,0,.466,0,ivory,[[0,.214],[.17,.04]])
  })
  inFrame(flour,-1.439,.931,.642,.926)
  const roll=over(5,-.142,.493)
  const lift=over(5,.497,.673)
  const press=over(5,.658,.886)
  const start=over(4,.661,.949)
  const p=V(-.331,.926,.679)
  const dough=s.use('ginger dough',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#e7a967',[[0,.481,.433],[.157,.506,.446],[.242,.483,.427],[.32,.303,.291]])
  })
  inFrame(dough,...p.toArray(),1-over(5,.838,.913))
  dough.scale.x*=.632+.673*roll
  dough.scale.y*=1-.733*roll
  const q=V(p.x,1.306-.203*roll,.576+.157*cos(roll*6*pi))
  d.z+=.139*start
  d.yaw*=1-start
  const reach=start-lift
  d.lean+=.243*reach+.116*sin(6*pi*roll)*reach+.414*press
  d.nod+=.316*start
  const roller=s.use('pin',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#f0a52e',[[-.414,.096],[-.337,.132],[.338,.132],[.412,.102]])
    for(const d of sides)fold(g,0,.481*d,0,'#bd7135',[[-.124,.06],[.115,.056]])
  })
  inFrame(roller,...q.toArray(),1-lift,pi/2)
  for(const side of sides)grasp(d,side,V(q.x+.437*side,q.y,q.z),reach)
  const liftBack=over(5,.884,1.02)
  const stencil=V(p.x,1.421-.403*press+.272*liftBack,.617-.239*liftBack)
  for(const side of sides)grasp(d,side,stencil.clone().add(V(.351*side,0,0)),lift)
  cutting(s,stencil,.601*lift*(1-.751*liftBack),.686+.31*press-.643*liftBack)
  const e=s.actor('e',p.x,1.109,0,.992)
  e.scale=.834*over(5,.813,.89)
  e.flat=1;e.decorate=0
  c.nod+=.421*beat(5)
}


function sugar(s){
  const {t,over,beat,progress}=s
  const {c,d}=couple(s,-1.082,1.46)
  d.yaw=.671
  d.z=.639
  c.nod+=.294*beat(1)
  c.focus-=.231
  d.nod+=.138
  ironRange(s,V(3.047,floor,-.451),0,0,.906)
  const pan=V(.071,1.263,.657),tilt=.435
  const baking=tray(s,pan,.901,tilt)
  lowTable(s,'hold',.082,.184,1.972,.683,'#c7843f')
  const stand=s.use('support',g=>{
    for(const d of sides)trim(g,.442*d,0,0,.149,1.081,wood)
  })
  inFrame(stand,pan.x,1.158,.149)
  const e=s.actor('e',pan.x,0,0)
  const origin=baking.localToWorld(V(0,-.706,.169))
  e.x=origin.x;e.y=origin.y;e.z=origin.z
  e.flat=tilt;e.scale=1.143
  const dish=V(-1.643,.737,1.201)
  lowTable(s,'treats',-1.647,dish.z,1.219,.618,'#dea868')
  const treats=[]
  for(let j=0;j<3;j++){
    const p=dish.clone().add(V((j-1)*.374,.037,.023))
    const g=s.use('ingredients'+j,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#ffd18a',[[0,.112],[.074,.151],[.111,.176]])
      for(let i=0;i<4;i++)disk(g,.089*cos(1.47*i),.153+.027*sin(1.7*i),.089*sin(1.593*i),.063,.059,j===0?'#693521':j===1?i%2?red:mint:ivory)
    })
    inFrame(g,...p.toArray(),1)
    halo(s,'ingredients'+j,p,over(1,j*.299,.199+j*.347),ivory,6,.242)
    treats.push(p.clone().add(V(0,.201,.041)))
  }
  const smile=over(2,.237,.74),eye=over(3,.019,.31),button=over(3,.301,.63),shoe=over(3,.61,.941)
  e.decorate=smile+eye+button+shoe
  const timing=[smile,eye,button,shoe]
  const marks=[[0,.397],[-.101,.569],[0,.022],[-.19,-.577]]
  const paint=['#fff5d8','#693521',red,ivory]
  for(const [i,u] of timing.entries()){
    if(u<.001||u>=1)continue
    const mark=baking.localToWorld(V(...marks[i],.39))
    const p=treats[[2,0,1,2][i]].clone().lerp(mark,ease(u,.063,.62))
    p.y+=.252*arc(u)
    p.x+=(i===0?.162:i===1?.059:.037)*sin(2*pi*u)
    d.lean+=.157*arc(u)
    d.yaw+=.377*arc(u)
    const w=clamp(arc(u)*1.782)
    const near=ease(u,.095,.487)*(1-ease(u,.811,1))
    d.x+=.294*near;d.z+=.251*near
    d.lean-=.215*near
    const dip=(1-near)*w
    d.yaw=mix(d.yaw,-1.072,dip)
    d.x-=.316*dip
    const grip=p.clone().add(V(-.284,i===1?-.497:-.394,.116).multiplyScalar(near))
    grasp(d,1,grip,w)
    s.after(()=>{
      const q=wrist(d,1)
      const tip=q.clone().lerp(p,ease(u,.128,.597))
      const m=s.use('sugar'+i,g=>disk(g,0,0,0,.061,.059,paint[i]))
      inFrame(m,tip.x,tip.y,tip.z+.056,w)
      const bag=s.use('piping cone '+i,g=>{
        patch(g,0,0,0,[[0,1],[-.108,.127],[-.047,.015],[-.067,-.136],[.075,-.137],[.043,.005],[.108,.127]],ivory,(o,a,r,l)=>{
          r(paint[i],-.126,.191,.256,.119)
          r('#a7623c',-.081,.038,.167,.029)
        })
      })
      const h=tip.clone().sub(q)
      bag.position.copy(q);bag.position.z+=.047
      bag.rotation.z=Math.atan2(-h.x,h.y)
      bag.scale.set(w,Math.hypot(h.x,h.y),1)
      bag.visible=bag.scale.y>.024
      halo(s,'shine'+i,mark,ease(u,.593,.956),gold,7,.267)
    })
  }
  d.joy=beat(4);c.joy=beat(4,.119,.957)
  c.lean+=.296*beat(4)
  c.nod+=.161*sin(t*6.176)*beat(4)
  arm(c,-1,.616,1.014,.237,beat(4,.214,.613),'open')
}
function oven(s){
  const {progress,over,t,beat}=s
  const {c,d}=couple(s,.734,-1.111)
  c.yaw=.612;c.look=1
  d.yaw=.139+1.284*over(1,.117,.414)
  const p=V(2.434,floor,-.391)
  const fit=over(1,.079,.447)
  const closed=over(1,.447,.661)
  const open=over(3,.377,.906)
  const angle=1-closed+open
  const door=ironRange(s,p,angle,closed,1.037)
  const plate=V(.98,1.187,.512).lerp(p.clone().add(V(0,.899,.046)),fit)
  const pan=tray(s,plate,.542,.874+.126*fit)
  d.x+=.747*arc(fit)+.167*(1-fit)+.193*arc(fit)*fit
  d.z+=.186*arc(fit)+.271*(1-fit)
  // When the lip of the tray lands on the rack, release its far
  // handle and guide the nearer edge until the tray is fully inside.
  const reach=1-over(1,.261,.383)
  for(const side of sides)grasp(d,side,plate.clone().add(V(side*.411,0,.202)),side>0?reach:1-over(1,.302,.407))
  const hot=beat(1,.626,.928)+beat(2,.069,.94)
  const crank=clamp(arc(open)*1.344+arc(closed)*1.241)
  const handle=door.localToWorld(V(-.474,.392,.207))
  d.x+=crank*.769
  d.z+=crank*.517
  d.lean+=.371*crank
  d.down+=.213*crank
  grasp(d,1,handle,crank)
  c.nod-=.242*hot
  c.shut=beat(2,.046,.596)
  c.lean+=.087*hot*sin(11.781*t)
  arm(c,-1,.143,1.378,.293,beat(2,.196,.724))
  steam(s,'spice',V(2.301,2.086,.353),hot,1.232)
  const goOut=over(4,-.012,.571)
  const where=pan.localToWorld(V(0,-.612,.119))
  const e=s.actor('e',where.x,where.z,0,where.y)
  e.flat=(1-goOut)*(.874+.126*fit)
  e.scale=.612+.388*goOut
  e.x=mix(e.x,-.181,goOut)
  e.y=mix(e.y,floor,goOut)+1.476*arc(goOut)
  e.z=mix(e.z,1.329,goOut)
  e.roll+=.451*sin(2*pi*goOut)
  e.joy=beat(4,.143,.62)
  e.fly=arc(goOut)
  e.absent=angle<.126
  e.down+=.117*arc(over(4,.529,.673))
  wave(e,1,over(5,.008,.644))
  e.yaw+=.33*sin(t*6)*beat(5,.694,.963)
  go(d,1.243,-.279,over(4,.066,.382),-.458)
  startle(c,beat(4,.277,.617)+beat(7,.063,.214))
  startle(d,beat(4,.359,.931)+beat(6,.068,.774))
  c.nod+=.376*beat(5)
  d.nod+=.419*beat(5)
  c.look=1
  point(c,1,beat(7,.31,.922))
  const run=over(8,-.074,.86)
  e.lean+=.464*arc(run)
  go(e,5.962,1.147,run,1.24)
  go(d,2.076,.674,over(8,.326,.934),1.176)
  go(c,.192,.657,over(8,.472,1.072),1.303)
}


// Boots sink a little way into the snow. The prints are laid behind the
// leading foot as it comes down, and never slide along with the runner.
function trail(s,key,p,q,u,stride=.52){
  const count=Math.ceil(p.distanceTo(q)/stride)
  const g=s.use('footprints '+key,g=>{
    for(let i=0;i<count;i++){
      const d=i%2?1:-1
      const v=p.clone().lerp(q,i/count)
      const m=disk(g,v.x,floor+.012,v.z+d*.113,.127,.064,'#b5bfdb')
      m.rotation.set(-pi/2,0,-.321*d)
    }
  })
  for(const [i,m] of g.children.entries())m.visible=i/count+.031<u
}
function boast(s,e,n,strong=false){
  const {beat,over,t}=s
  const count=beat(n,.018,.637)
  e.tilt-=.154*cos(t*3.67)*count
  e.look=-1
  e.focus-=.349*count
  arm(e,-1,.696,1.104+.191*sin(t*4.64),.134,count,'point')
  arm(e,1,.333,.689,.131,beat(n,.11,.962))
  e.nod-=.194*beat(n,.618,.929)
  e.lean-=.284*beat(n,.718,.887)
  dare(s,e,n+1,strong)
}
function dare(s,e,n,strong){
  const {over,beat}=s
  const catchMe=over(n,.228,.673)
  wave(e,-1,catchMe)
  const twirl=over(n,.387,.882)
  e.yaw+=(strong?pi*2*twirl:0)+.497*arc(twirl)
  jump(e,over(n,-.024,.268),.373)
  jump(e,over(n,.648,.999),strong?.702:.444)
  e.joy=beat(n,.686,.913)
  both(e,.691,.961,.172,beat(n,.781,.924))
}
function pant(s,o,w){
  const breath=sin(s.t*6.713+o.phase)
  o.lean+=(.459+.094*breath)*w
  o.shut=Math.max(o.shut,w*breath)
  o.nod+=.146*breath*w
  o.down+=.06*w
  both(o,.289,.604,.293,w)
}
function runner(s,ch,x,z,k=1,yaw=1.171){
  const o=s.actor(ch,x,z,yaw)
  o.scale=k;o.groundScale=k;o.run=1
  return o
}
function yard(s){
  const {over,beat,t}=s
  snow(s)
  const entry=s.sight(.242,.691,-.713)
  const e=runner(s,'e',-1.161,.561,1)
  const d=runner(s,'d',entry.x-.173,entry.z,.731)
  const c=runner(s,'c',entry.x+.238,.19,.869)
  const dash=over(1,-.089,1.066),flee=over(4,.079,.823)
  go(e,1.327,.731,dash,-.819)
  trail(s,'boy',entry,V(1.327,0,.731),.648+.352*dash,.379)
  go(d,-1.949,.637,over(2,-.317,.847),.793)
  go(c,-.263,-.15,over(1,.183,1.398),.79)
  d.scale+=.189*over(2,-.317,.847)
  point(d,1,beat(2,.011,.986))
  arm(c,1,.477,1.133,.417,beat(1,.09,.894),'open')
  c.surprise=beat(1)
  c.nod+=.283*beat(3)
  d.nod+=.229*beat(3)
  pant(s,c,beat(3,.124,.684))
  dare(s,e,3,true)
  trail(s,'road',V(1.327,0,.731),V(5.81,0,1.501),flee,.411)
  go(e,6.311,1.381,flee,1.315)
  go(c,3.601,.648,over(4,.159,1.044),1.317)
  go(d,1.972,1.297,over(4,.239,1.091),1.219)
  for(const [i,o] of [c,d].entries()){
    o.lean+=.233*arc(over(4))
    o.shut=beat(4,.45+i*.154,.502+i*.117)
    o.groundScale=o.scale
  }
}
// The workers actually leave the tools lying with the harvested straw.
function sheaf(s,key,x,z,k,turned,fallen=0){
  const g=s.use('straw '+key,g=>{
    for(let j=-5;j<=5;j++){
      const h=.819+.168*sin(1.31*j),d=group(g,.032*j,0,.054*sin(j))
      d.rotation.z=-.039*j
      trim(d,0,h*.5,0,.029,h,j%2?wool:'#b87028')
      for(let i=0;i<5;i++)disk(d,i%2?-.029:.029,h-.124+.047*i,0,.037,.079,i%2?'#ea9a33':'#ffcc6e').rotation.z=i%2?.638:-.638
    }
    for(let i=0;i<3;i++)trim(g,0,.326+i*.049,.099,.521,.055,'#b45e36',-.137+i*.074)
  })
  inFrame(g,x,floor+.183*fallen,z,k,turned)
}
function harvest(s,o,mow,i){
  const {over,beat,t}=s
  const id=o.name,d=i?1:-1
  const setDown=over(5,-.097,.219)
  const work=1-over(1,.681,1.019)
  const u=over(1,-.217,.821)
  const cycle=u*(mow?3:4.5)+.47*i
  const low=(.5-.5*cos(2*pi*cycle))*work
  const x=o.x,z=o.z
  const drop=V(x+d*.382,.127,z+.341)
  o.lean+=work*(.274+.326*low)+arc(setDown)*.647
  o.nod+=.26*work
  o.down+=.122*low+.122*arc(setDown)
  const p=V(x+d*(.371+.178*sin(2*pi*cycle)),1.179-.572*low,z+.382).lerp(drop,setDown)
  grasp(o,d,p,1-setDown)
  if(!mow)grasp(o,-d,p.clone().add(V(-.144*d,-.209,.02)),work)
  sheaf(s,id,x+d*.491,z+.606,.836,(mow?-.212:1.377)*d+mow*1.178*d*(.119*u+.881*over(1,.436,.706)),mow?u:1)
  sheaf(s,id+'stack',x-d*.311,z-.484,.981,.21*d)
  for(let j=0;j<4;j++){
    const puff=clamp(cycle-j-.464)
    sprinkle(s,id+j,x+d*.634,.204,z+.621,puff,wool,5,.43,.425)
  }
  s.after(()=>{
    const tool=s.use('harvest '+id,g=>{
      if(mow){
        trim(g,0,0,0,.071,.423,wood)
        patch(g,0,.191,0,soft([[-.038,-.021],[.256,.061],[.449,.258],[.406,.444],[.272,.246],[.005,.111]],1),'#879ca0')
      }else{
        trim(g,0,.215,0,.062,.993,wood)
        const tip=group(g,0,.702,0)
        trim(tip,0,.261,.002,.099,.603,'#ae6734')
        disk(tip,0,0,.009,.068,.073,gold)
        return {tip}
      }
    })
    const q=wrist(o,d).lerp(drop,setDown)
    inFrame(tool,...q.toArray(),1,d*mix(-.61-1.04*low,-pi/2,setDown))
    tool.scale.x=d
    if(!mow)tool.userData.parts.tip.rotation.z=mix(.986*cos(2*pi*cycle),0,setDown)
  })
}
function rail(s,p,length,angle=0){
  const g=s.use('pasture rail',g=>{
    for(const y of [.238,.569])block(g,0,y,0,length,.111,.089,'#ab6946')
    for(const d of [-1,0,1]){
      const x=d*(length/2-.091)
      block(g,x,.312,.032,.169,.881,.156,'#784027')
      disk(g,x,.767,.051,.133,.061,ivory)
      for(const y of [.313,.619])disk(g,x,y,.129,.026,.027,'#554643')
    }
    for(let i=0;i<10;i++)disk(g,(i-4.5)*length*.1,.675,.047,length*.061,.039+.016*sin(i*1.846),ivory)
  })
  return inFrame(g,...p.toArray(),1,0,angle)
}
function pasture(s,a,pig){
  const {over,t,beat}=s
  const start=over(5,-.187,.327)
  const center=V(pig?-3.15:-2.244,floor,pig?.418:.549)
  const fence=rail(s,center,pig?2.666:3.362)
  if(pig){
    const up=over(1,.21,.751),down=over(5,-.154,.023)
    a.paws=V(a.x+.39,.701,.421)
    a.climb=up-down
    a.y+=.262*a.climb
    a.seat=a.climb
    a.surprise=beat(1,.59,.927)
    a.nod+=.148*sin(t*6.04)*beat(2)
    a.focus+=.245*a.climb
    jump(a,start,1.006)
    go(a,-1.836,1.183,start,1.261)
    fence.position.x-=1.551*(1-cos(start*1.528))
    fence.position.z-=1.481*sin(start*1.528)
    fence.rotation.y=1.528*start
  }else{
    const graze=1-over(1,.649,.992)
    sheaf(s,'hay',a.x+.971,.042,.729,-1.274,1)
    sheaf(s,'pile',a.x+1.112,-.066,.581,.93,1)
    a.graze=graze*(.921+.062*sin(t*7.432))
    a.bite=graze*(.5+.5*cos(t*8.791))
    a.nod+=.059*cos(t*8.921)*graze-.174*beat(2,.045,.39)
    s.after(()=>{
      const p=mouth(a)
      const hay=s.use('chewing',g=>{
        for(const d of sides)trim(g,.128*d,0,0,.038,.417,wool,.99*d)
      })
      inFrame(hay,...p.toArray(),(1-over(2,.088,.629))*over(1,.314,.679),.121*sin(t*8.49))
    })
    // A gap in the rail opens outwards, the cow walks through it.
    fence.position.x-=1.68*(1-cos(start*1.528))
    fence.position.z+=1.68*sin(start*1.528)
    fence.rotation.y=-1.528*start
    go(a,-.28,.882,over(5,.092,.542),1.264)
  }
}
// A different member joins the chase at each stop. During the rhyme he
// names his pursuers, turning to each one as it comes into sight.
function pursuit(s){
  const {page,t,over,beat}=s
  snow(s,39)
  const queue=['','','','','','dc','dcij','dcfgij','dcfgija'][page]
  const newOnes=['','','','','','ij','fg','a','h'][page]
  const last=page===8?6:5
  const k=[0,0,0,0,0,.878,.788,.731,.681][page]
  const e=runner(s,'e',-6.47,1.074,1.016)
  const race=over(1,.372,1.122)
  const toward=page===8?2.183:2.663
  go(e,toward,1.166,race,-.624)
  trail(s,'dash',V(-5.119,0,1.074),V(toward,0,1.166),race,.406)
  boast(s,e,3,page===6||page===8)
  const lead=page===8?5.593:6.487
  const sprint=page===8?ease(t,s.span(5,.531),s.span(6,1.264)):ease(t,s.span(5,-.12),s.span(last,.921))
  go(e,lead,page===8?-1.051:.961,sprint,page===8?-.471:1.561)
  if(page===8){
    jump(e,over(5,.069,.466),.691)
    e.yaw+=(1.403-e.yaw+2*pi)*.727*arc(sprint)
  }
  e.yaw-=.46*arc(sprint)
  e.focus-=.487*arc(sprint)
  trail(s,'ahead',V(toward,0,1.166),V(lead,0,page===8?-1.051:.961),sprint,.372)
  const gap=page===8?1.026:page===7?1.168:1.283
  for(const [i,ch] of Array.from(queue).entries()){
    const animal=ch==='a'
    const o=runner(s,ch,-6.821-i*.573,-1.024,k*.923)
    const x=page===8?[-5.016,-4.253,-2.357,-1.626,-.913,-.267,.644][i]:page===7?[-4.707,-3.936,-1.133,-.204,.658,1.617][i]:page===6?[-4.63,-3.618,-2.582,-.629][i]:-4.537+i*gap
    const arrival=over(3,-.181+i*.078,.061+i*.079)
    go(o,x,-.977-.197*(i%2),arrival,.817)
    const tired=arrival*(1-over(5,.12,.516))
    if(animal)o.pant=tired
    else{
      pant(s,o,tired)
      if(ch==='c')point(o,1,beat(3,.142,.231))
    }
    const after=page===8?clamp((t-s.span(5,.397-.03*i))/(s.span(6,1.357)-s.span(5,.397-.03*i))):clamp((t-s.span(5,.028+i*.032))/(s.span(last,1.082)-s.span(5,.028+i*.032)))
    const end=page===8?-2.369+i*.936+(animal?.19:0):2.913-(queue.length-i)*gap
    const z=page===8?1.391-i*.348:(i%2?.376:-.143)
    go(o,end,z,after,1.426)
    o.yaw+=(1.385-o.yaw)*.923*arc(after)
    if(page===8)o.scale*=1-.096*after*i/6
    o.lean+=.117*arc(after)
    o.focus+=.152*arc(after)
    o.scale+=k*.079*after
    o.groundScale=o.scale
  }
  for(const [i,ch] of Array.from(newOnes).entries()){
    const pig=ch==='h'
    const farm=ch==='a'||pig
    const x=farm?pig?-3.312:-2.516:-1.738+1.914*i
    const o=runner(s,ch,x,farm?-.128:.535+.196*i,farm?1:.967,farm?1.097:.12)
    if(farm){
      o.scale=pig?1.086-.292*over(5,.037,.516):.932
      pasture(s,o,pig)
    }else harvest(s,o,page===6,i)
    const see=over(1,.693,1.034)
    o.yaw+=see*(.794+.124*i)*(1-over(5,-.031,.441))*(farm?.01:1)
    if(!farm){
      startle(o,beat(2,.02+i*.112,.243+i*.153))
      point(o,1,beat(2,.346+i*.076,.872),-.081)
      o.nod+=.121*beat(4)
    }else{
      o.tilt+=.149*sin(3.331*t)*beat(3)
      o.surprise=beat(4,.641,.97)
    }
    const join=over(5,farm?pig?.32:.53:.213,farm?pig?1.218:1.048:1.083)
    const z=pig?.278:1.114
    go(o,pig?2.183:farm?3.866:3.121+1.874*i,z,join,1.362)
    if(pig){
      const trot=over(6,-.122,1.279)
      go(o,4.467,-.811,trot,1.437)
      o.yaw+=(1.489-o.yaw)*arc(trot)
      o.scale-=.066*trot
      o.pant=beat(6)
    }
  }
}


export default function play(s){
  const act=[null,kitchen,sugar,oven,yard,pursuit,pursuit,pursuit,pursuit,forest,snap,home][s.page]
  act(s)
}
play.width=i=>[0,8.9,7.981,8.942,10.75,10.77,10.77,10.87,11.994,9.92,10.87,11.162][i]


function forest(s){
  const {t,over,beat}=s
  snow(s,27)
  const b=s.actor('b',2.564,.169,-1.039)
  const e=runner(s,'e',-5.903,.683)
  go(e,-1.53,.893,over(1,-.143,.602),.961)
  trail(s,'strides',V(-4.716,0,.688),V(-1.54,0,.883),over(1,-.143,.602),.41)
  startle(e,beat(2,.018,.334))
  e.nod+=.28*beat(2)
  e.yaw-=.848*beat(3,-.012,.978)
  boast(s,e,3,true)
  e.look=1
  e.focus+=.249*beat(3,.663,.918)
  e.nod+=.219*sin(6.691*t)*beat(6)
  e.tilt+=.172*beat(5)
  e.lean-=.288*beat(6,.06,.82)
  arm(e,1,.078,.884,.211,beat(6))
  const lift=over(8,.016,.54),stretch=over(8,.171,.601)-over(8,.756,1.023)
  b.prone=1-lift
  b.stretch=stretch
  b.shut=1-over(1,.643,.921)+.919*stretch
  b.wag=beat(2)+.579*beat(4)
  b.lick=beat(7,.381,.788)
  b.tilt+=.171*beat(5,.14,.892)
  b.focus-=.17*beat(3)
  b.nod-=.178*beat(4)+.176*beat(5)
  b.nod+=.155*stretch
  b.lean+=.089*stretch
  e.lean-=.23*stretch
  go(e,-2.347,1.017,over(8,.651,.946),1.014)
}
function snap(s){
  const {over,beat,t}=s
  snow(s,34)
  const e=runner(s,'e',-3.999,1.013)
  const b=runner(s,'b',-7.017,-.206,1.04)
  const run=over(1,-.071,1.181)
  go(e,.307,.762,run,1.132)
  go(b,-1.584,-.037,over(1,-.063,1.113),1.321)
  e.focus-=.796*beat(2)
  e.surprise=beat(2)
  const pass=over(3,.02,.528)
  go(b,1.914,.141,pass,-.968)
  jump(b,over(3,-.138,.675),1.793)
  b.wag=arc(pass)
  b.lean+=.319*beat(3,.581,.831)
  e.down+=.169*arc(pass)
  e.nod-=.537*arc(pass)
  const brake=over(3,.38,.757)
  e.x-=.417*brake
  e.roll+=.397*arc(brake)
  e.yaw-=.93*brake
  e.fly+=.986*arc(brake)
  sprinkle(s,'snow underfoot',.152,.133,1.07,brake,'#dce9fa',10,.349,.581)
  const rise=over(3,.718,1.109)-over(8,.241,.937)
  b.stand=rise
  b.haunch=.913*over(8,.226,.946)
  b.yaw+=.472*rise
  const grab=over(4,-.13,.511),letGo=over(7,.697,.979)
  const lift=grab-letGo
  b.x-=1.06*grab
  const bites=[over(5,-.184,.287),over(6,-.091,.373),over(7,.165,.918)]
  const bite=bites.reduce((v,f)=>v+arc(f),0)
  b.nod+=.23*beat(4)+.417*bite
  b.lean+=.372*arc(grab)+.199*bite
  b.lick=beat(9,.153,.537)
  b.joy=beat(9)
  b.shut+=.963*bite
  b.surprise=bite
  const gone=ease(bites[2],.394,.873)
  e.missing=.211*bites[0]+.319*bites[1]+.47*bites[2]
  e.scale=(1-.268*grab)*(1-gone)
  e.surprise=beat(4)+beat(5)+beat(6)+beat(7)
  e.fly=lift*(.481+.269*sin(9.061*t))
  e.roll+=.637*lift
  e.look=-1
  e.x+=.626*grab
  e.y+=.796*grab
  e.z+=.029*grab
  e.nod+=.353*(beat(5,.328,.831)+beat(6,.429,.819))
  e.absent=gone>.991
  // The shortening biscuit follows the actual lower jaw. The clasp keeps
  // both paws on the undecorated waist, even when the fox nods or chews.
  s.after(()=>{
    const chin=b.obj.jaw.localToWorld(V(0,.012,.359))
    const pos=V(e.x,e.y,e.z).lerp(chin,clamp(bite*1.26+gone))
    pos.x+=e.scale*.397*e.missing*bite
    pos.y-=e.scale*1.017*e.missing*bite
    e.obj.root.position.copy(pos)
    if(lift>.001){
      for(const d of sides){
        const p=e.obj.root.localToWorld(V(d*.279,.746,.047))
        grasp(b,d,p,lift)
      }
      b.obj.pose(s.now,b)
    }
    for(const [i,u] of bites.entries())sprinkle(s,'crumbs'+i,chin.x,chin.y,chin.z+.19,clamp((u-.286)*1.421),i===1?ivory:cinnamon,9,.258,.572,.67)
  })

}
function home(s){
  const {t,over,beat}=s
  snow(s,78)
  const b=s.actor('b',1.311,.566,.469)
  b.stand=1
  const rub=beat(1,.038,.526)
  b.lick=beat(1,.198,.357)
  b.joy=rub
  for(const d of sides)arm(b,d,.198,.944+.117*sin(t*10.157),.359-.109*d*sin(t*10.157),rub)
  const trot=over(1,.397,1.091)
  go(b,8.23,-.906,trot,1.629)
  b.stand-=over(1,.517,.698)
  const group='dcfgijah'
  for(const [i,ch] of Array.from(group).entries()){
    const animal=ch==='a'||ch==='h',last=i===7
    const u=ease(t,s.span(1,1.113-.117*i),s.span(2,1.011-.046*i))
    const x=[-3.818,-2.858,-1.682,-.718,.292,1.191,2.591,4.147][i]
    const z=i<=1?.862:last?.811:i%2?.487:-.159
    const k=animal?.75:i<2?.892:.716
    const o=runner(s,ch,-5.707+(i-7)*.431,-.227,k)
    go(o,x,z,u,.457+.409*animal)
    const leave=ease(t,s.span(5,-.238+i*.074),s.span(6,.021+.07*i))
    const out=1-leave
    const catchBreath=ease(u,.814,1)*(1-over(3,.026+.036*i,.511+i*.04))
    if(animal)o.pant=catchBreath
    else pant(s,o,catchBreath)
    o.sad=.617*out*beat(4)
    const pair=beat(4,.074,.941)
    if(ch==='d'){
      o.yaw+=.489*pair
      o.nod-=.163*pair
      o.joy=beat(4,.477,.893)
      grasp(o,1,V(-3.116,1.068,.934),pair)
    }
    if(ch==='c'){
      o.yaw-=1.412*pair
      o.nod+=.221*beat(3)
      const hat=over(3,.071,.386)-over(5,-.229,.032)
      arm(o,1,.316,1.836,.195,arc(hat))
      arm(o,1,.08,.933,.381,ease(hat,.436,.964))
      o.noHat=hat>.393
      s.after(()=>{
        if(!o.noHat)return
        const cap=s.use('worn cap',g=>{
          const m=o.obj.head.userData.hat.clone()
          m.visible=true;m.position.set(0,0,0);g.add(m)
        })
        const p=wrist(o,1)
        inFrame(cap,p.x,p.y+.172,p.z+.107,k*.732,-.551*hat)
        cap.rotation.x=.692*hat
      })
    }
    if(i>1){
      o.focus-=.83*pair
      o.nod+=.163*pair
    }
    go(o,-4.052+i*.372,-1.176+.132*i,leave,-2.343)
    o.scale*=1-.524*leave
    o.groundScale=o.scale
    o.run*=1-leave
    o.scale*=1-over(6,.123+i*.04,.286+i*.041)
  }
  const w=over(6,.078,.498)
  if(s.site){
    const panes=s.use('lamps at the forest edge',g=>{
      const lights=[]
      const lit=base=>{
        const m=base.clone()
        m.emissive?.set('#ffbc53')
        lights.push(m)
        return m
      }
      for(const d of sides)for(const x of sides)for(const y of sides){
        const m=trim(g,d*1.048+x*.139,.893+y*.148,0,.222,.255,'#ffe7ae')
        m.traverse(obj=>{
          if(!obj.isMesh)return
          obj.material=Array.isArray(obj.material)?obj.material.map(lit):lit(obj.material)
        })
      }
      return lights
    })
    inFrame(panes,-2.73,.095,-2.925,1.08)
    panes.visible=w>0
    for(const m of panes.userData.parts)m.emissiveIntensity=w
  }
  const window=s.site?V(-3.862,1.062,-2.882):s.sight(.157,.756,-1.728)
  halo(s,'hearth',window,w,gold,8,.471)
}
