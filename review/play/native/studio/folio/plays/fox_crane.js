import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'
import {plate,crock,bench,bottle,butterfly} from './supper.js?v=tales12b'


const orange='#fb9821',mint='#8cd1a2'
function flowerBed(s,key,x,y,z,k=1,orangeOnly=false){
  const rose=s.use('bouquet'+key,g=>{
    for(let j=0;j<(orangeOnly?1:7);j++){
      const p=group(g)
      p.rotation.z=orangeOnly?0:.281*(j-3)
      const h=orangeOnly?.71:.674+.198*cos(j*2.117)
      trim(p,0,h*.5,0,.041,h,fern)
      for(const d of sides)patch(p,0,.161,.019,leaf(.214,.372),fern).rotation.z=d*.927
      patch(p,0,h,.043,petal(6,0,0,.249,.223,.227),orangeOnly?'#ed6516':[ivory,'#fa8d35','#8b65ab',gold][j%4])
      disk(p,0,h,.067,.069,.067,gold)
    }
  })
  inFrame(rose,x,y,z,k,.07*sin(s.now*1.051))
}
function letter(s,p,k,r){
  const g=s.use('invitation',g=>{
    patch(g,0,0,0,rect(.733,.487,0,-.238),'#ffe4b7',(o,a,r,l)=>{
      l('#98562c',.016,[-.373,.223],[0,-.079],[.376,.238])
      l('#cb9058',.013,[-.354,-.241],[-.131,.013])
      l('#cb9058',.013,[.363,-.251],[.129,.017])
    })
    disk(g,0,0,.033,.089,.089,'#ac211f')
    disk(g,0,0,.049,.064,.062,red)
  })
  inFrame(g,...p.toArray(),k,r)
}
function invitation(s){
  const {actor,beat,over,t,progress}=s
  const a=actor('a',1.69,.463,-1.177),b=actor('b',-2.169,.453,1.191)
  flowerBed(s,'left',-4.474,.04,1.272,1.053)
  flowerBed(s,'right',4.612,.04,1.314,.883)
  go(b,-1.817,.337,over(1,.163,.802),1.115)
  go(a,1.473,.299,over(1,.212,.943),-1.079)
  b.wag=beat(2,.056,.562)
  b.joy=beat(2,.117,.454)
  a.nod+=.603*beat(2,.573,.948)
  a.flap=.454*beat(2,.584,.839)
  const showLeg=over(2,.489,.977)
  go(a,1.042,.512,showLeg,-1.224)
  const come=over(3,.014,.834)
  go(b,-1.248,.438,come,1.303)
  const gift=over(3,.156,.764),take=over(4,.422,.856)
  b.stand=gift-over(5,.196,.632)
  const paper=V(-.42,1.179,.795)
  const lift=gift*(1-take)
  for(const d of sides)grasp(b,d,paper.clone().add(V(-.176,.014,.197*d)),lift)
  const receive=beat(4,.388,.986)
  a.dip=receive;a.bill=.687;a.feed=paper.clone().add(V(.261,.183,-.041))
  if(gift>0)s.after(()=>{
    const p=between(b).add(V(.139,.112,.103))
    p.lerp(a.obj.tip.getWorldPosition(V()).add(V(-.254,-.174,.012)),take)
    letter(s,p,gift*(1-over(5,-.086,.168)),.227-.351*take)
  })
  jump(a,progress(5,.672,-.132),.441)
  jump(a,progress(5,.931,.566),.596)
  a.flap+=.751*beat(5,.025,.312)
  a.joy=beat(5)+beat(6)
  a.nod+=.21*sin(t*5.8)*beat(6)
  b.nod-=.19*beat(5)
  b.wag+=beat(6)
}
function stove(s){
  const {actor,over,beat,t,now}=s
  const p=s.sight(.258,.683,-1.132)
  const f=actor('b',2.628,-.308,-1.003)
  const arrive=over(1,.061,.876)
  go(f,p.x+1.372,-.603,arrive,-1.139)
  const stir=over(5,.069,.927)
  const hot=over(1,.167,.738)
  const k=1.166
  crock(s,'soup',p,k,1,true,stir*6*pi)
  const q=p.clone().add(V(0,.829*k,0))
  for(let j=-2;j<=2;j++)flame(s,'bake'+j,p.clone().add(V(j*.226,-.124,.227+.169*cos(j))),hot*.871)
  f.stand=over(1,.61,.991)-over(6,.31,.623)
  const smell=beat(4,.241,.886)
  f.wag=beat(3)
  music(s,'hum',V(p.x+1.226,2.279,-.419),beat(3,.067,.966),4)
  steam(s,'aroma',q,hot*.562+smell*.357,1.067)
  f.shut=smell
  f.nod+=.061*sin(11.681*t)*smell
  f.joy=beat(3)
  f.roll=.123*sin(5.421*t)*beat(3)
  const pot=s.use('bubbling',g=>{
    for(let j=0;j<11;j++)disk(g,0,0,0,.057,.058,j%2?ivory:gold)
  })
  inFrame(pot,...q.toArray(),hot)
  pot.children.forEach((m,j)=>{
    const u=(now*1.77+j*.369)%1
    m.position.set(.592*sin(j*4.33),.246*arc(u),.229*cos(j*2.31))
    m.scale.setScalar(arc(u))
  })
  const head=q.clone().add(V(.117+.414*sin(6*pi*stir),.109,.252+.33*cos(6*pi*stir)))
  const handle=q.clone().add(V(.868+.201*sin(6*pi*stir),.568,.893+.128*cos(6*pi*stir)))
  const hold=over(4,.704,.974)-over(6,.113,.257)
  grasp(f,1,handle,hold)
  s.after(()=>{
    const r=handle.clone().lerp(wrist(f,1),hold)
    const spoon=s.use('ladle',g=>{
      disk(g,0,0,0,.146,.102,wood)
      disk(g,0,.015,.016,.139,.069,inks.oat)
      disk(g,0,.019,.032,.127,.058,orange)
    })
    inFrame(spoon,...head.toArray(),1,.237*sin(stir*6*pi))
    cord(s,'spoon',head,r,.099,'#70341d')
  })
  const turn=over(6,.358,.651)
  f.yaw+=2.18*turn
  f.joy+=beat(6,.052,.319)
  f.nod-=.227*turn
  go(f,.573,-.617,over(6,.534,.88),.844)
  const spot=s.sight(.683,.245,-1.452)
  halo(s,'stack',spot,over(6,.694,.981),gold,7,.558)
}
function peck(s,a,p,u,n=3){
  const bounce=sin(pi*u*n)**2
  const w=ease(u,0,.132)-ease(u,.918,1)
  a.dip=w
  a.feed=p.clone().add(V(.031*sin(pi*u*n),.459*(1-bounce),0))
  a.lean+=.287*w
  a.bill=1.186-.16*(1-bounce)
  if(w>.01){
    for(let j=0;j<n;j++){
      const k=ease(u,(j+.49)/n,(j+.907)/n)
      sprinkle(s,'tap'+j,p.x,p.y,p.z,k,ivory,6,.294,.46,.113)
    }
  }
}
function taste(s,f,p,u,n=4){
  const wave=sin(n*pi*u)**2
  const w=ease(u,0,.091)-ease(u,.942,1)
  f.touch=w
  f.feed=p.clone().add(V(.153+.067*sin(n*pi*u),.437-.061*wave,.052))
  f.stand=mix(f.stand||0,.422,w)
  f.lean+=.261*w;f.shut=w
  f.sniff=.284+.127*wave
  f.lick=w*(.141+.859*wave)
  f.wag=w
  for(const d of sides)grasp(f,d,V(p.x-.509,p.y-.082,p.z+.218*d),w)
}
function shallow(s){
  const {actor,beat,over,t,at}=s
  const a=actor('a',5.327,.379,-1.364),f=actor('b',-1.909,.496,1.291)
  go(a,2.416,.448,over(1,.041,.88),-1.333)
  a.flap=.723*beat(1,.643,.971)
  const deck=.752
  bench(s,'fox',V(0,0,.906),3.123,deck-.119,inks.rust)
  const pass=over(3,.088,.765)
  const p=V(mix(-.646,.32,pass),deck,.847)
  const reach=beat(3,.062,.692)
  go(f,-1.257,.391,over(2,.472,.938),1.265)
  f.stand=reach*.656
  grasp(f,1,p.clone().add(V(-.872,.057,.093)),reach)
  go(f,-1.996,.512,over(3,.738,.995),1.228)
  a.nod+=.469*beat(2,.334,.872)+.158*beat(3)
  const lick=ease(t,s.until(5)+.643,at(6)+2.462)
  const fill=1-ease(lick,.143,.84)
  plate(s,'flat',p,1.322,fill)
  const edge=p.clone().add(V(.358,.186,0))
  peck(s,a,edge,over(4,-.003,.878))
  if(t>=at(5)&&t<s.until(5)){
    a.dip=.827*beat(5,.063,.613)
    a.feed=edge.clone().add(V(0,.051,0))
    a.bill=1.236
  }
  a.sad=over(5,.171,.831)
  const eat=p.clone().add(V(-.539,.157,-.019))
  go(f,-1.492,.481,over(5,.747,1.029),1.209)
  taste(s,f,eat,lick)
  f.joy+=beat(6,.267,.68)
  a.nod+=.112*sin(16.281*t)*beat(6,.426,.833)
  go(a,5.966,.36,over(7,.284,1.063),1.218)
  a.nod+=.346*beat(7,.012,.841)
  f.tilt-=.176*beat(7)
}


