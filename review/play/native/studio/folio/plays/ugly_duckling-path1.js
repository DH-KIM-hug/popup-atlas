import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales29'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales29'
import {T} from '../paper.js?v=tales29'

// The colour of the bill, the feet and the neck tell the passage of a
// year. Four familiar small yellows make a long line on both shores.
const family='gbklm',brood='bklm',geese='dno',swans='ipq'
const milk='#fff7dd',flax='#e4aa5d',sepia='#845027',moss='#658442',plum='#8468a0',lagoon='#579dba'
const unit=o=>o.size*(o.scale??1)
function echo(s,o,name){
  const v=s.voices.find(a=>a.who===name)
  if(v){o.speaking=true;o.open=!!v.open;o.level=v.level}
  return o
}
function place(s,k,x,z,yaw,scale=1,y=floor){
  const o=s.actor(k,x,z,yaw,y)
  o.scale=scale
  if(k==='j'||k==='w')echo(s,o,'hero')
  if(k==='n'||k==='o')echo(s,o,'geese')
  if(k==='u')echo(s,o,'ducks')
  if(k==='p'||k==='q')echo(s,o,'swan')
  return o
}
function onPage(s,k,u,v,z,yaw,scale=1){
  const p=s.sight(u,v,z)
  return place(s,k,p.x,p.z,yaw,scale,p.y)
}
export default function play(s){
  const pages=[null,nest,pond,yard,thicket,marsh,autumn,frost,cabin,spring,mirror,kin]
  pages[s.page](s)
  for(const o of Object.values(s.cast))o.groundScale=o.scale
}
play.width=n=>[0,10.216,10.621,10.526,10.076,10.623,10.478,10.311,9.735,9.874,10.063,10.732][n]
// Each panel has two serrated edges. The top ring and the lower cup
// share the very same alternating teeth, even around the back of an egg.
function eggshell(g,cap){
  const sides=16,half=pi/sides,w=Math.tan(half)
  const rings=cap?[[.413,.019],[.598,.824],[.826,.632],[.968,.328],[1.019,.071]]:[[0,.134],[.048,.547],[.19,.875],[.334,.99],[.413,1]]
  for(let j=0;j<sides;j++){
    const a=j*2*half
    const q=group(g)
    q.rotation.y=a
    const polygon=[]
    const heights=(i,d)=>i===(cap?0:rings.length-1)?.421+.069*d*(j%2?1:-1):rings[i][0]
    const radius=i=>i===(cap?0:rings.length-1)?1:rings[i][1]
    for(const d of [-1,1])for(let l=0;l<rings.length;l++){
      const i=d<0?l:rings.length-l-1
      polygon.push([d*w*radius(i),heights(i,d)])
    }
    const m=patch(q,0,0,0,polygon,j%2?'#ffedce':'#fff2da')
    const geo=m.geometry,attr=geo.attributes.position
    for(let i=0;i<attr.count;i++)attr.setZ(i,attr.getZ(i)+Math.abs(attr.getX(i))/w)
    attr.needsUpdate=true;geo.computeVertexNormals()
    geo.computeBoundingSphere()
  }
  if(cap)disk(g,0,1.012,0,.095,.095,'#fff2da').rotation.x=-1.57
  for(let j=0;j<5;j++){
    const a=j*1.276+.21
    const r=group(g)
    r.rotation.y=a
    const p=disk(r,0,cap?.626:.193,cap?.838:.91,.139+.039*(j%3),.064+.021*(j%2),'#cd9166')
    p.rotation.x=cap?.562:-.639
  }
}
function splitEgg(s,key,bird,p,r,crack,open,shake,keep,roll=0){
  const g=s.use('shell '+key,g=>{
    const top=group(g)
    eggshell(top,true)
    const cup=group(g)
    eggshell(cup,false)
    const seam=patch(g,0,.426,1.041,[[-.816,.014],[-.364,.063],[.019,-.069],[.376,.068],[.793,-.048],[.341,.022],[0,-.112],[-.391,.014]],sepia)
    return {top,cup,seam}
  })
  const {top,cup,seam}=g.userData.parts
  const h=2.666*r
  const tilt=shake*.189*sin(15.76*s.now)
  inFrame(g,p.x,p.y,p.z,r,tilt)
  g.scale.y=h
  seam.visible=crack>.076&&open<.19
  seam.scale.x=crack
  cup.scale.setScalar(Math.max(.001,1-.129*open))
  cup.visible=keep||open<.982
  if(keep){
    // The shell cap rides the down until the rim slips. It then rolls
    // over the front of the straw and settles on the grass, open side up.
    const target=bird.obj.perch.getWorldPosition(V())
    const end=s.sight(.365,.766,1.467)
    const cap=V(p.x,p.y+.411*h,p.z)
    cap.lerp(target,open)
    cap.y-=.031*open
    cap.lerp(end,roll);cap.y+=.417*arc(roll)
    const bounce=clamp((roll-.692)/.308)
    cap.y+=.144*arc(bounce)
    const turn=.124*open+3.127*pi*roll
    cap.x+=.411*h*sin(turn)*open
    const height=h*(1-.244*open)
    cap.y-=.411*height*cos(turn)
    const free=s.use('rolling shell',q=>eggshell(q,true))
    inFrame(free,cap.x,cap.y,cap.z,r,turn)
    free.scale.y=height
    top.visible=false
  }else{
    top.position.set(2.374*open,1.663*arc(open),.096)
    top.rotation.z=-2.44*open
    top.scale.setScalar(Math.max(.001,1-open**3))
    top.visible=open<.986
  }
}
function iris(s){
  for(const d of sides){
    const p=s.sight(.5+.388*d,.987,3.311)
    const g=s.use('iris '+d,g=>{
      for(let j=-4;j<=4;j++){
        const m=group(g,.034*j,0,.023*j)
        patch(m,0,0,0,leaf(.083,.61+.31*cos(j*4.712)),j%2?moss:'#447038').rotation.z=j*.191
      }
      for(let i=-1;i<=1;i++){
        const m=group(g,i*.296,0,.09*i)
        const h=.599+.161*cos(i*3.472)
        trim(m,0,h*.5,0,.031,h,moss)
        for(let j=-1;j<=1;j++)patch(m,.024*j,h,.018*j,leaf(.111,.247),j===0?'#69467d':'#9b6996').rotation.z=-.986*j
        disk(m,0,h,.073,.034,.048,gold)
      }
    })
    inFrame(g,...p.toArray(),.896,.058*sin(2.417*s.now+.734*d))
    lotus(s,'nest flower '+d,p.clone().add(V(-.139*d,.037,.388)),.594,true,'#f998af')
  }
}
function nest(s){
  const {t,at,progress,step,beat,now,sight}=s
  iris(s)
  const pad=step(2,2.262,-.334)
  const sing=beat(2,.291,.921)
  const greet=step(7,1.733,1.493)
  const mom=onPage(s,'g',.514+.136*pad-.05*greet, .538+.261*greet-.076*arc(greet),-.707+1.213*greet,-1.13,1.167)
  mom.brood=1-pad
  mom.fly=arc(greet)
  mom.flap=.781*arc(greet)
  mom.down=.09*(1-pad)
  mom.dip=sing*(.314+.254*sin(7.476*t))+.251*greet
  mom.lean=.194+.126*sing
  mom.nod+=.146+.086*sin(now*3.472)+.058*sing
  mom.tilt+=.117*sin(now*3.47)*sing
  mom.nearWing=sing*(.57+.275*sin(t*7.476))+.886*greet
  mom.joy=.871*sing+.834*step(7,.731,5.316)
  mom.call=sing*(.58+.331*sin(8.526*t))
  mom.spread=step(3,.632,-.342)-step(3,1.202,1.147)
  if(sing)music(s,'lullaby',headAt(s,mom,-.452,1.528),sing,4,'#563442')
  const spots=[[.368,.477,.133],[.427,.441,-.223],[.489,.436,-.381],[.551,.463,-.577]]
  for(const [i,k] of [...brood].entries()){
    const [u,v,z]=spots[i]
    const p=sight(u,v,z)
    const time=at(3)-.391+.454*i
    const crack=ease(t,time-.238,time)
    const open=ease(t,time+.084,time+.69)
    const q=arc(open)
    const landing=clamp((t-time-.828)/1.334)
    const destination=sight([.18,.262,.733,.831][i],i%2?.85:.801,i%2?1.211:.557)
    const pos=p.clone().lerp(destination,landing)
    pos.y+=.369*q+.703*arc(landing)
    const chick=place(s,k,pos.x,pos.z,(i<2?1:-1)*(.791-.457*arc(landing)),.921*open,pos.y)
    chick.fly=q+.883*arc(landing)
    chick.spread=q+.894*arc(landing)
    chick.rate=12.918+i*.271
    chick.flap=Math.max(q,arc(landing))
    if(landing===1)jump(chick,progress(3,.628,2.089+i*.206),.163)
    chick.joy+=.739*q+beat(3,.639,.997)+.811*greet
    chick.call=beat(3,.564,.914)*(.457+.367*sin(t*11.3+i))
    chick.focus+=.262*sin(t*2.893+i)
    chick.nod+=.293*beat(4,.247,.944)-.168*beat(5,.235,.499)
    if(open<1)splitEgg(s,k,chick,p,.201,crack,open,crack*(1-open),false)
  }
  const point=sight(.465,.623,.831)
  const shake=beat(4,.127,.951,.388)
  const crack=step(5,.911,-.396)
  const open=step(5,.689,.48)
  const drop=step(6,1.786,-.337)
  const hop=progress(5,1.231,.851)
  const settle=step(6,1.359,.572)
  const p=point.clone().lerp(sight(.463,.838,1.151),settle)
  p.y+=.23*open*(1-settle)+.372*arc(hop)
  const child=place(s,'f',p.x,p.z,-.86+1.854*settle,.99*open,p.y)
  child.joy+=.871*arc(hop)+.78*greet
  child.fly=arc(hop)
  child.tucked=settle<.147
  child.flap=.839*arc(hop)
  child.spread=.613*beat(5,.299,.582)
  child.rate=10.326
  child.nod+=-.331*beat(5,.549,.928)+.204*drop-.473*greet
  child.tilt+=-.291*beat(5,.639,.988)
  child.surprise+=beat(6,.072,.73)
  child.focus+=.152*sin(3.287*now)
  child.call=beat(5,.237,.388)
  if(open>0&&open<1)sprinkle(s,'shell flecks',point.x,point.y+.337,point.z,open,milk,11,1.314,1.139)
  s.after(()=>splitEgg(s,'spotted',child,point,.379,crack,open,shake,true,drop))
  // A matching straw lip hides the bottom halves of the five shells.
  if(!settle)foreground(s,'straw',[[.286,.564],[.33,.587],[.372,.61],[.407,.662],[.478,.681],[.547,.672],[.607,.631],[.661,.57],[.688,.508],[.702,.729],[.29,.724]],.997)
}
function headAt(s,o,dx=0,dy=0){return V(o.x+dx,o.y+dy*unit(o),o.z+.377)}

