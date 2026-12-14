import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales14'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales14'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales14'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales14'
import {folds} from '../tide.js?v=tales14'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales14'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales14'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales14'
import {foreground} from '../stage.js?v=tales14'

import {tube,bentStrip} from '../marionette.js?v=tales14'
const soil='#62402c',honey='#ffc336',grain='#ebb446',chaff='#ffe586',shell='#ffe8b9',brown='#774224',blue='#2481b3',aqua='#6bcce1',steel='#4b4550',crust='#ba6229'
const chicks=['b','f','g'],friends=['a','c','e']
const tales=[null,ask,plant,reap,mill,mixDough,bake,supper,bring,stack,picnic]
export default function play(s){tales[s.page](s)}
play.width=p=>[0,10.69,10.19,10.73,10.81,9.738,9.368,9.131,10.624,9.39,10.983][p]
function bird(s,ch,x,z,angle,k=1,y=floor){
  const o=s.actor(ch,x,z,angle,y)
  o.scale=k
  if(ch==='f'||ch==='g'){
    const first=s.cast.b
    if(first?.speaking){
      o.open=first.open
      o.level=first.level
    }
  }
  return o
}
function hopChick(o,u,feet=.218){
  jump(o,u,feet)
  const w=arc(u)
  for(const d of sides)arm(o,d,.633,1.157+d*.094,.077,w,'open')
  o.bite=w
}
function line(s,x,z,face,k=1,gap=.647,y=floor){
  return chicks.map((ch,i)=>bird(s,ch,x+i*gap,z+.059*sin(i*3.813),face,k,y))
}
function pivot(o,yaw,w){
  o.yaw=mix(o.yaw,yaw,w)
  o.look=mix(o.look,Math.sign(yaw),w)
}
function reach(o,d,u,high=1.447){
  arm(o,d,.861,high,.326,u)
  o.tilt-=.128*d*u
}
function tip(o){return o.obj.tip.getWorldPosition(V())}
function kernel(s,key,p,k=1,a=0){
  const g=s.use('wheat seed '+key,g=>{
    const fold=folds(s.H,.764)
    fold(g,0,0,0,grain,[[-.113,.026],[-.021,.081],[.071,.051],[.122,.006]])
    trim(g,0,.007,.072,.018,.162,brown,.133)
  })
  inFrame(g,...p.toArray(),k,a)
}
function fence(s,key,x,z,w,h,yaw=.014){
  const g=s.use('rail '+key,g=>{
    for(let j=0;j<=3;j++){
      const m=group(g,-w/2+j*w/3,0,0)
      block(m,0,0,0,.121,h+.167,.136,'#ac713e')
      for(const v of [.126,.756])disk(m,0,h*v+.046,.157,.023,.026,brown)
    }
    for(let j=0;j<2;j++)block(g,0,.126*h+.63*h*j,.103,w+.136,.138,.064,j?'#bf8950':'#a86b3e',(o,a,r,l)=>{
      l('#763f2658',.017,[-.473*w,.039],[0,.063],[.422*w,.04])
    })
    block(g,0,h+.106,.03,w+.157,.091,.365,'#cb9052')
  })
  return inFrame(g,x,floor,z,1,0,yaw)
}
function sleepyFriends(s){
  const {t,beat,step,over}=s
  fence(s,'yard',-.13,-.394,1.861,.607,-.143)
  const a=bird(s,'a',-.144,-.366,-1.18,1.061,.857)
  const rise=beat(4,.144,.979,.639)
  a.prone=1-rise
  a.seat=rise
  a.sleep=1-rise
  a.bite=arc(over(4,.046,.677))
  a.shut=.791*rise
  a.nod-=.291*a.bite
  a.yaw+=.407*rise
  arm(a,-1,.129,1.033,.478,beat(4,.157,.531),'hold')
  a.tilt+=.183*beat(4,.498,.974)
  const c=bird(s,'c',1.704,.177,-.873)
  c.prone=1-.477*beat(5,.051,.634)
  c.seat=1-c.prone
  c.sleep=.882*(1-beat(5))
  c.nod-=.186*beat(5)
  c.focus+=.329*sin(t*9.621)*beat(5,.174,.739)
  c.ear=beat(5)
  const e=bird(s,'e',3.318,.841,-1.116)
  e.seat=1;e.bite=.614*beat(6,.485,.931)*(.56+.429*sin(t*13))
  e.yaw+=.633*beat(6,.426,.988)
  e.lean+=.093*sin(t*5.991)*beat(6)
  arm(e,-1,.144,.819,.529,beat(6,.425,.91))
  e.shut=.846*(1-beat(6))
  e.tilt-=.106*beat(6)
}
function ask(s){
  const {t,step,beat,over}=s
  sleepyFriends(s)
  const d=bird(s,'d',-3.654,.193,1.011)
  go(d,-2.616,.337,over(1,.036,.532),1.024)
  const young=line(s,-3.821,1.391,1.047,1.045,.696)
  for(const [i,o] of young.entries()){
    o.x-=1.196
    go(o,-3.86+i*.676,1.381,over(1,.209+.109*i,.593+.131*i),.891)
    o.nod-=.301*beat(1,.573,.91)
    hopChick(o,s.progress(1,.706,2.882+.337*i))
    o.focus+=.383*beat(2)
    o.joy=.736*step(8)
    if(t>s.at(9)-.123){
      hopChick(o,s.progress(9,.752,.289*i-.076))
      o.nod-=.243
    }
  }
  const notice=step(2,.726,.169)
  const reachFor=step(2,.852,.952)
  const pick=step(2,.493,1.892)
  const sad=beat(7,.117,.414,.673)
  d.surprise=notice*(1-pick)
  d.nod+=.375*d.surprise+.343*sad
  d.lean+=.556*reachFor*(1-pick)+.266*sad
  d.down+=.222*reachFor*(1-pick)+.117*sad
  d.tilt+=.161*beat(2,.042,.287)+.168*sad
  const p=V(-1.796,.163,.594)
  grasp(d,1,p.clone().lerp(V(-1.852,1.316,.671),pick),reachFor*(1-step(7,.897,.047)))
  const into=step(7,.944,.047)
  s.after(()=>{
    const pos=p.clone().lerp(wrist(d,1),pick)
    pos.lerp(p,into)
    pos.y+=.116*arc(into)
    kernel(s,'found',pos,1.116+.268*pick-.268*into,1.144-.842*pick+.842*into)
    halo(s,'found',pos,s.progress(2,1.257,2.391),honey,7,.441)
  })
  reach(d,-1,beat(3,.493,.907),1.421)
  d.focus+=.375*(step(4)-step(7))
  d.nod-=.141*beat(4)
  d.yaw+=.387*beat(5)+.318*beat(6)
  d.joy=.778*step(7,.79,3.13)
  d.sad=sad
  both(d,.501,.589,-.026,sad)
  both(d,.684,1.416,.261,beat(7,.733,.957))
  reach(d,1,beat(8,.071,.823),1.661)
  pivot(d,-.319,over(9,.033,.686))
  d.nod+=.339*beat(9,.323,.967)
  flutter(s,'garden',-.681+.582*cos(.787*t),2.017+.156*sin(2.133*t),-.571,.482,'#f79439')
}

