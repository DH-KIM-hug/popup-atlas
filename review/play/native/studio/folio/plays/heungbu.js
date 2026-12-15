import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales25'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales25'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales25'
import {folds} from '../tide.js?v=tales25'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales25'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales25'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales25'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales25'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales25'
import {foreground} from '../stage.js?v=tales25'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales25'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales25'


const mud='#774534',wheat='#d5954b',vine='#547329',lime='#91b63d',rice='#fff7e4',brown='#86512a',rind='#e9df8d'
function flowers(s){
  for(const d of sides)blossom(s,'spring '+d,d,.814)
  weather(s,'cherry',.926,null,.734,34)
}
function fruitTree(s){
  const tree=s.use('persimmons',g=>{
    patch(g,0,0,0,soft([[-.247,.24],[.068,-.204],[1.477,-.719],[.213,-.098],[.107,.266]],1),wood)
    for(let i=0;i<5;i++){
      const x=i*.273,y=-.26-x*.35
      trim(g,x,y,0,.037,.312,brown,.334)
      const h=group(g,x,y-.142-(i%2)*.157,.03*i)
      disk(h,0,0,.047,.156,.13,'#f17d21')
      for(const d of sides)patch(h,.022,.089,.064,leaf(.171,.297),d>0?vine:fern).rotation.z=1.316*d
    }
  })
  const p=s.sight(.987,.039,.093)
  inFrame(tree,...p.toArray(),1,.064*sin(s.t*1.674));tree.scale.x=-1
}
function children(s,x,z,show,play){
  for(const [i,ch] of ['j','k'].entries()){
    const sign=i?1:-1
    const o=s.actor(ch,x+.38*sign,z+.211*i,.417*sign)
    o.scale=show
    o.joy=play
    o.tilt+=.174*sign*play
    const loop=(s.now*.944+.52*i)%1
    jump(o,loop,.269*play)
    both(o,.57,1.331,.269,play,'open')
  }
}
function proud(c,w){
  c.angry=w*.86
  c.nod-=.296*w
  c.lean-=.163*w
  both(c,.059,1.046,.281,w)
}
function brothers(s){
  const {beat,over,t}=s
  const b=s.actor('b',-1.508,.823,.501)
  const c=s.actor('c',1.442,.721,-.484)
  const on=over(1,-.217,.276)
  const news=over(1,.301,.711)
  hanok(s,'old',V(-3.241,floor,-1.195),.791,false,on,0,.341)
  hanok(s,'new',V(3.283,floor,-1.317),1.046,true,news,0,-.286)
  flowers(s)
  wave(b,1,over(2,.029,.837))
  b.joy=beat(2)+beat(3)
  bend(b,arc(over(2,.519,.94)),.742)
  const laugh=beat(3,.164,.926)
  children(s,-3.431,.697,over(3,-.028,.357),laugh)
  b.yaw-=1.342*beat(3)
  b.nod+=.238*laugh
  arm(b,-1,.591,.894,.267,laugh)
  proud(c,clamp(beat(1,.61,.986)+beat(2)+beat(3)+beat(4)))
  const sniff=beat(4,.527,.913)
  c.nod-=.116*sin(11.21*t)*sniff
  c.yaw+=1.293*over(4,.166,.699)
  c.shut=sniff
  s.after(()=>{
    const p=head(c,.139,-.11,.304)
    sprinkle(s,'hmph',...p.toArray(),over(4,.64,.922),ivory,4,.163,.258)
  })
}
function paddle(s){
  const {t,beat,over}=s
  onggi(s,3.691,.626,1.221)
  const b=s.actor('b',-4.793,.371,1.186)
  const d=s.actor('d',.731,-.112,-.451)
  go(b,-.691,.336,over(1,-.111,.818),.739)
  const hungry=beat(2,.02,.402)
  b.lean+=.497*hungry
  b.nod+=.153*hungry
  both(b,.094,.772,.266,hungry)
  both(b,.137,.973,.489,beat(2,.458,.941),'open')
  b.sad=beat(2)
  const scold=beat(3,.086,.901)
  d.angry=clamp(scold+beat(4))
  d.lean+=.233*scold
  d.nod+=.117*sin(t*8.662)*scold
  const forward=over(3,.293,.663)
  go(d,.572,.408,forward,-.679)
  const hit=over(4,.026,.279)
  const touch=arc(hit)
  const rise=over(3,.292,.926)-over(4,.283,.556)
  arm(d,-1,.494,.817+.476*rise,.368,.729+.271*rise)
  d.tilt+=.167*touch
  d.lean+=.459*touch
  d.x-=.047*touch
  const flinch=over(4,.162,.333)
  b.x-=.228*flinch
  b.roll+=.196*arc(flinch)
  startle(b,arc(flinch))
  b.shut=arc(flinch)
  const chew=over(4,.623,.923)
  arm(b,1,.184,1.366,.361,clamp(arc(chew)*1.29))
  b.nod+=.174*sin(11.82*t)*beat(4,.878,1.04)
  b.joy=beat(4,.896,1.021)+beat(5)
  wave(b,1,over(5,.319,.912))
  go(b,-5.646,-.122,over(6,-.079,1.109),-1.344)
  b.nod+=.128*beat(6)
  s.after(()=>{
    const cheek=head(b,.274,-.106,.266)
    const aim=cheek.clone().add(V(.363,-.027,.024))
    grasp(d,-1,aim,touch)
    d.obj.pose(s.now,d)
    const p=wrist(d,-1)
    const spatula=s.use('rice paddle',g=>spoon(g,'#c78245',true))
    inFrame(spatula,...p.toArray(),.918,mix(.685-.538*rise,1.427,touch))
    const spoonTip=spatula.localToWorld(V(0,.432,.021))
    sprinkle(s,'flecks',...spoonTip.toArray(),flinch,rice,13,.281,.491,.863)
    for(let i=0;i<5;i++){
      const grain=s.use('rice on cheek '+i,g=>disk(g,0,0,0,.037,.018,rice))
      const pickup=clamp(chew*1.14-.031*i)
      const q=spoonTip.clone().lerp(cheek,ease(hit,.314,.557))
      q.lerp(wrist(b,1),arc(pickup))
      q.lerp(mouth(b),ease(pickup,.41,.816))
      inFrame(grain,q.x+.042*sin(2.2*i),q.y+.046*cos(2.14*i),q.z+.014,1-ease(pickup,.683,.955),i*.846)
    }
  })
}
function nest(s,p,shake,fall,leaving=0){
  const g=s.use('the woven nest',g=>{
    const bowl=group(g)
    patch(bowl,0,0,.338,soft([[-.697,.061],[-.376,.003],[.307,-.023],[.711,.107],[.632,-.258],[.321,-.492],[-.027,-.528],[-.437,-.417],[-.693,-.213]],2),'#86502e')
    for(let row=0;row<4;row++){
      const n=8-row
      for(let j=0;j<n;j++){
        const x=(j+.5-n*.5)*.164
        const y=.116*x*x-.099*row-.026
        disk(bowl,x,y,.376+.013*row,.112,.059,j%2?'#a67747':'#bb8754').rotation.z=.279*sin(5.17*j+row)
      }
    }
    for(let j=0;j<10;j++)trim(bowl,.541*sin(2.31*j),-.168+.118*cos(j),.439,.192,.022,'#e7c891',sin(3.12*j))
    disk(g,0,-.062,-.15,.691,.167,'#54321f')
  })
  inFrame(g,...p.toArray(),1,shake)
  for(const [i,ch] of ['h','g','i'].entries()){
    const side=i-1
    const a=s.actor(ch,p.x+.397*side,p.z,-.28*side,p.y-.096)
    a.x+=.14*shake
    a.y+=.413*side*shake
    a.y+=.046*sin(s.t*8.93+i)
    a.roll+=shake
    a.flap=.152+.105*cos(11.112*s.t+i)
    a.gape=.27+.491*Math.max(0,sin(11.671*s.t+2.698*i))
    a.nod-=.166
    a.scale=.922
    if(ch==='g'){
      a.x-=1.369*fall
      a.z+=1.214*fall
      a.y=mix(a.y,floor,fall)+.413*arc(fall)
      a.roll-=.463*sin(pi*fall)
      a.flap+=arc(fall)
      a.gape+=.174*arc(fall)
      a.sad=fall
    }
  }
}
function cradle(s,b,a,catchIt,heal,fast=false){
  const {t}=s
  const q=V(b.x+(fast?.401:-.388),b.y+mix(.118,.901,catchIt),b.z+.371)
  b.yaw+=(fast?.171:-.247)*catchIt
  const wrap=arc(heal)
  b.down+=.41*arc(catchIt)
  b.lean+=.469*arc(catchIt)+.188*wrap
  b.nod+=.371*catchIt
  a.scale=1.132
  a.x=mix(a.x,q.x,catchIt);a.y=mix(a.y,q.y,catchIt)
  a.z=mix(a.z,q.z,catchIt)
  a.yaw=fast?.782:-.548
  a.tilt+=.071*wrap
  a.sad=1-heal;a.joy=heal
  const turn=(fast?8:4)*pi*heal
  a.band=ease(heal,.086,.889)
  const support=fast?1:-1
  grasp(b,support,V(a.x,a.y+.037,a.z),catchIt)
  const reach=q.clone().add(V(.083*sin(turn),.041+.078*cos(turn),.074))
  grasp(b,-support,reach,catchIt)
  s.after(()=>{
    const p=wrist(b,support)
    a.obj.root.position.lerp(p.add(V(0,.019,0)),catchIt)
    const foot=a.obj.legs[1].foot.getWorldPosition(V())
    const end=wrist(b,-support)
    if(wrap>.001){
      const tip=foot.clone().add(V(.053*cos(turn),.026*sin(turn),.047*sin(turn)))
      cord(s,'bandage',end,tip,.071,ivory)
      const strip=s.use('roll of linen',g=>disk(g,0,0,0,.066,.081,ivory))
      inFrame(strip,...end.toArray(),wrap)
    }
  })
}
function fallingBaby(s){
  const {over,t,beat}=s
  if(t<s.at(5)){
    const x=s.sight(.618,.199,-.412)
    const b=s.actor('b',-3.681,.56,1.168)
    const f=s.actor('f',-1.396,-.321,.604)
    go(b,.346,.696,over(1,-.061,.876),.781)
    const a=s.actor('e',5.661,.149,-1.381,2.171)
    const feed=over(2,.061,.826)
    a.x-=3.19*feed
    a.y=mix(a.y,x.y+.142,feed)+.328*arc(feed)
    a.fly=1
    a.scale=1.071
    for(const o of [b,f]){
      lookUp(o,over(1,.289,.959))
      o.focus+=.219*beat(3)
    }
    const fall=over(4,.227,.873)
    const row=sightNest(s,x)
    nest(s,row,.039*sin(12.991*t)*beat(3),fall*fall)
    startle(b,beat(4,.176,.899))
    b.nod+=.427*fall
    point(f,1,beat(4),.263)
    return
  }
  fruitTree(s)
  const a=s.actor('g',-.458,.549,.657)
  const b=s.actor('b',3.419,.592,-1.333)
  const f=s.actor('f',-2.189,-.012,.521)
  go(b,.329,.311,over(5,-.066,.929),-.741)
  b.sad=beat(6)
  a.tilt+=.313*beat(5)
  a.flap=beat(5)*(.353+.236*sin(8.793*t))
  const catchIt=over(6,.123,.636)
  const heal=over(7,.016,.757)
  cradle(s,b,a,catchIt,heal)
  b.joy=f.joy=beat(7,.691,.951)
  f.sad=beat(6)
  hug(f,beat(6))
  wave(f,1,over(7,.441,.934))
  a.flap+=.756*beat(7,.763,.982)
}
function sightNest(s,p){
  p.y-=.126
  return p
}


