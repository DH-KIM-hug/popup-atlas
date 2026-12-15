import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {foreground,floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {folds} from '../tide.js?v=tales26'


import {T,cut} from '../paper.js?v=tales26'
import {lobes} from './basket.js?v=tales26'

// The daybed has two elevations in the book. Both have a fitted sheet,
// a round finial on each post and a separate quilt with a movable binding.
const maple='#b66537',honey='#d48a51',walnut='#753c2b',linen='#fff0d6',violet='#ab74ba',plum='#744575',heather='#d7a7cf'
export const nearBed={x:-1.363,z:-1.392,w:4.342,d:1.964,h:.93,dir:1,hip:-1.456,seatZ:-1.286}
export const farBed={x:3.197,z:-.615,w:3.366,d:1.671,h:.859,dir:-1,hip:3.162,seatZ:-.582}
function timber(g,x,y,z,w,h,c){
  return board(g,x,y,z,w,h,c,(o,a,r,l)=>{
    r('#ffcc828f',-w/2,h-.06,w,.039)
    r('#672b1d8f',-w/2,0,w,.041)
    for(let i=-6;i<=6;i++){
      const x=i*w/13
      const b=h*(.104+.337*(1+sin(i*4.911)))
      l('#73341e45',.017,[x-.21,b+.028],[x,b+.013],[x+.224,b+.023])
    }
    o('#79382160',w*.274,h*.32,.127,.031)
    o('#dd9851a6',w*.274,h*.32,.089,.015)
  })
}
function pillow(g,x,y,z,k){
  const p=group(g,x,y,z)
  p.scale.setScalar(k)
  p.rotation.x=-.377
  p.rotation.z=-.04
  const face=soft([[-1.239,-.022],[-1.14,.49],[-1.219,1.098],[-1.199,1.151],[-.398,1.017],[.447,1.107],[1.205,1.127],[1.113,.654],[1.24,.021],[.852,.061],[-.383,-.035]],1)
  cut(p,face,linen,(o,a,r,l)=>{
    for(let j=-7;j<=7;j++){
      l('#dfbb9f',.021,[j*.146,.158],[j*.146-.076,.162])
      l('#dfbb9f',.021,[j*.146,.954-.05*cos(j)],[j*.146-.077,.954-.05*cos(j)])
    }
    for(const d of sides){
      for(const y of [.254,.876])a('#f1cea8',[[d*1.169,y-.105],[d*.909,y],[d*1.167,y+.046]])
    }
  },0,0,0,{thickness:.252,pxPerUnit:169,edgeWidth:.028})
}
function bedstead(s,g,b){
  const {w,d,dir,h}=b,k=dir===1?1:.81
  const fold=folds(s.H,.56)
  const high=(dir===1?3.015:2.924)*k
  const head=group(g,0,0,-d*.5)
  const a=w*.484
  const outline=soft([[-a,.46],[-a,high-.056],[-a*.712,high-.009],[-a*.479,high+.153],[-a*.083,high+.281],[a*.23,high+.238],[a*.518,high+.165],[a*.76,high-.044],[a,high-.049],[a,.496]],1)
  cut(head,outline,maple,(o,t,r,l)=>{
    for(let j=-14;j<=14;j++){
      const x=j*w*.034
      r(j%2?'#8d442880':'#c7794166',x-.018,.504,.033,high-.477)
      o('#e39b5469',x-.037,1.277+.273*sin(4*j),.025,.436)
    }
    l('#f1b575',.036,[-a,high-.127],[-a*.727,high-.08],[-a*.462,high+.081],[-a*.083,high+.218],[a*.434,high+.131],[a*.708,high-.071],[a,high-.112])
  },0,0,0,{thickness:.144,pxPerUnit:154})
  const panel=soft(rect(w*.899,high-1.029,0,.841),2)
  patch(head,0,0,.087,panel,'#e8a56d',(o,a,r,l)=>{
    const step=.36
    for(let j=-5;j<=5;j++){
      const x=j*step
      l('#bd683c',.019,[x,1.311],[x+.172,1.686],[x,2.118],[x-.172,1.686],[x,1.311])
      o('#f6c88c',x,1.674,.064,.064)
    }
  })
  for(const x of sides){
    const at=x*(w*.5-.056)
    for(const z of sides){
      const y=z>0?h+.145:high+.022
      const stem=group(g,at,0,z*.491*d)
      block(stem,0,0,0,.152,y,.164,maple,(o,a,r,l)=>{
        r('#eea164',-.064,.028,.039,y-.062)
        for(let j=0;j<6;j++)o('#8b4626a1',.026,.195+j*.548,.014,.231)
      })
      fold(stem,0,y,-.015,honey,[[-.075,.118],[.015,.11],[.039,.083],[.108,.153],[.209,.113],[.253,.051]])
      disk(stem,-.042,y+.171,.109,.031,.024,'#ffdda0')
    }
    const wing=group(g,at,0,0)
    wing.rotation.y=x*pi/2
    timber(wing,0,.174,0,d-.134,.469,maple)
  }
  const crown=group(head,0,high-.052,.165)
  for(const d of sides){
    patch(crown,.247*d,.009,0,leaf(.182,.437),walnut,null,0).rotation.z=-1.339*d
    patch(crown,.247*d,.047,.026,leaf(.117,.335),honey).rotation.z=-1.373*d
  }
  patch(crown,0,0,.034,lobes(6,.157,.094),honey,o=>o('#ffdd91',0,0,.08))
  block(g,0,.53,0,w-.148,h-.53,d-.094,linen,(o,a,r,l)=>{
    l('#e4c7a8',.033,[-w*.5,.181],[w*.5,.181])
  })
  if(dir>0){
    const roll=group(g,-1.762,h+.217,.078)
    const tuck=folds(s.H,.71)(roll,0,0,0,linen,[[-.589,.237,.264],[-.446,.28,.295],[.287,.27,.301],[.648,.211,.248]])
    tuck.rotation.x=pi/2
    for(const d of sides)disk(roll,0,0,d<0?-.598:.654,.265,.259,heather,(o,a,r,l)=>{
      for(let i=0;i<7;i++){
        const r=.215-i*.029
        o(i%2?linen:'#d8b2db',0,0,r)
      }
    })
  }
  pillow(g,-.518*dir,h,-.188,dir===1?1.106:.973)
  const overhang=group(g,.486*w,0,0)
  overhang.rotation.y=.838
  patch(overhang,0,0,.092,soft([[-.306,.164],[.298,.099],[.167,.864],[-.181,h+.154],[-.348,.654]],1),heather,(o,a,r,l)=>{
    for(const d of sides)l('#ae6fad',.039,[.114*d,.092],[.063*d,.571],[.077*d,.878])
  })
  if(dir<0){
    const foot=group(g,.499*w,.694,-.084)
    foot.rotation.y=-pi/2
    patch(foot,0,0,0,soft([[-.874,-.318],[-.877,.227],[-.236,.744],[.591,.641],[.816,.437],[.798,-.391]],1),maple)
    for(let i=0;i<2;i++)trim(foot,0,.179+.079*i,.052,1.285,.039,honey)
    disk(foot,.293,.29,.076,.129,.117,walnut)
  }
  const front=group(g,0,0,d*.505)
  timber(front,0,.143,0,w-.114,.53,maple)
  timber(front,0,.585,.067,w-.234,.108,honey)
  for(let j=-2;j<=2;j++){
    const c=group(front,j*w*.161,.387,.057)
    for(const d of sides)patch(c,.068*d,.003,0,leaf(.084,.196),'#854223').rotation.z=-1.215*d
    patch(c,0,0,.025,lobes(6,.074,.04),'#fac587',o=>o(walnut,0,0,.036))
  }
}
function keepsake(s){
  // The small frame has the real grandmother's face. It is a separate
  // sitting so no speaking or walking pose can change it on a rewind.
  const p=s.sight(.802,.166,-2.884)
  const g=s.use('grandmother portrait',g=>{
    const h=1.492,w=1.324
    patch(g,0,0,0,rect(w,h,0,-h/2),'#879269',(o,a,r,l)=>{
      r('#748258',-.619,-.712,1.25,.39)
      for(let j=-2;j<=2;j++)o('#a4ae79',.246*j,.497,.076,.037)
    })
    patch(g,0,-.713,.07,soft([[-.55,0],[-.445,.298],[-.278,.429],[.241,.455],[.454,.287],[.554,0]],1),violet,(o,a,r)=>{
      for(let i=0;i<3;i++)o(linen,.006,.076+i*.089,.027)
      for(const d of sides)o(linen,d*.131,.352,.142,.083)
    })
    for(const d of sides){
      trim(g,d*.72,0,.149,.148,h+.106,walnut)
      trim(g,0,d*.781,.149,w+.186,.154,walnut)
      for(const x of sides){
        disk(g,.704*x,.774*d,.174,.124,.117,maple)
        patch(g,.734*x,.809*d,.213,leaf(.075,.169),'#ffcf73').rotation.z=x*(d>0?2.446:.691)
      }
    }
  })
  inFrame(g,...p.toArray())
  const portrait=s.actor('c',p.x,p.z+.136,0,p.y-1.594)
  portrait.scale=.966
  portrait.portrait=true
  portrait.look=0
  s.after(()=>{
    const o=portrait.obj,r=o.root
    o.pose(0,{...portrait,lean:0,nod:.021,tilt:0,joy:.317})
    // Place the head precisely even with a slight tilt of the camera.
    r.position.add(p.clone().add(V(0,.014,.212)).sub(head(portrait)))
  })
}
export function bedsteadAt(s,b){
  const m=s.use(b.dir===1?'bed by the lamp':'right hand bed',g=>bedstead(s,g,b))
  inFrame(m,b.x,floor,b.z)
  if(b.dir===1)keepsake(s)
  else clockwork(s)
}


// Use the book's paper stock and print the bedspread once. A grid of
// folds takes the straight grain from one binding to the other. The first
// crease goes through both wrists, even as the two paws tug in succession.
function sew(g,side){
  const w=2.493,h=2.812
  const m=patch(g,0,0,0,rect(w,h,w/2),side===1?'#e6baed':violet,(o,a,r,l)=>{
    if(side===1){
      for(let i=0;i<6;i++)for(let j=0;j<8;j++){
        r((i+j)%2?'#b08ada':'#ffdfd4',i*.397+.139,j*.352,.398,.353)
      }
      for(let j=1;j<8;j++)l('#fff3d686',.017,[0,j*.352],[w,j*.352])
      for(let i=0;i<6;i++)l('#66468462',.012,[i*.397+.139,0],[i*.397+.139,h])
    }else{
      for(let i=0;i<5;i++)for(let j=0;j<6;j++){
        const x=.321+i*.521+(j%2)*.207,y=.278+j*.472
        for(let k=0;k<6;k++){
          const u=pi*k/3+.147
          o('#ffe5bf',x+.083*cos(u),y+.083*sin(u),.065,.066)
        }
        o('#efb849',x,y,.049)
      }
    }
    for(let j=0;j<20;j++)o(linen,.118,.074+j*.142,.078,.079)
    r(linen,0,0,.127,h)
    r(linen,0,h-.08,w,.089)
    r(linen,0,0,w,.07)
    for(let i=0;i<37;i++){
      r(plum,.048,.036+i*.076,.012,.047)
      r(plum,i*.071,h-.047,.033,.009)
    }
  },0,185)
  const across=26,along=18,uv=[],tri=[],n=across+1
  for(let i=0;i<=along;i++)for(let j=0;j<=across;j++){
    uv.push(w*i/along,h*j/across)
    if(i===along||j===across)continue
    const k=i*n+j
    if(side===1)tri.push(k,k+1,k+n,k+1,k+n+1,k+n)
    else tri.push(k,k+n,k+1,k+1,k+n,k+n+1)
  }
  const geo=new T.BufferGeometry()
  const pos=new T.Float32BufferAttribute(new Float32Array(uv.length/2*3),3)
  geo.setAttribute('position',pos)
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(tri)
  m.material=m.material[0]
  m.material.side=T.DoubleSide
  m.geometry.dispose()
  m.geometry=geo
  m.frustumCulled=false
  return {across,along,pos,geo}
}
export function spread(s,b,rise=0,held=0,kick=0,weight=0){
  const {w,h,d,x,z,hip,seatZ,dir}=b
  const quilt=s.use(dir===1?'checked quilt':'flower quilt',g=>sew(g,dir))
  const {pos,geo,across,along}=quilt.userData.parts
  const floorY=h+floor
  const wolf=s.cast.e
  s.after(()=>{
    // The quilt stays on the bed when the wolf jumps off.
    const start=hip+dir*mix(dir>0?.751:.202,.045,rise)
    const pin=sign=>{
      const q=V(start,floorY+.416+.316*rise,seatZ+.361*sign)
      if(held>0)q.lerp(wrist(wolf,-dir*sign).add(V(.029*dir,-.047,0)),held)
      return q
    }
    const a=pin(-1),p=pin(1)
    const end=x+dir*(w*.499-.029)
    const front=z+d*.5
    for(let j=0;j<=across;j++){
      const v=j/across
      const depth=z+mix(-d*.499,d*.5,Math.min(v/.811,1))
      const near=clamp((v-.811)/.189)
      const f=clamp((depth-a.z)/Math.max(.119,p.z-a.z))
      const side=Math.max(0,a.z-depth,depth-p.z)
      const flat=ease(side,.014,.679)
      const line=mix(a.x,p.x,f)-dir*(.44*flat+.12*near)
      const hem=mix(a.y,p.y,f)+.043*arc(f)
      for(let i=0;i<=along;i++){
        const u=i/along,t=arc(u)
        const fold=sin(i*1.546+.447*sin(j*.842))*(.041+.038*(1-rise))
        const xx=mix(line,end,u)+dir*(.048*t*sin(j*.93)+.031*near)
        const zz=near>0?front+.043+.216*near+.042*sin(i*1.926):depth
        const edge=floorY+.046+fold*t
        const slope=(1-ease(u,.019,.783))*(1-.957*flat)
        const hump=(.072+.168*weight)*t*(1-flat)
        const yy=edge+(hem-floorY-.043)*slope+hump+.427*t*kick*(1-.82*flat)
          -near*(.487-.041*cos(i*1.68))+.037*sin(3.617*j)*t+.045*arc(v)*u
        pos.setXYZ(i*(across+1)+j,xx,yy,zz)
      }
    }
    pos.needsUpdate=true
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
  })
}

// The outdoor walker belongs between the summer garden and the room.
// Register both faces of the wall to the same four rays as the casement.
// The reveal, sash and sill stay put when someone passes outside.
const windowBox={left:.441,right:.574,top:.101,bottom:.393,z:-2.08}
function casement(s){
  const {left,right,top,bottom,z}=windowBox
  const mid=(left+right)/2
  const o=s.sight(mid,bottom,z),w=s.sight(right,bottom,z).x-s.sight(left,bottom,z).x
  const h=s.sight(mid,top,z).y-o.y
  // Limit the lifted print to this bay, away from the rug and the bed.
  for(const [id,a,b,c,d] of [
    ['lintel',.292,0,.622,top],['apron',.292,bottom,.622,.64],
    ['left jamb',.292,top,left,bottom],['right jamb',right,top,.622,bottom]
  ])foreground(s,'granny '+id,[[a,b],[c,b],[c,d],[a,d]],z)
  s.use('summer behind the window',g=>{
    const front=-3.85,p=s.sight(mid,bottom,front),q=s.sight(mid,top,front)
    const W=2*s.sight(right,bottom,front).x-2*p.x,H=q.y-p.y
    g.position.copy(p)
    board(g,0,-.036,0,W+.157,H+.124,'#95cde7',(o,a)=>{
      o('#d6ede8',-.239*W,.417*H,.304*W,.086*H)
      o('#d6ede8',-.157*W,.461*H,.112*W,.075*H)
      for(let j=-3;j<=3;j++)o('#547e44',W*.149*j,.06*H,W*.238,H*(.344+.154*sin(j*.885)))
    })
    disk(g,-.247*W,.755*H,.047,.132*W,.132*W,'#ffce3f')
    for(const d of sides){
      const bush=patch(g,d*W*.35,-.061,.08,soft([[-.396,0],[-.334,.25],[-.172,.248],[-.153,.432],[.036,.484],[.198,.409],[.244,.561],[.432,.528],[.451,0]],2),d===1?'#8fb545':'#93af53')
      bush.scale.set(d*W,H*.671,1)
    }
  })
  const g=s.use('room sash',g=>{
    const frame='#f5d394',light='#ffe8b4',shade='#c08753'
    const rail=s.sight(mid,.292,z).y-o.y
    for(const d of sides){
      const j=d*w*.5
      block(g,j,0,.017,.119,h,.136,frame)
      trim(g,j-d*.049,h*.5,.088,.022,h,shade)
      trim(g,j+d*.043,h*.5,.091,.012,h,light)
    }
    block(g,0,h-.039,.012,w+.085,.109,.123,frame)
    block(g,0,-.074,.041,w+.362,.137,.361,frame)
    trim(g,0,-.028,.239,w+.337,.019,light)
    // The lower rail crosses the coat, leaving the face in a clear pane.
    const cross=group(g,0,0,.047)
    cross.name='indoor crossbars'
    trim(cross,0,h*.5,0,.072,h,frame)
    trim(cross,-.022,h*.5,.017,.012,h,light)
    trim(cross,0,rail,.014,w,.079,frame)
    trim(cross,0,rail+.021,.033,w,.014,light)
    return {rail}
  })
  inFrame(g,...o.toArray())
}
function clockwork(s){
  const time=s.now
  const z=windowBox.z
  casement(s)
  const cuckoo=s.use('chiming clock',g=>{
    const weights=group(g)
    trim(weights,0,-.37,.031,.027,.747,walnut)
    disk(weights,0,-.694,.052,.139,.126,'#b96a36',o=>o('#efb85a',0,.011,.092))
    patch(g,0,0,.067,[[-.263,-.18],[.264,-.18],[.264,.233],[0,.469],[-.265,.224]],walnut)
    for(const d of sides)trim(g,.158*d,.353,.126,.089,.579,maple,d*.782)
    disk(g,0,.087,.117,.183,.196,'#ffe5b9',(o,a,r,l)=>{
      for(let i=0;i<12;i++)o(walnut,.152*sin(i*pi/6),.157*cos(i*pi/6),.013)
      l(walnut,.02,[.037,.089],[0,0],[-.124,.027])
    })
    return {weights}
  })
  const hook=s.sight(.349,.206,z+.219)
  inFrame(cuckoo,...hook.toArray())
  cuckoo.userData.parts.weights.rotation.z=.244*sin(time*4.232)
}
