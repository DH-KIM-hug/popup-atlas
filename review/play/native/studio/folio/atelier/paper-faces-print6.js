// Die-cut profiles for the pocket theatre. Only the side returns have
// strong relief. Eyes and mouth share one shallow printing plane.
import {group,cut,oval,soft,pi,sin,cos,sides} from '../paper.js?v=tales29'
import {formed} from '../formed.js?v=tales29'
const coffee='#492719',black='#35211d',salmon='#ff9675'
export function plate(g,pts,c,x=0,y=0,z=0,paint=null,d=.014){
  return cut(g,pts,c,paint,x,y,z,{thickness:d,edgeWidth:.002,pxPerUnit:386})
}
export const dot=(g,x,y,z,w,h,c,draw)=>plate(g,oval(0,0,w,h,24),c,x,y,z,draw,.009)
export function press(g,pts,c,x,y,z,depth,draw=null){
  const part=formed(g,pts,c,draw,depth)
  part.position.set(x,y,z)
  // Enlarge the nearly planar centre of the die. Edges still return
  // around a real thickness and shade the paper behind them.
  const geo=part.geometry,p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const h=p.getZ(i)/depth
    if(h>0)p.setZ(i,depth*(1-(1-h)**2))
  }
  geo.computeVertexNormals()
  return part
}
const curve=(w,d,r)=>[
  ...Array.from({length:15},(_,j)=>{const x=j/7-1;return [x*w,d*(x*x-.58)+r]}),
  ...Array.from({length:15},(_,j)=>{const x=1-j/7;return [x*w,d*(x*x-.58)-r]})]
export function features(h,animal=false){
  const z=animal?.202:.217
  const eyes=[],brows=[],closed=[],drops=[]
  const x0=animal?.195:.151,ey=animal?.021:-.084,ink=animal?coffee:black
  for(const d of sides){
    const x=d*x0
    const eye=group(h,x,ey,z)
    eyes.push(eye)
    dot(eye,0,0,0,animal?.032:.035,animal?.043:.042,ink)
    closed.push(plate(h,curve(.046,.033,.01),ink,x,ey,z))
    brows.push(plate(h,curve(.048,-.017,.009),ink,x,ey+.095,z))
    drops.push(plate(h,soft([[-.032,0],[0,.074],[.032,0],[0,-.058]],1),'#7dcce5',x,ey,z+.024))
  }
  const y=animal?-.215:-.205
  const smile=plate(h,curve(.069,.038,.011),ink,0,y,z)
  const laugh=plate(h,soft([[-.096,.046],[0,.02],[.096,.046],[.067,-.033],[0,-.073],[-.069,-.033]],2),'#803021',0,y,z,
    o=>o('#ff8c71',.007,-.059,.068,.042))
  const open=dot(h,0,y,z,.046,.049,'#893223')
  function express(t,o,blink,speaks){
    const grief=o.sad||0,joy=animal?(o.joy||0):Number(o.grin)
    const upset=animal?(o.surprise||0):Number(!!o.surprised)
    const gaze=Math.max(-1,Math.min(1,(o.look||0)*(animal?1:1.81)))
    const squeeze=joy>.6&&grief<.17
    for(const [i,d] of sides.entries()){
      const eye=eyes[i]
      eye.position.x=x0*d+gaze*.021
      eye.scale.y=Math.max(.08,1-blink*.927+.261*upset)
      eye.visible=!(squeeze||blink>.79)
      closed[i].visible=!eye.visible
      closed[i].rotation.z=squeeze?pi:0
      brows[i].visible=grief>.15||upset>.37||o.angry>.19
      brows[i].rotation.z=d*(.48*(o.angry||0)-.65*grief)
      const k=(t*1.349+i*.478)%1
      drops[i].visible=grief>.481&&!animal
      drops[i].position.y=ey-.066-.265*k*k
      drops[i].scale.setScalar(grief*(1-k*k))
    }
    laugh.visible=joy>.481&&grief<.19
    open.visible=!laugh.visible&&(speaks||upset>.55)
    open.scale.y=.67+.55*upset+.52*(o.level||0)
    smile.visible=!(laugh.visible||open.visible)
    smile.rotation.z=(grief>.28||o.angry>.44||o.frown)?pi:0
  }
  return {eyes,express}
}

// rc_child_stand and rc_child_sleep. Black paper returns over the crown
// and behind the ears. The tips of the fringe follow the drawn parting.
export function ihyeon(neck){
  const head=group(neck),skin='#ffd59c',hair='#30221e'
  head.name='이현이'
  press(head,soft([[0,.493],[.29,.436],[.461,.228],[.45,-.043],[.361,-.165],
    [-.353,-.152],[-.463,-.069],[-.452,.247],[-.26,.434]],2),hair,0,.003,-.113,.163)
  for(const d of sides)dot(head,.405*d,-.123,.052,.076,.089,skin)
  const face=press(head,soft([[0,.318],[.319,.274],[.429,.105],[.407,-.144],[.326,-.28],
    [.18,-.34],[0,-.363],[-.19,-.341],[-.334,-.276],[-.42,-.117],[-.427,.113],[-.302,.278]],2),
    skin,0,0,0,.207,o=>{
      for(const d of sides)o(salmon,d*.258,-.179,.061,.056)
      o('#c37641',0,-.144,.022,.017)
    })
  face.name='Ihyeon • printed face'
  face.receiveShadow=false
  // Fold a dark return over the parting, behind the continuous front piece.
  press(head,soft([[-.46,.173],[-.418,.291],[-.278,.439],[0,.511],[.28,.429],[.451,.301],[.46,.113],[.37,.053],[-.389,.054]],2),hair,0,0,.053,.129)
  const fringe=soft([[-.409,-.105],[-.492,.024],[-.469,.213],[-.371,.36],[-.219,.467],
    [-.046,.483],[.149,.455],[.277,.412],[.409,.287],[.468,.128],[.453,-.016],[.395,-.102],
    [.382,.045],[.286,.116],[.223,.258],[.224,.134],[.161,.039],[.055,.008],
    [.109,.107],[.038,.044],[-.056,.016],[.006,.139],[-.092,.036],[-.201,.018],
    [-.141,.127],[-.268,.033],[-.329,.024],[-.262,.14],[-.376,.032]],1)
  plate(head,fringe,hair,0,0,.236,(o,a,r,l)=>{
    l('#50362c',.008,[-.284,.291],[-.21,.348],[-.157,.368])
    l('#50362c',.006,[-.203,.307],[-.144,.344])
  },.038)
  const {eyes,express}=features(head)
  return {head,eyes,express(t,o,sp,blink){express(t,o,blink,sp?.open)}}
}