function autumn(s){
  const {over,t,beat}=s
  hanok(s,'old',V(-2.121,floor,-1.029),.792,false)
  const b=s.actor('b',-.529,.852,-.287)
  const depart=over(3,.029,1.166)
  for(const [i,ch] of Array.from('eqrst').entries()){
    const u=over(1,.044*i,.836+.039*i)
    const v=over(2,-.074+.016*i,.943+.014*i)
    const out=ease(depart,.081*i,.793+.042*i)
    const phase=pi*(.023+2*v)
    const x=-1.338-(1-u)*7.662+1.887*sin(phase)+out*10.44+(2-i)*.986
    const y=2.157+u*.908+.486*cos(phase)+.304*(i%2)+.103*sin(t*5.321-i)+out*.713
    const z=-.463+.979*cos(phase)
    const yaw=1.323+2*pi*v
    const o=s.actor(ch,x,z,mix(yaw,1.181+2*pi,out),y)
    o.fly=1
    o.flap=.72+.261*cos(12.398*t+i)
    o.scale=.884-.066*cos(phase)
    o.roll=.178*sin(phase)
  }
  lookUp(b,1)
  b.yaw=-.453+1.414*depart
  b.focus=.426*sin(2*pi*over(2))
  wave(b,1,over(3,.016,.899))
  b.joy=beat(3)
}
function seed(g){
  const body=soft([[0,.023],[-.112,.193],[-.129,.244],[-.033,.364],[.073,.287],[.137,.213],[.094,.092]],1)
  patch(g,0,0,0,body,'#eda324',(o,a,r,l)=>{
    l('#a45e1c',.019,[0,.038],[-.038,.187],[-.033,.341])
    l('#ffe78b',.019,[.012,.036],[.056,.159],[-.028,.346])
  })
  patch(g,0,.336,.021,leaf(.132,.197),fern).rotation.z=-1.214
}
function spade(s,o,u,spill){
  const spout=s.use('clay pot',g=>{
    stoneware(g,'#93522e',.507,.247,false)
    trim(g,-.217,.336,.044,.109,.368,'#995838',.878)
  })
  arm(o,-1,.355,.831,.43,u)
  arm(o,1,.127,.874,.385,u)
  s.after(()=>{
    const p=between(o)
    inFrame(spout,p.x,p.y-.156,p.z+.125,u,.907*spill)
    const q=spout.localToWorld(V(-.35,.46,.043))
    if(spill>.014){
      const a=V(-.179,.124,1.08)
      cord(s,'water',q,a,.047*spill,'#a1dafb')
      const water=s.use('trickle',g=>{
        for(let i=0;i<13;i++)disk(g,0,0,0,.028,.051,i%2?'#e1fcfa':'#7cbacf')
      })
      for(const [i,m] of water.children.entries()){
        const v=(i*.233+s.now*1.842)%1
        m.position.copy(q).lerp(a,v)
        m.position.x-=.078*arc(v)
        m.position.z+=.06*sin(i*3.237)*v
        m.scale.setScalar(spill)
      }
      ring(s,'soil',a,(s.now*2.043)%1,.309,sky)
    }
  })
}
function sowing(s){
  flowers(s)
  const {over,beat,t}=s
  const b=s.actor('b',1.693,.349,-.766)
  b.joy=beat(1)
  b.tilt=.193*cos(t*2.313)*beat(1)
  const enter=over(2,-.163,.567)
  const away=over(3,.549,1.163)
  const a=s.actor('r',-6.38+6.393*enter+6.75*away,-.133,1.117,2.687+.241*sin(5.56*t)+1.282*away)
  a.fly=1
  a.roll=.232*sin(3.768*t)
  a.scale=1.58
  const watch=beat(2)+beat(3,.02,.341)
  lookUp(b,watch)
  const catchIt=over(2,.481,.981)
  const drop=over(3,-.1,.467)
  const crouch=over(4,.254,.617)-over(4,.663,.944)
  const plant=over(4,.335,.656)
  const reach=catchIt-over(4,.393,.788)
  const soil=V(-.215,.161,1.031)
  arm(b,-1,.567,1.189,.314,reach,'open')
  arm(b,1,.271,1.109,.429,reach,'open')
  go(b,.377,.547,over(4,-.123,.391),-.61)
  b.nod+=.49*drop-.29*away
  b.lean+=.694*crouch
  b.down+=.417*crouch
  grasp(b,-1,soil,crouch)
  const dirt=s.use('soil',g=>{
    for(let i=0;i<8;i++)disk(g,.157*cos(i*1.85),.047+.034*sin(i*3.946),.183*sin(i*1.775),.162,.087,i%2?'#9f653f':'#b97838').rotation.x=-.697
  })
  inFrame(dirt,soil.x,floor,soil.z,.87+plant*.437)
  s.after(()=>{
    const source=a.obj.tip.getWorldPosition(V()).add(V(0,-.341,.018))
    const q=wrist(b,-1)
    const p=source.lerp(q,drop*drop)
    p.y+=.142*arc(ease(drop,.687,1))
    p.lerp(soil,plant)
    const m=s.use('seed',seed)
    inFrame(m,...p.toArray(),1-ease(plant,.832,.996),.186*sin(t*8.715)*(1-drop)+.388*arc(plant))
    halo(s,'seed lands',q,ease(drop,.682,1),gold,8,.253)
  })
  const pour=beat(5,.129,.514)
  const dip=beat(5,.688,.88)
  spade(s,b,beat(5,.017,.621),pour)
  b.lean+=.31*pour+.747*dip
  b.down+=.369*dip
  b.nod+=.274*beat(5)
  grasp(b,-1,soil.clone().add(V(.038,.087+.081*sin(t*11.816),-.051)),dip)
  sprinkle(s,'seed dust',...soil.toArray(),over(5,.76,.977),brown,6,.126,.291)
}
function calabash(g,H){
  const cut=soft([[0,.719],[-.183,.694],[-.107,.306],[-.152,.194],[-.476,-.046],[-.543,-.341],[-.409,-.597],[-.137,-.714],[0,-.718]],2)
  const halves=[]
  for(const d of sides){
    const side=group(g)
    const part=group(side)
    part.scale.x=-d
    patch(part,0,0,0,cut,'#dfc266')
    patch(part,0,0,.037,cut,rind).scale.set(.972,.998,1)
    const inner=group(part)
    patch(inner,0,0,.061,cut,'#fff4cc').scale.set(.87,.941,1)
    patch(inner,0,-.046,.076,cut,'#e8bc74').scale.set(.51,.678,1)
    for(let j=0;j<4;j++)disk(inner,-.108-.052*cos(j),-.321+.137*j,.097,.037,.079,ivory).rotation.z=-.618
    const r=group(part)
    for(let i=1;i<cut.length;i++){
      const [x,y]=cut[i-1],[a,b]=cut[i]
      const rim=trim(r,(x+a)/2,(y+b)/2,.049,.028,Math.hypot(x-a,y-b)+.017,'#cba850',Math.atan2(x-a,b-y))
    }
    for(let i=0;i<5;i++)disk(part,-.328-.085*sin(3.113*i),-.277+.089*i,.042,.019,.049,'#c9c370').rotation.z=-.519
    if(d===1){
      trim(part,0,.769,.008,.091,.228,wood,.324)
      patch(part,0,.741,.026,leaf(.291,.418),vine).rotation.z=1.113
    }
    halves.push({side,inner,d})
  }
  const fold=folds(H)
  const back=fold(g,0,0,-.073,'#f3e5a6',[[-.703,.111,.092],[-.597,.373,.242],[-.256,.493,.297],[-.092,.449,.281],[.32,.131,.081],[.648,.126,.079]])
  return {halves,back}
}
function leafCard(g,col){
  patch(g,0,0,0,soft([[0,0],[-.216,-.074],[-.229,.092],[-.39,.133],[-.276,.219],[-.284,.354],[-.078,.284],[-.011,.421],[.113,.304],[.248,.349],[.241,.239],[.381,.169],[.187,.087],[.123,-.037]],1),col,(o,a,r,l)=>{
    for(let j=-1;j<2;j++)l('#c0c554',.014,[0,0],[.183*j,.251])
  })
}
function plant(s,u,bad){
  const g=s.use('vine '+bad,g=>{
    const n=32
    const all=[]
    for(let i=0;i<n;i++){
      const side=group(g)
      trim(side,0,.139,0,.064,.313,'#688230')
      const leaf=group(side,0,.149,.034)
      if(i%2===0)leafCard(leaf,i%4?vine:lime)
      all.push({side,leaf})
    }
    return {all}
  })
  const path=v=>v<.39?V(-2.052+.154*sin(v*33),floor+v*7.623,-.863):V(-2.052+7.237*(v-.39),2.991+.139*cos(23*v),-.866)
  for(const [i,{side,leaf}] of g.userData.parts.all.entries()){
    const a=path(i/32),b=path((i+1)/32)
    const scale=clamp(u*35-i)
    inFrame(side,...a.toArray(),scale,Math.atan2(a.x-b.x,b.y-a.y))
    side.scale.y*=a.distanceTo(b)/.268
    leaf.rotation.z=(i%4?-1:1)*1.236+.132*sin(3.549*s.t+i)
    leaf.scale.setScalar(1.198*ease(u*35,i,i+2))
  }
}
function openGourd(s,i,show,lower,cut,pop){
  const g=s.use('gourd '+i,g=>calabash(g,s.H))
  const x=[-1.519,.02,1.641][i]
  const p=V(mix(x,.176,lower),mix(2.151,.876,lower),mix(-.623,.774,lower))
  const stem=V(x,2.981,-.858)
  const tie=cord(s,'stem '+i,stem,V(x,2.73,-.632),.067,vine)
  tie.scale.x=show*(1-lower)
  tie.visible=tie.scale.x>.015
  const k=(.843+.281*lower)*(1-.703*pop)
  inFrame(g,p.x,p.y+.218*arc(lower),p.z,k*show,.062*sin(3.761*s.t+i)*(1-lower)+.064*sin(18.638*s.t)*arc(cut))
  g.userData.parts.back.scale.x=1-ease(pop,0,.236)
  g.userData.parts.back.visible=pop<.234
  for(const {side,inner,d} of g.userData.parts.halves){
    side.rotation.z=-d*1.391*pop
    side.position.x=d*.639*pop
    side.position.y=pop*(-1.471+.153*i)
    inner.scale.setScalar(ease(pop,0,.224))
    inner.visible=pop>.004
  }
  halo(s,'bloom '+i,p,show,gold,11,.63)
  return p
}
function split(s,left,right,u,weight,rough=false){
  const cycle=pi*u*(rough?9:6)
  const offset=.193*sin(cycle)
  const p=V(.177+offset,.917-.294*u+.052*cos(cycle),.996)
  left.lean+=weight*(.324+.087*sin(cycle))
  left.nod+=.222*weight
  right.lean+=weight*(.247-.124*sin(cycle))
  right.nod+=.311*weight
  const tool=s.use('gourd saw',g=>{
    patch(g,0,.011,0,[[-.713,.082],[.713,.082],[.673,-.057],[-.676,-.056]],'#97969a')
    for(let j=-8;j<=8;j++)patch(g,.079*j,-.049,.024,[[0,0],[.079,0],[.042,-.059]],'#83848e')
    for(const d of sides)trim(g,d*.644,.111,0,.081,.373,wood,-.08*d)
  })
  inFrame(tool,...p.toArray(),weight,.067*sin(cycle))
  if(weight>.001){
    // Each hand rides its own tilted handle. Nolbu pumps his free arm
    // with the stroke instead of crossing the sleeve through his chest.
    for(const d of sides){
      const grip=tool.localToWorld(V(d*.637,.206,0))
      grasp(d<0?left:right,-d,grip,weight)
    }
    if(rough)arm(left,-1,.462,.695+.096*cos(cycle),.312,weight,'hold')
    sprinkle(s,'chips',p.x,p.y,p.z+.121,(u*4)%1,wheat,6,.15,.314,.226)
  }
}


