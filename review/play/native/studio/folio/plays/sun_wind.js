import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales20'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales20'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales20'
import {folds} from '../tide.js?v=tales20'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales20'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales20'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales20'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales20'
import {T} from '../paper.js?v=tales20'
import {bentStrip} from '../marionette.js?v=tales20'
import {foley} from './foley.js?v=tales20'

// The direction of the gust runs from the bent tree on the left to
// the signpost. At the brook the breeze comes back much more softly.
const maroon='#832322',russet='#bc3924',leafGreen='#759951',brown='#7d4222',amber='#ffbe39',milk='#fff7e8'
const breeze='#f4fbff',waves='#b0e7df'
export default function play(s){
  const cut=[null,contest,causeway,firstTry,lastTry,takeOff,grace,creek,accord]
  cut[s.page](s)
  const m=s.cast.a
  if(m){
    m.noHat=m.uncoat=true
    for(const l of m.obj.rig.limbs){
      for(const shoe of l.foot.children)shoe.visible=shoe.name!=='instep'
      l.leg.joint.getObjectByName('stocking').scale.y=1
    }
    m.groundScale=m.scale
    m.focus+=.339*sin(m.yaw)
    m.twist=(m.twist||0)+.161*sin(m.yaw)
    s.after(()=>traveller(s,m))
  }
}
play.width=n=>[0,9.976,10.43,10.181,10.181,10.181,10.181,10.018,9.976][n]
play.score=D=>{
  const fx=foley(D)
  fx(1,2,'birds_chirp_1',-.213,.127)
  fx(1,5,'ding_glock',.27,.148)
  fx(1,7,'whoosh',.63,.18,.94)
  fx(2,2,'leaves_footsteps',-.068,.147,.924)
  fx(3,3,'wind_gust',-.154,.221,.88)
  fx(3,4,'rustle_1',-.247,.183,1.193)
  fx(3,5,'whistle_up',.162,.187)
  fx(3,6,'wind_gust',-.354,.234,1.032)
  fx(3,7,'swish',2.448,.143)
  for(let i=0;i<4;i++)fx(3,8,'pop',.572+.491*i,.139,1.009+.085*i)
  fx(4,2,'wind_gust',.491,.291,.819)
  fx(4,4,'whistle_down',2.774,.124,.786)
  fx(4,6,'swish',1.328,.149,.815)
  fx(4,6,'pop',2.914,.171)
  fx(5,3,'harp_gliss',1.014,.139)
  for(let i=0;i<4;i++)fx(5,4,'pop',2.002+i*.417,.119,1.354-.079*i)
  fx(5,5,'ding_glock',.794,.126)
  for(let i=0;i<4;i++)fx(5,6,'swish',2.767+i*.819,.079,1.16)
  fx(5,8,'swish',.187,.22,.826)
  fx(5,8,'paper_down',1.903,.144)
  fx(5,9,'rustle_1',3.694,.139,1.343)
  for(let i=0;i<4;i++)fx(7,1,'stream_1',-.25+i*8.143,.194)
  fx(7,3,'splash',1.259,.238)
  fx(7,6,'rustle_1',-.164,.124,.914)
  fx(7,8,'swish',.393,.141,.959)
  fx(7,8,'paper_down',3.618,.184)
  fx(8,3,'ding_glock',1.31,.153)
  fx(8,6,'harp_gliss',.647,.144)
}
function aloft(s,ch,u,v,k,z=-.471,yaw=0){
  const p=s.sight(u,v,z)
  const o=s.actor(ch,p.x,p.z,yaw,p.y)
  o.scale=k
  o.tilt=.043*sin(s.now*1.928+o.phase)
  o.y+=.066*sin(s.now*1.701+o.phase)
  return o
}
function flocks(s,first){
  const {now,t}=s
  for(let i=0;i<4;i++){
    const g=s.use('distant cumulus '+i,g=>cloud(g,i%2?'#fff4e1':'#f3ebe4'))
    const x=((.314*i+.014*t)%1.462)-.19
    inFrame(g,...s.sight(x,.66-.114*(i%2),-2.324+.044*i).toArray(),.924+.235*(i%3))
  }
  for(const [i,ch] of ['d','e'].entries()){
    const u=s.progress(first?2:6,first?6.684:6.103,-.427+.738*i)
    if(u<=0||u>=1)continue
    const p=s.sight(-.087+1.181*u,.706-.027*arc(u)+.082*i+.056*sin(3.681*pi*u),i*.434+.447)
    const a=s.actor(ch,p.x,p.z,1.259,p.y)
    a.scale=.544-.061*i
    a.fly=1
    a.tilt+=.159*sin(5*pi*u)
    a.joy+=.639*arc(u)
  }
}
function contest(s){
  const {t,now,step,at,beat,over}=s
  const smile=beat(3,.061,.441,.418)
  const brag=beat(5,-.012,.926,.533)
  const boast=beat(7,-.078,.93,.414)
  const sun=aloft(s,'b',.289+.04*brag,.396,1.326+.124*brag,-.621,.168)
  const wind=aloft(s,'c',.688-.064*boast,.408,1.291+.108*boast,-.481,-.211)
  wind.look=-1
  sun.look=1
  flocks(s,true)
  const high=step(1,1.391,.012)
  sun.y+=.192*(high-1)+.323*smile+.256*brag
  sun.tilt+=.103*smile-.108*beat(4,.033,.69)
  sun.joy+=.8*smile
  sun.spin=.757*step(3,2.176,-.191)+.496*over(5)
  sun.light=smile+brag
  sun.nod+=.088*sin(t*8.611)*beat(8)
  const inflate=beat(3,.611,1.164,.426)
  wind.puff=inflate+boast
  wind.breath=inflate+.812*beat(7,.697,.989)
  wind.strain=true
  wind.tilt+=.149*inflate-.117*brag
  wind.y+=.176*inflate+.213*boast
  wind.nod+=.123*cos(t*8.519)*beat(8)
  const shake=beat(8,.158,.849)
  sun.x+=.213*shake
  wind.x-=.196*shake
  for(const u of [smile,brag]){
    if(u>0)radiate(s,sun,u,now)
  }
  const puff=s.progress(7,1.219,.562)
  if(puff>0&&puff<1)gust(s,wind,s.sight(.446,.507,-.318),arc(puff),-1,.812)
}
// Follow the bends on the high-angle spread. The accumulated distance is
// measured in changing doll sizes so the footfalls stay evenly spaced.
const bends=[[.464,.039],[.48,.091],[.518,.173],[.536,.232],[.549,.317],[.541,.399],[.515,.47],[.478,.537],[.469,.594],[.474,.635],[.51,.702],[.542,.798],[.555,.889],[.549,.966]]
function road(u){
  const j=Math.min(bends.length-2,Math.floor(u*(bends.length-1)))
  const t=u*(bends.length-1)-j
  const [x,y]=[0,1].map(k=>{
    const a=bends[Math.max(0,j-1)][k],b=bends[j][k],c=bends[j+1][k],d=bends[Math.min(j+2,bends.length-1)][k]
    return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
  })
  return {x,y,k:.293+.489*y*y+.158*y}
}
const paces=[0]
for(let i=1;i<=200;i++){
  const a=road((i-1)/200),b=road(i/200)
  paces.push(paces[i-1]+Math.hypot(10.43*(b.x-a.x),5.812*(b.y-a.y))/a.k)
}
function causeway(s){
  const {step,beat,t,over}=s
  const sun=aloft(s,'b',.169,.196,.858,-.186,.194)
  const wind=aloft(s,'c',.821,.218,.962,-.043,-.271)
  sun.look=1
  wind.look=-1
  const lower=step(1,1.384,1.027)
  wind.y-=.281*lower
  sun.y-=.264*lower
  sun.nod+=.306*lower
  wind.nod+=.307*lower
  const u=step(2,11.692,-.971)*.641+.246*step(5,4.963,-.232)+.113*step(7,3.974,-.367)
  const {x,y,k}=road(u)
  const a=road(Math.max(0,u-.027)),b=road(Math.min(1,u+.027))
  const face=Math.atan2(1.67*(b.x-a.x),b.y-a.y)
  const p=s.sight(x,y,-.682+1.647*y)
  const m=s.actor('a',p.x,p.z,face*.916,p.y)
  const ix=Math.min(199,Math.floor(200*u))
  m.scale=k*step(2,1.112,-1.121)
  m.walk={d:mix(paces[ix],paces[ix+1],u*200-ix)*m.scale,total:paces[200]*m.scale,dir:face}
  m.lean+=.082
  m.nod+=.061+.067*sin(t*3.42)
  const coat=beat(4,.272,.862)
  arm(m,-1,.101,1.052,.281,coat,'hold')
  m.nod+=.181*coat
  m.tilt+=.072*coat
  const wager=beat(5,.146,.946)
  const brag=beat(6,.057,.882)
  const nod=beat(7,.243,.918)
  wind.tilt+=.181*wager
  wind.x-=.457*wager+.211*brag
  wind.y+=.217*brag
  wind.breath=.326*beat(6,.46,.65)
  wind.puff=.676*brag
  sun.tilt+=.16*brag-.12*nod
  sun.nod+=.173*sin(t*4.963)*nod-.28*nod
  sun.spin=.667*step(7,1.693,.083)
  sun.joy+=.671*nod
  wind.nod-=.237*nod
  if(wager>0)arm(wind,-1,.946,-.704,.147,wager)
  if(nod>0)arm(sun,1,1.091,-.339,.15,nod)
  // A few rings advance under the stone arch, lily flowers rock below.
  for(let i=0;i<5;i++){
    const v=(t*.298+i*.2)%1
    const q=s.sight(.434-.186*v,.179-.119*v*v+.016*cos(i),-1.648)
    const r=s.use('under the arch '+i,g=>disk(g,0,0,0,.214,.014,waves))
    inFrame(r,...q.toArray(),arc(v),-.134-.441*v)
  }
  for(let i=0;i<3;i++){
    const q=s.sight(.712+.087*i,.846-.017*(i%2),-1.863)
    lotus(s,'under the willows '+i,q,.241+.033*sin(t*1.731+i),true,milk)
  }
}