// Every splash starts at the contact line, even while the bird itself
// ducks under or jumps clear. The printed foreground hides the dive.
function wake(s,key,p,k,c='#a7e1e4',power=1,dir=1){
  if(power<=.004)return
  const g=s.use('bow wave '+key,g=>{
    for(let i=0;i<5;i++){
      const path=[]
      const a=u=>(i===4?.126:1.746*i+.294)+(i===4?2.923:1.219)*u
      for(let j=0;j<=18;j++)path.push([cos(a(j/18)),-.209*sin(a(j/18))])
      for(let j=18;j>=0;j--)path.push([cos(a(j/18)),(.032*sin(pi*j/18)-.209)*sin(a(j/18))])
      patch(g,0,0,0,path,i>=4?milk:c)
    }
  })
  inFrame(g,p.x,p.y,p.z+.411*k,k*power)
  for(const [i,w] of g.children.entries()){
    const u=(s.now*.868+i*.245)%1
    const scale=i===4?.718+.068*sin(6.64*s.now):.592+.529*u
    w.position.set(-dir*(i===4?.032:.339*u),.054,.014-.078*i)
    w.scale.set(scale,scale,.87)
    w.visible=i===4||u>.04&&u<.96
  }
}
function duckOnWater(s,k,u,v,z,yaw=1.521,size=1){
  const p=s.sight(u,v,z)
  const bird=place(s,k,p.x,p.z,yaw,size,p.y)
  bird.swim=1
  bird.y+=unit(bird)*(-.321+.032*sin(s.now*4.124+bird.phase))
  return {bird,p}
}
function pond(s){
  const {t,now,step,beat,at,over,progress}=s
  const water=.646
  const enter=step(1,5.521,-1.277)
  const pass=step(2,5.62,-.26)
  const finish=step(4,12.009,-2.617)
  const lookBack=step(3,1.134,-.944)-step(3,1.72,2.294)
  const lead=.258+.263*enter+.134*pass+.296*finish+.134*step(5,2.931,-1.329)
  for(const [i,k] of [...family].entries()){
    const start=at(1)+.14+i*.704
    const hop=clamp((t-start+.811)/.862)
    const u=lead-(i?.049+i*.085:0)-.064*(1-hop)
    const v=water-.021-.043*pass+.021*sin(8.23*u+.3*i)
    const {bird:o,p}=duckOnWater(s,k,u,v,-.331+i*.104,i?1.514-.31*arc(hop):1.507-2.429*lookBack,i?.993:1.061)
    const play=i?pulse(t,at(3)-.373+.174*i,at(3)+2.052+.367*i,.422):0
    o.y+=.335*arc(hop)+.421*(1-hop)+.074*play*sin(12.114*t+i)
    o.fly=arc(hop)
    o.swim=ease(hop,.592,1)
    o.nod+=.098*sin(4.228*t+i)+.092*lookBack
    o.focus+=.179*sin(1.782*t+i)+.196*lookBack
    o.flap=Math.max(.993*arc(hop),.874*play)
    o.rate=i?11.63:6.11
    o.call=.621*play*(.58+.419*sin(t*8.442+i))
    o.joy=play+.62*arc(hop)+.288*lookBack
    wake(s,'paddle '+k,p,unit(o),undefined,o.swim)
    splash(s,'entry '+k,p,clamp((t-start)/1.046),i?.51:.871,'#9ae8fa')
    if(i)for(let j=0;j<2;j++){
      const time=at(3)-.837+.391*i+1.307*j
      splash(s,'frolic '+k+j,p,clamp((t-time)/1.022),.486,'#6ddaf7')
    }
  }
  const paddle=step(2,7.04,-2.93)
  const down=step(4,.649,2.579),up=step(4,.419,3.773)
  const tilt=pulse(t,at(4)+2.688,at(4)+3.222,.266)
  const alone=step(5,1.756,-.349)
  const u=-.13+.242*enter+.069*paddle+.041*over(4,.029,.38)+.081*step(4,1.168,3.06)+.032*alone
  const {bird:f,p}=duckOnWater(s,'f',u,water-.014,.587,1.458,.99)
  const rise=progress(4,.924,4.025)
  const arcUp=arc(rise)
  const dip=down-up
  f.y+=-1.421*dip+.317*arcUp+.113*beat(4,.087,.321)
  f.roll=-.816*tilt+.317*arcUp
  f.x-=.221*tilt
  f.flap=.785*arcUp+.594*beat(4,.081,.312)
  f.rate=10.61
  f.dip=.88*tilt+.283*alone
  f.sad=.844*alone
  f.nod+=.219*alone-.264*arcUp+.127*sin(t*4.152)
  f.joy=.73*beat(4,.019,.371)+.91*arcUp
  f.shut=dip
  f.call=.673*arcUp
  f.tilt+=-.23*alone
  wake(s,'last',p,unit(f),'#abe6eb',1-dip)
  bubbles(s,'where did he go',p,dip*.749,8,.654,.188)
  ring(s,'dive',p,progress(4,1.398,2.677),.867)
  splash(s,'submerge',p,progress(4,.711,2.522),.436,'#74d1e8')
  splash(s,'resurface',p,progress(4,1.182,3.93),.771,'#74d1e8')
  foreground(s,'pond',[[0,.051],[.015,.261],[.047,.339],[.051,.429],[.112,.428],[.078,.457],[.119,.497],[.111,.543],[.145,.528],[.153,.577],[.119,.645],[.132,.659],[.165,.69],[.241,.692],[.286,.684],[.359,.681],[.445,.689],[.481,.692],[.528,.697],[.603,.686],[.654,.693],[.692,.691],[.727,.694],[.797,.679],[.868,.686],[.864,.606],[.894,.613],[.882,.558],[.848,.512],[.865,.493],[.89,.527],[.886,.466],[.938,.511],[.926,.416],[.952,.417],[.973,.353],[1,.071],[1,1],[0,1]],1.582)
  skimmer(s,s.sight(.752-.465*enter+.794*finish,.392+.044*sin(2.937*now),.374),.324)
}

