// The eight books formerly read by the exported player have no complete
// native voice directory on Pages. Keep their edited MP3s byte for byte.
export async function routeVoices(id,plan){
  if(!location.pathname.includes('/review/play/native/'))return
  const bundled=['turnip','patjuk','three_pigs','sun_wind','sunmoon','wolf_goats','rapunzel','witch_candy']
  if(!bundled.includes(id))return
  const response=await fetch(new URL('./packs/'+id+'.bin',import.meta.url))
  if(!response.ok)throw Error('녹음을 열 수 없어요. '+response.status)
  const data=await response.blob()
  const length=new DataView(await data.slice(0,4).arrayBuffer()).getUint32(0,true)
  const files=JSON.parse(await data.slice(4,4+length).text()),cache=new Map()
  for(const sound of plan){
    if(!sound.key.startsWith('voice/'))continue
    const [start,end]=files[sound.key]
    if(!cache.has(start))cache.set(start,URL.createObjectURL(data.slice(4+length+start,4+length+end,'audio/mpeg')))
    sound.url=cache.get(start)
  }
}
