// All sockets are in the parent's resting coordinates, before any pose.
// A replacement leaves the carrier, target pins and choreography in place.
import * as T from 'three'
import {cloneMaterial} from 'papercraft/lib/paperkit-3d.js'
const {abs,sin,PI}=Math
const near=(m,[x,y,z])=>Math.max(abs(m.position.x*1000-x),abs(m.position.y*1000-y),abs(m.position.z*1000-z))<1
function hinge(group,at){
  const child=group.children.find(m=>m.isGroup&&near(m,at))
  if(!child)throw Error('Missing pivot '+at+' on '+group.name)
  return child
}
function socket(actor,part,spec){
  const {head,body,rig}=actor
  const {anchor,at,index,wing}=part
  switch(anchor){
    case 'head':return head
    case 'hinge':return hinge(spec.id==='three_pigs'&&spec.kind==='wolf'?hinge(head,[0,-63,17]):head,at)
    case 'chest':return rig.body||actor.root.getObjectByName('torso')
    case 'abdomen':return hinge(rig.body,at)
    case 'bodyHinge':return hinge(body,at)
    case 'songWing':return hinge(hinge(body,at),[0,0,0])
    case 'waterWing':return actor.wings[wing].wing
    case 'primary':return hinge(actor.wings[wing].wrist,[0,-39*index,-9*index])
    case 'cover':return hinge(actor.wings[wing].wrist.parent,[0,0,0])
    case 'fluke':
    case 'fishtail':{
      const stem=hinge(rig.body,[0,761,-4])
      let joint=hinge(stem,[0,0,-9])
      for(let i=0;i<(index??2);i++)joint=hinge(joint,[0,-243,-9])
      return anchor==='fluke'?hinge(joint,[0,-326,0]):joint
    }
    default:return actor[anchor]
  }
}

function replace(parent,part){
  const {keep,remove,replace,shell,anchor,hair,shave,garment}=part
  let first=false
  const cut=parent.children.filter((m,i)=>{
    if(keep)return !keep.some(point=>point==='bump'?m===parent.userData.bump:near(m,point))
    if(replace)return true
    if(hair)return m.isMesh&&(near(m,[0,0,53])||near(m,[0,0,236]))
    if(shell)return i>0&&i<parent.children.length-1
    if(anchor==='songWing')return m.isMesh
    if(anchor==='fishtail')return m.isMesh&&m.name!=='pleat'
    if(garment){
      // Keep separate arm chains, skirts and prop pins. Replace the flat
      // collar pieces and tabs of the old tunic inside the bib.
      return m.isMesh&&!m.name&&m.position.y>.77&&m.position.z>.14&&m.position.z<.202
    }
    if(shave&&m.isMesh&&!m.name&&m.position.y>.188&&m.position.z>.18)return true
    if(remove==='basePair')return i<2
    if(remove==='owlDisks')return m.isGroup&&[-1,1].some(d=>near(m,[d*196,-23,360])||near(m,[d*215,-33,178]))
    if(remove&&m.name===remove&&(!part.single||!first)){first=true;return true}
    return false
  })
  if((remove||replace||keep)&&!cut.length)throw Error('No matching paper on '+part.node)
  // A few deformations still pose old sheets and use their descendants
  // for contact calculations. Keep those matrices live but out of view.
  if(cut.length){
    const spare=new T.Group()
    spare.visible=false
    spare.add(...cut)
    parent.add(spare)
  }
}

