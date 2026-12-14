import {foreground} from '../stage.js?v=tales12b'
import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
export function pendulum(s,x,z,open,scale=1){
  const clock=s.use('grandfather clock',g=>{
    const walnut='#6b392c',oak='#975139',cream='#f8d491'
    block(g,0,0,-.187,1.173,.252,.721,walnut)
    block(g,0,.182,-.418,1.002,2.937,.201,walnut)
    block(g,0,.214,-.348,.901,2.749,.101,'#392632')
    for(const d of sides){
      block(g,.492*d,.228,-.131,.123,2.798,.59,oak)
      trim(g,d*.477,1.603,.21,.021,2.819,'#ca8157')
    }
    block(g,0,1.903,.027,1.092,.176,.289,walnut)
    block(g,0,2.164,.044,.994,.937,.273,walnut)
    disk(g,0,2.629,.257,.438,.438,cream,(o,a,r,l)=>{
      for(let j=0;j<12;j++){
        const x=sin(j*pi/6),y=cos(j*pi/6)
        l(walnut,.023,[x*.301,y*.301],[x*.371,y*.371])
      }
      l(ink,.034,[.213,.134],[0,0],[-.237,.153]);o(walnut,0,0,.04)
    })
    patch(g,0,3.06,.078,soft([[-.699,-.045],[-.557,.089],[-.266,.152],[0,.427],[.239,.17],[.572,.083],[.685,-.039]],1),walnut)
    disk(g,0,3.289,.102,.083,.077,gold)
    const pend=group(g,0,1.962,-.262)
    trim(pend,0,-.625,.031,.046,1.304,cream)
    disk(pend,0,-1.147,.04,.147,.162,gold)
    const door=group(g,.44,.245,.233)
    trim(door,-.434,.833,0,.898,1.711,oak)
    trim(door,-.431,.841,.035,.715,1.468,'#512c25')
    const mirror=group(door,-.426,1.636,.071)
    trim(mirror,0,-.572,.029,.042,1.103,'#b7804d')
    disk(mirror,0,-1.044,.034,.158,.16,'#e1ae4f',o=>o('#fad77d',-.02,.012,.105,.11))
    disk(door,-.788,.707,.075,.053,.053,gold)
    return {pend,door,mirror}
  })
  inFrame(clock,x,floor,z,scale)
  const {pend,mirror,door}=clock.userData.parts
  pend.rotation.z=mirror.rotation.z=.153*sin(s.now*3.56)
  door.rotation.y=1.856*open
}
export function chute(s,opening,swatch=0,show=0){
  const point=s.sight(.139,.736,-1.411),x=point.x
  const door=s.use('pantry door',g=>{
    block(g,0,0,-.137,1.861,3.893,.131,'#733c29')
    trim(g,0,3.68,.019,1.971,.503,'#b66b42')
    for(const d of sides)trim(g,d*.888,1.644,.049,.174,3.532,'#bb7144')
    board(g,0,.081,-.04,1.657,3.326,'#91c5dd',(o,a,r,l)=>{
      o(fern,-.41,.277,1.993,1.251)
      o('#a6bd60',.461,.04,1.517,1.281)
      for(let i=0;i<14;i++)o(i%2?gold:ivory,.686*cos(i*2),.14+.853*(i/14),.039)
      for(let j=0;j<3;j++)o(ivory,.44-.22*j,2.106,.162,.111)
    })
    const flap=group(g,-.807,.121,.051)
    board(flap,.807,0,0,1.614,3.337,'#ae6a39',(o,a,r,l)=>{
      r('#cb864d',-.652,.137,1.314,2.756)
      for(const y of [.128,1.63])r('#bc7547',-.53,y,.972,1.127)
    })
    trim(flap,1.364,1.32,.04,.139,.4,wood)
    disk(flap,1.337,1.39,.068,.082,.08,ink)
    const paw=group(g,0,.124,.182)
    for(let i=0;i<2;i++){
      const f=group(paw)
      const color=i===1?'#fff7e3':'#655b60'
      trim(f,0,0,-.117,.454,.774,color)
      disk(f,0,.027,.297,.365,.302,color,(o,a,r)=>{
        o(i?'#d99991':'#443640',0,-.008,.174,.142)
        for(let j=-1;j<=1;j++)o(i?'#d99991':'#443640',.201*j,.16-.04*Math.abs(j),.076)
      })
      for(let j=-1;j<=1;j++)disk(f,.212*j,.194-.038*Math.abs(j),.246,.135,.135,color)
    }
    return {flap,paw}
  })
  inFrame(door,x,floor,-1.42,1.024)
  const {flap,paw}=door.userData.parts
  flap.rotation.y=-1.683*opening
  paw.visible=show>.012
  paw.children.forEach((m,i)=>{m.visible=i===swatch;m.children[0].rotation.x=pi/2})
  paw.position.set(.246,.261,-.429+show*1.272)
  paw.rotation.set(-.324,0,.178*show*sin(s.t*5.91))
  paw.scale.setScalar(show)
  return x
}
export function cover(s,x,z,i,toss,bob){
  const g=s.use(i?'wash basket':'quilt',g=>{
    if(i){
      for(const d of sides)disk(g,d*.833,.709,-.216,.152,.283,wood,(o)=>o('#562728',0,0,.083,.188))
      disk(g,0,.748,-.203,.944,.206,'#704434')
      patch(g,0,0,.388,soft([[-.939,.811],[0,.663],[.941,.827],[.836,.033],[.073,-.027],[-.823,.017]],1),'#ad6439',(o,a,r,l)=>{
        for(let j=0;j<=5;j++){
          for(let i=-4;i<=4;i++)r((i+j)%2?'#be7c46':'#d49a62',i*.32+(j%2)*.119,j*.128,.288,.093)
        }
      })
      const towel=group(g,0,.728,.397)
      patch(towel,0,0,0,soft([[-.893,0],[-.523,.368],[-.281,.25],[.006,.439],[.554,.272],[.907,.02],[.414,-.139],[.248,-.31],[-.346,-.027]]),ivory)
      return {lid:towel}
    }
    const lid=group(g)
    patch(lid,0,0,.334,soft([[-1.324,.027],[-1.237,.379],[-.986,.754],[-.681,.911],[-.412,.744],[-.159,1.12],[.144,.923],[.426,1.098],[1.001,.713],[1.296,.24],[1.298,.012]],2),'#ffe2ac',(o,a,r,l)=>{
      for(let i=-4;i<=4;i++)for(let j=0;j<4;j++){
        const x=.364*i-.052*j,y=.293*j-.021
        if((i+j)%2===0)r('#ea846e',x,y,.363,.292)
        else o(rose,x+.16,y+.16,.063,.034,.49)
        l(wood,.014,[x,y],[x+.369,y])
      }
    })
    return {lid}
  })
  inFrame(g,x,floor+.049*bob,z)
  const lid=g.userData.parts.lid
  lid.position.y=(i?.728:0)+.058*bob+1.414*arc(toss)
  lid.rotation.z=toss*(i?1.912:-2.969)
  lid.position.x=toss*(i?.741:-1.11)
  lid.position.z=toss<.674?i?.397:0:-.37
  lid.scale.setScalar(1-(i?.243:.509)*toss)
  if(!i)lid.position.y+=.39*toss
}
export function stoneRing(s,x,z,water){
  // wg_lb_well_moon_glow, from first course to the curved coping.
  foreground(s,'well',[[.449,.475],[.477,.484],[.572,.49],[.642,.485],[.673,.475],[.684,.589],[.7,.759],[.593,.815],[.458,.797],[.442,.631]],.743)
  const pool=s.use('ripple',g=>{
    disk(g,0,0,0,1,.142,'#8fb2df',o=>o('#747db1',0,0,.841,.093))
  })
  const p=s.sight(.563,.476,-.266)
  inFrame(pool,...p.toArray(),water)
}
