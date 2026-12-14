import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales12b'
import {foreground} from '../stage.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales12b'


const marigold='#f6b624',apricot='#f1891d',creme='#feedd5',scarlet='#b83332'
function ball(s,p,k=1,glow=0,spin=0){
  if(k<.004)return
  const b=s.use('sun ball',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,marigold,[[-.222,.052],[-.186,.122],[-.093,.199],[.008,.219],[.122,.184],[.19,.109],[.218,.06]])
    const glint=patch(g,0,0,.178,soft([[-.172,.019],[-.147,.126],[-.046,.183],[.037,.189],[-.052,.127],[-.104,.026],[-.147,-.028]],2),'#fff4b5')
    glint.rotation.y=-.414
    glint.rotation.x=-.416
    const mark=patch(g,.131,.076,.218,petal(4,0,0,.094,.112,.576),ivory)
    return {mark}
  })
  inFrame(b,...p.toArray(),k,spin)
  b.userData.parts.mark.scale.setScalar(glow)
  b.userData.parts.mark.rotation.z=2*glow
}
function clutched(o){return between(o).add(V(0,.077,.061))}
function garden(s){
  const {now}=s
  const arbor=s.use('wild roses',g=>{
    for(const d of sides){
      trim(g,d*.766,.873,0,.078,1.756,ivory)
      trim(g,d*.661,.872,0,.052,1.741,ivory)
    }
    for(let j=0;j<31;j++){
      const a=Math.max(0,Math.min(pi,(j-8)*pi/14))
      const p=group(g,-.711*cos(a),1.721+.703*sin(a)-.182*Math.max(0,Math.abs(j-15)-7),.01)
      trim(p,0,0,0,.086,.263,ivory,-a)
      const d=(j%2?1:-1)
      patch(p,.129*d,0,.036,leaf(.169,.372),j%3?fern:inks.pine).rotation.z=1.24*d
      if(j%2===0){
        disk(p,0,0,.073,.188,.212,inks.moss)
        disk(p,.024,-.011,.108,.136,.131,j%3?'#ef839b':ivory)
        disk(p,.037,.018,.134,.08,.074,j%3?'#c33768':gold)
      }
    }
  })
  inFrame(arbor,-3.91,.068,-.186,1.038)
  const bush=s.use('rosegarden',g=>{
    for(let j=0;j<11;j++){
      const x=j*.247-.994,y=.217+.196*sin(j*2.714)
      disk(g,x,y,.016*j,.34,.371,j%3?inks.pine:fern)
      disk(g,x+.077,y+.153,.203,.16,.151,j%2?rose:red)
      disk(g,x+.053,y+.192,.246,.089,.082,'#ffb5ae')
    }
  })
  inFrame(bush,-4.416,.061,1.681)
  for(const d of sides)flutter(s,d,3.41*d+.632*sin(1.499*now+d),2.857+.378*cos(2.852*now+d),.814,.564,d<0?gold:sky)
}
function cycle(u,n){
  const j=Math.min(n-1,Math.floor(u*n))
  return [j,clamp(u*n-j)]
}
function toss(s,o,u,n,height,bounce=false){
  const [j,x]=cycle(u,n)
  const f=clamp((x-.104)/.747)
  const act=ease(u,0,.053)-ease(u,.939,1)
  const sweep=arc(f)
  o.nod+=(bounce?.379:-.441)*sweep
  o.down+=.081*act*(1-sweep)
  both(o,.198,bounce?1-.194*sweep:1.044+.334*sweep,.467,1,'hold')
  s.after(()=>{
    const p=clutched(o)
    const inward=Math.abs(2*f-1)
    const bottom=floor+.221
    if(bounce)p.y=mix(bottom,p.y,1-(1-inward)**2)
    else p.y+=height*sweep
    p.x+=.164*sin(f*2*pi)
    p.z+=.213*sweep
    ball(s,p,1,.389+.546*sweep,(j+f)*2*pi)
    if(bounce)halo(s,'bounce',V(p.x,bottom,p.z),ease(f,.492,.781),gold,5,.198)
  })
}
function courtyard(s){
  const {actor,over,beat,t}=s
  garden(s)
  const c=actor('c',-.801,.156,.363)
  const show=beat(2,.163,.777)
  c.nod+=.198*beat(1)
  c.joy=beat(2)+beat(4)+beat(5,.277,.816)
  c.yaw+=.219*show*sin(2.358*t)
  if(t<s.at(3)){
    both(c,.178,1.018+.195*show,.447,1,'hold')
    s.after(()=>{
      const p=clutched(c)
      ball(s,p,1,.38+show,.257*sin(t*2.865))
      halo(s,'shine',p,over(2,.253,.672),'#ffec8a',7,.512)
    })
    return
  }
  if(t<s.at(5)){
    const u=clamp((t-s.at(3))/(s.until(4)-s.at(3)))
    go(c,.766,.269,u,.461)
    toss(s,c,u,6,0,true)
  }else{
    c.x=.766;c.z=.269;c.yaw=.461
    toss(s,c,over(5,-.054,.997),3,1.627)
  }
}
function spring(s){
  const p=s.sight(.661,.758,.214)
  reed(s,'flag',s.sight(.957,.838,1.492),.68)
  lotus(s,'buds',s.sight(.756,.847,1.44),.491,true,'#ffa3ba')
  lotus(s,'white',s.sight(.862,.803,1.179),.489,true,ivory)
  flutter(s,'pond',-3.469+.781*cos(s.now*1.3),2.827+.266*sin(s.now*2.411),.867,.669)
  const fish=s.use('in the spring',g=>{
    for(let j=0;j<2;j++){
      const m=group(g)
      disk(m,0,0,0,.182,.083,j?inks.teal:'#f58938')
      disk(m,.085,.021,.029,.026,.021,ivory)
      patch(m,-.12,0,.011,soft([[0,0],[-.171,.098],[-.122,-.011],[-.161,-.1]],1),j?inks.jade:gold)
    }
  })
  for(const [j,m] of fish.children.entries()){
    const f=.943*s.now+2.363*j
    m.position.copy(p).add(V(.004+.868*sin(f),.044-.026*j,.732+.094*cos(f)))
    m.rotation.y=1.571*(1-Math.tanh(6*cos(f)))
    m.rotation.z=.246*sin(5*f)
    m.scale.setScalar(.796)
  }
  return p
}
function windup(s){
  const {actor,t,beat,over}=s
  const p=spring(s)
  const c=actor('c',-1.724,.416,.714)
  go(c,-1.529,.281,over(1,.041,.815),.796)
  c.joy=beat(1)
  if(t<s.at(2)){
    toss(s,c,over(1),3,.892)
  }else if(t<s.at(3)){
    both(c,.176,1.051,.463)
    bend(c,beat(2),.781)
    s.after(()=>ball(s,clutched(c),1,.196))
  }else if(t<s.at(4)){
    c.joy=beat(3,.024,.563)
    toss(s,c,over(3,-.02,.97),2,1.778)
  }else{
    const throwIt=over(4,-.098,.342),fall=over(4,.283,.872)
    const move=mix(.49*throwIt,1,fall)
    c.surprise=beat(4)
    c.nod-=.438*throwIt-.743*fall
    both(c,.209+.269*throwIt,1.05+.39*throwIt,.406,1,'open')
    c.lean+=.281*fall
    s.after(()=>{
      const q=clutched(c)
      q.lerp(V(p.x,p.y+.234,p.z),move)
      q.y+=2.069*arc(move)
      ball(s,q,1,.461,3*pi*move)
    })
  }
}
function seated(c,w){
  sitDown(c,w)
}
function sob(c,w,t){
  c.sad=w;c.cry=w;c.shut=w
  for(const d of sides)arm(c,d,.156,1.397+.061*sin(7*t+d),.317,w,'open')
  c.tilt+=.091*w*sin(t*4)
  c.down+=.037*w*cos(t*7)
}
function sink(s){
  const {actor,over,beat,t}=s
  const p=spring(s)
  const c=actor('c',-1.529,.281,.796)
  const u=over(1,.001,.441)
  const sink=over(1,.125,.759)
  const r=p.clone().add(V(.048*sin(8.71*t)*sink,.234-.694*sink,.053))
  ball(s,r,1-sink,.416*(1-sink))
  splash(s,'gone',p,u,1.014)
  for(let i=0;i<3;i++)ring(s,i,p,over(2,-.339+.19*i,.245+.337*i),1.08+.137*i)
  c.surprise=1-over(2,.412,.883)
  both(c,.471,1.414,.411,1-over(1,.312,.92),'open')
  bend(c,beat(1,.462,.91)+beat(2,.067,.712),.71)
  go(c,-1.078,.457,over(2,.047,.727),.592)
  sob(c,over(3,-.143,.217),t)
  seated(c,over(4,.064,.658))
}


