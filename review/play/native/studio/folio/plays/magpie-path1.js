import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'
import {diamondTail} from '../serpent.js?v=tales29'


const sprig='#315639',twig='#784527',wheat='#e4b968',bronze='#41615c'
const birds='bc',babies='ag'
const pages=[null,journey,pine,rescue,farewell,guest,bargain,moon,temple,release,morning,reunion]
export default function play(s){pages[s.page](s)}
play.width=p=>[0,10.8,10,10,8.27,10.2,8.28,9.46,9.41,8.28,9.38,9.38][p]
function walkOn(s,x,z,angle,y=floor){
  const d=s.actor('d',x,z,angle,y)
  d.obj.rig.body.userData.pack.visible=s.page<=4||s.page===5&&s.plate!=='mg_bg_paperdoor'||s.page>9
  d.noHat=s.page===6||s.page===9||!d.obj.rig.body.userData.pack.visible
  return d
}
function bird(s,ch,p,yaw,scale,fly=0){
  const o=s.actor(ch,p.x,p.z,yaw,p.y)
  o.scale=scale
  o.fly=fly
  return o
}
function rustle(s,key,p,w,k=1){
  if(w<=0)return
  const g=s.use('cry '+key,g=>{
    for(let i=-1;i<=1;i++)patch(g,0,0,0,[[.116,.013],[.338,.091],[.354,.052]],'#fee295').rotation.z=.591*i
  })
  inFrame(g,...p.toArray(),k*w)
}
function journey(s){
  const {t,over,beat,actor}=s
  const pace=.319*over(1,-.536,1.082)+.147*over(2,-.042,.376)+.379*over(3,-.264,1.183)+.155*over(4,-.027,.893)
  const d=walkOn(s,-4.821,-.218,1.132)
  go(d,1.638,.634,pace,.882)
  d.z+=.483*sin(pi*pace)
  const enjoy=beat(2,.423,.917)
  d.nod+=.369*enjoy
  d.joy=beat(2)
  const listen=beat(4,.534,1.216)+beat(5,.32,.973)
  arm(d,1,.433,1.401,.136,listen,'open')
  d.focus+=.323*listen-.38*enjoy
  lookUp(d,listen)
  startle(d,beat(5,.23,.469))
  go(d,4.832,.069,over(5,.683,1.29),1.229)
  d.run=over(5,.586,.94)
  for(const [i,x] of [-4.421,-4.114,-3.837,-1.654,-1.362,-1.07,-.768,3.861,4.32].entries()){
    flower(s,'road '+i,V(x,floor,1.29+.26*sin(i)),.526+.245*cos(3.651*i),i%2?'daisy':'cosmos',i%2?ivory:'#f6b546',1,1)
  }
  const hover=over(2,.006,.998)
  if(hover<1)flutter(s,'path',-1.572+2.191*hover,.782+.766*hover+.131*cos(4.772*t),1.123,.597*(1-ease(hover,.81,1)),ivory)
  const call=over(5,.078,.757)
  const c=bird(s,'c',V(6.331-3.37*arc(call),2.714-.482*arc(call)+.113*sin(t*8),-.7),mix(-1.283,1.342,ease(call,.366,.607)),1.4,1)
  c.gape=.461*arc((t*1.638)%1)
  weather(s,'maple',.519,null,.41,21)
}
// Small twigs sit on different depths of the bowl. The front row covers
// just the chicks' feet, leaving their raised bills and wing tips clear.
function nest(s,p,k,branch=0){
  const g=s.use('wicker',g=>{
    const seat=group(g)
    disk(seat,0,-.039,-.025,.724,.429,'#b57946').rotation.x=-1.55
    for(const side of sides)for(let j=0;j<5;j++){
      const row=group(g,0,.01+.061*j,side*(.214+.048*j))
      for(let i=-3;i<=3;i++){
        const r=.741+j*.049
        const a=i*.381
        const stick=group(row,r*sin(a),.038*cos(i*j),side*r*(cos(a)-1)*.314)
        stick.rotation.y=side*a*.323
        trim(stick,0,0,0,.634+.091*cos(i+j),.072,[twig,'#b27138','#c89258','#5e381f'][(i+3*j+8)%4],.181*sin(i+2.633*j))
      }
    }
  })
  inFrame(g,...p.toArray(),k)
  if(branch){
    const m=s.use('perch',g=>{
      patch(g,0,0,0,[[-1.78,-.136],[-1.53,-.193],[-.51,-.067],[.912,-.211],[2.114,-.571],[2.152,-.161],[1.137,.032],[.183,.137],[-.421,.056]],twig,(o,a,r,l)=>l('#502b1b',.037,[-.964,-.052],[-.381,-.019],[.341,-.076],[1.102,-.067]))
      for(let j=0;j<3;j++){
        const tuft=group(g,j?1.067+.334*j:-1.142,j?-.31*j:.034,.015)
        for(let i=-3;i<=3;i++)patch(tuft,0,0,.002*i,leaf(.051,.417+.091*sin(6.23*j+i)),i%2?sprig:'#658347').rotation.z=(j?-2.41:1.775)+.238*i
      }
    })
    inFrame(m,p.x,p.y-.083*k,p.z-.161,k)
    m.scale.x*=branch
  }
}
function two(s,p,k,show,turn,close=0){
  return sides.map((dir,i)=>{
    const o=bird(s,babies[i],V(p.x+dir*(.342-.079*close)*k,p.y+(.03+.116*show)*k,p.z-.079*k),turn-.399*dir,k*1.423*show)
    o.nod-=.136+.073*sin(s.t*4.23+i)
    o.gape=.233+.39*arc((s.t*1.914+i*.47)%1)
    return o
  })
}
function pine(s){forest(s,false)}
function rescue(s){forest(s,true)}
function forest(s,after){
  const {over,beat,t,at,sight}=s
  const p=sight(.653,.239,-.114)
  nest(s,p,.797,1)
  const high=after?1:over(4,.097,.819)
  const chicks=two(s,p,.781,.638+.237*high,-.444)
  const approach=after?1:over(1,-.172,.849)
  const d=walkOn(s,-5.213,.177,1.266)
  go(d,-1.832,.496,approach,.831)
  d.run=1
  const bow=after?over(6,.346,.897):0
  const stop=after?over(3,.261,.798):0
  lookUp(d,(1-bow)*approach)
  const flight=after?over(2,.128,.914):0
  const jolt=after?beat(1,.118,.872):0
  const serpent=s.actor('e',2.986+.091*cos(t*4.53)-.295*high,-.337,-.894,.495+.532*approach+1.341*high)
  serpent.climb=1-ease(flight,0,.613)
  serpent.y+=.271*jolt
  serpent.y=mix(serpent.y,.031,1-serpent.climb)
  serpent.x+=6.414*flight
  serpent.trail=1-2*ease(flight,0,.413)
  serpent.slide=-5.68*high-11.126*flight
  serpent.yaw+=2.16*ease(flight,0,.498)
  serpent.surprise=jolt+arc(flight)
  serpent.tilt=.227*jolt
  serpent.nod-=.266*serpent.climb
  if(flight>.997)serpent.absent=true
  if(after){
    const q=over(1,.216,.428)
    halo(s,'tap',sight(.744,.433,.144),q,'#fcd36c',9,.794)
    sprinkle(s,'bark',2.586,2.326,.024,over(1,.272,.728),'#cc8943',9,.608,.677,1.823)
    startle(d,beat(1,.138,.326))
    d.nod-=.175*beat(2)
    bend(d,beat(3,.394,.735),.519)
    d.shut=beat(3,.328,.58)
    both(d,.263,1.112,.287,beat(3,.077,.577))
    d.joy=over(3,.646,.948)
    d.nod+=.284*bow
    arm(d,1,.501,1.103,.234,bow,'open')
  }else{
    const respond=beat(6)
    d.surprise=beat(2)+beat(4,.426,.918)
    arm(d,1,.571,1.339,.287,respond,'open')
    d.focus+=.131*respond
    const pause=over(7,.059,.961)
    const breath=beat(8,.194,.559)
    d.shut=.844*breath
    d.lean-=.151*breath
    d.angry=over(8,.527,.842)
    arm(d,-1,.262,1.027,.349,pause)
    arm(d,1,.296,1.204,.136,pause)
    d.twist=-.213*pause
    d.tilt-=.116*pause
  }
  const settle=after?over(6,-.318,.423):0
  const r=after?at(1)-t:t-at(1)
  for(const [i,dir] of sides.entries()){
    const a=after?5.329+.069*sin(r):5.329+.617*(r-(s.until(8)-at(1)))
    const y=i?p.y+.19+.106*sin(7.763*t):p.y-1.084+.316*sin(a)
    const x=i?p.x-.991+.114*sin(4.151*t):p.x-1.314+1.133*cos(a)
    const z=i?p.z+.161:1.18*sin(a)+.587
    const o=bird(s,birds[i],V(mix(x,-.816+.957*i,settle),mix(y,floor,settle)+.37*arc(settle),mix(z,.573+.29*i,settle)),mix(i?-.952:-1.33*sin(a),-1.096,settle),1.17+.161*settle,1-settle)
    o.sad=1-stop
    o.gape=(.395+.425*sin(12*t+i))*clamp(1-stop)
    o.nod+=.237*(1-stop)+.686*arc(bow)
    o.dip=.546*arc(bow)
    o.shut=arc(bow)
    if(i&&!after){
      const cry=arc((t*1.487)%1)*beat(3)
      rustle(s,'mother',V(x-.661,y+.419,z),cry,-1)
    }
    o.joy=stop*(1-bow)
    o.y-=.318*jolt
    o.lean+=.401*jolt
    chicks[i].joy=stop
  }
  weather(s,'maple',.687,null,after?.873:.159,24)
}
function farewell(s){
  const {over,sight,t,beat}=s,p=sight(.521,.582,.512)
  nest(s,p,1.624)
  const show=over(2,.071,.685)
  const close=over(5,.121,.773)
  const [a,g]=two(s,p,1.313,show,-.263,close)
  for(const [i,o] of [a,g].entries()){
    const chirp=beat(3)+beat(4)
    o.y+=.104*chirp*arc((t*1.624+.462*i)%1)
    o.joy=close
    o.nod+=.286*chirp*sin(t*7.311+2.8*i)
    o.flap=chirp
    o.focus-=.417*over(7)
    music(s,'sing '+i,V(o.x,.751+o.y,o.z),chirp,3,i?navy:'#c74b28')
  }
  const c=bird(s,'c',V(p.x+1.627-1.61*close,p.y+.057+.581*close,p.z-.473),-.881+.875*close,1.927)
  c.shelter=close
  c.dip=.07*close
  c.shut=beat(5,.661,.972)
  const b=bird(s,'b',V(p.x-1.798,p.y+.041,p.z-.337),.872-1.727*over(7),1.41)
  b.nod+=.184*beat(4)
  b.flap=beat(8,.043,.891)
  const d=walkOn(s,-3.069,.46,.968)
  d.scale=.824
  d.joy=over(4,.309,.762)
  lookUp(d,1-over(7))
  wave(d,1,over(7,-.247,.647))
  go(d,-5.713,.079,over(8,-.406,.894),-1.424)
}
function guest(s){
  const {plate,over,beat,sight,t}=s
  if(plate==='mg_bg_night'){
    const d=walkOn(s,-4.292,.172,1.083)
    const pace=.583*over(1,-.2,1.1)+.417*over(2,-.077,.671)
    go(d,-.658,.69,pace,.542)
    const fear=beat(2,.222,1.038)
    d.sad=fear
    d.tilt+=.037*sin(32.813*t)*fear
    hug(d,fear)
    scan(d,over(3,-.148,.43))
    d.surprise=beat(3,.674,.874)
    const far=sight(.955,.279,-1.849)
    const glint=over(3,.443,.836)
    halo(s,'lamp',far,glint,wheat,7,.463)
    point(d,1,beat(3,.536,1.033),.18)
    d.nod-=.165*glint
    const walk=over(4,-.156,1.155)
    if(s.site)go(d,3.15,.321,walk,1.348)
    else{
      go(d,3.766,-1.527,walk,1.678)
      d.scale=1-.571*walk
    }
    weather(s,'maple',.393+.528*fear,null,2.459,23)
    dim(s,.247*(1-glint))
  }else if(plate==='mg2_bg_porch_v2'){
    const d=walkOn(s,-2.978,.151,1.109)
    go(d,-1.123,.677,over(5,-.234,.898),.994)
    const step=over(5,.127,.888)
    const f=s.actor('f',.594,-1.394,-.971)
    go(f,1.127,.424,step,-.66)
    f.scale=.649+.351*step
    f.joy=beat(6)
    const greet=arc(over(6,.029,.57))
    both(f,.091,.84,.32,1,'hold')
    bend(f,greet,.46)
    arm(f,1,.626,1.116,.279,beat(6,.574,1.016),'open')
    const bow=arc(over(7,.086,.867))
    d.shut=bow
    bend(d,bow,.722)
    both(d,.092,.956,.359,bow)
    for(let j=0;j<15;j++){
      const m=s.use('firefly '+j,g=>disk(g,0,0,0,.026,.026,'#ffdb72'))
      const p=sin(4.317*j+t*.679),q=cos(t*.838+j)
      inFrame(m,(j%2?1:-1)*(2.361+(j%5)*.464)+.334*p,.913+.431*q,-1.347+.474*p,.851+.421*sin(3.761*t+j))
    }
  }else{
    room(s,1-over(8,.528,.916))
    const d=walkOn(s,-1.22,.811,.749)
    lie(s,d,-1.357,.251,.817,1)
    d.sleep=over(8,.125,.564)
    d.joy=over(9,.217,.628)
    const dream=arc(over(9,-.076,1.116))
    const m=s.use('dream',g=>{
      cloud(g,ivory)
      for(let j=0;j<3;j++)disk(g,-.701-j*.091,-.572-.188*j,0,.156-j*.044,.129-j*.043,ivory)
    })
    inFrame(m,-.761,2.41,-.496,1.184*dream)
    for(const [i,dir] of sides.entries()){
      const a=bird(s,babies[i],V(-.713+dir*.374,2.082,-.241),-dir*.591,1.79*dream)
      a.joy=1
      a.flap=1
      a.gape=.38*arc((t*2.273+i*.54)%1)
      a.nod+=.211*sin(t*8.661+2*i)
    }
  }
}
function room(s,light=.857,day=0,open=0){
  const z=-1.349
  const {sight}=s
  mat(s,'rush',V(-1.284,floor,.651),.836)
  const pillow=s.use('pillow',g=>{
    block(g,0,0,0,.87,.193,.72,'#e5c186')
    for(const d of sides){
      block(g,.364*d,0,0,.068,.213,.726,'#a74b31')
      patch(g,.308*d,.101,.366,petal(5,0,0,.065,.062,.31),ivory)
    }
  })
  inFrame(pillow,-2.268,.085,.834)
  lowTable(s,'tea',2.725,-.622,1.26,.478,'#412428')
  const g=s.use('night light',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#392329',[[0,.191],[.068,.191],[.092,.093],[.126,.23]])
    fold(g,0,0,0,'#ffb755',[[.126,.098],[.422,.098]])
    trim(g,0,.446,0,.022,.083,wood)
  })
  inFrame(g,2.724,.572,-.626)
  flame(s,'candle',V(2.72,1.032,-.628),.679*light*(1-day),-.134)
  if(open>.001){
    const a=sight(.419,.09,z),b=sight(.581,.66,z)
    const door=s.use('garden',g=>{
      block(g,0,0,0,b.x-a.x,a.y-b.y,.09,'#ffcf92')
      disk(g,.265,1.316,.058,.223,.223,'#fff9bb')
      for(let i=-2;i<=2;i++){
        const h=.761+.266*sin(i*4.15)
        patch(g,i*.325,.079,.07-.004*i,soft([[-.573,0],[-.343,h*.781],[-.124,h],[.391,h*.497],[.73,.293],[.821,0]],1),i%2?'#c87b61':'#bc7771')
        disk(g,.325*i,.289,.072,.611,.399,i%2?'#697957':'#496348')
      }
      for(const d of sides){
        block(g,d*.911,-.024,.096,.118,a.y-b.y,.132,'#542f2b')
        block(g,d*.744,-.024,.086,.033,a.y-b.y,.098,'#623631')
      }
      block(g,0,-.096,.107,b.x-a.x,.161,.194,wood)
    })
    inFrame(door,0,b.y,z)
    door.scale.x=open
  }
  dim(s,.252*(1-day)*(1-.796*light))
}
function tail(s,f,show){
  if(show<=0)return
  const g=s.use('robe tail',g=>({shape:diamondTail(s.H,g,6,.133)}))
  inFrame(g,f.x+.151,f.y+.079,f.z+.115,(f.scale??1)*show)
  g.userData.parts.shape((u,p)=>{
    const a=(1-u)*4.542
    p.set(1.213*(1-u)+.172*cos(a*1.48),.061+.049*sin(a+.971)+.125*(1-u)**5*(1.061+.814*sin(s.t*4.297)),.281*sin(a+s.t*2.176))
  })
}
function kneel(d,k){
  d.seat=k
  d.groundSeat=true
  d.down+=.365*k
  d.lean+=.116*k
  both(d,.153,.737,.361,k)
  d.nod+=.131*k
}
function giantShadow(s,k,dy=0){
  const p=s.sight(.507,.377,-.421)
  const g=s.use('shadow bell',g=>{
    const ink='#3a2831'
    patch(g,0,0,0,soft([[-.396,-.357],[-.289,-.197],[-.243,.261],[0,.376],[.249,.238],[.262,-.174],[.392,-.357]],1),ink)
    trim(g,0,.443,0,.047,.301,ink)
    disk(g,0,-.361,0,.082,.064,ink)
  })
  inFrame(g,p.x,p.y+dy,p.z,k,.146*sin(s.t*4.679))
}
function bargain(s){
  const {over,beat,t}=s
  const awaken=over(1,.321,.952)
  room(s,.191+.591*awaken)
  const d=walkOn(s,-1.286,.813,.493)
  lie(s,d,-1.357,.251,.817,1-awaken)
  kneel(d,awaken)
  d.sleep=1-over(1,.224,.617)
  d.sad=over(3,.693,1.063)
  d.shut=beat(1,.619,.683,.087)+beat(1,.781,.813,.095)
  const turn=over(2,.082,.713)
  d.focus+=.529*turn
  d.nod-=.326*turn
  const f=s.actor('f',1.326,-.829,-.62)
  const enter=over(3,-.102,.494)
  go(f,1.039,.518,enter,-.781)
  f.scale=.794+.206*enter
  both(f,.093,.868,.313,1-over(4,.033,.224))
  const show=over(3,.574,.854)
  tail(s,f,show)
  f.joy=1-show
  f.angry=show*(1-over(8,.114,.463))
  f.focus-=.273*beat(4)
  f.tilt-=.182*beat(5)
  startle(d,beat(3,.721,.991))
  d.nod+=.287*beat(3,.891,1.369)
  d.lean-=.275*beat(4,.18,.698)
  point(f,-1,beat(4,.618,.915),-.179)
  arm(f,-1,.216,1.016,.351,beat(5,.142,.971))
  arm(f,1,.479,.793,.106,beat(5,.157,.949))
  const plead=beat(6,.026,.955)
  both(d,.092,1.057,.32,plead)
  d.lean+=.413*arc(over(6,.493,.981))
  no(d,over(6,.079,.429))
  const vow=beat(7,.302,.914)
  arm(f,-1,.583,1.37,.312,vow,'point')
  giantShadow(s,vow*1.171)
  f.nod-=.221*vow
  d.nod-=.29*vow
  arm(f,-1,.124,1.28,.365,beat(8,.545,.918))
  f.joy=beat(8,.62,.986)
  f.lean+=.089*beat(8,.621,.913)*sin(t*11.62)
  const fear=over(9,.091,.693)
  d.lean+=.222*fear
  d.tilt+=.047*sin(t*28.431)*fear
  d.nod+=.327*fear-.389*over(10,.643,.944)
  both(d,.158,.721,.424,fear)
  d.shut+=beat(9,.466,.977)
  const leave=over(10,.138,.993)
  go(f,2.343,-.061,leave,-.674)
  const wing=over(8,.744,1.371)
  if(wing>0&&wing<1){
    const c=bird(s,'c',V(.469-1.118*wing,2.732+.289*wing,-.427),-1.464,.784*arc(wing),1)
    c.sad=1
  }
}
function release(s){
  const {t,over,beat}=s
  const leave=over(6,.547,1.088)
  const open=over(6,.482,.885)
  const light=over(7,-.202,.863)
  room(s,.652,light,open)
  const f=s.actor('f',1.469,.399,-.886)
  const d=walkOn(s,-1.286,.813,.627)
  const rise=over(8,.433,.765)
  kneel(d,1-rise)
  d.sad=1-over(3,.687,.947)
  d.nod-=.281*over(2,.116,.641)
  f.angry=1-over(4,.07,.642)
  f.tilt+=.168*beat(2,.327,.898)
  f.shut=beat(4,.137,.673)
  f.lean+=.174*arc(over(4,.073,.681))
  f.nod+=.168*arc(over(5,.218,.793))
  arm(f,-1,.613,1.017,.268,beat(5,.187,.997),'open')
  d.surprise=beat(2,.287,.861)
  for(let i=0;i<3;i++){
    const u=over(3,.311+.209*i,.54+.202*i)
    d.nod+=.271*arc(u)
    arm(d,1,.389,1.296,.288,arc(u),'point')
    halo(s,'far '+i,s.sight(.503,.343,-.114),u,'#f3c876',10,.853)
  }
  const change=over(6,.063,.486)
  f.scale=1-change
  f.lean+=.464*change
  tail(s,f,1-change)
  const wave=arc(change)
  if(wave){
    for(let i=0;i<10;i++){
      const leafcut=s.use('vow '+i,g=>patch(g,0,0,0,leaf(.163,.488),i%2?'#365b2b':'#eab647'))
      const a=i*2.388+change*6.679
      inFrame(leafcut,f.x+.51*cos(a),.21+1.526*(1-change)+.21*sin(i),f.z+.723*sin(a),wave*1.742,a)
    }
  }
  if(change>0&&leave<1){
    const e=s.actor('e',1.237-1.378*leave,.438-1.733*leave,-.958-1.844*leave,.038)
    e.scale=change*(1-ease(leave,.521,.946))*.896
    e.trail=1
    e.slide=change*4.931+leave*8.341
  }
  d.joy=beat(5,.662,.947)
  d.tilt+=.174*beat(8,0,.446)
  d.noHat=true
  go(d,-.563,-.368,over(8,.746,1.125),2.159)
}


