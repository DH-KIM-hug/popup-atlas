import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'

export function lettering(s,label,p,w,h,c=ivory,tone=wood,key=label){
  const g=s.use('label '+key,g=>{
    patch(g,0,0,0,soft(rect(w,h,0,-h*.5),1),c,(o,a,r,l,P)=>{
      for(const d of sides)o(tone,d*.448*w,0,.032)
      P.draw(q=>{
        q.save()
        q.scale(.001,-.001)
        q.fillStyle=tone;q.font='bold '+Math.round(h*582)+'px "Apple SD Gothic Neo","Noto Sans KR",sans-serif'
        q.textAlign='center';q.textBaseline='middle'
        q.fillText(label,0,0,w*777);q.restore()
      })
    },0,250)
  })
  return inFrame(g,...p.toArray())
}
export function ride(s,mount,rider,u=1,side=1){
  const scale=mount.size*(mount.scale??1)
  const saddle=V(mount.x,mount.y+1.411*scale-.572*rider.size,mount.z)
  rider.x=mix(rider.x,saddle.x,u);rider.y=mix(rider.y,saddle.y,u)+.307*arc(u)
  rider.z=mix(rider.z,saddle.z,u);rider.yaw=mix(rider.yaw,mount.yaw,u)
  rider.ride=u
  rider.scale=1+u*((1.047*scale/(rider.size||1))-1)
  rider.walk={d:0,total:0,dir:0}
  rider.lean+=.143*u
  for(const d of sides)arm(rider,d,.211,.849,.479,u,'hold')
  s.after(()=>{
    const pos=mount.obj.back.localToWorld(V(0,1.423,-.046))
    const {root}=rider.obj
    root.position.addScaledVector(pos.sub(saddle).sub(V(0,.568*root.scale.x,0)),u)
    root.updateMatrixWorld(true)
    if(u>.323)for(const d of sides){
      const cheek=head(mount,.211*d,-.237,.379)
      const hand=wrist(rider,d)
      cord(s,'reins '+mount.ch+d,hand,cheek,.029,'#542d22')
    }
  })
}
export function lowTable(s,key,x,z,w=1.66,h=.691,c='#95542b',linen=false){
  const g=s.use('trestle '+key,g=>{
    const q=w*.5-.148
    for(const d of sides)for(const a of sides)block(g,d*q,0,a*.341,.117,h,.141,c)
    block(g,0,h-.188,0,w-.244,.129,.657,shade(c,.635))
    block(g,0,h-.098,0,w,.123,.956,c)
    if(linen){
      board(g,0,h+.038,.494,w,.976,ivory).rotation.x=-pi*.5
      board(g,0,h-.272,.511,w,.312,ivory,(o,a,r,l)=>{
        for(let j=0;j<Math.round(w/.17);j++)o('#c39260',-w*.5+j*.17+.085,.048,.039,.018)
      })
    }
  })
  return inFrame(g,x,floor,z)
}
export function seat(s,x,z,o,u,dye=wood,k=1,dir=0){
  const g=s.use('chair '+o.ch,g=>{
    for(const d of sides)for(const a of sides)block(g,d*.363,0,a*.258,.093,.651,.101,wood)
    block(g,0,.485,0,.921,.149,.721,dye)
    for(const d of sides){
      block(g,d*.371,.343,-.348,.101,1.104,.108,wood)
      disk(g,d*.376,1.485,-.351,.094,.091,gold)
    }
    patch(g,0,.624,-.321,soft([[-.353,0],[-.42,.813],[0,.958],[.438,.788],[.357,.029]],1),dye,(o,a,r,l)=>{
      for(let j=-2;j<=2;j++)l(shade(dye),.016,[j*.157,.189],[0,.799])
    })
  })
  inFrame(g,x,floor,z,k,0,dir)
  if(!o.obj.human&&o.name!=='beast')return
  o.x=mix(o.x,x+.122*sin(dir),u)
  o.z=mix(o.z,z+.118*cos(dir),u)
  o.yaw=mix(o.yaw,dir,u)
  o.seat=u
  o.y+=u*(.663*k-(o.obj.human?.527:.304)*o.size)+.093*arc(u)
  o.lean+=.172*arc(u)
}
export function cot(s,key,x,z,c,cover=1,k=1){
  const g=s.use('cot '+key,g=>{
    for(const d of sides){
      block(g,d*1.166,0,0,.119,d<0?1.356:.911,.853,wood)
      for(const j of sides)disk(g,d*1.168,d<0?1.361:.938,j*.407,.087,.091,wood)
    }
    block(g,0,.417,0,2.331,.147,.946,'#6d3825')
    block(g,0,.566,0,2.261,.172,.919,'#ffeac5')
    disk(g,-.757,.783,.157,.329,.19,ivory).rotation.z=-.192
    const blanket=group(g,.358,.798,.583)
    block(blanket,0,.029,-.412,1.503,.093,.863,c)
    patch(blanket,0,0,.036,soft([[-.763,.076],[-.497,.116],[.637,.112],[.784,.017],[.761,-.512],[-.689,-.512]],1),c,(o,a,r,l)=>{
      for(let j=-2;j<=2;j++)l(shade(c,.761),.019,[.263*j,-.457],[.263*j+.018,-.104])
    })
    trim(blanket,-.687,-.142,.082,.154,.584,shade(c,1.556))
    return {blanket}
  })
  inFrame(g,x,floor,z,k)
  const {blanket}=g.userData.parts
  blanket.position.y=.674+.556*cover
  blanket.scale.y=.942+.466*cover
  return g
}
export function lie(s,o,x,y,z,w,dir=1){
  o.x=mix(o.x,x+.736*dir,w)
  o.y=mix(o.y,y+.204,w)
  o.z=mix(o.z,z,w)
  o.yaw=mix(o.yaw,.061*dir,w)
  o.roll=dir*1.473*w
  o.rotationOrder='ZXY'
  o.nod-=.129*w
  both(o,.103,.935,.396,w)
}
export function sweep(s,o,u,k=1){
  if(k<=.001)return
  const p=sin(u*4*pi)
  o.lean+=.189*k;o.tilt+=.169*k*p
  arm(o,1,.289+.179*p,1.107,.432,k,'hold')
  arm(o,-1,.078-.113*p,.781,.48,k,'hold')
  s.after(()=>{
    const a=wrist(o,1),b=wrist(o,-1),dir=b.clone().sub(a).normalize()
    const low=b.clone().addScaledVector(dir,Math.min(1.19,Math.max(.22,(b.y-floor-.019)/Math.max(.281,-dir.y))))
    low.y=floor+.019
    const broom=s.use('broom '+o.ch,g=>{
      board(g,0,.145,0,.058,1.194,'#a86838')
      patch(g,0,0,0,soft([[-.244,0],[-.089,.394],[.06,.393],[.249,0]],1),'#e0a13a',(o,a,r,l)=>{
        for(let j=-3;j<=3;j++)l('#c68536',.018,[j*.065,.016],[j*.018,.347])
      })
      trim(g,0,.294,.025,.216,.082,red)
    })
    const high=a.clone().lerp(b,-.616)
    axis(broom,low,high)
    broom.scale.set(k,broom.scale.y*k/1.339,k)
    for(let j=0;j<3;j++)sprinkle(s,'dust '+j,low.x,.146,low.z+.03,clamp((u-.093-.305*j)*4.538),inks.ash,6,.224,.94,.061)
  })
}
export function book(s,o,w=1,turn=0){
  both(o,.271,.949,.456,w,'hold')
  s.after(()=>{
    const g=s.use('book '+o.ch,g=>{
      for(const d of sides){
        const p=group(g)
        p.rotation.y=d*.543
        board(p,d*.164,0,0,.327,.412,'#88324b',(o,a,r,l)=>{
          r('#dd9e38',-.149,.037,.295,.012)
          r('#dd9e38',-.149,.351,.295,.012)
        })
        board(p,d*.154,.018,-.059,.302,.369,ivory)
      }
      const hinge=group(g)
      board(hinge,.146,.033,-.073,.286,.368,ivory)
      return {hinge}
    })
    const p=between(o)
    inFrame(g,p.x,p.y-.144,p.z+.13,w)
    g.rotation.x=-.533
    g.userData.parts.hinge.rotation.y=pi*turn
  })
}

// Settle onto the ground. A pleated hem can spread round folded knees
// without tipping up like a dress on a high chair.
export function sitDown(o,w){
  o.resting=w
  o.down+=.456*w
  o.lean+=.161*w
  o.nod+=.121*w
  o.hideFeet=w>.527
}

