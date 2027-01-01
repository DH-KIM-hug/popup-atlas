// Each square on the unmodified 3 x 3 print is one finished cutout.
// The kit laminates the silhouette, its paper edge and its shadow together.
import {T,V,group} from '../../../paper.js?v=tales29'
import {imageCard} from 'papercraft/lib/paperkit-3d.js'

const cell=418,stock=.042
export async function sheets(){
  const images=await Promise.all(['cast','action'].map(name=>
    new T.ImageLoader().loadAsync(new URL('./'+name+'.png',import.meta.url).href)))
  if(images.some(image=>image.width!==cell*3||image.height!==cell*3))throw Error('인형 도안 크기를 확인해 주세요.')
  return (parent,paper,name,[idx,cx,base,height=2.19,grip])=>{
    const tile=document.createElement('canvas')
    tile.width=tile.height=cell
    const col=idx%3,row=Math.floor(idx/3)%3
    tile.getContext('2d').drawImage(images[Math.floor(idx/9)],col*cell,row*cell,cell,cell,0,0,cell,cell)
    const plate=imageCard(tile,{paper,height,thickness:stock,rim:.009,tooth:.18,
      contact:.059,backColor:'#f5d49b',edgeColor:'#e8b770'})
    const scale=height/cell
    const face=group(parent)
    face.name='pose '+name
    face.visible=false
    face.add(plate)
    plate.position.set((cell/2-cx)*scale,(base-cell)*scale,0)
    // Points on the ink, in plate coordinates. These are for registering
    // the whole print to the braid. Nothing inside the print can move.
    const point=([x,y])=>V((x-cx)*scale,(base-y)*scale,stock/2)
    const hands=grip?.map(point)
    return {face,hands}
  }
}
