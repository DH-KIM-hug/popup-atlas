import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales26'
import {folds} from '../tide.js?v=tales26'
import {foreground} from '../stage.js?v=tales26'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales26'
import {plate,crock,bench,bottle,butterfly} from './supper.js?v=tales26'
import {foley} from './foley.js?v=tales26'

const rice='#ffedc1',bean='#8b3027',tile='#322d32',earth='#b37136'
const plays=[null,field,field,cook,arrivals,arrivals,arrivals,fire,slip,shoreside,feast]
export default function play(s){plays[s.page](s)}
play.width=p=>p<=2?10.49:p===6||p>8?11.15:10.22
const guests=[['a',4,2],['d',4,3],['b',5,2],['h',5,3],['e',5,4],['g',6,3],['f',6,4]]
// Timings are measured within the seven short requests, including
// their separate recorded voices. No extra pause in the narration.
play.score=D=>{
  const fx=foley(D)
  for(let i=0;i<4;i++)fx(1,3,'tap',.73+i*1.243,.148,1.103-.105*(i%2))
  for(let i=0;i<3;i++)fx(2,1,'tap',.66+i*1.176,.163,1.061+.086*(i%2))
  fx(2,2,'tiger',-.447,.143)
  fx(2,3,'bonk',1.982,.232,.796)
  fx(4,1,'knock',2.417,.241)
  fx(6,2,'knock',.063,.216)
  for(const [i,[,p,l]] of guests.entries()){
    const cue=D.timeline.scenes[p-1].lines[l-1]
    const end=cue.t1-cue.t0
    fx(p,l,'gulp',cue.segs[2].t0-cue.t0+1.151,.214,.869+i*.077)
    fx(p,l,['pop','splash','thud','tap','bonk','swish','thud'][i],end-.876,.221,.956+.064*i)
  }
  fx(7,2,'creak',1.362)
  fx(7,2,'tiger_2',2.248,.149)
  fx(7,6,'pop_out',1.571);fx(7,6,'bonk',3.863)
  fx(7,7,'splash',5.739);fx(7,8,'chomp',2.057,.298,1.277)
  fx(8,3,'slide_down',2.398);fx(8,4,'thud',1.749)
  fx(8,5,'boing',2.158,.21)
  fx(8,7,'bonk',3.187,.343,.729);fx(8,8,'squeak',1.174,.19)
  fx(9,1,'thud',3.976,.251,.86)
  for(let j=0;j<3;j++)fx(9,2,'swish',.783+j*1.074,.158,.813+j*.167)
  fx(9,5,'swish',3.169);fx(9,5,'splash_big',4.316,.317)
  for(let i=0;i<7;i++)fx(10,5,'tap',.198+i*.906,.172,.796+.093*i)
}
function pod(g,d,k){
  const p=group(g)
  p.rotation.z=d*.314
  p.scale.setScalar(k)
  const ochre='#dda345'
  trim(p,0,.249,0,.032,.544,earth)
  for(const dir of sides){
    patch(p,0,.299,0,leaf(.347,.366),dir===-1?'#819139':'#a09032').rotation.z=dir*1.119
    const seed=group(p,.034*dir,.354,.035)
    seed.rotation.z=dir*.458
    patch(seed,0,0,.014,soft([[-.021,.014],[-.107,-.059],[-.127,-.215],[-.064,-.366],[.051,-.437],[.079,-.374],[.011,-.205],[.061,-.087]],2),ochre)
    for(let j=0;j<3;j++)disk(seed,-.027+.023*j,-.102-.103*j,.039,.046,.053,bean)
  }
  return p
}
function rows(s){
  const g=s.use('red bean patch',g=>{
    const plants=[]
    for(let j=0;j<13;j++){
      const x=j*.756-4.758+.104*sin(j*16.771)
      const v=pod(g,j%2?-1:1,1.061+(j%3)*.126)
      v.position.set(x,0,-1.207-.13*(j%3))
      plants.push(v)
    }
    for(let i=0;i<5;i++){
      const v=pod(g,i%2?1:-1,1.384)
      v.position.set([-4.108,-3.503,-1.068,-.312,3.978][i],0,1.191)
      plants.push(v)
    }
    return {plants}
  })
  g.position.y=floor
  for(const [j,p] of g.userData.parts.plants.entries())p.rotation.z=(j%2?.158:-.213)+.078*sin(3.031*s.now-j*.581)
  weather(s,'maple',.834,null,.72,11)
}
function hoe(s,a,u=0,dropped=0){
  const g=s.use('granny hoe',g=>{
    block(g,0,-.492,0,.064,.752,.063,'#925127')
    patch(g,0,-.49,0,soft([[-.067,.061],[.044,.061],[.231,-.226],[.128,-.213],[-.022,-.138]],1),'#575050')
  })
  s.after(()=>{
    const p=wrist(a,1)
    const place=V(-1.767,floor+.036,1.381)
    p.lerp(place,dropped);p.y+=.104*arc(dropped)
    inFrame(g,...p.toArray(),1.207,mix(.886-.524*u,1.52,dropped))
    g.rotation.x=-dropped*1.439
    if(!dropped){
      const q=g.localToWorld(V(0,.179,0))
      grasp(a,-1,q,.931)
      a.obj.pose(s.now,a)
      g.position.copy(wrist(a,1))
    }
  })
}
function field(s){
  const {page,t,over,at}=s
  rows(s)
  const first=page===1
  const a=s.actor('c',first?-3.013:-2.361,.536,1.007)
  a.twist=.159;a.focus=.289
  const start=first?at(3)+.73:at(1)+.66
  const freq=first?1.243:1.176
  const hoeing=pulse(t,start-.479,start+(first?3:2)*freq+.296,.443)
  const dig=hoeing*(.52+.48*cos(2*pi*(t-start)/freq))
  const drop=first?0:clamp((t-at(3)-1.267)/.715)
  if(first){
    const walk=over(1,.083,.601)
    go(a,-2.361,.536,walk,.878)
    a.joy=.713-.526*hoeing
    lookUp(a,.38*arc(walk))
    a.nod+=.289*s.beat(2,.056,.882)
  }
  bend(a,dig,.883)
  arm(a,1,.366,1.013-.289*dig,.324+.139*dig,1-ease(drop,0,.376),'hold')
  hoe(s,a,dig,drop)
  if(hoeing){
    const q=(t-start)/freq
    if(q>=0) sprinkle(s,'loose dirt',-1.604,.167,1.071,clamp((q%1)*2.857),earth,5,.414,.341)
  }
  if(first){
    music(s,'hum',V(a.x-.213,1.885,a.z),over(3,.259,.941),4)
    return
  }
  const appear=over(2,-.118,.411),growl=s.beat(2,.039,.342),back=over(5,.539,1.04)
  const tiger=s.actor('i',6.373,-.557,-1.389)
  go(tiger,1.314,.177,appear,-1.176)
  tiger.absent=appear<.09||back>.964
  tiger.angry=1-s.over(5,.041,.372)
  tiger.roar=growl+.487*s.beat(2,.659,.917)
  tiger.focus=.061;tiger.nod-=.164*growl;tiger.lean+=.171*s.beat(2,.612,.966)
  tiger.wag=.744
  tiger.nod+=.239*arc(over(5,.159,.58))
  go(tiger,6.282,-.671,back,1.437)
  const flinch=pulse(t,at(2)+3.29,at(3)+1.261,.502)
  startle(a,flinch)
  a.sad=over(2,.475,.832)
  a.surprise=Math.max(a.surprise,flinch)
  const tremble=s.over(3,.147,.531)-s.over(5,.554,.961)
  a.tilt+=.042*sin(23.71*t)*tremble;a.down+=.054*Math.abs(sin(t*17))*tremble
  a.shut=.834*s.beat(3,.119,.348)
  const plead=over(4,-.266,.451)-over(5,.573,.881)
  if(drop>0)both(a,.11,1.254,.263,drop*(1-plead)*(1-back),'open')
  both(a,.066,1.033,.349,plead,'hold')
  bend(a,arc(over(5,.021,.528)),.714)
  a.focus+=.227*s.over(6,0,.317)
  if(back===1)arm(a,-1,.139,1.164,.309,.85)
}

