// Only the fixed, offline Bob exports are accepted, never arbitrary URLs.
// Bob 1.0 emits indexed triangles and named, translated joint nodes.
import * as T from 'three'
import {V,group,disk,pi,sin,cos} from '../../paper.js?v=tales29'
import {bentStrip} from '../../marionette.js?v=tales29'

async function fetchModel(file){
  const response=await fetch(new URL(file+'.glb?v=fold2',import.meta.url))
  if(!response.ok)throw Error(file+' '+response.status)
  return response.arrayBuffer()
}
function puppet(H,file,buffer,stock){
  const bytes=new DataView(buffer)
  const word=i=>bytes.getUint32(i,true)
  if(word(0)!==0x46546c67||word(4)!==2||word(8)!==buffer.byteLength||word(16)!==0x4e4f534a)throw Error(file)
  const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,word(12))))
  const offset=28+word(12)
  function array(i){
    const a=doc.accessors[i],v=doc.bufferViews[a.bufferView]
    const type={5125:Uint32Array,5123:Uint16Array,5126:Float32Array}[a.componentType]
    if(!type||v.byteStride||v.buffer!==0)throw Error(file+' data '+i)
    return new type(buffer,offset+(v.byteOffset||0)+(a.byteOffset||0),a.count*(a.type==='SCALAR'?1:3))
  }
  const inks=new Map()
  const grain=stock?.grain??(file.startsWith('company/')?1.12:2)
  function surface(p){
    const c=doc.materials[p.material].pbrMetallicRoughness.baseColorFactor
    const color=new T.Color(...c.slice(0,3))
    const key=color.getHex()
    if(!inks.has(key))inks.set(key,stock?stock.material(H,color):new T.MeshStandardMaterial({
      map:H.paper.map,normalMap:H.paper.normalMap,normalScale:new T.Vector2(.675,.675),
      color,roughness:.93,side:T.DoubleSide
    }))
    const indexed=new T.BufferGeometry()
    indexed.setIndex(new T.BufferAttribute(array(p.indices),1))
    const pos=new T.BufferAttribute(array(p.attributes.POSITION),3)
    indexed.setAttribute('position',pos)
    indexed.setAttribute('normal',new T.BufferAttribute(array(p.attributes.NORMAL),3))
    // Fold the common paper stock onto each facet in local coordinates.
    // The grain then turns with the puppet, even as the head tilts.
    const geometry=indexed.toNonIndexed(),a=geometry.attributes.position
    if(stock)stock.edges(indexed,geometry)
    indexed.dispose()
    const uv=new T.BufferAttribute(new Float32Array(a.count*2),2)
    const v=V(),p1=V(),p2=V()
    for(let j=0;j<a.count;j+=3){
      v.fromBufferAttribute(a,j)
      p1.fromBufferAttribute(a,j+1).sub(v)
      p2.fromBufferAttribute(a,j+2).sub(v)
      p1.cross(p2)
      const x=Math.abs(p1.x),y=Math.abs(p1.y),z=Math.abs(p1.z)
      for(let i=j;i<j+3;i++){
        v.fromBufferAttribute(a,i)
        uv.setXY(i,.67+grain*(x>y&&x>z?v.z:v.x),.58+grain*(y>x&&y>z?v.z:v.y))
      }
    }
    geometry.setAttribute('uv',uv)
    const mesh=new T.Mesh(geometry,inks.get(key))
    mesh.castShadow=mesh.receiveShadow=true
    return mesh
  }
  const lookup={}
  const nodes=doc.nodes.map(n=>{
    const part=n.mesh===undefined?new T.Group():surface(doc.meshes[n.mesh].primitives[0])
    if(n.translation)part.position.fromArray(n.translation)
    part.name=n.name
    lookup[n.name]=part
    return part
  })
  doc.nodes.forEach((n,i)=>n.children?.forEach(c=>nodes[i].add(nodes[c])))
  return lookup
}

const down=V(0,-1,0)
function legRig(parts,parent,paw,fore,d){
  const tag=(fore?'Fore':'Hind')+(d<0?'L':'R')
  const a=parts[tag],b=parts['Shin'+tag],pad=parts['Paw'+tag]
  // Solve against the same plant points as the other animals. Separating
  // the pivots prevents stretching one shin when a thigh is shortened.
  parent.add(a,b)
  paw.add(pad)
  pad.position.set(0,0,0)
  const delta=V(),middle=V(),side=V()
  function place(m,u,v){
    delta.subVectors(v,u)
    m.position.copy(u)
    m.scale.y=Math.max(.001,delta.length()/.2885)
    m.quaternion.setFromUnitVectors(down,delta.normalize())
  }
  return {low:b,pose(start,end,length){
    delta.subVectors(end,start)
    const bend=Math.sqrt(Math.max(.0001,length*length-.25*delta.lengthSq()))
    side.set(0,delta.z,-delta.y).normalize()
    middle.lerpVectors(start,end,.5).addScaledVector(side,fore?-bend:bend)
    place(a,start,middle);place(b,middle,end)
  }}
}

