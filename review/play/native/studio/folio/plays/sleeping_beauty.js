import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales25'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales25'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales25'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales25'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales25'
import {folds} from '../tide.js?v=tales25'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales25'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales25'
import {foreground} from '../stage.js?v=tales25'

// The eight guests each keep their own place, their own colour and their own gift.
const doops=[1.283,2.327,3.57,4.647]
const cast=['e','c','f','b','a','d','n','j']
const colors=['#bd2926','#ed711f','#eeb139','#285d43','#2078ba','#813b95','#78c3f0','#aea499']
const linen='#fff4d9',butter='#ffd576',walnut='#60371e',mahogany='#99552c',milk='#fff8e6',wine='#af262c',moss='#245232',grape='#72325c',pink='#ee8399'
export default function play(s){
  [null,nursery,banquet,neglected,blessings,spell,ascent,prick,enchant,century,quiet,awaken][s.page](s)
}
play.high=page=>page===6
play.width=page=>[0,8.432,10.494,9.912,10.275,10.092,10.87,9.738,10.571,11.056,10.988,10.894][page]
// The reading runs continuously through the spell. Keep the old short effects
// but pin the four motes to the people who actually fall asleep.
play.score=D=>{
  const at=(p,n)=>D.timeline.scenes[p-1].lines[n-1].t0
  const retime=(page,clip,line,offsets)=>{
    const sc=D.timeline.scenes[page-1]
    const matches=D.plan.filter(q=>q.bus==='SFX'&&q.key.endsWith('/'+clip+'.mp3')&&q.t>=sc.tIn&&q.t<sc.tOut).sort((a,b)=>a.t-b.t)
    matches.slice(0,offsets.length).forEach((q,i)=>q.t=at(page,line)+offsets[i])
  }
  retime(8,'doop',3,doops)
  const cue=D.plan.find(x=>x.key.endsWith('/doop.mp3')&&x.t>=at(8,3)&&x.t<at(8,4))
  if(cue)for(const offset of [2.906,5.334])D.plan.push({...cue,t:at(8,3)+offset,gain:.153})
  retime(8,'sleepy_tuba',3,[1.151])
  retime(8,'el_thorn_grow',5,[1.791])
  retime(9,'el_thorn_grow',6,[.796])
  retime(9,'swish',6,[2.01])
  retime(9,'step_grass',3,[-.251,.169,.581,.799,1.069,1.445,1.779,2.052,2.48,2.883,3.284,11.821,12.243,12.665,13.082,13.501,13.926])
  const pad=D.plan.find(x=>x.key.endsWith('/step_grass.mp3')&&x.t>=at(9,3)&&x.t<at(9,5))
  if(pad)for(let i=0;i<9;i++)D.plan.push({...pad,t:at(9,7)+.237+.43*i,gain:.165-.009*i})
  retime(10,'step_wood',1,[.294,.714,1.134,1.554,1.974,4.886,8.887,9.307,9.727,10.147,10.567,10.987,11.407])
  retime(10,'sparkle',4,[.143,4.031,7.317])
  const wood=D.plan.find(x=>x.key.endsWith('/step_wood.mp3')&&x.t>=at(10,1)&&x.t<at(10,4))
  if(wood){
    for(let i=0;i<12;i++)D.plan.push({...wood,t:at(10,6)+.175+.394*i,gain:.094})
    for(let i=0;i<9;i++)D.plan.push({...wood,t:at(11,1)+.154+.414*i,gain:.116})
  }
}
function actor(s,ch,x,z,yaw,k=1,y=floor){
  const o=s.actor(ch,x,z,yaw,y)
  o.scale=k
  o.groundScale=k
  return o
}
function turn(o,angle,u){
  o.yaw=mix(o.yaw,angle,u)
  o.look=mix(o.look,Math.sign(angle),u)
}
function glint(g,x,y,z,r,c){
  return patch(g,x,y,z,[[0,r],[.236*r,.207*r],[.87*r,0],[.205*r,-.209*r],[0,-r],[-.19*r,-.202*r],[-r,0],[-.205*r,.192*r]],c)
}
function bell(g,x,y,z,fold,k=1){
  const a=group(g,x,y,z)
  fold(a,0,0,0,'#df951d',[[-.429,.31],[-.344,.304],[-.279,.241],[-.129,.204],[-.052,.146],[.006,.072]])
  fold(a,0,-.36,0,butter,[[-.029,.322],[.012,.307]])
  fold(a,0,-.162,0,butter,[[-.021,.226],[.003,.218]])
  disk(a,0,-.449,0,.077,.086,gold)
  trim(a,0,.011,0,.067,.106,walnut)
  a.scale.setScalar(k)
  return a
}
function infant(g,fold){
  const cocoon=group(g)
  fold(cocoon,0,0,0,linen,[[-.324,.056,.082],[-.261,.192,.181],[-.023,.229,.19],[.23,.191,.141],[.347,.128,.091]])
  for(const d of sides){
    const cloth=patch(cocoon,0,d*.057,.191,soft([[-.177,-.07],[-.089,.053],[.134,.155],[.232,.149],[.126,.022],[-.151,-.163]].map(([x,y])=>[x*d,y])),d<0?milk:'#f4dfbd')
    cloth.position.z+=d*.017
  }
  const h=group(cocoon,0,.266,.087)
  fold(h,0,0,0,'#ffd0a6',[[-.203,.083,.061],[-.137,.213,.099],[.056,.244,.144],[.196,.181,.093],[.237,.066,.061]])
  const asleep=group(h),laugh=group(h)
  for(const d of sides){
    disk(h,d*.236,-.039,.036,.049,.066,'#ffc795')
    disk(h,d*.156,-.061,.141,.047,.032,'#fa8e77')
    disk(h,d*.102,.158,.128,.157,.071,'#f1ac1f').rotation.z=-.57*d
    const curve=soft([[-.046,.03],[0,-.003],[.04,.023],[.032,-.013],[-.009,-.037],[-.043,.006]],1)
    patch(asleep,d*.084,-.011,.157,curve,ink)
    disk(laugh,d*.089,0,.161,.021,.031,ink)
  }
  disk(asleep,0,-.106,.128,.029,.014,'#b04632')
  disk(laugh,0,-.096,.157,.067,.057,'#913723',o=>o(rose,0,-.026,.036,.027))
  fold(h,0,-.003,-.033,linen,[[-.244,.143,.067],[-.046,.264,.111],[.169,.239,.101],[.263,.131,.073]])
  patch(h,0,.217,.091,[[-.103,-.02],[-.142,.087],[-.056,.049],[0,.134],[.07,.047],[.117,.096],[.096,-.024]],gold)
  return {cocoon,h,asleep,laugh}
}
function cradle(s,x,z,rock=0,laugh=0,k=1){
  const g=s.use('lily cradle',g=>{
    const fold=folds(s.H,.617)
    for(const d of sides){
      const runner=soft([[-1.094,.333],[-.97,.134],[-.362,.016],[0,-.005],[.397,.018],[.942,.126],[1.104,.371],[.995,.357],[.844,.241],[.263,.132],[-.399,.141],[-.831,.238],[-.999,.382]],1)
      patch(g,0,0,d*.391,runner,walnut)
      trim(g,.711*d,.413,.374,.13,.495,walnut)
      trim(g,.722*d,.372,-.316,.101,.532,walnut)
      for(const a of sides)disk(g,d*.732,.423,a*.437,.044,.043,gold)
    }
    block(g,0,.302,0,1.583,.196,.788,mahogany)
    patch(g,0,0,-.392,soft([[-.83,.387],[-.788,.864],[-.61,.977],[-.326,.858],[.386,.851],[.614,.945],[.814,.828],[.837,.397]],1),walnut)
    fold(g,0,.457,0,linen,[[0,.751,.341],[.117,.74,.296],[.143,.657,.224]])
    for(const d of sides){
      const board=group(g,.759*d,0,.036)
      board.rotation.y=d*1.339
      patch(board,0,0,0,soft([[-.438,.362],[-.461,.711],[-.279,.783],[0,1.123],[.287,.872],[.426,.847],[.456,.338]],1),mahogany)
    }
    patch(g,0,0,.418,soft([[-.843,.365],[-.887,.757],[-.722,.848],[-.471,.654],[.55,.643],[.774,.839],[.896,.772],[.809,.326]],1),'#8a4827',(o,a,r,l)=>{
      for(let j=0;j<5;j++)l('#b574414c',.016,[-.816,.397+.048*j],[.098,.365+.049*j],[.831,.419+.048*j])
    })
    for(const d of sides){
      const motif=group(g,d*.71,.453,.447)
      for(let i=-1;i<=1;i++)patch(motif,0,0,0,leaf(.076,.227-.059*i*i),'#dda05c').rotation.z=.577*i
      disk(g,.304*d,.51,.46,.042,.044,gold)
    }
    trim(g,0,.526,.449,.461,.013,'#ecbc69')
    const baby=infant(g,fold)
    const pillow=disk(g,-.249,.59,.061,.371,.264,milk)
    pillow.rotation.set(-1.038,.016,.239)
    const post=group(g,-.765,.502,-.179)
    trim(post,0,.683,0,.058,1.453,walnut)
    trim(post,.243,1.369,.124,.564,.063,walnut,-.047)
    disk(post,0,1.434,0,.087,.085,mahogany)
    const chime=bell(post,.479,1.326,.143,fold,.524)
    return {...baby,chime}
  })
  inFrame(g,x,floor+.081*rock*rock,z,k,.129*rock,-.091)
  const {cocoon,h,chime,asleep,laugh:happy}=g.userData.parts
  const ripple=.021*sin(13.818*s.t)*laugh
  cocoon.position.set(.273,.752+.065*laugh+ripple,.06)
  cocoon.rotation.set(-.103,.053,1.074-.276*laugh+ripple*2.031)
  h.rotation.z=-.376+.267*laugh
  h.rotation.x=.068*sin(s.t*2.47)
  chime.rotation.z=-.353*rock-.12*laugh*sin(13*s.t)
  asleep.visible=laugh<.2
  happy.visible=!asleep.visible
  happy.scale.y=.832+.148*cos(15.52*s.t)*laugh
  return {g,cheek:h.localToWorld(V(.163,-.049,.194)),rim:g.localToWorld(V(-.782,.827,.372)),bell:chime.localToWorld(V(0,-.34,0))}
}
function nursery(s){
  const {t,at,beat,step,over,progress}=s
  const k=actor(s,'i',-2.289,.02,.749,1.178)
  const m=actor(s,'m',1.653,.043,-.687,1.129)
  const hold=step(4,.842,-.719)*(1-step(6,.566,.17))
  const rock=sin((t-at(4))*3.9)*hold
  const smile=step(5,.287,-.142)*(1-step(6,.978,3.029))
  const x=.084,z=.756
  const baby=cradle(s,x,z,rock,smile,1.214)
  const news=over(1,.176,.793)
  const tell=beat(3,.174,.959)
  go(k,-1.266,.627,news,.639)
  go(m,1.592,.687,over(1,.618,.968),-.567)
  turn(k,.187,Math.max(beat(2,.211,.919,.764),tell))
  k.joy=.153+.271*news+.218*tell+.268*beat(5,.216,.913)
  k.nod+=.219*news-.264*tell
  k.lean+=.168*news-.177*tell
  k.tilt-=.084*tell
  for(const d of sides)arm(k,d,.592,1.144+.258*tell,.203,Math.max(tell,beat(1,.74,.973)),'open')
  grasp(k,1,baby.rim,hold)
  m.joy=.124+.301*news+.309*beat(5,.074,.832)
  m.tilt+=.137*news
  m.focus-=.211*beat(2)
  const caress=beat(6,.179,.93,.612)
  const come=step(6,1.029,-.454)
  go(m,1.358,1.16,come,-.891)
  m.lean+=.132*news+.144*caress
  m.nod+=.209*news+.149*caress
  both(m,.147,1.026,.344,beat(1,.496,.921),'hold')
  const target=baby.cheek.clone().add(V(.094,.053*cos(6.11*t),.007))
  grasp(m,-1,target,caress)
  grasp(m,1,baby.g.localToWorld(V(.838,.756,.404)),.987*caress)
  arm(m,-1,.14,1.067,.294,beat(5))
  halo(s,'giggle',baby.cheek,progress(5,1.511,.182),butter,9,.625)
  halo(s,'ding',baby.bell,progress(5,.801,-.533),gold,5,.344)
}
function door(s,open){
  const g=s.use('banquet door',g=>{
    const arch=(w,h,base)=>{
      const points=[[-w,base]]
      for(let j=0;j<=18;j++)points.push([-w*cos(pi*j/18),h+w*sin(pi*j/18)])
      points.push([w,base])
      return points
    }
    patch(g,0,0,-.226,arch(.965,1.944,0),'#e9c594')
    patch(g,0,0,-.202,arch(.849,1.946,0),'#472832')
    patch(g,0,0,-.181,arch(.763,1.931,0),'#55343a')
    const panels=[]
    for(const d of sides){
      for(let i=0;i<=7;i++)block(g,.878*d,.258*i,-.094,.258,.247,.292,i%2?'#f5dbad':'#f3d29b')
      const hinge=group(g,.732*d,0,.037)
      const slab=group(hinge)
      slab.scale.x=-d
      const edge=[[0,0]]
      for(let j=0;j<=9;j++)edge.push([.731-.731*cos(j*pi/18),1.927+.731*sin(j*pi/18)])
      edge.push([.729,0])
      patch(slab,0,0,0,edge,walnut,(o,a,r,l)=>{
        for(let i=0;i<4;i++)l('#865236',.023,[i*.187,0],[i*.187,2.645])
      })
      for(const y of [.371,1.76]){
        trim(slab,.154,y,.039,.477,.087,gold)
        disk(slab,.391,y,.049,.063,.063,button)
      }
      disk(slab,.558,1.072,.086,.071,.073,butter)
      panels.push(hinge)
    }
    for(let j=-5;j<=5;j++){
      const a=j*pi/11
      trim(g,.863*sin(a),1.967+.862*cos(a),-.017,.231,.251,j%2?linen:'#f1d7ae',-a)
    }
    return {panels}
  })
  inFrame(g,4.244,floor,-1.384,1.088)
  g.userData.parts.panels.forEach((m,i)=>m.rotation.y=sides[i]*1.553*open)
}
const button='#da9229'
function goldPlate(s,i,pos,k,light=0){
  const m=s.use('gold place '+i,g=>{
    const fold=folds(s.H,.984)
    disk(g,0,.062,0,.409,.409,'#b56f1a').rotation.x=-pi/2
    disk(g,0,.077,0,.425,.425,gold).rotation.x=-pi/2
    disk(g,0,.092,0,.396,.396,butter).rotation.x=-pi/2
    disk(g,0,.107,0,.351,.351,'#e99d2c',(o,a,r,l)=>{
      o('#ffd373',0,0,.323,.323)
      o('#fff4ab',-.17,.123,.052,.027)
    }).rotation.x=-pi/2
    const shine=group(g,-.201,.18,.168)
    glint(shine,0,0,0,.167,milk)
    glint(shine,-.117,.107,0,.071,butter)
    return {shine}
  })
  inFrame(m,...pos.toArray(),k*(1+.108*light))
  m.rotation.x=.289+.193*light
  m.userData.parts.shine.scale.setScalar(light)
  return m
}
function staff(s,o,dir=-1,amount=1){
  const step=o.walk.d/(o.size*o.scale*.351)
  const y=o.y
  const p=V(o.x+dir*.389*o.scale,y+.051*arc(step%1),o.z+.349)
  p.x+=.133*sin(pi*step)*Math.min(1,o.walk.total*1.437)
  const handle=p.clone().add(V(.054,1.021*o.scale,0))
  grasp(o,dir,handle,amount)
  s.after(()=>{
    const a=wrist(o,dir)
    const g=s.use('cane '+o.ch,g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,walnut,[[0,.034],[.532,.037],[.929,.054],[1.02,.067]])
      disk(g,.002,1.029,0,.111,.072,mahogany)
      trim(g,-.093,.991,0,.047,.096,walnut,.216)
      trim(g,0,.94,.063,.113,.029,butter)
    })
    const q=a.clone().sub(p)
    g.position.copy(p)
    g.scale.set(o.scale,q.length(),o.scale)
    g.quaternion.setFromUnitVectors(V(0,1,0),q.normalize())
  })
}
function invitations(s,wedding=false){
  const {step,progress,beat,at,t}=s
  const n=wedding?8:7
  const p=i=>s.sight((wedding?.098:.089)+i*(wedding?.1124:.1039),wedding?.501:.612,.134)
  const top=p(0).y+.054
  // A linen runner extends the printed table toward the audience.
  const table=s.use('state table '+n,g=>{
    const w=p(n-1).x-p(0).x+1.172
    const h=wedding?.619:1.008
    block(g,0,-h,0,w,h,.928,'#955027')
    board(g,0,0,.523,w+.153,1.057,wedding?'#efbb5a':'#ffe59d').rotation.x=-pi/2
    const cloth=board(g,0,-.416,.538,w+.147,.433,wedding?wine:'#bd3622',(o,a,r,l)=>{
      for(let j=0;j<n;j++){
        const x=(j-(n-1)/2)*w/n
        o('#922428',x,.233,.152,.143)
        l(gold,.018,[x-.089,.228],[x,.32],[x+.095,.226],[x,.121],[x-.089,.228])
      }
      for(const y of [.077,.367])r('#f3b44a',-w/2,y,w,.017)
    })
    for(const d of sides)block(g,d*(w/2-.181),-h-.048,.39,.201,h,.146,walnut)
    return {cloth}
  })
  inFrame(table,(p(n-1).x+p(0).x)/2,top,wedding?-.743:.118,1)
  const royal=[]
  for(let i=0;i<n;i++){
    const a=cast[i]
    const center=p(i)
    const t0=wedding?at(7)+5.376+i*.269:at(2)+2.177+i*.418
    const glow=arc(clamp((t-t0)/.811))
    const seat=wedding?1:step(1,1.351,.581+.337*i)
    const stand=wedding?0:step(3,.416,i*.543)
    const judge=wedding?0:beat(5,.034+.126*i,.088+.126*i,.271)
    const young=i===6,old=i===7
    const kind=old?1.011:young?1.218:1.357
    const k=kind*(wedding?.939:1)
    const y=top-(wedding?.691:.787)+.037*arc(seat)
    const u=.066*arc(seat)+.091*judge+.094*glow
    const o=actor(s,a,center.x*(wedding?1.166:1.083),wedding?-1.729:-.799,i>3?-.203:.208,k,y+u)
    o.y+=.213*(1-seat)
    o.seat=.446*(1-seat)
    o.lean+=.176*glow+.13*judge
    o.nod+=.245*judge-.157*glow
    o.tilt+=.073*sin(t*2.111+1.716*i)
    o.joy=.26+.157*glow+.271*judge
    if(!wedding){
      const happy=arc(progress(3,.89,.112+.527*i))
      o.tilt+=.131*happy
      const surprised=beat(4,.288+.056*(6-i),.576+.056*(6-i),.376)
      o.surprise=(.816+.099*cos(2.034*i))*surprised
      o.focus+=.274*step(4,.713,.051+.137*(6-i))
      turn(o,.773,step(4,.731,.116+.138*(6-i)))
      o.nod+=.116*step(6)
      o.sad=(.303+i*.057)*step(7)
      o.focus+=.133*step(4)-.09*stand
      arm(o,1,.529,1.327,.284,happy,'open')
      for(const dir of sides)arm(o,dir,.341,.846,.436,Math.max(glow,judge))
    }else{
      o.joy=.39+.366*glow
      if(old)staff(s,o,-1)
      if(old)arm(o,1,.619,1.195,.226,beat(9),'open')
      const v=progress(10,2.737,-.261+.097*i)
      wave(o,old?1:i%2?-1:1,v)
    }
    const dish=wedding?1:step(1,.361,.178+.513*i)
    goldPlate(s,i,V(center.x,top+.031+.173*arc(dish),wedding?-.388:.312),dish*1.051,Math.max(glow,judge))
    royal.push(o)
  }
  return royal
}
function banquet(s){
  const {t,step,at,beat,over}=s
  invitations(s)
  const unlock=step(4,.891,.009)
  const close=step(5,.856,1.961)
  door(s,unlock*(1-close))
  const reveal=step(4,.388,.798)
  if(reveal<=0)return
  const entry=step(4,5.286,.861)
  const j=actor(s,'j',4.307,-1.44,-.198,1.111)
  go(j,3.433,.944,entry,-.877)
  j.y+=.031*arc(entry)
  j.absent=reveal<.021
  const puzzled=step(5,.734,2.051)
  staff(s,j,-1)
  j.nod+=.103*entry-.177*puzzled
  j.sad=.854*puzzled
  j.lean+=.193*puzzled
  j.tilt-=.146*beat(6)
  j.look-=.242*beat(5)
  arm(j,1,.527,.994,.267,beat(6,.02,.848),'open')
  const think=over(7,.057,.854)
  j.focus+=.311*arc(think)
  j.nod+=.329*think
  j.shut=.771*beat(7,.384,.714)
  arm(j,1,.196,1.039,.216,beat(7))
}

