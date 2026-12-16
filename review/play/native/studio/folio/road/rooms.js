// As in the original, travel through the front wall. Outsides and
// insides have different scales. Keep the same optical axis throughout.
import {T,V,pi,ease,mix} from '../paper.js?v=tales29'

export function throughHouse({track,a,b}){
  const enter=track.to.mode==='inside'
  const out=enter?a:b,inn=enter?b:a
  const yard=out.wing.g,room=inn.wing.g
  const [building,facade]=[...out.wing.byRoot].find(([m])=>m.name==='house2')
  const end=inn.eye.distanceTo(inn.aim),angle=Math.tan(inn.camera.fov*pi/360)
  const door=out.things.get(building).p.clone().add(V(0,1.027,.014))
  const start=door.distanceTo(out.eye)
  const wall=new T.Group()
  for(const m of [...facade.children])if(m.userData.hinge==='front')wall.add(m)
  yard.add(wall)
  const visitor=out.people.get('e'),wolf=out.wing.byRoot.get(visitor?.obj.root)
  const rise=inn.wing.byRoot.get(inn.people.get('e')?.obj.root)
  const ray=V(),aim=V(),arrival=[...out.people.values()].filter(o=>o.ch!=='e')
  const back=[...yard.children].filter(x=>x!==wall)
  return (scene,camera,renderer,u)=>{
    // Undo the global ease. Each side of the threshold has its own speed.
    const q=.5-Math.sin(Math.asin(1-2*(enter?u:1-u))/3)
    const push=ease(q,0,.793)
    camera.getWorldDirection(ray)
    const tan=Math.tan(camera.fov*pi/360)
    // Fill the entire frame with the front panel before lifting the yard.
    const near=1.529/(tan*camera.aspect*2)
    const dist=start*Math.pow(near/start,push)
    aim.copy(camera.position).addScaledVector(ray,dist)
    yard.position.subVectors(aim,door).multiplyScalar(ease(q,0,.267))
    yard.visible=q<.794
    for(const m of back)m.visible=q<.511
    if(wolf&&visitor.y>2){
      const dive=ease(q,.012,.249)
      wolf.position.set(-.074*dive,-1.515*dive,0)
      wolf.visible=dive<1
    }
    for(const o of arrival){
      const pig=out.wing.byRoot.get(o.obj.root)
      pig.position.z=-1.47*ease(q,0,.181)
      pig.visible=q<.181
    }
    wall.position.y=-2.468*ease(q,.492,.793)
    // The fire and the furniture are already in place behind the wall.
    const settle=ease(q,.473,1)
    const depth=end*angle/tan*(.923+.077*settle)
    room.position.copy(camera.position).addScaledVector(ray,depth).addScaledVector(inn.aim,-1)
    room.visible=q>=.511
    if(rise)rise.position.y=ease(1-q,0,.313)*4.497
    scene.add(yard,room)
    renderer.render(scene,camera)
  }
}