function dressDog(parts,body,root,head,fold){
  const {Head,Barrel,Tail,Ruff,Jaw,Smile}=parts
  const eyes=[parts.EyeL,parts.EyeR],ears=[parts.EarL,parts.EarR],lids=[parts.LidL,parts.LidR]
  head.add(Head);Head.position.setScalar(0)
  body.add(Barrel);Barrel.position.setScalar(0);Barrel.rotation.x=-pi/2
  root.add(Tail,Ruff)
  const turns=eyes.map(eye=>eye.rotation.y)
  const nose=group(head,0,.029,.478)
  const tongue=group(head,0,-.15,.349),tip=group(tongue)
  const cap=disk(tip,0,0,0,.042,.028,'#fe8984')
  cap.scale.z=.755
  const strip=bentStrip(fold,tongue,'#fe8984',9,u=>.054-.012*u)
  const face={nose,tongue,tip,jaw:Jaw,pose(t,o,g){
    const {phase,sleep,look,lick=0,pant=0,bark=0}=o
    const y=Math.max(0,1-sleep)
    const open=Math.min(1,Math.max(1.12*pant,lick,.82*bark,o.joy*.46,o.level*.92))*y
    Smile.visible=open<.125
    Jaw.visible=!Smile.visible
    Jaw.scale.y=.59+open*.53
    Jaw.rotation.x=open*.23
    tongue.visible=lick+pant>.005&&sleep<.6
    if(tongue.visible){
      const u=Math.min(1,pant+lick)
      tongue.scale.setScalar(Math.max(.02,u))
      tip.position.set(0,.186*lick-(.124+.016*sin(9.347*t))*pant,.174+.049*lick)
      strip(V(),V(0,-.022,.109),V(0,-.057+.074*lick,.161+.067*lick),tip.position)
    }
    const blink=Math.max(sleep,o.shut,o.sneeze||0,1-Math.abs((t+phase)%4.19-.42)/.103)
    eyes.forEach((eye,i)=>{
      const sign=i?1:-1
      const grin=o.joy>.72&&o.sad<.1&&sleep<.1
      lids[i].visible=blink>.71||grin
      lids[i].scale.y=grin||o.sneeze>.4?1:-1
      eye.visible=!lids[i].visible
      eye.scale.y=Math.max(.12,1-.89*blink-.27*o.sad+.107*o.surprise)
      eye.rotation.y=turns[i]+.061*look
      const pitch=.055*sin(4.21*t+phase)+.075*g.q*sign+.1*bark
      ears[i].rotation.set(.09*sleep+.13*g.q+.048*sin(5.71*t+phase),-.12*sign*g.q,sign*(pitch+.38*o.fly-.115*o.sad))
    })
  }}
  return {face,neck:Ruff,leg:(p,f,d)=>legRig(parts,root,p,f,d),tail(base,w,o){
    Tail.position.copy(base);Tail.position.z+=.023
    Tail.rotation.set(.024+.09*cos(w*pi)+.1*o.fly-.76*o.sad-.98*o.sleep,
      -w*(.255+.51*(o.wag||0)),.229*w)
  }}
}

export async function fit(H,id,mode='bob'){
  const file=id==='red_hood'?'riding-hood':id==='kkultteok'?id:'company/'+id
  const buffer=await fetchModel(file)
  async function version(stock){
    const parts=puppet(H,file,buffer,stock)
    let suit
    if(id==='kkultteok'){
      if(stock)stock.puppy(parts)
      suit={dog:(...args)=>dressDog(parts,...args)}
    }else if(id==='red_hood'){
      const {Clasp,WingL,WingR}=parts
      suit={mantle(coat){coat.add(Clasp);return [WingL,WingR]}}
    }else{
      const {company}=await import('./company-cut1.js')
      suit=await company(id,()=>parts,stock)
    }
    if(stock)suit.paper=true
    return suit
  }
  // Both sides use the same export. Give them independent poses and prints.
  if(mode==='workshop')return [null,await version()]
  if(mode==='bob')return version()
  const paper=await import('./card-cut1.js')
  if(mode==='pair')return [await version(),await version(paper)]
  return version(paper)
}