function curtain(s,x,z,pull){
  const g=s.use('damask folds',g=>{
    const folds=[]
    block(g,0,3.734,0,1.963,.097,.099,walnut)
    for(const d of sides)disk(g,d*1.011,3.789,.046,.104,.113,gold)
    for(let i=-3;i<=3;i++){
      const strip=group(g,.204*i,0,.052+.047*cos(i*3.14))
      folds.push(strip)
      patch(strip,0,0,0,soft([[-.127,.006],[-.127,.581],[-.11,1.378],[-.13,2.269],[-.127,3.817],[.126,3.817],[.151,2.314],[.086,1.574],[.132,.751],[.17,.081],[.051,-.013]],1),i%2?'#ae2523':'#c94030',(o,a,r,l)=>{
        l('#832222',.02,[.076,.051],[.072,1.336],[.081,3.731])
        if(i%2===0)l('#df5d4a',.023,[-.087,.146],[-.066,1.289],[-.06,3.316])
      })
      disk(strip,.007,3.721,.079,.057,.061,gold)
    }
    trim(g,0,1.402,.141,1.473,.147,gold,.059)
    trim(g,0,1.351,.163,1.483,.032,butter,.061)
    ribbon(group(g,.631,1.403,.166),butter,.887)
    return {folds}
  })
  inFrame(g,x,floor,z,.942)
  for(const [i,m] of g.userData.parts.folds.entries()){
    const a=sin((s.t-s.at(s.page===3?6:4))*9.042+.434*i)
    m.rotation.z=.012*pull*a
    m.position.z=.052+.047*cos(i*3.14)+.046*pull*a
    m.position.x=.204*(i-3)+pull*.042*a
  }
}
function neglected(s){
  const {step,t,over,beat,at}=s
  const k=actor(s,'i',-1.339,.764,.576,1.097)
  const m=actor(s,'m',-2.84,.353,.638,1.106)
  const n=actor(s,'n',.168,.429,.636,1.206)
  const j=actor(s,'j',3.559,.639,-.942,1.161)
  door(s,0)
  const count=over(2,.036,.921)
  for(let i=0;i<7;i++){
    const spot=s.sight(.105+i*.1018,.459,-2.339)
    goldPlate(s,i,spot,1.023,arc(clamp(count*8.11-(6-i)*1.121)))
  }
  const seek=beat(2,.066,.871)
  j.yaw-=.18*seek
  j.nod+=.164+.109*seek+.34*beat(3,.681,.935)
  j.focus+=.47*cos(4.71*pi*count)*seek
  j.tilt+=.113*seek+.142*beat(3)
  j.lean+=.163+.137*seek
  j.sad=.927-.44*step(4)
  j.frown=true
  j.look=-.511-.486*cos(2*pi*count)
  staff(s,j)
  arm(j,1,.48,.956,.368,beat(3,.094,.791),'open')
  const sorry=beat(4,.301,.957,.668)
  k.surprise=.815*beat(4,.01,.126)
  k.sad=.622*step(1)
  k.lean+=.499*sorry
  k.nod+=.244*sorry
  k.down+=.079*sorry
  k.shut=.753*sorry
  k.tilt+=.104*beat(1)
  k.focus+=.164*step(2)
  both(k,.112,.989,.316,sorry,'hold')
  m.surprise=.75*beat(3,.148,.461)
  m.sad=.612*step(1)
  m.nod+=.146*sorry
  both(m,.151,1.171,.281,step(2),'hold')
  const worry=step(5,.638,.068)
  const sneak=step(6,2.757,.084)
  const peek=step(7,.623,-.648)
  const draw=step(6,.613,1.97)
  const x=1.976
  go(n,x,-.037,sneak,.249)
  n.x-=.622*peek
  n.lean+=.113*sneak
  n.toes=arc(sneak)
  n.sad=.793*worry-.39*peek
  n.tilt+=.151*worry+.196*peek
  n.focus+=.207*worry+.233*peek
  n.nod+=.13*worry-.211*peek
  n.look=1
  arm(n,1,.133,1.197,.317,worry*(1-draw))
  arm(n,-1,.392,.942,.307,arc(sneak),'open')
  const fold=arc(draw)+beat(7,.041,.294)*.37
  curtain(s,x,.637,fold)
  // Fingers curl around the nearer side of the cloth on the whispered line.
  grasp(n,1,V(x-.649,.987,.636),peek)
  arm(n,-1,.156,1.139,.306,beat(7))
  k.look-=.717*peek
  k.nod+=.117*peek
}

