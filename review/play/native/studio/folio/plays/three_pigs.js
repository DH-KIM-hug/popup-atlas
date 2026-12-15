import {V,pi,sin,cos,sides,group,cut,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {recess,foreground,floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {bundle,house} from './houses.js?v=tales26'
const band=['flute','fiddle','drum'],pink='bcd'
function storybook(s,o,w,read){
  if(!w)return
  both(o,.233,1.025,.482,w,'hold')
  o.nod+=.311*w;o.look=sin(s.now*2.54)*w
  s.after(()=>{
    const g=s.use('reading',g=>{
      for(const d of sides){
        const page=group(g)
        board(page,d*.172,-.172,0,.344,.423,inks.teal)
        board(page,d*.153,-.146,-.036,.317,.397,ivory)
        for(let j=0;j<2;j++)trim(page,d*.18,j*.076,.026,.178,.014,gold)
      }
    })
    const p=between(o)
    inFrame(g,p.x,p.y,p.z+.04,w,.029*sin(8*read),o.yaw)
    g.rotation.x=.176
    g.children.forEach((m,i)=>m.rotation.y=sides[i]*(.421+.276*sin(read*pi*3)))
  })
}
function family(s){
  const {actor,step,t,progress,over,at,beat,now}=s
  const join=over(3,.02,.767),gather=over(5,.198,.595),release=over(6,0,.37)
  const mum=actor('a',-3.512,-.127,.524)
  go(mum,-1.487,-.277,join,.387)
  const pick=beat(4,.041,.4),tell=beat(4,.507,.961)
  pin(s,mum,-1,'basket',.713,-.462,-.154)
  arm(mum,-1,.55,.815,.273,1,'hold')
  point(mum,1,tell,.311)
  arm(mum,1,.398,1.181,.347,pick,'open')
  mum.nod+=.114*sin(t*5.11)*(pick+beat(5,0,.269))
  const wrap=over(5,.392,.694)*(1-release)
  bend(mum,wrap,.518)
  arm(mum,1,.527,.835,.406,wrap,'hold')
  mum.shut=wrap
  wave(mum,1,progress(6,3.9,1.055))
  wave(mum,1,over(7,.142,.873))
  for(let i=0;i<3;i++){
    const side=i?1:-1,first=-1.434+i*2.073
    const o=actor(pink[i],first,.63+.367*(i%2),i===0?.073:-.147)
    const show=1-over(3,0,.197)
    const solo=beat(2,i*.325,.307+i*.325)
    if(i<2)concert(s,o,band[i],solo,show)
    else storybook(s,o,show,over(2,.635,.937))
    if(s.t<at(2))jump(o,progress(1,1.19,.384+i*.797),.146+.055*i)
    go(o,.021+i*1.324,.21+i*.173,join,-.58)
    lookUp(o,beat(4,.05,.99))
    const x=[-2.459,-1.359,-.438][i]
    go(o,x,i===1?1.235:.511,gather,i===0?.756:-.689)
    arm(o,-side,.38,1.139,.33,wrap,'open')
    o.shut=wrap
    go(o,-.726+i*1.286,.596+.293*(i===1),release,-.473)
    if(t<at(6)+2.69){
      bend(o,arc(progress(6,1.21,1.361)),.884)
      wave(o,-1,progress(6,1.681,1.152))
    }
    go(o,3.412+i*1.35,.153+i*.344,ease(t,at(6)+2.612-.182*i,s.until(7)+.74-i*.098),1.397)
  }
}
function materials(s,o,i,from,lift){
  if(lift<0||from>1)return
  both(o,.326,.834+.184*lift,.432,lift,'hold')
  bend(o,sin(lift*pi),1.076)
  s.after(()=>{
    const g=s.use('piles'+i,g=>bundle(g,i))
    const p=V(o.x,floor+(i?.259:.447),o.z+.629).lerp(between(o),lift)
    inFrame(g,p.x,p.y+.037*arc(lift),p.z+.043,.896*(1-from),o.tilt,o.yaw*.841)
  })
}
function shop(s){
  for(let i=0;i<3;i++){
    const x=-1.982+i*1.984
    const o=s.actor(pink[i],x-4.015,.019,1.031)
    const enter=s.step(1,3.88,-.582-.251*i),lift=s.over(2,.057+.267*i,.273+.267*i)
    go(o,x,.374,enter,.102)
    if(enter<1){
      const g=s.use('piles'+i,g=>bundle(g,i))
      inFrame(g,x,floor+(i?.259:.447),1,.896)
    }else materials(s,o,i,0,lift)
    o.nod+=.206*(1-lift)*enter
    jump(o,s.over(2,.806,.98),i===2?.042:.17)
  }
}
function build(s){
  const {actor,page,t,fit,over,beat,step,span,at,progress}=s
  const k=page-3,brick=k===2,last=brick?6:4
  const o=actor(pink[k],-3.938,.296,1.218)
  go(o,-.619,.063,over(1,-.128,.931),.736)
  const put=over(2,.017,.315),work=brick?ease(t,span(2,.374),span(6,.269)):over(3,-.041,.981)
  const stage=brick?.795*work+.358*over(6,.217,.73):1.114*work
  if(put<1)materials(s,o,k,0,1-put)
  const count=[3,5,10][k],stroke=work*count%1,act=arc(stroke),lifting=ease(stroke,0,.515)*(1-ease(stroke,.586,.963))
  if(put===1&&work<1){
    bend(o,.689-lifting*.625)
    o.tilt+=.144*act
    if(k===1){
      arm(o,1,.389,1.384-.53*lifting,.382,1,'hold')
      arm(o,-1,.201,.827,.472,act)
      s.after(()=>{
        const m=s.use('hammer',g=>{
          trim(g,0,.124,0,.082,.626,wood)
          trim(g,0,.42,.014,.401,.173,inks.slate)
        })
        const p=wrist(o,1)
        inFrame(m,p.x,p.y,p.z,.982,.243-1.32*lifting)
      })
    }else{
      both(o,.273,.638+.567*lifting,.476,1,'hold')
      s.after(()=>{
        const g=s.use('supply'+k,p=>bundle(p,k))
        const v=between(o),fly=ease(stroke,.516,.898)
        v.lerp(V(.492+cos(12*work)*.411,.371+2.243*work,-.913),fly)
        inFrame(g,v.x,v.y+.476*arc(fly),v.z,.794*(1-fly),fly*1.326)
      })
    }
    if(brick)s.after(()=>{
      const p=head(o,-.203,.291,.26)
      sprinkle(s,'sweat',p.x,p.y,p.z,stroke,sky,3,.177,.53,.589)
    })
  }
  house(s,k,1.526,-1.297,stage)
  if(brick){
    for(let i=0;i<2;i++){
      const brother=actor(pink[i],-6.456-i*1.123,-.37,.92)
      go(brother,-3.627+i*1.328,-.047,s.step(4,2.376,.219-i*.367),.534)
      wave(brother,1,s.progress(4,2.012,2.179+i*.812))
      jump(brother,over(4,.342+i*.155,.512+i*.156),.296)
      brother.joy=beat(4,.379,.68)
      point(brother,1,beat(4,.67,.94))
      go(brother,-2.488+i*1.108,.698,over(6,.027,.544),.154)
      concert(s,brother,band[i],over(6,.559,.88),over(6,.455,.628))
    }
    const reply=beat(5,0,.861)
    o.yaw-=1.141*reply;o.look-=2*reply
    o.nod+=reply*.114*cos(t*4.89)
  }
  const end=over(last,brick?.318:.04,brick?.67:.34)
  go(o,brick?-.012:-1.118,.926,end,.097)
  jump(o,progress(last,1.042,brick?1.574:.814),.257)
  concert(s,o,band[k],beat(last,.337,1),end)
}
function huff(s,w,n,count,begin=0,end=1,len=2.33){
  const part=(end-begin)/count
  let wind=0
  for(let j=0;j<count;j++){
    const u=s.over(n,begin+part*j,begin+part*(j+1))
    const inhale=arc(ease(u,0,.341)),exhale=arc(ease(u,.326,.926))
    w.lean+=.29*exhale-.223*inhale;w.nod-=.218*inhale+.127*exhale
    w.puff+=.842*inhale;w.shut+=inhale+exhale*.413
    if(u>.349&&u<.947)w.open=true
    wind+=exhale
    breath(s,w,1,clamp((u-.331)/.669),'gust',len)
  }
  return wind
}
function chase(s){
  const {page,actor,t,now,over,beat,at,step,progress}=s
  const k=page-6,collapse=step(5,1.598,-.347)
  const w=actor('e',-6.393,-.301,1.506)
  go(w,-1.966,.012,over(2,-.119,.504),1.198)
  w.angry=beat(2,.521,.991)+beat(3,.481,1)
  w.nod+=.272*sin(t*7.07)*beat(2,0,.611)
  w.lean+=.194*beat(3,.526,.983)
  w.surprise=beat(5,.159,.691)
  const wind=huff(s,w,4,1+k,k?-.011:.324,1,2.497)
  house(s,k,1.526,-1.297,1,collapse,1,'house'+k,k?beat(1,.354,.871):0,wind*.093*sin(t*11.1))
  for(let j=0;j<=k;j++){
    const arriving=k===1&&j===0,x=k?1.061+j*1.029:1.651
    const o=actor(pink[j],arriving?-4.743:x,.335+.102*j,arriving?1.251:-.499)
    if(arriving)go(o,x,.335,over(1,-.071,.838),-.741)
    if(!k)concert(s,o,'flute',beat(1),1-over(2,0,.327))
    if(j)arm(o,-1,.604,1.114,.224,beat(1,.087,.916),'open')
    startle(o,beat(2,.278+.079*j,.776+.107*j))
    no(o,over(3,.003+j*.048,.336+j*.067))
    const afraid=ease(t,s.span(3,.467),s.span(3,.791))
    o.sad=afraid
    o.down+=.163*wind;o.tilt-=.133*wind;o.nod+=.167*wind
    both(o,.327,1.25,.443,afraid*(1-step(6,.359)),'hold')
    jump(o,progress(5,1.358,.284+.231*j),.537)
    o.shut+=beat(5,.148,.625)
    go(o,5.513+j*1.33,.443+.194*j,over(6,-.069-.127*j,1.141-.107*j),1.563)
  }
  const sand=s.use('splinters'+k,g=>{
    for(let i=0;i<24;i++)trim(g,0,0,0,k?.481:.385,k?.126:.039,k?inks.oat:i%2?gold:inks.yellow)
  })
  sand.children.forEach((m,i)=>{
    const f=clamp(1.35*collapse-.084*(i%5))
    m.visible=f>0
    m.position.set(1.25+1.006*sin(i*3.1)+(1.255+1.375*cos(i*1.29))*f,1.088+.818*cos(i)*(1-f)+arc(f)*1.437-.841*f,-.332+.677*sin(i*2))
    m.rotation.z=f*9.645+i
  })
  if(!k&&collapse>.17)s.after(()=>{
    const hat=s.use('straw wig',g=>bundle(g,0))
    const f=ease(collapse,.17,.997)
    const p=V(1.647,2.676,-1.076).lerp(head(w,0,.414,.061),f)
    p.y+=arc(f)*1.433
    inFrame(hat,...p.toArray(),f*1.497,pi*2*f+.267)
  })
  if(k)w.tilt+=.095*beat(5)*sin(t*7.62)
  w.yaw-=.461*over(5,.589,.971)
}
// The wood sits inside the brick arch. The painted door is covered by
// the room at the back of the recess, even when the leaf opens fully.
function brickDoor(s,open){
  const z=-1.158
  const p=s.sight(.564,.672,z),q=s.sight(.623,.394,z)
  const w=q.x-p.x,h=q.y-p.y
  const door=s.use('brick house threshold',g=>{
    const arch=[[-w,0],[w,0],...Array.from({length:26},(_,i)=>[w*cos(i*pi/25),h-w+w*sin(i*pi/25)])]
    const room=group(g)
    patch(room,0,0,0,arch,'#70402a',(o,a,r,l)=>{
      r('#d79b5a',-w,.297,w*2,h)
      r('#a3602e',-w,.297,w*2,.119)
      r('#60372a',-.39,.417,.659,.623)
      r('#ffa938',-.349,.467,.584,.53)
      r('#703724',-.088,.449,.038,.56)
      r('#703724',-.391,.718,.684,.043)
      for(const d of sides)o('#8d4224',d*.481,.624,.15,.42)
    }).scale.set(1.066,1.088,1)
    const hinge=group(g,w,0,.054)
    hinge.scale.x=-1
    patch(hinge,w,0,0,arch,'#88462a',(o,a,r,l)=>{
      for(let j=-2;j<=2;j++)l('#5c301d',.019,[j*w*.35,0],[j*w*.35,h])
      for(const y of [.249,.62*h]){
        r('#542f23',-w,y,.321,.071)
        for(const x of [-w+.087,-w+.25])o('#be8145',x,y+.035,.017)
      }
    })
    disk(hinge,w*1.698,h*.414,.063,.075,.075,gold)
    const panel=group(g,0,0,.009)
    cut(panel,arch.map(([x,y])=>[x*1.146,(y+.076)*1.012-.03]),'#683a28',null,0,0,0,
      {holes:[arch.map(([x,y])=>[x*.987,y+.062])],thickness:.106})
    for(let j=0;j<5;j++)block(g,0,-.084,-.29-.512*j,2*w,.079,.532,'#a0643b')
    return {room,hinge}
  })
  inFrame(door,...p.toArray())
  const {room,hinge}=door.userData.parts
  recess(s,door,room,2.562)
  // Swing into the house to keep the approach on the left clear.
  hinge.rotation.y=-open*1.494
  foreground(s,'brickwork right',[[.565,.346],[.776,.346],[.776,.709],[.617,.709],[.618,.495],[.611,.442],[.591,.411],[.565,.394]],z)
  foreground(s,'brickwork left',[[.44,.346],[.565,.346],[.565,.394],[.539,.409],[.517,.444],[.509,.497],[.509,.696],[.444,.696]],z)
  foreground(s,'brick steps',[[.481,.673],[.633,.673],[.641,.716],[.478,.716]],z+.045)
  return p
}
function shelter(s){
  const {actor,t,plate,beat,over,progress,step}=s
  if(plate==='tp_bg_brick_outv2'){
    const open=over(3,-.058,.191),p=brickDoor(s,open)
    const d=actor('d',p.x+.092,p.z-1.062,.09,p.y)
    d.scale=.841
    d.absent=open<.047
    go(d,p.x+.045,p.z+.373,over(3,.061,.21),.821)
    go(d,p.x+1.104,p.z+.705,over(3,.19,.322),-1.042)
    d.y=mix(p.y,floor,over(3,.136,.269))
    d.nod+=.153*open
    wave(d,-1,over(3,.282,.601))
    const returnToDoor=over(3,.745,.876),follow=over(3,.856,1.012)
    go(d,p.x+.073,p.z+.272,returnToDoor,2.93)
    go(d,p.x,p.z-1.351,follow,pi)
    d.y=mix(d.y,p.y,returnToDoor)
    for(let i=0;i<2;i++){
      const o=actor(pink[i],-5.416+i*1.503,.641-.174*i,1.458)
      go(o,-2.158+i*1.147,o.z,over(1,.094-.102*i,.961-.128*i),.787)
      const huff=beat(2,-.288,1,.421)
      bend(o,huff*(.818+.201*cos(7.513*t+i)),.683)
      o.open=huff>.211
      const start=.348-.239*i,near=over(3,start,start+.291)
      const cross=over(3,start+.273,start+.441)
      const past=over(3,start+.397,start+.607)
      go(o,p.x,p.z+.46,near,2.986)
      go(o,p.x+.051,p.z-1.048,cross,2.995)
      go(o,p.x-1.323,p.z-1.368,past,-1.517)
      o.y+=ease(near,.476,1)*(p.y-floor)+.062*arc(near)
      o.scale=1-.172*ease(near,.227,.933)
      o.lean+=.179*arc(cross)
      o.absent=past===1
    }
    return
  }
  // Reverse shot. The leaf swings into the room. Follow its brass
  // handle, then slide the bolt through the keeper on the jamb.
  const bolt=over(4,.536,.74),close=over(4,.012,.412)
  const door=s.use('latch',g=>{
    const jamb=group(g)
    const arch=w=>[[-w,0],[w,0],...Array.from({length:27},(_,i)=>[w*cos(i*pi/26),1.964+w*sin(i*pi/26)])]
    patch(jamb,0,0,0,arch(.959),'#703d28')
    patch(jamb,0,0,.042,arch(.863),'#995a38')
    patch(jamb,0,0,.084,arch(.779),'#f0cc88',(o,a,r,l)=>{
      r('#93ac63',-.8,0,1.6,.861)
      o('#8da46a',.446,.806,.811,.497)
      o('#607917',-.534,.682,.726,.804)
      r('#b68c5c',-.8,0,1.6,.148)
    })
    const hinge=group(jamb,-.776,.035,.212)
    patch(hinge,.777,0,0,arch(.778),'#975036',(o,a,r,l)=>{
      for(let j=1;j<7;j++)l('#773a21',.019,[.222*j-.777,0],[.222*j-.777,2.724])
      for(const y of [.397,1.981]){
        r('#542b21',-.786,y,1.566,.123)
        for(let i=0;i<5;i++)o('#d69846',-.63+.31*i,y+.061,.024)
      }
    })
    const slide=trim(hinge,1.184,.728,.094,.813,.082,ink)
    for(const i of [1.001,1.339])trim(hinge,i,.729,.16,.068,.163,gold)
    const knob=disk(hinge,1.414,.966,.105,.084,.084,gold)
    trim(jamb,.852,.756,.284,.121,.162,gold)
    const pin=group(slide,0,0,.041)
    disk(pin,0,0,0,.059,.062,'#cf8338')
    return {hinge,slide,pin,knob}
  })
  inFrame(door,-3.594,floor,-.858,1.125)
  const {slide,pin,hinge,knob}=door.userData.parts
  hinge.rotation.y=-1.073*(1-close)
  slide.position.x=.978+.369*bolt
  for(let j=0;j<3;j++){
    const o=actor('dbc'[j],-2.18+j*1.366,.572-.171*j,-.912)
    const push=beat(4,0,.738-j*.085)
    if(j){
      both(o,.332,1.087,.417,push,'open')
      bend(o,push*.473)
    }else{
      const handle=knob.getWorldPosition(V())
      const latch=pin.getWorldPosition(V())
      const reach=over(4,.394,.545),away=over(4,.782,.981)
      const p=handle.lerp(latch,reach)
      const k=1-away
      const step=p.clone().add(V(.475,0,.269))
      o.x=mix(o.x,step.x,k);o.z=mix(o.z,step.z,k)
      o.walk={d:close*1.644,total:1.644,dir:2.53}
      o.yaw=-.912-.837*k
      o.focus+=.364*k
      o.nod+=.131*reach
      o.down+=.071*reach*k
      grasp(o,-1,p,k)
    }
    go(o,-.809+j*.992,.362+.23*(j===1),over(5,.052*j,.721+j*.072),.467*(1-j))
    jump(o,progress(6,.874,.254+.129*j),.292)
    both(o,.489,1.13,.189,beat(6,.623,1),'open');o.joy=beat(6)
  }
}
function roof(s){
  const {actor,beat,step,t,over,progress}=s
  const w=actor('e',-5.984,.162,1.337)
  go(w,-1.522,-.047,over(1,-.239,1.118),1.342)
  w.angry=beat(2,.323,1)+beat(3,.43,.963)
  for(let j=0;j<3;j++){
    const knock=arc(progress(2,.465,.087+j*.509))
    w.lean+=.274*knock;w.nod+=.146*knock
    arm(w,1,.204,.929,.904,knock)
  }
  const wind=huff(s,w,4,4,-.013,1,2.057)
  w.tilt+=.092*wind*sin(11.3*t)
  const sit=step(5,.441,.51)*(1-step(6,.692,3.393))
  w.haunch=sit
  w.down=.09*arc(step(5,.423,.556));w.sad=sit;w.pant=sit*(.611+.343*sin(t*11.036));w.open=sit>.4
  w.nod+=sit*(.224+.11*sin(8*t))
  w.look-=1.843*sin(2*pi*over(6,.03,.667))
  lookUp(w,beat(6,.348,.999))
  const up=over(7,.022,.419)
  go(w,1.229,-1.161,up,1.269)
  w.y+=2.56*up+.852*arc(up)
  w.scale=1-.37*up
  w.fly=.426*arc(up)
  w.roll=.282*arc(up)
  go(w,2.686,-1.162,over(7,.493,.887),1.002)
  w.nod+=.369*over(7,.756,1)
  w.lean+=.464*over(7,.836,1)
}
function cauldron(s,x,boil,heat){
  const g=s.use('cast iron',g=>{
    const coals=group(g)
    for(let j=-3;j<=3;j++){
      const log=block(g,j*.179,0,.096,.154,.151,.657,j%2?wood:inks.cocoa)
      log.rotation.z=.164*j
      patch(coals,j*.191,.071,.275,leaf(.335,.506+.191*cos(j)),j%2?gold:inks.rust)
    }
    const steam=group(g)
    for(let j=0;j<9;j++)disk(steam,0,0,0,.071,.071,j%2?sky:ivory)
    for(const d of sides){
      disk(g,d*.827,.966,.082,.213,.089,ink)
      const grip=block(g,d*.94,.902,.07,.089,.083,.548,'#562f2b')
      for(const side of sides)disk(grip,0,.036,.272*side,.058,.054,gold)
    }
    disk(g,0,1.054,.147,.916,.206,ink)
    disk(g,0,1.083,.172,.867,.174,'#9bd4da')
    const front=patch(g,0,0,.397,soft([[-.833,1.091],[-.677,.578],[-.389,.31],[.391,.31],[.693,.552],[.831,1.091],[0,.87]],2),'#382632',(o,a,r,l)=>{
      l('#765463',.042,[-.601,.739],[-.451,.554],[-.292,.483]);o(gold,.582,.825,.044)
    })
    return {steam,coals}
  })
  inFrame(g,x,floor,.141)
  const {coals,steam}=g.userData.parts
  coals.children.forEach((m,j)=>{
    m.scale.set(heat,(1+.414*cos(s.t*6.89+j*1.461))*heat,1)
    m.rotation.z=.198*sin(7.014*s.t+j)
  })
  steam.children.forEach((m,j)=>{
    const a=(s.now*.836+j*.379)%1
    m.position.set(.717*cos(j*2.22+a),1.07+a*.754,.091+.178*sin(j))
    m.scale.setScalar(boil*arc(a)*(j%3?.72:1.173))
  })
}
function drop(s){
  const {t,step,actor,plate,beat,over,progress,at}=s
  if(plate==='tp_bg_sunset'){
    const pop=over(8,-.043,.163),land=over(8,.362,.583),flight=over(8,-.013,.595)
    // The last camera stays put. The rising plume turns into a landing
    // behind the field and the wolf runs all the way to the next ridge.
    const x=-2.861+4.627*flight
    const w=actor('e',x,-.849,1.378,1.146+1.024*pop+.568*arc(flight)-2.092*land)
    w.roll=(.394-.927*flight)*arc(flight)
    w.fly=pop*(1-land);w.scale=.622-.132*land;w.surprise=1-land
    w.down+=.137*arc(land)
    go(w,5.623,-1.009,over(8,.637,1.155),1.484)
    const g=s.use('roof tiles',g=>{
      for(let j=0;j<4;j++){
        const wide=2.759-j*.473
        patch(g,-3.263,.114+.306*j,.294-.081*j,[[-wide,0],[wide,0],[wide-.563,.412],[-wide+.539,.412]],j%2?'#8e4737':'#aa573c',(o,a,r,l)=>{
          for(let n=-4;n<5;n++)l('#6c3028',.025,[n*.63,0],[n*.579,.41])
        })
      }
      block(g,-2.936,1.221,.023,.969,.704,.623,inks.brick,(o,a,r,l)=>{
        for(let i=0;i<4;i++){
          r(inks.oat,-.484,i*.178,.97,.025)
          r(inks.oat,i%2?.181:-.199,i*.178,.023,.178)
        }
      })
      block(g,-2.936,1.925,.022,1.106,.157,.773,inks.cocoa)
    })
    sprinkle(s,'smoke',-2.879,2.159,-.171,over(8,-.021,.381),ivory,21,1.46,1.314)
    sprinkle(s,'dust',1.734,.438,-.592,over(8,.51,.781),inks.oat,8,.561,.857,.107)
    return
  }
  const push=over(2,.044,.893),boil=step(3,1.53),heat=step(3,.609,-.634)*.437+.563*over(4,.147,.738)
  const x=mix(-1.981,0,push),down=over(5,.636,1.039),up=over(7,.487,1.269)
  cauldron(s,x,boil,heat)
  for(let i=0;i<3;i++){
    const left=i!==1
    const o=actor('bdc'[i],[-3.346,-.817,2.561][i],.554,left?1.021:-.813)
    if(i===2)o.yaw=-.786
    lookUp(o,beat(1,.126,.929))
    if(i===2)point(o,-1,beat(1,.399,.934),.476)
    if(i<2){
      const side=i?1:-1
      const pull=over(2,-.164,.016)*(1-over(2,.901,1.092))
      go(o,i===0?-1.389:1.327,.613,push,i?-.734:.849)
      o.x=mix(o.x,x+side*1.337,pull)
      o.z=mix(o.z,.211,pull)
      o.yaw=mix(o.yaw,-side*1.501,pull)
      o.look=-side
      for(const d of sides)grasp(o,d,V(x+side*.94,1.021,.211+side*.237*d),pull)
      o.lean+=.098*pull
    }else{
      const feed=over(4,.033,.549)
      const axe=beat(4,-.153,.622)
      both(o,.244,.803,.456,axe,'hold')
      bend(o,.812*axe)
      if(feed<1)s.after(()=>{
        const p=between(o).lerp(V(.193,.277,.554),feed)
        inFrame(s.use('firewood',g=>bundle(g,1)),...p.toArray(),.684*(1-feed),feed*.692)
      })
    }
    peek(o,beat(3,.324,.849)*.726)
    lookUp(o,beat(5,.394,.91)+beat(7))
    const scare=beat(6,-.033,.632)
    startle(o,scare);jump(o,progress(6,.921,-.193+.093*i),.248)
    go(o,[-2.673,1.876,3.154][i],.717,over(5,.414,.736),i?-.653:.799)
    o.joy=over(7,.508,.854)
  }
  const w=actor('e',-.03,-.047,.77,.514+4.67*(1-down)+4.86*up)
  w.stand=1;w.surprise=down;w.open=down>.528
  w.fly=.97;w.scale=.827;w.roll=.21+.361*sin(t*3.721)
  w.absent=down===0||up===1
  w.y+=.19*sin(pi*over(6,.233,.829))
  sprinkle(s,'splash',0,1.076,.632,progress(6,1.49,-.351),sky,24,1.703,2.277,.264)
}
function village(s){
  const {actor,over,t,beat,step}=s
  for(let i=0;i<3;i++){
    const x=[-3.147,.153,3.343][i]
    const grow=i===2?1.11:over(3,.011+i*.213,.663+i*.214)*1.121
    house(s,2,x,-1.43,grow,0,.789,'village'+i,i===2?1-over(1,.116,.737):0)
    const plume=s.use('chimney puffs '+i,g=>{
      for(let i=0;i<5;i++)disk(g,0,0,0,.12,.117,ivory)
    })
    plume.children.forEach((m,j)=>{
      const v=(t*.383+.184*j+.136*i)%1
      m.position.set(x+.718-.578*v,2.621+.994*v,-1.388)
      m.scale.setScalar(arc(v)*over(4,.068+i*.127,.571+i*.163)*(1+v*.75))
    })
    const o=actor(pink[i],2.643+i*.333,-.873,-.829)
    go(o,x+.059,.42-.173*i,over(1,.043+.154*i,.674+.153*i),.337-.392*i)
    const plan=beat(2,.073,.884)
    arm(o,i? -1:1,.522,1.316,.299,plan,'point')
    if(i<2){
      const v=grow*4%1
      if(grow<1){
        bend(o,.714*arc(v));both(o,.27,.894+.24*sin(pi*v),.418,1,'hold')
        s.after(()=>{
          const g=s.use('two more walls'+i,g=>bundle(g,2))
          const p=between(o)
          inFrame(g,...p.toArray(),.829*(1-ease(v,.79,1)),0,o.yaw)
        })
      }
    }else wave(o,-1,over(3,.13,.532))
    go(o,-1.669+1.67*i,1.066-.258*(i%2),over(4,.109,.806),.214-.227*i)
    o.joy=over(4,.736,.972)
    concert(s,o,band[i],beat(5,-.197,1.341),over(4,.691,.958))
    jump(o,s.progress(5,.937,.701+i*.551),.179)
  }
}
export default function pigs(s){
  // During the crossing the house just left remains in the previous
  // clearing. Re-evaluate its state on a seek, including the wreckage.
  if(s.page>=4&&s.page<=7){
    const lot=s.page>=6?s.page-6:s.page-3
    for(let k=0;k<3;k++){
      if(k===lot||s.page<6&&k>lot)continue
      house(s,k,1.526+(k-lot)*8.32,-1.297,1,Number(s.page===7&&k===0))
    }
  }
  switch(s.page){
    case 1:return family(s)
    case 2:return shop(s)
    case 3:case 4:case 5:return build(s)
    case 6:case 7:return chase(s)
    case 8:return shelter(s)
    case 9:return roof(s)
    case 10:return drop(s)
    case 11:return village(s)
  }
}
pigs.width=page=>[0,10.65,9.269,9.634,9.634,10.65,10.761,10.761,9.512,11.558,10.172,11.492][page]
pigs.openings={tp_bg_brick_outv2:[.509,.62,.695]}
