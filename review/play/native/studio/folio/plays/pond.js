import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'


// Fixed take-off and landing points. Only the airborne part can travel.
// A long chain of small leaps has no horizontal sliding between them.
export function hops(o,p,u,count=1,h=.713,face){
  if(u<=0)return 0
  const j=Math.min(count-1,Math.floor(u*count))
  const moment=clamp(u*count-j),flight=clamp((moment-.18)/.61)
  const a=(j+flight)/count,dir=Math.sign(p.x-o.x)
  o.x=mix(o.x,p.x,a);o.y=mix(o.y,p.y,a);o.z=mix(o.z,p.z,a)
  const turn=dir*.846
  o.yaw=mix(mix(o.yaw,turn,ease(u,0,.216/count)),face??turn,ease(u,1-.31/count,1))
  o.look=Math.sign(o.yaw)
  if(u>=1)return 0
  jump(o,moment,h*(1-.128*(j%2)))
  o.lean+=.23*arc(flight)
  o.roll-=.209*arc(flight)*dir
  return arc(flight)
}
export function lotus(s,key,p,k=1,flower=true,c='#ea8297',dye='#8aac46'){
  const g=s.use('lily '+key,g=>{
    const shape=Array.from({length:31},(_,i)=>[.94*sin(.47+i*.187),-.757*cos(.47+i*.187)])
    const leaf=patch(g,0,0,0,[[0,0],...shape],dye,(o,a,r,l)=>{
      for(let j=0;j<7;j++)l(shade(dye,1.445),.017,[0,0],[.493*sin(.588+j*.867),-.387*cos(.588+j*.867)],[.872*sin(.681+j*.841),-.693*cos(.681+j*.841)])
    })
    leaf.rotation.x=-pi/2
    if(flower){
      const m=group(g,-.252,.012,-.176)
      for(let j=0;j<10;j++){
        const a=group(m)
        a.rotation.y=j*2.421
        const piece=patch(a,0,0,.074,soft([[-.084,0],[-.211,.153],[-.139,.318],[0,.593],[.116,.341],[.18,.197],[.116,.035],[.081,0]],2),j%2?c:shade(c,.814))
        piece.rotation.x=1.239-.096*j
      }
      disk(m,0,.274,0,.138,.134,gold)
    }
  })
  return inFrame(g,...p.toArray(),k)
}
export function ring(s,key,p,u,k=1,c='#cefbff'){
  if(u<=0||u>=1)return
  const g=s.use('water rings '+key,g=>{
    for(let j=0;j<3;j++){
      const a=group(g)
      for(let i=0;i<3;i++){
        const path=[]
        const ang=t=>t*.137+i*2.094+.277*j
        for(let r=0;r<=14;r++)path.push([sin(ang(r)),cos(ang(r))])
        for(let r=14;r>=0;r--)path.push([.958*sin(ang(r)),.958*cos(ang(r))])
        patch(a,0,0,0,path,c).rotation.x=-pi/2
      }
    }
  })
  g.position.copy(p)
  for(const [j,m] of g.children.entries()){
    const t=clamp(u*1.5-j*.249),r=k*(.14+1.12*t)
    m.visible=t>0&&t<1
    m.scale.set(r,1,r*.859)
    m.rotation.y=.629*t+j*1.562
    m.position.y=.018*j
  }
}
export function reed(s,key,p,k,night=false){
  const g=s.use('reeds '+key+(night?' at night':''),g=>{
    const tint=night?'#203652':'#467a38'
    for(let j=-4;j<=4;j++){
      const a=group(g)
      a.rotation.z=j*.174
      const h=1.124+.236*cos(3.15*j)
      patch(a,0,0,.021*j,leaf(.248,h),j%2?shade(tint,1.596):tint)
      if(j%2){
        trim(a,0,.738,-.141,.036,1.473,tint)
        trim(a,0,1.399,-.124,.112,.413,night?'#634860':'#875134')
      }
    }
  })
  return inFrame(g,...p.toArray(),k,.057*sin(s.now*1.886+p.x))
}
export function skimmer(s,p,k=1){
  const g=s.use('blue dragonfly',g=>{
    const wings=[]
    for(const d of sides)for(const j of [0,1]){
      const a=group(g,0,.073-.099*j,0)
      const m=patch(a,0,0,0,leaf(.219,.669-.046*j),j?'#abdadd':'#e8ffff',(o,a,r,l)=>{
        l('#7ab7bd',.013,[0,0],[.018,.211],[0,.517])
        for(let i=1;i<4;i++)l('#89c3cc',.009,[0,i*.108],[.067,i*.108+.048])
      })
      m.rotation.z=d*(1.224+.537*j)
      wings.push({a,d})
    }
    disk(g,0,.157,.039,.123,.114,inks.teal)
    for(const d of sides)disk(g,.064*d,.18,.067,.032,.036,ink)
    trim(g,0,-.077,.056,.116,.312,'#1aa8aa')
    patch(g,0,-.186,.048,leaf(.104,.453),inks.teal).rotation.z=pi
    return {wings}
  })
  inFrame(g,...p.toArray(),k,.471+.218*sin(s.now*5))
  for(const {a,d} of g.userData.parts.wings)a.rotation.y=d*.791*sin(s.now*23.018)
}