function teardrop(s,o,u,d){
  if(u<=0||u>=1)return
  s.after(()=>{
    // Pin first to the moving cheek. Detach when it starts falling.
    const p=head(o,.298*d,-.018,.239)
    const v=ease(u,.31,.959),k=ease(u,0,.32)*(1-ease(u,.891,1))
    const g=s.use('one tear',g=>{
      patch(g,0,0,.014,soft([[-.074,.048],[0,.177],[.084,.067],[.111,-.031],[.046,-.105],[-.054,-.101],[-.099,-.022]],2),'#63c0dc')
      disk(g,.029,.016,.059,.029,.044,'#fffbee').rotation.z=.384
    })
    inFrame(g,p.x+d*.017*v,mix(p.y,o.y+.031,v*v),p.z+.05,k*unit(o)*.984)
    if(v>.902)ring(s,'drop',V(p.x,o.y+.022,p.z),(.098-(1-v))/.098,.199,milk)
  })
}
function yard(s){
  const {t,now,at,step,beat,over,progress}=s
  const arrive=step(2,4.001,-.122)
  const crow=beat(3,.018,.927),mock=beat(4,.04,.917)
  const pullBack=step(5,1.139,.417)
  const approach=step(6,3.343,.081)
  const hug=step(6,.95,3.27)-step(9,1.447,.098)
  const kiss=step(6,1.349,3.409)-step(7,1.238,.049)
  const defend=beat(7,.375,.945)
  const bow=step(8,1.336,2.631)-step(8,1.163,4.794)
  const leave=step(9,4.273,2.291)
  const regret=step(8,1.348,.141)
  const peck=beat(1,.103,.683)
  const hen=place(s,'e',-3.612,-.96,1.276)
  hen.dip=peck*(.571+.39*sin(t*6.824))+.385*bow
  hen.lean+=hen.dip*.636
  hen.sad=.715*pullBack
  hen.focus+=-.41*leave
  hen.nod+=.187*bow
  const cock=place(s,'h',-2.165,-.627,.723)
  go(cock,-1.759,-.264,step(3,1.1,.097),1.109)
  cock.stretch=crow*(.67+.31*sin(t*6.777))
  cock.flap=.734*beat(3,.036,.473)
  cock.rate=9.144
  cock.call=.926*beat(3,.055,.397)
  cock.nod+=-.336*crow+.226*bow
  cock.lean+=.277*crow+.583*bow
  cock.dip=.537*bow
  cock.shut=bow
  cock.sad=regret*.737
  cock.surprise=.732*beat(7,.294,.839)
  cock.farWing=crow*.853
  cock.focus+=-.998*leave
  for(const [i,k] of [...'tu'].entries()){
    const o=place(s,k,2.156+1.353*i,-.914-.227*i,-.824-.215*i)
    const call=beat(4,.03+.185*i,.241+.117*i)
    go(o,1.82+1.456*i,-.379-.247*i,step(4,1.348,.245*i),-.871-.321*i)
    o.call=call
    o.rate=8.164+i*1.314
    o.flap=mock*(.644+.199*sin(6.71*t+i))
    o.nod+=.139*mock*sin(9.22*t+2.1*i)+.292*bow+.131*sin(now*3+i)*peck
    o.dip=bow*.593
    o.stretch=.469*mock
    o.sad=regret*.766
    o.shut=bow
    o.joy=.746*mock
    o.surprise=beat(7,.333,.891)
    o.lean+=.25*mock+.396*bow
    o.focus+=.202*sin(t*3.164+i)*mock
  }
  const mom=place(s,'g',6.411,1.331,-1.473,1.147)
  go(mom,.386,.482,approach,-1.317)
  mom.call=beat(6,0,.064,.51)
  mom.cradle=hug
  mom.nearWing=.763*hug
  mom.farWing=.57*hug+.387*defend
  mom.sad=.759*(pullBack-approach)+.758*leave
  mom.joy=.789*kiss
  mom.shut=kiss
  mom.dip=.277*kiss
  mom.tilt+=.238*kiss
  mom.nod+=.166*kiss-.231*defend+.178*leave
  mom.focus+=-.317*defend+.302*leave-.386*kiss
  mom.fluff=.459*hug
  const f=place(s,'f',-5.964,1.797,1.338,1.069)
  const far=-.449
  const turn=step(4,.871,.024)-step(5,1.244,.731)
  const listen=step(6,1.883,1.591)-step(8,1.112,.449)
  const drop=pullBack-.677*kiss-.343*(approach-kiss)
  go(f,far,.818,arrive,-.828)
  f.yaw+=1.785*turn+.255*pullBack+.614*listen-.604*kiss
  f.look=Math.sign(f.yaw)
  go(f,-5.914,1.31,leave,-1.422)
  f.surprise=.639*crow+.39*mock
  f.sad=.468*mock+.823*drop+.216*regret
  f.dip=drop*.437
  f.nod+=.111*drop-.143*listen-.253*(crow+mock)+.177*leave
  f.lean+=.241*drop-.204*crow-.148*mock
  f.shut=kiss
  f.tilt+=.112*crow-.31*listen
  f.fluff=.39*kiss
  f.stretch=.39*defend
  f.tremble=.38*beat(5,.274,.577)
  f.focus+=.187*listen-.219*kiss-.096*regret
  teardrop(s,f,progress(5,1.617,2.793),1)
  if(kiss>0)s.after(()=>{
    mom.nuzzle=head(f,.249,.386,-.141)
    mom.huddle=kiss
    mom.obj.pose(now,mom)
  })
  // Foreground hedges remain in front of the little bird on both walks.
  const hedge=s.use('garden hedge',g=>{
    for(let j=0;j<5;j++)disk(g,.204*j,.056,.042*j,.237,.418-j*.057,j%2?'#759448':'#537446')
  })
  inFrame(hedge,-4.324,floor,2.227,1)
  for(const d of sides){
    const p=s.sight(.5+d*.455,.997,2.633)
    for(let j=0;j<4;j++)flower(s,'yard '+d+'.'+j,p.clone().add(V(-d*.164*j,.021,j*.052)),.404+.073*cos(j*3.987),'daisy',j%2?gold:milk)
  }
}

// The dry lane narrows towards the lake. These near leaves turn at
// their roots when the bird pushes through. They spring back separately.
function stalks(s,key,p,k,bend,side=1,night=false,bulrush=true){
  const g=s.use('bulrush '+key,g=>{
    const a=night?'#392e39':'#55602f',b=night?'#67434b':'#8a9943',c=night?'#251e31':'#82482d'
    if(bulrush){
      trim(g,0,1.299,-.077,.037,2.643,a)
      patch(g,0,2.02,-.048,soft([[-.082,.013],[-.117,.236],[-.106,.579],[-.07,.693],[.061,.699],[.104,.551],[.109,.103],[.062,-.042]],2),c,(o,e,r,l)=>{
        for(let j=0;j<13;j++)l(shade(c,1.397),.013,[-.071,.107+.036*j],[-.017,.131+.036*j])
      })
      trim(g,0,2.768,-.058,.031,.167,c)
    }
    const leaves=[]
    for(let j=-1;j<=1;j++){
      const m=group(g,.031*j,0,.042*j)
      const w=j===1?.109:.14,h=1.164+.476*(j+1)
      const arc=[[0,.03],[w,h*.528],[w+.094,h*.74],[w+.369,h],[w+.067,h*.893],[-w,h*.583],[-.06,.069]]
      patch(m,0,0,0,soft(arc,1),j===1?a:b,(o,e,r,l)=>{
        e(shade(j===1?a:b,.71),[[0,.033],[0,h*.537],[.105,h*.774],[w+.284,h*.955],[.082,h*.894],[-w+.033,.533*h],[-.053,.061]])
      })
      leaves.push({m,j})
    }
    return {leaves}
  })
  inFrame(g,...p.toArray(),k,bend)
  g.scale.x=k*side
  for(const {m,j} of g.userData.parts.leaves)m.rotation.z=.339*j-.216+.041*sin(s.now*1.894+1.971*j+p.x)
  return g
}
function thicket(s){
  const {t,now,at,step,beat,over,sight,progress}=s
  const curious=step(2,1.115,.033)-step(4,.758,-.758)
  const move=step(4,4.373,-.202)
  const far=step(5,5.014,-.627)
  const f=place(s,'f',-2.994,1.413,1.43,1.057)
  go(f,-.719,1.243,step(1,4.196,-.143),.72)
  f.yaw+=curious*(-1.664+1.951*step(2,2.016,1.871))
  f.nod-=.554*curious
  f.focus+=.231*curious*sin(t*1.912)
  f.stretch=.919*curious
  f.tilt+=.212*sin(2.363*now)*curious
  f.surprise=beat(2,.219,.832)
  f.joy=.749*beat(3,.195,.829)
  go(f,.753,.482,move,.879)
  go(f,-.101,-2.113,far,2.167)
  const part=beat(4,.221,.868)
  f.nearWing=.589*part
  f.farWing=.815*part
  f.lean+=.33*part
  f.shut=.614*beat(4,.48,.675)
  f.dip=.391*part
  f.roll+=.081*part*sin(3.33*t)
  f.nod+=.149*part+.19*far
  for(const [i,u] of [.026,.119,.205,.738,.851,.962].entries()){
    const p=sight(u,1.067-.029*cos(i*3.124),2.086)
    const wind=.044*sin(1.435*now+i*4.913)
    stalks(s,'path '+i,p,1.137+.376*cos(i*4.97),(i<3?-1:1)*(.18+.127*cos(i)) +wind,i<3?1:-1)
  }
  for(const d of sides){
    const j=d===1?.753:.051
    const wipe=step(4,.935,j)-step(4,1.296,2.782+j)
    const tremble=beat(4,.792,.993)
    const p=sight(.503+d*.188,1.009,1.946)
    const angle=(-.411+.576*wipe+.041*sin(t*1.93+d)+.053*tremble*cos(t*12.57+j))*d
    stalks(s,'sweep '+d,p,d===1?.879:.773,angle,-d,false,d>0)
  }
  for(let i=0;i<23;i++){
    const lag=at(3)-.396+(i*.736)%2.914,u=clamp((t-lag)/1.865)
    if(!u||u>=1)continue
    const p=sight(.256+.342*((i*.681)%1)+.115*u,.259+.302*((i*.381)%1)+.15*u,.664)
    const g=s.use('pollen '+i,g=>{
      patch(g,0,0,.031,[[0,-.095],[.023,-.023],[.078,0],[.021,.019],[0,.124],[-.022,.021],[-.076,0],[-.018,-.021]],'#fff69a')
      disk(g,0,0,.054,.023,.023,milk)
    })
    inFrame(g,...p.toArray(),arc(u)*(.547+.297*(i%3)),1.9*u)
  }
}

