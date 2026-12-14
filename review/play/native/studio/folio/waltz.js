import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales12b'
import {folds} from './tide.js?v=tales12b'
import {gaitAt} from '../../cast/rig.js'

const blue='#235bad',ruby='#c33224',midnight='#1f2c56',brass='#ffbd38',chestnut='#713518'
function curls(h,c,r=.1){
  for(let i=-4;i<=4;i++){
    const x=.389*sin(i*.368),y=.412*cos(i*.368)+.066
    disk(h,x,y,.042,r,r*1.094,c)
    if(Math.abs(i)<4)disk(h,x*.963,y-.081,.161,r,r*.938,c)
  }
}
function carmine(h,body,limbs,fold,name){
  const tin=name!=='prince',round=name==='round',young=name==='prince'
  if(tin){
    const top=group(h,0,.218,.019)
    const hat=round?ruby:midnight
    fold(top,0,0,0,hat,round?[[-.042,.443,.311],[.163,.432,.312],[.319,.315,.212],[.409,.101,.093]]:[[-.052,.431,.28],[.336,.466,.316],[.473,.486,.313],[.506,.414,.29]])
    fold(top,0,0,0,hat,[[-.062,.551,.391],[-.012,.542,.39]])
    fold(top,0,0,0,name==='doll'?blue:brass,[[.009,.446,.311],[.097,.464,.326]])
    if(round)fold(top,0,.446,0,brass,[[-.061,.062],[.029,.099],[.101,.061]])
    else disk(top,0,.126,.339,.084,.085,brass)
    for(const d of sides)disk(h,.374*d,-.068,-.104,.129,.204,'#854322')
  }else{
    curls(h,'#553623',.093)
    for(let i=0;i<3;i++)disk(h,-.153-i*.056,.271-.038*i,.225,.214,.067,'#553623').rotation.z=.628
  }
  for(const l of limbs){
    const d=l.s
    fold(l.arm.base,0,0,0,name==='flat'?'#4e9688':brass,[[-.05,.126,.113],[.031,.108,.095],[.065,.073,.078]])
    for(let i=0;i<3;i++)trim(l.arm.base,(i-1)*.057,-.068,.099,.016,.079,'#e79729')
    for(let j=0;j<3;j++)disk(body,.108*d,.724+.126*j,.171,.032,.035,brass)
    fold(l.foot,0,0,0,'#553322',[[.131,.085,.094],[.263,.084,.088],[.298,.097,.093]])
  }
  if(!young){
    fold(body,0,0,0,brass,[[.655,.236,.164],[.723,.237,.165]])
    trim(body,0,.687,.18,.121,.104,brass)
    trim(body,0,.687,.199,.069,.055,'#975423')
  }
}
function woodenJaw(H,h,o){
  const fold=folds(H,.58)
  const joint=group(h,0,-.143,.199)
  const gap=group(joint)
  trim(gap,0,-.077,.049,.302,.155,'#4f2320')
  const chin=group(joint,0,0,.069)
  for(const d of sides){
    trim(h,.17*d,-.226,.247,.018,.164,'#ac622b')
    disk(h,.159*d,.071,.253,.114,.021,chestnut).rotation.z=.081*d
  }
  fold(h,0,-.099,.233,'#e79552',[[-.049,.047,.072],[-.017,.052,.133],[.081,.026,.056]])
  block(chin,0,-.143,0,.281,.144,.153,'#eeae6a')
  patch(chin,0,-.059,.085,soft([[-.119,.052],[0,.022],[.119,.055],[.071,-.036],[0,-.065],[-.077,-.032]],1),'#852d20',p=>p(rose,.011,-.061,.08,.036))
  const load=group(joint,0,-.071,.147)
  const pose=o.pose
  const handle=group(o.rig.body,0,1.307,-.128)
  block(handle,0,-.032,-.206,.154,.063,.392,'#884127')
  block(handle,.282,-.046,-.327,.584,.089,.127,brass)
  o.key=group(handle,.536,.011,-.327)
  o.chin=chin;o.load=load
  o.pose=(t,b)=>{
    pose(t,b)
    const loose=b.broken||0
    const drop=(b.chew||0)+.75*loose+.354*b.level
    gap.scale.y=Math.max(.022,drop+.038)
    gap.visible=drop>.014
    handle.visible=!b.tied
    handle.rotation.z=.386*(b.chew||0)-.34*loose
    chin.position.y=-.104*drop
    chin.rotation.set(.522*drop,.173*loose,.458*loose)
    chin.position.x=.027*loose
  }
}
function neckerchief(fold,o,doll){
  const p=group(doll?o.head:o.rig.body,0,doll?-.298:1.131,doll?.031:0)
  const radius=doll?.412:.276
  fold(p,0,0,0,blue,[[-.07,radius*.866,.238],[-.027,radius,.271],[.053,radius*.961,.266],[.089,radius*.876,.235]])
  const bow=group(p,radius*.789,0,.209)
  for(const d of sides)patch(bow,0,0,-.017,soft([[0,.022],[.092,.006],[.135,-.25],[.073,-.193],[.009,-.232],[-.019,-.028]],1),d<0?shade(blue):blue).rotation.z=d*.429+.284
  disk(bow,0,0,.029,.088,.091,'#2d6bc6')
  o.knot=bow
  const pose=o.pose
  o.pose=(t,b)=>{
    pose(t,b)
    p.visible=b.tied>.004
    p.scale.set(1,b.tied||.001,1)
    bow.rotation.z=.152*sin(5.34*t)+.331*b.lean+.079*sin(12*b.walk.d)
  }
}