function giftToken(s,i,p,k,spin){
  const g=s.use('gift '+i,g=>{
    if(i===0){
      trim(g,.006,-.261,-.035,.11,.396,gold)
      disk(g,0,-.436,-.021,.074,.093,gold)
      disk(g,0,.098,0,.338,.393,button)
      disk(g,0,.098,.037,.295,.359,butter)
      disk(g,0,.098,.083,.247,.298,'#93d5ed',(o,a,r,l)=>{
        l('#def1ff',.039,[-.194,.011],[.026,.26])
        l('#def1ff',.017,[-.163,-.062],[-.016,.097])
      })
      for(const a of [0,1.621,pi,4.712])patch(g,.283*sin(a),.098+.36*cos(a),.113,petal(5,0,0,.077,.07,.11),gold)
    }else if(i===1){
      const pts=soft([[0,.148],[-.17,.343],[-.391,.294],[-.462,.117],[-.356,-.101],[0,-.411],[.367,-.109],[.467,.114],[.401,.299],[.183,.326]],2)
      patch(g,0,0,0,pts,'#d63622')
      patch(g,0,-.021,.046,pts.map(([x,y])=>[x*.704,y*.73]),pink)
    }else if(i===2){
      patch(g,0,0,0,soft([[-.459,-.413],[-.339,-.177],[-.477,-.047],[-.457,.189],[-.187,.371],[.164,.341],[.427,.222],[.477,.022],[.371,-.207],[.177,-.292],[-.159,-.266]],1),linen)
      patch(g,.016,.044,.062,petal(6,0,0,.224,.208,.321),gold)
      disk(g,.016,.044,.106,.091,.09,button)
    }else if(i===3){
      for(const d of sides){
        const shoe=group(g,d*.183,0,0)
        shoe.rotation.z=-d*.201
        patch(shoe,0,0,0,soft([[-.097,-.373],[-.189,-.19],[-.127,.147],[-.143,.334],[0,.389],[.162,.361],[.137,.098],[.191,-.17],[.112,-.377]],1),moss)
        disk(shoe,0,.164,.039,.114,.191,linen)
        ribbon(group(shoe,0,-.102,.096),linen,.635)
      }
    }else if(i===4){
      const note=group(g)
      note.rotation.z=-.079
      disk(note,-.179,-.197,.021,.206,.16,'#1967b9').rotation.z=.441
      trim(note,-.026,.126,0,.08,.627,'#2374c9')
      patch(note,0,.407,.024,soft([[-.066,.069],[.168,.014],[.283,-.091],[.255,-.217],[.167,-.126],[-.036,-.084]]),'#2374c9')
      patch(note,.277,-.151,.021,petal(5,0,0,.154,.159,.17),gold)
    }else{
      const flute=group(g)
      flute.rotation.z=.749
      const fold=folds(s.H)
      fold(flute,0,0,0,'#732e84',[[-.59,.077],[.337,.079],[.591,.087]])
      for(const y of [-.552,.336,.448])fold(flute,0,y,0,'#9e52ae',[[0,.099],[.049,.102]])
      for(let j=0;j<6;j++)disk(flute,0,-.364+.107*j,.089,.027,.028,linen)
    }
  })
  inFrame(g,...p.toArray(),k,spin,i===0?.317*sin(6.07*s.now):.088)
}
function baton(s,o,dir,high,sweep,action=null){
  arm(o,dir,.374+.101*high,.762+.552*high+.074*sweep,.257,1,'hold')
  s.after(()=>{
    const p=wrist(o,dir)
    const angle=.21+.491*high+.289*sweep
    const tip=p.clone().add(V(.582*dir*sin(angle),.582*cos(angle),.137))
    cord(s,'hazel '+o.ch,p,tip,.035,walnut)
    if(action)action(tip)
  })
}
function mobile(s,x,z,appear){
  for(let i=0;i<6;i++){
    const w=appear(i)
    if(w<=0)continue
    const a=i*pi/5
    const star=s.use('star fragment '+i,g=>{
      glint(g,0,0,0,.199,colors[i])
      glint(g,0,0,.032,.094,shade(colors[i],1.641))
    })
    const n=sin(3.847*s.now+.897*i)
    inFrame(star,x-.936*cos(a),2.291+.464*sin(a)+.063*n,z,w*(.953+.236*n),.119*n)
  }
}
function blessings(s){
  const {step,beat,at,t,progress}=s
  const x=.849
  const baby=cradle(s,x,.722,.266*sin(2.221*t),.46*beat(9,.294,.894),1.147)
  const m=actor(s,'m',3.697,.073,-.699,1.122)
  const k=actor(s,'i',2.438,.261,-.472,1.087)
  m.joy=.441;k.joy=.365
  m.focus-=.309
  k.focus-=.341
  const half=step(2,1.13,.063)
  m.tilt+=.119*half
  k.nod+=.217*half
  both(m,.122,.972,.356,half,'hold')
  const arch=step(9,1.841,.107)
  mobile(s,x,.771,i=>step(9,.463,-.009+.149*i))
  m.joy+=.334*arch
  k.joy+=.386*arch
  k.nod-=.291*arch
  // The waiting line walks along the back of the stage. The returning line
  // takes the front path. Nobody walks through the next speaker.
  for(let i=0;i<6;i++){
    const line=i+3
    const t0=at(line)
    const next=i===5?s.until(line)+1.411:at(line+1)
    const light=clamp((t-t0-1)/1.984)
    const approach=step(line,1.481,-.497)
    const settle=ease(t,t0+1.683,Math.min(t0+3.553,next+1.044))
    const show=step(line,.544,.343)*(1-ease(t,t0+1.621,t0+2.081))
    const up=beat(2,.036+i*.114,.201+i*.114,.223)
    const call=arc(progress(line,.638,.656))
    const ch=cast[i]
    const stage=V(-1.089,floor,.572)
    const perch=V(-4.109+(i%3)*1.121,i<3?floor:floor+.791,i<3?1.272:-1.126)
    const initialX=-1.146-i*.788
    const o=actor(s,ch,initialX-.231,-1.319,.579,1.073)
    go(o,initialX,-1.319,step(1,2.363,.127+.253*i),.653)
    for(let j=0;j<i;j++)go(o,initialX+.788*(j+1),-1.319,step(j+3,1.132,-.281),.453)
    go(o,stage.x,stage.z,approach,.571)
    o.y+=.796*(1-ease(approach,.213,.893))
    jump(o,approach,.232)
    o.x+=.19*arc(approach)
    // On completing a blessing the fairy moves away on a separate arc.
    go(o,perch.x,perch.z,settle,.633)
    if(i>=3){
      o.y+=.791*ease(settle,0,.492)+.774*arc(settle)
      jump(o,settle,.139)
    }
    o.z+=(i<3?.529:-.638)*arc(settle)
    o.scale*=1+.152*arc(progress(line,2.389,-.053))
    o.nod+=.114*show-.154*arc(light)
    o.focus+=.173+.217*show
    o.tilt-=.121*up+.083*show
    o.joy=.241+.418*show+.302*arch
    arm(o,-1,.563,.996,.162,show,'open')
    baton(s,o,1,Math.max(up,.82*show),call,tip=>{
      if(light>0&&light<1){
        const appear=ease(light,0,.242)
        const leave=ease(light,.767,1)
        const gift=tip.clone().lerp(V(x+.049,2.287+.793*light,1.394),ease(light,0,.357))
        gift.y+=.061*sin(light*6)
        const spin=i===0?-.127-.13*cos(light*pi):.14*sin(7*light)
        giftToken(s,i,gift,1.151*appear*(1-leave),spin)
        halo(s,'spell '+ch,tip.clone().add(V(.099,.06,0)),clamp(light*2.29),colors[i],5,.243)
        sparks(s,'gift '+ch,gift,light,.616,6)
      }
    })
    const look=arc(progress(line,2.122,.173))
    k.tilt+=.087*look
    m.nod-=.119*look
    arm(k,1,.409,.941,.23,look)
  }
  for(let i=-1;i<4;i++){
    const riser=s.use('gallery '+i,g=>{
      block(g,0,0,0,1.136,.757,.834,mahogany)
      block(g,0,.721,0,1.149,.089,.876,walnut)
      trim(g,0,.66,.422,1.143,.064,gold)
    })
    inFrame(riser,-4.612+i*1.121,floor,-1.131)
  }
  halo(s,'dream',baby.cheek,progress(9,1.174,.728),butter,8,.441)
}