function call(s){
  const {actor,beat,over,progress,t}=s
  const a=actor('a',2.428,.373,-1.221),b=actor('b',-6.753,.91,1.228)
  a.flap=.66*beat(1,.101,.744)
  const night=over(2,-.202,.456)
  a.yaw+=2.181*arc(night)
  a.nod-=.314*beat(2)
  const move=over(4,-.603,.328)
  go(b,-1.052,1.231,move,1.214)
  const bot=V(1.471,floor,.879)
  const pour=over(3,.167,.844)
  const lip=bottle(s,'for two',bot,.782*over(2,.611,1.056),pour)
  const show=beat(3,.018,.935)
  const o=V(lip.x-.712,lip.y+.407,.877)
  o.y+=.141*arc(pour)
  grasp(a,-1,o.clone().add(V(.098,.091,-.116)),show)
  const jug=crock(s,'jug',o,.54*show,1-pour)
  jug.rotation.z=-.622-.864*show
  if(pour>0&&pour<1){
    cord(s,'pour',o.clone().add(V(.446,-.27,.131)),lip,.108*arc(pour),'#ffa330')
    sprinkle(s,'foam',lip.x,lip.y,lip.z,pour,orange,9,.276,.217,.085)
  }
  a.nod-=.156*show
  const reeds=s.use('reeds',g=>{
    for(let i=-2;i<=2;i++){
      const m=group(g,.112*i,0,0)
      m.rotation.z=-i*.16
      trim(m,0,.482,0,.037,1.044,fern)
      patch(m,0,0,.017,leaf(.226,.807),inks.pine).rotation.z=i*.193
      trim(m,0,1.014,.023,.112,.261,wood)
    }
  })
  inFrame(reeds,-4.497,.026,1.24,.873,.063*sin(2.311*t))
  jump(b,progress(4,.844,1.661),.451)
  b.joy=beat(4);b.wag=beat(5)
  go(b,3.512,.116,over(5,.11,.962),2.858)
  b.z+=1.283*arc(over(5,.11,.962))
  go(a,3.363,-1.071,over(5,.046,.651),2.828)
}
function drink(s,a,lip,u,n=3){
  const w=ease(u,0,.147)-ease(u,.913,1)
  const sip=sin(u*pi*n)**2
  a.bill=pi/2
  a.feed=lip.clone().add(V(0,-.146-.537*sip,0))
  a.dip=w
  a.tilt*=1-w
  a.shut=sip*w
  a.lean+=.194*w
}
function craneRoom(s){
  const {actor,over,beat,progress,t}=s
  const a=actor('a',-3.928,-1.142,1.267),b=actor('b',-5.962,.754,1.368)
  go(a,2.682,-1.149,over(1,-.058,.797),-1.126)
  go(b,-2.302,.524,over(1,.067,.917),1.256)
  const spot=s.sight(.505,.539,-.714)
  const actual=spot.clone()
  const amount=over(7,-.135,.578)
  const spin=over(3,.103,.921)
  const free=progress(6,.844,-.049)
  const twist=.091*arc(free)*sin(free*4*pi)
  const grab=beat(3,.158,.938)
  actual.x+=.153*sin(spin*4*pi)
  const lip=bottle(s,'high',actual,.673,1-.95*amount,spin*2*pi,twist)
  b.nod-=.334*beat(2,.18,.889)
  b.surprise=beat(2,.398,.928)
  go(b,-1.013,-.166,over(2,.497,.913),1.377)
  b.stand=over(2,.773,1.037)-over(4,.527,.791)
  b.lean+=.217*grab
  for(const d of sides)grasp(b,d,actual.clone().add(V(-.166,.398+d*.051*grab,d*.131)),grab)
  b.tilt+=.113*grab*sin(spin*4*pi)
  const sniff=beat(4,.064,.538)
  b.nod-=.096*sin(13.776*t)*sniff+.117*sniff
  b.focus-=.079*sniff
  steam(s,'bottle',lip,sniff*.551,.682,1.362)
  const spring=over(4,.591,.924)
  const catchIt=over(4,.744,.954)-ease(free,.038,.899)
  const stuck=over(4,.891,.972)-ease(free,.011,.358)
  const scramble=beat(5,.041,.954)
  b.y+=1.337*spring*(1-free)+.871*arc(spring)+.558*arc(free)
  b.x+=.084*spring-1.586*free
  b.z+=.822*free
  b.roll-=.211*arc(spring)+.086*catchIt+.081*scramble*sin(8.36*t)
  b.yaw+=.193*catchIt
  b.fly+=arc(spring)+.817*arc(free)
  b.pinned=catchIt;b.touch=catchIt
  b.sniff=.853
  b.scramble=scramble
  b.feed=lip.clone().add(V(0,-.062,0))
  b.surprise+=stuck
  a.nod-=.211*catchIt
  a.surprise=beat(5,.064,.803)
  a.flap=.492*beat(5)
  for(let j=0;j<3;j++){
    const u=progress(5,.611,.088+j*.964)
    halo(s,'stuck'+j,lip,u,'#ffc85d',6,.419)
  }
  halo(s,'out',lip,free,ivory,9,.682)
  const sit=ease(free,.617,1)
  b.haunch=sit
  const bump=progress(6,.683,.734)
  b.down+=.16*arc(bump)
  b.roll+=.157*sin(bump*2*pi)*arc(bump)
  b.shut=arc(bump)
  b.sad=over(6,.242,.621)
  b.look=1
  a.z+=.847*over(6,.248,.634)
  go(a,1.266,-.742,over(6,.253,.728),-1.478)
  drink(s,a,lip,amount)
  b.nod+=.375*beat(7,.331,1)
  b.lean+=.114*beat(7,.564,.82)*sin(t*9)
}
function reasons(s){
  const {actor,over,beat,t}=s
  const a=actor('a',-3.291,.11,1.329),b=actor('b',3.113,.16,-1.232)
  const divider=s.use('hinge',g=>{
    patch(g,0,0,0,rect(.241,11.281,0,-5.636),ivory)
    for(const d of sides)trim(g,.115*d,0,.027,.031,12.131,gold)
  })
  inFrame(divider,0,2.003,3.561)
  const q=V(-1.315,.848,.427)
  bench(s,'again',V(-1.152,0,.376),2.083,.729,inks.rust)
  plate(s,'shallow',q,1.081)
  const lip=bottle(s,'tall',s.sight(.647,.544,-.431),.667)
  a.sad=b.sad=1-over(4,.073,.641)
  a.nod+=.151*beat(1)
  peck(s,a,q.clone().add(V(-.28,.139,0)),over(2,.141,.873),2)
  b.nod-=.289*beat(3,.324,.897)
  b.stand=beat(3,.211,.811)*.88
  b.lick=beat(3,.163,.437)*(.518+.462*cos(9*pi*over(3,.149,.477)))
  const tryAgain=over(3,.43,.877)
  b.y+=.347*arc(tryAgain)
  b.tilt+=.121*sin(8.361*t)*arc(tryAgain)
  for(const o of [a,b]){
    o.surprise=beat(4,.283,.553)
    o.tilt+=.211*beat(4,.121,.872)
    o.look=Math.sign(-o.x)
    o.nod+=.17*beat(4,.628,.926)
  }
}
function festoons(s,night){
  if(night){
    const lights=[.043,.117,.187,.259,.333]
    for(const d of sides)for(const [j,u] of lights.entries()){
      const v=[.213,.199,.172,.135,.065][j]
      const p=s.sight(d<0?u:1-u,v,-1.641)
      const g=s.use('lantern '+j+d,g=>{
        const fold=folds(s.H)
        fold(g,0,0,0,'#f88721',[[-.183,.078],[-.136,.128],[.073,.132],[.163,.079]])
        trim(g,0,.009,.135,.127,.196,'#ffcd4d')
        trim(g,0,.191,.025,.151,.057,wood)
        trim(g,0,-.202,.043,.156,.041,wood)
        trim(g,0,-.277,.056,.052,.143,gold)
      })
      const flicker=.5+.5*cos(4.621*s.now+7.19*j+d)
      inFrame(g,...p.toArray(),.876+.111*flicker,.138*sin(s.t*2.571+1.613*j))
      if(s.beat(2))halo(s,'glow'+j+d,p,s.over(2,.081*j,.436+.083*j),gold,6,.269)
    }
  }else{
    flowerBed(s,'guests',-4.753,floor,1.522,1.017)
    for(let j=-6;j<=6;j++){
      const p=s.sight(.5+.065*j,.123-.00241*j*j,-1.461)
      const g=s.use('pennant'+j,g=>{
        patch(g,0,0,.019,[[-.337,0],[.34,0],[.034,-.491]],[gold,red,sky,inks.teal,rose][(j+6)%5])
      })
      inFrame(g,...p.toArray(),1,.055*j+.089*sin(s.t*4+j))
      if(j>-6)cord(s,'line'+j,p,s.sight(.5+.065*(j-1),.123-.00241*(j-1)**2,-1.461),.028,wood)
    }
  }
}