function action(root,part,spec){
  const find=name=>root.getObjectByName(part.node+name)
  const sides=[-1,1]
  const motion=[]
  if(part.animate){
    const face=['L','R'].map(k=>{
      const eye=find('Eye'+k),tear=find('Tear'+k)
      return {eye,lid:find('Lid'+k),ear:find('Ear'+k),brow:find('Brow'+k),tear,x:eye.position.x,z:eye.position.z,y:tear.position.y}
    })
    const jaw=find('Jaw'),smile=find('Smile')
    motion.push((t,o,beat)=>{
      const blink=Math.max(o.sleep,o.shut,o.sneeze||0,1-abs((t+o.phase)%4.19-.42)/.103)
      const joy=o.joy>.68&&o.sad<.21&&o.sleep<.19
      for(const [i,{eye,lid,brow,tear,ear,x,y,z}] of face.entries()){
        const d=sides[i]
        lid.visible=blink>.72||joy||!!(i&&o.wink>.6)
        lid.rotation.z=joy?0:PI
        eye.visible=!lid.visible
        eye.scale.y=Math.max(.13,1-.84*blink-.28*o.sad+.12*o.surprise)
        eye.position.x=x+.016*o.look
        eye.position.z=z-.016*o.look*Math.tan(eye.rotation.y)
        brow.visible=o.sad+o.angry+o.surprise>.21&&blink<.7
        brow.rotation.z=d*(.562*o.angry-.521*o.sad)
        tear.visible=o.cry>.08
        tear.position.y=y-.175*((t*1.24+i*.46)%1)
        const flop=.033*sin(4.7*t+i+o.phase)+.082*beat+.14*o.fly
        const long=spec.kind==='rabbit'||spec.kind==='donkey'
        ear.rotation.set((long?-.126:0)+flop-.19*o.sad,
          d*(long?.42:.167),d*(flop-(long?.133:.074)-.23*o.sad-.198*o.sleep-.269*(o.perk||o.earsUp||0)+.331*(o.prick||0)))
      }
      if(jaw){
        const open=Math.max(o.level,o.open?.384:0,o.surprise*.57,.45*o.joy,o.bark||0)
        jaw.visible=open>.12&&blink<1.01&&o.sleep<.62
        jaw.scale.y=.38+.71*open
        smile.visible=!jaw.visible
        smile.rotation.z=o.sad>.48||o.angry>.45?PI:0
      }
    })
  }
  if(part.bell){
    const charm=find('Charm')
    const color={kid:0xe33734,two:0xf78031,three:0xffc137,four:0xee837d,five:0x48ade1,six:0x9053ae,seven:0xffefd0}[spec.name]
    const bell=charm.children.find(o=>o.name.startsWith('enamel'))
    bell.material=cloneMaterial(bell.material)
    bell.material.color.setHex(color)
    motion.push((t,o,beat)=>{charm.rotation.z=.208*beat+.28*o.tilt+.12*o.fly})
  }
  for(const suffix of ['Lap','Ribbon','Leaf']){
    const pair=[find(suffix+'L'),find(suffix+'R')]
    if(!pair[0])continue
    motion.push((t,o,beat)=>pair.forEach((m,i)=>{
      const d=sides[i]
      if(suffix==='Lap')m.rotation.z=d*(.092*(o.weights?.[i]||0)+.04*o.fly)
      else if(suffix==='Leaf')m.rotation.z=d*(.08*beat+.29*o.fly+.033*sin(t*3+o.phase))
      else m.rotation.set(-.079*beat-.22*o.fly,.06*beat,.14*beat+d*.11*o.fly)
    }))
  }
  return motion
}

const table=fetch(new URL('company/bindings.json?v=fold2',import.meta.url)).then(r=>r.json())
export async function company(id,load,stock){
  const map=await table
  if(!Object.hasOwn(map,id))throw Error('Missing story '+id)
  const parts=await load('company/'+id)
  if(stock){
    const done=new Set()
    for(const plan of Object.values(map[id]))for(const part of plan){
      if(done.has(part.node))continue
      stock.pattern(parts[part.node],part,id)
      done.add(part.node)
    }
  }
  const dressed=new WeakSet()
  return {roles:Object.keys(map[id]),dress(actor,spec){
    if(dressed.has(actor))return
    dressed.add(actor)
    const plan=map[id][spec.name]
    if(!plan)return
    const motions=[]
    for(const part of plan){
      const parent=socket(actor,part,spec)
      const group=parts[part.node].clone()
      replace(parent,part)
      if(part.seat)parent.position.fromArray(part.seat).multiplyScalar(.001)
      // A few of the old ears were mirrored with the pivot itself. The
      // new ears are handed pieces, already drawn for their correct side.
      if(parent.scale.x<0&&part.node.endsWith('EarL'))group.scale.x=-1
      parent.add(group)
      motions.push(...action(group,part,spec))
    }
    actor.root.userData.bob=spec.name
    if(!motions.length)return
    const pose=actor.pose
    actor.pose=function(t,o){
      const result=pose.call(this,t,o)
      const w=o.walk
      const beat=w?.total>0?sin(7*w.d/o.size)*Math.min(1,6*w.d,6*Math.max(0,w.total-w.d)):0
      for(const move of motions)move(t,o,beat)
      return result
    }
  }}
}
