import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales23'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales23'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales23'
import {folds} from '../tide.js?v=tales23'


import {cut} from '../paper.js?v=tales23'
import {paperKit} from '../../../cast/paper.js'
const scarlet='#ee2a29',apple='#d72029',milk='#fff6dc',brown='#8e532a',wheat='#e1a555',dark='#643620',green='#638c39'
export const petalInk=[scarlet,'#ffd333','#389de2']
export function snack(s,i,key='snack'){
  return s.use(key+' '+i,g=>{
    const fold=folds(s.H,.67)
    if(!i){
      fold(g,0,0,0,'#c37329',[[-.11,.073,.059],[-.084,.171,.117],[-.037,.197,.128],[.043,.17,.111],[.113,.086,.071],[.124,.05,.044]])
      disk(g,0,-.002,.078,.178,.109,'#e59539',(o,a,r,l)=>{
        o('#f3b453',-.006,.017,.163,.081)
        for(let j=-1;j<=1;j++){
          const x=.099*j,y=.014*j*j
          o('#ba5e25',x,.029-y,.023,.073,-.474)
          o('#ffe4a1',x+.009,.029-y,.019,.068,-.501)
        }
        for(let n=-3;n<=4;n++)o('#ffe5ae',n*.034,-.048-.013*cos(3*n),.006,.008)
      })
    }else if(i===1){
      fold(g,0,0,0,milk,[[-.189,.092],[-.166,.104],[.047,.102],[.126,.059],[.181,.06]])
      const lid=fold(g,0,0,0,apple,[[.161,.076],[.201,.076]])
      disk(g,-.048,-.027,.098,.017,.084,'#fffbe9')
      return {lid}
    }else{
      fold(g,0,0,0,apple,[[-.129,.072],[-.108,.098],[-.022,.14],[.069,.13],[.114,.086]])
      patch(g,0,-.001,.081,soft([[.002,.082],[-.054,.13],[-.136,.099],[-.152,.017],[-.087,-.141],[-.022,-.13],[.084,-.141],[.148,-.011],[.126,.108],[.057,.126]],1),apple,o=>{
        o('#ed3136',-.073,.019,.05,.084,-.103)
        o('#ffad89',-.089,.06,.018,.029,-.357)
      })
      trim(g,.007,.146,.086,.027,.118,brown,-.279)
      patch(g,.009,.128,.122,leaf(.091,.127),green,(o,a,r,l)=>l('#abbd51',.007,[0,.003],[0,.103])).rotation.z=-1.182
    }
  })
}
export function lobes(n,w,r){
  // The outside arcs of n overlapping circular petals.
  return Array.from({length:n*14},(_,j)=>{
    const a=2*pi*j/(14*n)
    const u=((j%14)-7)*2*pi/(14*n)
    const d=w*cos(u)+Math.sqrt(r*r-(w*sin(u))**2)
    return [d*sin(a-pi/n),d*cos(a-pi/n)]
  })
}
export function bloom(g,x,y,z,i,h=.541){
  const flower=group(g,x,y,z)
  patch(flower,0,0,0,soft([[-.014,0],[.01,0],[.023,h*.55],[.014,h],[-.013,h],[-.003,h*.547]],1),green)
  for(const d of sides)patch(flower,0,h*(.334-.066*d),.017,leaf(.124,h*.349),d>0?green:'#91b33e',(o,a,r,l)=>{
    l('#a7c34c',.007,[0,0],[.002,h*.303])
  }).rotation.z=.937*d
  const face=group(flower,0,h,.033)
  patch(face,0,0,0,lobes(5,.092,.068),petalInk[i],(o,a,r,l)=>{
    for(let n=0;n<5;n++){
      const a=n*2*pi/5
      o('#fff5da35',.099*cos(a),.099*sin(a),.036,.021,a)
    }
  },0,221)
  disk(face,0,0,.024,.065,.061,i===1?'#83492a':'#ffb629',o=>o('#fff6c3',-.019,.017,.012))
  face.rotation.x=-.251
  return flower
}
const base=[
  [-.134,-.284,.022],[.026,-.246,-.061],[.153,-.251,.021]
]
export function stowed(g,i){
  return g.localToWorld(V(...base[i]))
}
function willow(H,b){
  const k=paperKit(H,{T:.023,ppu:259})
  k.tube('interleaved willow',[[-.581,.232,.153,.074],[-.327,.311,.217,.091],[-.286,.318,.221,.087]],{parent:b,tint:brown,inside:dark,capBottom:true,paint(P,S){
    S.fill(P,brown)
    S.print(P,(c,f)=>{
      if(f.kind!=='side')return
      if(f.i){
        c.fillStyle='#dfa356';c.fillRect(-.398,.008,.796,.02)
        c.fillStyle='#c4813b';c.fillRect(-.398,.026,.796,.006)
        return
      }
      const n=Math.max(2,Math.round(2*f.h1/.068))
      for(let j=0;j<6;j++){
        const w=2*(f.h0+(f.h1-f.h0)*(j+.5)/6)/n
        const h=f.L/6
        for(let i=-1;i<=n;i++){
          const x=(i-n*.5+(j%2)*.5)*w
          c.fillStyle=(i+j)%2?wheat:'#bf7435'
          c.fillRect(x+.002,j*h+.004,w-.003,h-.006)
          c.fillStyle='#fbd686';c.fillRect(x+.002,j*h+.004,w-.006,.005)
        }
      }
    })
  }})
  const handle=group(b)
  handle.name='twisted handle'
  // An open U returns into both folded side walls, with a grip at y=0.
  const arch=Array.from({length:36},(_,j)=>[.314*cos(j*pi/35),.361*sin(j*pi/35)-.34])
  for(let j=35;j>=0;j--)arch.push([.267*cos(j*pi/35),.316*sin(j*pi/35)-.34])
  cut(handle,arch,brown,(o,a,r,l)=>{
    for(let j=0;j<26;j++){
      const u=j*pi/25
      o(wheat,.292*cos(u),.338*sin(u)-.34,.019,.04,u-.44)
    }
  },0,0,.015,{thickness:.062,edgeWidth:.005})
  patch(b,0,-.308,.217,soft([[-.251,.019],[-.152,-.039],[-.104,-.005],[-.051,-.092],[.036,-.218],[.138,-.083],[.253,-.031],[.216,.031],[-.008,.015]],1),milk,(o,a,r)=>{
    for(let j=-4;j<5;j++){
      r('#da2829b8',j*.063,-.226,.032,.288)
      r('#e5383999',-.305,j*.062,.61,.032)
    }
  }).rotation.x=.232
  const bouquet=group(b,.19,-.29,-.094)
  for(const i of [2,1,0])bloom(bouquet,-.021,-.039,-.051*i,i,.5+.071*(i%2)).rotation.z=-.473*(i-.4)
  return {handle,bouquet}
}
export function hamper(s,p,k=1,tilt=0,yaw=0,flowers=0,loaded=true){
  const g=s.use('willow basket',b=>willow(s.H,b))
  inFrame(g,...p.toArray(),k,tilt,yaw)
  const {bouquet}=g.userData.parts
  bouquet.visible=flowers>.002
  bouquet.rotation.x=(1-flowers)*1.476
  if(loaded)for(let i=0;i<3;i++){
    const thing=snack(s,i),q=stowed(g,i)
    inFrame(thing,...q.toArray(),k*.831,tilt+[.212,.056,-.128][i],yaw)
  }
  return g
}
export function carry(s,o,side=-1,flowers=0,sway=1){
  const d=o.walk.d/(o.size*(o.scale||1)),k=o.size*(o.scale||1)
  const amp=Math.min(1,o.walk.d*4,Math.max(0,(o.walk.total-o.walk.d)*4))
  const v=sin(pi*d/.314)*amp*sway
  const dip=o.tuck||0
  arm(o,side,.517+.052*dip,.866+.174*dip+.042*v,.243+.124*v-.389*dip,1,'hold')
  s.after(()=>{
    const p=wrist(o,side)
    const rhythm=.044*sin(3.75*s.now)+.287*v
    const g=hamper(s,p,k*.976,-rhythm*(.25+.75*sin(o.yaw)),.359*o.yaw,flowers)
    g.rotation.x=.36*rhythm
    for(let i=0;i<3;i++)snack(s,i).position.copy(stowed(g,i))
  })
}

