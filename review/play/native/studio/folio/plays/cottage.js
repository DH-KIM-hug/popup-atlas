import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales20'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales20'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales20'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales20'
import {folds} from '../tide.js?v=tales20'


import {T,cut} from '../paper.js?v=tales20'
import {bloom,lobes} from './basket.js?v=tales20'
// rh_bg_cottage_v2. The arched threshold remains in the same place on
// both visits. The jambs and the dark floor continue all the way inside.
const straw='#e6ae54',shadeStraw='#a66330',chocolate='#513124',walnut='#874725',sycamore='#b97641',milk='#ffedc7',sage='#859649'
export const doorX=.172,doorZ=-1.176,doorY=floor+.219
function boards(g){
  const base=group(g)
  // The whitewashed wall straddles a real opening. The left sash has
  // its own recess with a stool and a purple curtain behind it.
  const plaster=(o,a,r,l)=>{
    for(let j=0;j<17;j++){
      const x=.949*sin(j*5.063),y=.193+j*.101
      o(j%2?'#e2bea0':'#f4d7ac',x,y,.063+.027*sin(j),.047)
    }
  }
  board(base,.989,0,0,.88,1.786,milk,plaster)
  board(base,-1.568,0,0,2.049,1.786,milk,plaster)
  for(const [x,d] of [[1.387,-1],[-2.561,1]]){
    board(g,x,0,-1.234,2.478,1.729,'#e2be8a').rotation.y=d*pi/2
    trim(g,x,.849,0,.119,1.753,'#bc774c')
  }
  board(g,-.586,0,-1.361,4.126,2.109,'#3e2431')
  board(g,-.586,.214,-.012,4.072,2.462,'#71402e').rotation.x=-pi/2
  for(const d of sides){
    const side=group(g,d*.563,.173,.024)
    side.rotation.y=d*pi/2
    board(side,d*.421,0,0,.876,1.488,'#663a24').rotation.y=d>0?0:pi
    const column=group(g,.637*d,.175,.041)
    for(let j=0;j<5;j++){
      trim(column,0,.106+j*.225,0,.159+(j%2)*.048,.218,j%2?'#d1b084':'#c99868')
    }
  }
  const arch=Array.from({length:21},(_,j)=>[.564*cos(pi*j/20),1.243+.56*sin(pi*j/20)])
  patch(g,0,0,0,[...arch,[-.564,1.861],[.564,1.861]],milk)
  for(let j=-5;j<=5;j++){
    const a=.28*j
    patch(g,.668*sin(a),1.216+.668*cos(a),.043,soft([[-.079,-.102],[.083,-.102],[.111,.094],[-.112,.091]],1),j%2?'#d6ba92':'#cca276').rotation.z=-a
  }
  const entry=group(g,-.566,.17,.013)
  entry.name='arched door'
  const arc=Array.from({length:33},(_,j)=>[.563+.568*cos(pi*j/32),1.067+.574*sin(pi*j/32)])
  cut(entry,[[0,-.024],[1.128,-.024],...arc],walnut,(o,a,r,l)=>{
    for(let j=0;j<7;j++){
      const x=.161*j
      r(j%2?'#9c552e':'#af6436',x+.006,0,.147,1.749)
      l('#6c321f',.013,[x+.017,0],[x+.017,1.729])
      for(let i=0;i<4;i++)o('#c7854b',x+.088,.112+i*.445+.084*sin(j),.011,.201)
    }
    o(walnut,.276,.812,.044,.097)
    o('#bd7d4b',.295,.814,.023,.063)
  },0,0,0,{thickness:.079,edgeWidth:.013})
  for(const y of [.292,1.092]){
    trim(entry,.135,y,.051,.257,.089,chocolate)
    for(const x of [.054,.204])disk(entry,x,y,.078,.021,.023,sycamore)
  }
  trim(entry,.943,.675,.053,.131,.246,chocolate)
  disk(entry,.942,.722,.084,.079,.074,'#73421c',o=>o('#eabc5d',-.026,.024,.027))
  const knock=group(entry,.83,.828,.113)
  knock.name='knock on oak'
  for(let j=0;j<3;j++){
    const top=doorY-floor-.073*j
    block(g,0,top-.063,.132+.229*j,1.349+.167*j,.062,.231,['#caa582','#e6cbaa','#cfb193'][j],(o,a,r,l)=>{
      o('#a88968',.181,.015,.079,.027)
      o('#eedbb4',-.457,.043,.196,.023)
    })
    for(const d of sides)trim(g,d*(.567+.066*j),top/2-.016,.201+.229*j,.072,top-.027,'#ab8659')
  }
  const window=group(g,-1.627,1.094,.061)
  trim(window,0,0,0,.821,.811,'#6b3723')
  patch(window,0,0,.043,rect(.712,.685,0,-.343),'#386071',(o,a,r)=>{
    r('#92c6d6',-.326,.019,.647,.249)
    a('#d4dcd8',[[-.311,.235],[-.119,.26],[.096,-.326],[-.071,-.338]])
    for(const d of sides)a('#ba82a3',[[.218*d,.336],[.192*d,-.109],[.138*d,-.341],[.385*d,-.346],[.39*d,.343]])
  })
  for(let j=-1;j<=1;j++){
    trim(window,.351*j,0,.112,.073,.735,walnut)
    trim(window,0,.323*j,.124,.733,.073,walnut)
  }
  block(window,0,-.446,.054,.944,.096,.292,sycamore)
  const lamp=group(g,1.084,1.144,.067)
  trim(lamp,0,0,0,.205,.269,chocolate)
  trim(lamp,0,0,.022,.133,.191,'#ffcd53')
  trim(lamp,0,0,.041,.02,.208,walnut)
  patch(lamp,0,.139,.049,[[-.151,0],[.144,0],[.022,.158],[-.019,.158]],chocolate)
  disk(lamp,0,.324,.017,.044,.048,walnut)
  return {window,entry,knock,lamp}
}
function roof(g){
  const eaves=group(g,-.547,1.673,.413)
  const chimney=group(g,-1.742,2.336,-.652)
  block(chimney,0,0,0,.383,.759,.354,'#fae5bb',(o,a,r)=>{
    for(let i=0;i<6;i++)r('#bd7e57',-.205+.101*(i%3),.11*i,.143,.078)
  })
  block(chimney,0,.688,0,.504,.123,.491,walnut)
  block(chimney,0,.777,0,.401,.056,.363,'#8b552e')
  const aim=group(chimney,0,.828,0)
  aim.name='chimney top'
  const slope=-(pi*.226)
  for(let k=0;k<5;k++){
    const y=k*.241
    const hw=2.419-.169*k
    const p=group(eaves,0,y,-y*.894)
    const fringe=Array.from({length:91},(_,j)=>{
      const x=(1-j/45)*hw
      return [x,(k?0:.047*sin(x*7))+(k?0:.314)*Math.exp(-((x-.655)**2)*.983)-.104*(j%2)-.038*sin(j*2.611)]
    })
    const col=['#bb722b','#d69031','#ecaf44','#f3ba55','#ffc55b'][k]
    patch(p,0,0,.014,[[.21-hw,.591],[hw-.207,.59],...fringe],col,(o,a,r,l)=>{
      for(let j=-35;j<=35;j++){
        const x=j*.072,b=.037+.081*cos(7.688*j)+.067*sin(1.877*j+1.855*k)
        l(j%3?'#9c59204d':'#fff09faa',.024,[x,b],[x*.979,b+.189],[x*.942,b+.461])
      }
    },0,137).rotation.x=slope
  }
  const ridge=group(eaves,0,1.338,-1.303)
  block(ridge,0,-.033,0,3.238,.134,.253,straw,(o,a,r)=>{
    for(let j=-17;j<=17;j++)r('#c78b44',j*.094,-.03,.017,.199)
  })
  for(const d of sides){
    const p=group(eaves,2.366*d,-.068,-1.282)
    p.rotation.z=.498*d
    patch(p,0,0,0,soft([[-1.349,-.041],[1.323,-.034],[.15,1.531],[-.123,1.531]],1),straw,null,d*pi/2)
  }
  return aim
}
function plant(g,x,h,k,side){
  const p=group(g,x,0,.287)
  p.scale.setScalar(k)
  trim(p,0,h*.499,0,.043,h,sage,-.087*side)
  for(let j=0;j<8;j++){
    const d=j%2?1:-1
    patch(p,j*h*.009*side,j*h*.102,.012,leaf(.148,.352),j%2?'#497636':'#668737',(o,a,r,l)=>l('#9fb44a',.011,[0,0],[.01,.318])).rotation.z=-d*.744
    if(j>2){
      const ink=j%4===0?ivory:side>0?'#db3956':'#f08078'
      patch(p,j*h*.009*side+.097*d,j*h*.121,.026+.014*j,lobes(6,.1,.081),ink,(o)=>o(gold,0,0,.054))
    }
  }
}
export function cottage(s,door,knock=0,visitor=false){
  const g=s.use('straw cottage',g=>{
    const parts=boards(g)
    const aim=roof(g)
    plant(g,-2.511,1.932,.982,1)
    plant(g,-2.056,1.194,.754,-1)
    plant(g,1.463,1.833,.947,-1)
    plant(g,1.932,1.856,.738,1)
    for(let j=0;j<10;j++){
      const f=bloom(g,j%2?-2.436+.189*j:1.014+.154*j,.027,.11+.119*(j%3),j%3,.422+.182*cos(j*2))
      f.rotation.z=.318*sin(2*j)
    }
    return {...parts,aim}
  })
  inFrame(g,doorX,floor,doorZ)
  const {lamp,entry,aim,window,knock:target}=g.userData.parts
  entry.rotation.y=1.518*door+.034*knock
  lamp.rotation.z=.151*knock
  const p=aim.getWorldPosition(V())
  for(let i=0;i<3;i++){
    const f=(s.now*.267+i/3)%1
    const h=s.use('chimney curl '+i,g=>{
      cloud(g,milk)
    })
    inFrame(h,p.x+.912*f,p.y+.911*f,p.z-.271*f,.13*arc(f)**.631+.052*f)
  }
  return target.getWorldPosition(V())
}
