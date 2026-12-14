import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales12b'
import {foreground} from '../stage.js?v=tales12b'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales12b'

// Eleven pages, one continuous current from the palace and back to the sky.
// The sea and the prows share their height with the puppets, so a break in
// the surface can cover a tail, lift a swimmer or catch a falling object.
const blue='#214477',cream='#fff0cf',foam='#b9eef5',orange='#fd9e27',mint='#58cdc2',pink='#ec9d9d'
export default function play(s){
  ;[null,reef,night,storm,beach,story,spell,steps,garden,wedding,dawn,breeze][s.page](s)
}
play.width=i=>[0,11.85,11.6,11.6,10.35,8.65,9.14,9.43,10.83,10.9,11.71,11.5][i]||10
function swim(s,ch,x,y,z,d,k,tilt=.27,stroke=.674){
  // (x,y) is the navel. Turn about that point, not a phantom pair of feet.
  const o=s.actor(ch,x,z,d*.642,y)
  const h=.735*k*o.size,t=s.now*3.723+o.phase
  o.stroke=stroke;o.roll=-d*(tilt+.057*stroke*sin(t-.215));o.rotationOrder='ZXY'
  o.x+=h*sin(o.roll);o.y+=.075*sin(t*.733)-h*cos(o.roll)
  o.curl=1-.754*tilt;o.scale=k;o.drift=d;o.balance=-.591*o.roll
  o.stream=.611+.336*tilt
  for(const i of sides){
    const q=.5+.5*sin(t+i*1.03)
    arm(o,i,.429+.131*q,.676+.171*q+.446*tilt,.087+.186*q,stroke,'open')
  }
  return o
}
function seaLife(s){
  for(let i=0;i<2;i++){
    const jelly=s.use('parasol '+i,g=>{
      const c=i?'#ec849d':'#9367d0'
      for(let j=-2;j<=2;j++){
        const v=[]
        for(const d of sides)for(let n=0;n<=15;n++){
          const u=(d===1?n:15-n)/15
          v.push([.052*sin(10*u+j*.177)+d*(.046-.035*u*u),-.75*u])
        }
        patch(g,j*.121,0,0,v,shade(c,1+.14*(j%2)))
      }
      for(let j=-2;j<=2;j++)disk(g,.144*j,.008,.04,.143,.119,shade(c,1.36))
      patch(g,0,0,.092,soft([[-.45,-.014],[-.373,.296],[-.146,.449],[.177,.432],[.381,.258],[.428,-.015]],1),c)
    })
    const t=s.now*(1.619+i*.224)+i
    inFrame(jelly,-4.462+i*6.84+.237*sin(t*.361),2.537+.953*i+.271*sin(t),-1.468,.639+.149*i,-.167*cos(t))
    jelly.scale.y*=1+.086*sin(t)
    for(let j=0;j<5;j++)jelly.children[j].rotation.z=.131*sin(t*1.553+j*.437)
  }
  for(const d of sides){
    kelp(s,'forest'+d,4.767*d,.006,1.381,.722)
    bubbles(s,'pearl'+d,V(d*3.961,.197,.492),.802,10,3.584,.183)
  }
  const f=(s.now*.029)%1
  shoal(s,'far',V(7.016-15*f,3.813+.215*sin(s.now*.999),-1.875),-1,.629,8)
}
function flask(s,key,p,k=1,tilt=0,level=0,open=0){
  const g=s.use('glass '+key,g=>{
    const color='#74b5d0',fold=folds(s.H)
    fold(g,0,0,0,color,[[-.211,.121],[-.114,.206],[.027,.209],[.111,.161],[.169,.075],[.309,.076]])
    fold(g,0,0,0,'#d9f7ff',[[.253,.112],[.293,.112]])
    const cork=fold(g,0,.278,0,'#ac6841',[[0,.071],[.104,.096]])
    disk(g,0,-.023,.197,.16,.157,'#bce7f0')
    const juice=disk(g,0,-.022,.219,.148,.149,orange,o=>o('#ffdb4e',-.031,-.034,.103,.092))
    const mark=disk(g,-.112,.036,.244,.019,.064,ivory)
    mark.rotation.z=-.271
    return {cork,juice}
  })
  inFrame(g,...p.toArray(),k,tilt)
  const {cork,juice}=g.userData.parts
  cork.position.set(-.72*open,.278+.41*arc(open)-.45*open,.221*open)
  cork.rotation.z=open*4.67;cork.scale.setScalar(1-open)
  juice.visible=level>.01;juice.scale.y=level
  juice.position.y=-.022-(1-level)*.139
  return g
}
function reef(s){
  const {t,now,step,beat,over,actor}=s
  seaLife(s)
  const gather=over(5),leave=over(12,-.026,.99),arrive=over(2,-.46,.714)
  const mer=swim(s,'c',-1.367+.642*gather+1.433*leave,.999+.218*arrive-.162*gather+.523*over(7)+4.122*leave,.549,1,1.083,.309+.292*beat(5)-.26*leave,.66+.494*beat(12))
  mer.nod+=.375*(gather-over(7))-.432*(beat(7)+leave)
  mer.surprise=.892*beat(8);mer.joy=.671*(beat(3)+beat(8)+beat(11))
  arm(mer,1,.271,1.094,.255,beat(4),'hold')
  wave(mer,-1,over(11))
  for(const d of sides)arm(mer,d,.261,1.483,.246,over(12,-.04,.33),'open')
  const a=swim(s,'a',2.307-1.202*over(8),1.174+.14*sin(now*.866),-.203,-1,.999,.211)
  a.nod+=.15*beat(9)*sin(3*t);a.joy=.54*beat(11)
  arm(a,-1,.537,1.107,.284,s.fit(7,8)* (1-over(11)),'open')
  wave(a,-1,over(12,0,.791))
  const dad=swim(s,'l',4.672-1.536*arrive+.856*over(5),1.951+.492*over(4),-1.261,-1,1,.371)
  wave(dad,-1,over(2));dad.joy=.849*beat(2);dad.nod+=.313*beat(9)
  for(let j=0;j<5;j++){
    const u=step(7,2.474,-.421+j*.487)
    if(u>.999)continue
    const v=step(2,2.364,-.491+.283*j)
    const sis=swim(s,'efghi'[j],-3.759+j*1.189+.381*u,.367+v*(1.97+.552*sin(pi*(j+.121)/4))+4.06*u,-1.345+.099*j,j<3?1:-1,.727,.287-.22*u)
    sis.scale*=v;sis.joy=.631*beat(3,.09*j,.183+.106*j)
    wave(sis,j<3?1:-1,step(3,2.623,.274*j))
    bubbles(s,'tail '+j,V(sis.x,sis.y-.786,sis.z),arc(u),5,1.156,.126)
  }
  const fp=over(3,-.41,1.843)
  for(let j=0;j<3;j++){
    const fish=s.use('tangerine '+j,g=>{
      const c=[orange,'#ffca37','#467449'][j]
      disk(g,.015,0,0,.316,.218,c)
      const fin=patch(g,-.271,0,-.029,soft([[0,0],[-.183,.252],[-.303,.113],[-.199,.022],[-.35,-.081],[-.245,-.254]],1),shade(c,1.392))
      disk(g,.191,.042,.049,.048,.045,ink);disk(g,-.07,-.04,.05,.134,.062,shade(c,1.336)).rotation.z=-.356
      disk(g,-.065,.139,-.028,.149,.139,shade(c,1.416))
      return {fin}
    })
    inFrame(fish,-6.79+15.581*fp-1.128*j,1.479+.487*cos(now*1.377+j),1.464,.729,.171*sin(now*4.11+j))
    fish.userData.parts.fin.rotation.y=.639*sin(now*7.837+j)
  }
  for(let j=0;j<3;j++){
    rock(s,'keepsake'+j,V(.266+j*.41,floor,1.32-.162*j),[.179,.263,.211][j],['#756870','#786878','#ffe0ac'][j])
    halo(s,'find '+j,V(.266+j*.41,.294,1.489),s.progress(6,1.237,1.638+.632*j),cream,5,.264)
  }
  const pick=over(5,.307,.987)-over(6,.255,.625)
  const raise=over(5,.609,1.016)-over(6,.047,.521)
  mer.down+=.112*pick;mer.lean+=.088*pick
  arm(mer,1,.345,.672+.411*raise,.311,pick,'hold')
  s.after(()=>{
    const pos=V(-.119,.274,1.362).lerp(wrist(mer,1),pick)
    flask(s,'treasure',pos,.833,.153*pick)
    halo(s,'blue glass',pos,s.progress(6,1.46,-.387),gold,7,.422)
  })
}
// The same little cutter on the birthday, during the squall and sailing home.
function vessel(s,p,k,tilt,wind,flowers=false){
  const g=s.use('seagoing '+flowers,g=>{
    const sails=[],lights=[]
    const boards='#88472a',line='#482832'
    patch(g,0,0,.133,soft([[-3.394,1.294],[-2.816,.507],[-2.181,.018],[2.452,.018],[2.964,1.101],[1.512,.91],[-1.812,.911]],1),boards,(o,a,r,l)=>{
      for(let j=0;j<5;j++){
        const y=.181*j+.061
        l(j===4?'#d89442':line,.036,[-3.421,y+.196],[-1.827,y],[1.233,y],[3.122,y+.156])
        for(let i=-2;i<=2;i++)r(shade(boards,.803),i*1.32+j%2*.646,y,.037,.147)
      }
    })
    block(g,0,.742,-.172,5.155,.16,.521,'#b36639')
    for(const d of sides){
      const mast=group(g,d*.978+.408,.889,-.229)
      trim(mast,0,1.272,0,.107,2.625,line)
      if(d<0)patch(mast,0,2.344,0,[[0,0],[.833,.146],[0,.274]],orange)
      for(let i=0;i<2;i++){
        const mastY=1.229+.972*i
        const w=.836-.19*i
        trim(mast,0,mastY,.026,w*1.87,.086,line)
        const panel=group(mast,0,mastY,.098)
        patch(panel,0,0,0,soft([[-w*.787,-.031],[w*.787,-.031],[w,-.962],[0,-.902],[-w,-1.051]],1),'#ffefc9',(o,a,r,l)=>{
          for(let j=-2;j<=2;j++)l('#e4cc9e',.013,[j*w*.278,-.016],[j*w*.347,-.994])
          l('#ddaf82',.037,[-w,-.923],[0,-.832],[w,-.9])
        })
        sails.push(panel)
      }
      trim(g,d*2.667,.984,-.053,.553,.072,line,d*.278)
      for(let j=0;j<4;j++)trim(g,d*(2.446+j*.128),1.073+j*.034,-.061,.037,.222,line)
      trim(g,d*2.635,1.221,-.069,.563,.061,line,d*.238)
    }
    for(let j=0;j<11;j++){
      const x=(j-5)*.49,y=.531+x*x*.05
      if(j<10)trim(g,x+.238,y+.033*x,.184,.529,.031,line,.118*x)
      if(flowers){
        for(const d of sides)patch(g,x,y,.207,leaf(.258,.372),fern).rotation.z=1.65*d
        bloom(g,x,y,.251,j%2?ivory:rose,.671)
      }else if(j%2===0){
        const lamp=group(g,x,y,.231)
        disk(lamp,0,-.093,0,.166,.172,'#e77c29')
        disk(lamp,0,-.093,.019,.101,.174,'#ffd164')
        disk(lamp,0,-.079,.037,.041,.119,cream)
        trim(lamp,0,.078,.019,.138,.041,line)
        lights.push(lamp)
      }
    }
    return {sails,lights}
  })
  inFrame(g,...p.toArray(),k,tilt)
  const {sails,lights}=g.userData.parts
  sails.forEach((m,i)=>{
    const f=sin(s.now*(3.85+wind*.117)+i*.973)
    m.rotation.set(-wind*(.228+.143*f),wind*.124*cos(s.now*6.61+i),wind*(.151+.072*f))
    m.scale.x=1+.079*wind*f
  })
  lights.forEach((m,i)=>m.rotation.z=-tilt+.156*sin(s.now*3.572+.331*i))
  return g
}
function tide(s,key,z,c,shine){
  const g=s.use('rolled surface '+key,g=>{
    const m=patch(g,0,0,2.288,rect(16,5.41,0,-2.705),c)
    m.rotation.x=-pi/2
    const glints=[]
    for(let i=0;i<31;i++)glints.push(disk(g,0,.052,.133,.144+(i%5)*.112,.021+.011*(i%2),i%3?shade(c,1.473):shine))
    return {glints}
  })
  inFrame(g,0,.112,z)
  g.userData.parts.glints.forEach((m,i)=>{
    const a=2.354*i+s.now*1.847
    m.position.set(5.623*sin(i*2.717)+.224*sin(a),.029+.024*cos(a),.297+.353*(i%8))
    m.scale.x=.722+.412*cos(a)
  })
}
function swell(s,key,y,z,c,h=1,crest=false){
  const g=s.use('breaker '+key,g=>{
    const q=[]
    for(let j=0;j<9;j++)for(const [x,v] of (crest?[[0,.081],[.367,.212],[.476,.533],[.789,.656],[.719,.361],[.947,.169]]:[[0,.124],[.34,.195],[.493,.192],[.87,.023]]))q.push([(j+x)*1.775-8.266+.236*sin(j*.961+z),v*(1+.324*cos(j*4.674+z*2.139))+.113*sin(j*1.865+z)])
    for(const [j,col] of [crest?cream:'#b6dfeb',c].entries()){
      patch(g,0,-j*(crest?.068:.039),.034*j,soft([[-8.269,-1.742],[-8.269,-1.742],...q,[8.269,-1.742],[8.269,-1.742]],1),col)
    }
  })
  inFrame(g,.351*sin(s.now*2.132+z),y,z)
  g.scale.y=h
}
function bloom(g,x,y,z,c,k=1){
  const m=group(g,x,y,z)
  for(let j=0;j<5;j++)disk(m,.112*sin(j*1.2566),.112*cos(j*1.2566),.009*j,.094,.094,c)
  disk(m,0,0,.06,.076,.079,'#ffd963')
  m.scale.setScalar(k)
}
function fireworks(s){
  const times=[0,.7,1.4,2,2.6,3.1,3.6]
  for(const [j,dt] of times.entries()){
    const age=s.t-s.at(4)-dt,u=clamp(age/2.18)
    if(age<-0||u>=1)continue
    const x=[1.096,2.413,-2.117,1.678,-3.489,3.791,.432][j]
    const y=[3.749,4.021,3.442,3.632,3.726,3.27,4.082][j]
    const c=[orange,mint,'#e64832','#ffcb50',pink,'#fcd261',orange][j]
    const g=s.use('sky flower '+j,g=>{
      const parts=[],fall=j===3||j===5
      for(let i=0;i<12;i++){
        const b=2*pi*i/12,ray=group(g)
        ray.rotation.z=b
        if(fall){
          const a=(i-5.5)*.125
          ray.rotation.z=0
          const pts=Array.from({length:18},(_,j)=>{
            const f=Math.min(j,17-j)/8
            return [f*a*1.391+(j<9?1:-1)*.026*sin(f*pi),sin(pi*f)*.491+f*(.221*cos(i*2.314)-.397)]
          })
          patch(ray,0,0,0,pts,c)
          disk(ray,a*1.391,.221*cos(i*2.314)-.397,.01,.062,.069,gold)
        }else if(j===4){
          for(const d of [1,2,3])disk(ray,0,.248*d,.031,.046*d,.046*d,d===2?cream:c)
        }else{
          patch(ray,0,.099,.017,soft([[0,0],[-.069,.485],[-.088,.653],[0,.738],[.094,.645]],1),i%2?c:gold)
          if(j===1)disk(ray,0,.893,0,.069,.073,cream)
        }
        parts.push(ray)
      }
      disk(g,0,0,.047,.093,.087,cream)
      return {parts}
    })
    const k=.797+.098*(j%3),w=ease(u,0,.172)*(1-ease(u,.792,1))
    inFrame(g,x,y-.591*u*u,.498,k*(1+.1*sin(u*pi*1.5)))
    g.userData.parts.parts.forEach(m=>{
      m.scale.setScalar(w)
      if(j!==3&&j!==5)m.position.set(-sin(m.rotation.z)*.494*u,cos(m.rotation.z)*.494*u,0)
    })
    const center=g.children.at(-1)
    center.position.y=0
    center.scale.setScalar(1-ease(u,.512,.801))
    const rays=s.use('waterlight '+j,g=>{
      for(let i=0;i<3;i++)disk(g,.094*cos(i*2.1),-.072*i,.001*i,.294-.052*i,.022,c)
    })
    inFrame(rays,x,.297,2.399,w)
  }
}
function night(s){
  const {now,t,step,over,beat}=s
  const rise=over(1,-.126,.327),see=over(2,-.234,.597)
  const g=vessel(s,V(6.447-4.993*see-.354*s.fit(3,8),.226+.044*sin(now*2.035),-.327),.968,.027*sin(now*1.87),.391)
  const p=g.localToWorld(V(-1.944,.892,.029))
  const d=s.actor('d',p.x,p.z,-.613,p.y)
  d.scale=.771;d.roll=g.rotation.z;d.rotationOrder='ZXY'
  d.joy=.776*(beat(3)+beat(6));d.nod-=.349*beat(4)
  d.focus+=.62*beat(4,.18,1);d.tilt+=.115*beat(3)*sin(6*now)
  wave(d,-1,over(3));wave(d,1,over(6));point(d,1,beat(4,.097,.872),.326)
  music(s,'party',V(p.x-.727,p.y+.687,p.z+.11),beat(3))
  const mer=swim(s,'c',-3.193+.553*s.fit(2,5),-1.011+1.316*rise,1.176,1,1.03,.092)
  mer.nod-=.276+.193*beat(4)
  mer.focus+=.377*beat(4)*cos((t-s.at(4))*2.644)
  mer.surprise=beat(1)+beat(8,.063,.893)
  mer.joy=.937*beat(5)
  both(mer,.216,1.064,.299,beat(5,.037,.924),'open')
  arm(mer,1,.217,1.296,.307,beat(7),'hold')
  swell(s,'night',.565,1.761,'#243979')
  swell(s,'above deck',.644,.694,'#34518c')
  tide(s,'blue',1.62,'#243979','#7693cb')
  ring(s,'appear',V(mer.x,.906,1.76),s.progress(1,2.003,.313),.742)
  splash(s,'appear',V(mer.x,.866,1.976),s.progress(1,.86,.433),.575)
  fireworks(s)
}