const left=-3.933,right=-2.804,jar=-1.721,gate=3.624,cookX=-3.214
function soup(s,key,p,k=1,fill=1,turn=0,pan=false){
  const g=s.use('red bean pot '+key,g=>{
    const fold=folds(s.H,.521)
    const c=pan?'#302930':'#9c5c37'
    fold(g,0,0,0,c,[[0,.19],[.055,.282],[.18,.382],[.318,.404]])
    fold(g,0,0,0,pan?'#544b4a':'#f0b776',[[.253,.41],[.296,.411]])
    const porridge=group(g,0,.327,0)
    fold(porridge,0,0,0,'#822b2b',[[-.013,.399],[.017,.38]])
    const balls=[]
    for(let i=0;i<8;i++){
      const m=group(porridge,.273*sin(i*2.406)*(1-i*.066),0,.257*cos(i*2.406)*(1-i*.073))
      fold(m,0,0,0,i%3?'#aa3934':rice,[[-.027,.035],[.036,.041],[.066,.026]])
      balls.push(m)
    }
    if(pan)for(const d of sides)block(g,d*.423,.209,0,.126,.051,.083,tile)
    return {balls,porridge}
  })
  inFrame(g,...p.toArray(),k,turn)
  const {balls,porridge}=g.userData.parts
  porridge.visible=fill>.011
  porridge.scale.setScalar(fill)
  for(const [i,b] of balls.entries())b.position.y=.022*sin(3.372*s.t+i*1.227)
  if(pan)steam(s,'soup '+key,V(p.x,p.y+.327*k,p.z),.776,1.016,1.685)
  return g
}
function door(s,open=0,shake=0){
  const g=s.use('kitchen door',g=>{
    const width=1.532
    // Carry the planked wall right down to the sill. The threshold was
    // out in the middle of the unbroken kitchen floor.
    board(g,0,0,-.082,width,2.615,'#243559',(o,a,r,l)=>{
      for(let i=-2;i<=2;i++)o('#55698c',i*.39,.246,.487,.461+.223*cos(2.4*i))
      r('#bccae7',-.82,0,1.64,.269)
      for(let i=0;i<15;i++)o(ivory,.74*sin(i*1.47),.475+1.852*(i%7)/7,.014)
    })
    block(g,0,0,.063,1.749,.061,.317,'#704026')
    for(const d of sides){
      block(g,.827*d,0,0,.181,2.811,.248,'#60331f')
      for(let j=-1;j<=1;j++)trim(g,.828*d+.035*j,1.311,.127,.008,2.546,'#83452b',.016*j)
    }
    block(g,0,2.521,.016,2.012,.207,.298,'#513023')
    const hinge=group(g,.773,0,.099)
    for(let j=0;j<6;j++)block(hinge,-.127-.256*j,.012,0,.254,2.499,.061,j%2?'#753e26':'#80482c')
    for(const y of [.36,1.929]){
      trim(hinge,-.758,y,.057,1.522,.106,'#512b24')
      for(let j=0;j<5;j++)disk(hinge,-.134-j*.299,y,.075,.029,.029,tile)
    }
    disk(hinge,-1.289,1.117,.073,.127,.131,'#2c252b')
    disk(hinge,-1.289,1.112,.097,.077,.079,'#743e27')
    trim(hinge,-1.288,1.237,.129,.06,.121,tile)
    return {hinge}
  })
  const y=s.sight(.831,.646,-.731).y
  inFrame(g,gate,y,-.731)
  g.userData.parts.hinge.rotation.y=1.371*open+.048*shake*sin(19.724*s.now)
}
function kitchen(s,open=0,shake=0){
  door(s,open,shake)
  const g=s.use('two stoves',g=>{
    block(g,-3.347,0,-.167,2.263,.681,.981,'#bd7846')
    block(g,-3.347,.654,-.153,2.344,.086,1.048,'#e8ba76')
    for(const x of [left,right]){
      patch(g,x,0,.352,soft([[-.329,0],[-.34,.356],[-.261,.519],[-.041,.57],[.196,.559],[.346,.413],[.346,0]],1),'#522d22')
      patch(g,x,0,.393,soft([[-.248,0],[-.253,.244],[-.208,.414],[0,.496],[.209,.409],[.264,.241],[.251,0]],1),'#2b1b1d')
      for(let i=-1;i<=1;i++){
        const stick=group(g,x+.081*i,.067,.479)
        stick.rotation.y=.282*i
        block(stick,0,0,0,.078,.074,.441,'#794629')
        trim(stick,0,.042,.224,.072,.061,'#edac55')
      }
      for(const i of sides)for(let j=0;j<3;j++)disk(g,x+.432*i,.144+j*.19,.324,.093,.072,j%2?'#a46949':'#824932')
    }
    for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
      const stick=group(g,-1.286+.204*i+.094*j,.091+.167*j,-.274)
      stick.rotation.x=pi/2
      folds(s.H)(stick,0,0,0,'#67432d',[[-.209,.097],[.208,.098]])
      disk(stick,0,.228,0,.079,.079,'#d6a470').rotation.x=-pi/2
    }
  })
  g.position.y=floor
  for(const [i,x] of [left,right].entries()){
    flame(s,'hearth '+i,V(x,floor+.109,.47),.631+.117*cos(9.687*s.now+i))
    soup(s,'boil '+i,V(x,floor+.748,-.153),1.123,1,0,true)
  }
  const gourd=s.use('muldok',g=>{
    const fold=folds(s.H,.531)
    fold(g,0,0,0,'#774633',[[0,.196],[.06,.258],[.469,.399],[.783,.385],[.916,.332],[.97,.275]])
    for(const [y,width] of [[.081,.272],[.73,.407],[.783,.399],[.924,.32],[.976,.308]])fold(g,0,0,0,'#9b623d',[[y,width],[y+.027,width]])
    fold(g,0,0,0,'#5383bb',[[.993,.277],[1.005,.282]])
    const lip=group(g,0,1.018,.259)
    trim(lip,0,0,0,.413,.053,'#a26444')
    return {lip}
  })
  inFrame(gourd,jar,floor,-.093)
}
function blocklessStep(s){
  const g=s.use('hearth step',g=>block(g,0,0,0,1.489,.341,.675,'#96664b'))
  inFrame(g,cookX,floor,-.932)
}
function cook(s){
  const {at,t,over}=s
  kitchen(s)
  const a=s.actor('c',cookX,-.778,.321,.41)
  blocklessStep(s)
  const stir=.88-.478*over(2,.086,.398)+.57*over(3,.131,.486)-.574*over(5,.141,.832)
  a.nod+=.187+.041*sin(t*5.06)
  a.lean+=.151*stir
  const sob=over(2,.207,.56)
  a.cry=sob*(1-over(3,.087,.576))+.749*s.beat(5,.26,.937)
  a.sad=.42+.503*sob
  const wipe=s.beat(2,.531,.883)+s.beat(5,.251,.648)
  a.shut=wipe
  a.tilt+=.027*sob*sin(14*t)
  const p=V(right+.164*cos(3.773*t),1.185+.021*cos(7.546*t),-.142+.134*sin(3.773*t))
  const q=V(a.x+.171,1.562+.048*sin(3.773*t),-.436)
  grasp(a,1,q)
  arm(a,-1,.12,.977,.331,1,'hold')
  arm(a,-1,.199,1.408,.331,wipe,'hold')
  const look=s.beat(1,.01,.638)+s.beat(3,.191,.76)+s.beat(5,.698,.997)
  a.focus+=.631*look
  a.yaw+=.324*look
  s.after(()=>{
    const grip=wrist(a,1)
    const ladle=s.use('long spoon',g=>{
      block(g,0,-.027,0,.049,1.022,.056,wood)
      disk(g,0,.991,.019,.113,.132,'#b36c38',o=>o('#77432c',.008,.015,.084,.104))
    })
    const to=grip.clone().lerp(p,.682+.318*stir)
    to.y-=.062
    axis(ladle,grip.clone().lerp(to,-.32),to)
  })
  for(let i=0;i<8;i++){
    const u=(t*.323+i*.187)%1
    const p=s.sight(.484+.202*((i*.391)%1),.1+.253*u,-2.746)
    const flake=s.use('outside '+i,g=>disk(g,0,0,0,.032,.031,ivory))
    inFrame(flake,...p.toArray(),arc(u))
  }
  if(t>at(4))steam(s,'extra boil',V(left+.126,1.193,.183),s.beat(4,.042,.817),1.388,1.26)
}

