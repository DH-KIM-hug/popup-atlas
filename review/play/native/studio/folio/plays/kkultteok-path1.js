import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'
import {foreground,recess} from '../stage.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales29'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales29'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales29'


const milk='#fffaf0',water='#74b9ee',cuff='#2667a4',rim='#8d9495',stone='#ccd2d1',sun='#ffcf34'
function cousins(s,x=[-2,-1,0],z=[0,.272,.632],face=[.47,.554,.361]){
  return Array.from('cda').map((ch,i)=>s.actor(ch,x[i],z[i],face[i]))
}
function pupper(s,x,z=.768,yaw=-1.09){
  return s.actor('e',x,z,yaw)
}
function listen(o,u,d=1){
  o.tilt+=u*d*.214
  arm(o,d,.387,1.412,.169,u,'open')
}
function clap(o,u,n=3){
  const chance=sin(pi*u)**.5
  const close=sin(pi*n*u)**2
  both(o,.422-.374*close,1.048+.166*close,.363,chance,'open')
  o.joy=Math.max(o.joy,chance)
  o.nod+=.114*close
}
function nose(s,o){
  return o.obj.nose.getWorldPosition(V())
}
function bark(s,o,u,n=2){
  const v=Math.min(.99999,u)*n%1
  o.bark=arc(u)*Math.max(0,sin(v*pi*1.271))
  o.prick=arc(u)
  o.haunch=arc(u)*.515
  o.wag=.742
  s.after(()=>{
    const p=nose(s,o)
    const d=Math.sign(o.yaw)||1
    const g=s.use('ruff!',g=>{
      for(let j=-1;j<=1;j++)trim(g,.071*j,.096,0,.034,.166,milk,-.541*j)
    })
    inFrame(g,p.x+.195*d,p.y+.067,p.z,.97*o.bark,-d*.99)
  })
}
function puffy(s,key,kind,p,k,turn=0,act=0){
  const shape=s.use('steam '+key+' '+kind,g=>{
    // Each shape has its own front outline. Two lighter return folds cast a
    // thin shadow at the bottom edge. Fins, ears and wheels have their own pins.
    const plate=(parent,pts,z=.018,c=milk)=>{
      for(let i=0;i<3;i++){
        const m=patch(parent,0,.009*i,z+i*.048,soft(pts,2),i===2?c:shade(c,.756+.089*i))
        m.scale.setScalar(1-i*.014)
      }
    }
    let tip
    if(kind==='rabbit'){
      plate(g,[[-.61,-.463],[-.663,-.333],[-.42,-.259],[-.44,-.078],[-.691,.033],[-.678,.267],[-.553,.409],[-.63,.677],[-.775,.877],[-.656,1.094],[-.448,.951],[-.361,.578],[-.293,.521],[-.27,.885],[-.069,1.156],[.12,.972],[.073,.749],[-.113,.397],[.067,.248],[.063,.156],[.317,.104],[.417,-.124],[.581,.065],[.756,-.086],[.691,-.319],[.521,-.427],[.271,-.426],[.011,-.537],[-.156,-.471]])
    }else if(kind==='car'){
      plate(g,[[-.827,-.228],[-.883,.058],[-.732,.256],[-.458,.189],[-.318,.478],[.003,.558],[.293,.525],[.46,.211],[.733,.228],[.892,.049],[.884,-.202],[.724,-.313],[-.674,-.311]])
      for(const d of sides)disk(g,d*.461,-.319,.116,.18,.186,milk)
    }else if(kind==='fish'){
      plate(g,[[-.964,-.117],[-.926,.151],[-.686,.323],[-.558,.261],[-.396,.498],[-.012,.512],[.116,.325],[.347,.292],[.493,.037],[.359,-.221],[.179,-.261],[.114,-.443],[-.199,-.481],[-.402,-.289],[-.616,-.364],[-.732,-.234]])
      tip=group(g,.331,0,0)
      plate(tip,[[0,0],[.311,.326],[.71,.414],[.683,.156],[.473,0],[.689,-.149],[.679,-.397],[.336,-.304]])
    }else if(kind==='whale'){
      plate(g,[[-.93,-.123],[-.825,.163],[-.627,.199],[-.562,.321],[-.264,.467],[-.011,.369],[.148,.18],[.182,-.057],[.439,-.139],[.516,.058],[.544,.191],[.662,.137],[.694,-.114],[.552,-.36],[.199,-.517],[-.142,-.511],[-.261,-.436],[-.519,-.462],[-.712,-.293]])
      tip=group(g,.577,-.123,0)
      plate(tip,[[0,0],[-.249,.169],[-.392,.41],[-.148,.397],[0,.301],[.217,.481],[.411,.442],[.324,.149]])
      for(let i=-1;i<2;i++)disk(g,-.275+.141*i,.61-.074*Math.abs(i),.021,.053,.117,milk).rotation.z=-.699*i
    }else if(kind==='puppy'){
      plate(g,[[-.772,.1],[-.679,.229],[-.599,.227],[-.536,.426],[-.393,.525],[-.167,.557],[.038,.491],[.148,.289],[.084,.146],[.262,.162],[.497,.047],[.673,-.227],[.584,-.323],[.811,-.539],[.648,-.719],[.441,-.657],[.228,-.433],[.077,-.456],[-.096,-.312],[-.359,-.544],[-.536,-.517],[-.539,-.311],[-.328,-.147],[-.59,-.112],[-.739,-.059]])
      disk(g,.021,.238,.155,.167,.232,'#f4eee1').rotation.z=.574
      tip=group(g,.478,-.052,-.025)
      plate(tip,[[0,-.129],[.164,-.011],[.382,.249],[.341,.493],[.083,.502],[.154,.277],[.053,.133],[-.127,.111]])
    }else plate(g,[[-.955,-.151],[-.947,.127],[-.744,.294],[-.461,.273],[-.348,.544],[-.126,.671],[.201,.617],[.372,.442],[.416,.199],[.674,.29],[.942,.079],[.994,-.16],[.858,-.344],[.461,-.433],[.218,-.345],[-.034,-.489],[-.34,-.438],[-.492,-.271],[-.731,-.366]])
    return {tip}
  })
  inFrame(shape,...p.toArray(),k,turn,.134*cos(2.587*s.t)+.081*act)
  if(shape.userData.parts.tip)shape.userData.parts.tip.rotation.set(.474*act,0,.381*act)
  shape.visible=k>.007
  return shape
}
function walking(s){
  const {t,over,beat,poster}=s
  const group=cousins(s,[-3.456,-2.168,-4.338],[.087,.319,.739],[1.171,1.204,.931])
  const [c,d,a]=group
  const dog=pupper(s,-.717,1.071,1.334)
  const hill=s.plate==='cf4_bg_02_hill'
  if(!hill){
    const from=s.sight(.267,.254,-1.163)
    for(let i=0;i<3;i++){
      const p=from.clone().add(V(3.729*i-3.394+4.711*s.fit(1,6),.482*(i%2)+.093*cos(t+i),-.013))
      puffy(s,'drift '+i,'small',p,[.441,.717,.562][i])
    }
    for(const [i,o] of group.entries()){
      const first=poster?.56:ease(t,s.at(1)+.17*i,s.until(3))
      go(o,o.x+3.509,o.z-.289,first,.511)
      o.joy=beat(3,.171*i,.92)
      lookUp(o,beat(2,.032*i,.819+.08*i)+beat(4))
      wave(o,i===2?-1:1,over(1,.08+.093*i,.797+.086*i))
      go(o,o.x+1.453,o.z+.149,over(6,-.236,.942),1.06)
      o.focus+=.174*beat(5)
    }
    point(c,1,beat(4),.302)
    listen(d,beat(4))
    go(dog,2.928,1.06,ease(t,s.at(1)-.284,s.until(3)),.985)
    dog.wag=.768
    dog.pant=.797
    dog.sniff=beat(5,.129,.889)
    go(dog,3.815,.877,over(6,-.163,.866),1.121)
    a.tilt+=.134*beat(5)
    flutter(s,'road',-3.251+.44*sin(2*t),1.371+.167*cos(3.77*t),.914,.477)
    return
  }
  const track=over(9,-.088,1.041)
  dog.x=.151;dog.z=.259;dog.yaw=.972
  dog.sniff=beat(7,.009,.797)
  dog.prick=over(8,.362,.657)-over(9,.204,.535)
  dog.wag=beat(8)+beat(9)
  go(dog,3.178,-1.651,track,1.109)
  dog.run=1
  dog.y+=1.267*track
  for(const [i,o] of group.entries()){
    const u=ease(t,s.span(10,.443+.223*i),s.span(12,.612+.201*i))
    o.x=[-2.077,-1.008,-3.172][i];o.z=[.132,.455,.727][i]
    o.yaw=1.067;o.look=1
    peek(o,beat(7,.084*i,.774+.089*i))
    o.surprise=beat(8,.53,.971)
    const step=ease(t,s.span(9,.213+.071*i),s.span(10,.084+.138*i))
    go(o,o.x+.829+.237*i,o.z-.119,step,.619)
    go(o,[2.496,1.556,.307][i],[-1.554,-1.142,-.622][i],u,.992)
    o.run=i===2?.028:.44
    o.y+=u*[1.037,.698,.253][i]
    o.lean+=.211*arc(u)
    if(i===2)o.tilt+=.126*arc(u)*sin(t*6.381)
    lookUp(o,beat(9))
  }
  wave(c,1,over(10,-.333,.88))
  point(d,1,beat(9,.211,.763),.159)
}
function chimney(s){
  const {t,beat,over}=s
  const family=cousins(s,[-3.943,-2.725,-1.626],[.472,.847,1.047])
  const [c,d,a]=family
  const dog=pupper(s,-.122,1.174,1.167)
  const start=s.sight(.646,.258,-1.47)
  const made=over(5,.464,.872)
  for(const [i,o] of [...family,dog].entries()){
    go(o,o.x+1.449,o.z,over(1,-.023*i,.786-.036*i),.464+.107*i)
    lookUp(o,over(2,.126*i,.653+.091*i))
    o.surprise=beat(4,.061*i,.678+.08*i)+beat(5,.769,.917)
    o.focus=-.44*over(5,.42,.99)
    if(i<3)o.tilt+=.112*cos(t*1.614+i)*beat(3)
  }
  point(c,1,beat(2,.176,.954),.253)
  both(a,.321,1.349,.164,beat(4,.112,.894),'open')
  point(d,1,beat(6),.367)
  jump(a,over(7,-.051,.627),.423)
  both(a,.571,1.249,.232,beat(7,.09,.671),'open')
  a.joy=beat(7)
  const final=s.sight(.399,.234,-.883)
  for(let i=0;i<6;i++){
    const u=ease(t,s.at(3)-.104+i*.924,s.until(5)-.348+.046*i)
    const q=start.clone().lerp(final,u)
    q.x+=.741*arc(u)*cos(1.118*i+u*4)
    q.y+=.313*arc(u)*sin(i*2.348+u*4)
    puffy(s,'mist '+i,'small',q,(.219+.083*(i%2))*ease(u,0,.093)*(1-made))
  }
  const py=over(8,-.124,1.021)
  const types=['ball','rabbit','fish','car']
  for(const [i,k] of types.entries()){
    const w=i?ease(py,(i-1)*.319,.117+(i-1)*.319):made
    const off=i===3?0:ease(py,.047+i*.319,.162+i*.319)
    const p=final.clone().add(V(-.568*py,.085*cos(3.117*t),.066))
    puffy(s,'cloud '+i,k,p,1.142*w*(1-off)*(1+.344*arc(w)),.118*cos(t*3.633),sin(10.48*t))
    if(i)halo(s,'ping '+k,p,w,milk,9,1.184)
  }
  halo(s,'poof',final,made,sun,14,1.296)
  bark(s,dog,over(9,.021,.945),2)
  clap(c,over(9,.224,.891))
}