function bag(s,key,p,k,open,flour=false){
  const g=s.use('burlap '+key,g=>{
    const fold=folds(s.H,.615)
    const sack=group(g)
    fold(sack,0,0,0,'#ce9656',[[0,.337,.219],[.128,.366,.303],[.356,.307,.261],[.473,.258,.198],[.611,.271,.221]])
    const top=group(sack,0,.503)
    fold(top,0,0,0,'#d59d64',[[-.113,.273,.213],[.026,.307,.242],[.123,.347,.258],[.166,.342,.256]])
    fold(top,0,0,0,'#e1b36f',[[.089,.347,.271],[.143,.373,.29],[.193,.342,.287]])
    const knot=group(g,0,.482,.243)
    ribbon(knot,brown,.678)
    if(flour){
      trim(sack,0,.296,.276,.433,.215,blue)
      for(let j=0;j<4;j++)disk(sack,.027*(j%2?1:-1),.238+j*.041,.309,.023,.052,ivory).rotation.z=j%2?.526:-.576
      fold(top,0,.193,0,whiteFlour,[[-.021,.304,.236],[.026,.28,.21],[.141,.134,.141],[.187,.033,.059]])
    }else for(let j=0;j<29;j++){
      const f=j/29,d=.286*Math.sqrt(f),a=j*2.389
      const m=disk(top,d*cos(a),.251-f*.072,.801*d*sin(a),.029,.082,honey)
      m.rotation.set(.323,a,.367+1.072*sin(j))
    }
    return {top,knot}
  })
  const {top,knot}=g.userData.parts
  top.scale.set(.551+.449*open,1,.587+.413*open)
  knot.scale.setScalar(1-open)
  knot.visible=open<1
  return inFrame(g,...p.toArray(),k)
}
function tuft(g,c,k=1){
  const m=group(g)
  trim(m,0,.602,0,.035,1.223,c,-.053)
  for(const d of sides){
    const points=soft([[0,.029],[.059,.393],[.144,.637],[.359,.743],[.217,.614],[.092,.184]].map(([x,y])=>[d*x,y]),1)
    patch(m,0,0,.032,points,shade(c,d<0?.896:1.083),null,d*.374).rotation.z=-.182*d
  }
  for(let i=0;i<9;i++){
    const d=i%2?1:-1
    const a=group(m,.046+.059*d,.837+.063*i,.013)
    const dye=i%2?c:shade(c,1.201)
    disk(a,0,0,0,.046,.104,dye,(o,a,r,l)=>l(shade(c,.541),.009,[-.01,-.061],[.01,.066])).rotation.z=-d*.531
    trim(a,d*.063,.129,-.018,.01,.231,c,-d*.404)
  }
  disk(m,.072,1.418,0,.043,.097,c)
  m.scale.setScalar(k)
  return m
}
function furrow(s,key,x,z){
  const g=s.use('loam '+key,g=>{
    disk(g,0,.014,0,.363,.184,soil).rotation.x=-pi/2
    for(let j=0;j<7;j++)disk(g,.251*cos(j*4.819),.024,.112*sin(j),.042,.063,j%2?'#975733':'#875837')
  })
  inFrame(g,x,floor,z)
  return g
}
function seedlings(s,i,x,z,sprout,grow,ripe){
  if(sprout<=0)return
  const pos=V(x,floor,z)
  if(grow<1){
    const g=s.use('seedling '+i,g=>{
      for(let j=-1;j<=1;j++)patch(g,0,0,j*.028,leaf(.211,.687-.093*Math.abs(j)),j===1?'#9fc22d':'#669534').rotation.z=j*.346
    })
    inFrame(g,...pos.toArray(),(sprout+.18*arc(sprout))*(1-.874*grow),.068*sin(2.411*s.t+i))
  }
  if(grow>0){
    for(const gold of [false,true]){
      const k=gold?ripe:1-ripe
      if(!k)continue
      const g=s.use((gold?'ripe ':'young ')+i,g=>{
        for(let j=-1;j<=1;j++){
          const m=tuft(g,gold?['#f5be4a',grain,'#ffda5e'][j+1]:['#7e9d3c','#93b04c','#b8cf62'][j+1],1-.133*Math.abs(j))
          m.position.set(.125*j,0,-.079*j)
          m.rotation.z=.182*j
        }
      })
      inFrame(g,...pos.toArray(),(1.174+.127*cos(i*1.823))*(grow+.089*arc(grow))*(gold?.612+.388*k:1),.05*sin(2.418*s.t+i*.76))
      g.scale.x*=gold?1:k
      g.scale.y*=gold?1.137:1
    }
  }
}
function watering(s,d,take,water,put){
  const g=s.use('blue watering can',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,blue,[[-.154,.246,.211],[-.041,.245,.211],[.225,.184,.179],[.274,.187,.146]])
    for(const y of [-.131,.224])fold(g,0,y,0,aqua,[[0,y<0?.261:.22,.215],[.054,y<0?.256:.217,.216]])
    const loop=bentStrip(fold,g,blue,12,()=>.039)
    loop(V(-.174,.21,0),V(-.274,.644,0),V(.254,.624,0),V(.197,.204,0))
    const stem=tube(fold,g,blue,.093,.061)
    stem.place(V(-.146,.031,0),V(-.621,.281,0))
    const spout=group(g,-.607,.276,0)
    spout.rotation.z=1.104
    fold(spout,0,0,0,aqua,[[-.062,.073],[.046,.131],[.086,.117]])
    for(let i=-1;i<=1;i++)disk(spout,.043*i,.071,.119,.011,.014,navy)
    return {spout}
  })
  const k=1.163
  const point=V(3.469,.254,.809)
  const tilt=1.093*water
  const handle=V(-.497*sin(tilt),.497*cos(tilt),0).multiplyScalar(k)
  const dest=V(d.x-.471,1.201-.057*water,d.z+.611-.069*put)
  const hold=point.clone().add(handle).lerp(dest,take)
  hold.lerp(V(-2.578,.833,.213),put)
  if(take)grasp(d,-1,hold,1-ease(put,.734,1))
  s.after(()=>{
    const pos=take?wrist(d,-1).lerp(hold,ease(put,.734,1)):hold
    inFrame(g,...pos.sub(handle).toArray(),k,tilt)
    if(water>0){
      const p=g.userData.parts.spout.localToWorld(V(0,.071,0))
      const drops=s.use('rain from rose',g=>{
        for(let i=0;i<22;i++)disk(g,0,0,0,.025,.064,i%3===0?'#d9f1f4':'#71cce9')
      })
      drops.children.forEach((m,j)=>{
        const u=(2.831*s.t+j*.618)%1,d=j%3-1
        const x=p.x-.488*u+.241*d*u
        m.position.set(x,mix(p.y,floor,Math.pow(u,1.61)),mix(p.z,.905,u)+.126*u*d)
        m.rotation.z=-.843+.531*u
        m.scale.setScalar(Math.min(1,water*2)*Math.sqrt(arc(u)))
      })
    }
  })
}
function sunArc(s){
  const t=s.t-s.at(4)
  if(t<-.377)return
  const u=ease(t,-.377,4.261)
  const cloudlet=s.use('cloud crosses the sun',g=>{cloud(g,'#f7f1df')})
  const p=s.sight(.096,.196,-1.891)
  inFrame(cloudlet,...p.toArray(),1.307*ease(t,-.377,.004))
  const g=s.use('moving sun',g=>{
    disk(g,0,0,0,.372,.365,'#ffcf40')
    disk(g,0,0,.027,.31,.311,'#ffb224')
    for(let j=0;j<10;j++){
      const a=j*pi/5
      trim(g,.517*sin(a),.517*cos(a),.031,.087,.179,honey,-a)
    }
  })
  const high=clamp(1-1.299*Math.sin(pi*u)**4)
  const q=s.sight(.154+.695*u,.408-.246*high,-1.133)
  inFrame(g,...q.toArray(),(.192+.741*high)*ease(t,-.296,.451),.727*t)
  dim(s,.461*(1-high),'#51264b')
}
function plant(s){
  const {t,step,beat,over,progress}=s
  const first=s.at(3)+.584
  const open=step(1,1.237,.677)
  const d=bird(s,'d',-3.447,-.139,.774)
  const reachBag=beat(1,.124,.854,.467)
  d.lean+=.316*reachBag
  d.nod+=.226*reachBag
  bag(s,'grain',V(-3.093,floor,.583),1,open)
  for(const side of sides)grasp(d,side,V(-3.115+.186*side,.729+.211*open,.554),reachBag)
  d.joy=.696*beat(2)
  const young=line(s,-3.876,1.389,1.069,1.086,.658)
  const start=-.921,spacing=.794
  const retrieve=step(3,.524,3.892)
  const pour=step(3,.617,4.287)*(1-step(4,.573,2.659))
  const back=step(4,3.483,-.139)
  const lower=step(4,.878,3.021)
  const sow=ease(t,s.at(2)+.466,first-.526)
  if(sow>0){
    const u=clamp((t-first+.366)/(5*.602+.607))
    go(d,-1.691,-.241,sow,1.173)
    go(d,3.871,.097,u,-.536)
  }
  go(d,-1.963,-.171,back,-.656)
  d.yaw+=.513*arc(back)
  pivot(d,.642,lower)
  const lift=step(2,.515,.437)*(1-retrieve)
  arm(d,-1,.158,.986,.564,lift,'hold')
  const tick=clamp((t-first+.456)/3.631)*6
  const fling=sin(2*pi*tick)
  arm(d,1,.529+.221*fling,1.037+.176*fling,.453,lift)
  d.nod+=.147*lift+.061*fling
  d.lean+=.129*lift+.049*fling
  d.lean+=.231*pour
  d.nod+=.242*pour
  d.tilt+=.091*pour
  d.joy+=.743*step(5)
  watering(s,d,retrieve,pour,lower)
  for(let i=0;i<6;i++){
    const x=start+i*spacing,z=.896+.063*sin(i)
    const landing=first+.602*i
    const u=clamp((t-landing+.479)/.479)
    const sprout=step(4,.618,1.632+(5-i)*.144)
    const grow=step(4,.844,3.378+i*.138)
    const ripe=step(4,.977,5.013+i*.177)
    const bottom=V(x,.142,z)
    furrow(s,i,x,z)
    if(u>0&&sprout<1)s.after(()=>{
      const p=wrist(d,1).lerp(bottom,u)
      p.y+=.419*arc(u)
      kernel(s,'sowing '+i,p,.697*(1-sprout),-5.367*u)
    })
    sprinkle(s,'soil '+i,x,.119,z,clamp((t-landing)/.456),soil,6,.236,.297)
    seedlings(s,i,x,z,sprout,grow,ripe)
  }
  for(const [i,o] of young.entries()){
    o.nod-=.282*step(4,.831,2.71)
    o.focus+=.413*(1-back)
    hopChick(o,progress(5,.861,.243+i*.283))
    const gather=step(5,1.592,.789+i*.182)
    go(o,-2.526+i*.699,1.344,gather,1.182)
  }
  sunArc(s)
  reach(d,-1,.776*beat(5,.438,.968),1.425)
  d.nod-=.298*beat(6,.159,.757)
  reach(d,1,beat(6,.247,.869),1.446)
}