function catchHead(s,m,d,weight){
  if(weight<=.001)return
  s.after(()=>{
    for(const i of sides)grasp(m,i,head(d,-.265,.247-.058*i,.023+i*.17),weight)
    m.obj.pose(s.now,m)
  })
}
function afloat(s,x,y,z,k=1){
  // The nape stays above water while the boots trail downstream.
  const d=s.actor('d',x+1.592*k,z,-.036,y-.034*k)
  d.scale=k;d.roll=pi*.5;d.rotationOrder='ZXY'
  d.sleep=1
  both(d,.184,.926,.265,.922,'hold')
  return d
}
function storm(s){
  const {t,now,beat,over,step,progress}=s
  const strength=over(1,-.167,.726),pitch=over(2,.713,1.215)-over(3,.483,1.051)
  const fall=step(3,1.424,.06),impact=step(3,.583,1.146)
  const reach=over(4,-.16,.956),hold=over(6,-.096,.419),carry=over(7,-.069,1.156)
  const lurch=(.027+.108*strength)*sin(2.539*now)+.263*pitch
  const boat=vessel(s,V(1.379+6.963*s.fit(4,7),.437+strength*.191*sin(now*2.539+.252)+.226*pitch,-.578),.969,lurch,.417+strength)
  const p=boat.localToWorld(V(-1.944-.483*pitch,.892,.029))
  const y=.843+.099*sin(now*2.311)
  const neck=V(.279-3.17*carry,y-.353*(1-hold)+.22*hold-.384*arc(progress(3,1.131,1.286)),.607)
  const d=afloat(s,...neck.toArray(),.921)
  d.x=mix(p.x,d.x,fall);d.y=mix(p.y,d.y,fall)+.278*arc(fall)
  d.z=mix(p.z,d.z,fall);d.yaw=mix(-.642,d.yaw,fall)
  d.roll=mix(lurch+.327*pitch,d.roll,fall)
  d.scale=mix(.771,.921,fall);d.sleep=impact
  d.surprise=strength*(1-impact)
  for(const i of sides)arm(d,i,.571,1.134+.229*sin(t*5+i),.195,strength*(1-impact),'open')
  const dive=over(5,.264,.989)
  const dist=mix(-4.406,-.94,reach)+.901*dive-3.17*carry
  const m=swim(s,'c',dist,mix(y-.337,neck.y-.242-.075*sin((now*3.723+3.617)*.733),dive),.382+.207*dive,1,1.097,.089+.786*arc(reach)+.296*reach-.663*dive,.829)
  m.yaw-=.376*dive;m.sad=reach;m.surprise=beat(3);m.stream=.668+.427*reach
  point(m,1,beat(3,.21,.858),.097)
  both(m,.366,1.241,.32,beat(4,.19,.869),'open')
  m.focus+=.248*beat(5);m.nod+=.263*hold
  catchHead(s,m,d,over(5,.791,1.506))
  for(let j=0;j<4;j++){
    const cloudP=s.use('rainstorm '+j,g=>cloud(g,j%2?'#262448':'#343561'))
    inFrame(cloudP,-7.77+j*3.717+2.596*strength+.51*cos(now*.533+j),5.164-1.451*strength+.197*sin(j*1.151+now*.778),-1.394,2.146)
  }
  const bolt=beat(2,.613,.654,.147),bolt2=beat(2,.757,.785,.128)
  if(bolt+bolt2>0){
    const flash=s.use('forked paper',g=>{
      patch(g,0,0,0,[[-.27,.915],[.294,.915],[-.083,.237],[.424,.267],[-.392,-1.214],[-.016,-.043],[-.441,-.124]],'#fff597')
    })
    inFrame(flash,-2.56,3.232,-1,bolt+bolt2)
    dim(s,(bolt+bolt2)*.307,'#fff3b7')
  }
  dim(s,.17*strength*(1-carry))
  const h=.856*strength+.177
  swell(s,'wake behind',.673,-.12,'#233477',h,true)
  swell(s,'wake under',.49+.22*hold,1.251,'#24487d',h*(1-.617*hold),true)
  swell(s,'wake near',.261,2.048,'#224b86',.513*h,true)
  tide(s,'gale',1.108,'#224b86','#bdd6e1')
  weather(s,'rain',strength*(1-.843*carry),null,-.443,86)
  splash(s,'fall',V(.473,.607,1.458),progress(3,1.499,1.073),1.797)
  for(let j=0;j<5;j++)splash(s,'save '+j,V(m.x+.358,.641,1.29),progress(7,1.255,.931*j),.553)
}

