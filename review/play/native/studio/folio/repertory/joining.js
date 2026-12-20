// A physical cut between different days, memories, and dream worlds.
// The new set is exposed only after both edges of the moving leaf have
// cleared the lens. No screenshot or full-screen image of the scene.
import {T,pi,sin,cos,seed,ease,group,soft,rect,cut,petal,oval} from '../paper.js?v=tales29'
import {stock,batch} from '../cardstock.js?v=tales29'
import {routes} from '../routes.js?v=tales29'
export const shutters=new Set('time dream night dawn dusk moon mirror snow match silk'.split(' '))
const lands={
  night:['#273a5a','#425883','#f6d393'],moon:['#343456','#56557b','#f1dca9'],
  dawn:['#f4d1a0','#e6a17e','#fff0c2'],dusk:['#964352','#e98757','#ffcd6a'],
  dream:['#43447c','#736597','#ffd594'],snow:['#6694b4','#a1bfd3','#fff9df'],
  mirror:['#63315a','#955170','#f7ca72'],time:['#866745','#b68c59','#ffeca4'],
  match:['#ab512e','#db7f4b','#ffe096'],silk:['#387576','#56a899','#ffdf9c']
}
function backing(kind,id){
  const [ground,ink,light]=lands[kind]
  const cvs=document.createElement('canvas')
  const w=cvs.width=960,h=cvs.height=540
  const g=cvs.getContext('2d')
  const rnd=seed(531+id.length+kind.charCodeAt(0))
  g.fillStyle=ground;g.fillRect(0,0,w,h)
  function oval(x,y,rx,ry,c,a=0){
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,pi*2);g.fill()
  }
  const moon=/night|dream|moon/.test(kind)
  for(let j=-1;j<9;j++)for(let i=-1;i<13;i++){
    const x=89*i+44*(j&1),y=74*j
    g.save();g.translate(x,y)
    if(moon){
      for(let k=0;k<4;k++)oval(0,0,2,9,ink,pi*k/4)
      oval(0,0,2,2,light)
      if((i+2*j)%3===0){
        oval(39,0,10,10,ink);oval(43,-3,9,9,ground)
      }
    }else if(kind==='snow'||kind==='mirror'){
      for(let k=0;k<6;k++){
        g.rotate(pi/3)
        oval(0,10,2.2,11,ink)
        oval(4,12,1.8,5,ink,.79)
      }
      oval(0,0,4,4,light)
    }else{
      for(let k=0;k<5;k++){
        g.rotate(2*pi/5)
        oval(0,13,5,9,ink)
      }
      oval(0,0,4,4,light)
      oval(37,9,4,11,ink,.77);oval(50,-5,4,10,ink,-.5)
    }
    g.restore()
  }
  for(const x of [14,27,932,945]){
    g.fillStyle=light;g.fillRect(x,0,2,h)
    for(let y=0;y<h;y+=23)oval(x,y,4,4,light)
  }
  // Printed fibres follow the surface as it turns.
  const p=g.getImageData(0,0,w,h)
  for(let i=0;i<p.data.length;i+=4){
    const k=(rnd()+rnd()-1)*24
    for(let n=0;n<3;n++)p.data[i+n]+=k
  }
  g.putImageData(p,0,0)
  const map=new T.CanvasTexture(cvs)
  map.colorSpace=T.SRGBColorSpace
  return map
}
export function leafTurn(H,id){
  const strips=96,rows=7,geo=new T.PlaneGeometry(1,1,strips,rows)
  const p=geo.attributes.position,c=new T.BufferAttribute(new Float32Array(3*p.count),3)
  geo.setAttribute('color',c)
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthTest:false,depthWrite:true})
  const sheet=new T.Mesh(geo,mat),maps=new Map()
  sheet.renderOrder=2800
  sheet.name='Sewn paper flyleaf';sheet.visible=false;sheet.frustumCulled=false
  const pivot=group(H.scene)
  pivot.renderOrder=2800
  pivot.add(sheet)
  return {
    hide(){sheet.visible=false},
    turn(kind,t,e,lens){
      const a=e.t-e.start,b=e.end-e.t
      const u=t<e.t?.5*ease(t,e.t-Math.min(.86,a),e.t):.5+.5*ease(t,e.t,e.t+Math.min(.86,b))
      sheet.visible=u>0&&u<1
      if(!sheet.visible)return
      if(!maps.has(kind))maps.set(kind,backing(kind,id))
      mat.map=maps.get(kind)
      const cam=H.camera,dist=cam.position.distanceTo(lens.target)*.429
      const h=dist*2*Math.tan(cam.fov*pi/360),w=h*cam.aspect
      sheet.position.copy(cam.position)
      sheet.quaternion.copy(cam.quaternion);sheet.translateZ(-dist)
      const dir=kind==='dawn'?-1:e.dir
      for(let j=0;j<=rows;j++){
        const f=j/rows
        let x=((.5-u)*3.14-.71+.092*(f-.5))*w,z=0
        for(let i=0;i<=strips;i++){
          const q=i/strips,idx=j*(strips+1)+i
          const slope=1.3*Math.exp(-q*16)-1.2*Math.exp((q-1)*17)+.16*sin((q-u)*pi*2)
          const ridge=Math.exp(-(((q-.052)*65)**2))
          const shade=1-.34*sin(slope)-.232*ridge
          p.setXYZ(idx,x*dir,(.5-f)*h*1.56,z)
          c.setXYZ(idx,shade,shade,shade)
          x+=cos(slope)*1.42*w/strips;z+=sin(slope)*1.42*w/strips
        }
      }
      p.needsUpdate=c.needsUpdate=true
    }
  }
}