const whiteFlour='#fff7df'
function chorus(s,d,x,z,spacing,field){
  const {step,beat,t}=s
  const q=beat(1,.263,.888)
  reach(d,-1,q,1.229)
  d.tilt+=.132*q
  d.sad=.423*beat(2,.667,.91)
  d.nod+=.173*beat(3,.066,.289)
  reach(d,1,beat(3,.417,.787),1.639)
  if(field)fence(s,'edge',x+spacing,z+.471,spacing*2.751,.466,-.031)
  return friends.map((ch,i)=>{
    const o=bird(s,ch,x+i*spacing,z,1.144,field?.866:1)
    const nay=beat(2,.132,.723)
    o.focus+=sin(11.771*t)*.69*nay
    o.lean-=.077*nay
    const flee=step(3,2.674,.043+.182*i)
    if(!field){
      go(o,-9.124+1.16*i,-.24,flee,-1.416)
      if(flee>.997)o.absent=true
    }else pivot(o,-1.812-.26*i,flee)
    o.seat=(i===2?.167:.496)*(1-flee)
    arm(o,1,.547,1.097,.297,nay)
    o.shut=.73*nay
    return o
  })
}
function sheaf(s,key,p,k,turn,u=1){
  const g=s.use('sheaves '+key,g=>{
    let heads=[]
    for(let j=-3;j<=3;j++){
      const m=group(g)
      const stalk=tuft(m,[grain,'#ffdf6a','#eba43e'][Math.abs(j)%3],1.111+.083*cos(j*2.435))
      stalk.position.y=-.803
      heads.push(m)
    }
    const bind=group(g)
    for(let j=-1;j<=1;j++)trim(bind,0,j*.046,.067,.653,.043,j?red:'#a9381e',j*.067)
    ribbon(bind,red,.658).position.set(.169,.03,.138)
    return {bind,heads}
  })
  const {bind,heads}=g.userData.parts
  bind.scale.setScalar(ease(u,.362,1))
  heads.forEach((m,i)=>{
    m.position.set((i-3)*mix(.167,.063,u),0,-.033*i)
    m.rotation.z=(3-i)*.129+sin(i*4.281)*.027
  })
  return inFrame(g,...p.toArray(),k,turn)
}
function reap(s){
  const {t,at,step,beat,over}=s
  const d=bird(s,'d',-.436,.697,-.97)
  chorus(s,d,-4.112,-.836,1.177,true)
  const young=line(s,-2.73,1.128,1.184,1.026,.753)
  pivot(d,1.079,over(3,.431,.836))
  const crop=.614,space=1.026
  const chop=at(4)+.563
  const knot=step(5,1.506,-.144)
  const lift=step(5,1.171,.938)
  const tied=step(5,.74,.479)
  
  for(let i=0;i<4;i++){
    const x=crop+i*space
    const target=x-.981
    const when=chop+.949*i
    go(d,target,.604,ease(t,when-.72,when-.196),.836)
    const down=ease(t,when,when+.412)
    const cut=pulse(t,when-.128,when+.074,.253)
    const swing=ease(t,when-.231,when+.162)
    const layer=furrow(s,'cut '+i,x,.897)
    layer.scale.x=1.214
    const plant=s.use('standing stalk '+i,g=>{
      for(let j=-2;j<=2;j++){
        const m=tuft(g,[grain,'#ffe470','#e89928'][Math.abs(j)],1.413+.163*cos(j*2.716))
        m.position.set(.089*j,0,.063*j)
        m.rotation.z=-.096*j
      }
    })
    const origin=V(x,.099,.46)
    const result=V(2.341+.018*i,.286+.063*i,1.11-.087*i)
    const gather=ease(knot,.132*i,.642+.109*i)
    origin.lerp(result,gather)
    origin.y+=.223*arc(gather)
    inFrame(plant,...origin.toArray(),1-.591*gather,1.486*down+.046*sin(2.119*t+i))
    plant.scale.multiplyScalar(1-ease(knot,.713,.946))
    if(knot>=.946)plant.visible=false
    const grip=V(x-.346,.473,.937)
    if(cut>0){
      d.lean+=.246*cut
      d.tilt-=.131*cut
      d.nod+=.276*cut
      d.down+=.071*cut
      grasp(d,1,grip,cut)
    }
    if(t>when-.474&&t<when+.475){
      s.after(()=>{
        const m=s.use('wheat hook',g=>{
          trim(g,.113,.004,0,.361,.094,brown,-.134)
          patch(g,.263,0,.024,soft([[0,.01],[.136,.079],[.346,-.015],[.371,-.187],[.277,-.333],[.131,-.369],[.244,-.264],[.266,-.117],[.193,-.041],[.11,-.066],[0,-.056]],2),'#a9a5a0')
        })
        const v=wrist(d,1)
        inFrame(m,...v.toArray(),1,.371-1.109*swing)
      })
    }
    sprinkle(s,'chaff '+i,x,.219,1.018,clamp((t-when)/.476),chaff,7,.381,.659)
    const chick=young[i%3]
    const jump=clamp((t-when)/.68)
    if(jump>0&&jump<1)hopChick(chick,jump,.137)
  }
  for(const [i,o] of young.entries())go(o,-1.036+i*.63,1.336,over(4,.207+.084*i,.936),.993)
  const bind=beat(5,.188,.581)
  pivot(d,-.814,ease(knot,.161,.628))
  d.nod+=.29*bind
  d.lean+=.561*bind
  d.down+=.163*bind
  if(knot>.597){
    const p=V(2.113,.386,1.087).lerp(V(2.49,1.261,1.162),lift)
    for(const dir of sides)grasp(d,dir,p.clone().add(V(dir*.338,-.083,.02)),ease(knot,.597,.926))
    s.after(()=>{
      const h=between(d)
      sheaf(s,'tied',p.lerp(h.add(V(0,.117,.051)),.813*lift),1.016*ease(knot,.619,.947),1.451+.128*lift,tied)
    })
  }
  d.joy=.733*lift
}
function windmill(s){
  const m=s.use('four sails',g=>{
    for(let i=0;i<4;i++){
      const part=group(g)
      part.rotation.z=pi*.5*i
      trim(part,0,.575,0,.066,1.109,brown)
      trim(part,.169,.752,0,.031,.754,'#ad7445',-.17)
      for(let j=0;j<5;j++){
        const x=.133+j*.031
        trim(part,x*.5,.377+j*.174,.017,x+.039,.037,j%2?brown:'#945a3d')
      }
    }
    disk(g,0,0,.066,.141,.137,brown)
    disk(g,0,0,.071,.063,.061,wood)
  })
  const p=s.sight(.237,.195,-1.671)
  const n=s.t-s.at(4)
  inFrame(m,...p.toArray(),1.079,-.461-.569*n-1.676*Math.max(0,n))
}
function mill(s){
  const {step,over,t,at}=s
  windmill(s)
  const d=bird(s,'d',.719,.397,-.916)
  const lift=over(3,.469,.946)
  chorus(s,d,-3.976,.479,1.363,false)
  const youth=line(s,1.623,.863,-.897,1.114,.732)
  const walk=step(4,2.677,-.33)
  const feed=step(4,.946,2.083)
  go(d,-1.866,.212,walk,-.971)
  d.nod-=.112*lift
  d.nod+=.247*feed
  d.yaw+=.283*feed
  for(const [i,o] of youth.entries()){
    const u=step(4,2.694,-.192+.156*i)
    go(o,-.977+i*.698,.847,u,-1.014)
    o.nod-=.298*walk
    hopChick(o,s.progress(5,.788,.073+.216*i))
    o.joy=.763*over(5,.27,.612)
  }
  d.lean+=.568*s.beat(3,.398,.654,.269)
  d.down+=.118*s.beat(3,.394,.631,.269)
  const p=V(.195,.499,.957)
  const h=p.clone().lerp(V(d.x-.064,1.063,d.z+.661),lift)
  const up=step(4,.754,-.619)
  d.carryHigh=Math.min(1,up+.106*arc(up))
  h.y+=1.341*up
  h.z-=.482*up
  d.yaw+=.344*up
  const disappear=ease(feed,.513,1)
  const receive=V(-3.122,2.119,.083)
  h.lerp(receive,feed)
  if(lift>0)for(const side of sides)grasp(d,side,h.clone().add(V(.431*side,-.109,0)),ease(lift,0,.123)*(1-disappear))
  s.after(()=>{
    const center=between(d).add(V(0,.119,.046))
    sheaf(s,'carry',p.clone().lerp(center,lift).lerp(receive,feed),.914*(1-disappear),1.557+.054*up+1.136*feed)
  })
  const box=s.use('milling box',g=>{
    block(g,0,0,0,1.284,.54,.855,brown)
    for(let j=0;j<4;j++)block(g,0,.143*j,.433,1.312,.137,.049,j%2?'#d09858':'#e2ad6b')
    for(const side of sides){
      block(g,side*.586,0,.499,.086,.663,.069,'#bd7b47')
      for(const y of [.082,.559])disk(g,side*.59,y,.538,.02,.022,brown)
      block(g,side*.602,.31,-.423,.144,1.356,.114,wood)
    }
    block(g,0,1.523,-.348,1.421,.136,.498,brown)
    patch(g,0,1.413,-.231,[[-.536,.587],[.517,.587],[.41,.062],[.101,-.192],[-.16,-.191],[-.437,.092]],'#ca8a4e')
    block(g,0,1.902,-.202,1.128,.094,.461,brown)
    block(g,0,1.061,-.046,.36,.232,.348,wood)
    return {bin:group(g,0,.509,0)}
  })
  const start=step(3,1.171,1.14)
  inFrame(box,-3.169,floor,.156,start)
  const flour=step(4,1.816,2.833)
  if(flour>0){
    const m=s.use('heap',g=>{
      const fold=folds(s.H,.628)
      fold(g,0,0,0,whiteFlour,[[0,.571,.349],[.095,.561,.288],[.232,.358,.241],[.473,.161,.102],[.507,.033,.034]])
    })
    inFrame(m,-3.169,.557,.161)
    m.scale.y=flour
    const g=s.use('grist',g=>{
      for(let i=0;i<17;i++)disk(g,0,0,0,.063,.144,whiteFlour)
    })
    g.children.forEach((m,i)=>{
      const q=(t*2.811+i*.618)%1
      inFrame(m,-3.169+.117*cos(4*i+3*t)*q,1.159-.57*q,.131+.071*sin(i*5),ease(flour,0,.221)*(1-ease(flour,.871,1)),.117*sin(i*3.941))
    })
  }
  d.joy=.706*flour
  reach(d,-1,s.beat(5,.121,.886),1.169)
}


