import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales26'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales26'
import {folds} from '../tide.js?v=tales26'
import {foreground} from '../stage.js?v=tales26'


const milk='#fff2d4',spruce='#235132',ruby='#c62c24',blue='#366eba',amber='#ffad14'
const sockDyes=[ruby,spruce,blue,amber],toys=[blue,'#ee8ca6','#90b648','#ffb914']
const team='defghijk',calls=[.696,1.996,3.355,3.977,.671,1.841,3.18,3.717]
const pages=[null,hush,dream,thump,shutters,arrive,rollCall,rooftop,drop,portrait,deliver,rise,farewell]
export default function play(s){pages[s.page](s)}
play.airborne=p=>[5,6,7,12].includes(p)
play.width=p=>[0,8.67,8.82,8.93,8.93,10.19,10.19,10.19,10.89,7.77,7.77,10.89,10.13][p]
// Sync to the two recorded lines. There is a pause after Dancer and
// another after Cupid, before the two short names at the end of each call.
play.score=D=>{
  const times=calls.map((v,i)=>D.timeline.byId['R06:'+(i<4?3:4)].t0+v)
  for(const key of ['deer_names','deer_prance']){
    const hits=D.plan.filter(v=>v.key.endsWith('/el_nb_'+key+'.mp3'))
    for(const [i,hit] of hits.entries())hit.t=times[i]??hit.t
  }
}
function present(g,i,w=.318){
  const c=toys[i%4],r=i%2?ivory:ruby
  block(g,0,-w*.453,0,w,w*.876,w*.679,c)
  block(g,0,w*.268,0,w*1.081,w*.188,w*.714,c)
  trim(g,0,0,w*.378,.166*w,w*.892,r)
  trim(g,0,.091*w,w*.38,w,.121*w,r)
  ribbon(g,r,w*1.528).position.set(0,.46*w,0)
}
function sock(g,i){
  const dye=sockDyes[i]
  disk(g,0,-.066,0,.077,.081,dye)
  disk(g,0,-.066,.013,.044,.046,'#552726')
  patch(g,0,-.286,0,soft([[-.182,.141],[.191,.138],[.166,-.251],[.173,-.547],[.074,-.664],[-.354,-.669],[-.45,-.548],[-.421,-.431],[-.179,-.341]],2),dye,(o,a,r,l)=>{
    l(shade(dye,.622),.034,[.118,-.301],[.033,-.342],[.003,-.487],[.045,-.596])
    for(let j=0;j<7;j++)l('#ffffdf77',.014,[-.338+j*.065,-.511],[-.329+j*.065,-.539])
  })
  const cuff=group(g,0,-.189,.137)
  trim(cuff,0,0,0,.459,.136,milk)
  for(let j=-2;j<=2;j++)disk(cuff,j*.089,-.051,.008,.068,.066,milk)
  const slot=group(g,0,-.175,.062)
  return {slot}
}
function candle(s,key,p,k){
  const q=s.use('candle '+key,g=>{
    disk(g,0,.035,0,.198,.047,gold)
    trim(g,0,.082,.009,.168,.111,amber)
    trim(g,0,.249,0,.093,.266,milk)
    trim(g,0,.367,.001,.024,.082,wood)
  })
  inFrame(q,...p.toArray(),k)
  flame(s,key,p.clone().add(V(0,.387*k,0)),k*.523)
}
function holly(s,key,p,k=1){
  const m=s.use(key,g=>{
    for(let j=0;j<7;j++){
      const d=j%2?1:-1
      patch(g,0,0,.011*j,[[0,0],[-.126,.141],[-.136,.312],[-.199,.417],[-.105,.456],[0,.676],[.081,.455],[.182,.408],[.131,.336],[.146,.133]],j%2?spruce:'#4f743b',(o,a,r,l)=>l('#94a359',.013,[0,.023],[0,.386])).rotation.z=d*(.33+.246*j)
    }
    for(let j=0;j<3;j++)disk(g,j*.137-.137,.061*sin(j*2.41),.11,.096,.103,ruby,o=>o('#fc9b79',-.033,.038,.026))
  })
  inFrame(m,...p.toArray(),k,.017*sin(s.t*4.347))
}
function pane(s,key,x1,y1,x2,y2,z,wind=.137){
  const {t}=s
  const m=s.use('fall '+key,g=>{
    const a=[]
    for(let i=0;i<21;i++)a.push(disk(g,0,0,0,.012+.016*(i%3)*.5,.024,ivory))
    return {a}
  })
  for(const [i,a] of m.userData.parts.a.entries()){
    const w=(t*.234+.3149*i+.393)%1
    const u=.12+.758*((i*.3744+.041)%1)+wind*.51*sin(t*2.394+i)
    a.position.copy(s.sight(mix(x1,x2,u),mix(y1,y2,w),z))
    a.scale.setScalar(.991*arc(w))
  }
}
function living(s,tall=false,load=()=>0,move=()=>0){
  const {sight,t}=s,z=tall?-.036:-.706
  const at=tall?.545:.283
  const pockets=[]
  for(let i=0;i<4;i++){
    const x=tall?.591+.064*i:.643+.076*i
    const p=sight(x,at,z)
    const m=s.use('stocking '+i,g=>sock(g,i))
    const w=load(i),f=move(i)
    const k=tall?.526:.757
    inFrame(m,...p.toArray(),k,.069+.167*f+sin(t*1.728+i)*.028)
    m.scale.x*=1+.134*w+.223*Math.abs(f)
    const slot=m.userData.parts.slot.getWorldPosition(V())
    if(w>0){
      const box=s.use('wrapped '+i,g=>present(g,i))
      inFrame(box,slot.x,slot.y-.038+.133*k*w,slot.z,.875*k*w,.099*sin(i*3.574))
    }
    pockets.push(slot)
  }
  const mantle=sight(tall?.687:.764,tall?.497:.251,tall?-.241:-.816)
  const ledge=s.use('shelf '+tall,g=>block(g,0,-.081,0,tall?3.0:3.288,.137,.327,'#6e3823'))
  inFrame(ledge,...mantle.toArray())
  for(const d of sides){
    candle(s,'mantle '+d,V(mantle.x+1.419*d,mantle.y+.066,mantle.z),tall?.683:.997)
    if(!tall)holly(s,'spruce '+d,V(mantle.x+1.091*d,mantle.y+.023,mantle.z+.187),.474)
  }
  const p=sight(tall?.691:.76,tall?.731:.644,-.929)
  for(let i=-1;i<=1;i++){
    const q=p.clone().add(V(i*.221,0,0))
    flame(s,'hearth '+i,q,(.511+.122*cos(t*4.938+i))*(tall?.498:1),.393*i)
  }
  const clock=sight(tall?.453:.478,tall?.463:.164,-.907)
  const ticking=s.use('seconds',g=>trim(g,0,.124,.093,.018,.327,'#b64423'))
  inFrame(ticking,...clock.toArray(),tall?.766:1,-.10472*Math.floor(3+t))
  if(tall)pane(s,'living top',.201,.435,.306,.611,-1.026)
  else pane(s,'living',.157,.185,.309,.452,-1.026)
  return pockets
}
function hush(s){
  const {t,sight,beat,over}=s
  const night=s.page===1
  const p=sight(.533,.743,.017)
  const n=s.actor('n',p.x-.173,.081,-.923)
  n.scale=1.341
  n.sleep=1
  const breath=.487+.423*sin(t*2.719)
  n.lean=.47+.149*breath
  n.down=.109-.049*breath
  n.nod=.353
  n.tilt=-.369
  if(night){
    const tick=beat(2,.43,.937)
    n.listen=.39*tick*arc((t*2.212)%1)
    const u=over(2,.414,1.099)
    if(u>0&&u<1){
      const g=s.use('little bubble',g=>{
        disk(g,0,0,0,.123,.123,'#b7e2e7')
        disk(g,-.036,.038,.017,.039,.023,ivory)
      })
      s.after(()=>{
        const nose=head(n,0,-.098,.637)
        inFrame(g,nose.x-.047,nose.y+.019,nose.z+.086,arc(u))
      })
    }
  }
  living(s,false,i=>night?0:1,i=>night?sin(pi*2*over(3,i*.224,i*.224+.326)):0)
  const glow=night?over(5,-.077,.613):1
  if(glow)pane(s,'snowballs',.158,.186,.307,.456,-.872)
  dim(s,night?.104:.044+.179*over(5))
}
function quilt(s,key,p,w,h,c,d=1){
  const a=s.use('comforter '+key,g=>{
    patch(g,0,0,0,soft([[0,0],[0,.563],[.066,.857],[.238,.874],[.666,1.061],[.931,.761],[1.014,.401],[.991,.015],[.408,-.076]],2),c,(o,a,r,l)=>{
      for(let j=0;j<8;j++){
        const k=.141*j
        l('#fff4e052',.006,[k,0],[k-.286,1])
        l('#fff4e052',.006,[k,0],[k+.286,1])
      }
      l('#ffcb66',.027,[.825,.831],[.927,.683],[.973,.422],[.974,.147])
    },0,322)
  })
  a.scale.set(d*w,h,.971)
  a.position.copy(p)
  return a
}
function tuck(s,ch,u,v,dir,z,k){
  const p=s.sight(u,v,z)
  const o=s.actor(ch,p.x+dir*1.551*k,p.z,.041*dir,p.y-.381*k)
  o.scale=k/o.size
  o.roll=dir*1.314
  o.rotationOrder='ZXY'
  o.sleep=1
  both(o,.193,1.051,.358)
  o.nod+=.054*sin(s.t*2.843+o.phase)
  return o
}
function dreaming(s,i,p,k){
  const g=s.use('dream '+i,g=>{
    const sky=group(g),wheel=group(g)
    for(let j=0;j<8;j++)disk(sky,cos(j*pi/4)*.659,sin(j*pi/4)*.251,-.037,.451,.339,'#fff1d4')
    disk(sky,0,0,-.053,1.021,.534,'#fff1d4')
    for(let j=0;j<3;j++)disk(sky,.295*(j+1)*(i?-1:1),-.45-.194*j,0,.112-j*.026,.119-j*.027,ivory)
    for(let j=0;j<4;j++){
      const a=j*pi/2,h=group(wheel,.659*cos(a),.291*sin(a),.077),c=['#b77bc4','#81be9a','#f7b648','#e788a1'][j]
      for(const d of sides)patch(h,0,0,0,[[.062*d,.031],[.299*d,.14],[.302*d,-.116],[.068*d,-.037]],c)
      disk(h,0,0,.016,.146,.149,c,o=>o('#ffffdf7a',-.036,.041,.056,.041))
    }
    return {wheel}
  })
  inFrame(g,...p.toArray(),k)
  g.userData.parts.wheel.children.forEach((m,j)=>{
    const a=j*pi/2+(s.t-s.at(2))*2.861*(i?1:-1)
    m.position.set(.647*cos(a),.304*sin(a),.071)
    m.rotation.z=.537*sin(a*2.427)
  })
}
function dream(s){
  const {over,t,sight}=s
  pane(s,'bedroom',.416,.089,.589,.356,-1.687)
  for(const [i,dir] of sides.entries()){
    const o=tuck(s,i?'m':'b',i?.628:.306,i?.489:.507,dir,-.624,.893)
    const k=over(2,-.121+i*.266,.167+i*.273)
    o.joy=.531*k
    quilt(s,'child '+i,sight(i?.821:.073,.677,-.098),1.964,.802+.033*sin(t*2.753+i),i?'#88af3a':'#ee899a',-dir)
    dreaming(s,i,sight(i?.739:.217,.239,-.03),.998*k)
  }
  const toy=s.use('toy lamb',g=>{
    for(let i=0;i<6;i++)disk(g,.177*sin(pi*i/3),.108*cos(pi*i/3),0,.167,.153,ivory)
    for(const d of sides)trim(g,d*.136,-.189,0,.063,.182,wood,.313*d)
    disk(g,-.253,.041,.044,.142,.113,milk)
    disk(g,-.29,.057,.072,.036,.021,ink)
    disk(g,-.172,.112,.078,.101,.05,'#e6d0bc')
  })
  const p=sight(.821,.63,.081)
  inFrame(toy,...p.toArray(),.718,-.282)
}
function parents(s,wake,leave,open=0,raise=0){
  const {t,sight}=s
  const m=tuck(s,'l',.545,.493,-1,-1.236,.881)
  m.sleep=1
  const q=sight(.225,.683,-.653)
  quilt(s,'aubergine',q,2.757+.053*leave,1.266+.024*sin(t*2.383), '#783783')
  const throwBack=arc(wake)
  const edge=quilt(s,'front',sight(.221,.715,.513),3.272-1.011*wake,.952-.623*wake+.276*throwBack,'#904397')
  edge.rotation.z=.218*throwBack
  const post=s.use('headboard',g=>{
    block(g,0,0,0,.141,1.356,.142,'#61321e')
    disk(g,0,1.378,.013,.111,.124,'#64341e')
  })
  const b=sight(.688,.772,-.313)
  inFrame(post,...b.toArray())
  candle(s,'parents',sight(.769,.568,-1.433),.79)
  const z=-.796,lo=sight(.788,.512,z),hi=sight(.941,.138,z),w=hi.x-lo.x,h=hi.y-lo.y
  const mid=lo.clone().lerp(hi,.5)
  const sash=s.use('sash',g=>{
    const dye='#f9da9f'
    for(const dir of sides)trim(g,w*.491*dir,h*.271,.021,.051,h*.554,dye)
    for(let i=0;i<2;i++)trim(g,0,.512*h*i,.022,w,.057,dye)
    trim(g,0,h*.267,0,.041,.492*h,dye)
    trim(g,0,.068,.033,.143,.066,'#b37534')
  })
  inFrame(sash,mid.x,lo.y+raise*.481*h,z)
  for(const dir of sides){
    const shutter=s.use('shutter '+dir,g=>{
      for(let j=0;j<3;j++)block(g,-dir*(.083+.163*j)*w,-.5*h,0,.164*w,h,.064,j%2?'#6f381f':'#80432a')
      for(const d of sides){
        trim(g,-dir*.24*w,d*.271*h,.063,.47*w,.093,'#4d2a1b')
        for(const x of [.057,.423])disk(g,-dir*x*w,d*.271*h,.081,.026,.031,'#eebb6c')
      }
      disk(g,-dir*.423*w,-.243,.089,.042,.046,amber)
    })
    inFrame(shutter,mid.x+dir*w*.49,mid.y,z+.116,1,0,dir*2.846*open)
  }
  if(open>.022)pane(s,'parents',.804,.163,.924,.497,-1.567)
  return {lo,hi,mid}
}
function thump(s){
  const {over,beat,t}=s
  const wake=over(4,-.042,.378),leap=over(4,.381,.847)
  parents(s,wake,leap)
  const mid=s.sight(.851,.372,-.238)
  const d=tuck(s,'c',.642,.545,-1,.08,1.012)
  const snap=over(3,-.022,.214)
  d.sleep=1-snap
  d.surprise=beat(3,.073,.947)
  d.focus+=.427*snap
  d.x=mix(d.x,.607,wake)-.816*leap
  d.y=mix(d.y,.384,wake)+.138*arc(wake)-.306*leap+.276*arc(leap)
  d.z+=.821*leap
  d.yaw=mix(d.yaw,.652,leap)
  d.roll*=1-wake
  d.roll+=.084*beat(3,.071,.191)
  d.seat=wake*(1-leap)
  d.lean+=.333*arc(wake)
  d.nod-=.214*beat(3,.16,.927)
  for(const dir of sides){
    arm(d,dir,.394,.773,.329,arc(wake))
    arm(d,dir,.57,1.241,.294,arc(leap),'open')
    arm(d,dir,.279,.766,.437,leap)
  }
  halo(s,'outside',mid,over(3,.016,.337),'#ffdb86',9,1.14)
}
function shutters(s){
  const {t,over,beat}=s
  const turn=over(2,.001,.443),up=over(2,.535,.91)
  const {mid}=parents(s,1,1,turn,up)
  const d=s.actor('c',-.211,.902,.82)
  d.run=1
  const reach=over(1,-.069,.918)
  go(d,mid.x,-.257,reach,pi-.141)
  d.yaw+=.743*over(3,.298,.982)
  d.look=-1
  d.nod-=.157*beat(1,.161,.877)
  const press=beat(2,-.068,.411),push=beat(2,.522,.91)
  for(const dir of sides){
    arm(d,dir,.116+.491*turn,1.357,.34,press,'open')
    arm(d,dir,.289,1.284+.319*up,.371,push,'open')
    arm(d,dir,.348,1.286,.48,beat(3,.114,.938))
  }
  d.lean+=.213*press+.166*push
  d.toes=up*(1-over(3))
  d.nod-=.289*up
  d.joy=over(3,.327,.797)
  if(push>.014)s.after(()=>{
    const sash=s.use('sash')
    sash.position.y=mix(sash.position.y,between(d).y-.037,push*arc(up))
  })
  halo(s,'light',s.sight(.884,.236,-.376),over(3,.161,.891),ivory,9,.636)
}


