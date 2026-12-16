import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales27'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales27'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales27'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales27'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales27'
import {folds} from '../tide.js?v=tales27'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales27'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales27'
import {foley} from './foley.js?v=tales27'
import {T} from '../paper.js?v=tales27'
import {bentStrip} from '../marionette.js?v=tales27'

// One window. The sill, the wall bracket, the turn of the plait and both
// climbing routes are laid out in the same coordinates on all five visits.
const X=1.449,S=3.042,postX=X+.936,ropeZ=1.119
const butter='#ffda5b',straw='#ebb32d',chestnut='#643723',twine='#ae2d2b',iron='#403b40',jade='#476935',stone='#e1c5a1'
const cuts=[null,craving,garden,promise,firstClimb,song,rider,evenings,shears,empty,home]
export default function play(s){
  cuts[s.page](s)
  // Its late sun shadow reaches the next clearing before the tower
  // itself enters the frame. Keep it on the same lot during that scene.
  if(s.plate==='rp_bg_field_v2')tower(s,1,-8.32)
  for(const o of Object.values(s.cast))if(o.obj.human&&!o.climbing){
    o.frown=o.angry>.441
    o.focus+=.334*sin(o.yaw)
    o.twist=(o.twist||0)+.198*sin(o.yaw)
  }
}
play.high=p=>[3,4,6,7,9].includes(p)
play.width=page=>[0,8.89,9.312,11.276,11.276,8.573,11.276,11.276,8.958,11.276,10.238][page]
function person(s,ch,x,z,yaw,k=1,y=floor){
  const o=s.actor(ch,x,z,yaw,y)
  o.scale=o.groundScale=k
  if(ch==='e')o.short=1
  return o
}
function who(s,ch,x,z,yaw,y=floor){return person(s,ch,x,z,yaw,.81,y)}
function duration(s,a,b,offset=0,lead=0){return ease(s.t,s.at(a)+offset,s.until(b)-lead)}
function flowers(p,x,y,z,r,c){
  for(let j=0;j<5;j++){
    const a=2*j*pi/5
    disk(p,x+r*.617*sin(a),y+r*.617*cos(a),z+.003*j,r*.344,r*.527,c).rotation.z=-a
  }
  disk(p,x,y,z+.024,.317*r,.326*r,'#ffbe3d')
}
function ivy(parent,d,x,y,z,length,tilt=0,n=14,c='#df6583'){
  const g=group(parent,x,y,z)
  g.rotation.z=tilt
  let old=V()
  for(let j=1;j<=n;j++){
    const point=V(.152*sin(j*.881),length*j/n,.062*cos(j*.695))
    const p=old.clone().lerp(point,.5)
    trim(g,p.x,p.y,p.z,.035,.051+point.distanceTo(old),'#695638',Math.atan2(old.x-point.x,point.y-old.y))
    old=point
    const sign=j%2?-d:d
    const l=patch(g,point.x,point.y,point.z+.021,soft([[0,0],[-.094,.043],[-.109,.147],[-.045,.145],[0,.255],[.061,.143],[.129,.162],[.083,.06]],1),[jade,'#789339','#3f6838'][j%3],(o,a,r,l)=>l('#e8e7a056',.014,[0,.016],[.003,.174]),sign*.18)
    l.rotation.z=sign*1.882
    if(j%4===2)flowers(g,point.x-.051*sign,point.y,point.z+.086,.105,c)
  }
}
function hook(p,x,y,z){
  const g=group(p,x,y,z)
  block(g,0,-.183,0,.196,.374,.06,iron)
  for(const d of sides)disk(g,0,d*.134,.037,.022,.021,'#9c8d83')
  patch(g,0,0,.064,soft([[-.066,.027],[-.04,-.145],[.177,-.146],[.272,-.041],[.25,.139],[.146,.152],[.167,-.011],[.078,-.074],[.018,-.074],[.032,.026]],1),'#4d4240')
  disk(g,.198,.113,.077,.057,.059,iron)
}
function tower(s,height=1,offset=0){
  if(height<=0)return
  const g=s.use('doorless keep',g=>{
    const fold=folds(s.H,1)
    const brick=['#ecd9b5','#dbbe9d','#eed7ae','#c49876','#e0c5a7','#ccac8e','#f0dabe']
    fold(g,0,0,-.736,'#a5816b',[[0,1.29,1.19],[S,1.19,1.149],[S+.04,1.19,1.141]])
    fold(g,0,0,-.92,'#4e2d20',[[S-.047,1.178,.921],[5.158,1.153,.917]])
    fold(g,0,0,-.72,'#b1927b',[[4.629,1.17,1.146],[6.91,1.144,1.1]])
    const rows=18,H=S/8
    for(let j=0;j<rows;j++){
      const radius=1.283-.098*Math.min(1,j/8)-.003*Math.max(0,j-8)
      const lintel=j>=8&&j<13
      const count=lintel?2:7,span=lintel?1.086:3.391
      const n=lintel?2:1
      for(let side=0;side<n;side++){
        const base=lintel?side===0?-1.758:.672:-1.696,offset=lintel?0:j%2?.21:-.073
        for(let i=0;i<count;i++){
          const a=base+offset+(i+.5)*span/count
          const w=radius*2*Math.tan(span/(count*2))
          const face=group(g,(radius+.019)*sin(a),j*H,-.736+1.192*cos(a))
          face.rotation.y=a
          const dye=brick[(j*3+i*5+i*j+side)%brick.length]
          const shape=soft(rect(w-.009,H-.013,0,.005),1)
          patch(face,0,0,0,shape,dye,(o,a,r,l)=>{
            l('#87613a46',.025,[-w*.431,.029],[w*.424,.029])
            l('#fff5d940',.016,[-w*.427,H-.034],[w*.429,H-.034])
            for(let v=0;v<4;v++)o('#86422c18',.357*w*sin(1.711*i+v*3.477),H*(.47+.281*cos(2.276*v+j)),.012+v*.003)
          })
        }
      }
    }
    // Deep cut reveals, a nine piece arch and a projecting walnut sill.
    for(const d of sides){
      block(g,.838*d,S-.022,.14,.269,.987,.623,stone)
      for(let i=0;i<3;i++)block(g,.806*d,S+.329*i,.448,.226,.315,.166,brick[(i+2)%3])
      patch(g,0,0,.367,[[d*.418,4.617],[d*.712,4.137],[d*.977,4.092],[d*1.031,5.021],[0,5.021],[0,4.572]],stone)
      ivy(g,d,d*.934,0,.192,d<0?1.782:2.39,-.052*d,10,d<0?'#f4928a':'#eb6689')
    }
    for(let i=0;i<9;i++){
      const a=pi*(i+.5)/9
      const m=group(g,.81*cos(a),S+.956+.802*sin(a),.458)
      m.rotation.z=a-pi/2
      const key=i===4
      patch(m,0,0,key?.091:.063,[[-.115,-.114],[.115,-.114],[.164,key?.206:.143],[-.166,key?.206:.143]],key?'#f6dbac':brick[i%3])
    }
    block(g,0,S-.148,.602,1.851,.185,.56,chestnut,(o,a,r,l)=>{
      for(let j=0;j<3;j++)l('#dd98645c',.014,[-.791,.048*j+.023],[-.146,.042*j+.041],[.813,.064*j+.013])
    })
    block(g,0,S+.035,.603,1.899,.043,.621,'#ae7044')
    hook(g,.936,S+.423,.455)
  })
  inFrame(g,X+offset,0,0)
  g.scale.y=height
}
// Each crossing consists of three continuous, folded gold strips. Use a
// single arclength coordinate both for the red ties and for the free brush.
function braid(s,key,points,k=1,tip=true,first=false){
  const g=s.use('gold braid '+key,g=>{
    const fold=folds(s.H,.79)
    const strands=[butter,'#dfa023','#ffc239'].map(c=>bentStrip(fold,g,c,108,u=>.06*k*(1-.094*u)))
    const ties=Array.from({length:7},()=>{
      const m=group(g)
      fold(m,0,0,0,twine,[[-.025,.109,.097],[.033,.113,.091]])
      ribbon(m,twine,.518).position.z=.099
      return m
    })
    const brush=group(g)
    for(let i=-2;i<=2;i++){
      const m=group(brush)
      m.rotation.z=.117*i
      fold(m,0,0,.027*(2-Math.abs(i)),i%2?butter:straw,[[-.376+.041*Math.abs(i),.012,.018],[-.224,.058,.033],[-.12,.063,.059],[0,.033,.049]])
    }
    return {strands,ties,brush}
  })
  const {strands,ties,brush}=g.userData.parts
  const curve=new T.CatmullRomCurve3(points,false,'centripetal')
  const vec=V(),n=108
  curve.arcLengthDivisions=54
  const len=curve.getLength(),cycles=Math.max(1,len/(.476*k)),out=Math.min(1,len/(.214*k))
  const line=Array.from({length:n+1},(_,i)=>curve.getPointAt(i/n))
  const right=[],front=[]
  for(let i=0;i<=n;i++){
    const t=vec.subVectors(line[Math.min(n,i+1)],line[Math.max(0,i-1)]).normalize()
    const v=V(t.y,-t.x,0).normalize()
    if(i&&right[i-1].dot(v)<0)v.negate()
    right.push(v)
    front.push(V().crossVectors(t,v).normalize())
  }
  strands.forEach((draw,j)=>draw(null,null,null,null,(u,v)=>{
    const i=Math.round(u*n),a=u*cycles*pi*2+2*pi*j/3
    v.copy(line[i]).addScaledVector(right[i],sin(a)*k*.062*out).addScaledVector(front[i],sin(2*a)*k*.041*out)
  }))
  const bottom=V(0,-1,0)
  const place=(m,q)=>{
    m.position.copy(curve.getPointAt(q))
    m.quaternion.setFromUnitVectors(bottom,curve.getTangentAt(q))
    m.scale.setScalar(k*out)
  }
  const spacing=.743*k
  ties.forEach((m,i)=>{
    const f=1-i*spacing/Math.max(.0003,len)
    m.visible=f>=(first?.051:.149)&&(i>0||tip)
    if(m.visible)place(m,f)
  })
  brush.visible=tip
  if(tip)place(brush,1)
  return g
}
function drape(s,e,side=1,w=1){
  if(!w)return
  s.after(()=>{
    const start=head(e,.289*side,-.145,.038)
    const root=e.obj.root,to=(x,y,z)=>root.localToWorld(V(x*side,y,z))
    const k=e.scale*e.size
    const swing=.082*sin(5*s.t)*Math.min(1,e.walk.total)
    const y=.159+.423*(e.resting||0)
    braid(s,'shoulder',[start,to(.315,1.211,.196),to(.29+swing,.807,.373),to(.316+swing,y+.186,.36),to(.424+swing,y,.375),to(.593,y-.011,.37)],k,true,true)
  })
}
function princess(s,lean=.167,move=0){
  const e=who(s,'e',X-.05+.308*move,.094-.093*move,-.12+.189*move,2.626)
  e.lean+=lean;e.nod+=.12+lean*.679
  e.hideFeet=true
  e.joy=.387
  e.look=-1
  // Brace on the inner edge of the deep sill before taking the braid.
  for(const d of sides)grasp(e,d,V(e.x+d*.241,S+.112,.423))
  return e
}
function tress(s,u,swing=0){
  // The entire swaying length is a function of height. All fingers use
  // this function too. Shortening takes the tassel up with the last tie.
  const angle=1.936*s.t
  const point=y=>{
    const f=clamp((S+.156-y)/(S-.181))
    return V(X+.428-1.209*f+.095*sin(5.622*f)+swing*f*(.244*sin(angle-f)+.046*sin(angle*2)),
      y,ropeZ+.047*cos(2.988*f)+.069*swing*f*sin(angle+.62))
  }
  const end=mix(S+.126,.423,u)
  const knots=Array.from({length:12},(_,i)=>point(mix(S+.156,end,i/11)))
  return {knots,point}
}
function lower(s,e,amount,swing,leading=1){
  const {knots,point}=tress(s,amount,swing)
  const pos=knots[0]
  if(e){
    const twist=sin(19*amount)*arc(amount)
    const left=V(X-.311,S+.111,.405).lerp(V(X+.034,S+.298+.065*twist,.408),leading)
    grasp(e,-1,left)
    grasp(e,1,V(X+.39,S+.246-.069*twist,.472),leading)
    e.lean+=.062*twist
  }
  s.after(()=>{
    const loop=e?head(e,.339,-.137,.018):V(postX+.111,S+.381,.518)
    const points=[loop,V(mix(loop.x,X+.508,.46),mix(loop.y,S+.226,.68),.461),V(X+.454,S+.242,.753)]
    if(e&&leading>0){
      points[1].lerp(wrist(e,-1),leading)
      points[2].lerp(wrist(e,1),leading)
    }else if(!e){
      points[1].x=loop.x-.293
      points[1].y+=.066
      braid(s,'end of cut hair',[loop,V(loop.x+.108,S+.167,.732),V(loop.x+.057,S-.25,.73)],.868,true)
    }
    if(amount>.001)points.push(...knots)
    else points.push(V(pos.x-.069,pos.y+.004,.832))
    braid(s,'window',points,.977,amount>.001,true)
  })
  return point
}
function climb(s,o,point,u,w,entry=0){
  const count=10,n=count*u,i=Math.floor(n),f=n-i
  const shift=ease(f,.063,.934)
  const step=(S-.831-floor)/count
  const base=floor+step*(i+shift)
  const at=point(base+.914)
  const yaw=2.026+.052*sin(pi*n)
  const toward=ease(entry,0,.481),into=ease(entry,.341,1)
  // Lean onto the sill before lifting the hips over it.
  const x=mix(at.x-.326,X-.31,toward),z=mix(at.z+.159-.184*toward,.12,into)
  o.x=mix(o.x,x,w);o.z=mix(o.z,z,w)
  o.y=mix(o.y,base+.321*toward+.169*arc(entry)+.091*into,w)
  o.yaw=mix(o.yaw,yaw+1.173*toward,w)
  o.look=1-2*into
  o.nod-=w*(.116-.438*toward)
  o.lean+=w*(.074+.052*sin(pi*f)+.303*arc(entry))
  o.tilt+=.049*w*sin(n*pi)
  o.focus+=w*(.65*entry-.272)
  o.climb=pi*(.435+n);o.tuck=w*(1-.626*into)
  o.resting=.325*w
  o.climbing=w
  o.hideFeet=into>.749
  o.absent=entry>=1
  for(const d of sides){
    const moving=d===(i%2?1:-1)
    const q=moving?i-1+2*ease(f,.057,.876):i
    const h=Math.min(S+.163,floor+.997+step*q)
    const p=point(h)
    p.x+=.024*d
    p.z+=.024+.051*arc(shift)*Number(moving)-.047*d
    const sill=V(X-.29-d*.237,S+.121,.83)
    p.lerp(sill,ease(n,9.307,10)*.162+.838*toward)
    grasp(o,d,p,w*(1-into))
  }
}
function firstClimb(s){
  const {over,step,beat,t}=s
  tower(s)
  const enter=step(7,1.623,-.461)
  const e=princess(s,.232-.174*enter,enter)
  const look=step(2,1.114)
  e.yaw-=.368*(1-look)
  e.joy=.284+.476*look-.492*duration(s,3,4)+.581*enter
  wave(e,-1,over(2,.26,.721))
  const b=who(s,'b',-4.577,.638,1.167)
  go(b,-.892,1.169,over(1,.017,.9),.883)
  lookUp(b,.865*over(1,.367,.957))
  both(b,.365,1.331,.334,beat(2,.089,.831),'open')
  b.tilt+=.099*sin(5*t)*beat(2)
  const lead=step(3,.986)
  const u=(.392*over(3,.322,.979)+.608*over(4,0,.718))*(1-over(7,.366,.936))
  const point=lower(s,e,u,.307+.693*duration(s,5,6),lead)
  go(b,.494,1.33,over(4,.423,1),1.611)
  const w=step(5,1.089,-.263)
  const move=duration(s,5,6,.826,.315)
  if(w>0)climb(s,b,point,move,w,enter)
  if(w<.141)staff(s,b,-1,.141*beat(1),1-ease(w,.001,.141))
  const h=s.actor('h',-2.357,.693,1.133)
  h.crouch=.854
  h.ears=beat(2)+beat(6,.155,.81)
  h.nod-=.321*duration(s,5,6)
  h.shut=.329*beat(1)
  patrol(s,h,over(3,.128,.805),-1.343,2)
}
function patrol(s,h,u,delta,n){
  const stretch=u===1?1:(u*n)%1
  const hop=clamp((stretch-.173)/.673)
  h.x+=delta*(Math.floor(u===1?n-1:u*n)+ease(hop,0,1))/n
  h.y+=.354*arc(hop)
  h.bound=.177+.609*arc(hop)
  h.lean+=.586*(1-arc(hop))
  for(const d of sides)arm(h,d,.15,.114,.59,.725*(1-arc(hop)))
  h.crouch=h.crouch*(1-arc(hop))
  h.tilt-=.089*arc(hop)
}
function staff(s,b,d=-1,tap=0,w=1,reach=0){
  if(w<=0)return
  const k=b.size*b.scale
  const height=.756+.227*tap
  arm(b,d,.414,height,.279,w,'hold')
  s.after(()=>{
    const g=s.use('hazel staff',g=>{
      const fold=folds(s.H,.54)
      fold(g,0,0,0,'#844726',[[0,.025],[.471,.039],[1.04,.042],[1.27,.062],[1.39,.011]])
      disk(g,.034,1.281,.003,.073,.118,'#91552b',o=>o('#5f3022',0,0,.029,.056)).rotation.z=-.329
      trim(g,0,1.165,.018,.122,.024,gold)
    })
    const pos=wrist(b,d)
    const a=-.112*d-d*.363*reach
    const y=Math.max(floor,pos.y-k*(height-.032)*cos(a))
    inFrame(g,pos.x+k*(height-.032)*sin(a),y,pos.z+.012,k*w,a)
  })
}
function promise(s){
  const {t,over,step,beat}=s
  const tap=beat(1,.519,.726,.437)
  const height=over(2,.096,.426)+.036*arc(over(2,.296,.463))
  const seed=step(3,1.934,.051)
  const b=who(s,'b',-2.615,.775,.612)
  staff(s,b,-1,tap,1,tap*.713)
  point(b,1,.781*beat(1,.778,1)+beat(2,0,.411)+beat(3,.154,.723)+beat(4,.058,.434),.248)
  lookUp(b,.849*over(2,.133,.526))
  b.angry=.451*beat(4)
  b.joy=.319*(1-step(4))
  const away=over(6,.51,1)
  go(b,-4.966,-.722,away,-1.506)
  sparks(s,'touch',V(-2.515,.381,1.154),s.progress(1,1.811,4.514),.772)
  sparks(s,'rising tower',V(X,Math.max(.231,height*3.69),1.058),over(2,.011,.657),1.528,18)
  tower(s,height)
  if(seed<.543){
    const e=who(s,'e',-.744,.643,-.515)
    const press=over(1,.176,.721)
    e.joy=.483
    e.yaw+=1.318*press
    lookUp(e,height)
    startle(e,.629*beat(2,.189,.339,.537))
    both(e,.169,1.122,.286,beat(2,.417,.983))
    e.scale*=1-ease(seed,0,.543)
    e.y+=.946*seed
    drape(s,e)
  }else{
    const e=princess(s)
    e.y-=.844*(1-ease(seed,.543,1))
    e.joy=.277+.659*over(6,.491,.879)
    e.nod-=.601*beat(5,.246,.596)
    wave(e,-1,over(6,.034,.791))
    lower(s,e,0,0,0)
  }
  sparks(s,'window',V(mix(-.744,X,seed),mix(.936,3.446,seed),1.042),seed,1.017)
  halo(s,'lock',V(X-.068,3.158,.941),s.progress(4,1.446,.561),butter,9,.716)
  if(t>s.at(5)-.439){
    const flight=step(5,2.516,-.387)
    const g=s.actor('g',mix(-3.181,X-.731,flight),.937,1.254,mix(3.067,4.343,flight)+.326*arc(flight))
    g.scale=.832
    g.fly=1-ease(flight,.757,1)
    g.scale*=ease(flight,0,.047)
    g.yaw-=.594*flight
    g.nod+=.197*flight
    g.open=beat(6,0,.306)>.2
    g.level=beat(6,0,.306)*(.62+.34*sin(16*t))
    music(s,'two chirps',V(g.x-.364,g.y+.183,.701),beat(6,.051,.251),2,butter)
    const h=s.actor('h',-3.343,1.316,1.165)
    h.crouch=.719
    h.nod-=.196*beat(6)
    const p=over(5,.469,.935)
    h.scale=ease(p,0,.041)
    if(p<1)patrol(s,h,p,1.904,2)
    else {h.x+=1.904;patrol(s,h,over(6,.259,.676),1.145,2)}
  }
}
function pine(s){
  const g=s.use('watching pine',g=>{
    const fold=folds(s.H,.591)
    fold(g,0,0,0,chestnut,[[0,.431,.267],[.318,.236,.204],[2.203,.177,.199],[4.692,.074,.129]])
    for(let i=0;i<5;i++){
      const m=group(g,0,2.978+i*.417,.243)
      const c=['#1b392e','#255138','#28533f','#234332','#2f5744'][i]
      const size=1.361-i*.196
      for(const d of sides){
        patch(m,0,0,0,[[0,1.71],[.321,.858],[.271,.911],[.701,.589],[.603,.577],[1,.128],[.777,.144],[.813,.021],[.576,.135],[.634,.017],[.267,.166],[.129,.017],[-.056,.157]].map(([x,y])=>[size*d*x,y]),c,null,-d*.212)
        for(let j=0;j<3;j++)patch(m,d*size*(.265+.216*j),.264+.067*j,.106,leaf(.131,.412),shade(c,1.191)).rotation.z=d*2.339
      }
    }
    for(let i=-3;i<=3;i++)patch(g,.174*i,0,.265,leaf(.241,.432+.114*cos(2*i)),'#426438').rotation.z=-.169*i
  })
  g.position.set(-2.641,floor,1.174)
}
function sounds(s,p,w,d=1,key='song'){
  if(!w)return
  const g=s.use('singing '+key,g=>{
    for(let i=0;i<6;i++){
      const m=group(g)
      const c=i%2?'#fff6d4':'#ffe58b'
      disk(m,0,0,0,.106,.069,c).rotation.z=.413
      trim(m,.082,.133,0,.032,.293,c)
      patch(m,.069,.223,0,soft([[0,.09],[.059,.092],[.196,.021],[.243,-.113],[.156,-.029],[0,0]],1),c)
    }
  })
  g.position.copy(p)
  g.children.forEach((m,i)=>{
    const u=(s.t*.281+i/6)%1
    m.position.set(d*(.261+3.111*u),.197+.218*sin(9.217*u)+.531*u,.073*sin(2*pi*u))
    m.rotation.z=.367*cos(u*8.179)
    m.scale.setScalar(Math.sqrt(arc(u))*w)
  })
}
function sing(s,e,w,d=-1){
  if(w<=0)return
  e.level=Math.max(e.level,w*(.466+.291*sin(s.t*6.273)+.193*cos(4.331*s.t)))
  e.open=e.level>.224
  e.shut=Math.max(e.shut,(.493+.481*sin(s.t*2.173))*w)
  e.tilt+=.129*w*sin(2.44*s.t)
  e.nod-=.174*w
  e.joy=.527*w
  s.after(()=>sounds(s,mouth(e),w,d))
}
function call(o,w){
  lookUp(o,.841*w)
  both(o,.329,1.322,.316,w,'open')
  o.shut=.426*w
}
function circuit(s,d,u){
  // Circle the actual round wall. The entire curved path, including the
  // hidden half, uses one measured stride clock so he exits on the right foot.
  const radius=1.742
  if(u<=0)return
  const a=2*pi*u-1.059
  d.x=X+radius*sin(a);d.z=-.681+radius*cos(a)
  d.yaw=mix(1.01,pi/2+a,ease(u,0,.041))-.798*ease(u,.961,1)
  d.walk={d:u*2*pi*radius,total:2*pi*radius,dir:pi/2+a}
  d.look=-1
  d.focus-=.343
  d.nod-=.158
}
function rider(s){
  const {t,beat,step,over}=s
  tower(s)
  pine(s)
  const horse=person(s,'f',-5.203,-.529,1.328,.812)
  go(horse,-4.151,-.176,over(1,0,.834),1.368)
  horse.nod+=.356*beat(2,.136,.877)+.345*beat(5)+.41*beat(9)
  const d=who(s,'d',-3.292,.817,1.296)
  const riding=1-step(4,1.541,.063)
  if(riding>0)ride(s,horse,d,riding)
  if(riding>0)d.scale=mix(.81,d.scale,riding)
  d.nod-=.173*over(1,.268,.773)
  d.tilt+=.128*beat(3,0,.691)
  d.focus-=.212*beat(3,.134,.673)
  d.joy=.464*over(1,.654,.984)
  go(d,-.071,.174,over(4,.367,1),1.01)
  circuit(s,d,over(5,0,.99))
  d.yaw+=1.638*over(6,.107,.367)
  d.nod-=.294*beat(6,.333,.948)
  d.tilt+=.213*sin(3.723*t)*beat(6,.122,.647)
  const danger=step(7,.684,.375)
  d.surprise=beat(7,.187,.371)
  d.focus+=.346*danger
  const hide=over(7,.347,.897)
  go(d,-2.808,.39,hide,.647)
  d.run=danger
  const peep=over(7,.875,1)+.246*beat(10,.378,.805)
  d.lean+=.326*peep
  d.x+=.216*peep
  d.yaw+=.231*peep
  d.nod-=.234*peep
  d.down+=.127*peep
  d.tilt-=.171*peep
  arm(d,1,.342,1.336,.317,beat(10,0,.569),'open')
  d.joy=.186*over(1,.626,.924)+.622*beat(10,.651,.941)
  const e=princess(s,.139,step(9,.831,3.288))
  sing(s,e,1-over(7,0,.416))
  const u=over(8,.682,1)*(1-step(10,.991,.194))
  const point=lower(s,e,u,.56,step(8,.953,2.96))
  if(t<s.at(7)-.435)return
  const b=who(s,'b',5.413,1.122,-1.206)
  go(b,-.594,1.463,over(7,.017,.937),1.051)
  call(b,beat(8,.071,.794))
  go(b,.478,1.39,over(8,.645,.972),1.444)
  const w=step(9,.472,-.148)
  if(w>0)climb(s,b,point,over(9,.091,.799),w,step(9,1.013,3.156))
  if(!w)staff(s,b,-1,0,1-over(8,.459,.676))
}



