import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'

import {spread,bedsteadAt,nearBed,farBed} from './bedside.js?v=tales29'
import {cottage,doorX,doorY,doorZ} from './cottage.js?v=tales29'
import {brush} from '../cottage-wolf.js?v=tales29'
import {bloom,lobes,petalInk,carry,hamper,snack,stowed} from './basket.js?v=tales29'
import {T,cut} from '../paper.js?v=tales29'

export default function play(s){
  const scene=[null,errand,promise,trail,wolf,flowers,shortcut,visit,gulp,rescue,stones,tea][s.page]
  scene(s)
  if(s.page===9||s.page===10)interleaf(s,s.page===9?s.sc.tOut:s.sc.tIn)
}
// A change of time in the very same room. One blank endpaper, with
// the border of the flower pots, passes between the hug and the errand.
function interleaf(s,edge){
  const t=s.t-edge
  if(Math.abs(t)>=.893)return
  const p=s.sight(.5,.5,2.947)
  const width=2*s.sight(1,.5,p.z).x
  const h=.82*width
  const u=ease(t,-.893,.893)
  const page=s.use('flowered interleaf',g=>{
    const fold=width*.623
    board(g,0,-h*.5,0,2*fold,h,'#f6dfad',(o,a,r,l)=>{
      for(const d of sides){
        r('#b07246',d*(fold-.111),0,.027,h)
        r('#e3b96b',d*(fold-.174),0,.038,h)
        for(let j=-5;j<=5;j++){
          const p=d*(fold-.439),y=h/2+.55*j
          l('#849043',.018,[p-.061,y-.334],[p+.055,y-.008],[p-.067,y+.289])
          o('#7a8f3c',p+.055,y+.154,.11,.041,.671)
          o('#8a953c',p-.081,y-.126,.093,.049,.317)
          for(let i=0;i<5;i++)o(petalInk[(j+6)%3],p+.066*sin(i*2*pi/5),y+.068*cos(i*2*pi/5),.042,.061,-i*2*pi/5)
          o('#fca12a',p,y,.049)
        }
      }
      for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++){
        const x=1.169*j+.391*i,y=h/2+1.467*i
        for(let k=0;k<6;k++){
          const q=k*pi/3
          o('#e6c692',x+.145*cos(q),y+.145*sin(q),.13,.068,q)
        }
        o('#e6c692',x,y,.066)
      }
    })
  })
  inFrame(page,(.5-u)*width*2.931,p.y,p.z,1,.121+.039*arc(u))
  page.quaternion.copy(s.H.camera.quaternion)
  page.rotateZ(.116)
  page.rotateY(.105*arc(u))
}
play.width=n=>[0,7.724,9.307,10.41,10.02,10.29,9.806,9.806,9.806,9.806,9.806,9.806][n]
// The handle, its contents and the child's hand cross the same seam.
play.cross=(m,cast,t,event,u)=>{
  const o=cast.get('a')
  if(!o||event.to.idx>5||event.to.idx<2)return
  if(m.name==='willow basket'){
    const a=wrist(o,event.to.idx===2?1:-1)
    m.position.copy(a.lerp(wrist(o,-1),ease(u,.212,.78)))
    o.basket=m
  }
  if(o.basket&&m.name.startsWith('snack '))m.position.copy(stowed(o.basket,Number(m.name.slice(-1))))
}
play.prepare=staging=>{
  Object.assign(staging.pads,{
    'R01_errand:3':{post:.765},'R01_errand:4':{post:.674},
    'R02_promise:4':{post:.569},'R05_flowers:3':{post:1.041},
    'R06_shortcut:4':{post:.48},'R07_granny:4':{post:.343},
    'R08_gulp:1':{post:.555},'R09_hunter:5':{post:.453},
    'R10_stones:2':{post:.749},'R10_stones:5':{post:.753}
  })
}
const carmine='#ed2822',ruby='#a42028',wheat='#e19c40',cream='#fff3d9',pine='#235e46',hazel='#754528',blue='#459edd',yellow='#ffd439',lavender='#b788d3',violet='#744278',blush='#ff9a91'
function herbs(s,at,k,index){
  const g=s.use('kitchen herbs '+index,g=>{
    const stalk='#567739'
    for(let j=0;j<6;j++){
      const a=group(g)
      a.rotation.z=(j-2.5)*.247
      trim(a,0,-.254,0,.025,.511,stalk)
      const m=j%2?'#799745':'#356b40'
      for(let i=0;i<4;i++)for(const d of sides){
        const leaflet=patch(a,0,-.084-.093*i,.019,leaf(.065,.187),m)
        leaflet.rotation.z=d*2.51
      }
    }
    for(let i=-1;i<=1;i++){
      const a=group(g,.072*i,-.184,.11)
      a.rotation.z=i*.302
      trim(a,0,-.16,0,.035,.32,'#ad8552')
      const paper=i>0?'#f5ad46':'#ffefcc'
      patch(a,0,-.394,.014*i,soft([[.022,.133],[.064,.086],[.136,.018],[.098,-.119],[0,-.142],[-.111,-.106],[-.129,.007],[-.038,.089],[0,.246]],2),paper,(o,a,r,l)=>{
        for(const d of sides)l('#bc864e',.006,[0,.14],[.061*d,.006],[.018*d,-.144])
      })
    }
    for(let i=0;i<3;i++)trim(g,0,-.033*i,.127,.183,.029,i===1?hazel:wheat,.1*(i-1))
  })
  inFrame(g,...at.toArray(),k)
  g.rotation.z=.071*sin(1.131*s.now+index)
}
function cupboard(s){
  const g=s.use('low kitchen bench',g=>{
    for(const x of sides)for(const z of sides)block(g,.742*x,0,.192*z,.071,.422,.071,hazel)
    block(g,0,.396,0,1.811,.076,.531,'#ab5e36')
    board(g,0,.474,.281,1.794,.56,cream,(o,a,r,l)=>{
      for(let i=-7;i<=7;i++)r('#cb2a2459',i*.123,0,.044,.56)
      for(let i=0;i<5;i++)r('#cb2a2452',-.9,i*.123,1.8,.046)
    }).rotation.x=-pi/2
    patch(g,0,.469,.284,soft([[-.906,.004],[.906,.004],[.914,-.127],[.798,-.096],[.671,-.136],[.395,-.114],[.176,-.137],[.047,-.107],[-.274,-.138],[-.571,-.112],[-.727,-.128],[-.917,-.102]],1),cream,(o,a,r,l)=>{
      for(let i=-7;i<=7;i++)r('#c22a26ab',i*.123,-.172,.048,.186)
      r('#c22a2685',-.91,-.074,1.836,.04)
    })
  })
  inFrame(g,.171,floor,.798)
}
function pageWindow(s,key,file,left,top,right,bottom,z,view=[0,0,1,1]){
  // Fold out a second engraved panel. It has its own ink even when
  // seeking here before the large set has ever been on stage.
  const g=s.use('fold-out '+key,g=>{
    const [u,v,U,V2]=view,p=s.sight(left,bottom,z),q=s.sight(right,top,z)
    const xy=[[left,bottom],[right,bottom],[right,top],[left,top]]
    const a=xy.flatMap(([x,y])=>s.sight(x,y,z).sub(p).toArray())
    const geo=new T.BufferGeometry()
    for(const [n,data,k] of [['position',a,3],['uv',[u,1-V2,U,1-V2,U,1-v,u,1-v],2],['color',new Array(12).fill(1),3]])geo.setAttribute(n,new T.Float32BufferAttribute(data,k))
    geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
    const surface=new T.Mesh(geo,s.world.cutMaterial(file));g.add(surface)
    surface.receiveShadow=true
    g.position.copy(p)
    return {p,q}
  })
  return g
}
function distant(s,u){
  if(u<.001)return
  const z=-2.287
  const panel=pageWindow(s,'distant cottage','rh_bg_cottage_v2',.782,.05,.938,.399,z,[.23,.081,.76,.808])
  const {p,q}=panel.userData.parts
  const cross=s.use('kitchen window',g=>{
    const w=q.x-p.x,h=q.y-p.y
    for(let i=0;i<3;i++){
      trim(g,w*(i-1)/2,h/2,0,.045,h+.061,cream)
      trim(g,0,i*h/2,.01,w+.068,.047,cream)
    }
    trim(g,0,0,.017,w+.178,.085,wheat)
  })
  cross.position.set((p.x+q.x)/2,p.y,z+.048)
  const fold=(1-u)*1.545
  panel.rotation.x=fold;cross.rotation.x=fold
  for(let j=0;j<3;j++){
    const phase=(.472*s.t+j/3)%1
    const cloud=s.use('hill smoke '+j,g=>disk(g,0,0,0,.043,.03,cream))
    const c=V(.309*(q.x-p.x)+.088*phase,.81*(q.y-p.y)+phase*.27,0)
    inFrame(cloud,...panel.localToWorld(c).toArray(),sin(phase*pi)*u)
  }
}
function errand(s){
  const {step,over,beat,t,span}=s
  cupboard(s)
  herbs(s,s.sight(.147,-.011,-.911),1.42,1)
  herbs(s,s.sight(.946,-.02,-.899),1.14,2)
  const offer=over(1,.29,.766),take=over(1,.661,1),lower=step(2,.94,-.46),scold=beat(2,.381,.926)
  const pass=over(3,.02,.2),toward=over(4,-.093,.151),look=over(5,0,.341)
  const mother=s.actor('b',-.974,.174,.487)
  const girl=s.actor('a',.179,.253,-.421)
  const hood=over(4,.198,.497),attend=beat(4,.161,.549,.61)
  const pivot=over(4,.746,1.039)
  const spin=sin(pi*pivot)
  girl.hood=hood
  girl.spin=spin
  const share=V(mix(-.626,-.354,offer)+.099*take+.014*lower,1.135+.082*arc(offer)-.061*take-.021*lower,.638+.068*offer+.065*lower)
  const basket=hamper(s,share,.862,-.061*arc(offer),-.129*(1-take),0,false)
  const ask=beat(2,.426,.684)
  const pointTo=beat(2,.746,.951)
  mother.look=.701+.16*scold
  mother.sad=.746*ask
  mother.nod+=.214*offer-.068*lower+.114*ask-.184*look
  mother.lean+=.132*offer-.114*lower
  girl.nod+=.194*offer-.353*lower+.411*pass
  girl.tilt+=.116*scold-.089*beat(1,.462,.722)
  girl.sad=.638*ask
  girl.look=-.796+.791*pass+1.004*look
  girl.yaw+=.459*pass
  const hold=1-ease(t,span(1,.732),span(1,.945))
  grasp(mother,1,share.clone().add(V(-.046,0,0)),hold)
  grasp(girl,-1,share.clone().add(V(.025,0,0)),over(1,.447,.736)*(1-over(2,.183,.377)))
  arm(girl,1,.216,1.117,.258,beat(2,.249,.795),'hold')
  arm(mother,-1,.163,1.075,.269,ask,'hold')
  point(mother,1,pointTo,-.192)
  // The three catches are at different heights. Over the handle she
  // lets go, and each of the three pieces drops the last few centimetres.
  for(let i=0;i<3;i++){
    const mid=s.at(3)+.946+i*1.913
    const graspAt=ease(t,mid-.516,mid),toBasket=ease(t,mid+.051,mid+1.019),drop=ease(t,mid+1.015,mid+1.282)
    const touch=graspAt*(1-ease(t,mid+1.036,mid+1.366))
    const target=stowed(basket,i)
    const from=V([.172,.457,.724][i],[.677,.751,.692][i],.736)
    const p=from.lerp(target,toBasket)
    p.y+=.243*arc(toBasket)+.208*toBasket*(1-drop)
    p.z+=.006*arc(toBasket)
    const snackG=snack(s,i)
    const turn=toBasket*touch
    girl.nod+=.115*touch-.122*turn
    girl.yaw+=(.237+.185*i)*touch-(.827+.177*i)*turn
    girl.down+=.099*touch*(1-toBasket)
    girl.lean+=.355*touch-.101*turn
    girl.look+=.923*touch-1.946*turn
    girl.twist=(girl.twist||0)+.391*sin(girl.yaw)*touch
    girl.tilt-=.047*touch
    mother.tilt+=.146*touch
    mother.nod+=.063*arc(drop)
    const right=graspAt*(1-ease(t,mid+.442,mid+.833))
    const left=ease(t,mid+.141,mid+.454)*(1-ease(t,mid+1.038,mid+1.367))
    const ray=V(.06,.033,-.066),palm=V(-.009,.033,-.076)
    grasp(girl,1,p.clone().add(ray),right)
    grasp(girl,-1,p.clone().add(palm),left)
    s.after(()=>{
      const actual=wrist(girl,1).sub(ray).lerp(wrist(girl,-1).sub(palm),ease(t,mid+.419,mid+.49))
      const where=ease(t,mid,mid+.09)*(1-ease(t,mid+1.015,mid+1.093))
      inFrame(snackG,...p.lerp(actual,where).toArray(),.724,.158*arc(toBasket)+[.225,.041,-.113][i]*drop)
    })
  }
  const shift=step(4,.92,-.756)
  go(mother,-.757,.112,shift,.617)
  const duck=beat(4,.126,.499,.761)
  girl.down+=.135*duck;girl.lean+=.263*duck
  girl.nod+=.14*duck-.299*toward+.233*spin-.337*look
  girl.shut=.949*duck
  girl.joy=beat(4,.486,.939)+.67*beat(5,.625,.978)
  go(girl,1.633,.604,over(4,.538,.749),.052)
  girl.yaw+=2*pi*pivot+1.013*look
  girl.focus+=.889*look
  girl.nod-=.159*look
  mother.focus+=.559*look+.123*scold
  girl.look=mix(girl.look,.928,look)
  mother.nod-=.273*attend
  mother.tilt+=.156*attend
  mother.joy=.873*beat(4,.527,.878)
  const away=step(4,1.108,3.638)
  go(mother,-1.263,.13,away,.583)
  mother.yaw=mix(mother.yaw,.611,arc(away))
  mother.look=mix(mother.look,1,arc(away))
  arm(mother,-1,.156,1.052,.24,attend,'hold')
  s.after(()=>{
    if(attend){
      const seam=girl.obj.cap.grip.getWorldPosition(V())
      grasp(mother,1,seam,attend)
      mother.obj.pose(s.now,mother)
    }
  })
  both(girl,.648,1.125,.215,spin,'open')
  arm(mother,1,.153,1.069,.226,beat(4,.684,.971),'hold')
  point(mother,1,beat(5,.144,.837),.248)
  distant(s,over(5,.132,.433))
}