function walker(s,x,z,yaw){
  const m=s.actor('a',x,z,yaw)
  m.scale=1.212
  return m
}
function puffing(s,strength,weight,labour=0){
  const w=aloft(s,'c',.264-.024*strength,.242+.076*labour,1.021+.068*strength,-.719,.136)
  w.breath=strength
  w.puff=weight
  w.strain=true
  w.look=1
  w.nod+=.194+.122*strength
  w.tilt+=-.183*strength+.033*strength*cos(11.362*s.t)
  w.pant=labour
  if(labour){
    w.tilt+=.083*cos(s.t*6.381)*labour
    w.nod+=.167*sin(8.439*s.t)*labour
    w.y+=.091*cos(8.439*s.t)*labour
  }
  return w
}
function blast(s,w,m,f,reach=1){
  grasses(s,f)
  gust(s,w,()=>V(m.x+reach,.762+.153*sin(s.t*3.14),m.z-.682),f,1,1.229)
}
function defend(s,m,hug,shake=0){
  m.nod+=.173*hug+.037*cos(s.now*27.371)*shake
  m.lean+=.141*hug
  m.down+=.086*hug
  m.tilt+=.043*sin(28.197*s.now)*shake
  m.sad+=.832*hug
  m.closed=hug
  nextHand(m,-1,-.118,1.059,.282,hug,'hold')
  nextHand(m,1,-.129,.927,.268,hug,'hold')
}
// Changes from a crossed arm to a button or a raised arm begin at
// the current crease, including on the single frame at each boundary.
function nextHand(m,d,x,y,z,w,kind){
  const i=d<0?0:1
  const u=(m.weights?.[i]||0)*(1-w)
  if(!u||!w)return arm(m,d,x,y,z,w,kind)
  const a=m.hands[i]
  const k=w/(w+u)
  arm(m,d,mix(d*a[0],x,k),mix(a[1],y,k),mix(a[2],z,k),u+w,k<.5?m.signs[i]:kind)
}
function buttons(s,m,age,undo=false){
  const spacing=undo?.417:.491
  const from=undo?2.002:.572
  const round=(age-from)/spacing
  const count=clamp(round+.628)*1+clamp(round-.372)+clamp(round-1.372)+clamp(round-2.372)
  m.fastened=undo?4-count:count
  const bow=pulse(age,from-.039,from+spacing*3.26,.461)
  if(!bow)return
  m.nod+=.346*bow
  m.lean+=.107*bow
  m.tilt+=.036*sin(round*pi)*bow
  // Follow each button with the hand on its own side. The thumb presses
  // in towards the slot only during the little round pop.
  for(const d of sides){
    const i=undo?Number(d<0):Number(d>0)
    const v=ease(round,i+.316,i+1.724)
    const press=pulse(round,i-.073,i+.073,.539)+pulse(round,i+2-.073,i+2+.073,.539)
    const y=.828-.117*(undo?1-v:v)
    nextHand(m,d,.148-.073*press,y,.298-.036*press,bow,'hold')
  }
}
function firstTry(s){
  const {now,at,t,beat,step,progress,over}=s
  const inhale=step(2,1.977,.152)
  const exhale=step(3,.729,.076)
  const air=exhale*(1-step(9,2.337,.475))
  const rush=beat(3,.124,.677,.533)
  const gusts=beat(4,.133,1.256,.573)+beat(6,.076,.772,.614)
  const f=clamp(.568*air+.561*rush+.4*gusts)
  const w=puffing(s,clamp(f+.911*inhale*(1-exhale)),1.308*inhale-.953*exhale+.134*air*sin(t*7.126))
  w.y+=.181*inhale-.109*exhale
  w.x+=.304*step(1,2.336,.289)-.104*exhale
  const m=walker(s,3.349,1.192,-1.168)
  const walk=step(1,7.22,-1.122)
  go(m,.589,.981,walk,-.516)
  blast(s,w,m,f,2.811)
  m.lean-=.181*f
  m.tilt-=.074*f*sin(8.419*t)+.129*rush
  m.nod-=.264*beat(3,.037,.38,.54)
  const alert=beat(4,.414,.907)
  m.focus-=.363*alert
  m.nod-=.279*alert
  m.brim=f*(.282+.41*sin(t*8.448))+.68*alert
  leafStorm(s,beat(4,-.081,2.164,.345),at(4)-.138,3.285)
  const hat=progress(5,1.862,-.066)
  m.hatAway=hat
  const gasp=beat(5,-.016,.48,.173)
  const reach=beat(5,.119,.624,.389)
  const spin=step(5,.657,.033)*(1-step(5,1.172,2.362))
  m.nod-=.354*reach
  m.yaw+=1.285*spin
  m.tilt-=.122*reach
  m.focus+=.64*spin
  m.surprise=gasp
  arm(m,1,.537,1.401,.268,reach,'open')
  arm(m,-1,.697,1.106,.19,reach,'open')
  m.lean-=.218*gasp
  const hem=step(6,.859,-.294)*(1-step(7,.671,1.783))
  m.whip=.147*f+.81*hem
  m.whip*=1-step(7,.641,1.729)
  m.nod+=.394*hem
  m.focus+=.512*hem
  both(m,.532,.781,.262,hem,'open')
  const wrap=step(7,.884,1.737)
  const shiver=beat(7,-.037,.651,.39)+.252*beat(9)
  defend(s,m,wrap,shiver)
  buttons(s,m,t-at(8))
  const stagger=step(9,4.454,-.387)
  go(m,-.718,1.306,stagger,-1.132)
  m.tilt+=.11*sin(now*5.671)*arc(stagger)
  m.down+=.046*sin(now*5.671)**2*arc(stagger)
}
function lastTry(s){
  const {step,at,t,beat,progress}=s
  const stops=step(4,.636,-.396)
  const air=1-step(4,.499,-.682)
  const huff=step(2,.742,.174)*air
  const strong=clamp(.38*air+.624*huff)
  const pant=stops*(1-step(6,1.209,-.416))
  const w=puffing(s,strong,.371*air+1.294*beat(2,-.026,.179)-.622*pant,pant)
  w.sad=.931*beat(5)
  w.x-=.153*beat(5)
  w.tilt+=.179*cos(t*7.931)*beat(5)
  const m=walker(s,-.719,1.305,-1.133)
  const turn=step(1,4.228,-.913)
  go(m,-1.573,1.386,turn,-.65)
  // Two planted steps backwards. His face stays turned into the wind.
  const shove=step(2,2.816,.318)
  if(shove){
    go(m,.614,1.377,shove,-.528)
    m.yaw=-.65+.122*shove
    m.look=-1
    m.lean-=.316*arc(shove)
    m.tilt-=.181*arc(shove)
  }
  defend(s,m,1-step(4,1.708,2.478),.497*huff)
  m.closed=1
  m.fastened=4
  m.whip=huff*(.023+.017*sin(t*11.92))
  m.sad+=.739*air
  m.nod-=.16*beat(4,.627,1.108)
  m.yaw+=.376*beat(4,.4,1.673)
  blast(s,w,m,strong,2.869)
  leafStorm(s,beat(2,.211,1.786,.736),at(2)+.346,3.129)
  const fall=progress(6,2.919,0)
  m.hatAway=1-fall
  const see=beat(6,.136,.503,.513)
  m.focus+=.688*see+.361*see*sin(pi*fall*2)
  m.nod-=.492*see
  m.yaw+=.347*see
  m.surprise=see
  const land=beat(6,.65,.687,.195)
  m.nod+=.239*land
  m.down+=.071*land
  m.shut+=land
  m.joy+=.81*beat(6,.731,.896)
  const settle=beat(7,.039,.307,.313)
  tipHat(m,settle)
  const walk=step(7,3.742,.971)
  go(m,-1.382,1.13,walk,-.671)
  w.joy+=.681*beat(7)
}


