import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {foreground} from '../stage.js?v=tales26'
const colors=[ivory,'#f991ab','#b4cd6c','#fff0cd','#ffca4f','#c19bdf']
const child=['a','b']
// Each dumpling has a place in the basket, even during a hand-off.
function songpyeon(s,index,p,size=1,tilt=0){
  if(size<=0)return
  const g=s.use('cake '+index,g=>{
    patch(g,0,0,0,soft([[-.152,-.068],[-.134,.043],[-.08,.118],[.021,.147],[.111,.084],[.163,-.063],[0,-.103]]),colors[index%6],(o,a,r,l)=>{
      l('#fff4d17f',.019,[-.094,.036],[-.057,.082],[-.021,.092])
    })
  })
  inFrame(g,...p.toArray(),size,tilt)
}
function basket(s,p,angle=0){
  const g=s.use('willow',g=>{
    disk(g,0,-.113,-.046,.471,.141,'#774031')
    patch(g,0,0,.132,soft([[-.489,-.109],[-.231,-.178],[.192,-.178],[.482,-.101],[.367,-.524],[-.361,-.524]],1),'#95512c',(o,a,r,l)=>{
      for(let j=0;j<5;j++)for(let k=-3;k<4;k++)r((k+j)%2?'#dc9a57':'#f2b276',k*.184+(j%2)*.09,-.524+.076*j,.173,.063)
    })
    for(const d of sides)trim(g,.431*d,-.056,.064,.047,.293,wood,-d*.381)
    patch(g,0,0,-.148,soft([[-.458,-.089],[-.379,.255],[-.202,.374],[.196,.382],[.381,.266],[.46,-.089],[.405,-.103],[.32,.228],[.144,.311],[-.169,.311],[-.323,.216],[-.39,-.062]],1),'#bd783c')
  })
  inFrame(g,...p.toArray(),.84,angle)
  return i=>g.localToWorld(V((i%3-1)*.278,-.101+.155*+(i<3),.045+.012*i))
}
function morning(s){
  const {actor,over,beat,progress,t}=s
  const mum=actor('c',-1.442,.093,.462)
  const prep=over(3,.251,.747)
  arm(mum,-1,.443,.966,.211,prep,'hold')
  bend(mum,arc(prep),.783)
  s.after(()=>{
    const p=V(-2.042,.51,.408).lerp(wrist(mum,-1).add(V(0,-.259,.022)),prep)
    basket(s,p,.079*prep*sin(6*t))
  })
  wave(mum,1,over(4,.07,.938))
  point(mum,1,beat(5,.17,.662),.267)
  mum.nod+=.123*cos(t*5.471)*beat(5,.646,.983)
  go(mum,-6.36,.441,over(6,-.2,.816),-1.26)
  const shut=over(6,.358,.827)
  for(const [i,c] of child.entries()){
    const o=actor(c,.282+1.041*i,.639-.339*i,-.64)
    jump(o,progress(1,1.007,1.271+i*.626),.212)
    if(i){
      o.joy=beat(2,.42,.997);jump(o,progress(2,1.071,2.124),.36)
      both(o,.409,1.316,.294,o.joy,'open')
    }else{
      const brave=beat(2,.05,.511)
      arm(o,1,.483,.768,.076,brave)
      arm(o,-1,.166,1.033,.32,brave,'hold')
      o.lean-=.121*brave
    }
    wave(o,i?-1:1,over(4,-.111+i*.11,.812+i*.105))
    lookUp(o,beat(5,.021,.776))
    o.nod+=.183*beat(5,.653,.989)*sin(t*6.81)
    go(o,(i?1:-1)*.448,-1.387,over(6,.074+.069*i,.598+.052*i),i?-2.14:2.14)
    const meet=V(.016,1.079,-1.844)
    grasp(o,i?-1:1,meet,beat(6,.643,.913))
  }
  const bar=s.use('bamboo latch',g=>{
    trim(g,0,0,0,.886,.063,'#5c3321')
    for(const d of sides)disk(g,d*.259,0,.025,.054,.062,gold)
  })
  inFrame(bar,-.383*(1-shut),1.036,-1.873,shut)
}
function kitchen(s){
  const {actor,t,over,beat,step}=s
  const mum=actor('c',-4.562,.177,1.217)
  const owner=actor('d',5.714,.019,-.662)
  go(mum,-1.949,-.534,over(1,-.119,.748),-.352)
  go(owner,1.192,.13,over(4,-.122,.748),-.52)
  bend(mum,beat(2,.071,.946)*(.624+.211*sin(4*t)))
  const wash=beat(2,.566,.987)+beat(3,0,.277),fire=beat(3,.331,.587)
  const water=s.use('wash bowl',g=>{
    disk(g,0,.223,0,.514,.134,'#a0c4e0',o=>o('#fff6ca',0,0,.312,.079))
    patch(g,0,0,.112,soft([[-.521,.289],[-.131,.135],[.493,.27],[.388,-.117],[-.421,-.136]]),'#a45729')
  })
  inFrame(water,-1.942,.24,.221,1)
  for(const d of sides){
    arm(mum,d,.162+.097*sin(t*5.719),.671,.371,wash)
    arm(mum,d,.311,1.173,.491,fire)
    const p=s.sight(.248+.092*d,.645,-1.971)
    flame(s,'stove '+d,p,over(3,.29,.499)*.839)
    steam(s,'rice '+d,s.sight(.247+.091*d,.406,-1.724),over(3,.556,.691),.955)
  }
  bend(mum,wash,.86)
  mum.yaw-=1.88*fire
  go(mum,-.264,.412,over(4,-.081,.704),.474)
  const accept=over(6,-.166,.396)
  bend(mum,arc(accept))
  both(owner,.273,1.012,.481,1-accept,'hold')
  both(mum,.211,1.026,.473,over(5,.68,1),'hold')
  owner.joy=beat(5)
  mum.joy=beat(6,.426,.874)
  go(mum,-5.573,.843,over(6,.643,1.149),-1.391)
  s.after(()=>{
    const p=between(owner).lerp(between(mum),accept).add(V(0,-.073,.086))
    const at=basket(s,p)
    for(let j=0;j<6;j++)songpyeon(s,j,at(j),.882)
  })
}
function pass(s){
  const {actor,t,over,beat,progress,page}=s
  const hill=page-3,last=hill===2,qty=hill+1
  const appear=over(2,.261,.673),pounce=last?over(7,.052,.594):0
  const cower=beat(2,.554,.942)+beat(3)+.371*beat(4)
  const change=last?over(8,.021,.356):0
  const start=hill===2?3:hill
  const mum=actor('c',4.393,.601,-1.302)
  go(mum,.582,.146,over(1,-.16,1.028),-.946)
  const x=s.sight(.183,.579,-1.37).x
  const tiger=actor('e',x,-1.386,1.171)
  foreground(s,'boulder',[[.064,.499],[.111,.436],[.212,.41],[.269,.451],[.314,.613],[.34,.681],[.264,.749],[.033,.731],[.021,.586]],-.58)
  const glow=last?beat(2,.036,.443):0
  if(glow>0){
    const eyes=s.use('golden eyes',g=>{
      for(const d of sides)disk(g,.206*d,0,0,.106,.071,'#ffe66e',o=>o(ink,0,0,.022,.071))
    })
    inFrame(eyes,x,1.873,-1.043,glow*(.715+.285*cos(9.28*t)))
  }
  tiger.scale=.654+.346*appear
  tiger.absent=appear<.024
  go(tiger,-1.337,.072,appear,.762)
  jump(tiger,progress(2,(s.until(2)-s.at(2))*.532,(s.until(2)-s.at(2))*.178),.721)
  tiger.angry=beat(3,.041,.483)
  tiger.lean+=.232*tiger.angry
  arm(tiger,1,.534,1.237,.46,beat(3,.177,.827),'open')
  arm(tiger,-1,.541,1.513,.252,beat(3,.031,.356),'open')
  startle(mum,.791*beat(2,.567,.874))
  mum.sad=cower
  mum.tilt+=.031*sin(t*23)*cower
  const u=over(4,last?.009:.164,last?.679:.944)
  const swallow=last?over(4,.296,.968):over(5,.178,.811)
  const fill=(start+qty*swallow)/6
  tiger.belly=fill
  const wait=last?beat(5)+beat(6):0
  const lift=arc(swallow)
  arm(mum,1,.512-.389*wait,1.054+.066*wait,.267,1,'hold')
  arm(mum,-1,.228,.93,.531,Math.min(1,u*3)*(1-swallow)+wait,'hold')
  arm(tiger,-1,.362-.27*lift,1.013+.39*lift,.517,u*(1-.581*swallow),'hold')
  tiger.nod+=.169*lift*cos(t*7.689);tiger.shut=lift;tiger.open=lift>.5
  tiger.haunch=.717*swallow*(1-pounce);tiger.seat=swallow*(1-pounce)
  if(!last){
    go(mum,-6.41,1.311,over(5,.389,1.144),-1.303)
    tiger.joy=beat(5,.639,.988)
  }else{
    mum.tilt+=wait*.035*sin(25*t);mum.sad+=wait
    mum.surprise=beat(6,.47,1)
    lookUp(tiger,beat(6,.373,.877))
    point(tiger,1,beat(6,.629,.974))
    const closed=over(7,.168,.734)
    go(tiger,.159,.497,pounce,.258)
    jump(tiger,over(7,-.085,.741),.496)
    // A swirl of fallen leaves closes like a stage curtain. Only the
    // basket is left on the ground when his pink sleeves pop out.
    mum.absent=closed>.51
    tiger.disguise=change>.43
    tiger.yaw+=2*pi*change
    for(let j=0;j<2;j++)sprinkle(s,'maples '+j,.483,.09,1.02+j*.326,progress(7,2.476,.341+j*.41),j?gold:inks.rust,34,2.731,2.012)
    go(tiger,5.711,.367,over(8,.321,1.044),1.225)
  }
  s.after(()=>{
    const drop=last?over(7,.171,.668):0
    const p=wrist(mum).add(V(.113,-.231,.132)).lerp(V(.997,.486,1.242),drop)
    const at=basket(s,p,.042*sin(t*7)+drop*1.29)
    for(let j=start;j<6;j++){
      const q=at(j),k=j-start
      if(k<qty){
        const give=ease(u,.236*k,.423+.262*k)
        const chew=ease(swallow,.247*k,.458+.258*k)
        const r=wrist(mum,-1).lerp(wrist(tiger,-1),ease(give,.252,.975))
        q.lerp(r,ease(give,0,.361)).lerp(mouth(tiger),chew)
        q.y+=.261*arc(give)+.183*arc(chew)
        songpyeon(s,j,q,1.039*(1-ease(chew,.702,1)),.311*arc(give))
      }else songpyeon(s,j,q,.89)
    }
  })
}