function spokes(parent,r,n,thickness){
  const rotor=group(parent)
  for(let i=0;i<n;i++){
    const a=i*pi/n
    trim(rotor,0,0,0,r*1.963,thickness*.583,'#86502e',a)
  }
  for(let j=0;j<24;j++){
    const a=j*pi/12
    trim(rotor,r*cos(a),r*sin(a),.023,thickness,r*.279,walnut,a)
    trim(rotor,(r-.012)*cos(a),(r-.012)*sin(a),.053,.036,r*.281,'#a9683b',a)
  }
  disk(rotor,0,0,.063,r*.216,r*.216,mahogany)
  disk(rotor,0,0,.116,r*.092,r*.092,button)
  return rotor
}
function wheel(s,key,p,k,angle,yaw=0,roll=0){
  const g=s.use('spinning wheel '+key,g=>{
    const fold=folds(s.H)
    for(const d of sides){
      block(g,d*.563,.03,-.133,.103,.596,.136,walnut).rotation.z=-.179*d
      trim(g,d*.614,.296,.167,.131,.622,mahogany,-.164*d)
      trim(g,d*.611,.274,.194,.034,.53,walnut,-.164*d)
    }
    block(g,0,.483,.019,1.594,.128,.487,walnut)
    trim(g,0,.548,.281,1.637,.091,mahogany)
    trim(g,0,.267,.124,1.174,.084,walnut)
    trim(g,.282,.918,-.094,.125,.823,walnut,-.044)
    const disc=spokes(g,.584,4,.104)
    disc.position.set(.303,1.209,.128)
    const pin=group(g,-.537,.587,.079)
    pin.rotation.z=.338
    fold(pin,0,0,0,walnut,[[0,.073],[.518,.064]])
    for(let i=0;i<6;i++){
      const a=fold(pin,0,.197+i*.042,0,linen,[[0,.111+.014*cos(i)],[.036,.128]])
      a.rotation.z=.157*sin(i)
    }
    fold(pin,0,.485,0,'#a3a5a8',[[0,.044],[.27,.011]])
    for(const y of [.132,.453])disk(pin,0,y,0,.154,.055,mahogany)
    disk(g,.279,.548,.328,.036,.041,button)
    return {disc,pin}
  })
  inFrame(g,...p.toArray(),k,roll,yaw)
  const {disc,pin}=g.userData.parts
  disc.rotation.z=angle
  return {g,tip:pin.localToWorld(V(0,.758,0)),spool:pin.localToWorld(V(.047,.342,.093)),knob:disc.localToWorld(V(.358,.017,.113))}
}
function wagon(s){
  const {step,at,beat,t,progress}=s
  const away=step(8,4.884,.466)
  const fetch=step(7,3.591,.263)
  const x=1.153-1.343*fetch-8.611*away
  const jostle=.088*arc(fetch)+.073*arc(away)
  const y=.889+jostle*Math.abs(sin(11.328*t))
  const r=actor(s,'r',-2.174+x,.801,-1.102,1.071)
  const q=actor(s,'s',2.137+x,.537,-.693,1.025)
  for(const [i,o] of [r,q].entries()){
    o.walk=away>0?{d:8.611*away,total:8.611,dir:-1.571}:{d:1.343*fetch,total:1.343,dir:-1.571}
    o.lean+=.07+.129*arc(away)
    o.tilt+=jostle*.707*sin(10.33*t+.217*i)
    o.absent=o.x<-6.149
    o.nod+=.194*(1-away)
    o.focus-=.211
  }
  const g=s.use('linen wagon',g=>{
    block(g,0,-.136,0,2.971,.137,1.004,walnut)
    for(const d of sides){
      block(g,d*1.354,-.046,0,.092,.512,.883,'#b5642e')
      for(let j=0;j<2;j++)block(g,0,-.015+.213*j,.46,2.787,.197,.116,j?'#bb753e':'#c98947')
      for(let j=-1;j<=1;j++)disk(g,1.269*d,.052+.211*(j+1),.54,.028,.033,butter)
    }
    const rotors=sides.map(d=>{
      const m=spokes(g,.361,4,.072)
      m.position.set(d*.946,-.382,.486)
      return m
    })
    return {rotors}
  })
  const z=.237
  inFrame(g,x,y,z,1)
  for(const m of g.userData.parts.rotors)m.rotation.z=(1.343*fetch+8.611*away)/.364
  const load=step(7,1.131,2.603)
  const deliver=step(7,1.033,3.747)
  for(const i of [0,-1])wheel(s,'collected '+i,V(x+.882*i,y+.003,z+.033*i),.643,.461*i+sin(9.184*t)*jostle,i*.269,.036*i+jostle*sin(t*13.606+2.3*i))
  const h=V(x+1.354,y+.142,z+.237)
  const front=V(x-1.368,y+.146,z+.456)
  const reach=step(7,.661,1.727)*(1-step(7,.737,4.317))

  const bend=step(7,.586,1.928)*(1-load)
  turn(q,-.851,reach)
  q.lean+=.324*bend+.149*reach
  q.nod+=.12*reach
  q.down+=.347*bend
  q.focus-=.178*reach
  const loose=V(2.316,floor,1.022)
  const raised=loose.clone().lerp(V(1.73,.866,1.06),load)
  const base=V(x+.876,y+.017,z+.151)
  raised.lerp(base,deliver)
  raised.y+=.191*arc(deliver)
  // Follow the spindle right up to the wagon instead of reaching from
  // a fixed mark a full arm's length outside the cart.
  q.x=mix(q.x,raised.x+.638,reach)
  q.z=mix(q.z,raised.z-.331,reach)
  q.down+=.122*bend
  const bar=h.clone().add(V(.398,.066,.082))
  for(const dir of sides){
    const grip=bar.clone().add(V(0,0,dir*.168))
    grip.lerp(raised.clone().add(V(.229+.178*dir,.336,.063+dir*.094)),reach)
    grasp(q,dir,grip)
  }
  s.after(()=>{
    wheel(s,'collected 1',raised,.643,.047+sin(8*t)*jostle,.213*deliver,.046*arc(load)+.019*deliver)
  })
  arm(r,1,.411,.891,.031,1,'hold')
  s.after(()=>{
    cord(s,'towbar',front,wrist(r,1),.081,walnut)
    cord(s,'side handle',h,bar,.069,walnut)
    cord(s,'push bar',bar.clone().add(V(0,0,-.219)),bar.clone().add(V(0,0,.219)),.069,walnut)
  })
  const unresolved=step(8,.968,2.486)
  if(unresolved>0){
    const top=s.sight(.501,.324,-.374)
    const p=V(2.937,2.127,.023)
    const point=top.clone().lerp(p,unresolved)
    const m=s.use('tower cutaway',g=>{
      disk(g,0,0,0,1.293,1.293,walnut)
      disk(g,0,0,.043,1.242,1.242,gold)
      disk(g,0,0,.061,1.179,1.179,'#ad9478',(o,a,r,l)=>{
        for(let i=-3;i<=3;i++){
          const w=.327*i
          l('#6d5038',.023,[-1.2,w],[1.2,w])
          for(let j=-2;j<=2;j++)l('#6f5644',.016,[j*.64+.289*(i%2),w],[j*.64+.289*(i%2),w+.336])
        }
      })
      disk(g,.066,.434,.08,.324,.483,'#a7dbf3')
      trim(g,0,.127,.115,.877,.139,'#e3c9ac')
      trim(g,0,-.752,.157,1.839,.101,mahogany)
    })
    inFrame(m,...point.toArray(),unresolved)
    cord(s,'tower ray',top,point,.027*unresolved,gold)
    wheel(s,'forgotten',point.clone().add(V(-.367,-.697,.284).multiplyScalar(unresolved)),.612*unresolved,-t*1.716)
    const g=actor(s,'h',point.x+.515*unresolved,point.z+.309*unresolved,-.791,.601*unresolved,point.y-.709*unresolved)
    g.focus-=.287
    g.nod+=.127
    g.tilt=.069*sin(t*3.917)
    for(const d of sides)arm(g,d,.199,.984+.078*sin(4.72*t+d*.76),.391,1)
    halo(s,'top light',top,progress(8,1.184,2.331),butter,9,.358)
  }
}
function spell(s){
  if(s.plate==='sb_bg_outside_v2'){wagon(s);return}
  const {at,t,beat,progress,step,over}=s
  const x=-.176
  const crib=cradle(s,x,.791,.132*sin(2.22*t),0,1.058)
  const k=actor(s,'i',1.164,-.347,-.723,1.093)
  const m=actor(s,'m',2.398,-.321,-.892,1.039)
  const j=actor(s,'j',-1.784,.466,.741,1.087)
  const n=actor(s,'n',3.429,-.117,-.864,1.282)
  const curse=step(2,1.821,.36)
  const threaten=beat(2,.138,.941)
  const promise=step(5,1.426,.113)
  const attack=curse*(1-promise)
  const come=step(4,2.494,.177)
  curtain(s,3.977,.526,.721*arc(come))
  go(k,1.984,-.341,step(4,1.13,.756),-.596)
  go(m,3.036,-.389,step(4,1.02,.487),-.822)
  const spindle=wheel(s,'nursery',V(-3.632,floor,.47),1.14,-(t-at(1))*.241-8.583*curse)
  halo(s,'spindle',spindle.tip,progress(2,.916,.893),grape,9,.481)
  j.sad=.826-.349*curse
  j.angry=.609*threaten
  j.nod+=.114*attack+.213*promise
  j.focus+=.269
  j.lean+=.141+.133*threaten
  j.tilt+=.103*sin(8.133*t)*beat(1)
  staff(s,j,-1)
  arm(j,1,.518,1.26+.145*threaten,.247,beat(2,.111,.941),'point')
  j.shut=.773*beat(5,.449,.869)
  const shock=beat(3,.048,.631)
  for(const [i,o] of [k,m].entries()){
    const scare=beat(3,.063+i*.133,.339+i*.118)
    o.focus-=.296*attack
    o.sad=.64*attack
    o.tilt+=.081*shock*sin(17.191*t+i*1.221)
    o.nod+=.229*curse-.153*promise
    startle(o,scare)
    both(o,.198,1.109,.319,step(3,.582,.816)*(1-step(6)),'hold')
    o.joy=.33*promise
  }
  go(n,1.008,1.186,come,-.709)
  n.toes=arc(come)
  n.nod+=.142-.179*promise
  n.focus-=.212
  n.tilt+=.138*(1-come)
  n.sad=.527*(1-come)
  n.joy=.343*promise
  if(come>.039)baton(s,n,-1,.37+.629*beat(5,.012,.888),arc(progress(5,.891,-.421)),tip=>{
    const u=progress(5,1.164,-.213)
    const q=tip.clone().lerp(crib.cheek,u)
    q.y+=.484*arc(u)
    sparks(s,'blue blessing',q,u,.319,8)
    halo(s,'life',tip,progress(5,1.178,.023),sky,12,.421)
    sparks(s,'baby',crib.cheek,progress(5,1.739,1.079),.73,13)
  })
  const order=beat(6,.097,.938)
  k.angry=.677*order
  arm(k,-1,.672,1.141,.134,order,'point')
  k.tilt-=.11*order
  k.nod-=.254*order
  k.focus-=.373*order
  const count=step(5,.558,.943)*(1-step(6,.553,-.681))
  if(count>0){
    const p=V(.039,3.067+.107*sin(5.246*t),.961)
    clockFace(s,'century',p,.992*count,60*over(5,.244,.839))
    for(let i=0;i<8;i++){
      const a=i*pi/4
      const ray=s.use('blue ray '+i,g=>glint(g,0,0,0,.104,sky))
      inFrame(ray,p.x+.887*sin(a),p.y+.734*cos(a),p.z,count)
    }
  }
  dim(s,.266*attack,'#30203d')
}

