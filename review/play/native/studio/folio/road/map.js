// All ground marks live in the frame of view 3 in the original book.
// Five paper units per mark fits the new thresholds and the height of a pig.
import {T,V,mix,ease,sin,cos} from '../paper.js?v=tales29'
import {floor,clamp} from '../stage.js?v=tales29'
import {places,escape} from './stations.js?v=trail1'
export const units=5
export function point([x,z]){
  return [1.526+units*(x-places.b_lot[0]),-1.297+units*(z-places.b_lot[1])]
}
export const marks=Object.fromEntries(Object.entries(places).map(([k,v])=>[k,point(v)]))
export const S=marks.s_lot,W=marks.w_lot,B=marks.b_lot
export const home=[-18.2,30.5],shop=[-11.94,21.25]
export const lots=[S,W,B]
export const offset=(p,x=0,z=0)=>[p[0]+x,p[1]+z]
export const lerp=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]
export const delta=(p,q)=>[p[0]-q[0],p[1]-q[1]]
export function origin(page){
  return page<3?[home,shop][page-1]:delta(page<8?lots[(page-3)%3]:B,B)
}
// The river and the boardwalk share a crossing point. No dry path
// continues underneath the bridge.
export const bridgeX=1.67,waterZ=15.77
export const across=[[1.53,20.76],[1.76,18.16],[bridgeX,waterZ],[1.61,13.9],[2.02,12.03],[3.62,10.9],[5.78,10.64]]
export const bend=[[9.68,11.11],[9.27,9.99],[7.52,9.12],[5.96,7.68],[4.94,5.26],[4.29,3.28],[2.83,1.54],[.49,.78]]
export const woods=[marks.wolf_land,...escape.map(point)]
export const trail=points=>{
  const spline=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)))
  const length=spline.getLength()
  return {
    length,
    at(d,lane=0){
      const u=clamp(d/length)
      const p=spline.getPointAt(u),dir=spline.getTangentAt(u)
      const yaw=Math.atan2(dir.x,dir.z)
      return [p.x+dir.z*lane,p.z-dir.x*lane,yaw]
    }
  }
}
// Integrate the trapezoid of speed instead of easing distance over
// the whole run. In particular the feet keep a cadence across chapters.
export function stride(u,r=.1){
  u=clamp(u)
  return (u<r?u*u/(2*r):u>1-r?1-r-(1-u)**2/(2*r):u-r*.5)/(1-r)
}
const turn=(a,b,u)=>a+Math.atan2(sin(b-a),cos(b-a))*u
export function travel(o,origin,path,u,start,end,lane=0){
  const d=path.length*stride(u)
  const [x,z,yaw]=path.at(d,lane)
  o.x=x-origin[0];o.z=z-origin[1];o.y=floor
  o.walk={d,dir:yaw,total:path.length}
  o.yaw=turn(turn(start,yaw,ease(u,0,.104)),end,ease(u,.88,1))
  o.look=sin(o.yaw)
}

export function cueSheet(tl){
  const at=(chapter,n,portion=0,shift=0)=>{
    const row=tl.scenes[chapter-1].lines[n-1]
    return mix(row.t0,row.t1,portion)+shift
  }
  const edge=ch=>tl.scenes[ch-1].tIn
  const start=at(6,6,0,-.26),finish=at(7,1,0,-.03)
  const runs=[
    {start,finish,path:trail([offset(S,-.253,1.859),[.08,21.08],...across,offset(W,-3.92,1.614)]),to:1.4},
    ...[0,1].map(i=>({
      start:at(7,6,0,-.345-i*.41),finish:at(8,1,.927-i*.116),
      path:trail([offset(W,-.641+1.383*i,1.859+.147*i),
        [8.115+1.18*i,11.68-.396*i],[7.29+1.51*i,10.32-.77*i],
        ...bend.slice(2,5).map(([x,z])=>[x+1.041*i,z-.413*i]),
        [3.78+i*1.29,2.78-.784*i],[.734+i*1.41,1.849-i*.94],[-1.396+i*1.65,1.51-i*.801],
        [-2.158+i*1.147,.641-.174*i]]),to:.787
    }))
  ]
  const pigs=[0,1,2].map(i=>{
    const depart=at(1,6,0,2.535-.182*i),reach=at(2,1,.864-i*.057)
    const lane=i-1
    const path=trail([offset(home,.726-i*1.286,.596+.293*(i===1)),[-20.356-lane*1.044,28.12],
      [-19.784-lane*1.122,25.81],[-16.504+lane*.048,23.45-lane*.942],offset(shop,-1.982+i*1.984,.374)])
    return {depart,reach,path}
  })
  const deliveries=[0,1,2].map(i=>{
    const from=offset(shop,-1.982+i*1.984,.374)
    const route=i===0?[[-10.36,23.606],[-7.23,23.213],[-4.402,21.839]]:
      [[-7.33,21.294+1.051*(i-1)],[-2.63,22.001+.314*(i-1)],...across.slice(0,i===1?7:5)]
    if(i===2)route.push([3.4,9.852],[3.15,7.921],[2.16,4.881],[.54,2.646])
    const to=offset(lots[i],-2.145,1.36)
    return {start:at(2,2,.97-i*.095),finish:at(3+i,1,.931),path:trail([from,...route,to])}
  })
  return {at,edge,pigs,runs,deliveries}
}
