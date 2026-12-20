import {landmark} from './landmarks.js?v=path1'

// Only retake outdoor inserts after placing the landmarks in the actual
// landscape. A number is an address, not a chapter. The paper backdrop
// still supplies the direction and lighting for the cue.
const lots={
  bremen:{br_bg_mill_v2:0,br_bg_road_v2:1,br_bg_wall:2,br_bg_roof:3,
    br_bg_meadow_v2:4,br2_bg_walk:5,br_lb_window_glow_v3:6,br_bg_forest_night:5,br_bg_morning_v2:6},
  gingerbread:{gb_bg_yard_snow:0,gb_bg_evening_hill:5,gb_bg_evening_hill_lb:5}, // snow continues all the way past the barn
  frog:{frog_bg_pond_v2:1,frog_lb_pond_night:1},
  goldilocks:{gl_bg_door_v2:2,gl_lb_door_dusk:2},
  kkultteok:{cf4_cut_hug_bg:1},
  lion_mouse:{lm_lb_night_net:0,lm_lb_morning_nosun:0},
  magic_jar:{mj_bg_richgate:3},
  magpie:{mg_bg_night:1,mg_bg_belltower:3}, // the forest, the inn and the temple
  red_hood:{rh_bg_tree:2},
  sleeping_beauty:{sb_bg_outside_v3:0},
  ant_grasshopper:{ag_bg_ant_eye:2,ag_bg_leafstage_v2:2},
  rabbit:{rab_bg_stands_v2:1,rab_bg_grass_low_v2:2,rab_bg_stream_v2:3,
    rab_bg_hill_v2:4,rab_bg_shade_v2:4,rab_lb_dawn:4,rab_bg_finish_v2:5},
  red_hen:{hen_bg_field:1,hen_bg_field_gold:1}
}
// Paired original elevations have matching walls, horizons and floors.
// Keep the stock flat and change the colour of the same room in place.
// Never infer this from a shared lot alone (e.g. Goldilocks's upstairs).
const lamps={
  ant_grasshopper:['9'], elves_shoemaker:['3','6','8','10'],
  fox_crane:['4.2'], frog_prince:['9.6'], heungbu:['10.3'], kongjwi:['6.3'],
  night_before:['4.2'], nutcracker:['6','8'], patjuk:['7.2'],
  red_hen:['6'], sleeping_beauty:['8.4'], snow_white:['5.9','8.9','10'],
  ugly_duckling:['5.5'], sunmoon:['4','5']
}
export function locations(id){
  const book=lots[id]||{}
  const lot=key=>book[key]
  const light=new Set(lamps[id]),walls=new Map()
  const wall=cue=>walls.get(cue[1]+'@'+cue[2])||cue
  function mark(e){
    const {from,to}=e
    const dest=String(to.idx+1)+(to.n?'.'+to.n:'')
    // The same actors and props are driven across these lines by a
    // single time function. Never interpolate over the gesture itself.
    if(id==='kkultteok'&&(dest==='9.10'||dest==='9.11')||
       id==='gingerbread'&&dest==='11.6')return 'live'
    if(id==='magic_jar'&&dest==='8')return 'stay'
    if(light.has(dest)){
      if(from.lot!==to.lot||from.mode!==to.mode||from.mode==='outside')throw Error('Check room '+id+' '+dest)
      walls.set(to.key+'@'+to.light,wall(from.cue))
      return 'light'
    }
    const outdoors=p=>lot(p.key)!=null||p.mode==='outside'
    if(outdoors(from)&&outdoors(to)&&(lot(from.key)!=null||lot(to.key)!=null)){
      return 'travel'
    }
  }
  // In this room only the lens widens to fit the growing family.
  const print=(cue,sets)=>id==='magic_jar'&&cue[1]==='mj_bg_hall'?sets[7][0]:cue
  return {lot,mark,wall,landmark,print}
}
