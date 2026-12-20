import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,group,pi,sin,cos,rise,ease} from './paper.js?v=tales29'
import {lightCue} from './lighting.js?v=tales29'
import {candyStage} from './halloween.js?v=tales29'
import {routes} from './routes.js?v=tales29'
import {plates} from './plates.js?v=tales29'

export async function dies(id){
  if(id==='witch_candy'||Object.values(routes[id].sets).every(([,mode])=>mode==='outside'))return null
  const r=await fetch(new URL('dies/'+id+'.bin?v=tales29',import.meta.url))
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

// Keep the directions of the folds, discard the staircase on diagonal cuts.
function contour(points){
  const keep=[points[0]]
  const split=(a,b)=>{
    const p=points[a],q=points[b],x=q.x-p.x,y=q.y-p.y
    let err=.88*.88,at=-1
    for(let j=a+1;j<b;j++){
      const u=points[j].x-p.x,v=points[j].y-p.y
      const k=Math.max(0,Math.min(1,(u*x+v*y)/(x*x+y*y||1)))
      const e=(u-x*k)**2+(v-y*k)**2
      if(e>err){err=e;at=j}
    }
    if(at<0)return
    split(a,at);keep.push(points[at]);split(at,b)
  }
  points.push(points[0])
  split(0,points.length-1)
  return keep
}
// Extrude closed cuts with their holes intact. Batch all the faces and
// exposed edges of a hinge into one indexed mesh, including its returns.
function card(bin,loops,height,W,H){
  const [outer,...holes]=loops
  const tris=T.ShapeUtils.triangulateShape(outer,holes)
  const {uv,levels,indices,tone}=bin
  const start=levels.length
  for(const loop of loops)for(const p of loop){
    uv.push(p.x/W,1-p.y/H)
    levels.push(height)
    tone.push(1,1,1)
  }
  for(const [a,b,c] of tris)indices.push(start+c,start+b,start+a)
  for(const loop of loops){
    const edge=levels.length
    for(let j=0;j<loop.length;j++){
      const p=loop[j],i=edge+2*j,k=edge+2*((j+1)%loop.length)
      uv.push(p.x/W,1-p.y/H,p.x/W,1-p.y/H)
      levels.push(height,height-.051)
      tone.push(.84,.76,.68,.46,.36,.31)
      indices.push(i,i+1,k,k,i+1,k+1)
    }
  }
}
// In the goodnight spreads the faces, blanket and sleeping companions
// have their own cut edges. These measurements are in the original elevation.
const sleeping={
  rc_bed_wide:[
    [[105,170],[200,128],[353,127],[386,235],[124,266]],
    [[134,177],[151,139],[183,115],[235,106],[274,136],[302,172],[273,212],[236,237],[188,238],[149,224]],
    [[58,383],[76,294],[129,259],[219,251],[333,239],[386,225],[447,252],[478,310],[275,377]],
    [[180,253],[210,235],[257,226],[279,201],[312,198],[354,218],[340,268],[275,263]]
  ],
  cf4_bed_wide:[
    [[81,323],[96,241],[122,176],[166,144],[223,153],[269,212],[280,294],[258,327],[103,361]],
    [[246,211],[262,151],[303,116],[366,112],[408,150],[423,231],[450,299],[268,311]],
    [[405,242],[426,173],[476,139],[538,141],[572,191],[610,296],[425,314]],
    [[1,517],[58,417],[87,357],[164,314],[270,292],[386,278],[516,288],[651,276],[707,310],[822,522],[1,522]],
    [[429,458],[452,391],[544,353],[657,355],[701,394],[669,478],[504,498]]
  ],
  uc_bed_wide:[
    [[86,329],[109,233],[163,186],[215,177],[278,200],[324,257],[356,317],[188,376]],
    [[10,522],[57,391],[113,359],[255,318],[388,286],[471,319],[637,418],[663,522]],
    [[746,230],[750,194],[777,181],[844,213],[838,250],[765,251]]
  ]
}
function print(bytes,stock,cue){
  const press=engrave(bytes,stock,cue)
  for(;;){
    const result=press.next()
    if(result.done)return result.value
  }
}
// A chronological reading can print ahead in small portions. Seeking
// directly to a page drains exactly the same job synchronously.
function* engrave(bytes,stock,cue){
  const [,key,light,foot,xLamp,yLamp]=cue
  let at=0
  const byte=()=>bytes[at++],word=()=>byte()+256*byte()
  const W=word(),H=word(),count=word(),scale=1.5
  const canvas=document.createElement('canvas')
  canvas.width=W*scale;canvas.height=H*scale
  const g=canvas.getContext('2d')
  g.scale(scale,scale);g.lineJoin='round'
  const layers=Array.from({length:3},()=>({uv:[],levels:[],tone:[],indices:[]}))
  for(let j=0;j<count;j++){
    if(j%36===35)yield
    const red=byte(),green=byte(),blue=byte(),area=word()
    const cx=area>240?word():0,cy=area>240?word():0
    const sx=area>240?(byte()-128)/1024:0,sy=area>240?(byte()-128)/1024:0
    const ink=d=>'rgb('+(red+d)+','+(green+d)+','+(blue+d)+')'
    const path=new Path2D(),loops=[]
    let top=H,low=0,left=W,right=0
    for(let x=word();x!==65535;x=word()){
      let y=word()
      const pts=[]
      for(let code=byte();code;code=byte()){
        const n=code&63,i=code>>6
        top=Math.min(top,y);low=Math.max(low,y);left=Math.min(left,x);right=Math.max(right,x)
        pts.push(new T.Vector2(x,y))
        x+=dx[i]*n;y+=dy[i]*n
      }
      const loop=contour(pts)
      if(loop.length<3)continue
      loops.push(loop)
      for(let i=0;i<loop.length;i++){
        const v=loop[i],a=loop[(i+loop.length-1)%loop.length],b=loop[(i+1)%loop.length]
        const t=Math.min(.41,1.35/a.distanceTo(v)),u=Math.min(.41,1.35/b.distanceTo(v))
        const x=v.x+t*(a.x-v.x),y=v.y+t*(a.y-v.y)
        if(i)path.lineTo(x,y)
        else path.moveTo(x,y)
        path.quadraticCurveTo(v.x,v.y,v.x+u*(b.x-v.x),v.y+u*(b.y-v.y))
      }
      path.closePath()
    }
    const button=key==='cf4_bg_07_button_v2'&&left>=92&&right<265&&low<439&&top>295
    let inkFill=ink(0)
    const slope=Math.hypot(sx,sy)
    if(slope>.002){
      const reach=Math.min(Math.hypot(right-left,low-top)*.67,28/slope)
      const x=reach*sx/slope,y=reach*sy/slope
      inkFill=g.createLinearGradient(cx-x,cy-y,cx+x,cy+y)
      inkFill.addColorStop(0,ink(-reach*slope));inkFill.addColorStop(1,ink(reach*slope))
    }
    // The broadest wash is continuous under the cutwork, including at folds.
    if(!j){g.fillStyle=inkFill;g.fillRect(0,0,W,H)}
    g.fillStyle=inkFill;g.strokeStyle=inkFill
    g.lineWidth=1.72;g.stroke(path);g.fill(path,'evenodd')
    if(key==='sb_bg_stairs'&&(left/W<.105||right/W>.307||low/H>.367))continue
    if(key==='tp_bg_brick_in'&&left<.371*W)continue
    if(button||area<165||area>62000||loops.length>32||low/H>foot*.01+.04||!loops.length)continue
    if(top===0&&right-left>W*.46)continue
    if(loops.reduce((sum,l)=>sum+l.length,0)>540)continue
    const layer=Math.min(2,Math.floor(2.3*low/H+(area<950?.66:0)))
    card(layers[layer],loops,.082+layer*.138,W,H)
  }
  if(at!==bytes.length)throw Error('incomplete path')
  if(key==='tp_bg_brick_in'){
    // Make space on the return wall for an opening. Continue the masonry,
    // skirting and boards over the end of the table and both stools.
    g.save()
    g.scale(W/928,H/522)
    g.clip(new Path2D('M0 0H253V257H302V290H348V429H0Z'))
    g.fillStyle='#d7a67d';g.fillRect(0,0,350,368)
    for(let j=0;j<12;j++)for(let i=-1;i<6;i++){
      const x=i*69+(j%2)*33
      g.beginPath();g.roundRect(x,j*32-7,65,27,4)
      g.fillStyle=['#bc6747','#a8553c','#da946b','#c97c54'][(j*3+i+1)%4];g.fill()
    }
    g.fillStyle='#753e26';g.fillRect(0,365,350,17)
    for(let j=0;j<3;j++){
      g.fillStyle=['#975432','#a86845','#b67651'][j];g.fillRect(0,382+j*18,350,18)
      g.fillStyle='#864625';g.fillRect(0,382+j*18,350,1.5)
    }
    g.restore()
  }
  if(key==='sw_bg_forest_v2'){
    // Keep the source shaft of light but bring the forest into twilight.
    // Tint only the set so the two figures can remain in the pool of light.
    g.save()
    const night=g.createRadialGradient(.549*W,.715*H,.016*H,.535*W,.63*H,.721*H)
    night.addColorStop(0,'#5d7290')
    night.addColorStop(.45,'#334a76')
    night.addColorStop(1,'#23305a')
    g.globalCompositeOperation='multiply';g.fillStyle=night
    g.fillRect(0,0,W,H)
    g.restore()
  }
  if(key==='sb_bg_stairs'){
    // Carry the curved stone courses through the part normally hidden by
    // the printed flight. On stage that flight is made of load bearing steps.
    g.save()
    g.scale(W/928,H/522)
    const p=new Path2D('M-3 -3H931V450Q467 383 0 465Z M108 38L126 39 127 2 256 6 258 24 276 24 277 152 279 185 108 187Z')
    g.clip(p,'evenodd')
    g.fillStyle='#796452'
    g.fillRect(0,0,928,466)
    const courses=[
      [-77,24,-88,68,128,251,354,486,643,766,961],
      [24,78,-22,86,244,423,508,663,813,967],
      [78,132,-27,91,262,425,568,694,843,991],
      [132,205,-88,94,313,501,635,759,988],
      [205,293,-13,126,292,437,534,653,781,993],
      [293,364,-71,37,119,266,372,554,714,856,1003],
      [364,435,-49,78,208,429,611,756,848,1014],
      [435,496,-18,108,245,370,541,647,814,999]
    ]
    for(const [i,[top,end,...cuts]] of courses.entries()){
      for(let j=1;j<cuts.length;j++){
        const x=cuts[j-1],z=cuts[j],d=i%2?-4:6
        const curve=x=>41*((x-471)/471)**2+4*sin(x*.022)
        const col=g.createLinearGradient(x,top,z,end)
        col.addColorStop(0,['#b4a08b','#b69f8a','#b89f87'][(i+j)%3])
        col.addColorStop(1,['#a79380','#b19c86','#af9b87'][(i+2*j)%3])
        g.beginPath()
        g.moveTo(x+6,top+curve(x))
        g.lineTo(z-7,top+curve(z))
        g.quadraticCurveTo(z-1,top+curve(z),z-1,top+curve(z)+8)
        g.lineTo(z+d-1,end+curve(z)-8)
        g.quadraticCurveTo(z+d-1,end+curve(z),z+d-8,end+curve(z))
        g.lineTo(x+d+5,end+curve(x))
        g.quadraticCurveTo(x+d,end+curve(x),x+d,end+curve(x)-7)
        g.lineTo(x,top+curve(x)+7)
        g.quadraticCurveTo(x,top+curve(x),x+6,top+curve(x))
        g.fillStyle=col
        g.fill()
        g.strokeStyle='#7c5941'
        g.lineWidth=1.79
        g.stroke()
        g.beginPath()
        g.moveTo(x+3,top+curve(x)+10)
        g.quadraticCurveTo(x+3,top+curve(x)+2,x+9,top+curve(x)+2)
        g.lineTo(z-8,top+curve(z)+2)
        g.strokeStyle='#e1cbb0'
        g.lineWidth=1.37
        g.stroke()
      }
    }
    const shadow=g.createLinearGradient(368,254,397,310)
    shadow.addColorStop(0,'#57332100')
    shadow.addColorStop(.28,'#51332670')
    shadow.addColorStop(.46,'#4724144f')
    shadow.addColorStop(1,'#51372900')
    g.fillStyle=shadow
    g.fillRect(41,0,832,468)
    g.restore()
    g.save()
    g.scale(W/928,H/522)
    g.fillStyle='#d9c1a4'
    g.beginPath()
    g.moveTo(0,465)
    g.quadraticCurveTo(467,383,928,450)
    g.lineTo(928,522);g.lineTo(0,522)
    g.fill()
    g.restore()
  }
  if(key==='cf4_bg_07_button_v2'){
    // This control is hinged to the movable press in workshop.js.
    g.fillStyle='#d6cbbc';g.fillRect(101,307,164,137)
    g.fillStyle='#b9afa1';g.fillRect(101,321,164,5)
    for(let j=0;j<5;j++)g.fillRect(128+j*26,340,9,35)
  }
  if(xLamp!==undefined&&['glow','moon','fire','amber','dawn','dark','gala'].includes(light)){
    const x=xLamp*W/100,y=yLamp*H/100
    const glow=g.createRadialGradient(x,y,0,x,y,H*(light==='fire'?.48:.26))
    glow.addColorStop(0,light==='moon'||light==='dark'?'#cee5ff6a':'#ffcf6c71')
    glow.addColorStop(1,'#ffdea000')
    g.globalCompositeOperation='screen';g.fillStyle=glow;g.fillRect(0,0,W,H)
  }
  g.resetTransform();g.globalAlpha=.77;g.globalCompositeOperation='multiply'
  g.fillStyle=g.createPattern(stock,'repeat');g.fillRect(0,0,canvas.width,canvas.height)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  for(const [j,pts] of (sleeping[key]||[]).entries()){
    const panel={uv:[],levels:[],tone:[],indices:[]}
    card(panel,[pts.map(([x,y])=>new T.Vector2(x,y))],.54+.078*j,928,522)
    layers.push(panel)
  }
  return {map,layers}
}
function relief({uv,tone,indices,levels}){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(new Float32Array(levels.length*3),3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(tone,3))
  geo.setIndex(indices)
  geo.userData.levels=levels
  return geo
}

export function press(H,id,sheets,openings){
  for(const m of H.scene.children){
    if(m.geometry?.type==='PlaneGeometry'&&m.geometry.parameters.width>=58)m.visible=false
  }
  const cache=new Map(),root=group(H.scene)
  if(id==='witch_candy')return candyStage(H,root)
  const normal=H.paper.normalMap.clone()
  normal.repeat.set(6.15,3.47);normal.needsUpdate=true
  const make=(geo,raised)=>{
    const mat=paperMaterial({normalMap:normal,normalScale:.72,side:T.DoubleSide,vertexColors:raised,emissive:'#ffffff'})
    const obj=new T.Mesh(geo,mat)
    obj.frustumCulled=false;obj.receiveShadow=true;obj.castShadow=raised
    root.add(obj)
    return obj
  }
  // Keep all the cut lines on the original 32 × 96 grid. Beyond this
  // trimmed area the paper continues round the corners and underfoot.
  const sheet=new T.PlaneGeometry(1,1,48,128)
  const ink=sheet.attributes.uv,layoutUV=ink.clone()
  const margin=t=>t<0?-t*.38:t>1?1-(t-1)*.38:t
  for(let i=0;i<ink.count;i++){
    const u=(i%49-8)/32,v=(Math.floor(i/49)-16)/96
    layoutUV.setXY(i,u,1-v)
    ink.setXY(i,margin(u),1-margin(v))
  }
  const stock=make(sheet,false)
  const cuts=[]
  const empty=new T.BufferGeometry()
  let current,elevation,registration=''
  // The tabletop, doorway or blanket that covers a player needs the
  // inverse of the same crease that gave the floor its playing space.
  let crease
  function foldPage(y,from,to,pivot){
    return from===to||y<pivot?y:y<from?pivot+(y-pivot)*(to-pivot)/(from-pivot):to+(y-from)*(1-to)/(1-from)
  }
  function layout(camera,cue){
    const p=camera.position,pitch=-camera.rotation.x
    const focus=Math.tan(camera.fov*pi/360)
    const tilt=sin(pitch),fwd=cos(pitch)
    const foot=sleeping[cue[1]]?1:cue[3]/100,base=-4.39
    // Keep the top of each building and the source horizon in the frame.
    // The extra walking space comes out of the floor, not the whole room.
    const apron=foot>.9?foot:Math.min(foot,.709),pivot=Math.min(.39,apron*.7)
    // The shortcut is the lower leaf of a two-storey scene. Its sunset
    // stays on that leaf and the upper meadow receives its own sky.
    const split=cue[1]==='rh_bg_shortcut_lb'
    // The house burst is the closer exterior view in the original book.
    // Frame its door and pane together for the whole shot.
    const burst=cue[1]==='br_lb_house_burst'
    const opening=openings?.[cue[1]]
    const height=y=>split?.481+.519*y:foldPage(y,foot,apron,pivot)
    crease=foot===apron?null:{rows:[pivot,apron],stock:y=>foldPage(y,apron,foot,pivot)}
    for(const m of [stock,...cuts]){
      if(m.geometry===empty)continue
      const {position}=m.geometry.attributes
      const uv=m===stock?layoutUV:m.geometry.attributes.uv
      const levels=m.geometry.userData.levels
      for(let i=0;i<position.count;i++){
        const x=uv.getX(i),v=1-uv.getY(i)
        const u=burst?.5+1.9*(x-.5):x,y=burst?(v-.25)*1.9:height(v),h=focus*(1-2*y)
        const rayY=h*fwd-tilt,rayZ=-fwd-h*tilt
        const wall=(base-p.z)/rayZ
        const floor=foot<.9&&rayY<0?(.063-p.y)/rayY:Infinity
        // Cut the printed floor back behind a working doorway. Otherwise
        // raised fragments of the painted door can slice through its room.
        const well=opening?ease(u,opening[0]-.04,opening[0])*(1-ease(u,opening[1],opening[1]+.04))*(1-ease(y,opening[2],opening[2]+.049)):0
        const d=Math.min(wall,floor+well*4.2)-(levels?.[i]||0)
        position.setXYZ(i,(2*u-1)*focus*16/9*d,p.y+d*rayY-.063,p.z+d*rayZ-base)
      }
      m.position.set(0,.063,base)
      position.needsUpdate=true;m.geometry.computeVertexNormals()
      m.visible=position.count>0
    }
  }
  const cues=plates[id]
  let pending
  function prepare(cue,ms=Infinity){
    const [,key,mode]=cue,label=key+'@'+mode
    if(routes[id].sets[key][1]==='outside'||cache.has(label))return true
    if(!pending||pending.label!==label)pending={label,job:engrave(sheets[key],H.paper.sheet,cue)}
    const start=performance.now()
    do{
      const {done,value}=pending.job.next()
      if(!done)continue
      pending=null
      const {map,layers}=value
      cache.set(label,{map,geometry:layers.map(relief)})
      if(cache.size>3){
        const first=cache.keys().next().value,previous=cache.get(first)
        previous.map.dispose()
        previous.geometry.forEach(geo=>geo.dispose())
        cache.delete(first)
      }
      return true
    }while(performance.now()-start<ms)
    return false
  }
  // The same relief and the same normal map stay under both inks. Only
  // the colour and light in the window change. Release temporary materials
  // through bindPassages' normal restore path, including a reverse seek.
  const nightLight=mode=>['glow','dark','moon','storm'].includes(mode)
  function lamplight(track,u,move,restore){
    if(!move.ink){
      const [left,right]=[track.from,track.to].map(({cue,key,light})=>{
        prepare(cue)
        return cache.get(key+'@'+light).map
      })
      move.ink={left,right,phase:{value:0},materials:new Map()}
    }
    const {left,right,phase,materials}=move.ink
    phase.value=u
    const k=(nightLight(track.from.light)?1-u:0)+(nightLight(track.to.light)?u:0)
    for(const m of [stock,...cuts]){
      if(!m.visible)continue
      const orig=m.material
      if(!materials.has(orig)){
        const mat=orig.clone()
        mat.map=mat.emissiveMap=left
        mat.customProgramCacheKey=()=>orig.customProgramCacheKey()+'-same-room'
        mat.onBeforeCompile=shader=>{
          orig.onBeforeCompile(shader)
          shader.uniforms.nextInk={value:right}
          shader.uniforms.lampPhase=phase
          shader.fragmentShader='uniform sampler2D nextInk; uniform float lampPhase;\n'+shader.fragmentShader
            .replace('#include <map_fragment>', 'vec4 pigment=mix(texture2D(map,vMapUv),texture2D(nextInk,vMapUv),lampPhase); diffuseColor*=pigment;')
            .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=pigment.rgb;')
        }
        materials.set(orig,mat)
      }
      restore(m,orig)
      m.rotation.x=0
      m.material=materials.get(orig)
      m.material.emissiveIntensity=.273+.173*k
      m.material.color.setScalar(.68-.06*k)
    }
  }
  function show({site,idx,t,at,age,poster,camera}){
    const cue=cues[idx].findLast(([n])=>!n||t>=at(n)-.18)
    const [line,key,mode]=cue
    const print=site?.print(cue,cues)??cue
    const wall=site?.wall(print)??print
    root.userData.wall=wall[1]
    // Leave room for real buildings. A new exterior does not need a
    // second painted landscape under it, or its colour map on the GPU.
    root.userData.station=site?.lot(key)
    if(root.userData.station!=null||routes[id].sets[key][1]==='outside'){
      if(current!==cue){
        H.mixMood(lightCue(cue))
        root.name=key
        root.userData.light=mode
        root.userData.portraits=0
        registration=''
        crease=null
        current=cue
      }
      return key
    }
    if(current!==cue||elevation!==wall||t===0&&!poster){
      H.mixMood(lightCue(cue))
      root.name=key;root.userData.light=mode
      if(current?.[1]!==key||current[2]!==mode||elevation!==wall){
        const label=print[1]+'@'+mode
        prepare(print)
        const set=cache.get(label)
        cache.delete(label);cache.set(label,set)
        // A different sky in a window must not recut that window or
        // shift the horizon. Keep the same relief after a direct seek.
        if(wall!==print)prepare(wall)
        const {geometry}=cache.get(wall[1]+'@'+wall[2])
        while(cuts.length<geometry.length)cuts.push(make(empty,true))
        for(const [i,m] of cuts.entries()){
          if(geometry[i])m.geometry=geometry[i]
          else{m.visible=false;m.geometry=empty}
        }
        root.userData.portraits=geometry.length-3
        const night=nightLight(mode)
        for(const m of [stock,...cuts]){
          const mat=m.material
          mat.map=mat.emissiveMap=set.map
          mat.emissiveIntensity=night?.446:.273
          mat.color.setScalar(night?.62:.68)
          mat.needsUpdate=true
        }
        registration=''
      }
      current=cue
      elevation=wall
    }
    const reg=camera.position.y+camera.position.z*1000
    if(registration!==reg){layout(camera,wall);registration=reg}
    // Identical consecutive plates form a continuous shot. The paper
    // must stay open across a chapter break, including a backward seek.
    const last=idx?cues[idx-1].at(-1):null
    const previous=last&&site?site.print(last,cues):last
    const samePage=!line&&previous?.[1]===print[1]&&previous[2]===mode
    const elapsed=samePage?1.1:line?t-at(line)+.18:age
    cuts.forEach((m,i)=>{
      if(!m.visible)return
      m.rotation.x=poster||wall!==print||i>=3?0:.052*(rise(elapsed-(2-i)*.065)-1)
      if(i>=3)m.position.y=.063+.014*sin(1.972*t+i*.75)
    })
    return key
  }
  // A page may keep a cut moving for a moment after the scene behind it
  // has changed (for instance falling roof tiles). Give the cut its own
  // print so it works on a direct seek into that moment, too.
  const remnants=new Map()
  function cutMaterial(key){
    if(!remnants.has(key)){
      const cue=cues.flat().find(a=>a[1]===key)
      const {map}=print(sheets[key],H.paper.sheet,cue)
      const mat=stock.material.clone()
      mat.map=mat.emissiveMap=map
      mat.needsUpdate=true
      remnants.set(key,mat)
    }
    return remnants.get(key)
  }
  function register(camera){
    const reg=camera.position.y+camera.position.z*1000
    if(reg!==registration){layout(camera,elevation??current);registration=reg}
  }
  return {prepare,register,lamplight,relight:()=>H.mixMood(lightCue(current)),show,root,stock,cutMaterial,get onLand(){return root.userData.station!=null||routes[id].sets[root.name]?.[1]==='outside'},get crease(){return crease}}
}