function willow(s,d,c,k=1,shake=0){
  const p=s.sight(d<0?-.036:1.036,-.022,2.944)
  const g=s.use('willow '+d+c,g=>{
    patch(g,0,0,0,soft([[0,-.176],[.689,-.412],[1.15,-.394],[1.613,-.756],[1.131,-.283],[.772,-.201],[.079,.149]],1),c)
    const strands=[]
    for(let j=0;j<6;j++){
      const stem=group(g,.367+.196*j,-.186-.055*j-.096*sin(j*1.322),.077*j)
      const h=1.01+.453*sin(1.513*j)-j*.051
      trim(stem,0,-h*.49,0,.021,h,c)
      for(let i=0;i<6;i++){
        const q=patch(stem,0,-h*i*.184,.021*i,leaf(.164+.031*cos(3.4*i),.343+.085*sin(3.72*i+j)),shade(c,1+.097*i))
        q.rotation.z=pi+(.711-.098*i)*(i%2?1:-1)
      }
      strands.push(stem)
    }
    return {strands}
  })
  inFrame(g,...p.toArray(),k,-d*.032*sin(s.now*1.348))
  g.scale.x=-d*k
  g.userData.parts.strands.forEach((m,i)=>m.rotation.z=.172+.118*sin(1.872*s.now+d*.746*i)+.276*shake*sin(s.now*17.346-i))
}
function marsh(s){
  const {t,at,step,beat,over,now,progress,sight}=s
  if(s.plate==='ud_bg_swamp'){
    const meet=step(3,2.387,-.376)
    const joy=step(3,1.232,3.469)
    for(const [i,k] of [...geese].entries()){
      const u=.565+.131*i-.036*meet
      const v=.756+.067*(i%2)+.031*cos(4.357*i)
      const {bird:o,p}=duckOnWater(s,k,u,v,.181+.405*(i%2),-1.196+.16*cos(i*4.763),1.049)
      const nod=pulse(t,at(3)+1.628+.351*i,at(3)+2.291+.427*i,.366)
      const hi=pulse(t,at(3)+2.261+.258*i,at(3)+4.827,.532)
      o.dip=nod*.721+.27*beat(1,.427,.969)*sin(t*3+i)
      o.call=beat(3,0,.212)*(.589+.231*cos(t*8+i))
      o.stretch=.539*beat(2,.233,.94)
      o.lean+=nod*.278
      o.nod+=.147*nod-.093*hi+.116*beat(4,.18,.922)*cos(t*4.165)
      o.joy=.778*hi+.882*beat(4,.554,.983)
      o.focus+=.073*sin(t*2.847+i)
      o.spread=hi*(.623+.293*sin(6.261*t+i))
      o.nearWing=.216*hi
      wake(s,'mist '+k,p,unit(o),'#cfdee2',1,-1)
    }
    const {bird:f,p}=duckOnWater(s,'f',.074+.228*step(1,3.404,-.342)+.066*joy,.79,.296,1.241,1.128)
    const hop=progress(4,2.991,.33)
    const h=hop===1?0:arc((3*hop)%1)
    f.y+=h*.582
    f.fly=h
    f.flap=h
    f.rate=12.269
    f.stretch=.495*meet
    f.spread=.217*beat(2,.147,.71)
    f.nod+=-.147*meet+.082*sin(5.7*t)-.134*h
    f.tilt+=-.228*beat(3,.164,.478)
    f.dip=.46*beat(1,.729,.901)
    f.surprise=.759*beat(3,0,.339)
    f.joy=.817*joy
    f.call=beat(4,.033,.14)
    wake(s,'visitor',p,unit(f),'#e1ece2')
    for(let i=0;i<3;i++)splash(s,'hopping '+i,p,progress(4,.773,1.281+i*.998),.58,'#9ebdc8')
    // Keep the moving reed stems in front of the pond while the light
    // changes. Cutouts of the old sky would leave a rectangle at dusk.
    if(s.site)stalks(s,'bank left',sight(.024,.965,1.88),.89,.18,-1)
    else foreground(s,'left reeds',[[0,.31],[.081,.48],[.111,.538],[.113,.639],[.081,.671],[.08,.715],[0,.734]],1.759)
    return
  }
  const bang=at(6)-.476
  const shock=pulse(t,bang+.112,bang+.362,.143)
  const panic=ease(t,bang,bang+.194)
  const rest=step(8,1.972,-.004)
  const hush=step(8,2.033,2.518)
  const fear=panic-rest
  const hide=step(7,1.812,-.516)
  const game=1-panic
  const rattle=shock+.391*(pulse(t,at(7)+4.552,at(7)+4.881,.293))
  for(const d of sides){
    willow(s,d,'#351e38',d<0?.909:.803,rattle)
    const p=sight(.51+d*.123,1.034,2.833)
    const cover=step(7,1.097,.397)-.033*rest
    stalks(s,'haven '+d,p,.971+d*.021,d*(-.59+.823*cover+.042*sin(now*2.427+d)+.151*rattle*sin(t*16)),-d,true,false)
  }
  const swim=(t-at(5))*1.782
  const playU=.506+.084*sin(swim)*game
  const v=.581+.028*cos(swim)*game+.252*hide
  const {bird:f,p}=duckOnWater(s,'f',playU,v,.463+hide*.756,-1.154+game*.319*sin(swim)-1.125*step(6,1.517,.117)+2.617*step(7,1.116,-.914)+.241*hide,1.123)
  f.surprise=fear
  f.roll+=-.214*shock
  f.flap=game*.733+shock*.908
  f.rate=9.224
  f.y+=.118*game*cos(swim*2.46)+.516*shock+.093*hide
  f.tremble=fear
  f.shiver=fear*hide
  f.wrap=hide
  f.shut=.79*hide
  f.joy=.914*game
  f.sleep=hush*.711
  f.brood=.317*hide
  f.nod+=-.319*fear+.258*hide-.168*rest+.027*rest*sin(t*2.216)
  f.dip=.041*hide
  f.snug=.14*hide
  wake(s,'ripples',p,unit(f),'#ffcdab',1-.971*hide,-1)
  splash(s,'tag',p,progress(5,1.063,.653),.582,'#ffcbad')
  for(const [i,k] of [...geese].entries()){
    const time=bang+1.087+.571*i,u=clamp((t-time)/3.614)
    const leave=u*(.451+.549*u)
    const flight=ease(u,0,.258)
    const climb=ease(u,0,.558)
    const play=sin(swim+2.641*i)*game
    const x=[.286,.727,.674][i]+play*.043
    const y=[.615,.597,.756][i]+game*.037*cos(swim+i)
    const {bird:o,p}=duckOnWater(s,k,x,y,[-.058,-.218,.854][i],i?-1.337:1.169,.972)
    o.yaw+=i===0?-2.841*ease(t,bang+.233,time+.188):-.212*flight
    o.x-=[5.478,10.573,8.926][i]*leave
    o.y+=[1.628,1.431,1.816][i]*climb+leave*.818+.126*sin(6.763*t+i)*flight
    o.z-=flight*(1.294-.414*i)
    o.roll+=-.178*flight
    o.y+=shock*.451
    o.scale*=1-.241*flight
    o.rate=6.313+.711*i
    o.bank=(i-1)*.669*flight
    o.dip=.517*game*(.55+.45*cos(2.534*swim+i))
    o.nod+=-.376*shock+.064*play
    o.flap=.814*game+.758*(panic-flight)+.159*shock
    o.flight=flight
    o.swim=1-flight
    o.soar=ease(u,.324,.512)-ease(u,.669,.879)
    o.surprise=panic-flight
    o.stretch=panic-flight
    o.joy=.946*game
    wake(s,'play '+k,p,unit(o),'#f5c4b5',1-climb)
    splash(s,'tag '+k,p,progress(5,1.273,.175+.973*i),.637,'#ffc4af')
    splash(s,'flight '+k,p,clamp((t-time)/1.149),.811,'#c2dfeb')
    ring(s,'aloft '+k,p,clamp((t-time)/2.046),1.228,'#facac4')
  }
  if(!s.site)foreground(s,'rushes',[[0,.178],[.156,.525],[.213,.655],[.184,.768],[.264,.742],[.286,.882],[.397,.855],[.449,.835],[.492,.821],[.543,.852],[.584,.824],[.636,.839],[.718,.864],[.771,.774],[.823,.692],[.886,.647],[.924,.424],[1,.255],[1,1],[0,1]],2.527)
}

