import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales27'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales27'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales27'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales27'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales27'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales27'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales27'

const plum='#784187',vine='#1f604b'
function palace(s){
  const drift=(s.now*.043)%1
  shoal(s,'behind the palace',V(8.361-16.722*drift,2.658+.232*sin(s.now*.823),-4.091),-1,.576,5)
  for(const d of sides)bubbles(s,'court'+d,V(3.966*d,.131,-1.084),.96,15,4.792,.299)
}
function blanket(s,p,k){
  const blanket=s.use('royal comforter',g=>{
    block(g,0,0,0,1.948,.744,1.141,plum,(o,a,r,l)=>{
      for(let i=-3;i<=3;i++){
        o('#a46db4',i*.351,.281,.168,.136)
        o(plum,i*.351,.266,.126,.115)
      }
      l('#dfbdde',.037,[-1,.069],[1,.069])
    })
    const m=patch(g,0,.179,.588,soft([[-.997,.491],[.964,.491],[1,-.052],[.546,.092],[.187,-.046],[-.33,.107],[-.952,0]],1),plum,(o,a,r,l)=>{
      for(let j=-3;j<=3;j++)o('#ead7f4',.283*j,.229,.047)
      l('#bb85c3',.039,[-1,.381],[1,.381])
    })
  })
  inFrame(blanket,...p.toArray(),k)
}
function chamber(s,cured){
  palace(s)
  const {t,over,beat,step,actor}=s
  const king=actor('f',1.346,.045,-.471,.041)
  const doctor=actor('c',-3.494,.137,1.199,.538)
  if(!cured){
    const cough=beat(3,.438,.945)*(.417+.583*Math.abs(cos(6.626*t)))
    king.roll=-1.314+.057*cough
    king.y=.985;king.x=-.604;king.yaw=-.119
    king.sad=1;king.shut=.159+.827*cough
    king.lean+=.111*cough
    king.nod+=.416*cough;king.tilt-=.139*cough
    king.open=king.open||cough>.67
    arm(king,-1,.112,1.238,.505,.64+.36*cough)
    arm(king,1,.379,.941,.337,1)
    const bed=s.use('vermilion bed',g=>{
      block(g,0,.214,0,3.712,.197,1.356,inks.brick)
      for(const d of sides)for(const a of sides)block(g,1.71*d,0,.531*a,.132,.414,.144,wood)
      block(g,0,.416,0,3.607,.118,1.318,'#fbaba0')
      block(g,1.071,.527,-.159,.883,.324,.931,ivory).rotation.z=.178
      for(let j=-5;j<=5;j++)disk(g,j*.314,.333,.697,.071,.068,gold)
    })
    inFrame(bed,.553,floor,0)
    blanket(s,V(-.315,.588,.476),.991)
    s.after(()=>bubbles(s,'cough',mouth(king).add(V(0,0,.447)),cough,6,.714,.411))
    go(doctor,-1.919,.562,over(5,-.072,.47),1.085)
    doctor.y=.723+.072*sin(t*1.615)
    doctor.nod+=.271*beat(5,.467,.958)
    doctor.reach=1
    doctor.tilt-=.144*beat(6,.234,.788)
    const kettle=s.use('medicine pot',g=>{
      stoneware(g,inks.cocoa,.481,.296,true)
      trim(g,-.277,.338,.052,.095,.341,wood,.732)
      disk(g,.031,.426,.031,.073,.053,wood)
    })
    s.after(()=>{
      const v=doctor.obj.head.localToWorld(V(0,-.531,.283))
      inFrame(kettle,...v.toArray(),.823)
      steam(s,'herb',v.add(V(-.111,.409,0)),.741,.538)
    })
    const vision=beat(6,.107,.917)
    if(vision>.012){
      thought(s,V(-.831,2.572,-.751),vision,false)
    }
  }else{
    const j=actor('e',-3.411,.843,1.131)
    const o=actor('g',3.171,.038,-.529),c=actor('b',-1.976,-.371,.619,.792)
    go(j,-.579,.672,over(1,-.206,.518),.916)
    j.rear=beat(1,.463,.895)
    const receive=over(1,.583,.81),up=over(2,.031,.447)
    bend(king,(1-up)*(.347+receive*.494))
    king.sad=1-up
    arm(king,-1,.562,.899,.277,beat(1,.38,.928),'hold')
    s.after(()=>{
      const p=j.obj.back.localToWorld(V(0,.857,0)).lerp(wrist(king,-1),receive)
      pouch(s,p,1-over(2,-.167,.261))
    })
    both(king,.773,1.386,.363,up,'open')
    king.joy=up
    o.reach=beat(3)
    halo(s,'well',V(1.187,1.781,.807),over(2,.052,.991),gold,12,1.483)
    for(const [i,a] of [o,j,doctor,c,king].entries())jump(a,s.progress(3,.747,.196+i*.254),.333)
  }
}
function throne(s){
  const root=s.use('throne',g=>{
    const back=group(g,0,1.088,-.386)
    for(const [j,c] of [gold,plum].entries()){
      const a=patch(back,0,0,.027*j,soft([[-.854,-.663],[-.873,.855],[-.616,1.562],[0,1.824],[.652,1.573],[.857,.808],[.857,-.679]],2),c)
      a.scale.setScalar(1-.109*j)
    }
    for(const d of sides){
      block(g,.793*d,.541,.039,.168,.418,.892,gold)
      for(let j=0;j<4;j++)disk(back,d*(.763+.082*sin(j)),.561+.211*j,.069,.13,.177,inks.coral).rotation.z=-d*j*.156
      disk(g,.789*d,1.022,.332,.139,.142,gold)
    }
    for(const [j,c] of ['#776970','#d9b686',inks.brick].entries())block(g,0,j*.208,.124-j*.05,2.054-j*.191,.218,1.268,c)
    for(let i=-3;i<=3;i++)disk(g,.207*i,.522,.698,.073,.072,gold)
  })
  inFrame(root,2.187,floor,-.845)
  const king=s.actor('f',2.168,-.726,-.527,.603)
  king.sad=.469
  return king
}
// Each line in the drawing on the scroll appears after the painter dips the brush.
function portrait(g){
  const c='#d49558'
  disk(g,0,-.092,0,.22,.203,c)
  disk(g,.226,-.142,.026,.086,.074,ivory)
  patch(g,0,.033,.049,[[-.195,.151],[.112,.092],[.173,-.049],[-.228,-.137]],'#34649b')
  disk(g,-.082,.214,.071,.236,.199,c)
  disk(g,-.179,.212,.099,.029,.038,ink)
  disk(g,-.301,.137,.093,.019,.024,rose)
  for(const d of sides){
    const m=group(g,-.119+.071*d,.308,.076)
    m.rotation.z=-.255-.249*d
    disk(m,0,.194,0,.073,.213,c)
    disk(m,0,.172,.016,.036,.141,ivory)
  }
}
function mural(s,p,unroll=1,paint=1,k=1,roll=0){
  const g=s.use('scroll',g=>{
    const shafts=sides.map(d=>{
      const a=group(g)
      trim(a,0,0,.053,1.219,.081,inks.oat)
      for(const q of sides)disk(a,.602*q,0,.071,.059,.061,wood)
      return a
    })
    const paper=patch(g,0,0,0,rect(1.048,1.482,0,-.741),ivory)
    const pic=group(g,0,-.131,.027)
    portrait(pic)
    const bow=group(g,0,0,.141)
    trim(bow,0,0,.089,.069,.309,red)
    for(const d of sides)disk(bow,.066*d,.04,.121,.077,.041,inks.wine).rotation.z=d*.656
    return {shafts,paper,pic,bow}
  })
  inFrame(g,...p.toArray(),k,roll)
  const {shafts,paper,pic,bow}=g.userData.parts
  for(const [i,a] of shafts.entries())a.position.y=sides[i]*(.739*unroll+.051)
  paper.scale.y=.062+.938*unroll
  pic.scale.y=unroll;pic.position.y=-.131*unroll;pic.visible=unroll>.044
  pic.children.forEach((m,i)=>m.visible=paint>i/pic.children.length)
  bow.visible=unroll<.071
}
function thought(s,p,w,meal){
  if(w<.002)return
  const g=s.use(meal?'official':'rabbit likeness',g=>{
    for(let j=-2;j<=2;j++)disk(g,.448*j,.082*cos(3*j),0,.791,.768,ivory)
    disk(g,-.872,-.563,.02,.139,.142,ivory)
    disk(g,-1.181,-.751,.026,.058,.061,ivory)
    if(!meal)portrait(group(g,0,-.131,.051))
    else{
      const m=group(g,-.64,.074,.04)
      disk(m,0,.022,0,.299,.364,ink)
      for(const d of sides)disk(m,.354*d,-.041,.012,.197,.086,ink).rotation.z=d*.332
      trim(m,0,-.221,.04,.631,.103,ink)
      disk(g,.626,-.108,.083,.511,.199,wood)
      for(let j=-1;j<=1;j++){
        disk(g,.591+j*.219,.038,.107,.149,.129,j?rose:inks.honey)
        trim(g,.593+.235*j,.038,.138,.081,.253,fern,.394)
      }
    }
  })
  inFrame(g,...p.toArray(),w*.912,.036*sin(s.t*3))
}

