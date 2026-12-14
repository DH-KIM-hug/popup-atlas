import {group,disk,patch,leaf,petal,trim,gold,rose,wood,ivory,inks,ink,fern,red,shade,sky,soft,pi,sin,cos,sides} from '../paper.js?v=tales12b'
import {paperKit} from '../../../cast/paper.js'
// Free pieces, without the tables from the older prop drawer.
export function sack(H,g,col='#c98448'){
  const K=paperKit(H,{T:.018,ppu:134})
  K.tube('flax',[[.004,.294],[.12,.392],[.496,.338],[.611,.247],[.732,.088],[.767,.105],[.933,.224]].map(([y,r])=>[y,r,r*.817,r*.721]),{tint:col,parent:g,capBottom:true,capTop:true})
  for(const d of sides){
    disk(g,d*.12,.744,.087,.091,.063,wood)
    disk(g,d*.119,.747,.106,.048,.032,col)
    trim(g,d*.086,.64,.168,.031,.21,wood,d*.541)
    for(let j=0;j<4;j++)disk(g,d*.075,.216+.068*j,.302-.014*j,.038,.075,'#f7d68d').rotation.z=-d*.827
  }
  disk(g,0,.749,.114,.143,.034,wood)
  disk(g,0,.513,.233,.041,.073,gold)
}
export function coin(g,x=0,y=0,z=0,size=1){
  const m=group(g,x,y,z)
  m.scale.setScalar(size)
  disk(m,0,0,0,.153,.153,inks.ochre)
  disk(m,0,.013,.016,.148,.148,gold)
  disk(m,.002,.012,.025,.103,.103,inks.honey)
  patch(m,0,.011,.038,petal(6,0,0,.052,.067,.098),ivory)
  return m
}
export function loaf(g,c='#c97127'){
  for(let i=-2;i<=2;i++)disk(g,0,0,i*.068,.39-.039*i*i,.177-.017*i*i,c)
  for(let j=-1;j<=1;j++)disk(g,j*.156,.053,.144,.033,.081,'#ffe9aa').rotation.z=-.434
}
export function berry(g,c=red){
  for(const d of sides){
    disk(g,d*.068,0,0,.124,.171,c).rotation.z=-d*.194
    disk(g,d*.071,-.016,.067,.107,.142,c)
  }
  trim(g,0,.173,0,.032,.145,wood,-.21)
  patch(g,.004,.185,.014,leaf(.131,.142),fern).rotation.z=-1.32
  disk(g,-.083,.053,.088,.023,.041,ivory).rotation.z=-.284
}
export function shrub(g,base=fern,flowers=true){
  for(let j=-3;j<=3;j++){
    const h=.692-.042*j*j
    disk(g,.228*j,h*.462,.029*j,.357,h*.522,j%2?base:shade(base,.746))
    for(let i=0;i<3;i++){
      const x=.224*j+.095*(i-1)
      const y=h*(i===1?.687:.459)
      patch(g,x,y-.189,.193+.006*j,leaf(.173,.349),i%2?inks.leaf:inks.olive).rotation.z=-.952*cos(41*x)
    }
    if(flowers&&j%2){
      patch(g,.227*j,h*.622,.222,petal(6,0,0,.049,.078,.129),j%3?ivory:gold)
      disk(g,.227*j,h*.622,.241,.033,.031,j%3?gold:rose)
    }
  }
}
