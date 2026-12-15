import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales26'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales26'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales26'
import {boot,hues,cutouts,shears,sew,hammer,gift,sock} from './cobble.js?v=tales26'

import {dressShop} from './workclothes.js?v=tales26'
import {room,candle,coatTrees,door,slot,top,tx,cz} from './shoeshop.js?v=tales26'

function clap(o,u,n=3){
  const w=ease(u,0,.116)-ease(u,.876,1)
  both(o,.075+.303*sin(pi*u*n)**2,1.061,.449,w,'open')
  o.nod+=sin(u*n*2*pi)*w*.068
  o.joy=Math.max(o.joy||0,w)
}
function pair(s,key,p,k=1,c=hues[0],rot=0){
  for(const j of sides){
    const q=p.clone().add(V(.102*j*k,0,.089*j*k))
    boot(s,key+j,q,k,c,rot-.324*j,.021*j)
  }
}
function yawning(s,o){
  const u=s.beat(5,.57,.942)
  arm(o,-1,.067,1.315,.328,u)
  arm(o,1,.577,1.538,.134,u,'open')
  o.shut=u
  o.nod-=.256*u
}
function lastPiece(s){
  const {actor,over,beat,t}=s
  room(s,0)
  const f=actor('f',tx,.171,-.261),g=actor('g',-2.84,.463,.472)
  wave(f,-1,over(1,.266,.744))
  const take=over(2,.145,.759),cuts=over(4,.026,.929)
  f.sad=beat(2,.177,.974)
  g.sad=beat(2)+.692*beat(3)
  g.nod+=.324*beat(2)
  bend(f,.833*arc(take))
  both(f,.282,.996,.417,take*(1-ease(cuts,.001,.233)),'hold')
  f.nod+=.193*beat(3)
  if(cuts<.164)s.after(()=>{
    const p=V(tx,top+.041,cz).lerp(between(f),take)
    const leather=s.use('last piece',q=>{
      patch(q,0,0,0,soft([[-.426,-.274],[-.365,.121],[-.455,.263],[-.073,.301],[.336,.317],[.429,.136],[.341,-.087],[.431,-.27],[.186,-.257],[-.086,-.225]],2),'#a75a2c')
    })
    inFrame(leather,p.x,p.y,p.z+.079,1-ease(cuts,0,.164))
    leather.rotation.x=-1.416*(1-take)
  })
  shears(s,'cut',f,cuts,beat(4,.082,.924))
  const place=ease(cuts,.682,1)
  if(place>0)cutouts(s,'overnight',V(-.692,top,.829),place)
  yawning(s,f)
  const off=over(5,.837,1.09)
  candle(s,1-off,-.748*arc(off))
  breath(s,f,1,off,'puff',1.02)
  const night=over(6,-.386,.562)
  const bed=cot(s,'bed',2.41,.43,inks.teal,ease(night,.802,1),1.083)
  const blanket=bed.userData.parts.blanket
  if(!blanket.userData.checks){
    for(let j=0;j<2;j++)for(let i=0;i<4;i++)if(j!==i%2)board(blanket,-.527+.355*i,-.171-j*.239,.103,.349,.245,ivory)
    blanket.userData.checks=true
  }
  for(const [j,o] of [g,f].entries()){
    const walk=ease(night,.001+j*.119,.799+j*.044)
    go(o,1.786+j*.204,-.409+.529*j,walk,.221)
    const lieDown=ease(night,.583+j*.112,.954+j*.031)
    lie(s,o,2.215+.324*j,1.093-.262*j,.226+.397*j,lieDown)
    o.sleep=o.shut=Math.max(o.shut,lieDown)
    o.y+=.361*arc(lieDown)
    if(!j)o.portrait=lieDown>.806
  }
  dim(s,.376*night)
}
function firstPair(s){
  room(s,0)
  const {actor,over,beat}=s
  const f=actor('f',1.163,.161,-.966),g=actor('g',3.492,.018,-.712)
  go(f,-.628,.1,over(1,.038,.569),-.204)
  const sit=over(1,.485,.864)-over(2,.284,.587)
  seat(s,-.666,.048,f,sit,wood,.936,-.216)
  startle(f,beat(2,.241,.931))
  lookUp(g,beat(2,.472,.798))
  scan(f,over(3,.045,.894))
  go(g,1.401,.539,over(3,.184,.915),-.673)
  const lift=over(4,.034,.365),turn=over(4,.376,.977)
  bend(f,.734*arc(lift))
  both(f,.209,1.056+.109*sin(2*pi*turn),.427,lift,'hold')
  f.tilt+=.243*sin(2*pi*turn)
  f.nod+=.201*lift;f.joy=beat(5)
  s.after(()=>{
    const p=V(tx,top,.817).lerp(between(f),lift)
    p.y-=.038*lift
    pair(s,'good morning',p,.952,hues[0],2*pi*turn)
    sparks(s,'brass',p,over(2,.12,.91),.643,9)
  })
  g.surprise=beat(6)
  scan(g,over(6,.162,.923))
  both(g,.268,1.218,.436,beat(6,.314,.981),'open')
}
function firstSale(s){
  const {actor,over,beat}=s
  room(s,0)
  const f=actor('f',-.643,.146,-.437)
  const a=actor('a',-4.43,-.681,1.01)
  const entry=over(1,.164,.951),leave=over(5,-.136,.843)
  const opened=over(1,-.286,.214)-over(1,.657,1.062)+over(5,-.206,.257)-over(5,.771,1.031)
  const doorstep=door(s,opened)
  a.x=doorstep.x
  a.absent=opened<.553&&(entry<.201||leave>.848)
  go(a,-2.618,.901,entry,1.011)
  wave(f,-1,over(1,.21,.964))
  bend(a,beat(2,.095,.511))
  const receive=over(2,.332,.736)
  const bag=over(3,.117,.671)-over(4,.167,.476)
  const pay=over(4,.202,.729)
  const pack=over(4,.584,.918)
  arm(a,1,.439,.939+.141*beat(2),.394,receive,'hold')
  arm(a,-1,.491,.948+.126*bag,.276,bag,'hold')
  arm(f,-1,.551,.917,.291,beat(2)+beat(4),'open')
  arm(f,1,.316,.97,.311,beat(5),'hold')
  const material=over(6,.091,.961)
  go(a,doorstep.x,-.604,leave,-1.957)
  if(!a.absent)s.after(()=>{
    const p=V(-1.716,top,.894).lerp(wrist(a,1),receive)
    p.z+=.147*receive
    if(pack<1)pair(s,'bought',p,.868*(1-pack))
    if(pack>0){
      const b=s.use('box',g=>{
        block(g,0,-.148,0,.689,.319,.402,inks.oat)
        trim(g,0,.012,.223,.061,.321,red)
        ribbon(group(g,0,.178,.111),red,.689)
      })
      inFrame(b,...p.toArray(),pack)
    }
    if(bag>0){
      const b=s.use('coins',g=>{sack(s.H,g)})
      const q=wrist(a,-1)
      inFrame(b,q.x,q.y-.236,q.z+.137,.538*bag,-.376*pay)
    }
  })
  if(pay>0&&material<.08)s.after(()=>{
    for(let j=0;j<4;j++){
      const u=ease(pay,j*.132,.547+j*.146)
      const q=wrist(a,-1).lerp(wrist(f,1),u)
      q.y+=.422*arc(u)+.036*j
      q.x+=.094*(j-2)
      const token=s.use('coin'+j,g=>{coin(g)})
      inFrame(token,q.x,q.y,q.z+.124,.812*ease(pay,0,.184),u*6.284)
    }
  })
  f.joy=beat(5)
  shears(s,'two',f,material,beat(6,.029,.851))
  for(const [i,d] of sides.entries())cutouts(s,'new '+d,V(tx+d*.683,top,cz),.693*ease(material,i*.286+.19,i*.297+.611))
  dim(s,.159*material,'#231b59')
}
function prosperity(s){
  const {actor,over,beat,progress}=s
  const many=over(5,.462,.977)
  const sort=progress(7,s.until(7)-s.at(7))
  room(s,Math.floor(many*9.999),sort)
  const f=actor('f',tx,.133,-.186),g=actor('g',3.679,-.162,-.412)
  const enter=over(2,.072,.932),out=over(5,-.049,.376)
  const opening=over(2,-.271,.081)-over(2,.871,1.127)+over(5,-.102,.171)-over(5,.302,.517)
  const p=door(s,opening)
  for(const [i,ch] of ['b','c'].entries()){
    const u=ease(enter,i*.244,.744+.231*i)
    const leave=ease(out,(1-i)*.252,.681+.309*(1-i))
    const q=actor(ch,p.x,-.579,.887)
    q.absent=(opening<.586&&u<.024)||u===0||leave>.967
    go(q,i?-3.762:-2.633,i?.41:1.032,u,.924)
    go(q,p.x,-.639,leave,-1.371)
    const lift=over(3+i,.132,.556)
    if(i){
      arm(q,-1,.424,.832,.243,u,'hold')
      if(!q.absent)s.after(()=>{
        const a=wrist(q,-1)
        const b=V(a.x-.094,floor,a.z)
        cord(s,'cane',a,b,.057,wood)
        const knob=s.use('knob',m=>{disk(m,0,0,0,.095,.082,wood)})
        inFrame(knob,...a.toArray(),1)
      })
    }
    arm(q,1,.419,1.072,.372,lift,'hold')
    bend(q,beat(3+i,.054,.369))
    q.joy=beat(3+i)
    const pay=over(3+i,.517,.984)
    if(!q.absent||lift<1)s.after(()=>{
      const b=V(-1.689+1.441*i,top,.827).lerp(wrist(q,1),lift)
      b.y+=.422*arc(lift)
      if(!q.absent||!lift)pair(s,'sell'+ch,b,.864,hues[1+2*i])
      if(pay)inFrame(s.use('gold'+ch,m=>{coin(m)}),...wrist(q,1).lerp(V(-1.63+.211*i,top+.143,1.033),pay).toArray(),.934*arc(pay))
    })
  }
  clap(g,over(1,.174,.967))
  wave(f,-1,over(2,.157,.75))
  arm(f,-1,.534,1.09,.286,beat(3)+beat(4),'open')
  const material=over(5,.076,.457)
  for(let i=0;i<4;i++){
    const x=tx+.733*(i-1.5)
    cutouts(s,'stack '+i,V(x,top,.813),.461*ease(material,.121*i,.531+.118*i)*(1-many))
  }
  shears(s,'four',f,material,beat(5,.126,.431))
  dim(s,.264*arc(many))
  go(f,.356,-.088,over(6,.029,.379),.726)
  point(f,1,beat(6),.294)
  f.surprise=beat(6,.45,.977)
  go(f,1.724,-.456,over(6,.681,.99),1.584)
  go(g,3.949,.262,over(6,.293,.812),-.709)
  for(let j=0;j<3;j++){
    const u=clamp(sort*3-j)
    const start=slot(6+(j+1)%3,1),end=slot(6+j,1)
    go(f,start.x-.649,-.44,ease(u,0,.208),1.533)
    go(f,end.x-.641,-.44,ease(u,.312,.799),1.567)
    const q=start.lerp(end,ease(u,.261,.841))
    const w=ease(u,.066,.23)-ease(u,.874,1)
    const lift=arc(ease(u,.245,.861))
    q.y+=.11+.461*lift;q.z+=.378*lift
    grasp(f,1,q,w)
    bend(f,.499*w*(1-lift))
  }
  if(sort>0){
    f.yaw=1.174
    f.look=1
    f.focus=.289*(1-over(8,.039,.39))
  }
  go(f,.39,.281,over(8,.113,.564),.469)
  both(f,.614,1.087,.241,beat(8),'open')
  f.joy=beat(9)
  clap(g,over(9,.026,.969))
  jump(f,progress(9,.793,.229),.219)
}


