// tp2_straw_s1 through tp2_brick_s3. No picture of the finished house is
// substituted. The same pins drive the construction and the collapse.
import {pi,group,sin,cos,board,block,patch,trim,disk,soft,ink,wood,ivory,red,sky,inks,gold,sides,ease,mix,shade} from '../paper.js?v=tales26'
import {inFrame,clamp,arc,floor} from '../stage.js?v=tales26'
const wheat='#edb33f',oak='#c1884f',tile='#9d472b',sun='#ffdb71'
const planks=(w,h)=>(o,a,r,l)=>{
  for(let j=0;j<4;j++){
    const y=.027+.242*h*j
    l('#b67741',.014,[-w*.5,y],[-w*.19,y+.033],[w*.13,y-.015],[w*.501,y+.011])
  }
  o('#ad713f',.087,.521*h,.124,.042);o(oak,.11,.52*h,.074,.021)
}
export function bundle(g,k){
  if(k===0){
    for(let i=-5;i<=5;i++){
      const h=.777+.119*cos(i*6.937)
      trim(g,i*.035,.024,.018*cos(i*2),.062,h,i%2?sun:wheat,-.051*i)
    }
    for(const j of [-1,0,1])trim(g,0,j*.035,.077,.469,.036,wood,.036*j)
  }else if(k===1){
    for(let j=-1;j<=1;j++)block(g,.043*sin(j*5),j*.156-.064,0,.883,.143,.327,j?oak:'#dfac6a',planks(.883,.143))
  }else{
    for(let j=-1;j<=1;j++)block(g,j===0?.055:0,j*.166-.066,0,.599,.154,.311,j?tile:'#cc5c36',(o,a,r,l)=>r('#ffd092',.094,0,.021,.154))
  }
}
export function entry(g,c,lock=false){
  const arch=soft([[-.449,0],[-.449,.931],[-.327,1.28],[0,1.429],[.328,1.32],[.448,1.044],[.448,0]],2)
  patch(g,0,0,0,arch,c,(o,a,r,l)=>{
    for(let j=-3;j<=3;j++)l(shade(c,.52),.018,[j*.119,0],[j*.119,1.45])
    for(const j of [.279,.91])if(lock)r(ink,-.453,j,.268,.051)
  })
  disk(g,.289,.588,.051,.076,.076,gold)
}
function cottage(g,k){
  const straw=!k,brick=k===2
  const pins=[]
  const panel=(x,y,z,start,kind='board')=>{
    const m=group(g,x,y,z)
    pins.push({m,x,y,z,start,kind})
    return m
  }
  const w=2.737
  for(const d of sides){
    const frame=panel(1.348*d,0,0,.089+(d+1)*.088,'post')
    block(frame,0,0,-.371,.119,1.947,.716,brick?tile:wood)
  }
  if(brick){
    for(let j=0;j<10;j++){
      const side=j%2,i=Math.floor(j/2)
      const m=panel((side-.5)*w*.498,.372*i,.01,j*.075,'brick')
      block(m,0,0,-.065,w*.49,.358,.188,i%2?'#c55436':'#bc4b33',(o,a,r,l)=>{
        r('#ffd59d',-.711,.171,1.444,.024)
        for(let k=-1;k<2;k++)for(let q=0;q<2;q++)r('#ffd59d',k*.586+(q===1?.237:-.083),q*.18,.023,.181)
      })
    }
  }else for(let i=0;i<7;i++){
    const m=panel(0,i*.268,.015,.094+i*.085)
    block(m,0,0,-.062,w,.255,.172,straw&&i<3?wheat:i%2?oak:'#e4ab70',planks(w,.255))
    if(straw)for(let z=-4;z<=4;z++)trim(m,z*.296,.119,.062,.024,.258,'#9c682e',.062)
  }
  const frame=panel(-.515,.016,.106,.477,'door')
  for(const r of [1,.884]){
    const arch=soft([[-.574,0],[-.577,1.174],[-.392,1.517],[0,1.68],[.451,1.514],[.558,1.077],[.568,0]],2)
    patch(frame,0,0,r===1?0:.019,arch,r===1?'#fcd79f':ink).scale.set(r,r,1)
  }
  const hinge=group(frame,-.449,.051,.048)
  entry(group(hinge,.449),brick?'#3875af':'#8e482a')
  block(frame,0,0,.137,1.09,.091,.361,'#be9672')
  const window=panel(.708,.961,.112,.573,'glass')
  for(const v of [0,1]){
    if(straw)disk(window,0,0,v*.024,.438-.075*v,.438-.075*v,v?'#5e9bbb':'#ffdc9a')
    else trim(window,0,0,v*.024,.846-.174*v,.896-.185*v,v?'#7ab0c7':'#ffdfa3')
  }
  for(const d of [0,1])trim(window,0,0,.059,.065,.771,ivory,pi*.5*d)
  const frameTop=panel(0,1.796,-.004,.673,'gable')
  patch(frameTop,0,0,0,[[-1.387,0],[0,1.309],[1.387,0]],straw?'#c38337':brick?tile:wood)
  for(const d of sides)trim(frameTop,d*.66,.593,.049,.083,1.911,oak,.838*d)
  if(!straw){
    const chimney=panel(.927,brick?2.417:2.265,-.121,.833,'chimney')
    block(chimney,0,0,0,.414,.803,.443,brick?'#bb6b44':oak)
    block(chimney,0,.803,0,.505,.094,.519,wood)
  }
  for(let i=0;i<4;i++){
    const width=1.657-i*.337,h=.52,base=1.697+.325*i
    const m=panel(0,base,.153-i*.026,.768+.041*i,'roof')
    const tiles=[]
    if(brick){
      const run=width+.039,top=run-.336
      patch(m,0,0,.053,[[-run,-.074],[run,-.074],[top,.363],[-top,.363]],i%2?'#644137':'#80513c',(o,a,r,l)=>{
        l('#d68556',.024,[-run,.014],[run,.014])
        for(let j=-4;j<=4;j++){
          const x=.429*(j+.53*(i%2))
          l('#482f2b',.012,[x,-.083],[x-.042,.389])
        }
      })
      continue
    }
    const n=straw?14:7
    for(let j=0;j<=n;j++)tiles.push([-width+2*width*j/n,0],[-width+width*(2*j+1)/n,-(straw?.086:.145)])
    tiles.push([width,.014],[width-.455,h],[-width+.455,h])
    patch(m,0,0,0,soft(tiles,1),straw?(i%2?sun:wheat):i%2?'#99543a':'#793f27',(o,a,r,l)=>{
      for(let j=-n;j<=n;j++)l(straw?'#cc812d':'#592c23',.018,[j*width*2/n,.011],[j*(width-.421)*2/n,h])
    })
  }
  if(brick){
    const cap=panel(0,3.016,.225,.921,'ridge')
    patch(cap,0,0,0,[[-.313,-.024],[0,.252],[.313,-.024]],'#593a34')
    block(cap,0,-.043,.017,.676,.067,.13,'#a86c51')
  }
  if(straw){
    const knot=panel(0,3.129,.074,.948,'straw')
    bundle(knot,0);knot.scale.setScalar(.692)
  }
  return {pins,hinge}
}
export function house(s,k,x,z,u=1,fall=0,scale=1,key='house'+k,swing=0,wobble=0){
  const g=s.use(key,p=>cottage(p,k))
  inFrame(g,x,floor,z,scale,wobble,-.126)
  g.userData.parts.hinge.rotation.y=-1.337*swing
  g.userData.parts.pins.forEach(({m,x,y,z,start,kind},i)=>{
    const up=ease(u,start,start+.135)
    const wind=clamp((fall-start*.22)/.78),a=arc(wind),r=sin(12.34*i)
    m.visible=up>.001
    const parts=kind==='roof'||kind==='straw'
    m.rotation.set((1-up)*(kind==='post'?1.411:-.354)+wind*(parts?1.337:-1.194),wind*r*.874,
      (1-up)*r*.24+wind*(r*2.02+(parts?.82:-.37)))
    m.position.set(x-(1-up)*(1.141+x)+wind*(.855+1.271*r),mix(.228,y,up)+.263*arc(up)+wind*(.185-y)+a*(k===0?1.731:.721),z+wind*(.617+.38*cos(i))+.45*(1-up))
    if(fall===1&&kind==='post')m.position.y=.157
    if(kind==='straw'&&wind===0)m.position.y=y
  })
  return g
}
