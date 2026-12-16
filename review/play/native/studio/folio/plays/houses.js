import {veneer} from '../gardens.js?v=tales29'
import {plans} from '../woodcuts.js?v=tales29'
// tp2_straw_s1 through tp2_brick_s3. No picture of the finished house is
// substituted. The same pins drive the construction and the collapse.
import {T,pi,cut,group,sin,cos,board,block,patch,trim,disk,soft,ink,wood,ivory,red,sky,inks,gold,sides,ease,mix,shade} from '../paper.js?v=tales29'
import {inFrame,clamp,arc,floor} from '../stage.js?v=tales29'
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
// Overlapping courses are pinned to the same folding gable as the
// printed face. In a reverse view the bundles must cover the ridge.
function thatch(slope,d,length,depth){
  for(let j=0;j<3;j++){
    const outline=[[-.361,-depth/2],[-.361,depth/2]]
    for(let l=0;l<15;l++){
      const y=depth/2-l*depth/15
      outline.push([.279,y],[.382+.049*cos(l*1.51+j),y-.041],[.321,y-.103])
    }
    const k=(1-j)*length/3
    const m=patch(slope,d*k,.036+(2-j)*.048,0,outline,[sun,'#f6c14a','#ffe286'][j],(o,a,r,l)=>{
      for(let n=0;n<33;n++){
        const y=n*depth/33-depth/2
        l(n%3?'#e7a341':'#fff0a0',.013,[-.33,y],[.279+sin(n*2.4)*.048,y+.027])
      }
      r('#b87526',-.238,-depth/2,.033,depth)
    })
    m.rotation.set(-pi/2,0,d<0?pi:0)
  }
}
// Cut both the printed wall and its dark returned edge. A pane can
// straddle two courses; cut each at the same elevation in house space.
// The remaining strips keep their original registration on the atlas.
function openings(mesh,y0,panes){
  const geo=mesh.geometry,{position:p,uv}=geo.attributes
  const x0=p.getX(0),x1=p.getX(1),bottom=y0+p.getY(2),top=y0+p.getY(0)
  if(panes.every(({y,h})=>y-h>=top||y+h<=bottom))return
  const [u,v,U,V]=[uv.getX(0),uv.getY(2),uv.getX(1),uv.getY(0)]
  const vertices=[],tex=[],faces=[]
  function strip(a,b,c,d){
    if(a>=b||c>=d)return
    const n=vertices.length/3
    for(const [x,y] of [[a,c],[b,c],[b,d],[a,d]]){
      vertices.push(x,y-y0,0)
      tex.push(mix(u,U,(x-x0)/(x1-x0)),mix(v,V,(y-bottom)/(top-bottom)))
    }
    faces.push(n,n+1,n+2,n,n+2,n+3)
  }
  let edge=x0
  for(const {x,y,w,h} of panes){
    strip(edge,x-w,bottom,top)
    strip(x-w,x+w,bottom,Math.min(top,y-h))
    strip(x-w,x+w,Math.max(bottom,y+h),top)
    edge=x+w
  }
  strip(edge,x1,bottom,top)
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
  geo.setIndex(faces)
  geo.deleteAttribute('normal')
  geo.computeVertexNormals()
}
function casement(part,k,pane){
  const {x,y,w,h}=pane
  const frame=group(part,x,y,.096)
  const round=k===0,outer=round?'#d88d33':k===1?'#894127':'#935632'
  const rim=round?'#ffebac':'#ffe2aa'
  const casing=(dx,dy,z,b,a,c)=>trim(frame,dx,dy,z,b,a,c)
  if(round){
    const r=w+.032
    const square=[[-r,-r],[r,-r],[r,r],[-r,r]]
    const circle=(r,n=32)=>Array.from({length:n},(_,i)=>[r*cos(i*pi*2/n),r*sin(i*pi*2/n)])
    const hoop=(pts,r,c,z)=>cut(frame,pts,c,null,0,0,z,{holes:[circle(r)],thickness:.044,pxPerUnit:124})
    hoop(square,w-.011,'#f4b541',0)
    hoop(circle(w+.067),w-.037,outer,.024)
    hoop(circle(w+.047),w-.027,rim,.061)
  }else{
    for(const d of sides){
      const shade=k===2?'#377e8c':'#b66731'
      board(frame,d*(w+.103),-h,.036,.171,2*h,shade,(o,a,r,l)=>{
        r(k===2?'#67bcc0':'#e49c58',-.068,-.01,.059,h*2)
        for(const y of [.067,2*h-.122]){
          r(k===2?'#3f92a6':'#e79558',-.087,y,.184,.059)
          o('#622f1e',d*.043,y+.032,.022)
        }
      })
      casing(d*(w+.035),0,.009,.105,2*h+.156,outer)
      casing(d*(w+.007),0,.05,.066,2*h+.058,rim)
      casing(0,d*(h+.018),.019,2*w+.161,.104,outer)
      casing(0,d*h,.053,2*w+.095,.057,rim)
    }
  }
  block(frame,0,-h-.092,.086,w*2+.197,.066,.244,round?'#d98736':'#ce8140')
  const leaves=sides.map(d=>{
    const hinge=group(frame,d*w,0,.105)
    const half=group(hinge,-d*w*.5,0,0)
    const outline=round?Array.from({length:24},(_,j)=>{
      const a=pi*(j/23-.5)
      return [d*(w*cos(a)-w*.5),h*sin(a)]
    }):[[-w/2,-h],[w/2,-h],[w/2,h],[-w/2,h]]
    patch(half,0,0,0,outline,'#eeae5e',(o,a,r,l)=>{
      r('#fff3bb',-w*.49,-h*.93,w*.98,h*1.86)
      r('#804328',-w*.46,-h*.886,w*.92,h*1.772)
      r('#ec9c45',-w*.427,-h*.849,w*.856,h*1.593)
      r('#ffd277',-w*.427,-h*.849,w*.856,.138)
      for(const a of [-.201,.166])l('#fff2b47c',.042,[-.096,a-.078],[.049,a+.094])
      r(rim,-w*.5,-.026,w,.052)
      r(rim,-d*w*.481-.024,-h,.048,2*h)
    })
    return hinge
  })
  return {frame,leaves,...pane}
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
  const panes=window_boxes.map(([x,,x1])=>{
    return {x:(X(x)+X(x1))*.5,y:[.864,.941,.972][k],w:[.398,.397,.412][k],h:[.398,.39,.389][k]}
  })
  const middle=(X(door[0])+X(door[1]))*.5
  let hinge,roofPin
  for(const [i,[bottom,top,end]] of bands.entries()){
    const roof=i===bands.length-1
    const start=roof?.838:.061+.683*i/(bands.length-1)
    const part=panel(0,Y(bottom),.017*i,start,roof?'roof':'board')
    const face=veneer(part,key+'_'+i,0,Y(end)-Y(bottom),0,width,(end-top)*unit)
    // The narrow overlap is the return on the lower edge of the print.
    const rim=veneer(part,key+'_'+i,0,Y(end)-Y(bottom)-.008,-.016,width,(end-top)*unit)
    for(const print of [face,rim])openings(print,Y(bottom)+print.position.y,panes)
    rim.material.color.setScalar(.431)
    if(i===0){
      const [x0,x1,top,base]=door,w=(x1-x0)*unit,h=(base-top)*unit
      hinge=group(part,X(k<2?x1:x0),0,.025)
      hinge.scale.x=k<2?-1:1
      veneer(hinge,key+'_door',w*.5,0,0,w+.017,h+.008)
      for(const y of [h*.19,h*.741]){
        trim(hinge,.076,y,.027,.149,.033,ink)
        disk(hinge,.124,y,.046,.014,.014,gold)
      }
      disk(hinge,w*.817,h*.446,.053,.044,.044,gold)
      block(part,middle,0,-.339,w+.077,sill,1.186,'#925233')
      block(part,middle,-.006,.267,w+.117,.039,.221,'#cf8b49')
      for(const x of [x0,x1])block(part,X(x),0,-.07,.04,h*.716,.15,'#824531')
    }
    if(roof){
      roofPin=part
      const top=k===2?2.916:k===1?2.681:2.843
      const peak=k===1?.042:k===2?1.26:.702
      const rise=top-high,edge=width/2-.086
      // The outline of the straw print is deeply scalloped. Close
      // both gables just inside the eaves, clear of the hinged door.
      if(k===0){
        for(const dz of [-.037,-depth+.004]){
          patch(part,0,0,dz,[[-edge,-.017],[-peak,rise],[peak,rise],[edge,-.017]],'#d6962d',
            (o,a,r,l)=>{for(let i=-23;i<=23;i++)l('#f3bf44',.039,[i*.079,0],[i*.031,rise])})
        }
      }
      for(const side of sides){
        const run=edge-peak
        const slope=group(part,side*(peak+run*.5),rise*.5,-depth*.5)
        slope.rotation.z=-side*Math.atan2(rise,run)
        if(k===0)thatch(slope,side,Math.hypot(run,rise),depth+.049)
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
      if(k===0){
        const cap=board(part,0,rise+.097,.042,2*peak+.024,depth+.074,'#f8d26d',(o,a,r,l)=>{
          for(let n=-16;n<=16;n++)l(n%4?'#df9d30':'#fff29a',.014,[n*.042,0],[n*.042+.038,depth+.1])
          for(let j=0;j<4;j++)r('#ba762b',-.72,.117+j*.454,1.44,.045)
        })
        cap.rotation.x=-pi/2
        for(const z of [.019,-depth])trim(part,0,rise+.059,z,1.47,.091,sun)
      }else if(k===1){
        block(part,0,rise-.043,-depth/2,.149,.081,depth+.091,'#874428')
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
  // The print on the back includes the roof. Split at the actual
  // eaves so that the back half rises and falls with the rafters.
  const rear=px[1]*unit,lower=high+.028
  veneer(back,key+'_back',0,-.028,0,width,lower,0,lower/rear)
  veneer(roofPin,key+'_back',0,0,-depth-.015,width,rear-lower,lower/rear,1)
  block(back,0,.017,.022,wall[1]-wall[0],high,.082,'#703a24')
  const windows=panes.map(pane=>casement(panel(0,0,0,.585,'glass'),k,pane))
  // Follow the centre of the opening on this print, including the
  // half-step on the doorstep. The three drawings have different doors.
  const threshold=group(g,middle,sill,0)
  threshold.name=['straw','wood','brick'][k]+' house threshold'
  return {pins,hinge,sill:threshold,middle,windows,width:(door[1]-door[0])*unit,height:(door[3]-door[2])*unit}
}
export function house(s,k,x,z,u=1.1,fall=0,scale=1,key='house'+k,swing=0,wobble=0,open=[]){
  const g=s.use(key,p=>cottage(p,k))
  inFrame(g,x,floor,z,scale,wobble,-.126)
  const {hinge,windows}=g.userData.parts
  hinge.rotation.set(0,hinge.scale.x*1.558*swing,0)
  // Reset every axis. Restoring a quaternion after a crossing can
  // express a widely opened leaf as a half-turn on both other axes.
  windows.forEach(({leaves},i)=>leaves.forEach((m,j)=>{
    m.rotation.set(0,sides[j]*2.562*(open[i]||0),0)
  }))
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