function council(s){
  palace(s)
  const {t,over,beat,actor}=s
  const king=throne(s)
  point(king,-1,beat(2))
  king.nod+=beat(1)*.156
  const octo=actor('g',-2.769,.198,.485),jara=actor('e',-4.291,.665,1.238)
  const doctor=actor('c',-.283,-.032,.902,.296)
  go(doctor,-1.815,-.958,over(2,.218,.903),.592)
  doctor.nod+=.22*beat(6)
  doctor.y+=1.224*over(2,.084,.876)
  const boast=beat(3)+beat(5),puff=over(5,.507,.968)
  go(octo,-1.034,.538,over(3,-.042,.369),.296)
  octo.reach=clamp(boast);octo.puff=boast
  octo.y+=.301*boast
  octo.angry=beat(5)
  octo.tilt=.127*sin(t*8.613)*beat(5)
  octo.roll=-.91*arc(puff)
  const slip=over(6,.283,.728)
  go(octo,-3.358,-.869,slip,.498)
  octo.sad=slip
  jara.focus-=.156*beat(10)
  const spill=over(5,.696,.994)-over(6,.217,.625)
  if(spill>.001){
    const inkblot=s.use('squid ink',g=>{
      for(let i=0;i<10;i++)disk(g,.694*cos(1.884*i),.658*sin(2.083*i),-.023*i,.451,.444,i%2?ink:'#222030')
    })
    inFrame(inkblot,-1.161,.983,1.498,spill,.762*puff)
    bubbles(s,'ink',V(-1.243,1.297,1.61),spill,6,1.364)
  }
  shoal(s,'council',V(-4.816+11.389*over(6,.214,1.091),2.641,-.863),1,.728,4)
  go(jara,-3.534,.932,over(4,-.137,.227),1.139)
  go(jara,.196,.954,over(7,.127,.872),.853)
  jara.rear=beat(4,.136,.808)*.663+beat(8,.011,.898)*.871
  jara.lean+=.638*beat(11,.616,.962)
  jara.nod+=.396*beat(11,.615,.917)
  const order=beat(9)
  arm(king,-1,.757,1.187,.449,order,'open')
  king.nod+=.13*order*sin(t*4.718)
  doctor.x-=1.612*over(8,.478,.965)
  const k=actor('k',-5.637,.413,.541,.281)
  const draw=over(10,.172,.934),out=over(11,.243,.737)
  const approach=over(9,.403,.988)
  go(k,-2.057,.238,approach,.832)
  k.absent=approach===0
  k.reach=arc(draw);k.nod+=.167*k.reach
  k.y+=.208*sin(t*4.24)*arc(draw)
  const stage=lowTable(s,'studio',-1.833,.547,1.487,.512)
  stage.scale.setScalar(approach)
  const holder=s.use('inkstone',g=>{
    block(g,0,0,0,.316,.116,.329,ink)
    disk(g,0,.118,0,.142,.129,'#130e17').rotation.x=-pi/2
  })
  inFrame(holder,-2.212,.603,.687,approach)
  if(approach>.001)s.after(()=>{
    const p=V(-1.034,1.412,1.056).lerp(jara.obj.back.localToWorld(V(0,.989,0)),out)
    mural(s,p,approach*(1-out),draw,.891*approach,-.074*out)
    const v=k.obj.brush.localToWorld(V(-.083,-.573,.002))
    const aim=V(mix(-2.12,-1.281,over(10,-.056,.246))+.157*sin(9.63*t),.691+.991*draw,.879)
    const shift=aim.sub(v).multiplyScalar(beat(10,.018,.92))
    k.obj.root.position.add(shift)
  })
}
function rolled(s,j,w=0,k=1){
  j.rear=.861*w
  s.after(()=>{
    const closed=j.obj.back.localToWorld(V(0,.997,0))
    const d=j.look<0?-1:1
    const opened=V(j.x+1.264*d,j.y+.818,j.z+.382)
    const p=closed.lerp(opened,w)
    mural(s,p,w,1,k*(.71+.072*w),-.091*d*w)
    if(w>.288){
      const paw=j.obj.legs.find(a=>a.j===1&&a.d===-d).foot.localToWorld(V(0,0,.109))
      const q=p.clone().add(V(-d*.403,.023,.013))
      const link=cord(s,'scroll handle',paw,q,.072,inks.ochre)
      link.scale.x*=ease(w,.288,.67)
    }
  })
}
function trail(s,x,z,d=0,k=1){
  const g=s.use('trail '+d,g=>{
    const line=[]
    for(const side of sides)for(let j=0;j<=12;j++){
      const u=(side>0?12-j:j)/12
      const a=d*(1.692*u+.27*sin(6.31*u))
      line.push([a+side*(.482-.374*u),u*2.65])
    }
    for(const [i,c] of ['#b4895c','#e0bd87'].entries()){
      const m=patch(g,0,.011*i,0,soft(line,1),c)
      m.rotation.x=-pi/2
      m.scale.x=1-.051*i
    }
  })
  inFrame(g,x,.056,z,k)
}
function shore(s){
  const {actor,over,beat,t}=s
  const j=actor('e',-3.248,.326,.986)
  const out=over(1,.168,.736)
  go(j,1.216,.516,out,.251)
  j.swim=1-out
  j.shut=.821*beat(2,.096,.396)
  splash(s,'beach',V(-2.833,.12,1.261),over(1,.034,.531))
  surf(s,'east',V(-3.972,.091,.872),1.086)
  scan(j,over(3,.018,.976))
  const gull=actor('d',-1.917,.074,.791)
  gull.y+=1.314*(1-over(1,0,.826))
  gull.fly=1-over(1,.321,.907)
  const show=over(4,-.098,.327)-over(5,.419,.603)
  j.yaw-=1.189*(over(3,.926,1.054)-over(5,.703,.891))
  j.look=Math.sign(j.yaw)
  rolled(s,j,show)
  gull.yaw-=.966*over(5,.25,.616)
  gull.signal=beat(5,.414,.951)
  gull.look=1-2*over(5,.239,.612)
  const walk=over(6,0,1.124)
  trail(s,.75,.223,-1)
  go(j,-1.121,-1.912,walk,-1.961)
  j.scale=1-.274*walk
  halo(s,'left',V(-.912,.151,-2.132),over(5,.516,1.137),gold,6,.427)
}
function forest(s){
  const {actor,step,t,over,beat}=s
  const second=s.plate.endsWith('~east')
  const j=actor('e',second?-3.691:-3.184,.959,1.161)
  for(const d of [-1,0,1])trail(s,-.491,.122,d,1.176)
  if(!second){
    const sq=actor('j',1.584,.191,-.837)
    go(j,-1.294,.504,over(1,.024,.984),.943)
    rolled(s,j,over(2,.014,.389)-over(3,.297,.689))
    arm(sq,-1,.213,.847,.423,1,'hold')
    arm(sq,1,.231,.861,.41,1,'hold')
    const pointAt=beat(3,.424,.854)
    sq.yaw+=.764*pointAt
    point(sq,1,pointAt,.156)
    s.after(()=>{
      const p=wrist(sq,-1)
      const acorn=s.use('acorn',g=>{
        disk(g,0,-.036,0,.127,.148,inks.ochre)
        disk(g,0,.063,.021,.152,.081,wood)
        trim(g,.03,.167,.011,.034,.096,wood,-.402)
      })
      inFrame(acorn,p.x,p.y+.079,p.z+.084,.919)
    })
    halo(s,'right',V(1.378,.181,-1.719),over(3,.511,1.094),gold,6,.416)
    go(j,.881,-.852,over(3,.54,1.244),1.513)
    return
  }
  const a=actor('a',1.422,.119,-1.018)
  go(j,-1.914,.571,over(4,.015,.859),1.011)
  const pointUp=beat(6,.342,.919)
  a.nod-=.338*pointUp;a.lean-=.164*pointUp;a.focus-=.281*pointUp
  go(a,3.873,-.371,over(7,-.094,.487),-.94)
  const b=s.sight(.842,.522,-1.131)
  halo(s,'middle',V(-.418,.143,-1.531),over(6,.623,1.188),gold,7,.396)
  const near=over(7,.054,.683)
  go(j,-1.241,-.193,near,.964)
  const show=over(5,-.138,.293)-over(6,.321,.713)+over(9,.033,.301)-over(9,.691,.983)
  rolled(s,j,show)
  const r=actor('h',2.539,-1.683,-.673)
  const up=over(7,.831,1.043),hop=over(8,.136,.772)
  r.absent=up<.001
  r.y+=.349*up+.803*arc(hop)-.349*hop
  r.x-=.692*hop;r.z+=1.672*hop
  r.haunch=.859*(1-hop);r.fly=arc(hop)
  r.tilt=.164*beat(8)
  const stone=rock(s,'burrow',V(2.748,floor,-.631),1.238)
  inFrame(s.use('bracken',g=>shrub(g,inks.moss)),2.783,floor,.013,1.264,.093*sin(t*21.138)*beat(7,.682,.94))
  j.nod+=.196*beat(9)*sin(4.841*t);j.joy=over(9,.745,.968)
  lookUp(j,beat(8,.15,.817))
}
function sweets(s){
  const {actor,over,beat,progress,t}=s
  rock(s,'burrow',V(2.748,floor,-.631),1.238)
  inFrame(s.use('bracken',g=>shrub(g,inks.moss)),2.783,floor,.013,1.264)
  const j=actor('e',-1.339,.547,.998),r=actor('h',1.096,.627,-.652)
  const bow=beat(1,.264,.733)
  j.lean+=.553*bow;j.nod+=.54*bow;j.shut=bow;j.down=.084*bow
  j.rear=.642*beat(2)
  const think=over(3,.309,.921)-over(5,.216,.597)
  thought(s,V(.433,3.088,-.627),think,true)
  lookUp(r,.883*think)
  r.joy=think
  hug(r,beat(4,.313,.781))
  jump(r,progress(5,.818,1.451),.386)
  const travel=over(6,.013,1.164),follow=over(6,.183,1.022)
  go(j,-4.277,.381,travel,-1.241)
  go(r,-1.967,.698,follow,-1.132)
  r.y+=.23*sin(3*pi*follow)**2
  r.fly=sin(3*pi*follow)**2
}

