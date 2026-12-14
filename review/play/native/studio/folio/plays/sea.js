import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'

export function bubbles(s,key,p,w=1,n=13,h=3.4,width=.36){
  if(w<.001)return
  const g=s.use('bubbles '+key,g=>{
    for(let j=0;j<n;j++){
      const m=group(g)
      disk(m,0,0,0,.117,.122,'#d4f9fa')
      disk(m,-.014,.011,.012,.097,.098,'#5db6cd')
      disk(m,.02,.058,.033,.029,.018,ivory).rotation.z=-.315
    }
  })
  g.position.copy(p)
  g.children.forEach((m,j)=>{
    const f=(j/n+(s.now*.218)*(1+(j%3)*.137))%1
    m.position.set(width*(sin(9.511*f+j*.954)+.732*cos(j*2.927)),h*f,.119*cos(7.11*f+j))
    m.scale.setScalar(w*(.372+.171*(j%4))*Math.sqrt(arc(f)))
  })
}
export function shoal(s,key,p,dir=1,size=1,n=5){
  const g=s.use('shoal '+key,g=>{
    for(let j=0;j<n;j++){
      const m=group(g)
      const c=['#5bddcd','#b697ea','#ffcc44','#ed8266'][j%4]
      disk(m,0,0,0,.29,.183,c,(o,a,r,l)=>{
        for(const d of [-1,0,1])l(shade(c,.83),.021,[-.131+d*.058,.169],[-.089+d*.052,0],[-.152+d*.052,-.167])
      })
      patch(m,-.231,0,0,soft([[0,0],[-.209,.16],[-.197,-.025],[-.243,-.179]],1),c)
      disk(m,.136,.039,.029,.063,.063,ivory)
      disk(m,.151,.042,.049,.044,.039,ink)
      disk(m,-.084,-.026,.063,.106,.057,shade(c,.86)).rotation.z=.334
    }
  })
  inFrame(g,...p.toArray(),size)
  g.scale.x*=dir
  g.children.forEach((m,j)=>{
    const a=s.now*5.117+j*1.431
    m.position.set(-.821*j+.156*sin(a),.381*sin(2.252*j)+.093*cos(a),.136*j)
    m.rotation.z=.136*sin(a)
    m.children[1].rotation.y=.625*sin(8.733*s.now+j)
    m.scale.setScalar(1-j%3*.125)
  })
}
export function kelp(s,key,x,y,z,k=1){
  const g=s.use('kelp'+key,p=>{
    for(let j=-2;j<=2;j++){
      const path=[]
      for(const d of sides)for(let i=0;i<=10;i++){
        const a=d===1?10-i:i
        path.push([.163*sin(1.273*a+j)+d*(.109-.001*a*a),a*.234])
      }
      const m=patch(p,.077*j,0,.053*j,soft(path,1),[inks.jade,'#1d7868','#346c51'][Math.abs(j)])
      m.scale.y=1-.095*j*j
    }
  })
  inFrame(g,x,y,z,k)
  g.children.forEach((m,j)=>m.rotation.z=.268*(j-2)+.149*sin(2.384*s.now+.161*j+x))
}
export function surf(s,key,p,k=1,color='#2887a6'){
  const g=s.use('waves'+key,p=>{
    const pts=[]
    for(let j=0;j<=48;j++){
      const t=j/48
      pts.push([3.2*t-1.6,(.29+.061*sin(26*t)+.035*sin(49*t))*Math.pow(arc(t),.586)])
    }
    for(const [i,c] of [ivory,color].entries()){
      const m=patch(p,0,0,i*.026,pts.concat(pts.slice(1,-1).reverse().map(([x,h])=>[x,.591*h-.009])),c)
      m.scale.y=1-i*.16
    }
  })
  inFrame(g,p.x+.068*sin(s.now*1.686),p.y+.029*cos(s.now*3.27),p.z,k)
}
export function splash(s,key,p,u,k=1,c=sky){
  if(u<=0||u>=1)return
  const g=s.use('splashes '+key,g=>{
    for(let i=0;i<18;i++)patch(g,0,0,0,leaf(.174,.475),i%2?ivory:c)
  })
  g.position.copy(p)
  for(const [j,m] of g.children.entries()){
    const f=clamp(1.175*u-.048*(j%4))
    const x=sin(j*2.84+.641)
    m.position.set(k*1.523*f*x,k*arc(f)*(.291+1.073*Math.abs(cos(3.789*j))),.353*cos(2.847*j))
    m.rotation.z=x*(2.673*f-2.335)
    m.scale.setScalar(k*arc(f)*(.737+.302*(j%2)))
  }
}
export function rock(s,key,p,k=1,c='#8d8078'){
  const g=s.use('boulder '+key,g=>{
    const top=group(g)
    patch(top,0,0,0,[[-1.039,.047],[-.987,.424],[-.647,.714],[.671,.714],[1.048,.475],[.944,.066],[.451,0],[-.682,.008]],c,(o,a,r,l)=>{
      l(shade(c,.63),.049,[-1.137,.372],[-.475,.256],[.311,.294],[1.084,.142])
      a(shade(c,.759),[[-1,.02],[-.781,.382],[-.549,.132],[-.124,0]])
      a(shade(c,1.332),[[-.936,.418],[-.702,.717],[.379,.689],[.751,.372],[.115,.412]])
    })
    top.position.z=.392
    block(g,0,0,0,1.687,.594,.742,c)
    disk(g,0,.677,0,.895,.582,shade(c,1.26)).rotation.x=-pi/2
  })
  return inFrame(g,...p.toArray(),k)
}