const pegX=2.535,pegZ=.533
function milepost(s){
  const p=s.sight(.892,.532,.519)
  const sign=s.use('the way to the stream',g=>{
    const oak='#976335',paint='#be8851',bright='#d9a86c'
    block(g,.096,-1.514,0,.204,1.514,.122,oak).rotation.z=.059
    patch(g,.008,-.297,.119,[[-.389,.191],[.333,.191],[.512,-.017],[.335,-.18],[-.389,-.18]],paint,(o,a,r,l)=>{
      l(bright,.015,[-.366,.127],[.209,.151])
      l(oak,.011,[-.366,-.127],[.265,-.12])
      o('#59361f',-.031,.076,.021)
      o('#59361f',-.027,-.084,.021)
      o(oak,-.27,-.034,.066,.023)
      o(bright,-.27,-.034,.044,.013)
    })
    block(g,0,-.039,0,.167,.032,.156,bright)
    disk(g,-.154,-1.473,.122,.251,.148,'#938370')
    disk(g,.094,-1.532,.147,.107,.112,'#b6a790')
  })
  sign.position.copy(p)
  return p.add(V(.001,-.007,.017))
}
function tipHat(m,w){
  m.nod+=.564*w
  m.brim=2.173*w
  m.lean+=.129*w
  m.tilt-=.094*w
  arm(m,1,.392,1.464,.317,w,'open')
  if(!m.loose)arm(m,-1,.551,.809,.232,w,'open')
}
function hotField(s,heat,energy){
  const q=aloft(s,'b',.668,.158,.798,-1.348,-.052)
  q.spin=.062*s.t+.771*heat
  q.light=energy
  q.nod+=.064
  q.look=1
  radiate(s,q,energy,s.now)
  if(heat>0){
    const p=s.sight(.668,.164,-1.23)
    const g=s.use('noonday glow',g=>{
      const halves=[]
      for(let i=0;i<5;i++){
        const l=group(g),u=i*.181-.176
        l.rotation.z=pi+u
        const m=patch(l,0,.814,.019*i,[[-.034,.007],[.048,0],[.141,3.907],[-.171,3.879]],i%2?milk:'#ffe773')
        m.traverse(o=>{
          if(!o.material)return
          const materials=[o.material].flat().map(mat=>{
            const v=mat.clone()
            v.transparent=true
            v.depthWrite=false
            halves.push(v)
            return v
          })
          o.material=Array.isArray(o.material)?materials:materials[0]
        })
      }
      return {halves}
    })
    g.position.copy(p)
    g.userData.parts.halves.forEach((v,i)=>v.opacity=heat*(.208+.048*sin(s.t*3.465+i*1.44)))
    g.rotation.z=-.101+.074*sin(s.now*.866)
  }
  return q
}
function takeOff(s){
  const {step,at,beat,t,now,over,progress}=s
  const clear=step(2,1.869,-.37)
  const sparkle=step(3,1.627,-.313)
  const warm=step(5,2.217,-.496)
  const heat=.303*sparkle+.697*warm
  const glow=beat(3,.217,.819)+beat(5,.043,.671)
  const wind=puffing(s,0,0)
  wind.y+=.296*clear
  wind.nod+=.027-.221*glow
  wind.tilt-=.168*glow
  const sun=hotField(s,heat,glow)
  sun.scale*=.086+.914*step(1,2.322,-1.063)
  sun.joy+=.876*glow
  const m=walker(s,-1.382,1.13,.715)
  const stroll=step(1,8.741,-.718)
  go(m,1.229,.791,stroll,.096)
  go(m,pegX,pegZ,step(6,2.213,5.04),.096)
  m.closed=1-step(4,1.182,3.489)
  const feel=beat(3,.31,1.073,.786)
  m.nod-=.364*feel
  m.yaw-=.367*feel
  m.focus-=.258*feel
  m.joy+=.661*feel
  m.tilt+=.096*beat(4,.01,.294)
  buttons(s,m,t-at(4),true)
  grasses(s,.12*(1-clear))
  const hot=beat(5,.154,.931)+.37*beat(6,.01,.912)
  m.nod-=.096*hot
  m.lean+=.122*hot
  m.sad+=.63*hot
  m.sweat=step(5,1.031,1.638)*(1-step(8,1.027,.08))
  const wipe=beat(5,.51,.899)
  m.nod+=.196*wipe
  arm(m,-1,.228,1.415,.367,wipe,'open')
  const lift=step(6,.884,1.544)
  const reach=step(6,.781,.641)
  const fan=beat(6,.369,.78,.41)
  const swing=fan*sin((t-at(6)-2.784)*pi*2/.819)
  const set=step(6,1.29,6.312)
  const release=step(7,.564,-.307)
  m.post=milepost(s)
  m.bareHead=ease(lift,0,.418)
  m.fan={lift,swing,set,rest:release}
  const liftArm=reach*(1-lift)
  tipHat(m,liftArm)
  if(lift>0){
    m.nod+=.081*fan
    m.shut+=.48*fan
    m.tilt+=.042*swing
    m.joy+=.571*fan
    if(set<1||release<1){
      const hand=lift*(1-release)
      arm(m,1,.392+.19*lift+.041*swing,1.464+.016*arc(lift)-.246*lift+.071*swing,.317-.076*lift+.052*fan,1-release,'hold')
      if(set)aimAtPeg(m,set*(1-release))
    }
  }
  m.yaw+=.276*beat(6,.742,.961)
  m.focus+=.591*beat(6,.802,1.048)
  go(m,1.669,.737,step(7,1.914,.639),-.095)
  const off=step(8,.557,-.105)
  const loosen=beat(7,.301,1.047,.416)
  m.nod+=.236*loosen
  m.lean+=.19*loosen
  both(m,.127,1.048,.269,loosen,'hold')
  const fling=beat(8,.053,.53,.471)
  for(const d of sides)nextHand(m,d,.624,1.338,.117,fling,'open')
  m.tilt-=.114*fling
  m.joy+=.916*fling
  jump(m,progress(8,1.163,-.152),.311)
  m.loose=off
  m.whip=.456*arc(off)
  m.toss=progress(8,2.064,.119)
  const stare=beat(8,.405,.928)
  m.focus-=.916*stare
  m.nod+=.226*stare
  wind.nod+=.11*stare
  const shock=beat(9,.046,.655)
  wind.surprise+=.946*shock
  wind.tilt-=.171*shock
  wind.y+=.329*shock
  wind.puff=.796*shock
  wind.joy+=.693*beat(9,.744,.921)
  const cross=step(9,2.739,-.243)
  go(m,.516,1.106,cross,-.439)
  const stoop=step(9,1.226,2.453)*(1-step(9,1.36,4.028))
  const rise=step(9,1.314,3.863)
  m.lean+=.779*stoop
  m.nod+=.068*stoop
  m.focus-=.372*stoop
  m.down+=.318*stoop
  m.tilt+=.153*stoop
  arm(m,1,.506,.851,.311,stoop,'open')
  m.fetch=ease(stoop,.71,.934)*(1-ease(rise,.012,.512))
  arm(m,-1,mix(.431,.341,rise),mix(.779,.994,rise),mix(.391,.294,rise),Math.max(stoop,rise),'hold')
  m.pick=rise
  m.tuckIn=rise
  m.joy+=.808*rise
  m.tilt+=.045*rise
  m.yaw+=.789*step(9,.932,4.96)
}
function onShoulder(s,m,w=1){
  if(w<=0)return
  arm(m,-1,.341,.994,.294,w,'hold')
  m.tilt+=.045*w
}
function aimAtPeg(m,w){
  const grip=V(.471,-.008,.288).applyAxisAngle(V(0,1,0),-2.048)
  const p=grip.multiplyScalar(m.scale).add(m.post)
  m.placeHand={p,w}
}