function moon(s){
  const {t,over,beat,sight}=s
  const p=sight(.338,.629,-.237)
  nest(s,p,1.493,-1)
  const close=over(7,.047,.51)
  for(const [i,o] of two(s,p,1,1,.372,close).entries()){
    o.shut=beat(1)
    o.nod+=.374*beat(7,.534,.897)*sin(7.13*t+.587*i)
    o.gape*=close
    o.sad=beat(3)
    o.nod-=.274*over(8)
  }
  const lift=over(8,.09,.826),away=over(10,-.062,.963)
  const glide=.213*lift+.287*over(9,-.261,1.216)+.5*away
  for(const [i,dir] of sides.entries()){
    const yaw=-dir*.942
    const fly=i?1-over(2,-.009,.681):0
    const x=p.x+1.403*dir
    const o=bird(s,birds[i],V(x+fly*5.401+glide*(i?6.357:9.115),p.y+.216+.394*fly+.137*sin(t*7.443)*lift+lift*(i?.907:1.19)+.232*arc(away),p.z+.172+lift*(i?.394:.553)),mix(yaw,1.376,lift),1.64-lift*.159,clamp(lift+fly))
    o.sad=beat(2)+beat(3)
    o.focus+=dir*.267*beat(4)
    o.surprise=beat(5)
    o.nod-=.209*beat(5,.113,.626)
    o.dip=.556*beat(6,.071,.952)
    o.flap=Math.max(o.fly,.762*beat(i?3:4)+beat(5,.546,.961))
  }
  for(let i=0;i<4;i++){
    const enter=over(8,.089*i,.897+i*.068)
    if(!enter)continue
    const o=bird(s,'hijk'[i],V(-6.739+enter*(2.913+1.141*i)+6.63*(glide-.199),1.317+enter*([1.564,1.053,.381,.973][i])+.173*sin(t*6.94+.819*i),-.863-.578*(i%3)),1.342,1.3-.131*i,1)
    o.nod-=.167*arc(away)
  }
  for(let i=0;i<13;i++){
    const p=sight(.212+.773*((i*.3997)%1),.028+.374*((i*.3961+.71)%1),-2.586)
    const q=s.use('night star '+i,g=>patch(g,0,0,0,petal(4,0,0,.079,.111,.323),'#ffecb4'))
    inFrame(q,...p.toArray(),.471+.36*sin(t*4.22+2.476*i)+.119*lift)
  }
}
const bellTimes=[]
play.score=D=>{
  const hits=D.plan.filter(c=>c.key.endsWith('/beomjong.mp3')).map(c=>c.t).sort((a,b)=>a-b)
  bellTimes.splice(0,bellTimes.length,...hits)
}
// The frame is mounted under the painted beam. Emboss the crown, bosses,
// lotus discs and the lip separately so their shadows swing with the metal.
function greatBell(s,p,k,yaw){
  const j=s.use('beomjong',g=>{
    const fold=folds(s.H,.589),patina='#788967',rim='#b9ab72',shadow='#253732'
    trim(g,0,.041,0,1.309,.111,'#794730')
    trim(g,0,-.087,0,.136,.314,shadow)
    for(const d of sides){
      disk(g,d*.102,-.123,.021,.093,.119,patina)
      disk(g,d*.093,-.109,.031,.053,.079,shadow)
    }
    fold(g,0,0,0,bronze,[[-1.704,.606],[-1.562,.579],[-.731,.532],[-.419,.511],[-.295,.421],[-.221,.288],[-.204,.132]])
    for(const [i,y] of [-1.714,-1.57,-1.452,-1.24,-.771,-.424,-.336].entries()){
      const r=[.618,.599,.589,.573,.55,.53,.496][i]
      fold(g,0,0,0,i===0||i===5?rim:patina,[[y,r],[y+(i===0?.062:.021),r]])
    }
    fold(g,0,0,0,shadow,[[-1.717,.557],[-1.69,.569]])
    for(let i=-3;i<=3;i++){
      const j=group(g)
      j.rotation.y=i*.474
      for(let n=0;n<3;n++){
        disk(j,0,-.492-n*.103,.53,.033,.033,patina)
        disk(j,-.013,-.481-n*.103,.554,.013,.015,rim)
      }
      if(i%2===0){
        disk(j,0,-1.009,.559,.177,.172,shadow)
        patch(j,0,-1.008,.577,petal(9,0,0,.176,.176,.34),patina)
        disk(j,0,-1.009,.597,.081,.082,bronze)
        disk(j,0,-1.009,.612,.04,.041,rim)
      }
      for(const d of sides)patch(j,0,-1.439,.591,leaf(.09,.153),patina).rotation.z=d*.745
    }
    return {contacts:sides.map(d=>group(g,d*.569,-1.004,.061))}
  })
  inFrame(j,...p.toArray(),k,yaw)
  return j.userData.parts.contacts.map(m=>m.getWorldPosition(V()))
}
function echoes(s,key,p,u){
  if(u<=0||u>=1)return
  const q=s.use('resonance '+key,g=>{
    for(const d of sides)for(let j=0;j<4;j++){
      const points=[]
      for(const dir of sides)for(let n=-19;n<=19;n++){
        const a=.068*n*dir
        points.push([d*cos(a)*(1+.014*dir),sin(a)*(1+.014*dir)])
      }
      patch(g,0,0,0,points,j===0?'#ffbf42':'#ffe198')
    }
  })
  q.position.copy(p)
  q.children.forEach((m,i)=>{
    const phase=clamp(u*1.521-.174*(i%4))
    const v=arc(phase)
    m.visible=v>.003
    m.scale.set(.471+4.316*phase,.5+1.161*phase,1)
    m.rotation.z=.124*sin(phase*pi*2)*(i<4?-1:1)
  })
}
function temple(s){
  const {t,beat,over,at,sight}=s
  const pin=sight(.47,.272,-.326)
  const ts=[0,1,2].map(i=>bellTimes[i]??at(i+6)-.051)
  let swing=0
  for(const [i,start] of ts.entries()){
    const q=t-start
    if(q<0)continue
    swing+=[1,-1,1][i]*sin(q*(i===2?6.652:5.312))*Math.exp(-q*.92)*.239
    echoes(s,i,pin.clone().add(V(0,-.907,-.533)),clamp(q/2.561))
  }
  const contacts=greatBell(s,pin,1.084,swing)
  for(const [i,dir] of sides.entries()){
    const enter=over(2,-.609+i*.337,.622+i*.246)
    const fall=over(10,-.092+.039*i,.529+.058*i)
    const tired=over(9,.238,.92)
    const sleep=over(10,.296,.743)
    let effort=0,windup=0
    for(const j of [i,2]){
      const q=t-ts[j]
      effort+=ease(q,-.382,0)*(1-ease(q,.01,.546))
      windup+=pulse(q,-.616,-.366,.301)
      const v=contacts[i]
      halo(s,'stroke '+i+' '+j,v,clamp((q+.026)/.374),'#ffc126',8,.577)
    }
    const wait=V(pin.x+dir*(1.881+3.691*(1-enter)+.625*windup),pin.y-1.647+.112*sin(t*7.223+i)-.339*tired+.117*windup,-.087)
    const low=V(-.151+dir*.973,floor,.613+.117*i)
    const q=wait.lerp(low,fall)
    q.y+=.186*arc(fall)
    const o=bird(s,birds[i],q,-dir*(1.336-.307*sleep),1.379,1-fall)
    o.flap=clamp((1-fall)*(1-.517*tired)+.113*beat(10,.277,.588)*sin(16.839*t))
    o.roost=sleep
    o.nod-=.249*beat(3)+.23*windup
    o.nod+=1.081*effort
    o.shut=clamp(effort+sleep)
    o.sleep=sleep
    o.sad=tired
    o.tilt-=dir*.124*beat(4)
    o.focus+=dir*.358*beat(4,.031,.386)
    o.lean+=.871*effort
    o.y+=sleep*.021*sin(3.81*t+i)
    if(effort>0)s.after(()=>{
      const crown=head(o,0,.322,.131)
      o.obj.root.position.addScaledVector(contacts[i].clone().sub(crown),effort)
      o.obj.root.updateMatrixWorld(true)
    })
  }
  const arrived=over(2,-.204,.926)
  for(const [i,dir] of sides.entries()){
    const perch=sight(i?.93:.139,i?.631:.494,-.876)
    perch.x+=dir*3.017*(1-arrived)
    const a=bird(s,'hi'[i],perch,-dir*1.067,.868,1-arrived)
    a.flap=1-arrived+.561*beat(4,.581,.866)
    a.nod-=.299*(1-over(10))
  }
  dim(s,.124*over(11))
}



