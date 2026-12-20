// Destinations, in the same chapter.line notation as the direction book.
// A whole number means the breath BEFORE that chapter. A decimal is the
// cue inside it. Keep them as strings so 9.10 cannot become 9.1.
const arrivals={
  // Follow the walk between houses, across thresholds and into the pot room.
  three_pigs:'',
  red_car:'2 11',                   // the toy road stays on the same leaf
  red_hood:'3 7',                   // woods, then back to the child on the trail
  goldilocks:'3 8 11',              // girl, returning family, supper
  wolf_goats:'6 7 9.4 10',
  witch_candy:'2 7 8 9.4',         // cauldron, moon flight, return, ghost parade
  byeoljubu:'6 12',                 // keep both dives, the palace gates and ascent
  little_mermaid:'5 6 7 9',        // hold the rescue and the last dawn
  rabbit:'7 7.4 11.8',             // dream and return to the same tree
  frog:'8',
  bremen:'6 8 9 9.5 10 10.15 11',   // follow both roads, turn for the window POV and change of scale
  lion_mouse:'5 7',
  ant_grasshopper:'5 6 10',         // turn with the seasons
  fox_crane:'2 4 6 7',
  sun_wind:'2 8',
  sunmoon:'3 6 11',                 // the fraying rope leads all the way to the field
  patjuk:'3',
  magpie:'5 7 9 10',
  heungbu:'4 5 7 9',
  kongjwi:'2 3 5 6 7 8 9 10',
  magic_jar:'3 5 7 10',
  kkultteok:'4 9.6 11.8 12',
  unicorn:'2 4 6 8 11 12',
  ugly_duckling:'4 6 7 8 9',
  red_hen:'4 8',                    // the grain ripens and is cut in the same furrow
  turnip:'',                        // the garden and supper table share one yard
  frog_prince:'6 9 10',
  princess_pea:'2 4 7 8 9',
  beauty_beast:'3 3.8 5 6 9 10',
  sleeping_beauty:'2 6 7.8 9 11.7',
  cinderella:'3 7 8 10',           // two different evenings in the same ballroom
  snow_white:'2 6 7 9 9.5 10.5',
  rapunzel:'2 2.7 3 8.7 9 10 10.10',
  hansel:'3 4 4.5 8.5 10 11',
  gingerbread:'',                   // one chase right up to the light in the window
  night_before:'2 12.5',
  elves_shoemaker:'2 4 5 7 9 12',
  nutcracker:'5 9 10 11'
}

export function leaves(id){
  const cues=new Set(arrivals[id].split(' ').filter(Boolean))
  // During blocking only the written cues are known. Once the stage has
  // been built, keep the continuous paths, lighting and working doors.
  // Two unrelated elevations may never share a vertical cut in the book.
  return ({idx,n},track)=>{
    if(cues.has(String(idx+1)+(n?'.'+n:'')))return true
    if(!track||id==='red_car'||track.staging||track.house||track.opening)return false
    return track.style==='door'||track.style==='bend'
  }
}