const yardX=-1.273,hostX=-.913,strawX=1.765,rackX=2.878,arrivalZ=1.237
function yard(s,snow=.512){
  hanok(s,'halmi',V(-3.814,floor,-1.653),1.112,false,1,0,.136)
  const roof=s.use('snow caps',g=>{
    const edge=(x,n,k)=>Array.from({length:n},(_,j)=>[(j*2/(n-1)-1)*x,k(j)])
    const snow=soft([...edge(1.709,33,j=>-.256-.143*cos(j*2.173)-.071*sin(j*3.767)),...edge(1.608,21,j=>.148+.037*cos(j*1.379)).reverse()],2)
    patch(g,0,2.322,.191,snow,'#f9f2f5').rotation.x=-.902
    const ledge=soft([...edge(1.921,27,j=>-.046-.064*sin(j*2.813)-.034*cos(j*1.364)),...edge(1.941,27,j=>.053-.012*cos(j*4.272)).reverse()],1)
    patch(g,0,1.626,1.029,ledge,'#fff7ef').rotation.x=-.756
    for(let i=-2;i<=2;i++)disk(g,i*.349+.663,.107,1.017,.429,.168+.024*i,'#dad9f7')
  })
  inFrame(roof,-3.814,floor,-1.653,1.112,0,.136)
  onggi(s,-1.763,-1.328,.891)
  if(snow)weather(s,'snow',snow,null,.109,29)
}
function hiding(s,ch,yardView=false){
  const o=s.actor(ch,0,0,0)
  switch(ch){
    case 'a': Object.assign(o,{x:right,y:.192,z:.418,scale:.553,folded:1});break
    case 'd': Object.assign(o,{x:jar-.06,y:.915,z:-.279,yaw:.434,scale:.481});break
    case 'b': Object.assign(o,{x:.012,z:1.815,flat:1});break
    case 'h': Object.assign(o,{x:1.283,z:1.685,y:-.226,folded:1,yaw:-.242});break
    case 'e': Object.assign(o,{x:gate-.229,y:2.789+s.sight(.831,.646,-.731).y-floor,z:-.704,folded:1,yaw:-.447});break
    case 'g': Object.assign(o,{x:strawX,z:.693,yaw:-.418,folded:1,curl:1});break
    case 'f': Object.assign(o,{x:rackX+.379,z:-1.048,folded:1,yaw:-.15,lean:-.146});break
  }
  if(yardView)o.wiggle=.376
  return o
}
function cracks(s){
  const g=s.use('crack',g=>patch(g,0,0,0,[[.321,0],[.194,.077],[.099,.039],[-.046,.062],[-.361,-.025],[-.051,.012],[.068,-.013],[.213,.031]],'#7d492f'))
  inFrame(g,1.264,floor+.009,1.686)
  g.rotation.x=-1.553
}
function stroll(o,u,kind){
  if(u<=0||u>=1)return
  if(kind==='a'){
    const a=4*pi*u
    o.roll=a
    o.x+=.236*sin(a);o.y+=.236*(1-cos(a))+.086*Math.abs(sin(3*pi*u))
    o.folded=arc(u)
    o.yaw=-.152-.527*(1-arc(u))
  }
  if(['b','h','e'].includes(kind)){
    const h=kind==='h'?.243:kind==='e'?.113:.19
    const spring=(u*(kind==='e'?3:5))%1
    o.y+=arc(spring)*h
    o.down+=.081*(1-arc(spring))*arc(u)
    o.tilt+=.16*sin(spring*pi*2)
    o.yaw=-.587+.059*sin(u*pi*2)
  }
  if(kind==='g'){
    o.curl=1-.493*arc(u)
    o.roll=.138*sin(5*pi*u)
    o.y+=.421*arc(u)+.129*Math.abs(sin(7*pi*u))
    o.yaw=-.396-.16*arc(u)
  }
}
function refuge(s,o,u){
  const ch=o.ch
  const end=hiding(s,ch)
  s.cast[ch]=o
  const fold=ease(u,.572,.972)
  go(o,end.x,end.z,u,end.yaw)
  if(ch==='a'||ch==='d'){
    const dash=ease(u,.143,.895)
    o.y=mix(floor,end.y,u)+(ch==='a'?.406:1.206)*arc(dash)
    o.z+=.849*arc(u)
    if(ch==='a')o.roll=pi*2*u
    else {
      o.swim=arc(u);o.nod+=.562*fold
      splash(s,'water pot',V(jar,1.09,-.079),clamp((u-.893)*9.4),.419)
    }
    o.scale=mix(1,end.scale,fold)
  }
  if(ch==='b'){
    jump(o,u,.416)
    o.flat=fold
  }
  if(ch==='e'){
    o.y+=2.711*u+1.051*arc(u)
    o.tilt+=.246*sin(u*pi*2)
  }
  if(ch==='h'){
    o.y+=.511*arc(u)-.304*fold
    o.roll=2*pi*u
  }
  o.folded=(end.folded||0)*fold
  if(ch==='f')o.lean-=.146*fold
  if(ch==='g'){o.curl=1-.418*arc(u);o.y+=.243*arc(u)}
}
function sip(s,ch,guest,fill,slurp,p,reach,k=.492){
  const high=ch==='f'||ch==='g'
  const q=ch==='d'?head(guest,0,-.162,.432):head(guest,0,-.076,.1)
  q.x-=.139-.066*slurp
  q.z+=.053
  q.y-=.156*(1-.297*slurp)
  if(high)q.y-=.114*(1-slurp)
  const cup=p.lerp(q,reach)
  const tilt=slurp*-.517
  soup(s,'helping '+ch,cup,k,fill,tilt)
  if(fill>.087)steam(s,'warm bowl '+ch,V(cup.x-.088,cup.y+.192,cup.z),fill*.454,.366,1.2)
  if(guest.obj.rig&&reach>.669){
    const weight=ease(reach,.669,.962)
    for(const d of sides)grasp(guest,d,cup.clone().add(V(.164*d,.077,.015)),weight)
    guest.obj.pose(s.now,guest)
  }
}
function arrivals(s){
  const {t,at,page,sc,over,beat}=s
  const outside=page===6
  const x=outside?yardX:hostX
  const enter=outside?over(1,.036,.827):page===4?over(1,.036,.736):1
  const a=s.actor('c',outside?-3.568:-2.044,outside?-.505:.843,.481)
  go(a,x,.969,enter,1.005)
  const hope=page===4?.609*over(2,.533,.944):page===5?.603+.383*over(3,.412,.923):1
  a.joy=.633*hope
  a.sad=.761*(1-hope)
  const knock=page===5?beat(1,.598,.897):outside?beat(2,.01,.293):beat(1,.628,.899)
  lookUp(a,.646*knock)
  a.tilt-=.11*knock
  if(outside)yard(s)
  let open=0
  if(page===5&&t>at(3))cracks(s)
  for(const [ch,p,l] of guests){
    if(p>page||outside!==(p===6))continue
    if(p<page){hiding(s,ch);continue}
    const {t0,t1,segs}=sc.lines[l-1]
    const arrive=segs[1].t0,listen=segs[2].t0
    open=Math.max(open,pulse(t,t0+.015,t0+1.018,.549))
    if(t<t0-.207)continue
    if(t>t1-.842){
      const h=hiding(s,ch,outside)
      const peek=pulse(t,t1-.724,t1-.296,.257)
      h.tilt+=.138*peek;h.wiggle=peek
      if(outside){
        h.nod+=.652*beat(6,.38,.919)
        h.tilt-=.121*beat(7,.211,.723)
      }
      continue
    }
    const start=outside?4.995:3.613
    const o=s.actor(ch,start,outside?-.361:-1.108,-.738)
    const walk=ease(t,t0+(outside?-.119:.156),arrive-.079),bow=arc(ease(t,arrive-.241,arrive+.487))
    const ask=pulse(t,arrive+.142,listen-.381,.447)
    go(o,x+({d:1.598,f:1.604,g:1.722}[ch]||1.372),arrivalZ,walk,ch==='d'?-.976:-.396)
    if(!outside){
      o.y+=(s.sight(.831,.646,-.731).y-floor)*(1-ease(walk,.027,.183))
      o.z=mix(-1.108,.116,ease(walk,0,.106))
      o.z=mix(o.z,arrivalZ,ease(walk,.106,1))
      o.absent=t<t0-.15
    }
    stroll(o,walk,ch)
    o.wiggle=ask
    o.nod+=.76*bow-.337*ask
    o.lean+=.294*bow-.149*ask
    o.tilt+=.113*ask*sin(t*4.563)
    const give=pulse(t,listen-.16,listen+.749,.862),accept=ease(t,listen-.325,listen+.575)
    const slurp=pulse(t,listen+.903,listen+1.269,.331)
    const leave=ease(t,Math.min(listen+1.761,t1-2.691),t1-.876)
    const fill=1-ease(t,listen+.623,listen+1.493)
    const lift=ease(t,arrive-.663,arrive+.443)
    a.nod+=.146*walk+.136*bow
    a.yaw+=.193*give
    a.tilt-=.059*ask
    bend(a,give,ch==='f'?.626:1.143)
    both(a,.199,1.002-.179*give,.383+.077*give,lift*(1-ease(t,listen+.182,listen+1.127)),'hold')
    a.shut=slurp*.391
    a.joy+=.347*slurp
    if(lift>0&&t<listen+1.94){
      o.eat=slurp
      o.lean-=.112*accept+.128*slurp
      o.nod-=.257*slurp
      o.shut=slurp
      s.after(()=>sip(s,ch,o,fill,slurp,between(a).add(V(0,-.094,0)),accept,.554*lift*(1-ease(t,listen+1.473,listen+1.924))))
    }
    if(leave>0){
      refuge(s,o,leave)
      lookUp(a,(ch==='e'?.861:.323)*arc(leave))
      if(ch==='a'||ch==='d'){a.yaw-=1.432*ease(leave,.217,.733);a.look=1-2*leave}
    }
  }
  if(!outside)kitchen(s,open,knock)
  if(page===5){
    const refill=over(5,.062,.58)
    go(a,-2.486,1.088,refill,-1.767)
    if(refill>0){
      const dip=beat(5,.493,.689),raise=over(5,.813,.989)
      bend(a,dip,.77)
      a.yaw+=2.232*raise
      both(a,.208,1.112+.109*raise,.453,refill,'hold')
      s.after(()=>soup(s,'extra bowl',between(a).add(V(0,-.094,0)),.586*refill,over(5,.511,.686)))
    }
  }
  if(outside){
    const wipe=beat(5,.134,.52),close=over(5,.486,.925)
    a.cry=wipe*.616;a.shut=wipe
    arm(a,1,.195,1.368,.37,wipe,'hold')
    both(a,.126,1.129,.339,close,'hold')
    a.nod+=.152*close+.092*sin(4.033*t)*beat(7,.312,.894)
    a.lean+=.247*close
    a.yaw-=.19*beat(6,.08,.953)
  }
}

