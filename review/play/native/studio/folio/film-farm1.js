// Stage hands use the settled sight line even during a travelling shot.
// The lens comes to rest before the conversation.
import {frameSet} from './viewpoints.js?v=tales29'
import {bindPassages} from './passages.js?v=stage1'
import {ocean} from './ocean.js?v=tales29'
import {panorama} from './valley.js?v=tales29'
import {plates} from './plates.js?v=tales29'
import {stage} from './stage.js?v=tales29'
import {books} from './books.js?v=tales29'
import {press} from './printshop.js?v=tales29'
import {pi,sin,cos,ease,rise} from './paper.js?v=tales29'

export function makeFilm(H,tl,id,sheets,play,performanceOf,journeyOf,driveOf){
  const book=books[id],actors={},props={}
  const world=press(H,id,sheets,play.openings),direct=stage(H,book,actors,props)
  const sea=id==='little_mermaid'||id==='byeoljubu'
  const land=sea?ocean(H,id,world):panorama(H,id,world,play,!!H.performanceScore)
  if(book.chapters!==tl.scenes.length)throw Error(id+' page count')
  const tour=performanceOf?.(H,tl,play)
  const journey=journeyOf?.(H,tl,id)
  const drive=driveOf?.(H,tl,play)
  let printed=false
  let alternate=!!(tour||journey||drive)
  const {camera}=H
  const views=tl.scenes.map(({index})=>{
    const page=index+1
    const width=play.width(page)
    if(!Number.isFinite(width)||width<=0)throw Error(id+' framing, page '+page)
    const high=play.high?.(page)
    const middle=high?2.09:play.airborne?.(page)?1.82:width*.168
    const pitch=sea?.144:high?.174:.276
    const dist=width/(2*Math.tan(14*pi/180)*(16/9))
    return {width,middle,pitch,y:middle+dist*sin(pitch),z:dist*cos(pitch)}
  })

  function draw(t,voices,cover,lens){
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
    // Both visits to the cauldron share the same room. Change the width
    // only when the actors pass through the shop door into the longer street.
    const kitchen=alternate&&H.performanceScore&&id==='witch_candy'&&idx===8&&t<at(4)-.18
    const {width,middle,y,z}=views[kitchen?7:idx]
    camera.aspect=16/9;camera.fov=28;camera.near=.124;camera.far=110
    camera.position.set(0,y,z)
    camera.lookAt(0,middle,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
    lens.target.set(0,middle,0);lens.setFocus(0,middle,0)
    if(alternate&&journey?.venue){
      // A continuous, fully built set owns its terrain, light and lens.
      // Keep the original narration, puppet joints and comparison view.
      land.anchor.visible=land.scenery.visible=world.root.visible=false
      world.root.userData.liveOutdoor=true
      const ctx={idx,t,sc,step,during,fit,at,until,poster,idle,voices,age,duration,width,turn,world}
      journey.venue.place(ctx,lens)
      return direct(journey.block,ctx)
    }
    if(drive&&alternate){
      land.anchor.visible=land.scenery.visible=world.root.visible=false
      world.root.userData.liveOutdoor=true
      // Restore the rehearsal size before an early wrist solve, including
      // seeks from toy scale and the sleeping pose back into the garden.
      if(actors.a){
        actors.a.root.scale.setScalar(book.cast.a.size)
        actors.a.root.rotation.z=0
      }
      return drive.draw({idx,t,sc,step,during,fit,at,until,poster,idle,voices,age,duration,width,turn,world},lens,direct)
    }
    const site=alternate?journey?.site:null
    const plate=world.show({site,idx,t,at:play.cueSet?i=>play.cueSet(idx+1,i,at):at,age,poster,camera})
    printed=true
    lens.fitShadow(lens.lights,lens.target)
    const ctx={site,idx,t,sc,step,during,fit,at,until,plate,poster,idle,voices,age,duration,width,turn,world,opening:plates[id][idx][0][1],previous:plates[id][idx-1]?.at(-1)?.[1]}
    const outdoor=!!tour&&alternate&&world.onLand
    world.root.userData.liveOutdoor=outdoor
    const cast=direct(outdoor?tour.play:alternate&&journey?.block?journey.block:play,ctx)
    if(outdoor){
      land.anchor.visible=land.scenery.visible=world.root.visible=false
      tour.move(ctx,lens,cast)
    }else{
      if(tour)tour.hide()
      land.move(ctx,lens)
      frameSet(H,ctx,lens,views[kitchen?7:idx],id)
      if(alternate&&tour)tour.room(ctx,lens)
      if(alternate&&journey)journey.frame(ctx,lens,cast)
    }
    return cast
  }
  const {render,tracks,resetPassage}=bindPassages(H,tl,id,play,world,land,actors,props,draw)
  // Work on the next scene between ordinary frames. Finish an individual
  // paper object before yielding. The visible draw immediately afterwards
  // restores the current light, poses, registration and lens.
  const pause={},uploaded=new WeakSet()
  let ready,queue=[]
  function prepare(t,lens){
    if(world.root.userData.passage||t<0||t>=tl.duration)return
    const track=tracks.find(q=>q.end>t)
    if(!track||t>=track.start-.231)return
    const start=performance.now()
    if(ready===track){
      while(queue.length&&performance.now()-start<3.5){
        const tex=queue.pop()
        if(!uploaded.has(tex)){
          H.renderer.initTexture(tex)
          uploaded.add(tex)
        }
      }
      return
    }
    if(!(alternate&&(drive||journey?.venue))&&world.prepare?.(track.to.cue,4.5)===false)return
    let count=0
    H.nextPiece=()=>{if(count++&&performance.now()-start>5.5)throw pause}
    try{
      draw(track.end,[],undefined,lens)
      ready=track
      const textures=new Set()
      H.scene.traverseVisible(node=>{
        if(!node.isMesh)return
        for(const m of Array.isArray(node.material)?node.material:[node.material]){
          if(m.map&&!uploaded.has(m.map))textures.add(m.map)
        }
      })
      queue=[...textures]
    }catch(error){
      if(error!==pause)throw error
    }finally{
      H.nextPiece=undefined
    }
  }
  function select(enabled){
    if(!tour&&!journey&&!drive)return
    if(!enabled&&journey?.venue){
      land.scenery.visible=true
    }
    if(!enabled&&drive){
      drive.hide()
      land.scenery.visible=true
      if(actors.a)actors.a.root.rotation.z=0
    }
    if(!enabled&&printed)world.relight()
    resetPassage()
    ready=null;queue=[]
    alternate=enabled
    journey?.enable?.(enabled)
    // The road performance keeps a single set and has live blocking
    // through the chapter boundary. Only the interiors need a fold.
    for(const move of tracks){
      if(drive){
        move.continuous=enabled
        continue
      }
      if(journey){
        move.journey=enabled?journey:null
        continue
      }
      move.continuous=enabled&&move.style==='travel'
      move.interior=enabled?tour.interior:null
      move.castAcross=enabled?tour.crossing[move.j]||'':''
    }
  }
  journey?.mount?.(tracks)
  if(alternate)select(true)
  return {render,tracks,actors,props,prepare,stage:world.root,select}
}
