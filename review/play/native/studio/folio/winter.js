import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales12b'
import {folds} from './tide.js?v=tales12b'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,align,finger} from './marionette.js?v=tales12b'


const milk='#fff5dc',carmine='#c52420',coal='#312327',berry='#e23929'
function cap(fold,h,santa){
  const bonnet=group(h,0,.249,-.025)
  fold(bonnet,0,0,0,carmine,[[-.054,.461,.306],[.073,.437,.329],[.207,.366,.279],[.337,.264,.19],[.376,.094,.103]])
  const tip=group(bonnet,-.109,.256,.004)
  patch(tip,0,0,.011,soft([[.144,.158],[-.18,.137],[-.41,.047],[-.563,-.144],[-.581,-.422],[-.47,-.32],[-.251,-.192],[.104,-.153]],2),santa?'#ac251f':carmine)
  disk(tip,-.571,-.411,.042,.106,.119,milk)
  if(santa){
    for(let j=-4;j<=4;j++){
      const a=j*.349
      disk(bonnet,.457*sin(a),.004-.049*sin(a),.341*cos(a)+.031,.129,.116,milk).rotation.y=a
    }
    for(let i=-2;i<=2;i++)disk(bonnet,.193*i,.009,-.299+.021*i*i,.138,.117,milk)
  }else fold(bonnet,0,0,0,'#d83c27',[[-.072,.465,.331],[.028,.471,.335]])
  return tip
}
function visitor(H,spec,o){
  const {head:h,rig}=o
  const {body,limbs}=rig
  const fold=folds(H,.573)
  rig.measure.shoulder=.342
  rig.measure.stance=.179
  const belly=group(body,0,.743,0)
  const ash=group(belly)
  fold(belly,0,0,0,carmine,[[-.426,.354,.238],[-.349,.434,.321],[-.121,.452,.366],[.099,.414,.345],[.288,.322,.236],[.379,.269,.185]])
  fold(belly,0,0,0,coal,[[-.131,.468,.381],[-.008,.449,.372]])
  trim(belly,0,-.067,.389,.204,.169,'#ffc039')
  trim(belly,0,-.065,.411,.121,.084,coal)
  for(let j=0;j<4;j++)disk(belly,0,.068+.071*j,.351-j*.032,.057,.071,milk)
  for(let j=0;j<18;j++){
    const a=j*pi/9
    disk(belly,.391*sin(a),-.382,.291*cos(a),.103,.079,milk).rotation.y=a
  }
  for(const d of sides){
    disk(ash,d*.29,-.233,.281,.067,.054,'#824c3c')
    for(let i=0;i<3;i++)disk(ash,d*(.287-.056*i),-.249+.015*i,.27+.025*i,.053,.038,'#975347')
    disk(h,d*.265,-.125,.252,.104,.077,'#e97661')
    for(let j=0;j<4;j++){
      const a=.061+j*.068
      disk(h,d*(.398-.014*j),.118-j*.081,.038,.106,.103,milk)
      disk(h,d*(.324-.081*j),-.196-a*.695,.193,.129,.136,milk)
    }
    disk(h,d*.079,-.18,.263,.107,.037,milk).rotation.z=d*.269
    disk(h,d*.186,.069,.242,.089,.032,milk).rotation.z=d*.213
  }
  disk(h,0,-.112,.283,.092,.071,berry,p=>p('#fff1ab',-.032,.024,.019))
  const nose=group(h,0,-.112,.342)
  for(const {arm,leg,foot} of limbs){
    fold(arm.base,0,0,0,carmine,[[-.294,.104],[-.062,.141],[.067,.111]])
    fold(arm.joint,0,0,0,carmine,[[-.191,.107],[.006,.098]])
    fold(arm.joint,0,0,0,milk,[[-.241,.117],[-.164,.115]])
    fold(leg.joint,0,0,0,carmine,[[-.091,.123],[.121,.119]])
    fold(leg.joint,0,0,0,milk,[[-.137,.122],[-.049,.128]])
    disk(foot,0,.091,.09,.107,.168,'#66331d').rotation.x=-1.268
  }
  const tip=cap(fold,h,true)
  const pose=o.pose
  o.nose=nose
  o.pose=(t,p)=>{
    const wobble=p.jelly||0
    belly.rotation.z=.087*wobble
    belly.scale.set(1+.096*wobble,1-.131*wobble,1+.136*wobble)
    ash.visible=!!p.soot
    pose(t,p)
    tip.rotation.z=.077*cos(t*4.62)+.16*wobble+.254*p.lean
  }
}
export function winter(H,spec,make){
  const o=make(H,spec)
  const h=o.head,fold=folds(H,.577)
  if(spec.name==='santa'){
    visitor(H,spec,o)
  }else if(spec.name==='father'){
    const tip=cap(fold,h,false)
    const {body,limbs}=o.rig
    for(const d of sides){
      disk(body,d*.088,1.075,.169,.126,.086,milk).rotation.z=d*.366
      disk(h,d*.344,-.093,.041,.089,.105,'#582d1f')
    }
    for(const {leg,foot} of limbs){
      fold(leg.joint,0,0,0,'#7798b9',[[-.169,.103],[.018,.091]])
      fold(foot,0,.014,.098,'#6c3919',[[0,.108,.159],[.073,.114,.174],[.109,.093,.122]])
    }
    const pose=o.pose
    o.pose=(t,p)=>{
      pose(t,p)
      tip.rotation.z=.107*sin(4.431*t)+.339*p.lean+.528*p.roll
    }
  }else if(spec.name==='mom'){
    disk(h,0,.06,-.212,.558,.519,'#f1d79f')
    for(const d of sides){
      disk(h,.361*d,.057,.011,.156,.376,milk).rotation.z=d*.181
      patch(h,0,-.323,.162,soft([[0,0],[d*.136,.066],[d*.238,-.092],[d*.083,-.117]],1),milk)
    }
    disk(h,0,-.327,.209,.073,.058,ivory)
  }else{
    for(let j=-3;j<=3;j++){
      const a=j*.414
      disk(h,.342*sin(a),-.011+.329*cos(a),.16,.132,.119,spec.name==='child'?'#67391d':'#5b2d21')
    }
  }
  return o
}