// Two pieces of the printed cutaway. The burst opens BEHIND the
// puppets so the room never disappears during a comic beat.
function impact(s,key,p,u,k=1){
  if(u<=0||u>=1)return
  const g=s.use('burst '+key,g=>{
    for(let j=0;j<18;j++){
      const col=['#203265','#ed6529','#ffe5b4'][j%3]
      const r=j%2?1.151:.822
      const v=patch(g,0,0,0,[[.023,.092],[-.174,.871*r],[-.023,1.117*r],[.199,.954*r]],col)
      v.rotation.z=j*pi/9
    }
    for(let j=0;j<5;j++){
      const a=j*2*pi/5+.442
      const v=patch(g,1.251*cos(a),1.271*sin(a),.043,petal(5,0,0,.099,.126,.209),'#ffcc2b')
      v.rotation.z=.62*a
    }
  })
  const bloom=ease(u,0,.172)*(1-ease(u,.554,1))
  inFrame(g,p.x,p.y,p.z-.84,k*bloom,.154*sin(u*3.131))
  halo(s,key,V(p.x,p.y,p.z+.024),u,'#ffdb38',7,k*.768)
}
function pop(s,tiger){
  const {t,at}=s
  const a=hiding(s,'a')
  const start=at(6)+1.571,hit=at(6)+3.863
  const launch=clamp((t-start)/(hit-start)),away=ease(t,hit+.086,hit+.977)
  const u=launch<.55?.623*(1-(1-launch/.55)**2):.623+.377*((launch-.55)/.45)**2
  const glow=pulse(t,start-.377,start,.916)
  a.y+=.152*glow
  a.tilt=.14*glow*sin(t*18.1)
  a.scale+=.484*ease(u,0,.53)
  a.folded=1-away
  a.roll=2*pi*u+pi*2*away
  a.surprise=arc(u)
  a.joy=away
  a.yaw=.487*away
  if(u<=0)return
  s.after(()=>{
    const target=head(tiger,.206,.017,.448)
    const p=V(right,.324,.46).lerp(target,u)
    p.x-=1.142*arc(u);p.y+=1.225*arc(u);p.z+=.187*arc(u)
    p.lerp(V(-3.718,floor+.349,1.651),away)
    p.y+=.756*arc(away)
    a.obj.root.position.add(p.sub(head(a,0,-.073,-.293)))
    impact(s,'hot chestnut',target,clamp((t-hit+.104)/.872),.776)
  })
}
function jara(s,tiger,u,up,grab,release){
  const d=hiding(s,'d')
  d.scale+=.573*up
  d.yaw+=1.401*up
  d.x-=.711*up
  d.y+=.308*up
  d.swim=.873*up
  d.rear=.287*up
  d.bite=.94*up-.713*grab
  d.nod-=.244*up
  d.focus=.133*up
  d.tilt=.169*up*sin(s.t*10.529)
  d.shut=grab
  if(up<=0)return
  s.after(()=>{
    const tip=head(d,0,-.162,.423)
    const p=tiger.obj.lip.getWorldPosition(V())
    d.obj.root.position.addScaledVector(p.clone().sub(tip),grab)
    if(release){
      const dest=V(-2.082,floor,1.329)
      d.obj.root.position.lerp(dest,release)
      d.obj.root.position.y+=.516*arc(release)
    }
    impact(s,'water nip',p,u,.811)
  })
}
function hideInCorner(s,a,u){
  const spring=arc(u)
  go(a,1.675,-.467,u,-.814)
  a.toes=spring
  a.tilt+=.085*sin(u*6*pi)
  a.look=1-2*u
  both(a,.146,1.157,.263,u,'hold')
}
function fire(s){
  const {at,over,beat,t}=s
  hiding(s,'b');hiding(s,'h');hiding(s,'e');cracks(s)
  const night=over(2,-.137,.338)
  dim(s,.174*night,'#1f214d')
  const incoming=over(2,.236,.966),near=over(4,.526,.924),tiptoe=over(5,.01,.849)
  kitchen(s,beat(2,.251,.713,.742),beat(2,.128,.213))
  const a=s.actor('c',3.361,-.468,-1.123)
  go(a,-.806,-.488,over(1,-.067,.627),.895)
  a.sad=.669*beat(1,.687,.951)+.433*beat(2,.102,.797)
  a.tilt+=.026*sin(t*12.32)*night
  startle(a,beat(2,.409,.626))
  a.shut=beat(3,.613,.883)
  both(a,.087,1.096,.392,beat(3,.062,.951),'hold')
  const direct=beat(4,.201,.745)
  a.yaw-=1.187*direct
  point(a,-1,direct,-.262)
  a.nod+=.171*direct
  hideInCorner(s,a,tiptoe)
  const i=s.actor('i',3.923,-.912,-.774)
  go(i,1.238,.629,incoming,-1.173)
  i.absent=incoming<=.022
  i.roar=beat(2,.384,.654)+.324*beat(3,.129,.713)
  i.wag=incoming*(1-near)
  i.nod+=.086*beat(3,.384,.792)-.19*i.roar
  i.angry=night*(1-near)
  i.stand=.943*beat(3,.281,.765,.539)
  go(i,-1.668,1.098,near,-1.721)
  i.z+=.271*arc(near)
  const crouch=over(4,.883,1.056)
  const hit=at(6)+3.863,raise=ease(t,hit-.042,hit+.691)
  const dip=ease(t,at(7)+4.979,at(7)+5.739)
  const snap=at(8)+2.057,flinch=ease(t,snap-.056,snap+.794)
  i.lean+=.651*crouch*(1-raise)+.11*dip*(1-flinch)
  i.nod-=.136*crouch*(1-raise)+.085*beat(5,.158,.751)
  i.flat=.213*crouch*(1-raise)
  i.focus+=.643*crouch*(1-raise)-.089*raise
  i.stand+=raise*(1-over(7,.356,.525))+flinch
  i.sad=raise
  i.surprise=Math.max(pulse(t,hit+.044,hit+.639,.135),flinch)
  i.cry=raise*(1-dip)+flinch
  i.shut=pulse(t,hit+.056,at(7)+1.76,.221)+.756*pulse(t,snap+.053,snap+.54,.158)
  i.shake=.691*beat(7,.006,.31)+flinch*.428
  i.eyeCover=pulse(t,hit+.683,at(7)+2.061,.379)
  i.yaw+=.907*raise
  i.x+=.163*raise
  const wash=over(7,.389,.786)
  go(i,-.558,.387,wash,-1.954)
  if(wash>0)i.yaw=mix(-.814,-1.954,wash)
  i.focus+=.646*wash-.783*flinch
  i.yaw+=1.159*flinch
  i.x+=.056*flinch
  i.z+=.57*flinch
  i.look=-1
  const water=V(jar,1.107,-.061)
  if(dip>0)s.after(()=>{
    const delta=water.clone().sub(i.obj.lip.getWorldPosition(V()))
    i.obj.head.position.addScaledVector(i.obj.frame.worldToLocal(delta.add(i.obj.frame.getWorldPosition(V()))),dip*(1-flinch))
  })
  splash(s,'wash',water,s.progress(7,1.077,5.664),.821)
  const jumpOut=ease(t,snap-.693,snap+.038)
  jara(s,i,clamp((t-snap+.074)/.838),jumpOut,ease(t,snap-.378,snap-.009),0)
  pop(s,i)
  if(t>at(6)){
    a.surprise=beat(6,.727,.964)+beat(8,.421,.671)
    a.joy=.617*beat(7,.452,.898)
    a.lean+=.247*beat(7,.148,.642)
  }
}

