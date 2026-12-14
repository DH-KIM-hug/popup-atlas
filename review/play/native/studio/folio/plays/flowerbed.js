import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'


const green='#527329',chartreuse='#77a838'
export function strawberry(g,c='#e63524'){
  patch(g,0,0,0,soft([[0,-.232],[-.132,-.094],[-.194,.044],[-.163,.141],[0,.179],[.166,.137],[.187,.042],[.139,-.097]],2),c,(o,a,r,l)=>{
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)o('#ffd565',i*.084,j*.077+.013*cos(i*3),.011,.021,.147*i)
    o('#ffda51',0,-.157,.012,.022)
    l('#ffffff80',.013,[-.117,.057],[-.071,.089])
  },0,265)
  patch(g,0,.156,.026,petal(5,0,0,.189,.106,.531),'#285d36')
}
export function strawberryBed(s,key,p,k,rise,ripe){
  const bed=s.use('berry bed '+key,g=>{
    for(let j=-3;j<=3;j++){
      const m=group(g,0,0,-.021*j)
      m.rotation.z=.548*j
      trim(m,0,.226,0,.032,.453,green)
      const a=patch(m,0,.416,.012,petal(13,0,0,.151,.237,.109),j%2?green:'#388649',(_,a,r,l)=>{
        l('#ddf3a69a',.011,[0,-.181],[0,.166])
        for(const d of sides)l('#ddf3a69a',.008,[0,-.046],[d*.122,.058])
      })
      a.rotation.z=.316*sin(j)
    }
    const berries=[]
    for(let j=-1;j<=1;j++){
      const h=group(g,j*.32,.282+.119*(j%2===0),.168)
      strawberry(h,'#b0ba53')
      const red=group(h,0,0,.074)
      strawberry(red)
      berries.push({h,red})
    }
    for(let j=0;j<2;j++){
      const x=j?.214:-.293
      trim(g,x,.364,-.092,.04,.746,green)
      patch(g,x,.736,.033,petal(5,0,0,.151,.14,.312),'#fff6f4')
      disk(g,x,.736,.068,.057,.054,gold)
    }
    return {berries}
  })
  inFrame(bed,...p.toArray(),k*rise)
  bed.visible=rise>.005
  for(const [i,{h,red}] of bed.userData.parts.berries.entries()){
    const v=ease(ripe,.131*i,.632+.177*i)
    h.rotation.z=.277*sin(i*2.382)
    h.scale.setScalar(.489+.474*v+.174*arc(v))
    red.scale.setScalar(v)
  }
  return bed
}
export function flower(s,key,p,k,kind,c,stem,bloom){
  const g=s.use('sprout '+key,g=>{
    const sunflower=kind==='sunflower'
    const h=sunflower?1.202:.846
    trim(g,0,h*.5,0,.052,h,green)
    for(const d of sides){
      patch(g,0,.286-.127*d,.016,leaf(.292,.489),d>0?green:chartreuse,(o,m,r,l)=>l('#a1ca67',.013,[0,0],[0,.375])).rotation.z=d*1.097
    }
    const top=group(g,0,h,.046)
    const bud=group(top)
    for(const d of sides)patch(bud,.043*d,-.123,.036,leaf(.229,.357),d>0?green:'#e64c58').rotation.z=.176*d
    const blossom=group(top)
    if(kind==='tulip'){
      for(let j=-1;j<=1;j++)patch(blossom,0,-.12,j===0?.063:.033,leaf(.27,.477),j?shade(c,.817):c).rotation.z=.48*j
    }else if(kind==='bell'){
      for(let j=-1;j<=1;j++){
        trim(blossom,.169*j,.078,0,.027,.381,fern,j*.71)
        patch(blossom,j*.214,-.039+(j===0?.192:0),.046,soft([[-.158,-.146],[0,.211],[.15,-.153],[.042,-.061],[0,-.12],[-.042,-.068]],1),c)
      }
    }else{
      const n=sunflower?15:kind==='cosmos'?8:6
      const r=sunflower?.479:.309
      patch(blossom,0,0,0,petal(n,0,0,r,r,.277),c)
      disk(blossom,0,0,.057,r*.413,r*.413,sunflower?'#925224':'#e69627',(o)=>{
        for(let j=0;j<22;j++)o(gold,.31*r*sin(2.398*j)*Math.sqrt(j/22),.31*r*cos(2.398*j)*Math.sqrt(j/22),.01)
      })
    }
    return {top,bud,blossom}
  })
  inFrame(g,...p.toArray(),k*stem,.086*sin(s.t*3.412+p.x))
  g.visible=stem>.003
  const {top,bud,blossom}=g.userData.parts
  top.scale.setScalar(ease(stem,.316,.944))
  bud.scale.setScalar(1-ease(bloom,.02,.389))
  blossom.scale.setScalar(bloom+.357*arc(bloom))
  blossom.rotation.z=.594*(1-bloom)
  g.scale.y*=.307+.694*ease(stem,.217,1)
  return g
}

