import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales29'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales29'

import {pins,road} from './bremen-road.js?v=path1'

// d c b g are the four successive voices. The last entry in each chord
// comes from the mouth of the standing singer, even when it is on a perch.
const band='dcbg'
function sing(s,o,w,volume=1){
  if(w<=0)return
  const loud=w*(.668+.332*cos(9.119*s.t+o.phase))
  o.nod-=.427*loud
  o.lean-=.186*loud
  o.joy=w;o.open=loud>.494;o.level=loud
  o.reach+=.83*loud;o.puff=.327*loud
  s.after(()=>music(s,'tune '+o.ch,mouth(o).add(V(0,.141,.203)),w*volume,4,[gold,sky,rose,red][band.indexOf(o.ch)]))
}
function printedWheel({now,sight,use}){
  const p=sight(.846,.532,-1.84)
  const wheel=use('waterwheel',g=>{
    for(let i=0;i<12;i++){
      const m=group(g)
      m.rotation.z=i*pi/6
      trim(m,0,.469,0,.083,.934,i%2?'#80421d':wood)
      block(m,0,.803,.028,.491,.129,.233,i%2?'#995932':'#81432b')
    }
    disk(g,0,0,.138,.169,.162,wood)
    disk(g,0,0,.161,.077,.077,inks.ash)
  })
  inFrame(wheel,p.x,p.y,p.z,1.042,-.397*now,-.427)
}
// The dog hides in the same bush on the approach and after leaving it.
function wayside(s,shake=0){
  const x=2.819+(2-s.page)*8.32
  const b=s.use('bark',g=>shrub(g,inks.pine))
  inFrame(b,x,floor,s.site?-.296:.704,1.911,shake)
}
function mill(s){
  const {t,fit,step,over,beat}=s
  if(!s.site)printedWheel(s)
  else wayside(s)
  const d=s.actor('d',-3.174,.226,1.273),e=s.actor('e',2.376,.061,-.52)
  const lift=over(5,.448,.916),slip=over(3,.34,.719)
  go(d,-.821,.481,fit(1,2),.968)
  d.sad=.388+.612*step(2,2.13)-lift
  d.shut=.858*beat(3,.369,.873)
  d.lean+=.364*d.sad
  d.down=.377*beat(3)
  d.tilt+=.123*sin(19.344*t)*beat(3,.138,.68)
  d.perk=.54*d.sad-.63*lift
  d.nod+=.176*d.sad+.047*sin(15*t)*beat(3)
  const pack=s.use('heavy load',g=>{sack(s.H,g)})
  s.after(()=>{
    const a=d.obj.deck.getWorldPosition(V())
    const b=V(-1.75,floor,1.393)
    const v=a.lerp(b,slip)
    inFrame(pack,v.x,v.y+.196*arc(slip),v.z,1.176,.161*sin(18*t)*beat(3,.06,.31)-slip*arc(slip),.08)
  })
  sprinkle(s,'dust',-1.741,.169,1.391,over(3,.68,.975),inks.oat,9,.271,.552)
  go(e,1.632,.531,step(3,1.983),-.678)
  no(e,over(4,.018,.45))
  point(e,-1,beat(4,.503,.947))
  e.nod+=.231*beat(3)
  sing(s,d,beat(6,.298,.856))
  // Walk past the miller on the near side of the lane. Leave the sack
  // where it fell and keep the same lead hoof going into the next view.
  if(s.site)go(e,.149,-1.559,over(6,.078,.622),.774)
  go(d,.074,1.53,over(6,.517,.964),1.417)
}
function dog(s){
  const {t,beat,over,step}=s
  const d=s.actor('d',-3.425,.291,1.317)
  go(d,-1.937,.341,over(1,0,.786),1.027)
  const bark=beat(2,.371,.931),emerge=over(3,.059,.936),weary=1-over(6,.186,.676)
  d.nod+=.262*beat(3);d.perk=-.581*bark
  d.surprise=bark
  wayside(s,.073*sin(15*t)*beat(1,.641,.951)+.151*bark*sin(22*t)-.093*arc(emerge))
  const c=s.actor('c',2.813,-.149,-1.212)
  c.absent=emerge===0
  go(c,.669,.771,emerge,-.88)
  c.down=.102*weary
  c.haunch=.522*weary
  c.lean+=.388*weary
  c.sad=weary
  c.pant=beat(4,.058,.947)*(.792+.207*sin(17*t))
  c.open=c.pant>.01||c.open
  c.nod+=.097*c.pant*sin(13.146*t)
  c.perk=-.459*(1-weary)
  const a=s.sight(.753,.624,1.331)
  s.after(()=>music(s,'woof',a,.78*bark,3,ivory))
  sing(s,d,beat(6,.533,.942))
  jump(c,s.progress(6,.739,s.until(6)-s.at(6)-.886),.411)
  if(s.site)c.yaw=mix(c.yaw,1.328,ease(t,s.sc.tOut-2.37,s.sc.tOut-1.376))
}
function printedPerch(s,roof){
  const perch=s.sight(roof?.758:.611,roof?.263:.234,-1.346)
  // A real landing in the same plane as the feet. Its upper face stays
  // behind the toes, including when the cat sits down to sing.
  const seat=s.use(roof?'low fir bough':'coping stone',g=>{
    if(roof){
      block(g,-.142,-.049,0,1.194,.098,.296,'#71412f')
      for(let i=0;i<3;i++){
        const sprig=group(g,.159+.129*i,-.081,-.023)
        sprig.rotation.z=-1.869+.159*i
        for(let j=0;j<6;j++)patch(sprig,0,.079*j,.015*j,leaf(.137,.331),j%2?'#2c552c':'#648043').rotation.z=(j%2?1:-1)*.562
      }
    }else{
      for(const d of sides){
        block(g,d*.287,-.103,0,.569,.206,.688,d>0?'#9e7965':'#a67e66')
        block(g,d*.291,-.029,.017,.58,.058,.713,'#c09b7e')
      }
      block(g,0,-.334,-.097,.943,.279,.429,'#86766a')
      for(const d of sides)for(let j=0;j<4;j++)patch(g,d*(.39+.052*j),-.138-.041*j,.337,leaf(.126,.188),j%2?'#8a9948':'#657736').rotation.z=d*(.624+.381*j)
    }
  })
  inFrame(seat,perch.x,perch.y,perch.z)
  return perch
}
function village(s,roof){
  const {t,over,beat,step}=s
  if(!roof&&s.site)wayside(s)
  const perch=s.site?(roof?pins.rooster:pins.cat):printedPerch(s,roof)
  const fall=over(6,.177,.578)
  // Frame the whole procession on arrival. Keeping the same spacing
  // through the bend leaves the donkey's tail clear of the left wing.
  const x0=roof?-4.346:-3.782
  const d=s.actor('d',x0,.13,1.29),c=s.actor('c',x0+2.205,.617,1.118)
  const before=[d,c]
  if(roof)before.push(s.actor('b',x0+3.734,.317,1.112))
  const call=beat(2,.372,.823)
  for(const [j,o] of before.entries()){
    go(o,[-2.46,-.321,1.184][j],.293+.451*(j%2),over(1,.106*j,.739+.097*j),1.023)
    lookUp(o,step(2,.533)*(.932-.823*fall))
    o.perk=-.38*call
  }
  const x=roof?2.641:1.628,z=.819
  const o=s.actor(roof?'g':'b',mix(perch.x,x,fall),mix(perch.z,z,fall),-1.076)
  o.y=mix(perch.y,floor,fall)+arc(fall)*(roof?.611:.768)
  o.fly=arc(fall)
  if(!roof)o.land=fall
  o.sad=over(3,0,.391)-over(roof?5:4,.516,.871)
  o.haunch=.539*o.sad*(roof?0:1)
  o.nod+=.306*(1-fall)+.276*o.sad
  o.tilt+=.093*sin(t*3.1)*o.sad
  sing(s,o,call,.662)
  sing(s,roof?d:c,beat(roof?5:4,.588,.946))
  if(!roof)sing(s,o,beat(5,.283,.973))
  if(s.site)o.yaw=mix(o.yaw,1.31,ease(t,s.sc.tOut-2.426,s.sc.tOut-1.519))
  if(roof)for(const [j,m] of [...before,o].entries())jump(m,s.progress(7,.729,.294+.675*j),.256)
}
function chorus(s,end=false){
  const {t,over,beat,progress}=s
  for(let j=0;j<4;j++){
    const d=j<2?1:-1
    const o=s.actor(band[j],[-3.068,-.761,1.217,2.925][j],[-.08,.75,.754,.222][j],d*.673)
    if(!end&&s.site&&j>1)o.yaw=mix(1.426,o.yaw,ease(t,s.at(1)-.042,s.at(1)+.842+.119*j))
    const single=end?beat(j===0?5:j===3?6:2,.271,.769):beat(2,.147*j,.147*j+.115,.12)
    const all=end?beat(7):over(2,.653,.712)
    const a=(end?.411:1)*beat(1)+single+all
    o.tilt+=.081*a*sin(t*4.419+o.phase)
    o.nod+=.083*sin(t*4.419)*all
    if(end){
      jump(o,progress(3,.859,.144+.241*j),.219+.078*j)
      jump(o,progress(3,.738,1.643+.221*j),.371)
      o.joy=1
      o.focus+=.277*d*beat(4)
    }else jump(o,progress(2,.758,s.until(2)*.728-s.at(2)*.728+.164*j),.285)
    sing(s,o,clamp((end?0:.782*beat(1,.25,1))+all+.913*single),.852)
  }
  if(end)flutter(s,'orchard',2.597*cos(.855*t),2.534+.334*cos(2.527*t),.098,.656)
}
function forest(s){
  const {sight,t,fit,over,beat}=s
  const p=s.site?pins.owl:sight(.309,.209,-1.189)
  const owl=s.use('owl',g=>{
    disk(g,0,.329,0,.325,.373,wood)
    disk(g,0,.236,.024,.242,.231,inks.oat)
    for(const d of sides){
      disk(g,d*.089,0,.016,.069,.059,gold)
      patch(g,d*.162,.668,.025,[[-.117,-.103],[.153*d,.184],[.109,-.091]],inks.cocoa)
      disk(g,d*.132,.546,.053,.154,.157,ivory)
      disk(g,d*.123,.547,.079,.064,.071,ink)
    }
    patch(g,0,.478,.11,[[-.051,0],[.057,0],[0,-.078]],gold)
  })
  const boo=beat(2,.6,.911)
  inFrame(owl,p.x,p.y,p.z,1+.089*sin(t*8)*boo,.137*sin(t*2.435))
  const up=over(5,.177,.988),down=over(7,-.036,.547)
  const travel=over(7,.223,1.021)
  for(let j=0;j<4;j++){
    const o=s.actor(band[j],[-.377,-2.013,-3.25,-4.443][j],.066+.368*(j%2),1.215)
    const tired=beat(4,.204,.941)
    go(o,o.x+1.899,o.z+.219,fit(1,3),.841)
    o.sad=.829*tired;o.down=.183*tired;o.lean+=.367*tired;o.nod+=.415*tired
    if(j===3){
      const w=up-down
      o.x=mix(o.x,p.x+.743,w)
      o.z=mix(o.z,p.z+.36,w)
      o.y+=w*(p.y-floor-.063)+.337*(arc(up)+arc(down))
      o.fly=arc(up)+arc(down)
      o.yaw-=.66*beat(6,.45,.92)
      o.nod+=.373*w
      o.reach=beat(6,.056,.861)
    }else{
      o.yaw-=1.554*(over(5,.189,.657)-over(6,.272,.672))
      lookUp(o,.778*(up-down))
    }
    go(o,o.x+2.18,o.z-.979,travel,1.337)
  }
  const light=s.site?V(5.371,2.131,-2.474):sight(.787,.495,-1)
  halo(s,'house',light,over(6,.058,.895),gold,6,.361)
}