function waterEdge(s,p){
  if(s.page===4?s.t<s.span(4,.053):s.t<s.span(2,.818)&&s.t>s.span(1,.097))foreground(s,'blue lip',[[.513,.768],[.557,.775],[.614,.761],[.669,.77],[.742,.748],[.731,.841],[.626,.877],[.518,.834]],.839)
  const g=s.use('little waves',g=>{
    for(const d of sides){
      const m=group(g)
      m.scale.x=d
      for(let j=0;j<3;j++)trim(m,.339+j*.097,.03*cos(j*3.7),.123*j,.324-.071*j,.033,j===1?sky:ivory,-j*.012)
    }
  })
  g.position.copy(p).add(V(-.114,.192+.019*sin(s.now*4),.769))
  const near=s.page===4?1-s.over(4,.026,.141):s.over(1,.088,.165)-s.over(2,.681,.887)
  g.scale.setScalar(near)
}
function fromPond(s,p,exposed=1){
  const q=p.clone().add(V(-.438,-.878+.677*exposed,-.207))
  const a=s.actor('a',q.x,q.z,-.442,q.y)
  a.absent=exposed<.133
  if(exposed>0)ring(s,'rise',q.clone().add(V(0,.932-.636*exposed,.046)),exposed,.628)
  return a
}
function promise(s){
  const {actor,beat,over,t,progress}=s
  const p=spring(s);waterEdge(s,p)
  const c=actor('c',-1.078,.457,.592)
  const rise=over(1,.173,.756)
  const a=fromPond(s,p,rise)
  a.nod-=.246
  a.tilt+=.238*beat(2,.217,.694)
  bubbles(s,'voice',p.clone().add(V(-.512,.052,-.058)),beat(1,.033,.707),9,.683,.321)
  jump(a,progress(2,.893,.159),.224)
  const offer=over(4,-.061,.172)
  hops(a,V(-.128,floor,.619),offer,1,.451,-.613)
  a.joy=beat(4,.042,.117)+beat(6)
  const gestures=[.216,.433,.736]
  for(const [i,u] of gestures.entries()){
    const w=beat(4,u,u+.146)
    if(i===2){
      a.shut=w
      a.tilt+=.371*w
      both(a,.119,.711,.348,w)
    }else arm(a,-1,.671,i===1?.498:1.223,.253,w)
  }
  const kneel=1-over(5,.423,.851)
  seated(c,kneel)
  sob(c,1-over(1,.712,.962),t)
  c.surprise=beat(2,.111,.719)
  c.sad+=beat(3)+beat(4,.014,.738)
  point(c,1,beat(3,.157,.657),-.294)
  arm(c,-1,.139,1.324,.362,beat(3,.53,.976))
  const wipe=beat(5,.008,.467)
  arm(c,1,.149+.083*sin(7.123*t),1.343,.381,wipe)
  c.shut+=wipe
  c.nod+=.254*sin(7.617*t)*beat(5,.593,.942)
  c.joy=beat(6)
  jump(c,progress(6,.827,.211),.31)
  point(c,1,beat(6,.146,.824))
}
function retrieved(s){
  const {actor,over,beat,t,progress}=s
  const p=spring(s);waterEdge(s,p)
  const c=actor('c',-1.078,.457,.592)
  const dive=over(1,.064,.25)
  const come=over(1,.627,.93)
  const a=actor('a',-.128,.619,-.613)
  hops(a,p.clone().add(V(0,-.967,-.174)),dive,1,.728,1.278)
  a.yaw-=1.827*come
  const take=over(1,.35,.62)
  a.absent=dive>.989&&come<.156
  a.y+=.916*come
  a.x+=.537*arc(take)
  splash(s,'diving',p.clone().add(V(0,0,.429)),over(1,.187,.372),.671)
  const current=p.clone().add(V(.803*sin(t*2.539),0,0))
  ring(s,'beneath',current,take,.662)
  bubbles(s,'hunting',current,beat(1,.271,.691),9,.47,.249)
  splash(s,'surfacing',p,come,.931)
  // The second phrase describes the search again. Let the held ball
  // trace the swimming arc back to the bank, then rest within reach.
  const swim=over(2,.032,.754)
  const shore=over(2,.673,.93)
  a.x+=.792*sin(2*pi*swim)-.924*swim
  a.y-=arc(swim)*(.172+.081*sin(5*pi*swim))
  a.z+=.229*swim
  a.yaw+=.328*arc(swim)*cos(swim*4*pi)
  a.tilt+=.212*arc(swim)*sin(swim*4*pi)
  hops(a,V(-.126,floor,.648),shore,1,.438,-.626)
  a.nod-=.184*shore
  c.nod+=.211*beat(1,.118,.826)
  c.tilt+=.133*sin(2*pi*swim)
  c.surprise=beat(1,.717,.968)
  c.joy=beat(3)+beat(4)
  jump(c,progress(3,.823,.231),.311)
  const accept=over(4,.127,.373)
  const grab=beat(4,.048,.222)
  c.x-=.023*grab
  bend(c,grab,.969)
  const meet=over(3,.462,.889)
  c.yaw+=.386*meet
  both(c,.191,1.026-.177*grab,.459,meet,'hold')
  const run=over(4,.373,.942)
  go(c,-6.183,.942,run,-1.273)
  s.after(()=>{
    const snout=a.obj.anchor.localToWorld(V(0,0,.276))
    const ballPos=snout.clone().lerp(clutched(c),accept)
    ball(s,ballPos,come,beat(2,.691,.99)+beat(3),.133*sin(4*t))
    halo(s,'found',ballPos,over(2,.701,1.014),'#fff996',8,.612)
  })
  a.surprise=beat(4,.622,.93)
  arm(a,-1,.573,1.162,.324,beat(5,.029,.796))
  hops(a,V(-1.266,floor,.746),over(5,.038,.692),2,.449,-.669)
  a.sad=over(5,.442,.978)
  a.shut=beat(6,.357,.389,.095)+beat(6,.519,.556,.104)
  a.tilt+=.184*beat(6,.702,.988)
}
function hall(s,knock=0){
  const p=s.sight(.558,.178,-1.627)
  chandelier(s,'court',p,.874)
  const c=s.use('lustre court')
  c.rotation.z=.143*knock
  const stand=s.sight(.923,.786,.695);stand.y=floor
  const lamp=s.use('three lights',g=>{
    trim(g,0,.594,0,.091,1.241,inks.ochre)
    disk(g,0,.08,0,.283,.068,gold)
    for(let j=-1;j<=1;j++){
      trim(g,j*.111,1.001,0,.059,.49,gold,-.621*j)
      trim(g,j*.291,1.254-.116*Math.abs(j),.008,.062,.534,gold)
      disk(g,0,.893,0,.222,.108,inks.ochre)
      disk(g,j*.291,1.493-.224*Math.abs(j),.011,.122,.055,inks.ochre)
      trim(g,j*.291,1.643-.224*Math.abs(j),.018,.108,.32,ivory)
    }
  })
  inFrame(lamp,...stand.toArray(),.829)
  for(let j=-1;j<=1;j++)flame(s,'candle'+j,stand.clone().add(V(j*.241,1.491-.188*Math.abs(j),.021)),.419)
}
function table(s,x,z,w){
  lowTable(s,'banquet',x,z,w,.951,wood)
  const cloth=s.use('banquet linen',g=>{
    block(g,0,0,0,w+.128,.073,1.131,creme)
    trim(g,0,-.078,.604,w+.119,.277,scarlet)
    trim(g,0,-.179,.637,w+.118,.045,gold)
    for(let j=-3;j<=3;j++)patch(g,.388*j,-.033,.639,[[0,.063],[.067,0],[0,-.072],[-.067,0]],gold)
  })
  inFrame(cloth,x,1.061,z)
  return 1.136
}
function foldedArms(o,w){
  for(const d of sides)arm(o,d,-.139,.987+d*.049,.391,w)
  o.angry=w
}
function knocking(s){
  const {actor,over,beat,progress}=s
  const knock=progress(2,1.241,s.span(2,.651)-s.at(2))
  hall(s,arc(knock)*sin(knock*6*pi))
  table(s,1.646,-.373,3.398)
  const c=actor('c',-.748,.617,-.683)
  const threshold=s.sight(.148,.682,-.913)
  const a=actor('a',threshold.x-1.544,-1.371,.749,threshold.y+.063)
  const approach=over(1,.132,.982)
  a.scale=.558+.442*approach
  a.absent=approach<.011
  const outside=threshold.clone().add(V(-.276,0,-.134))
  hops(a,outside,approach,3,.317,.743)
  const open=over(4,.037,.348)
  // The printed leaf is already ajar. It masks the approaching frog
  // right up to the hinge. Its brass knocker swings on a real pin.
  foreground(s,'door jamb',[[0,.196],[.063,.192],[.113,.281],[.113,.664],[.06,.719],[0,.718]],-.368)
  const ringPin=s.use('hammer',g=>{
    for(let j=0;j<13;j++){
      const u=j*2*pi/13
      trim(g,.077*sin(u),-.102+.118*cos(u),.017,.029,.079,'#df9232',-pi/2-Math.atan2(.118*sin(u),.077*cos(u)))
    }
    disk(g,0,.022,0,.046,.044,gold)
  })
  inFrame(ringPin,...s.sight(.085,.515,.045).toArray(),1)
  ringPin.rotation.x=-.746*sin(knock*2*pi)**2
  a.y+=.176*arc(knock)
  a.tilt-=.237*arc(knock)
  arm(a,1,.636,1.332,.361,arc(knock))
  hops(a,threshold,open,1,.323,.624)
  for(let j=0;j<2;j++)halo(s,'knock'+j,threshold.clone().add(V(.241,.857,.814)),ease(knock,j*.442,j*.442+.449),gold,6,.587)
  c.surprise=beat(2,.686,.951)
  c.nod+=.211*beat(3,.316,.876)
  c.tilt+=.126*beat(3)
  hops(a,V(-2.859,floor,.727),over(4,.285,.943),2,.432,.697)
  a.nod-=.321*beat(5)
  arm(a,1,.671,.959,.363,beat(5,.231,.881))
  jump(a,progress(5,.713,.161),.267)
  no(c,over(6,.044,.777))
  c.angry=beat(6)
  go(c,-.357,.833,over(6,.439,.913),-.688)
  const turn=over(7,.413,.79)
  c.yaw+=1.428*turn
  c.look+=2*turn
  foldedArms(c,over(7,.081,.478))
  c.nod-=.147*turn
  a.sad=turn
}


