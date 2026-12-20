import {V,cut,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales29'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales29'

// A folded onggi. Its lip, belly and foot are the same pieces in the pit,
// in both pairs of hands, around every emerging duplicate and on the floor.
const cream='#fff0d3',dark='#432427',brown='#69392b',band='#a35d39',straw='#d7994e',rim='#f7cc89',enamel='#ffd454'
const jarH=1.148
const hoeTimes=[[4,.12],[4,.788],[5,.193],[5,.976],[5,1.631],[5,2.25],[5,2.935],[5,3.611]]
const relatives='befghijk'
export default function play(s){
  const scenes=[null,field,earth,hoes,coins,lane,gate,riches,fathers,crash,feast]
  scenes[s.page](s)
}
play.width=i=>[0,10.8,8.57,9.996,10.07,12.463,10.881,9.277,12.374,12.374,11.691][i]
play.score=D=>{
  const when=(i,n)=>D.timeline.scenes[i-1].lines[n-1].t0
  const anchor=(file,i,n,delay=0,which=0)=>{
    const list=D.plan.filter(q=>q.bus==='SFX'&&q.key.endsWith('/'+file+'.mp3')).sort((a,b)=>a.t-b.t)
    const cue=list[which]
    if(cue)cue.t=when(i,n)+delay
  }
  for(let j=0;j<3;j++)anchor('dig_soil_'+(1+j),1,3,.359+j*1.317)
  anchor('ding_glock',1,5,.101)
  anchor('pull_pop',2,5,.047)
  anchor('knock',3,2,2.396)
  anchor('el_jar_copy',3,4,.089)
  anchor('coins_1',4,3,2.868)
  anchor('dog',5,6,3.757)
  anchor('zip_away',6,5,6.076)
  anchor('whistle_down',8,4,-.631)
  anchor('splash',8,4,.318)
  for(const cue of D.plan){
    if(cue.bus!=='SFX')continue
    const note=cue.key.match(/marimba_(\d+).mp3$/)
    if(!note)continue
    const i=Number(note[1])-1
    if(cue.t>=when(8,6)&&cue.t<when(8,8))cue.t=when(8,6)+.261+i*.663
    else if(cue.t>=when(3,4)&&cue.t<when(4,1))cue.t=when(3,5)+hoeTimes[3+i][1]
  }
  anchor('pottery_break',9,6,.028)
  for(let i=0;i<2;i++)anchor('pop_appear',10,3,.549+.741*i,i)
}
function jar(s,p,k=1,roll=0,crack=0,lid=0){
  const g=s.use('onggi',g=>{
    const N=14,f=pi/N
    const pieces=[],cuts=[],source=group(g)
    source.visible=false
    const rows=[[0,.313,dark],[.069,.337,brown],[.212,.482,brown],[.487,.588,band],[.547,.586,brown],[.583,.579,band],[.615,.575,brown],[.815,.526,brown],[.949,.426,rim],[.987,.396,cream],[1.023,.343,brown],[1.068,.342,dark],[1.085,.398,brown],[jarH,.392]]
    for(let i=1;i<rows.length;i++){
      const [y0,r0,c]=rows[i-1],[y1,r1]=rows[i]
      const angle=Math.atan2((r1-r0)*cos(f),y1-y0)
      const length=Math.hypot(y1-y0,(r1-r0)*cos(f))+.023
      const b=r0*sin(f)+.009,t=r1*sin(f)+.009
      const a=cut(source,[[-b,-length/2],[b,-length/2],[t,length/2],[-t,length/2]],c,null,0,0,0,{edgeWidth:.002,edgeColor:shade(c,.893),folds:[],thickness:.017,pxPerUnit:214})
      a.rotation.x=angle
      a.position.set(0,(y0+y1)*.5-.519,(r1+r0)*.5*cos(f)-.414)
      cuts.push(a)
    }
    for(let i=0;i<N;i++){
      const angle=2*i*f
      for(let j=0;j<2;j++){
        const pivot=group(g)
        const split=3+(i%3)
        for(const m of cuts.slice(j?split:0,j?cuts.length:split))pivot.add(m.clone())
        const a=angle+j*.311
        pieces.push({pivot,i,j,angle,a})
      }
    }
    const inside=group(g)
    disk(inside,0,1.066,0,.339,.339,'#351c22').rotation.x=-pi/2
    disk(inside,0,.037,0,.301,.301,dark).rotation.x=-pi/2
    const handle=group(g,0,jarH,0)
    const fold=folds(s.H)
    fold(handle,0,0,0,band,[[0,.414],[.064,.437],[.123,.304],[.136,.221]])
    fold(handle,0,.127,0,brown,[[0,.051],[.095,.097]])
    const shine=group(inside,-.267,.781,.447)
    disk(shine,0,0,0,.034,.115,'#dc9d74').rotation.z=-.39
    return {pieces,handle,inside}
  })
  const {pieces,inside,handle}=g.userData.parts
  for(const {pivot:m,i,j,angle,a} of pieces){
    const r=.414+crack*(.546+.098*(i%4)+.604*j)
    m.position.set(r*sin(a*crack+angle*(1-crack)),mix(.519,.119,crack)+arc(crack)*(.289+.261*j),r*cos(angle))
    m.rotation.set(-1.338*crack*(j?1:-1),angle+.719*crack*sin(i+3.49*j),.14*crack*cos(4*i),'YXZ')
    m.scale.set(1+.198*crack,1-.117*crack,1-.221*crack)
  }
  handle.visible=lid>.01;handle.scale.setScalar(lid)
  inside.visible=crack===0
  return inFrame(g,...p.toArray(),k,roll)
}
function hoe(s,key,p,k,a){
  const g=s.use('field hoe '+key,g=>{
    trim(g,.28,0,0,1.387,.076,'#ae6a36')
    trim(g,.221,.013,.009,1.153,.013,straw)
    trim(g,.863,0,.021,.152,.094,'#423741')
    patch(g,.936,0,.022,soft([[-.047,.064],[.057,.063],[.076,-.108],[.184,-.293],[-.23,-.313],[-.051,-.112]],1),'#545260')
    trim(g,.908,-.293,.037,.327,.036,'#bdac91',.053)
  })
  return inFrame(g,...p.toArray(),k,a)
}
function dirt(s,key,p,u,k=1){
  if(u>=1||u<=0)return
  const g=s.use('soil '+key,g=>{
    for(let j=0;j<11;j++)disk(g,0,0,0,.062,.044,j%2?'#80432b':'#be7752')
  })
  inFrame(g,...p.toArray(),k)
  g.children.forEach((m,j)=>{
    const f=clamp(u*(1+.049*j))
    m.position.set(f*1.079*cos(j*2.387),arc(f)*(.21+.096*j),.186*f*sin(j))
    m.rotation.z=j+f*6.327
    m.scale.setScalar(1.282*(1-f))
  })
}
function forehead(s,o,amount){
  s.after(()=>{
    for(const i of sides){
      const g=s.use('drops '+o.ch+i,g=>patch(g,0,0,0,soft([[0,.103],[-.066,-.021],[0,-.102],[.077,-.029]],1),sky))
      const f=(s.now*1.536+.23*i)%1
      inFrame(g,...head(o,.342*i,.069-.274*f,.201).toArray(),amount*arc(f),.127*i)
    }
  })
}
function bird(s,p,k=1,peck=0){
  const r=s.actor('r',p.x,p.z,-1,p.y)
  r.scale=k;r.dip=peck;r.nod+=.123*sin(s.now*4.156)
  return r
}
function field(s){
  const {over,beat,now,step,t}=s
  const walk=over(2,-.192,.983),hit=step(5,.237,-.104),rest=over(5,.193,.891)
  const a=s.actor('a',-4.669,-1.013,.723)
  go(a,-.976,.055,walk,.831)
  const birdUp=step(5,2.692,.01)
  const r=bird(s,V(1.124+4.866*birdUp,floor+2.936*birdUp+.811*arc(birdUp),-.463),1.263,beat(2))
  r.fly=birdUp>0?1:0;r.yaw+=2.366*birdUp
  // Each beat cuts the next furrow. The last stroke stops at the lid.
  const digs=Array.from({length:7},(_,i)=>s.at(3)+.359+i*1.317)
  digs.push(s.at(5)+.101)
  let down=0
  digs.forEach((at,j)=>{
    down+=pulse(t,at-.036,at+.038,.492)
    dirt(s,j,V(.082,.132,.421),clamp((t-at)/.844),j===7?1.281:.912)
  })
  const begin=step(3,1.067,-.854),lift=begin-hit
  const angle=mix(2.799,.622,begin)-.962*down-.615*hit*(1-down)+.189*rest
  const p=V(a.x+.227+.089*down,a.y+.986+.148*begin-.418*down-.195*rest,a.z+.214)
  a.down=.152*down;a.lean+=.523*down;a.nod+=.133*lift+.224*rest
  a.tilt+=.181*beat(6,.109,.822)
  a.surprise=beat(5,.04,.778)
  a.shut=.811*down*(1-hit)
  a.lean-=.243*arc(step(5,.749,.051))
  for(const i of sides){
    const q=p.clone().add(V(i*.164*cos(angle),i*.164*sin(angle),-.041*i))
    grasp(a,i,q,i===1?1:begin*(1-rest))
  }
  s.after(()=>{
    const q=wrist(a,1)
    const near=mix(-.119,.164,begin)
    const center=q.clone().sub(V(near*cos(angle),near*sin(angle),0))
    center.lerp(between(a),begin*(1-rest))
    const g=hoe(s,'original',center,1.137-.137*begin,angle)
    g.rotation.set(0,-.429*(1-begin),angle,'YXZ')
    const tip=g.localToWorld(V(.923,-.313,0))
    halo(s,'clink',tip,s.progress(5,.911,.037),enamel,9,.791)
    sparks(s,'furtive glint',tip,s.progress(5,1.165,.133),.48)
  })
  forehead(s,a,beat(4,.267,1.001))
  const sun=s.use('morning gold',g=>disk(g,0,0,0,.436,.436,'#ffda63'))
  inFrame(sun,-1.913,2.631+1.083*over(1),-2.33)
  for(let j=0;j<3;j++){
    const g=s.use('new furrow '+j,g=>{
      for(let i=0;i<14;i++){
        const x=-2.841+i*.442+.107*sin(i*1.547+3.177*j)
        disk(g,x,.044+.032*sin(i),.073*cos(i*1.4),.314,.118,['#8a462a','#b86639','#974728'][i%3])
        if((i+j)%4===0)for(const d of sides)patch(g,x,.056,0,leaf(.166,.283),fern).rotation.z=d*.619
      }
    })
    inFrame(g,0,floor,.707+j*.483,1)
    g.children.forEach(m=>m.scale.y=.317+.296*j+.192*begin)
  }
}
function earthPull(s,a,p,m){
  const target=p.clone().add(V(0,1.034,.004))
  const u=s.progress(4,5.976)
  const strain=m*Math.abs(sin(u*3*pi))
  a.tilt+=.153*strain
  a.lean-=.386*strain
  a.nod-=.093*strain;a.shut=.856*strain
  both(a,.139,.95-.062*strain,.343,m,'hold')
  s.after(()=>{
    if(m<=0)return
    const from=between(a)
    const end=target.clone().lerp(from,1-m)
    cord(s,'tie',from,end,.061,'#bf8a56',11)
    const b=s.use('taut knot',p=>{
      for(const d of sides)disk(p,d*.041,.037*d,.021*d,.063,.033,'#dca266').rotation.z=d*.491
    })
    inFrame(b,...target.toArray(),m)
  })
}


function earth(s){
  const {now,over,beat,t}=s
  const clear=over(1,.094,1.051),uncover=over(2,-.226,.486),grab=over(3,.184,.745)
  const out=over(5,-.069,.119),back=over(5,.037,.294),u=s.progress(4,6.11)
  const a=s.actor('a',-1.009,.115,1.028)
  a.x-=.713*grab+.59*back
  const shovel=beat(1,.036,.894)
  bend(a,.862*shovel+.582*beat(3,.016,.439))
  a.nod+=.145*beat(2)
  arm(a,1,.351+.224*cos(now*6.364),.735,.326,shovel,'open')
  jump(a,back,.258)
  startle(a,beat(5,.202,.766))
  a.joy=.729*beat(6,.276,.863)
  const p=V(.432-.293*out,-.679+.179*uncover+.091*Math.abs(sin(3*pi*u))+.579*out+arc(out)*.64,.389)
  jar(s,p,.973,.068*sin(6*pi*u)+.158*arc(out),0,1)
  earthPull(s,a,p,grab*(1-out))
  for(let i=0;i<4;i++)dirt(s,'fling'+i,V(.064,.479,.956),s.progress(1,1.104,.386+.81*i),.954)
  for(let i=0;i<7;i++){
    const g=s.use('earth '+i,g=>{
      for(let j=0;j<5;j++){
        disk(g,.152*cos(2.71*j),.229*sin(.756*j),.044*j,.271,.207,j%2?'#9d5231':'#b06239')
      }
    })
    const d=i<3?-1:1
    inFrame(g,-.629+.341*i+d*1.051*clear,floor,.939+.062*sin(i),1.273-.348*clear-.381*out)
  }
  const ridge=s.use('pit',g=>patch(g,0,0,0,soft([[-1.527,.032],[-.739,.256],[.007,.093],[.786,.244],[1.638,.042]],1),'#82482b'))
  inFrame(ridge,.367,floor,1.256,1-.242*out)
  dirt(s,'lid',V(.324,.132,.822),s.progress(5,1.274,-.109),1.649)
  halo(s,'comes free',V(.381,1.114,.014),s.progress(5,1.196,-.181),cream,11,1.001)
  for(let i=0;i<2;i++)sparks(s,'gleam '+i,V(.367,.719,1.012),s.progress(6,1.871,1.499+i*1.269),.673)
}

const hearth=V(.014,floor,.647)
function carrying(o,w,height=.912){
  both(o,.424,height,.391,w,'hold')
  o.lean+=.12*w
}
function loadPosition(o,k=1){
  const a=between(o)
  const turn=o.yaw-.54*sin(o.yaw)
  return a.add(V(.157*sin(turn),-.647,.157*cos(turn)).multiplyScalar(k))
}
function couple(s){
  const a=s.actor('a',-1.406,.212,.953)
  const b=s.actor('d',1.311,.203,-.851)
  for(const d of sides){
    const key='pot flowers '+d
    flower(s,key,V(d*4.354,floor,1.219),.481,'cosmos',d<0?rose:ivory,1,1)
  }
  return [a,b]
}
function scatter(s,last=false){
  for(const [j,[n,dt]] of hoeTimes.entries()){
    const dir=j%2===0?-1:1
    const u=last?1:s.progress(n,j<2?1.547:1.378,dt)
    if(u<=0)continue
    const v=ease(u,.126,1),turn=ease(v,.023,.83)
    const x=[-.794,.923,-2.724,2.968,-1.696,1.898,-3.417,3.604][j]
    const p=V(mix(.073*dir,x,v),mix(.844,.173,v)+arc(u)*(j<2?1.794:1.423),mix(.607,1.367+.187*(j%3),v))
    const angle=mix(1.571+.19*dir,dir<0?pi+.164:-.122,turn)
    const g=hoe(s,'echo '+j,p,.885*ease(u,0,.216),angle)
    g.rotation.set(-1.507*ease(u,.75,1),0,angle,'XYZ')
    halo(s,'another '+j,V(.002,1.283,1.02),clamp(u*2.381),enamel,6,.406)
  }
}
function hoes(s){
  const [a,b]=couple(s),{over,beat,step,t}=s
  const walk=over(1,-.217,.433),put=over(1,.313,.6),leave=over(1,.579,.977)
  a.x=-3.597
  go(a,-.592,.173,walk,1.412)
  if(leave>0)go(a,-1.406,.212,leave,.953)
  carrying(a,1-over(1,.512,.711))
  bend(a,.685*arc(put))
  b.x=-4.001;b.z=-1.494;b.yaw=1.301
  go(b,1.261,-.177,over(1,.283,1.212),-.852)
  const inspect=beat(2,.051,.875)
  const tap=Math.max(arc(s.progress(2,.554,2.105)),arc(s.progress(2,.566,2.702)))
  b.x-=.207*inspect;b.z+=.596*inspect
  bend(b,.81*inspect)
  b.focus+=.36*beat(2,.092,.467)*cos(3.713*t)
  arm(b,-1,.524,.811,.317,inspect,'open')
  grasp(b,-1,V(.491,.886,.728),tap)
  s.after(()=>{
    const j=jar(s,loadPosition(a).lerp(hearth,put),1.018,0,0,1-over(2,.132,.341))
    j.rotation.z=.021*sin(23.683*t)*tap
    for(let i=0;i<2;i++)halo(s,'knock '+i,wrist(b,-1),s.progress(2,.517,2.381+.621*i),cream,5,.346)
  })
  const stepIn=over(3,-.179,.361)-over(4,-.128,.351)
  const fetch=over(3,-.249,.097),lift=over(3,.074,.519),drop=over(3,.557,.829)
  a.x+=.542*stepIn
  a.nod+=.199*stepIn
  a.tilt+=.112*stepIn
  bend(a,arc(fetch)*.752)
  arm(a,1,.513,.656+.608*lift,.292,fetch*(1-drop),'hold')
  s.after(()=>{
    if(drop>=1)return
    const p=V(-1.846,.154,.903).lerp(wrist(a,1),fetch)
    p.lerp(V(.002,.111,.611),drop)
    p.y+=.219*arc(drop)
    const g=hoe(s,'rest',p,.911*(1-ease(drop,.56,.966)),1.102*fetch+.475*drop+.285*lift)
    g.rotation.x=-1.507*(1-fetch)
  })
  startle(a,beat(4,.003,.32))
  startle(b,beat(4,.175,.883))
  b.joy=.646*beat(5,.439,.917)
  arm(a,-1,.555,1.322,.289,beat(5),'open')
  for(const [j,[n,delta]] of hoeTimes.entries()){
    const f=s.progress(n,1.086,delta)
    for(const o of [a,b]){o.nod-=.254*arc(f);o.focus+=(j%2?1:-1)*.219*arc(f)}
  }
  scatter(s)
}
function cash(s,key,p,k,spin=0,fall=0){
  const g=s.use('square hole '+key,g=>{
    for(let i=0;i<4;i++){
      const shape=[[-.044,.044]]
      for(let j=-5;j<=5;j++)shape.push([.153*sin(pi*j/20),.153*cos(pi*j/20)])
      shape.push([.044,.044])
      const m=patch(g,0,0,0,shape,gold,(o,a,r,l)=>{
        l('#d08125',.009,...shape.slice(1,-1).map(([x,y])=>[x*.806,y*.806]))
        r('#ffe083',-.041,.047,.082,.013);o('#ffed93',0,.093,.012,.028)
      })
      m.rotation.z=i*pi/2
    }
  })
  inFrame(g,...p.toArray(),k,spin)
  g.rotation.x=-fall*pi/2
}


function coins(s){
  const [a,b]=couple(s),{now,over,beat}=s
  jar(s,hearth,1.018)
  scatter(s,true)
  const smile=beat(2,.126,.662)
  a.joy=.776*smile
  const pay=over(2,.616,.881),drop=over(3,.188,.444)
  const close=over(2,.729,1.136)-over(3,.459,.707)
  a.x+=.594*close
  arm(a,1,.493,1.238,.261,pay*(1-drop),'hold')
  a.nod+=.179*close
  s.after(()=>{
    const p=wrist(a,1).lerp(V(0,.896,.631),drop)
    p.y+=.367*arc(drop)
    cash(s,'first',p,pay*(1-ease(drop,.519,.827)),5.584*drop)
  })
  for(let j=0;j<25;j++){
    const f=s.progress(3,1.281+.158*(j%4),2.879+j*.072)
    if(f<=0)continue
    const d=sides[j%2],u=ease(f,.074,1)
    const run=s.over(4,(j%6)*.041,.568+(j%6)*.063)
    const roll=ease(run,.731,1)
    const x=mix(.141,1.617,(j*7%13)/13)
    const dx=run*(.199+.507*(j%7))
    const z=.867+.915*((j*9%23)/23)
    const y=mix(1.056,.239,u)+arc(f)*(1.111+.248*(j%3))
    const p=V(d*(x*u+dx),y-.135*roll+.051*arc(run),mix(.597,z,u)+.314*run)
    cash(s,j,p,.918*ease(f,0,.133),-d*(f*6.482+dx/.141),roll)
  }
  const astonished=beat(3,.582,1.058)
  startle(a,astonished)
  startle(b,astonished)
  for(const [j,o] of [a,b].entries()){
    const laugh=beat(5,.249,.994)
    o.joy=laugh
    o.tilt+=.073*sin(7.199*now+j)*laugh
    o.nod+=beat(4)*.234
    o.focus+=.364*sin(now*2.367)*beat(4)
    both(o,.136+.121*(.5+.5*cos(now*9.634+j)),.987,.352,laugh,'open')
  }
  sparks(s,'fortunes',V(0,1.373,1.247),s.progress(3,2.923,2.286),1.06)
}

function cotton(s,key,p,k){
  const g=s.use('rice in hemp '+key,g=>{
    const fold=folds(s.H)
    const cloth='#eed3a4'
    fold(g,0,0,0,cloth,[[0,.32,.242],[.134,.342,.271],[.379,.321,.258],[.567,.231,.209],[.721,.296,.246]])
    fold(g,0,.512,0,'#a16539',[[0,.264,.225],[.061,.258,.214]])
    for(let i=0;i<5;i++)trim(g,.102*(i-2),.556,.227-.019*(i-2)**2,.041,.099,'#c18749',-.54)
    for(let i=0;i<31;i++){
      const r=.261*Math.sqrt(i/31)
      disk(g,r*cos(2.391*i),.851-.441*r,.814*r*sin(2.391*i),.061,.033,'#fff6dd').rotation.z=.69*i
    }
    for(const d of sides)trim(g,.176+.034*d,.371,.254,.038,.233,'#be7843',.361*d)
  })
  return inFrame(g,...p.toArray(),k)
}
function cart(s,a){
  const g=s.use('handcart',g=>{
    block(g,0,.321,0,1.893,.204,.626,'#82462c')
    for(let i=0;i<11;i++)trim(g,-.844+i*.168,.476,.354,.142,.319,'#ad6334')
    trim(g,0,.464,.394,1.844,.067,brown)
    const wheels=[]
    for(const j of sides){
      const wheel=group(g,j*.622,.272,.417)
      disk(wheel,0,0,0,.277,.277,dark,(o,a,r,l)=>{
        o('#c98951',0,0,.244)
        for(let i=0;i<4;i++)l('#784229',.029,[-.241*cos(i*pi/4),-.241*sin(i*pi/4)],[.241*cos(i*pi/4),.241*sin(i*pi/4)])
        o(rim,0,0,.057)
      })
      wheels.push(wheel)
    }
    return {wheels}
  })
  inFrame(g,a.x-1.781,floor,a.z+.236,1)
  for(const w of g.userData.parts.wheels)w.rotation.z=-a.x/.276
  s.after(()=>cord(s,'tow',g.localToWorld(V(.891,.469,.243)),wrist(a,-1),.069,brown))
  return g
}
const doors=[-4.827,-2.457,.176,2.788,5.038]
function lane(s){
  const {over,beat,now,t}=s
  for(const d of sides)blossom(s,'apple tree '+d,d,.891)
  const start=s.at(2)+2.689,each=3.197
  const walk=clamp((t-start)/each)
  const a=s.actor('a',-4.915,.485,1.164)
  const path=doors.map(x=>x-.663)
  const begin=over(1,-.291,.816)
  a.x=-3.211-.445*begin
  const wagon=cart(s,a)
  const kin=[]
  let active=0
  for(let j=0;j<5;j++){
    const f=clamp((t-start-j*each)/each)
    const carry=ease(f,.009,.317),march=ease(f,.212,.731)
    const give=ease(f,.686,.929),done=ease(f,.872,.999)
    const v=carry-done
    const x=doors[j]
    if(f>0){
      a.x=j>0?path[j-1]:-3.656
      const endX=j===0?x+.701:path[j]
      if(j===1)a.x=doors[0]+.701
      a.yaw=j===0?-1.016:1.011
      go(a,endX,.485,march,j===0?-.641:1.049)
    }
    active+=v
    const b=s.actor('lmnop'[j],x,-1.469,-.03)
    const visit=ease((t-start-(j-1)*each)/each,.634,1.448)
    go(b,x,-.483,visit,j===0?.829:-.56)
    b.scale=.794+.12*visit
    b.groundScale=b.scale
    b.joy=.733*done
    b.nod+=.168*arc(give)
    wave(b,j<2?1:-1,s.progress(4,1.893,.626*j))
    const set=ease((t-start-j*each)/each,1.12,1.542)
    both(b,.229,.892,.317,give-set,'hold')
    bend(b,arc(set))
    if(j%2){
      jump(b,clamp((t-s.at(6)-j*.242)/.946),.48)
      jump(b,clamp((t-s.at(6)-j*.239-1.148)/1.123),.381)
      both(b,.59,1.244,.213,beat(6,.114,.463),'open')
    }
    kin.push(b)
    s.after(()=>{
      const p=wagon.localToWorld(V(.684-j*.346,.518,0))
      const hand=wrist(a,1).add(V(-.054,.023,-.089))
      p.lerp(hand,carry).lerp(between(b).add(V(0,-.159,.069)),give)
      p.lerp(V(x+(j===0?-.416:.481),floor,-.115),set)
      p.y+=.613*arc(carry)+.217*arc(give)
      cotton(s,'rice '+j,p,.592)
    })
  }
  const end=over(5,.574,1.036)
  if(end>0)go(a,3.791,1.184,end,-.659)
  wagon.position.x=a.x-1.781;wagon.position.z=a.z+.236
  for(const w of wagon.userData.parts.wheels)w.rotation.z=-a.x/.276
  a.joy=.879*beat(5,.022,.937)
  arm(a,-1,.532,.743,.152,1,'hold')
  arm(a,1,.369,1.092,.112,active,'hold')
  wave(a,1,over(6,.127,.723))
  a.lean+=.114*active
  if(s.site){
    const lift=over(6,.522,.937)
    a.yaw=mix(a.yaw,1.061,lift)
    bend(a,.57*arc(lift))
    carrying(a,lift)
    s.after(()=>{
      const p=V(4.071,floor,1.732).lerp(loadPosition(a,.869),lift)
      jar(s,p,.794)
    })
  }
  const q=s.actor('q',-7.859,1.294,1.421)
  go(q,-4.693,1.107,over(4,-.021,.812),1.27)
  go(q,.094,1.261,over(6,-.234,.757),1.304)
  q.sniff=.562*beat(5,.052,.44)
  q.prick=beat(5,.56,.914)
  q.bark=beat(6,.556,.921)*(.52+.472*sin(now*10.355))
  q.wag=1;q.run=1
  jump(q,s.progress(6,.641,3.818),.264)
  weather(s,'cherry',.693,null,.192,18)
}
function gateProps(s){
  for(const d of sides){
    const g=s.use('peony '+d,g=>{
      for(let i=0;i<5;i++){
        const p=group(g,.173*i,.216+.267*sin(.759*i),i*.038)
        for(const side of sides)patch(p,0,0,0,leaf(.221,.644),fern).rotation.z=side*1.913
        for(let j=0;j<3;j++){
          const r=.199-.041*j
          patch(p,0,0,.041*j,petal(8,0,0,r,r,.312),shade(i%2?'#9e487f':'#ed4a79',1+.247*j))
        }
        disk(p,0,0,.144,.054,.057,gold)
      }
    })
    inFrame(g,d*4.366,floor,1.347,1)
    g.scale.x*=d
  }
}
function gate(s){
  const {over,beat,step,t}=s
  gateProps(s)
  const c=s.actor('c',2.341,-1.249,-.879)
  go(c,1.106,.091,over(1,.067,.944),-.817)
  c.focus+=.226*sin(t*5.692)*beat(1,.016,.599)
  c.angry=beat(3,.317,.964)
  arm(c,-1,.431,1.074,.391,beat(3,.497,.964),'open')
  c.joy=.731*beat(5,.124,.586)
  c.nod+=.263*beat(5,.071,.239)
  const a=s.actor('a',s.site?-3.673:-5.733,s.site?.821:.102,1.154)
  const bring=over(2,-.143,1.101),hand=over(4,.447,.917)
  go(a,-.669,.132,bring,1.153)
  a.joy=beat(4,.217,.737)
  const pull=over(5,-.054,.324)
  const run=ease(t,s.span(5,.633),s.until(6)+.21)
  const h=over(4,.168,.521)-over(5,.356,.633)
  c.x-=.446*h;c.z+=.053*h
  // They share the load only while the pot is between their bodies.
  const give=1-over(4,.552,.771),take=over(4,.517,.823)
  carrying(a,1-pull)
  carrying(c,take)
  if(run>0){
    c.run=1
    go(c,6.722,-1.334,run,1.476)
  }
  wave(a,1,over(6,.017,.756))
  s.after(()=>{
    const p=loadPosition(a,.869).lerp(loadPosition(c,.869),hand)
    p.y+=.067*arc(hand)
    const k=.794
    for(const [o,w] of [[a,give],[c,take]]){
      if(w<.002)continue
      const turn=o.yaw-.54*sin(o.yaw)
      for(const side of sides){
        const q=p.clone().add(V(side*.457*cos(turn)+.056*sin(turn),.479,-side*.457*sin(turn)+.056*cos(turn)))
        grasp(o,side,q,w)
      }
      o.obj.pose(s.now,o)
    }
    jar(s,p,k,-.038*arc(run))
  })
}


function bullion(s,key,p,k,angle=0){
  const g=s.use('gold '+key,g=>{
    patch(g,0,0,0,[[-.187,-.086],[-.194,.066],[-.042,.169],[.119,.162],[.207,.039],[.149,-.134],[-.055,-.17]],gold,(o,a)=>{
      a('#ffe583',[[-.193,.067],[-.056,.171],[.119,.164],[.036,.057]])
      a('#fcd048',[[.036,.059],[.122,.164],[.209,.039],[.127,-.055]])
      a('#cb792a',[[-.187,-.087],[-.123,-.019],[.119,-.064],[.147,-.14],[-.055,-.174]])
      a('#e28c22',[[.207,.039],[.149,-.134],[.116,-.058]])
    })
    disk(g,-.048,.068,.027,.056,.017,'#fff18d').rotation.z=.223
  })
  inFrame(g,...p.toArray(),k,angle)
}
function riches(s){
  const {now,over,step,progress,beat}=s
  const put=over(1,-.021,.347),release=over(1,.369,.694)
  const escape=over(4,-.061,1.088),free=over(5,-.105,.413)
  const c=s.actor('c',-.092,.119,-.947)
  c.x+=.573*release+.316*over(3)+1.921*escape+.213*free
  c.z+=.377*escape
  c.yaw+=2.146*over(4,-.068,.321)-1.722*free
  c.joy=beat(1,.532,.967)
  carrying(c,1-put,.858)
  bend(c,.747*arc(put))
  const p=V(-.717,floor,.629)
  s.after(()=>jar(s,loadPosition(c,.893).lerp(p,put),.893+.132*put))
  const greedy=over(1,.811,1.094)-over(2,.873,1.019)
  both(c,.175,.959,.308,greedy,'hold')
  c.nod+=.274*greedy
  const sink=step(3,1.687,.367)
  c.down+=.286*(sink-free)
  c.tilt+=.25*(sink-escape)*sin(6.351*now)
  const bury=beat(3,.137,1.031)
  c.surprise=bury;c.sad=beat(4,.008,.896)
  for(const i of sides){
    const shift=i===-1?.512:2.639
    const take=step(2,1.093,shift-.893),fall=step(2,1.287,shift+.291)
    arm(c,i,.421,1.207,.222,take*(1-fall),'hold')
    s.after(()=>{
      const q=wrist(c,i).lerp(V(-.718,.752,.637),fall)
      q.y+=.761*arc(fall)
      bullion(s,'payment '+i,q,1.23*greedy*(1-ease(fall,.68,.894)),3.921*fall)
    })
    arm(c,i,.586+.106*cos(now*7.479),1.394+.149*i*sin(now*8.312),.271,bury,'open')
  }
  const crawl=over(4,.041,.298)-over(5,-.047,.169)
  c.lean+=1.127*crawl
  c.nod-=.481*crawl
  c.walk={d:1.921*escape,total:1.921,dir:1.571}
  for(const i of sides){
    const f=sin(9.341*now)*i
    arm(c,i,.303,.917+.203*f,.487,crawl,'open')
  }
  jump(c,free,.316)
  c.joy=beat(5,.427,.859)
  forehead(s,c,beat(4,.176,.91))
  // A compact mound, with a separate moving river of paper nuggets.
  for(let j=0;j<75;j++){
    const f=progress(3,.862+.294*(j%3),.161+j*.029)
    if(f<=0)continue
    const d=j%2===0?-1:1
    const row=Math.floor(j/11)
    const depth=d*(j%11)*.199*(1-row*.142)
    const x=.473+depth+.146*cos(6.914*j)
    const y=floor+.162+row*.183+.042*sin(j*3.229)
    const p=V(mix(-.687,x,f),mix(.966,y,f)+arc(f)*(1.313+.276*cos(j)),.605+f*(.882+.073*cos(j*2.139)+.058*row))
    bullion(s,j,p,(1.074+.231*cos(j*1.133))*ease(f,0,.136),8.214*f+d*j)
  }
  for(let j=0;j<9;j++){
    const u=progress(3,1.089,.614+.661*j)
    starburst(s,'gold flash '+j,V(-1.088+j*.394,1.285+.264*cos(j*1.98),1.889),u)
  }
}
function starburst(s,key,p,u){
  if(!(u>0&&u<1))return
  const g=s.use('shine '+key,g=>{
    for(let j=0;j<2;j++)patch(g,0,0,.022*j,[[-.073,0],[0,.311],[.072,0],[0,-.313]],j?cream:enamel).rotation.z=j*pi/2
  })
  inFrame(g,...p.toArray(),arc(u)*.663,u*.817)
}
const hall=V(-.011,floor,.496)
function cane(s,b,side,m=1){
  if(m<.005)return
  arm(b,side,.373,.894,.289,m,'hold')
  s.after(()=>{
    const top=wrist(b,side)
    const foot=V(top.x-.103, floor+.179*b.walk.total/(b.walk.total+.11)*Math.abs(sin(b.walk.d*5.822)),top.z+.129)
    const g=cord(s,'staff '+b.ch,foot,top,.058,'#734023')
    g.scale.x=m
    const curl=s.use('staff curl '+b.ch,g=>{
      const path=[]
      for(const d of sides)for(let j=0;j<=18;j++){
        const a=(d>0?j:18-j)*pi/18,r=.086+.027*d
        path.push([.086-r*cos(a),r*sin(a)])
      }
      patch(g,0,0,0,path,'#734023')
    })
    inFrame(curl,...top.toArray(),m)
  })
}
function platter(s,c,show){
  if(show<=.002)return
  carrying(c,show,.849)
  s.after(()=>{
    const p=between(c)
    const tray=s.use('hungry',g=>{
      block(g,0,0,0,1.196,.072,.491,brown)
      trim(g,0,.091,.261,1.177,.054,band)
      for(let j=0;j<3;j++){
        const x=j*.34-.331
        const fold=folds(s.H)
        fold(g,x,.072,0,j?dark:cream,[[0,.082],[.138,.17]])
        disk(g,x,.207,0,.159,.079,[ivory,'#d06832',fern][j])
        for(let i=0;i<4;i++)disk(g,x+.073*cos(i*2.39),.256+.021*sin(i*1.681),.059,.042,.038,j?gold:ivory)
      }
    })
    inFrame(tray,p.x,p.y-.028,p.z+.061,show,.036*sin(s.now*6.35),c.yaw*.264)
  })
  forehead(s,c,show)
}
function service(s,c,u,n){
  const f=u*n,j=Math.min(n-1,Math.floor(f)),a=f-j
  const d=j%2?1:-1
  const x=2.372
  c.x=-d*x;c.z=1.619;c.yaw=d*1.126
  go(c,d*x,1.619,ease(a,0,1),-d*1.056)
  c.run=1;c.surprise=.781
  c.focus+=.477*cos(s.now*3.138)
}
const seats=[[-2.453,-1.263],[5.133,-.487],[-5.041,-.431],[4.014,-.876],[-3.751,-1.024],[2.853,-1.173],[-1.136,-1.574],[.113,-1.651]]
function copies(s,second){
  const {now,t,over,beat}=s
  for(const [i,ch] of [...relatives].entries()){
    const born=second?1:s.progress(6,1.328,.134+.663*i)
    const gone=second&&i?s.step(6,.634,.127+i*.179):0
    if(born<=0||gone>=1)continue
    const [x,z]=seats[i],u=ease(born,.173,1),r=ease(born,0,.424)
    const b=s.actor(ch,mix(hall.x,x,u),mix(hall.z,z,ease(born,.371,.938)),-Math.sign(x)*.405)
    b.scale=(.571+.384*r)*(1-gone)
    b.y=mix(-.311,floor,r)+1.956*arc(born)+.537*arc(gone)
    b.roll=.163*arc(u)*Math.sign(x)+gone*1.944
    b.lean+=.031*cos(now*2.956+i)
    b.surprise=arc(r)+arc(gone)
    if(second){
      const part=over(3,.244,.961)
      const aside=[-2.944,5.168,-5.199,3.972,-4.016,2.843,-1.932,1.736][i]
      b.x=mix(b.x,aside,part)
    }
    const phase=now*4.291+1.379*i
    const moving=second?1-over(3,.423,1.044):over(7,.604,.992)
    const wave=phase*.727
    b.x+=.179*sin(wave)*moving
    b.z+=.446*(1-cos(phase*.428))*moving
    b.nod+=.12*cos(phase)*moving
    b.walk={d:.287*moving*(1+sin(wave)),total:.574,dir:1.297}
    both(b,.534,1.256,.217,Math.max(arc(born),arc(gone)),'open')
    if(second){
      b.open=false;b.speaking=false;b.level=0
      b.angry=beat(2,.019,.736)
      b.sad=over(3,.321,.963)
      const step=over(7,-.143,.623)
      if(i===0){
        if(step>0)go(b,-.694,.019,step,.938)
      }
      const panic=Math.max(beat(5,.874,1.213),beat(6,.157,.367))
      b.surprise=Math.max(b.surprise,panic)
      arm(b,-Math.sign(x),.61,1.201+.191*sin(phase),.197,Math.max(moving,.936*panic),'open')
      if(i===0)cane(s,b,-1,1-step*.377)
    }else{
      // Same recorded father, two different mouths arguing across the room.
      const speaker=t<s.at(7)+2.28?i===0:i===3
      if(!speaker){b.speaking=false;b.open=false;b.level=0}
      const claim=beat(7,i===0?.034:.306,i===0?.226:.546)
      const shout=beat(8,.08,.413)
      b.angry=Math.max((speaker?1:.654)*claim,.821*shout)
      const show=Math.max(speaker?claim:claim*.269,shout)
      point(b,-Math.sign(x),show,.127)
      b.tilt+=.145*sin(phase)*show
      if(i===0)cane(s,b,-1,ease(born,.818,1))
    }
    halo(s,'spring '+i,V(.007,1.416,.937),clamp(born*2.284),cream,6,.512)
    starburst(s,'glint '+i,V(b.x,1.212,b.z+.43),gone)
  }
}
function fathers(s){
  const {t,now,over,beat,progress}=s
  const c=s.actor('c',3.511,.103,-.744)
  const where=over(5,-.543,.493)
  const recoil=over(6,-.122,.337)
  c.x-=2.687*where
  c.x+=.714*recoil
  c.walk={d:2.687*where+.714*recoil,total:3.401,dir:recoil?1.571:-1.571}
  c.surprise=beat(4,.007,.534)+beat(5,.117,.92)
  peek(c,.751*beat(5,.183,.901))
  startle(c,beat(6,-.02,.322))
  const serve=over(8,.262,.477)
  if(serve>0){
    service(s,c,over(8,.381,1.089),2)
    c.z=mix(.103,1.619,serve)
    c.x=mix(1.538,c.x,serve)
    platter(s,c,serve)
  }
  jar(s,hall,1.036)
  const fall=progress(4,1.079,-.31)
  if(fall<1){
    const approach=over(1,-.133,1.139)
    const b=s.actor('b',-5.513,-.409,1.032)
    go(b,-1.548,.195,approach,.913)
    const near=over(2,.054,.53)
    b.x+=.616*near
    b.lean+=.473*near
    b.nod+=.293*near
    const tip=beat(3,.051,.928),sway=sin((t-s.at(3))*4.817)
    b.toes=(.52+.426*sway)*tip
    b.tilt-=.176*sway*tip
    b.surprise=beat(2,.628,1)
    arm(b,1,.313,1.363,.284,beat(2,.269,.746),'hold')
    const spin=ease(fall,.006,.674)
    const approachEdge=over(3,.732,1.016)
    cane(s,b,-1,1-approachEdge)
    if(approachEdge>0){
      const stick=s.use('discarded staff',g=>{
        trim(g,0,.446,0,.066,.887,wood)
        disk(g,.051,.873,0,.103,.062,wood)
      })
      inFrame(stick,-1.246-.316*approachEdge,floor,.524,approachEdge,1.558*approachEdge)
    }
    if(fall>0){
      const arcUp=ease(fall,0,.448),plunge=ease(fall,.458,1)
      b.roll=-pi*spin;b.rotationOrder='ZXY'
      b.yaw*=1-spin
      b.scale=1-.394*ease(fall,.264,.571)
      b.lean*=1-spin
      b.x=mix(-.932,0,ease(fall,.293,.531))+.914*b.scale*sin(b.roll)
      b.y=mix(.984,2.019,arcUp)-.914*b.scale*cos(b.roll)-2.011*plunge
      b.z=mix(b.z,.506,spin)
      b.surprise=1
      both(b,.352,1.226,.283,1-plunge,'open')
    }
  }
  const splash=progress(4,1.321,.27)
  halo(s,'dropped',V(hall.x,1.376,.968),splash,enamel,9,.74)
  sparks(s,'father',V(.106,1.617,.953),progress(4,1.856,.53),.696)
  copies(s,false)
}

function crash(s){
  const {t,now,over,beat,progress}=s
  copies(s,true)
  const c=s.actor('c',2.372,1.619,-1.233)
  const b=s.cast.b
  const change=over(3,-.126,.501),tray=1-over(3,-.119,.144)
  service(s,c,s.fit(1,2),3)
  platter(s,c,tray)
  if(change>0)go(c,-.621,.117,change,1.389)
  c.angry=beat(3,.113,.923)
  c.surprise=beat(6,.397,.832)
  c.sad=over(7,-.147,.421)
  point(c,1,beat(3,.433,.887),.144)
  const grab=over(4,-.19,.157),up=over(4,.146,.941)
  const fall=ease(t,s.until(5)-.379,s.at(6)+.037),smash=progress(6,.986,.029)
  const high=up-fall
  c.tilt+=.294*high;c.nod-=.154*high;c.focus-=.566*high
  c.twist=.174*high
  const impact=beat(6,.036,.128)
  c.down+=.127*(grab-up)+.092*impact
  c.lean+=.216*(grab-up)+.352*fall*(1-over(6,0,.273))
  both(c,.426,.659+.613*high,.309+.117*high,grab*(1-over(6,.041,.241)),'hold')
  const turn=over(7,-.058,.464)
  if(turn>0){
    go(c,.473,.151,turn,-.842)
    c.nod+=.165*turn
  }
  const sorry=over(7,.228,.652)-over(9,.248,.759)
  c.shut=.816*sorry
  bend(c,sorry,1.249)
  both(c,.118,.674,.207,sorry,'hold')
  b.sad=.744*(1-over(9,.313,.788))
  b.joy=.677*beat(9,.679,1)
  const comfort=beat(9,.192,.846)
  const tap=comfort*(.5+.5*cos((now-s.at(9))*5.937))
  arm(b,1,.572,1.156,.211,comfort,'open')
  s.after(()=>{
    if(smash===0){
      const p=loadPosition(c,.867)
      p.y+=.179+.171*high
      p.x+=.373*high
      p.z-=.079*high
      const raised=hall.clone().lerp(p,up)
      raised.lerp(hall,fall)
      const k=1.036
      const j=jar(s,raised,k,.089*arc(up)-.202*arc(fall))
      for(const d of sides)grasp(c,d,j.localToWorld(V(-.261+.104*d,.137,-.283*d-.07)),high)
      c.obj.pose(now,c)
    }else jar(s,hall,1.036,0,smash)
    if(comfort>0){
      const shoulder=c.obj.rig.body.localToWorld(V(-.246,1.122,.036))
      shoulder.y+=.147*(1-tap)
      grasp(b,1,shoulder,comfort)
      b.obj.pose(now,b)
    }
  })
  halo(s,'ceramics',V(.014,.619,1.157),smash,enamel,12,1.354)
  for(let j=0;j<9;j++){
    const f=progress(6,.764,.059+.043*j)
    starburst(s,'porcelain '+j,V(.201+2.736*sin(4.196*j)*f,.707+1.341*arc(f),1.071),f)
  }
  forehead(s,c,.918*beat(3,.209,.826))
}
function supperTable(s,index,x,z,show){
  if(show<=0)return
  const table=s.use('Korean table '+index,g=>{
    const fold=folds(s.H)
    for(const d of sides)for(const r of sides)fold(g,.943*d,0,.307*r,brown,[[0,.053],[.127,.07],[.401,.066]])
    fold(g,0,.281,0,'#753625',[[0,1.054,.401],[.087,1.144,.486],[.161,1.231,.557]])
    fold(g,0,.447,0,'#b56339',[[0,1.253,.572],[.061,1.244,.574]])
    for(const j of [-1,0,1]){
      const dish=group(g,j*.584,.531,.199)
      fold(dish,0,0,0,cream,[[0,.128],[.063,.213]])
      const food=[fern,'#df5423',gold][j+1]
      for(let i=0;i<8;i++)disk(dish,.117*sin(i*2.39),.081+.045*cos(i),.113*cos(i*2.39),.084,.047,shade(food,.866+.133*(i%3))).rotation.z=2.372*i
    }
    for(const d of sides){
      fold(g,d*.919,.532,-.097,ink,[[0,.099],[.133,.17]])
      disk(g,d*.919,.673,-.097,.152,.086,'#c47237').rotation.x=-1.081
      for(const r of sides)trim(g,d*.841+r*.039,.531,.184,.019,.433,'#d8a964',.089*d).rotation.x=-1.49
    }
  })
  inFrame(table,x,floor+arc(show)*.347,z,show)
  for(const d of sides){
    const p=V(x+d*.452,.614+arc(show)*.347,z-.186)
    riceBowl(s,'rice '+index+d,p,.96*show,1,true)
  }
}
function taste(s,o,phase,weight){
  if(weight<.001)return
  const u=(phase+o.phase*.574)%1,raise=arc(u)**2
  o.nod+=.156*weight*raise
  o.joy=.639*(1-raise)*weight
  arm(o,1,.244,.732+.546*raise,.303,weight,'hold')
  arm(o,-1,.239,.896,.277,weight,'hold')
  s.after(()=>{
    const p=wrist(o,-1)
    riceBowl(s,'bowl '+o.ch,p.add(V(0,-.124,.041)),.729*weight)
    const m=mouth(o)
    const q=wrist(o,1)
    const end=p.clone().add(V(.023,.181,.048)).lerp(m,raise)
    cord(s,'spoon '+o.ch,q,end,.027,straw)
    const g=s.use('mouthful '+o.ch,g=>{
      disk(g,0,0,0,.079,.037,wood)
      disk(g,0,.031,0,.073,.046,ivory)
    })
    inFrame(g,...end.toArray(),weight)
  })
}
function feast(s){
  const {now,over,beat}=s
  const a=s.actor('a',-1.371,-.075,.771)
  const c=s.actor('c',5.391,-.174,-1.135)
  const d=s.actor('d',-3.585,-.248,.914)
  const b=s.actor('b',3.919,-.284,-1.127)
  go(c,1.161,-.103,over(1,-.239,1.086),-.789)
  c.sad=beat(2,-.083,.419)
  bend(c,beat(2,.129,.33),1.469)
  both(c,.123,.684,.226,beat(2,.065,.372),'hold')
  arm(c,-1,.54,1.047,.231,beat(2,.526,.991),'open')
  c.joy=.81*beat(2,.765,1)
  a.joy=beat(4,.557,1)
  arm(a,1,.533,1.202,.221,beat(4,.257,.614),'open')
  const sit=over(5,-.1,.426),eat=over(5,.251,.917)
  const actors=[a,c,d,b]
  for(let j=0;j<4;j++){
    const v=over(3,.047+j*.096,.324+j*.137)
    const x=[-4.437,-1.614,1.554,4.434][j]
    const o=actors[j===0?2:j===1?0:j===2?1:3]
    o.x=mix(o.x,x-.53,v)
    const ch=s.actor('lmop'[j],j<2?-6.871:6.871,-1.462,j<2?1.419:-1.419)
    ch.scale=.922
    go(ch,x+.486,-.188,v,-.433)
    actors.push(ch)
    supperTable(s,j,x*.941,.412,v)
  }
  actors.forEach((o,j)=>{
    sitDown(o,sit*(o.size<.9?.668:1))
    o.tilt+=.033*eat*sin(6.237*now+j*.361)
    taste(s,o,now*.456+j*.386,eat)
  })
  const dog=s.actor('q',-5.687,1.424,1.417)
  go(dog,.21,1.556,over(3,.022,1.995),-.741)
  dog.wag=.733;dog.pant=1;dog.haunch=sit
  for(const side of sides){
    const g=s.use('festival '+side,g=>{
      const fold=folds(s.H)
      for(let j=0;j<3;j++){
        const lantern=group(g,j*.929,-.22*j,0)
        trim(lantern,0,.279,0,.032,.754,ink)
        fold(lantern,0,0,0,red,[[-.31,.106],[-.19,.189],[.082,.222]])
        fold(lantern,0,0,0,cream,[[-.137,.23],[.116,.23]])
        fold(lantern,0,0,0,navy,[[.137,.223],[.249,.187],[.313,.092]])
        trim(lantern,0,-.43,0,.094,.22,gold)
        trim(lantern,0,0,.239,.116,.159,gold)
      }
    })
    inFrame(g,side*5.113,4.224,-.089,1,.067*sin(2.356*now))
    g.scale.x=-side
  }
  for(let i=0;i<3;i++)sprinkle(s,'flower confetti '+i,-2.869+2.703*i,3.837,1.036,s.progress(6,2.996,.746+i*.642),[gold,rose,cream][i],14,.113,2.418,3.229)
}
