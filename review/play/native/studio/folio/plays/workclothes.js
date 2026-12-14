import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'


const hide='#ab5826',patchwork='#c5b39b',sun='#ffce38',grass='#7faf39',skin='#ffcea1'
function whiskers(h,c,full){
  for(const d of sides)disk(h,d*.083,-.164,.286,.119,.041,c).rotation.z=-d*.302
  if(full){
    for(let i=-3;i<=3;i++){
      const p=.113*i
      disk(h,p,-.303+.159*(p/.334)**2,.186-.353*p*p,.102,.119,c).rotation.z=-.191*i
    }
  }
}
function toggles(g,c=gold){
  for(let j=0;j<3;j++)disk(g,0,.689+j*.116,.233,.028,.028,c)
}
function adults(s,o){
  const {head:h,rig:{limbs,body}}=o.obj
  const fold=folds(s.H)
  if(o.ch==='f'){
    whiskers(h,'#b0987d',true)
    for(const d of sides){
      patch(h,d*.346,0,.137,soft([[0,.293],[d*.121,.082],[d*.085,.134],[-d*.011,-.114],[-d*.094,.171]],1),'#b0987d')
      trim(body,d*.138,1.021,.188,.061,.301,hide,.196*d)
      disk(body,d*.148,1.044,.218,.023,.024,gold)
    }
    patch(h,0,0,.279,soft([[-.283,.309],[-.148,.306],[.12,.51],[.273,.495],[.17,.324],[.009,.229],[-.023,.285]],1),'#baa48d')
    fold(body,0,0,0,hide,[[.402,.332,.244],[.605,.312,.228],[.871,.267,.192],[.989,.199,.169]])
    patch(body,0,.944,.204,soft([[-.186,.061],[.187,.061],[.263,-.216],[-.254,-.216]],1),hide)
    patch(body,0,.586,.251,soft([[-.153,.091],[.153,.091],[.114,-.039],[-.016,-.087],[-.121,-.049]],1),'#99502a',(o,a,r,l)=>l('#e59645',.011,[-.126,.081],[.13,.081]))
  }else if(o.ch==='a'||o.ch==='c'){
    const old=o.ch==='c'
    whiskers(h,old?ivory:'#935229',old)
    const coat=old?'#284b34':'#2859a5'
    fold(body,0,0,0,coat,[[.32,.339,.227],[.592,.319,.217],[.923,.246,.164]])
    if(old)patch(h,0,-.324,.182,soft([[-.224,.057],[.221,.059],[.124,-.169],[0,-.28],[-.143,-.153]],2),ivory)
    else{
      trim(body,-.153,1.002,.223,.161,.443,ivory,-.137)
      for(let i=0;i<4;i++)trim(body,-.241+i*.044,.767,.218,.022,.089,ivory,-.091)
    }
    for(const d of sides)trim(body,d*.216,.556,.209,.141,.061,coat,.201*d)
    toggles(body,old?gold:ink)
  }else if(o.ch==='b'){
    disk(h,-.333,.28,-.079,.282,.246,'#843b18')
    fold(body,0,0,0,'#d4892a',[[.828,.459,.241],[1.098,.335,.24],[1.158,.211,.148]])
    for(let i=-3;i<=3;i++)disk(body,i*.117,.842,.242-i*i*.013,.085,.062,'#df9634')
  }else if(o.ch==='g'){
    const c='#ffe4b2'
    trim(body,0,.849,.219,.348,.366,c)
    for(const d of sides)trim(body,.157*d,1.05,.185,.057,.278,c,-.251*d)
    patch(o.obj.dress.cloth,0,.427,.36,soft([[-.152,.089],[.154,.089],[.09,-.092],[-.117,-.077]],1),c,(o,a,r,l)=>l('#bb723a',.011,[-.144,.079],[.135,.079]))
    ribbon(group(h,.389,-.202,.093),red,.524)
  }
}
function dressElf(s,o){
  const {head:h,rig:{body,limbs}}=o.obj
  const fold=folds(s.H),boy=o.ch==='d',color=boy?red:grass
  const worn=[],finery=[]
  if(boy){
    for(let i=-2;i<3;i++)patch(h,i*.161,.309+.018*(3-i*i),.241,soft([[-.165,.032],[.098,.194],[.163,.083],[.106,-.033],[-.058,-.085],[-.049,-.002]],1),'#ffc84c').rotation.z=-.31+.11*i
  }else{
    for(const d of sides){
      for(let i=-1;i<=1;i++)disk(h,d*(.482+.097*i),-.164+.045*cos(i*2),-.065,.106,.124,'#9a4f1e')
      ribbon(group(h,d*.438,-.083,.164),red,.466)
      for(let i=0;i<3;i++)disk(h,d*(.093+i*.128),.413-.054*i*i,.185-.012*i,.153,.14,'#9a4f1e')
    }
  }
  h.scale.setScalar(1.216)
  const rag=group(body),suit=group(body)
  worn.push(rag);finery.push(suit)
  fold(rag,0,0,0,patchwork,[[.387,.364,.276],[.661,.321,.251],[1.096,.282,.202]])
  patch(rag,0,.481,.227,[[-.356,.043],[-.351,-.132],[-.296,-.068],[-.232,-.16],[.008,-.083],[.101,-.203],[.131,-.083],[.282,-.106],[.314,-.012],[.358,-.025],[.291,.433],[-.233,.514]],patchwork)
  trim(rag,.146,.559,.273,.149,.146,'#90785b',.236)
  for(let i=0;i<4;i++)trim(rag,.044+i*.047,.608,.297,.012,.052,ivory,-.249)
  fold(suit,0,0,0,color,[[.43,.369,.253],[.66,.339,.233],[.96,.295,.202],[1.123,.282,.202]])
  patch(suit,0,.604,.253,[[-.146,-.019],[0,.028],[.133,-.026],[.156,.445],[-.178,.445]],boy?sun:red)
  for(const d of sides){
    trim(suit,d*.153,1.082,.266,.211,.086,ivory,d*.548)
    trim(suit,d*.214,.845,.25,.121,.439,color,-d*.137)
  }
  for(let j=0;j<4;j++)disk(suit,0,.671+.111*j,.29,.028,.031,boy?ink:gold)
  if(!boy)fold(suit,0,0,0,'#625c9d',[[.281,.473,.31],[.48,.411,.288],[.612,.294,.251]])
  for(const l of limbs){
    const {foot,leg,arm}=l
    finery.push(...foot.children)
    const bare=group(foot)
    worn.push(bare)
    fold(bare,0,0,.046,skin,[[0,.101,.167],[.076,.095,.156],[.126,.068,.114],[.147,.063,.086]])
    for(let j=-2;j<=2;j++)disk(bare,.033*j,.043,.211-.006*j*j,.022,.023,'#f4b088')
    const jacket=group(arm.base),cuff=group(arm.joint),stocking=group(leg.joint)
    finery.push(jacket,cuff,stocking)
    fold(jacket,0,0,0,boy?red:ivory,[[-.316,.088],[-.175,.127],[-.02,.132],[.067,.066]])
    fold(cuff,0,0,0,boy?red:ivory,[[-.242,.081],[-.081,.097],[.039,.079]])
    fold(cuff,0,0,0,ivory,[[-.258,.091],[-.187,.087]])
    for(let j=0;j<5;j++)fold(stocking,0,0,0,j%2?ivory:boy?grass:sun,[[.049-.052*(j+1),.074],[.049-.052*j,.074]])
    if(boy)finery.push(fold(leg.base,0,0,0,'#2c60b2',[[-.291,.122],[-.141,.149],[.041,.106]]))
  }
  return {worn,finery,rag}
}
export function dressShop(s,dressed=false){
  for(const o of Object.values(s.cast)){
    if(!o.obj.shop){
      if(o.ch==='d'||o.ch==='e')o.obj.shop=dressElf(s,o)
      else{adults(s,o);o.obj.shop={}}
    }
    const {worn,finery,rag}=o.obj.shop
    if(worn){
      rag.scale.y=1-.319*(o.ragSit||0)
      rag.position.y=1.125*(1-rag.scale.y)
      for(const n of worn)n.visible=!dressed
      for(const n of finery)n.visible=dressed
    }
  }
}