function scratch(s,w,age){
  const k=ease(age,.18,.863)*(1-ease(age,1.932,2.514))
  if(!k)return
  const t=sin(age*14.328)
  w.scratch=[0,k]
  w.tilt-=.159*k
  w.nod+=.151*k
  arm(w,1,.423+.071*t,.502-.07*t,.089,k)
  w.shut+=.78*k
}
function grace(s){
  const {step,t,at,beat}=s
  const sun=hotField(s,.654,.653)
  const w=puffing(s,0,0)
  const m=walker(s,.516,1.106,.35)
  m.post=milepost(s)
  m.loose=m.tuckIn=1
  onShoulder(s,m)
  grasses(s,.019)
  const cross=step(1,3.129,-.692)
  go(m,pegX,pegZ,cross,.094)
  m.focus+=.386*beat(1,.136,.58)
  m.tilt-=.039*cross
  const reach=step(1,.71,1.973)
  const set=1-step(1,1.235,2.796)
  const tip=1-step(2,.582,.677)
  const lift=1-step(2,1.041,-.451)
  m.fan={lift,swing:0,set,rest:1-reach}
  m.bareHead=ease(lift,.073,.447)
  if(lift>0){
    const lower=1-lift
    tipHat(m,lower)
    arm(m,1,.392+.19*lift,1.464+.012*arc(lift)-.246*lift,.317-.076*lift,reach,'hold')
    if(set)aimAtPeg(m,set*reach)
  }else tipHat(m,tip)
  const delight=beat(2,.481,.943)
  sun.joy=.923*delight
  sun.nod+=.127*delight*sin(t*8.314)+.143
  w.nod+=.177
  scratch(s,w,t-at(2))
  w.joy+=.736*delight
  const back=step(2,3.868,1.376)
  go(m,.633,1.173,back,.106)
  const look=beat(3,.092,.938,.61)
  m.nod-=.636*look
  m.focus+=.456*look
  m.joy+=.891*look
  m.tilt+=.102*look
  wave(m,1,s.over(3,.312,.931))
  w.look=1
  w.nod-=.211*look
}