function feast(s,night){
  const {actor,over,beat,t,progress,at,until}=s
  festoons(s,night)
  const a=actor('a',2.14,.129,-1.229),f=actor('b',-1.849,.187,1.179)
  const d=actor('c',-6.325,.739,1.232)
  const top=.736
  bench(s,'friends',V(0,0,.958),8.162,top-.119,'#bb302c')
  const platePos=V(-.518,top,.936)
  const bottlePos=V(1.163,top,.754)
  const bowlPos=V(-2.931,top,1.116)
  const flower=V(3.315,top,.974)
  const eat=night?ease(t,until(5)+.411,until(6)-.479):0
  const arrive=night?1:ease(t,until(2)+.048,at(3)+1.352)
  const hop=ease(arrive,.441,.982)
  go(d,-3.713,.768,arrive,1.232)
  d.y+=hop*(top-floor)+.543*arc(hop)
  d.fly=arc(hop)
  d.flap=.516*arc(hop)
  d.roll+=.118*arc(arrive)*sin(arrive*7*pi)
  d.absent=arrive<.004
  f.stand=.478
  for(const side of sides)grasp(f,side,V(-1.512+.164*side,top+.055,.531),1)
  const fly=night?1:over(3,.324,.953)
  const each=j=>night?1:over(4,j*.217-.038,j*.224+.177)
  const pour=each(0),serve=each(1),wide=each(2),petal=each(3)
  const lip=bottle(s,'green',bottlePos,.728*pour,1-.896*eat)
  plate(s,'fox',platePos,.836*serve,1-eat)
  crock(s,'duck',bowlPos,.529*wide,1-.903*eat)
  flowerBed(s,'nectar',...flower.toArray(),petal,true)
  const brush=sin(eat*4*pi)**2
  const nectar=V(3.763+2.497*(1-fly)-.327*brush,1.926+.33*sin(4.253*t)+1.441*arc(fly),1.243)
  nectar.lerp(flower.clone().add(V(.099,.913,.011)),brush)
  butterfly(s,nectar,.971,brush)
  if(!night){
    const present=over(1,.012,.859)
    a.flap=.851*arc(present)
    f.stand+=.517*arc(present)
    const linen=s.use('plates',g=>{
      for(let i=0;i<3;i++)disk(g,0,i*.056,0,.574,.421,i%2?gold:ivory).rotation.x=-pi/2
    })
    inFrame(linen,-.021,top+.012,.864,1-over(2,.247,.667))
    for(const [i,o] of [a,f,d].entries()){
      o.nod+=.362*beat(4,.061+.222*i,.217+.222*i)
      const leap=progress(5,.756,.421+.324*i)
      jump(o,leap,.237)
      if(o===f)for(const side of sides)grasp(o,side,V(-1.512+.164*side,top+.055+(o.y-floor),.531))
      o.joy=beat(5)
    }
    f.wag=beat(2)
    a.focus+=.182*beat(3,.217,.957)
    d.flap+=.749*beat(3,.014,.261)
    return
  }
  const sorry=beat(3,.143,.868)
  f.haunch=.467*sorry
  f.sad=sorry
  f.nod+=.277*sorry
  a.sad=beat(4)
  a.nod+=.533*beat(4,.184,.784)
  a.lean+=.558*beat(4)
  const meet=over(5,-.061,.291)-over(5,.739,.991)
  go(f,-.843,.187,meet,1.242)
  go(a,1.321,.129,meet,-1.264)
  a.nod-=.236*meet
  const p=V(-.012,1.279+.174*meet,.612)
  f.stand+=meet*.319
  for(const side of sides)grasp(f,side,V(f.x+.337+.141*side,top+.055,.531).lerp(side<0?p:V(-.555,1.177,.236),meet))
  grasp(a,1,p,meet)
  for(const o of [a,f]){
    o.joy=beat(5)
    o.shut=.93*meet
  }
  if(meet>0){
    const heart=s.use('friends',g=>{
      patch(g,0,0,0,soft([[0,.127],[-.119,.22],[-.234,.169],[-.25,.056],[0,-.213],[.242,.078],[.167,.19],[.082,.219]],1),red)
    })
    inFrame(heart,p.x+.153,1.869+.427*meet,.891,meet,.157*sin(4.331*t))
  }
  drink(s,a,lip,eat)
  taste(s,f,platePos.clone().add(V(-.241,.103,-.156)),eat)
  d.dip=arc(eat)
  d.bill=.747
  d.feed=bowlPos.clone().add(V(0,.687-.252*sin(4*pi*eat)**2,0))
  for(const [i,o] of [f,a,d].entries()){
    o.joy+=beat(7)+beat(8)
    o.nod+=.098*sin(6.76*t+i)*beat(7)
    const hop=progress(8,.737,.186+.392*i)
    if(o===f)o.nod-=.229*arc(hop)
    else jump(o,hop,.284)
  }
  f.wag=beat(8)
  d.flap=.691*beat(8,.091,.464)
  d.open=d.open||beat(8,.097,.31)>.551
}
const pages=[null,invitation,stove,shallow,call,craneRoom,reasons,s=>feast(s,false),s=>feast(s,true)]
export default function play(s){pages[s.page](s)}
play.width=p=>[0,10.68,9.1,9.5,10.66,9.515,10.1,11.391,11.391][p]

