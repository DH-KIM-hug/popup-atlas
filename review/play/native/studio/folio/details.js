// Insets, wings of the stage and movable landmarks. Keep the horizon clear
// above the action and place the dark foreground outside the walking lane.
import {group,soft,petal,board,block,oval,rect,disk,sides,seed,put,mix,sin,cos,pi,ink,wood,ivory,red,gold,rose,navy,fern,pine,sky,inks,shade,has,patch,trim,leaf} from './paper.js?v=tales12b'
function blossom(p,x,y,z,c,r){
  patch(p,x,y,z,petal(5,0,0,r,r,.137),c,(o)=>{o(gold,0,0,r*.34);o(ivory,-r*.106,r*.111,r*.091)})
}
function foliage(p,r,x,z,c,flowers,h=1){
  const g=group(p,x,.081,z)
  for(let j=0;j<7;j++){
    const len=.31+r()*.73
    const m=patch(g,0,0,j*.027,leaf(.259+r()*.141,len),j%2?c:shade(c),(o,a,r,l)=>l('#fff4c558',.013,[0,0],[0,len*.758]))
    m.rotation.z=(j-3)*.382
  }
  for(let i=0;i<flowers;i++)blossom(g,r()-.48,.146+r()*.404,.245,i%2?ivory:rose,.11+r()*.085)
  g.scale.setScalar(h)
}
function reeds(g,r,x,z){
  const a=group(g,x,0,z)
  for(let j=0;j<6;j++){
    const u=group(a,(j-3)*.19,0,r()*.473)
    u.rotation.z=.449*(r()-.5)
    const h=.664+r()*.62
    trim(u,0,h*.5,0,.046,h,fern)
    trim(u,0,h,.035,.127,.353,wood)
    patch(u,0,0,.051,leaf(.18,h*.749),inks.lime).rotation.z=r()-.5
  }
}
function garland(g,c){
  for(let j=0;j<21;j++){
    const x=(j-10)*.481,y=3.453+.53*(1-cos(x*1.3))
    trim(g,x,y,0,.526,.044,wood,.5*sin(x*1.3))
    patch(g,x,y,.029,[[-.19,0],[.187,0],[0,-.317]],[c,gold,ivory,red][j%4])
  }
}
function undersea(g,r,royal){
  for(let j=0;j<23;j++){
    const x=r()*12-6
    disk(g,x,r()*4.96+.623,-4.94,.026+r()*.067,.057,'#a8e1dd',(o)=>o(ivory,-.016,.027,.012))
  }
  for(const s of sides){
    for(let j=0;j<3;j++){
      const coral=group(g,s*(3.427+.837*j),0,-2.904+.561*j)
      coral.scale.setScalar(.846+r()*.487)
      for(let i=-2;i<3;i++){
        const b=group(coral,0,.12,i*.077);b.rotation.z=i*.39
        const h=1.26+r()*.847,c=[rose,inks.coral,inks.lilac][j]
        trim(b,0,h*.5,0,.17,h,c)
        for(let f=0;f<3;f++)trim(b,.117*(f%2?1:-1),.613+f*.311,.024,.106,.473,c,f%2?-.73:.73)
      }
    }
    if(royal){
      block(g,s*2.18,0,-4.488,.546,3.417,.637,inks.jade)
      for(const y of [.132,3.248])block(g,s*2.18,y,-4.488,.717,.152,.834,gold)
      patch(g,s*2.18,3.464,-4.328,petal(7,0,0,.493,.421,.074),ivory)
    }
  }
}
function wheat(g,r){
  for(const s of sides)for(let i=0;i<13;i++){
    const u=group(g,s*(1.99+i*.26),.072,-2.81+r()*.451)
    u.rotation.z=.49*(r()-.5);u.scale.setScalar(.719+r()*.384)
    trim(u,0,.639,0,.038,1.278,inks.ochre)
    for(let j=0;j<5;j++)disk(u,(j%2?1:-1)*.069,.858+j*.117,.016*j,.058,.143,j%2?gold:inks.honey).rotation.z=j%2?-.49:.49
  }
}
function pagoda(g,k){
  if(has(k,'court hanok hut temple')){
    for(const s of sides){
      const wall=group(g,s*4.391,0,-2.462)
      block(wall,0,0,0,2.634,.882,.334,'#d7aa6d')
      for(let j=-6;j<=6;j++){
        const x=.213*j
        block(wall,x,.87,0,.214,.091,.513,pine)
        disk(wall,x,.954,.269,.111,.087,ink,(o)=>o(inks.teal,0,0,.055))
      }
    }
  }
}
function laboratory(g,k,c){
  const magic=k==='cauldron'
  for(const s of sides){
    const pipe=group(g,s*3.66,.144,-1.93)
    if(!magic){
      for(let j=0;j<3;j++){
        block(pipe,j*.461*s,0,0,.294,1.893+j*.492,.397,j%2?inks.teal:inks.ochre)
        for(let i=0;i<3;i++)trim(pipe,j*.461*s,.31+i*.54,.23,.367,.11,gold)
      }
    }else{
      for(let j=0;j<3;j++){
        const h=.477+j*.237
        trim(pipe,j*.347*s,h*.5,0,.192,h,ivory)
        patch(pipe,j*.347*s,h,0,leaf(.205,.294),gold)
      }
      patch(pipe,0,2.31,.042,petal(5,0,0,.58,.58,.31),gold)
    }
  }
}
function ornate(g,c){
  for(let i=-2;i<=2;i++){
    const h=1.06-Math.abs(i)*.161
    trim(g,i*.388,4.357-h*.5,0,.031,h,gold)
    disk(g,i*.388,4.333-h,.046,.112,.153,ivory)
  }
  trim(g,0,4.12,0,2.17,.062,gold)
  for(const s of sides){
    const x=s*4.552
    block(g,x,0,0,.431,4.997,.51,'#f9dcaa')
    for(const y of [.175,.441,3.628,3.816])block(g,x,y,0,.558,.149,.597,gold)
    patch(g,x,1.209,.357,[[-.295,1.961],[.295,1.961],[.295,.417],[0,0],[-.295,.417]],c)
    blossom(g,x,2.341,.394,gold,.219)
  }
}
export function wings(parent,b,k,{indoor,air,water,cold,dark}){
  const c=inks[b.inks[1]],accent=inks[b.inks[0]],g=group(parent)
  const r=seed([...b.id+k].reduce((a,s)=>Math.imul(a,31)+s.charCodeAt(0)|0,47))
  if(indoor){
    if(has(k,'royal hall ball'))ornate(group(g,0,0,-2.758),accent)
    if(has(k,'cauldron works'))laboratory(g,k,c)
    if(has(k,'christmas workshop shop'))garland(group(g,0,-.281,-2.476),pine)
    if(has(k,'bedroom loft nightRoom')){
      for(const s of sides){
        const x=s*3.925
        block(g,x,.021,-2.351,1.018,.811,.592,wood)
        for(const y of [.248,.615]){trim(g,x,y,-2.038,.883,.302,inks.oat);disk(g,x,y,-2.009,.052,.052,gold)}
        trim(g,x,1.132,-2.298,.091,.657,wood)
        patch(g,x,1.244,-2.271,[[-.412,0],[.41,0],[.264,.466],[-.266,.466]],c,(o,a,r)=>r(ivory,-.4,.063,.816,.045))
      }
    }
    if(has(k,'kitchen hearth bakery den')){
      for(let i=0;i<3;i++){
        const x=2.126+.43*i
        trim(g,x,2.936,-2.911,.069,.882,wood)
        disk(g,x,2.514-i*.074,-2.877,.242,.243,wood,o=>o(inks.ochre,0,0,.191))
      }
    }
    return g
  }
  if(water&&has(k,'reef palace deep'))undersea(g,r,k==='palace'||k==='reef')
  if(has(k,'pond lake spring reeds stream well falls')){
    for(const s of sides){
      reeds(g,r,s*3.409,-1.672)
      for(let j=0;j<3;j++){
        const x=s*(1.63+j*.701),z=-1.16-j*.267
        disk(g,x,.088,z,.385,.301,fern).rotation.x=-pi/2
        if(j%2===0)blossom(g,x,.21,z,rose,.156)
      }
    }
  }
  if(has(k,'field grass pasture savanna amber')&&has(b.id,'ant_grasshopper gingerbread heungbu red_hen kongjwi lion_mouse sunmoon magic_jar'))wheat(g,r)
  if(has(k,'finish track village lantern fair'))garland(group(g,0,-.676,-3.487),accent)
  pagoda(g,k)
  if(k==='tower'){
    for(const s of sides)for(let j=0;j<8;j++)patch(g,1.48+s*1.001,.174+j*.364,-2.126,leaf(.465,.64),j%2?fern:pine).rotation.z=j%2?.674:-.713
  }
  if(!water&&!air){
    for(const s of sides){
      for(let j=0;j<4;j++)foliage(g,r,s*(1.648+j*.792),-2.57+r()*.644,cold?'#78a7a2':dark?pine:fern,has(k,'roses garden blossom')?5:j%3,.656+r()*.461)
      for(let j=0;j<2;j++)foliage(g,r,s*(2.738+j*.914),2.833+r()*.46,cold?'#95acac':pine,j?2:1,.86+.271*r())
    }
  }
  if(k==='garden'&&b.id==='turnip'){
    for(let j=0;j<7;j++){
      const x=(j-3)*1.168
      disk(g,x,.13,-1.533,.604,.211,'#af6c38')
      patch(g,x,.179,-1.533,leaf(.43,.508),fern).rotation.z=r()-.5
    }
  }
  return g
}