// The two hands are different sizes. Register the crooks in the actual
// hand cuts after the shoulders settle, in both the first and last vows.
function pinky(s,older,child,p,w,snap,adult=1,seated=false){
  if(w<=0)return
  const pairs=[[older,adult],[child,-adult]]
  function hook(o,d,v,from){
    if(from)grasp(o,d,from.clone().lerp(v,w))
    else grasp(o,d,v,w)
    o.signs[d<0?0:1]='promise'
  }
  if(!seated)for(const [o,d] of pairs)hook(o,d,p.clone().add(V(-d*.052,-.114,.021)))
  s.after(()=>{
    for(const [o,d] of pairs){
      const from=seated?wrist(o,d):null
      if(from){
        hook(o,d,p.clone().add(V(-d*.052,-.114,.021)),from)
        o.obj.pose(s.now,o)
      }
      const hand=o.obj.rig.limbs[d<0?0:1]
      const finger=hand.gesture.cards.promise
      const offset=finger.localToWorld(V(.024,.117,0)).sub(wrist(o,d))
      hook(o,d,p.clone().sub(offset).add(V(0,0,.011*d)),from)
      o.obj.pose(s.now,o)
    }
    if(snap>0&&snap<1)halo(s,'pinky',p.clone().add(V(0,.035,.073)),snap,yellow,6,seated?.197:.28)
  })
}
function wild(s,key,x,y,z,k,tilt=-.062){
  const g=s.use('hedgerow '+key,g=>{
    for(let i=-4;i<=4;i++){
      patch(g,0,0,-.027-.009*i,leaf(.257,.647+.135*cos(3*i)),['#204e39','#578137','#74933e'][Math.abs(i)%3],(o,a,r,l)=>{
        l('#b2b75b',.01,[0,.05],[0,.682])
      }).rotation.z=.299*i
    }
    for(let i=-1;i<=1;i++){
      const m=group(g,.111*i,.047,.003+.043*i)
      trim(m,0,.236,0,.024,.512,fern)
      patch(m,0,.489,.03,lobes(7,.091,.048),[cream,carmine,yellow][i+1],o=>o(wheat,0,0,.049))
      m.rotation.z=i*.395
    }
  })
  inFrame(g,x,y,z,k,tilt+.024*sin(2.214*s.now))
}
function promise(s){
  const {t,over,beat,step,progress}=s
  const call=beat(1,.17,.813,.557),listen=over(1,.439,.91),warning=over(2,.04,.483)
  const mother=s.actor('b',-1.076,.225,.634)
  const girl=s.actor('a',.195,.292,mix(.871,-.79,listen))
  wave(mother,1,s.progress(1,2.277,.47))
  mother.sad=.501*beat(2,.286,.916)
  mother.nod+=.226*listen-.093*call+.061*sin(4.782*t)*beat(2,.201,.803)
  mother.focus+=.428-.144*warning
  point(mother,1,beat(2,.016,.354),.102)
  const care=beat(2,.543,.962)
  arm(mother,-1,.266,1.06,.212,call,'hold')
  arm(mother,1,.398+.046*cos(t*13),1.413,.255,care,'point')
  mother.fingerAngle=2.67+.257*sin(7.156*t)
  girl.tilt-=.142*call
  girl.nod+=-.244*listen+.134*care
  girl.focus-=.532*listen
  const yes=beat(3,.102,.815)
  arm(girl,-1,.207,1.142,.293,yes,'hold')
  girl.joy=.747*yes
  girl.nod+=.317*sin(2*pi*over(3,.168,.563))
  jump(girl,progress(3,.915,.551),.221)
  const raise=over(4,-.06,.318),part=over(4,.849,1.139)
  const together=raise-part
  mother.down+=.108*together;mother.lean+=.238*together
  mother.tilt-=.101*together
  mother.nod+=.074*together
  mother.focus+=.152*together
  girl.lean+=.164*together;girl.toes=.936*together
  girl.focus+=.37*together
  girl.nod+=.28*together
  const up=sin(over(4,.416,.816)*2*pi)
  const meet=V(-.388,1.169+.065*up,.681)
  pinky(s,mother,girl,meet,together,over(4,.357,.604))
  mother.joy=.76*beat(4,.58,.921)+.56*beat(5,.271,.692)
  girl.joy+=.74*beat(4,.671,.981)
  // Follow the footfalls around the door. Her head leads the goodbye,
  // while the arm holding the hamper is free to keep swinging.
  const leave=over(5,-.091,1.236)
  go(girl,4.919,.328,leave,1.27)
  const bye=step(5,1.563,-.349)
  girl.nod+=.127*bye;girl.focus+=.447*bye
  girl.joy+=beat(5,.175,.718)
  wave(girl,-1,progress(5,1.739,-.29))
  wave(mother,1,progress(5,2.834,.654))
  mother.focus+=.684*leave
  carry(s,girl,1,0,1.126)
  wild(s,'porch left',-3.324,floor,1.48,1.175)
  wild(s,'porch right',3.874,floor,1.74,.904)
  const birdPos=s.sight(.312,.141,-1.78)
  const chirp=over(4,.431,.623),flight=over(5,.118,1.19)
  const bird=s.actor('f',birdPos.x+8*flight,-1.78,1.386,birdPos.y+.186*arc(chirp)+.273*arc(flight)-1.265*flight)
  bird.flap=.19+.81*arc(chirp)+.596*ease(flight,0,.11)
  bird.nod+=.333*sin(4.79*t)
  bird.gape=.241*arc(chirp)
  bird.scale=.745
  flutter(s,'porch',2.841+.427*cos(1.08*t),1.44+.18*sin(2.166*t),-.228,.591,yellow)
}

function sideOak(s){
  const tree=s.use('hazel across path',g=>{
    const shape=soft([[-.845,0],[-.484,.647],[-.409,1.571],[-.446,2.388],[-.764,3.675],[-.249,3.187],[-.408,4.226],[.076,4.338],[.006,3.144],[.832,3.892],[.857,3.549],[.344,2.474],[.373,1.608],[.487,.595],[.758,.206],[1.005,.029],[.35,.092],[.225,-.031],[-.214,.104]],1)
    patch(g,0,0,0,shape,'#975032',(o,a,r,l)=>{
      for(let i=-4;i<=4;i++){
        const x=i*.093
        l(i%2?'#ab663b':'#643723',i%2?.076:.021,[x*1.677,.083],[x,.751],[x-.099,1.384],[x-.029,2.109],[x+.034,2.9],[x+.137,3.359])
      }
      for(let j=0;j<3;j++)o(['#673c25','#b87343','#6d4025'][j],-.077,1.953,.154-j*.037,.226-.047*j,.123)
    })
    patch(g,0,0,-.018,shape,hazel,null,pi/2)
    for(let j=-2;j<=2;j++){
      const x=j*.617,y=3.476+.172*cos(j*4.447)
      const cap=group(g,x,y,-.062*j)
      patch(cap,0,0,0,petal(13,0,0,.899,.816,.052),[pine,'#567935','#6c8a36','#377146','#9bab42'][j+2])
      for(let i=0;i<7;i++){
        const a=pi*i/6
        patch(cap,.641*cos(a),-.584*sin(a),.047,leaf(.238,.322),i%2?'#91a438':'#657e2e').rotation.z=pi/2+a
      }
    }
  })
  inFrame(tree,-3.612,floor,-.103,1.187)
  for(let j=0;j<3;j++)wild(s,'oak '+j,-4.171+.514*j,floor,.447+.297*sin(j*3),1.49-j*.187)
}
function chirp(s,ch,x,y,z,dir,k,f,w){
  const p=s.actor(ch,x,z,dir,y)
  p.flap=f;p.fly=f;p.scale=k
  p.nod+=.212*sin(s.now*8.43)*w
  p.gape=w*(.29+.312*sin(s.now*14.49))
  return p
}
function trail(s){
  const {t,step,over,beat,span}=s
  sideOak(s)
  wild(s,'brook',3.94,floor,1.688,1.766)
  wild(s,'daisies',3.212,floor,1.184,1.077)
  const pass=ease(t,s.at(1)-.987,s.span(2,.381)),next=ease(t,s.span(2,.701),span(3,.679))
  const girl=s.actor('a',-2.034,-1.26,.714)
  go(girl,.395,.178,pass,.684)
  if(next>0)go(girl,2.029,.427,next,.776)
  girl.look=mix(.919,-.687,beat(2,.337,.713))
  girl.nod+=-.233*beat(1,.04,.754)+.071*sin(5.543*t)+.193*beat(2,.481,.693)
  girl.joy=.852*beat(1,.231,.687)+.732*beat(2,.172,.519)
  const notice=over(3,.455,.772)
  girl.tilt+=.128*sin(t*2.806)*arc(pass)-.187*notice
  girl.focus+=.157*arc(pass)-.861*notice-.376*beat(2,.331,.714)
  girl.yaw-=1.184*notice
  wave(girl,1,s.progress(2,1.728,.28))
  arm(girl,1,.168,1.199,.288,notice,'hold')
  carry(s,girl,-1)
  s.after(()=>music(s,'skipping song',mouth(girl),beat(1,.05,.793,.477)*.724,4,blue))
  for(let i=0;i<2;i++){
    const f=ease(t,s.at(2)-1.294+.666*i,s.until(2)+1.721+.492*i)
    const x=-3.124+.328*i+8.932*f
    const w=beat(2,.039+.114*i,.376+.095*i)
    const flap=ease(f,.004,.085)
    chirp(s,i?'g':'f',x,2.416+.196*i+.756*arc(f)+.136*sin(t*3.461+i)*flap,-.28-.681*i,1.282,.941,flap,w)
  }
  const scamper=over(2,.218,.819)
  const squirrel=s.actor('h',4.672,.627,-1.337)
  squirrel.scale=1.547
  squirrel.groundScale=squirrel.scale
  go(squirrel,-4.426,.417,scamper,-1.475)
  squirrel.z+=.824*arc(scamper)
  squirrel.y+=.041*arc(scamper)*sin(pi*scamper*8)**2
  squirrel.nod+=.293*sin(16*scamper)
  squirrel.absent=scamper>.989||scamper<.003
  const show=over(3,.228,.455)-over(3,.708,.94)
  if(show>0){
    const stalk=s.use('wolf behind oak',g=>brush(g))
    inFrame(stalk,-3.777+.557*show,.897+.167*show,-.614,1.201)
    stalk.rotation.set(-.734+.458*show+.184*sin(8.129*t),-1.517,0)
  }
}