const tableY=.966,ovenX=2.864,ovenZ=-.376
function windowGroup(s,visible,peep=false){
  const sill=.437
  const z=-1.676
  foreground(s,'window sill '+s.page,[[.52,sill],[.98,sill],[.98,.782],[.519,.782]],-.848)
  foreground(s,'geranium '+s.page,[[.574,.332],[.586,.303],[.613,.304],[.637,.346],[.634,.471],[.578,.459]],-.708)
  return friends.map((ch,i)=>{
    const u=visible(i)
    const p=s.sight(.653+.091*i,sill,z)
    const size=[1.171,1.006,.904][i]
    const o=bird(s,ch,p.x,z,-.396-.046*i,size)
    o.y=p.y-o.size*size*(.653+1.477*(1-u))
    o.absent=u<=0
    o.lean=.145
    o.nod+=.327
    o.tilt+=.073*sin(3.977*s.t+2.346*i)
    for(const d of sides){
      const p=s.sight(.652+.092*i+d*.021,.431,z+.551)
      grasp(o,d,p,ease(u,.725,1))
    }
    return o
  })
}
function echo(o,n){
  const t=o.phase+n
  o.focus+=.073*sin(t)
  o.nod+=.054*cos(1.241*t)
}
function worktop(s,key,x,z,w,linen=false,h=tableY,depth=1.146){
  const dye=linen?'#fffbdf':'#bf7940'
  const paint=(o,a,r,l)=>{
    if(linen){
      const m=.174
      for(let i=0;i<w/m;i+=2)r('#a2cee2',-w/2+i*m,0,m,depth)
      for(let i=0;i<depth/m;i+=2){
        r('#afd8ed',-w/2,i*m,w,m)
        for(let j=0;j<w/m;j+=2)r('#458cc4',-w/2+j*m,i*m,m,m)
      }
    }else for(let i=1;i<=4;i++){
      const y=depth*.213*i
      l('#863d2c',.017,[-w/2,y],[w/2,y])
      l('#d99051',.016,[-w/2,y+.017],[w/2,y+.017])
      for(let j=0;j<4;j++)o('#73412542',w*.446*cos(i*1.216+j*1.449),y-.097,.143,.014)
    }
  }
  const g=s.use('kitchen worktop '+key,g=>{
    for(const d of sides)for(const b of sides)block(g,d*(w*.5-.246),0,b*(depth*.5-.13),.133,h-floor-.106,.168,brown)
    if(w>4){
      block(g,0,.173,-depth*.366,w-.427,.112,.148,brown)
      if(w>8)for(const d of sides)block(g,d*w*.189,0,depth*.353,.153,h-floor-.106,.141,brown)
    }
    block(g,0,h-floor-.216,0,w-.18,.206,depth,brown)
    board(g,0,h-floor,depth*.5,w,depth,dye,paint).rotation.x=-pi/2
    board(g,0,h-floor-(linen?.396:.137),depth*.5+.029,w,linen?.391:.132,dye,paint)
    if(linen)for(const d of sides)board(g,d*w/2,h-floor-.362,0,depth,.367,dye,paint).rotation.y=pi/2
  })
  inFrame(g,x,floor,z)
  return g
}
function oven(s,opening,fire){
  const g=s.use('bread oven',g=>{
    const fold=folds(s.H,.453)
    const black='#453939',iron='#655c59',hot='#ac391f'
    block(g,0,.099,-.534,1.938,1.646,.321,black)
    block(g,0,.201,-.224,1.956,.211,1.115,steel)
    for(const d of sides){
      block(g,d*.867,.19,-.101,.221,1.527,1.073,iron)
      block(g,d*.744,0,.079,.201,.311,.416,steel)
      for(const y of [.307,1.632])disk(g,d*.872,y,.449,.043,.044,'#31262a')
    }
    block(g,0,1.667,-.041,2.056,.137,1.134,black)
    block(g,0,1.798,-.04,2.207,.069,1.141,iron)
    fold(g,.951,1.853,-.237,steel,[[0,.158,.179],[.086,.174,.187],[.123,.148,.157],[.611,.133,.16]])
    block(g,.994,2.404,-.256,.348,.083,.349,black)
    const firebox=group(g)
    block(firebox,0,.401,-.288,1.489,.958,.227,hot)
    block(firebox,0,.598,-.031,1.528,.078,.839,'#39232a')
    for(let i=-4;i<=4;i++){
      const log=group(firebox,.146*i,.542,.26)
      disk(log,0,0,0,.127,.079,i%2?'#e55c26':red)
      disk(log,0,.021,.025,.044,.033,gold)
    }
    const arch=soft([[-.747,0],[-.767,.644],[-.63,.941],[-.379,1.097],[0,1.156],[.392,1.089],[.612,.938],[.773,.609],[.738,0]],1)
    const front=group(g,0,.409,.462)
    patch(front,0,0,.016,arch,'#38333b')
    patch(front,0,.071,.043,arch.map(([x,y])=>[x*.913,y*.867]),iron)
    patch(front,0,.525,.071,arch.map(([x,y])=>[x*.547,y*.352]),black)
    for(const d of sides)trim(front,.721*d,.139,.118,.142,.061,black)
    const lamp=disk(front,0,.649,.098,.269,.107,'#f18437')
    const handle=group(front,.565,.378,.118)
    trim(handle,0,0,.021,.072,.337,'#c27a2f',.296)
    disk(handle,-.043,.148,.056,.068,.067,honey)
    disk(g,0,1.571,-.423,.731,.273,hot)
    for(const d of sides){
      const shape=[[0,0],[.398,.076],[.571,.168],[.709,.359],[.739,.629],[0,.63]].map(([x,y])=>[x*d,y])
      patch(g,0,1.498,.463,shape.map(([x,y])=>[x,-y]).concat([[d*.795,-.63],[d*.795,.18],[0,.188]]),iron)
    }
    return {front,firebox,handle,lamp}
  })
  inFrame(g,ovenX,floor,ovenZ)
  const {front,firebox,handle,lamp}=g.userData.parts
  front.rotation.x=1.472*opening
  lamp.scale.setScalar(fire*(.86+.086*sin(11.174*s.t)))
  firebox.visible=fire>.079
  if(fire>.03){
    for(let i=-1;i<=1;i++)flame(s,'ember '+i,V(ovenX+.521*i,.687,ovenZ-.311),fire*(1.163+.426*sin(5.09*s.t+1.357*i)))
    steam(s,'smoke',V(ovenX+.987,2.493,ovenZ-.243),.667*fire,.643,2.41)
  }
  return handle.localToWorld(V(-.041,.079,.077))
}
function pan(s,p,k=1){
  const g=s.use('greased tin',g=>{
    const fold=folds(s.H,.216)
    fold(g,0,0,0,steel,[[0,.477,.223],[.039,.518,.237],[.19,.558,.298],[.211,.573,.301]])
    block(g,0,.186,0,1.19,.032,.688,'#897e78')
    block(g,0,.215,0,1.062,.014,.54,'#373035')
    block(g,0,.007,-.13,.988,.029,.346,'#51484b')
    const butter=trim(g,0,.242,.21,.793,.082,'#ffc748')
    butter.rotation.x=-.916
    return {butter}
  })
  return inFrame(g,...p.toArray(),k)
}
function bun(s,key,p,k=1,baked=1,flat=0){
  const g=s.use('round loaf '+key,g=>{
    const fold=folds(s.H,.969)
    fold(g,0,0,0,baked?'#d48430':'#ffde99',[[0,.484,.287],[.063,.604,.349],[.192,.567,.327],[.314,.476,.249],[.423,.251,.166],[.462,.086,.073]])
    for(let i=-1;i<=1;i++)patch(g,.226*i,.294-.041*Math.abs(i),.296-.016*i*i,soft([[-.107,-.156],[-.076,-.061],[.003,.051],[.105,.12],[.073,.004],[.005,-.101]],1),shell,null,i*.39).rotation.x=-.587
    for(let j=0;j<11;j++)disk(g,.517*sin(j*2.911),.127+.041*sin(j*3.149),.278+.076*cos(j*2.911),.019,.008,'#fbcb83')
  })
  inFrame(g,...p.toArray(),k)
  g.scale.y*=1-.381*flat
  g.scale.x*=1+.186*flat
  return g
}
function pitcher(s,key,p,k=1,turn=0){
  const g=s.use('pitcher '+key,g=>{
    const fold=folds(s.H,.882)
    fold(g,0,0,0,blue,[[0,.139,.132],[.053,.189,.146],[.182,.215,.162],[.339,.123,.119],[.424,.107,.109],[.476,.144,.118]])
    const ear=bentStrip(fold,g,blue,15,()=>.031)
    ear(V(.109,.401,0),V(.429,.514,0),V(.402,.126,0),V(.171,.12,0))
    disk(g,0,.168,.166,.151,.104,aqua)
    patch(g,-.097,.379,0,soft([[-.038,.009],[-.144,.107],[.039,.089],[.07,.016]],1),blue)
    disk(g,0,.473,0,.146,.117,'#284155').rotation.x=-pi/2
  })
  return inFrame(g,...p.toArray(),k,turn)
}
function stream(s,key,p,q,w,n=14,dye=aqua){
  if(w<=0)return
  const g=s.use('stream '+key,g=>{
    for(let j=0;j<n;j++)disk(g,0,0,0,j%2?.031:.023,.077,j%3?dye:whiteFlour)
  })
  g.children.forEach((m,j)=>{
    const u=(2.639*s.t+j/n)%1
    const v=p.clone().lerp(q,u)
    v.y+=.107*arc(u)
    v.x+=.051*sin(j*2.816)
    inFrame(m,...v.toArray(),w)
  })
}
function mixing(s,p,flour,knead,push){
  const g=s.use('blue mixing bowl',g=>{
    const fold=folds(s.H,.98)
    fold(g,0,0,0,blue,[[0,.293,.219],[.062,.423,.281],[.199,.564,.317],[.319,.622,.406]])
    fold(g,0,.236,0,aqua,[[0,.603,.392],[.049,.629,.409]])
    fold(g,0,.311,0,'#22528c',[[0,.639,.427],[.043,.643,.428]])
    const powder=group(g,0,.336,0)
    fold(powder,0,0,0,whiteFlour,[[0,.587,.326],[.062,.534,.288],[.227,.333,.268],[.354,.107,.096],[.372,.024,.026]])
    return {powder}
  })
  inFrame(g,...p.toArray())
  const f=g.userData.parts.powder
  f.visible=flour>.005&&knead<.993
  f.scale.y=.036+.981*flour*(1-knead)-.037*push
}
function butter(s,p,k){
  const g=s.use('butter',g=>{
    block(g,0,0,0,.371,.148,.248,'#ffd85e')
    block(g,0,.139,0,.386,.023,.256,'#ffe991')
    for(const d of sides)trim(g,d*.058,.091,.128,.014,.107,grain)
  })
  return inFrame(g,...p.toArray(),k)
}
function mixDough(s){
  const {t,at,step,over,beat}=s
  const d=bird(s,'d',-.635,-.225,.596,1.131)
  worktop(s,'baking',-1.011,.772,4.524)
  const door=step(8,.682,-.447)*(1-step(8,.724,2.169))
  oven(s,door,.163+.581*step(8,.483,1.897))
  const company=windowGroup(s,i=>1-step(3,.652,-.136+.227*i))
  for(const [i,o] of company.entries()){
    const w=beat(2,.046,.837,.112)
    o.focus+=.391*w*sin(t*12.811+i*.234)
    o.shut=.771*w
    o.y+=.134*w
    o.nod+=.087*w
    o.prone=.142*w
  }
  d.nod-=.344*beat(1)
  reach(d,1,beat(1,.227,.926),1.457)
  d.tilt+=.114*beat(2)
  const kids=chicks.map((ch,i)=>bird(s,ch,[-2.966,.921,-1.897][i],i===2?1.204:.438,i===1?-1:1,1.216,tableY))
  const [a,b,c]=kids
  for(let i=0;i<3;i++){
    const k=kids[i]
    k.nod-=.356*beat(3,.483,.964)
    hopChick(k,s.progress(4,.733,-.043+i*.163))
  }
  pivot(d,-.525,over(3,.29,.725))
  d.nod+=.333*beat(3,.681,.979)
  reach(d,-1,beat(3,.665,.989),1.119)
  const fetch=over(5,.043,.936)
  go(a,-1.461,.703,fetch,.977)
  go(b,.273,.723,fetch,-1.095)
  const pour=step(6,.517,-.417)*(1-step(6,.57,.602))
  const toss=step(6,.477,-.286)*(1-step(6,.681,.843))
  const bowl=V(-.583,tableY,.658)
  const flour=step(6,.431,-.13)
  const knead=step(6,1.513,.367)
  const push=Array.from({length:9},(_,i)=>pulse(t,at(6)+.556+.519*i-.046,at(6)+.556+.519*i+.046,.172)).reduce((a,b)=>Math.max(a,b),0)
  const down=Math.min(1,beat(6,.157,.973,.426)+.339*beat(7,0,.125,.041))
  mixing(s,bowl,flour,knead,push)
  const back=over(6,.361,.803)
  go(a,-2.845,.522,back,.966)
  go(b,.563,.385,back,-1.144)
  const clear=step(6,1.289,2.744)
  go(b,.538,1.956,clear,-.988)
  b.y=mix(tableY,floor,ease(clear,.469,.964))
  jump(b,clear,.51)
  go(b,-.675,1.931,step(7,1.341,.166),.811)
  b.nod-=.393*clear
  for(const side of sides)arm(b,side,.737,1.085,.196,arc(clear),'open')
  pivot(d,.064,over(5,.334,.735))
  d.nod+=.244*down
  d.lean+=.137*down+.113*push-.186*(pour+toss)*.5
  d.down+=.047*push
  d.tilt+=.052*sin(6.05*t)*down
  d.joy=.374*down
  for(const [i,o] of [a,b].entries()){
    const f=i?toss:pour
    const w=step(5,.653,.033+i*.189)*(1-step(6,.914,1.116))
    const dir=i?-1:1
    const angle=sin(o.yaw)
    const p=V(o.x+.335*dir,tableY+.071+.254*w+.251*f,o.z+.143)
    if(i)p.lerp(V(.785,tableY+.053,.389),step(6,.63,1.757))
    const h=p
    o.lean+=.282*f
    for(const side of sides)grasp(o,side,h.clone().add(V(.13*side*cos(o.yaw)+f*dir*.046,.139-.101*f,-.124*side*angle)),w)
    const k=1-.376*back
    if(i===0){
      const pack=bag(s,'flour',h,.554*k,1,true)
      pack.rotation.z=-1.613*pour
      const mouth=pack.localToWorld(V(0,.673,0))
      stream(s,'powder',mouth,bowl.clone().add(V(-.081,.532,0)),pour,19,whiteFlour)
    }else{
      const bottle=pitcher(s,'water',h,.915*k,1.536*toss)
      stream(s,'water',bottle.localToWorld(V(-.174,.45,0)),bowl.clone().add(V(.097,.569,.088)),toss)
    }
  }
  const roll=step(7,.733,-.462)
  const buttering=roll*(1-step(8,.857,-.595))
  d.x+=.338*buttering
  d.z+=.141*buttering
  d.lean+=.189*buttering
  const into=step(8,1.07,-.623)
  const travel=step(8,1.103,.419)
  const move=step(8,.66,1.521)
  const panPos=V(.49,tableY,.911).lerp(V(2.337,1.031,.849),travel)
  panPos.lerp(V(ovenX,.789,ovenZ-.032),move)
  panPos.y+=.139*arc(travel)+.081*arc(move)
  const tin=pan(s,panPos)
  tin.userData.parts.butter.visible=over(7,.182,.912)>0
  tin.userData.parts.butter.scale.x=over(7,.182,.912)
  const pat=beat(7,.246,.851,.393)
  go(c,-1.621,1.017,over(7,0,.417),.944)
  const wax=step(7,.754,-.156)
  const fly=V(c.x+.141,tableY+.23,1.145)
  const swipe=panPos.clone().add(V(.282*sin(10.423*t),.248,-.071))
  const butterPos=fly.clone().lerp(swipe,wax)
  butterPos.y+=.487*arc(wax)
  arm(c,1,.329,.883,.361,1-over(7,.226,.42))
  if(t<at(8))butter(s,butterPos,.627*(1-over(7,.691,.94)))
  const start=bowl.clone().add(V(0,.329,0))
  const p=start.clone().lerp(panPos.clone().add(V(0,.206,0)),into)
  p.y+=.312*arc(into)
  if(knead>.001)bun(s,'soft dough',p,.807*ease(knead,0,.376),0,push*.932+.167*into)
  for(const dir of sides){
    const atDough=bowl.clone().add(V(dir*(.23+.102*push),.743-.219*push,.132))
    grasp(d,dir,atDough,down)
  }
  arm(d,1,.672,1.024,.427,roll*.56)
  grasp(d,1,butterPos,pat)
  const carry=step(8,.328,-.901)
  const load=step(8,.369,.227)
  go(d,1.648,-.048,step(8,2.146,-.583),.842)
  pivot(d,.226,.833*arc(s.progress(8,2.246,-.647)))
  d.lean+=.143*into*(1-travel)-.128*travel
  d.nod+=.226*carry*(1-travel)+.142*travel
  if(carry>0)for(const dir of sides){
    const target=p.clone().add(V(.331*dir,.121,-.089))
    target.lerp(panPos.clone().add(V(.391*dir*cos(d.yaw)-.117*travel,.079,-.092-.369*dir*sin(d.yaw))),load)
    grasp(d,dir,target,carry*(1-ease(move,.067,.57)))
  }
  for(const o of kids)o.focus+=.132*travel
}



