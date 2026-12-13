import * as T from 'three'
export { T }
export const pi=Math.PI, tau=2*pi, sin=Math.sin, cos=Math.cos, V=(...a)=>new T.Vector3(...a)
export const mix=(a,b,u)=>a+(b-a)*u
export function ease(t,a,b){const v=Math.min(1,Math.max(0,(t-a)/(b-a)));return v*v*(3-2*v)}
export function seed(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
export function put(p,obj,x=0,y=0,z=0){p.add(obj);obj.position.set(x,y,z);return obj}
export const group=(p,...a)=>put(p,new T.Group(),...a)
const materials=new Map()
function paint(c){
  if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c,side:T.DoubleSide}))
  return materials.get(c)
}
const sphere=new T.SphereGeometry(1,24,16), pebble=new T.SphereGeometry(1,10,7)
const block=new T.BoxGeometry(), rod=new T.CylinderGeometry(1,1,1,12)
function mesh(p,g,c,x,y,z,w=1,h=w,d=w){
  const m=put(p,new T.Mesh(g,paint(c)),x,y,z)
  m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;return m
}
export const ball=(p,c,...a)=>mesh(p,sphere,c,...a)
export const dot=(p,c,...a)=>mesh(p,pebble,c,...a)
export const box=(p,c,...a)=>mesh(p,block,c,...a)
export const cyl=(p,c,...a)=>mesh(p,rod,c,...a)
const axis=V(0,1,0)
export function link(m,a,b){
  const v=V(...b).sub(V(...a))
  m.position.set(...a).addScaledVector(v,.5)
  m.scale.y=Math.max(.0001,v.length())
  m.quaternion.setFromUnitVectors(axis,v.normalize());return m
}
export const stick=(p,c,r,a,b)=>link(cyl(p,c,0,0,0,r,1,r),a,b)
export function line(p,c,r,pts,closed=false){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a)),closed),Math.max(10,pts.length*4),r,8,closed),c,0,0,0)
}
// Horizontal sections are [height, width radius, depth radius, centre depth].
export function lathe(p,c,rows,fold=0){
  const geo=new T.BufferGeometry(),pos=[],idx=[],n=48
  rows.forEach(([y,w,d=w,z=0],j)=>{
    for(let i=0;i<n;i++){
      const a=tau*i/n, k=1+fold*cos(12*a)
      pos.push(w*sin(a)*k,y,z+d*cos(a)*k)
      const l=j*n+i,r=j*n+(i+1)%n
      if(j)idx.push(l-n,r-n,l,l,r-n,r)
    }
  })
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
  return mesh(p,geo,c,0,0,0)
}
// A rigid set can share one draw per primitive even when individual leaves have different dyes.
export function batch(root){
  root.updateWorldMatrix(true,true)
  const inv=root.matrixWorld.clone().invert(),buckets=new Map()
  root.traverse(m=>{
    if(!m.isMesh||m.isInstancedMesh||![pebble,block,rod,sphere].includes(m.geometry))return
    if(!buckets.has(m.geometry))buckets.set(m.geometry,[])
    buckets.get(m.geometry).push(m)
  })
  for(const [g,list] of buckets){
    if(list.length<3)continue
    const all=new T.InstancedMesh(g,paint(0xffffff),list.length)
    list.forEach((m,i)=>{
      all.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld))
      all.setColorAt(i,m.material.color);m.removeFromParent()
    })
    all.castShadow=all.receiveShadow=true;root.add(all)
  }
  return root
}
let shadowMat
export function shade(p,x,z,w,d){
  if(!shadowMat){
    const can=document.createElement('canvas');can.width=can.height=128
    const ctx=can.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#39101c85');g.addColorStop(.55,'#43182a48');g.addColorStop(1,'#40152500')
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
    shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(can),transparent:true,depthWrite:false})
  }
  const m=put(p,new T.Mesh(new T.PlaneGeometry(2*w,2*d),shadowMat),x,.009,z)
  m.rotation.x=-pi/2;return m
}
export const cream=0xffedc8, red=0xcd1922, dark=0x381c22, gold=0xffb432, leaf=0x417244
export function flower(p,x,y,z,h,c){
  const f=group(p,x,y,z)
  stick(f,leaf,.012,[0,0,0],[0,h,0])
  for(let s of [-1,1])dot(f,leaf,.045*s,h*.48,.01,.028,.085,.025).rotation.z=-s*.85
  const head=group(f,0,h,0);head.rotation.x=-.45
  for(let i=0;i<6;i++)dot(head,c,.056*sin(i*pi/3),.056*cos(i*pi/3),0,.035,.057,.023).rotation.z=-i*pi/3
  dot(head,gold,0,0,.019,.044,.044,.024)
  return f
}
export function food(p,i){
  const o=group(p)
  if(!i){
    ball(o,0xd47b2b,0,0,0,.16,.093,.093)
    for(let x of [-.08,0,.08])ball(o,0xffce80,x,.072,.023,.017,.024,.06).rotation.y=.32
  }else if(i===1){
    lathe(o,cream,[[0,0],[0,.071],[.18,.071],[.22,.043],[.28,.043]])
    cyl(o,0x64aaa1,0,.28,0,.052,.038,.052)
  }else{
    ball(o,red,0,0,0,.096,.097,.096)
    stick(o,dark,.012,[0,.07,0],[.02,.145,0])
    ball(o,leaf,-.038,.112,0,.066,.026,.03).rotation.z=-.36
  }
  return o
}
