import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales29'


import {pad} from '../repertory/landmarks.js?v=path1'

const young='abc',pads=[0,1,4]
function pool(s,night=false,front=false){
  const points=night?[[236,302],[383,306],[524,307],[670,306],[813,299]]:[[170,324],[333,324],[497,324],[661,324],[826,324]]
  const seats=points.map(([x,y],i)=>{
    if(!s.site)return s.sight(x/1000,y/562.5,-.931)
    const p=pad(i)
    return V(p.x,p.y,p.z)
  })
  const close=s.sight(.518,.762,.571)
  if(s.site)close.set(.181,.129,1.142)
  if(front){
    const pad=lotus(s,'front',close,1.331,false)
    if(s.page===6){
      const onWater=s.over(3,.493,.611)-s.over(3,.788,1.026)
      pad.position.x-=1.481*onWater
      pad.position.z-=.873*onWater
      pad.position.y+=.179*onWater
      pad.rotation.y=-.981*onWater
      pad.rotation.z=-.137*onWater
    }
    close.y+=.043
  }
  for(const d of sides){
    reed(s,d,s.sight(d<0?.043:.957,.955,1.341),d<0?.812:.631,night)
    if(!night)lotus(s,'foreground'+d,s.sight(d<0?.301:.734,.838,1.472),d<0?.803:.671,true,d<0?'#ffadbd':ivory)
  }
  if(!night){
    const cross=.51+.331*sin(.492*s.now)
    skimmer(s,s.sight(cross,.233+.047*cos(2.37*s.now),-.61),.432)
  }else{
    for(let j=0;j<14;j++){
      const a=s.use('lights '+j,g=>{
        patch(g,0,0,0,petal(4,0,0,.053,.061,.457),j%2?gold:ivory)
      })
      inFrame(a,...s.sight(.094+j*.064,.112+.072*cos(j*5.4),-1.04).toArray(),.627+.447*cos(s.t*2.423+j))
    }
  }
  return {seats,close}
}
function at(s,ch,p,face=0){
  return s.actor(ch,p.x,p.z,face,p.y)
}
function sprawl(o,w){
  for(const d of sides)arm(o,d,.832,1.162,.312,w)
  o.shut=w;o.nod-=.222*w
}
function stretch(s,o,i,w){
  const p=V(o.x,o.y,o.z)
  sprawl(o,w)
  o.croak=.293*w
  if(w>0)ring(s,'yawn'+i,p,s.over(3,.012+i*.076,.58+i*.076),.951)
}
function sunrise(s){
  const {seats}=pool(s)
  const {t,over,beat,progress}=s
  const m=at(s,'d',seats[2],-.459)
  m.focus+=.731*over(2,.191,.883)
  const warn=beat(4,.153,.881)
  m.tilt+=.098*sin(t*4)*warn
  arm(m,1,.694,1.142,.281,warn)
  m.yaw+=.979*over(4,.628,.986)
  m.nod+=.18*beat(5)
  halo(s,'sun',s.sight(.644,.101,-.966),over(2,-.137,.406),gold,12,.731)
  for(let i=0;i<3;i++){
    const p=seats[pads[i]]
    const o=at(s,young[i],p,i===2?-.374:.315)
    const wake=over(3,-.026+i*.067,.176+i*.067)
    o.sleep=1-wake
    const drool=s.use('dream'+i,g=>{
      disk(g,0,0,0,.114,.109,'#9bd5dc',o=>o('#e9ffff',-.036,.047,.041,.028))
    })
    s.after(()=>{
      const q=o.obj.anchor.getWorldPosition(V())
      inFrame(drool,q.x+.088,q.y+.026,q.z+.071,(.793+.171*cos(t*3+i))*o.sleep)
    })
    const u=over(2,.138+i*.079,.663+i*.085)
    const dew=s.use('morning'+i,g=>{
      disk(g,0,0,0,.093,.104,'#69ccda',o=>o(ivory,-.029,.03,.042,.032))
    })
    const r=p.clone().add(V(.085+.638*u,.117-.144*u*u,.24))
    const fall=over(2,.642+i*.08,.941+i*.08)
    inFrame(dew,...r.toArray(),.811*(1-fall),.638*u)
    ring(s,'drops'+i,r,fall,.38)
    stretch(s,o,i,beat(3,.134+i*.126,.421+i*.137,.331))
    o.shut+=beat(3,.671+i*.067,.701+i*.067,.088)
    o.nod+=.252*beat(4,.521+i*.064,.623+i*.069)
    o.focus+=.28*beat(4,.21,.478)*(i<2?1:-1)
    const leave=over(5,[.021,.233,.11][i],[.665,.998,.821][i])
    const dir=i===2?1:-1
    if(s.site){
      hops(o,V(.64+i*1.232,.153,.171+i*.584),leave,3-i,.723,.819)
      continue
    }
    hops(o,V(6.61*dir,.227,.781-.907*i),leave,i===1?3:2,.762+.212*i)
    o.absent=leave>=1
  }
}
function meadow(s,weight=1){
  for(const d of sides){
    const grass=s.use('daisy'+d,g=>{
      for(let j=-3;j<=3;j++){
        const a=group(g,.152*j,.034,.03*j)
        const h=.923+.194*sin(3.784*j)
        patch(a,0,0,0,leaf(.166,.879),j%2?fern:inks.leaf)
        trim(a,.047,h*.5,.039,.026,h,'#317542')
        patch(a,.037,h,.041,petal(8,0,0,.208,.194,.198),j%3?ivory:'#f57347')
        disk(a,.043,h,.068,.061,.062,gold)
      }
    })
    inFrame(grass,4.682*d,0,1.183,.762*weight)
    grass.children.forEach((a,j)=>a.rotation.z=.224*(3-j)+.122*sin(s.now*2.741+j*.286))
  }
}
const kids=i=>V(-2.34+.839*i,floor,i===1?1.32:.525-.238*i)
function surprise(s){
  const {over,beat,t}=s
  meadow(s)
  const u=over(3,-.032,.879)
  const ox=s.actor('e',8.174,-.56,-1.338)
  go(ox,1.879,-.592,u,-1.07)
  ox.absent=u<.016
  ox.light={all:0}
  ox.nod+=.168*beat(4)
  for(let i=0;i<3;i++){
    const p=kids(i),o=s.actor(young[i],s.site?-4.317+i*.934:-5.084-i*.692,p.z,.792)
    hops(o,p.clone().add(V(-1.01,0,.113)),over(1,-.063+.061*i,.732+.081*i),2,.743)
    hops(o,p,over(2,.093*i,.756+.094*i),3,.972,.583)
    o.joy=beat(2)
    o.surprise=over(3,.371+i*.079,.612+i*.08)
    o.gaze=o.surprise
    o.nod-=.441*o.surprise
    o.down+=.094*beat(4)
    o.tilt+=.176*beat(4,.021+.062*i,.62+.061*i)
    halo(s,'jump'+i,V(o.x,o.y+.804,o.z),over(4,.084*i,.427+.091*i),gold,5,.316)
  }
}
function clues(s){
  const {t,over,progress,beat}=s
  const reveal=over(5,-.041,.183)
  meadow(s,1-reveal)
  const ox=s.actor('e',1.879,-.592,-1.07)
  const tail=beat(2,.046,.954),hoof=beat(3,.008,.926),horn=beat(4,.031,.957)
  ox.light={all:reveal,tail,hoof,horn}
  ox.wag=tail
  ox.nod+=.166*beat(1)-.181*horn+.297*reveal
  ox.tilt+=.124*horn*sin(t*3.164)
  ox.joy=beat(5,.326,.866)
  for(const [i,d] of sides.entries()){
    const u=progress(3,.771,.011+i*.863)
    ox.stamp=(ox.stamp||0)+d*arc(u)
    const drop=progress(3,.855,.612+i*.863)
    ox.down+=.091*arc(drop)
    s.after(()=>{
      const p=ox.obj.legs.find(l=>l.fore&&l.d===d).hoof.getWorldPosition(V())
      halo(s,'hoof'+i,p.clone().add(V(0,.071,.227)),drop,ivory,6,.315)
      sprinkle(s,'dust'+i,p.x,p.y,p.z,drop,'#f7cb6d',9,.297,.671)
      halo(s,'horn'+i,ox.obj.tips[i].getWorldPosition(V()),over(4,.085+.116*i,.617+.126*i),gold,7,.475)
    })
  }
  for(let i=0;i<3;i++){
    const o=at(s,young[i],kids(i),.583)
    o.surprise=1;o.gaze=1-hoof*1.747
    o.nod-=.451-.693*hoof+.094*horn
    o.focus+=.233*sin(t*4)*tail
    for(let j=0;j<2;j++)jump(o,progress(3,.53,.528+j*.863+.063*i),.224)
    const cover=beat(5,.158,.468)
    for(const d of sides)arm(o,d,.334,1.106,.366,cover)
    o.shut=cover
    hops(o,V(s.site?-4.042+i*.934:-6.614,floor,.797+i*.289),over(5,.457+.071*i,.931+.041*i),2+i,.623)
  }
}


