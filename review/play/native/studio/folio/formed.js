// A single printed sheet, pressed over a rounded die. The unmarked
// return folds in behind the ears. UV coordinates stay in paper units.
import {T,cut} from './paper.js?v=tales28'
export function formed(parent,outline,tint,paint,depth=.25,back=tint){
  const pts=outline.slice()
  if(T.ShapeUtils.isClockWise(pts.map(([x,y])=>new T.Vector2(x,y))))pts.reverse()
  const sheet=cut(parent,pts,tint,paint,0,0,0,{edgeWidth:.002,pxPerUnit:364,back:P=>P.fill(back)})
  const geo=new T.BufferGeometry(),pos=[0,0,depth],uv=[0,0],tri=[],n=pts.length
  const rings=[[.39,.983],[.64,.943],[.803,.858],[.918,.693],[.984,.43],[1,.101],[.977,-.269],[.867,-.543],[.669,-.723],[.4,-.812]]
  for(const [j,[r,z]] of rings.entries()){
    const a=1+j*n
    for(const [i,[x,y]] of pts.entries()){
      pos.push(r*x,r*y,z*depth)
      const v=Math.min(.942,r)
      uv.push(v*x,v*y)
      const b=a+i,c=a+(i+1)%n
      if(!j)tri.push(0,b,c)
      else tri.push(b-n,b,c,c,c-n,b-n)
    }
  }
  const center=pos.length/3
  pos.push(0,0,-.851*depth);uv.push(0,0)
  for(let i=0;i<n;i++)tri.push(center,center-n+(i+1)%n,center-n+i)
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(tri)
  const seam=3*n*13
  geo.addGroup(0,seam,0)
  geo.addGroup(seam,tri.length-seam,2)
  geo.computeVertexNormals()
  sheet.geometry.dispose()
  sheet.geometry=geo
  sheet.name='formed paper head'
  return sheet
}