function spill(s,key,n,u,mode='rice'){
  if(u<=.001)return
  const g=s.use('spill '+key,g=>{
    for(let i=0;i<n;i++){
      const piece=group(g)
      if(mode==='money'){
        if(i%4===0)block(piece,0,-.047,0,.183,.112,.139,'#a9afb7')
        else if(i%7===0)gem(piece,0,0,0,.171,i%2?red:navy)
        else coin(piece,0,0,0,.657)
      }else{
        const dirty=mode==='mud'
        disk(piece,0,0,0,dirty?.109:.061,dirty?.186:.031,dirty?i%2?mud:'#996036':i%3?rice:'#f1dfb5')
      }
    }
  })
  for(const [i,m] of g.children.entries()){
    const t=clamp(u*1.717-(i/n)*.712)
    const a=i*2.397,r=Math.sqrt((i+.5)/n)
    const end=mode==='mud'?-1.14+.968*cos(a):mode==='money'?1.761+1.259*r*cos(a):-1.787+1.19*r*cos(a)
    const x=mix(.183,end,t)
    const y=mix(.877,.164+(mode==='mud'?0:.447*(1-r)),t)+(mode==='mud'?1.343:.641+.746*(i%3)*.5)*arc(t)
    const z=mix(.819,1.228+.496*r*sin(a),t)
    const k=ease(t,0,.071)*(mode==='mud'?1-ease(t,.743,1):1)
    inFrame(m,x,y,z,k,a+t*4)
  }
}
function magic(s,b,f){
  const {t,over,beat}=s
  const fly=over(7,.172,.72)
  const build=over(7,.397,.928)
  const center=V(.173,.957,.758)
  for(const [i,ch] of Array.from('lmn').entries()){
    const u=ease(fly,.13*i,1)
    const side=i-1
    const o=s.actor(ch,.186+side*2.199*u,-.373*u+.72,.766*-side,.944+1.817*arc(u)+1.641*u+.094*cos(4.716*t+i))
    o.scale=ease(u,0,.319)
    o.fly=1
    o.roll=.149*cos(6.143*t+i)
    o.joy=1
    const beam=beat(7,.47,.819)
    both(o,.51,.847,.361,beam,'open')
    const p=V(o.x,o.y,o.z)
    sprinkle(s,'fairy '+ch,...p.toArray(),build,brass,9,.14,.366,1.182)
  }
  halo(s,'house up',center,build,ivory,14,1.53)
  const retreat=ease(fly,.057,.611)
  go(b,-2.644,.931,retreat,.648)
  go(f,2.786,.916,retreat,-.731)
  hanok(s,'gift',V(.126,floor,-.614),1.191,true,build,0,-.195)
  for(const o of [b,f]){
    lookUp(o,arc(fly))
    o.joy=Math.max(o.joy,build)
    both(o,.639,1.362,.337,build,'open')
  }
}
const brass='#f9c140'
function openThree(s,b,f,bad=false){
  const {over,t,beat}=s
  plant(s,bad?over(2,.016,.487):over(1,.106,1.09),bad)
  const swings=bad?[over(3,.314,.964),over(5,-.097,.143),over(6,.254,.94)]:[over(3,.129,.918),over(6,.009,.311),over(7,-.094,.207)]
  const opened=bad?[over(4,-.044,.17),over(5,.12,.286),over(7,-.051,.206)]:[over(4,-.077,.226),over(6,.212,.467),over(7,.101,.346)]
  const lowers=bad?[over(3,.003,.258),over(4,.694,.978),over(6,-.034,.189)]:[over(3,-.108,.263),over(5,.724,1.061),over(6,.749,1.024)]
  let stroke=0,weight=0
  for(let i=0;i<3;i++){
    const show=over(2,.278+i*.214,.521+i*.222)
    openGourd(s,i,show,lowers[i],swings[i],opened[i])
    if(lowers[i]>0&&opened[i]<1){
      stroke=swings[i]
      weight=ease(lowers[i],.443,.976)*(1-ease(opened[i],0,.337))
    }
  }
  split(s,b,f,stroke,weight,bad)
}
function gifts(s){
  const {over,beat,t}=s
  fruitTree(s)
  const b=s.actor('b',-.911,.508,1.061)
  const f=s.actor('f',1.258,.566,-1.042)
  const watch=beat(1)+beat(2)
  for(const o of [b,f]){
    lookUp(o,watch)
    o.tilt-=.126*sin(2.357*t)*watch
    o.joy=beat(2,.47,.891)+beat(5)+beat(6,.635,.977)
    startle(o,beat(4,.12,.449)+beat(6,.361,.677))
  }
  openThree(s,b,f)
  const first=over(4,.046,.643)
  spill(s,'rice',81,first)
  const second=over(6,.284,.914)
  spill(s,'gold',41,second,'money')
  const cheer=beat(4,.517,.963)+beat(5,.461,.821)+beat(7,.742,.987)
  children(s,-3.799,.526,over(4,.314,.604),cheer)
  const bring=over(5,.146,.694)
  for(let j=0;j<3;j++){
    const u=ease(bring,j*.173,.582+j*.156)
    const p=V(-2.774+.613*j,floor,.551+.247*(j%2))
    p.y+=.171*arc(u)
    grainSack(s,'load '+j,p,.896*u)
  }
  both(b,.599,1.375,.301,beat(5,.418,.843),'open')
  hug(f,beat(5,.147,.842))
  magic(s,b,f)
}
function greedy(s){
  const {over,t,beat}=s
  onggi(s,-3.916,.512,1.397)
  const c=s.actor('c',-1.698,.211,.521)
  const d=s.actor('d',1.724,.287,-.601)
  const jealous=beat(2,.068,.614)
  bend(c,jealous)
  both(c,.122,.777,.284,jealous)
  c.angry=beat(2)
  proud(c,beat(2,.664,.941))
  d.joy=beat(3,.443,.869)
  point(d,-1,beat(3,.316,.942),.374)
  const on=over(4,-.213,.189)
  const draw=over(4,.621,.994)
  go(c,-.468,.467,on,.793)
  const p=V(.642,2.21,.086)
  lookUp(c,beat(3))
  const shake=.244*beat(4,.205,.631)*sin(21.947*t)
  nest(s,p,shake,draw)
  const off=over(5,.547,.971)
  const bind=over(5,.091,.508)
  const chick=s.cast.g
  const reach=beat(4,.148,.636)
  c.lean+=.427*reach
  c.y+=.117*reach
  c.nod-=.451*reach
  grasp(c,1,V(.217,1.798-.313*shake,.463),reach)
  arm(c,-1,.464,1.19,.301,reach,'open')
  c.roll+=shake*.338
  c.down+=.082*beat(4)*sin(21.942*t)
  if(t>=s.at(5)-.373){
    const up=over(5,-.049,.115)
    const pick=up-ease(off,0,.584)
    c.angry+=beat(5,.374,.726)
    cradle(s,c,chick,pick,bind,true)
    if(off>0)s.after(()=>{
      const p=chick.obj.root.position
      p.lerp(V(.269+5.594*off,1.011+2.587*off+.591*arc(off),.873-.566*off),ease(off,0,.337))
    })
    chick.fly=off
    chick.band=bind*(1-off)
    chick.flap+=off
    d.surprise=beat(5,.606,.831)
    lookUp(d,off)
    point(c,1,beat(5,.641,.827),.26)
    lookUp(c,off)
  }
}
function soiled(s,c,u){
  if(u<=.001)return
  s.after(()=>{
    const g=s.use('muddy clothing',g=>{
      const patches=[]
      for(let i=0;i<21;i++){
        const part=group(g)
        disk(part,0,0,0,.052+.014*(i%3),.047+.069*(i%2),i%2?mud:'#9a5939')
        patches.push(part)
      }
      return {patches}
    })
    const body=c.obj.rig.body
    for(const [i,m] of g.userData.parts.patches.entries()){
      const w=ease(u,.024*(i%6),.264+.038*i)
      const q=i<6?head(c,(i%2?1:-1)*(.219+.089*sin(2.36*i)),i<2?.184:-.109-.049*cos(i),.249):body.localToWorld(V(.244*cos(i*2.29),.588+.45*(i%7)/6,.247))
      inFrame(m,...q.toArray(),w,-.196*cos(i))
    }
  })
}
function trouble(s){
  const {t,beat,over}=s
  const c=s.actor('c',-.897,.461,.687)
  const d=s.actor('d',1.241,.547,-.884)
  const scoop=over(1,-.093,.6)
  bend(c,arc(scoop))
  arm(c,1,.337,.557,.456,arc(scoop))
  const p=V(-.118,.145,.711)
  s.after(()=>{
    const q=wrist(c,1).lerp(p,scoop)
    inFrame(s.use('greedy seed',seed),...q.toArray(),1-ease(scoop,.73,1),.361*scoop)
  })
  const joy=beat(2,.261,.943)+beat(3,.116,.659)
  for(const o of [c,d]){
    o.joy=joy
    lookUp(o,beat(2))
    o.tilt+=.174*joy
  }
  openThree(s,c,d,true)
  const mess=over(4,-.062,.628)
  const shock=beat(4,.136,.676)
  const slip=over(4,.094,.461)-over(4,.738,1.031)
  startle(c,shock)
  c.x-=.892*slip
  c.roll+=.361*slip
  c.seat=slip
  c.down+=.372*slip
  const dirty=over(4,.106,.338)
  soiled(s,c,dirty)
  c.noHat=slip>.21
  s.after(()=>{
    if(!c.noHat)return
    const hat=s.use('falling gat',g=>{
      const copy=c.obj.head.userData.hat.clone()
      copy.visible=true;copy.position.set(0,0,0)
      g.add(copy)
    })
    const q=head(c,0,.354,0)
    inFrame(hat,q.x-.924*slip,q.y+1.113*arc(slip)-1.113*slip,q.z+.267,1,2.854*slip)
  })
  spill(s,'mud',44,mess,'mud')
  const puddle=s.use('puddle',g=>{
    for(let j=0;j<7;j++)disk(g,.868*cos(2.416*j),0,.344*sin(2.312*j),.558,.416,j%2?mud:'#9d673f').rotation.x=-pi/2
  })
  inFrame(puddle,-1.51,.106,.896,dirty)
  startle(d,beat(4,.159,.842))
  const surprise=over(5,.128,.41)-over(5,.817,1.02)
  for(const [i,ch] of Array.from('aop').entries()){
    const a=s.actor(ch,.187,.389,i===0?-.251:-.648)
    a.y+=.946*arc(surprise)
    a.x+=(i===1?-1.171:i===2?1.397:0)*surprise
    a.z+=i?-.427:.151
    a.scale=surprise
    a.tilt+=.159*sin(11.441*t+i)
    a.joy=beat(5,.421,.847)
    const jig=beat(5,.376,.817)
    const side=i===1?-1:1
    const twist=.454*sin(13.183*t+i)*jig
    if(i)arm(a,-side,.526,1.274,.364,surprise,'open')
    arm(a,side,.578,1.129+.243*twist,.261,surprise,'hold')
    s.after(()=>{
      const p=wrist(a,side)
      const toy=s.use('knotted wood '+i,g=>{
        trim(g,0,.02,0,.096,.467,wood)
        const top=group(g,0,.225,0)
        patch(top,0,0,0,soft([[-.104,-.148],[-.16,.251],[-.123,.415],[.109,.456],[.174,.293],[.12,-.14]],1),'#744628')
        for(let j=0;j<6;j++)disk(top,(j%2?1:-1)*.114,-.061+j*.084,.017,.046,.046,'#bf8a48')
      })
      inFrame(toy,...p.toArray(),surprise*a.size,side*(-.481+twist))
    })
    if(!i){
      point(a,-1,beat(5,.392,.721))
      jump(a,over(5,.493,.754),.313)
    }
  }
  c.x-=surprise*1.623
  d.x+=surprise*1.684
  c.shut=shock
  c.sad=beat(5,.263,.942)
  startle(c,surprise)
  c.roll+=.087*sin(24.48*t)*beat(6,.023,.792)
  d.roll-=.042*sin(19.742*t)*beat(6,.103,.531)
  const fall=over(7,-.039,.356)
  if(s.plate==='hb_bg_nolyard_ruin'&&fall<.99){
    const cut=(name,pts,x,y,d,delay)=>{
      const t=ease(fall,delay,.989)
      const piece=foreground(s,name,pts.map(([x,y])=>[x/928,y/522]),-1.578,'hb_bg_nolyard_v2')
      const hinge=s.sight(x/928,y/522,-1.578)
      piece.children[0].position.copy(hinge).negate()
      piece.position.copy(hinge)
      piece.rotation.set(-.973*t,.133*d*t,d*.77*t)
      piece.position.y-=t*.473
      piece.scale.y=1-ease(t,.411,.993)
      piece.visible=t<.978
    }
    cut('left door',[[389,214],[484,214],[484,357],[389,357]],389,357,1,.047)
    cut('right door',[[484,214],[581,214],[581,357],[484,357]],581,357,-1,.089)
    cut('tiles',[[255,201],[349,157],[356,117],[481,129],[601,116],[612,156],[718,188],[686,230],[339,236]],493,357,1,.129)
  }
  for(let i=0;i<6;i++){
    const u=over(7,-.038+.016*i,.496+.047*i)
    const g=s.use('dust '+i,g=>cloud(g,i%2?'#d6bc8e':'#e8d6b7'))
    inFrame(g,-2.053+.778*i,floor+.124+arc(u),-.349,arc(u),.19*i)
  }
  const off=over(7,.01,.628)
  go(c,-3.877,1.263,off,-.967)
  go(d,3.912,1.124,off,.698)
  c.surprise=d.surprise=beat(7)
  jump(c,over(7,.008,.424),.474)
  jump(d,over(7,.075,.561),.332)
  c.yaw+=1.78*over(7,.58,.96)
  d.yaw-=1.76*over(7,.527,.979)
}