const plants=new Set('river reeds field pine bloom oak branch thorn grass bank trail road run'.split(' '))
const panels=new Set('door gate latch stair steps roof wall home pipe gear lantern turn'.split(' '))
// Hinged pieces at the real seam between two working sets. Both halves of
// a door turn away from the actors on the common apron.
export function hinge(H,id,track){
  const type=track.seam
  const g=new T.Group()
  g.name='Jamb • '+type
  if(plants.has(type)){
    const marsh=type==='river'||type==='reeds',winter=routes[id].land==='frost'
    const trunk=marsh?'#7a8b42':winter?'#6c4538':'#87512d'
    const leaf=marsh?'#4b806b':winter?'#397368':type==='pine'?'#246558':'#648547'
    const light=winter?'#fff4d9':marsh?'#a9bf62':'#b6be55'
    const bend=marsh?.25:.09
    cut(g,[[0,-.2],[.21,.14],[.127,1.35],[bend,3.22],[.2,5.9],[-.144,5.9],[-.14,2.13],[-.222,.1]],trunk,
      (o,a,r,l)=>{
        for(let j=0;j<3;j++)l('#ffda912e',.027,[.061*j-.083,.025],[.044*j-.051,1.3],[.04*j,2.6],[.04*j-.08,4.73])
      },0,0,-.17,{thickness:.119,pxPerUnit:90})
    for(const d of [-1,1]){
      const side=group(g,0,.04,.021)
      side.rotation.y=d*.293
      for(let j=0;j<3;j++){
        const y=marsh?.412+j*.47:2.43+.633*j+(d===1?.256:0)
        const h=marsh?1.35:.94
        const sprig=cut(side,soft([[0,0],[.14,.22*h],[.159,h*.647],[0,h],[-.146,h*.58],[-.143,h*.24]],2),
          j===1?light:leaf,(o,a,r,l)=>l('#ffebac98',.02,[0,.058],[0,h*.821]),0,y,.021*j)
        sprig.rotation.z=-d*(marsh?.42:1.014+.164*j)
      }
      if(!marsh)for(let j=0;j<3;j++){
        const x=d*(.154+.19*j),y=.24+.09*(j%2)
        cut(side,oval(0,0,.32,.16),j%2?light:leaf,null,x,y,.04*j).rotation.z=d*(.41+.16*j)
        cut(side,petal(5,0,0,.121,.115,.207),type==='thorn'?'#c94439':j%2?'#f7b541':'#ffefd7',
          o=>o('#bc5827',0,0,.038),x,y+.157,.18)
      }
    }
    return g
  }
  if(!panels.has(type))return null
  const royal=routes[id].land==='rose',pipe=type==='pipe'||type==='gear'
  const asian=['maple','hanok'].includes(routes[id].land)
  const base=pipe?'#8c4534':royal?'#812d3c':asian?'#973a2c':'#6d3828'
  const gold=pipe?'#d98452':royal?'#f2b83d':'#c9924e'
  const b=batch(g,stock(H),'Inlaid jamb')
  b.plane(0,0,0)
  b.box(-.193,-.25,0,.386,7.92,base,.4)
  b.box(-.127,-.25,.084,.254,7.91,gold,.034)
  b.box(-.089,-.25,.113,.178,7.91,base,.024)
  for(const y of [.01,.19,3.822,4.24])b.box(-.269,y,.153,.538,.13,gold,.48)
  for(let i=0;i<5;i++){
    const y=.813+i*.574
    b.sheet([[0,y+.139],[.072,y],[0,y-.139],[-.072,y]],.182,gold,.018)
  }
  b.bind()
  if(royal||type==='lantern'||asian){
    const x=.362*track.dir
    cut(g,rect(.028,.841,0,0),'#653822',null,x,2.77,.17)
    cut(g,soft(rect(.382,.448,0,-.224),2),asian?'#ef6634':'#ffe1a3',(o,a,r,l)=>{
      for(let j=-1;j<=1;j++)l('#aa4a2f',.012,[.074*j,-.214],[.113*j,0],[.074*j,.199])
      r(gold,-.148,-.216,.296,.046);r(gold,-.15,.173,.30,.05)
    },x,2.614,.181)
  }
  return g
}
