// The score uses the same narration clock for a full play, a ticket and a seek.
import {locations} from './locations.js?v=farm1'
import {takes} from './takes.js?v=stage1'
import {rehearse,perform} from './performance.js?v=stage1'
import {printFace,flatten} from './ink.js?v=stage1'
import {frameShot,travel} from './lens.js?v=stage1'
import {shutters,hinge,leafTurn} from './joining.js?v=stage1'
import {lightCue} from '../lighting.js?v=tales29'
import {business} from './business.js?v=stage1'

export function edition(H,D,id,play,page){
  const parts=takes[id],tl=D.timeline
  if(!parts)throw Error('No score for '+id)
  H.printFace=printFace
  H.pressHead=flatten
  const site=locations(id)
  const venue=play.venue?.(H,tl)
  const paper=page||venue?null:leafTurn(H,id)
  const data={id,active:true,shots:[],current:null}
  const cuts=new Map()
  let tracks,relight
  // Paper covers are reserved for a change of hour, place or scale.
  // Every door with a working threshold keeps its actual jamb and floor.
  function mount(list){
    tracks=list
    data.shots=rehearse(tl,parts,tracks)
    for(const [i,e] of tracks.entries()){
      const shot=data.shots[i]
      e.originalStyle=e.style
      e.staging=venue?'farm':page?.(e.to)?null:site.mark(e)
      if(e.staging){e.seam=e.staging;continue}
      if(!venue&&!page&&!e.opening&&(e.style==='door'||e.style==='bend')&&shutters.has(shot.join)){
        cuts.set(i,{e,kind:shot.join})
      }
      e.seam=shot.join
    }
  }
  function enable(flag){
    data.active=flag
    relight?.();relight=null
    paper?.hide()
    if(venue)venue.show(flag)
    for(const e of tracks){
      e.style=flag&&e.staging?(e.staging==='travel'||e.staging==='live'?'travel':'stay'):e.originalStyle
    }
    for(const e of tracks){
      e.continuous=flag&&(!!venue||!!page?.(e.to,e))
    }
    for(const {e} of cuts.values())e.continuous=flag
  }
  function at(t){
    return data.shots.findLast(p=>t>=p.entry)||data.shots[0]
  }
  function block(s){
    play(s)
    const shot=data.current=at(s.t)
    perform(s,shot)
    business(id,s,shot)
  }
  function frame(ctx,lens,cast){
    const shot=at(ctx.t)
    const e=tracks.find(ev=>ev.start<ctx.t&&ctx.t<ev.end)
    data.current=shot
    frameShot(id,H,ctx,lens,shot,tl.duration,cast)
    if(page)return
    const under=e&&cuts.get(e.j)
    if(under){
      // A night fold also crosses two colour grades. Change both sides
      // of the press gradually, even while the stock covers the lens.
      H.mixMood(lightCue(e.from.cue),lightCue(e.to.cue),ctx.t<e.t?.5*(ctx.t-e.start)/(e.t-e.start):.5+.5*(ctx.t-e.t)/(e.end-e.t))
      relight=ctx.world.relight
      paper.turn(under.kind,ctx.t,e,lens)
    }else{
      relight?.();relight=null
      paper.hide()
    }
  }
  const labels=parts.map(([ch,n])=>{
    const card=tl.scenes[ch-1].card
    return [(card==='R12_healed'?'용왕님의 회복':card)+(n>1?' · '+n+'행':''),ch,n]
  })
  H.performanceScore=data
  return {mount,enable,block,frame,labels,venue,site,cross:(m,l,u,d)=>travel(id,H,m,l,u,d),hinge}
}