const seatX=-1.621,seatZ=.638,water=.241
function creek(s){
  const {now,t,at,beat,step,progress}=s
  const sun=aloft(s,'b',.751,.126,.623,-.966)
  sun.look=-1
  sun.spin=.048*t
  const wind=aloft(s,'c',.603,.341,.831,-.641,-.168)
  const call=step(5,1.728,-.488)
  wind.scale*=call
  wind.x+=1.65*(1-call)
  wind.look=-1
  wind.nod+=.154
  const softly=beat(6,.094,.916,.569)
  wind.breath=.401*softly
  wind.puff=.323*softly
  wind.tilt+=.093*softly
  bank(s,softly)
  const m=walker(s,-3.801,1.844,1.087)
  const goTo=step(1,3.603,-1.09)
  go(m,seatX,1.913,goTo,.819)
  const sit=step(1,1.468,2.254)
  m.z=mix(m.z,seatZ,sit)
  m.y+=.324*arc(sit)
  m.lean+=.219*arc(sit)
  m.yaw-=.079*sit
  m.nod+=.211*arc(sit)
  m.loose=m.tuckIn=1
  const take=step(2,.717,.056)
  m.setHat=step(2,1.659,.698)
  const lift=ease(m.setHat,0,.533)
  const toss=take*(1-lift)
  tipHat(m,toss)
  m.bareHead=ease(lift,0,.37)
  if(lift>0)arm(m,1,.392+.29*lift,1.464-.357*lift,.317-.131*lift,1-step(2,.616,1.555),'open')
  const heels=[step(2,.608,.115),step(2,.566,1.258)]
  const dip=step(3,.616,.813)
  const hum=beat(4,.243,1.034,.489)
  const hop=beat(7,.031,.41,.485)
  m.joy+=.74*beat(3,.48,.983)+.638*hum+.882*hop
  m.tilt+=.069*hum*sin(now*5.837)
  m.nod+=.205*beat(3,.051,.57)
  const ask=beat(5,.143,.889)
  m.focus+=.551*ask
  m.nod-=.464*ask+.313*softly
  wave(m,1,s.over(5,.337,.94))
  gust(s,wind,()=>head(m,.247,-.126,.069),softly,-1,.817,true)
  m.tilt+=.056*softly*sin(8.272*t)
  m.shut+=.819*softly
  m.joy+=.673*softly
  m.nod-=.083*hop
  arm(m,1,.32,1.323,.343,beat(6,.536,.951),'open')
  wave(m,1,s.over(7,.331,1.064))
  wind.joy+=.718*beat(7,.211,.788)
  const fetch=step(8,.853,-.361)
  const roll=step(8,1.362,.314)
  const place=step(8,1.031,1.571)
  const lie=step(8,1.239,2.791)
  m.rolly=roll
  m.bed={fetch,roll,place,lie,sit}
  m.lean+=.314*arc(fetch)+.212*arc(roll)-1.476*lie
  m.yaw+=.768*lie
  m.twist=.378*lie
  m.nod+=.183*roll-.021*lie
  m.focus-=.656*lie
  m.shut+=lie
  m.sleep=lie
  m.tilt+=.113*arc(place)
  m.down+=.032*arc(fetch)
  stow(s,m)
  s.after(()=>{
    bareLegs(s,m,sit,dip,heels,hum,hop)
    if(hum>0)music(s,'a tune',mouth(m),hum,4,'#183e5a')
  })
}
function bank(s,softly){
  const floorRock=s.use('flat stone bank',g=>{
    const fold=folds(s.H,.496)
    fold(g,-2.944,0,.548,'#827571',[[.052,1.229,.641],[.29,1.128,.612],[.519,1.139,.548],[.675,1.233,.496]])
    const top=disk(g,-2.931,.677,.515,1.224,.493,'#b4a699',(o,a,r,l)=>{
      l('#968686',.025,[-1.107,.049],[-.411,.127],[.266,.088])
      l('#c4b3a3',.062,[-.376,-.246],[.204,-.214],[1.026,-.065])
      o('#948580',-.855,.241,.137,.058)
    })
    top.rotation.x=-pi/2
    patch(g,-2.903,.051,1.25,soft([[-1.167,.029],[-.981,.281],[.563,.356],[1.143,.241],[1.051,.112],[.093,.003]],1),'#736662')
    for(let i=0;i<5;i++){
      const x=-3.083+.357*i
      disk(g,x,.171,1.237,.244,.092,'#5b793b')
      disk(g,x-.1,.259,1.19,.126,.093,'#7c923e')
    }
  })
  const g=s.use('water under the toes',g=>{
    const pts=soft([[-1.821,1.253],[-2.026,.065],[-2.104,-.978],[-2.013,-1.391],[-1.44,-1.72],[-.96,-1.859],[.247,-1.948],[2.658,-2.133],[4.709,-2.821],[5.822,-2.546],[5.52,1.059],[3.333,.817],[2.74,1.151],[1.941,1.753],[1.316,1.723],[.445,1.664]],2)
    const plane=patch(g,0,water,0,pts,'#29939e',(o,a,r,l)=>{
      for(let i=0;i<14;i++){
        const y=-2.57+.352*i,x=.79+1.887*sin(i*4.728)
        l(['#55b9ba','#359fa5','#267f94'][i%3],.139,[x-1.461,y],[x-.468,y+.12],[x+.312,y+.251],[x+1.631,y+.172])
      }
    })
    plane.rotation.x=-pi/2
  })
  for(let i=0;i<27;i++){
    const x=-1.611+.241*i
    const z=1.611+.039*i+.106*sin(i*2.33)
    const shade=['#88917f','#716761','#b2a38e','#645d54'][i%4]
    const pebble=s.use('wet stone '+i,g=>{
      const fold=folds(s.H,.673)
      fold(g,0,0,0,shade,[[.001,.132,.119],[.049,.167,.128],[.167,.103,.082],[.193,.043,.042]])
      disk(g,-.019,.187,0,.051,.043,'#ddd7bf').rotation.x=-1.416
    })
    const size=.487+.403*cos(3.9*i)+(i>=20?.852:0)
    inFrame(pebble,x,floor+.018,z,size,.013,3.178*i)
  }
  for(let i=0;i<8;i++){
    const a=(s.now*(.177+.026*(i%2))+i*.401)%1
    const g=s.use('current '+i,g=>patch(g,0,0,0,soft([[-.589,0],[.031,.146],[.38,.123],[.823,0],[.026,.048]],1),i%2?waves:'#74cacc'))
    const p=V(-.337+(i%4)*1.306-.621*a,water+.043+.003*i,1.673-3.392*a)
    inFrame(g,...p.toArray(),arc(a)*(.617+.194*sin(i*2.313)))
    g.rotation.set(-1.572,.14*sin(i),.091)
  }
  for(let i=0;i<6;i++){
    const p=s.sight(.781+.051*i,.916+.136*i/6,2.173+.105*i)
    const bush=reed(s,'reed by the bank '+i,p,.557+.337*sin(i*5.473))
    bush.rotation.z+=.186*softly+.043*sin(2.119*s.t+.56*i)
  }
  for(let i=0;i<4;i++){
    const q=s.sight(.076+.026*i,.991+.076*sin(i*4.291),2.229)
    flower(s,'by the rock '+i,q,.721+.24*sin(i*1.684),'cosmos',i%2?'#ee8b16':'#ffab3b',1,1)
  }
}
function bareLegs(s,m,sit,dip,heels,hum,hop){
  const {limbs}=m.obj.rig
  for(const l of limbs){
    const {i,s:d,leg,foot}=l
    const height=sin(s.now*6.374+i*pi)
    const swing=height*(.071*hum+.036*hop+.039*hop*sin(s.now*7.297))
    const toe=V(d*.157,.338-.112*dip+swing+.051*arc(heels[i]),.348-.063*dip+1.346*Math.min(0,swing)+.644*Math.max(0,swing))
    l.legError=leg.aim(l.support.clone().lerp(toe,sit),0)
    leg.end.rotateX(mix(l.pitch,.231+dip*.393-.128*height*hum,sit)).rotateY((.068+.089*sit)*d)
    const off=heels[i]
    const skin='#f9c798'
    const g=s.use('toes '+i,g=>{
      const fold=folds(s.H,.678)
      fold(g,0,0,0,skin,[[.017,.067,.102],[.081,.071,.094],[.154,.057,.07],[.235,.061,.053]])
      for(let j=-2;j<3;j++){
        const toe=group(g,.026*j*d,.042,.109-j*.012)
        fold(toe,0,0,0,skin,[[-.032,.016,.031],[0,.02,.047],[.02,.014,.044]])
      }
    })
    const k=m.obj.root.scale.x
    g.position.copy(local(foot))
    g.quaternion.copy(qWorld(foot))
    g.scale.setScalar(k)
    g.visible=off>.007
    if(off>0){
      const shoe=s.use('boot '+i,g=>{
        for(const child of foot.children)if(child.name==='shoe'||child.name==='outsole'){
          const part=child.clone()
          part.visible=true
          g.add(part)
        }
        disk(g,0,.252,0,.067,.068,'#311e1b').rotation.x=-pi/2
      })
      shoe.scale.setScalar(k)
      const drop=V(-1.796+d*.153,floor,2.253+.06*d)
      shoe.position.copy(g.position).lerp(drop,off)
      shoe.position.z+=.349*arc(off)
      shoe.position.y+=.237*arc(off)
      const r=new T.Quaternion().setFromEuler(new T.Euler(0,-.276-.028*d,.002))
      shoe.quaternion.copy(g.quaternion).slerp(r,off)
      shoe.rotateX(.61*arc(off))
      for(const child of foot.children)child.visible=false
      leg.joint.getObjectByName('stocking').scale.y=1-.382*off
      const cuff=s.use('trouser roll '+i,g=>folds(s.H)(g,0,0,0,'#8b5230',[[-.046,.091,.089],[.035,.092,.091]]))
      cuff.position.copy(local(leg.joint,0,-.179+.062*off,0))
      cuff.quaternion.copy(qWorld(leg.joint))
      cuff.scale.setScalar(k*off)
    }
    if(dip>0){
      const p=local(foot,0,.033,.119)
      p.y=water+.049
      const u=s.progress(3,.947,1.146+.083*i)
      splash(s,'ankle '+i,p,u,.469,waves)
      ring(s,'splash '+i,p,s.progress(3,1.855,1.264+.091*i),.748)
      const ripples=hum+hop
      if(ripples){
        const a=(s.t*6.374/(2*pi)+i*.5+.584)%1
        ring(s,'kick '+i,p,a,ripples*.488)
        splash(s,'small kick '+i,p,a,.222*ripples,waves)
      }
    }
  }
}


function stow(s,m){
  const {fetch,roll,place,lie,sit}=m.bed
  const hold=1-ease(place,.807,1)
  const reach=ease(place,.013,.704)
  m.tilt+=.32*reach*hold
  const turn=sin(roll*4*pi)
  const x=.211+.141*arc(roll)
  arm(m,-1,mix(.341,x,fetch)+.473*reach,.994-.181*fetch+.143*turn+.139*reach,.294+.09*fetch-.341*reach,hold,'hold')
  if(fetch>0)arm(m,1,x,.864-.093*turn,.32+.072*arc(roll),fetch*(1-place),'hold')
  if(lie>0){
    arm(m,-1,.478,1.143,.192,lie,'open')
    arm(m,1,.066,.876,.243,lie,'hold')
  }
}
function bankHat(s,g,m){
  const u=m.setHat
  handFan(g,{...m,fan:{lift:ease(u,0,.533),swing:0,set:0,rest:0}})
  const v=ease(u,.191,1)
  const p=V(-2.956,.143,2.082)
  const r=new T.Quaternion().setFromEuler(new T.Euler(.038,.237,-.037))
  g.position.lerp(p,v)
  g.position.y+=.231*arc(v)
  g.position.z+=1.384*arc(v)
  g.quaternion.slerp(r,v)
}



