// Two rod-theatre scenes only. The sheet study shares the same hand pins,
// sight lines, music and read clock with the ordinary wooden handles.
import {T,V,pi,sin,mix,ease,sides,patch,petal,board,disk,trim,soft,ivory,gold,inks} from '../../paper.js?v=tales29'
import {arm,both,go,arc,clamp,grasp,wave,inFrame} from '../../stage.js?v=tales29'
import {lookUp,sprinkle} from '../../plays/playthings.js?v=tales29'
import {cloud,holdTogether,stars,halo} from '../../plays/craft.js?v=tales29'

export function stage(original){
  return Object.assign(s=>s.page===9?sky(s):s.page===10?field(s):original(s),original)
}
export function frame(camera,cast){
  const view=cast.find(o=>o.rope?.view)?.rope.view
  if(!view)return
  const [zoom,aim]=view
  const c=aim.project(camera),w=16/zoom,h=9/zoom
  const left=T.MathUtils.clamp(8*(1+c.x)-w/2,0,16-w),top=T.MathUtils.clamp(4.5*(1-c.y)-h/2,0,9-h)
  camera.setViewOffset(16,9,left,top,w,h)
}

function braid(s,key,x,y,z,length,old=false,tilt=0){
  const g=s.use('twist '+key,g=>{
    const w=old?.079:.093
    board(g,0,0,0,2*w,length,old?'#a26536':'#f5af26',(o,a,r,l)=>{
      for(let j=0;j<length/.14;j++){
        const y=j*.14
        l(old?'#613519':'#a35c16',.034,[-w,y],[w,y+.126])
        l(old?'#f2b46b':'#ffed95',.04,[-w,y+.055],[w,y+.177])
      }
    })
    if(old)for(let j=-1;j<=1;j++)trim(g,j*.052,-.032,.02,.035,.153,'#956639',j*.34)
    else{
      disk(g,0,.076,.024,.149,.132,gold)
      trim(g,0,.086,.05,.254,.056,'#fff09d',-.23)
    }
  })
  return inFrame(g,x,y,z,1,tilt)
}
// The strand advances in .14-unit turns. Lift a hand by two turns,
// bring the chest up, then advance the lower hand. The fixed hand is
// evaluated in the moving rope's coordinates, never in the actor's.
function haul(u){
  const n=Math.floor(u),f=u-n
  const high=ease(f,.035,.362),low=ease(f,.542,.913)
  return {height:.28*(n+ease(f,.274,.736)),phase:u*2*pi,
    high:.28*(n+high),low:.28*(n+low),free:[arc(low),arc(high)]}
}
function grip(o,x,y,z,step,high,low){
  const {side,pins}=o.rope
  for(const [i,d] of sides.entries()){
    const upper=d===side
    const weight=upper?high:low
    if(weight<=0)continue
    const away=step.free[+upper]
    const point=V(x-side*(.031+away*.117),y+(upper?step.high:step.low)+o.size*(upper?.166:-.165),z)
    pins[i]={point,weight,away}
    grasp(o,d,point,weight)
  }
}

function sky(s){
  const {actor,beat,over,t,fit}=s
  const down=over(4,.402,.91),up=fit(6,7),jump=over(8,.245,.683)
  const lift=over(5,.243,.751),release=over(8,.134,.352)
  const ropeLift=.23*over(5,.776,.991)+.359*up
  const x=.059*sin((t-s.at(4))*2.39)*down
  const bottom=6.5-6.27*down+ropeLift+5.14*over(8,.418,.964)
  braid(s,'strong',x,bottom,.165,7)
  const approach=over(2,-.211,.832)
  const tiger=actor('e',-2.892,-.58,.719,-2.18+2.029*approach-2.31*over(4,.19,.79))
  tiger.scale=.803
  tiger.absent=tiger.y<-2.039
  tiger.rope={pins:[],ask:0,offer:.68*approach,behind:true}
  lookUp(tiger,1)
  both(tiger,.357,1.35,.52,approach,'open')
  const perch=s.use('high branch',g=>{
    patch(g,0,0,0,soft([[-1.81,-.296],[-1.043,-.027],[.249,.032],[1.52,.161],[1.371,-.039],[.634,-.184],[-.115,-.246],[-1.63,-.697]]),'#3f2b52')
    for(let j=0;j<4;j++)patch(g,-1.961+j*.924,-.442+.081*j,-.022,petal(12,0,0,.842,.363,.067),j%2?'#695377':'#57466b')
  })
  inFrame(perch,-.162,.263-1.51*over(6,.024,.877),.057,1.09)
  const kids=[actor('a',-.586,.408,.3,.263),actor('b',.603,.408,-.3,.263)]
  holdTogether(s,...kids,beat(1))
  const apart=over(3,.88,1.34),ask=over(2,.483,.849)*(1-over(4,.025,.414))
  const focus=over(4,.152,.811)
  for(const [i,o] of kids.entries()){
    const d=i?1:-1,start=i?.531:.012
    const upper=over(5,start,start+.149)*(1-over(8,.202,.36))
    const lower=over(5,start+.092,start+.231)*(1-over(8,.11,.259))
    const hold=(upper+lower)*.5
    const first=i?0:3*clamp((t-s.span(5,.252))/(s.span(5,.76)-s.span(5,.252)))
    const u=clamp((t-s.at(6)-i*.225)/(s.until(7)-s.at(6)-.225))
    const step=haul(first+3*u)
    const cycle=step.phase
    const pull=step.height+ropeLift
    o.scale=1.088-.059*hold
    o.x=mix(o.x,d*(i?.695:.676),apart)+x*hold
    o.x=mix(o.x,d*1.778,jump)
    o.y=mix(.263+pull+.011*sin(cycle)*hold,2.151,jump)+.379*arc(jump)
    o.yaw=-d*(.28+.54*hold)
    o.tilt+=d*(.124*hold+.162*sin(pi*jump))
    o.sad=beat(1)+beat(2);o.shut=ask
    o.joy=beat(7)+beat(8)
    both(o,.068,1.121,.393,ask,'hold')
    lookUp(o,beat(3)+beat(4))
    o.climb=cycle+.46;o.tuck=hold
    o.rope={pins:[],ask,hold,cycle,offer:over(8,.715,.84),side:-d,jump,view:[1.34+.094*focus-.114*up,
      V(-.587*(1-focus),1.45+.025*focus+.351*lift+1.193*up-.226*jump,.2)]}
    grip(o,x,1.002+ropeLift,.165,step,upper,lower)
    wave(o,d,over(8,.651+i*.051,.96))
    const bank=s.use('cloud bank '+i,g=>cloud(g,i?'#ecd9fe':ivory))
    inFrame(bank,d*1.786,1.267,-.146,.998*over(8,.016,.221))
  }
  for(let j=0;j<6;j++){
    const u=clamp((s.t-s.at(7)+1.609-.823*j)/2.422)
    if(u<=0||u>=1)continue
    const puff=s.use('cloud '+j,g=>cloud(g,j%2?'#d1b7ed':ivory))
    const dir=j%2?1:-1
    inFrame(puff,dir*(1.399+1.802*u),4.866-5.916*u,1.14+.054*j,.984*arc(u))
  }
}

