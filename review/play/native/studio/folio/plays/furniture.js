// The kitchen and the living room share physical objects across entrances.
// The little chair is taken apart along the four joints in gl_chair_small_*.
import {paperKit} from '../../../cast/paper.js'
import {V,group,patch,disk,trim,board,block,soft,oval,petal,sides,inks,ink,wood,ivory,red,gold,sky,rose,fern,pi,sin,cos,mix,ease} from '../paper.js?v=tales12b'
import {go,floor,arc,clamp,inFrame,wrist,mouth,axis} from '../stage.js?v=tales12b'
const caramel='#c88748',walnut='#74412a',oak='#e49f48'
export function table(s,width=5.41){
  const g=s.use('breakfast '+width,g=>{
    const x=width/2-.295
    for(const d of sides){
      for(const j of sides)block(g,x*d,0,.435*j,.167,.502,.161,walnut)
      block(g,x*d,.071,0,.094,.113,.916,caramel)
    }
    block(g,0,.303,0,width-.278,.137,.838,'#a85c32')
    block(g,0,.424,0,width,.121,1.242,caramel,(o,a,r,l)=>{
      for(let j=0;j<28;j++)l('#97461d',.013,[-width*.5+j*.304,.037],[-width*.5+.16+j*.304,.052])
    })
    const linen=(o,a,r,l)=>{
      for(let i=0;i<=29;i++)r('#ee777380',i*.213-width/2,0,.112,1.3)
      for(let i=0;i<=6;i++)r('#f3786a90',-width/2,i*.213,width,.107)
    }
    board(g,0,.562,.618,width-.284,1.214,'#ffe7b7',linen).rotation.x=-pi/2
    board(g,0,.349,.65,width-.293,.227,'#ffe7b7',linen)
  })
  return inFrame(g,0,floor,.733)
}
export function bowl(s,i,x,size,fill,steam,blow=0,ice=0){
  const {H,now:t}=s
  const g=s.use('porridge '+i,g=>{
    const K=paperKit(H,{T:.017,ppu:192})
    function edge(name,tint,rows,bottom=false){
      return K.tube(name,rows.map(([y,r])=>[y,r,r,.729*r]),{parent:g,tint,capBottom:bottom})
    }
    edge('china',ivory,[[0,.179],[.044,.185],[.097,.267],[.198,.353],[.329,.416],[.351,.421]],true)
    edge('rim',[red,'#3986b4','#90a346','#f39747'][i],[[.251,.393],[.317,.425]])
    const meal=group(g)
    const top=disk(meal,0,0,0,.393,.389,'#ecc27e',(o,a,r,l)=>{
      for(let j=0;j<30;j++)o('#fff0bf',sin(2.4*j)*Math.sqrt(j)*.066,cos(2.4*j)*Math.sqrt(j)*.066,.039,.017,j*.68)
    })
    top.rotation.x=-pi/2
    const cubes=group(meal)
    for(let j=0;j<3;j++)block(cubes,(j-1)*.141,.024,.027*sin(j*4),.156,.149,.158,sky,(o,a,r,l)=>{
      l(ivory,.029,[-.044,.079],[-.044,.118],[0,.118])
    }).rotation.set(0,.313*j,.124*(1-j))
    const steamers=[]
    for(let j=-1;j<=1;j++){
      const trail=Array.from({length:17},(_,i)=>[.056*sin(i*.423),i*.046])
      const path=[...trail.map(([x,y],i)=>[x-.041*sin(i*pi/16),y]),...trail.reverse().map(([x,y],i)=>[x+.039*sin(i*pi/16),y])]
      steamers.push(patch(g,.19*j,.392,0,soft(path,1),'#fff3d8'))
    }
    return {meal,cubes,steamers}
  })
  inFrame(g,x,.662,.568,size)
  const {meal,cubes,steamers}=g.userData.parts
  meal.visible=fill>.029
  meal.scale.setScalar(.43+.569*fill)
  meal.position.y=.031+.307*fill
  cubes.visible=ice>.057;cubes.scale.setScalar(ice)
  for(const [i,m] of steamers.entries()){
    const w=(t*.588+i*.311)%1
    m.visible=steam>.01&&w>.03&&w<.974
    m.position.y=.339+.266*w
    m.position.x=.078+.107*(i-1)+.049*sin(t*4+i)+.171*w*blow
    m.rotation.set(0,.243*cos(3*t+i),.154*sin(2.61*t+i)-.981*blow)
    m.scale.set(steam*(.659+.279*sin(pi*w)),steam*(.268+.326*sin(pi*w)),1)
  }
  return V(x,.662+size*(.047+.308*fill),.529)
}
// A spoon follows a moving grip. A serving stays on the spoon from the
// instant it leaves the surface until the bowl of the spoon reaches the lips.
export function spoon(s,o,i,food,u,side=1,cold=false){
  const grip=wrist(o,side),lip=mouth(o),lift=ease(u,.251,.619)*(1-ease(u,.785,1))
  const p=food.clone().lerp(lip,lift)
  p.y+=.098*arc(lift)
  p.z+=.079*arc(lift)
  const stem=s.use('spoon handle '+i,g=>trim(g,0,.5,0,.045,1,'#906040'))
  const scoop=s.use('spoon '+i,g=>{
    disk(g,0,0,0,.142,.062,walnut)
    const oats=disk(g,0,.049,.017,.114,.057,'#ffe591')
    const cube=block(g,0,.029,0,.115,.108,.091,sky)
    return {oats,cube}
  })
  axis(stem,grip.clone().lerp(p,-.204),p)
  inFrame(scoop,...p.toArray())
  const {oats,cube}=scoop.userData.parts
  oats.visible=!cold&&u>.18&&u<.647
  cube.visible=cold&&u>.18&&u<.647
}
export function legChair(g,i){
  const color=[walnut,caramel,oak][i]
  const feet=sides.map(d=>{
    const m=group(g,d*.386,0,0)
    for(const z of [-.262,.269])block(m,0,0,z,.091,.562,.109,color)
    block(m,0,.237,0,.079,.096,.593,color)
    return m
  })
  const seat=group(g,0,.525,0)
  block(seat,0,0,0,1.049,.122,.813,color,(o,a,r,l)=>{
    for(const d of sides)o(walnut,d*.4,.061,.027)
  })
  const back=group(g,0,.633,-.354)
  for(const s of sides){
    block(back,.399*s,0,0,.102,.886,.096,color)
    if(i<2)disk(back,.401*s,.896,.014,.068,.068,color)
  }
  if(i===0){
    for(const y of [.252,.518,.788])patch(back,0,y,0,soft([[-.411,-.058],[-.391,.053],[0,.123],[.391,.061],[.403,-.052],[0,.012]],1),walnut)
  }else{
    if(i===1)for(let j=-2;j<3;j++)trim(back,j*.126,.327,0,.055,.615,caramel,-j*.068)
    patch(back,0,.767,.051,soft([[-.527,.169],[.526,.169],[.537,-.156],[-.534,-.156]]),color,(o,a)=>{
      for(const s of sides)o(walnut,s*.391,0,.031)
    })
  }
  const cushion=group(g,0,.653,.024)
  if(i===1){
    block(cushion,0,0,0,1.034,.235,.753,'#e96b2c',(o,a,r,l)=>{
      for(let j=0;j<4;j++)o(gold,j*.261-.393,.132,.027)
      l('#b6461c',.019,[-.524,.062],[.524,.062])
    })
    for(const s of sides)for(const j of sides)disk(cushion,.206*s,.263,.184*j,.059,.06,gold).rotation.x=-pi/2
  }
  return {feet,seat,back,cushion}
}
export const chairs=[-1.966,0,1.826],sizes=[1.457,1.118,.831]
export function chair(s,i,x=chairs[i],broken=0,squash=0,z=-.283){
  const g=s.use('chair '+i,g=>legChair(g,i))
  const scale=sizes[i]
  inFrame(g,x,floor,z,scale)
  const {feet,seat,back,cushion}=g.userData.parts
  const v=broken
  feet.forEach((m,j)=>{
    const d=sides[j]
    m.rotation.z=d*v*1.545
    m.position.set(d*(.389+v*1.042),v*.061,d*.173*v)
  })
  back.rotation.x=-1.504*v
  back.rotation.y=.251*v
  back.position.set(.719*v,.631-.543*v,-.364-.157*v)
  seat.position.set(.036*v,.525-.493*v,.26*v)
  seat.rotation.set(0,-v*.293,-.147*sin(pi*v))
  cushion.scale.y=1-.843*squash
  return floor+scale*(.659+(i===1?.235*cushion.scale.y:0)-.491*v)
}
export function bed(s,i,x,cover,lift=0,sink=0){
  const widths=[2.576,2.34,2.114],w=widths[i],y=[.763,.696,.597][i],z=-.093
  const dye=['#78834e','#ed7926','#f4ae28'][i],c=[walnut,caramel,oak][i]
  const g=s.use('bed '+i,g=>{
    for(const d of sides)for(const side of sides){
      const h=y+(d===-1?.515:.252)
      block(g,d*(w/2-.073),0,side*.4,.121,h,.133,c)
      disk(g,d*(w/2-.073),h,side*.401,.083,.083,c)
    }
    for(const d of sides){
      const h=d===-1?.342:.164
      block(g,d*(w/2-.073),y-.035,0,.114,h,.792,c)
    }
    block(g,0,y-.346,0,w-.158,.168,.894,c)
    const mattress=block(g,0,y-.214,0,w-.198,.207,.924,'#ffeacd')
    const pillow=block(g,-w*.5+.392,y+.023,0,.512,.124,.773,ivory)
    const quilt=group(g)
    const reach=w*.566
    patch(quilt,0,0,0,soft([[-reach/2,-.216],[reach/2,-.214],[reach/2,.217],[-reach/2,.217]],1),dye,(o,a,r)=>{
      if(i===1)for(let j=0;j<5;j++)o(gold,j*.26-.522,0,.079)
      if(i===2)for(const d of sides)r('#ce4326',-reach/2,.083*d-.032,reach,.064)
    })
    block(quilt,0,.132,-.433,reach,.062,.913,dye)
    const corner=group(quilt,-reach/2,.071,0)
    trim(corner,.088,0,.031,.176,.444,i===2?'#e78722':dye)
    return {quilt,pillow,mattress,corner}
  })
  inFrame(g,x,floor,z)
  const {quilt,pillow,mattress,corner}=g.userData.parts
  mattress.scale.y=1-.823*sink;pillow.position.y=y+.021-.164*sink
  quilt.position.set(.153*w-.098*cover,y-.169+.459*cover-.163*sink,.497)
  quilt.scale.y=.937+1.121*cover
  corner.rotation.z=1.248*lift
  quilt.rotation.z=-.217*lift
  quilt.position.y+=lift*.233
  return floor+y-.164*sink
}
