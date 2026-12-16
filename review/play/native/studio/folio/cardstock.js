// Cut, score and join sheets before uploading each paper assembly.
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,V,sin,cos,pi} from './paper.js?v=tales29'
const sides=[-1,1],tau=pi*2
const bark='#805033',umber='#64392a',cream='#ffebbd',ivory='#fff5da',red='#c74935',brass='#efae42',slate='#485664'
const oval=(x,y,w,h=w,n=16)=>Array.from({length:n},(_,i)=>[x+w*cos(i*tau/n),y+h*sin(i*tau/n)])
const quad=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
const roof=(x,y,w,h)=>[[x-w,y],[x,y+h],[x+w,y]]
const arch=(x,y,w,h)=>[[x-w,y],[x+w,y],...Array.from({length:13},(_,i)=>[x+w*cos(i*pi/12),y+h-w+w*sin(i*pi/12)])]
const sunburst=(x,y,r,n=5)=>Array.from({length:n*2},(_,i)=>[x+r*(i%2?.474:1)*sin(i*pi/n),y+r*(i%2?.474:1)*cos(i*pi/n)])
const pigments=new Map()
function color(c){
  if(!pigments.has(c))pigments.set(c,new T.Color(c))
  return pigments.get(c)
}
const tint=(c,k)=>'#'+color(c).clone().multiplyScalar(k).getHexString()
function stock(H){
  const grain=H.paper.map.clone(),normal=H.paper.normalMap.clone()
  for(const m of [grain,normal]){m.repeat.set(.64,.64);m.needsUpdate=true}
  return paperMaterial({map:grain,normalMap:normal,normalScale:.53,vertexColors:true,side:T.DoubleSide})
}
function batch(parent,material,name){
  const positions=[],colors=[],uv=[],indices=[]
  let origin=V(),u=V(1,0,0),v=V(0,1,0),n=V(0,0,1)
  function plane(x,y,z,angle=0,roll=0,scale=1){
    origin.set(x,y,z)
    u.set(cos(angle),0,-sin(angle)).multiplyScalar(scale)
    v.set(sin(angle)*sin(roll),cos(roll),cos(angle)*sin(roll)).multiplyScalar(scale)
    n.crossVectors(u,v).normalize().multiplyScalar(scale)
  }
  function vertex(x,y,z,c,f=1){
    positions.push(origin.x+u.x*x+v.x*y+n.x*z,origin.y+v.y*y+n.y*z,origin.z+u.z*x+v.z*y+n.z*z)
    colors.push(c.r*f,c.g*f,c.b*f)
    uv.push(x*u.length()+origin.x,y*v.length()+origin.z)
  }
  function sheet(pts,z,col,thick=0){
    let st=positions.length/3
    const len=pts.length,c=color(col)
    const tris=len===4?[[0,1,2],[0,2,3]]:len===3?[[0,1,2]]:T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[])
    for(const [x,y] of pts)vertex(x,y,z,c)
    for(const [i,j,k] of tris)indices.push(st+i,st+j,st+k)
    if(!thick)return
    st+=len
    for(let i=0;i<len;i++){
      const [x,y]=pts[i],next=(i+1)%len
      const b=st+i*2,d=st+next*2
      vertex(x,y,z,c,.76);vertex(x,y,z-thick,c,.43)
      indices.push(b,b+1,d,d,b+1,d+1)
    }
    for(const [i,j,k] of tris)indices.push(st+i*2+1,st+k*2+1,st+j*2+1)
  }
  function line(x,y,X,Y,z,width,col){
    const k=width*.5/(Math.hypot(X-x,Y-y)||1),a=(Y-y)*k,b=(x-X)*k
    sheet([[x+a,y+b],[X+a,Y+b],[X-a,Y-b],[x-a,y-b]],z,col)
  }
  const box=(x,y,z,w,h,c,t)=>sheet(quad(x,y,w,h),z,c,t)
  const dot=(x,y,z,r,c,h=r,count=12)=>sheet(oval(x,y,r,h,count),z,c)
  function bind(){
    const geometry=new T.BufferGeometry()
    for(const [id,pts,k] of [['position',positions,3],['color',colors,3],['uv',uv,2]])geometry.setAttribute(id,new T.Float32BufferAttribute(pts,k))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    geometry.computeBoundingSphere()
    const m=new T.Mesh(geometry,material)
    m.name=name
    m.castShadow=m.receiveShadow=true
    parent.add(m)
    return m
  }
  return {plane,sheet,line,box,dot,bind}
}
export {sides,tau,bark,umber,cream,ivory,red,brass,slate,oval,quad,roof,arch,sunburst,tint,stock,batch}
