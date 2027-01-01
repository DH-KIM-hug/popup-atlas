// Only the studio selects the new takes. The main shelf still has its own
// edit of the recordings. The clip and its envelope must use the same clock.
export async function readings(source){
  const response=await fetch(new URL('./readings-prince1.json',import.meta.url))
  if(!response.ok)throw Error('녹음 정보를 읽을 수 없어요.')
  const edits=(await response.json())[source.tale]
  if(!edits)return false
  for(const scene of source.scenes)for(const line of scene.lines){
    const segs=edits[line.id]
    if(!segs)continue
    if(segs.length!==line.segs.length||segs.some((s,i)=>s.text!==line.segs[i].text))
      throw Error('녹음과 대사가 달라요. '+line.id)
    line.segs=segs
  }
  return true
}

export async function routeVoices(id,plan){
  const response=await fetch(new URL(id==='frog_prince'?'./packs/frog_prince-prince1.bin':id==='turnip'?'./packs/turnip-paws1.bin':'./packs/'+id+'.bin?v=tales29',import.meta.url))
  if(!response.ok)throw Error('녹음을 열 수 없어요. '+response.status)
  const data=await response.blob()
  const length=new DataView(await data.slice(0,4).arrayBuffer()).getUint32(0,true)
  const files=JSON.parse(await data.slice(4,4+length).text()),cache=new Map()
  for(const sound of plan){
    if(!Object.hasOwn(files,sound.key))continue
    const [start,end]=files[sound.key]
    if(!cache.has(start))cache.set(start,URL.createObjectURL(data.slice(4+length+start,4+length+end,'audio/mpeg')))
    sound.url=cache.get(start)
  }
}