function climbAboard(s,j,r,u){
  const k=j.scale??1
  r.x=mix(r.x,j.x,u);r.z=mix(r.z,j.z,u)
  r.y=mix(r.y,j.y+.55*k,u)+arc(u)*.742
  r.yaw=mix(r.yaw,j.yaw*.877,u)
  r.ride=u;r.lean+=.599*u
  r.scale=k*(1-.086*u)
  r.fly=arc(u)
  both(r,.338,.429,.349,u,'hold')
  s.after(()=>{
    const root=r.obj.root
    const p=j.obj.back.localToWorld(V(0,.875,-.069))
    p.y-=.453*r.size*r.scale
    const anchor=V(j.x,j.y+.55*k,j.z)
    root.position.addScaledVector(p.sub(anchor),u)
    root.updateMatrixWorld(true)
  })
}
function dive(s){
  const {actor,over,beat,t,step,fit}=s
  if(s.plate==='bj_bg_dive'){
    const j=actor('e',2.742,.18,-1.221,2.327)
    const down=fit(4,6)
    j.x-=5.54*down;j.y-=1.946*Math.sqrt(down)
    j.roll=.297*(1-down)
    j.y+=.166*sin(2.127*t)
    j.swim=1
    const r=actor('h',0,0,-1.221)
    climbAboard(s,j,r,1)
    r.surprise=beat(5);r.lean-=.438*beat(6)
    const fish=over(5,-.202,1.483)
    lookUp(r,.742*beat(5))
    r.focus+=.525*fish
    shoal(s,'blue',V(-5.389+14.362*fish,2.293,-1.392),1,.944,8)
    shoal(s,'gold',V(5.648-12.293*step(6,5.287,-1.853),.819,1.257),-1,.643,4)
    bubbles(s,'descent',V(j.x+.913,j.y+.343,j.z-.111),1,9,2.161,.18)
    for(const d of sides)kelp(s,'deep'+d,4.324*d,floor,.267,1.473)
    return
  }
  const j=actor('e',1.863,.085,-1.252)
  const r=actor('h',3.667,.724,-.737)
  const walk=over(1,.031,.87),leap=over(3,.049,.378),plunge=over(3,.556,.935)
  go(j,-.327,.311,walk,-1.184)
  go(r,1.539,.633,walk,-.678)
  lookUp(j,.441*beat(2));j.focus+=.809*beat(2)
  go(j,-3.259,.736,plunge,-1.079)
  j.y+=.736*arc(plunge)-1.211*plunge**4
  j.roll=.345*plunge-.35*arc(plunge)
  j.swim=plunge
  climbAboard(s,j,r,leap)
  r.surprise=arc(plunge)
  surf(s,'breaker',V(-3.213,.06,1.663),1.364)
  splash(s,'splashdown',V(-2.627,.26,1.705),over(3,.746,1.118),1.39)
  bubbles(s,'foam',V(-3.035,.292,1.691),over(3,.756,.927),12,1.38,.683)
  dim(s,over(3,.851,1.086)*.519,'#087990')
}
function gate(s,i,x,open){
  const c=[inks.coral,ivory,'#e6a130'][i]
  const g=s.use('palace gate '+i,g=>{
    const panels=[]
    for(const d of sides){
      block(g,1.018*d,0,0,.171,2.532,.367,'#ac452d')
      for(const y of [.093,1.979,2.134])block(g,1.014*d,y,0,.222,.073,.417,gold)
      const p=group(g,.904*d,0,-.043)
      block(p,-d*.457,.058,0,.917,1.983,.147,c)
      for(let k=1;k<4;k++)trim(p,-.22*k*d,1.044,.084,.017,1.908,shade(c,.8))
      for(let k=1;k<4;k++){
        for(const y of [.172,1.921])disk(p,-.23*k*d,y,.116,.052,.051,i===1?'#efd2a7':gold)
      }
      if(i===0){
        for(let j=-2;j<=2;j++)trim(p,-.44*d+.112*j,1.028+.084*j,.096,.056,.371,inks.oat,-j*.434)
        trim(p,-.417*d,.717,.108,.067,.801,inks.oat,.088*d)
      }else{
        disk(p,-.771*d,1.038,.134,.104,.104,gold)
        disk(p,-.771*d,1.038,.152,.062,.061,shade(c,.63))
      }
      panels.push(p)
    }
    block(g,0,2.053,0,2.311,.277,.512,inks.teal)
    for(let j=-5;j<=5;j++){
      disk(g,j*.197,2.209,.281,.089,.083,j%2?ivory:inks.coral)
      disk(g,j*.197,2.201,.304,.041,.036,gold)
    }
    for(let j=-8;j<=8;j++){
      const h=.00341*j*j
      const tile=block(g,j*.154,2.332+h,0,.157,.143,.826,j%2?'#16444f':'#28606a')
      tile.rotation.x=-.231
      disk(g,.154*j,2.289+h,.398,.083,.068,inks.teal)
    }
    return {panels}
  })
  inFrame(g,x,floor,-1.386,1.074)
  g.userData.parts.panels.forEach((m,i)=>m.rotation.y=sides[i]*1.471*open)
}
function gates(s){
  const {actor,over,beat,t}=s
  const open=over(3,.455,1.07)
  gate(s,0,-3.164,0);gate(s,1,0,open);gate(s,2,3.164,0)
  const c=actor('b',1.351,1.127,-.27)
  c.reach=beat(2,.242,.87)+.628*beat(3,.184,.73)
  jump(c,s.progress(2,.669,.224))
  const portal=s.use('pearl passage',g=>{
    block(g,0,0,0,2.163,2.318,.087,'#15445b')
    for(let j=0;j<7;j++){
      const c=j%2?'#28637a':'#215674'
      trim(g,0,.144+.323*j,.066,2.148,.34,c)
    }
    for(const d of sides){
      for(let j=0;j<=2;j++){
        const base=group(g,d*(.849-.144*j),0,.138+j*.031)
        for(let i=-1;i<=1;i++)trim(base,.061*i,.302,.012,.063,.667-.106*j,inks.coral,-.409*i)
        disk(base,0,.045,.031,.176,.114,ivory)
      }
      for(let i=0;i<4;i++)disk(g,d*.543,.552+.373*i,.171,.087,.086,ivory,o=>o(sky,0,0,.061))
    }
  })
  inFrame(portal,0,.087,-2.478)
  const j=actor('e',-4.296,.974,1.236)
  go(j,-1.161,1.353,over(1,.09,.816),.831)
  const enter=over(4,.038,.964)
  go(j,0,-1.613,enter,3.078)
  j.scale=1-.503*enter
  const r=actor('h',0,0,1.146)
  climbAboard(s,j,r,1)
  r.focus+=.244*sin(6.217*t)*beat(1)
  lookUp(r,beat(3))
  j.y+=.042*enter
  const back=over(5,-.089,.228)
  const depart=over(6,.211,1.29)
  if(back>0){
    j.x-=.137*back;j.y+=.098*back;j.z-=.283*back
    j.swim=back
    j.yaw-=2.772*back
    j.scale+=.155*back
    r.yaw=j.yaw*.877;r.scale=.914*j.scale
    r.x=j.x;r.z=j.z;r.y=j.y+.55*j.scale
    r.joy=back
    r.reach=beat(5)
    j.scale*=1-.939*depart;r.scale*=1-.939*depart
    j.y+=.268*depart;r.y+=.268*depart
  }
  for(const d of sides){
    const p=V(d*.899,1.478,-1.097)
    halo(s,'pearls'+d,p,over(5,d>0?.359:.036,d>0?1.088:.646),ivory,6,.697)
    bubbles(s,'arch'+d,V(d*4.489,floor,-.366),.961)
  }
}
function audience(s,trick){
  palace(s)
  const {actor,over,beat,progress,t}=s
  const king=throne(s)
  const j=actor('e',-3.291,.007,1.103)
  const r=actor('h',-.629,.642,1.029)
  if(!trick){
    go(r,-.292,.263,over(1,.071,.713),.762)
    lookUp(r,.894*beat(1));bend(king,.774*beat(2))
    arm(king,-1,.771,.893,.309,beat(2,.354,.986),'open')
    const fall=over(3,.114,.502)-over(5,.05,.659)
    startle(r,beat(3,.075,.498))
    r.roll+=.792*fall;r.y+=.209*fall+.358*arc(fall)
    r.seat=fall;r.x-=.439*fall
    r.surprise=fall
    both(r,.682,1.267,.183,fall,'open')
    sprinkle(s,'shocked',-.391,1.691,.891,over(3,.201,.687),gold,9,.88,1.178)
    j.sad=over(4,.18,.982);j.nod+=.427*j.sad
    r.yaw-=1.526*beat(5,.452,.973)
    r.sad=beat(5)
    arm(r,1,.056,1.251,.417,beat(6,.154,.869),'hold')
    r.tilt+=.173*beat(6)
    r.shut=beat(6,.256,.599)
    halo(s,'idea',V(.179,2.071,.771),over(6,.643,1.13),gold,6,.389)
  }else{
    const tell=beat(1,.189,.847)
    r.tilt+=.055*sin(t*4);r.yaw-=.964*tell
    point(r,-1,tell,.246)
    const w=beat(1,.394,.943)
    if(w>.01){
      const g=s.use('pretend',g=>{cloud(g,ivory);disk(g,-.918,.022,0,.104,.095,ivory)})
      inFrame(g,-1.733,2.436,.078,1.247*w)
      rock(s,'story',V(-1.747,2.514,.216),.583*w)
      const falseLiver=s.use('tale',g=>{disk(g,0,0,0,.244,.142,inks.brick);disk(g,.181,.043,.016,.141,.092,inks.wine)})
      inFrame(falseLiver,-1.759,2.938,.458,w,.185)
    }
    no(r,over(2,.018,.419))
    bend(r,beat(2,.556,.861))
    king.nod+=.179*beat(3)*sin(4.477*t)
    point(king,-1,beat(3,.329,.977))
    king.sad=1-over(4,.029,.778)
    hug(r,beat(5,.112,.823))
    breath(s,r,1,over(5,.244,.874),'relief',1.249)
    j.rear=beat(6,.162,.591)
    go(j,-1.891,.522,over(6,.47,.976),1.11)
    go(r,-.881,.381,over(6,.685,1.012),-1.115)
  }
}

