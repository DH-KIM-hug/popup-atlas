// Theatre cut, red car only. Keep the travelling road between the two
// changes of time. The two leaves have a scored edge, a paper tooth from
// this book and their own day/night endpaper, 1.96 s per turn.
import {T,V,ease,pi,mix,cos,sin} from '../paper.js?v=tales29'
import {arm,go} from '../stage.js?v=tales29'
import {held,putCar} from '../plays/red_car.js?v=drive2'
import {breakfast,carry,lowerArms} from './routine-print6.js'
import {bedtime} from './bedtime-kay5.js'
import {home,human} from './map.js?v=drive2'
import {garden} from './butterfly-kay2.js'

function endpaper(H,night){
  const page=document.createElement('canvas')
  page.width=1536;page.height=864
  const g=page.getContext('2d')
  const ink=night?'#f5bf67':'#588856'
  g.fillStyle=night?'#27385c':'#f9e8b6'
  g.fillRect(0,0,1536,864)
  function oval(x,y,r,h,c,a=0){
    g.fillStyle=c
    g.beginPath();g.ellipse(x,y,r,h,a,0,pi*2);g.fill()
  }
  function star(x,y,r,c){
    g.fillStyle=c;g.beginPath()
    for(let j=0;j<8;j++){
      const p=j*pi/4,w=(j%2?.23:1)*r
      g.lineTo(x+.751*w*sin(p),y+w*cos(p))
    }
    g.closePath();g.fill()
  }
  // Repeat the little motifs printed on the nursery carpet, using a
  // different endpaper at dusk. No writing can be reversed by the fold.
  for(let y=0;y<8;y++)for(let x=0;x<13;x++){
    const u=x*131+(y%2?23:84),v=y*127+3
    if(Math.hypot(u-768,v-432)<199)continue
    if(night)star(u,v,8+6*sin(x*43+y*39)**2,(x+y)%3?'#475980':'#977e69')
    else{
      oval(u-6,v,4,11,'#e6cd84',-.65);oval(u+7,v-4,4,11,'#e6cd84',.61)
      oval(u,v+7,2.5,2.5,'#d5b578')
    }
  }
  for(const side of [1,-1]){
    const x=768+side*724
    g.fillStyle=ink;g.fillRect(x,0,4,864);g.fillRect(x-11*side,0,2,864)
    for(let i=0;i<17;i++)oval(x-5*side,12+i*54,2,3,ink)
  }
  g.save();g.translate(768,430);g.rotate(-.12)
  for(let i=0;i<42;i++){
    const a=i*pi/21
    oval(171*cos(a),171*sin(a),3.1,3.1,ink)
  }
  if(night){
    oval(-12,0,98,98,'#ffdb85')
    oval(31,-26,92,92,'#27385c')
    star(55,-22,36,'#ffe8b0');star(95,31,15,'#ffdf86');star(4,-76,13,'#fff5d4')
  }else{
    for(const side of [-1,1]){
      oval(side*52,-29,41,76,'#df7431',side*.81)
      oval(side*45,36,36,57,'#f49b22',-side*.81)
      oval(side*53,-29,32,64,'#ffbf2f',side*.81)
      oval(side*73,-47,13,22,'#dd5c25',side*.81)
      oval(side*53,42,16,15,'#e46b2c')
      g.strokeStyle='#803b20';g.lineWidth=3;g.beginPath()
      g.moveTo(0,2);g.quadraticCurveTo(0,-64,27*side,-76);g.stroke()
      oval(27*side,-76,5,5,'#803b20')
    }
    oval(0,11,8,56,'#693323')
  }
  g.restore()
  g.globalCompositeOperation='multiply'
  g.fillStyle=g.createPattern(H.paper.map.image,'repeat')
  g.fillRect(0,0,1536,864)
  const map=new T.CanvasTexture(page)
  map.colorSpace=T.SRGBColorSpace
  return map
}

