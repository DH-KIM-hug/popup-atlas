// Only retake outdoor inserts after placing the landmarks in the actual
// landscape. A number is an address, not a chapter. The paper backdrop
// still supplies the direction and lighting for the cue.
const lots={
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
  frog_prince:['9.6'], heungbu:['10.3'], kongjwi:['6.3'],
  night_before:['4.2'], nutcracker:['6','8'], patjuk:['7.2'],
  red_hen:['6'], sleeping_beauty:['8.4'], snow_white:['5.9','8.9','10'],
  sunmoon:['4','5']
}
export function locations(id){
  const book=lots[id]||{}
  const lot=key=>book[key]
  const light=new Set(lamps[id]),walls=new Map()
  const wall=cue=>walls.get(cue[1]+'@'+cue[2])||cue
  function mark(e){
    const {from,to}=e
    const dest=String(to.idx+1)+(to.n?'.'+to.n:'')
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
  return {lot,mark,wall}
}
