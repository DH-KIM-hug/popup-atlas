// Four registered die-cut sheets. Pigment and paths come from the individual
// story. The floor recedes in perspective and receives the puppets' shadows.
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,group,pi,sin,cos,rise} from './paper.js?v=leaf1'
import {plates} from './plates.js?v=leaf1'

export async function dies(id){
  const r=await fetch(new URL('dies/'+id+'.bin?v=leaf1',import.meta.url))
  if(!r.ok)throw Error(id+' die '+r.status)
  const bytes=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const view=new DataView(bytes),sheets={}
  let offset=0
  for(const name of new Set(plates[id].flat().map(x=>x[1]))){
    const size=view.getUint32(offset,true)
    sheets[name]=new Uint8Array(bytes,offset+4,size)
    offset+=4+size
  }
  if(offset!==bytes.byteLength)throw Error(id+' die length')
  return sheets
}
const dx=[1,0,-1,0],dy=[0,1,0,-1]
function draw(bytes,stock,key){
  let at=0
  const byte=()=>bytes[at++],word=()=>byte()+256*byte(),count=word()
  const W=1280,H=720
  const contexts=Array.from({length:4},()=>{
    const c=document.createElement('canvas');c.width=W;c.height=H
    const g=c.getContext('2d')
    g.lineJoin='round';g.scale(2,2)
    return g
  })
  for(let j=0;j<count;j++){
    const ink='rgb('+byte()+','+byte()+','+byte()+')',size=byte(),bottom=word()
    const depth=size===0?0:Math.max(1,Math.min(3,Math.round(bottom/142+size*.47)))
    const path=new Path2D()
    for(let x=word();x!==65535;x=word()){
      let y=word()
      const pts=[]
      for(let u=byte();u;u=byte()){
        const n=u&63,i=u>>6
        pts.push([x,y]);x+=dx[i]*n;y+=dy[i]*n
      }
      // Limit corner rounding to a single fibre. On long straight
      // edges a midpoint spline would cut the corners off entire rooms.
      const lip=v=>Math.min(.9,Math.max(-.9,v*.5))
      for(let i=0;i<pts.length;i++){
        const [X,Y]=pts[i],[a,b]=pts[(i+1)%pts.length],[l,r]=pts[(i+pts.length-1)%pts.length]
        const u=X+lip(l-X),v=Y+lip(r-Y)
        if(i)path.lineTo(u,v)
        else path.moveTo(u,v)
        path.quadraticCurveTo(X,Y,X+lip(a-X),Y+lip(b-Y))
      }
      path.closePath()
    }
    // Print a continuous undercolour across the fold. Lay the smaller
    // ornaments on raised sheets, with a thin lit lip offset to the left.
    for(const g of depth?[contexts[0],contexts[depth]]:[contexts[0]]){
      if(g===contexts[0]){
        g.lineWidth=1.6;g.strokeStyle=ink;g.stroke(path)
      }else{
        g.translate(.5,.68);g.strokeStyle='rgba(53,24,27,.22)';g.lineWidth=1.18;g.stroke(path)
        g.translate(-.8,-1.03);g.strokeStyle='rgba(255,241,190,.14)';g.lineWidth=.76;g.stroke(path)
        g.translate(.3,.35)
      }
      g.fillStyle=ink;g.fill(path)
    }
  }
  if(at!==bytes.length)throw Error('incomplete path')
  if(key==='cf4_bg_07_button_v2'){
    // The button has moved to a working press on the floor. Fill the
    // recessed mounting with the same service panel as the left meter.
    for(const [i,g] of contexts.entries()){
      g.clearRect(68,210,105,48)
      if(i)continue
      g.fillStyle='#cec2b1';g.fillRect(67,209,107,50)
      g.fillStyle='#aaa29a';g.fillRect(69,213,103,3)
      for(let j=0;j<5;j++)g.fillRect(83+j*17,221,7,28)
    }
  }
  return contexts.map((g,i)=>{
    g.resetTransform()
    g.globalAlpha=.67
    g.globalCompositeOperation='multiply'
    if(i){
      // Keep the silhouette cut through; multiply on a temporary opaque print.
      const mask=document.createElement('canvas')
      mask.width=W;mask.height=H
      mask.getContext('2d').drawImage(g.canvas,0,0)
      g.fillStyle=g.createPattern(stock,'repeat');g.fillRect(0,0,W,H)
      g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0)
    }else{
      g.fillStyle=g.createPattern(stock,'repeat');g.fillRect(0,0,W,H)
    }
    const tex=new T.CanvasTexture(g.canvas)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
    return tex
  })
}
export function press(H,id,sheets){
  // The custom continuous floor replaces the stock print in this book.
  for(const m of H.scene.children){
    if(m.geometry?.type==='PlaneGeometry'&&m.geometry.parameters.width>=58)m.visible=false
  }
  const cache=new Map(),root=group(H.scene)
  const normal=H.paper.normalMap.clone()
  normal.repeat.set(6.15,3.47);normal.needsUpdate=true
  let current='',registration=''
  const make=(n,base=false)=>{
    const geo=new T.PlaneGeometry(1,1,64,base?48:22)
    const mat=paperMaterial({normalMap:normal,normalScale:.66,alphaTest:n?.43:0,side:T.DoubleSide})
    const obj=new T.Mesh(geo,mat)
    obj.frustumCulled=false;obj.receiveShadow=true
    root.add(obj)
    return obj
  }
  const wall=[0,1,2,3].map(n=>make(n)),ground=make(0,true)
  function layout(camera,aspect){
    const p=camera.position,pitch=-camera.rotation.x
    const focus=Math.tan(camera.fov*pi/360)
    const scale=Math.max(1,aspect/(16/9))
    // Back edge of the physical stage, behind the deepest supporting prop.
    const depth=-3.68
    const tilt=sin(pitch),fwd=cos(pitch),low=p.y-.063
    const q=(fwd*low-tilt*(p.z-depth+1.47))/(tilt*low+fwd*(p.z-depth+1.47))
    const seam=.5+q/(2*focus*scale)
    // A wall or the feet of a machine should end BEHIND the standing line.
    // Extend its last stretch of floor towards the lens, preserving the sky.
    const machine=/cf4_bg_0[3-9]|cf4_bg_10/.test(current)
    const room=/shop_|kitchen|cellar|_hall|parlor|cage|_room|door|hearth|cottage$|dining|_living|bed_side|_oven|house_bed|house_table|nc_bg|_parents|_kids|_bedroom|_guest|_ballroom|_office|_loom|_messy|_deck|_party|_den|_stairs|_nolyard|_gate|_house_lb|_morning_v2/.test(current)
    const factor=machine?.739:room?.837:1
    function register(mesh,n,floor){
      const {position,uv}=mesh.geometry.attributes
      for(let i=0;i<position.count;i++){
        const u=(i%65)/64,v=Math.floor(i/65)/(position.count/65-1)
        const y=floor?seam+v*(1-seam):seam*v
        const h=focus*scale*(1-2*y),rayY=h*fwd-tilt,rayZ=-fwd-h*tilt
        const z=depth-(3-n)*.49
        const d=floor?-low/rayY:(z-p.z)/rayZ
        const x=(2*u-1)*focus*scale*16/9*d
        position.setXYZ(i,x,floor?.063:p.y+d*rayY,p.z+d*rayZ-z)
        const corner=.867*factor
        const vPrint=y<corner?y/factor:.867+(y-corner)*.133/(1-corner)
        uv.setXY(i,u,1-vPrint)
        mesh.position.z=z
      }
      position.needsUpdate=true;uv.needsUpdate=true;mesh.geometry.computeVertexNormals()
    }
    register(ground,0,true)
    wall.forEach((m,n)=>register(m,n,false))
  }
  function show({idx,t,at,age,poster,camera,lights}){
    const [line,key]=plates[id][idx].findLast(([n])=>!n||t>=at(n)-.18)
    if(current!==key){
      let inks=cache.get(key)
      if(!inks)inks=draw(sheets[key],H.paper.sheet,key)
      cache.delete(key);cache.set(key,inks)
      if(cache.size>2){
        const first=cache.keys().next().value
        cache.get(first).forEach(x=>x.dispose());cache.delete(first)
      }
      const night=/night|dusk|_moon|_dark|_lamp|dazzle|storm|walk_moon|_glow|_sky_lb|_forest_night|_tree_moon|_window_glow/.test(key)
      lights.key.color.set(night?'#e1e7ff':'#fff2da')
      lights.key.intensity=night?2.25:3.11
      lights.fill.color.set(night?'#c7d8ff':'#fff5ed')
      lights.fill.intensity=night?1.12:1.01
      for(const [i,m] of [...wall,ground].entries()){
        m.material.map=inks[i%4];m.material.needsUpdate=true
      }
      current=key;root.name=key
    }
    const reg=[key,camera.aspect,camera.position.y,camera.position.z].join('/')
    if(registration!==reg){layout(camera,camera.aspect);registration=reg}
    const elapsed=line?t-at(line)+.18:age
    for(let i=1;i<4;i++)wall[i].rotation.x=poster?0:.235*(rise(elapsed-(3-i)*.065)-1)
    return key
  }
  return {show,root}
}