const hookA=2.033,hookB=3.712
function shush(o,w){
  arm(o,-1,.028,1.362,.313,w,'point')
  o.nod+=.161*w
}
function hide(s,presents){
  room(s)
  const {actor,over,beat,now}=s
  const f=actor('f',-1.194,.219,.361),g=actor('g',.227,.135,-.381)
  const move=presents?over(5,.198,.834):over(6,.191,.823)
  const settle=ease(move,.646,1)
  const match=presents?over(5,-.163,.156):over(5,.012,.689)
  if(!presents){
    for(const o of [f,g])lookUp(o,beat(1,.186,.663))
    shears(s,'last night',f,over(2,.024,.587),beat(2,.041,.554))
    cutouts(s,'overnight',V(-.773,top,cz),over(2,.382,.627))
    f.yaw+=.416*beat(3)
    scan(f,over(3,.243,.698))
    point(f,1,beat(3,.715,.991))
    g.nod+=.132*beat(4)*sin(now*6.41)
    point(g,1,beat(4,.453,.86),.097)
  }else{
    const drop=over(2,.147,.811)
    for(const [i,o] of [f,g].entries()){
      both(o,.26,1.031-.059*arc(drop),.431,1-ease(drop,.477,1),'hold')
      bend(o,arc(drop),.412)
      const put=i?drop:ease(drop,0,.794)
      s.after(()=>{
        const p=between(o).add(V(0,-.126,.116)).lerp(V(i?-.146:-1.426,top,.877),put)
        const q=between(o).add(V(.066,.112,.115)).lerp(V(i?-1.405:-.135,top,.677),put)
        if(i)for(let j=0;j<2;j++)gift(s,'lay '+j,j?q:p,j,.902)
        else{pair(s,'kit A',p,.452,hues[1]);pair(s,'kit B',q,.447,hues[0])}
      })
    }
    clap(g,over(3,.009,.913))
    point(f,1,beat(4,.132,.693))
    g.yaw+=.986*over(4,.096,.677)
  }
  const light=ease(match,.766,1),w=arc(match)
  const wick=candle(s,light)
  const stick=beat(5,presents?-.059:.099,presents?.21:.802)
  g.yaw=mix(g.yaw,.192,stick)
  grasp(g,1,wick.clone().add(V(-.19,-.081,-.293)),stick)
  if(stick>0)s.after(()=>{
    const p=wrist(g,1),q=p.clone().add(V(.19,.081,.293)).lerp(wick,light*stick)
    cord(s,'match',p,q,.033*stick,inks.oat)
    flame(s,'lit',q,.411*stick*(1-light))
  })
  go(f,hookB,.288,ease(move,.02,.966),-.309)
  go(g,hookA,.341,ease(move,0,.761),-.427)
  for(const [j,o] of [g,f].entries()){
    o.z-=(j?.725:-.157)*arc(move)
    o.x-=(j?.279:.342)*settle
    o.tilt+=.264*settle
    o.focus-=.227*settle
    if(!j&&!presents)shush(o,beat(7))
  }
  coatTrees(s,settle,settle)
}
function shadows(s){
  const {actor,beat,page,over}=s
  const peekA=page===6?.461+.418*beat(6):page===11?.859:0
  const peekB=page===6?.498+.406*beat(5):page===11?.882:0
  const out=page===11?over(4,-.294,.19):0
  const g=actor('g',hookA-.637*peekA,.32,-.568)
  const f=actor('f',hookB-.711*peekB,.233,-.477)
  for(const [i,o] of [g,f].entries()){
    const v=(i?peekB:peekA)*(1-out)
    o.tilt+=.221*v
    o.roll+=.087*v
    o.nod+=.133*v
    o.focus-=.149*v
    if(page===6){
      if(!i)shush(o,beat(6))
      else o.surprise=beat(5)
    }else{
      go(o,i?.616:-.714,-.098,out,-.687)
      o.joy=out
      wave(o,-1,over(i?4:5,.064,.957))
    }
  }
  coatTrees(s,peekA,peekB)
}
// The legs cross on the table. Their ankles land above the planks even
// when the arm solver leans a shoulder forward to take the next stitch.
function foldedLegs(s,o,sit){
  if(sit<=0)return
  o.seat=sit
  o.y-=.167*sit
  o.ragSit=sit
  s.after(()=>{
    for(const l of o.obj.rig.limbs){
      const goal=V(-.142*l.s,.396,.354+.084*l.s)
      l.legError=l.leg.aim(l.support.clone().lerp(goal,sit),0)
      l.leg.end.rotateY(-.981*l.s*sit).rotateX(.159*sit).rotateZ(.342*l.s*sit)
    }
  })
}
function elves(s,forGifts){
  const {actor,over,progress,beat,at,t}=s
  const enter=forGifts?over(1,-.17,.062)-over(1,.801,.995):over(2,-.101,.023)-over(2,.333,.508)
  const exit=forGifts?0:over(7,.441,.593)-over(7,.903,1.119)
  const start=door(s,enter+exit,true)
  const children=[]
  for(const [i,ch] of ['d','e'].entries()){
    const u=forGifts?progress(1,1.491,.109+.533*i):progress(2,2.081,.109+.643*i)
    const hop=forGifts?progress(1,1.076,2.318+.566*i):progress(3,.997,.023+.413*i)
    const o=actor(ch,start.x,-.619,1.119)
    o.absent=u===0
    go(o,-2.611-.805*i,1.031,ease(u,0,1),.961)
    const land=i?-1.605:-.329
    go(o,land,forGifts?.646:.782,ease(hop,.073,.883),i?.369:-.417)
    jump(o,hop,1.011)
    o.y+=(top-floor)*ease(hop,.139,.539)
    o.y+=.109*sin(3*pi*u)**2
    both(o,.554,1.257,.277,arc(hop),'open')
    o.tilt+=.144*sin(5*pi*u)
    if(!forGifts) {
      const sit=over(3,.322+.046*i,.536+.052*i)-over(7,.007,.191)
      o.lean+=.197*sit
      foldedLegs(s,o,sit)
      const off=progress(7,.937,1.873+.323*(1-i))
      const away=progress(7,1.821,2.692+.391*(1-i))
      go(o,-2.798+.263*(1-i),1.162+.359*i,ease(off,.087,.876),-1.13)
      jump(o,off,.763)
      o.y-=(top-floor)*ease(off,.418,.869)
      both(o,.581,1.07,.183,arc(off),'open')
      go(o,start.x,-.673,ease(away,0,.974),-2.137)
      o.y+=.094*sin(4*pi*away)**2
      if(away>.963)o.absent=true
    }
    children.push(o)
  }
  return children
}
function midnight(s){
  room(s);candle(s,1);shadows(s)
  const {beat,over,progress}=s
  const children=elves(s,false)
  const take=over(3,.575,.938),make=over(4,.082,.944)
  const lift=over(7,.057,.226),place=over(7,.234,.387)
  if(take<1)cutouts(s,'overnight',V(-.783,top,cz),1-take)
  for(const [i,o] of children.entries()){
    const x=i?-1.469:-.523
    const p=V(x,top+.043,.993)
    const reach=take*(1-lift)
    bend(o,.365*beat(3,.641,.984)+.377*reach)
    for(const d of sides)grasp(o,d,p.clone().add(V(.143*d,.123,.051)),reach)
    const atWork=beat(4,.032,.914)
    if(i)hammer(s,'elf',o,p.clone().add(V(0,.033+.103*make,.029)),progress(4,5.322,.053),atWork,8)
    else sew(s,'elf',o,p.clone().add(V(0,.046+.124*make,.083)),progress(4,5.272,.076),atWork)
    o.nod+=.214*reach
    const show=lift*(1-place)
    both(o,.384,.976,.469,show,'hold')
    o.joy=show
    if(take>0)s.after(()=>{
      const q=p.clone().lerp(between(o).add(V(0,-.074,-.054)),ease(lift,0,.541))
      q.lerp(V(tx-.263*i,top,1.106-.176*i),place)
      boot(s,'made'+i,q,(.842-.153*show)*take,hues[0],i?.334:-.317,.091*sin(s.t*4)*show,make)
      sparks(s,'held'+i,q,lift,.376,4)
    })
  }
}
function thanks(s){
  const {actor,over,beat,t}=s
  room(s)
  const f=actor('f',.149,.207,-.643),g=actor('g',-1.899,.288,.691)
  pair(s,'gratitude',V(tx,top,cz),.918)
  g.nod+=.143*sin(t*5.626)*beat(2)
  point(g,1,beat(2),-.079)
  f.nod+=.325*beat(2,.236,.896)
  for(const o of [g,f]){
    hug(o,beat(3,.213,.711))
    o.sad=beat(3)
  }
  const ready=over(4,.021,.425)-over(5,.121,.257)
  both(g,.292,.964,.406,ready,'hold')
  if(ready>0)s.after(()=>{
    const p=between(g)
    const fabric=s.use('cloth',g=>{
      for(const j of [0,1]){
        trim(g,0,.137*j,.018,.641,.146,j?red:ivory)
        disk(g,.256,.137*j,.046,.08,.061,j?inks.brick:inks.oat)
      }
    })
    inFrame(fabric,...p.toArray(),ready)
  })
  arm(g,-1,.531,1.053,.264,beat(4,.573,.957),'open')
  point(g,1,beat(5))
  f.tilt+=.103*beat(5)
  arm(f,-1,.146,1.1,.418,beat(6,.097,.937),'hold')
  f.nod+=.136*sin(t*6.128)*beat(6)
  f.joy=g.joy=beat(6)
}


