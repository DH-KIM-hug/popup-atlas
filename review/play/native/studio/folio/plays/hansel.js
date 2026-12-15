import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales25'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales25'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales25'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales25'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales25'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales25'
import {folds} from '../tide.js?v=tales25'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales25'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales25'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales25'
import {foreground} from '../stage.js?v=tales25'


const flint='#edeee8',iron='#4d3a36',black='#302530',brass='#f8c74a',icing='#fff6d0',sugar='#eb6c7b',cake='#b85820'
const metal='#57505a',pine='#243c34'
function pebble(g){
  const p=disk(g,0,0,0,.117,.086,flint,o=>o('#fffffa',-.033,.028,.041,.017))
  p.rotation.x=-.55
}
function crumbs(g){
  patch(g,0,0,0,soft([[-.09,.015],[-.065,.074],[.043,.059],[.078,.024],[.052,-.059],[-.038,-.067],[-.014,-.022]],1),'#f8ce77',o=>o('#fff2c3',-.031,.028,.023,.02))
  disk(g,-.099,-.033,.012,.022,.018,ivory)
}
function twinkle(s,key,p,u,k=1){
  const g=s.use('gleam '+key,g=>{
    patch(g,0,0,0,[[0,.204],[.024,.031],[.149,0],[.023,-.029],[0,-.203],[-.027,-.031],[-.135,0],[-.027,.03]],'#fffbd4')
  })
  inFrame(g,p.x,p.y+.058,p.z+.047,k*arc(u),.58*u)
}
function latch(g){
  for(const d of sides)trim(g,d*.105,.254,0,.071,.238,metal)
  disk(g,0,.356,0,.14,.127,metal,o=>o(ink,0,0,.084,.087))
  patch(g,0,0,.037,soft([[-.194,-.069],[-.174,.244],[.169,.244],[.199,-.081],[0,-.151]],2),iron)
  disk(g,0,.076,.073,.109,.112,gold)
  disk(g,0,.105,.107,.039,.043,ink)
  trim(g,0,.061,.111,.026,.082,ink)
}
function plank(g,w,h,handle=true){
  for(let j=0;j<5;j++)block(g,w*(j+.5)/5,0,0,w*.194,h,j%2?.088:.092,j%2?'#814627':'#8f4a24')
  for(const f of [.199,.742]){
    trim(g,w*.51,h*f,.063,w*.978,.137,iron)
    for(const u of [.131,.873])disk(g,u*w,h*f,.091,.028,.028,edgeIron)
  }
  if(!handle)return
  disk(g,.827*w,.413*h,.083,.092,.097,'#423330')
  disk(g,.827*w,.413*h,.121,.049,.053,'#be8a55')
}
const edgeIron='#8f8181'
function bedrooms(s,d,e){
  for(const [i,o] of [d,e].entries()){
    const x=i?1.341:-1.192
    const z=.563+.257*i
    cot(s,'sleep '+i,x,z,i?'#476ba4':'#a72e42',1,.914)
    lie(s,o,x-.174,.519,z,1)
    o.sleep=1
    o.nod+=.071*sin(s.now*2.36+i)
    o.shut=1
  }
  const dimmer=s.over(8,.347,.897)
  dim(s,.197+.197*dimmer)
}
function night(s){
  const {t,over,beat}=s
  const d=s.actor('d',1.428,.876,-.634)
  const e=s.actor('e',.541,.839,.718)
  const f=s.actor('f',-1.774,-.48,.564)
  const c=s.actor('c',-.635,-.277,-.586)
  c.noHat=true
  const hunger=beat(1,.244,.949)
  const bowl=over(2,-.06,.491)
  for(const [i,o] of [d,e].entries()){
    o.sad=hunger
    bend(o,hunger,.49)
    both(o,.111,.778+.05*sin(6*t+i),.23,hunger)
    go(o,4.948,.303,over(2,.05+.173*i,.701+.209*i),1.33)
  }
  const p=s.sight(.132,.241,-1.771)
  twinkle(s,'cupboard',p,over(2,.007,.45),1.522)
  f.yaw-=1.714*(1-bowl)
  f.sad=beat(2)
  for(const d of sides)arm(f,d,.284,.958+.037*bowl,.421,1-over(4,.113,.435))
  s.after(()=>{
    const pan=s.use('empty wooden bowl',g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#ba8139',[[0,.161],[.083,.248],[.188,.334]])
      disk(g,0,.191,0,.339,.322,'#865333').rotation.x=-pi/2
    })
    const q=between(f)
    inFrame(pan,q.x,q.y-.081,q.z+.061,1-over(4,.173,.426))
    pan.rotation.x=.509*bowl
  })
  c.sad=over(2,.191,.641)
  c.lean+=.151*beat(3)
  const enter=over(3,-.038,.319)
  if(t>=s.at(3)-.31){
    const left=s.sight(.865,.731,-.187),right=s.sight(.997,.731,-.187)
    e.x=left.x+(right.x-left.x)*.641-.166*enter
    e.y=floor;e.z=-.611;e.yaw=-.728
    e.scale=.811
    e.walk={d:0,total:0,dir:0}
    const door=s.use('cracked door',g=>plank(g,.896,3.427))
    inFrame(door,right.x+.065,left.y,-.063,1,0,-.094-.961*enter)
    door.scale.x=-1
    foreground(s,'jamb',[[.812,.025],[.866,.025],[.866,.68],[.812,.68]],-.243)
    e.focus-=.279*beat(4)
    e.tilt+=.166*beat(3)
    e.surprise=beat(4,.267,.952)
    const heart=beat(6,.038,.663)
    const pound=sin(t*12.331)*heart
    e.lean-=.266*heart
    e.down+=.044*pound
    arm(e,-1,.078,1.037+.082*pound,.312,heart)
    arm(e,1,.17,1.291,.329,beat(6,.734,.956))
    e.nod-=.167*beat(6,.77,.928)
  }
  f.angry=beat(4,.224,.983)
  point(f,1,beat(4,.417,.949),.087)
  hug(f,beat(5))
  c.look=1
  no(c,over(5,.128,.933))
  c.lean-=.066*beat(4)
  c.nod+=.299*beat(6)
}
function gather(s){
  const {over,beat,t}=s
  const start=s.sight(.253,.611,-1.137)
  const e=s.actor('e',start.x,start.z,.683)
  const out=over(2,-.181,.712)
  e.scale=.612+.388*out
  e.groundScale=e.scale
  go(e,-.971,.671,out,.501)
  e.nod-=.34*beat(1)
  e.nod+=.288*beat(2)
  arm(e,-1,.227,1.077,.281,beat(1))
  for(let i=0;i<5;i++){
    const v=i/5
    const u=over(3,v-.026,v+.196)
    const atBottom=ease(u,0,.365)-ease(u,.43,.871)
    const p=V(-.572+.287*i,.139,.911+.213*sin(5*i))
    const step=over(3,v+.127,v+.218)
    if(i<4)go(e,-.713+i*.29,.713,step,.538)
    const dot=s.use('pocket '+i,pebble)
    const pulse=.5+.5*sin(t*4.843+i*1.647)
    twinkle(s,'pebble '+i,p,pulse,(1-u)*.76)
    if(u<=0){inFrame(dot,...p.toArray(),1.124);continue}
    const pocket=V(e.x+.161,.651,e.z+.244)
    const collect=ease(u,.341,.919)
    if(u<1){
      const effort=clamp(arc(u)*1.571)
      e.lean+=.597*atBottom
      e.down+=.489*atBottom
      e.nod+=effort*.194
      grasp(e,1,p.clone().lerp(pocket,collect),effort)
    }
    s.after(()=>{
      const a=wrist(e,1)
      const to=p.clone().lerp(a,ease(u,.286,.416)).lerp(pocket,ease(u,.686,.974))
      inFrame(dot,...to.toArray(),1-ease(u,.753,.973))
    })
  }
  e.joy=beat(4,.498,.929)
  arm(e,1,.234,.752+.071*sin(7.758*t),.219,beat(4,.019,.767))
  e.yaw-=1.159*over(4,.519,.967)
  e.nod+=.139*sin(8.431*t)*beat(4,.636,.913)
}
function trail(s,bread){
  const {beat,over,t,page}=s
  const n=bread?5:1
  const f=over(n,-.181,.996)
  const build=over(n+1,-.063,1.11)
  const keep=over(n+2,-.083,.96)
  const pace=.247*f+.593*build+.16*keep
  const c=s.actor('c',-3.114,-.529,1.278)
  const d=s.actor('d',-4.819,.154,1.242)
  const e=s.actor('e',-5.886,.918,1.274)
  for(const [i,o] of [c,d,e].entries()){
    const z=o.z+.211*sin(pi*pace)
    go(o,o.x+(i===0?7.01:7.91),z,pace,1.108)
    if(i<2)o.focus-=.361*beat(n+1)
    o.nod+=.169*beat(n+2)*sin(t*3.831+i*3.672)
  }
  e.nod+=.286*beat(n+1)
  if(bread){
    arm(e,-1,.224,.931,.202,clamp(beat(n,-.123,1.294)+beat(n+1)))
    s.after(()=>inFrame(s.use('trail loaf',g=>loaf(g)),...wrist(e,-1).toArray(),.673-.331*build,.196))
  }
  for(let i=0;i<5;i++){
    const key=(bread?'bread trail ':'stone trail ')+i
    const u=over(n+1,.199*i-.039,.2*i+.182)
    if(u<.002)continue
    const p=V(-4.138+1.181*i,.129,1.223+.161*sin(4.337*i))
    const w=arc(clamp(u/.794))
    e.lean+=.396*w
    arm(e,1,.462,.551+.257*(1-w),.092,w)
    s.after(()=>{
      const g=s.use(key,bread?crumbs:pebble)
      const launched=ease(u,.228,.849)
      const q=wrist(e,1).lerp(p,launched)
      q.y+=.041*arc(launched)+.091*arc(ease(u,.841,1))
      inFrame(g,...q.toArray(),.711+.428*u,sin(pi*u))
      if(!bread)twinkle(s,key,q,ease(u,.711,1))
    })
  }
  weather(s,'maple',.883,null,.939,28)
  if(!bread){
    const halt=over(4,-.238,.122)
    c.yaw-=1.936*halt
    wave(c,-1,over(4,.011,.33))
    c.sad=beat(4)
    go(c,6.601,-1.324,over(4,.327,.883),2.132)
    d.yaw-=1.481*over(4,.369,.927)
    e.yaw-=.434*over(4,.461,.918)
    e.tilt+=.123*beat(4)
    dim(s,.246*over(4,.716,.989))
  }
}
function returnAtNight(s){
  const {over,beat,sight}=s
  const out=over(5,.261,.999)
  const p=sight(.259,.619,-1.103)
  const d=s.actor('d',2.658,.686,-1.226)
  const e=s.actor('e',3.533,.809,-1.169)
  for(const [i,o] of [d,e].entries()){
    go(o,p.x+.436*i,-1.099,out,-1.463)
    o.scale=1-.514*out
    o.groundScale=.983
    o.nod+=.34*beat(5,.082,.614)
    o.joy=beat(5,.597,.927)
  }
  holdTogether(s,d,e)
  for(let i=0;i<8;i++){
    const k=i/8
    const q=V(2.593,.139,1.269).lerp(p,k)
    q.y=.139
    const m=s.use('glitter '+i,pebble)
    inFrame(m,...q.toArray(),1.131-.429*k)
    twinkle(s,'path '+i,q,over(5,.034+i*.087,.213+i*.093),1.33)
  }
}
function throughLeaves(s){
  if(s.t<s.at(5))trail(s,false)
  else returnAtNight(s)
}
function locked(s){
  const {beat,over,t}=s
  if(s.plate==='hg_bg_trail'){trail(s,true);return}
  const c=s.actor('c',-.615,-.279,-.268)
  const f=s.actor('f',-2.066,-.442,.649)
  const d=s.actor('d',1.927,.819,-.568)
  const e=s.actor('e',.846,.583,-.716)
  f.angry=beat(1)
  arm(f,1,.613,1.182,.281,beat(1,.147,.816),'point')
  c.sad=beat(1)
  c.nod+=.291*beat(1)
  if(s.plate==='hg_bg_house_night_v2'){
    // He tries from indoors, at the very same jamb he hid behind.
    c.absent=f.absent=d.absent=true
    const z=-1.037
    const a=s.sight(.832,.684,z),b=s.sight(1.037,.061,z)
    const w=b.x-a.x,h=b.y-a.y
    const locked=s.use('bolted door',g=>{
      plank(g,w,h,false)
      const catchAt=group(g,w*.141,h*.211,.127)
      trim(g,0,.161,-.034,w*.42,.101,iron)
      latch(catchAt)
      return {catchAt}
    })
    inFrame(locked,...a.toArray())
    const {catchAt}=locked.userData.parts
    const rattle=beat(2,.166,.576)
    catchAt.rotation.z=.229*rattle*sin(t*17.28)
    const q=catchAt.localToWorld(V(-.068,.058,.057))
    const near=over(2,-.067,.182)
    e.x=q.x-1.521;e.z=q.z+.284;e.yaw=1.217
    go(e,q.x-.51,q.z+.133,near,1.345)
    const sigh=beat(2,.671,.998)
    e.sad=sigh;e.nod+=.309*sigh
    e.focus-=.247+.171*sigh
    e.lean+=.156*rattle+.184*sigh+.047*rattle*sin(17.28*t)
    grasp(e,1,q,rattle)
    return
  }
  if(t>=s.at(3)-.18){
    f.absent=true
    c.yaw+=1.037
    wave(c,1,over(3,.039,.811))
    d.nod+=.124*beat(3)
    d.joy=beat(3)
    both(e,.115,.979,.361,beat(4))
    const loafPart=over(4,.113,.448)
    s.after(()=>{
      const p=between(e)
      inFrame(s.use('breakfast',g=>loaf(g)),...p.toArray(),.671*loafPart,.34*loafPart)
    })
    e.nod+=.367*beat(4,.24,.69)
    e.tilt+=.193*beat(4,.617,.958)
  }
}


