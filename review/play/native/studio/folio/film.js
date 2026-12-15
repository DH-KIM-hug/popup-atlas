// Stage hands use the settled sight line even during a travelling shot.
// The lens comes to rest before the conversation.
import {ocean} from './ocean.js?v=tales26'
import {panorama} from './valley.js?v=tales26'
import {plates} from './plates.js?v=tales26'
import {stage} from './stage.js?v=tales26'
import {books} from './books.js?v=tales26'
import {press} from './printshop.js?v=tales26'
import {pi,sin,cos,ease,rise} from './paper.js?v=tales26'

export function makeFilm(H,tl,id,sheets,play){
  const book=books[id],actors={},props={}
  const world=press(H,id,sheets,play.openings),direct=stage(H,book,actors,props)
  const sea=id==='little_mermaid'||id==='byeoljubu'
  const land=sea?ocean(H,id,world):panorama(H,id,world)
  if(book.chapters!==tl.scenes.length)throw Error(id+' page count')
  const {camera}=H
  const views=tl.scenes.map(({index})=>{
    const page=index+1
    const width=play.width(page)
    if(!Number.isFinite(width)||width<=0)throw Error(id+' framing, page '+page)
    const high=play.high?.(page)
    const middle=high?2.09:play.airborne?.(page)?1.82:width*.168
    const pitch=sea?.144:high?.174:.276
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
    camera.lookAt(0,middle,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
    lens.target.set(0,middle,0);lens.setFocus(0,middle,0)
    const plate=world.show({idx,t,at:play.cueSet?i=>play.cueSet(idx+1,i,at):at,age,poster,camera})
    lens.fitShadow(lens.lights,lens.target)
    const ctx={idx,t,sc,step,during,fit,at,until,plate,poster,idle,voices,age,duration,width,turn,world,opening:plates[id][idx][0][1],previous:plates[id][idx-1]?.at(-1)?.[1]}
    const cast=direct(play,ctx)
    land.move(ctx,lens)
    return cast
  }
  return {render,actors,props,stage:world.root}
}