function aromas(s,p,w){
  const end=s.sight(.737,.343,-.927)
  const g=s.use('bakery aroma',g=>{
    for(let i=0;i<6;i++){
      const pts=[]
      for(let j=0;j<13;j++){
        const u=j/12
        pts.push([.057*sin(6.477*u)-.048*sin(pi*u),.634*u])
      }
      for(let j=12;j>=0;j--){
        const u=j/12
        pts.push([.057*sin(6.477*u)+.048*sin(pi*u)+.012,.634*u])
      }
      patch(g,0,0,0,soft(pts,1),i%2?whiteFlour:'#ffdf90')
    }
  })
  g.children.forEach((m,i)=>{
    const u=(s.t*.441+i/6)%1
    const q=p.clone().lerp(end,u)
    q.y+=.387*arc(u)
    q.x+=.271*sin(i*.728+u*7.057)
    inFrame(m,...q.toArray(),Math.sqrt(arc(u))*w,-.464*arc(u)+.314*cos(u*9.463))
  })
}
function plate(s,key,p,k=1){
  const m=s.use('plate '+key,g=>{
    const fold=folds(s.H,.98)
    fold(g,0,0,0,ivory,[[0,.582,.387],[.034,.783,.491],[.089,.817,.542],[.114,.823,.549]])
    fold(g,0,.087,0,blue,[[0,.825,.556],[.035,.823,.554]])
    fold(g,0,.104,0,whiteFlour,[[0,.803,.548],[.024,.773,.512]])
  })
  return inFrame(m,...p.toArray(),k)
}
function bake(s){
  const {t,step,over,beat}=s
  const d=bird(s,'d',.24,.467,1.096,1.189)
  const youth=line(s,-2.761,.962,1.136,1.218,.911)
  const door=step(4,.793,-.686)
  oven(s,door,1-.568*step(4,1.604,.095))
  d.seat=1-step(3,.93,.258)
  d.tilt+=.119*beat(1,.312,.844)
  d.nod+=.217*beat(1,.236,.822)
  pivot(d,-.943,over(2,.147,.713))
  reach(d,-1,beat(3,0,.676),1.41)
  const walk=step(3,1.729,-.047)
  go(d,1.674,.637,walk,1.136)
  d.lean+=.114*door
  const slide=step(4,1.234,.127)
  const take=step(4,1.133,1.26)
  const wait=step(4,1.47,2.241)
  const rack=V(ovenX,.781,ovenZ-.051)
  const panPos=rack.clone().lerp(V(2.352,.811,1.209),slide)
  const baking=step(1,2.973,.297)
  const tin=pan(s,panPos)
  tin.userData.parts.butter.visible=take<1
  tin.userData.parts.butter.scale.x=1-take
  const lift=step(4,.791,.672)
  go(d,-.215,.389,wait,.17)
  const hot=V(d.x+.077,1.069,d.z+.789)
  const loaf=panPos.clone().add(V(0,.197,0))
  loaf.lerp(hot,take)
  loaf.y+=.246*arc(take)
  for(const d1 of sides){
    const p=loaf.clone().add(V(.424*d1,.129,0))
    p.lerp(panPos.clone().add(V(.426*d1,.119,.134)),1-lift)
    grasp(d,d1,p,step(4,.661,.859))
  }
  d.nod+=.284*take
  d.joy=.841*take
  if(take>.376){
    // Leave the empty tin on the lowered door.
    const v=take
    plate(s,'hot',loaf.clone().add(V(0,-.106,.024)),.839*ease(v,.376,.862))
  }
  const airy=bun(s,'brown',loaf,.833+.173*baking,1,1-baking)
  if(take>.999)s.after(()=>{
    const p=between(d)
    if(p.distanceTo(loaf)<.514){
      airy.position.copy(p).add(V(0,-.041,.028))
      plate(s,'hot',p.clone().add(V(0,-.112,.02)),.839)
    }
  })
  for(const [i,o] of youth.entries()){
    o.nod-=.133+.184*beat(2)
    hopChick(o,s.progress(2,.912,.056+.217*i))
    hopChick(o,s.progress(4,.806,.08+.192*i))
    go(o,-2.494+i*.679,1.027,over(1,.25,.986),1.172)
    go(o,-2.978+i*.744,.958,over(4,.414,.806),1.176)
    o.joy=.834*wait
  }
  const scent=step(4,.683,3.182)
  steam(s,'baking',loaf.clone().add(V(0,.392,0)),.92*slide*(1-scent),.653)
  if(scent>0)aromas(s,loaf.clone().add(V(0,.364,0)),scent)
  if(t>s.at(5)-.211){
    for(const [i,o] of windowGroup(s,i=>step(5,.912,.038+.649*i)).entries()){
      const sniff=Math.max(0,...[0,1,2].map(j=>arc(s.progress(5,.413,.836+i*.896+j*2.699))))
      o.nod+=.244*sniff-.217
      o.focus-=.216
      o.lean+=.096*sniff
      o.ear=sniff
      o.shut=sniff
      o.tilt-=.078*sniff
      o.joy=.459
    }
  }
}
function crumb(s,key,p,k,rot=0){
  const g=s.use('crust '+key,g=>{
    const shape=soft([[-.19,-.097],[-.183,.166],[-.062,.203],[.101,.183],[.177,.113],[.162,-.136],[-.073,-.181]],1)
    patch(g,0,0,0,shape,crust)
    patch(g,0,0,.035,shape.map(([x,y])=>[x*.833,y*.794]),oatmeal,(o,a,r,l)=>{
      o('#eeb662',-.052,.043,.021);o('#e0a041',.071,-.033,.014)
    })
  })
  return inFrame(g,...p.toArray(),k,rot)
}
const oatmeal='#ffebb9'
function supper(s){
  const {step,over,beat,t,at}=s
  worktop(s,'checked',-.279,.691,5.737,true,.896,1.399)
  const d=bird(s,'d',-1.797,-.148,.451,1.308)
  const company=windowGroup(s,i=>step(1,.619,.338+.228*i))
  const kids=line(s,-.356,-.242,-.713,1.214,1.107,.791)
  const hunger=step(5,1.417,.339)
  for(const [i,o] of company.entries()){
    const w=beat(i+2,.058,.752,.204)
    o.y+=.127*w
    o.nod-=.213*w
    o.joy=(.413+.573*w)*(1-hunger)
    o.sad=.821*hunger
    o.shut=.881*beat(5,.263+i*.277,.399+i*.273)
    if(w>0){
      reach(o,i===2?1:-1,w,1.513)
      o.bite=.492*w
    }
    o.y-=.186*step(8,1.317,.17+i*.438)
    o.tilt-=.196*beat(8,.213,.847)
  }
  const asking=beat(1,.106,.94)
  const gesture=beat(5,.157,.826)
  d.focus+=.361*step(1,.434,.18)
  d.nod-=.307*step(1)*(1-step(6))
  reach(d,1,asking,1.412)
  d.angry=.33*gesture
  d.focus+=.264*sin(6.948*t)*gesture
  arm(d,-1,.132,1.131,.634,gesture)
  reach(d,1,gesture*(.724+.237*cos(3.913*t)),1.334)
  arm(d,1,.668,.918,.38,beat(6,.346,.896))
  d.nod+=.262*over(6,.086,.72)
  const loaf=V(-1.459,1.058,.88)
  plate(s,'sliced',V(loaf.x,.908,loaf.z),.917)
  const eaten=step(7,4.531,.021)
  const sharing=step(6,.834,2.027)
  const bread=bun(s,'sliced',loaf,1-.22*sharing-.366*eaten)
  bread.scale.x*=1-.212*eaten
  const chips=[loaf.clone().add(V(.359,.093,.343))]
  for(const [i,k] of kids.entries()){
    const x=k.x
    const platePos=V(x,.916,.796)
    const stool=s.use('stool '+i,g=>{
      block(g,0,0,0,.581,.69,.411,wood)
      block(g,0,.621,0,.762,.124,.676,brown)
    })
    inFrame(stool,x,floor,-.216)
    plate(s,'small '+i,platePos,.549)
    const hold=step(6,.556,2.493+.239*i)
    const p=loaf.clone().lerp(platePos.clone().add(V(0,.138,0)),hold)
    p.y+=.414*arc(hold)
    if(hold<1)crumb(s,'pass '+i,p,.764*hold,-.714)
    k.focus-=.153*beat(1)
    k.joy=.629*sharing
    k.nod-=.147*(1-sharing)
    chips.push(platePos.clone().add(V(0,.149,0)))
  }
  const wake=at(7)+.681
  for(const [i,o] of [d,...kids].entries()){
    const when=wake+[0,.703,1.402,2.094][i]
    const bite=ease(t,when-.356,when)
    const chew=pulse(t,when-.08,when+.419,.203)
    const end=ease(t,when+.093,when+.474)
    const p=chips[i]
    if(i){
      const lower=arc(ease(t,when-.594,when+.538))
      const take=ease(t,when-.643,when-.227)
      o.nod+=.156*lower
      o.lean+=.162*lower
      o.down+=.031*lower
      o.bite=chew
      const release=ease(t,when+.251,when+.711)
      pivot(o,-.191,take*(1-release))
      for(const d of sides)arm(o,d,.181,.763,.498,take*(1-release))
      if(end<1&&t>=at(6)+3.049+.239*(i-1))s.after(()=>{
        const u=p.clone().lerp(between(o),take).lerp(tip(o),.714*bite)
        crumb(s,'little '+i,u,.771*(1-end),.137*i)
      })
    }else{
      const raise=step(7,.767,-.493)*(1-step(7,.731,3.878))
      arm(o,-1,.116,1.343,.631,raise)
      o.nod+=.117*chew+.196*step(8)
      o.joy=.774*step(7,1.038,.233)
      o.bite=chew+.837*beat(7,.727,.914)
      if(raise>0)s.after(()=>{
        const q=p.lerp(wrist(o,-1),raise)
        q.lerp(tip(o),bite*(.149+.614*chew+.584*beat(7,.696,.892)))
        crumb(s,'hen',q,1.09-.367*end-.723*step(7,.573,3.522),-.412)
      })
    }
  }
  for(let j=0;j<6;j++)sprinkle(s,'crumbs '+j,-1.35+.993*(j%4),1.077,1.106,s.progress(7,.613,.684+.699*j),honey,4,.287,.29)
}