function gulls(s,u,k=1,way=1){
  for(let j=0;j<3;j++){
    const g=s.use('gull '+j,g=>{
      disk(g,0,0,0,.371,.135,cream)
      disk(g,.301,.093,0,.127,.141,'#fffcf1')
      disk(g,.342,.128,.034,.026,.025,ink)
      patch(g,.399,.061,.012,[[0,.05],[.169,-.014],[0,-.056]],gold)
      const wings=[]
      for(const d of sides){
        disk(g,-.333,d*.039,d*.011,.218,.073,ivory,o=>o(ink,-.198,0,.072,.083)).rotation.z=.164*d
        const wing=group(g,0,.069,.065*d)
        for(let j=0;j<4;j++){
          const feather=patch(wing,-.061*j,0,.011*j,leaf(.181,.692-.079*j),d>0?'#a5a5b0':'#d0d0d6')
          feather.rotation.z=.712-j*.067
        }
        wings.push(wing)
      }
      return {wings}
    })
    const t=s.now*6.573+2*j
    inFrame(g,way*(15.34*u-6.496-j*1.344),3.191+j*.276+.337*sin(j+7.412*u)+.089*cos(t),-.255*j,k*(.827-.146*j),.09*cos(t*.5))
    g.scale.x*=way
    for(const [n,m] of g.userData.parts.wings.entries())m.rotation.set(sides[n]*(1.295+.873*sin(t)),0,n?.208:-.573)
  }
}
function beach(s){
  const {now,over,step,beat}=s
  const land=over(1,-.271,1.147),lower=over(2,-.127,.437),hide=over(2,.378,1.066),peep=over(3,.29,.806),back=over(8)
  const wake=over(6,-.042,.374),x=.918-.961*land,y=.976-.499*lower,z=-1.087+1.564*land
  const d=afloat(s,x,y,z,.96)
  d.sleep=1-over(5,.43,1.173)
  d.surprise=beat(6,-.091,.142)
  d.joy=.67*beat(6,.43,.926)
  d.down=.411*wake;d.castaway=wake
  d.yaw=mix(d.yaw,1.171,wake);d.roll*=1-wake
  d.x-=.875*wake;d.y=mix(d.y,floor,wake)
  arm(d,1,.352,1.419,.226,beat(6,.183,.531),'open')
  const dip=hide-peep
  const m=swim(s,'c',mix(x-.312,-3.092,hide)+.459*peep-3.392*back,
    mix(y-.252,.319+.386*peep,hide)-.296*back,mix(z-.015,.157,hide)-.879*back,1,1.055,-.298+.381*hide+.228*back)
  m.yaw-=.38*(1-hide)+1.756*over(8,.038,.376)
  m.drift=1-2*over(8,.038,.376)
  m.curl=1.527+.29*hide;m.tilt-=.114*hide;m.nod+=.216*(1-hide)
  m.sad=1-over(6,.27,.661)+.557*back
  m.joy=.718*beat(7,.105,.963)
  m.lean+=.291*peep-.037*dip
  m.focus+=.231*peep
  hug(m,beat(7,.548,.918,.191)*.739)
  m.scale*=1-.387*back
  catchHead(s,m,d,1-over(2,.321,.502))
  const lady=s.actor('m',5.742,.394,-.961)
  go(lady,1.969,.31,over(4,-.081,.942),-.871)
  lady.sad=beat(5)
  lady.joy=.661*beat(6,.493,1)
  sitDown(lady,over(4,.833,1.223)-over(8,.405,.907))
  peek(lady,.318*beat(5))
  arm(lady,-1,.427,.893,.302,beat(5,-.201,1.168),'open')
  const g=s.use('shelter',g=>{
    patch(g,0,0,0,soft([[-1.185,.016],[-1.346,.466],[-1.003,1.115],[-.227,1.414],[.533,1.386],[.993,1.001],[1.326,.263],[.892,.012]],2),'#97877d',(o,a,r,l)=>{
      a('#685861',[[-1.368,.367],[-1.087,.613],[-.679,.572],[.837,.217],[1.29,.343],[1.29,-.07],[-1.289,-.13]])
      o('#c6b9a5',-.696,1.104,.396,.156,.547)
      for(let j=0;j<15;j++)o('#a7978a',cos(j*2.918),.64+.212*cos(j*1.723),.029,.016)
    })
    for(const d of sides)disk(g,-.877+d*.293,.122,.093,.236,.153,d>0?'#776867':'#aea195')
  })
  inFrame(g,-2.971,floor,1.153,.947)
  surf(s,'shoreline',V(-2.116,-.012,-.733),1.835,'#52b9bd')
  surf(s,'east',V(3.142,-.011,-1.126),1.698,'#64c2c3')
  const sun=s.use('spring sunrise',g=>disk(g,0,0,0,.389,.378,'#ffcb51'))
  inFrame(sun,-2.167,1.728+1.754*over(3,-.774,.52),-1.995)
  gulls(s,over(3,-.217,1.627),.878)
  dim(s,.176*(1-over(3,-.617,.437)),'#693445')
}
function star(s,key,p,k,c=gold){
  const g=s.use('glint '+key,g=>{
    for(const [j,col] of [shade(c,.642),c].entries()){
      const a=patch(g,0,0,.021*j,Array.from({length:8},(_,i)=>{
        const r=i%2?.113:.311
        return [r*sin(pi*i/4),r*cos(pi*i/4)]
      }),col)
      a.scale.setScalar(1-j*.297)
    }
  })
  return inFrame(g,...p.toArray(),k)
}
function story(s){
  const {now,beat,over}=s
  seaLife(s)
  const glide=over(2,-.24,.886),spark=over(5,.079,.514)-over(7,.149,.896)
  const a=swim(s,'a',1.223,1.15,.052,-1,1.104,.204)
  const m=swim(s,'c',-2.534+1.409*glide,1.293-.097*glide,.154,1,1.166,.342+.491*arc(glide))
  const sigh=(s.now-s.at(1))*2.942
  m.sad=1-over(5,.069,.579)
  m.nod+=.306*beat(1)*(.586-.496*cos(sigh))-.178*beat(3)
  s.after(()=>{for(let i=0;i<2;i++)bubbles(s,'sigh '+i,mouth(m),.911*arc(s.progress(1,1.997,.449+2.16*i)),4,.745,.149)})
  arm(m,1,.216,1.072,.275,beat(3),'open')
  arm(a,-1,.502,1.187,.194,beat(4,.087,.796),'open')
  a.nod+=.13*beat(4)*sin(now*2.371);a.joy=beat(7)
  arm(a,-1,.607,1.129,.237,spark,'open')
  m.surprise=beat(6,.023,.933)
  m.joy=.832*beat(7,.426,1)
  both(m,.116,1.024,.267,over(6),'hold')
  s.after(()=>{
    const p=wrist(a,-1)
    p.y+=.236+.167*spark;p.x-=.144+.299*spark;p.z+=.076
    star(s,'lasting heart',p,.989*spark)
    halo(s,'lasting heart',p,s.progress(5,1.311,.916),cream,9,.519)
    for(const i of sides)star(s,'starlight '+i,head(m,i*.152+.024,-.039,.267),.153*beat(6,.047,.773)*(1+.28*cos(now*7.597)),cream)
  })
}


