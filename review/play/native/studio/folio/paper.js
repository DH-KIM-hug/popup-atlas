// Material, hinge and printing helpers only. All artwork is cut locally.
export {T,pi,sin,cos,tau,V,mix,ease,seed,group,put,oval,rect,soft,petal,paint,cut,slotted,fold,rise,boot,board,block,disk,sides} from '../paper-car/stock.js?v=toy1'
import {T,group,cut,soft,oval,rect} from '../paper-car/stock.js?v=toy1'
export const inks={
  ink:'#342332',wood:'#884526',cocoa:'#624037',ash:'#cec5b0',oat:'#e2ad71',ivory:'#fff1d2',
  slate:'#777688',honey:'#eba638',rust:'#e16129',red:'#d43532',brick:'#af4932',wine:'#9b304d',
  coral:'#ee7658',rose:'#e9828d',blush:'#ffac98',gold:'#f4ba39',yellow:'#ffda49',ochre:'#be7733',
  plum:'#743c76',lilac:'#ab86cf',blue:'#366898',navy:'#25355c',sky:'#81bee0',jade:'#52ac92',
  teal:'#207c82',pine:'#235b53',fern:'#548440',olive:'#7e963c',lime:'#a7cc54',moss:'#789851',
  cranberry:'#ad3042',cream:'#fff0ce',leaf:'#89b551',ocean:'#30849e'
}
export const {ink,wood,ivory,red,gold,rose,navy,fern,pine,sky}=inks
export const shade=(c,k=.68)=>'#'+new T.Color(c).multiplyScalar(k).getHexString()
export const has=(w,list)=>list.split(' ').includes(w)
export const leaf=(w,h)=>soft([[0,0],[-w*.56,h*.55],[0,h],[w*.56,h*.55]],1)
export function patch(p,x,y,z,pts,c,draw,yaw=0,ppu=138){
  const m=cut(p,pts,c,draw,x,y,z,{pxPerUnit:ppu,edgeWidth:.008,thickness:.025})
  // The two lids of this extrusion have the same local XY coordinates.
  // Looking at the reverse already mirrors the artwork. Flipping the UVs
  // again samples the bare margin on an asymmetric cut (manes, leaves).
  const front=m.material[0]?.map,back=m.material[2]?.map
  if(front&&back&&front.image===back.image){
    back.repeat.copy(front.repeat)
    back.offset.copy(front.offset)
  }
  m.rotation.y=yaw
  return m
}
export function trim(p,x,y,z,w,h,c,angle=0){
  const m=patch(p,x,y,z,soft(rect(w,h,0,-h/2),1),c)
  m.rotation.z=angle
  return m
}