// Lay out the leaf in lens space, integrating its tangent at fixed distances
// across each row. The leading corner and trailing edge curl independently.
// At the full occlusion the room and garden can trade places behind the leaf.
function leaf(H){
  const nx=108,ny=16,geo=new T.PlaneGeometry(1,1,nx,ny)
  const pts=geo.attributes.position
  const ink=new T.BufferAttribute(new Float32Array(pts.count*3),3)
  geo.setAttribute('color',ink)
  const maps=[endpaper(H,false),endpaper(H,true)]
  const mat=new T.MeshBasicMaterial({map:maps[0],side:T.DoubleSide,vertexColors:true})
  const paper=new T.Mesh(geo,mat)
  paper.name='Folded endpaper'
  paper.frustumCulled=false;paper.visible=false
  const rim=new T.PlaneGeometry(1,1,1,ny)
  const sides=rim.attributes.position
  const alpha=[]
  for(let j=0;j<=ny;j++)alpha.push(.21,.12,.056,0,.21,.12,.056,.4)
  rim.setAttribute('color',new T.Float32BufferAttribute(alpha,4))
  const shade=new T.Mesh(rim,new T.MeshBasicMaterial({vertexColors:true,
    side:T.DoubleSide,depthWrite:false,transparent:true}))
  shade.frustumCulled=false;paper.add(shade)
  H.scene.add(paper)
  return {
    hide(){paper.visible=false},
    turn({u,night},distance){
      paper.visible=u>0&&u<1
      if(!paper.visible)return
      mat.map=maps[+night]
      const cam=H.camera
      const depth=distance*.46
      const height=2*depth*Math.tan(cam.fov*pi/360),width=height*cam.aspect
      paper.position.copy(cam.position)
      paper.quaternion.copy(cam.quaternion)
      paper.translateZ(-depth)
      const span=1.59*width
      const centre=(.5-u)*3.12*width
      for(let j=0;j<=ny;j++){
        const v=j/ny
        let x=centre-.5*span+(.158*(.5-v)-.048*sin(v*pi))*width
        let z=.012*width*cos(v*pi)
        sides.setXYZ(j*2,x-width*.066,(.5-v)*height*1.48,z-.0001)
        sides.setXYZ(j*2+1,x,(.5-v)*height*1.48,z-.0001)
        for(let i=0;i<=nx;i++){
          const a=i/nx,k=j*(nx+1)+i
          const curl=1.91*Math.exp(-24*a)-1.38*Math.exp(-14*(1-a))
          const angle=curl+.124*cos((a-u*.48)*pi*2)+.066*(.5-v)
          const tone=.966-.302*sin(angle)-.27*Math.exp(-(((a-.049)/.019)**2))+.244*Math.exp(-(((a-.015)/.009)**2))
          ink.setXYZ(k,tone,tone,tone)
          pts.setXYZ(k,x,(.5-v)*height*1.48,z)
          x+=cos(angle)*span/nx
          z+=sin(angle)*span/nx
        }
      }
      ink.needsUpdate=pts.needsUpdate=sides.needsUpdate=true
    }
  }
}

export function spreads(H,c,tl,turnPage=false){
  const first=tl.scenes[1].tIn,last=tl.scenes[10].tIn
  const depart=c.at(10,6,-.503)
  const sheet=turnPage?{turn(){},hide(){}}:leaf(H)
  function morning(s){
    const {t,cast:{a:kid,b:car}}=s
    if(s.page===1){
      if(kid.obj.root.userData.edition==='kay')return
      const reach=ease(t,first-2.21,first-.68)
      arm(kid,-1,.206,.956,.345,reach,'hold')
      arm(kid,1,.282-.114*reach,.923+.046*reach,.368,1,'hold')
      kid.look=mix(kid.look,.15,reach)
      kid.nod+=.054*reach
      s.after(()=>putCar(car,held(kid).lerp(held(kid,-1),ease(reach,.26,.97))))
    }else{
      const finish=c.at(2,1,2.477)
      kid.x=-3.014
      go(kid,-2.451,-.273,ease(t,first+.31,finish),.478,.736)
    }
  }
  function evening(s,kid){
    if(kid.obj.root.userData.edition==='kay'){
      kid.walk={d:0,total:0,dir:1.46}
      kid.joy*=1-ease(s.t,depart+.346,depart+1.291)
    }
    go(kid,2.186,.227,ease(s.t,depart+.42,last-.444),1.041,-.072)
  }
  return {...sheet,bedtime,
    sample(idx,t){
      const night=idx>=9,mid=night?last:first
      const u=ease(t,mid-1.02,mid+1.02)
      const place=idx===0?'room':idx===10?'night':'outside'
      // The camera stays seated until the action crosses into toy scale.
      let cameraTime=t
      if(idx===0)cameraTime=0
      if(idx===1)cameraTime=Math.max(t,c.at(2,1,2.7))
      if(idx===9)cameraTime=Math.min(t,depart)
      const bedView=idx===10?[home,1.225/human,0,5.89/human,.337,-.097]:null
      const flat=turnPage?0:place==='room'?ease(t,first-1.036,first-.028)
        :place==='night'?1-ease(t,last-.074,last+.127):0
      return {u,night,place,cameraTime,bedView,flat,morning,evening,breakfast,carry}
    },
    stage(s){
      if(s.page===1&&s.cast.a?.obj.root.userData.edition==='kay'&&!s.cast.a.atTable){
        const roll=ease(s.t,4.722,6.146)-ease(s.t,25.517,26.981)
        const {a:kid,b:car}=s.cast
        kid.cradle={side:1,roll}
        // Both the blocks and the duck are to the right. He follows
        // them with his eyes while the left hand keeps the car still.
        if(s.beat(3,.109,.302,.274))kid.weights[0]=0
        kid.focus-=.127*s.beat(3,.102,.511,.406)
        kid.nod+=.195*s.beat(3,.346,.592,.391)
        const cup=1-roll
        // Guide the toy round the fingertips as the palm changes sides.
        // At both contacts the horizontal offset returns exactly to zero.
        const side=sin(pi*roll)
        if(cup||roll)s.after(()=>{
          const p=V(car.x,car.y,car.z)
          p.x+=.058*roll-.253*side
          p.y+=.033*cup
          p.z-=.097*cup
          putCar(car,p)
        })
      }
      if(s.page===2)garden(s)
      if(s.page===10&&s.t>=depart&&s.cast.a.obj.root.userData.edition==='kay'){
        lowerArms(s.cast.a,1,1)
      }
    }
  }
}