const scarlet='#dd3e29',cheddar='#ffcd35',salad='#88b730'
function item(g,fold,type){
  if(type==='lettuce'){
    for(let i=-2;i<=2;i++){
      const p=group(g,0,-.184,-.019*i)
      const pts=[]
      for(let j=0;j<30;j++){
        const a=j*pi/15,r=.179+.021*cos(a*7)
        pts.push([r*sin(a),.201+1.326*r*cos(a)])
      }
      patch(p,0,0,0,soft(pts,1),i%2?salad:'#6a9c2d',(o,a,r,l)=>{
        l('#dbe879',.017,[0,0],[0,.36])
        for(let i=0;i<3;i++)l('#dbe879',.011,[-.089,.173+i*.063],[0,.104+i*.069],[.1,.152+i*.053])
      })
      p.rotation.z=.481*i
    }
  }else if(type==='cheese'){
    patch(g,0,0,0,soft([[-.319,-.139],[-.316,.287],[.302,.049],[.301,-.162]],1),cheddar,(o)=>{
      for(const [x,y,r] of [[-.213,.152,.06],[-.074,-.028,.077],[.171,-.041,.051],[-.288,-.059,.044]])o('#d68d27',x,y,r,r)
    })
    patch(g,0,0,-.018,[[-.312,.282],[-.272,.363],[.307,.128],[.304,.045]],'#ffe286')
  }else if(type==='egg'){
    fold(g,0,0,0,whiteFlour,[[-.207,.081,.092],[-.12,.181,.158],[.087,.168,.172],[.224,.091,.106],[.264,.032,.026]])
    disk(g,0,-.03,.161,.116,.115,honey)
  }else{
    fold(g,0,0,0,scarlet,[[-.233,.083],[-.168,.196],[.012,.267],[.174,.226],[.209,.12]])
    for(let j=0;j<5;j++)patch(g,0,.189,.063,leaf(.071,.243),'#4d8530').rotation.set(.182+.946*sin(j),0,(j-2)*1.06)
    disk(g,-.096,.089,.228,.046,.026,'#ff8a69').rotation.z=.459
  }
}
function grocery(s,key,p,type,k=1,tilt=0){
  const g=s.use('grocery '+key,g=>item(g,folds(s.H),type))
  return inFrame(g,...p.toArray(),k,tilt)
}
function card(s,index,x,u,select){
  if(u<=0)return
  const ink=index%2?'#bd7345':'#ac6946'
  const g=s.use('recipe card '+index,g=>{
    const back=soft(rect(1.186,1.34,0,-.67),1)
    patch(g,0,-.053,-.035,back,ink)
    patch(g,0,0,0,back,'#fce7bf',(o,a,r,l)=>{
      for(const d of sides){
        l('#e3aa72',.017,[d*.53,-.552],[d*.53,.553])
        for(let i=-4;i<=4;i++)o(ink,.09*i,d*.599,.016)
      }
    })
    trim(g,0,.662,.042,.132,.229,brown,.091)
    if(index===1){
      const stalk=tuft(g,honey,.663)
      stalk.position.set(-.132,-.458,.166);stalk.rotation.z=-.197
    }
  })
  const k=.933*ease(u,0,.363)+.081*select
  const p=V(x,3.437+.082*select+1.827*(1-u),.318)
  inFrame(g,...p.toArray(),k,.087*arc(u)*(index%2?1:-1))
  if(index===0||index===2)bag(s,'card '+index,p.clone().add(V(0,-.332*k,.296)),k*1.057,1,index===2)
  if(index===3)bun(s,'card',p.clone().add(V(0,-.216*k,.203)),.793*k)
  cord(s,'hanger '+index,V(x,4.986,.271),p.clone().add(V(0,.601*k,.047)),.021,wood)
}
function bring(s){
  const {over,step,t,beat}=s
  const d=bird(s,'d',-2.451,.503,.606,1.118)
  const youth=line(s,-4.036,1.358,.889,1.141,.714)
  const up=over(1,.119,.694)
  d.joy=.66*up
  for(const dir of sides)arm(d,dir,.416,.831+.228*up,.641,1)
  s.after(()=>{
    const p=between(d)
    plate(s,'morning',p,.792)
    bun(s,'morning',p.clone().add(V(0,.079,0)),.929)
  })
  const visitors=['c','a','e']
  for(const [i,ch] of visitors.entries()){
    const carry=['tomato','cheese','lettuce'][i]
    if(t<s.at(2)-.181)continue
    const o=bird(s,ch,5.684+i*1.011,.217+.064*i,-1.197,1.111)
    const run=step(2,3.875,.467+.548*i)
    o.absent=run<=0
    go(o,-.205+i*1.562,.429,run,-.747)
    o.lean+=.183*arc(run)
    const lift=beat(i+3,.274,.932,.238)
    o.joy=.441+.373*lift
    o.ear=lift
    o.tilt+=.123*lift
    const notice=step(8,1.067,.841+.089*i)
    o.nod-=.301*notice
    o.focus+=.143*lift
    pivot(o,-.342,notice)
    both(o,.226,.959+.263*lift,.557,1)
    if(!o.absent)s.after(()=>{
      const p=between(o)
      grocery(s,'carry '+i,p.clone().add(V(0,.041,.081)),carry,1.029+.131*lift,.138*sin(t*3.313)*arc(run))
    })
  }
  for(const [i,k] of youth.entries()){
    k.focus+=.314*step(2,.781)
    k.nod-=.261*step(8)
    hopChick(k,s.progress(6,.793,.071+i*.347))
    k.joy=.67*step(6)
  }
  d.surprise=.781*beat(2,.209,.713)
  d.joy*=1-beat(2)
  const listen=beat(7)
  d.tilt+=.136*listen
  d.focus+=.286*beat(5)
  d.nod-=.293*step(8,.739,.489)
  for(let i=0;i<4;i++){
    const u=step(9,.616,-1.071+.652*i)
    const select=beat(9,i*.235,i*.235+.211)
    card(s,i,(i-1.5)*1.626,u,select)
    if(select>0){
      d.look=-1+i*.62
      d.focus=.049+.193*i
    }
  }
}