function makeGifts(s){
  room(s)
  const {actor,over,beat,t}=s
  const g=actor('g',-1.648,.123,.067),f=actor('f',.301,.107,-.147)
  g.z+=.109*beat(1)
  const swatch=V(-1.629,top+.149,.603)
  const stitch=over(1,.024,.484),knit=over(1,.527,.963)
  sew(s,'shirt',g,swatch,stitch,beat(1,.063,.451))
  sew(s,'wool',g,swatch,knit,beat(1,.551,.958),true)
  const select=over(2,.273,.694)-over(4,-.054,.272)
  arm(g,-1,.347,1.137,.387,select,'hold')
  arm(g,1,.328,1.065,.384,select,'hold')
  for(let i=0;i<3;i++){
    const w=i===0?1:over(2,.037,.199)
    const size=[.656,.919,1.117][i]*w
    s.after(()=>{
      const p=V(-1.407+i*.573,top,1.097)
      const q=V(-1.486+i*.597,top,.648)
      if(i===0){
        p.lerp(wrist(g,1).add(V(.109,-.042,.123)),select)
        q.lerp(wrist(g,-1).add(V(-.017,-.117,.155)),select)
      }
      const a=gift(s,'choose'+i,q,i,size,true)
      const b=sock(s,'choose'+i,p,size*(i?1:knit))
      for(const item of [a,b])item.rotation.x=i?-.679:-.633*(1-select)
    })
  }
  g.joy=beat(3)
  g.nod+=.151*sin(t*5.21)*beat(3)
  f.nod+=.271*beat(2)
  const cut=over(4,.032,.764),taps=over(5,.109,.891)
  shears(s,'tiny',f,cut,beat(4,.052,.739),.836)
  const last=V(.361,top,.759)
  const reveal=over(6,.127,.436)
  f.z+=.148*beat(5)
  f.yaw+=.208*beat(5)
  hammer(s,'little',f,last.clone().add(V(0,.093,0)),taps,beat(5,.096,.919))
  both(f,.191,1.136,.461,reveal,'hold')
  if(cut>0)s.after(()=>{
    const p=last.clone().lerp(between(f),reveal)
    const q=V(-.022,top,1.117).lerp(p.clone().add(V(-.38,0,.008)),reveal)
    pair(s,'little red',p,.487*ease(cut,.491,.894),hues[1])
    pair(s,'little brown',q,.491*ease(cut,.677,.954))
    sparks(s,'finished',p,reveal,.517,6)
  })
  clap(g,over(6,.179,.987))
}
function danceStep(s,o,i,n,count,delay,travel=.11){
  const u=s.over(n,.018+.047*i,.988)
  const step=(Math.max(0,u*count-delay))%1
  if(u<=0||u>=1)return
  const w=Math.min(1,arc(u)*3)
  o.roll+=.097*sin(pi*u*count)*w
  o.tilt-=.136*sin(pi*u*count)*w
  o.x+=travel*sin(pi*u*count)*w
  o.nod+=.086*cos(pi*2*u*count)*w
  jump(o,step,.21*w)
  for(const d of sides)arm(o,d,.621,1.12+.223*d*cos(pi*u*count),.201,w,'open')
  s.after(()=>{
    for(const l of o.obj.rig.limbs){
      const kick=Math.max(0,l.s*sin(pi*u*count))*w
      if(!kick)continue
      const q=V(l.s*.412,.323,.257)
      l.legError=l.leg.aim(l.support.clone().lerp(q,kick),0)
      l.leg.end.rotateX(-.421*kick)
    }
  })
}
function party(s){
  room(s);candle(s,1)
  const {over,beat,progress,t}=s
  const children=elves(s,true)
  // The couple remain behind the two coats until the farewell.
  coatTrees(s)
  const change=over(7,.086,.612)
  for(const [i,o] of children.entries()){
    const examine=over(2,.213,.792)
    scan(o,examine,1.127)
    bend(o,beat(2,.164,.544))
    if(!i)both(o,.663,.923,.137,beat(3),'open')
    else point(o,1,beat(4),-.144)
    const gasp=beat(5,.056,.395)
    both(o,.109,1.339,.391,gasp,'hold')
    o.surprise=gasp
    o.joy=over(5,.447,.716)
    o.tilt+=sides[i]*.173*beat(5,.533,.909)
    for(let j=0;j<3;j++)jump(o,progress(6,.751,.158+i*.339+1.031*j),.276+.104*j)
    both(o,.513,1.431,.168,beat(6,.064,.924),'open')
    both(o,.232,.936,.39,beat(7,.148,.551),'hold')
    const pat=over(7,.661,.941)
    for(const d of sides)arm(o,d,.167,.866+.152*sin(pi*4*pat),.398,arc(pat),'open')
    o.yaw+=2*pi*change
    o.y+=.233*arc(change)
    const pick=ease(change,0,.491),hide=ease(change,.295,.578)
    const p=V(i?-1.433:-.154,top,1.066)
    if(hide<1)s.after(()=>{
      gift(s,'new'+i,p.clone().lerp(between(o).add(V(0,-.191,.172)),pick),i,.904*(1-hide))
      pair(s,'tiny'+i,p.clone().add(V(-.329,0,0)),.465*(1-hide),hues[i?0:1])
    })
    if(change>.336){
      const r=s.use('torn'+i,g=>{
        patch(g,0,0,0,[[0,0],[-.264,.059],[-.197,.191],[-.209,.306],[.006,.249],[.136,.326],[.213,.186],[.088,.102],[.136,.019]],'#bdaf97')
        trim(g,0,.129,.042,.06,.056,'#987451')
      })
      inFrame(r,p.x+.184,top+.034,p.z+.042,.832*hide)
      r.rotation.x=-1.086
    }
    sparks(s,'coat'+i,V(o.x,o.y+.419,o.z+.126),change,.856,10)
    danceStep(s,o,i,8,2,0)
    danceStep(s,o,i,9,9,0,.172)
    const singing=beat(9)
    o.open=o.open||singing>.2&&cos(t*10+i)>.15
    s.after(()=>music(s,'song'+i,head(o,i?-.318:.318,.449,0),singing,4,i?gold:ivory))
  }
}
function leave(s){
  room(s)
  const {actor,progress,over,beat}=s
  const p=door(s,over(3,.015,.222),true)
  shadows(s)
  const bench=lowTable(s,'long',-1.731,1.692,1.511,.461,'#76391a')
  bench.scale.z=.621
  seat(s,-.17,1.732,{obj:{},ch:'jump'},0,wood,.681,.416)
  candle(s,1)
  for(const [i,ch] of ['d','e'].entries()){
    const o=actor(ch,-3.144-.691*i,1.716+.296*i,1.116)
    const hop1=progress(1,.957,-.177+i*.381),hop2=progress(1,.996,.894+i*.38)
    go(o,-.767-.091*i,1.89+.33*i,ease(hop1,.081,.891),1.009)
    jump(o,hop1,.824+.179*i)
    go(o,1.418-.842*i,1.799+.253*i,ease(hop2,.079,.892),-.262)
    jump(o,hop2,1.271+.137*i)
    both(o,.544,1.282,.211,arc(hop1)+arc(hop2),'open')
    const u=over(1,.432+.041*i,.955)
    o.yaw+=2*pi*u
    o.y+=.137*sin(4*pi*u)**2
    both(o,.599,1.264+.157*sin(8*pi*u),.166,arc(u),'open')
    danceStep(s,o,i,2,3,0)
    const twirl=over(3,.004,.236),run=over(3,.206+.062*(1-i),.643+.07*(1-i)),back=over(3,.704+.061*(1-i),.891+.087*(1-i))
    o.yaw+=twirl*3.941
    go(o,-3.269,2.189+i*.112,run,-1.43)
    o.y+=.157*sin(6*pi*run)**2
    go(o,p.x,-.68,back,-2.203)
    wave(o,-1,over(3,.571,.772))
    o.scale=1-.502*back
    o.absent=back>.974
    o.joy=1
  }
}
function christmas(s){
  const {actor,over,beat}=s
  room(s)
  const f=actor('f',.612,.287,-.426),g=actor('g',-2.68,.361,.458)
  const p=s.sight(.363,.4,-1.641)
  const marks=s.use('tracks',g=>{
    for(let j=-1;j<=1;j+=2)for(let i=0;i<5;i++){
      const y=.044*i
      disk(g,j*.169+.052*(i%2)+y,y,0,.031,.047,'#719db5').rotation.z=-.619
    }
  })
  inFrame(marks,...p.toArray())
  const glow=over(3,.114,.731)
  const windows=s.use('window',g=>{
    for(const d of sides)for(const j of sides)patch(g,d*.375,j*.274,0,rect(.642,.461,0,-.22),'#f4b54e',(o,a,r,l)=>l('#fff4be',.061,[-.183,-.197],[.085,.239]))
  })
  const glass=s.sight(.367,.282,-1.746)
  inFrame(windows,...glass.toArray(),glow)
  for(const [i,o] of [g,f].entries()){
    lookUp(o,beat(1,.084,.742)+.694*beat(3))
    go(o,-1.246+sides[i]*.659,.067,over(2,.142+.114*i,.847),i?-.229:.301)
    wave(o,sides[i],over(4,.067,.981))
    both(o,.496,1.271,.262,beat(i?5:6),'open')
    o.joy=over(2,.041,.782)
    bend(o,.641*beat(6,.518,.816))
  }
}
const pages=[null,lastPiece,firstPair,firstSale,prosperity,s=>hide(s,false),midnight,thanks,makeGifts,s=>hide(s,true),party,leave,christmas]
export default function play(s){
  pages[s.page](s)
  dressShop(s,s.page===11||s.page===10&&s.over(7,.086,.612)>.509)
}
play.width=p=>[5,6,9,10,11].includes(p)?9.827:9.48
play.prepare=staging=>{
  for(const [line,pre] of [['R01:6',1.338],['R10:1',.581]]){
    staging.pads[line]={...staging.pads[line],pre}
  }
}