function nautilus(s,key,p,k,open){
  const g=s.use('clamshell '+key,g=>{
    const fan=group(g)
    for(let j=-4;j<=4;j++){
      const m=group(fan)
      m.rotation.z=.275*j
      const h=.654-.014*j*j
      disk(m,0,.47*h,.017*Math.abs(j),.102,.611*h,j%2?'#e99780':'#f6c1a6')
      trim(m,0,.48*h,.09,.012,h*.76,cream)
    }
    disk(g,0,-.024,.142,.47,.311,'#ffd4b1').rotation.x=-1.453
    for(let i=-2;i<=2;i++)disk(g,.167*i,-.056,.363-.042*i*i,.128,.107,'#f3ba98')
    return {fan}
  })
  inFrame(g,...p.toArray(),k,-.024,-.201)
  g.userData.parts.fan.rotation.x=1.487-1.619*open
  return g
}
function boil(s,w,turn){
  const g=s.use('pot of amber',g=>{
    const fold=folds(s.H)
    const coal='#392935'
    for(const d of [-1,0,1])fold(g,.355*d,0,d?.063:.353,coal,[[0,.077],[.207,.102]])
    fold(g,0,.096,0,coal,[[.028,.362],[.131,.461],[.379,.541],[.624,.456],[.746,.41]])
    fold(g,0,0,0,'#52393f',[[.797,.489],[.861,.496],[.887,.463]])
    disk(g,0,.888,0,.41,.399,'#189684').rotation.x=-1.56
    const honey=disk(g,0,.898,0,.412,.405,'#ffa72a')
    honey.rotation.x=-1.56
    const pearls=[]
    for(let i=0;i<9;i++)pearls.push(disk(g,0,.891,0,.048,.057,i%2?'#ffdf83':'#8fe2cb'))
    return {pearls,honey}
  })
  inFrame(g,.126,floor,1.008,1)
  const {pearls,honey}=g.userData.parts
  honey.scale.setScalar(w)
  for(const [j,m] of pearls.entries()){
    const a=j*1.844+turn,f=(s.now*.787+j*.419)%1
    m.position.set(.311*sin(a),.884+f*f*(.437+.114*j),.294*cos(a))
    m.scale.setScalar((1.146-f*f)*(1+.73*w))
  }
}
function spell(s){
  const {t,now,step,beat,over,progress}=s
  const spin=s.use('whirlpool',g=>{
    for(let i=0;i<3;i++){
      const pts=[]
      for(const d of sides)for(let j=0;j<=43;j++){
        const u=(d<0?j:43-j)/43,r=.173+u+.053*d*sin(pi*u),a=2.094*i+4.582*u
        pts.push([r*sin(a),r*cos(a)])
      }
      patch(g,0,0,.01*i,pts,['#458697','#58a6ad','#7ecac2'][i])
    }
  })
  inFrame(spin,...s.sight(.147,.111,-1.703).toArray(),1.319+.215*arc(over(2)))
  spin.scale.y*=.481
  spin.children.forEach(m=>m.rotation.z=-now*1.463)
  const approach=over(1,-.237,1.047),decide=over(7),stir=beat(8,.076,.512,.517)
  const create=over(8,.496,.763),transfer=over(8,.79,1.292)
  const sing=beat(9,.071,.424),voyage=over(9,.25,.614),seal=over(9,.6,.746)
  const m=swim(s,'c',-4.136+2.814*approach-.106*decide,2.686-1.416*approach+.459*arc(approach),.21,1,1.012,.229+.926*arc(approach))
  m.roll+=.431*arc(approach)*sin(approach*7.83)
  m.nod+=.217*beat(3)+.147*beat(7,.054,.79)*sin(t*4.323)-.344*sing
  m.surprise=beat(4,.315,.958)+beat(6,.532,.873)+beat(9,.794,1)
  m.sad=beat(6)+.943*seal;m.open=sing>.16||m.open
  both(m,.159,1.085,.294,beat(7),'hold')
  arm(m,-1,.173,1.173,.216,seal,'open')
  arm(m,1,.386,.871,.334,create,'hold')
  const j=swim(s,'j',1.618-.292*over(3),1.413+.092*cos(now*1.977),.034,-1,1.064,.113)
  j.lean+=.219*stir
  j.focus-=.189*beat(4);j.tilt+=.231*beat(5)*sin(now*4.46)
  point(j,-1,beat(4,.387,.949),.132)
  j.sad=.681*beat(6)
  j.joy=.637*beat(8,.548,.947)
  arm(j,-1,.519,1.092+.081*sin(now*2.82),.281,over(9,-.069,.226),'open')
  wave(j,1,over(6,.027,.509))
  bubbles(s,'price',V(.097,1.429,.347),.972*beat(6,.571,1),11,1.329,.473)
  bubbles(s,'mist',V(3.453,floor,.533),.88,12,2.779,.278)
  kelp(s,'deep cave',-3.573,floor,.817,.695)
  const turn=progress(8,2.759,.279)*pi*5.83
  boil(s,create,turn)
  arm(j,-1,.513+.131*sin(turn),.781+.079*cos(turn),.355+.103*cos(turn),stir,'hold')
  s.after(()=>{
    if(stir>0){
      const r=wrist(j,-1),a=V(.126+.291*sin(turn),.935,1.008+.292*cos(turn))
      const b=r.clone().lerp(a,-.189)
      cord(s,'whisk',a,b,.076,wood,7).scale.x=stir
    }
    if(create>0){
      const p=V(.126,1.073+.52*create,1.008).lerp(wrist(m,1),transfer)
      p.y+=.47*arc(transfer)
      flask(s,'spell',p,.844*create,-.179*arc(transfer),1)
      sparks(s,'the potion',p,progress(8,2.115,2.773),.551)
    }
    const clam=wrist(j,-1)
    clam.y-=.036;clam.z+=.113;clam.x-=.067
    const open=over(9,.04,.264)
    nautilus(s,'the voice',clam,.84*open,open-seal)
    const u=over(9,.144,.276)
    if(u<=0||seal>=1)return
    const pos=mouth(m).lerp(clam.clone().add(V(-.034,.081,.147)),voyage)
    pos.y+=.886*arc(voyage);pos.z+=.471*arc(voyage)
    const pearl=s.use('voice',g=>{
      disk(g,0,0,0,.147,.147,'#ffd7b7')
      disk(g,-.019,.011,.028,.119,.119,cream,o=>o('#fffffb',-.029,.036,.023,.052,-.619))
    })
    inFrame(pearl,...pos.toArray(),u*(1-seal))
    music(s,'lost melody',pos,arc(voyage),3,pink)
    halo(s,'pearl caught',pos,progress(9,1.289,5.527),cream,7,.411)
  })
}