export default function play(s){
  const acts=[null,walking,chimney,entrance,waterline,moulds,release,dark,cairn,greeting,rain,rainbow,moon]
  acts[s.page](s)
}
play.width=i=>[0,10.658,10.268,10.713,10.828,10.771,10.589,10.729,9.148,10.538,10.734,10.593,9.862][i]


// The door on the elevation has its own handles. Recess the printed
// threshold so there is no strip of the closed door left on the floor.
play.openings={cf4_bg_04_door:[.466,.854,.768]}
function doors(s,open){
  const p=s.sight(.662,.692,-1.471)
  p.y=floor
  const portal=s.use('blue factory doors',g=>{
    const a=[],radius=2.133,side=2.696
    const arch=[[0,.013],[radius,.013],[radius,side]]
    for(let i=1;i<=22;i++)arch.push([radius*cos(i*pi/44),side+1.347*sin(i*pi/44)])
    const doorway=arch.slice(1,-1).concat([...arch].slice(1).reverse().map(([x,y])=>[-x,y]))
    const room=group(g)
    patch(room,0,-.081,0,doorway,'#414855',(o,m,r,l)=>{
      r('#31303e',-2.15,0,4.3,.294)
      for(let i=0;i<5;i++)o('#717984',-1.69+i*.823,1.674,.664,.414+.147*(i%2))
      r('#484654',-2.15,.905,4.3,.411)
      l('#878987',.036,[0,4.115],[0,3.006])
    }).scale.set(1.019,1.021,1)
    block(room,0,.913,.127,4.269,.421,.312,'#38323b')
    for(let j=-4;j<=4;j++){
      const x=j*.468
      disk(room,x,1.119,.31,.179,.18,'#ad8a6b')
      disk(room,x,1.119,.341,.059,.059,'#534956')
      if(j%2===0)block(room,x,.013,.088,.121,.897,.109,'#756858')
    }
    // Carry the flagstones out to the uncut pavement. Bring the side
    // jambs forward to meet the pivots and cover the ends of the boards.
    for(let j=0;j<6;j++)block(g,0,-.111,.277-j*.572,4.247+.083*j,.142,.58,j%2?'#817963':'#928570')
    for(const d of sides){
      block(g,d*2.177,-.067,-.066,.211,2.816,.338,'#dbc69e')
      block(g,d*2.177,-.103,.036,.242,.417,.255,'#b5a588')
    }
    for(let j=-1;j<=1;j++)block(g,1.521*j,-.096,1.572,1.516,.103,1.602,'#d6cdbf')

    block(g,0,-.094,.706,4.393,.129,.303,'#b69874')
    const lamp=group(room,0,2.996,.069)
    disk(lamp,0,-.059,.038,.097,.137,'#ffdd83')
    patch(lamp,0,0,.061,[[-.208,-.079],[-.056,.121],[.094,.124],[.244,-.075]],'#a68a6b')
    for(const d of sides){
      const wing=group(g,radius*d,0,.154)
      const leaf=group(wing);leaf.scale.x=-d
      const pts=arch.map(([x,y])=>[radius-x,y])
      patch(leaf,0,0,-.067,pts,'#658696')
      patch(leaf,0,0,0,pts,'#adc9d4',(o,m,r,l)=>{
        for(let i=0;i<2;i++){
          const p=.081+1.961*i
          l('#c7dee4',.036,[p,.087],[p,2.604+i*.836])
        }
      })
      for(const j of [0,1]){
        disk(leaf,1.01,1.917,j?.061:-.091,.367,.368,ivory)
        disk(leaf,1.01,1.917,j?.091:-.121,.283,.279,'#363f46')
        disk(leaf,.903,2.049,j?.129:-.163,.057,.09,'#a7b6b9').rotation.z=-.56
      }
      for(const v of [.579,2.109])trim(leaf,.082,v,.081,.188,.371,'#7897a4')
      block(leaf,1.917,.74,.082,.108,.51,.191,'#f7e7c1')
      a.push(wing)
    }
    return {a,lamp,room}
  })
  inFrame(portal,...p.toArray(),1)
  const {a,lamp,room}=portal.userData.parts
  recess(s,portal,room,2.527)
  for(const [i,wing] of a.entries()){
    const d=sides[i]
    wing.rotation.y=d*((i?.286:.026)+(i?1.212:1.441)*ease(open,.053*i,.941+.059*i))
  }
  lamp.rotation.z=.228*sin(10*s.t)*s.beat(8)
  return p
}
function entrance(s){
  const {over,beat}=s
  const widen=over(6,.168,.909)
  const path=doors(s,widen)
  const family=cousins(s,[-4.672,-3.489,-2.428],[.461,.781,1.019])
  const dog=pupper(s,-.962,.58,1.389)
  for(const [i,o] of family.entries()){
    go(o,o.x+1.82,1.102-i*.226,over(1,-.146+.027*i,.728+.104*i),1.048)
    lookUp(o,beat(2,.083*i,.891))
    listen(o,beat(3,.043*i,.723+.073*i),i%2?-1:1)
    peek(o,beat(4,.127*i,.857))
    o.tilt+=.118*sin(s.t*2.914+i)*beat(5)
    o.surprise=beat(6,.061*i,.316+.196*i)
    // The left leaf opens towards the reader. Walk around its free edge
    // before turning through the arch, then listen from inside the room.
    const clear=over(6,.071*i,.465+.069*i)
    go(o,o.x-.311,1.494+.116*(2-i),clear,.821)
    const round=over(7,.109*(2-i)-.076,.696+.037*(2-i))
    const enter=ease(s.t,s.span(7,.437+.147*(2-i)),s.span(8,.921-.162*i))
    go(o,path.x-1.114+.958*i,1.563,round,2.354)
    go(o,path.x-1.143+.973*i,-1.989-.178*i,enter,2.683)
    o.y+=.035*ease(enter,.543,.728)
    o.lean+=.251*arc(enter)
    o.y+=.029*(.5+.5*sin(s.t*8.72))*arc(enter)
    arm(o,1,.181,1.154,.333,arc(enter))
    listen(o,beat(8,.287,.971),-1)
  }
  go(dog,path.x-1.104,-.223,over(1,-.228,.918),.829)
  const lean=over(4,.043,.77)-over(6,-.176,-.052)
  go(dog,path.x-.652,-.703,over(4,.092,.647),2.391)
  dog.feed=path.clone().add(V(.067,.526+.028*sin(s.t*12.11),.239))
  dog.sniff=.632*lean
  dog.focus=.174*lean
  dog.touch=lean
  dog.wag=beat(5,.041,.878)
  dog.prick=beat(6)
  dog.nod+=.171*lean
  // Pull the nose out of the gap, sidestep clear of both free corners,
  // then come back through the middle after the doors have swung past.
  const back=over(6,-.071,.166)
  go(dog,path.x-.658,.26,back,.736)
  if(back>0)dog.yaw=mix(2.391,.736,ease(back,0,.617))
  go(dog,path.x+.046,.597,over(6,.142,.461),2.921)
  const pass=over(7,-.267,.632)
  go(dog,path.x+.395,-2.524,pass,2.357)
  go(dog,path.x+1.701,-2.615,over(7,.468,.993),-.607)
  dog.y+=.035*ease(pass,.364,.578)
  dog.tilt+=.174*beat(8)
  for(let j=0;j<3;j++){
    const u=over(8,.043+.286*j,.337+.286*j)
    halo(s,'rumble '+j,path.clone().add(V(0,1.983,.187)),u,gold,10,.852)
  }
}


