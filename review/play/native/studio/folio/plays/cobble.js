import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {folds} from '../tide.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales26'


const dark='#63331d',hide='#a35222',thread='#ffe3a5'
export const hues=[hide,'#c7332f','#244fa2','#286048']
const pattern=[[-.361,.036],[-.348,.308],[-.242,.272],[-.137,.289],[-.091,.346],[.054,.147],[.274,.138],[.379,.095],[.384,.023],[.109,.004],[-.089,.046],[-.126,.012]]
function upper(g,c,y=0,z=0,done=1){
  patch(g,0,y,z,soft(pattern,1),c,(o,a,r,l)=>{
    l(shade(c,.618),.016,[-.316,.269],[-.241,.236],[-.198,.119],[.044,.131])
    for(let i=-7;i<7;i++)l(thread,.007,[i*.048,.052],[(i+.523)*.048,.052])
    for(let j=0;j<3;j++){
      o(dark,-.103+j*.039,.268-.049*j,.016,.015)
      if(done)l(thread,.023,[-.103+j*.039,.267-.049*j],[-.059+j*.047,.295-.049*j],[-.046+j*.047,.283-.049*j])
    }
  })
}
// The instep, toe, sole and opposite side are separate cuts. Both sides
// have seams so the customer can examine the shoe from heel to toe.
export function boot(s,key,p,k=1,c=hide,yaw=0,tilt=0,work=1){
  const g=s.use('last '+key+c,g=>{
    block(g,-.23,0,0,.265,.062,.241,dark)
    block(g,.119,.013,0,.461,.039,.226,dark)
    const toe=disk(g,.317,.036,0,.084,.125,dark)
    toe.rotation.x=-pi/2
    const top=group(g)
    for(const d of sides)upper(top,c,0,.124*d)
    const fold=folds(s.H)
    fold(top,0,0,0,c,[[.052,.374,.136],[.104,.369,.141],[.153,.311,.128]])
    fold(top,-.205,0,0,c,[[.105,.152,.141],[.23,.148,.135],[.279,.121,.107]])
    disk(top,-.222,.288,.008,.105,.081,dark).rotation.x=-1.417
    for(let j=0;j<3;j++)trim(top,-.084+.045*j,.292-.051*j,.121,.027,.249,thread).rotation.x=-pi/2
    if(c===hues[1])ribbon(group(top,-.021,.232,.024),ivory,.352)
    return {top}
  })
  inFrame(g,...p.toArray(),k,tilt,yaw)
  g.userData.parts.top.scale.y=.097+.903*work
  return g
}
export function cutouts(s,key,p,k=1,c=hide){
  const a=s.use('uncut '+key+c,g=>{
    for(const d of sides){
      const m=group(g,d*.381,.022,.113)
      upper(m,c,0,0,false)
      m.scale.x=d*-1
      m.rotation.x=-1.128
      const sole=disk(g,d*.393,.039,.312,.366,.112,dark)
      sole.rotation.x=-1.232
    }
  })
  return inFrame(a,...p.toArray(),k)
}
export function shears(s,key,o,u,w=arc(u),size=1,cloth=hide){
  if(w<=0)return
  const cut=sin(u*5*pi)**2
  arm(o,1,.307,.981+.063*cut,.374,w,'hold')
  arm(o,-1,.254-.114*u,1.037,.381,w,'hold')
  o.nod+=.238*w
  s.after(()=>{
    const r=wrist(o,1),l=wrist(o,-1)
    const blade=s.use('scissors '+key,g=>{
      for(const d of sides){
        const m=group(g,0,0,d*.019)
        disk(m,.211,0,0,.104,.089,dark,(o)=>o('#ffcea1',0,0,.062,.045))
        trim(m,.109,0,0,.119,.047,dark)
        patch(m,0,0,0,[[.062,-.036],[-.29,-.027],[-.412,.014],[-.247,.047],[.016,.036]],'#c9cad4')
      }
      disk(g,0,0,.061,.036,.037,'#7a7771')
    })
    const hold=s.use('scrap '+key,g=>{
      patch(g,0,0,0,soft([[-.32,.194],[.129,.237],[.376,.128],[.394,-.181],[.157,-.224],[-.139,-.246],[-.337,-.177]],1),cloth)
    })
    const q=l.clone().lerp(r,.323)
    inFrame(hold,q.x,.928*q.y+.074,q.z+.033,size*w*(1-u*.433),-.17+.269*u)
    inFrame(blade,r.x-.216*size*w,r.y,r.z+.127,size*w,.169*cos(5*pi*u))
    for(const j of [0,1])blade.children[j].rotation.z=sides[j]*(.081+.339*cut)
  })
}
export function sew(s,key,o,q,u,w=1,knit=false){
  if(w<=0)return
  const pull=sin(u*5*pi)**2
  const p=q.clone()
  p.x+=o.size*(u-.5)*.276
  grasp(o,-1,p.clone().add(V(-.077*o.size,.113*o.size,0)),w)
  grasp(o,1,p.clone().add(V(.133*o.size+.186*o.size*pull,(.123+.397*pull)*o.size,0)),w)
  o.nod+=.268*w
  s.after(()=>{
    const r=wrist(o,1),l=wrist(o,-1)
    const b=r.clone().add(V(-.148*o.size,-.124*o.size,.029))
    const a=r.clone().add(V(.137*o.size,.122*o.size,.029))
    cord(s,key+'steel',a,b,.027*w,'#c0bfc7')
    if(knit){
      cord(s,key+'second',l.clone().add(V(-.168,.155,.017)),l.clone().add(V(.169,-.194,.017)),.032*w,'#ae7839')
      const t=s.use('yarn '+key,g=>{
        disk(g,0,0,0,.189,.177,fern)
        for(let i=-2;i<=2;i++)trim(g,0,.051*i,.016,.271,.024,inks.leaf,.44)
      })
      inFrame(t,...q.toArray(),w)
    }
    const mid=p.clone().lerp(a,.54)
    mid.y-=.139*o.size*(1-pull);mid.z+=.078
    cord(s,key+'thread A',p,mid,.017*w,knit?fern:thread)
    cord(s,key+'thread B',mid,a,.017*w,knit?fern:thread)
  })
}
export function hammer(s,key,o,q,u,w,hits=3){
  if(w<=0)return
  const up=sin(pi*hits*u)**2
  const long=o.size*.414
  const p=q.clone().add(V(.065,.129*o.size,.019))
  const aim=p.clone().add(V((.388-.093*up)*o.size,(.116+.359*up)*o.size,-.091*up*o.size))
  grasp(o,1,aim,w)
  grasp(o,-1,q.clone().add(V(-o.size*.203,-.032,.008)),w)
  o.nod+=(.213+.056*(1-up))*w
  s.after(()=>{
    const a=wrist(o,1),b=p.clone().add(V(.153*up,.633*o.size*up,0))
    const h=s.use('mallet '+key,g=>{
      patch(g,0,0,0,[[-.091,-.078],[.091,-.078],[.07,.071],[.132,.159],[-.023,.113],[-.068,.049]],'#98939a')
      disk(g,0,-.088,0,.117,.046,'#c4bbbe')
    })
    cord(s,key+'handle',a,b,long*.156*w,wood)
    inFrame(h,...b.toArray(),w*o.size,up*-.427)
  })
}
export function gift(s,key,p,i,k=1,shirt=false){
  const c=shirt?'#fff5df':i?'#85b342':red
  const g=s.use('gift coat'+key+c,g=>{
    if(!shirt){
      if(!i)for(const d of sides)trim(g,d*.094,.116,0,.192,.228,'#2655bb',d*.097)
      else patch(g,0,0,0,[[-.229,0],[.227,0],[.148,.258],[-.16,.26]],'#6a619b')
    }
    patch(g,0,0,.028,soft([[-.16,.184],[.183,.167],[.183,.364],[.24,.264],[.331,.327],[.228,.521],[.048,.563],[0,.481],[-.059,.562],[-.22,.529],[-.336,.303],[-.234,.27],[-.151,.36]],1),c)
    for(let j=0;j<3;j++)disk(g,0,.249+.086*j,.053,.021,.022,shirt?'#bd9e85':gold)
    if(!shirt){
      for(const d of sides)trim(g,.093*d,.444,.068,.06,.217,i?red:gold,d*-.362)
    }
  })
  return inFrame(g,...p.toArray(),k)
}
export function sock(s,key,p,k=1){
  const g=s.use('stocking'+key,g=>{
    patch(g,0,0,0,soft([[-.098,.396],[.112,.396],[.112,.143],[.237,.1],[.257,.016],[-.083,-.017]],1),ivory,(o,a,r,l)=>{
      for(let j=0;j<4;j++)l(fern,.041,[-.116,.089+.084*j],[.122,.089+.084*j])
      o(fern,.196,.049,.081,.071)
    })
    trim(g,.01,.388,.014,.242,.096,fern)
  })
  return inFrame(g,...p.toArray(),k)
}

