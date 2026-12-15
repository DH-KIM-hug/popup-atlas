// The lens belongs to a double spread. Beats within it are played by the
// actors and the set, so a glance or a gesture never moves the camera.
import {stage} from './stage.js?v=tales24'
import {books} from './books.js?v=tales24'
import {press} from './printshop.js?v=tales24'
import {pi,sin,cos,ease,rise} from './paper.js?v=tales24'

export function makeFilm(H,tl,id,sheets,play){
  const book=books[id],actors={},props={}
  const world=press(H,id,sheets,play.openings),direct=stage(H,book,actors,props)
  if(book.chapters!==tl.scenes.length)throw Error(id+' page count')
  const {camera}=H
  const views=tl.scenes.map(({index})=>{
    const page=index+1
    const width=play.width(page)
    if(!Number.isFinite(width)||width<=0)throw Error(id+' framing, page '+page)
    const high=play.high?.(page)
    const middle=high?2.09:play.airborne?.(page)?1.82:width*.168
    const pitch=high?.174:.276
    const dist=width/(2*Math.tan(14*pi/180)*(16/9))
    return {width,middle,y:middle+dist*sin(pitch),z:dist*cos(pitch)}
  })

  function render(t,voices,cover,lens){
    const poster=cover!==undefined,idle=cover||0
    if(poster){t=0;voices=[]}
    const sc=tl.scenes.find(s=>s.tOut>t)||tl.scenes.at(-1)
    const idx=sc.index
    const line=n=>sc.lines[Math.min(sc.lines.length-1,Math.max(0,n-1))]
    const at=n=>line(n).t0,until=n=>line(n).t1
    const age=t-(idx?sc.tIn:0),duration=sc.tOut-(idx?sc.tIn:0)
    const step=(n,span=.78,offset=.12)=>ease(t,at(n)+offset,at(n)+offset+span)
    const during=(n,w=.6)=>step(n,w,-.19)*(1-ease(t,until(n)-.1,until(n)+w))
    const fit=(start,end)=>ease(t,at(start),until(end))
    const turn=poster?1:rise(age)
    const {width,middle,y,z}=views[idx]
    camera.aspect=16/9;camera.fov=28;camera.near=.124;camera.far=110
    camera.position.set(0,y,z)
    camera.lookAt(0,middle,0);camera.updateProjectionMatrix()
    lens.target.set(0,middle,0);lens.setFocus(0,middle,0)
    const plate=world.show({idx,t,at:play.cueSet?i=>play.cueSet(idx+1,i,at):at,age,poster,camera})
    lens.fitShadow(lens.lights,lens.target)
    return direct(play,{idx,t,sc,step,during,fit,at,until,plate,poster,idle,voices,age,duration,width,turn,world})
  }
  return {render,actors,props,stage:world.root}
}