// Both views of the tower use the same physical back, including the
// smaller staging by the window. Pose the lower player before reading it.
function balance(s,o,index,weight){
  o.stack=weight
  if(!index||weight<=0)return
  const lower=s.cast[band[index-1]]
  s.after(()=>{
    const pin=lower.obj.deck.getWorldPosition(V())
    const p=o.obj.root.position
    p.x+=weight*(pin.x-p.x)
    p.z+=weight*(pin.z-p.z)
    p.y+=weight*(pin.y-lower.y-lower.obj.backHeight*lower.size*(lower.scale??1))
  })
}
function tower(s){
  const {t,fit,over,beat}=s
  const sill=s.site?V(pins.window.x,pins.window.y,pins.window.z):s.sight(.726,.391,-.97)
  const jumpAt=[over(4,.102,.858),over(5,.11,.389),over(5,.56,.843),over(6,.339,.79)]
  let h=floor
  for(let j=0;j<4;j++){
    const landed=jumpAt[j]
    const start=[.314,-1.927,-3.319,-4.491][j]
    const o=s.actor(band[j],start,.093+.396*(j%2),1.184)
    go(o,start+1.5,o.z+.223,fit(1,1),1.096)
    lookUp(o,(.769-.193*j)*beat(2))
    if(j===3)jump(o,s.progress(2,.824,1.219),.837)
    const target=sill.x-[.624,.771,.839,.928][j]
    if(!j)go(o,target,-.488,landed,1.164)
    else {
      const next=j===1?over(4,.34,.817):j===2?over(5,.213,.487):over(5,.481,.937)
      go(o,-.114-.083*j,[0,.217,.493,.689][j],next,1.207)
      o.x=mix(o.x,target,landed)-.245*arc(landed)
      o.y=mix(floor,h,landed)+.613*arc(landed)
      o.z=mix(o.z,-.46+.022*j,landed)
      o.fly=arc(landed)
      o.yaw=mix(o.yaw,1.164,landed)
    }
    const weight=jumpAt[j+1]||0
    const wobble=arc(weight)
    o.tilt+=.108*wobble*sin(t*7.724);o.nod+=.169*wobble
    o.shut=.772*wobble
    if(j===3){
      o.lean+=.499*beat(6,.837,.992)
      o.nod+=.154*landed
    }
    balance(s,o,j,landed)
    h+=o.size*(o.obj.backHeight||0)
  }
  halo(s,'reach',sill,over(6,.72,1.078),gold,7,.863)
}
// From the branch outside, the lower right pane is open to the rooster.
// The sill supports both feet. The men and table stay beyond the glazing.
function lookout(s){
  const z=2.03
  const {x,y}=s.sight(.5,.82,z),w=s.sight(1,.82,z).x*2
  const tall=s.sight(.5,.035,z).y-y
  const frame=s.use('thieves window',g=>{
    const beam='#774336',golden='#ce8b50',rim='#643137'
    const span=w*.906,left=-span/2,right=span/2
    const wall='#303058',stone='#453c68'
    board(g,0,-1.72,0,w*1.18,1.72,wall)
    for(const a of sides){
      block(g,a*(right+.626),-.024,0,1.176,tall+.61,.12,wall)
      block(g,a*right,0,.024,.217,tall+.19,.247,beam)
      block(g,a*(right-.089),0,.133,.043,tall+.124,.054,golden)
      for(let j=0;j<4;j++)board(g,a*(right+.204),.184+j*.838,.073,.153,.209,stone)
    }
    block(g,0,tall,.016,span+.432,.477,.27,rim)
    block(g,0,tall-.038,.157,span+.332,.082,.046,golden)
    block(g,0,-.321,.047,span+.46,.317,.372,rim)
    block(g,0,-.157,.336,span+.633,.157,.862,beam)
    block(g,0,-.039,.767,span+.613,.038,.021,golden)
    for(let i=-5;i<=5;i++)board(g,.777*i,-.707+.076*cos(2*i),.029,.66,.225,i%3?stone:'#3f345a')
    const upright=span*.206
    block(g,upright,0,.018,.094,tall,.09,beam)
    block(g,upright-.024,.001,.069,.027,tall,.023,golden)
    block(g,0,tall*.701,.068,span-.168,.114,.079,beam)
    block(g,0,tall*.701,.118,span-.162,.024,.021,golden)
    // Small folded sprays of the same night ivy as the preceding page.
    for(let i=0;i<12;i++){
      const a=i>6?1:-1,j=i%7
      const sprig=group(g,a*(right+.033-j*.086),tall+.112-.055*j,.233+.019*i)
      patch(sprig,0,0,0,leaf(.313,.461-.09*cos(5*i)),i%2?'#453257':'#67416a')
      trim(sprig,0,.188,.022,.017,.283,'#91627b')
      sprig.rotation.z=a*(i%2?1.813:2.921)
    }
  })
  inFrame(frame,x,y,z)
  return V(x+.312*w,y+.014,z+.426)
}
function feast(s){
  const {t,over,beat}=s,p=lookout(s)
  const r=s.actor('g',p.x,p.z,-1.779,p.y)
  const whisper=over(5,.078,.68)
  r.scale=1.458
  r.yaw+=1.093*whisper
  r.nod+=.529*whisper+.131*beat(2,.355,.827)
  r.lean+=.183*beat(2)+.126*whisper
  r.tilt=.124*sin(t*2.638);r.reach=beat(6,.158,.729)
  const a=s.actor('a',-.744,.036,.09),f=s.actor('f',-2.212,.105,.628),h=s.actor('h',.677,.084,-.577)
  lowTable(s,'booty',-.697,.871,3.971,.738,wood,true)
  const u=over(3,.015,.515),v=beat(4,.209,.859)
  a.joy=1;h.joy=1
  a.nod+=.281*(1-u)-.177*u;a.tilt=.101*sin(11*t)*beat(3,.699,.898)
  arm(a,1,.29+.193*u,.801+.546*u,.443-.136*u,1,'hold')
  arm(a,-1,.219,.881+.058*cos(t*7.727),.448,1,'hold')
  arm(f,1,.359,.89+.079*sin(t*5.218),.417,1,'hold')
  f.nod+=.323;f.lean+=.273
  arm(h,-1,.279-.127*v,.801+.529*v,.457-.116*v,1,'hold')
  h.nod+=.311*v+.094*cos(t*10.347)*v
  h.shut=v
  const pile=s.use('money',g=>{
    for(let i=0;i<14;i++)coin(g,.577*cos(i*2.419),.038+.03*(i%3),.261*sin(i*2.419),.832).rotation.x=-1.353
    berry(group(g,1.126,.157,.188))
  })
  inFrame(pile,-1.027,.812,.928)
  s.after(()=>{
    const p=wrist(h,-1)
    const m=p.lerp(mouth(h),.59*v)
    inFrame(s.use('bun',g=>{loaf(g)}),m.x,m.y+.087,m.z+.129,.751-.195*over(4,.493,.582),.29)
    for(const [i,o] of [a,f].entries()){
      const hand=wrist(o,1)
      inFrame(s.use('cash'+i,g=>{coin(g)}),hand.x,hand.y+.112,hand.z+.097,1)
    }
  })
}
// Cover the printed cross with the pane that actually gives way. The
// frame stays on the wall when the robbers run out through the door.
function breakPane(s,pane,hit){
  const frame=s.use('burst casement',g=>{
    board(g,0,-.479,0,.934,.953,'#f9bb59')
    for(const d of sides){
      block(g,d*.459,-.491,.03,.061,.986,.077,'#543735')
      block(g,0,d*.461-.031,.031,1.024,.072,.079,'#603c32')
    }
    const glass=group(g,0,0,.025)
    board(glass,0,-.416,0,.852,.841,'#ffdd89')
    for(const d of sides){
      trim(glass,.197*d,.192,.03,.018,.266,'#ffefad',-.713)
      trim(glass,.153*d,-.147,.03,.02,.137,'#ffefad',-.713)
    }
    board(glass,0,-.441,.047,.047,.878,'#945331')
    board(glass,0,-.031,.051,.883,.051,'#945331')
    return {glass}
  })
  inFrame(frame,pane.x,pane.y,pane.z-.392)
  const {glass}=frame.userData.parts
  glass.rotation.y=hit*1.539
  glass.scale.setScalar(1-hit)
  glass.visible=hit<1
}
function window(s){
  const {actor,over,beat,sight,t}=s
  const pane=sight(.584,.536,-2.854),door=sight(.426,.677,-2.731)
  // All four start under the lit window, in the same order and with
  // the same footing as the close view. Each takes off in turn.
  const perch=sight(.537,.776,-1.247),scale=.533
  const launch=over(3,.558,.953)
  if(t<s.at(5)-.18){
    breakPane(s,pane,ease(launch,.171,.288))
    let level=floor
    for(let j=0;j<4;j++){
      const x=ease(launch,.166*(3-j),1-.166*j)
      const o=s.actor(band[j],perch.x-[0,.147,.215,.304][j]*scale,perch.z,1.184)
      const tuck=ease(x,.336,.929)
      o.y=mix(level,pane.y-.343,x)+arc(x)*(.231-.047*j)
      o.down=.116*tuck
      o.lean=.436*tuck
      o.scale=scale*(1-.27*tuck)*(1-ease(x,.783,1))
      o.x=mix(o.x,pane.x,x);o.z=mix(o.z,pane.z-.324,x)
      o.yaw+=.807*ease(x,0,.6)
      o.fly=arc(x)
      balance(s,o,j,1-x)
      level+=o.size*scale*(o.obj.backHeight||0)
      sing(s,o,.714*clamp(beat(2)+beat(3,.119*j,.106+.119*j)),1.101)
    }
    sprinkle(s,'crash',pane.x,pane.y,pane.z+.521,over(3,.657,.988),sky,18,.941,1.529,.964)
    sprinkle(s,'shatter',pane.x,pane.y,pane.z+.734,over(3,.702,1.061),ivory,13,.554,1.884,.743)
    for(const [i,k] of [...'afh'].entries()){
      const w=over(4,.182*i-.185,.573+.189*i)
      const o=actor(k,door.x,door.z,.024,door.y)
      const d=[-1,1,-1][i]
      o.scale=.533+.373*w
      go(o,[ -4.181,4.129,-2.014 ][i],i===2?1.794:.533,w,d*.987)
      o.y=mix(door.y,floor,ease(w,0,.29))
      o.absent=w===0
      startle(o,1-.489*w)
      jump(o,w,.576)
      if(!i)sprinkle(s,'dropped purse',o.x,o.y+.474,o.z+.193,w,gold,11,.634,.959,.492)
    }
  }else{
    const nap=over(5,.77,.962)
    dim(s,over(5,.662,.814)*.808)
    lowTable(s,'supper',-.15,.327,4.562,.283)
    for(let j=0;j<4;j++){
      const o=actor(band[j],[-2.997,-.895,.636,2.563][j],j===3?.287:-.476,j>1?-.655:.655)
      o.lean+=(j===0?.512:.262)*(1-nap);o.nod+=(j===0?.442:.121)+.199*sin(7.533*t+o.phase)*(1-nap)
      o.sleep=nap;o.shut=nap
      const m=s.use('portion'+j,g=>{if(j%2)loaf(g);else berry(g)})
      inFrame(m,[-1.831,-.487,.555,1.941][j],.514,.443,.928-.413*over(5,.319,.594))
    }
  }
}

