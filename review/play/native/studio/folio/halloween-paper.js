import {printCard} from 'papercraft/lib/paperkit-2d.js'
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,paint,group,block,disk,trim,rect,soft,petal,cut,seed,pi,sin,cos,sides,ease} from './paper.js?v=tales27'
// Use a finer sheet on wide dark cards. Otherwise a single fibre on the
// 22-unit floor prints at the size of a thumb rather than a thread.
function board(p,x,y,z,w,h,c,draw){
  const path=rect(w,h)
  if(w<4)return cut(p,path,c,draw,x,y,z,{pxPerUnit:133,edgeColor:c,thickness:.032,edgeWidth:.009})
  const paper=p.userData.stock
  const {canvas,box}=printCard(path,{sheet:paper.sheet,paint:paint(c,draw),pxPerUnit:Math.min(126,1312/w),bleed:c,tooth:.105})
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.repeat.set(1/box.w,1/box.h);map.offset.set(-box.x0/box.w,-box.y0/box.h)
  const mat=paperMaterial({map,normalMap:paper.normalMap,normalScale:.43,side:T.DoubleSide})
  return cut(p,path,c,null,x,y,z,{materials:[mat,mat],thickness:.028})
}
const patch=(p,x,y,z,path,c,draw,yaw=0,ppu=146)=>{
  const m=cut(p,path,c,draw,x,y,z,{pxPerUnit:ppu,edgeColor:c,thickness:.035,edgeWidth:.009})
  m.rotation.y=yaw
  return m
}
const night='#1f294e',tile='#713e74',lintel='#784532',brass='#f7b347',milk='#ffe5ad',clay='#db7545',ink='#312439',plum='#542b55'
const arch=(r,h)=>[[-r,0],[r,0],...Array.from({length:21},(_,j)=>[r*cos(j*pi/20),h-r+r*sin(j*pi/20)])]
const glow=(card,k=.54)=>{
  card.traverse(m=>{
    if(!m.isMesh)return
    for(const mat of [m.material].flat()){
      mat.emissive.set(0xffffff)
      mat.emissiveMap=mat.map
      mat.emissiveIntensity=k
    }
  })
  return card
}

export {board,patch,night,tile,lintel,brass,milk,clay,ink,plum,arch,glow}