function forestFringe(s){
  wild(s,'forest fern',-3.96,floor,1.724,1.913,-.196)
  wild(s,'forest small',-3.137,floor,1.683,1.073,.177)
  wild(s,'forest stone',3.52,floor,1.574,1.317)
  // The outdoor lot already carries a full oak. The foreground
  // cutout belongs only to the mounted version of the illustration.
  if(s.site)return
  const o=foreground(s,'forked oak',[[.758,.223],[.828,.257],[.868,.244],[.98,.204],[1,.188],[1,.849],[.921,.831],[.762,.747],[.743,.71],[.644,.715],[.559,.702],[.607,.642],[.626,.604],[.681,.579],[.706,.553],[.752,.491],[.761,.356],[.729,.297]],-.31)
  return o
}
function wolf(s){
  const {at,t,span,step,over,beat,progress}=s
  const emerge=ease(t,at(1)-.924,span(1,.243)),around=over(1,.267,.659),talk=beat(1,.572,.964)
  const tiptoe=over(3,.117,.356),share=over(4,-.103,.213)
  const think=beat(5,.413,.893),leave=over(5,.542,1.143)
  const girl=s.actor('a',-2.443,.382,.849)
  go(girl,-1.609,.496,over(1,-.219,.331),.714)
  const peer=over(1,.157,.473)
  girl.focus+=.441*peer
  girl.tilt-=.139*talk
  girl.nod+=.151*peer-.405*share-.051*think
  girl.focus+=.331*share*(1-leave)
  girl.surprise+=.746*beat(1,.361,.531)
  girl.lean-=.166*talk
  arm(girl,1,.237,1.144,.349,talk,'hold')
  point(girl,1,beat(2,.015,.523),.253)
  girl.joy=.661*beat(2,.029,.393)
  const lick=sin(pi*over(3,.282,.407))+.798*sin(pi*over(3,.445,.563))
  arm(girl,1,.183,1.233,.331,beat(3,.279,.849),'hold')
  girl.tilt+=.193*beat(3,.311,.864)
  const nod=over(5,.073,.336)
  girl.nod+=.268*sin(4*pi*nod)
  girl.joy+=.829*beat(5,.036,.348)
  jump(girl,progress(5,.97,.294),.167)
  arm(girl,1,.141,1.077,.244,beat(5,.052,.51),'hold')
  // She starts to lift the little finger, sees the blossoms instead,
  // lets it fall, and leaves the path on the far side of the clearing.
  arm(girl,1,.328,1.167,.21,beat(5,.512,.742),'promise')
  if(s.site){
    go(girl,2.479,1.28,leave,1.286)
  }else go(girl,-3.632,-.463,leave,-.714)
  girl.focus-=.709*leave
  girl.look=mix(girl.look,s.site?.835:-.637,leave)
  carry(s,girl,-1)
  forestFringe(s)
  const w=s.actor('e',4.583,-1.896,-1.537)
  go(w,2.347,-1.451,emerge,-1.474)
  if(around>0)go(w,.967,.384,around,-1.371)
  w.yaw=mix(-1.453,w.yaw,.351+.649*ease(around,.524,.948))
  if(tiptoe>0)go(w,.564,.411,tiptoe,-1.338)
  w.sneer=.827+.112*tiptoe-.334*talk
  w.lean-=.147*peer
  w.nod+=-.117*peer+-.052*arc(emerge)+.082*lick+.038*sin(6.1*t)*talk-.045*share
  w.tilt+=.069*talk-.067*lick
  w.lick=lick
  w.angry=.392*beat(3,.193,.888)
  w.wink=beat(3,.681,.697,.143)>.42?1:0
  w.see=beat(3,.713,.786,.182)
  w.stand=.028*talk+.076*beat(4,.117,.939,.63)
  const whisper=beat(4,.207,.944,.617)
  arm(w,1,.267,1.081,.796,whisper)
  w.focus+=.091*whisper
  w.look=mix(-.64,-1,whisper)
  // The gleam and the imagined flowers belong to the two faces.
  s.after(()=>{
    halo(s,'green glint',head(w,.248,.174,.391),over(3,.653,.865),yellow,6,.415)
    const bloomTime=over(4,.035,.34)-over(5,.461,.774)
    if(bloomTime>0){
      const picture=s.use('flowers in mind',g=>{
        disk(g,0,0,0,.641,.429,cream)
        for(let j=-1;j<=1;j++)bloom(g,0,-.288,.062+.017*j,j+1,.509-.068*Math.abs(j)).rotation.z=-j*.647
        disk(g,-.494,-.414,0,.104,.082,cream)
        disk(g,-.586,-.576,0,.058,.05,cream)
      })
      const p=head(girl,.083,.694,.023)
      inFrame(picture,p.x+.841,p.y+.287+.054*sin(4*t),p.z,.953)
      picture.rotation.x=(1-bloomTime)*1.633
      for(const [j,c] of picture.children.entries())if(j>0&&j<=3)c.rotation.z=-(j-2)*(.295+.352*bloomTime)
    }
  })
}


const vaseX=[-.011,-1.357,1.31],picking=[0,1,2,2,0,1]
function vases(s){
  for(let i=0;i<3;i++){
    const v=s.use('wide vase '+i,g=>{
      const c=petalInk[i],fold=folds(s.H,.583)
      fold(g,0,0,0,c,[[0,.203],[.053,.269],[.141,.324],[.216,.337],[.304,.325],[.386,.276],[.465,.169],[.545,.154]])
      fold(g,0,0,0,cream,[[.164,.329],[.221,.346],[.286,.337]])
      fold(g,0,0,0,c,[[.498,.18],[.551,.189]])
      disk(g,0,.561,0,.155,.144,shade(c,.287)).rotation.x=-pi/2
      const petals=[]
      for(let j=-2;j<=2;j++){
        const head=group(g,.013*j,.539,-.077)
        bloom(head,0,0,.008*j,i,.454+.193*Number(!j))
        head.rotation.z=.482*j
        petals.push(head)
      }
      return {petals}
    })
    const u=s.step(5,.61,[.691,.282,1.074][i])
    const hop=picking.reduce((y,c,j)=>y+(i===c?arc(s.progress(3,.461,1.235+j*1.263)):0),0)
    inFrame(v,vaseX[i],floor+.071*hop,1.613,1,-.063*hop)
    for(const [j,a] of v.userData.parts.petals.entries()){
      a.visible=u>.004
      a.rotation.z=(j-2)*(.034+.478*u)+.038*sin(s.t*3+j)
      a.position.y=.115+.415*u
      a.rotation.x=-.088-.377*(1-u)
    }
    halo(s,'vase '+i,V(vaseX[i],1.057,1.637),s.progress(5,.85,[.961,.568,1.351][i]),cream,8,.541)
  }
}
function pollen(s,x,y,z,k=1){
  const b=s.use('bee on the bluebell',g=>{
    const fold=folds(s.H,.782)
    const striped=group(g)
    striped.rotation.z=-pi/2
    fold(striped,0,0,0,wheat,[[-.152,.036],[-.071,.102],[.061,.109],[.143,.061]])
    for(const i of [-1,1])fold(striped,0,.053*i,0,ink,[[-.026,.111],[.022,.112]])
    disk(g,.098,.034,.083,.094,.091,yellow)
    disk(g,.144,.046,.099,.019,.024,ink)
    const wings=sides.map(d=>{
      const wing=group(g,d*.018,.077,0)
      disk(wing,.049*d,.083,0,.074,.123,cream,(o,a,r,l)=>{
        o('#c5e5ee',0,0,.063,.094)
        l('#72bdcb',.009,[-.02,-.085],[.019,.063])
      })
      return wing
    })
    return {wings}
  })
  inFrame(b,x,y,z,k,.145*sin(6*s.now))
  for(const [j,w] of b.userData.parts.wings.entries())w.rotation.z=sides[j]*(.732+.77*sin(38.84*s.t))
}
function stoop(girl,w){
  girl.down+=.209*w
  girl.tuck=w;girl.lean+=.853*w
  girl.nod-=.164*w
  girl.twist=(girl.twist||0)+.444*sin(girl.yaw)*w
}
function flowers(s){
  const {t,step,over,beat,span,at}=s
  vases(s)
  const arrive=over(1,-.197,.923),start=at(3)
  const girl=s.actor('a',-3.458,.769,.813)
  go(girl,-1.991,-.438,arrive,.416)
  const breathe=beat(2,.03,.78)
  girl.nod+=.238*arrive+.062*sin(t*2.898)*breathe
  girl.joy=.757*beat(1,.425,.867)+.772*beat(2,.617,.911)
  girl.focus+=.242*arrive
  // Six stems, in the order of the original matching game. Each lifts by
  // its cut stem and lands in its own coloured pot, even on a reverse seek.
  let dip=0
  for(let j=0;j<6;j++){
    const x=-1.6+.569*j,i=picking[j],mid=start+.369+j*1.263
    if(j>0&&t>mid-.647){
      go(girl,x-.391,-.438,ease(t,mid-.677,mid-.103),.416)
      girl.yaw=.416+.392*sin(pi*clamp((t-mid+.677)/.574))
    }
    const from=V(x,floor,.133+.032*cos(j*3.794))
    const to=V(vaseX[i],.511,1.599)
    const pause=ease(t,mid-.584,mid-.021)-ease(t,mid+.038,mid+.537)
    const hold=ease(t,mid-.329,mid-.021)*(1-ease(t,mid+.421,mid+.772))
    dip+=pause
    girl.tilt-=.108*pause
    const lift=ease(t,mid,mid+.418)
    const toss=ease(t,mid+.396,mid+.98)
    const land=ease(t,mid+.826,mid+1.086)
    const aim=from.clone().add(V(-.032*lift,.288+.676*lift,-.014-.188*lift))
    grasp(girl,1,aim,hold)
    const flower=s.use('picked flower '+j,g=>bloom(g,0,0,0,i,.641))
    const call=j<3?beat(2,.166+.193*j,.25+.193*j,.303):0
    const tilt=.054*sin(3.16*t+j)+.237*call+.321*lift-.571*toss
    const done=(j<3?1:-1)*.511
    s.after(()=>{
      const hand=wrist(girl,1)
      const base=from.clone().lerp(hand.add(V(.273*sin(tilt),-.273*cos(tilt),.019)),ease(t,mid,mid+.042))
      const p=base.lerp(to,toss)
      p.y+=.592*arc(toss)+.123*toss*(1-land)+.069*call
      inFrame(flower,...p.toArray(),1,mix(tilt,done,toss))
    })
    if(call>0)arm(girl,1,.571,1.012,.222,call,'point')
  }
  const turn=over(4,.271,.737)
  const gather=step(5,.182,5.244)
  if(turn)go(girl,2.456,-.418,turn,.147)
  const bow=beat(5,.522,.664,.576)
  stoop(girl,Math.max(dip,bow))
  carry(s,girl,-1,gather)

  // Follow along in the space between the flowers and the sky.
  const butterfly=over(4,-.183,.789)
  const bee=over(4,.245,1.083)
  const glance=beat(4,.078,.897)
  girl.nod-=.458*glance+.252*beat(5,.051,.318)
  girl.focus-=.882*beat(4,.51,1.21)
  girl.look-=1.766*beat(4,.531,1.278)
  const bx=mix(-3.018,1.149,butterfly)+.664*cos(1.851*t)
  flutter(s,'yellow admiral',bx,2.301+.49*arc(butterfly)+.209*sin(4*t),-.021,.761,yellow)
  pollen(s,mix(2.266,.342,bee)+.853*cos(2.226*t),1.698+.898*arc(bee)+.171*sin(t*4.316),.183,.794)
  arm(girl,1,.576,1.272,.241,beat(4,.266,.501),'point')
  arm(girl,1,.276,1.14,.208,beat(4,.733,.924),'hold')
  girl.joy+=.829*beat(4,.654,.974)+.8*beat(5,.201,.327)
  arm(girl,1,.289,.633,.243,bow,'hold')
  const pick=s.use('last flowers',g=>{
    for(let i=0;i<3;i++)bloom(g,0,0,.034*i,i,.543+.104*(i%2)).rotation.z=.442*(i-1)
  })
  inFrame(pick,2.958,floor,.097)
  s.after(()=>{
    const reach=step(5,.33,3.582)
    const move=1-step(5,.476,4.822)
    const dst=wrist(girl,1).add(V(.041,-.17,.051))
    pick.position.lerp(dst,reach)
    pick.visible=!!move
    if(reach*move){
      const basket=s.H.scene.getObjectByName('willow basket')
      pick.position.lerp(basket.localToWorld(V(.17,-.223,-.097)),1-move)
    }
  })
  for(const d of sides)for(let j=0;j<3;j++)wild(s,'meadow bank '+j+' '+d,d*(3.261+.434*j),floor,.714+.393*j,.961+j*.352)
  for(let j=0;j<11;j++){
    const plant=s.use('far flower '+j,g=>bloom(g,0,0,0,j%3))
    inFrame(plant,(j-5)*.791,floor,-2.373+.22*sin(7*j),.602+.149*cos(j),.137*sin(2.542*t+j))
  }
}