function field(s){
  const {actor,beat,over,t}=s
  const ask=over(2,.045,.17)*(1-over(2,.417,.529))
  const down=over(2,.51,.969),reach=over(3,.552,.854),up=over(4,.078,.94)
  // The recording creaks for .64 s before the sharp tear. Its onset and
  // the landing use the two line-relative cues from journey/cues.js.
  const crack=s.span(5,.353)+.64,thump=s.span(6,.472)
  const snap=ease(t,crack,crack+.26)
  const fall=clamp((t-crack)/(thump-crack)),drop=.272*ease(fall,0,.183)+.728*fall**3
  const impact=ease(t,thump-.097,thump+.132),bounce=arc(ease(t,thump,thump+.491))
  const first=over(3,.501,.712)*(1-ease(t,crack+.175,crack+.754))
  const second=over(3,.643,.863)*(1-ease(t,crack+.034,crack+.631))
  const gripTime=(first+second)*.5
  const step=haul(3*clamp((t-s.span(4,.073))/(s.span(4,.946)-s.span(4,.073))))
  const height=(1.138*up+step.height)*(1-drop),cycle=step.phase
  const shake=.069*sin((t-crack)*19)*over(5,.009,.156)*(1-snap)
  const x=.052+shake,z=-1.101
  const end=.039+6.5*(1-down)+1.138*up
  const seam=end+2.569
  braid(s,'old top',x,seam+3.513*ease(t,crack,crack+.684),z,7,true)
  const loose=ease(t,crack+.724,thump-.496)
  const broken=braid(s,'old end',x+loose*.6,end-1.13*loose,z,2.575,true,-1.568*loose)
  broken.rotation.x=-.111*loose
  const w=actor('e',-1.079+.671*reach+shake+.231*drop,.561,.344)
  w.y+=height+.14*bounce
  w.yaw+=.47*gripTime
  w.climb=t<s.span(8,.2)?cycle+.28:0;w.tuck=gripTime
  w.seat=impact*(1-over(8,.124,.376))
  w.haunch=.93*w.seat
  w.down=.131*bounce
  w.roll=shake+.18*snap*(1-impact)-.47*arc(fall)
  w.surprise=snap*(1-impact);w.shut=impact*(1-over(7,.092,.259))
  w.cry=beat(7);w.sad=w.seat
  w.bump=over(7,.234,.613)
  both(w,.064,1.289,.438,ask)
  lookUp(w,beat(1)+beat(2))
  const fly=ease(t,crack+.496,crack+1.182)*(1-ease(t,thump-.35,thump+.309))
  both(w,.761,1.382,.251,fly,'open')
  w.joy=(beat(3)+beat(4))*(1-snap)
  const run=over(8,.219,1.067)
  w.rope={pins:[],hold:gripTime,ask,cycle,side:1,fly,fall,run,
    rub:over(7,.329,.451)*(1-over(7,.891,1.01)),
    view:[1.482-.101*height-.408*run,V(-.21+.72*run,1.474+.861*height,.31)]}
  grip(w,x,.859+1.138*up,z,step,first,second)
  arm(w,-1,.427,1.416,.361,beat(7,.356,.993))
  stars(s,'bump',V(w.x,3.042,.561),over(7,-.239,1.14),4,ivory,.676)
  halo(s,'snap',V(.052,seam,z+.023),clamp((t-crack)/.824),ivory,9,.635)
  sprinkle(s,'chaff',w.x,.16,1.314,clamp((t-thump+.057)/1.345),inks.oat,32,1.292,2.142)
  go(w,6.639,-.032,run,1.372)
}