function raspberries(g){
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
    const a=j*3+i
    disk(g,(i-1+j*.5)*.061,.052-j*.062,.014*sin(a),.043,.044,a%2?'#d62231':'#b61927',o=>o('#f58679',-.016,.019,.014,.011))
  }
  for(const d of sides)patch(g,.01,.088,0,leaf(.041,.116),fern).rotation.z=.979*d
}
function clearing(s){
  const {over,beat,sight,t}=s
  const c=s.actor('c',-4.718,-.513,1.273)
  go(c,-1.977,-.446,over(1,-.091,.711),.917)
  point(c,1,beat(2,.037,.619),-.12)
  c.nod+=.269*beat(4)
  c.sad=beat(5,.022,.88)
  const off=over(5,.067,.866)
  go(c,-6.419,-.649,off,-1.341)
  c.focus+=.397*arc(off)
  const dusk=over(5,.024,.981)
  const sleep=over(4,.129,.863)-over(6,.059,.524)
  const seen=over(8,-.109,.164)
  const owl=s.actor('h',-2.837,-.516,.614,2.624+.077*sin(5.418*t))
  owl.scale=.761*seen
  owl.flap=.34+.71*arc(seen)
  owl.gape=.149*beat(8)
  owl.tilt+=.224*sin(t*3.554)*beat(8)
  const branch=s.use('bough',g=>{
    patch(g,0,0,0,soft([[-2,.239],[-1,.06],[.172,.013],[.6,.193],[.49,.113],[.328,-.015],[-.491,-.113],[-1.541,-.173],[-2,-.201]],1),'#4c3326')
    for(let i=-3;i<=3;i++)patch(g,-.738+.159*i,0,.052,leaf(.164,.357),'#356542').rotation.z=.916*sin(3.114*i)
  })
  inFrame(branch,owl.x,2.597,owl.z-.006)
  const close=over(9,.11,.72)
  for(const [i,ch] of ['e','d'].entries()){
    const side=i?1:-1
    const x=1.178*side
    const o=s.actor(ch,-6.89+.998*i,.322+.371*i,1.093)
    go(o,x,.758,over(1,-.07+i*.054,1.036),.631*side)
    const bush=s.use('brambles '+i,g=>{
      shrub(g,'#266342')
      for(let j=0;j<5;j++)raspberries(group(g,(.19+j*.122)*side,.372+.144*sin(5.739*j),.34))
    })
    inFrame(bush,x+side*.953,floor,.901,1.117)
    const eat=over(2,.152+.06*i,.956+.087*i)
    const take=V(x+.488*side,.589,1.222)
    const savor=beat(3,.136,.728)
    const stain=beat(3,.437,.867)
    const u=arc(eat)
    o.lean+=.393*u
    o.down+=.15*u
    o.shut=beat(3,.179,.424)
    o.joy=savor
    o.nod+=.269*u+.087*sin(t*9.567)*savor
    grasp(o,side,take,arc(clamp(eat/.734)))
    arm(o,side,.121,1.399,.361,arc(clamp((eat-.438)/.652))+savor)
    arm(o,side,.295,1.261,.387,stain)
    s.after(()=>{
      const p=wrist(o,side)
      const q=take.clone().lerp(p,ease(eat,.234,.431))
      q.lerp(mouth(o),ease(eat,.533,.819))
      inFrame(s.use('picked '+i,raspberries),...q.toArray(),1.231*(1-ease(eat,.774,.986)))
      inFrame(s.use('berry juice '+i,g=>disk(g,0,0,0,.038,.031,'#a52738')),...p.add(V(0,0,.053)).toArray(),stain)
    })
    o.yaw-=.744*side*(over(3,.376,.86)-over(6,.361,.9))
    sitDown(o,sleep)
    o.seat=sleep
    o.sleep=sleep
    o.tilt+=side*.316*sleep
    o.shut=Math.max(o.shut,sleep)
    scan(o,over(6,.321,.986),.936)
    o.sad=beat(7)
    if(i){
      hug(o,beat(7,.232,.871))
      o.cry=beat(7,.353,.865)*.642
      o.yaw-=1.441*over(7,.461,.98)
      startle(o,beat(8,.197,.467))
      lookUp(o,beat(8))
    }else{
      o.yaw+=1.516*over(8,.743,.995)
      point(o,-1,beat(9,.356,.801),-.077)
      o.joy=beat(9,.566,.858)
      lookUp(o,beat(8))
    }
    go(o,.421*side,.707,close,-.411*side)
  }
  holdTogether(s,s.cast.e,s.cast.d,close)
  // The daylight glade itself darkens while they sleep. Its sun is hidden
  // under an overhanging crown before the owl calls.
  const p=sight(.679,.153,-1.664)
  const crown=s.use('evening canopy',g=>{
    patch(g,-1.049,.08,0,soft([[-1.26,.112],[-.44,.038],[-.051,.173],[.68,-.271],[1.33,-.524],[2.348,-.419],[3.131,-.474],[4.671,-.801],[4.618,-.214],[2.716,-.156],[1.416,-.171],[.449,.327],[-.776,.238]],1),'#422c24')
    for(let i=0;i<14;i++){
      const n=i*.412-1.828
      const tint=i%2?'#294845':'#365947'
      const q=group(g,n,.154*sin(i*2.7)+.135*cos(2.21*i),.04+i*.024)
      patch(q,0,0,0,soft(Array.from({length:28},(_,j)=>{
        const a=j*pi/14,r=.624+.151*(j%2)+.077*cos(4*a)
        return [r*cos(a),r*sin(a)]
      }),1),tint)
      for(let j=0;j<3;j++)patch(q,(j-1)*.166,-.622+.089*sin(i*3.3+j),.033,leaf(.182,.346),j%2?pine:'#305344').rotation.z=2.395+.609*j
    }
  })
  inFrame(crown,p.x+.321,p.y+2.017*(1-dusk)+.25,p.z,1.121)
  dim(s,.439*dusk,'#091333')
}
function lastCrumb(s){
  const {over,t,beat}=s
  const e=s.actor('e',5.091,.429,-1.374),d=s.actor('d',6.04,.547,-1.248)
  go(e,-.277,.819,over(1,-.08,.941),-.871)
  go(d,1.048,.348,over(1,-.069,1.047),-.746)
  for(const [i,o] of [e,d].entries()){
    o.nod+=.316*beat(2)
    startle(o,beat(2,.361,.683))
    scan(o,over(3,.076+.083*i,.856+.077*i))
    bend(o,beat(3,.237,.768))
    o.sad=beat(4)
    const cry=beat(6,.028,.507)
    o.sad+=cry
    if(!i)o.cry=cry
    else o.tilt+=.177*cry
  }
  const a=s.actor('a',-3.483,.251,.902)
  a.scale=1.692
  const flop=over(4,-.089,.531)
  go(a,-2.318,.887,flop,.916)
  jump(a,over(4,-.21,.679),.572)
  const pick=over(4,.421,.961)
  a.dip=arc(pick)
  a.yaw+=.216*beat(5)
  const p=V(-1.693,.159,1.189)
  a.feed=p
  s.after(()=>{
    const q=a.obj.tip.getWorldPosition(V())
    const drop=over(5,.421,.619)
    inFrame(s.use('last crumb',crumbs),...p.clone().lerp(q,ease(pick,.389,.522)).toArray(),1.931*(1-drop))
    sprinkle(s,'chomp',q.x,q.y,q.z,drop,icing,5,.149,.166,.2)
  })
  a.nod+=.136*sin(12.22*t)*beat(5)
  a.tilt+=.119*beat(5,.552,.841)
  const off=over(6,.006,.472)
  a.flap=arc(off)
  a.y+=3.356*off
  a.x-=3.514*off
  a.yaw-=2.268*off
  const together=over(6,.126,.651)
  go(d,.604,.738,together,-.433)
  const leave=over(6,.629,1.177)
  go(e,-3.676,-.173,leave,-1.727)
  go(d,-2.83,-.112,leave,-1.267)
  holdTogether(s,e,d,together)
}
function candy(g,j){
  if(j%2){
    patch(g,0,0,0,soft([[-.213,-.16],[0,.234],[.219,-.148]],1),'#8ac934')
    patch(g,0,0,.022,soft([[-.208,-.099],[.2,-.109],[.214,-.173],[-.202,-.183]],1),ivory)
  }else{
    for(const d of sides)patch(g,d*.144,0,0,soft([[0,.041],[d*.169,.167],[d*.199,-.164],[0,-.038]],1),'#f69591')
    disk(g,0,0,.018,.174,.183,'#f8e9c8',(o,a,r,l)=>l('#b94331',.033,...Array.from({length:64},(_,j)=>[.00234*j*sin(j*.222),.00234*j*cos(j*.222)])))
  }
}
function sweets(s){
  for(const d of sides){
    const g=s.use('striped stick '+d,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,ivory,[[0,.105],[1.263,.108]])
      for(let i=0;i<6;i++)fold(g,0,i*.203,0,red,[[0,.11],[.117,.112]]).rotation.z=-.482
      for(let j=0;j<12;j++){
        const a=j*.267
        disk(g,.264-.264*cos(a),1.184+.27*sin(a),.01,.119,.126,j%3?ivory:red)
      }
      disk(g,.263,.35,.074,.191,.34,d<0?'#95bb52':sky)
      disk(g,-.161,.27,.105,.173,.326,'#f68b76')
    })
    inFrame(g,3.756*d,floor,-.047,1,-d*.289)
    g.scale.x=d
  }
}
function cookie(g){
  patch(g,0,0,0,soft([[-.239,-.207],[-.199,.204],[.073,.229],[.081,.153],[.167,.137],[.185,-.192]],1),cake)
  for(let j=-2;j<=2;j++)disk(g,j*.088,.226,.018,.055,.049,icing)
  for(const d of sides)disk(g,.019+d*.067,.021+.051*d,.041,.049,.049,d>0?gold:red)
}
function roof(s){
  const {t,over}=s
  const e=s.actor('e',-1.471,.98,.041)
  const d=s.actor('d',2.181,1.11,-.962)
  d.joy=1
  // The five visible punched circles are evenly spaced on this sheet.
  // The older puzzle's hotspot array belongs to a different crop.
  for(let i=0;i<5;i++){
    const u=over(6,.184*i,.176+.184*i)
    const p=s.sight(.201+i*.149,.377,.092)
    const toss=arc(u)
    arm(e,1,.498,1.436,.301,toss)
    e.nod-=.259*toss
    e.yaw+=.092*i*arc(u)
    d.nod-=.249*toss
    d.yaw+=.184*i*arc(u)
    arm(d,-1,.569,1.224,.319,toss)
    if(u<.002)continue
    s.after(()=>{
      const q=wrist(e,1).lerp(p,ease(u,.079,.773))
      q.y+=.859*arc(ease(u,.079,.773))
      const sweet=s.use('roof candy '+i,g=>candy(g,i))
      inFrame(sweet,...q.toArray(),.816+.623*ease(u,.26,.804),.157*arc(u)+pi*2*u)
      halo(s,'plug '+i,p,ease(u,.642,1),gold,7,.46)
    })
  }
}
function gingerHouse(s){
  const {over,t,beat}=s
  if(t>=s.at(6)){roof(s);return}
  sweets(s)
  for(const [i,ch] of ['e','d'].entries()){
    const side=i?1:-1
    const o=s.actor(ch,-5.909+1.724*i,.48+.432*i,1.281)
    const x=side*1.33
    go(o,x,.357,over(1,-.085,.976),.539*side)
    const sniff=beat(2,.113,.543)
    o.shut=sniff
    o.nod-=.19*sniff+.091*sniff*sin(t*9.118)
    lookUp(o,beat(3))
    point(o,side,beat(3,.083+.43*i,.389+.489*i),.287)
    const bite=over(4,.033+.494*i,.497+.477*i)
    const start=s.sight(i?.669:.343,i?.414:.535,-.071)
    const lift=ease(bite,.021,.421)
    const reach=arc(lift)
    o.yaw+=side*.914*reach
    o.lean+=.219*reach
    grasp(o,side,start,reach)
    const eat=arc(ease(bite,.269,.992))
    arm(o,side,.137,1.339,.347,eat)
    const full=over(5,.051,.393)
    o.joy=beat(5)+eat
    sitDown(o,full)
    o.seat=full
    both(o,.109,.834,.291,full)
    o.yaw-=.853*side*full
    s.after(()=>{
      const p=start.clone().lerp(wrist(o,side),lift)
      p.lerp(mouth(o),ease(bite,.469,.762))
      const m=s.use('wall or roof '+i,g=>i?candy(g,0):cookie(g))
      inFrame(m,...p.toArray(),(1.126-.297*i)*(1-ease(bite,.737,.986)),.348*bite)
      sprinkle(s,'sweet crumbs '+i,p.x,p.y,p.z,ease(bite,.622,1),icing,5,.199,.296,.56)
    })
  }
}


