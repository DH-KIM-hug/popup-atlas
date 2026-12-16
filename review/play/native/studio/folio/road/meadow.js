// A single print with one stream, three clearings and a road continuing
// past the brick cottage. All props use the same plates as the folio.
import {T,V,group,seed,pi,cos,sin} from '../paper.js?v=tales29'
import {stock,batch,oval} from '../cardstock.js?v=tales29'
import {ribbon} from '../valley.js?v=tales29'
import {paperPlants} from '../gardens.js?v=tales29'
import {home,shop,bridgeX,waterZ,across,bend,woods} from './map.js?v=trail1'

export function countryside(H){
  const root=group(H.scene),mat=stock(H)
  root.name='Meadow • one road'
  const rnd=seed(1776),pick=a=>a[Math.floor(rnd()*a.length)]
  const page=batch(root,mat,'Creases, grass and millpond')
  const plants=paperPlants(root,'Orchards and coppices',mat)
  const put=(k,x,z,h,a=.06,w)=>plants.add(k,x,.039,z,h,a,.96+rnd()*.072,w)
  const grove=['t0','t4','t5','t6','t9','t13','t22','t24']
  const spruce=['f0','f1','f2','f3','f6']
  const hedge=['b1','b2','b5','b6','b9','b11','b13','b18','b19','b25']
  const bloom=['m11','m12','m13','m14','d0','d1','d4','d18','d28','m15']
  const grass=['m8','m9','m10','d10','d11','d13']
  function clump(x,z,r=.8,tall=false,wet=false){
    for(let j=0;j<9;j++){
      const a=j*2.4,b=r*(.36+.68*rnd()),X=x+b*cos(a),Z=z+b*.63*sin(a)
      const k=wet?['s0','s1','s2','s3','s4','s6','s20']:j<3&&tall?hedge:rnd()>.54?grass:bloom
      put(pick(k),X,Z,r*(.26+rnd()*.399+(j<3&&tall?.568:0)),rnd()*.931-.477)
    }
  }
  function copse(x,z,h,pine=false){
    for(let i=0;i<3;i++){
      const X=x+(1-i)*h*.456,Z=z+.51*i
      put(pick(pine?spruce:grove),X,Z,h*(.69+.32*rnd()),-.345+.644*rnd())
      put(pick(hedge),X-.39,Z+.48,.73+rnd()*.644)
    }
    clump(x+.32,z+1.44,1,true)
  }
  page.plane(0,.019,0,0,-pi/2)
  page.box(-72,-81,0,144,142,'#92a166',.219)
  for(let i=0;i<620;i++){
    const x=rnd()*68-32,z=rnd()*68-38,r=rnd()*.192+.043
    page.sheet(oval(x,z,r,r*.47,7),.001,pick(['#9da767','#83975f','#879960','#98a56b']))
  }
  // Short facets on both banks, then a procession of torn reed beds.
  const stream=[[-64,12],[-32,14],[-17,11.5],[-6,13.91],[bridgeX,waterZ],[13,17.15],[24,14],[52,21]]
  ribbon(page,stream,3.22,.028,'#708850','#687047')
  ribbon(page,stream,2.661,.036,'#628875','#e3ca8c')
  ribbon(page,stream,2.373,.042,'#428583','#69b4a8')
  ribbon(page,stream,1.676,.045,'#307673','#498e83')
  const flows=new T.CatmullRomCurve3(stream.map(([x,z])=>V(x,0,z)))
  page.plane(0,.05,0,0,-pi/2)
  for(let j=0;j<480;j++){
    const {x,z}=flows.getPointAt(rnd())
    if(Math.abs(x-bridgeX)<1.61)continue
    const y=-z+.921*(rnd()*2-1)
    page.line(x,y,x+.17+rnd()*.548,y-.061,0,.013+rnd()*.019,pick(['#90c2ad','#5f9e99','#9ec2a2']))
    if(j%5===0)clump(x,z+(j%2?1.44:-1.51),.449+.35*rnd(),false,true)
  }
  const road=(nodes,w,depth=.049)=>ribbon(page,nodes,w,depth,'#dcb987','#bf8d5d')
  road([[-21,41],[-20,35],[-19.57,30.96],[-19.713,26.69],[-15.55,23.43],[-12.54,21.83],[-5.38,21.12],across[0],across[1]],1.66)
  road([across[3],...across.slice(4),[8.23,11.15],[12.17,11.37],[19.45,10.02],[25.6,7.46]],1.617)
  road([[8.453,11.53],[7.973,9.83],...bend.slice(2),[-1.72,1.578],[-7.824,2.181],[-10.77,1.12],[-18.05,-2.64]],1.667,.053)
  road([[-4.87,1.878],[-.808,2.43],...woods.slice(2)],1.69,.061)
  // Wooden footbridge spans exactly the break between the two ribbons.
  for(let i=0;i<18;i++){
    const z=13.358+i*.277
    page.plane(bridgeX+.043*(z-waterZ),.072,z,-.05,-pi/2)
    page.box(-1.031,-.134,0,2.067,.266,pick(['#c4935d','#c99a68','#d6a772','#daa873']),.052)
    for(const d of [-1,1]){
      page.dot(d*.864,0,.004,.027,'#85603f')
      page.line(d*.16,.041,d*.613,.063,.004,.012,'#a8774c')
    }
  }
  for(const d of [-1,1]){
    for(const z of [13.39,14.98,16.57,18.16]){
      page.plane(bridgeX+d*1.084+.043*(z-waterZ),.024,z)
      page.box(-.073,0,0,.146,.382,'#955c36',.123)
      page.box(-.087,.304,.004,.174,.068,'#d3a265',.156)
    }
  }
  // Deep trees, printed in staggered rows, catch the light through gaps.
  for(let i=0;i<4;i++){
    for(let j=-15;j<=15;j++){
      const x=j*3.28+rnd()*2.39,z=-48+i*6.56+3.18*rnd()
      put(pick(i%2?grove:spruce),x,z,5.2+8.65*rnd(),rnd()*.5-.25)
    }
  }
  for(const side of [-1,1])for(let j=0;j<17;j++){
    copse(side*(side===1?23:31)+rnd()*3.24,32-3.36*j,3.38+rnd()*3.8,j%3===0)
  }
  for(const [x,z,h,f] of [
    [-10,-12,6],[-6,-13.7,4,1],[-1.3,-9,5],[2,-11.4,4.68,1],[2.4,-14,4.54],[18,-8,5,1],
    [18.41,-7.93,4.83,1],[6.5,-19,6.8],[14,-16,5.4],[2.6,-25,4.03,1],[17,-21,4.13],
    [-8.7,-3.76,4.17],[-10,3,3.72],[15.54,4.69,4.68,1],[15.61,6.811,3.94,1],
    [-10.16,7.38,3.3],[-13.15,10.25,3.96],[-16.8,8.83,4.64,1],[-21,17,4.3],
    [-25.2,27.75,5.28],[-4.14,26.48,1.57],[-7.35,16.91,2.246]
  ])copse(x,z,h,f)
  for(const [x,z,h,key] of [[-6.7,-7.14,3.5,'h1'],[18.3,-4,3.39,'h4'],[-12,1.96,3.14,'h8'],
    [-21.9,7.63,3.7,'h0'],[17,6.7,2.7,'h13'],[-1.1,-15.3,3.91,'h5'],[16.74,-23,3.7,'h2']]){
    put(key,x,z,h,.26);clump(x-1.7,z+.36,.78,true)
  }
  // An orchard, the little market, a field of wheat and the sawyer's birches.
  put('h20',home[0]+2.54,home[1]-2.68,4.31,-.144)
  put('v0',home[0]-3.19,home[1]-1.6,1.13,.24)
  for(const [x,z] of [[-14.1,28.57],[-23.44,29],[-24.46,32.25],[-12.23,28.97],[-20.9,25.59],
    [-20.41,21.14],[-7.18,19.72],[-16.51,19.83],[14.94,10.1],[13.97,8.36],[-7.29,5.78],[-3.3,6.43],
    [-4.1,10.9],[-7.38,.45],[12.78,-1.49],[14.81,-2.79],[-6.15,20.19],[5.2,19.41],[14.41,12.22]]){
    clump(x,z,.821+rnd()*.424,true)
  }
  for(let i=0;i<42;i++){
    const x=-10.2+5.76*rnd(),z=15.14+rnd()*2.611
    put(pick(['m0','m1','m8','m9','m28']),x,z,.663+.766*rnd(),rnd()-.42)
  }
  for(const [x,z] of [[-6.32,11.4],[-5.3,11.87],[-4.62,11.24],[14.17,7],[15.52,8.42],[-6.42,-2.6],[-5.2,-7.47]]){
    put(pick(['t4','t0','t24','t16']),x,z,2.424+1.867*rnd(),.132)
    clump(x,z+.56,1.024,true)
  }
  for(let i=0;i<19;i++){
    const [x,z]=woods[3+i%5]
    clump(x+(i%2?1:-1)*(3.31+rnd()*2.16),z+1.163*rnd(),.77,true)
  }
  const [mx,mz]=shop
  page.plane(mx,0,mz-1.78)
  for(const d of [-1,1]){
    page.box(3.44*d-.057,0,0,.143,3.1,'#915235',.134)
    page.box(3.44*d-.087,2.48,.076,.177,.241,'#da9d5a',.188)
  }
  page.box(-3.67,2.56,0,7.34,.153,'#9a5d38',.215)
  for(let j=0;j<19;j++){
    const x=-3.82+j*.404,c=j%2?'#fae9ad':'#b94233'
    page.plane(mx+x,2.76,mz-1.41,0,-1.258)
    page.box(0,0,0,.411,1.633,c,.038)
    page.plane(mx+x,2.76,mz-1.41)
    page.sheet([[0,0],[.411,0],[.411,-.18],[.331,-.267],[.192,-.295],[.053,-.241],[0,-.16]],0,c,.043)
    page.line(.025,-.13,.39,-.13,.012,.022,'#e9ac52')
  }
  for(const [i,key] of ['p1','p5','p8'].entries())put(key,mx-2+i*2,mz-1.48,.827,.018)
  page.bind();plants.mount()
  return root
}
