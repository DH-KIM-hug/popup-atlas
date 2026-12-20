import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {pendulum,chute,cover,stoneRing} from './kids.js?v=tales29'
const kids='adefghi'
function family(s,first,last){
  const {actor,t,over,progress,beat}=s
  const mum=actor('b',first?-2.896:.178,.061,.589)
  if(first){
    const tuck=over(3,.147,.606)
    arm(mum,-1,.49,.927,.291,tuck,'hold')
    s.after(()=>{
      const v=V(-3.673,floor,.42).lerp(wrist(mum,-1).add(V(0,-.611,.021)),tuck)
      s.item('basket',...v.toArray(),.838,-.124*tuck)
    })
    bend(mum,arc(tuck),.85)
    const warn=beat(4,.395,.97)
    arm(mum,1,.529,1.29+.091*sin(s.t*6.5),.281,warn,'point')
    mum.lean-=.135*warn
    const low=beat(5,.524,.947)
    arm(mum,1,.549,.769,.331,low,'point');bend(mum,low,.623)
    mum.nod+=.12*sin(t*4.161)*beat(6,.393,.917)
    wave(mum,1,over(7,-.103,.549))
    go(mum,-5.658,-.293,over(7,.267,1.118),-1.122)
  }else{
    mum.joy=beat(2)+beat(3)+beat(4)
    both(mum,.587,1.14+.154*sin(4.376*t),.164,beat(2)+beat(3),'open')
    jump(mum,progress(3,1.018,1.094),.32)
    wave(mum,1,over(4,.359,.913))
  }
  for(let i=0;i<7;i++){
    const x=first?-1.634+i*.879:-3.428+i*1.138
    const o=actor(kids[i],x,.318+.741*(i%2),first?-.692:-.143*x)
    if(first){
      const it=progress(1,.821,.751+i*.421)
      jump(o,it,.136);o.joy=arc(it)
      const a=over(2,.05*i,.632+.05*i)
      o.y+=Math.abs(sin(2*pi*a))*.316;o.fly=Math.abs(sin(2*pi*a))
      o.yaw+=.316*arc(a)*cos(7.14*t+i)
      lookUp(o,beat(4)+beat(5,0,.412));peek(o,beat(5,.544,.913))
      const answer=progress(6,1.139,.139+i*.271)
      o.perk=beat(4,.113,.919)+beat(5)
      jump(o,answer,.296);o.joy=beat(6,.043,.953);o.open=o.joy>.21
      go(o,x-.844,.394+.602*(i%2),over(7,.312+i*.032,.741+i*.035),-.921)
      o.tilt+=.144*beat(7,.778,.984)
    }else{
      const circle=s.fit(2,3),a=([5,6,4,0,3,1,2][i]/7+circle)*2*pi
      const circleX=.167+3.216*sin(a),circleZ=.277+1.244*cos(a)
      const enter=over(1,.063,.923),breakLine=over(4,.077,.669)
      go(o,circleX,circleZ,enter,0)
      if(circle>0&&circle<1){
        const theta=Math.atan2(3.216*cos(a),-1.244*sin(a))
        o.yaw=.716*Math.tanh(3.011*cos(a))*Math.min(1,arc(circle)*6)
        o.walk={d:14.01*circle,total:14.01,dir:theta}
      }
      o.splay=.351
      const link=over(2,-.067,.143)*(1-over(3,.125,.394))
      o.rear=link
      jump(o,(circle*5+i/7)%1,.282*Math.min(1,arc(circle)*4))
      go(o,x,.916+.726*(i%2),breakLine,-.104*x)
      o.yaw=mix(o.yaw,-.104*x,breakLine)
      o.rear+=breakLine*.717
      o.focus-=.248*sin(o.yaw)
      o.joy=1;o.perk=sin(t*6.416+i)*.258
      jump(o,progress(4,.831,2.617+.134*i),.179)
    }
  }
}
function behind(s,white=false){
  const {t,page,over,beat,progress,actor}=s
  const knock=page===2
  let door=0
  if(!knock)door=chute(s,white?over(6,.673,.994):0,white?1:0,
    white?1-over(6,.383,.697):over(8,.513,.933)*(1-over(9,.483,.84)))
  const ready=knock?beat(1,.478,1):white?beat(6,.09,.632):beat(8,.13,.773)
  if(knock){
    const lock=s.sight(.415,.591,-1.643)
    const bolt=s.use('lock',g=>{
      trim(g,0,0,0,.553,.064,ink)
      disk(g,.277,0,.053,.106,.102,ink)
    })
    inFrame(bolt,...lock.toArray(),.884,-.094*beat(8)*sin(9*t))
    for(let i=0;i<3;i++)sprinkle(s,'knock',lock.x+.027,lock.y+.58,.063,progress(1,.589,.571+i*.694),gold,5,.452,.532,.031)
  }
  for(let i=0;i<7;i++){
    const side=i<4?-1:1
    const x=knock?side*(1.217+.829*(i%4)):-1.886+.944*i
    const z=.122+.805*(i%2)
    const o=actor(kids[i],x,z,knock?-side*.737:-.632)
    if(knock){
      jump(o,progress(1,.861,.37+i*.374),.257)
      const confer=beat(4,.014,.746)
      o.yaw+=side*1.28*confer*(i%2);o.look+=side*2*confer*(i%2)
      o.perk=beat(5,.034,.461);o.shut=arc(progress(5,.412,1.894+.091*i))
      no(o,over(6,.226,.793))
      o.sad=beat(6);o.angry=beat(7)
      o.lean+=.236*beat(7,.153,.787)
      jump(o,progress(7,.897,.106+.234*i),.259)
      o.open=beat(6,.192,.926)+beat(7)>.71
      go(o,x-side*.487,z,over(8,.113,.813),-.579*side)
    }else{
      if(i===0)go(o,door+1.254,.12,white?over(6,.227,.677):over(8,.063,.719),-.833)
      peek(o,ready*.669)
      o.perk=ready;o.joy=white?beat(6,.159,.841):0
      if(white)jump(o,progress(6,.898,1.173+i*.351),.239)
      else{no(o,over(9,.094+i*.046,.647+.053*i));o.angry=beat(9)}
    }
  }
}
function doorstep(s){
  const {page,t,plate,actor,beat,over,progress}=s
  if(plate!=='wg_bg_door_v2')return behind(s,page===4)
  const w=actor('c',-2.182,.211,.793)
  if(page===2){
    go(w,-1.092,-.351,over(2,-.127,.796),1.048)
    for(let j=0;j<3;j++){
      const tap=arc(progress(3,.536,-.562+j*.609))
      arm(w,1,.278,1.468,.645,tap);w.lean+=.161*tap
    }
    w.lean+=.247*beat(3,.217,.972)
    w.nod+=.111*sin(6.1*t)*beat(3,.016,.954)
    if(t>s.at(9)-.282){
      w.sad=1;w.angry=1;w.nod+=.237
      go(w,-6.813,.242,over(9,.296,1.184),-1.301)
    }
    return
  }
  if(page===3){
    go(w,-3.019,.743,over(1,.096,.622),.087)
    go(w,-1.448,.297,over(2,-.019,.608),.346)
    const think=beat(2,.031,1)
    scan(w,over(1,.693,.973),.717)
    arm(w,-1,.155,1.585,.438,think);w.nod+=.222*think
    point(w,1,beat(3,.094,.371),.342)
    const reach=over(3,.411,.707),chew=over(4,.056,.814)
    arm(w,1,.426-.351*chew,1.364+.356*chew,.557,reach*(1-over(4,.859,.993)))
    if(reach>0&&chew<1)s.after(()=>{
      const qr=wrist(w).lerp(mouth(w),chew)
      s.item('chalk',...qr.toArray(),1.184*reach*(1-chew),-1.068)
    })
    w.nod+=.146*sin(t*9.269)*beat(4);w.shut=beat(4,.154,.81);w.open=beat(4)>.5&&sin(10*t)>0
    s.after(()=>{for(let j=0;j<3;j++)sprinkle(s,'chalk crumbs',...mouth(w).toArray(),progress(4,.821,.912+.917*j),ivory,7,.236,.597,.42)})
    const voice=beat(5,.186,.918)
    lookUp(w,.627*voice);arm(w,-1,.188,1.341,.362,voice)
    go(w,-.852,-.632,over(6,.016,.889),1.328)
    w.nod-=.144*beat(7)
    arm(w,-1,.221,1.422,.551,beat(7))
  }else flour(s,w)
}
function flour(s,w){
  const {t,over,at,beat,progress}=s
  const get=over(1,.509,.822),soak=over(3,.031,.349)
  go(w,-.597,.34,over(1,-.034,.464),.778)
  go(w,-1.282,-.17,over(2,.016,.849),1.053)
  const sack=s.use('flour sack',g=>{
    patch(g,0,0,0,soft([[-.352,0],[-.426,.374],[-.287,.719],[-.383,.868],[.398,.866],[.26,.711],[.464,.31],[.327,0]]),'#cc9b5c',(o,a,r,l)=>{
      l(wood,.037,[0,.156],[0,.613])
      for(const d of sides)for(let j=0;j<3;j++)o(ivory,.072*d,.316+j*.081,.034,.077,d*.614)
    })
    disk(g,0,.857,.08,.382,.114,ivory)
  })
  bend(w,.774*arc(get)+.869*arc(soak))
  const reach=get*(1-over(3,.497,.779))
  arm(w,-1,.319,1.048,.572,reach,'hold')
  s.after(()=>{
    const p=V(.332,floor,.834).lerp(wrist(w,-1).add(V(0,-.773,.085)),get)
    inFrame(sack,...p.toArray(),1-over(3,.398,.697))
  })
  arm(w,1,.282,1.63-.736*arc(soak),.566,beat(3,-.046,.953))
  w.white=soak>.559?[1]:[]
  const prep=beat(4,-.069,.103),sneeze=arc(progress(4,1.082,.26))
  w.lean+=.812*sneeze-.232*prep;w.shut=prep+sneeze;w.nod+=.231*sneeze
  arm(w,1,.134,1.582,.449,beat(5,.137,.898))
  w.nod+=.162*beat(5)*cos(t*11)
  s.after(()=>{
    const p=mouth(w),a=progress(4,1.532,.536)
    sprinkle(s,'flour cloud',p.x+1.09*a,p.y,p.z,a,ivory,23,.667,1.276,.694)
  })
}
function hiding(s){
  const {actor,beat,t,step,over,progress}=s
  const door=chute(s,1-over(1,.542,.998))
  const w=actor('c',door,-.766,1.052)
  w.white=[1]
  go(w,-3.414,.017,over(1,.071,.779),1.054)
  arm(w,1,.391,1.774,.628,beat(1,.078,.743))
  w.angry=beat(5,.191,.714)
  const prowl=over(5,.028,.964),checkQ=over(6,.006,.337),checkB=over(6,.342,.671)
  go(w,-1.694,-.044,prowl,.924)
  go(w,.698,.106,checkB,.837)
  w.lean+=.425*(arc(checkQ)+arc(checkB)+beat(6,.732,.98))
  w.nod+=.247*arc(prowl)+.175*sin(7.614*t)*beat(6,.662,.952)
  w.tilt+=.156*arc(over(3,.019,.866))
  w.look=cos(2*pi*over(2,.156,.961))
  arm(w,-1,.436,1.318,.489,beat(5))
  for(const u of [checkQ,checkB])arm(w,1,.411,.901+.566*u,.649,arc(u))
  const shake=beat(2,.518,.998)*sin(13.824*t)
  cover(s,-1.152,.981,0,checkQ,shake)
  cover(s,1.367,1.007,1,checkB,-shake)
  const open=over(4,.074,.342)*(1-over(4,.675,.871))
  pendulum(s,3.623,-.738,open)
  const eat=over(7,.494,.887)
  w.belly=eat
  const warm=over(8,.046,.411)
  go(w,-.287,.072,over(7,.137,.468),.235)
  go(w,-4.232,-.141,over(8,.723,1.37),-1.384)
  for(let i=0;i<7;i++){
    const last=i===6,quilt=i<3
    const x=-1.913+i*.837
    const o=actor(kids[i],x,1.802+.332*(i%2),-.567)
    const gasp=beat(1,.237+i*.072,.579+i*.061)
    jump(o,progress(1,.841,1.081+i*.127),.211)
    o.surprise=gasp;o.perk=gasp
    if(last){
      go(o,2.793,.178,over(2,.017,.819),-.614)
      scan(o,over(3,.071,.723),.911)
      lookUp(o,beat(3,.647,1))
      go(o,3.6,-.689,over(4,.231,.64),-.124)
      jump(o,over(4,.268,.602),.319)
      o.absent=t>s.span(4,.729)
      continue
    }
    const hide=over(2,.11+i*.064,.507+i*.067)
    go(o,(quilt?-1.22:1.368)+(i%3-1)*.534,.526,hide,-.038)
    jump(o,over(2,.106+i*.064,.545+i*.066),quilt?.866:1.077)
    const c=quilt?checkQ:checkB
    o.absent=hide>.94&&c<.18
    const emerge=ease(c,.146,.656)
    o.scale=1-.489*ease(hide,.571,.964)+.224*emerge
    if(hide>=1&&!o.absent)o.y+=.194*emerge
    if(!o.absent&&hide===1){
      o.yaw=(quilt?.624:-.781)*emerge
      o.sad=emerge
      const gulp=over(7,.402+i*.047,.632+i*.054)
      const v=arc(gulp)
      o.x=mix(o.x,w.x,gulp);o.y+=1.051*gulp+1.136*v
      o.z=mix(o.z,.843,gulp);o.scale*=1-gulp
      o.absent=gulp>.99
      if(warm>.02){
        // Warm picture-book cutaway. The clock is closed and only six
        // bells show in the pocket. The seventh child is still inside it.
        o.absent=false;o.walk={d:0,total:0,dir:0};o.scale=.431*warm*(1-over(8,.627,.777))
        o.x=w.x+(i%3-1)*.439;o.y=.625+.452*(i%2);o.z=1.039
        o.yaw=0;o.joy=warm;o.shut=warm;o.sad=0
      }
    }
  }
  if(warm>0){
    const pocket=s.use('inside the pocket',g=>{
      disk(g,0,0,0,.852,.814,'#f39155')
      disk(g,0,0,.042,.771,.717,ivory)
    })
    inFrame(pocket,w.x,.978,.936,warm*(1-over(8,.627,.777)))
  }
}
function mother(s){
  const {actor,t,step,over,beat,progress}=s
  const live=s.H.performanceScore?.active
  const x=s.sight(live?.153:.099,.716,-1.237).x
  const open=over(5,.018,.303)*(1-over(6,.242,.79))
  const ear=live?.824*beat(1,.15,.83)+.766*beat(4,.14,.96):0
  pendulum(s,x,-1.29,open+ear,1.118)
  const mum=actor('b',5.886,.464,-1.306)
  go(mum,1.681,.27,over(2,-.236,.593),-.699)
  startle(mum,beat(2,.527,.897))
  peek(mum,beat(3,.175,.894))
  mum.sad=beat(3,.291,.998)+beat(4)+beat(6)
  scan(mum,over(3,.118,.813))
  both(mum,.144,1.297,.33,beat(4),'open')
  go(mum,-.316,.208,over(5,.134,.745),-.716)
  const child=actor('i',x,-1.063,.734,.409)
  child.absent=t<s.span(5,.217)
  if(live){
    // Standing inside the case leaves the moving door in front of the
    // nose. The foot on the plinth stays planted until the leap.
    const out=over(5,.134,.312)
    child.absent=false
    child.yaw=.124+.61*out
    child.x-=.088*(1-out)
    child.z-=.169*(1-out)
    child.scale=1.037-.037*out
    child.shut=beat(1,.49,.518,.068)
    child.nod-=.137*beat(4)
  }
  const flee=over(5,.21,.881)
  go(child,-1.292,.775,flee,.718)
  child.y-=.331*flee
  jump(child,over(5,.224,.534),.583)
  lookUp(child,beat(6))
  child.sad=beat(6)+beat(7);child.cry=beat(7)
  child.nod+=.186*sin(7*t)*beat(6)
  go(child,-.732,.962,over(7,-.112,.324),.783)
  const comfort=step(7,.916,-.393)
  bend(mum,comfort,.756)
  arm(mum,-1,.195,.851,.478,comfort,'hold')
  mum.shut=beat(7);child.shut=beat(7,.178,.779)
  mum.tilt+=comfort*.066*cos(3.816*t)
  point(mum,1,beat(8,.511,.917),.296)
  mum.joy=beat(8,.287,.864)
}
function sleeper(s,amount=1,belly=1){
  const w=s.actor('c',1.137,.421,1.312)
  w.stand=1-amount;w.sleep=w.lie=amount;w.belly=belly*(1+.064*cos(s.t*3.014))
  w.nod+=.175*amount*sin(s.t*3)
  w.open=cos(3.014*s.t)>.537
  if(amount>.7)s.after(()=>{
    const v=mouth(w),a=s.use('sleep bubble',g=>{
      disk(g,0,0,0,.163,.169,sky,(o)=>o(ivory,-.072,.038,.052,.066))
    })
    const u=(s.t/2.493)%1
    inFrame(a,v.x+.172+.118*u,v.y+.038+.314*u,v.z,ease(u,0,.618)*(1-ease(u,.814,.959)))
  })
  return w
}
function oak(s){
  const {actor,over,beat,t}=s
  const walk=over(1,-.226,.938),creep=over(4,.017,.894)
  const mum=actor('b',-4.121,.076,1.061)
  const kid=actor('i',-5.139,.827,1.173)
  go(mum,-2.164,.074,walk,.713);go(kid,-3.153,.78,walk,.854)
  const w=sleeper(s)
  w.absent=s.plate==='wg_bg_tree'
  go(mum,-.74,.146,creep,.742);go(kid,-1.901,1.002,creep,.641)
  const shh=beat(5,.045,.429)
  arm(mum,1,.042,1.362,.391,shh,'point')
  mum.look-=1.846*shh;mum.yaw-=1.145*shh
  bend(mum,beat(5,.412,.962),.702)
  peek(kid,beat(3))
  kid.perk=beat(2,.398,.911)
  lookUp(kid,beat(5,.041,.827)+beat(6))
  kid.nod+=beat(6)*.146*cos(t*6.257)
}
function rescue(s){
  const {actor,t,over,beat,step,progress,after}=s
  const open=over(2,.137,.818),free=over(3,.09,.933),put=over(6,.192,.941),stitch=over(7,.083,.866)
  const w=sleeper(s,1,1-.313*free+.313*put)
  const mum=actor('b',-.937,.267,.686)
  go(mum,.032,.132,over(1,.013,.662),.912)
  mum.haunch=over(1,.366,.819)
  const sew=beat(2)+beat(7,-.064,.884)
  bend(mum,.536+.184*sew)
  const travel=open-stitch
  mum.x+=.246*travel
  mum.z+=.282*(sew+travel*(1-sew))
  const working=V(.686+.358*travel,.762+.078*cos(t*9.408),.796)
  grasp(mum,1,working,sew)
  if(open<1)after(()=>{
    const m=s.use('scissors',g=>{
      for(const d of sides){
        const hinge=group(g)
        trim(hinge,.114,0,0,.444,.044,inks.ash)
        disk(hinge,-.161,0,.026,.087,.092,red,(o)=>o(wood,0,0,.042))
      }
    })
    const p=wrist(mum)
    inFrame(m,p.x+.084,p.y,p.z+.09,.926,-.276)
    m.children.forEach((q,i)=>q.rotation.z=sides[i]*(.201+.194*sin(t*11.756)))
  })
  const kid=actor('i',-2.967,.601,.571)
  peek(kid,beat(2));jump(kid,progress(3,1.115,.586),.249)
  for(let i=0;i<6;i++){
    const u=over(3,.026+i*.091,.393+i*.099),v=over(3,.268+i*.083,.562+i*.087)
    const x=(i<3?-1:1)*(1.436+(i%3)*1.105+(i<3?0:.376)),z=1.106-.917*(i%2)
    const o=actor(kids[i],.936,.317,i<3?-.703:.741,.484)
    o.scale=.618+.297*u;o.absent=u<.131
    o.y+=arc(u)*(1.41+.204*(i%2))-.406*u
    go(o,x,z,u,x>0?-.718:.765)
    o.joy=beat(3,.132,.994)
    if(i<3)go(o,x+.443,z,over(5,.139,.541),.712)
    peek(o,beat(5,.075+i*.082,.346+i*.091))
    jump(o,progress(7,.781,3.052+i*.137),.171)
    if(i%2===1)continue
    const roll=over(5,.051+i*.073,.513+i*.089)
    const lift=over(6,.01+i*.093,.487+i*.095)
    const stone=s.use('stone '+i,g=>{
      const path=soft([[-.196,.078],[-.094,.203],[.12,.133],[.206,.014],[.123,-.117],[-.177,-.126]])
      patch(g,0,0,0,path,'#696677',o=>o('#999dab',-.059,.074,.051,.024))
    })
    const pos=V(x*.824,.272,1.451).lerp(V(.191+.207*i,.24,1.07),roll)
    pos.lerp(V(1.008,.637,.738),lift);pos.y+=.431*arc(lift)
    inFrame(stone,...pos.toArray(),over(4,.166,.686)*(1-ease(lift,.681,1)),7*roll)
    grasp(mum,1,pos,arc(lift))
  }
  const pocket=s.use('pocket seam',g=>{
    disk(g,0,0,0,.447,.276,'#de9264')
    disk(g,0,.017,.031,.391,.203,'#ffde9b')
  })
  inFrame(pocket,1.088,.431,.963,open*(1-stitch))
  const thread=s.use('red thread',g=>{
    for(let j=0;j<7;j++)trim(g,.081*j,0,0,.072,.021,red,j%2?.589:-.589)
  })
  inFrame(thread,.851,.55,1.017,1)
  thread.children.forEach((m,i)=>m.visible=i<stitch*7)
  mum.joy=beat(3)
  wave(mum,-1,over(4,.093,.807))
}
function well(s){
  const {actor,plate,t,beat,over,step,progress}=s
  if(plate==='wg_lb_tree_sunset'){
    const rise=over(2,.069,.891),w=sleeper(s,1-rise)
    w.shut+=beat(2,.612,.703)
    w.tilt+=.178*sin(9*t)*arc(rise)
    w.nod+=.442*beat(3,.089,.541)
    both(w,.271,.966,.548,rise)
    return
  }
  const x=s.sight(.565,.5,-1.123).x
  const plunge=over(7,-.134,.328),out=over(8,.419,.98)
  const wet=over(7,.119,.356)
  const w=actor('c',-4.362,.187,1.057)
  go(w,x-1.753,-1.057,over(4,-.176,.978),1.127)
  const carrying=1-ease(plunge,.019,.567)
  both(w,.282,.981,.561,carrying)
  w.tilt+=.161*sin(t*6.771)*arc(over(4,.105,.955))
  w.nod+=beat(5)*.247
  const lean=over(6,.011,.333)*.557+over(6,.678,.964)*.439
  w.lean+=lean*carrying
  w.nod+=.527*lean*carrying
  w.sad=beat(6,.29,.995)
  w.belly=1-plunge
  const lip=clamp(1.611*plunge)
  w.x+=1.731*lip+1.887*out;w.z+=.286*out
  w.y+=1.356*arc(lip)-.619*ease(plunge,.387,1)*(1-out)+3.971*out*(1-out)
  w.roll=-.609*arc(plunge)
  w.surprise=wet;w.wet=wet
  w.fly=arc(plunge)*.821
  w.down+=.083*arc(out)
  w.yaw-=1.226*plunge*(1-out)
  w.splay=.186
  both(w,.409,1.862,.508,wet*(1-over(8,.073,.766)))
  stoneRing(s,x,-.304,arc(plunge))
  sprinkle(s,'big splash',x,1.771,.386,progress(7,1.664,.316),sky,27,1.893,1.911,.198)
  sprinkle(s,'second splash',x+.57,1.74,.377,progress(8,1.442,1.156),sky,16,1.147,1.052,.293)
  go(w,6.707,.463,over(9,.388,1.262),1.488)
  w.stand=1-step(9,.618,.801)
  w.tilt+=.076*beat(9)*sin(t*12.641)
  for(let j=0;j<3;j++)sprinkle(s,'wet paws'+j,w.x-.207,.531,.611,progress(9,.826,1.272+.752*j),sky,5,.316,.594,.5)
}
export default function goats(s){
  switch(s.page){
    case 1:return family(s,true)
    case 2:case 3:case 4:return doorstep(s)
    case 5:return hiding(s)
    case 6:return mother(s)
    case 7:return oak(s)
    case 8:return rescue(s)
    case 9:return well(s)
    case 10:return family(s,false,true)
  }
}
goats.width=page=>[0,10.73,9.754,9.841,10.013,10.834,9.173,10.726,10.122,10.755,10.649][page]