function circleAt(y,r,n=12){
  return Array.from({length:n},(_,i)=>[r*sin(i*2*pi/n),y+r*cos(i*2*pi/n)])
}
const starAt=r=>circleAt(0,1,10).map(([x,y],i)=>[x*r*(i%2?.47:1),y*r*(i%2?.47:1)])
function railLoop(g,path,width,color){
  for(let i=0;i<path.length;i++){
    const [x,y]=path[i],[u,v]=path[(i+1)%path.length]
    trim(g,(x+u)/2,(y+v)/2,.037,width,Math.hypot(u-x,v-y)+.027,color,Math.atan2(x-u,v-y))
  }
}
function birdcage(s,p,open){
  const g=s.use('bird cage',g=>{
    const fold=folds(s.H)
    for(const y of [.02,1.711]){
      fold(g,0,y,0,iron,[[-.044,.811],[.092,.823]])
      fold(g,0,y,0,black,[[-.021,.833],[.07,.831]])
    }
    disk(g,0,.126,0,.799,.799,iron).rotation.x=-pi/2
    const gate=group(g,-.586,.105,.486)
    const lock=group(gate,1.197,.529,.293)
    for(let i=0;i<12;i++){
      const a=2*pi/12*(i+.5)
      const rib=group(g)
      rib.rotation.y=a
      if(cos(a)<.688)fold(rib,0,.092,.774,black,[[0,.033],[1.601,.034]])
      const m=group(rib,0,1.75,.758)
      fold(m,0,0,0,black,[[0,.029],[.925,.038]]).rotation.x=-1.023
    }
    for(let j=0;j<4;j++){
      const a=(j-1.5)*.522
      fold(gate,.586+.78*sin(a),0,.78*cos(a)-.486,black,[[0,.033],[1.622,.037]])
    }
    for(const y of [.018,1.567])trim(gate,.575,y,.231,1.173,.069,black)
    disk(lock,0,0,0,.247,.233,'#ba721f')
    disk(lock,0,0,.044,.222,.215,brass)
    patch(lock,0,0,.082,starAt(.156),black)
    fold(g,0,2.198,0,iron,[[0,.148],[.104,.113]])
    const loop=group(g,0,2.447,0)
    railLoop(loop,circleAt(0,.136),.043,iron)
    return {gate,lock}
  })
  inFrame(g,...p.toArray(),1)
  const {gate,lock}=g.userData.parts
  gate.rotation.y=-open*1.939
  return lock.getWorldPosition(V())
}
function key(g,i){
  const path=i===0?circleAt(0,.134):i===1?[[.157,0],[-.129,.139],[-.129,-.139]]:starAt(.179)
  railLoop(g,path,.043,brass)
  trim(g,.299,0,.032,.324,.066,brass)
  trim(g,.431,-.059,.032,.066,.106,brass)
  trim(g,.358,-.043,.032,.043,.063,brass)
}
function thief(s,e,d,g){
  const {t,over,beat}=s
  const p=V(-2.453,floor,.174)
  const swing=over(10,-.071,.236)
  const q=birdcage(s,p,swing+1-over(5,.274,.512))
  const inCage=over(5,.051,.416)
  e.y+=.135
  e.x=-.621
  e.z=1.179
  go(e,p.x,p.z,inCage,.168)
  jump(e,over(5,.001,.436),.431)
  const sit=over(5,.39,.64)-over(9,.69,.982)
  e.seat=sit
  e.z+=.211*sit
  e.yaw-=.137*sit
  sitDown(e,sit)
  e.sad=beat(5,.338,.944)+beat(6)+beat(7)
  e.nod+=.24*beat(6)
  for(const side of sides)grasp(e,side,V(p.x+.202*side,.799,p.z+.748),sit)
  e.joy=beat(10)+beat(11)
  const shoo=beat(5,.074,.409)
  g.x=1.136;g.yaw=-.86
  go(g,2.571,-.583,over(6,.021,.666),-.443)
  point(g,-1,shoo,.173)
  g.angry=beat(5,.443,.962)
  g.nod+=.198*beat(5,.442,.938)
  const snooze=over(6,.481,.997)
  seat(s,2.571,-.583,g,snooze,wood,1,-.581)
  g.sleep=snooze
  g.nod+=snooze*(.417+.086*cos(3.391*t))
  g.shut=snooze
  both(g,.186,.853,.306,snooze)
  d.x=.48;d.z=.72;d.yaw=-.861
  d.surprise=beat(5,.096,.621)
  scan(d,over(6,.126,.889))
  d.sad=beat(6)
  const steal=over(7,-.061,.388)
  go(d,1.912,.063,steal,1.046)
  const take=over(7,.287,.564)
  const bring=over(7,.563,.993)
  // Set the keys down from right to left. The star is the nearest key
  // to the cage, and Gretel walks it over before turning it in the lock.
  go(d,.538,.817,bring,.143)
  go(d,-.228,.879,over(8,.191,.846),.389)
  d.nod+=.154*beat(7)
  const choose=over(9,.109,.455)
  const unlock=over(9,.451,.951)
  go(d,-.947,1.114,choose,-1.04)
  go(d,-.785,1.067,over(10,.306,.764),-.524)
  bend(d,unlock-swing,.637)
  bend(d,over(8,.797,1.001)*(1-choose),.751)
  const table=V(-.103,.51,1.398)
  lowTable(s,'keys',.321,1.441,1.596,.432,'#b8683b')
  const ring=V(2.296,.797,.064)
  grasp(d,1,ring,arc(take))
  const tips=[.016,.32,.611]
  for(let i=0;i<3;i++){
    const select=over(8,tips[i],tips[i]+.319)
    const lift=arc(select)
    const from=ring.clone().add(V(i*.117,0,0))
    const to=table.clone().add(V(.453*(2-i),.134,-.085))
    const lock=q.clone().add(V(.356,.009,.113))
    const final=i===2
    const m=s.use('key '+i,g=>key(g,i))
    d.nod+=.179*lift
    d.focus+=.268*i*lift
    const raised=to.clone().add(V(0,.338*lift,0))
    grasp(d,1,raised,lift)
    if(final){
      const handoff=over(8,.827,1.074)
      const grip=to.clone().lerp(lock,choose)
      grip.y+=.184*arc(choose)
      grasp(d,-1,grip,handoff-swing)
      d.joy=beat(9,.021,.387)
    }
    s.after(()=>{
      const w=wrist(d,1)
      const p=from.lerp(w,ease(take,.196,.84))
      p.lerp(to,ease(bring,.627,.942))
      p.lerp(w,final?lift*(1-over(8,.827,1.074)):lift)
      if(final)p.lerp(wrist(d,-1),over(8,.827,1.074)).lerp(lock,unlock)
      const intact=final?1-ease(over(10,-.071,.236),.017,.289):1
      inFrame(m,...p.toArray(),intact*(.847+.48*lift),pi/2+pi+.348*lift+(final?-pi/2*choose:0))
      m.rotation.x=final?unlock*pi:0
      if(final)halo(s,'click',q,over(10,-.127,.217),gold,8,.317)
    })
  }
  go(e,-1.647,1.221,over(10,.211,.616),.619)
  jump(e,over(10,.278,.781),.741)
  e.y-=.135*over(10,.289,.676)
  startle(d,beat(10,.251,.398))
  wave(e,1,over(11,.049,.768))
  holdTogether(s,e,d,over(11,.597,.912))
}
function witch(s){
  const {over,t,beat}=s
  const e=s.actor('e',-1.708,.374,.932)
  const d=s.actor('d',1.716,.468,-.924)
  const g=s.actor('g',0,-.778,.068)
  if(t>=s.at(5)){thief(s,e,d,g);return}
  sweets(s)
  const opening=over(1,.082,.443)
  const p=s.sight(.497,.722,-.449)
  const door=s.use('candy door',g=>{
    patch(g,0,0,0,soft([[-.497,0],[-.491,1.041],[-.361,1.332],[.239,1.397],[.497,1.19],[.499,-.034]],2),'#41202c')
    const leaf=group(g,-.513,0,.172)
    plank(leaf,1.035,1.243)
    disk(leaf,.517,1.147,.051,.507,.254,'#8f4a24')
    return {leaf}
  })
  inFrame(door,...p.toArray(),1.078)
  door.userData.parts.leaf.rotation.y=-1.836*opening
  const emerge=over(1,.223,.893)
  g.x=p.x;g.y=mix(p.y,floor,emerge);g.z=mix(p.z-.271,.666,emerge)
  g.scale=.469+.531*emerge;g.absent=opening<.291
  g.focus=.51*sin(4.016*t)*beat(2)
  g.angry=beat(2)+beat(4)
  g.yaw-=.639*beat(2,.093,.592)
  point(g,-1,beat(2,.23,.728),-.136)
  g.nod+=.216*beat(3)
  both(g,.137,.978,.352,beat(3))
  for(let i=0;i<3;i++){
    const stamp=over(4,i*.297+.038,i*.291+.294)
    jump(g,stamp,.16)
    g.roll+=.089*(i%2?1:-1)*arc(stamp)
    sprinkle(s,'stamp '+i,g.x+(i%2?-.134:.134),.176,.741,ease(stamp,.664,1),gold,6,.262,.424)
  }
  for(const [i,o] of [e,d].entries()){
    startle(o,beat(1,.652+.086*i,.939))
    o.sad=beat(2)+beat(3)+beat(4)
    o.nod+=.391*beat(3)
    o.down+=.147*beat(4)
    o.shut=beat(4,.637,.818)
  }
}
function furnace(s){
  const {t,beat,over}=s
  const e=s.actor('e',-2.68,.244,.707)
  const d=s.actor('d',.827,.297,.952)
  const g=s.actor('g',-5.364,.917,1.214)
  // The door swings out from the left jamb of the printed red-brick arch.
  const p=s.sight(.661,.51,-.374)
  const cook=s.use('stove door',g=>{
    patch(g,0,0,0,soft([[0,-.172],[.011,.439],[.158,.798],[.581,1.066],[1.116,.831],[1.547,.629],[1.703,.131],[1.712,-.146]],2),black)
    patch(g,.061,.009,.048,soft([[0,0],[.053,.549],[.648,1.003],[1.283,.788],[1.541,.427],[1.551,0]],2),'#514749')
    for(let j=0;j<5;j++)trim(g,.57+j*.135,.211,.071,.063,.235,black)
    for(const y of [.116,.629])trim(g,.112,y,.072,.222,.103,metal)
    trim(g,.831,.656,.129,.446,.077,metal)
  })
  const close=over(4,.683,.999)
  inFrame(cook,...p.toArray(),1,-.047*arc(close),-1.53*(1-close))
  go(g,-.463,.918,over(2,-.142,.929),.872)
  const grope=beat(2)
  g.lean+=.389*grope
  g.shut=grope*.664
  for(const side of sides)arm(g,side,.357,1.157+.153*sin(7.641*t+side),.531,grope)
  startle(d,beat(2,.132,.491))
  e.nod-=.156*beat(2)
  const lure=beat(3,.183,.964)
  point(d,1,lure,.248)
  d.nod-=.132*lure
  d.joy=beat(3,.126,.443)
  const edge=p.clone().add(V(.883,.438,-.191))
  halo(s,'sparkle in stove',edge,over(3,.164,.917),icing,9,.353)
  const peer=over(4,.031,.488)
  go(g,.947,-.152,peer,.915)
  g.lean+=.572*(peer-over(5,.081,.346))
  g.nod+=.114*beat(4)
  go(d,1.15,1.047,over(4,.156,.601),1.217)
  const push=over(4,.587,.99)
  const handle=cook.localToWorld(V(.571,.697,.136))
  for(const side of sides)grasp(d,side,handle.clone().add(V(.067*side,0,.159)),arc(push))
  d.lean+=.426*arc(push)
  halo(s,'slam',p.clone().add(V(.848,.391,.236)),over(5,-.068,.379),brass,15,.964)
  startle(e,beat(5,.024,.547))
  startle(g,beat(5,.069,.589))
  const hit=over(5,-.007,.39)
  g.x-=.703*hit
  const hat=over(5,.114,.973)
  g.noHat=hat>.001
  s.after(()=>{
    if(!g.noHat||hat>=.999)return
    const m=s.use('pointed hat',m=>{
      const crown=g.obj.head.userData.hat.clone()
      crown.visible=true
      crown.position.set(0,0,0)
      m.add(crown)
    })
    const q=head(g,0,.343,.063)
    inFrame(m,q.x-2.881*hat,q.y+1.651*arc(hat)+2.461*hat,q.z+.48*hat,1,-hat*pi*2)
  })
  const broom=over(6,-.181,.286)
  const blast=over(6,.194,.812)
  g.y+=.293*broom+4.147*blast
  g.x+=1.241*arc(blast)+2.714*blast
  g.z+=.837*blast
  g.roll-=.421*arc(blast)
  g.ride=broom
  both(g,.089,1.011,.472,broom)
  s.after(()=>{
    if(broom<.001||blast>.924)return
    const q=between(g)
    const m=s.use('witch broom',m=>{
      trim(m,0,0,0,2.126,.091,'#693127')
      patch(m,-1.029,0,.049,soft([[0,.078],[-.306,.207],[-.641,.27],[-.622,-.219],[-.278,-.182],[-.038,-.068]],1),'#cf8537')
      trim(m,-1.17,0,.061,.091,.286,'#e0b95d')
      for(let j=-2;j<=2;j++)trim(m,-1.391,.077*j,.079,.49,.026,wood,-.121*j)
    })
    inFrame(m,q.x-.561,q.y-.171,q.z+.016,broom,.32+.69*blast)
  })
  const puff=over(6,.526,.993)
  sprinkle(s,'puff of flour',2.791,3.171,.102,puff,ivory,13,.511,.971)
  for(const o of [e,d])lookUp(o,beat(6,.118,.848))
  go(e,-.871,.489,over(7,-.046,.498),.482)
  go(d,.087,.472,over(7,.071,.536),-.846)
  holdTogether(s,e,d,over(7,.433,.699))
  d.joy=e.joy=beat(7,.617,.913)
}


