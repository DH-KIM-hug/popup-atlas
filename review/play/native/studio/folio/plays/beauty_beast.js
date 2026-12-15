import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales25'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales25'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales25'
import {weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales25'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales25'

const wine='#8e1d35',amber='#f2a936'
function bloom(g,x,y,z,r=.221,dye='#d82231'){
  const rose=group(g,x,y,z)
  patch(rose,0,0,0,petal(7,0,0,r,r,.063),dye)
  for(let i=0;i<4;i++){
    const m=patch(rose,0,0,.015+.012*i,soft([[-r*.728,0],[-r*.657,r*.783],[.07,r*.71],[r*.757,.017],[r*.38,-.053],[.031,r*.373],[-.061,.082]],1),i%2?'#e7484a':'#a82139')
    m.rotation.z=1.783*i;m.scale.setScalar(1-i*.099)
  }
  return rose
}
function flower(s,key,p,w=1,tilt=0){
  const g=s.use('rose '+key,g=>{
    trim(g,0,.073,0,.042,.558,fern)
    for(const d of sides)patch(g,0,.084+d*.059,.031,leaf(.143,.239),fern).rotation.z=d*.927
    bloom(g,0,.413,.053)
  })
  return inFrame(g,...p.toArray(),w,tilt)
}
function ring(s,p,scale=1,a=0){
  const g=s.use('ruby ring',g=>{
    for(let j=0;j<14;j++){
      const a=j*pi/7
      trim(g,.156*sin(a),.156*cos(a),0,.083,.043,gold,-a)
    }
    patch(g,0,.189,.046,oval(0,0,.084,.074,7),'#c80d35',o=>o('#ffe0c9',-.018,.026,.023))
  })
  inFrame(g,...p.toArray(),scale,a)
}
function sisters(s,x=1.748){
  return ['e','f'].map((c,i)=>s.actor(c,x+1.176*i,.431-.418*i,-.561))
}
function poor(s){
  const {actor,over,beat,t,progress}=s
  const dad=actor('c',-1.543,.538,.327)
  dad.noHat=true
  const belle=actor('b',-.204,.196,-.241)
  wave(belle,-1,over(2,.163,.822))
  belle.joy=beat(2)+beat(7)+beat(8)
  dad.sad=beat(4)+beat(5)+beat(6)
  const shipwreck=over(4,.017,.692)
  for(let i=0;i<2;i++){
    const boat=s.use('ship'+i,g=>{
      patch(g,0,0,0,soft([[-.584,.287],[.587,.246],[.361,-.009],[-.38,-.013]],1),'#844a2c')
      trim(g,0,.553,-.034,.054,.782,wood)
      patch(g,0,0,.044,[[.062,.374],[.512,.341],[.064,.882]],ivory)
      patch(g,0,0,.044,[[-.08,.324],[-.417,.391],[-.08,.743]],ivory)
    })
    inFrame(boat,-1+i*1.411,2.862-.781*shipwreck,-.511,arc(shipwreck),-.882*shipwreck+.162*i)
    sprinkle(s,'sea'+i,-.836+i*1.448,2.528,.152,progress(4,1.373,.841+i*.736),sky,9,.393,.763,.187)
  }
  for(const [i,o] of sisters(s,1.17).entries()){
    const show=beat(3,.067+.189*i,.731+.221*i)
    both(o,.534,1.272,.314,show,'open')
    o.joy=show
    jump(o,progress(3,1.218,.426+i*1.114),.167)
    startle(o,beat(4,.458,.961))
    s.after(()=>{
      const p=wrist(o,1)
      if(i)halo(s,'gem',p,over(3,.417,.879),ivory,6,.397)
      else ring(s,p,show)
    })
    hug(o,beat(5))
    o.sad=beat(5)+beat(6)
    go(o,2.173+i*1.286,-.197,over(7,.099+i*.187,.869+i*.127),-.753)
    peek(o,beat(8))
  }
  for(let k=0;k<2;k++)breath(s,dad,1,progress(5,1.771,.187+1.912*k),'wind'+k,3.272,ivory)
  hug(dad,beat(5))
  holdTogether(s,dad,belle,beat(6))
  dad.nod+=.228*sin(t*5.381)*beat(7)
  pat(belle,1,over(7,.117,.763))
  const work=over(8,-.064,.982)
  go(belle,1.352,.771,work,.237)
  const start=over(8,-.187,.161)
  if(start>0)sweep(s,belle,work,start)
  music(s,'hum',V(belle.x,1.873,.437),.647*beat(8),3,gold)
}
function departure(s){
  const {actor,over,beat,progress,t}=s
  const dad=actor('c',.382,.321,-.472)
  const belle=actor('b',-.859,.077,.671)
  const horse=actor('g',2.337,.066,1.234)
  horse.nod+=.214*beat(1,.232,.764)
  dad.joy=beat(2)
  both(dad,.568,1.237,.252,beat(2),'open')
  for(const [i,o] of sisters(s,-3.546).entries()){
    o.yaw=.598;o.look=1
    const ask=beat(4,i*.393,.498+i*.433)
    go(o,o.x+.271,.722,over(3,.106*i,.494+i*.191),.874)
    jump(o,progress(4,1.076,.048+i*1.32),.243)
    both(o,.106,1.136,.351,ask)
    o.joy=ask
    wave(o,1,over(9,.149*i,.722+.167*i))
  }
  bend(belle,.614*beat(5))
  arm(belle,1,.324,1.289,.388,beat(6),'open')
  nod(dad,s,7)
  wave(dad,-1,over(7,.328,.807))
  go(dad,1.496,.656,over(8,-.128,.529),1.219)
  const mount=over(8,.266,.906)
  go(horse,6.934,.086,over(9,.016,1.167),1.461)
  ride(s,horse,dad,mount)
  go(belle,.219,.319,over(9,.153,.863),.783)
  wave(belle,1,over(10,-.178,1))
}
function nod(o,s,n){
  const u=s.over(n,.117,.849)
  o.nod+=.238*sin(pi*4*u)*arc(u)
}
function storm(s){
  const {actor,over,beat,t,progress}=s
  if(s.plate==='bb_bg_dining_v2')return supper(s,true)
  weather(s,'snow',.254+over(2,.023,.812),null,-2.923,121)
  const dad=actor('c',-3.192,.066,1.114)
  const horse=actor('g',-3.192,.112,1.12)
  horse.nod+=.251*beat(2)+.137*beat(4)
  go(horse,-.417,.328,s.fit(1,3),.341)
  scan(horse,over(2,.133,.949))
  go(horse,1.413,-.141,over(5,.234,.864),.616)
  go(horse,3.262,-1.833,over(7,.086,.944),1.871)
  horse.scale=1-.273*over(7,.147,.989)
  ride(s,horse,dad)
  dad.sad=beat(1)+beat(2)
  dad.nod+=.181*beat(1)
  scan(dad,over(3,.113,.919))
  arm(dad,-1,.067,1.594,.241,beat(4,.124,.936))
  dad.lean+=.176*beat(4)
  const lit=beat(5,.162,.817)
  lookUp(dad,lit+beat(6))
  point(dad,1,lit,.344)
  halo(s,'palace',s.sight(.61,.284,-1.071),over(5,.125,.789),gold,8,.847)
  const enter=over(7,.012,.842)
  const gate=s.use('snow garden doors',g=>{
    for(const d of sides){
      const hinge=group(g,d*.56,0,0)
      board(hinge,-d*.278,0,0,.563,1.506,'#553042',(o,a,r,l)=>{
        for(let j=-2;j<=2;j++)r('#351e37',j*.114,0,.029,1.507)
      })
      disk(hinge,-d*.459,.618,.051,.066,.068,amber)
    }
  })
  inFrame(gate,3.263,.076,-1.884,1.891*over(6,.226,.764))
  gate.children.forEach((m,i)=>m.rotation.y=sides[i]*2.027*enter)
}
function dinnerTable(s,alone){
  lowTable(s,'linen',0,.893,3.693,.872,'#8d5334',true)
  for(const d of sides){
    const p=V(1.477*d,1.032,.841)
    const candle=s.use('candle'+d,g=>{
      trim(g,0,.118,0,.086,.344,ivory)
      disk(g,0,-.027,.024,.131,.064,gold)
    })
    inFrame(candle,...p.toArray())
    flame(s,'candle'+d,p.add(V(0,.285,0)),.417)
    const dish=s.use('soup'+d,g=>{
      disk(g,0,0,0,.337,.148,ivory)
      disk(g,0,.068,.027,.281,.081,inks.oat)
      disk(g,.472*d,-.045,.047,.183,.089,'#df9142')
    })
    inFrame(dish,.637*d,1.097,.931)
    steam(s,'stew'+d,V(.637*d,1.208,.901),.47,.343)
  }
}
function supper(s,alone=false){
  const {actor,beat,over,t,progress}=s
  dinnerTable(s,alone)
  const diner=actor(alone?'c':'b',alone?-4.153:-1.272,.101,.692)
  const enter=over(alone?8:2,-.196,.781)
  diner.noHat=alone
  go(diner,-.917,.178,enter,.294)
  const sit=over(alone?9:2,alone?.263:.686,.972)
  seat(s,-.892,.017,diner,sit,'#ad5445',1.272,.246)
  if(alone){
    scan(diner,over(9,.024,.356))
    bend(diner,.619*beat(9,.516,.849))
    const eat=over(10,.014,.371),bite=over(10,.518,.811)
    for(const [i,u] of [eat,bite].entries()){
      const side=i?1:-1
      const width=beat(10,i?.511:.013,i?.916:.431)
      arm(diner,side,.303-.254*u,.857+.465*u,.375,width,'hold')
      if(width>0)s.after(()=>{
        const p=wrist(diner,side),q=mouth(diner)
        p.lerp(q,ease(u,.736,1))
        const bite=s.use(i?'roll':'spoon',g=>{
          if(!i)trim(g,-.131,-.071,0,.377,.043,inks.ash,.614)
          disk(g,0,0,.04,i?.157:.098,i?.091:.066,i?inks.ochre:ivory,o=>o(gold,0,.022,.046,.021))
        })
        inFrame(bite,...p.toArray(),width*(i?1-u*.842:1))
      })
    }
    diner.nod+=.142*sin(9.5*t)*beat(10)
    const sleep=over(11,.311,.839)
    diner.sleep=sleep;diner.nod+=.453*sleep;diner.tilt+=.166*sleep
    both(diner,.119,.72,.374,sleep)
    return
  }
  const dad=actor('c',-2.467,.772,-1.037)
  go(dad,-5.973,.431,over(1,.017,.984),-1.256)
  dad.absent=t>=s.at(2)
  wave(dad,1,over(1,-.087,.651));wave(diner,-1,over(1,.13,.819))
  const beast=actor('a',5.896,-.074,-1.189)
  go(beast,1.413,-.017,over(3,-.134,.928),-.697)
  const gentle=over(4,.13,.752)
  seat(s,1.374,-.137,beast,gentle,'#33425d',1.214,-.621)
  bend(beast,.572*beat(5))
  both(beast,.191,.956,.364,beat(5),'open')
  no(diner,over(6,.04,.351),1)
  arm(diner,1,.119,1.107,.34,beat(6,.419,.975))
  diner.joy=beat(6,.543,.898)
  nod(beast,s,7)
  for(const o of [diner,beast]){
    o.joy=Math.max(o.joy||0,beat(8))
    o.tilt+=.133*sin(6.261*t+o.phase)*beat(8)
    const sip=over(9,.116,.669)
    arm(o,o===diner?1:-1,.223,1.092+.188*arc(sip),.31,arc(sip),'hold')
  }
  cycle(s,9,.528,.27)
}
function cycle(s,n,x,y){
  const p=s.sight(x,y,-2.053)
  const u=s.over(n,.014,.951)
  for(let i=0;i<3;i++){
    const a=arc(clamp(3*u-i))
    const g=s.use('time'+i,g=>{
      disk(g,0,0,0,.526,.524,[inks.blush,sky,navy][i])
      disk(g,.134,.167,.051,.18,.174,i===2?ivory:gold)
      if(i===2)disk(g,.195,.226,.082,.144,.153,navy)
      for(const d of sides)disk(g,d*.188,-.245,.052,.301,.146,i===2?ink:fern)
      trim(g,0,0,.091,.042,1.05,wood)
    })
    inFrame(g,...p.toArray(),Math.min(1,a*3.79))
  }
}
function garden(s){
  const {actor,beat,t,over,progress}=s
  const dad=actor('c',-3.883,-.915,.891)
  go(dad,-1.149,.423,over(1,.193,.93),.474)
  scan(dad,over(2,.099,.641),.544)
  const pick=over(5,.191,.796)
  const bushX=[.054,3.819]
  for(const [i,n] of [5,2].entries()){
    const g=s.use('snowbank '+i,g=>{
      const w=i?.626:1.02
      disk(g,0,.488,0,w,.524,'#244826')
      for(let j=0;j<14;j++){
        const p=patch(g,sin(j*2.494)*w*.768,.487+.278*cos(j*2.494),.036+.002*j,leaf(.292,.317),j%2?'#43632b':'#316135')
        p.rotation.z=j*2.494
      }
      for(let j=-2;j<=2;j++)disk(g,j*.383*w,.948-.073*j*j,.141,w*.332,.109,ivory)
    })
    inFrame(g,bushX[i],floor,.746)
    for(let j=0;j<n;j++){
      const x=i?.252*(2*j-1):[-.496,.471,0,-.382,.415][j]
      const y=i?.579:[.674,.674,.492,.311,.291][j]
      const reveal=over(2,.032+.109*j,.531+.114*j)
      const w=1+.429*arc(progress(3,.789,.421+.591*(j+i*5)))
      const p=V(bushX[i]+x,y-.068,1.091)
      if(j===0&&!i){
        arm(dad,1,.524-.197*pick,.816+.161*pick,.323,over(4,.61,.985),'hold')
        s.after(()=>{
          const pos=p.lerp(wrist(dad),pick)
          flower(s,'picked',pos,.706*reveal*w+.233*pick,-.143*pick)
        })
      }else{
        const flower=s.use('open '+i+' '+j,g=>{bloom(g,0,0,0)})
        inFrame(flower,p.x,p.y+.196,p.z,w*reveal*.899)
      }
    }
  }
  const beast=actor('a',.341,-.529,-.782)
  const appear=over(6,.106,.906)
  beast.absent=appear<.109
  beast.scale=.231+.769*appear
  beast.y-=.224*(1-appear)
  go(beast,1.903,-.523,appear,-.684)
  const stomp=over(7,.057,.921)
  go(beast,.851,.104,stomp,-.887)
  for(let j=0;j<2;j++){
    const u=progress(7,.976,.32+j*1.071)
    beast.down+=.118*arc(u)
    jump(dad,u,.103)
    sprinkle(s,'snow'+j,beast.x,.16,.854,u,ivory,9,.352,.877)
  }
  go(dad,-1.452,.647,over(7,.256,.926),.612)
  startle(dad,.692*beat(6,.633,.997))
  const stop=beat(8,.036,.857)
  beast.angry=stop+.602*beat(11)
  arm(beast,-1,.628,1.173,.238,stop,'open')
  point(beast,-1,beat(11,.549,.823))
  pat(beast,-1,over(12,.012,.916))
  dad.sad=beat(7)+beat(8)+beat(9)+beat(11)+beat(12)+beat(13)
  bend(dad,.723*beat(9))
  const fall=over(10,.19,.742)
  dad.noHat=fall>.032
  if(fall>0)s.after(()=>{
    const p=head(dad,0,.374,.047).lerp(V(-2.27,.147,1.198),fall)
    const hat=s.use('hat',g=>{g.add(dad.obj.head.userData.hat.clone())})
    inFrame(hat,p.x,p.y+.319*arc(fall),p.z,1,6.106*fall)
    const m=hat.children[0]
    m.position.set(0,0,0);m.visible=true
  })
  dad.tilt+=.034*sin(21*t)*beat(13);nod(dad,s,13)
}
function promise(s){
  const {actor,over,beat,t}=s
  const dad=actor('c',-4.973,.446,1.123)
  const belle=actor('b',-.224,.244,-.492)
  dad.sad=1
  go(dad,-1.517,.405,over(1,-.158,.767),.608)
  arm(dad,1,.354,1.036,.316,1-over(5,.361,.873),'hold')
  const take=over(5,.073,.746)
  arm(belle,-1,.337,.928,.489,take,'hold')
  s.after(()=>flower(s,'picked',wrist(dad).lerp(wrist(belle,-1),take),.922,.194*take))
  const pack=over(3,.106,.708)
  arm(dad,-1,.488,.867,.133,pack,'hold')
  bend(dad,.856*arc(pack))
  s.after(()=>{
    const p=V(-2.367,floor,.741).lerp(wrist(dad,-1).add(V(0,-.591,0)),pack)
    s.item('sack',...p.toArray(),.641)
  })
  for(const [i,o] of sisters(s,1.271).entries()){
    peek(o,beat(2))
    startle(o,beat(4,.069+.154*i,.768+.137*i))
    o.sad=over(5,.027,.386)
    hug(o,beat(6))
  }
  peek(belle,beat(2))
  arm(belle,1,.044,1.018,.306,beat(5)+beat(7),'hold')
  no(dad,over(6,.036,.953))
  belle.joy=beat(7)+beat(8)
  go(belle,-.653,.539,over(8,-.131,.372),-.638)
  holdTogether(s,dad,belle,over(8,.103,.604))
}
function quarters(s){
  const {actor,beat,t,over,plate,progress}=s
  if(plate==='bb_bg_garden_v2'){
    const dad=actor('c',-4.13,.376,.793),belle=actor('b',-3.118,.541,.641)
    const beast=actor('a',1.765,.209,-.712)
    go(dad,-1.988,.408,over(1,-.133,.936),.749)
    go(belle,-.788,.472,over(1,-.133,.936),.503)
    holdTogether(s,dad,belle,1-over(3,.071,.239))
    go(beast,.951,.173,over(2,.149,.647),-.717)
    belle.tilt+=.036*beat(3)*sin(21*t)
    both(belle,.07,1.047,.356,beat(3),'hold')
    pat(beast,-1,over(4,.067,.973));nod(belle,s,5)
    bend(belle,.856*beat(5,.107,.599))
    beast.joy=beat(6);point(beast,-1,beat(6,.313,.914))
    nod(dad,s,6)
    go(belle,3.861,.876,over(6,.71,1.166),1.146)
    return
  }
  const belle=actor('b',3.516,-.114,-.813)
  const p=s.sight(.906,.276,-1.631)
  lettering(s,'벨의 방',p,1.433,.442,'#ffdfa1','#634225')
  go(belle,1.287,.368,over(7,.038,.942),.742)
  lookUp(belle,beat(8,.042,.398));point(belle,1,beat(8,.156,.44),.312)
  go(belle,-.336,.992,over(8,.426,.821),.645)
  const positions=[[.923,1.121],[.783,.381],[1.981,.441]]
  lowTable(s,'roses',1.052,.056,1.495,.713)
  for(const [i,[x,y]] of positions.entries()){
    const p=V(x,y,.611)
    const pot=s.use('vase '+i,g=>{stoneware(g,ivory,.296,.153,false)})
    inFrame(pot,x,y-.302,p.z)
    flower(s,'pot'+i,p,.773+.331*arc(progress(9,1.132,.298+i*1.071)))
  }
  scan(belle,over(9,.139,.916))
  belle.joy=beat(9)
  const sit=over(10,.087,.569)
  go(belle,-1.702,.332,sit,-.118)
  const settle=over(10,.367,.723)
  cot(s,'green',-1.847,.267,'#396744',.56*settle)
  jump(belle,over(10,.066,.554),.579)
  lie(s,belle,-1.931,.876,.316,settle)
  belle.roll=1.212*settle
  const read=over(10,.454,.719)
  book(s,belle,read,over(10,.721,.958))
  for(const d of sides)grasp(belle,d,V(-1.911+d*.215,1.588,.855),read)
  belle.nod+=.219*read
}
function mirror(s){
  const {actor,t,over,beat,progress}=s
  const beast=actor('a',2.337,.427,-.833),belle=actor('b',.381,.662,-.781)
  lettering(s,'벨의 방',s.sight(.906,.276,-1.631),1.433,.442,'#ffdfa1','#634225')
  const see=over(2,.113,.762)
  const glass=s.use('mirror',g=>{
    block(g,0,0,0,.338,.821,.226,wood)
    disk(g,0,.121,.024,.692,.109,wood)
    disk(g,0,1.539,.013,1.204,1.221,navy)
    disk(g,0,1.539,.044,1.032,1.061,'#afcde2',o=>o('#d6e6ec',-.589,.636,.139,.272,-.875))
    for(const d of sides)disk(g,1.158*d,1.539,.062,.104,.108,gold)
    bloom(g,0,2.739,.092,.193,gold)
  })
  inFrame(glass,-2.236,floor,-.121)
  const dad=actor('c',-2.248,.14,.086,1.135)
  dad.portrait=true;dad.noHat=true
  dad.scale=1.273*see;dad.absent=see<.012
  dad.shut=1;dad.sad=1
  const reflection=s.use('mirror bed',g=>{
    disk(g,0,-.251,.052,.694,.463,'#f9dab1')
    patch(g,0,0,.114,soft([[-.767,-.283],[-.163,-.396],[.696,-.107],[.585,-.713],[0,-.857],[-.413,-.743]]),'#835030',(o,a,r,l)=>{
      l('#a9633d',.061,[-.614,-.547],[.196,-.406],[.596,-.411])
    })
  })
  inFrame(reflection,-2.241,1.713,.087,see)
  const cough=beat(4)*Math.abs(sin(t*6.688))
  dad.nod+=.43*cough
  s.after(()=>{
    dad.obj.root.position.add(V(-2.241,1.887-.122*cough,.422).sub(head(dad)))
  })
  peek(belle,beat(2)+beat(3))
  startle(belle,beat(4,.364,.782));belle.sad=beat(5)+beat(6)
  both(belle,.171,1.311,.301,beat(5),'open')
  go(belle,.664,.433,over(6,.024,.686),.653)
  go(beast,1.837,.151,over(6,.127,.947),-.703)
  pat(beast,-1,over(7,.315,.951))
  beast.sad=beat(8);beast.nod+=.282*beat(8)
  const give=over(9,.423,.812),show=over(9,-.127,.386)
  arm(beast,-1,.468,.922,.377,show*(1-give),'hold')
  arm(belle,1,.412,1.096,.373,over(9,.235,.629),'hold')
  s.after(()=>{
    const p=wrist(beast,-1).lerp(wrist(belle),give)
    p.y+=.108+.178*arc(give);p.z+=.194
    ring(s,p,show*(.68+.301*beat(11)))
    halo(s,'ring',p,over(11,.052,.94),gold,9,.612)
  })
  point(beast,1,beat(10))
  nod(belle,s,12);belle.joy=beat(12)
}
function home(s){
  const {actor,t,beat,over}=s
  const belle=actor('b',.152,.403,-.814)
  const dad=actor('c',-2.396,.218,-.044)
  const bedX=-1.991
  const getUp=over(3,.031,.733)
  const dream=beat(8,-.143,.996)
  cot(s,'brown',bedX,-.018,'#a16136',1-getUp)
  dad.noHat=true
  lie(s,dad,bedX-.03,.876,.039,1-getUp)
  dad.shut=1-getUp
  dad.joy=beat(3)
  nod(dad,s,3)
  dad.seat=getUp;dad.y+=.311*getUp;dad.x+=.401*getUp
  const nurse=beat(2,.125,.926)
  go(belle,-.789,.712,over(1,.115,.947),-.812)
  bend(belle,beat(2))
  arm(belle,-1,.531,1.147,.364,nurse,'hold')
  if(nurse>.01)pin(s,belle,-1,'bowl',nurse*.363)
  belle.sad=beat(2)
  go(belle,-.179,.519,over(4,.057,.591),.551)
  for(const [i,o] of sisters(s,4.886).entries()){
    go(o,.717+i*1.295,1.282-.134*i,over(4,-.041+.116*i,.596+.11*i),-.718)
    both(o,.109,1.184,.366,beat(5))
    o.sad=beat(5);o.tilt+=.202*sin(t*3.145+i)*beat(5)
    o.joy=beat(6)
    o.absent=t>s.at(7)-.176||t<s.at(4)-.271
  }
  belle.tilt+=.171*beat(6)
  cycle(s,7,.841,.315)
  lowTable(s,'nightstand',1.451,.081,1.306,.694)
  const sleep=over(7,.534,.862)*(1-over(9,-.067,.343))
  belle.shut=sleep;bellNap(belle,sleep)
  if(dream>0){
    const g=s.use('thought',g=>{
      patch(g,0,0,0,petal(11,0,0,1.629,1.003,.044),ivory)
      for(let i=0;i<2;i++)disk(g,-1.312+.314*i,-.912+.232*i,.029,.113+i*.051,.112+i*.045,ivory)
    })
    inFrame(g,1.742,2.448,.041,dream)
    const beast=actor('a',1.861,.163,0)
    beast.scale=.634*dream
    beastLie(beast,1,1.876,2.106)
    beast.shut=1
  }
  startle(belle,beat(9,.087,.614))
  const place=over(10,.09,.499)
  const reach=over(9,.611,.946)
  arm(belle,1,.487,.948,.423,reach*(1-place),'hold')
  go(belle,.416,.611,over(9,.643,1.048),.882)
  s.after(()=>{
    const p=wrist(belle).lerp(V(1.084,.873,.587),place)
    ring(s,p,reach*.754,-.296*place)
    halo(s,'promise',p,over(10,.331,.801))
  })
  bellNap(belle,over(10,.541,.947))
}
function bellNap(o,u){
  o.lean+=.452*u;o.nod+=.352*u;o.tilt-=.216*u;o.shut+=u
  both(o,.112,1.276,.322,u,'hold')
}
function beastLie(o,w,x,y){
  const scale=o.size*(o.scale??1)
  o.x=x+.661*scale*w
  o.y=mix(floor,y+.244*scale,w)
  o.yaw=-.091*w
  o.rotationOrder='ZXY'
  o.roll=1.315*w
  o.lie=w
  o.sad=w
  arm(o,-1,.536,1.181,.381,w,'hold')
  arm(o,1,.139,.647,.377,w,'open')
}
function spring(s){
  const g=s.use('garden spring',g=>{
    disk(g,0,.157,0,1.023,.929,'#78b8d6',(o,a,r,l)=>{
      o('#c3e8f5',0,0,.672,.251)
      o('#75acca',0,0,.626,.201)
      o('#c3e8f5',.031,0,.379,.263)
    }).rotation.x=-pi/2
    for(let j=0;j<14;j++){
      const u=j*pi/7
      const m=disk(g,.982*cos(u),.143+.059*sin(u),-.83*sin(u),.268,.169,j%2?'#736365':'#948786')
      m.rotation.z=.247*cos(j*2.371)
      if(j%4===0)disk(g,m.position.x,m.position.y+.077,m.position.z+.028,.177,.079,ivory)
    }
  })
  inFrame(g,-1.599,floor,1.464,.891)
}
function wake(s){
  const {actor,over,beat,t,progress}=s
  spring(s)
  const belle=actor('b',-2.874,-.221,1.043)
  startle(belle,beat(1,.462,.898))
  const approach=over(2,-.076,.489)
  go(belle,-.736,.316,approach,.658)
  const sink=over(2,.373,.731)*(1-over(7,.378,.914))
  belle.seat=sink*.627
  belle.down=.275*sink
  belle.sad=beat(2)+beat(3)+beat(4)
  const beast=actor('a',1.521,.62,-.281)
  const prince=actor('d',1.395,.283,-.681)
  const sprout=over(7,.188,.786)
  const up=over(6,.636,.997)
  beastLie(beast,1-.901*up,1.469,.247)
  const awaken=over(5,.013,.459)
  beast.sleep=1-awaken;beast.shut=1-awaken;beast.nod+=.116*(1-awaken)*cos(t*2.377)
  beast.nod-=.219*awaken
  beast.sad*=1-awaken
  bend(belle,beat(3),.886)
  arm(belle,1,.463,.812,.478,beat(3))
  const gather=over(4,-.104,.234),pour=over(4,.222,.61)
  const cup=beat(4,-.166,.933)
  belle.yaw-=1.361*gather*(1-pour)
  bend(belle,gather*(1-pour))
  both(belle,.061,.687+.508*pour,.451,cup,'hold')
  if(cup>0)s.after(()=>{
    const p=between(belle)
    const ripple=s.use('lifted water',g=>{disk(g,0,0,0,.152,.082,sky,o=>o(ivory,-.038,.014,.067,.018))})
    const a=over(4,-.036,.442)
    const q=V(-1.262,.203,1.156).lerp(p,a)
    q.y+=.14*arc(a)
    inFrame(ripple,...q.toArray(),gather*(1-over(4,.536,.851)))
    for(let j=0;j<3;j++){
      const u=over(4,.424+j*.072,.729+j*.091)
      const q=p.clone().lerp(mouth(beast),u);q.z+=.31*arc(u)
      q.y+=.244*arc(u)
      const drop=s.use('water'+j,g=>{disk(g,0,0,0,.057,.094,sky,o=>o(ivory,-.023,.021,.014))})
      inFrame(drop,...q.toArray(),Math.min(1,arc(u)*5))
    }
  })
  belle.joy=beat(5)+beat(6)
  both(belle,.127,1.114,.39,beat(6),'hold')
  beast.absent=sprout>.51
  prince.absent=sprout<=.51
  prince.joy=beat(7,.581,.998)
  const burst=s.use('enchantment',g=>{
    for(let j=0;j<3;j++)patch(g,0,0,.062*j,petal(10,0,0,1.656-.317*j,1.639-.317*j,.268),[amber,ivory,gold][j])
  })
  inFrame(burst,1.273,1.403,1.491,arc(sprout),1.38*sprout)
  sprinkle(s,'gold',1.274,1.077,1.569,over(7,.416,.993),gold,19,1.876,2.029,.67)
}
function finale(s){
  const {actor,t,beat,over,progress}=s
  spring(s)
  const belle=actor('b',-.846,.378,.596),prince=actor('d',1.392,.284,-.599)
  startle(belle,.447*beat(1))
  for(const d of sides)arm(belle,d,.192,1.417+.037*sin(11*t),.317,beat(2,.173,.71))
  belle.shut=beat(2,.183,.742)
  bend(prince,beat(3,.081,.341))
  arm(prince,-1,.104,1.035,.331,beat(3),'hold')
  halo(s,'magic',V(1.31,1.265,1.027),over(4,.047,.829))
  const u=over(5,.203,.916)
  for(const [i,o] of [belle,prince].entries()){
    const d=i?1:-1
    go(o,.246+d*.523,.612,over(5,-.159,.207),-.518*d)
    o.x+=d*.524*(cos(2*pi*u)-1)
    o.z+=d*.524*sin(2*pi*u)
    o.yaw-=2*pi*u
    o.joy=over(4,.257,.779)
    jump(o,progress(7,.849,.513+.361*i),.276)
  }
  // Keep the same two hands clasped even on the far side of the turn.
  const clasp=beat(5,.202,.922)
  const joint=V(.246-.136*sin(2*pi*u),1.028+.043*sin(4*pi*u),.612+.136*cos(2*pi*u))
  grasp(belle,1,joint,clasp)
  grasp(prince,-1,joint,clasp)
  const dad=actor('c',-6.273,-.037,.927)
  const guests=[dad,...sisters(s,5.863)]
  for(let i=0;i<3;i++){
    const o=guests[i]
    go(o,[-2.793,2.134,3.434][i],.298+.359*(i===2),over(6,-.108+i*.114,.679+i*.114),i?-.484:.642)
    o.absent=t<s.at(6)-.332
    o.joy=1
    wave(o,i?-1:1,over(7,.087*i,.731+.113*i))
  }
  weather(s,'cherry',.84,null,.679,23)
  flutter(s,'pink',1.291*cos(1.117*t),2.982+.513*sin(t*2.145),-.098,.823,rose)
}
const pages=[null,poor,departure,storm,garden,promise,quarters,s=>supper(s),mirror,home,wake,finale]
export default function play(s){return pages[s.page](s)}
play.width=p=>[0,9.549,11.043,11.473,10.792,9.567,10.234,9.372,9.817,9.877,9.493,10.698][p]