function rampion(s,key,p,k,turn=0,pulled=false){
  const g=s.use('rampion '+key,g=>{
    const fold=folds(s.H,.71)
    const root=group(g)
    fold(root,0,0,0,'#ffe1a5',[[-.405,.009],[-.152,.047],[-.015,.078],[.054,.029]])
    for(let j=0;j<6;j++)trim(root,.052*sin(4*j),-.174-.027*j,.016,.011,.184,ivory,.529*sin(4*j))
    const leaves=[]
    for(let i=-3;i<=3;i++){
      const c=['#537b2d','#79a735','#8ab639','#457328'][Math.abs(i)]
      const m=group(g,0,0,.004*i)
      const L=.643+.07*sin(2.819*i)
      patch(m,0,0,0,soft([[-.024,0],[-.069,.251],[-.141,L-.184],[-.157,L-.026],[-.034,L+.012],[0,L-.046],[.054,L+.029],[.157,L-.027],[.143,L-.238],[.049,.219],[.007,0]]),c,(o,a,r,l)=>{
        l('#d1db70',.015,[0,.004],[0,.271],[-.021,L-.168])
        for(let j=0;j<2;j++)l('#cad883',.008,[-.085,.416+j*.09],[0,.342+j*.089],[.083,.39+j*.069])
      },.483*sin(i*2.476))
      leaves.push(m)
    }
    return {root,leaves}
  })
  g.userData.parts.root.visible=pulled
  g.userData.parts.leaves.forEach((m,j)=>{m.rotation.z=(j-3)*.423+.054*sin(4.311*s.now+j*.76)})
  return inFrame(g,...p.toArray(),k,turn)
}
function craving(s){
  const {beat,step,over,t}=s
  const a=person(s,'a',-1.529,.411,.63,1.071)
  const c=person(s,'c',.046,.433,-.491,1.068)
  const walk=over(2,.031,.692)
  go(c,1.487,-.231,walk,1.197)
  c.joy=.493*beat(1)
  c.sad=.399*beat(5)
  both(c,.134,.823,.311,1-step(2,.396,.133),'hold')
  a.joy=.566*(1-walk)
  a.nod+=.136*beat(1,.454,.674)
  point(a,1,.481*beat(2,.138,.656),.239)
  const watch=duration(s,2,3,1.164)
  c.nod+=.291*watch
  c.lean+=.273*watch
  c.yaw-=1.897*step(4,1,.126)
  c.tilt+=.183*beat(4,.261,1)
  both(c,.119,1.061,.286,beat(4,.451,.981)+beat(5,.051,.503),'hold')
  go(a,-.423,.312,over(4,.051,.73),.731)
  a.lean+=.147*beat(4,.542,1)
  a.focus+=.479*beat(5,.337,.917)
  point(c,1,beat(5,.511,.999),.168)
  c.yaw+=1.833*step(6,1.019,.14)
  arm(c,-1,.171,1.229,.273,beat(6,.229,.974),'hold')
  const swallow=beat(6,.581,.718,.316)
  c.nod-=.46*swallow
  c.shut=swallow
  c.down+=.051*swallow
  c.lean-=.18*swallow
  c.yaw-=1.66*step(7,.441,-.052)
  a.nod+=.212*sin(pi*2*over(7,0,.6))
  arm(a,1,.071,1.112,.291,beat(7,0,.721),'hold')
  go(a,-2.997,.682,step(7,2.084,.924),-1.464)
  for(let i=0;i<4;i++){
    const p=s.sight(.676+.066*i,.541,-1.641)
    const k=step(3,1.586,.167+i*.62)
    rampion(s,'window '+i,p,.161+.478*k+.086*arc(k))
  }
}
function plot(s){
  const g=s.use('garden wall',g=>{
    for(let i=0;i<5;i++)for(let j=0;j<3;j++){
      const p=group(g,.857*j-.194*(i%2),.283*i,0)
      block(p,0,0,0,.847,.273,.387,['#474259','#46415c','#413949','#44354e'][(i+2*j)%4])
      trim(p,0,.246,.209,.787,.021,'#605674')
    }
    block(g,.811,1.407,0,2.846,.14,.549,'#554965')
    ivy(g,1,-.164,1.532,.303,1.172,pi,8,'#fac54b')
  })
  inFrame(g,-4.107,floor,-.16,.964,.004,-.162)
  for(let i=0;i<8;i++){
    const x=.744*(i-3.519)+1.063
    rampion(s,'grove '+i,V(x,floor,i%2?1.798:-1.371),.715-.058*sin(2*i))
  }
  for(let i=0;i<6;i++){
    const fire=s.use('gnat '+i,g=>{
      disk(g,0,0,0,.056,.057,'#e59027')
      disk(g,0,0,.021,.037,.038,'#fff591')
    })
    inFrame(fire,-.826+.791*i+.293*sin(.9*s.t+i),.637+.209*sin(2.176*s.t+i),-.309,.717+.313*sin(s.t*3.257+.872*i))
  }
}
function garden(s){
  const {t,progress,over,step,beat}=s
  if(s.plate==='rp_bg_cottage')return lullaby(s)
  plot(s)
  const vault=over(1,.164,.821),lift=ease(vault,.099,.583),land=ease(vault,.588,1)
  const a=person(s,'a',-2.747,.947*vault-.651+.385*land,1.02,1.018)
  a.y+=1.426*(lift-land)+.072*arc(vault)
  a.lean+=.241*arc(vault)
  a.climb=5.913*vault
  a.tuck=arc(vault)
  a.nod+=.209*arc(vault)
  a.down+=.187*arc(land)
  // Plant the palms to push off, release the coping before the hips
  // pass it, then make room for the knees on the garden side.
  const brace=ease(vault,.008,.141)*(1-ease(vault,.243,.397))
  a.yaw-=.956*brace
  a.z+=.275*brace
  a.lean+=.196*brace
  for(const d of sides)grasp(a,d,V(-2.728+.183*d,1.572,.249),brace)
  const come=step(1,1.876,3.427)
  go(a,-1.128,.609,come,1.017)
  const pull=over(2,.129,.322),reach=step(2,.813,-.291)
  const drop=step(4,.936,.264)
  a.down+=.217*reach*(1-pull)
  a.lean+=.953*reach*(1-pull)
  a.nod+=.211*reach
  for(const d of sides)arm(a,d,.083,.794+.037*pull-.069*drop,.439,reach,'hold')
  const magic=over(2,.377,.838)
  a.lean-=.228*magic*(1-drop)
  a.surprise=magic*(1-drop)
  a.sad=.832*drop
  const shock=beat(2,.691,1,.213)
  a.tilt-=.196*shock
  a.nod-=.341*shock
  a.yaw-=.384*magic
  a.focus+=.219*magic
  bend(a,beat(4,.094,.241)+beat(6,.328,.93))
  a.shut=beat(6,.471,.96)
  a.nod+=.086*sin(11.619*t)*beat(4)
  s.after(()=>{
    const pos=between(a)
    const p=V(-.592,.174,.721).lerp(pos,pull)
    rampion(s,'pulled',p,.827,.154+.841*pull+.084*sin(16.842*t)*shock,pull>.067)
    sprinkle(s,'loam',p.x,p.y-.171,p.z,progress(2,.979,.819),'#77432a',11,.341,.523,.642)
  })
  sparks(s,'arrival',V(1.302,1.121,.552),over(2,.339,.997),1.128)
  if(magic>0){
    const b=person(s,'b',1.482,.281,-.81,1.049*magic)
    b.angry=.913-.62*step(5)
    staff(s,b,1,.156*beat(3),magic)
    b.nod+=.221*beat(3,.311,.872)
    point(b,-1,.96*beat(3,.118,.911))
    arm(b,-1,.361,.809,.171,beat(4),'hold')
    arm(b,-1,.549,1.169,.361,beat(5,.023,.404),'open')
    point(b,-1,beat(5,.451,1),.254)
    b.tilt-=.141*beat(5,.631,.989)
    b.joy=.336*step(6,.973)
  }
}
function lullaby(s){
  const {beat,t,step,over}=s
  const rock=Math.max(beat(7,.414,.998),beat(8,0,.347))
  const cradle=s.use('cradle',g=>{
    const fold=folds(s.H,.813)
    for(const d of sides){
      const side=group(g,0,0,d*.396)
      for(let j=-4;j<=4;j++)block(side,j*.164,.041,0,.152,.513+.082*cos(j*1.311),.048,j%2?'#995737':'#7a4527')
      patch(side,0,0,.062,soft([[-.868,.166],[-.436,.032],[0,-.061],[.434,.028],[.85,.142],[.934,.064],[.467,-.079],[0,-.143],[-.482,-.072],[-.951,.041]],1),wood)
      block(side,0,.504,0,1.603,.091,.124,'#572f21')
      for(const a of sides){
        block(side,.773*a,.066,0,.074,.682,.071,wood)
        disk(side,.774*a,.762,.022,.081,.078,'#763f20')
      }
    }
    block(g,0,.197,0,1.564,.247,.782,ivory)
    const wrap=group(g,-.072,.546,0)
    wrap.rotation.z=-1.024
    fold(wrap,0,0,0,'#fbe9c8',[[-.549,.142,.101],[-.351,.242,.231],[.162,.278,.277],[.511,.23,.132],[.597,.116,.087]])
    const baby=group(wrap,0,.338,.11)
    disk(baby,0,0,.106,.231,.223,'#ffd3a4')
    for(const d of sides){
      trim(baby,.087*d,-.023,.129,.069,.016,ink,.089*d)
      disk(baby,.126*d,-.061,.127,.047,.046,'#f99d85')
      disk(baby,.072*d,.176,.134,.126,.053,straw).rotation.z=-d*.287
    }
    disk(baby,0,-.106,.132,.026,.016,'#9d3a3b')
    patch(wrap,0,0,.264,soft([[-.239,.104],[.247,-.061],[.222,-.312],[-.171,-.217]],1),ivory)
    return {baby}
  })
  const x=-.901,z=.536
  const angle=.113*sin(3.531*t)*rock
  inFrame(cradle,x,floor+.145,z,1.21,angle,-.166)
  cradle.userData.parts.baby.position.z=.111+.012*cos(t*4)
  const b=person(s,'b',.533,.541,-1.059,1.135)
  const cook=over(8,.287,.708)
  b.joy=.458
  b.tilt+=.079*sin(3.531*t)*rock
  b.lean+=.219*rock
  b.nod+=.281*(1-cook)
  grasp(b,-1,cradle.localToWorld(V(.761,.758,.343)),rock)
  arm(b,1,.092,1.036,.287,rock)
  go(b,1.043,.286,cook,.909)
  const pot=s.use('boiling oats',g=>{
    block(g,0,0,0,.911,.419,.718,'#8d5232')
    stoneware(g,'#38303c',.679,.586,false).position.y=.399
    disk(g,0,.996,.01,.381,.109,ivory)
  })
  inFrame(pot,1.904,floor,.753)
  const heat=.369+.631*cook
  for(const d of sides)flame(s,'pot '+d,V(1.904+.135*d,.268,1.047),heat)
  steam(s,'milk',V(1.904,1.06,.81),heat,.836)
  if(cook>.001){
    const p=V(1.904+.169*sin(5.504*t),1.057,.781+.086*cos(5.504*t))
    grasp(b,1,V(1.698+.149*sin(5.504*t),1.481,.634+.079*cos(5.504*t)),cook)
    b.nod+=.221*cook
    s.after(()=>cord(s,'stir',wrist(b,1),p,.058,wood))
  }
}




