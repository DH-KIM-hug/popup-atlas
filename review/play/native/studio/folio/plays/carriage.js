import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'

import {folds} from '../tide.js?v=tales12b'
const apricot='#ef7619',ginger='#cd4e0f',brass='#ffbd39'
function fruit(g){
  for(let j=-2;j<=2;j++)disk(g,.227*j,0,.087-.058*Math.abs(j),.401-.031*j*j,.756-.042*j*j,j%2?'#ff8d20':j?ginger:apricot)
  patch(g,0,.692,0,soft([[-.109,0],[-.05,.233],[-.104,.397],[-.254,.427],[-.127,.518],[.117,.339],[.101,.03]],2),inks.olive)
  patch(g,.044,.71,.113,leaf(.372,.508),fern).rotation.z=-1.286
}
export function squash(s,x,y,z,k,spin=0){
  const g=s.use('pumpkin',g=>{fruit(g)})
  inFrame(g,x,y,z,k,spin)
}
function wheel(g){
  const m=group(g)
  for(let i=0;i<12;i++){
    const a=group(m)
    a.rotation.z=i*pi/6
    trim(a,0,.261,0,.036,.528,inks.ochre)
    trim(a,0,.228,.021,.027,.507,brass)
    trim(a,0,.473,.038,.291,.069,brass)
  }
  disk(m,0,0,.083,.118,.124,inks.ochre)
  disk(m,0,0,.112,.084,.086,gold)
  return m
}
export function coach(s,x,z,k=1,roll=0,open=0){
  const g=s.use('gilded carriage',g=>{
    const wheels=[]
    for(const d of sides)for(const side of sides){
      const m=wheel(g)
      m.position.set(.917*d,.524,.428*side)
      wheels.push(m)
    }
    block(g,0,.621,0,2.593,.137,.568,brass)
    const back=group(g,0,1.409,-.347)
    fruit(back)
    back.scale.set(1.266,1.149,1)
    disk(g,0,1.409,-.171,.684,.724,'#6b3d38')
    for(const d of sides){
      disk(g,d*.784,1.424,.201,.352,.746,ginger).rotation.z=d*-.032
      disk(g,d*.594,1.469,.241,.251,.774,apricot)
      trim(g,d*.443,1.266,.286,.069,1.062,brass)
      const thread=group(g,d*.618,.773,.357)
      thread.scale.x=d
      patch(thread,0,0,0,soft([[0,0],[.43,-.321],[.821,-.226],[.811,.126],[.518,.074],[.583,-.105],[.667,.042],[.751,.051],[.712,-.139],[.481,-.223],[0,.121]],2),gold)
    }
    for(let j=-5;j<=5;j++){
      const a=j*pi/10
      disk(g,.443*sin(a),1.735+.377*cos(a),.294,.081,.081,brass)
    }
    for(const d of sides){
      patch(g,d*.43,1.769,.314,soft([[0,.247],[-d*.353,.285],[-d*.206,-.049],[-d*.043,-.281],[-d*.178,-.393],[0,-.392]],1),inks.brick)
    }
    trim(g,0,1.312,.352,.971,.079,brass)
    const door=group(g,.466,.717,.337)
    block(door,-.459,0,0,.919,.579,.096,apricot)
    for(const d of sides)trim(door,-.456+d*.134,.32,.077,.073,.369,brass,-d*.589)
    trim(door,-.451,.057,.084,.788,.052,gold)
    disk(door,-.842,.439,.119,.063,.062,gold)
    trim(g,1.141,1.102,.148,.058,.914,brass)
    disk(g,1.137,1.53,.151,.137,.192,inks.ochre)
    disk(g,1.137,1.519,.174,.083,.129,ivory)
    block(g,1.352,.726,.041,.623,.109,.636,wood)
    return {wheels,door}
  })
  inFrame(g,x,floor,z,k)
  g.userData.parts.door.rotation.y=open*1.741
  g.userData.parts.wheels.forEach(m=>m.rotation.z=-roll/.516)
  return g
}
function mouse(s,key,x,y,z,k,rat=false){
  const g=s.use(key,g=>{
    const c=rat?'#7a6965':'#a79c94'
    disk(g,0,.193,0,.286,.206,c)
    disk(g,.176,.421,.074,.233,.193,c)
    disk(g,.327,.351,.098,.151,.117,c)
    disk(g,.279,.432,.136,.033,.046,ink)
    disk(g,.463,.376,.123,.034,.033,rose)
    disk(g,.061,.563,.118,.136,.143,c)
    disk(g,.063,.561,.144,.091,.097,'#f49f9b')
    for(const d of sides)disk(g,.028+.157*d,.031,.066,.097,.053,rose)
    patch(g,-.209,.109,.025,soft([[0,0],[-.277,-.107],[-.51,.029],[-.482,.318],[-.395,.256],[-.469,.246],[-.42,.016],[-.158,-.039],[.041,.054]],1),'#dca19d')
  })
  inFrame(g,x,y,z,k,.057*cos(7.244*s.now+x*3.823))
}
function lizard(s,x,y,z,k){
  const g=s.use('little lizard',g=>{
    disk(g,0,.142,0,.328,.144,inks.leaf)
    disk(g,.349,.266,.05,.197,.139,inks.leaf)
    disk(g,.429,.327,.081,.041,.057,ink)
    for(const d of sides)trim(g,d*.226,.097,.081,.103,.181,fern,-d*.594)
    patch(g,-.247,.152,0,soft([[0,.087],[-.511,-.059],[-.793,.191],[-.623,.592],[-.353,.432],[-.479,.21],[-.578,.391],[-.661,.317],[-.58,.129],[.072,.224]],2),inks.leaf)
    for(let j=0;j<4;j++)disk(g,-.188+.141*j,.167+.053*cos(j*2.763),.101,.056,.047,fern)
  })
  inFrame(g,x,y,z,k,.047*sin(s.now*5.812))
}
export function transform(s,magic,workers){
  const cage=s.use('cage',g=>{
    block(g,0,.028,0,1.703,.098,1.368,wood)
    for(let i=-4;i<=4;i++){
      const y=.695-.022*i*i
      trim(g,.18*i,.5*y+.131,.718,.041,y,inks.slate)
      trim(g,.18*i,.112+y,.718,.196,.049,inks.slate,-.212*i)
    }
    disk(g,0,.881,.698,.109,.094,inks.slate)
  })
  inFrame(cage,.536,floor,.927,1-ease(magic,0,.391),.07*sin(22*s.t)*s.beat(3,.352,.868))
  for(let j=0;j<6;j++){
    const x=j%3,z=Math.floor(j/3)
    const u=ease(magic,j*.096,j*.096+.497)
    const q=mix(.075+x*.479,-.605+1.371*x+.482*z,u)
    const depth=mix(.779+z*.478,-.437+1.29*z,u)
    if(u<.43)mouse(s,'mouse '+j,q,floor+arc(u)*.413,depth,.472*(1-.318*u))
    else{
      const horse=s.actor('ijklmn'[j],q,depth,1.137)
      horse.scale=.395+.605*ease(u,.43,.921)
      horse.y+=.439*arc(u)
      horse.fly=arc(u)
      horse.nod-=.237*s.beat(5,.281,.687)*(.587+.413*sin(5*s.t+j))
      horse.open=horse.nod<-.146
    }
    sparks(s,'spangle'+j,V(q,.642,depth+.232),u,.806,9)
  }
  if(workers<.5){
    mouse(s,'rat',-2.749,floor,1.152,.869,true)
    lizard(s,-1.35,floor,1.253,.826)
  }else{
    const c=s.actor('o',-2.617,1.142,.367)
    const f=s.actor('p',-1.316,1.251,.411)
    c.scale=f.scale=workers
    wave(c,1,2*workers-1);bend(f,arc(2*workers-1))
  }
  for(let j=0;j<2;j++)sparks(s,'livery'+j,V(-2.632+j*1.284,.819,1.318),workers,.988,12)
}
export function depart(s,x,z,k,motion){
  const driver=s.actor('o',x+1.317*k,z+.012,1.131,floor+.461*k)
  driver.scale=k*.829;driver.seat=1
  both(driver,.143,.849,.423,1,'hold')
  const man=s.actor('p',x-1.316*k,z+.123,.831,floor+.328*k)
  man.scale=.729*k
  arm(man,1,.443,.964,.369,1,'hold')
  for(let j=0;j<6;j++){
    const h=s.actor('ijklmn'[j],x+(2.573+1.537*(j%3)+.334*Math.floor(j/3))*k,z+(j>=3?.47:-.548)*k,1.396)
    h.scale=k
    h.walk={d:motion,total:9.571,dir:pi/2}
    h.perk=.134*cos(j+s.t*4.6)
    h.y+=.016*k*(j%2)
    if(!(j%3))s.after(()=>{
      const d=j>2?1:-1
      const a=wrist(driver,d),b=head(h,.277*d,-.128,.212)
      cord(s,'harness'+d,a,b,.024,'#936531')
    })
  }
}