function home(s){
  const {over,beat,t,progress}=s
  const {seats}=pool(s)
  const m=at(s,'d',seats[2],.431)
  for(let i=0;i<3;i++){
    const p=seats[pads[i]]
    const dir=i===2?1:-1
    const o=s.actor(young[i],s.site?.629+1.219*i:6.133*dir,s.site?.26+.626*i:.537-.437*i,s.site?-.829:-.862*dir)
    const u=over(1,i===1?-.093:.118,.742+.116*i)
    hops(o,p,u,i===1?3:2,.791+.116*i,i===2?-.454:.418)
    o.croak=(.722+.226*cos(t*9+i))*beat(1,.648,.966)
    ring(s,'splash'+i,p,over(1,.733+i*.122,1.02+i*.125))
    const shake=beat(3)
    o.roll+=.076*sin(26*t+i)*shake
    o.down+=.079*sin(19.429*t+i)*shake
    o.surprise=1-over(4,.068,.739)
    o.sad=beat(3)
    o.nod-=.241*beat(2)
    if(i===0){
      jump(o,progress(2,.82,.086),.368)
      sprawl(o,beat(2,.168,.817))
      o.shut=0
    }
  }
  m.focus-=.962*over(1,.421,.898)
  m.tilt+=.211*beat(2,.216,.97)-.229*beat(3,.211,.845)
  jump(m,progress(4,.851,.385),.334)
  for(const d of sides)arm(m,d,.499,.661,.41,beat(4))
  m.nod-=.211*beat(4)
}
function larger(s){
  const {over,beat,t,progress}=s
  const {seats,close}=pool(s,false,true)
  const m=at(s,'d',seats[2],-.381)
  hops(m,close,over(1,.217,.683),1,.653,-.121)
  const first=over(2,.58,.923),a=over(3,.069,.292),b=over(3,.368,.619),c=over(5,.346,.828)
  const d=over(7,-.073,.476)
  m.puff=.163*first+.206*a+.224*b+.276*c+.27*d
  m.blow=clamp(arc(first)+arc(a)+arc(b)+arc(c)+.326*m.puff+.551*d)
  m.nod-=.227*m.blow
  m.shut=beat(3)+beat(5)
  m.roll+=.033*d*sin(19*t)
  m.angry=beat(4)+beat(6)
  m.focus+=.418*beat(6)
  m.tilt+=.163*beat(4)
  ring(s,'bounce',close,over(1,.609,.997),1.22)
  for(const [i,w] of [first,a,b,c,d].entries()){
    for(const side of sides)if(arc(w)>0){
      const air=s.use('inhale'+side+i,g=>{
        for(let j=0;j<3;j++){
          const q=group(g,0,j*.12,.025*j)
          trim(q,0,0,0,j===1?.278:.189,.043,ivory)
        }
      })
      inFrame(air,m.x+side*(.667+1.018*(1-w)),m.y+.727+.836*m.puff,m.z+.436,arc(w),side*.369)
    }
  }
  for(let i=0;i<3;i++){
    const p=seats[pads[i]],o=at(s,young[i],p,i===2?-.491:.394)
    o.surprise=.819*m.puff
    o.gaze=.569*m.puff
    o.nod-=.158*m.puff
    if(i===1||i===2){
      const line=i===1?4:6
      jump(o,progress(line,.842,.214),.54)
      for(const d of sides)arm(o,d,.664,.946,.249,beat(line,.096,.438))
      o.focus+=.181*sin(13.29*t)*beat(line,.496,.943)
    }
  }
}
// Give the loose balloon a centre of rotation at the belly, rather
// than whirling the feet round the edge of an invisible circle.
function flight(s){
  const {over,beat,t}=s
  const {seats,close}=pool(s,false,true)
  const m=at(s,'d',close)
  const burst=over(1,-.034,.308),up=over(1,0,.646)
  const gust=over(2,-.154,.989)
  const spin=over(3,-.047,.466),fall=over(3,.341,.629)
  const rise=over(3,.617,.995)
  const path=u=>V(close.x+2.649*up-5.778*u+3.129*spin+.972*sin(2*pi*u),close.y+1.887*up+.358*sin(u*4*pi)-2.383*fall+.496*rise-.294*arc(spin),close.z-.42*arc(up)+.213*sin(u*2*pi))
  const p=path(gust)
  p.y+=.131*sin(t*6.1)*(up-fall)
  const flying=up-fall
  m.puff=1.139-.516*up-.438*gust-.185*fall
  m.roll=-.645*up+1.407*ease(gust,0,.183)+.256*sin(7*pi*gust)-(.762+2*pi)*spin
  const pivot=.582+m.puff*.316
  m.x=p.x+pivot*sin(m.roll)
  m.y=p.y+pivot*(1-cos(m.roll))
  m.z=p.z
  m.fly=.901*flying
  m.blow=1-burst
  m.surprise=burst-rise
  m.shut=arc(fall)
  const dizzy=beat(4,.01,.466)
  m.dizzy=dizzy
  m.tilt+=.193*sin(t*7)*dizzy
  m.joy=over(4,.446,.72)
  m.down+=.057*sin(t*11.127)*m.joy
  for(const d of sides)arm(m,d,1.157+.351*m.puff,.991+.597*m.puff,.297,flying)
  halo(s,'burst',close.clone().add(V(0,.829,.382)),burst,'#ffd246',24,1.576)
  if(gust>0&&gust<1){
    const trail=s.use('puffs',g=>{
      for(let j=0;j<9;j++)disk(g,0,0,0,.107,.084,j%2?ivory:sky)
    })
    for(const [j,q] of trail.children.entries()){
      const a=clamp(gust-.021*(j+1))
      q.position.copy(path(a));q.position.y+=.31+.088*sin(t*13+j);q.position.z-=.18
      q.scale.setScalar(arc(gust)*(1-.09*j))
    }
  }
  const splashAt=close.clone().add(V(0,.056,.463))
  const wet=fall-over(3,.831,.962)
  const current=s.use('landing pool',g=>{
    for(let j=0;j<3;j++){
      const p=disk(g,0,.031*j,0,.937-j*.106,.397-.042*j,['#7acddd','#207dab','#269bb6'][j])
      p.rotation.x=-pi*.5
    }
    for(const d of sides)patch(g,d*.312,.042,.116,leaf(.265,.502),'#4ab8d0').rotation.z=-.712*d
  })
  if(wet>.02&&!s.site){
    const sill=[[.447,.799],[.48,.803],[.529,.807],[.58,.797],[.588,.868],[.446,.879]]
    foreground(s,'under ripples',sill,1.305)
  }
  inFrame(current,...splashAt.toArray(),wet)
  const land=over(3,.519,.783)
  splash(s,'fall',splashAt,land,1.56,'#aadffa')
  ring(s,'pond',close,over(3,.579,1.13),1.808)
  stars(s,'stars',V(m.x,m.y+1.583,m.z),over(4,-.069,.517),4,gold,.529)
  const duck=at(s,'g',seats[3],-.932)
  duck.surprise=arc(up)+arc(fall)
  duck.flap=.617*arc(up)+.839*arc(fall)
  duck.nod-=.262*flying
  for(let i=0;i<3;i++){
    const o=at(s,young[i],seats[pads[i]],.166)
    o.look=clamp((p.x-o.x)*.428+.5)*2-1
    o.yaw=.47*o.look
    o.nod-=.337*flying
    o.surprise=1-over(4,.142,.581)
    o.joy=m.joy
    jump(o,s.progress(1,.621,.04+i*.156),.374)
    jump(o,over(3,.5+.029*i,.773+.021*i),.316)
  }
}
function contest(s){
  const {over,beat,progress,t}=s
  meadow(s)
  const ox=s.actor('e',2.914,-.437,-1.167)
  const m=s.actor('d',s.site?-3.217:-6.053,s.site?1.624:.734,.827)
  hops(m,V(-2.355,floor,1.446),over(1,.021,.631),2,.718,.643)
  ox.kneel=over(2,-.083,.334)-over(3,.419,.836)
  ox.joy=beat(2,.051,.21)
  ox.nod+=.113*sin(5.63*t)*beat(2,.329,.842)
  m.nod-=.244*beat(2)
  m.joy=beat(2,.773,.991)
  const leap=over(3,.109,.819)
  hops(m,V(.549,floor,1.521),leap,1,2.469,.623)
  const attempt=over(4,-.216,.214)
  jump(ox,attempt,.093)
  ox.fly*=.729
  ox.nod+=.288*arc(attempt)
  ox.shut=arc(attempt)
  ox.sad=beat(4,.24,.789)
  ox.down+=.137*arc(over(4,.157,.422))
  ox.tilt+=.121*beat(5)
  ox.joy+=beat(5,.331,.926)
  for(const d of sides)sprinkle(s,'thud'+d,ox.x+d*.551,.189,.246,over(4,.125,.432),'#f8dc91',9,.653,.632)
  m.joy+=beat(5)
  m.shut=beat(5)
  m.tilt-=.191*m.joy
  m.down+=.076*sin(t*9.716)*m.joy
  for(let i=0;i<3;i++){
    const o=s.actor(young[i],s.site?-4.329+i*1.143:-7.426,.328*i,.879)
    hops(o,V(-1.777+i*.847,floor,-.142+(i%2)*.713),over(1,.077*(2-i),.742+.112*(2-i)),3,.671,.386)
    o.nod-=.261*beat(2)+.416*arc(leap)
    o.yaw-=.552*(1-leap)*beat(3)
    o.joy=beat(5)
    jump(o,progress(5,.677,.212+i*.211),.469)
    jump(o,progress(5,.729,1.39+i*.211),.361)
    sprawl(o,beat(5,.12+i*.109,.482+i*.111))
  }
}
function goodnight(s){
  const {seats}=pool(s,true)
  const {over,t}=s
  const hush=over(4,.076,.596)
  const chorus=over(2,.611,.986)-hush
  for(const [i,ch] of [...'abdcf'].entries()){
    const uncle=i===4
    const o=s.actor(ch,i>2?6.245:i===2?.093:-6.214,i===2?1.693:.189,i>2?-.783:.697)
    const arrival=uncle?over(2,.071,.563):over(1,.058*(3-i),.741+.081*(3-i))
    hops(o,seats[i],arrival,i===2?1:i===1?3:2,.738,-.107*(i-2))
    if(uncle&&arrival<.001)o.absent=true
    const sing=chorus*(.5+.496*sin(6.386*t-1.757*i))**2
    o.croak=sing
    o.nod-=.317*sing
    o.tilt=.119*chorus*sin(3.5*t+i)
    o.down-=.064*sing
    o.shut=.701*chorus
    o.sleep=over(4,.321+i*.051,.668+i*.079)
    for(const d of sides)arm(o,d,.641,.849,.38,sing)
    music(s,'call'+i,V(o.x+.247,o.y+o.size*1.459,o.z+.14),chorus,2,sky)
  }
}
const pages=[null,sunrise,surprise,clues,home,larger,flight,contest,goodnight]
export default function play(s){pages[s.page](s)}
// Use the same leap on either side of the chapter cue. Subtract the
// moving origin *after* the landing so a resting frog stays on its pad.
play.crossActor=(o,left,right,u,travel)=>{
  if(!travel||!'abcd'.includes(o.ch))return
  const dx=right.x+travel-left.x
  const n=Math.max(1,Math.round(Math.abs(dx)/1.732))
  Object.assign(o,{x:left.x,y:left.y,z:left.z,yaw:left.yaw,fly:0,walk:{d:0,total:0,dir:0}})
  hops(o,V(right.x+travel,right.y,right.z),u,n,.734,right.yaw)
  o.x-=travel*u
}
play.width=i=>[0,9.862,10.712,10.712,9.862,9.862,10.136,10.934,10.042][i]