function sakura(s){
  for(const d of sides)blossom(s,'frame '+d,d,.819)
  weather(s,'cherry',.817,null,.397,38)
}
function spoonful(s,p,lift,k){
  const g=s.use('water dipper',g=>{
    const fold=folds(s.H,.611)
    fold(g,0,0,0,'#a5682e',[[-.152,.104],[-.096,.163],[-.024,.208],[.015,.219]])
    fold(g,0,0,0,'#d3934f',[[-.039,.221],[.021,.219]])
    disk(g,0,.025,0,.182,.184,'#84d1db').rotation.x=-pi*.5
    disk(g,-.069,.038,.028,.047,.023,ivory).rotation.x=-pi*.5
    return {lip:group(g,0,.026,0)}
  })
  inFrame(g,...p.toArray(),k,-.124*lift)
  return g.userData.parts.lip.getWorldPosition(V())
}
function morning(s){
  const {over,beat,t}=s
  if(s.plate==='mg2_bg_dawn_v2'){
    const way=s.site?1:-1
    const d=walkOn(s,-3.857*way,.426,1.169*way)
    go(d,(s.site?3.171:4.857)*way,s.site?.552:-.45,over(1,-.376,1.297),1.336*way)
    d.run=1
    d.lean+=.271
    d.sad=1
    return
  }
  sakura(s)
  const d=s.site?walkOn(s,-3.984,.629,1.321):walkOn(s,4.231,-1.011,-1.321)
  const approach=over(2,-.19,1.034)
  go(d,s.site?-2.124:1.976,.264,approach,s.site?.814:-.814)
  d.nod+=.248*beat(3)
  startle(d,beat(4,.122,.481))
  both(d,.129,1.183,.351,beat(4,.619,.983))
  d.sad=over(3,.389,.857)*(1-over(7,.49,.774))
  d.cry=beat(5,.1,.538)
  const find=over(5,.031,.649)
  go(d,-.123,.261,find,.057)
  const knee=over(5,.643,.982)
  kneel(d,knee)
  const gather=over(6,-.013,.273)
  const drink=over(6,.286,.496)
  const next=over(6,.61,.812)
  const away=over(6,.919,1.158)
  const wake=over(7,.323,.841)
  const put=over(7,.518,.965)
  const lift=gather*(1-put)
  const across=1-next
  const offer=drink*(1-away)
  if(knee){
    d.lean+=.279*knee*(1-gather)
    d.nod+=.177*knee*(1-wake)-.089*lift
    d.focus-=.241*offer*(1-2*next)
    arm(d,-1,.378,.639+.351*lift,.418,knee,'hold')
    arm(d,1,.496-.443*offer*across,.729+.384*offer,.346,knee,'hold')
  }
  d.tilt+=.124*(next-.5)*lift
  d.joy=wake
  const pair=[]
  for(const [i,dir] of sides.entries()){
    const o=bird(s,birds[i],V(-.151+dir*(.973-.399*lift),floor+.421*lift,.618+.223*lift+.117*i),-dir*(1.029-.603*lift),1.378-.344*lift)
    const sip=i?next*(1-away):drink*(1-next)
    o.roost=1-gather
    o.sleep=1-wake
    o.flap=(.593+.267*sin(t*27.631+1.99*i))*arc(wake)
    o.joy=put*.657
    o.nod+=.074*sin(3.87*t+i)-.214*wake+.259*sip
    o.lean+=.163*arc(wake)
    o.y+=.021*sin(3.81*t+i)*(1-wake)
    o.gape=.374*sip
    pair.push(o)
  }
  s.after(()=>{
    for(const [i,o] of pair.entries()){
      const hand=wrist(d,sides[i])
      const seat=V(hand.x+sides[i]*.043,hand.y-.046,hand.z+.191)
      o.obj.root.position.lerp(seat,i?lift*(1-offer):lift)
      o.obj.root.updateMatrixWorld(true)
    }
    if(gather<=.052||away>=1)return
    const hand=wrist(d,1)
    const l=pair[0].obj.tip.getWorldPosition(V())
    const r=pair[1].obj.tip.getWorldPosition(V())
    const p=l.lerp(r,next)
    const pour=drink*(1-away)
    p.lerp(V(.85,.339,1.327),1-pour)
    p.y-=.026*cos(.124*offer)
    p.x-=.026*sin(.124*offer)
    const k=ease(gather,.151,.999)*(1-away)
    if(k<=0)return
    const lip=spoonful(s,p,offer,k)
    cord(s,'handle',hand,lip,.062*k,twig)
    for(let i=0;i<2;i++){
      const u=over(6,.461+i*.383,.614+i*.37)
      if(!u||u>=1)continue
      const drop=s.use('glint '+i,g=>disk(g,0,0,0,.031,.056,'#aadfee'))
      inFrame(drop,lip.x+.058,lip.y-.279*u,lip.z+.105,arc(u))
    }
  })
}
function reunion(s){
  const {t,beat,over}=s
  sakura(s)
  const d=walkOn(s,-.123,.261,.057)
  const stand=over(5,-.117,.715)
  kneel(d,1-stand)
  go(d,-1.794,.344,over(5,.52,1.211),.794)
  d.nod+=.192*(1-stand)
  d.focus+=.251*beat(1)
  d.joy=1
  hug(d,beat(4,.119,.692))
  lookUp(d,stand)
  for(const [i,dir] of sides.entries()){
    const x=-.151+dir*.973
    const fly=over(5,.017,.582)
    const land=over(6,.329,.876)
    const o=bird(s,birds[i],V(x+(1.582+.411*dir)*fly,floor+1.894*fly-1.861*land+.31*arc(fly),.619+.117*i),-dir*1.029,1.378,fly-land)
    o.nod-=.364*(1-fly)
    o.joy=beat(4)+stand
    o.flap=clamp(.578*beat(i?2:3)+o.fly+.669*beat(7,.167,.658))
    o.dip=.311*land*(1-over(8))
    o.gape=beat(i?2:3)*.27*arc((t*1.975)%1)
    const u=over(5,.077+.127*i,1.084+.108*i)
    const v=over(6,.079+.116*i,.88+.121*i)
    const a=bird(s,babies[i],V(6.193+1.105*i-u*(5.213+.279*i),floor+2.575-.617*u-1.935*v+.091*sin(7.961*t+i)*(1-v),.126+.918*u),-1.193+(1.193+dir*.721)*v,1.674,1-v)
    a.joy=v
    a.nod-=.123*stand
    a.gape=.44*beat(6)
    jump(a,over(7,.127+.251*i,.491+.263*i),.373)
    if(i)o.shut=beat(7,.267,.682)
  }
  d.lean+=.207*arc(over(7))
  wave(d,1,over(7,.053,.833))
  both(d,.119,1.059,.364,beat(8,.026,.806))
  bend(d,arc(over(8,.071,.518)),.781)
  d.nod+=.144*beat(8,.068,.614)
}