function duckBoat(s){
  const {beat,t,over}=s
  const e=s.actor('e',-4.729,.657,1.276),d=s.actor('d',-5.734,.771,1.179)
  go(e,-2.79,.569,over(1,-.092,.87),.737)
  go(d,-3.763,.512,over(1,-.063,1.022),.873)
  const k=1.71
  const near=over(3,-.163,.994)
  const crossing=over(5,.481,1.231)
  const final=over(6,.04,.442)
  const goBack=over(7,.737,1.191)
  const b=s.actor('b',mix(6.804,-1.232,near),-.241,-1.432)
  const turn=over(4,.593,1.153)
  b.yaw+=2.851*turn-1.973*final-1.471*goBack
  b.x+=3.121*crossing-.12*final-1.114*goBack
  const waterY=s.sight(.371,.603,-.138).y
  b.y=waterY-.488+.048*cos(4.616*t)
  b.roll=.073*sin(4.876*t)
  b.scale=k/.75
  b.swim=1
  b.flap=.173+.103*sin(6.291*t)+.56*beat(4,.116,.762)
  b.nod+=.206*cos(t*7.861)*beat(4)
  for(let i=0;i<8;i++){
    const u=(i*.117+t*(.539+.05*(i%3)))%1
    const p=s.sight(.077+u*.824,.478+.166*((i*.323)%1),-.086)
    const g=s.use('foam '+i,g=>{
      for(let j=0;j<3;j++)disk(g,j*.276,.026*sin(j*5),.01*j,.162,.022,flint)
    })
    inFrame(g,...p.toArray(),arc(u)*.786)
  }
  foreground(s,'bank',[[0,.673],[.191,.68],[.294,.662],[.397,.674],[.553,.659],[.683,.681],[.823,.635],[1,.657],[1,.996],[0,.996]],.232)
  for(const side of sides){
    const p=s.sight(.5,.611+.063*final,.279)
    p.x=b.x+.592*side
    if(t<s.at(6)||final<.997||goBack>.376)ring(s,'ripple '+side,p,(s.now*.634+.5*side+2)%1,.72*(1-final+goBack))
  }
  for(const [i,o] of [e,d].entries()){
    const load=over(5,.044+.146*i,.359+.171*i)
    const jumpOff=over(6,.056+.217*i,.41+.221*i)
    const riding=load-jumpOff
    const offset=i?-.509:.294
    const target=V(b.x+offset,b.y+.911,b.z+.228)
    o.x=mix(o.x,target.x,load)
    o.y=mix(o.y,target.y,load)+.968*arc(load)
    o.z=mix(o.z,target.z,load)
    o.x=mix(o.x,i?3.002:4.141,jumpOff)
    o.y=mix(o.y,floor,jumpOff)+.813*arc(jumpOff)
    o.z=mix(o.z,.677,jumpOff)
    o.seat=riding
    o.ride=.849*riding
    o.yaw=.751*load+o.yaw*(1-load)-1.539*jumpOff
    o.roll=b.roll*riding-.26*arc(load)+.23*arc(jumpOff)
    o.joy=beat(4)+riding
    o.nod+=.351*beat(2)
    startle(o,beat(2,.127+i*.083,.384+i*.059))
    if(!i)wave(o,1,over(5,.514,.993))
    else{
      both(o,.165,.942,.469,riding)
      wave(o,-1,over(6,.679,.981))
    }
  }
  const farewell=over(6,.632,.979)-over(7,.712,.976)
  b.yaw-=.698*farewell
  b.x-=.075*farewell
  b.z+=.803*farewell
  b.y=mix(b.y,floor,farewell)+.195*arc(farewell)
  b.swim=1-ease(farewell,.097,.478)
  b.flap+=.643*arc(farewell)
  b.scale*=1-.075*farewell
  b.shut=beat(7,.176,.736)
  const hand=beat(7,.121,.693)
  b.nod-=.143*hand
  b.lean+=.097*hand
  d.lean+=.337*hand
  if(hand>.001)s.after(()=>{
    const feather=b.obj.body.localToWorld(V(.476,.079+.071*sin(5.244*t),-.374))
    grasp(d,-1,feather,hand)
    d.obj.pose(s.now,d)
  })
  b.tilt+=.153*hand
  wave(e,-1,over(6,.516,.945))
  d.joy=hand
}
function backHome(s){
  const {over,t,beat}=s
  const e=s.actor('e',4.426,.981,-1.34),d=s.actor('d',6.384,1.061,-1.32)
  if(t>=s.at(8)){bedrooms(s,d,e);return}
  const c=s.actor('c',-3.768,-.759,.534)
  scan(c,over(1,-.171,.842))
  c.sad=beat(1)
  c.scale=.715+.285*over(2,.179,.949)
  go(c,-1.444,.171,over(2,.121,.888),.896)
  go(e,2.016,.264,over(1,-.118,1.273),-1.152)
  go(d,3.112,.313,over(1,-.11,1.304),-1.162)
  point(e,-1,beat(2,.15,.749),.241)
  c.surprise=beat(2,.25,.733)
  c.joy=beat(3)+beat(4)+beat(5)
  c.run=1
  go(c,.133,.648,over(3,-.031,.659),.054)
  both(c,.71,1.135,.314,beat(3))
  const turn=over(4,.199,.919)*pi*2
  const lift=over(4,-.093,.269)-over(6,-.029,.242)
  c.yaw+=turn
  const bendIn=beat(6,.27,.912)
  bend(c,bendIn,.653)
  c.sad=beat(6)
  c.nod+=.124*sin(t*6.417)*beat(6)
  for(const [i,o] of [e,d].entries()){
    const sign=i?1:-1
    const rush=over(3,-.12+.091*i,.827+.127*i)
    o.run=1
    go(o,.139+sign*.683,.841,rush,-.924*sign)
    const r=.598+.064*arc(lift)
    const dx=sign*r*cos(turn)+.188*sin(turn)
    const dz=.188*cos(turn)-sign*r*sin(turn)
    o.x+=(dx-.683*sign)*rush
    o.z+=dz-.188
    o.y+=.479*lift
    o.yaw+=turn
    o.roll+=.066*sign*lift
    o.z+=.189*lift*cos(turn)
    o.x+=.189*lift*sin(turn)
    o.seat=.379*lift
    o.kick=lift
    o.joy=beat(3)+beat(4)+beat(5)+beat(7)
    o.shut=beat(5)+beat(7)
    o.tilt+=.177*sign*beat(6)
    const near=over(3,.61,.962)
    const target=V(c.x+dx,.865+.089*lift,c.z+dz+.157)
    grasp(c,sign,target,near)
    for(const side of sides){
      const x=.283*sign+.077*side,z=.263+.092*lift+.069*side
      grasp(o,side,V(c.x+x*cos(turn)+z*sin(turn),1.034+.208*lift,c.z+z*cos(turn)-x*sin(turn)),near)
    }
  }
  dim(s,.361*over(7,.625,1.098))
}
export default function play(s){
  const act=[null,night,gather,throughLeaves,locked,clearing,lastCrumb,gingerHouse,witch,furnace,duckBoat,backHome][s.page]
  act(s)
}
play.width=i=>[0,8.328,9.028,10.9,10.341,10.183,9.212,10.321,8.773,9.781,10.943,10.127][i]

