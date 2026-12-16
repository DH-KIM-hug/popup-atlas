// Heights and radii measured from the resident.glb head rings in 나의 작은 지구.
// The cheeks flare below the equator. Keep the table in model units so changes
// to the cut size do not alter the shape of the chin. Y is measured from .8694.
import {T,group,cut,rect,pi,tau,sin,cos,mix} from '../paper.js?v=tales29'
const resident=[
  [-.12833,0,0],[-.12205,.04419,.03843],[-.10382,.08287,.07299],
  [-.07543,.11285,.10138],[-.03966,.13086,.12054],[0,.1355,.12833],
  [.03966,.12887,.12205],[.07543,.10962,.10382],[.10382,.07965,.07543],
  [.12205,.04187,.03966],[.12833,0,0]
]
// The pig has rings about its snout axis. Use the equatorial section of
// animals/pig.glb and carry the additional depth into the separate nose fold.
const pig=[.18489,.1782,.162]
const clamp=x=>Math.max(0,Math.min(1,x))
const radius=(row,j)=>row[j]/[.12833,.1355,.12833][j]
function section(t,isPig){
  if(isPig)return [sin(pi*(t-.5)),cos(pi*(t-.5)),cos(pi*(t-.5))]
  const u=10*t,i=Math.min(9,Math.floor(u)),a=u-i
  return [0,1,2].map(j=>{
    const p=radius(resident[i],j),q=radius(resident[i+1],j)
    const m=(q-radius(resident[Math.max(0,i-1)],j))*.5
    const n=(radius(resident[Math.min(10,i+2)],j)-p)*.5
    return mix(p,q,a*a*(3-2*a))+a*(1-a)*(m*(1-a)-n*a)
  })
}

// Wrap a single fibrous print around a die. The back has its own ink, so
// neither the pupils nor the mouth can be seen through a turned head.
export function surface(card,point,cols,rows,back=false){
  const geometry=new T.BufferGeometry(),positions=[],uv=[],front=[],reverse=[]
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const a=(i/cols-.5)*tau,[x,y,z,u=x,v=y]=point(a,j/rows)
    positions.push(x,y,z);uv.push(u,v)
    if(j===rows||i===cols)continue
    const indices=back&&(i<cols/4||i>=cols*3/4)?reverse:front
    const f=j*(cols+1)+i,k=f+cols+1
    indices.push(f,f+1,k,k,f+1,k+1)
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(front.concat(reverse))
  geometry.addGroup(0,front.length,0)
  if(reverse.length)geometry.addGroup(front.length,reverse.length,2)
  geometry.computeVertexNormals()
  // Average the normal on both sides of the centre-back seam.
  const n=geometry.attributes.normal,v=new T.Vector3(),w=new T.Vector3()
  for(let j=0;j<=rows;j++){
    const a=(cols+1)*j,b=a+cols
    v.fromBufferAttribute(n,a).add(w.fromBufferAttribute(n,b)).normalize()
    for(const k of [a,b])n.setXYZ(k,v.x,v.y,v.z)
  }
  card.geometry.dispose();card.geometry=geometry
  return card
}