function chamber(s,dusk){
  const p=s.sight(.91,.402,-1.446)
  const g=s.use('bracket',g=>hook(g,0,0,0))
  inFrame(g,...p.toArray(),1.22)
  if(dusk){
    // The last light is still outside the arched window when the prince
    // crosses its threshold. Keep the original shelf, curtain and blue rug.
    const q=s.sight(.786,.509,-1.977)
    const pane=s.use('twilight pane',g=>{
      const aperture=[[.701,.51],[.702,.265],[.705,.223],[.713,.195],[.723,.16],[.747,.12],[.773,.098],[.792,.094],[.811,.103],[.837,.132],[.862,.192],[.87,.256],[.872,.511]]
      const pts=aperture.map(([x,y])=>{
        const p=s.sight(x,y,-1.977).sub(q)
        return [p.x,p.y]
      })
      patch(g,0,0,0,pts,'#f6aa75',(o,a,r,l)=>{
        for(let i=0;i<3;i++)r(['#eda38b','#df7b7c','#9c5276'][i],-1,1.286+.345*i,2,.358)
        o('#ffecba',.337,1.471,.273)
        l('#ae6b76',.743,[-1,.321],[-.386,.761],[.061,.238],[.862,.631])
        l('#553a63',.538,[-1,.177],[-.727,.051],[-.186,.352],[.583,.037],[1,.378])
        r('#38354d',-1,0,2,.131)
      })
    })
    inFrame(pane,...q.toArray())
    dim(s,.096,'#461933')
  }
  return p.add(V(.113,-.082,.126))
}
function hugHair(e,w,side=1){
  arm(e,-side,-.146,1.043,.316,w,'hold')
  arm(e,side,.281,.828,.403,w,'hold')
}
function carpet(s,e,up,tie){
  const z=.965,x=-2.247,y=floor+.044
  const w=[1.283,2.471,1.835]
  for(const i of [0,2,1]){
    const length=w[i],d=i-1
    const g=s.use('ribbon on rug '+i,g=>{
      patch(g,0,0,0,[[0,-.125],[.123,0],[0,.125],[length,.125],[length-.113,0],[length,-.125]],i===1?'#cf2b29':'#b1282b',(o,a,r,l)=>{
        for(const d of sides)l('#ffebbb',.009,[.116,.096*d],[length-.116,.096*d])
      })
    })
    if(i!==1||up===0){
      const hop=s.over(4,.22+.186*i,.42+.186*i)
      inFrame(g,x,y+.149*arc(hop),z+.549*d)
      g.rotation.x=-1.298
      continue
    }
    s.after(()=>{
      const grip=wrist(e,-1)
      const q=V(x+length,y,z).lerp(grip,up)
      g.position.copy(V(x,y,z).lerp(q,ease(up,.4,1)))
      g.scale.x=1-up
      g.rotation.x=-1.298
      if(tie<1){
        const cloth=s.use('floating ribbon',g=>{
          const fold=folds(s.H,.51)
          return {path:bentStrip(fold,g,'#cf2b29',32,()=>.063)}
        })
        const tail=V(x,y,z).lerp(V(q.x-.161,Math.max(y,q.y-.482),q.z),up).lerp(q,.996*tie)
        cloth.userData.parts.path(tail,tail.clone().add(V(.373,0,.021)),q.clone().add(V(-.314,-.411,.247)),q)
      }
      if(tie>0){
        const bow=s.use('new bow',g=>ribbon(g,red,.75))
        const p=e.obj.root.localToWorld(V(.291,1.098,.327))
        inFrame(bow,...p.toArray(),tie,.187)
      }
    })
  }
}
function song(s){
  const {beat,over,step,t}=s
  chamber(s)
  const e=person(s,'e',1.883,-.572,.936,1.277)
  e.lean+=.096*beat(1)
  e.nod+=.219*beat(1)
  e.yaw-=1.356*over(2,0,.478)
  both(e,.141,1.094,.313,beat(2,.275,.936)+beat(3,0,.837),'hold')
  const hum=step(2,1.272,1.131)*(1-over(3,.744,1))
  sing(s,e,hum)
  sing(s,e,over(6,.467,.827))
  arm(e,-1,.559,1.243,.269,beat(4,.068,.45),'open')
  e.yaw-=.249*beat(4,.232,.769)
  e.nod+=.267*over(4,.618,.962)
  go(e,.71,.235,step(4,2.316,1.413),-.647)
  const lean=beat(5,.204,.298,.724)
  sitDown(e,.963*lean)
  e.lean+=.465*lean
  const up=over(5,.258,.464),tie=over(5,.539,.821)
  const lift=step(5,.826,.463)
  const p=V(.224,floor+.049,.965)
  const q=V(e.x+.216,e.y+1.239,e.z+.386)
  const home=step(6,1.962,.166)
  e.nod-=.311*home
  go(e,1.847,-.389,home,.419)
  grasp(e,-1,p.lerp(q,up),lift*(1-home))
  arm(e,1,.309,.833+.221*tie,.367,up*(1-home),'hold')
  e.focus+=.371*up
  e.joy+=.521*beat(5,.633,1)
  drape(s,e)
  carpet(s,e,up,tie)
  if(home>.599)hugHair(e,ease(home,.599,1))
}
function climbPrince(s,abandoned){
  const {step,over,beat,t}=s
  tower(s)
  const d=who(s,'d',-3.526,.127,1.274)
  go(d,-.727,1.269,over(1,.019,.826),1.132)
  const callLine=abandoned?3:2
  const moveLine=abandoned?5:3
  if(abandoned){
    zephyr(s,V(-3.357,2.211,.67),over(2,.074,.971),4.751)
    d.tilt+=.154*beat(2,.219,.824)
  }
  call(d,step(1,1.316,2.647)*(1-over(callLine,.841,.998)))
  const enter=ease(t,s.until(moveLine)-.831,s.at(moveLine+1)-.179)
  const e=abandoned?null:princess(s,.217,enter)
  const u=abandoned?over(4,.225,.873):step(3,1.723,-.652)
  if(u>0||e){
    const point=lower(s,e,u,.543,step(callLine,1.311,.648))
    go(d,.482,1.314,abandoned?over(4,.55,.956):over(3,.036,.263),1.481)
    const grasping=step(moveLine,.579,abandoned?-.163:1.177)
    if(grasping>0)climb(s,d,point,over(moveLine,abandoned?.086:.27,abandoned?.798:.87),grasping,enter)
  }
}
function silk(s,i,p,turn=0,k=1){
  const g=s.use('skein '+i,g=>{
    for(const d of sides)for(let j=0;j<4;j++){
      const shape=group(g,.037*(j-1.5),.013*d,.012*j)
      shape.rotation.z=(j-1.5)*.13
      const a=.154,b=.279
      const bundle=bentStrip(folds(s.H,.667),shape,j%2?'#4886bb':'#87cfeb',16,()=>.026)
      bundle(V(),V(a,.046*d,0),V(.128,b*d,.005),V(0,b*d,0))
      const side=bentStrip(folds(s.H,.667),shape,j%2?'#77b1d3':'#68a3cf',16,()=>.027)
      side(V(),V(-a,.044*d,.007),V(-.148,b*d,.016),V(0,b*d,0))
    }
    block(g,0,-.053,.04,.36,.117,.116,ivory)
    trim(g,0,0,.112,.291,.016,gold)
  })
  return inFrame(g,...p.toArray(),k,turn)
}
function present(s,d){
  const start=s.at(9)
  const eTime=s.t-start
  const w=stepBounce(eTime,0,4.734)
  function stepBounce(u,a,b){return pulse(u,a,b,.184)}
  if(w>0){
    const u=clamp(eTime/4.723)*3
    const f=u%1
    const deliver=arc(ease(f,.079,.714))*w
    d.lean+=.226*deliver
    d.nod+=.137*deliver
    arm(d,-1,.429,.983-.211*deliver,.368,w,'hold')
    arm(d,1,.157,1.101,.368,w,'open')
    if(eTime>=0&&eTime<4.723){
      const i=Math.floor(u)
      const p=V(.052+.059*i,.285+.218*i,1.009)
      const jump=ease(f,.452,.936)
      s.after(()=>{
        const q=wrist(d,-1).lerp(p,jump)
        q.y+=.128*arc(jump)
        silk(s,i,q,-1.379*jump-.087*i,ease(f,0,.131))
      })
    }
    const flick=arc(ease(f,.842,.999))
    dim(s,.169*flick,'#252144')
  }
  for(let i=0;i<3;i++)if(eTime>=(i+1)*4.723/3)silkPile(s,i)
}
function silkPile(s,i){silk(s,i,V(.052+.059*i,.285+.218*i,1.009),-1.379-.087*i)}
function evenings(s){
  if(s.plate!=='rp_bg_room_v2')return climbPrince(s,false)
  const {over,step,beat}=s
  chamber(s,true)
  const outside=1-over(4,.009,.268)
  const e=person(s,'e',.088,.297,-.663,1.428)
  e.yaw+=1.68*over(4,.024,.207)
  e.look+=2*over(4,.024,.207)
  const d=person(s,'d',2.956,-.824,-1.189,1.409)
  go(d,1.18,.274,over(4,0,.416),-.877)
  d.y+=.763*outside
  d.tuck=outside;d.climb=1.176*outside
  d.lean+=.372*outside
  d.nod-=.126*outside
  d.down+=.071*arc(outside)
  const back=over(4,.314,.649)
  go(e,-1.021,.368,back,.976)
  if(back>0&&back<1){e.yaw=1.01;e.look=1}
  const surprise=beat(4,.383,.812,.517)
  startle(e,.786*surprise)
  jump(e,over(4,.333,.587),.109)
  both(e,.319,1.292,.331,beat(5,.058,.542),'open')
  e.surprise=Math.max(surprise,beat(5))
  e.tilt+=.181*beat(5,.411,.949)
  bend(d,arc(over(6,.018,.319)),.923)
  arm(d,-1,.068,1.081,.258,beat(6,.226,.603),'hold')
  point(d,1,beat(6,.656,.926),.194)
  e.nod+=.131*sin(7.314*s.t)*beat(7,.014,.303)
  e.joy=.831*step(7)
  d.joy=.532*step(6)
  both(e,.199,.963,.279,beat(7,.279,.821),'hold')
  pat(d,-1,over(8,.03,.574))
  both(d,.568,1.07,.273,beat(8,.627,.911),'open')
  present(s,d)
  e.nod+=.183*beat(9,.114,.957)
  e.lean+=.147*beat(9,.104,.931)
  const story=over(10,.318,.645)
  hugHair(e,.796*beat(10,.074,.417),-1)
  pat(e,1,over(10,.547,.849))
  d.tilt-=.149*arc(story)
  d.nod+=.101*beat(10,.533,.971)*sin(s.t*5.398)
  drape(s,e,-1)
}



