import {veneer} from '../gardens.js?v=tales27'
import {plans} from '../woodcuts.js?v=tales27'
// tp2_straw_s1 through tp2_brick_s3. No picture of the finished house is
// substituted. The same pins drive the construction and the collapse.
import {pi,group,sin,cos,board,block,patch,trim,disk,soft,ink,wood,ivory,red,sky,inks,gold,sides,ease,mix,shade} from '../paper.js?v=tales27'
import {inFrame,clamp,arc,floor} from '../stage.js?v=tales27'
const wheat='#edb33f',oak='#c1884f',tile='#9d472b',sun='#ffdb71'
const planks=(w,h)=>(o,a,r,l)=>{
  for(let j=0;j<4;j++){
    const y=.027+.242*h*j
    l('#b67741',.014,[-w*.5,y],[-w*.19,y+.033],[w*.13,y-.015],[w*.501,y+.011])
  }
  o('#ad713f',.087,.521*h,.124,.042);o(oak,.11,.52*h,.074,.021)
}
export function bundle(g,k){
  if(k===0){
    for(let i=-5;i<=5;i++){
      const h=.777+.119*cos(i*6.937)
      trim(g,i*.035,.024,.018*cos(i*2),.062,h,i%2?sun:wheat,-.051*i)
    }
    for(const j of [-1,0,1])trim(g,0,j*.035,.077,.469,.036,wood,.036*j)
  }else if(k===1){
    for(let j=-1;j<=1;j++)block(g,.043*sin(j*5),j*.156-.064,0,.883,.143,.327,j?oak:'#dfac6a',planks(.883,.143))
  }else{
    for(let j=-1;j<=1;j++)block(g,j===0?.055:0,j*.166-.066,0,.599,.154,.311,j?tile:'#cc5c36',(o,a,r,l)=>r('#ffd092',.094,0,.021,.154))
  }
}
export function entry(g,c,lock=false){
  const arch=soft([[-.449,0],[-.449,.931],[-.327,1.28],[0,1.429],[.328,1.32],[.448,1.044],[.448,0]],2)
  patch(g,0,0,0,arch,c,(o,a,r,l)=>{
    for(let j=-3;j<=3;j++)l(shade(c,.52),.018,[j*.119,0],[j*.119,1.45])
    for(const j of [.279,.91])if(lock)r(ink,-.453,j,.268,.051)
  })
  disk(g,.289,.588,.051,.076,.076,gold)
}
function cottage(g,k){
  const {bands,px,key,door,wall_x,base_y,roof_y,window_boxes}=plans[k]
  const width=[3.924,4.113,4.308][k],unit=width/px[0],X=v=>v*unit-width*.5,Y=v=>(base_y-v)*unit
  const depth=1.549,high=Y(roof_y),pins=[]
  const panel=(x,y,z,start,kind='board')=>{
    const m=group(g,x,y,z)
    if(k===2)m.userData.hinge=kind==='roof'?'roof':z>-.18?'front':'return'
    pins.push({m,x,y,z,start,kind})
    return m
  }
  const wall=wall_x.map(X),sill=.064
  let hinge
  for(const [i,[bottom,top,end]] of bands.entries()){
    const roof=i===bands.length-1
    const start=roof?.838:.061+.683*i/(bands.length-1)
    const part=panel(0,Y(bottom),.017*i,start,roof?'roof':'board')
    veneer(part,key+'_'+i,0,Y(end)-Y(bottom),0,width,(end-top)*unit)
    // The narrow overlap is the return on the lower edge of the print.
    const rim=veneer(part,key+'_'+i,0,Y(end)-Y(bottom)-.008,-.016,width,(end-top)*unit)
    rim.material.color.setScalar(.431)
    if(i===0){
      const [x0,x1,top,base]=door,w=(x1-x0)*unit,h=(base-top)*unit
      hinge=group(part,X(x0),0,.025)
      veneer(hinge,key+'_door',w*.5,0,0,w+.017,h+.008)
      for(const y of [h*.19,h*.741]){
        trim(hinge,.076,y,.027,.149,.033,ink)
        disk(hinge,.124,y,.046,.014,.014,gold)
      }
      disk(hinge,w*.817,h*.446,.053,.044,.044,gold)
      block(part,X(x0)+w/2,0,-.339,w+.077,sill,1.186,'#925233')
      for(const x of [x0,x1])block(part,X(x),0,-.07,.04,h*.716,.15,'#824531')
    }
    if(roof){
      const top=k===2?2.916:k===1?2.681:2.843
      const peak=k===1?.042:k===2?1.26:1.16
      for(const side of sides){
        const run=width/2-peak-.086,rise=top-high
        const slope=group(part,side*(peak+run*.5),rise*.5,-depth*.5)
        slope.rotation.z=-side*Math.atan2(rise,run)
        for(let j=0;j<5;j++){
          const h=depth/5+.035
          const m=veneer(slope,key+'_roof',0,-h*.5,0,Math.hypot(run,rise)+.027,h)
          m.rotation.x=-pi/2;m.position.y=0;m.position.z=depth*.5-.155-j*depth/5
        }
      }
      if(k!==1){
        const m=veneer(part,key+'_roof',0,0,0,peak*2,depth)
        m.rotation.x=-pi/2;m.position.set(0,top-high,-depth*.5)
      }
      if(k===2){
        const stack=group(part,1.235,0,-.293)
        block(stack,0,.726,0,.617,.789,.498,'#a63523',(o,a,r,l)=>{
          for(let i=0;i<4;i++)r('#ffd1a0',-.31,.191*i,.62,.024)
        })
        block(stack,0,1.509,0,.714,.081,.603,'#ffdb9f')
        block(stack,0,1.581,0,.477,.022,.388,'#4b2721')
      }
    }
  }
  // Two printed returns, a rear wall, and an actual room behind the leaf.
  for(const d of sides){
    const side=panel(wall[d>0?1:0],0,-depth*.5,.197+(1+d)*.144,'post')
    const paper=veneer(side,key+'_side',0,0,0,depth,high)
    paper.rotation.y=d*pi*.5
  }
  const back=panel(0,0,-depth,.531,'board')
  veneer(back,key+'_back',0,-.028,0,width,px[1]*unit)
  block(back,0,.017,.022,wall[1]-wall[0],high,.082,'#703a24')
  for(const [x,y,X1,Y1] of window_boxes){
    const w=(X1-x)*unit,h=(Y1-y)*unit,c=(X(x)+X(X1))*.5
    const trimPane=panel(c,Y(Y1),-.061,.585,'glass')
    block(trimPane,0,0,0,w+.029,h,.04,'#ffb342')
    trim(trimPane,0,h*.5,.034,.047,h,ivory)
    trim(trimPane,0,h*.5,.034,w,.038,ivory)
    block(trimPane,0,-.095,.101,w+.158,.056,.17,'#ffc887')
  }
  const threshold=group(g,.018,.061,.046)
  threshold.name='brick house threshold'
  return {pins,hinge,sill:threshold}
}
export function house(s,k,x,z,u=1.1,fall=0,scale=1,key='house'+k,swing=0,wobble=0){
  const g=s.use(key,p=>cottage(p,k))
  inFrame(g,x,floor,z,scale,wobble,-.126)
  g.userData.parts.hinge.rotation.y=1.486*swing
  g.userData.parts.pins.forEach(({m,x,y,z,start,kind},i)=>{
    const up=ease(u,start,start+.135)
    const wind=clamp((fall-start*.22)/.78),a=arc(wind),r=sin(12.34*i)
    m.visible=up>.001
    const parts=kind==='roof'||kind==='straw'
    m.rotation.set((1-up)*(kind==='post'?1.411:-.354)+wind*(parts?1.592:-1.563),wind*r*.874,
      (1-up)*r*.24+wind*(r*.457+(parts?.308:-.187)))
    m.position.set(x-(1-up)*(1.141+x)+wind*(.855+1.271*r),mix(.228,y,up)+.263*arc(up)+wind*(.226-y)+a*(k===0?1.731:.721),z+wind*(.617+.38*cos(i))+.45*(1-up))
    // The pitched roof carries its two slopes. Lay the fallen block
    // behind the lane, clear of the wolf as he follows the pigs.
    if(k<2){
      const settle=ease(wind,.681,1)
      m.position.z-=settle*(parts?1.457:.736)
      if(parts)m.position.y-=settle*.713
    }
    if(fall===1&&kind==='post')m.position.y=.157
    if(kind==='straw'&&wind===0)m.position.y=y
  })
  return g
}
