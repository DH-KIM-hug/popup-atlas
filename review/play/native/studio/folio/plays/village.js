import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales12b'


const tile='#514c52',ridge='#313442',plaster='#ffe3b5',stilts='#703a28',stone='#8c7a6e'
function shutters(g,y,x,door){
  const height=door?1.142:.689
  const h=y+(door?height*.5:height*.873)
  trim(g,x,h,.595,.699,height,door?stilts:'#92512d')
  for(const d of sides){
    trim(g,x+.151*d,h,.621,.241,height-.126,plaster)
    for(let j=0;j<4;j++)trim(g,x+.151*d,h+(j-1.5)*height*.187,.644,.252,.026,wood)
    trim(g,x+.155*d,h,.647,.035,height-.105,wood)
    if(door)disk(g,x+.057*d,h-.16,.67,.039,.041,ink)
  }
}
function eave(g,tiled){
  const half=2.071,c=tiled?tile:'#d99741'
  const x=i=>(i-12)*half/12
  const top=i=>.677+.157*(Math.abs(x(i))/half)**5
  const lip=i=>tiled?.218*(Math.abs(x(i))/half)**4:.037*cos(7.971*i)-.053
  const a=group(g)
  for(const d of sides){
    const roof=group(a,0,0,.069)
    roof.rotation.y=d<0?pi:0
    for(let j=0;j<24;j++){
      const side=group(roof,0,0,.898)
      const outline=[[x(j)-.015,lip(j)],[x(j)*.789-.013,top(j)],[x(j+1)*.789+.013,top(j+1)],[x(j+1)+.016,lip(j+1)]]
      const m=patch(side,0,0,0,outline,j%2?c:shade(c,.897),(o,a,r,l)=>{
        if(!tiled)for(let i=0;i<5;i++)l(i%2?'#80411f94':'#ffe69170',.014,[x(j)+.029*i,lip(j)-.01],[x(j)*.781+.024*i,top(j)])
      })
      m.rotation.x=-.847
      m.scale.y=1.422
      const cord=trim(roof,0,0,0,tiled?.057:.022,1,tiled?'#777279':'#d49041')
      axis(cord,V(x(j),lip(j),.911),V(x(j)*.791,top(j),.032))
      cord.position.lerpVectors(V(x(j),lip(j),.911),V(x(j)*.791,top(j),.032),.5)
      if(tiled){
        disk(roof,x(j),lip(j),.941,.059,.056,'#a49990')
        disk(roof,x(j),lip(j),.964,.033,.029,tile)
      }
    }
    if(tiled){
      trim(roof,0,.687,.031,3.433,.109,ridge)
      for(const k of sides)trim(roof,1.687*k,.761,.014,.276,.117,ridge,k*.464)
    }
  }
  return a
}
// Each wall section hinges at its own foundation. Lattice doors are inset
// behind the plane of the posts, under the full depth of the curved eaves.
export function hanok(s,key,p,k=1,tiled=true,rise=1,fall=0,turn=.124){
  const g=s.use('hanok '+key,g=>{
    const columns=[]
    for(let j=0;j<7;j++)block(g,(j-3)*.513,0,0,.498,.282,1.477,j%2?stone:'#b59878')
    block(g,0,.286,.047,3.533,.123,1.418,wood)
    for(const j of [-1,0,1]){
      const h=group(g,j*1.04,.387,0)
      block(h,0,0,0,1.082,1.286,1.073,plaster)
      shutters(h,0,0,j===0)
      for(const d of sides)block(h,d*.485,0,.526,.107,1.333,.143,stilts)
      trim(h,0,1.184,.627,1.093,.107,wood)
      columns.push(h)
    }
    const roof=group(g,0,1.642,-.041)
    block(roof,0,-.126,0,3.596,.147,1.372,stilts)
    eave(roof,tiled)
    return {roof,columns}
  })
  inFrame(g,...p.toArray(),k,0,turn)
  const {roof,columns}=g.userData.parts
  for(const [i,col] of columns.entries()){
    const w=ease(rise,.026+.104*i,.626+.083*i)*(1-ease(fall,.078*i,.649+.11*i))
    col.rotation.x=-(1-w)*pi*.48
    col.rotation.z=(i-1)*.478*fall
  }
  const on=ease(rise,.46,1)
  roof.scale.setScalar(on)
  roof.position.y=.414+1.228*on+.266*arc(on)-1.211*fall
  roof.rotation.z=-.247*fall
  roof.rotation.x=1.162*fall
  g.scale.y*=ease(rise,0,.229)*(1-ease(fall,.714,1))
  g.visible=g.scale.y>.001
  return g
}
export function onggi(s,x,z,k=1){
  const g=s.use('jars at '+x,g=>{
    block(g,0,0,0,1.527,.166,.653,stone)
    for(let j=-1;j<=1;j++)stoneware(group(g,j*.48,.143,0),j===0?'#7a432f':'#6a3722',.708-.174*Math.abs(j),.24)
  })
  inFrame(g,x,floor,z,k)
}
export function blossom(s,key,d,k=1){
  const g=s.use('cherry '+key,g=>{
    patch(g,0,0,0,soft([[0,0],[.583,-.263],[1.436,-.82],[1.774,-.777],[1.509,-.944],[.747,-.577],[.702,-1.079],[.561,-.531],[.061,-.242]],1),'#6f3a31')
    for(let i=0;i<14;i++){
      const a=i*.117,b=-.149-a*.482+.164*cos(i*2.573)
      const f=group(g,a,b,.024*i)
      patch(f,0,0,0,petal(5,0,0,.176,.182,.489),i%3?'#fcaeb8':'#ffd5d0')
      disk(f,0,0,.019,.047,.042,'#db6885')
      for(let j=0;j<5;j++)disk(f,.062*sin(j*1.251),.062*cos(j*1.251),.035,.014,.015,'#ffc245')
    }
  })
  const p=s.sight(d<0?.001:.996,.018,.633)
  inFrame(g,...p.toArray(),k,.019*sin(s.now*1.499)*d)
  g.scale.x*=-d
}
export function grainSack(s,key,p,k){
  const g=s.use('sack '+key,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#c9985c',[[0,.357],[.137,.416],[.602,.361],[.819,.293],[.868,.343]])
    for(let j=0;j<6;j++){
      const a=.126+.109*j
      fold(g,0,0,0,j%2?'#be8855':'#d89f67',[[a,.429-.082*a],[a+.049,.425-.081*a]])
    }
    fold(g,0,0,0,'#955f36',[[.743,.336],[.781,.317]])
    for(let i=0;i<62;i++){
      const r=.31*Math.sqrt(i/62)
      disk(g,r*cos(i*2.397),.983-r*.447,r*sin(i*2.397),.051,.029,ivory).rotation.z=i*1.614
    }
    for(let i=0;i<18;i++)disk(g,.105*sin(i*4),.877-.044*i,.316+.0081*i,.055,.024,ivory).rotation.z=i*.497
  })
  return inFrame(g,...p.toArray(),k)
}
export function riceBowl(s,key,p,k=1,amount=1,hot=false){
  const g=s.use('rice bowl '+key,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#75462e',[[-.024,.091],[.072,.163],[.182,.209]])
    fold(g,0,0,0,'#b87a42',[[.142,.205],[.164,.214]])
    const rice=group(g,0,.157,0)
    for(let i=0;i<26;i++){
      const r=.174*Math.sqrt(i/26)
      disk(rice,r*cos(i*2.391),.103-.417*r,r*sin(i*2.391),.032,.021,'#fff9e3').rotation.z=i*.949
    }
    return {rice}
  })
  g.userData.parts.rice.scale.setScalar(amount)
  inFrame(g,...p.toArray(),k)
  if(hot)steam(s,key,p.clone().add(V(0,k*.231,0)),.52,.484,1.796,ivory,1)
}
export function spoon(g,c='#bb7638',paddle=false){
  trim(g,0,.127,0,paddle?.077:.033,.516,c)
  disk(g,0,.417,.01,paddle?.143:.071,paddle?.227:.098,c,o=>o('#e4b678',0,0,paddle?.106:.053,paddle?.157:.063))
}
export function mat(s,key,p,k=1,color='#d0a665'){
  const m=s.use(key,g=>{
    const cloth=group(g)
    cloth.rotation.x=-pi/2
    patch(cloth,0,0,0,rect(3.512,2.678,0,-1.341),color,(o,a,r,l)=>{
      for(let j=-7;j<=7;j++)l('#823b3733',.016,[-1.742,j*.173],[1.745,j*.173])
      for(const d of sides)r('#a74744',-.055+1.633*d,-1.341,.116,2.682)
    })
  })
  inFrame(m,...p.toArray(),k)
}