function belt(s,press,wheels){
  const depth=press?-.933:-.727
  const edge=press?.357:.462,n=press?9:12
  const p=s.sight(.5,press?.617:.556,depth)
  const half=s.sight(.5+edge,.552,depth).x
  const g=s.use('rolling belt '+press,g=>{
    block(g,0,-.224,0,2*half,.443,.419,'#65574b')
    const wheels=[]
    for(let j=0;j<n;j++){
      const m=group(g,(2*j/(n-1)-1)*(half-.22),0,.231)
      disk(m,0,0,0,.192,.192,press?'#efe2be':'#e8893a')
      disk(m,0,0,.049,.124,.124,stone)
      trim(m,0,0,.078,.154,.047,rim,.181+j*.627)
      wheels.push(m)
    }
    for(const d of sides){
      trim(g,0,.248*d,.249,half*2,.067,'#4a3f38')
      disk(g,half*d,0,.024,.231,.224,'#574842')
    }
    return {wheels}
  })
  inFrame(g,...p.toArray(),1)
  for(const wheel of g.userData.parts.wheels)wheel.rotation.z=-4.51*wheels
  return p.clone().add(V(0,.279,.134))
}
function drop(g){
  patch(g,0,0,0,soft([[-.152,-.064],[-.099,.076],[0,.268],[.084,.096],[.161,-.041],[.122,-.162],[.004,-.194],[-.108,-.154]],2),water,(o,a,r,l)=>{
    o('#eafcfc',-.054,.001,.023,.071,-.312)
    l('#388cd4',.018,[-.083,-.144],[.058,-.161],[.109,-.121])
  })
}
function waterline(s){
  const {t,over,beat,span}=s
  const box=belt(s,false,Math.min(t,s.at(6)))
  const family=cousins(s,[-4.186,-2.981,4.916],[.684,.13,.756],[.971,.934,-1.124])
  const [c,d,a]=family,dog=pupper(s,4.288,.531,-1.296)
  go(c,-2.289,.638,over(1,.061,.903),1.216)
  go(d,-1.116,.031,over(1,-.071,.816),.667)
  go(a,3.276,.654,over(1,.039,.731),-.721)
  go(dog,2.271,1.14,over(1,.011,.902),-1.209)
  const origin=s.sight(.203,.444,box.z)
  const meet=V(-.388,box.y+.166,.154)
  const air=over(6,.171,.803)
  const rise=over(8,-.199,.918)
  const plump=over(7,.039,.846)
  const aim=V(.83+1.133*rise,box.y+.707+1.491*rise,box.z+.338)
  const touch=pulse(t,span(4,.428),span(5,.059),.496)
  peek(d,beat(3))
  d.nod-=.147*touch
  d.yaw+=.432*touch
  d.x+=.211*touch
  d.z+=.033*touch
  for(let j=0;j<3;j++){
    const fall=ease(t,span(2,.024+.329*j),span(2,.272+.329*j))
    const roll=ease(t,span(3,-.156+.052*j),span(3,.746+.116*j))
    const drift=ease(t,span(5,.344+.071*j),span(7,.045+.139*j))
    const q=origin.clone()
    q.y=mix(origin.y,box.y+.161,fall*fall)+.103*arc(roll)
    q.lerp(meet.clone().add(V(.562*(2-j),.013,0)),roll)
    q.lerp(aim,drift)
    q.y+=.162*sin(pi*drift)
    const k=ease(fall,0,.119)*(1-ease(drift,.496,1))
    if(j===2){
      const near=q.clone().add(V(-.119,-.329,.063))
      grasp(d,1,near,touch)
      s.after(()=>{
        const p=q.clone().lerp(wrist(d,1).add(V(.133,.047,-.042)),touch)
        inFrame(s.use('cold!',drop),...p.toArray(),k,-15*roll)
        halo(s,'brr',p,over(5,.044,.418),milk,7,.386)
      })
    }else inFrame(s.use('drop '+j,drop),...q.toArray(),k,-(18-j)*roll)
  }
  startle(d,beat(5,.199,.436))
  d.surprise=beat(5,.046,.731)
  d.roll+=.081*sin(t*23.72)*beat(5,.171,.617)
  arm(d,1,.232,1.176,.237,beat(5,.494,.931))
  const blow=arc(air)
  c.lean+=.373*blow
  c.nod-=.146*blow
  c.surprise=blow*.911
  c.shut=blow
  both(c,.234,1.35,.321,blow,'open')
  if(blow>.002)s.after(()=>{
    const p=mouth(c),q=V(-1.521,2.57,-1.169)
    for(let j=0;j<3;j++){
      const w=clamp((air*1.6-j*.27)*1.038)
      const v=p.clone().lerp(q,w)
      v.x+=.12*sin(w*pi)
      const m=s.use('wind puff '+j,g=>{
        for(let i=-1;i<2;i++)trim(g,i*.094,0,0,.031,.253,milk,.197*i)
      })
      inFrame(m,...v.toArray(),arc(w),-.328)
    }
  })
  const horn=s.sight(.537,.352,box.z-.388)
  const bell=s.use('trumpet',g=>{
    const neck=group(g)
    neck.rotation.z=-pi/2
    const fold=folds(s.H)
    fold(neck,0,0,0,'#ebb339',[[0,.163],[.56,.226],[1.076,.357],[1.522,.641],[1.64,.802]])
    disk(g,1.646,0,.071,.143,.807,'#ac6224')
    disk(g,1.65,.024,.094,.073,.638,'#76402a')
  })
  inFrame(bell,horn.x-1.723,horn.y+.037,horn.z,1.125+.024*blow,.024*sin(t*23.743)*blow)
  for(let j=0;j<4;j++){
    const u=ease(t,span(6,.314+j*.151),span(7,.148+j*.087))
    puffy(s,'steam out '+j,'ball',horn.clone().lerp(aim,u),.266*arc(u))
  }
  const beatP=sin(pi*plump*3)**2
  const k=.081*air+.718*plump+.196*beatP
  puffy(s,'upward','ball',aim,k,.039*cos(t*4.191))
  halo(s,'up',aim,over(7,.647,.991),milk,12,1.16)
  for(const [i,o] of [...family,dog].entries()){
    o.focus+=.317*sin(t*1.146)*beat(2)
    lookUp(o,over(7,.36+.061*i,.88+.038*i))
    o.surprise+=beat(7,.714,.891)
    o.joy+=beat(9)
  }
  point(a,-1,beat(8,.217,.869),.418)
  clap(d,over(9))
  dog.prick=beat(2,.146,.936)
  dog.wag=beat(9)
}
function die(s,u,p){
  const top=s.sight(.5,.204,-1.437)
  const base=s.sight(.5,.484,-1.437)
  const y=(base.y-p.y+.017)*u
  const side=s.sight(.32,.28,-1.511).x
  const piston=s.use('piston',g=>{
    block(g,0,-1.052,0,-side*2.053,1.886,.072,'#bdc9cb')
    for(const i of sides){
      trim(g,(side+.691)*i,.011,.072,.061,2.077,rim)
      trim(g,(side+.637)*i,.011,.091,.051,2.064,milk)
    }
  })
  inFrame(piston,0,top.y-.331,-1.841,1)
  for(let j=0;j<6;j++){
    const m=s.use('bellows '+j,g=>trim(g,0,0,0,.956,.074,ink))
    inFrame(m,0,top.y+.146+j*.118-y*(1-j*.169),-1.304,1)
  }
  const piece=foreground(s,'cloud dies',[[.319,.18],[.682,.18],[.682,.479],[.319,.479]],-1.129)
  piece.position.y=-y
  const bar=V(-2.296,1.326,-.264)
  const lever=V(-2.717,1.174-u*.374,.089)
  cord(s,'straight lever',bar,lever,.13,'#977851')
  const knob=s.use('press lever',g=>{
    disk(g,0,0,.057,.169,.164,'#a22d23')
    disk(g,0,.027,.087,.152,.149,'#e85527')
    disk(g,-.049,.081,.123,.038,.023,'#ffca85')
  })
  inFrame(knob,...lever.toArray(),1)
  return lever
}
function moulds(s){
  const {over,t,beat}=s
  const family=cousins(s,[-4.914,-4.106,-2.634],[.224,.071,.848],[1.09,1.283,.712])
  const [c,d,a]=family,dog=pupper(s,4.143,.356,-1.182)
  go(c,-4.177,.472,over(1,-.055,.813),.876)
  go(d,-3.257,.179,over(1,.022,.795),1.113)
  go(a,-2.061,.796,over(1,.145,.931),.473)
  dog.wag=.386
  go(dog,3.244,.915,over(1,-.087,.907),-.916)
  const p=belt(s,true,t)
  const down=over(2,.283,.588)-over(2,.731,.967)
  const hand=die(s,down,p)
  d.lean+=.389*down
  d.yaw+=.318*down
  grasp(d,1,hand,beat(2,.081,.926))
  d.shut=down
  halo(s,'clunk',V(0,p.y+.144,p.z),over(2,.563,.893),sun,9,1.239)
  const dogGo=over(7,-.266,.561),off=over(8,.027,.206)
  go(dog,1.924,1.154,dogGo,-1.278)
  const sneeze=beat(8,.143,.198,.23)
  dog.nod-=.298*beat(7,.761,.971)
  dog.x+=.365*off
  dog.sneeze=sneeze
  dog.shut=sneeze
  if(s.site){
    const close=over(9,.536,.949)-over(11,.148,.738)
    const child=family[2]
    for(const [i,o] of family.slice(0,2).entries()){
      const d=i===0?1:-1
      o.x+=close*d*.183
      o.z+=close*.292
      o.lean+=close*.106
      grasp(o,d,V(child.x-d*.199,1.203,child.z+.11),close)
      grasp(o,-d,V(child.x-d*.272,1.079,child.z-.059),close)
    }
    child.shut=Math.max(child.shut,close)
    jump(dog,over(10,.136,.723),.283)
    dog.bark=beat(10,.18,.431)*.677
  }
  dog.prick=beat(7)
  dog.wag=beat(7)
  dog.haunch=off
  dog.pant=.712*beat(6)
  for(const [j,kind] of ['rabbit','whale','puppy'].entries()){
    const out=j===2?over(4,.053,.664):over(3,-.024+.447*j,.378+.493*j)
    const active=over(5,.044+.313*j,.327+.312*j)
    const float=over(6,-.046+.096*j,.773+.077*j)
    const q=s.sight([.378,.498,.629][j],.379,-1.091)
    q.y=mix(q.y,p.y+.313,out)+arc(out)*.263
    q.z+=.66*out
    const drift=V([-1.291,.613,1.176][j],[3.422,3.024,1.344][j]+.097*sin(t*3.881+j),[-.787,-.379,.986][j])
    q.lerp(drift,float)
    q.x+=.239*arc(float)*sin(8.313*float)
    q.y+=arc(active)*[.731,.472,.152][j]
    const spin=.057*cos(t*4.449+j)+(j===1?.492:.203)*sin(active*2*pi)
    const k=.814*out*(1+.169*arc(out))
    if(j===2){
      s.after(()=>{
        const dest=nose(s,dog)
        const w=ease(dogGo,.031,1)
        const puppy=puffy(s,'mould '+j,kind,q,k,-.97*spin,cos(9*t))
        puppy.scale.x*=-1
        const delta=dest.clone().sub(puppy.localToWorld(V(-.742,.085,.123)))
        puppy.position.addScaledVector(delta,w)
        puppy.position.x-=.362*off
        puppy.position.y+=.898*off
        puppy.rotation.z+=.321*off
        sprinkle(s,'sneeze',dest.x,dest.y,dest.z,over(8,.071,.808),milk,14,1.389,1.432,.371)
      })
    }else puffy(s,'mould '+j,kind,q,k,spin,sin(t*5.244))
    halo(s,'pop '+j,q,out,milk,9,.737)
  }
  for(const [i,o] of family.entries()){
    lookUp(o,beat(3)+beat(4)+beat(6))
    o.joy=beat(5)+beat(8,.429,.877)
    o.surprise+=sneeze
    o.focus=.273*beat(7)
  }
  clap(c,over(5,.208,.914))
  jump(a,over(5,.047,.363))
  point(a,1,beat(7,.061,.89),.027)
  peek(d,beat(7,.361,.793))
}


