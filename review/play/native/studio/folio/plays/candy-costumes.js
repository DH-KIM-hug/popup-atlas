// wc_cutb_all_transform. Each costume pins to the same hinges as the
// character underneath. The camera may see the backs of the wings.
import {V,group,patch,disk,trim,soft,sides,sin,cos} from '../paper.js?v=tales26'
import {paperKit} from '../../../cast/paper.js'
import {batWings} from './sweets.js?v=tales26'

const seed='#ffcd50',berry='#ed352c',leaf='#4d943e',frog='#76b745',lime='#c6da54'
const gold='#ffd13b',beak='#ff861e',duck='#ffe454',ivory='#fff5d7',brown='#4d2619'
const blue='#2475c9',deep='#1e427e',orange='#ff981c',peel='#ec671b'

// Keep reusable groups on the scene like all the other stage properties.
// Their pin positions and rotations are sampled after the actor has moved.
export function changes(H,g,obj,name){
  const pins=[],body=obj.rig.body,head=obj.head,limbs=obj.rig.limbs
  const stock=paperKit(H,{T:.023,ppu:177})
  function pin(parent,x,y,z){
    const p=group(g)
    pins.push({parent,p,center:V(x,y,z)})
    return p
  }
  const wrap=(p,tint,rows)=>stock.tube('folded costume',rows.map(([y,x,z])=>[y,x,z,.78*Math.min(x,z)]),
    {parent:p,tint,capBottom:true,capTop:true})
  const roll=(p,r,w,h,c)=>{
    wrap(p,c,[[-h,.44*r,.37*w],[-h*.81,.81*r,.73*w],[-h*.41,.966*r,.97*w],
      [.079*h,r,w],[.668*h,.919*r,.827*w],[h,.614*r,.542*w]])
  }
  let move
  if(name==='kid'){
    // Dahyun rolls on the round strawberry. Her ribbon, shoes, hat and
    // arms remain free, exactly as in the all-together cut.
    const fruit=pin(body,0,.639,-.043)
    roll(fruit,.536,.234,.415,berry)
    disk(fruit,0,0,.271,.561,.424,berry,(o,a,r,l)=>{
      for(const d of sides){
        for(const [x,y] of [[.079,.216],[.058,-.252],[.189,-.05],[.297,.218],[.331,-.196],[.459,.069]]){
          o(seed,x*d,y,.032,.061,d*(.317+x*.396))
        }
      }
    })
    for(const s of sides){
      const cheek=disk(fruit,.404*s,.066,.179,.163,.298,'#d9262e')
      cheek.rotation.y=s*.719
      patch(fruit,.27*s,.319,.299,soft([[0,-.016],[.118*s,.119],[.23*s,.124],[.106*s,.022],[.149*s,-.043]],1),leaf)
    }
  }else if(name==='rabbit'){
    const hood=pin(head,0,0,-.062)
    disk(hood,0,.01,.023,.543,.487,frog)
    patch(hood,0,0,.284,soft([[-.484,-.12],[-.562,.114],[-.431,.331],[-.293,.45],
      [.016,.477],[.331,.421],[.521,.236],[.467,-.168],[.412,.126],[.275,.233],[.093,.303],
      [-.132,.306],[-.358,.197],[-.437,.061]],2),frog,(o)=>{
      for(const s of sides)o('#497b34',s*.059,.377,.013,.021)
    })
    const suit=pin(body,0,.686,0)
    roll(suit,.384,.277,.374,frog)
    disk(suit,0,-.067,.294,.22,.272,'#fff2bc')
    for(const {hand,foot,leg,arm,s} of limbs){
      disk(hood,s*.29,.423,.264,.167,.164,frog,o=>{
        o(ivory,0,0,.121);o(brown,.006,-.006,.077);o(ivory,-.018,.036,.016)
      })
      for(const chain of [leg,arm]){
        const w=chain===leg?.136:.116
        for(const [p,l] of [[chain.base,chain.upper],[chain.joint,chain.lower]]){
          wrap(pin(p,0,-l/2,0),frog,[[-l/2-.039,w*.91,w*.86],[0,w,w],[(l/2)+.059,w,w*.922]])
        }
      }
      const mitt=pin(hand,0,.026,.127)
      disk(mitt,0,.009,0,.141,.137,lime)
      for(let j=-1;j<=1;j++)disk(mitt,.088*j,.124-.035*j*j,.014,.043,.092,lime).rotation.z=-.313*j
      const flipper=pin(foot,0,.098,.053)
      wrap(flipper,lime,[[-.095,.133,.211],[-.044,.16,.212],[.078,.149,.131]])
      const blade=patch(flipper,0,0,.133,soft([[-.146,.077],[-.177,-.088],[-.116,-.039],
        [-.066,-.165],[.016,-.081],[.119,-.172],[.136,-.037],[.21,-.072],[.171,.066]],1),lime,(o,a,r,l)=>{
        for(const d of sides)l('#70a64c',.009,[d*.069,.034],[d*.098,-.101])
      })
      blade.rotation.x=-.878;blade.rotation.y=s*.073
    }
  }else if(name==='bear'){
    // The duck bill belongs to a hood above the bear's brows.
    const bonnet=pin(head,0,.017,-.071),suit=pin(body,0,.689,.012)
    disk(bonnet,0,.018,.067,.553,.424,duck)
    disk(bonnet,0,.321,.246,.307,.212,duck)
    for(const d of sides){
      disk(bonnet,d*.169,.382,.287,.034,.037,brown)
      disk(bonnet,d*.349,.279,.207,.089,.079,'#ffed96')
      disk(bonnet,d*.128,.302,.343,.114,.028,beak)
    }
    const bill=patch(bonnet,0,.316,.387,soft([[-.293,-.039],[-.121,.091],[.097,.097],[.287,-.03],[.162,-.091],[-.114,-.083]],2),beak,(o,a,r,l)=>{
      for(const s of sides)o('#d85417',s*.069,.057,.018,.01)
    })
    bill.rotation.x=-.225
    roll(suit,.521,.364,.401,gold)
    disk(suit,0,0,.38,.526,.397,duck)
    for(const {s,foot} of limbs){
      const web=pin(foot,0,.098,.041)
      wrap(web,beak,[[-.098,.137,.178],[-.042,.178,.229],[.099,.139,.141]])
      for(const j of [-1,0,1])disk(web,.111*j,-.011,.181,.073,.08,beak).rotation.z=-j*.413
      for(const j of [0,1,2]){
        const plume=disk(suit,s*(.413+.039*j),.165-.086*j,-.113,.119,.28,gold)
        plume.rotation.z=-s*(.553+.332*j)
      }
    }
    const duckling=pin(head,.213,.419,.176)
    trim(duckling,0,.196,0,.021,.464,ivory)
    disk(duckling,0,.466,.031,.139,.109,gold)
    disk(duckling,-.072,.561,.039,.084,.087,gold)
    disk(duckling,-.145,.562,.062,.043,.021,beak)
    disk(duckling,-.084,.585,.073,.019,.02,brown)
    disk(duckling,.021,.483,.081,.073,.041,ivory)
    const spring=group(duckling)
    for(const p of duckling.children.slice(0,-1))spring.add(p)
    move=t=>spring.rotation.z=-.351+.189*sin(t*10.72)
  }else if(name==='fox'){
    const back=pin(body,0,1.08,-.163)
    batWings(back)
    for(const m of back.children)m.scale.set(1.139,1.107,1)
    move=t=>back.children.forEach((m,i)=>{
      m.rotation.y=sides[i]*.613*sin(t*9.216)
      m.rotation.z=sides[i]*(.158+.144*cos(t*9.216))
    })
  }else if(name==='cat'){
    const fish=pin(head,0,0,0)
    const tail=group(fish,-.416,-.04,.118)
    const narrow=patch(tail,0,0,0,soft([[.042,.006],[-.143,.242],[-.356,.319],[-.271,.022],
      [-.346,-.323],[-.176,-.293],[-.017,-.092]],2),blue,(o,a,r,l)=>{
      for(const d of sides)l(deep,.018,[-.047,.004],[-.161,d*.087],[-.314,.222*d])
    })
    narrow.rotation.z=.132
    narrow.scale.set(1.37,1.04,1)
    for(let i=-2;i<=2;i++)disk(fish,.094*i,.384-.013*i*i,.128,.078,.174,blue).rotation.z=.549-i*.228
    const fins=sides.map(d=>{
      const fin=group(fish,.319*d,-.209,.278)
      disk(fin,0,-.106,0,.077,.157,blue,(o,a,r,l)=>{
        for(const s of sides)l(deep,.012,[0,.014],[s*.036,-.132])
      })
      return fin
    })
    disk(fish,0,-.339,-.021,.179,.142,blue)
    move=t=>{
      tail.rotation.y=.396*sin(t*8.848)
      for(const [i,fin] of fins.entries())fin.rotation.z=sides[i]*(.713+.475*sin(t*7.337+i*.346))
    }
  }else{
    const gourd=pin(body,0,.706,.138)
    roll(gourd,.581,.339,.338,peel)
    for(let i=-2;i<=2;i++){
      const p=disk(gourd,.195*i,.018,.422-i*i*.035,.211,.382-.024*i*i,i%2?peel:orange)
      p.rotation.set(0,.093*i,-i*.11)
    }
    const sidesOfMoustache=sides.map(d=>{
      const curl=group(pin(head,0,-.128,.313))
      patch(curl,0,0,0,soft([[.007,.007],[.041,.064],[.128,.034],[.172,.003],[.222,-.007],
        [.289,.051],[.279,-.037],[.206,-.092],[.134,-.074],[.061,-.034]],2).map(([x,y])=>[d*x,y]),'#87461f')
      return curl
    })
    move=t=>sidesOfMoustache.forEach((m,i)=>m.rotation.z=sides[i]*(.227+.143*sin(t*15.437)))
  }
  return {fit(t,u){
    for(const {p,parent,center} of pins){
      parent.updateWorldMatrix(true,false)
      parent.matrixWorld.decompose(p.position,p.quaternion,p.scale)
      p.position.copy(center).applyMatrix4(parent.matrixWorld)
      p.scale.multiplyScalar(u)
    }
    move?.(t)
  }}
}