function slip(s){
  const {at,t,over,beat,progress}=s
  dim(s,.174,'#1f214d')
  const out=over(8,.434,.993)
  kitchen(s,over(8,.072,.587),beat(7,.585,.734))
  cracks(s)
  const a=s.actor('c',1.675,-.467,-.814)
  const avoid=over(5,.547,.93)
  go(a,-.614,-.667,avoid,.797)
  a.surprise=beat(1,.168,.619)+beat(3,.696,.967)+beat(5,.437,.749)
  a.joy=over(7,.674,.916)
  both(a,.096,1.151,.316,1-out,'hold')
  a.nod+=.326*beat(4,.489,.868)
  const nut=s.actor('a',-3.718,1.651,.487)
  nut.joy=.674
  nut.wiggle=.417
  jump(nut,over(4,.485,.823),.341)
  const i=s.actor('i',-.502,.957,-.795)
  const lower=over(1,.652,1.043),back=over(2,.303,.913)
  i.shake=beat(1,.173,.661)+beat(2,.084,.294)
  i.stand=1-lower
  i.sad=1;i.cry=1-over(2,.41,.75)
  i.focus=-.226+.223*lower
  i.x-=.72*lower
  i.z+=.774*lower
  i.yaw-=.442*lower
  const release=over(1,.59,.897)
  jara(s,i,0,1,1,release)
  const turtle=s.cast.d
  turtle.swim*=1-release;turtle.rear*=1-release;turtle.tilt*=1-release
  turtle.yaw-=1.052*release
  go(i,-.548,1.731,back,-1.237)
  i.yaw=-.795-.442*lower
  i.look=-1
  const slideAt=at(3)+2.398,downAt=at(4)+1.749
  const slip=ease(t,slideAt-.078,slideAt+1.911)
  const fall=clamp((t-at(4)-.637)/1.112)
  const sprawl=ease(t,downAt-.299,downAt+.064)
  const w=slip*(1-sprawl)
  i.x+=1.106*slip
  i.z-=.243*slip
  i.wag=1.142*arc(slip)
  const rise=arc(clamp((t-slideAt)/(downAt-slideAt)))
  i.roll=-w*(.344+.288*rise)
  i.x+=.699*sin(i.roll)
  i.y+=.692*(1-cos(i.roll))+.59*rise+.16*arc(fall)
  i.back=rise
  i.shut=beat(4,.451,.721)
  i.surprise=Math.max(w,.566*beat(5,.048,.32))
  const b=hiding(s,'b')
  const squish=pulse(t,at(3)+1.073,slideAt+.09,.539)
  const up=over(3,.698,.86)
  b.flat=1-up
  b.shut=squish
  b.scale=1+.14*squish;b.y-=.029*squish
  b.x-=1.196*up;b.y+=.237*arc(up)
  b.yaw=.249*up;b.joy=.68*up
  if(slip>0){
    impact(s,'oops',V(.009,.316,1.883),clamp((t-slideAt+.041)/.869),.734)
    sprinkle(s,'mud flakes',.037,.237,1.848,progress(3,1.727,2.394),'#7e3c20',8,.544,.769)
  }
  const h=hiding(s,'h')
  const surprise=at(5)+2.158,hop=clamp((t-surprise)/1.408)
  const poke=ease(t,surprise-.293,surprise+.047)
  const spring=ease(hop,0,.211)
  i.flat=sprawl*(1-spring)
  i.dizzy=sprawl*(1-poke)
  i.down+=.121*arc(ease(t,downAt,downAt+.383))
  i.y+=1.249*arc(hop)
  i.roll+=.477*sin(hop*2*pi)
  i.fly=arc(hop)
  i.back+=.614*arc(hop)
  i.surprise+=arc(hop)
  i.cry+=spring
  i.shut+=.911*arc(hop)
  i.yaw+=2.076*hop
  h.y+=.311*poke
  h.tilt=.165*sin(t*4.115)*poke
  h.folded=1-poke
  impact(s,'hop',V(h.x,.674,h.z),clamp((t-surprise+.087)/.847),.748)
  sprinkle(s,'puff',i.x,.223,i.z,progress(4,1.044,1.708),'#e6a255',11,.378,1.781)
  stars(s,'fall',V(-.314,1.312,1.642),clamp((t-downAt)/(surprise-downAt)),3,gold,.562)
  const scurry=over(6,.612,.989)
  go(i,2.534,.052,scurry,1.165)
  i.wag+=.357*scurry
  i.run=1
  const e=hiding(s,'e')
  const hit=at(7)+3.187
  const drop=clamp((t-hit+.925)/.925)**2,off=ease(t,hit+.163,hit+1.079)
  e.wiggle=pulse(t,hit-1.739,hit-.552,.37)
  e.tilt=.152*e.wiggle*sin(t*11.452)
  e.roll=-1.382*off
  e.folded=1-.5*off
  i.dizzy+=ease(t,hit-.029,hit+.294)
  i.cry*=1-off
  i.bump=ease(t,hit+.312,hit+.727)
  i.down+=.199*arc(ease(t,hit-.023,hit+.493))
  i.flat+=.812*pulse(t,hit+.183,hit+.714,.229)
  i.shut+=pulse(t,hit+.049,hit+.213,.104)
  const stagger=over(8,.021,.971)
  go(i,3.478,-.694,stagger,2.752)
  if(stagger>0){
    const yaw=1.165+1.587*stagger
    i.yaw=yaw+.312*sin(t*6.28)*arc(stagger)
    i.x+=.292*arc(stagger)*sin(t*6.28)
    i.tilt+=.248*sin(t*6.28)*arc(stagger)
    i.shake=.403
    i.focus=-.181*arc(stagger)
    i.scale=1-.142*out
    i.absent=out>.982
  }
  if(drop>0)s.after(()=>{
    const crown=head(i,0,.455,.034)
    e.obj.root.position.lerp(crown,drop)
    e.obj.root.position.lerp(V(2.017,.423,1.07),off)
    e.obj.root.position.y+=.693*arc(off)
    impact(s,'mortar',crown,clamp((t-hit+.084)/.691),1.099)
    stars(s,'whirl',head(i,0,.759,0),clamp((t-hit)/6.873),4,gold,.712)
  })
}