// Each filling starts in the cook's hands. Keep the detail visible on the
// upper face as the layer turns flat on the plate.
function sliceOfBread(g,fold){
  fold(g,0,0,0,'#bd682e',[[0,.649,.405],[.047,.693,.437],[.142,.693,.437],[.164,.662,.423]])
  patch(g,0,.171,0,soft([[-.674,-.373],[.674,-.373],[.614,.196],[.701,.316],[.593,.412],[.067,.392],[-.437,.434],[-.724,.366],[-.607,.219]],1),oatmeal,(o)=>{
    for(let i=0;i<29;i++)o('#e5b573',.553*cos(4.73*i),.302*sin(1.147*i),.008+i%5*.004,.014)
  }).rotation.x=-pi/2
  patch(g,0,.074,.438,soft([[-.573,-.051],[.568,-.051],[.579,.063],[-.552,.069]],1),'#e29b52')
}
function lettuce(g){
  for(let i=-2;i<=2;i++){
    const m=group(g,i*.295,.076,0)
    const points=[]
    for(let j=0;j<48;j++){
      const a=j*pi/24,r=1+.097*cos(a*11)
      points.push([.248*r*sin(a),.485*r*cos(a)])
    }
    patch(m,0,0,0,soft(points,1),i%2?salad:'#619c36',(o,a,r,l)=>{
      l('#d2e777',.023,[0,-.459],[0,.423])
      for(let j=-2;j<=2;j++)l('#d6e782',.013,[-.137,.118+.116*j],[0,.117*j],[.159,.118+.116*j])
    }).rotation.x=-pi/2
    m.rotation.set(-.083-.043*sin(i),.069*i,.272*sin(i+.129))
    const flap=patch(m,0,-.006,.415,soft([[-.172,.029],[-.086,.053],[.183,.029],[.124,-.086],[.069,-.049],[.014,-.119],[-.057,-.053],[-.108,-.113]],1),i%2?'#9fc645':'#71aa29')
    flap.rotation.x=-.601
  }
}
function rounds(g,egg,fold){
  for(let i=-1;i<=1;i++){
    const m=group(g,i*.474,0,.176-.065*Math.abs(i))
    const c=egg?whiteFlour:scarlet
    fold(m,0,0,0,c,[[0,.213,.296],[.087,.233,.307],[.109,.207,.276]])
    disk(m,0,.115,0,.204,.28,egg?whiteFlour:'#ff6b43',(o,a,r,l)=>{
      if(egg){
        o(honey,0,0,.149,.182)
        o('#ffe384',-.06,.065,.049,.022)
      }else{
        for(let j=0;j<8;j++){
          const b=j*pi/4+.267
          o('#bd281f',.126*cos(b),.172*sin(b),.054,.059)
          o(shell,.126*cos(b),.177*sin(b),.017,.024)
        }
      }
    }).rotation.x=-pi/2
    m.rotation.x=.139
  }
}
function filling(s,j,p,k,turn=0,tilt=0){
  const g=s.use('sandwich layer '+j,g=>{
    if(!j||j===5)sliceOfBread(g,folds(s.H,.271))
    if(j===1)lettuce(g)
    if(j===2||j===4)rounds(g,j===4,folds(s.H,.984))
    if(j===3){
      const fold=folds(s.H,.171)
      fold(g,0,0,0,cheddar,[[0,.743,.428],[.067,.731,.429]])
      patch(g,0,.078,0,soft([[-.748,-.437],[-.699,.417],[.708,.431],[.758,-.462],[.479,-.401]],1),'#ffda58',(o)=>{
        for(let i=0;i<7;i++)o('#f1b120',.149*(i-3),.231*sin(i*1.883),.033+.01*(i%4),.044)
      }).rotation.x=-pi/2
      for(const d of sides)patch(g,d*.524,.028,.432,soft([[-.159,.036],[.152,.036],[.089,-.101],[0,-.062],[-.083,-.145]],1),cheddar)
      g.rotation.y=.048
    }
  })
  inFrame(g,...p.toArray(),k,tilt,j===3?.068:0)
  g.rotation.x=turn
  return g
}
function stack(s){
  const {t,step,beat,progress,at}=s
  worktop(s,'assembly',0,.781,7.568,false,tableY,1.479)
  const x=.093,z=1.024
  const d=bird(s,'d',1.634,-.149,-.21,1.284)
  const adults=[
    bird(s,'e',3.214,-.014,-.287,1.166),
    bird(s,'c',-1.537,-.014,.222,1.228),
    bird(s,'a',-3.091,-.021,.313,1.363)
  ]
  for(const [i,o] of adults.entries()){
    o.z-=.335
    o.y+=.29
    worktop(s,'kitchen stool '+i,o.x,o.z,.866,false,o.y,.679)
  }
  const kids=line(s,-3.282,1.638,.711,1.082,.674,.312)
  worktop(s,'kitchen rail',-2.606,1.682,2.066,false,.312,.314)
  const start=at(3)
  const launched=[start-.657,start-.452,start-.237,at(4)-.66,at(5)-.66]
  const done=step(5,.54,.123)
  const cheers=progress(5,1.178,.634)
  const bump=Math.max(...launched.map(a=>arc(clamp((t-a-.66)/.356))))
  const bottom=V(x,tableY+.176,z)
  const k=1.241
  plate(s,'family',V(x,tableY,z),1.357)
  filling(s,0,bottom,k)
  const to=j=>bottom.clone().add(V(0,k*[0,.184,.284,.409,.493,.614][j]-.024*bump,z*.031))
  const toss=(j,p,r,rot=0,angle=0)=>{
    const u=clamp((t-launched[j-1])/.66)
    const target=to(j),v=arc(u)
    const q=p.clone().lerp(target,u)
    q.y+=v*(.831+.196*(j%3))
    const m=filling(s,j,q,mix(r,k,u),mix(rot,.419,u)*(1-u),.137*v*(j%2?-1:1))
    m.rotation.y+=angle*(1-u)
  }
  // Name, show, then release to the three ascending whistles on the recording.
  for(const [i,o] of adults.entries()){
    const pick=beat(2,.026+.288*i,.231+.288*i,.194)
    const spring=ease(t,launched[i]-.28,launched[i]+.061)
    const land=ease(t,launched[i]+.386,launched[i]+.926)
    const flight=arc(clamp((t-launched[i])/.66))
    o.nod+=.149*(1-spring)-.382*flight+.163*land
    o.lean+=-.085*pick-.063*spring+.124*land
    o.focus+=(i===0?-.37:.317)*land
    o.bite=.36*pick
    o.joy=.416+.373*pick+.213*done
    o.ear=pick
    both(o,.453+.086*pick,.838+.199*pick+.381*spring,.641,1-land)
    hopChick(o,clamp(cheers*1.662-.213*i),.183)
    s.after(()=>{
      const p=between(o)
      toss(i+1,p.add(V(.139*sin(o.yaw),.098,.206)),.727+.109*pick,.479+.167*pick,o.yaw)
    })
    const c=kids[i]
    const u=progress(2,.826,.223+1.139*i)
    c.nod=-.219-.184*flight
    c.focus+=.292*step(2,1.862)
    c.joy=.561
    hopChick(c,u)
    hopChick(c,clamp(cheers*1.71-i*.216),.311)
  }
  const indicate=beat(1,.037,.694)
  const eggShow=beat(3,.02,.81,.374)
  const deliver=step(3,.286,2.811)
  const lower=step(4,.386,-.127)
  const cover=step(4,.474,1.787)
  const release=step(5,.492,-.139)
  d.joy=.484+.408*eggShow
  d.tilt+=.164*indicate-.091*eggShow
  d.nod+=.266*indicate+.101*eggShow+.168*release
  d.focus-=.184*beat(2)
  d.lean+=.139*deliver-.109*lower+.156*cover-.118*release
  const right=V(2.352,tableY+.107,.631)
  plate(s,'lid',V(right.x,tableY,.678),.867)
  const take=step(4,.691,.562)
  const prep=step(4,.453,.177)
  const home=V(1.359,tableY+.083,.836)
  plate(s,'egg',V(home.x,tableY,.855),.564)
  const lift=step(3,.563,-.119)
  const reachEgg=step(3,.483,-.572)
  const target=home.clone().add(V(.018*lift,.641*lift+.204*deliver,.028))
  const target2=right.clone().add(V(-.563*take,.564*take+.231*cover,0))
  reach(d,-1,indicate,1.282)
  for(const side of sides){
    grasp(d,side,target.clone().add(V(.338*side,0,0)),reachEgg*(1-lower))
    grasp(d,side,target2.clone().add(V(.412*side,0,0)),prep*(1-release))
    arm(d,side,.542,1.683+.114*sin((t-at(5))*7.144),.164,done,'open')
  }
  s.after(()=>{
    toss(4,home.clone().lerp(between(d),reachEgg),.655+.134*lift,.534*lift)
    toss(5,right.clone().lerp(between(d),prep),.776+.153*take,.282*take)
  })
  if(done>0)sparks(s,'crust glints',V(x,1.961,1.297),progress(5,2.24,.124),1.194,11)
}