function reconciliation(s){
  const {over,t,beat}=s
  flowers(s)
  const c=s.actor('c',5.631,.612,-1.267)
  const b=s.actor('b',-1.761,.644,.721)
  const f=s.actor('f',-2.813,-.161,.614)
  go(c,1.188,.362,over(1,-.088,.918),-.666)
  c.lean+=.149*beat(1)
  c.sad=clamp(beat(1)+beat(2)+beat(3)+beat(4))
  soiled(s,c,1)
  b.surprise=beat(1,.516,.847)
  f.nod+=.116*beat(2)
  arm(c,1,.427,1.447+.091*sin(11.771*t),.171,beat(2,.071,.527))
  c.nod+=.424*beat(2,.497,.887)
  c.tilt+=.15*beat(2,.083,.433)
  const bow=over(3,.031,.359)-over(3,.686,1.018)
  bend(c,bow,1.558)
  both(c,.091,.749,.209,bow)
  c.shut=bow
  const close=over(4,-.037,.369)
  go(b,.244,.506,close,.714)
  b.joy=beat(4)
  b.nod+=.144*sin(6.671*t)*beat(4)
  grasp(b,1,V(.908,1.199,.442),beat(4,.336,.861))
  f.joy=beat(4)
  const send=over(5,-.116,.967)
  for(let i=0;i<3;i++){
    const u=ease(send,.217*i,.564+.2*i)
    const p=V(-1.969+.511*i,floor,1.123).lerp(V(1.47+.665*i,floor,.928),u)
    p.y+=.77*arc(u)
    const toss=arc(u)
    if(toss>.014){
      for(const o of [b,f,c]){
        const dir=o===c?-1:1
        const w=toss*clamp(1.098-Math.abs(p.x-o.x)*.51)
        bend(o,w)
        grasp(o,dir,p.clone().add(V(-.181*dir,.419,.053)),w)
      }
    }
    grainSack(s,'three gifts '+i,p,.822)
  }
  const tears=beat(6,.053,.911)
  c.cry=tears
  c.tilt+=.197*tears
  c.nod+=.239*tears
  arm(c,-1,.151+.106*cos(10.43*t),1.423,.351,tears)
  f.nod+=.152*tears
}
function dinner(s){
  const {t,over,beat}=s
  flowers(s)
  mat(s,'family mat',V(0,.103,.524),1.682)
  const down=over(3,-.141,.141)
  const x=[-.518,.531,-1.936,1.886,-2.642,2.647]
  const z=[-.246,-.215,.656,.646,1.412,1.497]
  const cast=Array.from('bcfdjk').map((ch,i)=>{
    const side=i%2?1:-1
    const o=s.actor(ch,x[i],z[i],-side*(i<2?.53:.671))
    o.joy=clamp(beat(1)+beat(2))
    o.nod+=.109*sin(t*6.417+i)*beat(2)
    if(i>3)jump(o,over(1,.101*i,.411+.094*i),.297)
    else if(i>1)wave(o,-side,over(1,.025*i,.551+.09*i))
    sitDown(o,down)
    if(i<2||i===4)o.seat=down
    const scooping=over(3,.079+.019*i,.871+.019*i)
    const bite=sin(pi*2*scooping)**2
    const eat=down*(1-ease(scooping,.934,1))
    o.shut=bite
    o.nod+=.119*down+.123*eat*sin(scooping*4*pi)
    arm(o,-side,.163,.957+.341*bite,.354,eat)
    arm(o,side,.173,.811,.346,down)
    if(down>.001)s.after(()=>{
      const hand=wrist(o,side)
      const m=wrist(o,-side)
      const k=o.size
      riceBowl(s,'bowl '+ch,hand.clone().add(V(-.091*side,-.088,.098)),k*down,1-.489*scooping,i<2)
      const spoonful=s.use('spoon '+ch,g=>spoon(g))
      inFrame(spoonful,...m.toArray(),.626*k*down,side*(.93+.776*bite))
      const point=spoonful.localToWorld(V(0,.459,.011))
      const spoonRice=s.use('one bite '+ch,g=>disk(g,0,0,0,.062,.042,rice))
      inFrame(spoonRice,...point.toArray(),k*down*(1-bite))
    })
    return o
  })
  holdTogether(s,cast[0],cast[1],beat(2))
  const table=s.use('low table',g=>{
    for(const d of sides)for(const j of sides)block(g,1.134*d,0,.319*j,.124,.378,.126,'#682b1e')
    block(g,0,.329,0,2.821,.128,.852,'#a04d29')
    trim(g,0,.33,.446,2.831,.039,'#7d2e23')
  })
  inFrame(table,0,floor,.982,down)
  if(down>.001)for(let j=-2;j<=2;j++){
    riceBowl(s,'food '+j,V(.542*j,.539,1.066),down,j%2?.52:1,j===0)
  }
  dim(s,.069*down,'#95351c')
}
export default function play(s){
  const act=[null,brothers,paddle,fallingBaby,autumn,sowing,gifts,greedy,trouble,reconciliation,dinner][s.page]
  act(s)
}
play.width=i=>[0,11.541,9.381,10.734,11.026,9.746,11.231,10.147,11.281,10.229,10.242][i]