function coast(s){
  const g=s.use('winter strand',g=>{
    const navy='#15224e',water='#20558a'
    patch(g,0,0,-3.88,rect(18,10,0,-2),navy,null,0,61)
    for(let j=0;j<19;j++){
      patch(g,7.781*sin(j*2.139),2.198+2.863*Math.abs(cos(j*4.533)),-3.816,petal(4,0,0,.031,.054,j%3?.082:.129),j%3?'#fdcf71':'#fff8eb')
    }
    const moon=s.sight(.771,.221,-3.71)
    disk(g,...moon.toArray(),.832,.832,'#fcdd9c',o=>{
      o('#fee3ac',.356,.119,.148,.113)
      o('#f1d494',-.407,-.097,.189,.224)
      o('#f5d499',-.234,-.407,.097,.08)
    })
    for(const [x,y,k] of [[-2.596,3.349,.854],[1.042,2.85,1.106],[5.711,3.267,.699]]){
      const q=group(g,x,y,-3.548)
      patch(q,0,0,0,soft([[-1.736,0],[-1.41,.221],[-.891,.128],[-.832,.511],[-.221,.62],[.19,.11],[.682,.362],[.923,.041],[1.436,-.093]],2),'#324069')
      q.scale.setScalar(k)
    }
    for(const d of sides){
      const p=group(g,d*6.105,1.491,-3.017)
      p.scale.x=d
      patch(p,0,0,0,soft([[-3.514,-.082],[-2.73,.372],[-2.377,.349],[-1.577,.824],[-1.087,.826],[-.688,.987],[.692,.459],[1.038,.113],[2.513,.012],[2.471,-.811]],1),'#1b304a')
      for(let j=0;j<11;j++){
        const h=group(p,-2.822+j*.33,.132+.544*sin(j*.33),.071)
        patch(h,0,0,0,leaf(.891,.373+.213*cos(j*3.742)),'#1c4047')
      }
    }
    patch(g,0,0,-3.151,rect(17,2.943,0,-1.604),'#233f74',null,0,73)
    patch(g,0,0,-2.218,rect(17,1.453,0,-.572),water,null,0,73)
    const ripples=[]
    for(let i=0;i<42;i++){
      const lunar=i<12
      const p=disk(g,0,0,-2.854+(i%4)*.274,lunar?.124+.039*i:.053+(i%9)*.06,lunar?.026:.022,lunar?'#ffdf9a':i%3?'#759bbd':'#345a92')
      ripples.push(p)
    }
    const floor=patch(g,0,.154,0,rect(18,9,0,-4.5),'#216999',null,0,66)
    floor.rotation.x=-pi/2
    const bank=patch(g,0,.199,0,soft([[-7,-4],[-7,3.018],[-4.33,2.297],[-1.92,1.178],[-1.694,.462],[.072,.12],[.349,-.71],[1.792,-1.459],[1.494,-1.841],[2.629,-2.946],[4.331,-4]],1),'#dfb882',(o,a,r,l)=>{
      for(let j=0;j<67;j++)o(j%2?'#ca9663':'#fff0bc',-3.973+3.025*sin(j*2.442),-.838+1.833*cos(j*3.733),.061+.053*cos(2.376*j),.036)
    },0,84)
    bank.rotation.x=-pi/2
    const trunk=group(g,-5.497,.026,-.674)
    const bend=folds(s.H)
    for(let j=0;j<11;j++){
      const x=.896*(j/11)**1.519
      bend(trunk,x,.349*j,0,j%2?'#8a572f':'#a46b3a',[[0,.222-.006*j],[.229,.207-.006*j],[.421,.161-.006*j]]).rotation.z=-.246
    }
    const fronds=[]
    for(const d of sides)for(let k=0;k<4;k++){
      const m=group(trunk,.857,3.787,.018*(4*d+k))
      const x=k*-.416+.266
      m.scale.x=d
      patch(m,0,0,0,soft([[0,0],[.497,.482],[1.157,.498],[1.748,.228],[2.232,-.302],[1.706,-.301],[1.644,-.456],[1.487,-.208],[1.352,-.321],[1.251,-.159],[1.114,-.439],[.996,-.178],[.695,-.393],[.561,-.189]],1),k%2?'#335854':'#215458')
      fronds.push({m,x,d})
    }
    for(let j=0;j<7;j++)patch(trunk,.238,0,.31+.049*j,leaf(.882,1.083+.478*sin(4.612*j)),j%2?'#3f6542':'#3a7947').rotation.z=.456*(j-3)
    return {ripples,fronds}
  })
  for(const [i,m] of g.userData.parts.ripples.entries()){
    const u=i<12?i/12:(i-12)/30
    const f=s.now*2.144+i*3.413
    m.position.x=(i<12?3.317+(u*.711+.061)*sin(i*8.457):6.321*cos(i*7.412))+.153*sin(f)
    m.position.y=1.314-.946*u+.028*cos(f)
    m.scale.x=.837+.307*sin(f)
  }
  for(const {m,x,d} of g.userData.parts.fronds)m.rotation.z=d*(x+.052*sin(s.t*2.374+x*1.616))
  for(let j=0;j<4;j++)surf(s,'crest '+j,V(.173+1.169*j,.21+.039*sin(j+s.t*3.241),-.41+.774*j),1.191,'#3475a2')
}
function shoreside(s){
  const {at,t,over,step,progress,beat}=s
  const departure=at(5),sea=t>=departure+1.293
  if(sea)coast(s)
  else yard(s,.258)
  const unroll=over(1,.119,.477)
  const charge=over(1,.028,.63),thump=at(1)+3.976,fall=ease(t,thump-.601,thump)
  const stitch=over(2,.018,.986),swish=step(2,3.23,.086)
  const lock=step(3,.772,.058),tug=beat(4,.071,.934)
  const lift=step(5,.817,.298),walk=step(5,1.697,1.318),throwAt=at(5)+3.169
  const swing=pulse(t,throwAt-.27,throwAt-.103,.298)
  const release=clamp((t-throwAt)/1.147)
  const dive=ease(release,.81,.99)
  const float=ease(t,throwAt+1.321,throwAt+2.041)
  const f=hiding(s,'f',true)
  const come=over(3,.629,1)
  go(f,1.166,-.384,come,-.18)
  f.folded=1-come;f.scale=1+.268*come
  f.carry=lift*(1-ease(release,.163,1))
  f.lean=-.146+.275*come-.236*lift+.151*swing+.273*arc(release)
  f.yaw+=.274*lift
  if(sea){
    f.x=-2.659;f.z=.299;f.y=.227;f.yaw=.275
    go(f,-1.126,.456,walk,.391)
    f.yaw=.194+.118*arc(walk)+.129*release
    f.lean+=.241*release*(1-float)
    f.nod-=.214*arc(release)
  }
  const hand=lift*(1-ease(release,.026,.24))
  const x=sea?f.x+.048+.047*arc(walk):mix(strawX,.941,unroll)
  const z=sea?f.z+.993:mix(.693,.748,unroll)
  const g=s.actor('g',x,z,-.418*(1-unroll)+.366*stitch)
  g.scale=.991+.254*unroll
  g.inside=unroll
  g.curl=1-unroll+.966*stitch+.034*lock
  g.folded=1
  g.y+=lift*(.827+.056*sin(11.11*t)*arc(walk))+.104*arc(unroll)
  g.y+=.073*arc(stitch)*Math.abs(sin(swish*3*pi))
  g.y+=.036*beat(3,.006,.896)*Math.abs(sin(t*7.491))
  g.roll=-.071*sin(6*pi*stitch)-.052*sin(t*9.369)*tug
  g.shut=tug
  g.joy=lock
  if(sea){
    g.y+=.158
    g.x-=.415*swing
    g.y+=.162*swing
    g.roll+=.227*swing
    g.yaw=.371
  }
  g.x=mix(g.x,2.083,release)
  g.y=mix(g.y,-.33,release)+1.569*arc(release)
  g.z-=.61*release
  g.roll-=pi*2*release
  const goBack=over(6,.189,.723)
  g.y+=.547*float
  g.x-=2.403*goBack+.765*float*(1-goBack)
  g.scale-=.37*goBack
  g.curl-=.476*float*(1-goBack)
  g.inside-=goBack
  g.joy=lock
  if(release>0){
    g.x+=.823*sin(g.roll);g.y+=.823*(1-cos(g.roll))
  }
  if(hand>0){
    for(const d of sides)grasp(f,d,V(g.x+.533*d,g.y+.903,g.z-.452),hand)
  }
  if(release>0)f.wiggle=Math.max(release*(1-goBack),0)
  const i=s.actor('i',-3.358,-.281,1.217)
  go(i,g.x-.324,.765,charge,-1.407)
  if(charge>0&&charge<1)i.yaw=1.217-2.624*ease(charge,.714,.994)
  i.dizzy=1-stitch;i.shake=.421*(1-fall)
  i.bump=1-stitch;i.sad=stitch
  i.flat=fall;i.down+=.055*arc(ease(t,thump,thump+.316))
  i.wrapped=ease(stitch,.222,.977)
  i.scale=1-.126*stitch
  i.cry=lock
  i.wag=arc(charge)
  i.y+=.109*unroll
  i.yaw-=.164*stitch
  if(stitch>0){
    i.x+=.029*stitch
    i.y=mix(i.y,g.y+.286,stitch)
    i.z=mix(i.z,g.z+.121,stitch)
    i.nod-=.103*sin(t*2.274)*lock
    i.tilt+=.092*tug*sin(8.26*t)
    i.roll=g.roll
    i.yaw+=g.yaw
    i.focus+=.233*stitch
    const bind=stitch*(1-ease(t,throwAt+1.151,throwAt+1.901))
    // One coordinate frame from the reed the tiger lies on. The head
    // protrudes through the near open end even during a full turn.
    s.after(()=>{
      if(bind<=0)return
      const joint=g.obj.body,root=i.obj.root
      root.position.lerp(joint.localToWorld(V(-.321,.317,.013)),bind)
      root.quaternion.slerp(joint.getWorldQuaternion(root.quaternion.clone()),bind)
      i.obj.frame.rotation.y-=g.yaw*bind
    })
  }
  if(fall>0)sprinkle(s,'snow cloud',i.x,.281,.819,clamp((t-thump)/.924),'#dad9fc',11,.867,1.193)
  if(sea){
    splash(s,'tiger in',V(2.166,.284,1.949),clamp((t-throwAt-.973)/1.693),1.721)
    const swim=over(6,.011,.857)
    const stroke=ease(t,throwAt+1.09,throwAt+2.012)
    i.yaw=mix(i.yaw,1.199,stroke)
    i.z=mix(i.z,1.163-.48*swim,stroke)
    i.x=mix(i.x,2.605+3.477*swim,stroke)
    i.scale=mix(i.scale,1.194-.744*swim,stroke)
    i.flat*=1-stroke
    i.swim=stroke
    i.wrapped=stitch
    i.y=mix(i.y,-.392+.177*sin(s.now*5.31)+.258*swim,stroke)
    i.focus-=.237*stroke
    i.surprise=stroke
    for(let j=0;j<6;j++){
      const p=progress(6,.754,.923*j)
      splash(s,'paddling '+j,V(i.x+.224,.29,i.z+.268),p,.577-.326*swim)
    }
    if(dive>0){
      const wave=s.use('blue breaker',g=>{
        const w=[]
        for(let j=0;j<=30;j++){
          const p=j/30
          w.push([-1.623+p*3.246,(-.074+.166*sin(19*p)+.051*cos(39*p)+.448)*arc(p)**.66])
        }
        for(const [j,c] of [ivory,'#245d9b'].entries())patch(g,0,0,j*.03,soft([[...w[0]],...w.slice(1).map(([x,y])=>[x,y*(1-.15*j)]),[1.613,-.32],[-1.603,-.32]],1),c)
      })
      inFrame(wave,i.x+.101*sin(5*t),.147,i.z+.799,(1.096-.491*swim)*dive)
    }
    i.absent=swim>.99
    if(goBack>0){
      go(f,-.881,.073,goBack,.737)
      f.yaw=.404+.333*goBack
      f.wiggle=.66*goBack
      f.nod+=.271*goBack
    }
  }
}