function blossomDress(fold,o){
  const {rig,head:h,dress}=o,locks='#683520'
  const bun=group(h,0,.161,-.296)
  fold(bun,0,0,0,locks,[[-.238,.203,.132],[-.051,.301,.209],[.184,.236,.167],[.277,.164,.104]])
  for(let i=-6;i<=6;i++){
    const a=.248*i
    disk(h,.395*sin(a),.417*cos(a)+.051,.172,.125,.069,i%2?'#6d381e':locks).rotation.z=.35-a
  }
  for(const l of rig.limbs){
    for(const d of sides)trim(l.foot,0,.176,.084,.033,.193,'#b93c5b',.697*d)
  }
  const petals=[]
  for(let j=0;j<2;j++)for(let i=0;i<10;i++){
    const a=i*pi/5+j*pi/10,r=j?.261:.341
    const g=group(dress.cloth,r*sin(a),.665+.135*j,.849*r*cos(a))
    g.rotation.y=a
    const p=patch(g,0,0,.039,soft([[-.151,-.022],[-.208,-.138],[-.125,-.236],[0,-.303],[.144,-.219],[.213,-.134],[.15,-.022],[0,.071]],1),j?'#ad4767':'#983461',(o,a,r,l)=>l('#fff2ba48',.011,[-.159,-.111],[-.091,-.221],[0,-.279]))
    petals.push({p,a,j})
  }
  const pose=o.pose
  o.pose=(t,b)=>{
    pose(t,b)
    const w=b.pirouette||0
    for(const {p,a,j} of petals)p.rotation.x=-.34-.175*j-w*(.42+.177*cos(a+t*7))
    if(w){
      const l=rig.limbs[0]
      const goal=V(-.289,.267,-.181)
      l.legError=l.leg.aim(l.support.clone().lerp(goal,w),0)
      l.leg.end.rotateY(-.071).rotateX(.621*w)
    }
  }
}
export function carver(H,spec,person){
  const o=person(H,spec)
  const {name}=spec,{head:h,rig}=o,{limbs,body}=rig,fold=folds(H,.577)
  if(name==='godfather'){
    for(const d of sides){
      for(let j=0;j<3;j++)disk(h,(.392-.024*j)*d,.141-.105*j,.011,.141,.133,j===1?'#bda58d':'#b39880').rotation.z=d*.356
      for(let j=0;j<2;j++)trim(body,d*.216,.617-.093*j,.212,.137,.032,'#662c43',d*.193)
    }
    fold(h,0,-.048,.217,'#f19b62',[[-.117,.036,.194],[-.061,.063,.189],[.097,.026,.041]])
    fold(body,0,0,0,'#883452',[[.394,.332,.235],[.943,.26,.176],[1.052,.243,.162]])
    patch(body,0,0,.246,[[-.133,.521],[0,.601],[.138,.523],[.137,1.06],[-.123,1.06]],'#d88732')
    for(let j=0;j<3;j++){
      disk(body,0,.656+.096*j,.26,.022,.021,'#603122')
      disk(body,0,1.121-.076*j,.268,.182-.032*j,.079,ivory)
    }
  }else if(name==='clara'){
    for(const d of sides){
      const curl=group(h,.362*d,-.133,-.034)
      fold(curl,0,0,0,'#985024',[[-.199,.086,.124],[-.156,.187,.204],[-.028,.192,.191],[.244,.113,.149],[.406,.046,.083]])
      disk(curl,.052*d,-.012,.147,.131,.174,'#9d5024').rotation.z=.172*d
      disk(body,.101*d,1.066,.201,.099,.076,ivory)
      trim(body,.171*d,1.011,.161,.089,.268,'#f4a571',d*-.268)
    }
    trim(body,0,.84,.178,.47,.065,'#e78b56')
  }else if(name==='fritz'){
    curls(h,'#5b3019',.13)
    for(let i=0;i<3;i++)disk(body,0,.712+.125*i,.178,.026,.027,ivory)
    for(const l of limbs)fold(l.leg.base,0,0,0,'#334368',[[-.294,.108],[-.108,.139],[.036,.117]])
  }else if(name==='fairy'){
    blossomDress(fold,o)
  }else{
    carmine(h,body,limbs,fold,name)
    if(name==='doll')woodenJaw(H,h,o)
    if(name==='prince'||name==='doll')neckerchief(fold,o,name==='doll')
  }
  return o
}