function steps(s){
  const {now,beat,over,step,progress}=s
  const arrive=over(1,.092,1.044),uncork=over(2,.178,.392),sip=over(2,.359,.618)-over(2,.839,1.036),drain=over(2,.626,.846)
  const change=over(3,-.016,.337),turn=s.span(3,.175),walk=over(3,.407,1.056)
  const x=-3.543+2.014*arrive,z=-1.046+1.203*arrive
  if(s.t<turn){
    const c=swim(s,'c',x,.203+.634*arrive,z,1,1.016,.704*(1-arrive)+.062)
    c.curl=1.011+.869*arrive
    if(arrive<.682){
      foreground(s,'sea steps',[[.013,.612],[.078,.655],[.137,.707],[.176,.764],[.252,.735],[.252,.698],[.419,.687],[.421,1],[.014,1]],-.177)
      ring(s,'stone quay',V(x,.441,z),progress(1,2.62,-.041),.662,foam)
    }
    c.nod+=.201*beat(2,-.02,.317)-.221*sip
    c.shut=.93*beat(2,.586,.916)
    c.tilt+=.068*beat(2)*sin(now*4.79)
    arm(c,1,.336,.928,.234,1,'hold')
    arm(c,-1,.331,1.023,.302,beat(2,.115,.487),'open')
    s.after(()=>{
      // Rotate the neck of the bottle into contact with the lower lip.
      const a=-.062+1.914*sip,k=.812,p=mouth(c)
      p.x+=k*.293*sin(a);p.y-=k*.293*cos(a);p.z+=.031
      grasp(c,1,p,sip)
      c.obj.pose(now,c)
      flask(s,'spell',wrist(c,1),k*(1-change),a,1-drain,uncork)
    })
  }else{
    const m=s.actor('k',x,z,.511)
    go(m,-.614,.665,walk,.544)
    m.roll=.016*walk;m.scale=1
    m.nod+=.262*beat(3,.261,.658)
    m.surprise=beat(3,.147,.736)
    m.stream=.574
    const shaky=beat(3,.44,.907)
    m.tilt+=.229*shaky*sin(now*5.937)
    for(const d of sides)arm(m,d,.646,1.014+d*.16*sin(now*5.93),.185,shaky,'open')
    m.sad=beat(7,.027,.411)
    m.joy=.82*beat(7,.604,.932)+.644*beat(9,.026,.26)
    arm(m,-1,.174,1.287,.297,beat(7,.103,.565),'open')
    m.nod+=.164*beat(7,.694,.927)*sin(3*now)
    const follow=over(9,.061,1.126)
    if(follow>0){
      go(m,2.874,-.851,follow,1.121)
      m.y+=.173*ease(follow,.735,.834)
      m.tilt+=.136*arc(follow)*sin(7.31*now)
      both(m,.539,.896,.216,.618*arc(follow),'open')
    }
  }
  const flash=beat(3,.147,.167,.341)
  dim(s,.321*flash,'#fff1cb')
  sparks(s,'bare feet',V(x,.657,z+.236),progress(3,2.876,-.556),.998,24)
  for(let j=0;j<3;j++)ring(s,'first steps '+j,V(x,.159,z),progress(3,1.977,.329*j),.763,ivory)
  if(s.t<s.at(4)-.72)return
  const descend=over(4,-.104,.932),ascend=over(9,-.213,1.074)
  const d=s.actor('d',5.824,-1.607,-1.258)
  go(d,.834,.478,descend,-.713)
  d.y+=.349-.174*ease(descend,.317,.409)-.175*ease(descend,.514,.598)
  d.surprise=beat(5,.174,.483)
  d.nod+=.126*beat(6,.327,.647)
  arm(d,-1,.57,.917,.201,beat(6,-.076,.827),'open')
  d.joy=.732*beat(8,.101,.902)
  if(ascend>0){
    go(d,4.292,-1.488,ascend,1.826)
    d.y+=.173*ease(ascend,.354,.431)+.176*ease(ascend,.612,.714)
    arm(d,1,.389,1.223,.325,arc(ascend),'open')
  }
}