function shortcut(s){
  if(s.plate==='rh_bg_shortcut_lb')return overUnder(s)
  if(s.plate==='rh_bg_cottage_v2')return doorstep(s,true)
  return dressUp(s)
}
function overUnder(s){
  const {step,t,at,span}=s
  pageWindow(s,'upper meadow','rh_bg_flowers',-.012,-.012,1.012,.509,-2.731,[.014,.114,.986,.757])
  const y=s.sight(.5,.447,-.942).y
  const landing=s.use('flower bank',g=>{
    block(g,0,-.12,-.898,13.317,.118,2.282,'#c4cf5d')
    trim(g,0,-.115,.271,13.342,.182,cream)
    trim(g,0,-.194,.284,13.348,.019,'#805b39')
  })
  inFrame(landing,0,y,-.763)
  const alternation=(t-at(1)+2.861)*.335
  const u=alternation%1,w=sin(pi*ease(u,.228,.777))
  const stride=Math.floor(alternation+.218)
  const shift=ease(alternation,stride-.218,stride+.215)
  const girl=s.actor('a',-2.878+1.031*(stride-1),-1.214,.53,y)
  go(girl,girl.x+1.031,girl.z,shift,.573)
  girl.yaw=.571+.314*arc(shift)
  const x=girl.x
  girl.scale=girl.groundScale=.702
  girl.joy=.637*(1-w);girl.nod+=.173
  stoop(girl,w)
  arm(girl,1,.465,.879-.167*w,.281,1,'hold')
  carry(s,girl,-1,1,.665)
  for(let i=0;i<11;i++){
    const edge=s.use('upper blooms '+i,g=>{
      for(let j=-1;j<2;j++)bloom(g,.057*j,0,.061*j,(j+i+4)%3,.526+.117*cos(2*j+i)).rotation.z=j*.561
    })
    inFrame(edge,-5.102+i*1.031,y,-.927,.604+.201*cos(3*i),.093*sin(t*3.142+i))
  }
  s.after(()=>{
    const p=wrist(girl,1)
    const g=s.use('just picked',g=>bloom(g,0,0,0,0))
    inFrame(g,p.x,p.y-.124,p.z+.022,.67,-.37)
    g.visible=u<.87&&u>.277
    if(u>.67){
      const basket=s.H.scene.getObjectByName('willow basket')
      g.position.lerp(basket.localToWorld(V(.185,-.275,-.08)),ease(u,.67,.87))
    }
  })
  flutter(s,'upper friend',x+1.371+.357*cos(2.28*t),y+1.073+.165*sin(3.74*t),-1.62,.588,yellow)
  const run=ease(t,at(1)-1.19,span(1,.537)),ready=ease(t,span(2,.271),span(2,.548))
  const race=s.over(2,.43,1.125)
  const wolf=s.actor('e',-3.873,.898,1.429)
  wolf.scale=.712
  go(wolf,-2.326,.926,run,1.276)
  const pause=s.beat(1,.426,.974)
  wolf.sneer=.821
  wolf.nod+=-.471*pause+.119*ready
  wolf.focus+=.248*pause
  wolf.down+=.163*ready*(1-ease(race,0,.17))
  if(race){
    go(wolf,6.367,1.099,race,1.571)
    wolf.run=1
    wolf.yaw=mix(1.276,1.538,ease(race,0,.041))
  }
  // Amber seed heads and drifting flecks belong below the white fold.
  for(let j=0;j<8;j++){
    const o=s.use('firefly '+j,g=>disk(g,0,0,0,.033,.034,cream))
    inFrame(o,(j%2?-1:1)*(2.729+.414*(j%4)+.333*cos(1.367*t+j)),.233+.328*(1+sin(t*2.191+j*5.118)),1.547,.798+.292*cos(t*4+j))
  }
  s.after(()=>{
    if(race<=0||race>=1)return
    for(let i=0;i<4;i++){
      const age=(wolf.walk.d*.946+i*.25)%1
      const p=V(wolf.x-.384-age*1.146,wolf.y+.021+.242*age,wolf.z+.08)
      const dot=s.use('dust '+i,g=>disk(g,0,0,0,.091,.073,cream))
      inFrame(dot,...p.toArray(),arc(age)*arc(race))
    }
  })
}
function knockAt(s,first){
  return first?s.at(4)+.117:s.at(2)+3.674
}
function threeKnocks(t,at){
  let touch=0
  for(let i=0;i<3;i++){
    const hit=at+i*.218
    touch+=ease(t,hit-.129,hit)*(1-ease(t,hit+.027,hit+.134))
  }
  return touch
}
function sill(o){
  const z=o.z-doorZ
  for(let j=0;j<3;j++){
    const tread=.68-.228*j
    o.y+=.073*ease(-z,-tread-.096,-tread+.062)
  }
}
function doorstep(s,first){
  const {t,at,over,beat,span,step}=s
  const kn=knockAt(s,first),hit=threeKnocks(t,kn)
  const reach=pulse(t,kn-.146,kn+.536,.393)
  const come=first?over(3,-.034,.817):over(2,-.043,.465)
  const enter=first?over(4,.367,.694):over(4,.246,.969)
  const open=first?over(4,.186,.361):over(4,-.074,.273)
  const shut=first?over(4,.68,.788):over(4,.887,1.138)
  const p=cottage(s,open-shut,hit,first)
  const fall=first?step(4,.349,2.968)*(1-step(5,.445,3.26)):0
  const start=first?at(4)+3.012:kn
  const lift=ease(t,start-.168,start+(first?2.186:2.597))
  const branch=s.sight(.621,.274,-1.448)
  const perch=s.H.scene.getObjectByName('chimney top').getWorldPosition(V())
  perch.x-=.155
  const land=branch.lerp(perch,lift)
  const b=chirp(s,'f',land.x,land.y+.94*arc(lift),land.z,-1.23+2.337*ease(lift,.796,1),.69,Math.min(1,arc(lift)*9),hit+fall)
  b.nod+=.41*lift+.062*sin(4.68*t)
  // Three short cream cuts leave the point where the knuckles hit the oak.
  for(let i=0;i<3;i++){
    const u=clamp((t-kn-.218*i)/.205)
    if(!u||u===1)continue
    const mark=s.use('tap marks',g=>{
      for(let j=-1;j<=1;j++){
        const cut=group(g)
        cut.rotation.z=j*.778
        patch(cut,0,.132,0,[[-.013,0],[.031,0],[.067,.171],[-.034,.139]],cream)
      }
    })
    const k=(first?-1:1)
    inFrame(mark,p.x+(first?-.394:-.094)-.086*k*u,p.y-(first?.125:.201)+.151*u,p.z+.176,arc(u),.942*k)
  }
  b.tilt-=hit*.127
  b.y+=.07*hit
  if(first){
    const wolf=s.actor('e',-3.883,.813,1.529)
    wolf.scale=wolf.groundScale=.688
    go(wolf,-.424,-.773,come,2.266)
    const stop=ease(come,.628,1)
    wolf.stand=.623*stop*(1-ease(enter,.03,.416))
    wolf.run=enter===0
    const dip=beat(4,.333,.432,.263)
    wolf.x-=.143*dip
    wolf.nod+=.12*stop+.083*hit+.253*dip
    wolf.focus-=.267*stop*(1-enter)
    wolf.look=-.187
    wolf.sneer=.896
    const knock=p.clone().add(V(-.444,-.078,.028+.184*(1-hit)))
    grasp(wolf,-1,knock,reach)
    if(enter>0)go(wolf,doorX,-2.372,enter,pi)
    wolf.yaw=mix(wolf.yaw,pi,ease(enter,0,.333))
    sill(wolf)
    wolf.absent=shut>.983
    if(open>.05&&shut<.991){
      const granny=s.actor('c',.432,-1.958,-.46,doorY)
      granny.scale=.626
      const recoil=ease(enter,.053,.548)
      granny.x+=.897*recoil
      granny.z-=.66*recoil
      granny.lean-=.218*recoil
      granny.sad=.678*recoil
      granny.nod=.125
      startle(granny,Math.min(1,enter*5))
    }
    if(fall>0){
      const gasp=over(4,.788,1.001)
      const pt=s.sight(.354,.532,-.517)
      halo(s,'door shut',pt,gasp,cream,7,.633)
      // The striped cap from the doorstep cut skips out over the sill.
      const cap=s.use('striped cap',g=>{
        patch(g,0,0,0,soft([[-.338,-.052],[.277,-.052],[.216,.315],[.059,.436],[-.367,.546],[-.531,.362],[-.389,.337],[-.293,.265]],1),sky,(o,a,r,l)=>{
          l(cream,.096,[-.196,.016],[-.179,.265],[-.244,.531])
          l(cream,.093,[.074,.026],[.093,.216],[.004,.486])
        })
        disk(g,-.466,.348,.046,.096,.09,cream)
        trim(g,0,-.076,.041,.731,.131,cream)
      })
      const f=step(5,1.665,-1.802)
      const q=pt.clone().lerp(V(-2.774,.266,-.336),f)
      q.y+=1.628*arc(f)+.187*arc(step(5,.49,-.137))
      inFrame(cap,...q.toArray(),.702*fall,5.856*f)
      cap.rotation.y=3.135*f
      cap.rotation.x=.183+.179*arc(f)
      s.H.scene.getObjectByName('straw cottage').rotation.z=.021*sin(23*(t-start))*pulse(t,start,start+.218,.213)
    }
  }else{
    const girl=s.actor('a',3.861,1.121,-1.382)
    girl.scale=girl.groundScale=.659
    go(girl,.663,-.789,come,-1.913)
    const rasp=beat(3,.01,.873)
    girl.tilt+=.217*rasp
    girl.nod-=.256*rasp+.091*hit
    girl.focus+=.253*come*(1-enter)+.325*rasp
    girl.toes=.883*hit
    girl.surprise=.671*beat(3,.302,.541)
    grasp(girl,-1,p.clone().add(V(-.094,-.213,.043+.123*(1-hit))),reach)
    const turnKnob=beat(4,-.126,-.071,.27)
    const handle=s.H.scene.getObjectByName('arched door').localToWorld(V(.942,.722,.13))
    grasp(girl,-1,handle,turnKnob)
    if(enter)go(girl,doorX,-2.377,enter,-pi)
    sill(girl)
    carry(s,girl,1,1,.771)
    girl.absent=shut>.987
  }
  for(const d of sides)wild(s,'threshold '+d,3.943*d,floor,1.424,1.477)
}


function blanket(s,wolf,height,hold,kick=0){
  // Hands can pick up the two edges a fraction of a second apart.
  for(const d of sides){
    const u=height+.079*d*arc(height)
    arm(wolf,d,.349+.05*arc(u),mix(.711,1.185,u),mix(.288,-.034,u)+.043*wolf.raised,hold)
  }
  wolf.hideFeet=height>.052
  spread(s,nearBed,height,hold,kick)
}
function underCovers(s){
  const b=nearBed
  bedsteadAt(s,b)
  const wolf=s.actor('e',b.hip,b.seatZ,1.272,b.h+floor)
  wolf.stand=wolf.bed=wolf.disguise=1
  wolf.sneer=.684
  return wolf
}
function dressUp(s){
  const {t,at,over,beat,step,progress}=s,b=nearBed
  const robe=step(6,.813,.144),bonnet=step(6,.715,.899)
  const holdHat=beat(6,.084,.419,.416)
  const gather=beat(6,.459,.594,.279)
  const hop=progress(6,1.563,2.273),rest=ease(hop,.077,.862)
  const settle=beat(6,.881,.921,.28)
  const giggle=beat(7,.016,.397,.353)
  const hold=step(7,.636,3.221),height=step(7,1.981,4.1)
  const wolf=underCovers(s)
  wolf.disguise=robe
  wolf.bonnet=bonnet
  wolf.x+=.131*(1-rest)
  wolf.z=mix(.893,b.seatZ,ease(hop,.137,1))
  wolf.y=floor+b.h*ease(hop,0,.69)+.663*arc(hop)
  wolf.yaw=mix(.432,1.272,rest)
  wolf.bed=rest
  wolf.raised=.828-.68*height+.121*settle+.027*giggle*sin(18*t)
  wolf.nod+=.112*robe+.059*giggle*sin(18*t)-.165*arc(hop)+.162*height
  wolf.focus-=.191*giggle
  wolf.shut=.812*settle+.832*beat(6,.237,.318)+.938*beat(7,.852,.973)
  wolf.perk=.86*step(7,.315,6.587)
  wolf.lean+=.238*gather
  wolf.down+=.192*gather
  for(const d of sides){
    arm(wolf,d,.329,1.754+.276*bonnet,.274,holdHat)
    arm(wolf,d,.437,.966+.078*arc(hop),.308,arc(hop))
    arm(wolf,d,.154,.941+.074*d*sin(12.176*t),.307,giggle)
  }
  blanket(s,wolf,height,hold,settle*.584)
}