function maple(g,c){
  const side=[[0,.35],[.053,.232],[.088,.247],[.078,.107],[.18,.214],[.191,.137],[.289,.149],[.236,.037],[.292,.006],[.142,-.048],[.223,-.159],[.097,-.154],[.128,-.203]]
  const points=[...side,[0,-.126],...side.slice(1).reverse().map(([x,y])=>[-x,y])]
  patch(g,0,0,0,points,c,(o,e,r,l)=>{
    for(const d of sides){
      l(shade(c,1.549),.013,[0,-.105],[.206*d,.111])
      l(shade(c,1.461),.014,[0,-.128],[.164*d,-.126])
    }
    l(sepia,.014,[0,-.149],[0,.257])
  })
  trim(g,0,-.223,.009,.021,.193,sepia)
}
function autumn(s){
  const {t,step,over,beat,at,progress,sight,now}=s
  const grow=step(1,2.952,.413)
  const fall=beat(3,.093,.927)
  const skyward=step(4,1.498,-.479)
  const dream=step(6,2.773,.607)
  const turn=step(5,3.762,-.427)
  const w=place(s,'w',-2.089,.987,1.259,.824+.269*grow)
  go(w,-.374,1.247,over(2),1.198)
  w.yaw-=turn*2.49
  w.look=Math.sign(w.yaw)
  w.stretch=.436*grow+.471*skyward
  w.dip=.811*(1-grow)+.381*beat(3,.611,.833)
  w.nod+=-.199*grow-.477*skyward+.28*beat(3,.5,.948)+.113*beat(6,.155,.529)
  w.tilt+=-.169*beat(3,.189,.587)-.207*dream
  w.focus+=-.389*turn+.128*sin(2.92*now)*fall
  w.surprise=.733*beat(3,.439,.727)+beat(5,0,.609)
  w.sad=.473*dream
  w.call=.286*beat(6,.21,.443)
  w.lean+=-.184*beat(3,.415,.648)
  w.spread=.69*beat(1,.441,.816)+.763*beat(6,.528,.866)
  w.flap=.286*beat(6,.461,.947)
  w.rate=4.187
  // One leaf lands on the warm bill, and on the next breath flies
  // away in the same direction as the formation in the sky.
  const fallIn=progress(3,2.028,-.449)
  const gust=step(3,2.614,2.38)
  if(fallIn>0&&gust<1)s.after(()=>{
    const p=w.obj.tip.getWorldPosition(V()).add(V(0,.086,.02))
    p.x+=Math.sin((1-fallIn)*8.75)*.587-.529*(1-fallIn)
    p.y+=3.932*(1-fallIn)
    p.lerp(sight(-.11,.496,1.642),gust)
    p.y+=.79*arc(gust)
    const g=s.use('travelling leaf',g=>maple(g,'#e85021'))
    inFrame(g,...p.toArray(),.842,.174+5.875*(1-fallIn)+6.98*gust)
    g.rotation.x=.857*fallIn-.76*arc(gust)
  })
  weather(s,'maple',.289+.581*fall+.202*skyward,(x,y,z)=>z>1.21&&Math.abs(x-w.x)<.677&&y<2.45,-1.36,18)
  const cross=clamp((t-at(4)+.677)/11.326)
  for(const [i,k] of [...swans+'rs'].entries()){
    const j=i-2,angle=j*.074
    const u=1.244-1.571*cross+.106*j
    const v=.194+.083*Math.abs(j)+.022*sin(t*2.276+i*.93)
    const o=onPage(s,k,u,v,-1.701+angle,-1.417,.389+.027*Math.abs(j))
    o.flight=1
    o.bank=.337+.139*j
    o.rate=4.917+.062*j
    o.soar=beat(5,.059+.091*i,.482+.073*i,.492)*.944
    o.roll+=.057*cos(cross*6.273-i*.591)
    o.call=i===2?beat(5,0,.544):0
    o.nod+=-.062*beat(5,.032,.812)
  }
}