function garden(s){
  const {t,now,over,beat}=s
  const walk=over(2,-.502,.997)
  const a=s.actor('k',-5.051,-1.808,1.149)
  const d=s.actor('d',-3.462,-1.978,1.193)
  // The pond is the central oval in the plate. Cross behind it first
  // and walk to the lawn beside it before turning on the grass.
  go(a,2.267,-.786,walk,.892)
  go(d,3.551,-.751,walk,-.824)
  a.stream=.651-.293*walk
  a.nod-=.176*beat(1,.147,1)
  d.nod+=.081*beat(3)*sin(t*3.461)
  arm(a,1,.41,1.27,.169,beat(1,.327,.9),'open')
  arm(d,-1,.573,1.122,.341,beat(4,.183,.807),'open')
  d.joy=.64*beat(4,.096,.788)
  for(let j=0;j<3;j++){
    const f=now*(1+j*.224)+j
    flutter(s,'roses '+j,-1.189+2.713*sin(.541*f),2.462+.532*cos(f*1.213),-.353,.673,[gold,orange,pink][j])
  }
  const spin=over(5,.138,1.058)+over(6,-.101,.666)
  const w=over(5,-.058,.278)-over(6,.682,.967)
  if(w>0){
    twirl(s,a,d,spin*.5,w,2)
    a.tilt+=.147*w*sin(now*6.861)
    a.stream=.436+.603*w
    d.joy*=1-.896*beat(6,.163,.603)
    a.joy*=1-beat(6,.131,.586)
  }
  const pain=beat(6,.274,.56,.394)
  a.sad=pain;a.shut=.743*pain;a.down+=.117*pain
  a.joy=Math.max(a.joy,.771*beat(6,.732,.967))
  d.joy=Math.max(d.joy,.618*beat(6,.771,.987))
  s.after(()=>{
    const sole=a.obj.rig.limbs[0].foot.getWorldPosition(V())
    for(let j=0;j<2;j++)halo(s,'sore '+j,sole,s.progress(6,.741,1.744+.769*j),pink,5,.192)
  })
  for(const i of sides){
    for(let j=0;j<3;j++){
      const g=s.use('roses '+i+j,g=>{
        disk(g,0,.126,0,.612,.377,'#478042')
        for(let n=0;n<4;n++)bloom(g,-.409+n*.248,.155+.219*sin(.923*n+.561),.058,n%2?cream:'#fb8b9c',.686)
      })
      inFrame(g,i*(3.467+j*.521),floor,1.367+.132*j,.908+.056*j)
    }
  }
  lotus(s,'pond',V(-.962,.069,.699),.577,true,ivory)
  ring(s,'koi',V(.577,.107,.598),(now*.314)%1,.52)
}