function switchBox(s,press,charge){
  const p=s.sight(.187,.727,-.651)
  const box=s.use('red button',g=>{
    const fold=folds(s.H)
    block(g,0,-.082,0,1.642,.629,1.43,'#ded0bb')
    block(g,0,.534,0,1.743,.095,1.53,'#e99623')
    for(const d of sides)for(const i of sides)disk(g,.716*d,.585,.619*i,.063,.043,rim).rotation.x=-1.376
    for(let i=-2;i<3;i++)trim(g,.167*i,.302,.742,.044,.254,rim)
    const key=group(g)
    fold(key,0,0,0,'#a12e21',[[0,.521],[.197,.529],[.28,.448]])
    disk(key,0,.291,0,.465,.451,'#f94726',(_,a,r,l)=>{
      l('#ffb483',.037,[-.328,.126],[-.249,.242],[-.087,.32])
    }).rotation.x=-1.563
    return {key}
  })
  inFrame(box,p.x,floor,p.z, .959)
  box.userData.parts.key.position.y=.578-.186*press
  const k=box.localToWorld(V(.407,.859-.186*press,.245))
  for(let j=0;j<2;j++){
    const dial=s.sight(j?.553:.202,.211,-2.049)
    const gauge=s.use('pressure '+j,g=>{
      disk(g,0,0,0,.466,.466,'#926c44')
      disk(g,0,0,.066,.413,.413,'#eee3be',(o,m,r,l)=>{
        for(let i=-4;i<=4;i++){
          const a=i*.518
          l(i>2?red:wood,.023,[.314*sin(a),.314*cos(a)],[.381*sin(a),.381*cos(a)])
        }
      })
      const arm=group(g,0,0,.129)
      trim(arm,0,.102,.044,.051,.461,red)
      disk(arm,0,0,.085,.066,.071,ink)
      return {arm}
    })
    inFrame(gauge,...dial.toArray(),1)
    gauge.userData.parts.arm.rotation.z=1.568-3.116*charge+.172*sin(13.51*s.t+j)*charge
  }
  return k
}
function tubeLight(s,u,up=false){
  if(u<=0||u>=1)return
  for(let i=0;i<3;i++){
    const v=clamp(1.194*u-.091*i)
    const q=s.sight(.794,.647-.71*v,-1.626)
    const g=s.use('pipe valve '+i,g=>{
      disk(g,0,0,0,1.397,.211,up?navy:'#ffdf6b')
      trim(g,0,.04,.035,2.729,.104,up?'#647a8b':milk)
    })
    inFrame(g,...q.toArray(),Math.min(1,arc(v)*4.27))
  }
}
function release(s){
  const {over,t,beat}=s
  const down=over(5,.076,.392)-over(5,.712,1.002)
  const charge=over(5,.346,.872)-over(7,.069,.329)
  const target=switchBox(s,down,charge)
  const icons=cousins(s,[-2.539,-1.292,.042],[.624,.373,.987],[.781,1.021,.582])
  const [c,d,a]=icons
  const dog=pupper(s,1.333,.862,1.143)
  for(const [i,o] of [...icons,dog].entries()){
    go(o,o.x+1.016,o.z-.216,over(1,-.186+.059*i,.768+.071*i),i===3?1.119:-.466)
    lookUp(o,beat(6,.549,.876)+beat(7))
    o.surprise=beat(6)
    if(i<3)clap(o,over(8,.057*i,.763+.104*i),4)
  }
  point(c,-1,beat(2,.167,.824),-.162)
  listen(d,beat(3))
  a.tilt+=.193*beat(3,.041,.656)
  a.focus=-.117*beat(4)
  const advance=over(4,-.146,.914)
  go(a,target.x+.573,target.z+.191,advance,-1.094)
  const reach=beat(5,-.024,.861)
  a.lean+=.247*reach+.151*down
  a.down+=.058*down
  grasp(a,-1,target,reach)
  halo(s,'pressed',target,over(5,.279,.746),sun,10,.647)
  const u=over(6,.013,.583),up=over(6,.394,.97)
  tubeLight(s,up)
  const exit=s.sight(.789,.65,-1.144)
  const q=V(.828+.954*over(1),1.538+.143*sin(t*3.461),.374)
  q.lerp(exit,u)
  q.y-=.191*arc(u)
  const m=puffy(s,'sent','puppy',q,.864*(1-u),.934*u+.08*cos(t*3.192),sin(t*7.61))
  m.scale.x*=-1
  const pop=over(7,-.07,.71)
  const p=s.sight(.784,.053,-1.14)
  halo(s,'popped',p,pop,sun,14,1.428)
  for(let j=0;j<4;j++){
    const w=ease(pop,.071*j,.642+.111*j)
    puffy(s,'spray '+j,'small',p.clone().add(V(.727*cos(2*j)*w,-.712*w+.364*sin(j),.002)),.281*arc(w))
  }
  dog.wag=charge+beat(8)
  dog.prick=beat(6)
  jump(dog,over(7,.038,.638),.49)
  a.yaw+=1.814*over(6,-.286,.326)
  c.yaw+=1.331*over(5,.316,.878)
  d.yaw+=1.004*over(5,.107,.812)
}
function drinking(s){
  const {t,over,beat}=s
  const kids=cousins(s,[-4.161,-3.063,-1.913],[.147,.493,.812],[.92,.671,.621])
  const [c,d,a]=kids,dog=pupper(s,-.189,1.018,-1.361)
  const overThere=over(7,-.117,1.081)
  for(const [i,o] of kids.entries()){
    go(o,o.x+.793,o.z,over(1,-.227+.059*i,.722+.109*i),.686)
    lookUp(o,beat(2)+beat(3)+beat(4))
    o.surprise=beat(3,.156*i,.495+.186*i)
    go(o,o.x+4.322,o.z,overThere,1.011)
  }
  go(dog,.127,1.167,over(2),-.764)
  const tap=beat(6,.171,.847)
  dog.wag=tap
  dog.sniff=tap
  dog.prick=beat(3)
  go(dog,4.493,1.064,overThere,1.073)
  point(a,1,beat(2),.316)
  d.nod-=.247*beat(3,.057,.884)*cos(6.135*t)
  both(d,.112,.844,.298,beat(4),'open')
  c.yaw-=.223*beat(5)
  point(c,1,beat(5),.236)
  const q=s.sight(.735,.369,-1.913)
  const w=s.sight(.691,.369,-1.913).x
  const tank=s.use('cistern',g=>{
    const fold=folds(s.H)
    const barrel=group(g)
    const back=group(g,0,.208,-.541)
    block(back,.279,-.351,0,1.17,.879,.076,'#61616d')
    for(let i=0;i<5;i++)trim(back,-.179+.221*i,.082,.076,.036,.769,'#88808a')
    trim(back,.279,.443,.081,1.167,.068,'#8e8182')
    for(let i=0;i<4;i++)disk(back,-.122+.263*i,.204,.091,.055,.057,'#4c4347')
    fold(barrel,0,-.025,0,'#397495',[[-1,.968,.33],[-.89,1,.35],[-.034,1,.35],[.012,.959,.349]])
    disk(g,0,0,0,1.003,.348,'#d3d5ce').rotation.x=-1.441
    const wave=group(g,0,.029,0)
    disk(wave,0,.007,0,.923,.289,'#7bbedb').rotation.x=-1.451
    return {barrel,wave}
  })
  inFrame(tank,...q.toArray(),1)
  tank.scale.set((q.x-w)*4.37,1.937,2.387)
  tank.userData.parts.wave.rotation.z=.044*cos(6.848*t)*beat(4)
  const base=s.sight(.727,.329,-1.412)
  for(const [i,ch] of Array.from('fgh').entries()){
    const draw=over(2,.027+.074*i,.563+.166*i)
    const gulp=over(3,-.064+.073*i,.869+.059*i)
    const z=base.z+.17*i
    const off=over(7,.069*i,.813+.071*i)
    const tiny=sin(3*pi*gulp)**2
    const x=base.x-1.649+1.661*i
    const h=base.y+1.033+.126*cos(3.233*t+i)-.202*draw+.231*gulp
    const b=s.actor(ch,x+5.177*off,z,-.052,h+.681*off)
    b.puff=.97*gulp+.412*tiny+.083*sin(6.783*t)*beat(4)
    b.joy=beat(4)
    b.nod+=.076*draw
    s.after(()=>{
      const a=V(x+.156*sin(i*2.31),base.y-.166,z)
      const goal=b.obj.lip.getWorldPosition(V())
      const straw=cord(s,'straw '+i,a,a.clone().lerp(goal,.591+.409*draw),.078,'#e6533a',6)
      straw.visible=off<.077
      const v=gulp*3%1,p=a.clone().lerp(goal,v)
      const bubble=s.use('glug '+i,g=>disk(g,0,0,0,.076,.083,'#c3effa'))
      inFrame(bubble,p.x,p.y,p.z+.067,arc(v))
      ring(s,'tank '+i,V(x,base.y-.199,z),v,.432,milk)
    })
  }
  for(let j=0;j<3;j++){
    const p=V(-.58-.448*j,.11,1.424+.083*j)
    const pool=s.use('wet floor '+j,g=>disk(g,0,0,0,.452,.281,water))
    inFrame(pool,...p.toArray(),1-.307*j)
    pool.rotation.x=-pi/2
    ring(s,'dog sniffs '+j,p,over(6,.106*j,.671+.116*j),.354,milk)
  }
  dim(s,.094,'#1b274c')
}
function bellBacking(s,p){
  const g=s.use('bell hanger',g=>{
    patch(g,0,0,0,soft([[-.76,.291],[.731,.291],[.747,-1.404],[.595,-1.644],[-.243,-1.683],[-.786,-1.395]],1),'#bba88e')
    for(const d of sides)disk(g,.536*d,-.023,.021,.074,.079,'#6e5845')
  })
  inFrame(g,p.x,p.y,p.z-.196,1)
}
function ringing(s){
  const {t,beat,over}=s
  const kids=cousins(s,[-1.837,-.741,.415],[.052,.248,.449])
  const dog=pupper(s,-3.162,.983,1.329)
  const u=over(8,.014,.962)
  const r=(u*3)%1
  const p=s.sight(.775,.117,-2.081)
  bellBacking(s,p)
  const bell=s.use('school bell',g=>{
    const frame=group(g)
    trim(g,.554,0,-.026,1.217,.167,wood)
    disk(g,0,0,.013,.086,.089,gold)
    const fold=folds(s.H)
    fold(frame,0,0,0,'#fdb923',[[-1.147,.528],[-1.037,.437],[-.773,.336],[-.493,.293],[-.312,.168],[-.237,.033]])
    trim(frame,0,-.192,.077,.051,.355,wood)
    const bead=disk(frame,0,-1.142,.144,.112,.124,'#b56b2a')
    return {frame,bead}
  })
  inFrame(bell,...p.toArray(),.936)
  bell.userData.parts.frame.rotation.z=.743*sin(u*6*pi)
  bell.userData.parts.bead.position.x=-.234*sin(u*6*pi)
  halo(s,'chime',p.clone().add(V(0,-.772,.264)),r,milk,9,1)
  for(const [i,o] of [...kids,dog].entries()){
    go(o,o.x+.537,o.z,over(8,-.119,.483),.762)
    lookUp(o,1)
    o.nod+=.189*sin(6*pi*u)
    o.focus+=.287*beat(10)
    if(i<3)wave(o,1,over(10,.011+.109*i,.738+.121*i))
  }
  dog.prick=arc(u)
  dog.wag=beat(10)
  for(const [i,ch] of Array.from('fgh').entries()){
    const line=over(9,.081*i,.686+.141*i)
    const out=over(10,-.113+.15*i,.612+.171*i)
    const b=s.actor(ch,-.127-1.838*i+line*(1.589-.482*i)+out*(2.988+1.812*i),-.937,.091,3.048+.31*cos(t*3.361+i))
    b.puff=.436
    b.x+=.264*cos(t*4.863+i)*(1-out)
    b.y+=3.243*out*out
    b.tilt+=.163*sin(4.997*t+i)
    b.joy=beat(10)
    b.scale=1-.363*out
  }
  dim(s,.086,'#1d2142')
}
function dark(s){
  if(s.plate==='cf4_bg_08_tank_room')drinking(s)
  else ringing(s)
}