// Each recorded footfall lands on one of eleven separate limestone treads.
// Pick the lower of the two reachable hip heights throughout weight transfer.
function steps(s,z0=1.112){
  const P=[]
  for(let j=0;j<=21;j++){
    const z=z0-.111*j
    const a=s.sight(.082+.0374*j,.796-.0376*j,z)
    P.push(a)
    const g=s.use('tower tread '+j,g=>{
      block(g,0,-.271,0,.512,.27,1.038,j%2?'#d4b28e':'#dfc299')
      block(g,0,-.068,0,.523,.067,1.053,'#f6ddba')
      trim(g,0,-.251,.524,.507,.021,'#bc936d')
    })
    inFrame(g,...a.toArray(),1)
    if(!j){
      const base=s.use('tower first riser',g=>block(g,0,0,0,.469,a.y-.23,.965,'#c3a481'))
      inFrame(base,a.x,.017,z)
    }
  }
  return P
}
function climb(s,l,P){
  const pace=(s.t-s.at(3)+.958)/.302
  const walk=clamp(pace/12)*12
  const i=Math.min(11,Math.floor(walk)),u=walk-i
  const k=l.size*l.scale
  const a=P[Math.max(0,i-1)],b=P[i],c=P[Math.min(11,i+1)]
  const angle=Math.atan2(c.x-a.x,c.z-a.z)
  const ahead=c.clone().sub(a).setY(0).normalize()
  const mid=a.clone().lerp(b,.5).lerp(b.clone().lerp(c,.5),u)
  const lean=sin(pi*u)
  mid.addScaledVector(ahead,-.019*lean)
  l.x=mid.x;l.z=mid.z
  l.yaw=angle
  l.look=1
  l.lean+=.107*lean
  l.tilt+=.047*lean*(i%2?-1:1)
  l.nod-=.081+.038*lean
  l.resting=.507-.253*ease(pace,11.173,12)
  const outward=V(cos(angle),0,-sin(angle))
  let high=Infinity
  const m=l.obj.rig.measure
  l.supports=sides.map((d,index)=>{
    const move=index===i%2
    const p=b.clone()
    let pitch=0
    if(move){
      const across=ease(u,.12,.91)
      p.copy(a).lerp(c,across)
      p.y=mix(a.y,c.y,ease(u,0,.759))+.135*arc(u)
      pitch=.151*lean*cos(pi*u)
    }
    const lateral=d*m.stance*k
    const goal=V(p.x-mid.x,0,p.z-mid.z)
    high=Math.min(high,p.y+k*m.ankle+Math.sqrt(Math.max(.018,((m.shin+m.thigh-.0006)*k)**2-goal.lengthSq())))
    p.addScaledVector(outward,lateral)
    const z=goal.dot(ahead)
    arm(l,d,.358,.768-.041*lean,.136-.677*z,1)
    return {p,pitch}
  })
  l.y=high-m.hip*k
}
function ascending(s){
  const {step,t,at,over,beat,progress}=s
  const P=steps(s)
  const p=actor(s,'l',-.456,1.397,.671,1.039)
  const crown=actor(s,'i',2.643,.098,.841,1.047)
  const m=actor(s,'m',1.144,.303,-.789,1.019)
  for(const [i,o] of [crown,m].entries()){
    const exit=step(1,4.716,.891+i*.434)
    go(o,o.x+5.739,o.z+.277,exit,1.301)
    o.absent=o.x>6.155
    wave(o,-1,progress(1,2.636,.488+.343*i))
    o.focus-=.476*(1-exit)
    o.joy=.536
  }
  wave(p,1,progress(1,3.118,1.287))
  p.focus+=.049
  p.joy=.313+.419*beat(1,.247,.531)
  const to=step(2,3.74,-.193)
  go(p,P[0].x,P[0].z,to,1.793)
  p.y=mix(floor,P[0].y,to)
  const look=step(2,.843,3.148)
  p.nod-=.136*look
  p.focus-=.47*look
  const start=at(3)-.958
  if(t>start){
    climb(s,p,P)
    const end=step(3,.716,2.824)
    p.focus+=.023*end
    p.nod-=.141*end
    arm(p,1,.412,1.283,.281,end,'open')
  }
}
function spindleRoom(s){
  const {t,at,step,beat,over,progress}=s
  const isFirst=s.page===6
  const ask=isFirst?beat(5,.123,.962):0
  const h=actor(s,'h',2.149,.039,-.726,1.014)
  const l=actor(s,'l',isFirst?-3.87:-1.286,.618,.962,1.143)
  l.focus+=.296
  const surprise=isFirst?0:step(4,.541,-.386)
  const spin=isFirst?-(t-at(4))*2.77-5.133*over(7,.113,.831):-29.34-2.111*(Math.min(t,at(3)+2.719)-at(1))
  const rotary=wheel(s,'loft',V(.457,floor,.783),1.093,spin)
  const rise=isFirst?0:step(6,.816,-.411)
  h.z+=.99*rise
  h.x-=.128*rise
  seat(s,2.149,.039,h,1-rise,walnut,.872,-.479)
  h.focus-=.187
  h.nod+=.23-.362*surprise
  h.lean+=.133-.231*rise
  const answer=isFirst?beat(6,.051,.851):0
  h.tilt+=.122*answer
  h.joy=.335*answer
  h.surprise=.853*surprise
  h.sad=.413*rise
  const work=(1-surprise)*(1-.429*answer)
  const draw=.096+.114*sin(spin*.68)
  arm(h,-1,.458,.942-.218*draw,.433,work,'hold')
  arm(h,1,.054,1.044+draw,.329,work,'hold')
  s.after(()=>{
    const p=wrist(h,-1),q=wrist(h,1)
    if(work>.243){
      cord(s,'flax',rotary.spool,p,.026,linen)
      cord(s,'twist',p,q,.03,milk)
    }
  })
  if(isFirst){
    const enter=step(4,3.964,-.018)
    go(l,-1.286,.618,enter,.954)
    l.nod+=.181*enter
    l.tilt+=.178*ask
    arm(l,1,.583,.932,.303,ask,'open')
    const lengths=step(7,.663,.301)
    const lift=over(7,.123,.517)
    for(let i=0;i<3;i++){
      const u=step(7,.372,.613+i*.226)
      if(!u)continue
      const x=-.672+i*.642
      const top=V(x,3.697,-.623)
      const end=top.clone().add(V(.041*sin(t*4+i),-(.463+i*.468+.062*cos(t*5.611+i))*u,0))
      const bobbin=s.use('thread spool '+i,g=>{
        const fold=folds(s.H)
        fold(g,0,0,0,walnut,[[-.11,.079],[.139,.079]])
        for(const d of sides)disk(g,0,d*.117,.01,.113,.041,wood)
        for(let j=-1;j<=1;j++)disk(g,0,.048*j,.043,.099,.039,linen)
      })
      inFrame(bobbin,...top.toArray(),u)
      const tie=s.use('flax knot '+i,g=>disk(g,0,0,0,.069,.067,i===2?gold:linen))
      inFrame(tie,...end.toArray(),u)
      cord(s,'flax measure '+i,top,end,.034,linen)
      if(i===2)halo(s,'long thread',end,progress(7,1.19,2.252),gold,6,.261)
    }
    h.nod-=.517*lengths
    l.nod-=.584*lengths
    l.focus-=.144*lift
    point(l,1,beat(7,.417,.864),.203)
  }
  return {h,l,rotary}
}
function ascent(s){
  if(s.plate==='sb_bg_stairs')ascending(s)
  else spindleRoom(s)
}

function prick(s){
  const {t,at,step,beat,over,progress}=s
  if(s.plate==='sb_bg_bedroom_v2'){
    const lift=1-step(8,1.764,-.263)
    const o=bedroom(s,0,lift)
    const m=actor(s,'m',-2.981,.414,.563,1.18)
    const i=actor(s,'i',.543,.395,-.584,1.174)
    for(const [idx,v] of [m,i].entries()){
      const dir=idx?-1:1
      const pet=step(9,.74,-.243+idx*.702)
      v.sad=.832
      v.nod+=.227+.221*pet+.106*arc(lift)
      v.lean+=.121*(1-lift)+.113*arc(lift)
      v.yaw+=dir*.124*pet
      v.focus+=dir*.262
      v.cry=.691*pet
      for(const d of sides)arm(v,d,.219,.795+.371*lift,.421,1-pet,'hold')
      if(idx)arm(v,1,.031,1.271,.271,pet)
      else arm(v,-1,.121,1.117,.357,pet)
    }
    s.after(()=>{
      const cradle=head(o,-.177,.263,.071)
      const foot=o.obj.root.localToWorld(V(-.074,.021,.078))
      grasp(m,1,cradle,1)
      grasp(i,-1,foot,1-step(8,.962,1.387))
      m.obj.pose(t,m)
      i.obj.pose(t,i)
    })
    return
  }
  const {l,h,rotary}=spindleRoom(s)
  const ask=beat(2,.017,.96)
  l.nod+=.185*beat(1,.119,.721)
  l.tilt+=.089*ask
  l.joy=.331*ask
  const close=step(3,1.737,.051)
  const extend=step(3,1.707,3.13)
  const hit=step(4,.131,-.349)
  const cry=beat(4,.016,.344,.416)
  const drowse=step(4,1.228,.714)
  const stagger=step(5,1.545,-.45)
  const sink=step(5,2.347,.185)
  const rest=step(5,2.253,1.623)
  const call=step(6,.762,.541)
  const rescue=step(7,.693,.632)
  go(l,-1.021,.979,close,.706)
  l.focus+=.249*close-.46*stagger
  l.nod+=.129*extend*(1-hit)
  l.surprise=.284*ask+.931*cry
  l.lean+=.147*close-.276*cry+.097*drowse
  arm(l,-1,.209,1.215,.301,ask,'hold')
  arm(l,1,.183,1.168,.347,ask,'open')
  if(extend){
    const finger=rotary.tip.clone().add(V(-.109,.014,.03))
    const bound=V(-.304,1.296,.304).multiplyScalar(l.size*l.scale)
    bound.applyAxisAngle(V(0,1,0),l.yaw)
    const pull=V(l.x,l.y,l.z).add(bound)
    pull.x+=.192
    const flinch=step(4,.343,-.363)
    grasp(l,1,finger.lerp(pull,flinch),extend*(1-sink))
    if(sink<1)l.signs[1]=hit>.112?'hold':'point'
    arm(l,-1,.56,.768,.121,extend*(1-flinch))
    if(flinch)arm(l,-1,.029,1.131,.283,flinch*(1-sink))
  }
  const sting=progress(4,.921,-.435)
  if(sting>0&&sting<1){
    halo(s,'prick',rotary.tip,sting,butter,7,.305)
    const star=s.use('single pinprick',g=>glint(g,0,0,0,.164,milk))
    inFrame(star,...rotary.tip.toArray(),arc(sting),sting*2)
  }
  l.sad=.68*hit*(1-rest)
  l.shut=Math.max(.752*cry,drowse*.512,step(5,.713,.092))
  l.nod+=.286*drowse+.36*sink-.65*rest
  l.sleep=sink
  if(stagger)go(l,-1.547,1.273,stagger,.066,-.816)
  if(sink){
    const curl=arc(sink)
    l.y-=.17*curl
    l.roll=.368*sink+1.103*rest
    l.rotationOrder='ZXY'
    l.yaw=mix(l.yaw,.133,sink)
    l.x+=.605*sin(l.roll)
    l.y+=.252*rest
    l.resting=.531*curl
    l.lean*=1-rest
    both(l,.13,1.065-.156*sink,.311,sink,'hold')
  }
  const shock=beat(6,.016,.293)
  startle(h,shock)
  turn(h,-.358,call*(1-rescue))
  h.focus-=.352*call
  h.tilt+=.093*shock
  h.nod+=.34*sink-.573*call+.483*rescue
  if(call){
    arm(h,1,.037,1.295,.314,call*(1-rescue),'open')
    arm(h,-1,.523,1.442+.131*sin(7*t),.154,call*(1-rescue),'open')
  }
  const pick=step(7,1.123,1.901)
  l.y+=.816*pick
  l.z-=.26*pick
  if(t<at(7)-1.46)return
  for(let i=0;i<2;i++){
    const near=step(7,2.334+i*.363,-1.114+.221*i)
    const v=actor(s,i?'m':'i',i?-6.48:-5.668,i?.377:-.207,1.277,1.099)
    const aid=step(7,.696,1.006+.433*i)
    go(v,i?-2.914:-1.077,i?.723:.604,near,i?.524:-.478)
    v.absent=v.x<-5.143
    v.run=1
    v.sad=.864*near
    v.lean+=.342*aid-.245*pick
    v.nod+=.324*aid-.136*pick
    v.down+=.39*aid-.359*pick
    both(v,.204,.747+.34*pick,.392,aid)
    s.after(()=>{
      const target=i?head(l,-.066,.017,-.14):l.obj.root.localToWorld(V(-.041,.32,-.173))
      grasp(v,i?1:-1,target,aid)
      v.obj.pose(t,v)
    })
  }
}
const plum='#942a51',coral='#ce4264'
function bedroom(s,up=0,lift=0){
  const x=-.974,z=.752
  const g=s.use('rose four poster',g=>{
    const fold=folds(s.H,.719)
    // Four ball finials, tassels and a scalloped cloth of gold above the bed.
    for(const d of sides){
      for(const a of sides){
        const w=d*1.552,v=.647*a
        const y=a<0?3.371:d<0?.987:.896
        fold(g,w,0,v,walnut,[[0,.132],[.101,.108],[.407,.076],[.526,.116],[y,.093]])
        fold(g,w,y,v,mahogany,[[-.048,.136],[.026,.129],[.089,.068],[.14,.114],[.233,.08],[.253,.009]])
        for(const r of [y-.057,.121])fold(g,w,r,v,gold,[[-.021,.112],[.021,.112]])
      }
      const h=d<0?1.423:.918
      block(g,d*1.507,.413,.013,.141,h-.413,1.234,walnut)
      // Tied drapes, with individual cut folds catching the edge light.
      for(let j=0;j<3;j++){
        const dx=d*(1.173+.218*j)
        const panel=group(g,dx,.923,-.604+.034*j)
        const shape=[[-.159,0],[-.271,.214],[-.077,.712],[-.296,2.364],[.284,2.375],[.078,.72],[.264,.083],[.174,-.004]]
        patch(panel,0,0,0,soft(shape,1),[coral,'#ab2b52','#e96173'][j],(o,a,r,l)=>{
          l('#f3939079',.052,[-.1,.047],[-.016,.617],[-.102,2.169])
          l('#891f4e77',.032,[.124,.055],[.029,.62],[.121,2.14])
        })
      }
      trim(g,d*1.392,1.623,-.439,.577,.114,gold,.158*d)
      disk(g,d*1.102,1.57,-.405,.094,.093,butter)
      for(let k=0;k<2;k++){
        const a=group(g,d*(1.072+.12*k),1.534,-.409)
        a.rotation.z=.149*d*(k?1:-1)
        trim(a,0,-.163,.05,.027,.332,butter)
        fold(a,0,-.302,.061,gold,[[-.16,.091],[-.054,.052],[0,.018]])
      }
    }
    for(const a of sides){
      block(g,0,.386,.514*a,3.113,.251,.186,walnut)
      trim(g,0,.483,.622*a,2.923,.029,mahogany)
    }
    fold(g,0,.623,0,linen,[[-.057,1.486,.606],[.021,1.526,.629],[.161,1.529,.629],[.223,1.489,.613]])
    trim(g,0,.721,.642,3.021,.031,'#dbaa70')
    const pillow=fold(g,-.938,.941,.009,milk,[[-.149,.481,.468],[-.02,.617,.46],[.107,.557,.43],[.166,.462,.369]])
    pillow.rotation.z=-.179
    block(g,0,3.209,-.207,3.284,.107,1.047,walnut)
    board(g,0,3.134,.362,3.389,.237,gold)
    for(let j=-2;j<=2;j++){
      const v=group(g,.644*j,3.204,.386)
      const dye=j%2?'#f5b02a':'#ffd459'
      patch(v,0,0,0,soft([[-.397,.072],[-.301,-.168],[0,-.272],[.31,-.165],[.393,.082]],2),dye,(o,a,r,l)=>{
        l('#d0881a',.023,[-.341,-.004],[-.211,-.151],[0,-.192],[.198,-.137],[.356,.005])
      })
      disk(v,.322,-.085,.038,.046,.048,butter)
    }
    for(const d of sides)disk(g,d*1.676,3.232,.406,.083,.08,mahogany)
  })
  inFrame(g,x,floor,z)
  // A hinged quilt rolls back toward the footboard as the child sits up.
  const duvet=s.use('rose quilt',g=>{
    const fold=folds(s.H,.673)
    const valance=patch(g,0,0,.743,soft([[0,.387],[-.071,.723],[.022,1.251],[.137,1.389],[1.463,1.314],[1.495,.536],[1.346,.421]],1),pink,(o,a,r,l)=>{
      for(const y of [.492,.557,1.23])l('#ffbfaa',.026,[.043,y],[.828,y+.064],[1.411,y])
      for(let i=0;i<5;i++)for(let j=0;j<2;j++){
        const x=.141+.281*i,y=.705+.328*j
        l('#d64a6559',.029,[x-.121,y],[x,y-.099],[x+.121,y],[x,y+.095],[x-.121,y])
        o('#ffe1b1',x,y,.031)
      }
    })
    const cover=fold(g,.745,1.071,.041,'#ef8598',[[-.226,.723,.648],[.152,.762,.692],[.24,.685,.578],[.284,.571,.386]])
    const turn=fold(g,.137,1.134,.06,milk,[[-.148,.103,.684],[.184,.141,.707],[.269,.096,.607]])
    trim(g,.094,.941,.781,.224,.732,milk,-.064)
    trim(g,.128,.941,.805,.024,.712,'#efc599',-.064)
    return {turn,cover,valance}
  })
  const width=1.837-.183*up-.819*lift
  inFrame(duvet,x+1.452-width,floor,z,1)
  duvet.scale.x=width/1.501
  duvet.scale.y=1.074-.011*up-.289*lift+.009*sin(s.t*1.473)
  // Rotate around the pelvis. Her head stays on the pillow when asleep.
  const o=actor(s,'l',x+.087,z,.216+.463*up,1.189)
  const roll=(1.419+.096*lift)*(1-up)
  o.rotationOrder='ZXY'
  o.roll=roll
  const hip=o.obj.rig.measure.hip*o.size*o.scale
  o.x+=hip*sin(roll)-.252*up
  o.y=1.287-hip*cos(roll)+.211*lift-.174*up
  o.nod+=.038+.118*up
  o.lean+=.05*arc(up)
  o.sleep=1-up
  o.shut=1-up
  o.resting=.34*arc(up)+up*.909
  o.behindCounter=lift<.172&&up<.391
  o.hideFeet=lift<.255
  both(o,.147,1.013-.159*up,.347,1,'hold')
  return o
}
function candlestick(s,brilliance=1,blow=0){
  const x=-3.298,z=1.051
  lowTable(s,'nightstand',x,z,.974,.91,walnut)
  const g=s.use('night light',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,gold,[[0,.231],[.061,.251],[.137,.094],[.284,.074],[.352,.178],[.408,.216]])
    fold(g,0,.394,0,'#fff6c9',[[0,.109],[.447,.107],[.464,.091]])
    disk(g,.071,.76,.091,.027,.104,linen)
    trim(g,0,.826,.058,.027,.237,ink)
    disk(g,0,.163,.091,.121,.041,butter)
  })
  inFrame(g,x,1.015,z)
  const p=V(x,1.941,z+.058)
  if(brilliance)flame(s,'taper',p,.789*brilliance,.956*blow)
  return p
}