function accord(s){
  const {step,beat,t,now,progress,at}=s
  const meet=step(1,4.936,-.941)
  const closer=step(3,1.469,-.629)
  const part=step(6,2.684,-.054)
  const begin=step(3,.986,-.327)
  const grip=begin*(1-step(6,1.019,-.067))
  const shake=step(3,2.309,1.556)
  const jiggle=sin(pi*6*shake)*arc(shake)
  const laugh=beat(2,.171,.927,.513)
  const smile=beat(4,.068,.92)
  const nod=beat(5,.141,.911)
  const glow=beat(6,.081,.469)
  const soft=beat(6,.461,.868)
  const w=aloft(s,'c',.209+.101*meet+.046*closer-.061*part,.441-.029*meet,1.28,-.342,.28)
  const sun=aloft(s,'b',.856-.123*meet-.058*closer+.061*part,.431-.039*meet,1.319,-.482,-.196)
  flocks(s,false)
  w.look=1
  sun.look=-1
  w.y+=.142*arc(meet)+.186*laugh+.246*smile+.066*jiggle
  sun.y+=.238*arc(meet)+.227*laugh+.234*nod-.056*jiggle
  w.tilt+=.135*laugh+.086*jiggle-.103*smile
  sun.tilt-=.124*laugh+.071*jiggle-.124*nod
  w.nod+=.116*cos(6.649*t)*nod+.157*closer-.122*part
  sun.nod+=.103*sin(5.627*t)*smile+.12*closer-.114*part
  w.joy+=.784*laugh+.34*nod+.625*beat(7)
  sun.joy+=.833*laugh
  w.breath=.298*soft
  w.puff=.363*soft
  sun.spin=.627*meet+.513*nod+.738*part
  sun.light=glow
  radiate(s,sun,glow,t)
  dim(s,.043*part+.066*glow,'#fff0c8')
  if(soft)gust(s,w,s.sight(.694,.624,-1.441),soft,1,.857,true)
  const mid=V(.164+.117*jiggle,(w.y+sun.y)/2-.417+.324*jiggle+.052*sin(3.523*t),.279)
  const p=mid.clone().add(V(-.066,0,.035))
  const q=mid.clone().add(V(.064,.049,-.019))
  grasp(w,1,p,grip)
  grasp(sun,-1,q,grip)
  for(let i=0;i<3;i++){
    const u=s.progress(3,.582,1.166+.681*i)
    if(u>0&&u<1)halo(s,'hands '+i,mid,u,amber,7,.52)
  }
  if(grip) s.after(()=>{
    // One yellow thumb folds across the four white fingertips.
    const thumbs=sun.obj.hands[0].children[0]
    thumbs.rotation.z=-.281-.053*jiggle
    const fingers=w.obj.hands[1].children[0]
    fingers.rotation.z=-.514+.136*jiggle
  })
}

function gust(s,o,target,pressure,dir=1,speed=1,softly=false){
  if(pressure<.012)return
  const {now}=s
  s.after(()=>{
    const origin=head(o,.081*dir,-.174,.231)
    const q=typeof target==='function'?target():target
    const count=softly?3:6
    for(let i=0;i<count;i++){
      const j=i-(count-1)*.5
      const t=(now*speed*(.586+.038*i)+.369*i)%1
      const g=s.use('a breath '+i,g=>{
        const strip=bentStrip(folds(s.H,.601),g,i%3?breeze:'#a9d3ee',16,u=>.005+.019*sin(u*pi)**.759)
        return {strip}
      })
      const size=arc(t)*pressure
      const u=1.519*t-.323
      const length=(.174+.216*size)*speed
      const w=softly?.634:1
      const p=(v,r)=>{
        const f=clamp(v)
        r.lerpVectors(origin,q,f)
        r.x+=.176*dir*sin(pi*f)*sin(now*4.732+i*1.351)
        r.y+=w*(.071*sin(f*pi)*cos(now*3.145+i*2.142)+j*(.372*f)+.261*sin(2*pi*f+i*.311)*arc(f))
        r.z+=.207-.033*i
      }
      const start=Math.max(.012,u-length*.643),end=Math.min(1,u+length*.571)
      g.visible=end>start+.018
      if(g.visible){
        g.userData.parts.strip(null,null,null,null,(v,r)=>p(mix(start,end,v),r))
      }
    }
  })
}
function radiate(s,sun,u,t){
  if(u<=.004)return
  const q=V(sun.x,sun.y,sun.z-.304)
  const g=s.use('flash behind the rays',g=>{
    for(let i=0;i<16;i++){
      const ray=group(g)
      patch(ray,0,0,0,[[-.036,.086],[0,.512],[.137,.096]],i%2?'#ffcb29':'#fffaba')
    }
  })
  g.position.copy(q)
  g.children.forEach((r,i)=>{
    const a=i*pi/8+.081*t
    const k=sun.scale*(.976+.083*sin(t*4.233+i))
    r.position.set(-k*sin(a),k*cos(a),0)
    r.rotation.z=a
    r.scale.setScalar(k*(.392+.262*sin(t*3.791+i*2.856))*u)
  })
}
function grasses(s,pressure,flag=1){
  const wind=pressure*flag
  for(let i=0;i<12;i++){
    const g=s.use('meadow stalks '+i,g=>{
      const sprig=group(g)
      const daisies=i%2===0
      for(let j=-3;j<=3;j++){
        const c=['#7c9c45','#4b873b','#98b644','#46753b'][Math.abs(j)]
        const blade=patch(sprig,0,0,-.023*j,soft([[-.079,0],[-.147,.429],[.004,.759],[.019,.42],[.055,.067]],1),c)
        blade.scale.y=.866+.177*cos(i+j*4.723)
        blade.rotation.z=.301*j
      }
      if(daisies){
        const h=.839+.218*sin(i*13.183)
        trim(sprig,0,h*.49,.045,.037,h,fern)
        const top=group(sprig,0,h,.059)
        const poppy=i===0||i===10
        for(let j=0;j<(poppy?5:8);j++){
          const pet=group(top,0,0,.007*j)
          pet.rotation.z=(poppy?.4:.25)*pi*j
          disk(pet,0,.104,0,poppy?.117:.065,poppy?.112:.099,poppy?'#e04526':milk)
        }
        disk(top,0,0,.068,.066,.068,poppy?ink:amber)
      }
      return {sprig}
    })
    const left=i<6
    const a=i%6
    const p=s.sight(left?.034+.026*a:.986-.025*a,.995+.028*sin(i*4.222),2.076+.131*a)
    const k=1.121-.134*a+.093*cos(i*4.599)
    inFrame(g,...p.toArray(),k)
    const burst=.741+.187*sin(s.now*7.941-i*.628)+.087*sin(s.now*13.711-i)
    g.userData.parts.sprig.rotation.z=(left?-1:1)*.094*a+.089*sin(i*3.383+s.now*1.643)-1.094*wind*burst
  }
}
function leafStorm(s,w,t0,duration){
  if(w<.014)return
  const speed=(s.t-t0)/duration
  for(let j=0;j<23;j++){
    const u=speed-j*.0377
    if(u<=0||u>=1)continue
    const c=['#719e34','#d96e1d','#ebb62e','#509340','#bc5130'][j%5]
    const g=s.use('autumn swirl '+j,g=>patch(g,0,0,0,soft([[.021,-.031],[-.132,.057],[-.166,.197],[-.074,.294],[-.029,.409],[.093,.287],[.132,.141],[.082,.042]],1),c,
      (o,a,r,l)=>l(shade(c),.017,[0,-.029],[-.012,.117],[.016,.296])))
    const x=.082+1.012*u+.036*sin(j*4.129+u*11.391)
    const y=.254+.112*sin(j*2.867)+.273*arc(u)+.178*sin(j*5.442+u*8.141)+.085*u
    const z=-1.644+(j%5)*.317+(j%7===0?2.914:0)
    const p=s.sight(x,y,z)
    const a=1.037+.336*sin(j*2.147)
    inFrame(g,...p.toArray(),a*Math.min(1,arc(u)*3)*w,7.211*u+1.393*j,4.186*u+j)
    g.rotation.x=.813*cos(13.091*u+j)
  }
}