function cairn(s){
  const {beat,t,over,span}=s
  const close=s.plate==='cf4_bg_10_corner_close'
  const family=cousins(s,[.816,1.952,-.21],[.094,.442,.203],[-.761,-.469,-.968])
  const [c,d,a]=family
  const dog=pupper(s,2.639,1.387,-1.327)
  const notice=over(2,.016,.816)
  const lift=over(9,.377,.94)
  const baby=s.actor('b',-1.584,.33,.091,.619+.287*lift+.029*sin(t*3.291))
  baby.huddle=(.792+.086*sin(t*3.073))*(1-lift)
  baby.y-=.051*beat(5)
  baby.sad=1-over(9,.242,.807)
  baby.scale=1.102
  baby.nod+=.167*beat(4)
  baby.tilt=-.086*beat(3)+.133*beat(5)
  const cry=over(6,.127,.806)
  baby.cry=cry
  baby.shut=beat(5,.134,.592)
  baby.focus=.051*sin(t*3.617)
  if(!close){
    bellBacking(s,s.sight(.775,.117,-2.081))
    const p=s.sight(.775,.117,-2.081)
    const still=s.use('quiet bell',g=>{
      const fold=folds(s.H)
      trim(g,.537,0,-.08,1.241,.166,wood)
      trim(g,0,-.154,.061,.071,.372,wood)
      fold(g,0,0,0,'#fdb923',[[-1.147,.528],[-1.037,.437],[-.773,.336],[-.493,.293],[-.312,.168],[-.237,.033]])
      disk(g,0,-1.142,.144,.112,.124,'#b56b2a')
    })
    inFrame(still,...p.toArray(),.936)
    for(const [i,o] of family.entries()){
      o.yaw+=1.248*(1-notice)
      o.look=1-2*notice
      listen(o,beat(3,.12*i,.863),-1)
      o.sad=beat(4)+beat(6)
      peek(o,beat(2,.156*i,.937)+beat(5,.218,.725))
    }
    dog.prick=beat(2)
    dog.tilt=.194*beat(4)
    dog.sniff=beat(5)*.679
    baby.scale*=.676+.424*notice
    baby.x-=1.963*(1-notice)
    go(dog,-.498,1.303,over(7,.028,.91),-1.92)
    dog.lean+=.189*beat(7)
    a.yaw+=.417*beat(7)
    if(t>span(6,.041)){
      const u=over(6,.719,.944),end=V(baby.x+.247,.118,baby.z+.177)
      s.after(()=>{
        const start=baby.obj.tear.getWorldPosition(V())
        const g=s.use('one tear',drop)
        const p=start.lerp(end,u*u)
        inFrame(g,...p.toArray(),.354*arc(u))
        ring(s,'tear spreading',end,over(6,.884,1.192),.588,water)
      })
      const pool=s.use('puddle',g=>disk(g,0,0,0,.521,.354,water))
      inFrame(pool,...end.toArray(),u);pool.rotation.x=-pi/2
    }
    dim(s,.072,'#151435')
    return
  }
  baby.x+=.337
  const arrival=over(8,-.08,.27)
  const release=over(9,.782,1.036)
  const lick=over(12,.091,.715)
  const soft=arc(lick)
  const liftJaw=over(13,.028,.682)
  dog.x=2.681;dog.z=1.119;dog.yaw=-1.257
  go(dog,.179,1.389,arrival,-1.708)
  go(dog,1.251,1.231,over(9,.1,.419),-1.226)
  dog.wag=beat(9)+beat(10)
  go(a,-.392,.593,arrival,-.968)
  const u=ease(t,span(8,.157),span(9,.784))
  const contact=pulse(t,span(8,.26),span(9,.757),.397)
  const beatHand=sin(3*pi*u)**2
  const high=V(baby.x+.371+.079*cos(6*pi*u),baby.y+.291+.175*beatHand,.488)
  a.lean+=.191*contact
  a.nod+=.246*contact
  grasp(a,-1,high,contact)
  arm(a,1,.37,.81,.293,contact)
  baby.y-=.073*contact*(1-beatHand)
  baby.tilt+=.164*contact*sin(u*6*pi)
  baby.shut=contact*(1-beatHand)
  baby.joy=clamp(beat(9,.641,.966)+beat(10)+beat(11))
  go(a,.314,-.583,release,-.531)
  a.joy=beat(9,.716,.831)+beat(11)
  c.x+=.479;d.x+=.565
  for(const [i,o] of [c,d].entries()){
    const j=i?11:10
    const w=over(j,.151,.741)
    o.boots=over(10)>0
    jump(o,w,i?.714:.448)
    both(o,.646,1.223,.147,arc(w),'open')
    o.joy=arc(w)
    o.sad=beat(8)
    peek(o,beat(8,.316,.734))
    splash(s,'boots '+j,V(o.x,.122,o.z),over(j,.513,.934),.627)
    if(i===1)clap(o,over(10,.128,.933))
  }
  go(dog,-.194,.713,over(11,.479,1.031),-1.958)
  dog.focus-=.214*soft
  dog.stand=.48*soft
  dog.lick=sin(pi*lick)**2
  dog.haunch=.071*soft
  dog.shut=.943*soft
  baby.shut+=soft
  baby.tilt-=.216*soft
  baby.surprise=over(12,.67,.97)
  baby.y+=.395*arc(liftJaw)
  baby.joy+=beat(13,.626,.913)
  dog.tilt+=.117*liftJaw
  dog.prick=beat(13)
  if(soft>0)s.after(()=>{
    const target=baby.obj.cheeks[1].getWorldPosition(V())
    target.y-=.079*cos(lick*2*pi)
    // Feet finish the approach before the head tilts. Solve the neck
    // together with the nose so the tongue can never lift the hind paws.
    dog.kiss=target
    dog.contact=ease(soft,.459,.96)
    dog.obj.pose(s.now,dog)
  })
  halo(s,'eyes',V(baby.x,baby.y,.512),over(13,.061,.542),sun,10,.796)
}
function sendoff(s){
  const {t,beat,over}=s
  const kids=cousins(s,[-2.16,-.145,-1.131],[.524,.536,.887])
  const dog=pupper(s,1.428,1.286,1.047)
  const u=over(3,.069,.644)
  const p=s.sight(.793,.651,-1.169)
  const here=over(1,-.132,.783)
  const baby=s.actor('b',-1.663+2.316*here,.218,.051,1.999+.111*cos(3.689*t)+.162*arc(here))
  baby.joy=beat(2)
  baby.tilt=.221*beat(2,.126,.713)
  baby.x=mix(baby.x,p.x,u)
  baby.y=mix(baby.y,p.y,u*u)-.34*arc(u)
  baby.z=mix(baby.z,p.z,u)
  baby.scale=1-ease(u,.347,1)
  baby.roll=-.422*arc(u)
  switchBox(s,0,arc(u))
  tubeLight(s,over(3,.547,.907),true)
  halo(s,'exit',s.sight(.781,.087,-.634),over(3,.744,1.073),milk,12,1.334)
  for(const [i,o] of [...kids,dog].entries()){
    lookUp(o,beat(1)+beat(2)+beat(3))
    if(i<3)wave(o,1,over(4,-.151+.057*i,.417+.091*i))
    const leave=i===3?over(5,-.213,.941):ease(t,s.span(4,.228+.041*i),s.span(5,.56+.123*i))
    go(o,i===3?4.173:5.386+i*.263,1.553,leave,1.043)
    o.run=.86
    o.joy=beat(4)
  }
}
function lightning(s,p,w){
  if(w<.003)return
  const bolt=s.use('greeting',g=>{
    const shape=[[.051,.114],[-.472,-.867],[-.096,-.791],[-.671,-1.853],[-.11,-1.637],[-.977,-2.851],[-.222,-2.207],[.346,-1.331],[-.168,-1.499],[.399,-.534],[-.046,-.624],[.317,.103]]
    patch(g,0,0,0,shape,'#ffad15')
    patch(g,0,0,.038,shape,'#fffb9a').scale.x=.821
  })
  inFrame(bolt,...p.toArray(),.608+.318*w)
  bolt.scale.y*=w
  dim(s,.174*w,'#ffdf8b')
}
function embrace(s){
  const {beat,over,t}=s
  const kids=cousins(s,[-2.717,-.266,-1.48],[.812,.619,1.414],[.641,-.478,.116])
  const family=over(10,-.131,.396)
  for(const [i,o] of kids.entries()){
    o.scale=[1.586,1.641,1.083][i]
    o.x+=[.248,-.217,.053][i]*family
    o.roll+=[-.122,.134,.017][i]*family
    o.y+=[.051,.051,.051][i]
    o.surprise=1-family
    o.shut=family
    o.joy=beat(10,.541,.92)
    o.tilt+=.061*sin(t*22.312+i)*family
  }
  const [c,d,a]=kids
  for(const [i,o] of [c,d].entries()){
    const side=i===0?1:-1
    o.z+=family*(i?.438:.236)
    o.lean+=.242*family
    // One arm embraces the younger child from the back. The other
    // comes across in front, short of the child's chin.
    grasp(o,side,V(a.x-side*.217,1.174,1.262),family)
    grasp(o,-side,V(a.x-side*.334,1.101,1.612),family)
  }
  both(a,.507,1.231,.253,family)
  const pup=pupper(s,2.761,.811,-.917)
  pup.scale=1.706;pup.groundScale=pup.scale
  pup.wag=family;pup.pant=family;pup.bark=.677*beat(10,.18,.431)
  pup.joy=family
  jump(pup,over(10,.136,.723),.334)
  // The original hug insert already has a dog on the right. A second tier
  // of hedge, fence and wet ground lets our puppy keep acting in that place.
  const bank=s.use('rain garden',g=>{
    block(g,3.197,-.141,-.347,6.113,1.411,.221,'#1f5138')
    const dots=['#124334','#245843','#325b45']
    for(let i=0;i<11;i++){
      const h=1.74+.264*cos(i*2.417)
      disk(g,.384+.598*i,h-.456,-.541,.719,.817,dots[i%3])
    }
    for(let j=0;j<6;j++){
      const x=.759+j*.916
      block(g,x,.187,-.224,.173,1.523,.111,'#966445')
      disk(g,x,1.341,-.121,.046,.047,'#493029')
    }
    for(const y of [.672,1.214])block(g,3.282,y,-.274,6.541,.136,.108,'#986449')
    for(let j=0;j<23;j++){
      const m=patch(g,j*.27+.27,0,-.128,leaf(.59,1.154+(j%3)*.216),dots[j%3])
      m.rotation.z=.616*sin(j*2.613)
    }
    block(g,0,-.171,1.813,13.317,.251,5.413,'#a86b49')
    for(const x of [-3.676,.823,3.61]){
      const pond=group(g,x,.122,2.719)
      for(let j=0;j<3;j++)disk(pond,.479*cos(j*2.6),.012*j,.296*sin(j*2.62),.634,.389,'#639dba').rotation.x=-pi/2
    }
  })
  inFrame(bank,0,0,-1.438,1)
  weather(s,'rain',.359,null,-.029,42)
}
function greeting(s){
  const {over,beat,t}=s
  if(s.plate==='cf4_bg_07_button_v2'){sendoff(s);return}
  if(!s.site&&s.plate==='cf4_cut_hug_bg'){embrace(s);return}
  const family=cousins(s,[-2.126,-.193,-1.212],[.422,.508,1.042])
  const dog=pupper(s,1.998,1.14,-.863)
  const u=over(7,.127,.748)
  const impact=over(7,.691,.927)
  const shock=arc(impact)
  const bolt=over(8,-.058,.734)
  const w=sin(pi*bolt)**2
  const hi=over(11,.011,.874)
  const b=s.actor('b',-2.012+2.845*u-.398*impact,-.658,-.011,3.451+.143*cos(t*3.317)+.315*shock)
  const big=s.actor('f',3.292-1.144*u+.311*impact,-.975,.07,3.35)
  big.scale=1.743
  big.puff=.219*hi
  big.roll=-.231*shock
  b.roll=.284*shock-.094*hi
  b.surprise=big.surprise=shock+beat(8)
  b.sad=beat(11)+beat(12,.113,.763)
  b.cry=over(12,.083,.491)
  b.joy=beat(13)+beat(14)
  big.joy=beat(13)
  halo(s,'bump',V(1.309,3.298,-.546),impact,sun,13,.944)
  lightning(s,V(1.933,2.991,-.521),w)
  bark(s,dog,over(6,.109,.816))
  const huddle=over(9,.229,.927)-over(13,.094,.572)
  const peace=over(13,.009,.624)
  for(const [i,o] of family.entries()){
    lookUp(o,1-.681*huddle)
    startle(o,w+beat(9,.017,.212))
    o.x+=[.226,-.316,.02][i]*huddle
    o.tilt+=huddle*.102*sin(19.455*t+i)*(1-hi)
    o.nod+=.107*beat(9)*sin(15.419*t)
    hug(o,huddle)
    o.shut=huddle*.381
    arm(o,i===0?1:-1,.108,1.207-.216*peace,.339,beat(13,.028,.563))
    o.joy=beat(13,.511,.974)
    o.lean+=.133*beat(13,.474,.951)*sin(12.293*t)
  }
  dog.prick=beat(7)
  dog.sad=beat(8)+beat(9)
  dog.wag=beat(14)+beat(10)
  dog.pant=beat(13)+beat(14)
  dog.focus=.437*beat(14)
}


