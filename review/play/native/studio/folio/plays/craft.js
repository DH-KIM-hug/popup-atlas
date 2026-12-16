import {T,V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales27'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales27'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales27'

// Sheet components reusable at any angle. Keep lines anchored to the
// endpoints of the handles so paper never stretches between moving wrists.
export function cord(s,key,a,b,width=.036,c=wood,twist=0){
  const g=s.use('line '+key,g=>{
    board(g,0,0,0,width,1,c,twist?(o,m,r,l)=>{
      for(let j=0;j<twist;j++)l(shade(c,.54),.016,[-width/2,j/twist],[width/2,(j+.7)/twist])
    }:null)
  })
  g.scale.set(1,1,1)
  axis(g,a,b)
  return g
}
export function steam(s,key,p,w=1,height=.714,period=1.827,c=ivory,n=3){
  if(!w)return
  const g=s.use('steam '+key,g=>{
    for(let j=0;j<n;j++)patch(g,0,0,0,soft([[-.086,-.014],[.063,.127],[-.131,.294],[-.081,.382],[.011,.414],[-.013,.296],[.155,.156],[.117,.048],[.004,-.036]],2),c)
  })
  g.position.copy(p)
  g.children.forEach((m,j)=>{
    const u=(s.now/period+j/n)%1
    m.position.set(j*.171-.085*(n-1)+.107*sin(6*u+j),u*height,.012*j)
    m.rotation.z=.256*sin(6*u+j);m.scale.setScalar(arc(u)*w)
  })
}
export function flame(s,key,p,w=1,blow=0){
  const g=s.use('fire '+key,g=>{
    const tongue=soft([[-.041,0],[-.131,.134],[.018,.416],[.044,.528],[.112,.229],[.159,.147],[.105,.016]],2)
    for(let j=0;j<3;j++)patch(g,0,0,.021*j,tongue,['#f27026','#ffd030','#fff6a8'][j])
  })
  inFrame(g,...p.toArray(),w,.096*sin(s.now*6)+.131*cos(s.now*13)+blow)
  g.children.forEach((m,i)=>m.scale.set(1-.297*i,(1+.107*sin(11*s.now+1.51*i))*(1-.296*i),1))
  return g
}
export function cloud(g,c=ivory){
  patch(g,0,0,0,soft([[-1,.133],[-.926,.463],[-.717,.592],[-.573,.491],[-.488,.868],[-.232,.984],[.071,.961],[.202,.722],[.372,.806],[.66,.695],[.686,.48],[.896,.494],[1.024,.271],[.951,.011],[.467,-.023],[-.774,0]],2),c,(o,a,r,l)=>{
    l(shade(c,.89),.037,[-.921,.132],[-.639,.067],[.538,.072],[.816,.119])
  })
}
export function stoneware(g,c='#805042',h=.924,w=.528,lid=true){
  const pot=group(g)
  pot.scale.set(w,h,w)
  disk(pot,0,.863,-.029,.751,.136,shade(c,.31))
  patch(pot,0,0,0,soft([[-.692,.878],[.692,.878],[1.046,.593],[.974,.212],[.65,0],[-.65,0],[-.981,.208],[-1.046,.612]],2),c,(o,a,r,l)=>{
    for(const j of [.12,.179,.608,.674])l(shade(c,.52),.028,[-1,j+.075],[-.692,j+.027],[0,j],[.692,j+.027],[1,j+.075])
    for(let j=-4;j<=4;j++)l(shade(c,1.31),.021,[.196*j,.126],[.243*j,.462],[.213*j,.718])
    o(shade(c,1.47),-.599,.525,.127,.062,.285)
  })
  trim(pot,0,.852,.022,1.521,.112,shade(c,.67))
  if(lid){
    disk(pot,0,.936,.056,.89,.101,shade(c,.89))
    trim(pot,0,1.023,.074,.516,.114,shade(c,.71))
  }
  return pot
}
export function stars(s,key,p,u,n=3,c=gold,r=.672){
  if(u<=0||u>=1)return
  const g=s.use('stars '+key,g=>{
    for(let j=0;j<n;j++)patch(g,0,0,0,petal(5,0,0,.127,.138,.249),c)
  })
  g.position.copy(p)
  g.children.forEach((m,i)=>{
    const a=2*pi*(u*1.946+i/n)
    m.position.set(r*cos(a),.123*sin(a)+.086*cos(a*2),.311*sin(a))
    m.rotation.z=4*pi*u-i
    m.scale.setScalar(Math.min(1,arc(u)*4))
  })
}
export function holdTogether(s,a,b,w=1){
  if(w<=0)return
  const sign=b.x>=a.x?1:-1
  // Hands recede with the pair, including when they walk away into a
  // miniature landscape. Measure the join in the same space as the feet.
  const k=((a.scale??1)+(b.scale??1))*.5
  const p=V((a.x+b.x)*.5,(a.y+b.y)*.5+(.812*(a.size+b.size)*.5+.052*sin(4.411*s.now))*k,(a.z+b.z)*.5+.241*k)
  grasp(a,sign,p,w);grasp(b,-sign,p,w)
}
export function halo(s,key,p,u,col=gold,n=8,r=.742){
  if(u<=0||u>=1)return
  const g=s.use('rays '+key,g=>{
    for(let i=0;i<n;i++)patch(g,0,0,0,[[-.028,0],[.046,.009],[.08,.255],[-.092,.29]],col)
  })
  g.position.copy(p)
  g.children.forEach((m,i)=>{
    const a=i*pi*2/n
    m.position.set(-sin(a)*r*(u+.328),cos(a)*r*(u+.328),0)
    m.rotation.z=a
    m.scale.setScalar(arc(u))
  })
}

export function weather(s,type,w=1,cover=null,wind=0,density=68){
  if(w<=0)return
  const leaf=type==='maple',rain=type==='rain',petal=type==='cherry'
  const c=rain?'#aed3f2':leaf?'#de6a21':petal?'#f8b8bf':'#fffbf3'
  const g=s.use('falling '+type+density,g=>{
    const parts=[]
    for(let j=0;j<density;j++){
      if(j>3){g.add(parts[j%4].clone());continue}
      const m=rain?trim(g,0,0,0,.021,.286,c):leaf?patch(g,0,0,0,soft([[-.044,.037],[-.151,.078],[-.109,.014],[-.16,-.057],[-.038,-.076],[0,-.172],[.037,-.083],[.153,-.046],[.094,.018],[.151,.122],[.053,.092],[0,.211]],1),[c,red,gold,inks.oat][j]):disk(g,0,0,0,petal?.073:.048,petal?.049:.047,j?c:ivory)
      parts.push(m)
    }
  })
  g.children.forEach((m,i)=>{
    const time=s.now*(rain?1.18:leaf?.181:.226)*(1+.05*(i%5))
    const a=(i*.378731+time)%1
    const h=5.864+(i%5)*.083
    const x=((i*7.15+Math.floor(time)*5.916)%13)-6.463+(rain?0:.332*cos(a*7.175+i))+wind*a
    const y=(1-a)*h-.061
    const z=-1.683+3.712*((i*.2768)%1)
    m.position.set(x,y,z)
    m.rotation.z=rain?.175*wind:.427*i+time*7.51
    m.scale.setScalar((.609+i%3*.184)*w)
    m.visible=!(cover&&cover(x,y,z))&&y>floor
  })
}
export function flutter(s,key,x,y,z,scale=1,color=gold){
  const g=s.use('butterfly '+key,g=>{
    trim(g,0,0,.025,.036,.273,ink)
    for(const d of sides){
      const wing=group(g)
      disk(wing,d*.151,.11,0,.174,.212,color,o=>o(ivory,.064*d,.073,.062))
      disk(wing,d*.119,-.094,0,.146,.142,shade(color,.81),o=>o(rose,.049*d,-.033,.038))
    }
  })
  inFrame(g,x,y,z,scale,.196*sin(4.34*s.now))
  for(const i of [1,2])g.children[i].rotation.y=(2*i-3)*(.688+.708*sin(15.163*s.now))
}
export function music(s,key,p,w=1,n=5,color=gold){
  if(w<=0)return
  const g=s.use('notes '+key,g=>{
    for(let j=0;j<n;j++){
      const k=group(g)
      disk(k,0,0,0,.106,.061,j%2?color:ivory).rotation.z=.411
      trim(k,.083,.145,0,.036,.294,j%2?color:ivory)
      trim(k,.141,.258,0,.152,.043,j%2?color:ivory,-.39)
    }
  })
  g.position.copy(p)
  g.children.forEach((m,j)=>{
    const a=(j/n+.394*s.now)%1
    m.position.set((j%2?1:-1)*(.451+1.524*a+.192*cos(6.591*a+j)),1.624*a,-.023*j)
    m.rotation.z=.39*sin(a*7.136+j*1.319)
    m.scale.setScalar(w*arc(a))
  })
}

// A lamp going out or a light washing over the whole folding stage.
// This is local to the play, so a seek cannot change the next scene's light.
export function dim(s,w,c='#0b132a'){
  if(w<=0)return
  const g=s.use('gel '+c,p=>{
    const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,transparent:true}))
    m.renderOrder=1001
    m.frustumCulled=false
    p.add(m)
  })
  const camera=s.H.camera
  g.position.copy(camera.position).add(camera.getWorldDirection(V()))
  g.quaternion.copy(camera.quaternion)
  g.children[0].material.opacity=clamp(w)
}
