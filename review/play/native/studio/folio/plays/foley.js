// Short effects in the original shelf. Apply only to older readings
// that have no effect track. Their dialogue remains on the voice clock.
const length={dig_soil_1:.627,dig_soil_2:.679,mouse_squeak_1:.157,water_pour_1:3.579,birds_chirp_1:12.042,leaves_footsteps:8.019,stream_1:8.228,whistle_down:1.228,whoosh:.601,wind_gust:2.638,harp_gliss:2.482,el_swallow_chirp:1.149,bubbles:1.228,whistle_up:1.228,ding_glock:1.149,rustle_1:3.84,horse_neigh_1:1.306,horse_hooves_1:6.53,paper_down:.627,chop:.287,cork:.235,step_grass:.81,knock:.95,bonk:.329,slide_down:.75,slide_up:.55,swish:.661,chomp:1.2,gulp:.7,splash:1.3,splash_big:.687,pop:.25,pop_out:.553,marimba_1:1,thud:.526,boing:1.45,tap:.25,hop:.197,creak:1.05,squeak:.751,ding:.289,tiger:2.2,tiger_2:1.85}
export function foley(D){
  if(D.plan.some(q=>q.bus==='SFX'&&q.key.startsWith('sound/')&&!q.key.includes('page_turn')))return ()=>{}
  return (page,line,key,offset=0,gain=.245,rate=1)=>{
    const at=D.timeline.scenes[page-1].lines[line-1]
    const t=at.t0+offset
    const family=key.startsWith('tiger')?'animals':'sfx'
    const file='sound/tt/'+family+'/'+key+'.mp3'
    if(!Number.isFinite(length[key]))throw Error('unmeasured sound '+key)
    const route=key==='tap'||key==='pop_out'?'../effects/'+key+'.mp3':'../../../'+file
    D.plan.push({url:new URL(route,import.meta.url).href,key:file,t,dur:length[key]/rate,rate,gain,bus:'SFX'})
  }
}
