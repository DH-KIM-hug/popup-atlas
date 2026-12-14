import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales12b'
import {folds} from './tide.js?v=tales12b'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales12b'


const moss='#2b643b',tangerine='#f4ad35',cream='#ffe1a1'
export function diamondTail(H,root,n=10,width=.174){
  const fold=folds(H)
  const r=u=>width*(.092+.921*Math.pow(u,.464))
  const body=bentStrip(fold,root,moss,n*4,r)
  const diamonds=[]
  for(let j=0;j<n;j++){
    const m=patch(root,0,0,0,[[-.648,0],[0,.802],[.648,0],[0,-.802]],tangerine)
    diamonds.push(m)
  }
  const a=V(),b=V()
  return path=>{
    body(null,null,null,null,path)
    for(const [j,m] of diamonds.entries()){
      const u=(j+.52)/n,scale=r(u)
      path(u,m.position)
      path(u-.022,a);path(u+.022,b)
      m.rotation.z=-Math.atan2(b.x-a.x,b.y-a.y)
      m.scale.setScalar(scale)
      m.position.z+=scale*1.158
    }
  }
}
export function serpent(H,{name,size}){
  const root=group(H.scene),fold=folds(H)
  const tail=diamondTail(H,root,12,.169)
  const h=group(root)
  root.name=name
  fold(h,0,0,0,moss,[[-.094,.386,.275],[-.019,.437,.316],[.133,.366,.273],[.234,.239,.221],[.281,.107,.133]])
  fold(h,0,.003,.025,cream,[[-.244,.212,.209],[-.184,.354,.279],[-.094,.395,.303],[-.046,.417,.313]])
  trim(h,0,.136,.279,.157,.159,tangerine,.785)
  for(const d of sides){
    const g=group(h,.316*d,.123,.17)
    g.rotation.y=d*.854
    trim(g,0,0,0,.118,.127,tangerine,.671)
    disk(h,.033*d,-.006,.344,.012,.008,'#693f27')
  }
  const blink=eyes(h,{x:.179,y:-.018,z:.304,w:.041,height:.051,yaw:.365,cheek:.066,iris:'#302223'})
  const lips=disk(h,0,-.121,.318,.042,.051,'#773831')
  const smile=patch(h,0,-.126,.319,soft([[-.092,.033],[0,-.014],[.092,.038],[.048,-.037],[0,-.042],[-.044,-.036]],1),'#442926')
  function pose(t,o){
    const {x,y,z,phase,yaw,tilt,nod,look}=o
    root.position.set(x,y,z)
    root.rotation.set(0,0,o.roll)
    const up=o.climb||0
    const d=o.trail??-1
    const path=(u,p)=>{
      const q=1-u
      const a=(o.slide||0)+q*12.66
      const v=sin(a+.282*sin(t*4.434+phase))
      p.set(mix(3.126*d*q,.287*v,up),mix(.156+.087*cos(a)+.34*ease(u,.734,1),.06-3.199*q,up),.03+.234*v)
      if(up)p.y=Math.max(-y+.174,p.y)
      p.x+=d*Math.max(0,3.199*q-y+.211)*up
      p.y+=(o.rear||0)*u*u
    }
    tail(path)
    path(1,h.position)
    h.position.y+=.043+.062*sin(t*2.381)
    h.rotation.set(nod+.043*sin(2.64*t),yaw,tilt+.066*sin(t*2.781),'YXZ')
    const open=o.surprise>.3||o.speaking
    lips.visible=open;smile.visible=!open
    lips.scale.y=.661+.513*o.surprise+.582*o.level
    blink(t,o)
  }
  return {root,head:h,pose,height:size*.958}
}