function ladle(s,o,k){
  arm(o,1,.279,.979,.384,1,'hold')
  s.after(()=>{
    const g=s.use('silver ladle',g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,mahogany,[[-.219,.059],[.191,.046],[.216,.024]])
      fold(g,0,.209,0,'#999794',[[0,.023],[.324,.026]])
      fold(g,0,.523,.04,'#b9b3ab',[[-.022,.052,.045],[.02,.128,.079],[.162,.171,.148]])
      disk(g,0,.688,.041,.144,.13,'#60534c').rotation.x=-1.042
      disk(g,0,.653,.173,.149,.032,linen)
    })
    const p=wrist(o,1)
    inFrame(g,...p.toArray(),k,-.291-.577*o.sleep+.027*sin(s.now*4.52),-.312)
  })
}
function nap(o,weight,t,r=1){
  const b=.5-.5*cos(t*r*2.491+o.phase)
  o.shut=weight
  o.sleep=weight
  o.nod+=weight*(.307+.151*b)
  o.down+=weight*(.061+.046*(1-b))
  o.lean+=weight*(.129+.04*b)
  o.tilt+=weight*(.039*b-.078)
}
function mote(s,key,tip,target,u){
  if(u<=0||u>=1)return
  const g=s.use('fairy dust '+key,g=>{
    for(let j=0;j<6;j++)glint(g,0,0,0,j?.096:.163,j%2?'#74befd':'#fff5b6')
  })
  g.children.forEach((m,j)=>{
    const f=clamp(1.36*u-j*.066)
    m.position.lerpVectors(tip,target,f)
    m.position.y+=.89*arc(f)+.047*j*sin(6*f+j)
    m.position.z+=.901*arc(f)+.091
    m.rotation.z=8.242*f+j*.866
    m.scale.setScalar((1-.069*j)*Math.min(1,5*arc(f)))
  })
}
function enchant(s){
  const {t,step,at,beat,progress}=s
  if(s.plate==='sb_bg_outside_v2'){
    forest(s,step(5,3.443,1.012),0,0)
    return
  }
  bedroom(s)
  const blow=step(4,.513,-.09)
  const candle=candlestick(s,1-blow,arc(blow))
  steam(s,'last wick',candle,arc(progress(4,2.532,.226)),.637,1.762,'#c8abc0',2)
  const n=actor(s,'n',-4.532,.539,.516,1.196)
  const entrance=step(1,2.745,-.029)
  n.x+=.463*entrance-.111*blow
  n.y+=.239+1.295*entrance+.641*arc(entrance)+.098*sin(t*2.713)-.851*blow
  n.fly=1
  n.nod+=.286*entrance-.174*step(3)-.041*blow
  n.focus+=.379*entrance
  n.tilt+=.074*sin(4.44*t)+.065*beat(2)
  n.sad=.504*beat(2,.02,.574)
  arm(n,-1,.086,1.144,.296,beat(2,.038,.863))
  const group=[
    ['t',1.367,1.363,-.752,1.019,doops[0]],
    ['q',1.328,-1.103,-.441,1.035,doops[1]],
    ['r',2.453,-1.083,-.312,1.058,2.906],
    ['o',2.623,.933,-.541,.987,doops[2]],
    ['p',3.651,1.068,-.331,1.163,doops[3]],
    ['s',4.519,-.564,-.376,.999,5.334]
  ]
  let flick=0
  const guests=group.map(([ch,x,z,angle,k,time],i)=>{
    const o=actor(s,ch,x,z,angle,k)
    const rest=step(3,.931,time-.027)
    const seen=step(3,.592,time-.931)
    const track=seen*(1-rest)
    const u=progress(3,1.134,time-.862)
    flick+=sin(2*pi*u)*arc(u)
    o.nod-=.238*track
    if(ch==='t'){
      o.wag=1-rest;o.sniff=.206*beat(1)
      o.focus+=.146*track
      o.prick=track
      o.sleep=rest
      o.shut=step(3,.427,time)
    }else{
      o.focus-=.232*track
      o.surprise=.421*arc(seen)
      nap(o,rest,t)
      if(ch==='p')ladle(s,o,.794)
      if(ch==='q')both(o,.121,1.037,.389,1)
      if(i===2||i===5)arm(o,-1,.183,.864,.268,.787)
      if(ch==='o')arm(o,-1,.039,1.304,.377,arc(rest))
    }
    return {o,u,time}
  })
  const wave=step(3,.786,-.37)*(1-step(3,1.417,5.035))
  const out=step(4,.579,-.715)*(1-step(4,.712,.127))
  n.lean+=.102*flick+.261*out
  baton(s,n,1,.124+.624*wave+.117*flick-.085*out,.472*flick+.269*out,p=>{
    for(const {o,u,time} of guests){
      const q=head(o,0,.351,.277)
      mote(s,o.ch,p,q,u)
      halo(s,'sleep '+o.ch,q,progress(3,.752,time-.106),'#89d3fe',6,.276)
    }
    if(out>.05)mote(s,'last',p,candle,progress(4,.621,-.39))
  })
  dim(s,.23*step(4,2.113,-.011),'#131846')
}
function roseHead(g,x,y,z,k,c){
  const a=group(g,x,y,z)
  a.scale.setScalar(k)
  for(let i=0;i<5;i++){
    const v=group(a)
    v.rotation.z=1.259*i
    disk(v,0,.107,.012*i,.127,.111,i%2?c:shade(c,.791)).rotation.x=-.389
  }
  disk(a,0,0,.089,.163,.157,shade(c,.632))
  for(let j=0;j<3;j++){
    const f=group(a)
    f.rotation.z=2.092*j+.31
    patch(f,0,0,.097+.023*j,soft([[-.115,-.048],[-.17,.054],[-.078,.14],[.056,.161],[.166,.091],[.108,.014],[.051,.067],[-.064,.042]],2),shade(c,1.14))
  }
  disk(a,.02,0,.156,.037,.048,shade(c,1.49)).rotation.z=.851
  return a
}
function leaflet(g,x,y,z,theta,k,c){
  const m=group(g,x,y,z)
  m.scale.setScalar(k)
  m.rotation.z=theta
  for(const d of sides){
    const l=patch(m,0,0,0,soft([[0,0],[.124*d,.074],[.165*d,.231],[.087*d,.369],[0,.476]],1),d>0?shade(c,1.224):c,(o,a,r,l)=>{
      l(inks.lime+'7c',.009,[0,.114],[d*.109,.207])
      l(inks.lime+'84',.008,[0,.217],[d*.076,.303])
    },.324*d)
    l.rotation.x=.169
  }
  trim(m,0,.17,.022,.014,.359,shade(c,1.539))
  return m
}
const shrubs=['#234934','#2e6038','#467444','#2b5535','#386c48']
function briars(g,d){
  const w=2.419
  const curve=x=>2.339+.274*sin(3*x+.35*d)-.37*(x/w)**6
  const outline=[[0,0],[-.067,.058],[-.109,.352],[-.054,1.062],[-.211,1.349],[-.018,2.051]]
  for(let i=0;i<=24;i++){
    const x=w*i/24
    outline.push([x,curve(x)+(i%2?.061:-.046)])
  }
  outline.push([w+.084,1.615],[w-.037,1.054],[w+.032,.472],[w+.003,0])
  for(let i=-1;i<=1;i++){
    const a=patch(g,0,0,i*.129,soft(outline.map(([x,y])=>[-x*d,y*(1.036-.071*i)]),1),shrubs[i+1],(o,a,r,l)=>{
      for(let j=0;j<33;j++){
        const x=(.177+(j%7)*.351)*-d
        const y=(Math.floor(j/7)+.407)*.434+.085*sin(j)
        if(y<curve(Math.abs(x))-.143)o(shrubs[(j+5+i)%5],x,y,.158+.078*sin(71*j),.241+.058*cos(17*j))
      }
    })
    a.rotation.z=d*i*.013
  }
  const sway=[]
  for(let j=0;j<6;j++){
    const a=group(g,-d*(.129+.43*j),0,.196+.017*cos(17*j))
    sway.push(a)
    const h=curve(.119+.412*j)
    const center=y=>.091*sin(6*y+2*j)
    const stalk=[]
    for(let i=0;i<=21;i++){
      const y=h*i/21
      stalk.push([center(y)+.038,y])
    }
    patch(a,0,0,0,[...stalk,...stalk.map(([x,y])=>[x-.071,y]).reverse()],moss)
    for(let i=0;i<6;i++){
      const y=.069+(h-.126)*i/6
      const x=center(y),side=i%2?1:-1
      const col=shrubs[(i+2*j)%5]
      const theta=side*(.229+1.588*(.5+.5*cos(i*j+6.084*i+j*j)))
      const shoot=leaflet(a,x,y,.032+.048*(i%2),theta,.887+.288*sin(5*j+4*i),col)
      if(i%2){
        patch(a,x,y+.134,.116,[[0,-.054],[side*.124,.062],[0,.048]],'#979447')
      }
      if(i===5)shoot.rotation.y=.276*sin(j)
    }
    leaflet(a,center(h),h,.003,-.438*d+.495*sin(j),.643,shrubs[(j+2)%5])
  }
  const buds=[]
  for(const [i,[x,y,k]] of [[.357,.715,.913],[.621,2.034,.768],[1.399,1.274,1.22],[2.092,1.828,.827],[1.968,.337,.687]].entries()){
    buds.push(roseHead(g,-d*x,y+.13*d*cos(i),.443+.056*sin(i),k,i===4?coral:'#c7333b'))
  }
  return {sway,buds}
}
function woodland(s,k){
  const tree=s.use('old beech',g=>{
    patch(g,0,0,0,soft([[-.361,.003],[-.12,.211],[-.164,1.211],[-.319,1.523],[-.886,2.077],[-.756,2.148],[-.163,1.729],[-.11,2.715],[.092,2.673],[.12,1.853],[.89,2.35],[.923,2.168],[.163,1.443],[.137,.316],[.386,.033],[.198,.077],[.067,.01],[-.088,.071]],1),mahogany,(o,a,r,l)=>{
      l(walnut,.037,[-.026,.097],[-.071,.542],[.009,1.071],[-.07,1.604],[-.446,1.861])
      l(walnut,.023,[.094,.18],[.024,.604],[.068,1.533],[.526,1.971])
    })
    const leaves=group(g,0,1.667,.141)
    for(let i=0;i<6;i++){
      const x=i<3?.588*(i-1):i<5?(i===3?-.341:.341):0
      const y=i<3?.5:i<5?1.014:1.435
      patch(leaves,x,y,-.192+.067*i,petal(11,0,0,.667,.633,.073),shrubs[(i+1)%5])
    }
    for(let i=0;i<12;i++){
      const a=i*.5236
      leaflet(leaves,.883*cos(a),.951+.716*sin(a),.202,1.241*cos(a),.817,i%2?inks.olive:fern)
    }
    return {leaves}
  })
  inFrame(tree,4.953,floor,-1.749,k,-.047)
  tree.userData.parts.leaves.rotation.z=.057*sin(s.t*2.116)
}
function hangingRoses(s,d,present){
  if(!present)return
  const a=s.use('high thorns '+d,g=>{
    const runners=[]
    for(let j=0;j<11;j++){
      const h=.278+.197*sin(2.04*j+1)+.379*(j%3===0?1:0)
      const v=group(g,-d*j*.351,0,.032*sin(3.113*j))
      runners.push(v)
      trim(v,0,-h*.499,.013,.042,h,moss,.091*d)
      for(let i=0;i<4;i++)leaflet(v,.046*d*i,-h*i*.233,.069,.384*i+2.679*(i%2?1:-1),.835,shrubs[(i+j)%5])
      if(!(j%3))roseHead(v,0,-h*.416,.131,.868,j%2?red:pink)
    }
    return {runners}
  })
  const p=s.sight(d<0?-.047:1.047,-.02,1.638)
  inFrame(a,...p.toArray(),present,0)
  a.userData.parts.runners.forEach((v,i)=>v.rotation.z=.118*sin(s.now*1.803+.327*i+d))
}
function toadstools(s,k){
  const g=s.use('toadstools',g=>{
    const fold=folds(s.H)
    for(const [j,[x,y,scale]] of [[-.202,0,.576],[.259,0,1.007],[.712,.011,.682]].entries()){
      const v=group(g,x,y,.136*cos(4*j))
      v.scale.setScalar(scale);v.rotation.z=.219*(1-j)
      fold(v,0,0,0,linen,[[0,.134],[.145,.136],[.528,.078]])
      fold(v,0,.46,0,'#c03b40',[[-.023,.347],[.061,.354],[.242,.226],[.327,.096],[.337,.012]])
      for(let a=0;a<5;a++){
        const angle=(a-2)*.63
        const r=.251+.062*cos(a*pi)
        disk(v,r*sin(angle),.621-.057*cos(a*pi),r*cos(angle),.061,.061,milk).rotation.set(-.37,angle,0)
      }
      for(const d of sides)leaflet(v,0,.033,.138,.676*d,.49,fern)
    }
  })
  inFrame(g,-4.871,floor,1.452,k)
}
function luminous(p){
  p.traverse(o=>{
    if(!o.isMesh)return
    function illuminate(m){
      const v=m.clone()
      if(v.emissive){
        v.emissive.set('#fff4bb');v.emissiveMap=v.map
        v.emissiveIntensity=.669
      }
      v.transparent=true
      return v
    }
    o.renderOrder=1002
    o.material=Array.isArray(o.material)?o.material.map(illuminate):illuminate(o.material)
  })
}
function forest(s,start,years,open){
  const {t,page,progress}=s
  const night=page===8
  const dayWeight=night?0:progress(1,4.355,-.117)
  const rotation=dayWeight*5*pi
  if(night||dayWeight<1){
    const a=s.use('moon and sun',g=>{
      const sun=group(g),moon=group(g)
      patch(sun,0,0,0,petal(13,0,0,.644,.635,.214),gold)
      disk(sun,0,0,.053,.426,.426,'#ffed9b')
      const rim=soft([[-.404,.032],[-.294,.351],[-.109,.519],[.261,.55],[.021,.329],[-.074,.024],[.089,-.258],[.406,-.307],[.241,-.487],[-.188,-.421]],2)
      patch(moon,0,0,0,rim,'#ffe298')
      luminous(moon)
      return {sun,moon}
    })
    for(const [i,v] of [a.userData.parts.moon,a.userData.parts.sun].entries()){
      const theta=rotation+i*pi-.264
      const q=s.sight(.493+.58*sin(theta),.651-.498*cos(theta),-2.316)
      inFrame(v,...q.toArray(),clamp((1-dayWeight)*6),-.18*sin(theta))
      v.visible=cos(theta)>-.36
    }
    dim(s,night?.647:.684*(.5+.5*cos(rotation)),'#102246')
  }
  if(night){
    const sky=s.use('stars over the towers',g=>{
      for(let i=0;i<21;i++){
        const p=s.sight(.067+.0743*(i%13),.033+.217*(.5+.5*sin(i*74)), -1.931)
        glint(g,...p.toArray(),.043+.059*(.5+.5*sin(i*17.681)),milk)
      }
      luminous(g)
    })
    sky.children.forEach((m,j)=>m.scale.setScalar(.821+.343*cos(t*4.881+j)))
  }
  woodland(s,.551+.641*years)
  hangingRoses(s,-1,years)
  hangingRoses(s,1,years)
  toadstools(s,years)
  const pivot=1.047
  for(const d of sides){
    const g=s.use('briar gate '+d,g=>briars(g,d))
    const k=.314+.412*start+.327*years
    inFrame(g,pivot+d*2.421,floor,-.467-.017*d,1,0,-d*1.151*open)
    g.scale.y=k
    g.scale.x=.343+.657*start
    const {sway,buds}=g.userData.parts
    const gust=.017+.081*arc(start)+.119*arc(open)
    sway.forEach((m,i)=>m.rotation.z=gust*sin(3.11*t+.916*i+d))
    buds.forEach((m,i)=>{
      m.scale.setScalar((.1+.95*ease(start+.531*years,.183+.191*i,.643+.161*i))*(1+.042*arc(open)))
      m.rotation.z=.13*sin(t*2.021+i)+.373*open*d
    })
  }
  if(open>0)for(let i=0;i<11;i++){
    const u=s.progress(6,2.271+i*.126,.992+i*.211)
    const a=s.use('fallen petal '+i,g=>patch(g,0,0,0,soft([[0,-.079],[-.123,.039],[-.059,.114],[.017,.078],[.081,.103],[.132,.019]],2),i%2?rose:red))
    const d=i%2?-1:1
    inFrame(a,pivot+d*(.186+1.429*open-.627*u+.232*sin(11*u+i)),floor+(2.071+.114*(i%5))*(1-u)+.011,-.567+.261*i,clamp(5*u),u*7.824)
    a.rotation.x=-u*1.56
  }
}