const local=(a,x=0,y=0,z=0)=>a.localToWorld(V(x,y,z))
const qWorld=a=>a.getWorldQuaternion(new T.Quaternion())
function feltHat(fold,g){
  const felt='#894422',edge='#642e1c'
  // The brim is creased up at the sides. The ribbon is a complete loop.
  const brim=disk(g,0,.008,0,.603,.461,felt)
  brim.rotation.x=-pi/2
  const a=brim.geometry.attributes.position
  for(let i=0;i<a.count;i++)a.setZ(i,a.getZ(i)+.087*a.getX(i)**2-.031)
  a.needsUpdate=true
  brim.geometry.computeVertexNormals()
  fold(g,0,.015,0,felt,[[-.041,.48,.382],[.14,.445,.334],[.243,.398,.284],[.322,.367,.256],[.34,.221,.167]])
  fold(g,0,.022,0,amber,[[-.026,.498,.398],[.114,.471,.376]])
  const loop=group(g,.229,.066,.336)
  loop.rotation.y=.42
  trim(loop,0,0,0,.091,.139,'#d79022',-.137)
  trim(loop,-.01,0,.015,.069,.126,amber,-.137)
  disk(g,0,.341,0,.22,.119,'#753d21').rotation.x=-1.582
}
function sleevePair(fold,g,d){
  const a=group(g),b=group(a,0,-.268,0)
  fold(a,0,0,0,russet,[[-.318,.077,.068],[-.223,.122,.117],[-.147,.148,.137],[-.021,.149,.146],[.049,.111,.099],[.093,.063,.062]])
  patch(a,0,0,.114,soft([[-.103,-.238],[-.131,-.073],[.011,.063],[.109,-.021],[.123,-.174],[.073,-.281],[-.086,-.291]],1),russet,(o,p,r,l)=>{
    l('#9d2d22',.009,[-.066,-.086],[-.067,-.174],[-.019,-.216])
    l('#ce4833',.017,[-.08,-.033],[-.002,-.064],[.091,-.041])
  })
  fold(b,0,0,0,russet,[[-.231,.097,.083],[-.052,.104,.093],[.03,.089,.082]])
  fold(b,0,0,0,maroon,[[-.236,.116,.101],[-.22,.113,.097],[-.149,.114,.097]])
  disk(b,d*.043,-.188,.095,.017,.017,amber)
  return {a,b}
}
function makeOvercoat(fold,g){
  const lining=group(g,0,0,-.183)
  patch(lining,0,0,0,soft([[-.237,.067],[0,.109],[.241,.069],[.359,-.673],[.011,-.737],[-.362,-.679]],1),maroon)
  const rows=sides.map(d=>{
    const sleeve=sleevePair(fold,g,d)
    const pleat=group(g,d*.214,.02,-.005)
    patch(pleat,0,0,0,soft([[-.08,0],[.058,.006],[.117,-.709],[-.139,-.709]],1),russet)
    pleat.rotation.y=-1.431*d
    pleat.scale.x=2.145
    const wing=group(g,.103*d,.034,.177)
    const front=group(wing)
    front.scale.x=d
    patch(front,0,0,0,soft([[-.067,.051],[.151,.01],[.168,-.281],[.251,-.764],[.001,-.747],[-.036,-.279]],1),russet,(o,a,r,l)=>{
      l('#8c271a',.014,[.016,-.709],[.209,-.726])
      l('#a32d1f',.011,[.155,-.391],[.112,-.452],[.046,-.463])
      l('#d6492b',.024,[.051,-.482],[.135,-.468],[.174,-.414])
    })
    patch(front,0,0,.032,soft([[-.07,.071],[.088,.011],[.141,-.144],[.049,-.117],[-.043,-.081]],1),maroon)
    patch(front,0,0,.065,[[-.043,-.081],[.011,-.116],[.116,-.167],[-.026,-.292]],'#cf4430')
    const buttons=[0,1].map(j=>{
      const slot=group(front,.069,-.319-.117*j,.048)
      disk(slot,0,0,0,.038,.038,'#823718')
      const button=disk(slot,0,0,.017,.034,.036,'#f2b741',o=>{
        for(const i of sides)o('#ab6c2e',i*.009,0,.005,.006)
        o('#ffdd6e',0,.019,.019,.007)
      })
      return {slot,button}
    })
    return {wing,pleat,sleeve,buttons,d}
  })
  return {rows,lining}
}
// The sleeves are registered to the upper-arm and lower-arm pins.
// Off the shoulders, those same two sleeves have an empty, softer bend.
function overcoat(s,m){
  const {body,limbs}=m.obj.rig,fold=folds(s.H,.776)
  const open=1-(m.closed||0),fastened=m.fastened||0,whip=m.whip||0
  const g=s.use('the four button coat',g=>makeOvercoat(fold,g))
  const {rows,lining}=g.userData.parts
  const free=m.loose||0
  const k=m.obj.root.scale.x
  g.position.copy(local(body,0,1.113,0))
  g.quaternion.copy(qWorld(body))
  g.scale.setScalar(k)
  if(free)carryCoat(s,g,m)
  const flap=whip*(.796+.203*sin(s.now*14.31))
  lining.rotation.z=.582*flap
  lining.scale.x=1+.314*whip
  const roll=m.rolly||0
  const tuck=(m.tuckIn||0)
  g.scale.x*=1-.371*tuck
  g.scale.y*=1-.179*tuck-.771*roll
  g.scale.z*=1-.311*tuck
  for(const [i,{wing,pleat,sleeve:{a,b},buttons,d}] of rows.entries()){
    const {arm}=limbs[i]
    a.position.copy(arm.base.position).y-=1.113
    a.quaternion.copy(arm.base.quaternion)
    b.quaternion.copy(arm.joint.quaternion)
    if(free){
      const wag=sin(s.now*8.317+1.112*d)*.123*(1-tuck)
      const top=new T.Quaternion().setFromEuler(new T.Euler(.064-.53*tuck,0,d*(1.294-1.179*tuck+wag)))
      const low=new T.Quaternion().setFromEuler(new T.Euler(-.167+.519*tuck,.134*d,d*(-.371+.653*tuck-wag)))
      a.quaternion.slerp(top,free)
      b.quaternion.slerp(low,free)
    }
    const tail=.633*flap+.119*whip*sin(s.now*12.141+d)
    pleat.rotation.z=.044*d+tail
    pleat.rotation.y=-1.483*d
    wing.position.x=d*(.014+.088*open)
    wing.rotation.z=d*(-.031+.223*open)+tail*(d>0?1.34:.514)
    wing.rotation.y=d*(.258+.059*open)-flap*.315
    wing.position.z=.208+flap*.092+.014*d
    wing.scale.x=1.138-.138*open
    for(const [j,{button,slot}] of buttons.entries()){
      const ix=2*j+i
      const buttoned=ease(fastened,ix,ix+1)
      slot.scale.setScalar(.891+.491*arc(buttoned))
      button.visible=buttoned>.511||open>.206
    }
  }
  if(m.pick>0&&m.pick<1){
    const seam=local(rows[1].sleeve.a)
    g.position.addScaledVector(wrist(m,-1).sub(seam),1-ease(m.pick,.281,1))
  }
}
function traveller(s,m){
  if(m.scale<.006||m.absent)return
  if(m.placeHand){
    const {p,w}=m.placeHand
    const {body,limbs}=m.obj.rig
    const l=limbs[1]
    const point=body.worldToLocal(p.clone())
    l.armError=l.arm.aim(l.target.clone().lerp(point,w),1)
    l.gesture.show('hold',0,1.426)
  }
  if(m.fetch){
    const {body,limbs}=m.obj.rig
    const l=limbs[0]
    const seam=body.worldToLocal(V(-.005,.354,1.437))
    l.armError=l.arm.aim(l.target.clone().lerp(seam,m.fetch),-1)
    l.gesture.show('hold',0,-1.244)
  }
  overcoat(s,m)
  const g=s.use('the mustard ribbon',g=>feltHat(folds(s.H,.987),g))
  const p=head(m,0,.293,.008)
  inFrame(g,...p.toArray(),m.obj.root.scale.x)
  g.quaternion.copy(qWorld(m.obj.head))
  g.rotateZ(-.051-.119*(m.brim||0))
  if(m.hatAway||m.fan||m.setHat)hatMotion(s,g,m)
  if(m.sweat>0)sweatDrops(s,m)
}
const hatEdge=V(.471,-.006,.288)
const pegRot=new T.Quaternion().setFromAxisAngle(V(0,1,0),-2.048)
function handFan(g,m){
  const {lift,swing,set,rest}=m.fan
  if(rest>0&&set>=1){
    g.position.copy(m.post)
    g.quaternion.copy(pegRot)
    return
  }
  if(!lift)return
  const l=m.obj.rig.limbs[1]
  const p=wrist(m,1)
  if(lift<.793){
    const curl=1-ease(lift,.076,.791)
    l.gesture.show('open',0,2.76*curl+1.673*(1-curl))
    p.lerp(local(l.gesture.wrist,0,-.117,.013),curl)
  }
  const rot=new T.Quaternion().setFromEuler(new T.Euler(.208+.286*swing,-.587+.941*swing,-2.542-.367*swing))
  g.quaternion.slerp(rot,lift)
  if(set){
    const tilt=new T.Quaternion().setFromEuler(new T.Euler((.208+.286*swing)*(1-set),mix(-.587+.941*swing,-2.048,set),(-2.542-.367*swing)*(1-set)))
    g.quaternion.copy(tilt)
  }
  const centre=p.sub(hatEdge.clone().applyQuaternion(g.quaternion).multiplyScalar(g.scale.x))
  g.position.lerp(centre,ease(lift,0,.128))
}
function drape(s,m,g){
  const p=wrist(m,-1)
  const q=local(m.obj.rig.body,-.371,1.151,.006)
  g.position.copy(p).lerp(q,.846)
  g.rotation.set(.191,m.yaw+.357,-.05+.096*sin(s.now*3.684))
}
function carryCoat(s,g,m){
  if(s.page!==5){
    drape(s,m,g)
    if(s.page===7)pillow(s,m,g)
    return
  }
  const u=m.toss
  const p=V(-.292,.297,1.519)
  const q=new T.Quaternion().setFromEuler(new T.Euler(-1.434,-.086,.374))
  g.scale.z*=1-.51*ease(u,.821,1)*(1-(m.pick||0))
  if(u<1){
    const v=ease(u,.015,.276)
    const way=V(mix(1.26,p.x,u),mix(1.566,p.y,u)+1.718*arc(u),mix(.312,p.z,u))
    way.x-=.903*arc(u)
    g.position.lerp(way,v)
    const r=new T.Quaternion().setFromEuler(new T.Euler(.071,-.208,-1.218+u*1.547))
    g.quaternion.slerp(r,v).slerp(q,ease(u,.714,1))
  }else{
    const lift=m.pick||0
    drape(s,m,g)
    g.quaternion.slerp(q,1-lift)
    g.position.lerp(p,1-lift)
  }
}
function pillow(s,m,g){
  const {fetch,roll,place,lie}=m.bed
  const lap=between(m)
  const q=V(-2.799,.834,.623)
  g.position.lerp(lap,fetch).lerp(q,place)
  g.position.y+=.194*arc(place)
  const r=new T.Quaternion().setFromEuler(new T.Euler(roll*4*pi+.301,.627,.041))
  const v=new T.Quaternion().setFromEuler(new T.Euler(-1.478,1.359,-.019))
  g.quaternion.slerp(r,fetch).slerp(v,place)
  if(roll>0)rollSleeves(s,g,m)
}