function snowyBough(s,d,x,y,k){
  const p=s.sight(x,y,2.821)
  const g=s.use('snowy fingers '+d,g=>{
    const branch=(x,y,a,l,w)=>{
      const r=group(g,x,y,.014*l)
      r.rotation.z=a
      patch(r,0,0,0,[[0,-.019],[w,-.243*l],[w*.513,-l],[-w*.056,-l],[-.55*w,-l*.577],[-w,0]],'#492c3b')
      const sign=a<0?-1:1
      const q=group(r,sign*w*.623,-l*.109,.015)
      q.scale.x=sign
      patch(q,0,0,0,soft([[-.025,.014],[-.024,-l*.781],[.034,-l*.897],[.053,-l*.743],[.078,-l*.638],[.035,-l*.409],[.113,-l*.354],[.075,-l*.088],[.055,.019]],2),'#fafaff')
      return f=>[x+l*f*sin(a),y-l*f*cos(a)]
    }
    const main=branch(.002,0,.549,1.012,.081)
    const fork=branch(...main(.925),-.421,.766,.063)
    const left=branch(...main(.916),1.059,.743,.046)
    const top=branch(...main(.503),1.334,.714,.048)
    branch(...top(.979),.717,.482,.035)
    branch(...fork(.702),-.998,.322,.028)
    branch(...fork(.72),.406,.496,.034)
    branch(...left(.691),.277,.477,.027)
  })
  inFrame(g,...p.toArray(),k,d*(.109+.041*sin(s.now*1.763)))
  g.scale.x=k*d
}
// Two hands under the body. First bring the palms to the bird, then
// raise the centre of its weight with the shoulders. Solve the two
// wrists again after the bird has turned in the crook of the arms.
function carry(s,c,w,touch,lift,d){
  w.shelter=.779*touch+.221*lift
  w.snug=lift
  w.tucked=lift>.408
  w.yaw=mix(w.yaw,c.yaw-d*(.228-.52*lift),touch)
  if(touch<=0)return
  s.after(()=>{
    const rig=c.obj.rig
    const shoulders=rig.limbs.map(l=>l.arm.base.getWorldPosition(V()))
    const line=shoulders[1].clone().sub(shoulders[0]).normalize()
    const out=V(sin(c.yaw),0,cos(c.yaw))
    const seat=shoulders[0].clone().lerp(shoulders[1],.5)
    seat.addScaledVector(out,unit(c)*.411)
    seat.y-=unit(c)*.101
    const center=()=>w.obj.body.localToWorld(V(0,-.106-.101*lift,.024))
    const shift=seat.sub(center()).multiplyScalar(lift)
    w.x+=shift.x;w.y+=shift.y;w.z+=shift.z
    w.obj.pose(s.now,w)
    for(const [i,side] of sides.entries()){
      const pin=w.obj.contacts[i]
      const hold=center().addScaledVector(line,side*unit(w)*(.284+.087*lift))
      pin.position.copy(w.obj.body.worldToLocal(hold.clone()))
      grasp(c,side,hold,touch)
    }
    c.obj.pose(s.now,c)
  })
}
function glaze(s,p,freeze,knocks,broken,impact,axis){
  const g=s.use('ice underfoot',g=>{
    const outline=[]
    const pieces=[]
    for(let i=0;i<12;i++){
      const a=i*pi/6
      const rim=(a,k)=>[k*1.485*cos(a),k*.97*sin(a)]
      const v=rim(a,.91+.091*sin(i*7.93))
      const w=rim(a+pi/6,.91+.091*sin((i+1)%12*7.93))
      const edge=rim(a+.31,1.016)
      outline.push(v,edge)
      const shard=group(g)
      const piece=patch(shard,0,0,0,[[0,0],v,edge,w],['#afc7ed','#a5bdec','#b7c4e7'][i%3],(o,e,r,l)=>{
        l('#f6fdff',.033,v,edge,w)
        if(i%2===0)l('#dbebfa',.027,rim(a+.341,.344),rim(a+.266,.728))
      })
      piece.rotation.x=-pi/2
      pieces.push({shard,a})
    }
    const sheet=patch(g,0,0,0,outline,'#aebded',(o,e,r,l)=>{
      l(milk,.051,...outline,outline[0])
      l('#d4e2ff',.031,[-1.322,-.154],[-.537,-.417],[-.384,-.316])
      l('#d1ddfa',.029,[.247,-.633],[.897,-.527],[1.265,-.136])
    })
    sheet.rotation.x=-pi/2
    return {pieces,sheet}
  })
  inFrame(g,p.x,p.y+.013,p.z,.589+.412*freeze)
  g.userData.parts.sheet.visible=broken===0
  for(const [i,{shard,a}] of g.userData.parts.pieces.entries()){
    shard.visible=broken>0
    const shift=broken*(.166+.116*cos(i*2.671))
    shard.position.set(cos(a)*shift,.12*arc(broken)*sin(i*1.674),-sin(a)*shift)
    shard.rotation.z=.249*arc(broken)*cos(i*4.571)
  }
  if(freeze>0){
    const q=s.use('frozen ankles',g=>{
      for(let i=0;i<15;i++){
        const m=patch(g,.293*cos(2.417*i),.031,.319*sin(2.417*i),[[-.118,-.044],[-.101,.081],[-.026,.149],[.078,.134],[.138,-.042]],i%2?'#d3eaff':'#f1fbff')
        m.rotation.set(.324*cos(i*2.119),i*.647,0)
      }
    })
    inFrame(q,p.x,p.y+.03,p.z,Math.max(.002,freeze*(1-broken)))
  }
  const a=axis.clone().setY(p.y+.047)
  for(let i=0;i<6;i++){
    const amount=clamp(knocks-i)
    if(!amount)continue
    const ang=pi+1.211*cos(i*3.87)
    let last=a
    for(let j=0;j<3;j++){
      const dx=.262+.078*sin(i+j*.394)
      const u=ang+.46*cos(j*3.338+i*4.328)
      const end=last.clone().add(V(dx*amount*cos(u),.003,dx*amount*sin(u)))
      const seam=cord(s,'ice fissure '+i+'.'+j,last,end,.024,milk)
      seam.visible=broken<.786
      last=end
    }
  }
  if(impact>0)sprinkle(s,'powder',a.x,a.y+.083,a.z,impact,'#def1ff',7,.327,.621)
  if(broken>0&&broken<1)sprinkle(s,'broken ice',p.x,p.y+.129,p.z,broken,'#bcdef7',19,1.301,2.543,.096)
}
function frost(s){
  const {now,t,at,step,beat,progress,over,sight}=s
  const freeze=step(2,1.849,-.258)
  const wind=step(3,.833,-.338)-step(4,1.623,.489)
  const shiver=step(3,.443,-.824)-step(4,1.428,.081)
  const wrap=step(4,1.432,.403)-step(7,1.186,1.238)
  const search=step(5,1.272,2.228)
  const kneel=step(6,1.428,-.917)-step(8,1.939,1.381)
  const reach=step(8,1.014,-.092)
  const lift=step(8,1.913,.923)
  const warm=step(9,2.173,.141)
  const hold=step(9,3.246,1.371)
  const goHome=step(9,7.311,1.077)
  const crackAt=at(7)+1.481
  const knock=clamp((t-crackAt+2+.217)/.333)
  const strike=(t-crackAt+2)*3
  const armUp=pulse(t,crackAt-2.433,crackAt-.182,.377)
  const hit=strike>=0&&strike<6?Math.max(0,1-4.211*(strike%1)):0
  const thump=armUp*(.5+.5*cos(2*pi*strike))
  const broken=ease(t,crackAt,crackAt+.679)
  const free=progress(7,.947,1.487)
  const p=sight(.428,.667,-1.193)
  p.y=floor+.031
  const winter=.948
  const w=place(s,'w',p.x-2.426,p.z+.554,1.267,winter,p.y)
  go(w,p.x,p.z,step(1,4.14,-.289),-.907)
  w.focus+=.844*search
  const avoid=step(6,.922,-1.264)-step(7,.918,1.276)
  w.yaw+=.457*search-.713*avoid-.964*broken
  w.look=Math.sign(w.yaw)
  w.focus-=.728*avoid+.511*broken
  w.tilt+=-.168*avoid
  const tug=beat(2,.436,.967)*(.499+.497*cos((t-at(2))*6.763))
  w.shiver=.928*shiver+.219*wrap
  w.tremble=.697*wind
  w.wrap=wrap
  w.down+=.069*(1-tug)*freeze*(1-broken)
  w.lean+=.314*tug+.142*wind
  w.flap=.653*tug+.843*arc(free)
  w.rate=10.346
  w.nod+=.323*beat(2,.268,.893)-.278*search+.121*thump+.176*lift
  w.sad=.861*(freeze-broken)
  if(freeze>0&&free<=.18)w.iceAngle=-.907-w.yaw
  w.dip=.467*beat(2,.421,.929)+.11*wind+.217*(ease(free,.29,.878)-lift)
  w.stretch=.53*tug+.32*(search-broken)
  w.fluff=.244*wrap
  w.shut=.712*beat(4,.301,.956)+.419*wind
  w.sleep=.883*hold
  w.joy=.796*arc(free)+.652*lift*(1-warm)
  w.surprise=beat(7,.314,.563)
  w.call=.814*beat(7,.363,.492)
  jump(w,free,.376)
  const land=ease(free,.18,.829)
  w.x+=1.042*land
  w.z-=.295*land
  const cx=p.x+1.941,cz=p.z-.749
  const c=place(s,'c',7.201,-1.873,-1.456,1.151)
  go(c,cx,cz,step(5,3.433,-.343),-1.093)
  go(c,-4.887,.584,goHome,-1.284)
  c.genuflect=kneel
  c.down+=.272*kneel
  c.lean+=.21*beat(5,.526,.947)+.789*kneel+.361*armUp+.147*thump-.082*lift
  c.twist=.54*sin(c.yaw)*(kneel+lift*(1-kneel))
  c.tilt+=.019*thump+.079*warm
  c.nod+=.339*beat(5,.436,.97)-.397*kneel+.257*lift
  c.sad=.722*beat(5,.46,.974)
  c.joy=.73*beat(8,.391,.863)
  c.focus+=-.092*kneel+.201*lift
  arm(c,1,.371,1.104,.322,beat(5,.729,.943),'point')
  arm(c,-1,.371,.717,.248,kneel,'hold')
  const point=V(cx,floor,cz).add(V(.199,.119+.282*(1-thump),.697).applyAxisAngle(V(0,1,0),-1.093).multiplyScalar(unit(c)))
  grasp(c,1,point,armUp)
  carry(s,c,w,reach,lift,-1)
  const center=V(p.x,p.y,p.z)
  glaze(s,center,freeze,Math.max(0,strike+.737*knock),broken,hit,point)
  snowyBough(s,1,.058,-.083,1.137)
  snowyBough(s,-1,.951,-.062,1.186)
  weather(s,'snow',.5+.397*wind,(x,y,z)=>z>w.z&&y<1.936&&Math.abs(x-w.x)<.549,-1.603,83)
}

