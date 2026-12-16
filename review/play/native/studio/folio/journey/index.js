import {mix,ease,sin,cos,pi} from '../paper.js?v=tales29'
import {alignGels} from '../viewpoints.js?v=tales29'
import {directions} from './cues.js?v=journey1'
import {original} from './recordings.js?v=journey1'
export {score} from './music.js?v=journey1'
export {controls} from '../road/controls.js?v=journey1'

export function labels(tl,id){
  return tl.scenes.flatMap((sc,i)=>{
    if(sc.card==='R12_healed')sc.card='용왕님의 회복'
    const entries=new Map([[1,sc.card]])
    for(const [ch,n,label] of directions[id].beats)if(label&&ch===i+1)entries.set(n,label)
    return [...entries].sort(([a],[b])=>a-b).map(([n,title])=>[title,i+1,n])
  })
}

// Heading into the action (degrees), elevation change, distance relative
// to the settled lens, lift of the point of interest in units of stage width.
const shots={
  stage:[-4,-2,.958,.004], low:[5,-5,.974,-.009], far:[-6,5,1.111,.004],
  company:[-5,2.4,1.059,.004],high:[-4,7,1.077,-.006],
  reveal:[6,-2.4,.951,.008],follow:[-9,-3,1.032,.002],
  lift:[3,-4,1.084,.042],dive:[-6,5,1.079,-.023],rise:[-3,-3,1.092,.032],
  story:[-3,1,.997,0],hold:[0,0,1,0]
}
const rad=pi/180
const limit=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
function composition(id,key,sign){
  const source=original[id]?.[key]
  if(!source){
    const [az,el,range,dy]=shots[key]
    return [sign*az,el,range,dy]
  }
  // Translate the earlier camera aperture to the scale of these figures.
  // Leave enough room for the other speaker and whatever they are holding.
  const [d,angle,y,fov,h=0]=source
  const span=2*d*Math.tan(fov*rad*.5)
  return [limit(h*.29-sign*2,-9,9),limit((angle-14)*.45,-5,8),
    limit(.924+span*.064,.954,1.155),limit((y-.29)*.062,-.016,.033)]
}
function compile(sc,beats,id,bearing){
  const sign=Math.sign(bearing)||1
  return beats.filter(([ch,,title,shot])=>ch===sc.index+1&&title&&shot)
    .map(([,n,title,shot])=>{
      const line=sc.lines[n-1],spoken=line.segs.some(s=>s.who!=='nar')
      const space=n===1?0:Math.min(1.94,(line.t1-line.t0)*.54)
      // Arrive before a spoken line. A first-line composition is already
      // the destination of the previous crossing, including direct seeks.
      const end=n===1?sc.tIn:spoken?line.t0-.032:line.t0+space-.283
      const start=n===1?end:spoken?Math.max(sc.lines[n-2].t1,end-1.28):line.t0-.43
      return {title,shot,start,end,pose:composition(id,shot,sign)}
    })
}

export function direction(H,tl,id){
  const {camera}=H,{bearings,beats}=directions[id]
  const chapters=tl.scenes.map((sc,i)=>compile(sc,beats,id,bearings[i]))
  const sea=id==='little_mermaid'||id==='byeoljubu'
  function frame(ctx,lens){
    const {idx,t,world,width,plate,opening,poster}=ctx
    const data=world.root.userData,base=data.framing,land=data.outside
    const locked=!base||id==='witch_candy'&&idx===8
    data.journey=locked?'hold':'opening'
    if(locked)return
    const p=camera.position,aim=lens.target
    const r=p.distanceTo(aim),entry=1-(data.arrival||0)
    const az=Math.atan2(p.x-aim.x,p.z-aim.z),down=Math.asin((p.y-aim.y)/r)
    const seat=plate===opening?bearings[idx]:base+Math.sign(base)*2
    const strength=land?1:.516
    let yaw=0,pitch=0,scale=1,raise=0
    for(const beat of chapters[idx]){
      if(t<beat.start)break
      // Printed mirrors and windows take their cue on the fixed set.
      if(beat.shot==='hold')continue
      const k=t>=beat.end?1:ease(t,beat.start,beat.end)
      const [h,v,d,y]=beat.pose
      yaw=mix(yaw,h,k);pitch=mix(pitch,v,k)
      scale=mix(scale,d,k);raise=mix(raise,y,k)
      data.journey=beat.shot
    }
    const ending=land&&!poster&&idx===chapters.length-1?ease(t,tl.duration-3.41,tl.duration-.26):0
    const shift=limit(seat-base,-8,8)+yaw*strength
    const heading=az+limit(shift,-11,11)*rad*entry
    const elevation=down+rad*entry*(strength*(pitch+(sea?1.18:land?1.75:.52))+3.6*ending)
    const radius=r*(1+entry*((land?sea?.078:.064:.02)+(scale-1)*strength+.09*ending))
    aim.y+=width*raise*entry*strength
    p.set(radius*cos(elevation)*sin(heading),radius*sin(elevation),radius*cos(elevation)*cos(heading)).add(aim)
    camera.lookAt(aim)
    camera.updateMatrixWorld()
    lens.setFocus(...aim.toArray())
    lens.fitShadow(lens.lights,aim)
    alignGels(H)
  }
  // The terrain and both lots stay in the same coordinate system. Look
  // a little ahead on the way out, then land exactly on the next lens.
  function cross({a,b,travel,companions,track},lens,u,delta){
    const sense=Math.sign(travel),waterline=b.place.y-a.place.y
    const over=sea&&Math.abs(waterline)>.28
    const turn=Math.sign(bearings[track.to.idx])||sense
    const meadow=companions.length?1:1.24
    const peak=delta*(1+.36*(1-2*u))
    camera.position.y+=peak*(sea?over?.84:.56:2.24*meadow)
    camera.position.z+=delta*(sea?2.54:1.98)*meadow
    camera.position.x+=delta*(-1.472*sense+.781*turn*(2*u-1))
    lens.target.z-=delta*(sea?1.09:.754)
    lens.target.x+=delta*sense*.317*(1-u)
    if(over)lens.target.y-=Math.sign(waterline)*.29*delta*(1-u)
  }
  return {frame,cross}
}