function onlooker(s,last=false){
  const {sight}=s
  const p=sight(last?.159:.218,last?.941:.562,-1.561)
  const c=s.actor('c',p.x,p.z,.501,p.y-(last?.162:.338))
  c.scale=last?.397:.486
  c.nod-=.216
  c.focus+=.331
  c.surprise=!last&&s.page===5?1-s.over(4):0
  c.joy=last?1:s.page===5?s.over(4):1
  both(c,.316,.997,.394)
  if(last)wave(c,1,s.over(4,-.018,1.01))
  else if(s.page===5){
    startle(c,s.beat(1,.33,.672))
    wave(c,1,s.over(4,.021,.846))
  }
  const a=last?.108:.139,b=last?.207:.299,h=last?.942:.575
  foreground(s,'sill '+last,[[a,h],[b,h],[b,h+.124],[a,h+.124]],-1.166)
  const g=s.use('snow rail '+last,g=>{
    trim(g,0,0,0,last?.951:1.877,.061,wood)
    for(let j=-8;j<=8;j++)disk(g,j*(last?.05:.098),.041+.014*sin(4*j),.022,last?.073:.128,.045,ivory)
  })
  inFrame(g,...sight((a+b)*.5,h,-1.066).toArray())
  return c
}
function sleigh(s,x,y,z,k,theta,dir){
  const m=s.use('sledge',g=>{
    const shape=soft([[-1.34,.789],[-1.127,.942],[-.924,.815],[-.832,.611],[-.071,.603],[.368,.918],[1.181,1.183],[1.273,1.084],[1.081,.893],[.987,.347],[.286,.234],[-.861,.257],[-1.124,.681]],1)
    for(const d of [1]){
      const sheet=group(g,0,0,.289*d)
      patch(sheet,0,0,0,shape,ruby,(o,a,r,l)=>{
        l('#91251e',.081,[-.974,.506],[-.781,.35],[.537,.351],[.881,.493])
        for(let j=0;j<3;j++)o('#ebb555',.548+.096*j,.541+.079*j,.029)
      })
      const trimGold=group(sheet,0,0,.047*d)
      patch(trimGold,0,0,.003,soft([[-1.34,.819],[-1.21,1.012],[-.986,.943],[-.819,.673],[-.352,.649],[-.021,.727],[.484,1.105],[1.208,1.224],[1.278,1.096],[.678,1.063],[.399,.904],[-.031,.56],[-.653,.537],[-.918,.542],[-1.118,.902],[-1.24,.709]],1),'#f6b33c')
      trim(sheet,0,.062,0,2.287,.089,amber)
      patch(sheet,-1.059,.092,0,soft([[.037,-.078],[-.249,-.02],[-.371,.161],[-.223,.37],[-.058,.317],[-.038,.149],[-.142,.157],[-.168,.244],[-.263,.188],[-.194,.06],[.037,.032]],1),amber)
      for(const q of sides)trim(sheet,q*.667,.191,-.021,.081,.33,'#80502e',-.413*q)
    }
    block(g,0,.267,0,1.741,.086,.572,'#662f1a')
    for(let i=0;i<3;i++){
      const box=group(g,.483+.246*i,1.103+.263*sin(i*2.72),-.038)
      present(box,i,.419)
      box.rotation.z=.356*sin(3.781*i+.982)
    }
  })
  inFrame(m,x,y,z,k,theta)
  m.scale.x*=-dir
  const pos=m.localToWorld(V(-.241,.281,0))
  const a=s.actor('a',pos.x,pos.z,dir*1.038,pos.y)
  a.scale=.714*k
  a.y-=.087*k
  a.seat=1
  a.joy=.712
  a.roll=theta
  both(a,.264,.934,.452)
  return a
}
function whistle(s,a,w){
  a.joy*=1-w
  a.surprise=w
  arm(a,1,.144,1.273,.334,w,'point')
  if(w>0)s.after(()=>music(s,'whistle',mouth(a),w*.794,3,ivory))
}
function flight(s,{x=3.947,y=floor,z=.354,k=.891,dir=-1,theta=0,air=0,run=0,length=0,call=false,fx=null}){
  const {t}=s
  const a=sleigh(s,x,y,z,k,theta,dir)
  if(fx)fx(a)
  const rows=[[],[]]
  for(let i=0;i<8;i++){
    const row=i%2,col=Math.floor(i/2)
    const d=(2.114+(3-col)*1.461-.613*row)*k*dir
    const wave=t*7.463+i*1.468
    const r=call?t-s.at(i<4?3:4)-calls[i]:-3
    const bounce=arc(clamp((r+.057)/.648))
    const stride=.083*k*air*sin(wave)
    const dx=x+d*cos(theta)
    const dy=y+d*sin(theta)+stride+.388*k*bounce+(s.page===12?(.988*row-.418)*k:0)
    const dz=z+(row?-1.369:.847)*k
    const o=s.actor(team[i],dx,dz,dir*1.467,dy)
    rows[row][col]=o
    o.scale=k*.538
    o.roll=theta+dir*(.331*bounce+.058*sin(wave)*air)
    o.fly=clamp(air*.927+.584*bounce)
    o.perk=bounce
    o.nod-=.476*bounce
    o.focus-=dir*.297*bounce
    if(run>0)o.walk={d:Math.min(length,run),total:length,dir:o.yaw}
    if(r>0&&r<.673)s.after(()=>{
      const p=o.obj.bell.getWorldPosition(V())
      halo(s,'jingle '+i,p,clamp(r/.589),amber,7,.361)
    })
  }
  s.after(()=>{
    const hand=wrist(a,-1)
    for(const [i,row] of rows.entries()){
      let end=i&&s.page!==12?wrist(a,1):hand
      if(i&&s.page===6&&s.beat(2)>.1)end=hand
      for(let j=3;j>=0;j--){
        const o=row[j],collar=o.obj.bell.getWorldPosition(V())
        const slack=collar.clone().lerp(end,.492)
        slack.y-=k*(.053+.03*sin(t*7.71+j))
        for(let h=0;h<2;h++){
          const thread=cord(s,'bridle '+i+'/'+j+'/'+h,h?slack:end,h?collar:slack,.023,'#8d532a')
          thread.scale.x=Math.max(.02,k)
        }
        end=collar
      }
    }
  })
  return a
}
function arrive(s){
  onlooker(s)
  const land=s.over(1,.091,1.147),glide=s.over(2,-.011,.767)
  const x=3.709+5.876*(1-land)-.317*glide
  const y=.078+1.69*(1-land)+.064*arc(glide)
  flight(s,{x,y,air:1-land,theta:-.091*(1-land),run:.317*glide,length:.317,fx:a=>{
    a.nod+=.246*arc(s.over(3,.236,.769))
    a.focus+=.307*s.beat(4)
    wave(a,1,s.over(4,.041,.878))
  }})
  sprinkle(s,'landing',-2.349,.363,1.334,s.over(2,-.024,.327),ivory,12,.412,1.432,.422)
  weather(s,'snow',.811,null,.367,35)
}
function rollCall(s){
  onlooker(s)
  const run=s.over(1,-.182,.898),again=s.over(6,-.21,1.269)
  flight(s,{x:3.392-.417*run-.201*again,run:run<1?.417*run:.201*again,length:run<1?.417:.201,call:true,fx:a=>{
    whistle(s,a,s.beat(2,.052,.388))
    a.level=.096+.604*arc((s.t*2.67)%1)
    a.open=s.beat(3)+s.beat(4)>.38
    a.nod+=.167*sin(5.171*s.t)*(s.beat(3)+s.beat(4))
    arm(a,1,.477,1.264,.216,s.beat(5),'point')
  }})
  weather(s,'snow',.819,null,.491,41)
}
function roof(s,rise){
  if(!rise)return
  const g=s.use('near roof',g=>{
    const slate='#354156'
    block(g,0,-.183,0,11.671,.167,4.288,slate)
    for(let j=0;j<3;j++)for(let i=-8;i<=8;i++)disk(g,i*.733+.191*(j%2),-.422-.357*j,2.183+.179*j,.531,.342,j===2?'#223248':slate)
    block(g,0,-.149,0,11.678,.142,4.422,ivory)
    for(let i=-11;i<=11;i++)disk(g,i*.496,-.197+.039*cos(i*2.394),2.242,.462,.212+.096*sin(i),ivory)
    for(let i=-6;i<=6;i++){
      trim(g,.881*i,-.818,.693+.023*i,.034,1.476,'#9bc1db')
      disk(g,.892*i,-.377,2.263,.056,.23,ivory)
    }
  })
  inFrame(g,0,1.491-3.912*(1-rise),.021)
}
function rooftop(s){
  const {over,t}=s
  const up=over(2,-.122,.814),fly=over(3,-.257,.929),down=over(4,-.172,.127)
  const land=over(4,-.072,.851),prance=over(5,-.264,.896)
  const angle=-.157*arc(up)-.081*arc(fly)
  const dad=onlooker(s)
  dad.y-=.738*over(2,.26,.786)
  dad.absent=up>.848
  roof(s,fly)
  const wind=over(1,.064,.957)
  flight(s,{x:2.774+.266*up-.031*fly-.273*land-.231*prance,
    y:floor+1.413*up+.463*(up-down)+.423*arc(fly),air:up-down,theta:angle,
    run:land<1?.273*land:.231*prance,length:land<1?.273:.231,fx:a=>{
      a.nod-=.204*arc(up)
      a.lean+=.264*arc(fly)
    }})
  weather(s,'maple',arc(wind),null,2,19)
  weather(s,'snow',.739,null,1.435,43)
  for(const [i,start] of [s.at(4),s.at(5)-.621].entries()){
    const u=clamp((t-start)/.993)
    sprinkle(s,'powder '+i,-1.524,1.488,1.374,u,milk,16,.367,2.507,.393)
  }
}