function visit(s){
  if(s.plate==='rh_bg_cottage_v2')return doorstep(s,false)
  if(s.plate==='rh_bg_bed_v2')return questions(s)
  const from=s.actor('a',-2.376,.972,1.142)
  const turn=s.over(1,-.231,1.102)
  go(from,1.26,-1.656,turn,1.73)
  from.joy=.638*s.beat(1,.206,.648)
  from.nod+=.049*sin(s.t*5.673)
  carry(s,from,1,1)
  sideOak(s)
  flutter(s,'goodbye',-1.973+.379*sin(2*s.t),1.556+turn,-.419,.642,yellow)
}
function byRug(s){return V(1.763,floor+.581*.853,.171)}
function onRug(s){hamper(s,byRug(s),.853,0,-.242,1)}
function settingDown(s,girl){
  const {t,step,beat}=s
  const path=step(5,.793,2.248)
  const p=byRug(s)
  const w=beat(5,.46,.508,.785)
  girl.tuck=w;girl.down+=.161*w;girl.lean+=.277*w;girl.nod+=.289*w
  const d=girl.walk.d/girl.size,v=sin(pi*d/.314)*arc(step(5,2.29,-.213))
  const withdraw=step(5,.342,3.121)
  if(path<1)arm(girl,1,.517,.866+.034*v,.239+.123*v)
  else grasp(girl,1,p,1-withdraw)
  s.after(()=>{
    if(path>=1)return onRug(s)
    if(path>0){
      const grip=wrist(girl,1).lerp(p,path)
      grasp(girl,1,grip)
      girl.obj.pose(s.now,girl)
    }
    const angle=.132*v+.038*sin(4.4*t)
    hamper(s,wrist(girl,1),.853,angle*(1-path),-.354+.112*path,1)
  })
}
function marks(s,key,p,amount,ang,col){
  if(amount<=0)return
  const rays=s.use('clue '+key,g=>{
    for(const d of [-1,0,1]){
      const m=group(g)
      m.rotation.z=d*.559
      patch(m,0,.067,0,[[-.012,0],[.021,0],[.059,.275],[-.029,.275]],col)
    }
  })
  inFrame(rays,...p.toArray(),amount,ang)
}
function touchFace(s,girl,d,target,weight,style='open'){
  if(weight<=0)return
  s.after(()=>{
    grasp(girl,d,head(girl,...target.toArray()),weight)
    girl.signs[d<0?0:1]=style
    girl.obj.pose(s.now,girl)
  })
}
function scared(s,girl,w){
  for(const d of sides)touchFace(s,girl,d,V(.268*d,-.313,.239),w)
}
function questions(s){
  const {t,at,step,over,beat,progress}=s
  const wolf=underCovers(s)
  const ear=beat(6,.163,.903,.395),listen=beat(7,-.036,.868,.427)
  const eyes=beat(8,.081,.934,.473),see=beat(9,-.061,.97,.576)
  const teeth=beat(10,.137,.949,.347),hush=beat(11,.097,.316,.412)
  const roar=at(11)+1.67
  const snap=pulse(t,roar+.04,roar+.409,.242)
  const reveal=ease(t,roar-.186,roar+.082),after=step(12,1.521,.362)
  const catchEye=beat(5,.634,.807,.537)
  const answer=over(5,.349,.845)
  const giggle=beat(11,.738,.906)
  wolf.sleep=1-over(5,.031,.193)
  wolf.raised=.148+.233*answer+.102*listen+.21*see+.209*teeth-.146*hush+.423*reveal+.224*snap-.194*after
  wolf.nod+=.275+.062*answer-.142*ear+.11*listen+.094*eyes-.193*teeth+.111*hush-.41*snap
  wolf.focus-=.113*answer-.119*listen+.184*eyes+.241*see-.152*teeth
  wolf.tilt+=.083*listen-.127*see+.064*giggle*sin(15.421*t)
  wolf.perk=.746*(1-answer)+.814*ear+.643*reveal
  wolf.listen=listen
  wolf.see=.921*eyes+.954*see+.53*reveal
  wolf.sneer=.297+.533*teeth+.493*hush
  wolf.angry=.591*snap+.319*after
  wolf.roar=.287*teeth+.995*snap
  const height=1-.408*answer-.254*listen-.193*see-.178*teeth+.294*hush-.395*reveal+.086*after
  blanket(s,wolf,height,1,snap)
  const girl=s.actor('a',3.923,.227,-1.393)
  const approach=step(5,2.313,-.422)
  go(girl,1.524,-.252,approach,-.963)
  wave(girl,-1,progress(5,1.713,-.051))
  girl.joy=.784*beat(5,.035,.234)
  settingDown(s,girl)
  // A glance at the framed portrait, then one step in for each clue.
  girl.yaw+=1.598*catchEye
  girl.focus+=.832*catchEye
  girl.look=mix(girl.look,.948,catchEye)
  girl.nod-=.204+.349*catchEye
  girl.tilt+=.126*catchEye
  const nearer=step(6,1.951,-.834)
  if(nearer)go(girl,.779,.206,nearer,-1.044)
  const closer=step(8,1.356,-.657)
  if(closer)go(girl,.152,.398,closer,-1.177)
  girl.nod-=.161*ear+.107*eyes+.074*teeth+.133*listen+.12*see
  girl.tilt+=.161*ear-.22*listen+.146*see-.179*teeth
  girl.focus-=(.803-.392*arc(approach))*(1-catchEye)+.061*teeth-.086*eyes
  girl.surprise=.579*eyes+.418*see+.658*teeth
  girl.lean+=.164*ear+.223*eyes+.211*teeth+.071*hush
  girl.toes=.869*ear+.127*see
  const lower=step(9,.817,-.761)
  arm(girl,-1,.318,1.221,.464,teeth,'open')
  const jumpBack=clamp((t-roar+.023)/.862)
  const back=ease(jumpBack,.111,.877)
  const scare=pulse(t,roar+.216,roar+.744,.215)
  girl.x+=.969*back
  girl.z+=.51*back
  girl.yaw+=.327*back
  if(after>0){
    const yaw=girl.yaw
    go(girl,1.834,1.249,after)
    girl.yaw=yaw+.119*after
    girl.look=-1
    girl.lean-=.122*arc(after)
  }
  jump(girl,jumpBack,.339)
  girl.leap=arc(back)
  startle(girl,scare)
  girl.shut=.941*beat(11,.563,.623,.093)
  const hide=ease(t,roar+.983,roar+1.445)
  girl.surprise=Math.max(girl.surprise,hide)
  girl.sad=.591*hide
  girl.tilt+=.093*after
  girl.lean-=.117*hide
  const eye=Math.min(1,eyes+see)
  const towards=Math.max(ear,eye,teeth,hide)
  girl.twist=-.207*towards
  girl.focus+=.314*towards
  touchFace(s,girl,1,V(.515,-.291,.075),ear)
  touchFace(s,girl,1,V(.371-.054*lower,-.304-.024*lower,.23),eye,lower<.419?'point':'open')
  touchFace(s,girl,1,V(.209,-.332,.271),teeth,'point')
  girl.fingerAngle=2.898-.563*teeth
  scared(s,girl,hide)
  s.after(()=>{
    const flick=arc(step(6,.673,.761))
    const wide=arc(step(8,.771,1.22))
    const long=arc(step(10,.646,1.135))
    const earTip=wolf.obj.ears[0].flap.localToWorld(V(-.054,.628,.064))
    marks(s,'ear',earTip,flick,.873,yellow)
    marks(s,'eyes',head(wolf,-.277,.268,.538),wide,-.658,cream)
    marks(s,'nose',wolf.obj.tip.localToWorld(V(.013,0,.124)),long,-1.499,yellow)
    marks(s,'growl',mouth(wolf).add(V(.17,-.083,.084)),1.376*snap,-1.78,carmine)
  })
}


function bookShut(s){
  const {step,at,t}=s
  const slam=at(1)+3.383
  const close=ease(t,slam-.687,slam+.029)*(1-step(2,.772,-.072))
  if(!close)return
  const z=2.858
  const p=s.sight(.5,.5,z)
  const span=s.sight(1.027,.5,z).x
  for(const d of sides){
    const board=s.use('midnight leaf '+d,g=>{
      const w=span*1.183
      const shape=[[0,-3.1],[w,-3.1],[w,3.3],[0,3.3]]
      cut(g,shape,d<0?'#2a1b34':'#34243f',(o,a,r,l)=>{
        r('#201528',0,-3.1,.046,6.412)
        for(let i=0;i<49;i++){
          const x=.196+.078*i,y=1.603*sin(12.103*i+.43*d)
          o(i%4?'#665169':'#e9ba71',x,y,.011*(i%3+1))
        }
      },0,0,0,{pxPerUnit:119,thickness:.069})
    })
    inFrame(board,d*(span*(1-close)-.01),p.y,p.z+.034*d,1,-d*.075*arc(close))
    board.rotation.y=d*.359*arc(close)
    board.scale.x=d
  }
  const start=ease(t,slam-.036,slam+.271),end=ease(t,slam+2.191,slam+2.754)
  const u=start*(1-end)
  if(u>.003){
    const q=s.sight(.5,.475,3.049)
    const tab=lettering(s,'꿀꺽!',q,2.332,.927,'#311f3a',cream)
    tab.scale.setScalar(u+.339*arc(start))
    tab.rotation.z=.094*arc(start)-.047*arc(end)
    halo(s,'gulp',q,clamp((t-slam)/.769),wheat,9,1.524)
  }
}
function jumpUp(s){
  const {step,beat,progress,t}=s
  const wolf=underCovers(s)
  const crouch=beat(1,.021,.119,.451)
  const up=step(1,.538,.563)
  const hop=progress(1,1.273,.868)
  const spring=ease(hop,.033,.947)
  const pounce=step(1,1.296,2.134)
  const shock=step(1,.476,.665)
  wolf.raised=.61-.437*crouch+.37*up
  wolf.bed=1-ease(hop,.044,.791)
  wolf.x+=1.316*spring
  wolf.z+=1.797*spring
  wolf.y=floor+nearBed.h*(1-ease(hop,.437,.993))+.456*arc(hop)
  wolf.yaw-=.345*spring
  wolf.nod+=.337+.093*crouch-.314*up+.045*sin(11*t)*up
  wolf.focus-=.113-.173*up
  wolf.see=.53+.321*up
  wolf.sneer=.297+.373*up
  wolf.angry=.319+.386*up
  wolf.perk=.643-.394*crouch
  wolf.lean+=.225*up
  wolf.down+=.174*beat(1,.391,.45,.224)
  wolf.roar=.443*shock+.412*arc(spring)
  const release=step(1,.541,.557)
  const raise=step(1,.417,1.105)
  blanket(s,wolf,.283+.218*crouch+.177*arc(release)-.283*release,1-release,arc(release))
  wolf.hideFeet=hop<.27
  for(const d of sides){
    const back=d<0?arc(spring):0
    arm(wolf,d,.48+.211*back-.225*pounce,1.427+.268*back-.079*pounce,.493-.471*back+.141*pounce,raise)
  }
  if(pounce)go(wolf,1.942,1.334,pounce,1.344)
  const girl=s.actor('a',1.834,1.249,-.731)
  onRug(s)
  const run=step(1,1.388,1.857)
  const flinch=progress(1,.899,.842)
  const springBack=ease(flinch,.16,.819)
  girl.x+=.431*springBack
  girl.z+=.197*springBack
  girl.yaw+=1.604*step(1,.676,1.305)
  girl.tilt+=.093*(1-shock)
  girl.focus-=.489*(1-run)
  girl.twist=-.207*(1-shock)
  girl.nod-=.204*(1-run)
  girl.look=mix(-1,1,run)
  girl.surprise=1
  girl.sad=.591*(1-shock)
  girl.lean-=.117*(1-shock)
  girl.leap=arc(springBack)
  jump(girl,flinch,.327)
  scared(s,girl,1-step(1,.431,.316))
  const recoil=beat(1,.214,.327,.321)
  startle(girl,recoil)
  if(run)go(girl,4.306,1.367,run,1.188)
  marks(s,'leap',V(-.104,2.729,-.227),arc(shock),-.808,yellow)
}
function gulp(s){
  if(s.plate==='rh_bg_bed_v2')jumpUp(s)
  else sleepIn(s)
  bookShut(s)
}
const breaths=new WeakMap()
const shortSounds={
  page_turn_big:1.6,page_turn:1.6,marimba_1:1,marimba_2:1,marimba_3:1,marimba_4:1,marimba_5:1,marimba_6:1,
  el_nc_cape_flutter:1.009,peek_pop:.5,tiptoe_pizz:5,el_nc_morning_birds:3.833,ding_glock:1.1,bee_buzz:3.854,
  zip_away:.5,whoosh:.55,knock:.95,whistle_down:1.2,door:.919,creak:1.05,gulp:.7,el_nc_basket_set:.964,
  surprise_sting:1.102,thud:.527,el_snore:1.71,el_scissor_snip:.514,pop_out:.553,pop_appear:.55,el_stone_plop:.7,
  whistle_wobble:2.4,el_big_bonk:.579,boing_steps_2:2.4,el_nc_lid_ding:1.48,crunch:.96,el_nc_cloth_swish:.773
}
const localSounds=new Set(['el_scissor_snip','pop_out','el_stone_plop','el_big_bonk'])
play.score=D=>{
  // The old interaction track belongs to the earlier ten-chapter text.
  // Keep all the recordings and the other mixes on their original buses.
  const plan=D.plan,chapters=D.timeline.scenes
  for(let i=plan.length-1;i>=0;i--)if(plan[i].bus==='SFX'&&plan[i].key.startsWith('sound/'))plan.splice(i,1)
  const at=(page,line)=>chapters[page-1].lines[line-1].t0
  function hit(t,key,gain=.32,rate=1,cut=0){
    const dur=shortSounds[key]/rate
    if(!Number.isFinite(dur+t))throw Error('unknown beat '+key)
    const home=localSounds.has(key)?'../effects/':'../../../sound/tt/sfx/'
    const url=new URL(home+key+'.mp3',import.meta.url).href
    plan.push({url,key:'sound/tt/sfx/'+key+'.mp3',t,dur:cut||dur,gain,rate,bus:'SFX',cut:!!cut,fadeOut:cut?.023:0})
  }
  hit(0,'page_turn_big',.475)
  for(const sc of chapters.slice(1))hit(sc.tIn-.275,'page_turn',.233)
  for(let i=0;i<3;i++)hit(at(1,3)+.946+i*1.913+1.217,'marimba_'+(i+1),.636)
  hit(at(1,4)+2.247,'el_nc_cape_flutter',1.12)
  hit(at(1,4)+5.371,'whoosh',.142,1.173)
  hit(at(2,4)+1.277,'ding_glock',.577)
  hit(at(3,1)+2.577,'el_nc_morning_birds',.242)
  hit(at(3,3)+1.713,'peek_pop',.318)
  hit(at(4,1)+.536,'tiptoe_pizz',.313)
  hit(at(4,5)+.209,'ding_glock',.318,.955)
  for(let i=0;i<6;i++)hit(at(5,3)+1.311+i*1.263,'marimba_'+(i+1),.686)
  hit(at(5,4)+.896,'bee_buzz',.173)
  hit(at(5,5)+5.011,'el_nc_cloth_swish',.221)
  hit(at(6,2)+2.752,'zip_away',.337)
  hit(at(6,2)+5.131,'whoosh',.212,.885)
  for(const [first,origin] of [[true,at(6,4)+.117],[false,at(7,2)+3.674]]){
    for(let i=0;i<3;i++){
      const rate=(first?.917:1.188)+.046*i
      // Reuse only the first knock, exactly at each knuckle contact.
      hit(origin+i*.218-.06/rate,'knock',first?.469:.361,rate,.227/rate)
    }
  }
  hit(at(6,4)+.726,'door',.254)
  hit(at(6,4)+2.798,'door',.391,.952)
  hit(at(6,4)+3.119,'gulp',.284)
  hit(at(6,4)+3.494,'whistle_down',.429)
  hit(at(6,6)+2.169,'el_nc_cloth_swish',.269)
  hit(at(7,4)-.203,'door',.235)
  hit(at(7,5)+2.725,'el_nc_basket_set',1.396)
  hit(at(7,11)+1.547,'surprise_sting',.518)
  hit(at(8,1)+.648,'whoosh',.294,.832)
  hit(at(8,1)+3.279,'gulp',.449)
  hit(at(8,1)+3.771,'whistle_down',.289,.887)
  // The belly, lifted quilt, ear and paper breath all follow these
  // same inhalations. Carry the last exhale over the scene boundary.
  const times=[]
  for(const [page,line,...offsets] of [
    [8,2,.795,3.229,5.581],[9,1,.254,2.927],[9,2,.727,5.751],[9,3,4.471],
    [9,5,.838],[9,6,4.152],[9,7,5.288],[9,8,7.445],[10,1,3.634],[10,2,4.068]
  ])for(const dt of offsets){
    const time=at(page,line)+dt
    times.push(time)
    hit(time,'el_snore',page===8?.372:line<=2?.236:.139)
  }
  for(const sc of chapters)breaths.set(sc,times.filter(t=>t>sc.tIn-2.29&&t<sc.tOut+.267))
  hit(at(9,1)-.112,'creak',.219)
  for(let i=0;i<3;i++)hit(at(9,4)+3.187+i*.438-.082,'el_scissor_snip',1.612,1,.368)
  for(const [line,jump] of [[5,1.547],[7,1.793]]){
    hit(at(9,line)+jump-.214,'pop_out',.338,line===5?1.058:.907)
    hit(at(9,line)+jump+.195,'pop_appear',.236)
  }
  hit(at(10,1)+.177,'tiptoe_pizz',.201)
  for(const [i,p] of plops.entries())hit(at(10,2)+p-.021,'el_stone_plop',.314,.868+.142*i)
  hit(at(10,4)+.32,'whistle_wobble',.658)
  hit(at(10,5)+2.383,'el_big_bonk',.468)
  hit(at(10,5)+2.596,'thud',.269,.837)
  hit(at(10,6)+1.644,'boing_steps_2',.453,.807)
  hit(at(10,7)+.593,'ding_glock',.468)
  hit(at(11,2)+3.031,'el_nc_lid_ding',.339)
  for(const [i,dt] of [.888,2.276,4.012].entries())hit(at(11,3)+dt,'marimba_'+(1+i),.518)
  hit(at(11,3)+5.312,'crunch',.239)
  hit(at(11,7)+2.145,'ding_glock',.648)
}
function sleeping(s,amount){
  const {t}=s
  let snore=0
  for(const at of breaths.get(s.sc)||[]){
    if(t<at-.234||t>at+2.191)continue
    snore=Math.max(snore,pulse(t,at+.324,at+.974,.558)*amount)
    for(let j=0;j<3;j++){
      const u=clamp((t-at-j*.298)/1.525)
      if(!u||u===1)continue
      const zed=s.use('breath '+j,g=>{
        patch(g,0,0,0,[[-.082,.109],[.101,.109],[.101,.067],[-.026,-.068],[.111,-.068],[.111,-.109],[-.091,-.109],[-.091,-.064],[.031,.065],[-.082,.065]],'#713f76',null,0,296)
      })
      const p=V(2.662-.131*j-.778*u+.12*sin(u*pi*2),2.261+1.164*u,.087)
      inFrame(zed,...p.toArray(),amount*(.796+.175*j)*arc(u),.174*sin(5.3*u-.472*j)-.209)
    }
  }
  return snore
}
function sleepIn(s,full=1,gap=0,lower=0,wake=0){
  bedsteadAt(s,farBed)
  const b=farBed
  const wolf=s.actor('e',b.hip,b.seatZ,1.272*b.dir,b.h+floor)
  wolf.bed=wolf.stand=wolf.disguise=1
  wolf.sleep=1-wake
  wolf.snore=sleeping(s,1-wake)
  wolf.belly=full
  wolf.gap=gap
  wolf.hideFeet=lower<.526
  wolf.sneer=.171
  wolf.nod+=.094-.141*wolf.snore
  wolf.focus+=.09
  wolf.tilt+=.052*sin(s.t*2.98)
  wolf.raised=.086+.044*wolf.snore
  wolf.perk=-.17+.198*wolf.snore
  const release=ease(lower,.07,.576)
  for(const d of sides){
    arm(wolf,d,.356+.066*full,.89+.113*full+.078*wolf.snore,-.111,1-release)
  }
  spread(s,b,1-lower,1-release,0,full*(1-lower))
  return wolf
}