function hang(s,p,k){
  const a=p.clone().add(V(-.239,-.48,.074)),b=p.clone().add(V(-.173,-1.014,.093))
  const c=p.clone().add(V(.218,-.86,.14)),d=p.clone().add(V(.194,-.372,.072))
  braid(s,'loop over iron',[p,a,b,c,d,p.clone().add(V(.098,-.075,.012)),p.clone().add(V(-.213,-.273,.219)),p.clone().add(V(-.314,-1.118,.222))],k)
}
function sever(s,e,b,p,draw,close,fall,take){
  const contact=V(-.169,1.521,.926)
  const target=contact.clone().add(V(-.38,-.033,-.039))
  grasp(b,1,target,draw)
  s.after(()=>{
    const start=head(e,-.304,-.149,.032)
    const hand=wrist(b,1)
    const turn=1.079*(1-draw)
    const joint=hand.clone().add(V(.212*cos(turn),.212*sin(turn),.024))
    if(draw>0){
      const scissors=s.use('snip',g=>{
        const halves=[]
        for(const d of sides){
          const m=group(g,0,0,d*.016)
          patch(m,0,0,0,[[-.182,.028],[-.178,-.018],[.413,-.018],[.47,.026],[.332,.053],[.104,.039]],d<0?'#8f8a89':'#d5dad7',(o,a,r,l)=>l(ivory,.013,[-.011,.006],[.383,.004]))
          const hole=group(m,-.177,-.027,0)
          hole.scale.set(1.19,.75,1)
          const ring=bentStrip(folds(s.H),hole,iron,24,()=>.023)
          ring(null,null,null,null,(u,v)=>v.set(.083*cos(u*pi*2),.083*sin(u*pi*2),.001))
          halves.push(m)
        }
        disk(g,0,0,.059,.039,.043,gold)
        return {halves}
      })
      inFrame(scissors,...joint.toArray(),ease(draw,0,.371),turn)
      scissors.userData.parts.halves.forEach((m,i)=>{m.rotation.z=(i?1:-1)*(.44-.48*close)})
    }
    const snipped=close>=.898
    const knot=snipped?contact.clone():V(e.x-.476,1.493,.641).lerp(contact,draw)
    const cutEnd=V(-.339,.177,1.016)
    knot.lerp(cutEnd,fall)
    knot.y+=.172*arc(fall)
    const points=[knot,V(mix(knot.x,.014,.341),mix(knot.y,.224,.449),.989),V(.06,.239,.959),V(-.021,.164,1.254),V(-.353,.158,1.334),V(-.486,.169,1.465),V(-.315,.118,1.526)]
    if(!snipped)points.unshift(start)
    if(take>0){
      const over=p.clone()
      for(const [i,v] of points.entries()){
        const u=i/(points.length-1)
        const x=[0,-.239,-.173,.184,.107,.011,-.314][i]
        const y=[0,-.48,-1.014,-.78,-.347,-.126,-1.118][i]
        const a=ease(take,.056*u,.966+.032*u)
        v.lerp(over.clone().add(V(x,y,.037*i)),a)
        v.y+=arc(a)*(.664+u*.487)
        v.z+=arc(a)*1.019
      }
    }
    braid(s,'severed',points,1.163-.263*take)
    if(snipped&&close>.999)halo(s,'snip',contact.clone().add(V(0,0,.271)),ease(fall,0,.527),butter,5,.341)
  })
}
function shears(s){
  const {step,over,t,beat,progress}=s
  if(s.plate==='rp_bg_field_v2'){
    const e=person(s,'e',.927,.657,-.613,1.077)
    e.cropped=true
    e.cry=e.sad=step(7,1.233,1.431)
    e.shut=e.sad*(.434+.421*cos(4.093*t))
    e.tilt=-.141*beat(7,0,.703)
    e.nod+=e.cry*(.334+.057*sin(11.114*t))
    arm(e,-1,.412,1.355,.211,beat(7,.016,.497),'open')
    both(e,.242,1.313,.327,step(7,.679,2.843),'hold')
    sparks(s,'arrival on heath',V(e.x,1.124,1.204),progress(7,1.154,-.276),1.057)
    flutter(s,'pale',-2.968+.461*sin(t),2.611+.226*cos(t*2),-.689,.527,sky)
    return
  }
  const p=chamber(s)
  const e=person(s,'e',.866,.33,-.648,1.219)
  const b=person(s,'b',-1.921,.394,.716,1.181)
  lowTable(s,'spool table',2.714,.091,1.239,.734)
  for(let i=0;i<3;i++)silk(s,i,V(2.496+i*.209,1.013+.244*(i===1),.153),-1.497+i*.154,.828)
  const ask=over(2,.061,.794)
  e.nod+=.226*beat(2,.134,.577)
  e.tilt+=.178*beat(3,.196,.977)
  e.joy=.464*(1-step(4))
  arm(e,-1,.549,.782+.267*ask,.273,beat(2,.456,1),'open')
  for(const d of sides)arm(e,d,.42,1.113+d*.179*cos(5.719*t),.294,beat(3,.314,.86),'open')
  const anger=step(4,.423,-.117)
  b.angry=anger
  const shock=beat(4,.054,.41)
  b.surprise=shock
  b.nod-=.194*shock
  b.lean-=.141*shock
  b.tilt+=.083*beat(5,.011,.694)*sin(21.616*t)
  point(b,1,beat(4,.412,.99))
  const approach=over(5,.121,.638)
  go(b,-1.231,.43,approach,.458)
  b.focus+=.261*approach
  const shut=step(6,.227,2.351)
  const snip=shut>=.898
  const draw=over(5,.357,.913)*(1-step(6,.742,3.081))
  const fall=step(6,.638,2.541)
  const take=step(6,1.396,3.346)
  const tap=beat(6,.519,.604,.391)
  staff(s,b,-1,tap,1,tap*.479)
  b.nod+=.209*arc(fall)
  b.lean+=.091*draw
  b.lean-=.122*tap
  e.nod-=.103*draw
  e.surprise=step(5,.711,2.911)
  e.cropped=snip
  const recoil=step(6,.65,2.54)
  e.x+=.216*recoil
  e.lean-=.166*arc(recoil)
  e.down+=.047*arc(recoil)
  e.sad=.669*recoil
  both(e,.327,1.322,.343,step(5,.867,2.448),'open')
  e.nod+=.32*fall
  e.shut=arc(recoil)
  const vanish=over(6,.728,.94)
  e.scale*=1-vanish
  e.y+=.647*vanish
  b.focus-=.216*vanish
  b.sad=.262*vanish
  sparks(s,'travel',V(e.x,1.034,1.016),over(6,.615,1),1.237,23)
  sever(s,e,b,p,draw,shut,fall,take)
}