function returnToShore(s){
  const {actor,over,beat,progress,t}=s
  const j=actor('e',-4.379,.871,1.182),r=actor('h',1.299,.347,-.719,.943)
  const swim=over(1,.018,.932)
  go(j,-.668,.528,swim,1.092)
  surf(s,'east',V(-3.961,.024,1.038),1.251)
  j.swim=1-swim
  splash(s,'arrival',V(-2.411,.081,1.168),over(1,.23,.846))
  const u=over(2,-.008,.497)
  rock(s,'shore',V(1.309,floor,.321),1.173)
  climbAboard(s,j,r,1-u)
  r.y+=.174*arc(u)
  r.joy=beat(3)
  r.nod+=.283*u+.094*sin(7.345*t)*beat(3)
  no(r,over(3,.22,.72))
  arm(r,1,.591,1.284,.223,beat(4),'point')
  j.sad=over(4,.547,.911)
  j.sleep=.672*beat(5,.241,.806)
  j.nod+=.476*j.sad
  wave(r,-1,over(6,-.024,.887))
  const flee=over(7,.039,1.13)
  r.x+=4.17*flee;r.yaw+=1.931*over(7,-.119,.234)
  r.y=mix(r.y,floor,ease(flee,0,.401))
  const leap=sin(pi*Math.min(1,flee/.408))**2
  r.y+=.801*leap+.292*sin(pi*3*clamp((flee-.408)/.592))**2;r.fly=leap
  r.lean+=.431*leap
}
function pouch(s,p,w=1){
  if(w<=0)return
  const g=s.use('silk bag',g=>{sack(s.H,g,inks.wine)})
  inFrame(g,...p.toArray(),.557*w,.116*sin(2.637*s.t))
}
function mountain(s){
  const {actor,t,beat,over}=s
  const sage=actor('i',-1.721,.118,.568)
  const j=actor('e',1.603,.57,-1.186)
  j.sad=1-over(3,.615,.956)
  j.nod+=.477*j.sad
  j.sleep=.813*(1-over(3,.194,.711))
  breath(s,j,-1,over(1,.412,.929),'sigh',1.113)
  const appear=over(3,.116,.791)
  const home=over(6,.104,.989)
  sage.scale=appear*(1-over(6,.047,.353))
  sage.absent=sage.scale<.004
  sage.y+=1.207*(1-appear)
  halo(s,'sage',V(-1.714,1.414,.291),over(3,.056,.963),gold,12,1.713)
  const fog=s.use('mountain clouds',g=>{cloud(g,ivory)})
  inFrame(fog,-1.72,.078,.576,arc(appear)*1.541)
  arm(sage,-1,.488,.984,.254,1,'hold')
  const w=beat(4,.212,.921)
  arm(sage,1,.572,.969,.419,1,'hold')
  bend(sage,.688*w)
  go(j,.449,.645,over(4,.01,.527),-1.073)
  j.rear=beat(4,.329,.939)
  j.shut=beat(5,.269,.612)
  j.nod+=.462*j.shut
  j.lean+=.617*j.shut
  go(j,-4.118,.311,home,-1.106)
  j.swim=over(6,.649,.989)
  j.y-=.341*j.swim
  s.after(()=>{
    const q=wrist(sage,-1)
    const cane=s.use('pine staff',g=>{
      trim(g,0,.893,0,.101,1.772,wood)
      disk(g,0,1.711,.027,.134,.139,wood)
      disk(g,0,1.718,.049,.071,.079,inks.oat)
    })
    inFrame(cane,q.x+.037,floor,q.z,sage.scale)
    const bag=wrist(sage,1).add(V(.083,-.409,.03))
    const take=over(4,.623,.883)
    const p=j.obj.back.localToWorld(V(0,.874,-.082))
    pouch(s,bag.lerp(p,take).add(V(0,.381*arc(take),0)),appear)
  })
  surf(s,'east',V(-3.961,.024,1.038),1.251)
  splash(s,'away',V(-3.014,.117,1.196),over(6,.514,1.042))
}
const pages=[null,s=>chamber(s,false),council,shore,forest,sweets,dive,gates,s=>audience(s,false),s=>audience(s,true),returnToShore,mountain,s=>chamber(s,true)]
export default function play(s){pages[s.page](s)}
play.width=p=>[0,9.511,10.651,10.731,10.184,9.914,10.94,11.342,9.588,9.588,10.474,10.692,9.912][p]
