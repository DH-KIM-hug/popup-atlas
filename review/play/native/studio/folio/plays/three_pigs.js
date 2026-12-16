import {V,pi,sin,cos,sides,group,cut,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {recess,foreground,floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {bundle,house} from './houses.js?v=tales29'
import {score} from './pig_music.js?v=reeds1'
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
    go(o,1.916+i*1.247,.153+i*.344,ease(t,at(6)+2.612-.182*i,s.until(7)+.74-i*.098),1.397)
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
    const o=s.actor(pink[i],x-3.229,.019,1.031)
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
// All waypoints are in the printed doorway's frame. The door jamb,
// boots and sill keep their relationship even on the angled houses.
function doorway(g){
  const {sill,windows,middle}=g.userData.parts
  const point=(x,z)=>sill.localToWorld(V(x,0,z))
  const turn=g.rotation.y
  function walk(o,x,z,u,yaw){
    const p=point(x,z)
    go(o,p.x,p.z,u,yaw)
  }
  function enter(o,approach,cross,scale=.703,depth=-.738){
    walk(o,0,.531,approach,turn+pi)
    walk(o,0,depth,cross,turn+pi)
    const step=ease(approach,.827,1)
    o.y=mix(floor,point(0,0).y,step)
    o.scale=mix(1,scale,ease(approach,.042,.866))
    o.down+=.131*step
    o.lean+=.137*arc(cross)
  }
  const seat=i=>windows[i].x-middle+(i?.205:.151)
  return {point,walk,enter,seat,turn}
}

function chase(s){
  const {page,actor,t,over,beat,step,progress}=s
  const k=page-6,collapse=step(5,1.598,-.347)
  const w=actor('e',-6.393,-.301,1.506)
  go(w,-1.966,.012,over(2,-.119,.504),1.198)
  w.angry=beat(2,.521,.991)+beat(3,.481,1)
  w.nod+=.272*sin(t*7.07)*beat(2,0,.611)
  w.lean+=.194*beat(3,.526,.983)
  w.surprise=beat(5,.159,.691)
  const wind=huff(s,w,4,1+k,k?-.011:.324,1,2.91)
  // The first brother runs in at the sound of footsteps. At the
  // wooden house the second brother is already at the far window.
  const open=k?over(1,-.012,.201):over(2,-.093,.006)
  const approach=k?over(1,-.015,.428):over(2,-.024,.116)
  const cross=k?over(1,.417,.663):over(2,.111,.246)
  const close=k?over(1,.73,.942):over(2,.304,.407)
  const settle=k?over(1,.666,1.007):over(2,.261,.436)
  const shutters=k?over(1,.711,.947):over(2,.33,.44)
  const home=house(s,k,1.526,-1.297,1,collapse,1,'house'+k,open-close,wind*.046*sin(t*11.1),[shutters,1])
  const {point:spot,seat,walk,enter}=doorway(home)
  for(let j=0;j<=k;j++){
    const waiting=j===1,atWindow=waiting?1:settle
    const start=spot(seat(j),-.321)
    const o=actor(pink[j],waiting?start.x:k?-2.394:2.271,waiting?start.z:k?.317:-.122,waiting?-.794:k?1.4:-.535,waiting?start.y:floor)
    if(!waiting){
      if(!k)concert(s,o,'flute',beat(1),1-over(2,-.107,-.025))
      else{
        const glance=1-over(1,-.012,.188)
        o.focus-=glance*.738
        o.nod-=glance*.117
      }
      enter(o,approach,cross)
      walk(o,seat(0),-.321,settle,-.569)
      o.down-=.131*settle
    }else{
      o.scale=.703
      arm(o,-1,.426,1.336,.27,beat(1,.139,.582),'open')
      o.nod+=.113*arc(cross)
    }
    const brace=atWindow*(1-step(5,.441,-.358))
    o.down+=brace*(k?.226:.277)
    o.lean+=.105*brace;o.nod-=.194*brace
    o.focus-=.147*atWindow
    startle(o,.571*beat(2,.515+.068*j,.765+.052*j))
    no(o,over(3,.003+j*.048,.336+j*.067))
    const afraid=ease(t,s.span(3,.467),s.span(3,.791))
    o.sad=afraid
    o.down+=.114*wind;o.tilt-=.112*wind;o.nod+=.129*wind
    both(o,.232,1.056,.301,afraid*(1-step(5,.874)),'hold')
    // The storm takes the wall first. Duck, then scramble off the
    // exposed floor in separate lanes, keeping the two brothers in order.
    const out=step(5,1.055,.284+.135*j)
    const duck=step(5,.431,-.358)*(1-ease(out,0,.615))
    o.down+=.258*duck;o.tilt+=.171*duck
    o.shut+=beat(5,.031,.431)
    const x=k?.885+1.383*j:1.273
    go(o,x,.562+.147*j,out,-.474)
    o.y=mix(o.y,floor,out)
    o.scale=mix(o.scale,1,out)
    jump(o,progress(5,1.088,.477+.135*j),.308)
    startle(o,beat(5,.506,.746))
    const escape=over(6,-.069-.127*j,1.141-.107*j)
    go(o,3.054+j*1.186,.443+.194*j,escape,1.452)
    const glance=ease(escape,.012,.131)
    o.focus-=glance*(.738+.147*arc(escape))
    o.nod-=glance*.117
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
function shelter(s){
  const {actor,t,plate,beat,over,progress,step}=s
  if(plate==='tp_bg_brick_outv2'){
    const open=over(3,-.052,.119)
    const g=house(s,2,1.526,-1.297,1,0,1,'house2',open)
    const {point:spot,walk,enter,turn}=doorway(g)
    // Only one brother can use the sill at a time. The youngest
    // comes all the way out, then stands beyond the right jamb.
    const p=spot(0,-1.084)
    const d=actor('d',p.x,p.z,turn,p.y)
    const greet=over(3,.239,.357),back=over(3,.672,.795)
    walk(d,0,.56,over(3,.101,.246),turn+.659)
    walk(d,1.133,.745,greet,-1.066)
    wave(d,-1,over(3,.296,.631))
    walk(d,0,.556,back,turn+pi)
    const follow=over(3,.788,.932)
    walk(d,0,-.725,follow,turn+pi)
    walk(d,.674,-.516,over(3,.924,.974),-.7)
    d.y=mix(p.y,floor,greet-back)
    d.scale=.677+.176*(greet-back)
    d.down=.148*(1-greet+back)
    d.nod+=.099*open
    for(let i=0;i<2;i++){
      const o=actor(pink[i],-4.336+i*1.256,.641-.174*i,1.458)
      go(o,-2.158+i*1.147,o.z,over(1,.094-.102*i,.961-.128*i),.787)
      const huff=beat(2,-.288,1,.421)
      bend(o,huff*(.818+.201*cos(7.513*t+i)),.683)
      o.open=huff>.211
      const near=i?over(3,.144,.397):over(3,.334,.612)
      const cross=i?over(3,.391,.542):over(3,.608,.764)
      enter(o,near,cross,.686,i?-.928:-1.169)
      if(i)walk(o,1.336,-1.007,over(3,.539,.739),-.775)
      else walk(o,-1.018,-1.159,over(3,.763,.91),.63)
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
  const reveal=over(2,.433,.663)-over(5,.027,.448)
  const g=house(s,2,1.526,-1.297,1,0,1,'house2',0,0,[reveal,reveal])
  // They answer the wolf without unbolting the front door.
  if(reveal>0){
    const {windows}=g.userData.parts
    for(let j=0;j<2;j++){
      const peek=over(2,.437+.062*j,.759+.043*j)-over(5,-.117,.372)
      const p=g.localToWorld(V(windows[j].x-.115,.062,-.991+.659*peek))
      const o=actor(pink[j],p.x,p.z,-.692,p.y)
      o.scale=.716;o.down=.196;o.lean+=.085;o.nod-=.158
      o.focus=-.278
      no(o,over(3,.019+.109*j,.262+.107*j),1)
      o.nod+=.133*beat(4,.02,.989)*sin(6.1*t+.844*j)
    }
  }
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
  w.y+=2.977*up+1.127*arc(up)
  w.scale=1-.37*up
  w.fly=.426*arc(up)
  w.roll=.282*arc(up)
  go(w,2.613,-1.162,over(7,.493,.887),1.002)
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
    const pop=over(8,.004,.182),land=over(8,.362,.583),flight=over(8,.017,.595)
    // Come back out of the chimney on the completed third house.
    // The audience sees the same lintel, tiles and open stack on landing.
    house(s,2,1.526,-1.297)
    const stack=2.784
    const x=stack-5.016*flight
    const w=actor('e',x,-1.709+2.246*flight,-1.378,2.469+.919*pop+.394*arc(flight)-3.31*land)
    w.absent=pop<.067
    w.roll=(-.394+.927*flight)*arc(flight)
    w.fly=pop*(1-land);w.scale=.491+.136*land;w.surprise=1-land
    w.down+=.137*arc(land)
    go(w,-5.623,.439,over(8,.637,1.155),-1.484)
    sprinkle(s,'smoke',stack,3.452,-1.47,over(8,-.021,.381),ivory,21,1.046,.991)
    sprinkle(s,'dust',-2.239,.438,.392,over(8,.51,.781),inks.oat,8,.561,.857,.107)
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
  const swing=over(1,-.002,.127)-over(1,.804,.972)
  const {point:spot,walk,turn}=doorway(house(s,2,3.393,-1.43,1,0,.713,'house2',swing))
  for(let i=0;i<3;i++){
    const x=[-3.147,.153,3.393][i]
    const grow=i===2?1.11:over(3,.011+i*.213,.663+i*.214)*1.121
    if(i<2)house(s,2,x,-1.43,grow,0,.713,'village'+i)
    const plume=s.use('chimney puffs '+i,g=>{
      for(let i=0;i<5;i++)disk(g,0,0,0,.12,.117,ivory)
    })
    plume.children.forEach((m,j)=>{
      const v=(t*.383+.184*j+.136*i)%1
      m.position.set(x+.718-.578*v,2.621+.994*v,-1.388)
      m.scale.setScalar(arc(v)*over(4,.068+i*.127,.571+i*.163)*(1+v*.75))
    })
    const start=.061+.241*i,exit=over(1,start,start+.216)
    const p=spot([0,1.043,-1.082][i],-1.113)
    const o=actor(pink[i],p.x,p.z,turn,p.y)
    if(i)walk(o,0,-1.113,over(1,start-.136,start),turn)
    walk(o,0,.712,exit,turn-.357)
    const clear=over(1,start+.204,.838+.111*i)
    o.scale=.507+.336*clear
    o.y=mix(p.y,floor,over(1,start+.204,start+.269))
    o.down=.104*(1-clear)
    go(o,x+.059,.42-.173*i,over(1,start+.204,.838+.111*i),.337-.392*i)
    const plan=beat(2,.073,.884)
    o.scale+=.157*over(4,.109,.806)
    arm(o,i? -1:1,.522,1.316,.299,plan,'point')
    if(i<2){
      const v=grow*4%1
      if(grow>0&&grow<1){
        bend(o,.714*arc(v));both(o,.27,.894+.24*sin(pi*v),.418,1,'hold')
        s.after(()=>{
          const g=s.use('two more walls'+i,g=>bundle(g,2))
          const p=between(o)
          const lay=ease(v,.592,1)
          const reach=ease(v,0,.28)
          p.lerp(V(x+.512,.327,-.476),1-reach)
          p.lerp(V(x-.517,grow*1.325+.289,-1.345),lay)
          inFrame(g,...p.toArray(),.803*ease(v,0,.198)*(1-ease(v,.84,1)),0,o.yaw)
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
  if(s.page>=4&&s.page<=9&&s.world.onLand){
    const lot=Math.min(2,s.page>=6?s.page-6:s.page-3)
    for(let k=0;k<3;k++){
      if(k===lot||s.page<6&&k>lot)continue
      house(s,k,1.526+(k-lot)*8.32,-1.297,1,Number(s.page>=7&&k<lot))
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
pigs.score=score