function puddles(s){
  const {t,beat,over,span}=s
  const kids=cousins(s,[-3.253,2.836,-1.467],[.536,1.233,.799],[.311,-.465,.313])
  const dog=pupper(s,1.165,.491,-1.135)
  for(const [i,o] of kids.entries()){
    o.boots=true
    lookUp(o,beat(1,.106*i,.978))
    arm(o,1,.429,1.129,.286,beat(1,.196,.733),'open')
  }
  for(let j=0;j<6;j++){
    const n=j===0?2:j<=2?3:4
    const dt=[-.129,-.276,.132,-.338,-.142,.051][j]
    const f=over(n,dt,dt+.621)
    const o=[kids[0],kids[1],dog,kids[2],dog,kids[0]][j]
    if(f>.002&&f<1)s.after(()=>{
      const top=head(o,0,o===dog?.293:.482,.018)
      const q=top.clone();q.y+=3.028*(1-f*f)
      const m=s.use('raindrop '+j,drop)
      inFrame(m,...q.toArray(),.761*ease(f,.01,.16))
    })
    const u=over(n,dt+.598,dt+1.126)
    if(u>0&&u<1){
      o.nod+=.211*arc(u)
      o.shut=arc(u)
      o.tilt+=.158*(j%2?-1:1)*arc(u)
      s.after(()=>{
        const q=head(o,0,o===dog?.326:.493,.018)
        sprinkle(s,'wet hair '+j,...q.toArray(),u,water,5,.298,.361,.364)
      })
    }
  }
  const rain=over(5,-.164,.613)
  weather(s,'rain',rain,null,.341,68)
  const hops=[ [0,6,-.037,.389,.387], [1,6,.201,.658,.512], [3,6,.39,.784,.379], [2,6,.512,.946,.438],
    [2,7,.034,.795,1.171], [3,7,.373,.937,.514], [1,8,-.073,.349,.417], [0,8,.214,.604,.531],
    [2,8,.427,.814,.393], [3,8,.611,.977,.418] ]
  const all=[...kids,dog]
  for(const [i,[who,n,a,b,h]] of hops.entries()){
    const o=all[who],u=over(n,a,b)
    jump(o,u,h)
    if(who!==3&&o.fly>.001){
      o.climb=1.053+u*pi
      o.tuck=o.fly*.714
      o.roll+=(who===0?-1:1)*.182*o.fly
    }
    const v=over(n,a+.672*(b-a),b+.329)
    splash(s,'boots '+i,V(o.x,.107,o.z),v,who===2&&n===7?1.124:.673)
    ring(s,'boots '+i,V(o.x,.139,o.z),v,.874)
    if(who<3)both(o,.542,1.257,.287,arc(u),'open')
    else o.wag=arc(u)
    o.joy=Math.max(o.joy,arc(u))
  }
  for(const [i,o] of all.entries()){
    o.surprise=beat(5)
    o.tilt+=.087*sin(t*5.729+i)*beat(6)
    const g=s.use('puddle '+i,g=>{
      for(let j=0;j<3;j++)disk(g,.451*cos(2.692*j),j*.008,.179*sin(3.751*j),.599,.469,j%2?'#84c9ee':'#71badd').rotation.x=-1.571
    })
    inFrame(g,o.x,.087,o.z,.491+.29*rain)
  }
  const p=s.sight(.563,.176,-1.144)
  const b=s.actor('b',p.x-.226*cos(t*2),p.z,.036,p.y)
  b.nod+=.119
  b.sad=1-over(8,.187,.853)
  b.surprise=beat(7,.148,.818)
  b.puff=.169*(1-s.fit(1,8))
}
function growing(s){
  const {over,t,beat}=s
  const family=cousins(s,[-3.814,3.842,-2.659],[.574,.216,.909],[.825,-.808,.776])
  const [c,d,a]=family,dog=pupper(s,3.126,1.229,-1.174)
  weather(s,'rain',1-over(10,-.236,.43),null,.214,51)
  const keys=['sunflower','tulip','tulip','daisy','cosmos']
  for(const [i,u] of [.505,.354,.657,.203,.809].entries()){
    const x=s.sight(u,.746,-.426).x
    const stem=over(9,.029+.091*i,.499+.106*i)
    const open=over(10,-.084+.103*i,.445+.111*i)
    const color=['#ffbc10','#ef3438','#ffd13e','#fffff3','#fd7ca6'][i]
    flower(s,'bed '+i,V(x,floor,-.426),i?.963:1.277,keys[i],color,stem,open)
    if(!i)halo(s,'sun ray',V(x,1.733,-.171),open,sun,10,.744)
  }
  for(const [i,u] of [.431,.58,.281,.73,.13,.882,.389,.612,.15,.802].entries()){
    const z=i<6?-1.032:1.837
    const kind=['cosmos','tulip','bell','cosmos','daisy'][i%5]
    const x=s.sight(u,.788,z).x
    const q=ease(t,s.span(10,.406+.121*i),s.span(10,.732+.129*i))
    flower(s,'flowers '+i,V(x,floor,z),i<6?.864:.496,kind,['#8954c1','#f58ba1','#79aad8','#dd5032','#ff741f'][i%5],q,q)
  }
  for(const [i,u] of [.299,.702,.887].entries()){
    const p=V(s.sight(u,.836,1.798).x,.117,1.798)
    const bush=strawberryBed(s,'spring '+i,p,.927,over(11,-.083+.14*i,.349+.13*i),over(11,.279+.11*i,.874+.091*i))
    if(i===1){
      const berry=bush.userData.parts.berries[1].red.getWorldPosition(V())
      const inhale=beat(13,.254,.826,.624)
      go(dog,berry.x+.661,berry.z-.091,over(13,-.284,.389),-1.191)
      dog.sniff=.653*inhale
      dog.touch=inhale
      dog.feed=berry.clone().add(V(.143,.082+.021*sin(10.189*t),.083))
      dog.prick=beat(14)
      dog.wag=beat(14)
      halo(s,'sparkle',berry,over(12,.642,.95),milk,7,.449)
    }
  }
  for(const [i,u] of [.24,.37,.47,.56,.64,.77].entries()){
    const p=V(s.sight(u,.824,2.173).x,.311,2.173)
    const g=s.use('extra berry '+i,g=>{
      if(i%2)strawberry(g)
      else{
        patch(g,0,0,0,petal(5,0,0,.141,.139,.36),milk)
        disk(g,0,0,.037,.041,.046,gold)
      }
    })
    inFrame(g,...p.toArray(),.691*ease(t,s.span(11,.448+.057*i),s.span(11,.721+.086*i)),.061*cos(t*3+i))
  }
  for(const [i,o] of family.entries()){
    const down=clamp(beat(9,.133*i,.859)+beat(11,.061*i,.94)+beat(13))
    peek(o,down)
    o.down+=.144*down
    o.boots=true
    o.joy=beat(10)+beat(12,.183*i,.913)+beat(14)
    lookUp(o,beat(14,.226,.936))
  }
  point(a,1,beat(9),-.154)
  clap(c,over(10,.083,.929))
  point(d,-1,beat(11),-.153)
  wave(a,1,over(14,.157,.871))
  const b=s.actor('b',1.517-.473*over(14),-.751,-.203,3.385+.124*cos(t*2.743)-.411*over(14))
  b.sad=1-over(12)
  b.joy=over(14,.361,.716)
  b.surprise=beat(14,.038,.294)
  b.tilt+=.207*beat(14)
}
function rain(s){
  if(s.plate==='cf4_bg_13_rain')puddles(s)
  else growing(s)
}


