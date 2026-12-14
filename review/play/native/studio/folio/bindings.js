// Physical set pieces where the cast touches or enters the scenery.
import {group,block,trim,disk,patch,petal,oval,rect,soft,seed,leaf,pi,sin,cos,wood,ink,ivory,rose,red,navy,gold,fern,pine,inks,shade,has,sides} from './paper.js?v=leaf1'
function tower(p){
  const g=group(p)
  const stone=(o,a,r)=>{
    for(let j=0;j<16;j++)for(let i=-2;i<=2;i++){
      const x=i*.64-.316+(j%2)*.316
      r('#7f604e',x,.31*j,.64,.312)
      r(['#c4a886','#cdb898','#b2997d','#dac4a0'][(j*3+i+5)%4],x+.012,.31*j+.009,.619,.296)
    }
  }
  block(g,0,0,-.801,2.18,4.961,1.6,'#dfc898',stone)
  const arch=soft([[-.708,0],[-.708,1.205],[-.468,1.652],[0,1.809],[.468,1.652],[.708,1.205],[.708,0]],2)
  patch(g,0,2.65,.047,arch,'#542d24')
  block(g,0,2.54,.138,1.682,.149,.543,wood)
  for(const s of sides){
    for(let j=0;j<4;j++)trim(g,.754*s,2.813+j*.324,.075,.223,.304,ivory)
    for(let j=0;j<12;j++)patch(g,s*(.912+.047*sin(3*j)),.209*j,.071,leaf(.253,.29),j%2?fern:pine).rotation.z=s*(j%2?1.02:-.921)
  }
  for(let j=-3;j<=3;j++)trim(g,.759*sin(.421*j),3.748+.747*cos(.421*j),.082,.29,.206,'#e8d5af',-j*.421)
  return g
}
function cottage(p,k){
  const g=group(p),straw=k==='straw',brick=k==='brick'
  const c=brick?'#b84d31':straw?'#dbac5d':'#c29060'
  const laid=(o,a,r,l)=>{
    for(let j=0;j<9;j++){
      const y=.247*j
      l(brick?'#f0c497':'#9c5f35',.019,[-1.6,y],[1.6,y])
      if(brick)for(let i=-3;i<=3;i++){
        const x=i*.585+(j%2)*.289
        l('#f0c497',.015,[x,y],[x,y+.248])
      }
      else for(let i=-3;i<=3;i++)o('#9c602967',i*.489+j*.023,y+.134,.154,.017)
    }
  }
  block(g,0,0,-.711,3.08,2.056,1.42,c,laid)
  if(!straw)block(g,.82,2.054,-.735,.436,1.095,.421,'#957757',laid)
  for(const s of sides)patch(g,s*1.537,2.046,-.71,[[-.725,0],[0,1.043],[.725,0]],c,laid,s*pi/2)
  const roof=straw?'#e9ab41':'#72402d'
  for(const s of sides){
    const flap=patch(g,0,2.002,-.712+s*.982,[[-1.866,0],[1.866,0],[straw?.29:1.69,1.521],[straw?-.29:-1.69,1.521]],roof,(o,a,r,l)=>{
      for(let j=0;j<5;j++)for(let i=-6;i<=6;i++){
        const x=(i+.5*(j%2))*.338,y=j*.306+.149
        if(straw){
          for(let d=-2;d<=2;d++)l(d%2?'#fac663':'#ae6d25',.046,[x+d*.076,y-.146],[x+d*.073,y+.154])
        }else{
          o('#492d21',x,y,.174,.195)
          o(j%2?'#825336':'#75432a',x,y+.036,.173,.187)
        }
      }
    })
    flap.rotation.x=-s*.704
  }
  if(straw)block(g,0,3.125,-.691,.562,.257,.633,wood)
  for(const s of sides)trim(g,s*1.482,1,.039,.154,2.08,wood)
  const door=group(g,-1.069,.077,.066)
  disk(door,.538,.761,.01,.627,.843,'#efca96')
  disk(door,.538,.761,.047,.534,.744,brick?'#365877':wood,(o,a,r)=>{
    for(let j=-3;j<=3;j++)r('#36262580',j*.161,-.76,.016,1.51)
    o(gold,.369,0,.051)
  })
  block(g,-.566,0,.217,1.221,.145,.58,'#b09a7c')
  const x=.719
  disk(g,x,1.054,.056,.453,.476,'#ebc895')
  disk(g,x,1.054,.091,.351,.366,'#5c8894')
  for(const s of [0,1])trim(g,x,1.054,.12,.076,.73,ivory,s*pi/2)
  return g
}
function bed(p,wide){
  const g=group(p)
  const w=wide?6.29:3.683
  block(g,0,.03,.519,w,.706,.466,ivory)
  if(!wide){
    patch(g,0,1.017,-.764,soft([[-1.51,-.542],[-1.481,.671],[-.433,.795],[1.418,.704],[1.47,-.491]]),ivory)
  }
  patch(g,0,.014,.782,rect(w,.942),ivory,(o,a,r)=>{
    const colors=['#c74e4d','#355797','#ebb44d','#81ad90']
    for(let i=0;i<14;i++)for(let j=0;j<3;j++){
      const x=-w/2+i*w/14,y=j*.269
      r(colors[(i+j*3)%4],x,y,w/14+.004,.314)
      if((i+j)%3===0)o(ivory,x+w/28,y+.15,.063)
    }
    r('#f6dec9',-w/2,.87,w,.019)
  })
  
  return g
}
function rack(p){
  const g=group(p)
  block(g,0,0,-.361,2.47,2.324,.173,'#824530')
  for(let i=0;i<4;i++){
    block(g,0,i*.56+.12,0,2.556,.116,.737,'#ae6d40')
    for(let j=-1;j<=1;j++){
      const c=[red,navy,wood,fern][(j+1+i)%4]
      block(g,j*.689,.244+.56*i,.075,.44,.144,.288,c)
      block(g,j*.689+.114,.376+.56*i,.075,.221,.183,.295,c)
      trim(g,j*.689,.262+.56*i,.243,.447,.044,ink)
    }
  }
  return g
}
const garden=/garden|village|yard|spring|meadow|cottage_front|feast_day|finish|grass|giwa|eaves|glade|pond|field|shade|path|trail|hill|dawn|bg_forest|_road|house_front|_rainbow|_mill/
function sprigs(p,art){
  const rand=seed([...art].reduce((h,c)=>Math.imul(31,h)+c.charCodeAt(0),197))
  const g=group(p),autumn=/mj_|kj_|hb_|mg2_|trail|autumn|_dusk|scene_a/.test(art)
  const water=/pond|stream|reeds|reflect|lake|_sea|beach/.test(art)
  const night=/night|dusk|_moon/.test(art)
  const stems=night?['#273252','#28384a']:water?['#456650','#618552']:autumn?['#a84427','#ba772d']:['#4a703c','#718e40']
  const shades=night?['#817da7','#8896b2']:water?['#cc91a0',ivory]:autumn?[gold,inks.rust]:[ivory,rose]
  for(const s of sides)for(let i=0;i<3;i++){
    const a=group(g,s*(2.893+rand()*.89),.069,1.947+rand()*.725)
    a.rotation.y=s*.438
    for(let j=0;j<5;j++){
      const h=(water?.636:.37)+rand()*.57
      patch(a,0,0,j*.047,leaf(.204+rand()*.146,h),stems[j%2],(o,a,r,l)=>l('#fffea24a',.014,[0,.052],[.014,h*.7])).rotation.z=(j-2)*.48+rand()*.15
    }
    if(i===1)continue
    const y=.469+rand()*.406
    trim(a,0,y/2,.098,.026,y,stems[0])
    patch(a,0,y,.198,petal(art.includes('tn_')?11:6,0,0,.15,.166,.195),art.includes('tn_')?gold:shades[i>>1],o=>o(art.includes('tn_')?wood:gold,0,0,.052))
  }
  return g
}
export function dressStage({id,idx,plate,H,stock,need,bodies,t,step,fit,poster,turn,collapse,props}){
  const scene=H.scene,page=idx+1
  // props in the original plates that already occupy the actors' stage
  const hide=k=>{if(props[k])props[k].g.visible=false}
  if(id==='rapunzel'&&plate.includes('forest')){
    const m=need('ivy',()=>tower(scene))
    m.position.set(1.602,.061,-2.315)
    const braid=props.braid?.g
    if(braid&&braid.visible){braid.position.x=1.128;braid.position.z=-1.398}
  }
  if(id==='three_pigs'&&page>=3&&page<=7){
    const k=['straw','timber','brick','straw','timber'][page-3]
    const m=need(k+'House',()=>cottage(scene,k))
    const progress=poster?1:page<=5?fit(1,3):1-collapse
    m.position.set(1.423,.081,-2.155);m.rotation.x=-(1-progress)*1.593
    m.rotation.y=-.172
    if(page>5&&collapse>.995)m.visible=false
  }
  if(id==='elves_shoemaker'){
    const shelf=need('rack',()=>rack(scene))
    shelf.position.set(3.293,.075,-2.336)
    shelf.children.slice(1).forEach((m,j)=>m.visible=j%10===0||Math.floor(j/10)*3+Math.floor(j%10/3)<(page<4?0:page===4?2:12))
    const table=need('cobblerBench',()=>{
      const g=group(scene)
      block(g,0,.556,0,2.062,.091,.912,wood)
      for(const s of sides)block(g,s*.855,0,0,.125,.56,.716,wood)
      return g
    })
    table.position.set(0,.074,.366)
    table.visible=page!==12
    if(page<12)for(const key of ['shoes','leather','coins','gift','thread','lantern']){
      const m=props[key]?.g
      if(m?.visible){m.position.set(0,.73,.374);m.scale.setScalar(.72)}
    }
  }
  if(id==='kkultteok'&&page===12){
    hide('pillow')
    const quilt=need('quilt',()=>bed(scene,true))
    quilt.position.set(0,.101,-.554)
  }
  if(id==='frog_prince'&&page===9)hide('pillow')
  if(id==='frog_prince'&&page===4){
    const pad=need('pad',()=>{
      const g=group(scene,.86,.091,.236)
      patch(g,0,0,0,oval(0,0,.546,.483),inks.olive,(o,a,r,l)=>{
        for(let i=-2;i<=2;i++)l('#acc76a',.014,[0,0],[.412*sin(i),.414*cos(i)])
      }).rotation.x=-pi/2
      return g
    })
    pad.rotation.z=.024*sin(t*2.27)
  }
  if(id==='wolf_goats'||id==='ant_grasshopper'||id==='goldilocks'||id==='princess_pea')hide('door')
  if(id==='wolf_goats')hide('well')
  if(id==='hansel'||id==='gingerbread')hide('oven')
  if(id==='night_before'){hide('window');hide('fireplace')}
  if(id==='magpie'&&page===7)hide('moon')
  if(id==='sun_wind'){hide('sun');hide('flag')}
  if(id==='rabbit'){hide('flag');if(page===7)hide('medal')}
  if(id==='ugly_duckling')hide('waves')
  if(id==='sun_wind'||id==='ugly_duckling'||id==='frog')hide('fence')
  if(id==='kongjwi'&&page===3)hide('well')
  if(id==='ugly_duckling'&&page===1)hide('nest')
  if(id==='nutcracker'&&page===5)hide('clock')
  if(id==='beauty_beast'&&page===6)hide('door')
  if(id==='frog_prince'&&page===7)hide('throne')
  if(id==='unicorn'&&page===12){
    const bedding=need('bedding',()=>bed(scene,false))
    bedding.position.set(-2.153,.046,.031)
    const star=need('sleepingStars',()=>{
      const g=group(scene)
      for(let i=0;i<5;i++)patch(g,.82+.56*i,1.5+.44*sin(1.61*i),-.65,petal(5,0,0,.112,.119,.394),gold)
      return g
    })
    star.children.forEach((m,i)=>m.rotation.y=.52+.48*sin(t*1.411+i))
  }
  if(garden.test(plate)||/stream|reeds|reflect|lake|_sea|beach/.test(plate)){
    const flowers=need('flowers'+plate,()=>sprigs(scene,plate))
    flowers.rotation.x=(turn-1)*.91
    flowers.children.forEach((a,i)=>a.rotation.z=.048*sin(t*1.643+i))
  }
}