function posyArch(s,key,x,y,z,k=1,r=1){
  const g=s.use('garland '+key,g=>{
    const sprays=[]
    for(const side of sides){
      trim(g,1.694*side,.889,0,.116,1.791,wood)
      for(let i=0;i<4;i++){
        const m=group(g,1.692*side,.286+i*.447,.152)
        disk(m,0,0,0,.239,.333,'#296042').rotation.z=side*.291
        bloom(m,0,0,.032,i%2?pink:cream,.774)
        sprays.push(m)
      }
    }
    for(let i=0;i<=14;i++){
      const a=i*pi/14
      const b=group(g,1.701*cos(a),1.798+1.151*sin(a),.116)
      b.rotation.z=a
      disk(b,0,0,0,.203,.268,'#246539')
      for(const side of sides)patch(b,0,0,.016,leaf(.174,.372),fern).rotation.z=side*1.04
      bloom(b,.053,0,.052,i%2?cream:pink,.875)
      sprays.push(b)
    }
    const bell=group(g,0,2.952,.299),fold=folds(s.H)
    fold(bell,0,0,0,'#fbb434',[[-.379,.222],[-.301,.198],[-.193,.163],[-.069,.12],[0,.041]])
    disk(bell,0,-.419,0,.076,.098,'#c87121')
    ribbon(bell,blue,.827)
    return {bell,sprays}
  })
  inFrame(g,x,y,z,k)
  const {bell,sprays}=g.userData.parts
  sprays.forEach((m,j)=>m.scale.setScalar(.317+.683*ease(r,.594*j/sprays.length,.369+.597*j/sprays.length)))
  return bell
}
function wedding(s){
  const {now,beat,step,over}=s
  const bell=posyArch(s,'wedding',1.546,floor,-1.226,1.029,over(1,-.221,.883))
  const chime=beat(8,.047,.654)
  bell.rotation.z=.755*sin((now-s.at(8))*6.112)*chime
  for(const i of [0,1])halo(s,'ring '+i,bell.getWorldPosition(V()),s.progress(8,1.473,.071+1.097*i),cream,8,.676)
  const a=s.actor('k',-1.649,.557,.649)
  const d=s.actor('d',-.229,-.097,.411)
  const b=s.actor('b',4.934,-.297,-.869)
  const meet=over(2,.087,.916)
  go(d,.994,-.034,meet,.736)
  go(b,2.127,-.073,meet,-.776)
  a.sad=over(4,.196,.799)
  a.nod+=.087*beat(5)+.313*over(7,.632,.946)
  a.stream=.419
  arm(a,-1,.151,1.139,.28,over(4,.412,.915),'hold')
  a.joy=.632*beat(7,.173,.604);a.cry=.77*beat(8,.447,.817)
  go(a,-2.893,1.082,over(8,.114,.764),-.693)
  a.drift=1-2*over(8,.033,.286)
  d.surprise=beat(4,.011,.544)
  arm(d,1,.41,1.102,.313,beat(4,.17,.995),'open')
  bend(d,beat(5,.054,.59),.537)
  d.joy=.823*beat(5,.256,1)
  b.joy=.763*beat(6,.257,.872)
  b.nod+=.176*beat(4,.58,1)
  const clasp=over(6,-.167,.444)
  both(b,.079,.884,.226,1,'hold')
  holdTogether(s,d,b,clasp)
  s.after(()=>{
    const bouquet=s.use('flowers of the bride',g=>{
      for(let j=-1;j<=1;j++){
        trim(g,j*.058,.044,.041*j,.048,.492,fern,-.279*j)
        bloom(g,.141*j,.246-.049*j*j,.026*j,j?cream:'#ea7272',.589)
      }
    })
    const p=between(b).lerp(wrist(b,1),clasp)
    inFrame(bouquet,p.x,p.y,p.z+.086,1,-.169)
  })
  weather(s,'cherry',s.fit(5,6)*(1-over(8,.086,.729)),null,.346,27)
}