function zephyr(s,p,u,len=0){
  if(u<=0||u>=1)return
  const wind=s.use('breeze',g=>{
    for(const d of sides){
      const strip=group(g)
      patch(strip,0,0,0,soft([[-1.144,.291],[-.764,.239],[-.338,.13],[.036,-.041],[.43,-.124],[.73,-.083],[.884,.039],[.873,.17],[.776,.202],[.669,.167],[.633,.111],[.713,.127],[.784,.105],[.756,.014],[.61,-.041],[.379,-.049],[.136,.039],[-.221,.17],[-.683,.274]],1),d<0?'#a0d6ed':ivory)
    }
    for(let j=0;j<4;j++)patch(g,0,0,0,leaf(.131,.243),['#f4d36c','#916849','#de8746','#779444'][j])
  })
  inFrame(wind,p.x+len*u,p.y+.312*sin(u*7.81),p.z,.111+.881*Math.sqrt(arc(u)),.117*sin(u*pi*4))
  wind.children.forEach((m,j)=>{
    if(j<2){m.position.y=.102*j;m.position.x=.251*j;m.rotation.z=-.098*j}
    else{
      const a=j*2.412+22.871*u
      m.position.set(.927*sin(a)+.216*j,.223*cos(a)+.226*sin(a*1.477),.372*cos(a))
      m.rotation.z=a
    }
  })
}
function fallSoftly(s){
  const {over,step,beat}=s
  const u=over(7,0,.826)
  const descend=over(7,.109,.852)
  const swing=sin(u*2*pi)
  const d=who(s,'d',mix(X-.167,-.692,u)-.536*swing,.638+.645*arc(u),-.297-.726*arc(u),mix(2.774,floor,descend)+.283*arc(u))
  d.wind=1-descend
  d.lean-=.343*(1-descend)
  d.tilt+=.273*swing
  d.surprise=.826*(1-descend)
  d.leap=1-ease(descend,.73,1)
  d.shut=beat(7,.067,.373)
  both(d,.654,.928+.165*swing,.261,1-ease(u,.767,1),'open')
  const cushion=arc(over(7,.746,.962))
  d.down+=.248*cushion
  d.lean+=.318*cushion
  d.nod+=.314*cushion
  zephyr(s,V(d.x-.154,d.y+.341,d.z+.694),over(7,0,.91))
  sprinkle(s,'soft landing',-.691,floor,d.z,s.progress(7,1.447,5.16),jade,9,.347,1.262)
  const g=s.use('meadow grass',g=>{
    for(let i=0;i<17;i++){
      const c=i%2?'#718e41':'#58843c'
      const h=.242+.077*sin(5.887*i)
      patch(g,(i-8)*.137,0,.043*cos(i),leaf(.143,h),c).rotation.z=.629*sin(i*2.151)
    }
  })
  inFrame(g,-.663,floor,1.219)
  g.scale.y=1-.647*cushion
  d.sad=step(8)
  d.nod+=.293*step(8,1.133)
  d.yaw+=1.173*beat(8,.056,.413)
  lookUp(d,beat(8,.023,.313))
  go(d,-1.833,.512,over(8,.455,1),-1.042)
}
function empty(s){
  const {t,over,beat,step}=s
  if(s.plate==='rp_bg_forest_night_lb'){
    const d=person(s,'d',-2.143,.612,-.863,.908)
    go(d,-2.972,.61,over(9,.012,.274),-.951)
    const turn=over(9,.276,.496)
    d.yaw+=1.995*turn
    d.look=-1+2*turn
    go(d,-.837,.334,over(9,.54,.99),1.174)
    go(d,2.849,.326,over(10,0,1),1.152)
    d.sad=.916
    d.lean+=.116
    d.nod+=.299+.041*cos(t*4.633)-.429*arc(turn)
    d.down+=.038*beat(10,.084,.914)*(.53+.465*cos(11.622*t))
    d.wind=.093
    return
  }
  if(s.plate==='rp_bg_room_v2'){
    const p=chamber(s,true)
    hang(s,p,1.142)
    const d=person(s,'d',1.662,.066,-.776,1.417)
    const b=person(s,'b',-1.018,.329,.826,1.326)
    startle(d,beat(6,0,.275))
    d.sad=step(6,.844,1.224)
    d.lean-=.134*step(6,.745,2.663)
    b.angry=.817
    b.nod+=.144*beat(6,.189,.558)
    point(b,1,beat(6,.083,.42))
    const cast=over(6,.711,.863)
    staff(s,b,-1,.341*cast,1,cast)
    arm(b,1,.621,1.353,.344,cast,'open')
    d.wind=cast
    d.tilt-=.229*cast
    d.y+=.364*cast
    zephyr(s,V(-.763,.943,.863),over(6,.756,1),3.07)
    return
  }
  if(t<s.at(6))return climbPrince(s,true)
  tower(s)
  fallSoftly(s)
}
function meadow(s){
  for(const d of sides){
    for(let i=0;i<6;i++){
      const c=['#df6689','#ef9f35',ivory,'#d84236',sky,'#f4b424'][i]
      flower(s,'daisy '+d+' '+i,V(d*(3.044+.311*i),floor,1.656+.244*sin(i*3.186+d)),.437+.142*cos(i*1.364),i%2?'cosmos':'daisy',c,1,1)
    }
  }
  flutter(s,'blue',-2.384+1.052*sin(s.t),2.797+.247*sin(1.379*s.t),-.55,.619,sky)
}
function home(s){
  const {over,step,beat,t}=s
  if(s.plate==='rp_bg_garden_night_lb_glow'){
    plot(s)
    const b=person(s,'b',2.752,.177,-1.051,1.054)
    go(b,.379,.501,over(10,0,.774),-.421)
    b.sad=.534*(1-step(10,.71,1.828))
    const pause=over(10,.562,.985)
    b.nod+=.211*pause
    b.lean+=.277*pause
    staff(s,b,1)
    arm(b,-1,.388,.879,.229,pause,'open')
    rampion(s,'last',V(-.197,floor,.91),.537+.422*pause)
    return
  }
  meadow(s)
  const d=person(s,'d',-4.621,.451,1.184,1.019)
  const e=person(s,'e',2.986,-.753,-.691,1.074)
  e.cropped=true
  go(e,1.712,.051,over(2,.138,.739),-.984)
  const heard=step(3,.939,.557)
  e.focus-=.146
  const listen=beat(3,.211,.928)
  const singNow=step(2,1.063,.722)*(1-step(5,.823,-.152))
  both(e,.136,1.071,.31,singNow,'hold')
  sing(s,e,singNow)
  go(d,-2.784,.206,over(1,.016,.991),-.711)
  d.sad=.886*(1-heard)
  d.nod+=.342*(1-heard)
  d.lean+=.157*(1-heard)
  d.yaw+=1.794*heard
  d.tilt-=.187*listen
  arm(d,-1,.443,1.316,.23,listen,'open')
  d.surprise=.722*beat(4,.018,.317)
  d.nod-=.131*heard
  d.focus+=.149
  const run=over(4,.121,.931)
  go(d,.012,.46,run,.997)
  d.run=arc(run)
  arm(d,1,.601,1.117,.267,beat(5,.041,.442),'open')
  e.surprise=.842*beat(5,.16,.951)
  e.lean-=.118*e.surprise
  const joy=step(6,1.121)
  const approach=over(6,.057,.709)
  go(e,1.174,.444,approach,-.991)
  e.run=arc(approach)
  both(e,.364,1.085,.429,beat(6,.174,.701),'open')
  both(d,.303,1.012,.397,beat(6,.131,.632),'open')
  d.joy=.449*run+.364*joy-.42*beat(7,.19,.77)
  e.joy=.867*joy
  jump(e,over(6,.7,1),.098)
  arm(d,-1,.154,1.131,.237,beat(7,.057,.533),'hold')
  const join=step(8,1.477,1.711)
  const leave=over(9,.063,.979)
  const turn=step(9,.794,-.449)
  e.yaw+=2.169*turn
  for(const o of [e,d]){
    go(o,o.x+2.872,o.z-.723,leave,1.188)
    const walking=arc(leave)
    o.yaw-=.699*walking
    o.tilt+=.087*sin(4.662*t)*walking
  }
  weather(s,'cherry',step(8,1.824,-.229),null,.608,36)
  if(join>0){
    const p=V(.5*(d.x+e.x),1.036+.061*sin(3.513*t),.5*(d.z+e.z)+.231)
    grasp(d,1,p,join)
    grasp(e,-1,p,join)
  }
}