function toySack(s,p,k,turn=0,empty=0){
  const g=s.use('pack',g=>{
    const fold=folds(s.H,.612)
    fold(g,0,0,0,'#ce8f43',[[0,.266,.22],[.069,.421,.317],[.279,.499,.354],[.682,.407,.317],[.838,.244,.206],[1.067,.354,.288]])
    for(const d of sides){
      trim(g,d*.105,.991,.26,.097,.482,'#b5733a',d*.307)
      disk(g,d*.088,.883,.273,.172,.058,amber).rotation.z=d*.279
    }
    const toys=group(g)
    const drum=group(toys,-.293,1.089)
    drum.rotation.z=.231
    fold(drum,0,0,0,ruby,[[-.174,.184],[.083,.184]])
    for(const d of [-.174,.075])fold(drum,0,0,0,milk,[[d,.196],[d+.042,.196]])
    for(const d of sides)trim(drum,d*.054,-.033,.189,.021,.236,ivory,-.469*d)
    const box=group(toys,.207,1.147)
    present(box,0,.298)
    box.rotation.z=-.347
    return {toys,knot:group(g,0,.876,.286)}
  })
  inFrame(g,...p.toArray(),k,turn)
  g.userData.parts.toys.position.y=-.549*empty
  return g.userData.parts.knot.getWorldPosition(V())
}
function chimney(s,w,carry=true){
  foreground(s,'brick arch',[[.556,.491],[.82,.491],[.82,.796],[.764,.801],[.751,.684],[.736,.642],[.704,.618],[.679,.618],[.643,.642],[.622,.688],[.615,.789],[.55,.793]],-.412)
  for(const [i,x] of [.637,.708].entries())foreground(s,'column '+i,[[x,.032],[x+.033,.032],[x+.033,.49],[x,.49]],-.428)
  const emerge=ease(w,.689,.96)
  const p=s.sight(.691,mix(-.148,.801,w),-1.226)
  const a=s.actor('a',mix(p.x,1.267,emerge),mix(p.z,1.052,emerge),mix(-.105,-.621,emerge),mix(p.y,floor,emerge)+.27*arc(emerge))
  a.scale=.413+.392*emerge
  a.soot=carry
  a.surprise=.811*(1-emerge)
  a.absent=w<.006
  a.leap=arc(w)
  both(a,.451,1.119,.183,arc(w),'open')
  if(carry&&w>.017)s.after(()=>{
    const q=a.obj.rig.body.localToWorld(V(.334,.484,-.372))
    toySack(s,q,.698*a.scale,-.227)
  })
  return a
}
function drop(s){
  const {t,over,beat}=s
  living(s,true)
  const turn=over(1,.029,.873)
  const c=s.actor('c',-2.697,-.216,-2.644)
  go(c,-1.403,.497,turn,.893)
  c.scale=.858
  c.focus+=.343*turn
  lookUp(c,beat(2))
  startle(c,beat(3,.074,.355))
  const w=ease(t,s.at(3)-.221,s.at(3)+.481)
  const a=chimney(s,w)
  const bounce=arc(over(3,.131,.359))
  a.down+=.367*bounce
  a.lean+=.826*bounce
  arm(a,-1,.384,.596,.273,bounce)
  a.shut=bounce
  a.joy=over(3,.475,.951)
  c.surprise=over(2,.05,.8)
  for(let j=0;j<2;j++)sprinkle(s,'soot '+j,1.691,.633,1.37,over(3,.124+.096*j,.594+.238*j),j?'#806965':'#624949',12+j,.918,1.871,.618)
  a.tilt+=.258*sin(t*13.823)*beat(3,.485,.784)
}
function touchNose(s,a,w){
  if(w<=0)return
  arm(a,-1,.083,1.313,.331,w,'point')
  a.shut=Math.max(a.shut,w*.647)
  s.after(()=>{
    const tip=a.obj.nose.getWorldPosition(V())
    const target=tip.clone().add(V(-.106,-.062,.041).multiplyScalar(a.size*(a.scale??1)).applyQuaternion(a.obj.root.quaternion))
    grasp(a,-1,target,w)
    a.signs[0]='point'
    a.obj.pose(s.now,a)
    const l=a.obj.rig.limbs[0]
    const gesture=l.gesture.wrist
    const vector=l.hand.worldToLocal(a.obj.nose.getWorldPosition(V()))
    const tipAxis=V(.035,-.124,.014)
    gesture.quaternion.slerp(gesture.quaternion.clone().setFromUnitVectors(tipAxis.normalize(),vector.normalize()),w)
  })
}
function rise(s){
  const {t,over,beat}=s
  living(s,true,()=>1)
  const c=s.actor('c',-1.411,.531,.864)
  c.scale=.858;c.joy=1
  lookUp(c,over(3,.049,.667))
  wave(c,1,over(3,.112,.948))
  const w=1-over(3,.013,.669)
  const a=chimney(s,w,false)
  a.yaw+=2*pi*over(1,.131,.966)
  a.nod+=.271*arc(over(2,.431,.776))
  a.joy=1-over(2,.132,.617)
  touchNose(s,a,beat(2,.146,.848))
  a.roll=.053*sin(t*12.57)*arc(w)
  sprinkle(s,'rush',1.871,.431,.896,over(3,.041,.391),'#f9d076',12,1.076,1.521,.488)
}