export function ovalInk(g,c,x,y,w,h=w,a=0){
  g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fillStyle=c;g.fill()
}
export function stroke(g,c,w,x,y,cx,cy,ex,ey){
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,ex,ey)
  g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke()
}
export function facePrint(head,tint,isPig=false){
  const w=isPig?.469:.414,h=isPig?w*pig[1]/pig[0]*.935:.366
  const depth=isPig?w*pig[2]/pig[0]*.879:.327
  const card=cut(head,rect(2*w+.045,2*h+.045,0,-h-.0225),tint,null,0,0,0,
    {edgeWidth:0,back:p=>p.fill(tint),pxPerUnit:364})
  card.name='pressed portrait'
  const rings=Array.from({length:31},(_,i)=>section(i/30,isPig))
  surface(card,(a,t)=>{
    const [y,x,z]=rings[Math.round(t*30)]
    return [w*x*sin(a),h*y,depth*z*cos(a)]
  },48,30,true)
  // Preserve the original unprinted paper. Ink is only refreshed when
  // an expression changes. Both eyes keep real sight-line pins in 3D.
  const map=card.material[0].map,c=map.image,g=c.getContext('2d')
  const paper=document.createElement('canvas')
  paper.width=c.width;paper.height=c.height
  paper.getContext('2d').drawImage(c,0,0)
  const eyes=[-1,1].map(()=>group(head))
  const quant=(f,n=6)=>Math.round(f*n)/n
  let last=''
  const animate=(t,o,blink,speaking)=>{
    const sad=quant(clamp(o.sad||0)),joy=quant(clamp(o.joy||0))
    const surprise=quant(clamp(o.surprise||0)),angry=quant(clamp(o.angry||0))
    const look=quant(Math.min(1,Math.max(-1,o.look||0)),10)
    const closed=quant(clamp(blink)),lips=speaking?quant(.6+.4*(o.level||0)):0
    const tears=sad>.49&&!isPig?quant((t+.04)%1,24):-1
    const key=[sad,joy,surprise,angry,look,closed,lips,tears,o.wink,o.frown].join('/')
    if(key===last)return
    last=key
    g.save();g.resetTransform();g.drawImage(paper,0,0)
    g.setTransform(c.width*map.repeat.x,0,0,-c.height*map.repeat.y,c.width*map.offset.x,c.height*(1-map.offset.y))
    const cocoa=isPig?'#552b27':'#382626',ey=isPig?.052:-.08
    const dx=isPig?.201:.148
    for(const [i,s] of [-1,1].entries()){
      const x=s*dx+look*.022,y=ey+.014*surprise
      const cheekX=s*(isPig?.283:.245),cheekY=isPig?-.058:-.156
      ovalInk(g,isPig?'#d94c5177':'#f27e637e',cheekX,cheekY,isPig?.081:.068,isPig?.074:.06)
      for(let j=-1;j<=1;j++)stroke(g,'#ffecbe66',.007,cheekX+j*.021-.004,cheekY-.009,cheekX+j*.021,cheekY,cheekX+j*.021+.004,cheekY+.008)
      eyes[i].position.set(x,y,depth*Math.sqrt(Math.max(0,1-(x/w)**2-(y/h)**2)))
      const happy=joy>.7&&!sad
      if(closed>.82||happy||o.wink===s){
        const bend=happy?.054:-.036
        stroke(g,cocoa,.017,x-.041,y-bend*.24,x,y+bend,x+.041,y-bend*.24)
      }else{
        const ry=(isPig?.046:.041)*(1-.89*closed)*(1+.21*surprise-.21*angry)
        ovalInk(g,cocoa,x,y,isPig?.041:.035,ry)
        ovalInk(g,'#76412e',x,y-ry*.56,.019,.235*ry)
        ovalInk(g,'#fff5d9',x-.012,y+.36*ry,.0088,ry*.188)
      }
      if(!isPig||angry+surprise+sad>.12){
        const lift=y+.087+.04*surprise-.013*angry
        stroke(g,'#663727',.012,x-s*.04,lift+.03*(sad-angry),x,lift+.023,x+s*.046,lift-.019*sad+.021*angry)
      }
      if(tears>=0){
        const f=(tears+.5*i)%1
        const ty=y-.042-.186*f*f
        ovalInk(g,'#68bde4',x+s*.015,ty,.023,.034)
        ovalInk(g,'#f4f5dd',x+s*.015-.007,ty+.01,.007)
      }
    }
    if(!isPig){
      ovalInk(g,'#bd7047',0,-.126,.021,.017)
      ovalInk(g,'#ffdfab',-.004,-.119,.01,.006)
    }
    const y=isPig?-.201:-.196
    if(surprise>.59||lips&&joy<.45){
      ovalInk(g,'#652835',0,y,.044+.009*surprise,.031+.03*Math.max(lips,surprise))
      ovalInk(g,'#f38572',0,y-.023,.029,.012)
    }else if(joy>.46){
      const a=isPig?.093:.082
      g.fillStyle='#6d2834'
      g.beginPath();g.moveTo(-a,y+.033);g.quadraticCurveTo(0,y+.007,a,y+.033)
      g.bezierCurveTo(a*.89,y-.084-lips*.019,-a*.85,y-.084-lips*.019,-a,y+.033)
      g.fill();g.clip();ovalInk(g,'#f57b70',.003,y-.052,.072,.038)
    }else{
      const bend=sad>.34||o.frown?-.048:.053
      stroke(g,cocoa,.021,-.058,y+bend*.35,0,y-bend,.058,y+bend*.35)
    }
    g.restore();map.needsUpdate=true
  }
  return {eyes,animate}
}
