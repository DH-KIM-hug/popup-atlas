import {pi,sin,cos,ease,mix} from '../paper.js?v=tales29'
import {alignGels} from '../viewpoints.js?v=tales29'

// Offsets from the actual line of sight through the built set, not from
// a world origin. Leave window frames, the finish line and mirrors locked.
// angle around the lot, elevation, distance, aim height (in stage widths).
const seats={
  field:[5.4,3.8,1.116,.004],vista:[6.5,5.5,1.164,.014],
  path:[7.8,2.8,1.086,.001],high:[3,6.9,1.087,-.012],
  low:[3.6,-4.4,1.041,-.014],shore:[4.7,-3.6,1.073,-.009],
  side:[8.8,-1.65,1.054,-.006],reverse:[-11.8,1.2,1.05,-.003],
  pair:[-2.1,-2.6,1.014,-.008],table:[5.4,4.3,1.043,-.012],
  front:[-4.9,0,1.033,0],level:[1.2,-3.8,1.026,-.009],
  room:[2.6,2.7,1.064,.003],entry:[3.2,-2.6,1.032,-.004],
  bed:[2.1,2.5,1.021,.001],sky:[-1.6,-4,1.114,.029],
  deep:[-5,2.2,1.129,.013],horizon:[2.6,-1.1,1.113,.019],
  court:[4.7,2,1.062,0],sea:[6.1,-2.3,1.137,.014],deck:[6,1.1,1.082,.002],
  still:[0,0,1,0],window:[0,0,1,0]
}
const rad=pi/180
const sea=id=>id==='little_mermaid'||id==='byeoljubu'
const ending=new Set(['field','vista','side','horizon','room','table','court','shore','front'])
export function frameShot(id,H,ctx,lens,shot,duration){
  const {t,world,width,poster,idx}=ctx
  const data=world.root.userData
  data.journey=shot.view
  const [around,tilt,zoom,h]=seats[shot.view]
  const {camera}=H,p=camera.position,aim=lens.target
  const r=p.distanceTo(aim),axis=Math.atan2(p.x-aim.x,p.z-aim.z)
  const down=Math.asin((p.y-aim.y)/r)
  if(!data.framing||shot.view==='window'||shot.view==='still')return
  const k=(1-(data.arrival||0))*(data.outside?1:.59)
  const signed=Math.sign(data.framing)
  // Avoid changing the orientation of the ground under the team or
  // the tower. Both ends of a return to this spot keep the same bearing.
  const locked=id==='turnip'&&idx<9||id==='rapunzel'&&data.outside||id==='frog'&&idx===4
  const back=shot.join==='end'&&ending.has(shot.view)&&!poster?ease(t,duration-4.4,duration-.57):0
  const heading=axis+rad*k*signed*(locked?1.5:around)
  const pitch=down+rad*k*((locked?1.1:tilt)+back*2.15)
  const dist=r*(1+k*((locked?.063:zoom-1)+back*.072))
  aim.y+=width*k*(locked?0:h)
  p.set(dist*cos(pitch)*sin(heading),dist*sin(pitch),dist*cos(pitch)*cos(heading)).add(aim)
  camera.lookAt(aim)
  camera.updateMatrixWorld()
  lens.setFocus(...aim.toArray())
  lens.fitShadow(lens.lights,aim)
  alignGels(H)
}

// Continuous terrain. Orbit on the outside of a bend. A dive crosses the
// actual water surface. Keep the target ahead of the shell and fins.
const motion={
  surface:[.54,2.82,1.25],dive:[-.26,2.05,1.01],gate:[1.13,2.44,.69],
  rise:[1.86,2.54,.54],river:[1.63,2.71,.72],surf:[.74,2.26,.46],
  path:[1.39,1.93,.975],run:[.62,2.48,1.36],trail:[1.17,2.32,.82],
  light:[.67,1.31,.44],dusk:[1.29,2.28,.31],steps:[.65,1.62,.76],
  bloom:[1.18,1.99,.46],rain:[.82,1.69,.55],night:[1.28,2.3,.32],
  fall:[.41,2.4,.35],road:[2.16,2.35,1.06],hush:[.38,.78,.11],
  dawn:[.91,1.99,.43],time:[1.37,2.4,.36],reef:[.85,2.26,.5]
}
export function travel(id,H,{a,b,travel,companions,track},lens,u,delta){
  const water=sea(id),diff=b.place.y-a.place.y
  const dir=Math.sign(travel)
  const [rise,out,lead]=id==='bremen'?[.364,.691,.327]:motion[track.seam]||[1.18,1.83,.7]
  const up=water&&Math.abs(diff)>.28
  const p=H.camera.position
  const amount=delta*(companions.length?1:1.14)
  p.z+=out*amount
  p.x-=dir*lead*amount*(1.41-.61*u)
  p.y+=rise*amount*(1.33-.66*u)*(water&&!up?.47:1)
  lens.target.x+=dir*.41*lead*amount*(1-u)
  lens.target.z-=amount*(water?.97:.61)
  if(up)lens.target.y-=Math.sign(diff)*amount*.31*(1-u)
}