const spectrum=['#ee442d','#f88e27','#ffda3c','#61ac52','#618ddd','#3d4ea4','#984caa']
function shine(s,j,v){
  if(!(v>0&&v<1))return
  const point=x=>{
    const top=.048+.044*j,far=.489-.0191*j
    const edge=.5+far*(2*x-1)
    return s.sight(edge,top+(.507+.005*j-top)*Math.abs(2*x-1)**2.252,-1.036)
  }
  const g=s.use('colour '+j,g=>{
    const verts=[]
    for(const d of sides){
      for(let i=0;i<34;i++){
        const v=i/33,x=.018+.964*v
        const p=point(d<0?x:1-x)
        verts.push([p.x,p.y+.066*d])
      }
    }
    patch(g,0,0,0,verts,spectrum[j])
  })
  g.position.z=-1.036
  // A moving highlight follows the arch on the first seven colour words.
  for(let i=0;i<5;i++){
    const k=ease(v,.044*i,.803+.047*i)
    const p=point(.019+.961*k)
    const m=s.use('rainbow glint '+j+' '+i,g=>patch(g,0,0,0,petal(4,0,0,.158,.239,.338),i?milk:sun))
    inFrame(m,p.x,p.y+.03*sin(4.239*i),p.z+.059+.051*i,arc(k),k*pi*.7)
  }
}
function lastRain(s){
  const {t,beat,over}=s
  const family=cousins(s,[-2.533,-1.141,.116],[.471,.932,.539])
  const dog=pupper(s,2.853,1.151,-1.167)
  const colours=over(3,.023,.726)
  const lighten=over(4,.04,.833)
  const poof=over(5,.635,.979)
  const baby=s.actor('b',1.756-.69*lighten,-.429,.086,2.833+.088*sin(t*2.918)+.242*arc(poof))
  baby.white=lighten
  baby.scale=1.087-.244*lighten+.261*arc(poof)
  baby.tilt+=.109*cos(t*2.251)
  baby.joy=over(5,.066,.511)
  halo(s,'sunbreak',V(baby.x,baby.y,-.294),poof,milk,10,.847)
  for(let i=0;i<9;i++){
    const u=ease(lighten,.063*i,.441+.057*i)
    if(u>.001&&u<1){
      const p=s.use('last drop '+i,drop)
      inFrame(p,baby.x+.537*sin(i*2.311),baby.y-.25-2.341*u*u,-.101,.512*arc(u))
    }
  }
  for(let j=0;j<7;j++)shine(s,j,over(3,j*.109,.179+j*.111))
  for(const [i,o] of family.entries()){
    o.boots=true
    o.look=1
    o.yaw-=.334*arc(colours)
    o.focus=-.711+1.221*colours
    lookUp(o,1-over(7,.19,.648))
    o.joy=beat(2)+beat(5)
    if(i===0)point(o,1,beat(6),.371)
    if(i===1)wave(o,1,over(3,.34,.775))
    if(i===2)jump(o,over(2,.267,.862),.431)
    const v=over(3,.114+.208*i,.217+.21*i)
    arm(o,i%2?-1:1,.561,1.412,.178,arc(v),'open')
  }
  dog.sniff=over(7,.02,.327)-over(7,.779,1.036)
  dog.wag=beat(2)+beat(5)+beat(7)
  dog.prick=beat(4)
  lookUp(dog,beat(1)+beat(6))
  for(const d of sides)for(let j=0;j<3;j++)flower(s,d+' rainbow '+j,V(d*(3.756+.459*j),floor,1.413-j*.339),.602+.142*j,'cosmos',[red,'#fe75ae',milk][j],1,1)
}
function returning(s){
  const {over,t,beat,span}=s
  const kids=cousins(s,[.589,1.733,2.838],[.406,.595,.686],[-1.139,-1.15,-.964])
  const [c,d,a]=kids
  const dog=pupper(s,-.806,.582,-1.143)
  const hill=s.sight(.673,.531,-1.569)
  const works=s.use('small chimney',g=>{
    disk(g,0,-.023,-.039,.934,.318,'#8caa42')
    patch(g,0,.207,0,[[-.213,0],[-.122,.886],[.122,.886],[.192,0]],'#97bf91')
    trim(g,0,1.093,.044,.346,.099,'#527357')
    disk(g,0,1.146,.017,.171,.029,'#414735')
    block(g,0,.197,.062,.981,.199,.27,'#e8dba4')
    for(let j=-2;j<=2;j++)trim(g,.168*j,.281,.224,.076,.082,'#467988')
  })
  inFrame(works,...hill.toArray(),.831)
  for(const j of [0,1]){
    const u=ease(t,span(9,.04+.383*j),span(10,.421+.482*j))
    const q=hill.clone().add(V(-1.582*u,.951+1.043*u+.387*arc(u),.121))
    puffy(s,'one more '+j,'ball',q,.383*ease(u,0,.189))
  }
  for(const [i,o] of [...kids,dog].entries()){
    const u=over(8,.023*i-.089,.974+.046*i)
    go(o,o.x-2.019,o.z,u,-.847)
    if(i===2){
      const turn=over(10,-.044,.321)
      o.yaw+=1.433*turn
      o.look+=2*turn
      wave(o,1,over(10,.194,.847))
      o.joy=beat(10)
      lookUp(o,turn)
    }else if(i===3){
      o.run=.667
      o.wag=.831
      o.lean+=.176*beat(8)
      go(o,-3.869,.511,over(9,.023,.742),.411)
      o.sniff=.843*beat(12)
      o.prick=beat(12,.678,.874)
    }else{
      go(o,o.x-1.077,o.z,over(9,.056+.092*i,.798+.089*i),.696)
      o.joy=beat(11)
      wave(o,1,over(11,.163*i,.811+.119*i))
      lookUp(o,beat(10)+beat(11))
    }
  }
  const b=s.actor('b',-4.193+4.033*s.fit(8,10),-.42,.13,3.288+.172*cos(t*2.691))
  b.white=b.joy=1
  b.scale=.806
  b.tilt+=.18*sin(5.222*t)*beat(11)
  for(const side of sides){
    for(let j=0;j<6;j++){
      const u=over(9,.067*j,.318+.111*j)
      flower(s,'road '+j+' '+side,V(side*(.738+.653*j),floor,-1.398),.471+j*.053,'cosmos',spectrum[(j+2)%7],u,u)
    }
    strawberryBed(s,'road '+side,V(3.716*side,floor,1.816),.817,over(9,.111,.683),over(9,.423,.913))
  }
}
function rainbow(s){
  if(s.plate==='cf4_bg_15_rainbow_v2')lastRain(s)
  else returning(s)
}
const quiltTop=[[0,.62],[.1,.604],[.14,.587],[.18,.577],[.22,.571],[.3,.562],[.38,.554],[.5,.551],[.62,.543],[.7,.55],[.74,.601],[1,.62]]
function quilt(s){
  foreground(s,'quilt',quiltTop.concat([[1,1],[0,1]]),.611)
  // Continue the original seams only under the sleeping puppy. The upper
  // fold and both lower corners remain the cut blanket in the bed drawing.
  s.use('embroidered coverlet',g=>{
    const palette=['#288673','#ffb630','#518acc','#2b806e','#ffc13a','#c44969','#fb863d','#287966']
    const knots=[[[.411,.707],[.524,.687],[.611,.68],[.691,.677],[.767,.677]],
      [[.445,.856],[.55,.829],[.641,.814],[.721,.804],[.818,.807]],
      [[.473,.987],[.591,.969],[.69,.948],[.784,.932],[.88,.931]]]
    for(let i=0;i<2;i++)for(let j=0;j<4;j++){
      const xy=[knots[i][j],knots[i][j+1],knots[i+1][j+1],knots[i+1][j]].map(([x,y])=>s.sight(x,y,1.013))
      const center=xy.reduce((p,q)=>p.add(q),V()).multiplyScalar(.25)
      const pts=xy.map(v=>[(v.x-center.x)*1.023,(v.y-center.y)*1.021])
      const m=group(g,center.x,center.y,center.z+.009*i+.009*j)
      patch(m,0,0,.037,pts,palette[i*4+j],(_,a,r,l)=>{
        const p=pts[0],q=pts[1]
        for(let j=1;j<9;j++)l('#fff3d1a1',.009,[mix(p[0],q[0],j/9),mix(p[1],q[1],j/9)-.024],[mix(p[0],q[0],j/9)+.038,mix(p[1],q[1],j/9)-.024])
      })
      if((i===0&&j===3)||(i===1&&j===0))patch(m,0,0,.081,petal(5,0,0,.212,.188,.35),i?milk:'#339145')
    }
  })
}
function moon(s){
  const {over,t,beat}=s
  const hush=over(5,.096,.62)
  const drift=over(3,-.036,.897)
  quilt(s)
  for(const [i,ch] of Array.from('cda').entries()){
    const put=over(1,.061*i,.758+.102*i)
    const p=s.sight([.206,.397,.556][i],[.426,.425,.422][i],-.677)
    const o=s.actor(ch,p.x,p.z,.372,p.y)
    // The pillow locates the head. The quilt must mask the lap from
    // the first sight of this room, including the end of the dream.
    o.seated=true
    o.scale=[1.309,1.173,1.476][i]
    o.yaw=.064+.248*drift
    o.roll+=.082*(1-put)
    o.hideFeet=false
    o.nod-=.14*drift
    o.sleep=hush
    o.joy=beat(4,.16*i,.812)
    o.focus+=.121*drift
    both(o,.271,1.216,.312,1,'hold')
    if(i<2){
      arm(o,-1,.281,1.35,.313,beat(4,.163*i,.818),'open')
      wave(o,1,over(4,.137*i,.659+.103*i))
    }else{
      point(o,1,beat(2),.324)
      o.tilt+=.107*beat(2)
    }
    s.after(()=>{
      const q=head(o)
      o.obj.root.position.add(p.clone().sub(q))
      o.obj.root.position.y+=.137*(1-put)-.176*hush-(i===1?.118:0)+.019*sin(2.936*t+i)
    })
  }
  const rest=s.sight(.566,.889,2.173)
  const dog=pupper(s,rest.x,rest.z,1.113)
  dog.y=rest.y
  dog.scale=1.546
  dog.sleep=.778+.222*hush
  dog.wag=.067
  dog.tilt-=.077
  dog.nod-=.091
  const q=s.sight(1.113-.249*drift,.183+.056*drift,0)
  const b=s.actor('b',q.x+.047*cos(2.716*t),q.z,-.04,q.y+.062*sin(t*2.617))
  b.white=1
  b.scale=.642
  b.tilt=-.238*drift
  b.sleep=ease(drift,.76,1)
  halo(s,'toward the moon',q,over(3,.579,.927),milk,8,.614)
  dim(s,.118*hush,'#10132c')
}