function tallStory(s){
  const {actor,beat,t,over}=s
  const h=actor('h',-3.412,.128,.346),a=actor('a',-2.171,.09,.498),f=actor('f',4.931,.693,-1.342)
  go(f,-.484,.623,over(15,.013,.771),-.62)
  const ghost=over(16,.092,.263),scratch=beat(16,.223,.364),pinch=over(16,.353,.529),kick=over(16,.644,.826),judge=over(17,.034,.339)
  for(const o of [a,h]){
    startle(o,.584*beat(16))
    hug(o,beat(17,.391,.942))
    lookUp(o,beat(17))
  }
  point(f,1,beat(15,.749,.986),.236)
  arm(f,1,.225,1.106,.467,scratch,'open')
  bend(f,beat(16,.368,.6))
  jump(f,over(16,.691,.894),.417)
  wave(f,-1,over(17,.087,.814))
  const pop=ghost-over(18,.48,.691)
  if(pop>0){
    const g=s.use('fear',g=>{
      for(let j=0;j<6;j++)disk(g,(j-2.5)*.671,.12*sin(j*2.718),0,.968,1.012,ivory)
      disk(g,-2.412,-.813,.02,.136,.141,ivory)
      disk(g,-2.81,-.939,.022,.072,.078,ivory)
      const sheet=group(g,-1.676,-.184,.065)
      patch(sheet,0,0,0,soft([[-.46,-.499],[-.352,.381],[0,.639],[.346,.332],[.46,-.503],[.247,-.302],[0,-.539],[-.204,-.285]],1),'#ddd7d2')
      disk(sheet,0,.14,.029,.252,.211,navy)
      for(const d of sides)disk(sheet,d*.092,.14,.059,.041,.061,gold)
      const thief=group(g,-.604,0,.067)
      const giant=group(g,.405,0,.067)
      const boss=group(g,1.609,0,.067)
      for(const [i,m] of [thief,giant,boss].entries()){
        const big=i===1
        const c=big?inks.oat:ink
        for(const d of sides){
          trim(m,d*.182,-.481,0,big?.212:.089,.413,c,-d*.188)
          trim(m,d*.338,.074,.01,big?.176:.082,.493,c,d*(i===2?-1.44:.332))
        }
        trim(m,0,-.061,0,big?.651:.423,.694,big?inks.olive:ink)
        disk(m,0,.378,.05,.276,.267,c)
        if(big)disk(m,0,.299,.074,.253,.213,wood)
        else trim(m,.019,.567,.079,.731,.084,ink)
        for(const d of sides)disk(m,d*.089,.413,.097,.039,.034,big?ink:ivory)
      }
      return {sheet,thief,giant,boss}
    })
    inFrame(g,1.262,2.939,-.644,pop)
    const {sheet,thief,giant,boss}=g.userData.parts
    sheet.position.y=.13*sin(5*t)
    thief.scale.setScalar(.647*pinch);thief.rotation.z=.142*sin(6*t)
    giant.scale.setScalar(kick);giant.position.y=.183*arc(kick)
    boss.scale.setScalar(.784*judge);boss.rotation.z=-.17*arc(judge)
    for(const m of [sheet,thief,giant,boss])m.visible=t<s.span(18,.122)
  }
  // At the punch line the four silhouettes inside the thought change back.
  const truth=beat(18,.122,.527)
  if(truth>.002)for(let i=0;i<4;i++){
    const o=s.actor(band[i],[1.816,.672,-.425,2.93][i],-.377,i===1?.928:-.896,2.553)
    o.scale=truth*(i?.779:.423)
    o.joy=1
  }
  for(const [i,o] of [h,a,f].entries())go(o,-6.619,.152+.472*i,over(18,.548+.106*i,.965+.103*i),-1.416)
}
function dark(s){
  const {t,sight,beat,over,step,actor}=s
  if(t>=s.at(15)-.18)return tallStory(s)
  const p=sight(.542,.762,-.521),q=sight(.147,.828,-.489),r=sight(.319,.26,-.958)
  const cat=actor('b',p.x+.122,p.z,-.346)
  const dog=actor('c',q.x+.428,q.z,.823)
  const donkey=actor('d',3.195,-.162,1.274)
  const hen=actor('g',r.x,r.z,.522,r.y)
  const thief=actor('f',-4.491,.696,.833)
  const home=over(4,.027,.908)
  thief.absent=home===0
  go(thief,-.559,.677,home,.594)
  const close=over(5,.355,.971)-over(7,.348,.456)
  bend(thief,.693*arc(home)+1.148*close)
  const wake=over(6,.121,.593)
  const scratch=over(7,.192,.531)
  cat.sleep=over(2,.036,.452)-wake
  cat.nod+=.128*cat.sleep
  cat.focus+=.083
  const leap=arc(scratch)
  cat.x-=.313*leap
  cat.z+=1.365*leap
  cat.y+=.353*leap
  cat.fly=.167*leap
  cat.yaw-=.663*leap
  cat.angry=beat(7)
  const glow=over(5,.133,.386)-over(7,0,.2)
  if(glow>0)s.after(()=>{
    for(const d of sides){
      const eye=s.use('reflected light'+d,g=>{
        disk(g,0,0,0,.121,.095,'#ffdc42')
        disk(g,0,0,.019,.022,.078,ink)
      })
      const a=head(cat,d*.159,.031,.302)
      inFrame(eye,a.x,a.y,a.z,glow*(1.031+.094*cos(t*9.731)),.081*d)
    }
  })
  arm(thief,1,.229,.867,.468,close,'open')
  go(thief,-1.074,1.118,ease(scratch,.437,.981),-.426)
  startle(thief,beat(7,.397,.544,.145))
  // The leading paw extends from the shoulder, strikes and folds below
  // the cat again. It turns toward the solved wrist after both poses.
  if(leap>0)s.after(()=>{
    cat.scratch=wrist(thief,1)
    cat.swipe=leap
    cat.obj.pose(s.now,cat)
  })
  sprinkle(s,'swipe',-.153,.824,1.344,over(7,.335,.631),gold,7,.621,.482)
  const flee=over(8,.448,.963)
  go(thief,-2.431,.855,flee,-.822)
  arm(thief,1,.081,1.131,.416,beat(8),'hold')
  const bite=over(9,.073,.34)-over(9,.649,.831)
  dog.sleep=over(2,.462,.889)-over(9,-.056,.23)
  dog.x+=.318*bite;dog.z+=1.008*bite;dog.lean+=.45*bite;dog.nod+=.51*bite
  dog.down+=.127*bite;dog.open=bite>.41||dog.open
  jump(thief,over(9,.294,.624),.227)
  bend(thief,beat(10,.063,.424))
  stars(s,'ouch',V(-2.357,.368,1.26),over(9,.267,.868),3,gold,.412)
  go(thief,1.737,.367,over(10,.376,.977),.911)
  const kick=beat(11,.667,.688,.183)
  donkey.sleep=over(3,.08,.321)-over(11,.143,.43)
  donkey.nod+=.29*donkey.sleep
  donkey.kick=kick
  donkey.tilt+=.087*kick
  const recoil=over(11,.66,.939)
  go(thief,-.038,1.087,recoil,-.463)
  thief.y+=.577*arc(recoil);thief.roll+=.427*arc(recoil)
  startle(thief,arc(recoil))
  sprinkle(s,'boom',2.118,.814,.964,over(11,.678,.994),ivory,10,.731,.856)
  bend(thief,beat(12))
  hen.sleep=over(3,.547,.923)-over(13,.001,.236)
  hen.nod-=.073*hen.sleep
  sing(s,hen,beat(13,.357,.942),.616)
  lookUp(thief,beat(13))
  startle(thief,beat(13,.447,.93))
  go(thief,-5.914,.857,over(14,.071,.989),-1.273)
}
const pages=[null,mill,dog,s=>village(s,false),s=>village(s,true),s=>chorus(s),forest,tower,feast,window,dark,s=>chorus(s,true)]
export default function play(s){pages[s.page](s)}
play.road=road
play.high=p=>p===7||p===9
play.width=p=>[0,10.844,10.412,10.326,11.381,10.232,11.093,10.977,9.09,10.171,10.643,10.635][p]