function century(s){
  const {t,step,beat,progress,at}=s
  const years=step(2,3.628,-.374)
  const part=step(6,2.57,.894)
  forest(s,1,years,part)
  if(t<at(3)-1.743)return
  const g=actor(s,'g',-6.591,.139,.667,1.018)
  const k=actor(s,'k',-6.926,1.129,.748,1.148)
  go(g,-3.68,.384,step(3,3.01,-.798),.556)
  go(k,-1.623,1.296,step(3,4.777,-.67),-.717)
  g.absent=g.x<-5.69
  k.absent=k.x<-5.575
  staff(s,g,-1)
  const tell=beat(4,.119,.961,.471)
  g.lean+=.093
  g.nod-=.164*tell+.106*part
  g.focus+=.29*tell
  point(g,1,tell,.262)
  k.nod+=.162*beat(4)
  k.tilt+=.113*beat(4,.044,.521)
  const promise=beat(5,.025,.926)
  arm(k,-1,.034,1.139,.271,promise,'hold')
  k.lean+=.22*promise
  const forward=step(6,2.956,-.358)
  const pass=step(7,4.741,-.224)
  turn(k,.996,step(5,.901,.934))
  go(k,1.023,.984,forward,1.263)
  k.surprise=.841*arc(part)
  k.focus+=.357*arc(part)
  k.nod-=.267*arc(part)
  g.surprise=.711*arc(part)
  const admit=step(7,.611,-.457)
  turn(k,2.801,admit)
  go(k,.844,-3.506,pass,3.057)
  k.toes=.471*arc(pass)
  g.joy=.487*pass
  wave(g,1,progress(7,3.38,.142))
}

