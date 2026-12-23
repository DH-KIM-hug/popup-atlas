// Fronts are printed on the same cream stock as the folding sets.
// Relief is reserved for pieces with an actual cut edge.
import {T,group,cut,oval,soft,rect,seed} from '../../paper.js?v=tales29'
export const at=group
export function curve(a,...segments){
  const p=new T.Path()
  p.moveTo(...a)
  for(const s of segments){
    if(s.length===6)p.bezierCurveTo(...s)
    else if(s.length===4)p.quadraticCurveTo(...s)
    else p.lineTo(...s)
  }
  return p.getPoints(10).map(v=>[v.x,v.y])
}
export function card(p,path,c,x=0,y=0,z=0,draw=null,d=.026,res=224,e=.008){
  return cut(p,path,c,draw,x,y,z,{thickness:d,edgeWidth:e,pxPerUnit:res,rimLight:[.61,.79]})
}
export function circle(p,x,y,z,w,h,c,d=.025,draw,e=.008){
  return card(p,oval(0,0,w,h,32),c,x,y,z,draw,d,225,e)
}
export function tile(p,x,y,z,w,h,c,a=0,n=2,draw){
  const m=card(p,soft(rect(w,h,0,-h/2),n),c,x,y,z,draw)
  m.rotation.z=a
  return m
}
export const wood=()=>(o,l,r,line)=>{
  const rng=seed(385)
  for(let i=0;i<36;i++){
    const x=rng()*18-9,y=rng()*1.28-.64
    line(i%2?'#73401e34':'#ffdba134',.014,[x,y],[x+1,y+.006],[x+1.91,y-.004])
  }
}
export const ink='#30201e',cream='#fff0ce',pink='#ff9995',gold='#f3b846',skin='#ffce98',red='#cb332e'
