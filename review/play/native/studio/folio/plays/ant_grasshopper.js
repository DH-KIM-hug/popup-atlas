import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales27'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame,foreground,recess} from '../stage.js?v=tales27'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales27'
import {weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales27'

const workers='abef'
function wheat(s,key,p,tilt=0,k=1,single=false){
  const g=s.use((single?'kernel ':'wheat ')+key,g=>{
    if(single){
      disk(g,0,0,0,.411,.278,'#df8b24',(o,a,r,l)=>{
        l('#fff4ae',.036,[-.334,-.037],[.164,.012],[.4,-.064])
        o('#ffca52',-.032,.136,.258,.059,.159)
      })
    }else{
      trim(g,0,0,0,1.38,.058,'#e4aa3c')
      for(let j=0;j<8;j++){
        const d=j%2?1:-1
        disk(g,.626-j*.114,.099*d,j*.006,.18,.076,j%2?'#ffcb4e':'#eda336',(o,a,r,l)=>l('#ffe699',.015,[-.076,0],[.113,0])).rotation.z=d*.458
      }
    }
  })
  inFrame(g,...p.toArray(),k,tilt)
}
function load(s,o,lift=1,single=false,origin=null,visible=1){
  const insect=o.ch==='d'
  o.twist=(o.twist||0)+.276*lift
  o.lean+=.067*lift
  for(const d of sides)arm(o,d,.264,insect?1.486:1.563,-.093+.026*d,lift,'hold')
  s.after(()=>{
    const p=between(o).add(V(-.072*sin(o.yaw),single?.232:.193,-.058))
    const pole=s.use('stalk '+o.ch,g=>{board(g,0,0,0,.047,1,'#bc7937')})
    axis(pole,between(o),p)
    if(origin)p.lerp(origin,1-lift)
    p.y+=.104*arc(lift)
    wheat(s,o.ch,p,.194+.064*sin(s.t*6.57+o.phase),o.size*(o.scale||1)*visible,single)
    pole.visible=lift>.129
    pole.scale.x=.966*visible
  })
}
function canopy(s,x,y,z,u,tilt=0,scale=1){
  const g=s.use('umbrella',g=>{
    patch(g,0,0,0,soft([[-.072,.05],[-.21,-.829],[-.103,-1.271],[.143,-1.318],[.174,-1.161],[.049,-1.182],[-.077,-1.016],[.068,-.004]],2),'#648239')
    patch(g,0,0,.042,soft([[-1.892,-.327],[-1.473,.138],[-.772,.383],[-.336,.445],[0,.336],[.539,.471],[1.553,.258],[1.938,-.297],[1.384,-.148],[.958,-.281],[.317,-.063],[0,-.247],[-.623,-.078],[-1.119,-.137]],2),'#629139',(o,a,r,l)=>{
      for(const d of sides){
        l('#c6ce69',.034,[0,.108],[.663*d,.158],[1.786*d,-.147])
        for(let j=0;j<4;j++)l('#c6ce69',.026,[.37*j*d,.143],[d*(.244+.362*j),-.216])
      }
      o('#8fb444',-.67,.253,.386,.071,.104)
    })
  })
  inFrame(g,x,y,z,scale,tilt)
  g.children[1].scale.x=.098+.902*u
  return g
}
function summer(s){
  const {actor,over,beat,fit,t,progress}=s
  const hop=actor('d',-2.071,-.735,.911,.166)
  const wake=over(3,.727,1)
  hop.rest=1-wake;hop.roll=1.442*(1-wake);hop.yaw-=.716*(1-wake);hop.joy=beat(4)
  hop.shut=.93*(1-wake)
  hop.y+=(.389+.016*sin(3.248*t))*(1-wake)
  both(hop,.377,1.214,.009,1-wake)
  canopy(s,-2.608,2.198,-1.837,1,.187,.944)
  const bed=s.use('leaf cot',g=>{
    patch(g,0,0,0,soft([[-1.266,.273],[-.877,.137],[.231,.104],[1.264,.376],[.817,-.037],[0,-.186],[-.719,-.094]],2),'#658430',(o,a,r,l)=>{
      l('#b9c951',.022,[-1.242,.181],[-.836,.089],[0,.021],[.659,.109],[1.181,.287])
    })
  })
  inFrame(bed,-2.489,.211,-.623,1.107)
  if(wake>.005)concert(s,hop,'fiddle',beat(4),wake)
  music(s,'summer',V(-2.312,1.947,-.228),beat(4))
  for(let i=0;i<4;i++){
    const o=actor(workers[i],1.428-1.756*i,1.404-.212*(i%2),1.358)
    const u=fit(1,4)
    go(o,8.761-1.768*i,-.316+.122*i,u,1.153)
    const vanish=ease(o.x,3.165,4.384)
    o.scale=.803-.526*vanish;o.absent=vanish>.964
    o.y+=.174*vanish
    o.lean+=.091*beat(2);o.focus=-.317
    if(!o.absent){
      load(s,o,1,i%2===1)
      s.after(()=>{
        const p=head(o)
        for(let j=0;j<2;j++)sprinkle(s,'sweat'+i+j,p.x-.15,p.y,p.z+.222,progress(2,1.023,j*1.553+i*.325),sky,3,.133,.426,.671)
      })
    }
  }
}
function harvest(s){
  const {actor,t,over,beat,progress}=s
  for(let i=0;i<3;i++){
    const o=actor(workers[i],1.367-2.177*i,.148+.699*(i%2),.603)
    o.scale=1.003+i*.043
    go(o,o.x+.33,o.z,over(1,.097,.641),.713)
    lookUp(o,beat(2,.134,.86))
    point(o,1,beat(2,.29,.77),.321)
    const lift=over(4,-.101+i*.078,.266+i*.076)
    const p=V(2.417-i*2.109,.36,o.z+.17)
    bend(o,beat(3,.117,.974)*.929+arc(lift)*.27)
    load(s,o,lift,true,p)
    go(o,4.306-i*1.464,-.713+.461*i,over(4,.253+i*.077,.794+.101*i),1.114)
  }
}
function leafStage(s){
  const {actor,t,over,beat,fit,progress}=s
  const hop=actor('d',.013,-1.205,.148,.406)
  hop.joy=beat(2)+beat(5)
  hop.yaw-=.829*beat(4)
  const play=1-.81*beat(4,.031,.843)
  concert(s,hop,'fiddle',play)
  music(s,'grass',V(0,1.939,-.757),play)
  jump(hop,progress(2,1.132,1.331))
  for(const d of sides){
    const x=d*2.473
    const bloom=s.use('bloom '+d,g=>{
      trim(g,0,.485,0,.057,1.076,'#6f9a39')
      for(let i=0;i<2;i++)patch(g,0,.267+.19*i,.018,leaf(.206,.481),fern).rotation.z=i?.869:-.869
      patch(g,0,1.143,.058,petal(7,0,0,.419,.434,.198),d>0?rose:inks.rust)
      disk(g,0,1.151,.095,.152,.146,gold)
    })
    inFrame(bloom,x,.104,-.717,1,d*.172+(.052+.215*beat(3))*cos(t*4.076+d))
    const fly=over(3,-.403,1.592)
    flutter(s,'field '+d,x+1.032*cos(2*pi*fly+d),1.783+1.212*arc(fly)+.15*cos(4.028*t+d),.149,.954,d>0?sky:gold)
  }
  for(let i=0;i<2;i++){
    const o=actor(workers[i],-5.278-i*1.31,1.086+.214*i,1.327)
    go(o,-.926-i*1.692,1.107,over(4,-.152,.369+i*.153),.751)
    lookUp(o,beat(4,.452,.963));no(o,over(6,.061+.167*i,.529+.119*i))
    go(o,5.61-i*1.861,.73,over(6,.224+.132*i,1.042+.122*i),1.097)
    o.scale=.827
    load(s,o,1,i===1)
  }
}
function rain(s){
  const {actor,beat,t,step,over,progress}=s
  const storm=over(1,-.119,.913)
  for(let i=0;i<4;i++){
    const fog=s.use('storm'+i,g=>cloud(g,i%2?'#5c7195':'#40537d'))
    inFrame(fog,-6.394+i*3.348+2.204*storm,3.031+.19*cos(t*1.489+i),-.791+.103*i,2.382*storm)
  }
  const lift=over(3,.072,.66),wide=over(3,.336,.936)
  const x=-1.246
  const top=1.39+lift*1.076
  canopy(s,x,top,.549,wide,.414*(1-lift)+.045*sin(t*3.153))
  weather(s,'rain',over(2,-.158,.321),(px,py)=>Math.abs(px-x)<1.798*wide&&py<top+.246,1.24,97)
  for(let i=0;i<2;i++){
    const o=actor(workers[i],-4.21-i*1.134,.592,1.227)
    go(o,x+.45-i*.996,.392,over(1,.038,.981+i*.075),i?.537:-.483)
    lookUp(o,beat(2,.044,.961))
    jump(o,progress(2,.862,.347+i*.431),.219)
    const grip=over(3,-.108,.291)
    grasp(o,i?1:-1,V(x-.116,top-1.12+i*.081,.543),grip)
    bend(o,.721*arc(lift))
    o.joy=beat(4,.219,.973)
    o.surprise=beat(2,.158,.914)
  }
  const hop=actor('d',2.007,.474,-.788)
  const down=beat(5,.102,1)+beat(6,0,.47)
  const sneeze=progress(6,1.206,2.317)
  startle(hop,.671*beat(2))
  hop.sad=down;hop.shut=arc(sneeze)
  hop.lean+=.196*down-.421*arc(over(6,.167,.452))
  hop.lean+=.674*arc(sneeze)
  hop.nod+=.37*arc(sneeze)
  hop.open=arc(sneeze)>.317
  hop.joy=beat(6,.696,1)
  wave(hop,-1,over(6,.618,.977))
  concert(s,hop,'fiddle',1-storm,1-over(2,.613,.972))
  s.after(()=>{
    const p=mouth(hop)
    sprinkle(s,'achoo',...p.toArray(),sneeze,sky,16,.56,1.33,.56)
    if(down>0)for(let j=0;j<9;j++){
      const u=(s.t*.826+j*.416)%1
      const q=head(hop,.327*cos(j*3.112),.661-1.529*u,.233)
      const drip=s.use('drip'+j,g=>{disk(g,0,0,0,.042,.098,sky,o=>o(ivory,-.019,-.024,.012))})
      inFrame(drip,...q.toArray(),arc(u)*down)
    }
  })
}
function fall(s){
  const {t,over,beat,actor,progress}=s
  weather(s,'maple',.252+.748*beat(1)+.373*beat(5),null,2.01,19)
  for(let i=0;i<3;i++){
    const o=actor(workers[i],-4.051-.872*i,.182+i*.337,1.074)
    const start=.314-1.676*i
    go(o,start-.976,o.z,over(2,-.164,.742+.097*i),.877)
    const roll=over(3,.006+.109*i,.784+.108*i)
    const end=3.521+i*.211
    const x=mix(start,end,roll)
    const vanish=ease(roll,.732,.991)
    const acorn=s.use('nut '+i,g=>{
      disk(g,0,0,0,.393,.472,'#ba6a29',o=>o('#dd8b43',-.127,-.03,.153,.363,.141))
      trim(g,.109,.532,0,.085,.228,wood,-.77)
      disk(g,0,.26,.018,.447,.249,'#66412c',(o,a,r,l)=>{
        for(let j=-3;j<=3;j++)for(let n=0;n<3;n++)o('#855435',j*.149+n%2*.076,.16-n*.132,.091,.084)
      })
    })
    inFrame(acorn,x,.558-.251*vanish,-.019+i*.334-1.424*roll,(1-vanish)*(.955-i*.063),-(x-start)/.447)
    bend(o,.673*beat(2,.609+i*.051,.996))
    go(o,2.691-1.299*i,-.532+.614*i,roll,.074)
    both(o,.191,1.065,.547,arc(roll),'hold')
    o.surprise=beat(4,.094,.622)
    o.joy=beat(4,.587,.881)
    jump(o,progress(4,1.049,.302+i*.466))
    o.sad=beat(5)
    hug(o,.622*beat(5,.185,.893))
    const put=over(6,.114+.102*i,.636+.095*i)
    both(o,.471,1.191,.152,arc(put),'open')
    o.coat=put;o.joy+=put
  }
}
// Keep the three runs on the same folded snowbank. The opening in
// ag_lb_snow_dusk is only 6% of the page. The last step takes an ant down
// through the dark doorway, with the lamp fixed up above the snow.
function homeward(s,o,i){
  const time=s.t-s.at(5)-.436*(2-i)+.126
  if(time<=0)return
  const u=ease(time,0,3.306)
  const start=V(o.x,floor,o.z),end=V(2.073+.057*(i-1),floor,-2.263)
  const path=v=>{
    const p=start.clone().lerp(end,v)
    p.x+=.219*sin(2*pi*v)*sin(pi*v)+.176*arc(v)
    return p
  }
  const distance=start.distanceTo(end)
  const a=path(u),dir=path(u+.002).sub(path(u-.002))
  const step=ease(time,2.613,3.376)
  const turn=ease(time,0,.582)
  o.yaw=mix(o.yaw,Math.atan2(dir.x,dir.z),turn)
  o.look=1
  o.walk={dir:o.yaw,d:distance*u,total:distance}
  o.lean+=.131*arc(u);o.nod-=.115*arc(u)
  o.scale=1-.638*u
  o.x=a.x;o.z=a.z;o.y=a.y+.078*arc(step)
  o.absent=step===1
  const steps=s.use('tracks to cellar '+i,g=>{
    const first=disk(g,0,0,0,.051,.028,'#a49fc1',(o,a,r,l)=>l('#eae8f5',.015,[-.049,-.014],[-.016,-.028],[.039,-.016]))
    first.castShadow=false
    for(let j=1;j<15;j++)g.add(first.clone())
  })
  steps.children.forEach((m,j)=>{
    const v=(j+.31)/16,side=j%2?1:-1,k=1-.785*v
    m.visible=v<u
    if(!m.visible)return
    m.position.copy(path(v))
    m.position.x+=side*.089*k
    m.position.y+=.039
    m.rotation.x=-1.53
    m.rotation.z=-.751+side*.342
    m.scale.setScalar(k*ease(u,v,v+.042))
  })
}
function snow(s){
  const {actor,t,over,beat,progress}=s
  weather(s,'snow',1,null,-1.73,89)
  const lamp=V(2.068,1.697,-1.825)
  // All three footprints end inside the same opening. Its frame and
  // the top window are separate pieces, so a body cannot climb the wall.
  const porch=s.use('winter threshold',g=>{
    const arch=soft([[-.444,0],[-.444,.649],[-.331,.889],[0,1.025],[.331,.889],[.444,.649],[.444,0]],2)
    patch(g,0,0,0,arch,'#efaa45',(o,a,r,l)=>{for(let j=-4;j<=4;j++)l('#f6c966',.064,[j*.094,0],[j*.079,.97])})
    for(const d of sides){
      block(g,d*.448,.014,.097,.105,.721,.183,'#8c4628')
      disk(g,d*.438,.061,.112,.178,.077,'#e4eef9')
    }
    for(let j=-3;j<=3;j++)disk(g,j*.134,1.004-j*j*.026,.112,.161,.091,'#ecf2ff')
  })
  inFrame(porch,2.069,floor,-1.803,1,0,-.12)
  const lintel=s.use('snow cap',g=>{
    for(let j=-3;j<=3;j++)disk(g,j*.179,-j*j*.033,.1,.198,.137,'#ebf1fb')
  })
  inFrame(lintel,2.068,1.885,-1.877,.97)
  const glow=s.use('light from pantry',g=>{
    disk(g,0,0,0,.31,.067,'#ffac42',(o)=>o('#ffed97',0,-.029,.267,.08)).castShadow=false
  })
  const pulse=progress(5,2.094,2.271)
  inFrame(glow,...lamp.toArray(),(.601+.552*pulse+.109*sin(t*4.183)*pulse))
  halo(s,'all home',lamp,progress(5,1.071,3.742),'#ffdd81',8,.396)
  for(let i=0;i<3;i++){
    const o=actor(workers[i],(i-1)*2.016,.157+i*.277,.331-i*.345)
    const cold=beat(1)+beat(2)+beat(3)
    lookUp(o,beat(1,.053,.531))
    o.coat=1
    o.tilt+=.038*sin(t*25.26+i)*cold
    o.sad=cold
    const on=over(4,i*.116,.547+i*.122)
    o.warm=on;o.snow=over(2,.064+.127*i,.658+.113*i)*(1-on)
    go(o,.816*(i-1),.376+i*.106,over(3,.043,.694),.548-.446*i)
    hug(o,beat(3,.326,.872))
    both(o,.363,1.417,.076,arc(on))
    o.joy=on
    homeward(s,o,i)
  }
}
function doorway(s){
  const {actor,t,beat,over,progress}=s
  const pivot=s.sight(.208,.597,-1.193)
  const open=over(4,.031,.746)
  const close=ease(t,s.until(14)-.046,s.sc.tOut-.123)
  const knocks=[0,1,2].map(j=>arc(progress(2,.402,2.176+j*.483))**2)
  const tap=Math.max(...knocks)
  const g=s.use('cellar door',g=>{
    const shape=soft([[-.683,0],[-.683,1.123],[-.608,1.593],[-.353,1.836],[.031,1.941],[.354,1.849],[.604,1.628],[.697,1.131],[.689,0]],1)
    // The shelves in the warm opening continue on the following page.
    const room=group(g)
    patch(room,.692,0,0,shape,'#9e4b26',(o,a,r,l)=>{
      o('#df702d',.014,.982,.616,1.04)
      o('#f9ac3b',.015,1.123,.456,1.077)
      o('#ffe298',.019,1.603,.293,.994)
      r('#fbac41',-.71,0,1.42,.361)
      for(const d of sides){
        const x=d*.521
        o('#662d23',x,.664,.299,.317)
        for(let i=0;i<3;i++)for(let j=0;j<3-i;j++){
          const p=x+.138*(j+i*.5-1)
          o(d<0?'#feca44':'#b95c1b',p,.491+.134*i,.082,.087)
          o(d<0?'#ffe58b':'#8c401b',p,.523+.134*i,.072,.029)
        }
        l('#ffb645',.036,[x-.272,.401],[x+.267,.401])
      }
      for(let j=-2;j<=2;j++)l('#da7b32',.016,[j*.346,.02],[j*.209,.356])
    })
    for(let j=0;j<2;j++)block(g,.713,.003-.034*j,.055+.146*j,1.623+.152*j,.052,.259,j?'#ceb9b2':'#ebdbbd')
    const door=group(g,0,0,.043)
    patch(door,.686,0,0,shape,'#a45e30',(o,a,r,l)=>{
      for(let i=-3;i<=3;i++)l('#743b29',.026,[.217*i,0],[.217*i,1.931])
    })
    for(const j of [.341,1.339]){
      trim(door,.252,j,.042,.621,.13,'#503234')
      for(const x of [.057,.464])disk(door,x,j,.062,.036,.034,inks.ash)
    }
    disk(door,1.182,.809,.042,.076,.081,gold)
    return {door,room}
  })
  inFrame(g,pivot.x,.089,-1.217,1.117)
  const boards=s.use('pantry floor',g=>{
    for(let j=0;j<4;j++){
      block(g,-.094*j,-.064,-.318-.536*j,1.652+.069*j,.118,.529,j%2?'#e2954b':'#edac4a')
    }
  })
  inFrame(boards,pivot.x+.756,.094,-1.174)
  recess(s,g,g.userData.parts.room,2.248)
  foreground(s,'left of pantry',[[.033,.288],[.244,.288],[.243,.373],[.218,.421],[.207,.486],[.213,.686],[.202,.719],[.04,.724]],-1.188)
  foreground(s,'right of pantry',[[.315,.287],[.598,.299],[.598,.747],[.347,.747],[.342,.49],[.331,.416],[.315,.386]],-1.188)
  g.userData.parts.door.rotation.y=-2.389*open*(1-.962*close)-.019*tap
  const flakes=s.use('snow on the lintel',g=>{
    for(let j=0;j<7;j++)disk(g,0,0,.013*j,.069,.043,'#fffcf1')
  })
  const fall=progress(2,.762,3.269)
  inFrame(flakes,pivot.x+.776,2.227,-1.089)
  flakes.children.forEach((m,j)=>{
    const u=ease(fall,.031*j,.81+.026*j)
    m.position.set((j-3)*(.114+.096*u),.041-.013*(j-3)**2-2.061*u*u,.418*u)
    m.rotation.z=11*u+j
    m.scale.setScalar(1-ease(u,.78,1))
  })
  weather(s,'snow',.734,(x,y,z)=>x<-1.633&&y<2.669&&z<0,-.883,61)
  const x=pivot.x+.807
  const hop=actor('d',3.155,.542,-.918)
  const ant=actor('a',x-1.948,-2.251,1.358)
  const kid=actor('c',x-1.836,-2.151,1.308)
  hop.sad=1-over(12,.222,.846)
  hop.tilt+=.037*sin(t*24.616)*hop.sad
  both(hop,.087,.722,.401,beat(1))
  bend(hop,.861*beat(1,.283,.821))
  go(hop,x+.725,-.744,over(2,-.179,.409),-1.251)
  const raise=pulse(t,s.at(2)+2.04,s.at(2)+3.616,.331)
  grasp(hop,-1,V(x+.21-.136*tap,.89+.039*tap,-.816-.266*tap),raise)
  hop.focus+=.126*raise
  hop.lean-=.128*raise
  hop.lean+=.044*tap;hop.nod+=.191*tap
  hop.tilt-=.028*raise
  for(let j=0;j<3;j++)halo(s,'rap '+j,V(x+.056,.939,-1.013),progress(2,.375,2.303+j*.483),ivory,6,.226)
  go(hop,.574,.551,over(4,-.086,.699),-.947)
  lookUp(hop,.518*beat(3))
  both(hop,.216,.892,.437,beat(3),'open')
  concert(s,hop,'fiddle',beat(6),beat(6,.051,.859))
  music(s,'short tune',V(hop.x,1.594,.224),beat(6))
  hop.nod+=.331*beat(9);bend(hop,.846*beat(9))
  hop.cry=beat(9,.23,.951)
  ant.absent=open<.049
  ant.warm=1;ant.coat=1
  const emerge=ease(open,.519,1)
  go(ant,x,-1.877,ease(open,.049,.519),.46)
  go(ant,-1.741,.236,emerge,.757)
  ant.scale=.809+.191*emerge
  arm(ant,-1,.387,1.142,.328,arc(open))
  peek(ant,beat(5))
  pat(ant,1,over(5,.12,.969))
  no(ant,over(7,.223,.726))
  point(ant,1,beat(8,.038,.938))
  ant.angry=beat(8)
  kid.absent=t<s.at(10)-.313
  kid.warm=1
  go(kid,x,-1.798,over(10,-.067,.18),.621)
  go(kid,-.927,.953,over(10,.18,.572),.721)
  kid.sad=beat(10)
  lookUp(kid,beat(10)+beat(11))
  arm(kid,-1,.467,1.346,.127,beat(11,.051,.737),'open')
  ant.nod+=.276*beat(11)
  ant.tilt-=.163*beat(11,.483,.882)
  ant.joy=over(11,.641,.928)
  wave(ant,1,over(12,.18,.824))
  both(ant,.546,.986,.279,beat(13),'open')
  hop.joy=over(13,.369,.892)
  jump(hop,progress(14,1.049,.068),.361)
  for(const [i,o] of [ant,kid,hop].entries()){
    const start=s.at(14)+.243+i*.813
    const arrive=ease(t,start,start+1.071)
    const through=ease(t,start+1.071,start+1.819)
    const inside=ease(t,start+1.819,start+2.614)
    go(o,x,-.757,arrive,-2.944)
    go(o,x-.094,-1.956,through,2.544)
    go(o,x+2.516,-2.417,inside,1.609)
    o.y+=.084*arc(through)+.022*arc(arrive)
    o.scale=(o.scale??1)*(1-.218*arrive-.155*through)
    o.absent=o.absent||inside===1
  }
}
function guests(s,i,x,y,z,light=0,dance=0){
  const g=s.use('guest '+i,g=>{
    const colors=['#312334','#efa762','#667082','#563e35']
    const c=colors[i]
    const legs=[]
    if(i===0){
      disk(g,0,0,0,.404,.311,red,(o)=>{
        for(let j=0;j<5;j++)o(ink,.279*cos(j*1.256),.198*sin(j*1.256),.056)
      })
      trim(g,0,0,.036,.027,.582,ink,.57)
    }else if(i===1){
      disk(g,0,-.126,0,.519,.156,'#ecc78a')
      disk(g,-.198,.171,.031,.336,.342,'#eeaf38',(o,a,r,l)=>{
        const p=Array.from({length:27},(_,j)=>[cos(j*.434)*.011*j,sin(j*.434)*.01*j])
        l(wood,.041,...p)
      })
    }else if(i===2){
      for(let j=-3;j<=3;j++){
        const size=.251-.009*j*j
        disk(g,j*.139,-.017,.052*j,.15,size+.031,ivory)
        disk(g,j*.139,-.026,.052*j+.024,.145,size,c)
      }
    }else{
      disk(g,0,0,0,.266,.173,c)
    }
    const wings=group(g)
    if(i===3){
      for(const d of sides)disk(wings,-.064,.281,0,.12,.26,ivory).rotation.z=.738+d*.263
      disk(g,-.186,-.047,.042,.186,.146,'#cfa53f')
    }
    const glow=group(g,-.237,-.062,.081)
    if(i===3){
      disk(glow,0,0,0,.217,.188,'#fffa65')
      for(let j=0;j<7;j++)trim(glow,.34*cos(j*.898),.331*sin(j*.898),0,.127,.027,'#ffe954',j*.898)
    }
    const head=group(g,i===2?.463:.363,i===2?-.051:.116,.169)
    disk(head,0,0,0,.219,.201,i===1?'#f4ce8b':c,(o,a,r,l)=>{
      for(const d of sides){
        o(ink,d*.082,.031,.026,.029);o(rose,d*.122,-.048,.041)
      }
      l(ink,.016,[-.036,-.064],[0,-.094],[.036,-.061])
    })
    for(const d of sides){
      trim(head,.092*d,.203,0,.026,.238,c,-d*.293)
      disk(head,.124*d,.322,0,.043,.047,c)
    }
    if(i!==1)for(let j=-2;j<=2;j++)if(j!==0||i===2){
      const pivot=group(g,j*.149,-.128,-.079)
      trim(pivot,0,-.096,0,.052,.208,c)
      disk(pivot,.05,-.197,.021,.094,.038,c)
      legs.push(pivot)
    }
    return {glow,wings,legs,head}
  })
  const {legs,glow,wings,head}=g.userData.parts
  const u=.442*sin(s.t*7.151+i)
  for(const [j,m] of legs.entries())m.rotation.z=u*(j%2?-1:1)
  head.rotation.z=.17*cos(s.t*3.647+i)
  glow.scale.setScalar(light*(.983+.184*sin(7.134*s.t)))
  wings.rotation.x=1.194*cos(14.791*s.t)
  inFrame(g,x,y+.321+Math.abs(u)*dance+(i===3?1.041+.204*sin(4*s.t):0),z,1,.289*u*dance)
  g.scale.x=x>0?-.922:.922
  return g
}
function cellar(s){
  const {actor,over,beat,t,progress}=s
  const show=s.page===9,lit=show?over(2,.061,.578):0
  const dance=show?beat(4)+beat(6):0
  const ants=[]
  for(let i=0;i<3;i++){
    const dest=[-1.518,1.733,-.963][i]
    const o=actor('abc'[i],-4.571-i*.432,.389-i*.217,1.026)
    go(o,dest,.367+.901*(i===2),show?1:over(1,-.236+.084*i,.648+.091*i),-.391*dest)
    o.warm=1
    ants.push(o)
    if(!show){
      point(o,i===1?1:-1,beat(2,.119+i*.139,.826),.43)
      wave(o,1,over(5,.012+i*.084,.776+i*.112))
      o.joy=beat(6)+beat(7)
      jump(o,progress(7,.874,.617+i*.429),.213)
      lookUp(o,beat(6))
    }else{
      o.joy=lit
      o.down+=dance*.112*(1+cos(t*6.329+i))*.5
      o.tilt+=.221*dance*sin(6.337*t+i)
      both(o,.251+.195*cos(8.712*t+i),1.012,.364,beat(6),'open')
      jump(o,progress(4,.787,1.258+i*.307),.296)
      lookUp(o,beat(2)+beat(5))
    }
  }
  const hop=actor('d',-5.96,.331,.792)
  go(hop,.163,.263,show?1:over(1,.074,.993),-.154)
  if(!show){
    scan(hop,over(2,.036,.863),.906)
    hop.surprise=beat(2)
    const gift=over(3,.176,.844)
    hop.warm=gift
    arm(ants[1],-1,.531,1.337,.252,arc(gift),'hold')
    bend(hop,arc(gift))
    const sip=over(4,.077,.31)*(1-over(4,.491,.734))
    const bowl=beat(4,.06,.751)
    both(hop,.221,1.001+.321*sip,.429,bowl,'hold')
    hop.nod-=sip*.221;hop.shut=sip
    hop.joy=beat(4,.671,.973)+beat(7)
    arm(hop,1,.046,.856+.091*sin(13.478*t),.412,beat(4,.702,.954))
    s.after(()=>{
      const p=between(hop)
      const soup=s.use('warm soup',g=>{
        patch(g,0,0,0,soft([[-.377,.126],[.348,.117],[.212,-.191],[-.256,-.181]]),'#db7b39')
        disk(g,0,.113,.037,.352,.089,ivory,o=>o('#da9137',0,0,.283,.068))
      })
      inFrame(soup,...p.toArray(),bowl)
      steam(s,'soup',p,bowl*.66,.397)
    })
  }else{
    hop.warm=1
    const play=over(2,.551,.946)
    concert(s,hop,'fiddle',play,over(1,.119,.861))
    music(s,'concert',V(hop.x,1.785,.611),play)
    hop.joy=play
    hop.tilt+=.186*play*sin(t*3.176)
    hop.down+=.052*dance*cos(6.541*t)
  }
  for(let j=0;j<4;j++){
    const d=j%2?1:-1
    const u=show?1:over(6,.003+.118*j,.527+.149*j)
    const x=d*mix(5.816,3.53-(j>1?.961:0),u)
    const nearLamp=show&&j===3?beat(2):0
    guests(s,j,x*(1-.823*nearLamp),floor+nearLamp*1.243,j<2?.078:.961,lit,dance)
  }
}
function spring(s){
  const {actor,beat,over,progress,t}=s
  weather(s,'cherry',.92,null,.913,16)
  for(let i=0;i<8;i++){
    const g=s.use('sprout '+i,g=>{
      trim(g,0,.227,0,.044,.517,fern)
      for(const d of sides)patch(g,0,.093,.049,leaf(.196,.462),d>0?fern:inks.lime).rotation.z=d*.954
      patch(g,0,.534,.026,petal(6,0,0,.212,.211,.176),i%2?ivory:rose)
      disk(g,0,.534,.056,.059,.059,gold)
    })
    inFrame(g,-4.738+i*1.318,.091,i%2?1.529:-.818,over(1,i*.065,.438+i*.061),.158*sin(t*3.422+i))
  }
  for(let i=0;i<4;i++){
    const o=actor('abed'[i],4.125,-1.061,-1.271)
    const out=over(2,-.176+.109*i,.664+.14*i)
    o.scale=.226+.639*out
    go(o,-.843+1.338*i,.632-.231*i,out,-.921)
    go(o,-3.076+i*1.371,.416+.113*(i%2),over(3,.037,.931),-1.041)
    const l=over(i===3?4:3,.174,.638)
    const p=V(-1.877+i*1.349,.143,.794)
    bend(o,arc(l),1.113)
    load(s,o,l,false,p)
    if(i===3){
      o.joy=beat(5);jump(o,progress(5,1.144,.419),.23)
    }else{
      const turn=beat(6,.117,.977)
      o.yaw+=1.668*turn;o.joy=turn
      jump(o,progress(6,.938,.328+i*.354),.226)
    }
    go(o,-4.089+1.346*i,.572,over(7,.084,.945),-.827)
  }
  const u=over(7,.063,.961)
  if(u>0)for(let i=0;i<4;i++){
    const a=2*pi*(i/4+u)
    const g=s.use('season '+i,g=>{
      disk(g,0,0,0,.333,.333,[rose,fern,inks.rust,sky][i],(o,a,r,l)=>{
        for(let j=0;j<6;j++)o(i===1?gold:ivory,.137*sin(j*pi/3),.137*cos(j*pi/3),.054,.086,j*pi/3)
        o(gold,0,0,.081)
      })
    })
    inFrame(g,1.121*sin(a),3.052+.569*cos(a),.093,Math.min(1,arc(u)*6))
  }
}
const acts=[null,summer,harvest,leafStage,rain,fall,snow,doorway,cellar,cellar,spring]
export default function play(s){acts[s.page](s)}
play.openings={ag_bg_door:[.189,.372,.691]}
play.width=p=>[0,10.733,9.764,9.633,10.451,10.617,9.931,9.901,9.932,9.932,10.44][p]