function scullery(s){
  const p=s.sight(.688,.341,-1.07)
  const shelf=s.use('bird shelf',g=>{
    const fold=folds(s.H)
    block(g,0,-.152,.044,2.972,.152,.694,walnut)
    for(const d of sides)patch(g,1.178*d,0,-.051,[[0,-.461],[-.28*d,-.132],[.064*d,-.132]],mahogany)
    for(let i=0;i<2;i++){
      const q=group(g,-1.041+.477*i,0,0)
      q.scale.setScalar(i?.827:1.027)
      fold(q,0,0,0,linen,[[0,.176],[.061,.218],[.383,.215],[.457,.146],[.483,.151]])
      fold(q,0,.463,.001,'#ccb482',[[0,.219],[.063,.217]])
      trim(q,0,.24,.219,.263,.036,'#c9ad80')
    }
  })
  inFrame(shelf,...p.toArray(),1)
  const rack=s.use('copper rack',g=>{
    const pieces=[]
    block(g,0,-.058,0,3.467,.128,.154,walnut)
    for(const d of sides){
      trim(g,d*1.519,0,.094,.13,.339,mahogany)
      disk(g,d*1.52,0,.121,.027,.027,gold)
    }
    for(let i=0;i<5;i++){
      const hook=group(g,-1.266+.681*i,0,.143)
      const size=[.371,.281,.243,.278,.186][i]
      const y=-.492-.643*size
      trim(hook,0,y*.496,.011,.041,-y,ink)
      disk(hook,0,-.031,.016,.039,.034,butter)
      if(i===3){
        const fold=folds(s.H)
        fold(hook,0,y,0,'#af4c26',[[-.128,.198],[-.1,.236],[.211,.238],[.244,.266]])
        fold(hook,0,y+.26,0,'#8e371b',[[0,.28],[.064,.217],[.095,.061]])
        for(const d of sides)trim(hook,.263*d,y+.154,.081,.153,.063,walnut)
      }else{
        disk(hook,0,y,.017,size,size,i===4?gold:mahogany)
        disk(hook,0,y,.064,size*.863,size*.882,i===4?butter:'#b5582c')
        disk(hook,-.302*size,y+.641*size,.103,.29*size,.049*size,'#ffd594').rotation.z=.578
      }
      pieces.push(hook)
    }
    return {pieces}
  })
  const a=s.sight(.323,.142,-1.522)
  inFrame(rack,...a.toArray(),1)
  rack.userData.parts.pieces.forEach((v,i)=>v.rotation.z=.232*sin(6.23*(s.t-s.at(1))-i*.754)*s.beat(1,.016,.318,.713))
  const x=-2.51,z=-.217
  lowTable(s,'kitchen',x,z,2.227,1.129,mahogany)
  const basket=s.use('rye basket',g=>{
    const fold=folds(s.H)
    for(let i=0;i<3;i++){
      const a=group(g,.196*i-.185,.517,.171*cos(i*3))
      a.rotation.z=.626+.374*i
      a.scale.setScalar(1.034-.136*i)
      loaf(a,i===1?'#b56829':'#d98829')
    }
    fold(g,0,0,0,'#9f5c2d',[[0,.406,.291],[.409,.607,.371]])
    for(let i=0;i<5;i++){
      fold(g,0,.099*i,0,i===4?walnut:'#e6a859',[[0,.423+.047*i,.307+.019*i],[.041,.439+.047*i,.313+.019*i]])
    }
    for(let j=-3;j<=3;j++)trim(g,.116*j,.214,.368-.01*j*j,.029,.381,mahogany,-.079*j)
  })
  inFrame(basket,x-.114,1.243,z,.95)
  return p
}
function snore(s,key,o,u){
  if(!u||u>=1)return
  s.after(()=>{
    const p=mouth(o)
    p.z+=.364
    const g=s.use('sleep puff '+key,g=>{
      disk(g,0,0,0,.167,.135,'#bad7e0',(o,a,r,l)=>{
        o('#dbefff',-.017,.016,.126,.11)
        o('#ffffff',-.063,.062,.043,.022)
      })
    })
    inFrame(g,p.x-.201-.525*u,p.y+u*.639,p.z,.726*arc(u),u*.824)
  })
}
function quiet(s){
  const {step,progress,beat,at,t}=s
  const shelf=scullery(s)
  const t1=beat(4,.056,.457)
  const t2=beat(4,.568,.963)
  const t3=beat(5,.076,.935)
  const bird=actor(s,'u',shelf.x+.625,shelf.z,-.721,1.516,shelf.y+.019)
  const nod=.51-.49*cos((t-at(4)-3.122)*4.657)
  bird.dip=(.113+.414*t2)*nod
  bird.nod+=.251*nod
  bird.shut=1
  bird.sleep=1
  bird.tilt+=.074*nod
  const dog=actor(s,'t',-2.409,-.091,-.471,1.128)
  dog.sleep=1
  dog.nod+=.086*sin(4.921*t)*t1
  dog.prick=.461*arc(progress(4,.724,1.229))
  const cooks=[actor(s,'o',.789,-.344,-.271,1.102),actor(s,'p',1.944,.281,-.322,1.233),actor(s,'s',4.12,-.028,-.539,1.16)]
  for(let i=0;i<3;i++){
    const o=cooks[i]
    nap(o,1,t,[.787,1.101,.582][i])
    if(i===1)ladle(s,o,.874)
    if(i===0)both(o,.156,.822,.369,.876,'hold')
  }
  const snuff=progress(5,1.451,-.487)
  const last=progress(6,1.634,-.536)
  cooks[1].nod-=.401*(arc(snuff)+arc(last))
  cooks[1].tilt+=.141*t3*sin(t*3.56)
  snore(s,'p1',cooks[1],snuff)
  snore(s,'p2',cooks[1],last)
  snore(s,'t1',dog,progress(4,1.694,.794))
  for(const [i,o] of [dog,bird,cooks[1]].entries()){
    const u=progress(i===2?5:4,.934,i===1?4.031:.143)
    s.after(()=>halo(s,'sleep highlight '+o.ch,head(o,0,.021,.381),u,butter,7,.45))
  }
  const k=actor(s,'k',-5.884,1.031,.473,1.076)
  const enter=step(1,2.244,-.037)
  const hush=beat(2,.036,.879,.517)
  const sneak=step(3,2.771,-.094)
  const leave=step(6,5.412,-.402)
  go(k,-4.224,.712,enter,.226)
  k.surprise=.445*beat(1,.597,.942)
  k.focus+=.237*step(1,1.011,2.561)-.392*hush
  k.nod+=.157*hush
  k.lean+=.104*hush
  arm(k,1,.049,1.286,.331,hush,'point')
  if(hush>.1)k.fingerAngle=3.171
  go(k,-.637,1.413,sneak,.441)
  k.toes=.471*arc(enter)+.713*arc(sneak)+.749*arc(leave)
  const mum=step(4,.776,-.377)
  const glance=step(4,.837,2.547)
  turn(k,-.942,mum*(1-glance))
  turn(k,.91,glance)
  k.focus+=-.371*mum*(1-glance)+.217*glance
  k.nod+=.391*t1-.33*t2+.145*t3
  k.lean+=.262*t1+.236*t3+.114*arc(leave)
  k.surprise+=.592*arc(snuff)
  k.tilt+=.124*t3
  for(const d of sides)arm(k,d,.47,.79+.113*d,.223,Math.max(arc(sneak),arc(leave)))
  go(k,6.182,1.612,leave,1.456)
  k.absent=k.x>5.591||k.x<-5.637
}

function webs(s,d,u){
  if(u===1)return
  const g=s.use('briar cobweb '+d,g=>{
    const thread=(x,y,z,x2,y2)=>{
      const a=V(x,y,z),b=V(x2,y2,z)
      const q=board(g,0,0,0,.019,1,'#ebdfd8')
      axis(q,a,b)
    }
    const polar=(j,r)=>{
      const a=j*.259
      return V(-d*r*cos(a),-r*sin(a),0)
    }
    for(let j=0;j<=6;j++){
      const p=polar(j,1.872+.569*cos(j*2.14))
      thread(0,0,0,p.x,p.y)
      if(!j)continue
      for(const r of [.259,.594,.927,1.416]){
        const a=polar(j-1,r),b=polar(j,r),c=polar(j-.5,r*.938)
        thread(a.x,a.y,.013,c.x,c.y)
        thread(c.x,c.y,.013,b.x,b.y)
      }
    }
  })
  const p=s.sight(d<0?-.018:1.018,-.064,1.611)
  inFrame(g,...p.toArray(),1-u,.376*d*u)
}
function wakeBurst(s,o,progress){
  if(!progress||progress===1)return
  s.after(()=>{
    const g=s.use('wake up',g=>{
      for(let i=0;i<16;i++)glint(g,0,0,0,[.124,.073,.083,.101][i%4],[gold,milk,rose,butter][i%4])
    })
    const p=head(o,0,.091,.22)
    const u=progress
    g.position.copy(p)
    g.children.forEach((m,i)=>{
      const a=pi*i/8+u*.634
      const r=.337+1.086*u+.106*sin(7*i+4*u)
      m.position.set(r*cos(a),.861*r*sin(a)+.13*u,.061)
      m.scale.setScalar(arc(u)*1.417)
      m.rotation.z=-pi*u
    })
  })
}
function chapel(s){
  const {t,at,step,beat,progress}=s
  const guests=invitations(s,true)
  const ringing=progress(7,2.429,-.202)
  const g=s.use('wedding chime',g=>{
    const fold=folds(s.H)
    block(g,0,0,0,.742,.111,.116,walnut)
    disk(g,0,.047,.057,.1,.094,mahogany)
    return {swing:bell(g,0,-.049,.031,fold,1.177)}
  })
  const centre=s.sight(.498,.037,.86)
  inFrame(g,...centre.toArray(),1)
  g.userData.parts.swing.rotation.z=.641*arc(ringing)*sin(8*pi*ringing)
  const l=actor(s,'l',-.538,1.843,.471,1.064)
  const k=actor(s,'k',.567,1.843,-.482,.998)
  const i=actor(s,'i',-2.963,1.637,.712,.938)
  const m=actor(s,'m',2.935,1.637,-.669,.915)
  const old=guests[7]
  const thank=beat(9,.053,.98,.357)
  const hear=step(8,1.293,.382)*(1-step(10,.811,-.316))
  old.tilt+=.146*thank
  old.lean+=.226*thank
  old.nod+=.21*thank
  old.focus-=.221*hear
  old.joy+=.21*thank
  const look=step(7,1.126,2.282)
  holdTogether(s,l,k)
  for(const [idx,o] of [i,l,k,m].entries()){
    const d=idx<2?-1:1
    const v=progress(10,3.483,-.416+.138*idx)
    const bride=idx===1||idx===2
    const bow=beat(7,.127,.224,.538)
    const thanks=beat(9,.557,1.042,.431)
    o.nod+=.164*bow+.221*thanks
    o.lean+=(.12*bow+.214*thanks)*(bride?1:.575)
    o.joy=.469+.169*arc(v)+.146*bow+.161*thanks
    turn(o,-d*.189,look)
    turn(o,idx===3?-.169:.629,hear)
    o.focus+=.297*hear
    o.nod-=.27*hear
    if(!bride)both(o,.11,1.031,.329,.982)
    wave(o,d,v)
  }
  if(t<at(10)-.71)return
  for(let j=0;j<31;j++){
    const v=progress(10,3.43+.882*(.5+.5*sin(541*j)),.063+.077*j)
    if(!v)continue
    const a=s.use('rose shower '+j,g=>patch(g,0,0,0,soft([[-.084,.073],[.043,.132],[.126,.017],[-.044,-.106]],1),[pink,gold,'#a8333c',butter,'#ff8585'][j%5]))
    const u=(j*.61973)%1
    const p=s.sight(.06+.87*u+.056*sin(11*v+j),-.027+.961*v,1.591+.623*sin(7*j))
    p.y=Math.max(.096,p.y)
    inFrame(a,...p.toArray(),.69,v*9.769+j)
    a.rotation.x=1.183*sin(22.372*v+j)
  }
}

function awaken(s){
  if(s.plate==='sb_bg_chapel_v2')return chapel(s)
  const {step,t,progress,beat,at}=s
  const clear=step(3,1.692,.042)
  for(const d of sides)webs(s,d,clear)
  const open=step(3,.921,2.87),up=step(3,2.226,3.42)
  const l=bedroom(s,up)
  l.shut=1-open+.93*beat(3,.749,.762,.143)
  l.sleep=1-open
  l.focus+=.512*up
  l.joy=.413*up
  l.tilt+=.118*beat(4,.061,.387)
  arm(l,1,.057,1.272,.318,beat(4,.127,.546),'hold')
  arm(l,1,.553,1.164,.301,beat(4,.668,.946),'open')
  wakeBurst(s,l,progress(3,2.724,.283))
  candlestick(s)
  const k=actor(s,'k',5.21,1.591,-.951,1.116)
  const enter=step(1,4.136,-.135)
  const w=step(2,1.784,.931)
  go(k,1.265,1.186,enter,-1.153)
  k.focus-=.304
  k.genuflect=w
  k.down+=.279*w
  k.lean+=.083+.109*arc(w)
  k.nod+=.099*enter+.182*step(2,1.213,.478)-.211*w-.217*clear-.217*up
  k.joy=.451*up
  const greet=beat(5,.111,.863)
  k.tilt-=.126*greet
  const startle=arc(progress(3,1.273,3.01))
  k.surprise=.729*startle
  k.lean+=.16*greet-.061*startle
  arm(k,-1,.209,.816,.377,w,'hold')
  arm(k,1,.151,.813,.319,w,'hold')
  if(greet)arm(k,1,.017,1.127,.328,greet,'hold')
  for(const [i,[ch,x,z,angle,size]] of [
    ['q',-4.591,-.285,.451,1.206],
    ['o',2.941,-.365,-.458,1.098],
    ['p',4.119,.197,-.351,1.305]
  ].entries()){
    const o=actor(s,ch,x,z,angle,size)
    const rise=step(6,.746,-.424+.193*i)
    const yawn=beat(6,.142+.135*i,.495+.126*i,.586)
    const spring=progress(6,.81,-.193+.197*i)
    nap(o,1-rise,t)
    o.nod-=.217*yawn
    o.lean-=.132*yawn
    o.shut=Math.max(o.shut,.924*yawn)
    o.joy=.521*rise
    jump(o,spring,.149)
    for(const d of sides)arm(o,d,.535,1.419,.117,yawn,'open')
    if(i===2)ladle(s,o,.769)
  }
  dim(s,.123*(1-clear),'#492b55')
}