function counsel(s){
  const {actor,t,over,beat}=s
  hall(s)
  const top=table(s,1.646,-.373,3.398)
  const a=actor('a',-2.859,.727,.697)
  const c=actor('c',-.357,.833,.74)
  const b=actor('b',6.178,1.271,-1.199)
  go(b,1.183,1.214,over(1,.042,.957),-.811)
  b.nod+=.271*beat(2,.193,.654)
  b.lean+=.138*beat(2,.091,.82)
  arm(b,-1,.479,1.052,.479,beat(3,.241,.871),'open')
  a.sad=1-over(7,.176,.727)
  a.tilt+=.144*beat(2)
  a.nod-=.194*beat(3)
  c.nod-=.213*beat(3)
  const confess=over(4,-.111,.251)
  foldedArms(c,1-confess)
  c.nod+=.289*beat(4)
  c.sad=confess-over(8,.391,.714)
  c.tilt+=.162*beat(4,.271,.769)
  both(c,.103,.793,.376,confess-over(7,.471,.929))
  arm(b,-1,.306,1.411,.282,beat(5,.012,.391),'point')
  point(b,-1,beat(5,.571,.861),-.161)
  c.nod+=.237*sin(6*t)*beat(6)
  c.shut=beat(6)
  b.joy=beat(6)
  const turn=over(7,.253,.71)
  c.yaw-=1.403*turn
  c.look-=2*turn
  a.nod-=.269*turn
  arm(c,-1,.657,.936,.248,beat(7,.694,.955),'open')
  go(b,3.548,.894,over(7,.263,.852),-.752)
  go(c,.943,1.184,over(8,.139,.913),-.694)
  hops(a,V(-.854,floor,.435),over(8,.063,.528),2,.47)
  hops(a,V(.581,top,-.289),over(8,.522,.929),1,.814,.784)
  c.joy=beat(8,.472,.96)
}
function bun(s,key,p,portion=1){
  const g=s.use('brioche '+key,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#d9862f',[[-.145,.133,.124],[-.112,.232,.191],[.011,.284,.241],[.137,.213,.158],[.177,.095,.057]])
    const crest=disk(g,0,.113,.102,.18,.081,'#ebaf53')
    crest.rotation.x=-.789
    for(let i=-1;i<=1;i++)trim(g,.096*i,.056,.214-.034*Math.abs(i),.036,.09,'#fff5b7',-.456)
  })
  inFrame(g,...p.toArray(),portion)
}
function supper(s){
  const {actor,over,beat,t}=s
  hall(s)
  const a=actor('a',-.842,.394,.636)
  const c=actor('c',1.849,.417,-.871)
  const top=table(s,.163,.423,2.748)
  const dish=s.use('bread plate',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,creme,[[0,.528,.334],[.068,.798,.433],[.118,.831,.459]])
    for(const [i,col] of [red,ivory].entries())disk(g,0,.138+.013*i,0,.79-.068*i,.417-.041*i,col).rotation.x=-pi/2
  })
  inFrame(dish,.475,top,.563,.924)
  a.y=top+.032
  seat(s,1.922,.365,c,1,inks.wine,1.156,-.976)
  c.kick=beat(1)
  c.nod+=.192*beat(2)
  arm(c,-1,.523,1.088,.382,beat(2,.21,.771),'open')
  const first=V(.122,top+.288,.567),second=V(.811,top+.288,.561)
  halo(s,'fresh',second,over(3,.176,.644),gold,6,.515)
  const nibble=over(4,.123,.467)-over(5,.127,.602)
  const chomp=over(4,.456,.728)
  a.x+=.097*nibble
  a.lean+=.364*nibble
  a.nod+=.243*nibble+.158*sin(12.431*t)*beat(5)
  a.croak=arc(chomp)
  for(const side of sides)arm(a,side,.176,.719,.569,nibble)
  a.joy=beat(5)
  a.tilt+=.121*sin(9.327*t)*beat(5)
  const reach=over(6,-.064,.169)
  const pickup=over(6,.153,.382)
  const lift=over(6,.341,.514)-over(6,.638,.875)
  const bite=over(6,.452,.643)
  c.lean+=.42*(reach-pickup)+.148*lift
  c.nod+=.167*lift
  c.shut=arc(bite)
  c.joy=over(6,.532,.847)
  c.tilt+=.131*c.joy
  c.kick+=c.joy
  const start=second.clone().add(V(.149,-.011,-.016))
  const hold=V(c.x-.487,1.462,.646)
  const chin=V(c.x-.312,1.681,.702)
  grasp(c,-1,start.lerp(hold,pickup).lerp(chin,lift),reach)
  s.after(()=>{
    const lip=a.obj.anchor.localToWorld(V(0,0,.207))
    bun(s,1,first.clone().add(V(0,-.064*chomp,0)).lerp(lip,nibble),1-.516*chomp)
    sprinkle(s,'bite',lip.x,lip.y,lip.z,chomp,marigold,6,.174,.318,.112)
    const q=wrist(c,-1).add(V(-.078,.081,.089))
    q.lerp(mouth(c).add(V(-.112,-.045,.094)),lift)
    bun(s,2,second.clone().lerp(q,pickup),1-.466*bite)
    sprinkle(s,'bread',q.x,q.y,q.z,bite,marigold,6,.174,.353,.093)
  })
}
function bedroom(s){
  const {actor,over,beat,t,progress}=s
  const c=actor('c',-1.297,.261,.418)
  const a=actor('a',-5.646,1.413,.786)
  const d=actor('d',1.059,.627,-.538)
  hops(a,V(-2.371,floor,1.488),over(1,.049,.521),3,.463,.659)
  hops(a,V(-.064,floor,1.146),over(1,.534,.977),1,.324,.659)
  a.nod-=.296*beat(2)
  a.yaw-=1.246*beat(2)
  arm(a,-1,.663,1.036,.311,beat(2,.242,.76))
  c.nod+=.292*beat(2)
  c.tilt+=.127*beat(3)
  c.yaw+=.415*beat(3,.128,.961)
  arm(c,1,.132,1.278,.357,beat(3),'hold')
  c.nod+=.193*sin(t*6.874)*beat(4,.082,.378)
  point(c,1,beat(4,.389,.997),.172)
  c.joy=beat(4,.447,.984)
  const cushion=s.use('pink pillow',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,creme,[[0,.591,.271],[.076,.651,.341],[.253,.682,.345],[.333,.561,.313]])
    fold(g,0,0,0,'#e8899c',[[.097,.669,.353],[.161,.681,.36]])
    for(const side of sides)trim(g,.654*side,.177,0,.067,.414,ivory,side*-.184)
  })
  const seat=s.sight(.83,.491,-1.019)
  const rise=over(5,.372,.636)
  const bounce=over(5,.611,.814)
  const soft=.089*arc(bounce)
  inFrame(cushion,...seat.toArray(),.821)
  cushion.scale.y-=soft
  const there=seat.clone().add(V(0,.287-.333*soft,.013))
  hops(a,V(1.361,floor,.523),over(5,.028,.324),2,.49)
  hops(a,there,rise,1,.836,-.57)
  a.down+=.083*arc(bounce)
  a.shut=beat(5,.635,.944)
  const glow=over(6,.013,.827)
  const grow=ease(glow,.244,.688)
  const glint=arc(glow)
  const pivot=there.clone().add(V(-.227,.276,.188))
  a.scale=1-grow
  a.absent=grow>.938
  d.scale=grow
  d.absent=grow<.061
  const leap=over(7,-.084,.591)
  d.x=mix(there.x,1.223,leap)
  d.y=mix(there.y,floor,leap)+.367*arc(leap)
  d.z=mix(there.z,.811,leap)
  d.yaw+=.15*arc(leap)
  d.fly=arc(leap)
  d.nod+=.317*(1-leap)+.169*beat(8,.098,.298)
  d.focus-=.332*(1-leap)
  c.yaw+=.368*beat(7,.05,.92)
  c.nod-=.275*(over(6,.733,.959)-leap)
  d.lean+=.266*beat(8,.081,.244)
  arm(d,-1,.106,1.101,.333,beat(8,.201,.695),'hold')
  arm(d,1,.484,.979,.307,beat(8,.453,.771),'open')
  d.joy=beat(8,.742,.975)+beat(9)
  c.surprise=beat(6)+beat(7)
  c.nod-=.261*beat(6)
  c.shut=glint
  both(c,.231,1.378,.306,beat(6)+beat(7),'open')
  c.joy=beat(9)
  c.tilt+=.13*beat(9)
  const burst=s.use('light behind prince',g=>{
    patch(g,0,0,0,petal(14,0,0,1.379,1.374,.617),'#fff3ad')
    patch(g,0,0,.036,petal(11,0,0,1.189,1.213,.436),'#fffce9')
  })
  inFrame(burst,pivot.x,pivot.y+.232,pivot.z+1.078,1.334*glint,.747*glow)
  halo(s,'magic',pivot,glow,gold,15,1.694)
  sparks(s,'spell',pivot,over(6,.046,1.059),1.661,21)
}
function together(s){
  const {actor,t,at,until,over,beat}=s
  garden(s)
  const c=actor('c',-1.817,.341,.794)
  const d=actor('d',1.749,.324,-.791)
  const goPlay=over(3,.178,.94)
  const u=clamp((t-at(4))/(until(5)-at(4)))
  const [j,x]=cycle(u,7)
  const f=clamp((x-.117)/.749),v=j%2?1-f:f
  for(const [i,o] of [c,d].entries()){
    const far=i?1-v:v
    o.joy=.875
    o.nod+=(j%3===1?-.297:.227)*arc(f)
    o.down+=.089*(1-arc(f))*goPlay
    o.yaw+=.117*(1-2*i)*far
    arm(o,i?-1:1,.557,1.209,.281,(i?beat(2):beat(3,.012,.252)),'open')
    both(o,.191+.218*far,1.07-.116*far,.454,Math.max(i?goPlay:1,0),'hold')
  }
  s.after(()=>{
    const p=clutched(c).lerp(clutched(d),v)
    if(j%3===1)p.y+=1.52*arc(f)
    else p.y=mix(floor+.217,p.y,1-(1-Math.abs(f*2-1))**2)
    ball(s,p,1,.716,(j+f)*pi*2)
    if(j%3!==1)halo(s,'hit',p,ease(f,.503,.758),gold,5,.325)
  })
}
const pages=[null,courtyard,windup,sink,promise,retrieved,knocking,counsel,supper,bedroom,together]
export default function play(s){pages[s.page](s)}
play.width=i=>[0,10.398,10.046,10.046,10.046,10.046,9.422,9.422,8.317,9.662,10.398][i]