function basket(s,x,z,k,expose){
  const g=s.use('hen basket',g=>{
    const fold=folds(s.H,.928)
    const straw='#d59548'
    fold(g,0,0,0,straw,[[0,.46,.35],[.28,.717,.5],[.388,.77,.612]])
    for(let j=0;j<3;j++)fold(g,0,.121*j+.092,0,j===2?sepia:'#ebb063',[[0,.555+j*.113,.416+.094*j],[.044,.583+j*.113,.447+.094*j]])
    for(let i=0;i<17;i++){
      const a=i*2.39996
      const r=group(g,.551*sin(a),.233,.415*cos(a))
      r.rotation.set(0,a,.321*sin(a*7.19))
      trim(r,0,0,.093,.064,.252,shade(straw,.692))
      trim(r,0,.16,.01,.314,.066,flax,-.34)
    }
    const egg=group(g)
    fold(egg,0,0,0,'#fff0dc',[[0,.09,.082],[.061,.162,.149],[.207,.183,.171],[.336,.139,.128],[.421,.087,.076],[.45,.031,.027]])
    return {egg}
  })
  inFrame(g,x,floor,z,k)
  const {egg}=g.userData.parts
  egg.position.set(-.391-.093*expose,.163+.211*expose,.219)
  egg.rotation.z=.326*expose
}
function purr(s,o,weight,key,d,tone){
  if(weight<=.002)return
  const g=s.use('trill '+key,g=>{
    for(let i=0;i<3;i++){
      const line=[]
      for(let j=-6;j<=6;j++)line.push([.158*cos(.158*j),.274*sin(.158*j)])
      for(let j=6;j>=-6;j--)line.push([.119*cos(.158*j),.27*sin(.158*j)])
      patch(g,0,0,0,line,tone)
    }
  })
  s.after(()=>{
    const p=head(o)
    inFrame(g,p.x+.315*d,p.y-.143,p.z+.246,weight*.693,-.313*d)
    g.scale.x*=d
    for(const [i,line] of g.children.entries()){
      line.position.set(.119*i,0,.024*i)
      line.scale.setScalar(.644+.312*i+.111*sin(11*s.now-1.321*i))
    }
  })
}
function cabin(s){
  const {now,t,step,progress,beat,at,over,sight}=s
  const enter=step(1,1.781,-.823)
  const bend=step(1,1.229,1.061)-step(1,1.336,3.169)
  const open=step(1,.919,2.578)
  const lift=1-step(1,1.421,1.162)
  const warm=step(2,2.381,-.159)
  const dry=beat(3,.095,.964)
  const trill=beat(4,.029,.81)
  const tryIt=beat(5,.013,.926)
  const quack=beat(6,-.087,.021,.22)
  const laugh=beat(6,.173,.899,.454)
  const cluck=beat(7,.021,.173)
  const egg=beat(7,.226,.741,.724)
  const shake=progress(7,1.791,5.127)
  const splish=beat(8,.261,.601)
  const pride=beat(8,.067,.871)
  const yes=beat(9,.051,.443)
  const merry=.65+.35*sin(t*8.534)
  const cx=-2.551,cz=.532
  const c=place(s,'c',-5.324,.066,1.283,1.122)
  go(c,cx,cz,enter,1.093)
  go(c,-3.311,-.218,step(2,1.919,-.116),1.183)
  c.genuflect=bend
  c.down+=.278*bend
  c.lean+=.773*bend-.067*lift+.119*laugh*merry+.124*warm
  c.twist=.54*sin(c.yaw)*(bend+lift*(1-bend))
  c.joy+=.39*warm+.571*laugh+.388*yes
  c.nod+=.248*lift-.23*bend+.139*yes+.136*sin(t*7.822)*laugh
  c.focus+=.059*warm
  const w=place(s,'w',cx+.899,cz+.454,1.219,.948,floor+.03)
  w.dip=.291*(1-open)+.263*warm-.218*pride+.186*egg
  w.sleep=.936*lift
  w.stretch=.413*quack+pride*.811
  w.fluff=.498*warm+.424*dry
  w.flap=.941*dry+.679*splish
  w.rate=10.777
  w.tilt+=-.19*trill+.148*tryIt+.055*sin(8.954*t)*laugh
  w.nod+=.121*dry*sin(11.4*t)+.247*tryIt-.336*quack-.241*pride+.166*laugh*sin(8.951*t)
  w.lean+=.182*trill+.243*tryIt-.21*quack+.145*sin(t*8.534)*laugh
  w.focus+=.749*sin(pi*shake)*sin(4*pi*shake)-.451*pride
  w.yaw-=.41*laugh+.851*pride
  w.look+=.817*sin(pi*shake)*sin(4*pi*shake)
  w.shut+=.88*tryIt
  w.tremble=.438*tryIt
  w.call=.127*tryIt+.926*quack+.347*laugh*merry+.446*splish
  w.surprise=.82*quack+.591*egg
  w.joy=.89*laugh+.76*dry+.83*splish+.71*beat(9,.519,.983)
  w.spread=.97*quack+.81*pride
  w.shiver=.216*dry
  w.y+=.044*merry*laugh
  w.down+=.112*tryIt
  jump(w,progress(6,.682,-.721),.168)
  carry(s,c,w,1-open,lift,1)
  if(lift<.002)w.y-=.024*open
  const v=place(s,'v',3.926,.119,-1.224,1.153)
  go(v,3.716,.705,step(2,2.043,.187),-.991)
  v.nod+=.036*dry+.081*trill+.115*sin(8.551*t+.833)*laugh+.177*yes
  v.lean+=.133*dry+.068*trill+.146*laugh*merry
  v.joy+=.926*laugh+.586*warm+.399*yes
  v.tilt+=.136*warm-.147*egg
  v.surprise=quack
  for(const d of sides)arm(v,d,.182+.064*merry+(d<0?.259*dry:0),1.004+.048*laugh,.366,warm,'open')
  const a=place(s,'a',.113,1.176,-.769,1.104)
  a.sit=1
  a.earsUp=pride
  a.joy=.786*laugh+.681*trill
  a.nod+=-.229*trill+.184*sin(t*7.935)*laugh+.206*yes*(1+cos(4.618*t))
  a.tilt+=.168*trill+.143*tryIt+.096*pride
  a.lean+=.112*trill-.117*quack+.087*laugh*sin(t*8.141)
  a.focus+=.197*trill+1.023*egg
  a.bark=quack
  a.surprise=quack
  a.shut=.821*yes
  const e=place(s,'e',1.593+.113*egg,.819,-.974,1.033,floor+.174+.15*egg)
  basket(s,1.467,.86,.964,egg)
  e.brood=1-.723*egg
  e.tucked=true
  e.nod+=.256*yes*(1+sin(t*4.628))+.122*laugh*sin(8.282*t)-.216*cluck
  e.flap=.667*laugh+.797*cluck
  e.rate=8.226
  e.shut=cluck
  e.joy=.776*laugh+.813*yes
  e.surprise=.644*quack
  e.call=cluck*(.751+.247*sin(t*9.936))+.392*laugh*merry
  e.dip=egg*.282
  e.focus+=-.389*egg
  e.nearWing=.469*egg
  e.lean+=.096*laugh*merry
  purr(s,a,trill,'cat',-1,sepia)
  purr(s,w,tryIt*(1-quack),'poor imitation',1,lagoon)
  if(quack)s.after(()=>sprinkle(s,'surprise quack',...w.obj.tip.getWorldPosition(V()).toArray(),progress(6,.821,-.736),flax,5,.743,.341))
  // The three vertical bars of the original iron stove stay in front
  // of the three inner paper flames. They do not slide across the room.
  for(let i=0;i<3;i++){
    const p=sight(.759+i*.024,.553,-2.639)
    flame(s,'cabin '+i,p,.864+.166*sin(t*8.441+i*1.632))
    const q=sight(.753+i*.0241,.498,-2.388)
    const m=s.use('iron stove '+i,g=>trim(g,0,0,0,.052,.915,'#3c2923'))
    m.position.copy(q)
  }
  if(dry){
    const p=V(w.x,w.y+.689,w.z)
    sprinkle(s,'dry feathers',...p.toArray(),progress(3,1.665,.243),milk,12,1.023,1.362,.442)
    sprinkle(s,'fluffy feathers',...p.toArray(),progress(3,2.094,2.121),milk,9,.917,1.274,.413)
  }
  for(let i=0;i<3;i++)splash(s,'swimming '+i,V(w.x,w.y+.484,w.z+.098),progress(8,.924,1.88+i*.922),.637,'#85d3f7')
}

