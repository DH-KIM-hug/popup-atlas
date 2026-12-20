// Shallow, continuous cheek and a dark paper return around the temples.
// Keep different profiles, ears, hair, whiskers, hoods and costume fittings.
import {plate,dot} from '../atelier/paper-faces.js?v=print6'
import {group,soft,pi,cos,sin,sides} from '../paper.js?v=tales29'
import {clamp} from '../stage.js?v=tales29'

export function flatten(sheet){
  if(!sheet||sheet.userData.pressed)return
  const p=sheet.geometry.attributes.position
  const depth=p.getZ(0)
  if(!(depth>0))return
  for(let i=1;i<p.count;i++){
    const fraction=p.getZ(i)/depth
    if(fraction>0)p.setZ(i,depth*(1-(1-fraction)**1.89))
  }
  p.needsUpdate=true
  sheet.geometry.computeVertexNormals()
  sheet.userData.pressed=true
  sheet.receiveShadow=false
}

const arc=(w,b,h)=>{
  const points=[]
  for(const sign of [1,-1])for(let i=0;i<=15;i++){
    const a=sign*(i/7.5-1)
    points.push([w*a,b*(a*a-.5)+sign*h*(1-.45*a*a)])
  }
  return points
}
const childNames=new Set(['hood','kid','goldi','clara','oppa','agi','nuna','hans','gret','son','girl','boy'])
export function printFace(head,{name,kind,animal=false,height=0,depth=.202,spread=.152,lip=-.192,elder=false,stamp=true}){
  if(stamp)flatten(head.children.findLast(m=>m.name==='formed paper head'||m.name==='cheek card'))
  const root=group(head,0,0,depth+.006)
  root.name='Ink • '+name
  const little=childNames.has(name)
  const shade=animal?'#42221d':'#362328'
  const radius=little?.036:elder?.031:animal?.034:.033
  const ey=height
  const eyes=sides.map(side=>{
    const x=spread*side
    const eye=group(root,x,ey,0)
    const pupil=dot(eye,0,0,0,radius,radius*(animal?1.19:1.26),shade,(o)=>{
      o('#965939',.002,-radius*.63,radius*.54,radius*.28)
      o('#fff7d9',-radius*.291,radius*.42,radius*.22)
    })
    const lid=plate(eye,arc(.043,.032,.009),shade)
    const brow=plate(root,arc(little?.042:.052,-.017,.0085),'#73422f',x,ey+.085,0)
    const drop=plate(root,soft([[0,.054],[-.029,-.007],[-.022,-.038],[.022,-.038],[.029,-.007]],1),
      '#69bfd7',x,ey-.06,.007,o=>o('#fffbde',-.008,-.011,.008,.011))
    return {eye,pupil,lid,brow,drop,side}
  })
  const mouth=group(root,0,lip,.001)
  const curve=plate(mouth,arc(animal?.068:.061,.039,.011),shade)
  const open=dot(mouth,0,-.005,0,.042,.048,'#722e2d',o=>o('#f28e73',0,-.032,.028,.011))
  const smile=plate(mouth,soft([[-.089,.032],[-.031,.015],[.015,.014],[.092,.034],[.067,-.032],[.023,-.064],[-.018,-.065],[-.074,-.033]],2),'#742729',0,0,0,o=>o('#f89175',.002,-.051,.051,.022))
  const magic=name==='witch'||name==='kid'||animal
  const ring=magic?dot(mouth,0,-.002,.006,.053,.053,'#261926'):null
  const grin=magic?plate(mouth,soft([[-.096,.035],[0,.006],[.096,.035],[.046,-.057],[-.042,-.057]],1),'#261926',0,0,.008):null
  root.traverse(m=>{m.castShadow=false;m.receiveShadow=false})
  return (t,o)=>{
    const shut=clamp(Math.max(o.shut||0,o.sleep||0,1-Math.abs((t+o.phase*.856)%3.813-.195)/.135))
    const joy=clamp(o.joy||0),sad=clamp(o.sad||0),alarm=clamp(o.surprise||0)
    const mad=clamp(o.angry||0),glance=Math.min(1,Math.max(-1,o.gaze??o.look??0))
    const singing=o.oo||0,voice=o.open?o.level||.4:0
    const laughing=joy>.636&&sad<.19
    for(const {eye,pupil,lid,brow,drop,side} of eyes){
      eye.position.x=spread*side+.021*glance
      eye.position.y=ey+.013*alarm+.011*(o.watch||0)
      pupil.scale.y=(1-.88*shut)*(1+.21*alarm-.17*mad)
      lid.visible=laughing||shut>.78||o.wink===side
      pupil.visible=!lid.visible
      lid.rotation.z=laughing||o.wink===side?pi:0
      brow.visible=sad+mad+alarm>.179||elder
      brow.rotation.z=side*(.45*mad-.56*sad-.05*glance)
      brow.position.y=ey+.088+.023*alarm-.014*shut
      const tear=(t*1.162+side*.21+1)%1
      drop.visible=o.cry>.19
      drop.position.y=ey-.06-.19*tear*tear
      drop.scale.setScalar((1-.68*tear)*clamp(o.cry||0))
    }
    const dark=magic&&o.shade>.03
    if(ring){
      ring.visible=!!dark&&(singing>.01||o.oo!==undefined||joy<.45)
      grin.visible=!!dark&&!ring.visible
      ring.scale.set(.79+singing*.36,.71+voice*.29+singing*.68,1)
    }
    smile.visible=!dark&&(joy>.52||voice>.68&&alarm<.24&&sad<.2)
    smile.scale.y=.67+.21*joy+.27*voice
    open.visible=!dark&&!smile.visible&&(voice>0||alarm>.612||singing>.012)
    open.scale.y=.48+.67*Math.max(voice,alarm,singing)
    curve.visible=!dark&&!smile.visible&&!open.visible
    curve.rotation.z=o.frown||sad>.36||mad>.55?pi:0
    curve.scale.y=.63+.24*cos(o.phase)+.46*joy
  }
}