function door(s){
  const {actor,over,t,beat,progress,plate}=s
  const near=plate==='sm_bg_door2_lamp'
  const boy=actor('a',-1.512,-.417,.621)
  const girl=actor('b',1.419,-.179,-.643)
  const seam=s.sight(.5,near?.534:.481,-1.576)
  const leave=over(11,.474,1.126)
  if(!near){
    const flamePos=s.sight(.875,.462,-1.229)
    const lamp=s.use('lamp',g=>{
      patch(g,0,0,.029,soft([[-.386,.292],[-.084,.102],[.472,.361],[.203,-.012],[-.246,-.026]],1),'#cf8239')
      trim(g,0,-.109,0,.193,.179,wood)
      disk(g,0,-.197,0,.313,.071,'#693524')
    })
    inFrame(lamp,...flamePos.toArray(),.733)
    flame(s,'lamp',flamePos.clone().add(V(.226,.171,.038)),.601,beat(3)*.38*sin(6.331*t))
    const shade=over(2,-.133,.599)
    const shadow=s.use('paper silhouette',g=>{
      const c='#80452a'
      disk(g,0,.638,-.021,.468,.564,c)
      disk(g,0,1.272,-.008,.471,.468,c)
      for(const d of sides)disk(g,.381*d,1.626,0,.131,.152,c)
      disk(g,.355,.42,0,.327,.196,c)
      const paw=group(g,.361,1.041)
      disk(paw,.189,.114,0,.132,.34,c).rotation.z=-.418
      disk(paw,.311,.436,0,.147,.131,c)
      return {paw}
    })
    let tap=0
    for(let j=0;j<3;j++)tap+=arc(progress(3,.414,-.102+.41*j))
    shadow.userData.parts.paw.rotation.z=-tap*.597
    const pane=s.sight(.465,.526,-1.749)
    inFrame(shadow,pane.x,pane.y-.05,-1.749,shade*.703,-.078*beat(3)*sin(t*3.768))
    // The door lattice cuts across the silhouette in the lit paper panel.
    if(shade>.051)for(let j=0;j<=4;j++){
      const x=.393+.01775*j
      foreground(s,'bars'+j,[[x,.128],[x+.005,.128],[x+.005,.523],[x,.523]],-1.476)
    }
    for(const [i,o] of [boy,girl].entries()){
      peek(o,.45*beat(1))
      o.tilt+=(i?1:-1)*.212*beat(4,.213+.084*i,.839)
      o.look*=1-2*beat(4,.32,.913)
      jump(o,progress(3,.62,.077+i*.258),.164)
      o.sad=beat(4)
      lookUp(o,beat(2)+beat(3,.452,.95))
      if(i)startle(o,.612*beat(5))
      else{no(o,over(5,.044,.541));point(o,1,beat(5,.578,.978),.14)}
    }
    if(t>s.at(10)){
      go(boy,-.613,.475,1,.665)
      go(girl,.41,.56,1,-.654)
      arm(boy,1,.021,1.283,.371,beat(11,.013,.431),'point')
      bend(boy,beat(11,.082,.421))
      go(boy,-5.836,.375,leave,-1.341)
      go(girl,-4.762,.469,leave,-1.321)
      holdTogether(s,boy,girl,over(11,.207,.536))
      girl.sad=1
    }
    return
  }
  const slip=over(6,.092,.899)*(1-over(8,.19,.604))
  const nails=over(7,.488,.765)
  const paw=s.use('white flour paw',g=>{
    trim(g,0,-.329,0,.424,.686,'#d66c73',.139)
    disk(g,0,0,.014,.39,.361,'#f5b46a',o=>o(ivory,0,.011,.366,.321))
    disk(g,0,0,.065,.19,.167,'#e58084')
    const tips=[]
    for(let j=-1;j<=1;j++){
      const x=.244*j,y=.303-.078*Math.abs(j)
      disk(g,x,y,.023,.133,.157,ivory,o=>o('#e59494',0,0,.076,.091))
      tips.push(patch(g,x,y+.107,.044,soft([[-.078,0],[-.016,.248],[.018,.268],[.081,0]],1),'#674135'))
    }
    return {tips}
  })
  paw.userData.parts.tips.forEach(m=>m.scale.y=nails)
  inFrame(paw,seam.x,seam.y-.706+.501*slip,seam.z+.231+slip*.603,slip*1.498,.091*sin(t*5.786))
  const hole=s.sight(.576,.37,-1.41)
  const rip=over(9,.548,.752),reveal=over(10,-.149,.303)
  const crack=s.use('eye hole',g=>{
    patch(g,0,0,0,petal(12,0,0,.552,.557,.122),'#f8e3b4')
    disk(g,0,0,.025,.434,.408,'#5c3133')
    const eye=group(g,0,0,.039)
    disk(eye,0,0,0,.426,.414,'#e78226',(o,a,r,l)=>{
      for(const d of sides)l('#622f24',.076,[.162*d,.371],[.109*d,.188])
    })
    const white=group(eye,0,-.032,.047)
    disk(white,0,0,0,.32,.284,ivory)
    const pupil=disk(white,0,0,.022,.207,.226,ink,o=>{o(ivory,-.064,.091,.063);o(ivory,.044,-.029,.026)})
    return {eye,white,pupil}
  })
  inFrame(crack,...hole.toArray(),rip*.381+reveal*.659)
  const {eye,white,pupil}=crack.userData.parts
  eye.visible=reveal>.091
  white.scale.y=.987-.942*(arc(progress(10,.451,1.209))+arc(progress(10,.376,2.398)))
  pupil.position.x=.076*cos(5.067*t)
  for(const [i,o] of [boy,girl].entries()){
    peek(o,.647*beat(6))
    startle(o,.874*beat(7,.612+.123*i,.943+i*.061))
    o.sad=beat(7)+beat(8)
    go(o,i?1.919:.508,i?.367:-1.137,over(8,.269+i*.14,.916),i?-.696:1.794)
    lookUp(o,beat(8,.634,1)+beat(9))
    if(!i){
      grasp(o,1,hole,beat(9,.552,.705,.807))
      jump(o,over(9,.361,.964),.636)
    }
    go(o,i?2.383:-1.212,.279,over(10,-.157,.439),i?-.649:.652)
    startle(o,beat(10,.283,.912))
  }
}
function yard(s){
  const {actor,over,beat,t}=s
  const boy=actor('a',-3.219,-.654,.783)
  const girl=actor('b',-4.141,-.781,.787)
  const tiger=actor('e',-5.492,.783,1.181)
  tiger.disguise=true
  go(tiger,-.901,1.176,over(6,-.193,.362),.496)
  scan(tiger,over(6,.275,.734))
  go(tiger,-6.851,1.078,over(6,.67,1.094),-1.381)
  const jar=s.use('backyard crock',g=>{stoneware(g,'#6a4241',1.443,.791)})
  inFrame(jar,1.826,floor,.655)
  for(const [i,o] of [boy,girl].entries()){
    const tiptoe=over(1,-.067,.911)
    go(o,-1.794-i*.977,-.406,tiptoe,1.036)
    o.down+=.058*arc(tiptoe)
    go(o,.367-i*.889,-.124,over(2,-.075,.985),1.019)
    const hide=over(3,.235+i*.091,.773+.137*i)
    go(o,2.318-i*.895,-.154,hide,i?.573:-.678)
    jump(o,over(3,.024+i*.067,.481+i*.061),.326)
    const low=beat(6,.164,.721)
    o.down+=.29*low
    bend(o,.842*low)
    o.sad=beat(4)+beat(5)
    o.shut=beat(4,.418,.786)
    o.lean+=.056*cos(9.67*t)*beat(4)
    o.tilt+=.041*sin(t*25.134)*beat(5)
    if(i)lookUp(o,beat(5))
    go(o,6.511-i*.869,.13,over(7,.146+i*.072,.997+i*.092),1.229)
  }
  holdTogether(s,boy,girl,beat(5)+beat(6,.026,.83))
}