function feast(s){
  const {t,at,over,beat,progress}=s
  yard(s,.348)
  const gather=over(1,.071,.98)
  const run=over(3,.015,.572)
  const hold=over(3,.514,.763)-over(4,.616,.976)
  const serve=over(5,-.035,.116)
  const a=s.actor('c',-3.108,-.184,.467)
  go(a,-2.526,.061,gather,.773)
  go(a,-.274,.273,run,.127)
  a.joy=.673+.32*run
  a.run=.748
  a.nod+=.181*hold+.079*sin(t*3.941)*beat(4)
  a.shut=hold
  a.tilt-=.092*hold
  a.lean+=.31*hold
  a.z+=.201*hold
  a.down+=.19*hold
  const hooray=beat(2,.069,.274)
  both(a,.597,1.421,.226,hooray,'open')
  jump(a,over(2,.061,.238),.157)
  both(a,.459,.663,.372,hold,'hold')
  both(a,.173,1.064,.401,serve,'hold')
  const seats=[-3.954,-2.936,-1.746,-.821,.565,1.853,3.617]
  const close=[[-.678,.966],[-1.614,1.048],[.143,.976],[.864,1.086],[1.448,.674],[2.521,.464],[3.788,.277]]
  const reunion=over(3,.331,.739)-over(4,.693,1.038)
  const sipTime=at(5)+6.499
  const lastEat=pulse(t,sipTime+.497,sipTime+1.616,.497)
  if(serve>0)s.after(()=>{
    soup(s,'halmi supper',between(a).add(V(0,-.083,.013)),.473*serve,1-.78*lastEat,-.308*lastEat)
  })
  a.lean+=.207*lastEat
  a.nod+=.134*lastEat
  if(lastEat>0)both(a,.172,1.324,.403,lastEat,'hold')
  for(const [j,[ch]] of guests.entries()){
    const dir=j<4?1:-1
    const arrive=over(1,.073*(j%3),.759+.09*(j%3))
    const o=s.actor(ch,[-4.414,-4.31,-3.826,-3.259,-2.89,1.818,3.154][j],[-.053,.595,.35,.894,.73,.714,-.968][j],dir*.317)
    const dest=V(seats[j],floor,[.851,.797,.663,.99,1.123,.553,.318][j])
    go(o,dest.x,dest.z,arrive,dir*.313)
    o.z+=.813*arc(arrive)
    if(j<5)stroll(o,arrive,ch)
    if(j<5)o.scale=.476+.524*ease(arrive,.046,.472)
    if(reunion>0){
      go(o,close[j][0],close[j][1],reunion,dir*.376)
      o.yaw=dir*(.313-.224*reunion)
      o.walk.d=o.walk.total*reunion
      if(t>at(4))o.walk.dir+=pi
      o.y+=.347*hold*(ch==='a'||ch==='b')
    }
    const named=at(5)+.198+j*.906
    const call=clamp((t-named+.049)/.707)
    const toss=over(2,.017+j*.038,.166+j*.038)
    if(ch==='d'){
      o.rear=arc(toss)*.844+arc(call)*.876
    }else{
      jump(o,toss,ch==='f'?.193:.422)
      jump(o,call,.279)
    }
    const cheer=Math.max(arc(toss),arc(call))
    o.joy=.728
    o.shut=hold
    o.wiggle=cheer
    o.tilt+=.115*cheer*sin(t*7.493)
    if(['a','b'].includes(ch)&&hold>0)s.after(()=>{
      grasp(a,ch==='a'?-1:1,head(o,.148*(ch==='a'?-1:1),.067,-.033),hold)
      a.obj.pose(s.now,a)
    })
    halo(s,'guest '+ch,V(o.x,o.y+o.obj.height*.79,o.z),call,gold,5,.414)
    const eat=pulse(t,sipTime+.279+.039*j,sipTime+1.458+.113*j,.426)
    const first=beat(2,.621+j*.025,.707+j*.028)
    const bowl=over(2,.23,.502)-over(2,.908,1.033)+serve
    if(bowl>0){
      const w=Math.max(first,eat)
      o.eat=w
      o.shut=Math.max(o.shut,w)
      o.lean-=.16*w
      const amount=1-.884*(over(2,.663,.918)*(1-serve)+ease(t,sipTime+.182,sipTime+1.518))
      const p=V(dest.x,floor+.011,dest.z+([.416,.699,.412,.482,.525,.732,.375][j]))
      if(ch==='d')p.x+=.191
      const lift=(beat(2,.562+j*.023,.787+j*.028)+pulse(t,sipTime-.091+.029*j,sipTime+1.758+.094*j,.586))*bowl
      s.after(()=>sip(s,ch,o,amount,w,p,lift,.462*bowl))
    }
  }
}