function spring(s){
  const {t,step,beat,progress,over,sight}=s
  iris(s)
  const grow=step(1,3.181,.115)
  const walkOut=step(2,3.117,-.299)
  const breathe=beat(2,.644,.978)
  const stretch=step(3,2.223,-.179)-step(5,1.193,-.537)
  const look=step(4,1.113,-.419)-step(4,1.371,1.446)
  const train=beat(5,.139,.931)
  const run=step(6,1.433,-.747)
  const aloft=step(6,.857,-.163)
  const soar=step(6,1.469,1.581)
  const crossing=progress(6,5.074,-.138)
  const f=place(s,'w',-2.876,.607,1.046,.967+.248*grow)
  go(f,-.611,.916,walkOut,.147)
  f.yaw+=.321*look+.045*train
  go(f,.069,.916,run,1.336)
  const practice=progress(5,4.317,.096)
  const hops=practice===1?0:arc(clamp(((3*practice)%1-.275)/.607))
  f.fly=hops*(.251+.538*practice)
  f.flight=aloft
  f.flap=.899*train
  f.soar=.886*soar
  f.rate=8.752
  f.bank=.486*aloft
  f.liftOff=.899*aloft
  f.spread=.832*stretch+.103*grow+.151*breathe+.861*run
  f.x+=3.596*crossing**1.112
  f.scale*=1-.321*crossing
  f.y+=2.861*(.619*crossing+.381*step(6,2.279,.14))+.085*aloft*sin(t*8.752)+.479*hops*(.296+.704*practice)
  f.z-=.891*aloft+2.476*crossing
  f.roll+=.235*aloft-.144*soar
  f.down+=.108*beat(3,-.075,.104)+.086*train*(1-hops)
  f.lean+=.146*train-.163*breathe
  f.dip=.393*(1-grow)
  f.stretch=.499*grow+.481*stretch
  f.nod+=-.258*breathe-.141*stretch+.129*look-.172*train
  f.focus+=.75*look-.534*beat(3,.468,.843)+.187*sin(6.536*t)*train
  f.joy=.701*beat(1,.607,.916)+.76*breathe+.739*beat(3,.218,.531)+.846*train
  f.surprise=.745*look+.617*train
  f.tilt+=.272*look-.158*stretch
  f.call=.237*stretch+.428*hops
  f.fluff=.161*stretch
  weather(s,'cherry',.981-.192*train,(x,y,z)=>z>f.z&&y>f.y+1&&Math.abs(f.x-x)<.474,-1.694,30)
  const p=sight(.737-.154*walkOut+.111*sin(t*1.773),.626-.078*sin(2.12*t),.566)
  flutter(s,'spring traveller',...p.toArray(),.379*(1-run),'#eb8455')
}
function lookingGlass(s,j,reveal,chop){
  // A second draw of the same articulated meshes reflected in view space.
  // No second pose. The neck shares the live curve, every eyelid and
  // feather follows its exact parent and every wave dies out on seek.
  const g=s.use('reflection in the lake',g=>{
    const pairs=[],tints=new Map()
    const wave={value:0},time={value:0},amount={value:0}
    const glaze=m=>{
      if(tints.has(m))return tints.get(m)
      const blue=m.clone()
      blue.onBeforeCompile=program=>{
        program.uniforms.pondTime=time
        program.uniforms.chop=wave
        program.uniforms.mirrorInk=amount
        program.vertexShader='uniform float pondTime, chop; varying float below;\n'+program.vertexShader.replace('#include <project_vertex>',`
          #include <project_vertex>
          below = gl_Position.y / gl_Position.w;
          float bend = sin(92.0*below + pondTime * 4.55) + 0.36*sin(64.7*below - pondTime * 5.16);
          gl_Position.x += bend * (0.0011+0.0179*chop)*gl_Position.w;
        `)
        program.fragmentShader='uniform float pondTime, chop, mirrorInk; varying float below;\n'+program.fragmentShader.replace('#include <opaque_fragment>',`
          float wave = sin(below*118.0 + 3.5*pondTime);
          if(below > -0.018 || -below>mirrorInk || wave>1.02-.9*chop) discard;
          vec3 pond = vec3(.162,.486,.673);
          outgoingLight=mix(pond,outgoingLight*vec3(.85,.966,1.),(.549 + .096*wave)*smoothstep(0.,.116,mirrorInk+below));
          #include <opaque_fragment>
        `)
      }
      blue.customProgramCacheKey=()=> 'swan-water'
      tints.set(m,blue)
      return blue
    }
    const reflect=(parent,source)=>{
      const dest=source.isMesh?new T.Mesh(source.geometry,Array.isArray(source.material)?source.material.map(glaze):glaze(source.material)):new T.Group()
      dest.frustumCulled=false
      dest.castShadow=false
      dest.receiveShadow=false
      parent.add(dest)
      pairs.push([source,dest])
      for(const child of source.children)reflect(dest,child)
    }
    reflect(g,j.obj.root)
    g.matrixAutoUpdate=false
    return {time,wave,amount,pairs,flip:new T.Matrix4().makeScale(1,-.867,1)}
  })
  const {time,wave,amount,pairs,flip}=g.userData.parts
  wave.value=chop
  amount.value=reveal
  time.value=s.now
  g.visible=reveal>.001
  const cam=s.H.camera
  cam.updateMatrixWorld()
  g.matrix.copy(cam.matrixWorld).multiply(flip).multiply(cam.matrixWorldInverse)
  g.matrixWorldNeedsUpdate=true
  for(const [a,b] of pairs){
    b.position.copy(a.position)
    b.quaternion.copy(a.quaternion)
    b.scale.copy(a.scale)
    b.visible=a.visible
  }
}
function mirror(s){
  const {step,now,at,beat,sight,over,progress,t}=s
  const land=step(1,2.319,-.56)
  const still=step(2,3.862,-.371)
  const reveal=step(2,3.627,-.936)
  const wonder=step(3,.946,-.313)
  const tryWing=step(3,1.533,1.371)-step(4,.834,-.042)
  const test=beat(4,.045,.512)
  const proud=step(4,1.923,4.029)
  const x=.517-.042*still+.022*proud+.586*(1-land)
  const {bird:j,p}=duckOnWater(s,'j',x,.492,.023,-1.489+.546*land+.886*tryWing-.517*proud,1.224)
  j.swim=land
  j.tucked=true
  j.flight=1-land
  j.y+=.826*(1-land)-.097*beat(1,.347,.414)
  j.soar=.736*(1-land)
  j.spread=.984*(1-step(1,1.327,1.266))+.948*tryWing+.619*proud
  j.bank=-.533*(1-land)+.063*test
  j.flap=.581*beat(1,.243,.376)+.456*beat(4,.693,.92)
  j.rate=7.391
  j.dip=.814*(step(1,1.126,2.516)-wonder)+.587*test
  j.tilt+=.196*beat(2,.246,.853)-.282*test
  j.stretch=.798*(wonder-test)
  j.focus+=-.153*still+.231*test+.191*tryWing
  j.nod+=.209*beat(2,.188,.907)+.178*test-.181*proud
  j.surprise=.772*beat(2,.387,.879)+.712*test
  j.joy=.686*proud
  j.call=.611*beat(4,.034,.109)
  j.roll+=.079*(1-land)
  j.lean+=.135*test+.077*beat(2,.264,.91)
  const churn=1-still+.066*test
  s.after(()=>lookingGlass(s,j,reveal,churn))
  splash(s,'finally landed',p,progress(1,1.231,1.542),1.436,'#64bbdb')
  for(let i=0;i<3;i++)ring(s,'landing '+i,p,progress(1,3.283+i*.603,1.59+i*.847),1.828+i*.583,'#c4e7ee')
  wake(s,'a line in the water',p,unit(j),'#28a1be',land,-1)
  for(let i=0;i<4;i++){
    const g=s.use('pale glint '+i,g=>patch(g,0,0,0,soft([[-1,0],[-.364,.02],[.921,-.012],[.569,-.046],[-.716,-.024]],1),'#bfedfa'))
    const x=.496+.053*cos(4.179*i)+.046*sin(t*1.174-i)
    const q=sight(x,.518+.081*i+.008*sin(t*2.682+i),2.165)
    inFrame(g,...q.toArray(),(.521+.157*sin(t*2.136+i)+.412*churn)*reveal)
  }
}


function kin(s){
  const {t,at,beat,progress,now,step,sight}=s
  iris(s)
  const answer=step(2,1.396,.864)
  const dance=step(5,1.046,-.085)-step(6,2.214,.492)
  const day=step(6,2.083,.621)
  const welcome=beat(2,.423,.972)
  const wave=beat(4,.076,.934)
  const delighted=beat(3,.117,.863)
  const time=t-at(5)
  const blue='#b8edf8'
  // On the opposite shore, the same four yellow siblings in the order
  // they hatched. Each picks up the wave after the previous one.
  for(const [i,k] of [...family].entries()){
    const start=at(4)+.118+.371*i
    const greet=pulse(t,start,start+4.151,.466)
    const u=.085+.029*answer+(i?.021+i*.0345:0)
    const p=sight(u,.497-.012*(i%2),-2.19-.107*(i%2))
    const f=place(s,k,p.x,p.z,1.04-.612*greet,i?.507:.503,p.y)
    f.spread=.428*greet
    f.flap=.916*greet
    f.rate=7.471+i*.72
    f.joy=.79*greet
    f.call=.874*beat(4,.016,.142)
    f.nod+=.174*greet*sin(t*7.19+i*1.451)+.06
    f.tilt+=.2*greet*sin(t*3.34)
    for(let j=0;j<2;j++)jump(f,clamp((t-start-.93*j)/.689),.119)
  }
  const waltz=(o,i)=>{
    const rhythm=time*2.837-i*.898
    const rising=.5+.5*sin(rhythm)
    o.x+=.224*dance*sin(rhythm*.53)
    o.y+=.112*dance*sin(rhythm+.148)
    o.yaw+=dance*(.729*cos(rhythm*.539)-.45*o.yaw)
    o.look=Math.sign(o.yaw)
    o.nod+=.174*dance*cos(rhythm-.68)
    o.tilt+=.241*dance*sin(rhythm)
    o.stretch+=dance*(.639+.316*rising)
    o.dip+=dance*(1-rising)*.579
    o.spread=Math.max(o.spread,dance*(.182+.724*rising))
    o.joy+=.671*dance
    o.bank=.426*dance*cos(rhythm+.624)
  }
  for(const [i,k] of [...swans].entries()){
    const start=at(2)-1.203+.632*i
    const reach=ease(t,start,start+3.231)
    const x=.544+.109*i+(.589-.031*i)*(1-reach)
    const {bird:o,p}=duckOnWater(s,k,x,.609+.041*(i%2)-.041*(i===2),[-.25,.414,-.486][i],-1.458+.482*reach+.198*day,.869-.038*i)
    const bow=pulse(t,start+3.466,start+4.11,.437)
    o.spread=welcome*(.361+.202*cos(t*4.111+i))
    o.stretch=.384*welcome
    o.dip=bow*.787
    o.nod+=.142*bow-.069*day
    o.focus+=-.164*wave+.129*sin(t*2.681+i)
    o.joy=.733*bow+.779*delighted+.637*day
    o.call=.222*delighted
    waltz(o,i+1)
    p.x=o.x
    wake(s,'hello '+k,p,unit(o),blue,1,-1)
    const ripple=progress(1,3.062,1.784+.411*i)
    ring(s,'friends '+k,sight(.779+.046*i,.589,.338),ripple,.981,blue)
    splash(s,'family splash '+i,p,progress(5,.873,.625+.83*i),.446,blue)
  }
  const {bird:j,p}=duckOnWater(s,'j',.371-.025*step(4,1.824,.019)+.009*day,.625+.012*answer,.811,.839+.308*answer-2.107*wave-1.089*day,1.027)
  const look=step(1,1.514,1.47)
  j.dip=.947*(1-look)+.334*welcome
  j.tilt+=.113*beat(2,.562,.898)
  j.surprise=.669*beat(1,.589,.97)
  j.spread=.879*day+.378*wave
  j.flap=.951*delighted+.521*wave
  j.stretch=delighted
  j.rate=8.611
  j.call=.774*beat(3,.011,.159)
  j.y+=.076*delighted*sin(8.611*t)
  j.nod+=-.184*delighted-.131*wave-.088*day
  j.focus+=-.294*wave
  j.joy=.71*delighted+.816*wave+.854*day
  waltz(j,0)
  p.x=j.x
  wake(s,'our hero',p,unit(j),blue)
  splash(s,'family swoop',p,progress(3,1.34,.524),.722,blue)
  splash(s,'dance',p,progress(5,1.337,.15),.529,blue)
  weather(s,'cherry',.6+.36*day,(x,y,z)=>y<2.836,-.873,26)
  foreground(s,'spring bank',[[0,.522],[.074,.567],[.142,.624],[.207,.671],[.283,.692],[.348,.711],[.471,.719],[.592,.729],[.708,.696],[.772,.662],[.821,.643],[.856,.601],[.876,.617],[.899,.556],[.937,.546],[1,.509],[1,1],[0,1]],1.927)
}
