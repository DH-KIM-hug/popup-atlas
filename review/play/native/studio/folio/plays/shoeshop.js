import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales12b'
import {boot,hues,cutouts,shears,sew,hammer,gift,sock} from './cobble.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'


const brass='#c98019',mahogany='#76391a'
export const top=.924,tx=-.627,cz=.836
export function candle(s,w,fire=0){
  const p=V(.623,top,cz)
  const g=s.use('candle',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,brass,[[.014,.184],[.075,.242],[.096,.088],[.195,.062],[.231,.128]])
    fold(g,0,0,0,'#ffdf9d',[[.221,.091],[.553,.09]])
    for(let i=-1;i<=1;i++)disk(g,i*.061,.51-.049*cos(2*i),.091,.037,.046+.036*cos(i*2),ivory)
    trim(g,0,.578,0,.019,.11,ink,.083)
    for(const d of sides)disk(g,.183,.073+d*.052,.034,.129,.024,brass).rotation.z=d*.466
  })
  inFrame(g,...p.toArray())
  const q=V(p.x,p.y+.619,p.z)
  if(w>0)flame(s,'candle',q,w*.568,fire)
  return q
}
function falling(s,key,u,v,w,h,z,n){
  const g=s.use('outside '+key,g=>{
    for(let i=0;i<n;i++)disk(g,0,0,0,.026,.029,i%2?'#c5dce7':'#fafaff')
  })
  g.children.forEach((m,j)=>{
    const k=(j*.6293+s.t*(.233+.051*cos(j*1.29)))%1
    const a=u+w*(.933*((j*.5174)%1-.5)+.04*cos(s.now*1.42+j*.959))
    const b=v+h*k
    m.position.copy(s.sight(a,b,z))
    m.scale.setScalar((.743+.228*cos(4.119*j))*clamp(arc(k)*1.818))
    m.visible=(key!=='glass'||(Math.abs(a-u)>.009&&Math.abs(b-.283)>.019))
  })
}
export function door(s,open,night=false){
  // The new door hinges on the jamb in es_bg_shop_*.

  const z=-.837,p=s.sight(.086,.801,z)
  if(open<.014)return p
  const shape=[[.023,.799],[.153,.799],[.153,.438],[.15,.393],[.139,.359],[.119,.33],[.085,.314],[.051,.33],[.033,.365],[.023,.415]]
  const layout=shape.map(([u,v])=>s.sight(u,v,z).sub(p).toArray().slice(0,2))
  const g=s.use('street '+night,g=>{
    patch(g,0,0,0,layout,night?'#15264e':'#94d6f4',(o,a,r,l)=>{
      r('#f9f0e8',-2,-.08,4,.849)
      for(let j=-1;j<=1;j++){
        const x=j*.614-.017
        r('#855334',x-.261,.719,.521,.412)
        r(gold,x-.16,.811,.113,.147)
        r(gold,x+.034,.811,.113,.147)
        l(ivory,.082,[x-.297,1.117],[x,1.336],[x+.28,1.112])
        if(night)o(ivory,x+.113,1.704+.053*j,.026,.031)
      }
      for(let j=0;j<11;j++)o('#a4c2ce',.18*sin(2.713*j)+.03*j,.062*j,.046,.027,.298)
    },0,163)
    const x=layout[0][0]
    const leaf=group(g,x,0,.048)
    patch(leaf,-x,0,0,layout,'#592e1a',(o,a,r,l)=>{
      for(let i=-3;i<=3;i++)l('#452513',.024,[.189*i,0],[.189*i,3.801])
      for(const y of [.429,1.927]){
        r('#97532d',-.901,y,1.802,.153)
        for(let i=-1;i<=1;i++)o('#321304',.493*i,y+.075,.033,.033)
      }
      o(ivory,.459,1.083,.105,.105)
    })
    return {leaf}
  })
  g.position.copy(p)
  g.userData.parts.leaf.rotation.y=-1.358*open
  if(open>.627&&night)falling(s,'door',.101,.369,.094,.32,z+.069,15)
  return p
}
export function coatTrees(s,peekA=0,peekB=0){
  for(let j=0;j<2;j++){
    const g=s.use('rack'+j,g=>{
      block(g,0,0,0,.114,2.716,.108,wood)
      disk(g,0,2.679,0,.105,.115,wood)
      for(const d of sides){
        trim(g,d*.273,.139,0,.102,.676,wood,-1.174*d)
        trim(g,d*.311,2.426,.033,.103,.631,wood,1.34*d)
        disk(g,d*.574,2.516,.018,.083,.094,wood)
        const coat=group(g,.31*d,0,.059+d*.051)
        const dye=(j?d<0:d>0)?'#a3322a':'#654436'
        patch(coat,0,0,0,soft([[-.381,.321],[-.302,1.644],[-.447,1.184],[-.501,1.29],[-.37,2.135],[-.227,2.351],[.063,2.433],[.261,2.306],[.334,.27]],1),dye,(o,a,r,l)=>{
          for(let i=0;i<4;i++)o('#daa161',.032,.773+i*.308,.034,.042)
          l(shade(dye),.032,[-.059,.331],[-.041,1.373],[.067,2.268])
        })
        trim(coat,0,2.133,.051,.162,.521,shade(dye,.637),.529*d)
        trim(coat,-.191,.815,.052,.216,.218,shade(dye,.711))
      }
    })
    inFrame(g,2.033+1.749*j,floor,1.246,.905,.028*sin(s.now*5+j)*(j?peekB:peekA))
  }
}
export function slot(i,j=0){
  const x=i%3,y=Math.floor(i/3)
  return V(1.343+.889*x+.151*j,2.122-.759*y,-.893+.093*j)
}
export function shelf(s,count=9,sort=1){
  const g=s.use('shelf',g=>{
    const back='#814728',edge='#a36336'
    board(g,0,.153,0,2.828,2.386,back)
    for(const d of sides)block(g,d*1.421,0,.156,.153,2.728,.433,edge)
    for(let j=0;j<4;j++)block(g,0,.34+j*.759,.223,2.921,.147,.569,edge)
    patch(g,0,2.677,.119,soft([[-1.49,-.065],[-1.362,.159],[-.479,.176],[0,.514],[.46,.171],[1.396,.146],[1.482,-.066]],1),mahogany)
    patch(g,0,2.841,.186,petal(7,0,0,.174,.116,.122),brass)
  })
  inFrame(g,2.256,floor,-1.29)
  for(let i=0;i<count;i++){
    const tint=hues[[0,1,2,3,1,0,1,3,2][i]]
    for(let j=0;j<2;j++){
      const p=slot(i,j)
      if(j&&i>=6&&sort<1){
        const u=clamp(sort*3-(i-6))
        p.copy(slot(6+(i-5)%3,1)).lerp(slot(i,1),ease(u,.261,.841))
        const hold=ease(u,.199,.369)-ease(u,.793,.943)
        s.after(()=>{
          const q=wrist(s.cast.f,1).add(V(.038,-.068,-.027))
          boot(s,'shelf'+i+j,p.lerp(q,hold),.701,tint,-.224,.033+.137*arc(u))
        })
      }else boot(s,'shelf'+i+j,p,.701,tint,-.224,.033)
    }
  }
}
function lasts(s){
  const p=s.sight(.891,.087,-.538)
  const g=s.use('lasts',g=>{
    patch(g,0,0,0,[[-1.161,.142],[0,0],[1.26,.119],[1.26,.071],[0,-.054],[-1.161,.087]],'#b2773d')
    const hooks=[]
    for(let i=-1;i<=1;i++){
      const m=group(g,i*.473,.05*i*i)
      trim(m,0,-.118,0,.039,.24,'#c6965a')
      patch(m,0,-.193,.04,soft([[-.141,.006],[.098,.024],[.111,-.126],[.333,-.364],[.272,-.442],[-.113,-.373]],1),inks.ochre)
      disk(m,0,-.241,.067,.043,.044,wood)
      hooks.push(m)
    }
    return {hooks}
  })
  inFrame(g,...p.toArray())
  g.userData.parts.hooks.forEach((q,i)=>q.rotation.z=-.417+.413*i+.079*sin(s.now*1.896+i))
}
export function room(s,count=9,sort=1){
  const {page,over,beat}=s
  const midnight=page===6||page===10||page===11
  const evening=page===1||page===5||page===9
  const minutes=midnight?719+over(1,0,.118):evening?540:600
  const face=s.sight(.519,.221,-1.516)
  clockFace(s,'wall',face,.683,minutes,midnight&&page!==11?beat(1,.117,.584):0,mahogany)
  if(page<12){
    lowTable(s,'bench',tx,cz,3.336,.884,wood)
    const spools=s.use('spools',g=>{
      const fold=folds(s.H)
      for(const [i,c] of [ivory,red].entries()){
        const a=group(g,.226*i,0,-.111*i)
        const h=.272-.061*i
        fold(a,0,0,0,wood,[[0,.103],[.04,.105],[.059,.061],[h,.064],[h+.016,.104],[h+.044,.104]])
        fold(a,0,0,0,c,[[.049,.082],[h,.082]])
        for(let j=0;j<5;j++)trim(a,0,.074+.028*j,.079,.131,.009,shade(c,.731),.092)
      }
      trim(g,.051,.341,.048,.018,.33,'#cdc9c7',-.448)
    })
    inFrame(spools,-2.146,top,.664,.861)
  }
  shelf(s,count,sort)
  lasts(s)
  if(evening||midnight||page===12)falling(s,'glass',.366,.182,.151,.241,-1.77,21)
  if(evening||midnight)dim(s,page===6?.075:evening?.097:.221,'#19133e')
  if([5,6,9,10,11].includes(page)){
    const p=s.sight(.089,.397,-.786)
    const gar=s.use('holly',g=>{
      for(let j=0;j<18;j++){
        const u=pi*j/9
        const a=group(g,.379*sin(u),.379*cos(u),.041)
        patch(a,0,0,.009*j,leaf(.233,.339),j%2?inks.pine:fern).rotation.z=-u-.811
        if(j%3===2)disk(a,0,0,.267,.057,.061,red)
      }
      ribbon(group(g,0,-.404,.302),red,.724)
    })
    const open=page===10?over(1,-.17,.062)-over(1,.801,.995):page===11?over(3,.015,.222):page===6?over(2,-.101,.023)-over(2,.333,.508)+over(7,.441,.593)-over(7,.903,1.119):0
    inFrame(gar,p.x-.542*open,p.y,p.z,.76,0,-1.412*open)
  }
}