function atWindow(s){
  const {t,at,step,beat}=s
  // The brim crosses the centre stile before he turns an ear to the
  // snore. He doubles back along the garden path to the door on the left.
  const p=s.sight(.524,.218,-3.17)
  const walk=step(1,3.018,-.317),leave=step(2,1.413,2.401)
  const hear=beat(1,.584,.994,.451),listen=beat(2,-.038,.508,.351)
  const d=s.actor('d',-1.756,p.z,1.343,p.y-1.736)
  d.scale=d.groundScale=.923
  go(d,p.x,p.z,walk,.452)
  d.look=1
  d.focus+=.208*hear+.321*listen
  d.tilt-=.194*hear+.091*listen
  d.lean+=.121*hear+.148*listen
  d.nod+=.193*hear+.118*listen
  d.surprise=.729*hear
  arm(d,-1,.373,1.429,.208,Math.max(hear,.864*listen),'open')
  if(leave)go(d,-1.756,p.z,leave,-1.256)
}
function snipBeats(s){
  const first=s.at(4)+3.187
  let press=0,gap=0
  for(let i=0;i<3;i++){
    const hit=first+.438*i
    press+=pulse(s.t,hit-.02,hit+.025,.163)
    gap+=ease(s.t,hit,hit+.329)/3
  }
  return {first,press,gap}
}
function rescue(s){
  const {t,at,step,beat,progress}=s
  const {first,press,gap}=snipBeats(s)
  const lower=step(3,1.49,1.921)
  const wolf=sleepIn(s,1-.21*step(5,.889,1.348)-.339*step(7,1.113,1.697),gap,lower)
  wolf.seam=lower>.17
  if(t<at(2)+4.141)return atWindow(s)
  const d=s.actor('d',-5.592,.217,1.347)
  go(d,.903,.108,step(2,3.836,4.141),1.261)
  const see=beat(3,.036,.194,.219)
  d.surprise=.902*see
  d.nod+=.135-.264*see
  d.lean-=.153*see
  d.focus+=.432
  arm(d,-1,.476,1.229,.237,see,'open')
  const inspect=step(3,1.191,.637)
  if(inspect)go(d,2.017,.63,inspect,1.551)
  d.yaw+=.211*inspect
  d.focus-=.389*inspect
  d.lean+=.142*inspect
  const pull=beat(3,.316,.641,.429)
  d.tilt-=.062*pull
  d.nod+=.19*pull
  const back=step(3,.876,3.628)
  if(back){
    go(d,1.563,.518,back)
    d.yaw=1.762-.106*back
    d.look=1
  }
  if(pull>0)s.after(()=>{
    const {pos,across}=s.H.scene.getObjectByName('flower quilt').userData.parts
    const graspCorner=V().fromBufferAttribute(pos,7*(across+1)+18)
    grasp(d,1,graspCorner,pull)
    d.obj.pose(s.now,d)
  })
  const pity=beat(3,.731,.941,.316),intent=beat(4,.137,.943,.526)
  d.sad=.588*pity
  d.nod+=.056*intent+.031*press-.099*back
  d.lean+=.069*intent+.039*press
  arm(d,-1,.076,1.273,.343,pity,'open')
  arm(d,-1,.391,1.118,.362,intent,'open')
  const reach=beat(4,.421,.81,.639)
  const unfold=beat(4,.148,.969,.385)
  if(unfold>0)snip(s,wolf,d,unfold,reach,press,first)
  escape(s,wolf,d)
}
function snip(s,wolf,d,unfold,reach,press,first){
  const clips=s.use('paper snips',g=>{
    const leaves=[]
    for(const v of sides){
      const joint=group(g,.198,0,.022*v)
      joint.scale.y=v
      patch(joint,0,0,0,soft([[-.143,-.012],[.034,-.042],[.533,-.016],[.567,.028],[.29,.071],[.051,.089],[-.112,.047]],1),'#c3b6ac',(o,a,r,l)=>{
        l('#fff6dc',.021,[.04,-.019],[.5,-.009])
      })
      cut(joint,oval(-.152,-.043,.119,.092),carmine,null,0,0,.013,{holes:[oval(-.158,-.044,.069,.051)],thickness:.032})
      leaves.push({v,joint})
    }
    disk(g,.198,0,.072,.039,.039,wheat)
    return {leaves}
  })
  s.after(()=>{
    const aim=wolf.obj.tab.localToWorld(V(0,-.208+.419*clamp((s.t-first+.157)/1.19),.064))
    const start=aim.clone().add(V(-.632,-.082,.363))
    grasp(d,1,start,reach)
    d.obj.pose(s.now,d)
    const hand=wrist(d,1)
    const dir=V(.53,.794,.17).lerp(aim.clone().sub(hand).normalize(),reach).normalize()
    inFrame(clips,...hand.toArray(),unfold)
    clips.quaternion.setFromUnitVectors(V(1,0,0),dir)
    for(const {joint,v} of clips.userData.parts.leaves)joint.rotation.z=v*(.296-.326*press)*reach
    for(let i=0;i<3;i++){
      const time=s.t-first-.438*i
      if(time<=0||time>=.593)continue
      const u=clamp(time/.593)
      const q=wolf.obj.tab.localToWorld(V(0,-.161+i*.154,.11))
      const knot=s.use('loose button '+i,g=>{
        disk(g,0,0,0,.056,.055,cream,o=>{for(const d of sides)o(violet,d*.022,0,.012)})
      })
      inFrame(knot,q.x-.427*u,q.y+.389*arc(u)-.307*u,q.z+.359*u,1-u*u,4.697*u)
    }
  })
}

// Each passenger unfolds at the real opening, leads with the head and
// tucks the feet over the rim before landing on the rug.
function hopOut(s,wolf,child,x,z,dir){
  const start=s.at(child?5:7)+(child?1.547:1.793)
  const t=s.t-start
  if(t<-.802)return
  const u=clamp(t/(child?1.486:1.702)),fly=ease(u,0,1)
  const pop=ease(t,-.802,.09),arrive=ease(t,1.023,1.71)
  const guessed=V(3.02,1.601,-.121)
  const origin=guessed.clone().lerp(V(x,floor,z),fly)
  const hop=arc(u)
  const o=s.actor(child?'a':'c',origin.x,origin.z,mix(-.282,dir,fly),origin.y+.8*hop)
  o.scale=.328*pop+.672*ease(u,.046,.728)
  o.lean+=.116*hop
  o.fly=hop
  o.tilt+=.139*hop*(child?1:-1)
  o.nod+=.153*hop+.336*arc(arrive)
  o.down+=.139*arc(arrive)
  o.leap=arc(fly)
  o.hideFeet=u<.14
  const stretch=pulse(t,.069,1.122,.443)
  both(o,.474+.126*hop,1.39-.134*hop,.221,stretch,'open')
  o.surprise=.819*pop*(1-arrive)
  o.joy=.89*hop
  if(u<1)s.after(()=>{
    const portal=wolf.obj.tab.localToWorld(V(0,-.151,.11))
    const p=portal.clone().sub(guessed).multiplyScalar(1-fly)
    o.obj.root.position.add(p)
    halo(s,child?'jump free':'up at last',portal,clamp((t+.344)/1.228),child?yellow:cream,9,.805)
  })
  return o
}
function moveBack(o,x,z,u,angle){
  const start=o.yaw
  go(o,x,z,u)
  o.yaw=mix(start,angle,u)
  o.lean-=.154*arc(u)
  o.look=Math.sign(angle)
}
function escape(s,wolf,d){
  const {step,beat,at,t}=s
  const free=step(5,2.674,-.497)
  if(!free)return
  moveBack(d,-1.352,-.223,free,.846)
  const room=step(7,1.735,-.672)
  if(room)moveBack(d,-2.824,-.083,room,.89)
  const relief=beat(5,.769,1.121,.381)+beat(7,.537,.903,.549)
  d.nod+=.214*relief-.273*beat(5,.313,.747)-.308*beat(7,.222,.512)
  d.focus+=.684*free
  d.lean-=.141*free
  d.joy=.839*relief+.82*beat(8,.289,1.049,.532)
  const catchThem=beat(5,.453,.916,.463)+beat(7,.192,.387,.409)
  both(d,.281,1.194,.389,catchThem,'open')
  arm(d,-1,.09,1.183,.324,beat(8,.114,1.173,.631),'open')
  const hood=hopOut(s,wolf,true,.397,1.127,-1.047)
  if(!hood)return
  const shiver=beat(6,.038,.844,.574),dark=beat(6,.819,1.035,.32)
  hood.focus-=.448
  hood.tilt+=.059*shiver*sin(13.435*t)
  hood.nod+=-.274*shiver+.252*dark
  hood.sad=shiver+.86*dark
  hood.shut=beat(6,.064,.251)+dark
  arm(hood,-1,.059,1.186,.344,shiver,'open')
  arm(hood,1,.168+.046*shiver,1.235+.16*dark,.338,Math.min(1,shiver+dark),'open')
  const call=beat(7,.067,.309,.585)
  const follow=step(7,1.644,1.623)
  hood.yaw+=1.835*call
  hood.look=mix(hood.look,1,call)
  hood.focus+=1.01*call
  hood.nod-=.439*call+.174*follow
  hood.tilt+=.169*call
  const granny=hopOut(s,wolf,false,-1.07,.596,1.022)
  if(!granny)return
  const reunited=beat(7,.662,.918,.454)
  granny.joy=.716*reunited
  hood.joy=.753*reunited
  granny.nod+=.198*reunited
  granny.look=mix(-1,1,follow)
  granny.focus+=.463*follow
  granny.lean+=.097*reunited
  arm(granny,1,.134,1.205,.318,reunited,'open')
  grandmaHug(s,hood,granny)
}
function grandmaHug(s,hood,granny){
  const {beat,step,t}=s
  const approach=step(8,1.686,.514),close=step(8,.923,2.291)
  const rock=.045*sin(4.036*t)*close
  if(approach){
    moveBack(hood,.231,.913,approach,-1.315)
    moveBack(granny,-.582,.811,approach,1.417)
    hood.focus+=.328*approach
    granny.focus-=.311*approach
  }
  const offer=step(8,.708,-.169),heard=step(8,.587,.662)
  granny.tilt+=.173*close+rock
  granny.lean+=.031*close
  granny.nod+=.241*offer-.137*close
  granny.focus-=.387*close
  granny.down+=.109*close
  hood.nod+=.213*close
  hood.focus+=.058*close
  hood.tilt+=.107*close+rock
  hood.lean+=.079*close
  hood.toes=close
  for(const [o,sign,w] of [[granny,1,offer],[hood,-1,heard]]){
    o.twist=sign*.976*approach
    for(const d of sides){
      const front=sign*d<0
      arm(o,d,.545-(front?.229:.354)*close,1.231-.194*close+.078*(front?1:-1)*sign,
        .243+.279*close,w,'open')
    }
    o.focus-=sign*(.801*approach+.083*close)
    o.shut=close
    o.joy=Math.max(o.joy,.854*close)
  }
  // Let the forearms cross at different heights. The nearer hand
  // reaches the sleeve and its fingers turn around the upper arm.
  if(close>0)s.after(()=>{
    const shoulder=(o,side)=>o.obj.rig.limbs[side<0?0:1].arm.base.getWorldPosition(V())
    const a=shoulder(hood,1),c=shoulder(granny,-1)
    for(const [o,d,p,q] of [[granny,-1,c,a],[hood,1,a,c]]){
      const goal=q.clone().add(V(d*.021,d<0?.061:-.207,.054))
      const length=.531*o.size
      const grip=p.clone().add(goal.sub(p).clampLength(0,length))
      grasp(o,d,wrist(o,d).lerp(grip,close))
      o.signs[d<0?0:1]='open'
      o.obj.pose(t,o)
      const wristPin=o.obj.rig.limbs[d<0?0:1].gesture.wrist
      const turn=new T.Quaternion().setFromEuler(new T.Euler(-1.34,.181*d,.021))
      wristPin.quaternion.slerp(turn,close)
    }
  })
}

