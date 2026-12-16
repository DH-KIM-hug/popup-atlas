import {throughHouse} from './rooms.js?v=trail1'
import {T,ease} from '../paper.js?v=tales29'
import {lightCue} from '../lighting.js?v=tales29'
import {cueSheet,origin} from './map.js?v=trail1'
import {countryside} from './meadow.js?v=trail1'
import {company} from './acting.js?v=trail1'
import {cameraScore} from './camera.js?v=trail1'
export function village(H,tl,play){
  const score=cueSheet(tl),camera=cameraScore(H,score)
  const land=countryside(H)
  const day=lightCue([0,'tp_bg_strawlot_v2','sun',62,17,13])
  const twilight=lightCue([0,'tp_lb_brick_dusk_glow','glow',72,28,37])
  const late=lightCue([0,'tp_bg_sunset','amber',62,18,24])
  for(const light of [day,twilight,late])Object.assign(light.post,{
    focusBand:.429,ramp:.336,maxBlur:10.7,hazeAmount:.469,hazeStart:2.439,hazeEnd:17.41,
    haze:light===day?'#b1c8b1':light===late?'#ffcc89':'#75829e',farGain:1.28
  })
  Object.assign(twilight,{key:'#ffd08c',ki:1.465,fill:'#aabaec',fi:1.17,sky:'#828ede',si:.826})
  Object.assign(twilight.post,{tint:[.812,.891,1.11],exposure:.789})
  const blue=new T.Color('#cededb'),navy=new T.Color('#877fa1'),pink=new T.Color('#ffbc89')
  land.visible=false
  const {at}=score
  return {
    play:company(play,score),
    interior:throughHouse,
    // Couples present on both sides of an exterior chapter boundary.
    crossing:['abcd','bcd','bcd','bcd','bc','bce','bc'],
    move(ctx,lens,cast){
      land.visible=true
      const [x,z]=origin(ctx.idx+1)
      land.position.set(-x,0,-z)
      const {t}=ctx
      const dusk=ease(t,at(9,1),at(9,7,.254)),sunset=ease(t,at(10,8,.781),at(11,2,.16))
      ctx.world.root.userData.foldLight=dusk===1?twilight:day
      if(sunset>0)H.mixMood(twilight,late,sunset)
      else H.mixMood(day,twilight,dusk)
      H.scene.background.copy(blue).lerp(navy,dusk).lerp(pink,sunset)
      camera.outdoor(ctx,lens,cast)
    },
    room:camera.room,
    hide(){land.visible=false}
  }
}
export {controls} from './controls.js?v=journey1'
