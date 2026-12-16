// Each performance has its own document. The shared director resolves its
// final MP3 addresses inside ready(), including the studio's voice exceptions.
// Retry that exact URL, only while that director is preloading its audio.
const wait=ms=>new Promise(done=>setTimeout(done,ms))
export async function prepareReader(D){
  if(D.capture)return D.ready()
  const request=window.fetch
  async function duringLoad(input,options){
    const path=typeof input==='string'?input:input.url??input.href
    if(!/\.mp3(?:[?#]|$)/i.test(path)||new URL(path,location.href).origin!==location.origin)
      return request(input,options)
    for(let i=0;i<3;i++){
      try{
        const response=await request(input,i?{...options,cache:'reload'}:options)
        if(i===2||response.status<500&&![408,429].includes(response.status))return response
        await response.body?.cancel()
      }catch(error){
        if(i===2||error.name==='AbortError')throw error
      }
      await wait(245*(i+1)+Math.random()*160)
    }
  }
  window.fetch=duringLoad
  try{return await D.ready()}
  finally{if(window.fetch===duringLoad)window.fetch=request}
}
