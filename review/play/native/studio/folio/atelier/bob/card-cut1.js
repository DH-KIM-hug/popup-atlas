// 오린 종이 인형 · paper spec
// Felted cream stock, burnt umber ink, warm blush, ochre and vermilion.
// The front is a cut print. A folded strip closes the gap to the back.
// Inset ears and lapels cast short shadows. Keep the original pivots,
// muzzle pins, back heights and dialogue clock even in a full profile.
import {T,V,pi,cos,sin,cut,group,oval,soft,shade} from '../../paper.js?v=tales29'
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'

export const grain=.62
export function material(H,color){
  const m=paperMaterial({map:H.paper.map,normalMap:H.paper.normalMap,normalScale:.78,color,side:T.DoubleSide})
  const light=m.onBeforeCompile
  m.onBeforeCompile=shader=>{
    light(shader)
    // Distance in the sheet's own units. Never trace the triangulation
    // or the silhouette of something in front of this paper.
    shader.vertexShader='attribute float selvedge; varying float cutDistance;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\ncutDistance=selvedge;')
    shader.fragmentShader='varying float cutDistance;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        float aa = clamp(.52*fwidth(cutDistance),.0015,.014);
        float edge=1.-smoothstep(.006-aa,.006+aa,cutDistance);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.076,.026,.012),edge*.69);
      `)
  }
  m.customProgramCacheKey=()=> 'atelier-cut-print'
  return m
}

// The exported sheet has a separate vertex on each side of the cut.
// A half-edge without a return in the smooth surface is a paper edge.
export function edges(indexed,geo){
  const a=indexed.index.array,p=indexed.attributes.position
  const distance=new Float32Array(p.count).fill(.09)
  const rim=new Set(),n=p.count
  for(let i=0;i<a.length;i+=3)for(let k=0;k<3;k++){
    const u=a[i+k],v=a[i+(k+1)%3]
    if(!rim.delete(v*n+u))rim.add(u*n+v)
  }
  for(const key of rim)distance[Math.floor(key/n)]=distance[key%n]=0
  const d=new Float32Array(a.length).fill(.09)
  if(rim.size&&distance.some(x=>x>0)){
    const s=V(),t=V()
    // The adjacent row controls the width, including on a tapered feather.
    for(let i=0;i<a.length;i+=3)for(let k=0;k<3;k++){
      const u=a[i+k],v=a[i+(k+1)%3]
      if(!distance[u]&&distance[v]){
        distance[v]=Math.min(distance[v],s.fromBufferAttribute(p,u).distanceTo(t.fromBufferAttribute(p,v)))
      }
    }
    for(let i=0;i<a.length;i++)d[i]=distance[a[i]]
  }
  geo.setAttribute('selvedge',new T.BufferAttribute(d,1))
}

const cream='#fff3d9',oat='#ffdda3',salmon='#fb9385',umber='#552b22',ink='#392128'
const pair=[[-1,'L'],[1,'R']]
const colour=m=>'#'+m.material.color.getHexString()
function sheet(p,pts,c,x=0,y=0,z=0,draw=null,t=.023,edgeWidth=t<.013?.002:.012){
  const m=cut(p,pts,c,draw,x,y,z,{thickness:t,edgeWidth,
    folds:[],pxPerUnit:t<.013?398:270,back:P=>P.fill(shade(c,.88))})
  if(t<.013)m.castShadow=m.receiveShadow=false
  return m
}
const stamp=(p,x,y,z,w,h,c,draw,t=.01)=>sheet(p,oval(0,0,w,h,24),c,x,y,z,draw,t)
function arc(width,bend,weight){
  return [-1,1].flatMap(k=>Array.from({length:13},(_,i)=>{
    const u=k*(1-i/6)
    return [width*u,bend*(.47-u*u)+k*weight*(1-.36*u*u)]
  }))
}
function profile(w,h,kind){
  const side=kind==='fox'?[[0,1],[.56,.96],[.87,.52],[.92,.13],[1.24,-.206],[.92,-.667],[.54,-.95],[0,-1.017]]:
    kind==='pig'?[[0,1.02],[.459,.966],[.886,.713],[1.038,-.076],[1.012,-.473],[.738,-.887],[.32,-1.01],[0,-1.04]]:
    kind==='goat'?[[0,1],[.514,.906],[.936,.56],[1.046,-.22],[.871,-.68],[.429,-.975],[0,-1.05]]:
    [[0,1.02],[.38,.969],[.735,.801],[.971,.401],[1.055,-.134],[.979,-.524],[.661,-.902],[.34,-1],[0,-1.015]]
  const pts=[...side,...side.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
  return soft(pts.map(([x,y])=>[x*w,y*h]),2)
}
// Score just outside the blush, then return the print to a narrow,
// slightly recessed perimeter strip. The reverse has no face printing.
// A folded muzzle leaves both eyes on the printed surface in profile.
// Split triangles at the two scores so no triangle bridges a fold.
const score=.076,slope=.855
const tuck=(x,y=0)=>slope*Math.max(0,Math.abs(x)-score)+.54*Math.max(0,Math.abs(y)-.144)
function clip(vertices,axis,limit,side,outer){
  const out=[]
  for(let i=0;i<vertices.length;i++){
    const a=vertices[i],b=vertices[(i+1)%vertices.length]
    const u=side*a[axis]-limit,v=side*b[axis]-limit
    if(u*v<0)out.push(a.map((x,j)=>x+u/(u-v)*(b[j]-x)))
    if(outer?v>=0:v<=0)out.push(b)
  }
  return out
}
function portraitFold(p,pts,c,front,back,paint,name,pet){
  const lid=sheet(p,pts,c,0,0,0,paint,.026)
  lid.name=name
  const fold=pet?.061:(front-back)*.31
  const rim=front-fold
  const rev=pet?-.119:back+fold*.653
  const rows=[[0,front],[.818,front],[.945,front-fold*.42],[1,rim],
    [1,rim-.023],[.964,rim-.023],[.964,rev+.022],[.99,rev+.022],[.99,rev],[.794,back],[0,back]]
  const pos=[],uv=[],geo=new T.BufferGeometry()
  let u=0
  for(let j=0;j<rows.length-1;j++){
    const first=pos.length/3,side=j>=3&&j<=7
    for(let i=0;i<pts.length;i++){
      const a=pts[i],b=pts[(i+1)%pts.length]
      const next=u+Math.hypot(b[0]-a[0],b[1]-a[1])
      const faces=[]
      const vertex=(pt,[r,z])=>{
        const x=r*pt[0],y=r*pt[1]
        if(pet&&j>=3&&z>=rim-.024)z-=tuck(x,y)
        if(pet&&j<3)faces.push([x,y,z])
        else{
          pos.push(x,y,z)
          if(side)uv.push(grain*(pt===a?u:next),grain*z)
          else uv.push(j>7?-x:x,y)
        }
      }
      if(j>0){
        vertex(a,rows[j]);vertex(b,rows[j]);vertex(a,rows[j+1])
      }
      if(j<rows.length-2){
        vertex(a,rows[j+1]);vertex(b,rows[j]);vertex(b,rows[j+1])
      }
      for(let k=0;k<faces.length;k+=3){
        let tri=faces.slice(k,k+3)
        const emit=points=>{
          for(let v=2;v<points.length;v++)for(const [x,y,z] of [points[0],points[v-1],points[v]]){
            pos.push(x,y,z-tuck(x,y))
            uv.push(x,y)
          }
        }
        for(const side of [-1,1,0]){
          let patch=side?clip(tri,0,score,side,true):tri
          if(side)tri=clip(tri,0,score,side,false)
          for(const top of [-1,1]){
            emit(clip(patch,1,.144,top,true))
            patch=clip(patch,1,.144,top,false)
          }
          emit(patch)
        }
      }
      u=next
    }
    const mat=side?1:j<3?0:2
    const group=geo.groups.at(-1)
    if(group?.materialIndex===mat)group.count+=pos.length/3-first
    else geo.addGroup(first,pos.length/3-first,mat)
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.computeVertexNormals()
  lid.geometry.dispose()
  lid.geometry=geo
}
function inset(p,pts,d,outer,inner,scale=.71){
  const shape=pts.map(([x,y])=>[d*x,y])
  sheet(p,shape,outer)
  const [x,y]=shape.reduce(([u,v],[a,b])=>[u+a/shape.length,v+b/shape.length],[0,0])
  sheet(p,shape.map(([a,b])=>[(a-x)*scale+x,(b-y)*scale+y]),inner,0,0,.021,null,.014)
}
function round(p,r,c,inner){
  stamp(p,0,.018,0,r,r*1.08,c,null,.033)
  stamp(p,0,.018,.024,.66*r,.712*r,inner,null,.019)
}
function flap(p,d,kind,c,small){
  const e=group(p)
  if(kind==='dog'){
    e.position.set(.094*d,.008,.013)
    e.rotation.y=d*1.074
    e.rotation.x=.15
    const form=soft([[-.061,-.016],[-.018,.089],[.154,.092],[.388,-.15],[.41,-.257],[.314,-.327],[.14,-.276],[-.005,-.124]])
    inset(e,form,d,cream,c,.88)
    sheet(e,soft([[0,.024],[.027,.094],[.174,.055],[.071,.014]].map(([a,b])=>[d*a,b])),salmon,0,0,.043)
  }else if(kind==='rabbit'||kind==='donkey'||kind==='squirrel'){
    const h=kind==='squirrel'?.259:.636
    inset(e,soft([[-.09,-.098],[-.138,h*.43],[-.093,h*.91],[.043,h*1.08],[.145,h*.68],[.104,h*.14],[.07,-.086]]),d,c,kind==='squirrel'||!small&&kind==='rabbit'?oat:salmon,.68)
  }else if(kind==='cat'||kind==='fox'||kind==='point'){
    inset(e,soft([[-.17,-.066],[-.113,.16],[.105,.351],[.159,.323],[.184,.016],[.117,-.112]],1),d,c,kind==='fox'?oat:salmon,.64)
  }else if(kind==='goat'||kind==='pig'){
    const goat=kind==='goat'
    e.rotation.y=d*.525
    inset(e,soft(goat?[[-.068,-.051],[.008,.117],[.205,.12],[.392,-.05],[.431,-.224],[.237,-.232],[.05,-.129]]:
      [[-.083,-.098],[-.11,.097],[.041,.194],[.29,-.006],[.21,-.175],[.048,-.108]]),d,c,goat?'#fca7a0':'#e67967',.7)
  }else round(e,small?.143:.164,kind==='tiger'?umber:c,oat)
}

function mane(p,lion){
  const tones=lion?['#dc5020','#f0832b','#ea6622','#c4431d']:['#71371e','#8d4424','#9e5526','#6e381f']
  const n=lion?14:16
  const petal=soft(lion?[[-.052,.245],[-.148,.477],[-.182,.731],[-.101,.856],
    [.039,.884],[.156,.8],[.152,.595],[.072,.261]]:
    [[-.086,.282],[-.148,.47],[.002,.61],[.245,.682],[.153,.487],[.114,.278]],lion?2:1)
  for(let i=0;i<n;i++){
    const a=2*pi*i/n
    const pin=group(p,0,0,(lion?.097:-.074)+(i%2)*.061)
    pin.rotation.z=a
    const leaf=sheet(pin,petal,tones[i%4],0,0,0,(o,layer,r,line)=>{
      if(lion)line('#a832182e',.021,[.009,.432],[-.029,.61],[-.018,.713])
    },.031)
    leaf.rotation.x=(i%2?.05:-.029)+.036*cos(3*a)
    if(lion)leaf.scale.x=1.296
    leaf.scale.y=1+.034*sin(5*a)
  }
}
function features(get,kind,w,h,z){
  const pig=kind==='pig',pet=kind==='donkey'||kind==='dog'||kind==='puppy'||kind==='tabby'
  const radius=pet?.042:.038,y=pet?.081:.044
  for(const [d,k] of pair){
    const x=d*w*(pet?.535:pig?.471:.43)
    for(const [suffix,dy] of [['Eye',0],['Lid',0],['Brow',.083],['Tear',-.054]]){
      const pin=get(suffix+k)
      if(!pin)continue
      pin.clear()
      pin.position.set(x,y+dy,z-(pet?tuck(x):0)+(suffix==='Tear'?.04:.024))
      if(pet)pin.rotation.y=d*Math.atan(slope)
      if(suffix==='Eye')stamp(pin,0,0,0,radius,radius*1.22,ink,o=>{
        o('#935432',.003,-radius*.66,radius*.55,radius*.26)
        o(cream,-.009,.015,.008)
      })
      else if(suffix==='Tear')sheet(pin,soft([[0,.047],[-.034,-.012],[-.017,-.043],[.024,-.035],[.025,-.011]],1),
        '#5bc3de',0,0,0,o=>o(cream,-.009,-.008,.006,.013),.008)
      else sheet(pin,arc(.047,suffix==='Brow'?.013:.031,.01),suffix==='Brow'?umber:ink,0,0,0,null,.009)
    }
  }
  if(pet)return
  const jaw=get('Jaw'),smile=get('Smile'),lip=pig?-.224:-.194
  jaw.clear();smile.clear()
  smile.position.set(0,lip,z+.058)
  sheet(smile,arc(.066,-.038,.011),umber,0,0,0,null,.009)
  jaw.position.set(0,lip+.012,z+.058)
  stamp(jaw,0,-.008,0,.066,.052,'#6b2926',o=>o('#f87d76',0,-.04,.046,.019))
}
function portrait(p,kind,id,puppy=false){
  const c=colour(p.children.find(m=>puppy?m.name==='paperHead':m.name.startsWith('crown')))
  const get=key=>p.getObjectByName((puppy?'':p.name)+key)
  if(kind==='pet')kind=puppy?'puppy':p.name==='CatFace'?'tabby':p.name==='DogFace'?'dog':'donkey'
  const pig=kind==='pig',donkey=kind==='donkey',cat=kind==='tabby',dog=kind==='dog'||puppy
  const pet=donkey||cat||dog,tiger=kind==='tiger',goat=kind==='goat',beast=kind==='beast'
  const small=['CubFace','KidFace','SpellFace','MoonFace','TreatFace','ChipFace','CatFace'].includes(p.name)
  const w=pet?(donkey?.346:.363):pig?.478:small?.471:.521
  const h=pet?(donkey?.323:.306):pig?.397:small?.394:.425
  const z=pet?(cat?.28:.296):.146
  const honey=puppy?colour(get('patchL')):id==='sleeping_beauty'?'#915134':'#efa344'
  const keep=['muzzle','cacaoNose','noseInk']
  for(const m of p.children.slice())if(m.isMesh&&!(puppy&&keep.includes(m.name)))p.remove(m)
  if(beast)mane(p,false)
  const draw=(o,layer,r,line)=>{
    for(const [d] of pair){
      const mirror=pts=>pts.map(([x,y])=>[d*w*x,h*y])
      if(dog&&id!=='magic_jar'&&(id!=='sleeping_beauty'||d>0)){
        layer(honey,soft(mirror([[.19,1.06],[.83,.924],[1.24,.49],[1.25,-.203],[.773,-.446],[.26,-.241],[.265,.252],[.145,.577]])),.106)
      }
      if(donkey)o('#c1b0a0',d*.296,-.086,.099,.097)
      if(kind==='fox'||kind==='squirrel')layer(cream,soft(mirror([[.05,-.39],[.56,-.24],[1.32,-.071],[.81,-1.23],[-.16,-1.31]])),.086)
      if(kind==='squirrel'){
        line('#803e25',.051,[d*.167,.424],[d*.099,.211])
        line(oat,.042,[d*.227,.422],[d*.167,.22])
      }
      if(tiger||cat||kind==='cat'){
        const stripe=tiger?'#62372a':'#d95b23'
        for(let j=0;j<3;j++){
          const y=.494-j*.26
          layer(stripe,mirror([[1.115,y+.164],[.681+j*.054,y-.056],[1.072,y-.033]]),.05)
        }
        for(const x of d<0?[-1,0]:[1])layer(stripe,mirror([[.354*Math.abs(x)-.091,1.08],[.245*Math.abs(x),x?.529:.371],[.354*Math.abs(x)+.095,1.08]]),.054)
      }
      if(kind==='cat'||kind==='rabbit'||kind==='fox'){
        for(const k of [-1,1])line(umber,.01,[d*w*.329,-.133],[d*w*.89,-.138+k*.047])
      }
    }
  }
  portraitFold(p,profile(w,h,kind),c,z,pet?-.212:-.101,draw,puppy?'paperHead':'cheek card',pet)
  for(const [d,k] of pair){
    const ear=get('Ear'+k)
    ear.clear()
    let type=kind,outer=c
    if(dog){
      type=id==='magic_jar'&&d>0?'point':'dog'
      outer=honey
      ear.position.set(d*.256,.197,.099)
    }else if(cat)type='cat'
    else if(kind==='bear'||tiger)ear.position.set(w*.732*d,h*.752,.018)
    else if(goat||pig)ear.position.set(d*w*.837,h*.555,.058)
    flap(ear,d,type,outer,small)
    if(goat){
      const adult=p.name==='NannyFace'
      const horn=group(p,d*.173,.283,-.035)
      horn.rotation.z=-d*.27
      const top=adult?.359:.275
      sheet(horn,soft([[-.074,0],[-.064,top*.52],[-.016,top],[.019,top],[.07,.12],[.072,0]],1),
        '#ce9962',0,0,0,(o,l,r,line)=>{
          for(let i=0;i<3;i++)line('#9c6539',.014,[-.072,.139+.047*i],[.072,.132+.047*i])
        })
    }
    const s=pet?.05:small?.059:.067
    const x=d*w*(pet?.685:.646)
    const blush=stamp(p,x,pet?-.047:-.082,z+.019-(pet?tuck(x):0),s,s*.948,tiger?'#f68358':salmon,null,.015)
    if(pet)blush.rotation.y=d*Math.atan(slope)
    if(cat)for(const i of [-1,1]){
      const line=sheet(p,soft([[-.005,-.007],[.197,-.006],[.209,.004],[0,.008]],1),cream,d*.156,-.109,z-.033,null,.008)
      line.rotation.z=(d>0?0:pi)+i*.257
      line.rotation.y=d*.338
    }
  }
  if(pig){
    stamp(p,0,-.069,z+.032,.148,.103,'#f78b77',o=>{
      for(const [d] of pair)o('#9c4036',d*.053,0,.024,.034)
    },.034)
  }else if(!pet){
    const r=kind==='rabbit'||kind==='cat'?.155:kind==='squirrel'?.203:.171
    stamp(p,0,-.117,z+.027,r,.154,kind==='bear'||tiger||beast?oat:cream,o=>{
      if(kind==='rabbit')return
      if(tiger||kind==='cat')for(const [d] of pair)for(const i of [0,1])o('#944224',d*(.076+.039*i),-.007+.015*i,.007)
    },.024)
    const nose=goat||kind==='rabbit'||kind==='cat'?'#dc6563':'#50251c'
    sheet(p,soft([[-.072,.017],[-.035,.045],[.045,.044],[.074,.009],[0,-.063]]),nose,0,-.073,z+.058,
      o=>o('#ffe2bc',-.017,.017,.012,.006),.019)
    if(kind==='rabbit')for(const [d] of pair)stamp(p,d*.019,-.17,z+.071,.017,.029,cream)
  }
  if(donkey||goat||beast){
    const tuft=soft([[-.159,.029],[-.072,.11],[.043,.089],[.162,.05],[.135,-.089],[.082,-.017],
      [.036,-.141],[-.024,-.041],[-.116,-.135],[-.093,-.055],[-.179,-.062]],1)
    const forelock=sheet(p,tuft,donkey?'#433035':beast?'#703920':cream,0,h*.859,z+(donkey?-.067:.016))
    if(donkey)forelock.rotation.x=-.49
    if(p.name==='NannyFace')sheet(p,soft([[-.11,.013],[0,.07],[.128,-.04],[.049,-.19],[-.047,-.157]]),cream,0,-.323,z+.028)
  }
  if(p.name==='MotherFace'){
    for(let i=0;i<5;i++){
      const a=pi*2*i/5
      stamp(p,.352+.072*sin(a),.257+.072*cos(a),z+.035,.054,.056,'#f06f83',null,.016)
    }
    stamp(p,.352,.257,z+.057,.043,.043,'#fbb933',null,.021)
  }
  features(get,kind,w,h,z)
}
export function puppy(parts){portrait(parts.Head,'pet','kkultteok',true)}
export function pattern(root,part,id){
  if(part.animate)portrait(root,part.animate,id)
  else if(part.node==='SavannaCollar'){
    root.clear()
    mane(root,true)
  }else if(/^(Savanna|Field|Forest|Helper|Mouse)Ear[LR]$/.test(part.node)){
    const [rim,lining]=root.children
    rim.geometry.computeBoundingBox()
    const radius=rim.geometry.boundingBox.max.x
    root.clear()
    round(root,radius*.957,colour(rim),colour(lining))
  }else if(part.node==='IhyeonCrop'){
    // The three swept locks of rc_child_run overlap the forehead.
    for(const leaf of root.children.slice())if(leaf.name.startsWith('plume'))root.remove(leaf)
    sheet(root,soft([[-.418,-.071],[-.488,.199],[-.315,.398],[-.073,.487],[.221,.447],
      [.429,.312],[.462,.144],[.386,-.074],[.349,.062],[.199,.142],[.05,.083],[-.264,.121]],1),
      '#352325',0,0,.214,null,.036,.005).rotation.x=-.25
    const lock=soft([[-.136,.119],[.097,.192],[.151,.038],[.105,-.048],[-.181,-.165],[-.114,-.046],[-.202,-.096]],1)
    for(let i=0;i<3;i++){
      const leaf=sheet(root,lock,['#3a2826','#342222','#412b29'][i],(i-1)*.172,.184,.23+i*.015,
        (o,l,r,line)=>line('#593931',.007,[-.11,.041],[-.084,.071],[-.03,.092]),.02,.004)
      leaf.rotation.x=-.451
      leaf.rotation.z=.226-.182*i
    }
  }else if(part.node==='IhyeonJumper'){
    // Leave room for the top edge of the blue shorts at both hips.
    for(const m of root.children)if(m.name.startsWith('collar')){
      const xyz=m.geometry.attributes.position
      for(let i=0;i<xyz.count;i++){
        if(xyz.getY(i)<.69)xyz.setZ(i,xyz.getZ(i)*1.087)
        // The two shoulders turn inside the sleeve. The split normals
        // here belong to the folded seam, not an exposed cut.
        if(xyz.getY(i)>.9)m.geometry.attributes.selvedge.setX(i,.09)
      }
      m.geometry.computeVertexNormals()
    }
  }
}