function forecastle(s){
  const deck=s.use('bow with roses',g=>{
    const hull='#80452f'
    patch(g,0,0,.502,soft([[-1.398,1.294],[.057,1.031],[7.286,.994],[7.236,-.396],[.341,-.162],[-.52,.123]],1),hull,(o,a,r,l)=>{
      for(let j=0;j<7;j++){
        const y=j*.166
        l(j===5?'#b9854b':'#412330',.021,[-1.493,y+.201],[.178,y],[7.711,y-.031])
        for(let i=0;i<=5;i++)r('#613326',i*1.346+.627*(j%2),y,.017,.149)
      }
    })
    block(g,3.366,.873,-.307,7.937,.206,1.577,'#ad744c')
    trim(g,3.006,1.106,.572,7.626,.082,'#ebc597')
    for(let i=0;i<=5;i++){
      const x=-.239+i*1.165
      disk(g,x,.541,.559,.206,.202,'#efac48')
      disk(g,x,.54,.593,.143,.147,'#31334c')
      trim(g,x,1.346,-.979,.102,.564,'#f3cb95')
    }
    trim(g,2.954,1.589,-.976,6.474,.089,cream)
    for(let j=0;j<15;j++){
      const x=j*.421-.511
      disk(g,x,.937+.097*cos(j*.994),.643,.253,.121,'#2d5940')
      if(j%2)continue
      bloom(g,x,.937+.096*cos(j*.996),.689,j%4?pink:ivory,.728)
    }
  })
  inFrame(deck,0,0,0,1)
  posyArch(s,'under the awning',3.548,1.053,-.817,.979)
  const d=s.actor('d',2.711,-.008,.743,1.074)
  const b=s.actor('b',3.919,-.086,-.851,1.079)
  for(const o of [d,b]){
    o.sleep=1;o.nod+=.337;o.shut=1;o.scale=.958
    o.tilt=.172*(o===d?-1:1);o.down=.382
    both(o,.131,.749,.238,1,'hold')
  }
  d.castaway=.893
  b.hideFeet=true;b.resting=.926
}
const spectrum=['#fff5d8','#fed474','#ff98ad','#b2dde8','#edd0ff','#a5ece4']
function opal(g,c,rainbow){
  // Thin punched rim with a clear centre. A real moving doll can be seen inside.
  const arcs=rainbow?6:1
  if(rainbow)disk(g,0,0,-.994,1.044,1.044,'#ed9bb6')
  for(let i=0;i<arcs;i++){
    const pts=[],count=rainbow?12:48
    for(const d of sides)for(let j=0;j<=count;j++){
      const a=(i+(d>0?j:count-j)/count)*2*pi/arcs
      const r=d>0?1:rainbow?.939:.868
      pts.push([r*sin(a),r*cos(a)])
    }
    patch(g,0,0,0,pts,rainbow?spectrum[i]:c)
  }
  disk(g,-.559,.582,.032,.083,.233,cream).rotation.z=-.641
  disk(g,-.755,.304,.022,.053,.065,cream)
  disk(g,.611,-.492,.031,.066,.222,c).rotation.z=-.518
}
function rainbow(s,p,k,u=1){
  const g=s.use('sunlit foam',g=>{
    for(let i=0;i<26;i++)opal(group(g),spectrum[i%6],false)
  })
  const age=s.now*.239
  inFrame(g,...p.toArray(),k)
  g.children.forEach((m,i)=>{
    const f=(age+i*.351)%1,a=i*2.784+.558*age
    m.position.set((.398+2.418*f)*sin(a),4.238*f-.594,.447*cos(a))
    m.scale.setScalar(Math.sqrt(arc(f))*(.039+.048*(i%5))*u)
  })
}
function orb(s,p,k){
  const g=s.use('bubble of wind',g=>opal(g,pink,true))
  inFrame(g,...p.toArray(),k)
  // Print the pink back on the same viewing ray as the iridescent rim.
  const cam=s.H.camera.position,bag=g.children[0]
  bag.position.x=(p.x-cam.x)*.994/(cam.z-p.z)
  bag.position.y=(p.y-cam.y)*.994/(cam.z-p.z)
  bag.scale.setScalar((1+.994*k/(cam.z-p.z))/1.044)
}
function dawn(s){
  const {now,over,beat,progress}=s
  forecastle(s)
  const opening=over(1,.078,.872)
  const see=over(7,.039,.274),face=over(9,-.227,.109),look=see-face
  const up=over(6,-.083,.357),hand=over(6,.448,.587),out=over(6,.595,.994)
  const send=over(9,.358,.689),returnArm=over(9,.521,.921)
  const warm=over(10,.132,.871),foamUp=over(11,.081,.743),rise=over(12,-.29,1.107)
  const a=s.actor('k',-.114+.723*look,.122,-.783,1.082)
  a.nod+=.319*(1-see)+.126*look-.226*warm
  a.joy=beat(8,.552,.837)+.799*beat(12)
  a.sad=1-warm
  a.cry=.838*beat(8,.079,.478)
  a.yaw+=1.711*look
  a.drift=-1+1.664*look
  a.stream=.48+.429*foamUp
  a.walk={d:.723*(see+face),total:1.446,dir:face?-.5*pi:.5*pi}
  const refuse=over(7,.504,.979)
  a.focus+=.411*sin(4.02*pi*refuse)*arc(refuse)
  a.tilt+=.147*sin(4.02*pi*refuse)*arc(refuse)
  a.shut=beat(8,.094,.865)
  a.down+=.197*(up-out)
  a.lean+=.268*(up-out)
  arm(a,1,.179,1.014,.29,beat(8,-.252,1.016),'hold')
  arm(a,-1,.199,.944,.304,hand*(1-returnArm),'hold')
  arm(a,-1,.592,1.211,.223,beat(9,.331,.468,.464),'open')
  const motion=up-out
  const parting=V(-.802,1.739,.447)
  grasp(a,-1,parting,motion)
  const away=over(7,.488,1.091)
  const sisters=[]
  for(let j=0;j<5;j++){
    const v=s.step(1,2.233,.356+j*.674)-away
    if(v<=0)continue
    const x=-1.385-j*.881
    const y=-.957+v*(1.672+.174*cos(j*2.753))+(j?0:.406*motion)
    const m=swim(s,'efghi'[j],x,y,.472+(j%2)*.407,1,j?.862:.919,.102)
    m.short=true;m.sad=.945;m.surprise=.279*beat(5)
    m.nod+=.167*beat(3)*sin(now*3.567+j*.337)
    arm(m,-1,.459,1.286,.247,beat(3,.029,.551),'open')
    arm(m,1,.531,.986,.28,beat(4,.179,.726),'open')
    if(j===0){
      arm(m,1,.352,1.217,.309,over(3,.224,.652)*(1-out),'hold')
      grasp(m,1,parting,motion)
    }
    ring(s,'sister '+j,V(x,.769,1.508),s.progress(1,1.829,1.014+.673*j),.438)
    sisters.push(m)
  }
  s.after(()=>{
    const show=over(3,.311,.679)
    if(show<=0||send>=1)return
    const p=hand>=1?wrist(a,-1):wrist(sisters[0],1).lerp(wrist(a,-1),hand)
    p.z+=.136
    p.lerp(V(-3.092,.598,1.928),send)
    p.y+=1.12*arc(send)
    const casework=s.use('red case',g=>{
      trim(g,0,0,0,.718,.139,'#ac2626')
      for(let i=-2;i<=2;i++)trim(g,i*.159,0,.02,.027,.142,gold)
      for(const d of sides)disk(g,.343*d,0,.014,.052,.068,gold)
    })
    inFrame(casework,...p.toArray(),show,.238+.316*look+send*4.637)
  })
  swell(s,'rosy dawn',.503,1.492,'#376284',.828)
  tide(s,'dawn',1.433,'#326385','#83aec1')
  splash(s,'release',V(-3.092,.596,1.925),progress(9,1.435,2.53),1.014)
  const sunrise=s.sight(.5,.491,-2.507)
  foreground(s,'horizon',[[.298,.491],[.696,.491],[.696,.694],[.298,.694]],-2.353)
  const sun=s.use('dawn disk',g=>{
    disk(g,0,0,0,.764,.764,'#ffe08e')
    disk(g,0,0,.022,.606,.606,'#fff5c3')
  })
  inFrame(sun,sunrise.x,sunrise.y+.668*warm,sunrise.z,.862+.155*warm)
  dim(s,.066*warm,'#ffbd63')
  for(let i=0;i<7;i++){
    const v=s.progress(10,2.95,.44*i)
    const p=V(-3.24+.177*i,.154,1.96+i*.172)
    ring(s,'glimmer '+i,p,v,.829,i%2?'#f5785c':'#ffe78d')
    star(s,'reflection '+i,p,.421*arc(v),i%2?gold:'#fc815e')
  }
  const hold=over(11,.219,.484)
  a.scale=1-.521*hold
  a.x-=1.617*foamUp+.627*rise
  a.y+=1.107*foamUp+1.836*rise
  a.yaw+=.985*foamUp
  a.tilt+=.233*foamUp
  a.leap=foamUp
  both(a,.587,1.008,.201,foamUp,'open')
  if(foamUp>0){
    const p=V(a.x,a.y+.94*a.scale,.478)
    rainbow(s,V(a.x,1.143,.859),foamUp,1-.561*rise)
    orb(s,p,.731*foamUp)
    sparks(s,'goodbye',p,progress(11,5.476,.313),1.474,28)
  }
}

function breeze(s){
  const {now,beat,over}=s
  const air=.538+.462*over(2,-.158,.852),push=over(4,.08,.939),goodbye=over(6)
  const wind=.236+.214*air+1.067*beat(4,.066,.914)
  const ship=vessel(s,V(1.017-2.732*s.fit(1,6)-1.458*push,.313+.077*sin(now*2.254),-.127),.762,.037*sin(now*1.923)+.086*arc(push),wind,true)
  swell(s,'sea breeze',.568,.417,'#2e9a9c',1.112)
  tide(s,'morning',.39,'#399b9f',cream)
  const p=V(4.741-1.598*air-.721*goodbye,4.513-1.554*air+.237*sin(.909*now),.823)
  {
    const k=air*(.628+.126*goodbye),a=s.actor('k',p.x,.516,-.372,p.y-k*.947)
    a.scale=k;a.leap=1;a.drift=-1;a.stream=.621
    a.joy=.721*beat(6,.516,1);a.tilt=.151*sin(now*2.671)
    arm(a,-1,.639,1.12,.162,beat(3,.11,.843),'open')
    arm(a,1,.45,.739,.275,beat(4,.036,.911),'open')
    wave(a,-1,over(6,.156,.589));wave(a,1,over(6,.599,.971))
    orb(s,p,k*1.546)
    rainbow(s,V(p.x,1.131,.551),.714,air*.644)
  }
  const sail=ship.localToWorld(V(1.538,2.113,.233))
  for(let j=0;j<5;j++){
    const f=s.progress(3,2.077,.483+j*1.809)
    if(f===0||f===1)continue
    const a=p.clone().lerp(sail,f)
    a.y+=.388*sin(f*pi*2);a.z=.597
    const g=s.use('wind ribbon '+j,g=>{
      for(const d of sides){
        const pts=[]
        for(const side of sides)for(let i=0;i<=24;i++){
          const u=(side===1?i:24-i)/24
          pts.push([2.078*u-1.162,.124*sin(2*pi*u)+.092*d+.046*arc(u)*side])
        }
        patch(g,0,0,.011*d,pts,cream)
      }
    })
    inFrame(g,...a.toArray(),.795*arc(f),.217*sin(f*pi*2))
  }
  for(let j=0;j<4;j++)splash(s,'wind spray '+j,V(ship.position.x-1.894,.513,.775),s.progress(4,1.391,.413+1.372*j),.487,ivory)
  gulls(s,s.fit(4,6),1.01,-1)
}