const plops=[1.189,1.944,2.773]
function stone(s,wolf,o,i){
  const {t,at}=s,fall=at(2)+plops[i]
  const duration=.794+i*.137
  const throwAt=fall-duration
  const release=ease(t,throwAt,throwAt+.477)
  const raise=ease(t,throwAt-.791,throwAt+.188)
  const exert=arc(raise)
  const hit=pulse(t,fall-.038,fall+.029,.259)
  const u=clamp((t-throwAt)/duration)
  const k=i===0?1.084:i===1?.884:.839
  const arrival=ease(t,fall-.09,fall+.083)
  o.down+=.102*exert
  o.lean+=.206*exert+.109*(1-raise)-.118*arc(release)
  o.nod+=.145*(1-raise)-.34*arc(u)+.081*hit
  o.tilt+=.024*sin(7.858*t+i)*(1-release)
  o.shut=.842*exert
  o.toes=arc(release)
  if(t>fall+.139)return
  const rock=s.use('stone '+i,g=>{
    const fold=folds(s.H,.648)
    fold(g,0,0,0,'#9b8a80',[[-.175,.164,.077],[-.107,.25,.161],[.027,.277,.167],[.132,.169,.119],[.19,.081,.064]])
    const rock=soft([[-.288,-.036],[-.147,.107],[-.039,.217],[.109,.203],[.247,.091],[.291,-.046],[.248,-.139],[.067,-.209],[-.191,-.17]],2)
    cut(g,rock,['#aca195','#b19e8a','#8d8b89'][i],(o,a,r,l)=>{
      o('#e0cdb5',-.086,.101,.126,.047,.679)
      o('#786056',.19,-.065,.047,.032,.36)
      o('#8e7769',.102,-.096,.034,.024)
    },0,0,.126,{thickness:.097})
  })
  both(o,.278,.844+.448*raise-.064*exert,.361+.096*raise,1-release,'hold')
  s.after(()=>{
    const target=wolf.obj.tab.localToWorld(V(.069*(i-1),0,.087))
    const a=wrist(o,1),b=wrist(o,-1)
    const middle=a.clone().lerp(b,.5)
    const c=middle.clone().lerp(target,u*u)
    c.y+=(.963+.244*i)*arc(u)+.036
    // Once thrown, the pebble follows its own parabola even as the
    // wrists drop back to the carrier's sides.
    const flight=clamp((t-throwAt)/duration)
    const p=V(o.x+.421*o.size,floor+1.337*o.size,o.z+.273*o.size)
    p.lerp(target,flight)
    p.y+=(1.089+.182*i)*arc(u)
    c.lerp(p,ease(u,.041,.226))
    inFrame(rock,...c.toArray(),o.size*k*(1-arrival),u*4.83-.158,(o.yaw-.673*sin(o.yaw))*(1-u)+pi*u)
  })
}
function stones(s){
  const {t,at,step,over,beat,progress}=s
  const wake=step(3,.578,.469),start=step(3,.654,.902)
  const full=.451+.183*plops.reduce((sum,offset)=>sum+step(2,.347,offset-.052),0)
  const close=step(2,.929,2.816)
  const wolf=sleepIn(s,full,1-close,1,wake)
  wolf.seam=wake<.491
  for(const hit of plops){
    const jolt=arc(step(2,.539,hit-.017))
    wolf.raised+=.18*jolt
    wolf.nod+=.143*jolt
  }
  const move=step(1,4.708,-.691)
  const hood=s.actor('a',-4.568,1.164,1.478)
  go(hood,1.214,.934,move,1.263)
  const c=s.actor('c',-1.286,.031,.954)
  go(c,-.128,.316,step(1,1.988,2.11),1.258)
  const d=s.actor('d',-3.112,-.581,1.054)
  go(d,-1.623,.026,step(1,2.671,1.666),1.196)
  const cast=[hood,c,d]
  for(const [i,o] of cast.entries()){
    o.focus+=.396
    stone(s,wolf,o,i)
    o.look=1
  }
  if(wake)tripped(s,wolf,cast,wake,start)
}
function tripped(s,wolf,cast,wake,start){
  const {t,at,step,over,beat,progress}=s
  const jump=progress(3,1.488,1.341)
  const land=ease(jump,.072,.932)
  const compress=beat(3,.744,.826,.281)
  wolf.surprise=wake
  wolf.raised=(wolf.raised+start*.867)*(1-land)
  wolf.bed=1-ease(jump,.113,.724)
  wolf.x=mix(farBed.hip,1.243,land)
  wolf.z=mix(farBed.seatZ,1.033,land)
  wolf.y=floor+farBed.h*(1-ease(jump,.49,.98))+.4*arc(jump)
  wolf.yaw=mix(-1.272,-.863,land)
  wolf.perk+=wake
  wolf.nod-=.207*wake
  wolf.down+=.144*compress
  wolf.lean+=.171*compress
  wolf.heavy=true
  for(const [i,o] of cast.entries()){
    const retreat=step(3,1.463,.509+i*.146)
    if(retreat)moveBack(o,[-.878,-2.087,-3.361][i],[.961,.415,.138][i],retreat,1.132)
    startle(o,beat(3,.313+i*.033,.754,.342))
    o.surprise=Math.max(o.surprise,.62*retreat)
  }
  heavyExit(s,wolf,cast)
}

function heavyExit(s,wolf,cast){
  const {t,at,step,beat,progress,over}=s
  if(t<at(3)+2.713)return
  // He has come down facing the startled family. The first attempt
  // to take a step to the right turns into a struggle for balance.
  const turn=step(3,1.319,2.758)
  go(wolf,1.763,1.266,turn,1.256)
  wolf.yaw=mix(-.863,1.256,ease(turn,.047,.849))
  const look=beat(4,.117,.598,.454)
  const heave=beat(4,.44,.878,.388)
  const toppleTime=at(5)+2.5
  const stutter=step(5,1.728,-.155)
  if(stutter)go(wolf,2.182,1.316,stutter,1.273)
  const wobble=pulse(t,at(4)+.146,toppleTime-.733,.446)
  const fall=clamp((t-toppleTime+.713)/.713)
  const flat=fall*fall*(1.447-.447*fall)
  const spring=step(6,1.478,.016)
  const lying=flat*(1-spring)
  const bump=arc(clamp((t-toppleTime)/.413))
  const recover=arc(spring)
  wolf.fallen=lying
  wolf.stagger=.197*wobble*sin(t*5.884)+.094*recover
  wolf.y+=.067*bump
  wolf.weightShift=.466*look+.172*heave-.224*arc(fall)+.094*wobble*cos(5.867*t)+.068*recover
  wolf.shut=pulse(t,toppleTime-.098,toppleTime+.537,.271)+.896*recover
  wolf.nod+=.674*look+.433*heave+.071*sin(7.541*t)*wobble
  wolf.focus+=.263*turn-.474*look
  wolf.sad=.618*heave+.282*lying+.377*spring
  wolf.tilt+=.124*wobble*sin(t*5.493)
  wolf.surprise=1-.623*look-.383*heave
  wolf.angry=.227*recover
  wolf.perk-=.871*lying
  const jump=clamp((t-toppleTime)/.872)
  if(jump>0&&jump<1){
    const boom=V(1.698,.521,1.634)
    halo(s,'thump',boom,jump,cream,9,.926)
    sprinkle(s,'carpet dust',2.083,floor+.16,1.526,jump,'#ecc173',9,.463,2.267)
  }
  const flee=step(6,4.433,1.618)
  if(flee){
    go(wolf,6.392,1.156,flee,1.49)
    wolf.surprise=1-.387*flee
    wolf.nod+=.238*flee
    wolf.focus-=.051*flee
    wolf.lean+=.116*arc(flee)
    wolf.absent=flee===1
  }
  for(const [i,o] of cast.entries()){
    const shock=pulse(t,toppleTime+.168+.061*i,toppleTime+.464+.081*i,.237)
    const check=beat(5,.738,.947,.317)
    const clear=step(6,1.551,4.976+i*.197)
    const call=beat(7,.166,.493,.448)
    const delight=step(7,.687,-.217+.114*i)
    o.surprise=Math.max(.625*(1-clear),shock)
    o.nod+=.461*lying+.121*check-.213*clear
    o.sad=.621*check
    o.lean+=.186*check
    o.tilt+=.06*wobble*sin(t*4.669+i)
    jumpReaction(s,o,i,shock,toppleTime)
    if(clear){
      go(o,[.236,-.894,-2.273][i],[.799,.397,.26][i],clear,[.57,.647,.594][i])
      o.focus-=.317*clear
    }
    o.joy=.86*delight
    const hop=progress(7,.957,.303+.184*i)
    jumpUpForJoy(o,hop,call,i)
  }
}
function jumpReaction(s,o,i,shock,impact){
  startle(o,shock)
  jump(o,clamp((s.t-impact+.114-i*.047)/.796),.196-.038*i)
}
function jumpUpForJoy(o,u,w,i){
  jump(o,u,.264+.05*i)
  o.leap=arc(u)
  both(o,.552,1.401,.224,w,'open')
  o.tilt-=.114*sin(pi*u)*w
}

