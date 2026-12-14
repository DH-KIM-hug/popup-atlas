import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales12b'
import {folds} from './tide.js?v=tales12b'
import {wardrobe} from './tailoring.js?v=tales12b'

// The upper edge of each scale stays inside the one above, even on
// the return stroke. The fins have one small, independent trailing fold.
const fins={granny:'#46b6ab',king:'#304c8a',mer:'#59bca9',sisa:'#ee7130',sisb:'#bd3527',sisc:'#266b59',sisd:'#e9a62f',sise:'#45383d',witch:'#48454c'}
function fishTail(fold,body,c){
  const joints=[]
  let parent=group(body,0,.761,-.004)
  for(const [i,w] of [.26,.248,.202].entries()){
    const r=i===2?.053:w-.048,h=i===2?.361:.285
    const a=group(parent,0,i?-.243:0,-.009)
    const dye=shade(c,1-.077*i)
    fold(a,0,0,0,dye,[[-h,r,.65*r],[-h*.55,w*.919,.68*w],[-.032,w,.74*w],[.102,w*.862,.64*w]])
    for(const s of sides){
      const m=patch(a,.48*s*w,-.136,w*.667,soft([[-.71*w,.157],[.67*w,.158],[.643*w,-.09],[0,-.192],[-.691*w,-.115]],2),dye,
        (o,a,r,l)=>l(shade(dye,.79),.009,[-w*.68,-.096],[0,-.16],[.611*w,-.091]))
      m.rotation.y=s*.388
      m.rotation.z=s*.086
    }
    joints.push(a)
    parent=a
  }
  const tip=group(parent,0,-.326,0)
  for(const d of sides){
    const m=patch(tip,0,0,.009*d,soft([[0,.035],[-.108,-.121],[-.122,-.245],[-.02,-.414],[0,-.493],[.113,-.29],[.112,-.125]],1),shade(c,.639),(o,a,r,l)=>{
      for(const j of [-1,0,1])l(shade(c,.375),.008,[.015*j,-.045],[.057*j,-.208],[.047*j,-.322])
    })
    m.rotation.z=.746*d
  }
  return (a,o,d)=>{
    const still=o.curl??1,f=o.stroke??1
    joints[0].rotation.set(-.116,-.12*d,-d*(.196*still+.133*f*sin(a)),'YXZ')
    joints[1].rotation.z=-d*(.351*still+.244*f*sin(a-.893))
    joints[2].rotation.z=-d*(.294*still+.32*f*sin(a-1.73))
    tip.rotation.z=-d*(.219*still+.407*f*sin(a-2.496))
    tip.rotation.x=.326*cos(a-1.377)
  }
}
function flowing(h,c,witch,hero,elder){
  const ripples=[]
  for(let j=0;j<(witch?7:5);j++){
    const r=(j-(witch?3:2)),x=r*(witch?.095:.135)
    const tint=witch&&j%3===1?'#2b604c':shade(c,1+.113*(j%3-1))
    const width=witch?.072:.127
    let parent=group(h,x,.106,-.251-.032*j)
    const path=[]
    for(let i=0;i<3;i++){
      const curl=group(parent,0,i?-.372:0,.004)
      const edge=[]
      for(const sign of sides)for(let n=0;n<10;n++){
        const u=(sign<0?n:9-n)/9
        const w=width*(1-.266*u-.057*i)*(i===2?1-u*u:1)
        edge.push([sign*w+.054*sin(2*pi*u+1.377*j+.268*i),.079-u*.513])
      }
      patch(curl,0,0,.011,soft(edge,1),tint,(o,a,r,l)=>l('#fff6c33c',.019,[.008,.006],[.031,-.117],[-.041,-.25]))
      path.push(curl)
      parent=curl
    }
    path[0].parent.scale.setScalar((hero?1.246:elder?.877:1.079)*(1-.124*cos(j*2.176)))
    ripples.push({path,r})
  }
  return (a,o,d)=>{
    for(const {path,r} of ripples){
      const wind=o.stream??(hero?.76:.47)
      path[0].parent.visible=!o.short
      path[0].rotation.set(.009+.19*wind,-.203*d,-d*wind+.142*r+.102*sin(a+.253*r),'YXZ')
      for(let i=1;i<3;i++)path[i].rotation.z=.221*sin(a+.266*r-1.291*i)-d*.111*wind
    }
  }
}
function embroideredCape(fold,b){
  const c='#21264b'
  patch(b,0,0,-.217,soft([[-.26,1.111],[.26,1.111],[.597,.396],[.334,.267],[-.08,.233],[-.541,.315]],1),c)
  for(const d of sides){
    const g=group(b,0,1.127,.161)
    g.rotation.z=d*.469
    patch(g,d*.104,0,0,soft([[-.166,0],[0,.044],[.16,-.032],[.193,-.627],[-.109,-.729]],1),c)
    for(let i=0;i<7;i++)disk(g,d*.173,-.132-i*.079,.017,.024,.024,i%2?ivory:'#65a197')
  }
  disk(b,0,1.091,.199,.066,.074,gold)
  disk(b,0,1.091,.231,.041,.051,'#54aea7')
}
function prince(h,b,limbs){
  const crown=group(h,.204,.391,.173)
  crown.rotation.z=-.403
  patch(crown,0,0,0,[[-.126,0],[-.177,.172],[-.072,.085],[0,.223],[.073,.089],[.171,.172],[.133,0]],gold)
  for(const d of [-1,0,1])disk(crown,d*.175,d?.176:.218,.015,.025,.025,gold)
  trim(b,0,.946,.218,.562,.102,gold,-.701)
  trim(b,0,.965,.236,.512,.018,'#ffe080',-.701)
  for(const {s,leg} of limbs){
    disk(b,s*.251,1.143,.146,.121,.048,gold).rotation.z=-.31*s
    for(let i=0;i<4;i++)trim(b,s*(.171+i*.051),1.079-i*.012,.168,.034,.107,'#eeb933',-.058*s)
    trim(b,s*.106,.636,.187,.211,.035,gold,.15*s)
    disk(leg.joint,0,-.134,0,.105,.061,'#ab693a').scale.z=1.227
  }
}
export function lagoon(H,spec,person){
  const doll=person(H,spec)
  const {name,kind}=spec,{head:h,rig:{body:b,limbs},pose}=doll
  const {hair:c}=wardrobe(spec),fold=folds(H)
  const mer=kind==='mer',hero=has(name,'girl mer'),witch=name==='witch',king=name==='king',granny=name==='granny'
  const tail=mer&&fishTail(fold,b,fins[name])
  const locks=(mer&&!granny||hero)&&flowing(h,c,witch,hero,king)
  // Short curls stay on the temples after the sisters' long locks are gone.
  if(name!=='prince'){
    for(const d of sides){
      disk(h,d*.334,-.054,-.107,.152,granny?.164:.348,c).rotation.z=.298*d
      if(!granny)disk(h,d*.324,-.241,-.128,.151,.141,shade(c,.924))
      disk(h,d*.166,.244,.237,.241,.111,c,(o,a,r,l)=>l('#fffcd83e',.018,[-.109,.061],[.006,.073],[.153,.038])).rotation.z=-d*.621
      if(name==='lady'||name==='visitor')disk(b,d*.093,1.09,.179,.11,.106,ivory)
    }
  }
  if(granny){
    disk(h,.116,.479,-.169,.245,.213,c,(o,a,r,l)=>l('#b99e7233',.019,[-.201,0],[-.054,.113],[.141,.142]))
    for(const d of sides){
      trim(b,d*.165,1.007,.182,.267,.319,ivory,d*.351)
      for(let j=0;j<5;j++)trim(b,d*(.114+.047*j),.802+.016*j,.189,.019,.076,ivory,d*.35)
    }
  }else if(king){
    for(const d of sides){
      disk(h,d*.094,-.153,.251,.116,.037,c).rotation.z=-.368*d
      disk(h,d*.073,-.374,.193,.103,.237,c).rotation.z=-.253*d
      disk(h,d*.236,-.269,.183,.082,.183,c).rotation.z=-.611*d
    }
    for(let i=-2;i<3;i++){
      const p=group(h,i*.146,.347,.135)
      p.rotation.z=-i*.345
      const coral='#f0785e'
      trim(p,0,.118,0,.055,.226,coral)
      for(const d of sides)trim(p,d*.059,.146,0,.043,.12,coral,-d*.707)
      disk(p,0,.237,.01,.036,.034,coral)
    }
  }else if(witch)embroideredCape(fold,b)
  else if(name==='prince')prince(h,b,limbs)
  if(hero||name.startsWith('sis')){
    for(const {foot} of limbs){const instep=foot.getObjectByName('instep');if(instep)instep.visible=false}
    if(mer)for(const {arm} of limbs){
      for(const label of ['short sleeve','hem']){
        const edge=arm.base.getObjectByName(label)
        if(edge)edge.visible=false
      }
      fold(arm.base,0,0,0,'#ffcea1',[[-.163,.073,.056],[-.059,.084,.068],[.044,.077,.058]])
    }
  }
  if(name==='lady')for(const d of sides){
    const m=disk(b,d*.157,.676,.154,.22,.166,'#f18e8e')
    m.rotation.z=-d*.533
  }
  return {...doll,pose(t,o){
    o.hideFeet=mer||!!o.hideFeet
    o.uncoat=true
    pose(t,o)
    const a=t*(o.tempo??3.723)+o.phase
    const d=o.drift??Math.sign(o.yaw||1)
    if(tail)tail(a,o,d)
    if(locks)locks(a*.719,o,d)
    if(o.castaway)for(const l of limbs){
      const support=V(l.s*.129,.12,.563)
      l.legError=l.leg.aim(l.support.clone().lerp(support,o.castaway),0)
      l.leg.end.rotateY(.058*l.s).rotateX(-.649*o.castaway)
    }
    h.rotation.z+=o.balance??0
  }}
}
