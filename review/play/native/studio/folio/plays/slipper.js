import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales28'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales28'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales28'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales28'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales28'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales28'

import {folds} from '../tide.js?v=tales28'
const satin='#dbeafa'
function sew(s,o){
  if(o.obj.sewn)return
  const {rig,head:h,dress}=o.obj
  const fold=folds(s.H)
  const {body,limbs}=rig
  const gown=o.name==='gown',plain=o.name==='cind'
  if(dress){
    const cloth=dress.cloth
    const c=gown?'#a2bfdb':o.ch==='d'?'#eb7494':o.ch==='e'?'#e8ad37':o.ch==='f'?'#58253f':'#a68abe'
    if(gown){
      fold(cloth,0,0,0,c,[[.193,.667,.49],[.258,.663,.478],[.717,.357,.279],[.866,.224,.163]])
      for(let j=0;j<12;j++){
        const a=pi*j/6,m=group(cloth)
        m.rotation.y=a
        const r=Math.hypot(.517*cos(a),.693*sin(a))
        const shape=patch(m,0,.184,r,soft([[-.219,.019],[-.044,.668],[.055,.679],[.215,.034],[.047,-.019]],1),j%2?'#b7d3ef':'#adcae3',(o,a,r,l)=>{
          l('#e3f2fc',.027,[-.218,.052],[.016,.028],[.213,.058])
        })
        shape.rotation.x=-.561
      }
      for(const d of sides){
        const skirt=group(cloth,0,.843,.282)
        skirt.scale.x=d
        for(let j=0;j<2;j++)patch(skirt,.031,-.068*j,.084-.024*j,soft([[0,0],[.329,-.016],[.559,-.359],[.488,-.356],[.147,-.257]],2),j?'#a5c1df':satin,(o,a,r,l)=>{
          l(ivory,.017,[.059,-.091],[.311,-.288],[.493,-.308])
        }).rotation.x=-.261
      }
      for(const l of limbs)fold(l.arm.base,0,0,0,satin,[[-.209,.127],[-.139,.169],[-.011,.133],[.058,.072]])
    }else if(plain){
      for(const [x,y,z] of [[-.13,.352,.335],[.18,.611,.278],[0,.494,.319]]){
        patch(cloth,x,y,z,petal(7,0,0,.067,.073,.137),'#bda592')
      }
    }else if(o.ch==='d'||o.ch==='e'){
      fold(cloth,0,0,0,c,[[.235,.48,.373],[.353,.463,.334],[.762,.283,.219],[.849,.235,.161]])
      for(const l of limbs)fold(l.arm.base,0,0,0,c,[[-.154,.147],[-.041,.173],[.053,.088]])
      for(let j=-4;j<=4;j++){
        const a=j*.37
        const p=group(cloth,.434*sin(a),.296,.352*cos(a))
        p.rotation.y=a
        disk(p,0,0,.05,.096,.081,ivory)
        disk(p,0,.057,.073,.104,.099,c)
      }
    }else{
      const fairy=o.name==='fairy'
      fold(cloth,0,0,0,c,[[.173,.529,.389],[.437,.437,.318],[.819,.258,.177]])
      if(fairy){
        patch(cloth,0,.21,.392,[[-.302,0],[0,.571],[.31,0]],ivory).rotation.x=-.312
        for(const d of sides)patch(body,0,0,-.243,soft([[0,1.149],[d*.531,1.28],[d*.389,.847],[d*.557,.163],[d*.143,.457]],1),'#957ab6')
      }
    }
  }
  if(dress&&['d','e','a'].includes(o.ch)){
    const lap=group(o.obj.root)
    const c=plain?'#827567':o.ch==='d'?'#df6982':'#d79a27'
    fold(lap,0,0,.074,c,[[.388,.323,.247],[.537,.393,.29],[.687,.339,.279],[.859,.239,.136]])
    const cloth=plain?'#efe4cf':o.ch==='d'?'#f796ac':'#ffc459'
    const flap=patch(lap,0,.796,.207,soft([[-.196,.031],[.196,.031],[.328,-.188],[.328,-.307],[.182,-.292],[.099,-.344],[-.181,-.303],[-.296,-.352],[-.307,-.19]],1),cloth,(o,a,r,l)=>{
      l(ivory,.025,[-.342,-.289],[-.148,-.267],[.069,-.3],[.217,-.254],[.361,-.269])
      for(let j=-1;j<=1;j++)o(shade(cloth,.764),.14*j,-.149+.029*cos(j*4.1),.035,.032)
    })
    flap.rotation.x=-.773
    o.obj.lap=lap
    lap.visible=false
  }
  if(o.ch==='d'){
    const b=group(h,.453,.279,.164)
    ribbon(b,'#ef4356',.811)
    h.userData.bow=b
  }
  for(const l of limbs){
    const shoe=l.foot.children.slice()
    const bare=group(l.foot)
    fold(bare,0,0,.054,'#ffcfa9',[[.012,.099,.158],[.059,.097,.181],[.11,.071,.129],[.153,.058,.078]])
    for(let i=-2;i<=2;i++)disk(bare,.036*i,.052,.218-.007*i*i,.023,.029,'#f2b58e')
    if(!plain)bare.scale.z=1.321
    l.shoes={shoe,bare}
  }
  o.obj.sewn=true
}
export function dressUp(s){
  for(const o of Object.values(s.cast)){
    if(!o.obj.human)continue
    sew(s,o)
    const {rig,head:h,dress}=o.obj
    if(o.ch==='d'){
      const w=s.page===1?0:s.page===2?s.over(7,.692,.806):1
      h.userData.bow.scale.setScalar(w)
      h.userData.bow.rotation.z=.253+.861*arc(w)
    }
    if(o.obj.lap){
      o.obj.lap.visible=o.seat>.581
      dress.cloth.visible=!o.obj.lap.visible
    }
    for(const l of rig.limbs){
      const {shoe,bare}=l.shoes
      const skin=o.ch==='g'||o.bare===l.s||o.bare===2||l.s===1&&o.offer>.011
      bare.visible=skin
      for(const m of shoe)m.visible=!skin
    }
    s.after(()=>{
      if(o.kneel){
        const w=o.kneel
        for(const l of rig.limbs){
          const q=V(l.s*.158,.107,l.s>0?-.302:.308)
          l.legError=l.leg.aim(l.support.clone().lerp(q,w),0)
          l.leg.end.rotateX((l.s>0?-1.067:-.151)*w)
        }
      }
      if(o.offer){
        const l=rig.limbs[1]
        const q=V(.147,.348,.399)
        l.legError=l.leg.aim(V(.136,.285,.228).lerp(q,o.offer),0)
        l.leg.end.rotateX(-.192*o.offer)
      }
      if(o.ch==='g'&&!o.portrait)for(const l of rig.limbs){
        if(o.lost===l.s)continue
        const v=l.foot.getWorldPosition(V())
        const m=shoe(s,'wear'+l.s,v,1.096*o.size*(o.scale??1))
        m.quaternion.copy(l.foot.getWorldQuaternion(m.quaternion))
      }
    })
  }
}
// The decorative and worn slippers share one toe, heel and bow pattern.
// Local origin is the heel contact. The toe points down local +z.
export function shoe(s,key,p,k=1,yaw=0,tilt=0){
  const m=s.use('slipper '+key,g=>{
    const fold=folds(s.H)
    fold(g,0,.046,.147,'#a2d9f3',[[-.045,.049,.091],[.003,.094,.138],[.043,.103,.107],[.067,.083,.077]])
    fold(g,0,0,-.042,'#71b4e1',[[0,.029,.031],[.099,.042,.056],[.182,.092,.077]])
    const path=[[-.123,.199],[-.099,.103],[-.047,.089],[.052,.041],[.127,.011],[.256,.021],[.221,.078],[.099,.148],[.051,.136],[-.024,.179],[-.092,.248]]
    for(const d of sides){
      patch(g,d*.092,0,0,path,'#90cefa',(o,a,r,l)=>{
        a('#e6fbff',[[-.084,.203],[.041,.094],[.053,.133]])
        a('#629aca',[[.095,.122],[.151,.011],[.211,.077]])
        l(ivory,.012,[-.124,.199],[-.082,.232],[.017,.134],[.114,.105],[.186,.131])
      },-pi/2)
    }
    ribbon(group(g,0,.117,.177),ivory,.254)
    gem(g,0,.143,.189,.061,sky)
  })
  return inFrame(m,...p.toArray(),k,tilt,yaw)
}
export function kneel(o,w){
  o.kneel=w
  o.down+=.316*w;o.lean+=.326*w
  o.nod+=.173*w
}
export function fitShoe(s,prince,girl,u,match,k){
  const forward=arc(u)
  const leg=match?ease(u,0,.347):Math.min(1,forward*1.321)
  girl.offer=leg
  if(leg>.005)girl.bare=1
  const bend=match?ease(u,.062,.347):ease(forward,.045,.761)
  kneel(prince,bend)
  prince.x-=.097*bend
  prince.yaw-=.641*bend
  prince.down+=.111*bend
  prince.lean-=.087*bend
  prince.nod+=.149*bend
  const show=match?ease(u,.278,.58):ease(forward,.16,.81)
  const foot=V(girl.x+.416,.481,girl.z+.156)
  for(const d of sides)grasp(prince,d,foot.clone().add(V(.184+.051*d,-.023,d*.126)),show)
  s.after(()=>{
    const a=between(prince)
    const l=girl.obj.rig.limbs[1]
    const b=l.foot.getWorldPosition(V())
    const nose=V(.211,-.041,.058)
    b.add(nose.multiplyScalar(match?1-ease(u,.396,.692):1.44))
    const pos=a.clone().add(V(0,.013,.072)).lerp(b,show)
    const m=shoe(s,'recovered',pos,mix(1.526,1.094,show),1.474)
    if(match)m.quaternion.slerp(l.foot.getWorldQuaternion(m.quaternion.clone()),ease(u,.39,.617))
    else m.rotation.z=-.227*forward
    sparks(s,'fit'+k,pos,match?ease(u,.522,.992):forward,.512,9)
  })
}