function rollSleeves(s,g,m){
  const {roll,place}=m.bed
  const fold=folds(s.H,.973)
  const bolt=s.use('rolled red coat',g=>{
    const roll=group(g)
    roll.rotation.x=pi*.5
    fold(roll,0,0,0,russet,[[-.472,.123],[-.411,.158],[-.213,.171],[.298,.157],[.453,.17],[.489,.131]])
    for(const d of sides){
      fold(roll,0,.374*d,0,maroon,[[-.03,.175],[.039,.176]])
      const p=group(g,0,0,d*.492)
      disk(p,0,0,0,.143,.141,maroon)
      const edge=k=>Array.from({length:48},(_,i)=>{
        const t=i/47
        return [(k+.111*t)*cos(t*3.61*pi),(k+.111*t)*sin(t*3.61*pi)]
      })
      patch(p,0,0,.022,[...edge(.027),...edge(.004).reverse()],'#df5a34')
    }
    disk(g,.117,0,.517,.039,.039,amber)
  })
  bolt.position.copy(g.position)
  const cast=ease(place,.017,.773)
  const released=ease(place,.671,.982)
  if(place>0){
    const end=wrist(m,-1).add(V(-.155*cast,.012,-.103))
    const middle=between(m)
    middle.lerp(end,ease(place,0,.453))
    middle.y=Math.max(.834,middle.y)
    bolt.position.copy(middle.lerp(g.position,released))
  }
  bolt.rotation.set(0,mix(2.061,.063,cast),roll*4*pi+.817*released)
  const wrap=ease(roll,.446,1)
  bolt.scale.setScalar(wrap)
  bolt.scale.z*=.857+.178*cast
  g.scale.multiplyScalar(1-.981*wrap)
}
function hatMotion(s,g,m){
  if(m.setHat)return bankHat(s,g,m)
  if(m.fan)handFan(g,m)
  if(m.hatAway){
    const u=m.hatAway
    const out=s.page===3
    if(u>=1){g.visible=false;return}
    if(out){
      const q=s.sight(1.165,.097,-.461)
      g.position.lerp(q,u*(.769+.231*u))
      g.position.y+=1.156*arc(u)
      g.rotateZ(-6.911*u)
      g.rotateY(1.393*u)
      g.rotateX(.517*arc(u))
    }else{
      const q=s.sight(.773,-.127,-.432)
      g.position.lerp(q,u)
      g.position.x+=1.394*sin(2.854*pi*u)*arc(u)
      g.position.y+=.21*arc(u)*sin(4*pi*u)
      g.rotateZ(.634*sin(3.86*pi*u)*arc(u)-.533*u)
      g.rotateY(-.926*u)
    }
  }
}

function sweatDrops(s,m){
  for(const d of sides){
    const v=(s.now*.871+d*.217)%1
    const h=m.obj.head
    const p=local(h,.35*d,.132-.288*v,.216)
    const g=s.use('perspiration '+d,g=>patch(g,0,0,0,soft([[-.017,.119],[-.066,-.031],[-.011,-.103],[.082,-.067],[.071,.01]],1),'#519fd5',o=>o(milk,.015,-.042,.013,.023)))
    inFrame(g,...p.toArray(),arc(v)*m.sweat*1.021,.346*d,m.yaw*.45)
  }
}