// This older reading supplied only the voices. Set the short shelf
// sounds on those original lines, including the single closing of the snips.
play.score=D=>{
  const fx=foley(D)
  fx(1,3,'rustle_1',.503,.103)
  fx(1,6,'gulp',3.057,.164,1.087)
  fx(2,1,'paper_down',2.056,.139)
  fx(2,1,'step_grass',3.064,.14)
  fx(2,2,'cork',1.005,.184)
  fx(2,2,'pop_out',2.683,.191)
  fx(2,8,'bubbles',4.262,.142)
  fx(3,1,'knock',4.394,.195)
  fx(3,2,'whistle_up',1.473,.162,.794)
  fx(3,4,'tap',1.261,.169)
  fx(3,6,'el_swallow_chirp',.191,.216,1.083)
  for(const dt of [2.394,3.708])fx(3,6,'hop',dt,.114)
  for(const [page,line,down,climb,up] of [[4,3,2.446,5,7],[6,8,4.386,9,10],[7,3,-.334,3,0],[9,4,1.096,5,0]]){
    fx(page,line,'harp_gliss',down,.093,page===4?.883:1.137)
    for(const x of page===4?[.94,3.003,5.058,7.182,9.314]:page===7?[1.907,3.116,4.337]:[.653,2.371])fx(page,climb,'creak',x,.083,1.219)
    if(up)fx(page,up,'swish',page===4?2.744:.37,.141)
  }
  fx(5,5,'paper_down',1.396,.127)
  fx(5,5,'ding_glock',3.587,.106)
  fx(6,1,'horse_hooves_1',-.307,.114,1.229)
  fx(6,4,'horse_neigh_1',.366,.137)
  fx(6,7,'rustle_1',1.556,.107,1.201)
  fx(7,4,'paper_down',1.023,.163)
  for(const dt of [1.198,2.799,4.363])fx(7,9,'tap',dt,.176)
  fx(8,6,'chop',2.494,.354,1.164)
  fx(8,6,'paper_down',3.06,.16)
  fx(8,6,'knock',5.709,.18)
  fx(8,6,'swish',7.314,.19)
  fx(9,2,'swish',1.122,.122,.639)
  fx(9,7,'swish',.141,.153,.677)
  fx(9,7,'step_grass',5.143,.166)
  for(const dt of [.446,1.891,3.117])fx(9,10,'step_grass',dt,.131,.926)
  fx(10,8,'rustle_1',.382,.119)
}
