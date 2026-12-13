// Scarlet in the hazel wood • paper spec
// References: 톡톡 그림동화 red hood walk, joy, mama, wolf whisper/run/granny,
// granny home, hunter walk, trail, kitchen v2, room v3, cottage v2. Shape and ink only.
// Coral, buckwheat, amber and damson sit over olive card. No felt or pale sticker border.
// Removable bonnet, face, fringe, braids, cape, collar, skirt, hand and shoe cuts.
// Wolf in profile on two leg planes. Slotted trees, die-cut meadow, tiny birds and insects.
// Hinged cottage with a punched opening, layered interior, cupboard, quilt, tea, hamper.
// Warm paper light, moss shadow, long lens, tight focus for dialogue, high wide for travel.
// A repeated 3-petal tulip joins the two houses. Cut cards .02-.035,
// eight-sided skirt, .027 overlapping arm cuts, five hand silhouettes.
// Warm 48 degree key, amber contacts, deeper green receding silhouettes.
// Review test card, deployment at 0.6s, portrait, gait, forest, disguise and last tableau.
import {paperSheet,normalMap} from 'papercraft/lib/paperkit-2d.js'
import * as T from 'three'
import {createHarness} from 'papercraft/templates/popup-3d/harness.js'
import {makeCard,crossCard,hinge,boxFold,setPrintScale} from 'papercraft/lib/paperkit-3d.js'
export {T,hinge,boxFold}
export const pi=Math.PI,tau=pi*2,sin=Math.sin,cos=Math.cos,V=(...a)=>new T.Vector3(...a)
export const red='#d72e26',ruby='#9c2324',cream='#ffebc2',gold='#f2b437',dark='#40202a',wood='#8b4526',leaf='#497445',ink='#5f3026',rose='#e27a62',blue='#487f84'
export const mix=(a,b,u)=>a+(b-a)*u
export function ease(t,a,b){const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
export function seed(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
export function put(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
export const group=(p,...a)=>put(p,new T.Group(),...a)
export const oval=(x,y,w,h,n=36)=>Array.from({length:n},(_,i)=>[x+w*cos(i*tau/n),y+h*sin(i*tau/n)])
export const rect=(w,h,x=0,y=0)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]]
export function soft(pts,n=2){
  for(let j=0;j<n;j++)pts=pts.flatMap(([x,y],i)=>{
    const [a,b]=pts[(i+1)%pts.length]
    return [.21,.79].map(u=>[mix(x,a,u),mix(y,b,u)])
  })
  return pts
}
export function petal(n,x,y,w,h,amp=.12){
  return Array.from({length:12*n},(_,i)=>{
    const a=i*tau/(12*n),f=1-amp*(1-cos(n*a))
    return [x+w*f*cos(a),y+h*f*sin(a)]
  })
}
export function paint(base,draw,depth=.19){
  return P=>{
    P.fill(base)
    if(!draw)return
    // Fine marks are ink on this sheet. Reserve relief for cutouts
    // instead of allocating a second full print for every stitch or dot.
    const layer=(c,path,k=depth)=>{
      if(typeof path!=='function')return P.layer(path,c,{depth:k,rim:.16,shadow:.86,lip:.86})
      P.draw(g=>{g.fillStyle=c;path(g)})
    }
    const o=(c,x,y,w,h=w,a=0)=>layer(c,g=>{g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fill()})
    const r=(c,x,y,w,h)=>layer(c,g=>g.fillRect(x,y,w,h))
    const l=(c,w,...points)=>P.draw(g=>{
      g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c
      g.beginPath();for(const v of points)g.lineTo(...v);g.stroke()
    })
    draw(o,layer,r,l,P)
  }
}
let paper,serial=23
export function opt(base,draw,options={}){
  return {paper,paint:paint(base,draw),seed:serial++,edgeWidth:.008,thickness:.032,contact:null,pxPerUnit:292,back:'mirror',tone:.012,...options}
}
export function cut(p,pts,base,draw,x=0,y=0,z=0,options={}){
  return put(p,makeCard(pts,opt(base,draw,options)),x,y,z)
}
export function slotted(pts,base,draw,options={}){
  return crossCard(pts,opt(base,draw,{thickness:.052,pxPerUnit:84,edgeWidth:.026,...options}))
}
// A crease can be sampled at any time, including a seek backwards across a page turn.
export function fold(p,m,x,y,z,yaw=0){
  const h=hinge(m,{at:V(x,y,z),yaw,open:1})
  p.add(h.group)
  return u=>{h.pivot.rotation.x=(u-1)*1.558;m.userData.follow?.(u)}
}
export function rise(age){
  if(age<=0)return 0
  if(age>=1.1)return 1
  return 1-Math.exp(-6.9*age)*(cos(9.4*age)+.734*sin(9.4*age))
}
export function boot(){
  const H=createHarness({
    bounds:{x0:-29,x1:29,z0:-19,z1:19},ground:'#bbca8a',stock:'#f7e6c9',
    heroHeight:2.12,view:{pitch:42,fov:28,dist:9,target:[0,1,0]},
    light:{key:'#ffe9cf',keyIntensity:3.06,fill:'#fff0dd',fillIntensity:.818,ground:'#bb9c79',leak:'#806338',keyDir:[-.89,1.12,.69],softness:.205,maxPenumbra:.78,shadowExtent:7,distance:23,mapSize:2048},
    lens:{focusBand:.47,ramp:.36,maxBlur:15,hazeAmount:.24,hazeStart:2.4,hazeEnd:9.7,haze:"#efda98",greenDesat:.09,saturation:.956,tint:[.987,1.007,1.061],contrast:1.04,sharpen:.14,grain:.001,aoRadius:.392,aoBias:.012,chroma:.14},
    autoOpen:false,roam:true
  })
  paper=H.paper
  const sheet=paperSheet({size:512,color:'#fff5e3',seed:16,fibres:1.58,mottle:.034,grain:.027,tooth:.031,inclusions:.68})
  paper.sheet.getContext('2d').drawImage(sheet,0,0)
  paper.normalMap.image.getContext('2d').drawImage(normalMap(sheet,1.92),0,0)
  for(const tex of [paper.map,paper.normalMap]){tex.repeat.set(.47,.47);tex.needsUpdate=true}
  paper.unitsPerTile=1.47


  setPrintScale(1)
  H.printGround(({g,W,H,ppu,X,Z,washes,torn,rnd})=>{
    washes(['#9eb26d','#a9c280','#d7d38a'])
    const points=[]
    for(let side of [-1,1])for(let j=0;j<=320;j++){
      const x=side*(j/6-26.666)
      points.push([x,.47*sin(x*.52)+.22*sin(x*1.46)+side*(1.172+rnd()*.127)])
    }
    torn(points,'#e1c398','#ffebbf')
    for(let i=0;i<9100;i++){
      const x=W*rnd(),y=H*rnd()
      g.fillStyle=i%2?'#80391f3c':'#fff5b971'
      g.beginPath();g.ellipse(x,y,(.022+rnd()*.052)*ppu,.014*ppu,rnd()*pi,0,tau);g.fill()
    }
  },{ppu:58,seed:377})
  return H
}
export function sample(H){
  const specimen=slotted(soft([[-.21,0],[.21,0],[.14,.77],[1,.71],[1.16,1.66],[.5,2.35],[-.54,2.28],[-1.12,1.25],[-.82,.72],[-.12,.82]]),leaf,(o,a,r,l)=>{
    o('#94a533',0,1.57,.81,.62)
    l(wood,.18,[0,0],[0,1.71]);for(let i=-2;i<=2;i++)o(gold,i*.29,1.6-.11*i*i,.128,.21,i*.3)
  })
  const up=fold(H.scene,specimen,0,0,0,.58)
  H.setCameraController((t,dt,{camera,setFocus})=>{up(rise(t));camera.position.set(.7,3.47,4.89);camera.lookAt(0,1,0);setFocus(0,1,0)})
}