function cup(s,key,p,k,filled){
  const g=s.use('cup '+key,g=>{
    const fold=folds(s.H,.991)
    fold(g,0,0,0,blue,[[0,.131],[.038,.139],[.267,.163],[.291,.158]])
    fold(g,0,.206,0,ivory,[[0,.161],[.023,.162]])
    disk(g,0,.281,0,.154,.154,navy).rotation.x=-pi/2
    for(let j=-1;j<=1;j++)disk(g,.087*j,.127,.148-.018*j*j,.027,.028,shell).rotation.y=.527*j
    bentStrip(fold,g,blue,10,()=>.031)(V(.15,.231,0),V(.314,.299,0),V(.327,.068,0),V(.142,.071,0))
    const milk=disk(g,0,.309,0,.152,.152,whiteFlour)
    milk.rotation.x=-pi/2
    return {milk}
  })
  inFrame(g,...p.toArray(),k)
  const m=g.userData.parts.milk
  m.visible=filled>.03
  m.scale.setScalar(filled)
  return g
}
function milkBottle(s,p,turn){
  const g=s.use('milk bottle',g=>{
    const fold=folds(s.H,.987)
    fold(g,0,0,0,'#b3d9e2',[[-.262,.13],[-.247,.17],[.094,.164],[.196,.093],[.297,.091],[.322,.108]])
    fold(g,0,0,0,whiteFlour,[[-.228,.171],[.094,.169],[.196,.098]])
    fold(g,0,.269,0,blue,[[0,.099],[.046,.097]])
    disk(g,0,-.048,.166,.138,.116,blue,(o,a,r,l)=>{
      o(ivory,0,-.018,.046,.043)
      l(ivory,.019,[0,-.034],[0,.036])
      o(ivory,-.026,.011,.018,.024)
    })
    disk(g,0,.323,0,.095,.1,whiteFlour).rotation.x=-pi/2
  })
  inFrame(g,...p.toArray(),1.23,turn)
  return g.localToWorld(V(0,.338,0))
}
// A triangular piece with a separate scalloped cut when the corner comes off.
function wedge(s,key,p,k,bitten,turn=0,yaw=0,tilt=0){
  const m=s.use('wedge '+key+(bitten?' cut':''),g=>{
    const tip=bitten?[[.203,.13],[.142,.069],[.074,.128],[.013,.086],[-.044,.143]]:[[.121,.31]]
    const pts=soft([[-.354,-.042],[.347,-.042],...tip],1)
    for(const d of sides){
      const part=group(g,0,d<0?-.138:.061,.028*d)
      patch(part,0,0,0,pts,crust)
      patch(part,0,.003,.022,pts.map(([x,y])=>[x*.889,.872*y]),shell,(o)=>{
        for(let i=0;i<6;i++)o('#dba96c',-.146+i*.064,.018+.032*sin(i*7.11),.01,.011)
      })
      trim(part,0,-.039,-.037,.676,.096,'#db8c49').rotation.x=pi/2
    }
    for(let i=-1;i<=1;i++){
      disk(g,.179*i,-.092,.076,.104,.061,whiteFlour)
      disk(g,.179*i,-.088,.09,.056,.038,gold)
      disk(g,.184*i,-.008,.101,.113,.052,scarlet)
    }
    patch(g,0,-.069,.119,[[-.334,.012],[.332,.018],[.249,-.064],[.111,-.021],[-.127,-.018],[-.21,-.074]],cheddar)
    const leaf=[]
    for(let i=0;i<=14;i++)leaf.push([-.336+i*.047,.024+.021*(i%2)])
    patch(g,0,0,.134,[...leaf,[.342,-.019],[.192,-.004],[.103,-.05],[-.056,-.011],[-.197,-.043],[-.335,-.023]],salad)
  })
  inFrame(m,...p.toArray(),k,turn,yaw)
  m.rotation.x=tilt
  return m
}
function placeSetting(s,o,x,k,i,kid=false){
  seat(s,x,kid?-.011:-.216,o,1,wood,kid?.767:k,o.yaw)
  if(kid)worktop(s,'booster '+o.ch,x,-.033,.617,false,floor+.651*k,.491)
  const arrive=s.step(1,.849,.053+.149*i)
  const come=arc(arrive)
  o.y=floor+.637*k+.134*(1-arrive)+.152*come
  o.z=(kid?.118:-.064)-.114*(1-arrive)
  o.seat=arrive
  o.lean+=.203*come
  o.nod+=.126*come
  const serve=V(x-(kid?.006:.049),.969,kid?.466:.579)
  if(!kid&&o.ch!=='d'){
    o.twist=.119*sin(s.t*2.112+o.phase)
    o.lean+=.161+.042*sin(s.t*2.077+o.phase)
    o.tilt+=.042*sin(s.t*2.411+o.phase)
    for(const d of sides)grasp(o,d,V(x+d*.386,1.141,.299),arrive)
  }
  plate(s,'picnic '+o.ch,serve,kid?.348:.629)
  return serve.add(V(0,kid?.063:.094,0))
}
function pourMilk(s,d,p){
  const {step,beat}=s
  const take=step(1,.487,1.527)
  const lift=step(1,.756,2.041)
  const pour=step(2,.583,-.341)*(1-step(2,.46,1.514))
  const reset=step(2,.734,1.984)
  const release=step(2,.454,2.65)
  const display=lift*(1-reset)
  const home=V(d.x-.616,1.293,.512)
  const turn=-1.693*pour
  const target=home.clone().lerp(V(p.x-.383,1.792+.108*pour,p.z),display)
  d.nod+=.298*pour
  d.lean+=.1*display
  d.tilt-=.071*pour
  d.focus+=.149*pour
  const hold=take*(1-release)
  for(const dir of sides)grasp(d,dir,target.clone().add(V(.159*dir*cos(turn),.159*dir*sin(turn),-.033)),hold)
  const fill=step(2,1.24,.256)
  cup(s,d.ch,p,1,fill)
  s.after(()=>{
    const q=between(d).add(V(0,0,.04))
    const tip=milkBottle(s,home.clone().lerp(q,hold),turn)
    stream(s,'milk',tip,p.clone().add(V(0,.268,0)),beat(2,.134,.946,.116),18,whiteFlour)
  })
}
function eatPiece(s,o,j,p,k,when,kid=false){
  const {t}=s
  const lift=ease(t,when-.805,when-.024)
  const leave=ease(t,when+.221,when+.706)
  const back=ease(t,when+.667,when+1.428)
  const chew=pulse(t,when+.14,when+.819,.106)
  const want=pulse(t,when-.126,when+.096,.18)
  const nibble=pulse(t,when-.019,when+.119,.306)
  const after=t>when+.088
  const take=ease(t,when-1.062,when-.751)*(1-ease(t,when+1.391,when+1.734))
  const raised=lift*(1-back)
  const munch=sin((t-when)*19)*chew
  o.nod+=.113*raised+.097*nibble+.062*munch
  o.lean+=.076*nibble+.273*take*(1-raised)
  o.yaw*=1-.791*take*(1-raised)
  o.tilt+=.089*chew
  o.joy=.436+.512*chew
  o.shut=Math.max(o.shut,want)
  o.bite=.991*want+.251*chew+.164*munch
  const q=p.clone().add(V(0,.151*k,-.017))
  const snack=V(o.x-.029,1.347+.084*chew,kid?.463:.519)
  if(kid)snack.y=1.176
  const center=q.clone().lerp(snack,raised)
  // Solve the beak or lip first, then set both hands around the bread.
  s.after(()=>{
    const bite=tip(o).add(V(-.136*k,-.286*k,-.018))
    center.lerp(bite,ease(t,when-.576,when-.011)*(1-leave))
    const turn=-.071+.117*chew
    const promise=o.ch==='c'?pulse(t,when+.861,when+1.168,.297):0
    if(take>0){
      for(const side of sides){
        const hand=center.clone().add(V(side*.224*k,-.032*k,-.006))
        if(!kid&&o.ch!=='d'){
          const rest=V(o.x+side*.386,1.141,.299)
          hand.lerp(rest,1-take)
          if(promise>0&&side>0)hand.lerp(V(o.x+.429,2.114,.288),promise)
          grasp(o,side,hand)
        }else grasp(o,side,hand,take)
      }
      o.obj.pose(s.now,o)
    }
    const where=q.clone().lerp(between(o).add(V(0,.032*k,.036)),take)
    if(promise>0)where.lerp(wrist(o,-1).add(V(.224*k,.032*k,.036)),Math.min(1,2*promise))
    wedge(s,o.ch,where,k,after,turn,0,-.297*(1-raised))
    if(after)for(let i=0;i<3;i++){
      const u=clamp((t-when-.073-.079*i)/.519)
      if(u<=0||u>=1)continue
      const r=bite.clone().lerp(p,u)
      r.x+=(i-1)*.191*arc(u)
      r.y+=.136*arc(u)
      kernel(s,'crumbs '+j+'.'+i,r,.262*arc(u),5.544*u)
    }
  })
}
function picnic(s){
  const {at,beat,step,progress,t}=s
  worktop(s,'under tree',.056,.872,9.217,true,tableY,1.133)
  const d=bird(s,'d',-1.218,0,.131,1.033)
  const kids=line(s,-4.023,0,.234,1.243,.771)
  const places=placeSetting(s,d,d.x,.891,3)
  const cupAt=V(-.683,tableY,.741)
  pourMilk(s,d,cupAt)
  const cast=[d,...kids]
  for(const [i,ch] of friends.entries()){
    const o=bird(s,ch,.494+i*1.576,0,-.254+.043*i,[1.334,1.251,1.118][i])
    cast.push(o)
    const plate=placeSetting(s,o,o.x,1.046,i+4)
    cup(s,ch,V(o.x+.461,tableY,.971),1,1)
    const rise=step(2,1.05,.179+.114*i)
    o.focus-=.241*(1-rise)
    const listen=beat(3,.176,.82)+beat(4,.141,.89)+beat(5,.133,.71)
    o.nod+=.126*listen+.105*(1-rise)
    o.tilt+=.051*listen*(i===1?-1:1)
    o.ear=beat(i+3,.131,.917)
    o.nod-=.167*beat(i+3,.486,.88)
    const bite=at(i+3)
    eatPiece(s,o,i,plate,1.078,bite)
    if(t>at(5)+.989)o.bite+=i===2?.47*beat(5,.701,.984):0
  }
  for(const [i,o] of kids.entries()){
    const plate=placeSetting(s,o,o.x,1.188,i,true)
    cup(s,o.ch,V(o.x+.23,tableY,1.147),.646,1)
    o.focus+=.128*step(2)
    hopChick(o,progress(2,.618,.056+.327*i),.107)
    eatPiece(s,o,3+i,plate,.641,at(3)+1.057+i*1.579,true)
  }
  eatPiece(s,d,7,places,1.067,at(5)+.637)
  const together=beat(6,.129,.906)
  const bow=progress(6,1.182,.659)
  for(const [i,o] of cast.entries()){
    const lean=arc(bow)
    o.yaw*=1-.823*together
    o.joy+=together*.402
    o.bite+=.437*together
    o.shut+=lean
    o.nod+=.268*lean-.098*together
    o.lean+=.209*lean
    o.down+=.031*lean
    const yummy=progress(6,.977,2.218+.141*i)
    o.tilt+=.127*arc(yummy)
    o.nod+=.116*arc(yummy)
    if(i<4)hopChick(o,yummy,.154)
    else if(yummy>0)grasp(o,1,V(o.x+.386,1.141,.299).lerp(V(o.x+.517,2.086,.266),arc(yummy)))
    if(t>at(6)+1)o.joy+=.29*step(6,.633,1.479)
  }
}