function inset(s,o,p){
  o.portrait=true
  s.after(()=>{
    const g=o.obj.root
    g.position.add(p.clone().sub(head(o)))
    g.updateMatrixWorld(true)
  })
}
function wellWater(s){
  const {over,actor,beat,t,progress}=s
  const center=s.sight(.497,.52,.09)
  const lower=over(7,.066,.658),lift=over(8,.092,.813)
  const water=s.use('moon reflection',g=>{
    disk(g,0,0,0,1.666,1.013,'#476c90',(o,a,r,l)=>{
      o('#819bad',.127,.013,1.351,.812)
      o('#63829a',-.02,-.03,1.249,.766)
      o('#abc5c1',.393,.609,.23,.099)
      for(let j=0;j<7;j++)o('#a7ccd0',.61*cos(j*3.44),j*.216-.642,.171,.022)
    })
  })
  inFrame(water,...center.toArray(),1)
  for(const [i,c] of child.entries()){
    const p=center.clone().add(V(i?.571:-.563,-.023+.036*cos(t*3.61+i),.146))
    const o=actor(c,0,0,0)
    o.roll=pi+.051*cos(3.27*t+i)
    o.scale=(1.421-.339*i)*(1-ease(lower,.584,.914))
    o.joy=beat(6,.43,.886);o.absent=o.scale<.01
    inset(s,o,p)
  }
  for(let j=0;j<3;j++){
    const u=progress(7,1.241,1.371+.355*j)
    if(!arc(u))continue
    const ripple=s.use('well wave'+j,g=>{
      for(const d of sides)patch(g,0,0,0,soft([[d*.867,.532],[d*.314,.729],[0,.756],[-d*.136,.729],[d*.632,.518],[d*.934,.202],[d*.923,-.23],[d*1.053,-.029],[d*1.076,.229]]),'#c2e9ff')
    })
    inFrame(ripple,center.x,center.y,.642,1.48*u)
  }
  const bucket=s.use('wooden bucket',g=>{
    patch(g,0,-.686,.009,soft([[-.54,.963],[.533,.963],[.441,.037],[0,-.046],[-.432,.047]],1),'#bb713e',(o,a,r,l)=>{
      for(let j=-4;j<=4;j++)l('#8a4d2e',.022,[.122*j,.963],[.096*j,.001])
      for(const h of [.237,.737]){
        r('#453845',-.568,h,.999+.11,.079)
        for(let j=-2;j<=2;j++)o('#c69b65',j*.171,h+.036,.031)
      }
    })
    disk(g,0,.267,.048,.548,.156,'#db9446',o=>o(wood,0,0,.462,.128))
    const lake=disk(g,0,.253,.087,.46,.114,sky,o=>o(ivory,.16,.013,.131,.029))
    for(const d of sides)trim(g,.242*d,.522,.119,.059,.801,'#af8745',d*.65)
    return {lake}
  })
  const centerY=center.y+3.752-3.536*lower+1.632*lift
  inFrame(bucket,center.x+.129*sin(6*t)*lower,centerY,1.021,.865,-.366*arc(lower)+.214*arc(lift))
  bucket.userData.parts.lake.visible=lower>.83
  cord(s,'well rope',bucket.localToWorld(V(0,.868,.054)),V(center.x,8.569,1.042),.069,'#cc974a',39)
  for(let j=0;j<2;j++)sprinkle(s,'splash'+j,center.x,center.y+.271,1.552,progress(j?8:7,1.571,j?.153:1.617),sky,18,1.271,1.572,.274)
}
function tree(s){
  if(s.plate==='sm_bg_well_top_night')return wellWater(s)
  const {actor,t,beat,over,progress}=s
  const branch=s.sight(.446,.334,-.583)
  const bark=s.use('sycamore',g=>{
    patch(g,0,0,0,soft([[-.687,-.258],[-.853,.067],[-.591,.201],[.463,.038],[1.229,.223],[1.447,.437],[1.502,.122],[1.029,-.136],[.431,-.166]],1),'#453953',(o,a,r,l)=>{
      l('#6a5978',.053,[-.558,.121],[.317,-.034],[.952,.06],[1.361,.231])
    })
    for(const j of [0,1,2])patch(g,1.249+j*.184,.245+j*.044,.017,leaf(.293,.367),'#716093').rotation.z=-.614*j
  })
  inFrame(bark,branch.x,branch.y,branch.z-.451)
  for(const [i,c] of child.entries()){
    const o=actor(c,4.01+i*.963,.254+.328*i,-1.235)
    go(o,.37+i*.91,-.09,over(1,-.153,.959+.068*i),-.729)
    lookUp(o,beat(2,.149,.971))
    point(o,-1,i?0:beat(2,.329,.932),.352)
    const ascend=over(3,.017+.176*i,.798+i*.245)
    const settle=over(4,.042+i*.13,.503+i*.193)
    const x=branch.x-.369+i*.943
    go(o,-.876+.64*i,-.604,over(2,.642+i*.063,.991+i*.069),-.773)
    o.x+=(-.544-.522*i)*arc(ascend)
    o.x=mix(o.x,x,ease(ascend,.318,1))
    o.yaw+=.494*ascend
    o.y+=ascend*(branch.y-.043)+arc(ascend)*.092*cos(12*pi*ascend)
    o.z-=.121*ascend;o.yaw-=.539*arc(ascend)
    o.climb=ascend*pi*10+.024;o.tuck=arc(ascend)
    for(const d of sides)arm(o,d,.211,1.218+.246*d*sin(o.climb),.316,arc(ascend))
    o.scale=1-.179*ascend
    o.y+=.028*settle
    const laugh=beat(9,.27,.961)+beat(15,.02,.471)
    o.joy=laugh;o.tilt+=.086*laugh*sin(8.197*t)
    if(laugh>0)both(o,.099,1.353,.261,laugh,'hold')
    const down=beat(5)+beat(10)+beat(11)+beat(13)+beat(14)
    o.nod+=.341*down;o.lean+=.166*down
    if(!i){
      const shh=beat(16,.049,.689)
      arm(o,1,.025,1.374,.337,shh,'point')
      o.look+=1.373*shh
      point(o,-1,beat(12,.384,.881),-.229)
    }else{
      point(o,-1,beat(15,.479,.889),-.292)
    }
    o.sad=beat(17);o.tilt+=.034*sin(24.167*t)*beat(17)
  }
  const tiger=actor('e',5.86,.454,-1.139)
  tiger.scale=.879
  tiger.absent=t<s.at(5)-.331
  go(tiger,-2.861,-.296,over(5,-.105,.813),-1.037)
  peek(tiger,beat(5,.741,1))
  tiger.yaw+=1.829*over(10,.238,.55)
  lookUp(tiger,beat(10,.331,1)+beat(11)+beat(12))
  tiger.tilt-=.114*beat(11,.431,.872)
  arm(tiger,1,.391,1.477,.294,beat(11,.272,.796),'open')
  go(tiger,-1.682,.051,over(13,-.1,.316),.988)
  const drench=over(13,.179,.496)
  const oil=beat(13,.186,.689)
  arm(tiger,1,.297,1.323,.558,oil)
  if(oil>.003)s.after(()=>{
    const p=wrist(tiger)
    const jar=s.use('sesame oil',g=>{stoneware(g,wood,.571,.223,false);disk(g,0,.221,.229,.129,.091,gold)})
    inFrame(jar,...p.toArray(),oil,-1.734*drench)
    for(let j=0;j<4;j++){
      const u=ease(drench,.114*j,.456+.174*j)
      const q=jar.localToWorld(V(0,.537,.036))
      q.x+=.171*u;q.y-=.998*u
      const drop=s.use('oil'+j,g=>{disk(g,0,0,0,.053,.129,gold)})
      inFrame(drop,...q.toArray(),arc(u))
    }
  })
  const slide=over(14,-.136,.909)
  const slip=sin(pi*slide*2)**2
  const up=over(13,.614,.998)*(1-ease(slide,0,.18))
  const climb=over(17,.079,.939)
  const effort=slip+.734*up+climb
  tiger.x+=.316*effort
  tiger.y+=.792*up+.91*slip+1.233*climb
  tiger.roll=.397*slip
  tiger.climb=pi*(slide*8+climb*9+.144);tiger.tuck=clamp(effort*2.184)
  tiger.surprise=beat(14,.041,.923)
  for(const d of sides)arm(tiger,d,.377,1.31+.23*d*sin(tiger.climb),.424,clamp(effort*2.129),'hold')
  tiger.nod+=.144*sin(t*5.174)*beat(15)
  for(let j=0;j<4;j++){
    const mark=s.use('bark mark '+j,g=>{
      patch(g,0,0,0,[[0,.083],[-.165,0],[.021,-.121],[-.248,-.01]],'#efc686')
    })
    const u=ease(climb,.047+j*.236,.18+j*.253)
    inFrame(mark,-1.057+.089*j,1.056+j*.357,-.534,u)
    sprinkle(s,'wood'+j,-1.134,1.194+j*.357,.074,arc(u),inks.oat,5,.296,.479,.422)
  }
}
function braid(s,key,x,bottom,height,dark=false,tilt=0){
  const g=s.use('twist '+key,g=>{
    const w=dark?.057:.084
    board(g,0,0,0,w*2,height,dark?'#96613c':'#f1aa26',(o,a,r,l)=>{
      for(let j=0;j<height/.12;j++){
        const y=j*.12
        l(dark?'#6e4029':'#b77017',.027,[-w,y],[w,y+.133])
        l(dark?'#d99c6a':'#ffdb68',.034,[-w,y+.049],[w,y+.165])
      }
    })
    if(dark)for(let j=-1;j<=1;j++)trim(g,j*.054,-.036,.02,.031,.176,'#8c562d',j*.337)
    else disk(g,0,.074,.02,.133,.116,gold)
  })
  return inFrame(g,x,bottom,.963,1,tilt)
}
function clouds(s){
  const {actor,t,over,beat,fit,progress}=s
  const down=over(4,.113,.867)
  const climb=fit(6,7)
  const x=.132*sin(t*2.38)*down
  braid(s,'strong',x,6.119-down*5.824+climb*2.417,7)
  const tiger=actor('e',-2.259,-.831,.719,-1.778)
  const approach=over(2,-.211,.832)
  tiger.y+=1.674*approach-2.331*over(4,.208,1)
  tiger.scale=.756;tiger.absent=tiger.y<-1.543
  lookUp(tiger,1)
  both(tiger,.356,1.365,.528,approach,'open')
  const perch=s.use('high branch',g=>{
    patch(g,0,0,0,soft([[-1.81,-.296],[-1.043,-.027],[.249,.032],[1.52,.161],[1.371,-.039],[.634,-.184],[-.115,-.246],[-1.63,-.697]]),'#3f2b52')
    for(let j=0;j<4;j++)patch(g,-1.961+j*.924,-.442+.081*j,-.022,petal(12,0,0,.842,.363,.067),j%2?'#695377':'#57466b')
  })
  inFrame(perch,-.162,.263-1.517*over(6,.024,.877),.057)
  const kids=child.map((c,i)=>actor(c,i?.491:-.466,-.035,i?-.243:.261,.278))
  holdTogether(s,...kids,beat(1))
  for(const [i,o] of kids.entries()){
    const reach=over(5,.014+.131*i,.623+i*.105)
    const hold=reach*(1-over(8,.343,.781))
    const prayer=beat(2,.471,1)+beat(3)
    both(o,.057,1.219,.322,prayer,'hold')
    o.shut=.86*prayer;o.sad=beat(1)+beat(2)
    lookUp(o,beat(3)+beat(4))
    o.scale=1-.158*reach
    o.x=mix(o.x,x+(i?.32:-.325),reach)
    o.z+=.789*reach
    const cross=over(8,.316,.734)
    const switchToCloud=(i?1:-1)*cross
    o.x+=switchToCloud*1.367
    o.y+=reach*(i?.288:1.503)+climb*1.639+.049*sin(7*t)*hold+arc(cross)*.406
    o.y-=cross*(i?.01:1.225)
    o.yaw+=(i?-1:1)*(.888*hold-.169*cross)
    const beatLeg=climb*14*pi+i*pi+3*pi*reach
    o.climb=beatLeg+.571;o.tuck=hold
    for(const d of sides)grasp(o,d,V(x,o.y+o.size*(.969+.139*d*sin(beatLeg)),.949),hold)
    o.joy=beat(7)+beat(8)
    wave(o,i?1:-1,over(8,.661+i*.057,1))
    const bank=s.use('cloud bank '+i,g=>cloud(g,i?'#ecd9fe':ivory))
    inFrame(bank,(i?1:-1)*1.744,1.274,-.146,.996*over(8,.019,.339))
  }
  for(let j=0;j<6;j++){
    const u=clamp((s.t-s.at(7)+.858-.899*j)/2.256)
    if(u<=0||u>=1)continue
    const puff=s.use('cloud '+j,g=>cloud(g,j%2?'#d1b7ed':ivory))
    const dir=j%2?1:-1
    inFrame(puff,dir*(.804+1.961*u),4.681-5.967*u,1.18+.072*j,.943*arc(u))
  }
}
function sorghum(s){
  const {actor,t,beat,over,progress}=s
  const w=actor('e',-.383,.192,.392)
  const ask=beat(2,.051,.467),reach=over(3,.084,.587)
  const length=over(2,.473,.977),lift=over(4,.059,.934)
  const breakAt=over(5,.528,.689),drop=over(6,-.173,.364),land=over(6,.281,.59)
  const swing=beat(5,.082,.604)*.063*sin(13.678*t)
  w.x-=.143*reach*(1-drop)
  w.yaw+=.671*reach*(1-drop)
  w.x+=.052*sin(4.915*t)*reach*(1-drop)
  w.z+=.407*reach*(1-drop)
  w.y+=1.871*lift*(1-drop)
  w.seat=land*(1-over(8,.114,.376))
  w.haunch=.931*w.seat
  w.climb=13*pi*lift+.28;w.tuck=reach*(1-drop)
  w.down=.158*arc(land)
  w.roll=swing-.392*arc(drop)
  w.surprise=breakAt*(1-land);w.shut=land
  w.cry=beat(7);w.sad=land
  w.bump=over(7,.234,.613)
  both(w,.064,1.289,.438,ask)
  lookUp(w,beat(1)+beat(2))
  const ropeX=-.034+swing
  const bottom=6.327-6.049*length+1.853*lift*(1-drop)
  braid(s,'old top',ropeX,bottom+1.931+2.663*breakAt,6.22,true)
  const broken=braid(s,'old end',ropeX+drop*.752,bottom-.23*drop,1.939,true,.056*sin(t*4)*lift*(1-drop)-1.568*drop)
  broken.rotation.x=-.142*drop
  for(const d of sides){
    const p=V(ropeX,w.y+1.316+.161*d*sin(w.climb),.933)
    grasp(w,d,p,reach*(1-breakAt))
    if(breakAt>.01){
      w.worldHands=null
      arm(w,d,.658,1.418,.246,breakAt*(1-land),'open')
    }
  }
  w.joy=beat(3)+beat(4)
  arm(w,-1,.427,1.416,.361,beat(7,.356,.993))
  stars(s,'bump',V(w.x,2.434,.481),over(7,-.239,1.14),4,gold,.676)
  halo(s,'snap',V(.009,3.892,1.017),progress(5,.961,1.153))
  sprinkle(s,'chaff',w.x,.16,1.314,progress(6,1.646,.19),inks.oat,32,1.292,2.142)
  go(w,6.639,-.032,over(8,.219,1.067),1.372)
  w.shut=land*(1-over(7,.823,1))
}
function heaven(s){
  const {actor,t,over,beat}=s
  const exchange=over(6,.127,.943)
  const rise=over(2,.033,.913)
  const night=over(3,.496,.886)*(1-over(6,.546,.968))+.324*over(8,.179,.809)
  const mat=s.world.stock.material
  mat.color.setRGB(.68-.49*night,.68-.429*night,.68-.118*night)
  mat.emissiveIntensity=.273-.136*night
  for(const m of s.world.root.children)if(m.visible&&m.material&&m!==s.world.stock){
    m.material.color.copy(mat.color);m.material.emissiveIntensity=mat.emissiveIntensity
  }
  for(const [i,c] of child.entries()){
    const d=i?1:-1
    const o=actor(c,d*.653,.409,-d*.189)
    const p=V(2.456*d*cos(exchange*pi),2.729+.091*cos(t*2.611+i)-.831*d*sin(pi*exchange),.163)
    const carrier=s.use('orb '+i,g=>{
      if(i){
        disk(g,0,0,-.054,1.154,1.154,'#fff0bd',(o)=>{
          for(let j=0;j<12;j++)o('#e8be71',.943*sin(j*2.681),.942*cos(j*2.681),.056+j%3*.049,.07+j%3*.036,j)
        })
      }else{
        patch(g,0,0,-.09,petal(14,0,0,1.446,1.446,.159),'#fbaa16')
        disk(g,0,0,0,1.029,1.029,'#ffda56')
      }
    })
    const turn=exchange*pi
    inFrame(carrier,2.456*d,2.729+.091*cos(t*2.611+i),-.197,rise*(.967+.073*beat(3,i?.611:.02,i?.953:.468)),i?0:.06*t)
    if(rise<.527){
      wave(o,d,over(1,.147,.719))
      jump(o,over(1,.234,.893),.219)
      o.joy=beat(1)
      o.x=mix(o.x,2.456*d,ease(rise,.034,.579));o.y+=.675*arc(rise)
      o.scale=1-.53*rise
    }else{
      o.scale=.793+(1.077-.218*i)*ease(rise,.423,1)
      if(i){o.sad=beat(4);o.cry=beat(4,.564,.94)}
      else o.joy=beat(5)+beat(6,.036,.842)
      o.joy=(o.joy||0)+beat(7)+beat(8)
      o.yaw=-d*.191*cos(turn)
      o.tilt=.141*sin(t*3.931)*beat(5)
      inset(s,o,p)
    }
    halo(s,'light'+i,p,over(7,i?.068:.346,i?.649:.989),i?gold:ivory,9,1.282)
  }
}
export default function play(s){
  switch(s.page){
    case 1:return morning(s)
    case 2:return kitchen(s)
    case 3:case 4:case 5:return pass(s)
    case 6:return door(s)
    case 7:return yard(s)
    case 8:return tree(s)
    case 9:return clouds(s)
    case 10:return sorghum(s)
    case 11:return heaven(s)
  }
}
play.high=p=>p===8||p===9
play.airborne=p=>p===10
play.width=p=>[0,10.789,9.549,10.61,10.61,10.61,8.425,10.011,11.859,10.982,10.787,10.122][p]