function guest(s){
  const c=s.actor('c',-3.564,-.461,.616)
  c.scale=.93
  c.lean+=.151
  c.tilt-=.177
  arm(c,-1,.362,1.062,.338)
  foreground(s,'door',[[0,.258],[.082,.258],[.088,.627],[.121,.665],[.154,.747],[.135,.824],[.208,.814],[.244,.879],[.213,1],[0,1]],.223)
  const a=s.actor('a',.501,.463,-.291)
  a.scale=1.036
  return {c,a}
}
// Santa's features are animated in place, without cutting away from the
// listener. A small star briefly catches the named die-cut on the puppet.
function portrait(s){
  living(s)
  const {a,c}=guest(s)
  const {t,over,beat,at}=s
  a.soot=true
  a.joy=.39+.233*sin(3.23*t)
  const dust=beat(1,.541,.971)
  const turn=over(2,.033,.389)
  a.yaw-=.723*turn*(1-over(2,.612,.944))
  a.tilt+=.074*dust*sin(18.414*t)
  a.jelly=.281*arc(over(1))+.961*sin(13.13*t)*beat(9)
  both(a,.427,.804,.33,dust)
  a.lean+=.292*beat(2,.287,.657)
  a.nod+=.144*beat(2,.289,.581)
  arm(a,1,.399,1.117,.107,1-over(10,.082,.938),'hold')
  arm(a,-1,.489,1.219,.309,beat(2,.197,.813),'open')
  const lift=over(2,.114,.713)
  s.after(()=>{
    const p=a.obj.rig.body.localToWorld(V(.337,.395,-.513))
    const knot=toySack(s,p,.91,-.271-.186*arc(lift))
    cord(s,'strap',wrist(a,1),knot,.058,'#c17e34')
  })
  if(dust)sprinkle(s,'soot cuffs',.516,1.121,.81,over(1,.51,.998),'#756367',9,.34,.86,1.037)
  const point=beat(3,.298,.815)
  a.focus+=.191*point
  a.tilt-=.132*point
  c.surprise=point+.849*beat(4,.391,.913)
  if(beat(4))arm(a,-1,.181,1.327,.321,beat(4,.203,.761))
  touchNose(s,a,beat(5,.259,.783))
  a.joy+=.463*beat(6)
  a.shut+=beat(6,.181,.743)
  arm(a,-1,.139,1.19,.411,beat(7,.063,.856))
  a.nod-=.236*beat(7,.296,.739)
  both(a,.276,.874,.451,clamp(beat(8)+beat(9)))
  a.lean-=.176*beat(8,.417,.911)
  a.joy+=.651*beat(9)+.81*beat(10)
  a.tilt+=.099*beat(9)*sin(7.766*t)
  a.nod+=.101*beat(9)*sin(14*t)
  jump(a,over(10,.416,.704),.194)
  wave(a,-1,over(10,.119,.742))
  c.x+=.997*over(9,.533,.904)
  c.joy=over(9,.228,.733)
  const laugh=beat(11,.31,.941)
  c.lean+=laugh*(.167+.071*sin(11.342*t))
  c.tilt-=.057*beat(11)*sin(9.47*t)
  arm(c,1,.091,1.307,.349,laugh,'open')
  s.after(()=>{
    const points=[[-.162,-.026,.292],[.278,-.116,.242],[0,-.12,.371],[0,-.202,.341],[-.007,-.41,.261]]
    for(let i=0;i<points.length;i++){
      const u=clamp((t-at(i+3)-.369)/.722)
      if(u>0&&u<1)halo(s,'light '+i,head(a,...points[i]),u,'#ffe46b',6,.278)
    }
  })
}
const deposit=[-.179,.648,1.461,2.283]
function deliver(s){
  const {a,c}=guest(s)
  const {over,beat,t,at}=s
  const wink=beat(1,.078,.326,.133)
  a.wink=wink>.521?-1:0
  a.nod+=.326*arc(over(1,.444,.873))
  a.tilt-=.17*wink
  c.joy=1
  c.x+=.997
  hug(c,beat(2,.351,.829))
  c.lean+=.181*beat(3)
  c.nod-=.178*beat(4)
  const when=deposit.map(v=>at(4)+v)
  const pocket=living(s,false,i=>ease(t,when[i]-.041,when[i]+.126),i=>sin(2*pi*clamp((t-when[i])/.548)))
  const unpack=over(3,.057,.554)
  go(a,1.118,.028,over(3,.132,.781),1.874)
  const walk=ease(t,when[0]-.652,when[3]-.026)
  go(a,2.591,.024,walk,1.993)
  a.nod-=.217*walk
  const back=over(4,.877,1.27)
  go(a,1.453,.71,back,-.294)
  a.lean+=.332*arc(unpack)
  arm(a,1,.422,1.176,.154,1-unpack)
  const b=V(.656,floor,1.137)
  s.after(()=>{
    const p=a.obj.rig.body.localToWorld(V(.337,.395,-.513)).lerp(b,unpack)
    const knot=toySack(s,p,.948,-.271+.381*unpack,walk)
    if(unpack<.982)cord(s,'strap',wrist(a,1),knot,.049,'#c17e34')
  })
  const ready=over(3,.527,.776)
  a.toes=ready*(1-over(4,.901,1.058))
  for(let i=0;i<4;i++){
    const arrive=when[i]
    const lift=ease(t,arrive-.714,arrive-.326),give=ease(t,arrive-.346,arrive-.021),rest=1-ease(t,arrive-.081,arrive+.107)
    const k=lift*rest
    if(!k)continue
    const side=i%2?-1:1
    arm(a,side,.385,1.055+.424*give,.333,k,'hold')
    a.lean-=.187*k
    s.after(()=>{
      const hand=wrist(a,side)
      const m=s.use('gift '+i,g=>present(g,i))
      const p=b.clone().add(V(0,.961,0)).lerp(hand,lift).lerp(pocket[i],give)
      p.y+=.431*arc(lift)+.327*arc(give)
      inFrame(m,...p.toArray(),.976*k,.264*arc(give))
    })
    if(give>0&&give<1)halo(s,'pop '+i,pocket[i],give,gold,6,.421)
  }
}
function farewell(s){
  if(s.plate==='nb_bg_living')return hush(s)
  const {over,beat,t}=s
  onlooker(s,true)
  const hop=over(1,-.113,.486)
  const fly=over(2,-.079,1.117)
  const climb=over(3,-.216,.867)
  const exit=over(4,.096,1.039)
  const k=.673-.113*fly-.167*climb-.309*exit
  const x=-2.964+fly*2.412+1.973*climb+4.411*exit
  const y=.987+fly*1.781+climb*.291+.374*exit
  const angle=.048+.167*arc(fly)+.316*exit
  flight(s,{x,y,z:-.132,k,dir:1,theta:angle,air:1,fx:a=>{
    a.x-=.873*(1-hop)
    a.y+=1.094*arc(hop)
    a.seat=hop;a.leap=arc(hop)
    whistle(s,a,beat(1,.616,.981))
    wave(a,1,over(4,-.319,.876))
    a.nod-=.119*beat(3,.284,.874)
  }})
  weather(s,'snow',.847,null,.63,39)
  for(let i=0;i<5;i++){
    const glow=.311*sin(t*4.591+i)+.613
    const p=s.sight(.211+i*.161,.157+.093*cos(i*4.11),-2.769)
    const star=s.use('sky star '+i,g=>patch(g,0,0,0,petal(4,0,0,.073,.089,.351),'#ffe683'))
    inFrame(star,...p.toArray(),glow)
  }
}