// A low extension of the embroidered cloth on the evening plate. Only
// its folds and the things which must be handled come forward off the page.
const linen=1.263
function tablecloth(s){
  const g=s.use('supper cloth',g=>{
    const paper='#fff0c1',print='#d16d3b',border='#d59c43'
    const L=2.011
    for(const d of sides)block(g,d*1.642,floor,.539,.164,linen-floor-.161,.161,'#784128')
    block(g,0,linen-.144,.421,3.917,.113,1.013,'#984624')
    board(g,0,linen-.013,.966,L*2,1.068,paper,(o,a,r,l)=>{
      for(let j=-7;j<=7;j++){
        const x=j*.274
        l('#ebbc72',.006,[x,.001],[x+.097,.338],[x+.039,1.062])
      }
      for(let j=0;j<2;j++)r(border,-L,.053+.038*j,L*2,.011)
    }).rotation.x=-pi*.5
    const seam=[[L+.011,.002],[1.95,.002],[-1.95,.002],[-L-.011,.002]]
    for(let j=0;j<16;j++){
      const x=-L+j*(2*L/16),y=-.559-.037*cos(j*2.1)
      seam.push([x,y],[x+.116,y-.127],[x+.251,y-.011])
    }
    patch(g,0,linen,.966,soft(seam,1),paper,(o,a,r,l)=>{
      for(let j=-7;j<=7;j++){
        const x=j*.269
        r('#dc903012',x-.047,-.68,.095,.672)
        for(let i=0;i<5;i++){
          const q=i*2*pi/5
          o(j%2?print:border,x+.049*sin(q),-.394+.051*cos(q),.024,.038,-q)
        }
        o('#81372b',x,-.394,.022,.021)
        l('#79935c',.008,[x-.061,-.454],[x,-.474],[x+.061,-.455])
        for(const d of sides)o('#78984d',x+d*.058,-.467,.032,.014,.427*d)
      }
      for(let j=0;j<3;j++){
        r(j===1?print:border,-L,-.544+j*.016,2*L,j===1?.013:.006)
      }
    },0,235)
    for(const d of sides){
      patch(g,d*L,linen,.973,soft([[-.136*d,.012],[.126*d,-.163],[.203*d,-.668],[.032*d,-.706],[-.106*d,-.532]],1),paper,(o,a,r,l)=>{
        l(border,.021,[-d*.061,-.443],[d*.042,-.558],[d*.18,-.508])
        l('#e6bb70',.011,[d*.023,-.046],[d*.042,-.314],[d*.138,-.667])
      }).rotation.y=-d*.536
    }
  })
  hamper(s,V(-1.812,linen+.421,.669),.719,0,.191,1,false)
  return g
}
function tea(s){
  const {beat,step}=s
  if(s.plate==='rh_bg_room_v3'){
    bedsteadAt(s,farBed);spread(s,farBed)
    for(const [i,ch] of [...'acd'].entries()){
      const o=s.actor(ch,[.236,-.894,-2.273][i],[.799,.397,.26][i],[.57,.647,.594][i])
      const lead=step(1,.843,.285+.217*i)
      const urge=beat(1,.229+.028*i,.376+.037*i,.444)
      const walk=step(1,4.416,1.239+i*.358)
      o.nod+=-.213+.19*lead+.084*urge
      o.focus+=.079+.246*lead
      o.joy=.86*(1-lead)+.711*urge
      arm(o,1,.562,1.126,.281,urge,'open')
      go(o,[5.872,4.612,3.093][i],[1.265,1.079,.826][i],walk,1.281)
    }
    return
  }
  tablecloth(s)
  const girl=s.actor('a',-1.182,-.309,.421,.552)
  const granny=s.actor('c',.062,-.35,-.351,.419)
  const hunter=s.actor('d',1.418,-.426,-.534,.201)
  const cast=[granny,girl,hunter]
  for(const [i,o] of cast.entries()){
    o.hideFeet=true
    o.lean+=.049
    o.nod+=.056
    both(o,.267,.971,.295,1,'hold')
    teaCup(s,o,i)
    shareSnack(s,o,i)
  }
  gratitude(s,girl,granny,hunter)
  // The friend from the morning walk settles on the far side of the
  // evening window. Use the two upright strips to mask his flight.
  const land=s.step(7,1.718,3.843)
  if(land>0){
    const z=-2.158
    const p=s.sight(.946-.118*land,.375-.125*(1-land)-.071*arc(land),z)
    const call=beat(7,1.133,1.271,.267)
    const bird=chirp(s,'f',p.x,p.y+.084*call,p.z,-1.24,.832,.775*(1-land)+.26*call,call)
    bird.tilt-=.141*land
    foreground(s,'sundown wall',[[.883,.114],[.979,.114],[.979,.427],[.883,.427]],z+.721)
    foreground(s,'sundown sill',[[.756,.37],[.886,.37],[.886,.411],[.756,.411]],z+.603)
  }
}
function saucer(s,key,p,r){
  const g=s.use('saucer '+key,g=>{
    const fold=folds(s.H,.885)
    fold(g,0,0,0,cream,[[0,.096],[.015,r-.02],[.039,r]])
    fold(g,0,0,0,'#426b89',[[.039,r],[.05,r-.008]])
    fold(g,0,0,0,ivory,[[.05,r-.014],[.054,r-.028]])
  })
  g.position.set(p.x,linen,p.z)
}
function teaCup(s,o,i){
  const d=i===1?-1:1
  const k=[1,.896,1.038][i]
  const rest=V(o.x+d*[.211,.193,.282][i],linen+.057+.101*k,o.z+.521)
  saucer(s,'tea '+i,rest,.204)
  const cup=s.use('china '+i,g=>{
    const fold=folds(s.H,.89),c=['#90538f','#c32331','#326947'][i]
    fold(g,0,0,0,cream,[[-.106,.078],[-.081,.097],[-.041,.126],[.108,.152]])
    fold(g,0,0,0,c,[[.091,.153],[.115,.153]])
    fold(g,0,0,0,ivory,[[.115,.153],[.124,.147]])
    const tea=fold(g,0,0,0,'#ac5525',[[.124,.124],[.129,.125]])
    const handle=[]
    for(let j=0;j<=20;j++)handle.push([d*(.11+.123*sin(pi*j/20)),.09*cos(pi*j/20)])
    for(let j=20;j>=0;j--)handle.push([d*(.123+.068*sin(pi*j/20)),.053*cos(pi*j/20)])
    patch(g,0,.003,0,handle,cream)
    for(let j=0;j<5;j++){
      const q=j*2*pi/5
      disk(g,.053*sin(q),.048*cos(q),.138,.019,.026,c).rotation.z=-q
    }
    disk(g,0,0,.146,.021,.021,yellow)
    return {tea}
  })
  const t=s.t-s.at(2)-[.231,.013,.409][i]
  const reach=ease(t,.051,.567)*(1-ease(t,2.964,3.463))
  const raise=ease(t,.573,1.427)*(1-ease(t,2.142,2.959))
  const drink=ease(t,1.39,1.935)*(1-ease(t,2.189,2.517))
  o.nod+=.172*reach-.239*raise-.109*drink
  o.shut=.93*drink
  o.lean+=.073*reach-.048*raise
  o.tilt+=.051*d*raise
  o.joy=.751*pulse(t,2.401,2.738,.263)
  cup.userData.parts.tea.visible=t<1.939
  if(t<3.399)steam(s,'tea '+i,rest.clone().add(V(.022,.11,-.034)),.232*(1-ease(t,.491,1.166)),.274,1.166,'#fffede',1)
  s.after(()=>{
    const p=rest.clone().lerp(mouth(o).add(V(d*.027,-.117+.091*drink,.112+.02*drink)),raise)
    p.y+=.057*arc(raise)
    p.x+=.062*d*arc(raise)
    inFrame(cup,...p.toArray(),k,0,0)
    cup.rotation.x=-.625*drink
    if(!reach)return
    grasp(o,d,wrist(o,d).lerp(cup.localToWorld(V(d*.172,-.008,-.024)),reach))
    o.obj.pose(s.now,o)
  })
}
function shareSnack(s,o,i){
  const d=i===1?1:-1
  const milk=i===1
  const food=snack(s,i,'supper')
  const k=[.987,.899,1.053][i]
  const rest=V(o.x+d*[.233,.247,.335][i],linen+(milk?.188*k:.058+[.11,0,.131][i]*k),o.z+.439)
  if(!milk)saucer(s,'food '+i,rest,.239)
  const t=s.t-s.at(3)
  const start=t-[.036,1.407,3.12][i]
  const biteTime=t-4.821-.269*i
  const ready=ease(start,-.146,.268)
  const lift=ease(start,.258,1.047)*(1-ease(biteTime,1.259,1.928))
  const bite=ease(biteTime,-.414,.071)*(1-ease(biteTime,.849,1.296))
  const eating=pulse(biteTime,.07,1.031,.194)
  const invite=arc(ease(start,-.146,1.213))
  const nibble=sin(15.53*biteTime)*eating
  const lower=1-ease(biteTime,1.92,2.279)
  const raise=ready*lower
  o.nod+=.257*invite-.137*lift+.076*nibble+.039*bite
  o.lean+=.096*invite+.051*lift+.016*nibble
  o.tilt-=.051*d*lift
  o.joy+=.812*pulse(biteTime,.118,1.238,.331)
  const scale=milk?k:k*(1-.421*ease(biteTime,.06,.302)-.579*ease(biteTime,.664,.851))
  if(milk){
    const uncap=ease(start,-.181,.218)
    food.userData.parts.lid.visible=uncap===0
    const pluck=pulse(start,-.196,-.03,.363)
    if(pluck){
      o.lean+=.216*pluck
      o.twist=.296*pluck
      s.after(()=>{
        const p=V(rest.x-.12-.062*uncap,linen+.335+.032*uncap,rest.z-.052)
        grasp(o,-1,wrist(o,-1).lerp(p,pluck))
        o.obj.pose(s.now,o)
      })
    }
    if(uncap){
      const lid=s.use('little red cap',g=>{
        folds(s.H,.754)(g,0,0,0,ruby,[[0,.073],[.041,.073]])
      })
      inFrame(lid,rest.x-.067*uncap,linen+.326*(1-uncap)+.103*arc(uncap),rest.z+.246*uncap,1,.77*arc(uncap))
    }
  }
  s.after(()=>{
    const p=rest.clone().lerp(V(o.x+.291*d,1.638-.059*i+.013*sin(s.now*3.71+i),o.z+.46),lift)
    p.y+=.055*arc(lift)
    const end=mouth(o).add(V(.01*d,milk?-.105:-.041,.094+.031*milk+.062*milk*bite))
    p.lerp(end,bite)
    inFrame(food,...p.toArray(),Math.max(.001,scale),.13*d*lift*(1-bite))
    food.visible=scale>.02
    food.rotation.x=milk?-1.07*bite:-.233*bite
    const touch=food.localToWorld(V(d*(milk?.089:.074),milk?-.008:-.069,-.063))
    if(!raise)return
    grasp(o,d,wrist(o,d).lerp(touch,raise))
    o.obj.pose(s.now,o)
    if(start>.89&&start<1.524)halo(s,'share '+i,p.clone().add(V(0,.028,.11)),(start-.89)/.634,yellow,5,.256)
  })
}


function atHeart(o,d,x,y,z,w,gesture='hold'){
  if(w<=0)return
  const [before,h,depth]=o.hands[d===1?1:0]
  arm(o,d,mix(d*before,x,w),mix(h,y,w),mix(depth,z,w),1,gesture)
}
function gratitude(s,girl,granny,hunter){
  const {beat,t,step,over}=s
  // A call across the table. Granny thanks each in turn, and the
  // two listeners finish chewing before they look up to answer her.
  const thanks=beat(4,.021,.461,.335)
  const warm=beat(4,.498,.962,.566)
  const returnBow=beat(4,.588,.744,.402)
  const toward=step(4,.986,-.114)
  const hunterTurn=beat(4,.231,.551,.483)
  const confession=beat(5,.017,.571,.674)
  const guilty=step(5,.987,.337)*(1-step(6,.886,-.624))
  const bow=step(5,1.336,4.213)*(1-step(6,1.018,-.615))
  const soften=beat(5,.398,1.102,.774)
  const up=step(6,1.015,-.204)
  const vow=beat(6,.054,.467,.583)
  const earnest=beat(6,.371,.81,.492)
  const shake=sin(3.478*pi*over(6,.555,.861))*beat(6,.588,.811,.291)
  const lift=step(7,1.256,.598)
  const clasp=step(7,.671,1.46)
  const settle=step(7,1.228,2.757)
  const remember=step(7,.623,3.215)
  const sway=sin(2*pi*over(7,.407,.61))*clasp
  girl.yaw+=.428*toward-.451*bow-.331*settle
  girl.look=1
  girl.focus+=.503*toward-.362*bow+.178*shake-.564*settle
  girl.tilt+=.077*thanks-.139*confession+.066*bow+.084*remember
  girl.nod+=.052*returnBow-.095*toward+.518*bow+.108*confession+.117*vow+.197*lift+.142*sway+.019*shake
  girl.lean+=.412*bow+.132*lift
  girl.shut+=.96*bow
  girl.sad+=.85*guilty
  girl.joy+=.788*warm+.767*remember
  const chest=confession+vow+.94*earnest
  atHeart(girl,-1,.083,1.19,.318,Math.min(1,chest))
  atHeart(girl,1,.481,1.352,.237,beat(6,.15,.493,.598),'promise')
  granny.yaw+=.721*hunterTurn-.346*toward+.306*settle
  granny.focus+=.893*hunterTurn-.489*toward+.428*settle
  granny.look+=hunterTurn*2
  granny.lean+=.121*thanks+.164*soften+.108*lift
  granny.nod+=.103*thanks+.071*sin(10*t)*warm+.154*bow+.128*sway+.083*clasp
  granny.tilt-=.086*thanks+.061*soften+.109*remember
  granny.joy+=.934*warm+.81*remember
  granny.sad+=.545*soften
  for(const d of sides)atHeart(granny,d,.568,1.372,.199,thanks,'open')
  atHeart(granny,1,.103,1.167,.339,Math.max(soften,.934*warm,up))
  atHeart(granny,-1,.122,1.139,.303,warm)
  hunter.focus-=.319*toward+.187*guilty-.133*settle
  hunter.lean+=.162*returnBow+.118*confession
  hunter.nod+=.307*returnBow+.117*toward+.129*guilty+.097*clasp+.08*sin(t*4.6)*vow
  hunter.tilt+=.106*soften
  hunter.joy+=.938*warm+.76*remember
  hunter.sad+=.514*guilty
  atHeart(hunter,-1,.117,1.123,.294,Math.max(returnBow,.86*clasp))
  const contact=V(-.581,1.685+.053*sway+.038*remember,.027+.033*settle)
  pinky(s,granny,girl,contact,lift,over(7,.418,.566),-1,true)
}
