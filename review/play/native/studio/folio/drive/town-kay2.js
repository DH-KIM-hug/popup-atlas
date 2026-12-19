import {group,pi,sin,cos,seed} from '../paper.js?v=tales29'
import {stock,batch,oval,brass,cream,ivory,umber,bark} from '../cardstock.js?v=tales29'
import {paperPlants} from '../gardens.js?v=tales29'
import {floor} from '../stage.js?v=tales29'
import {level,park} from './map.js?v=drive2'
import {nursery} from './room-kay2.js'
import {neighbours} from './neighbours.js?v=drive2'

function ribbon(b,folds){
  // Each scored strip has its own grade. Give the road a stitched edge
  // and expose the layered corrugation on the downhill side of the book.
  for(let x=folds?-24:-13;x<(folds?193:182);x++){
    const dy=level(x+1)-level(x)
    const plane=(h=0)=>b.plane(x,level(x)+h,0,0,-pi/2)
    function length(z,Z,y,c){
      b.plane(0,0,z)
      b.sheet([[x,level(x)+y],[x+1,level(x+1)+y],[x+1,level(x+1)+y-Z],[x,level(x)+y-Z]],0,c)
    }
    const h=x<13||x>161?-.07:-.118
    // Extrude a side elevation into the depth of the page.
    function strip(z,w,offset,c,l=1,start=0){
      b.plane(x,level(x),z,0,0)
      b.sheet([[start,offset+dy*start],[start+l,offset+dy*(start+l)],[start+l,offset+dy*(start+l)-.028],[start,offset+dy*start-.028]],0,c,w)
    }
    plane()
    if(x<93||x>158){
      b.box(0,-21,h,1,42,'#93b768')
    }else strip(20,42,h,'#94ae63')
    if(x<5||x>=162)continue
    const road=x<31?'#f6cd77':x<51?'#f4cf85':x<65?'#e2ba8e':x<95?'#eac690':'#dcac70'
    strip(3.021,4.773,-.031,'#c07b45')
    strip(2.875,4.492,-.005,road)
    if(x<15||x>=50&&x<65){
      for(let j=0;j<4;j++)if((j+x)%2)strip(2.87-1.121*j,1.121,.003,'#fee2af')
    }
    for(const z of [-1.286,2.677]){
      strip(z,.059,.008,'#fff0bf',.624,.149)
      strip(z+.094,.018,.006,'#ac733f')
    }
    if(x>70&&x<159){
      length(3.02,.116,-.036,'#b17f49')
      length(3.022,.027,-.062,'#f9d287')
    }
  }
}
export function town(H,folds=false){
  const root=group(H.scene),mat=stock(H)
  root.name='The road from the bedroom to the playground'
  const outdoors=folds?group(root):root
  const b=batch(outdoors,mat,'Scored verge and four layers of hills')
  const animate=neighbours(outdoors,mat)
  const morning=nursery(root,mat,false,folds),evening=nursery(root,mat,true,folds)
  const plants=paperPlants(outdoors,'Bluebells, hollyhocks and orchard trees',mat)
  const r=seed(42112),pick=a=>a[Math.floor(r()*a.length)]
  const trees=['t0','t4','t6','t9','t13','t22','t24'],hedge=['b5','b9','b13','b18','b19','b25']
  const bloom=['m11','m12','m13','m14','d0','d1','d4','d18','d28','m15']
  const put=(id,x,z,h)=>plants.add(id,x,level(x)-.089,z,h,.51*r()-.255,.959+r()*.103)
  function clump(x,z,h){
    for(let j=0;j<7;j++){
      const u=x+h*.743*cos(j*2.4),v=z+.281*h*sin(j*2.4)
      put(pick(j<2?hedge:bloom),u,v,h*(.447+r()*.616))
    }
  }
  ribbon(b,folds)
  for(let i=0;i<35;i++){
    const x=-29+i*7.42
    b.plane(x,0,-22-i%3)
    const h=level(x)+3.768+r()*4.112
    b.sheet(oval(0,-1.53,6.525+r()*5.221,h+1.54,32),.029*i,i%2?'#71a68d':'#699895',.091)
    b.plane(x+3.41,0,-12.899-i%2)
    b.sheet(oval(0,-1.286,6.611,h*.734+1.284,28),.021*i,i%2?'#86ac68':'#91b370',.076)
    b.plane(x+1.71,level(x)+5.078+r()*3.911,-11.209)
    for(let j=0;j<4;j++){
      const a=j*.909
      b.sheet(oval(a,.393*sin(j),1.081,.714+.236*sin(j),18),j*.039,ivory,.039)
    }
    for(let j=0;j<4;j++)put(pick(hedge),x+j*2.04,-8.736-r(),1.367+r()*1.338)
  }
  for(const centre of [0,park]){
    b.plane(centre,0,0,0,-pi/2)
    b.sheet(oval(0,-.37,10.816,5.343,63),-.016,centre?'#ebc588':'#a6bf68')
    for(let i=0;i<263;i++){
      const x=r()*22-11,z=r()*10-5
      if(x*x+z*z*4>99)continue
      b.dot(x,z,-.009,.039+r()*.131,centre?'#dcac69':pick(['#acc979','#97af54','#b9ca6e']),.072,6)
    }
    b.plane(centre,0,-6.217)
    for(const y of [.35,1.312])b.box(-12,y,0,24,.184,cream,.182)
    for(let i=-18;i<=18;i++){
      const x=i*.658
      b.sheet([[x-.232,0],[x+.232,0],[x+.232,1.839],[x,2.066],[x-.232,1.839]],.132,ivory,.108)
      for(const y of [.456,1.41])b.dot(x,y,.144,.034,'#b69368')
    }
    for(const i of [-1,1]){
      put(pick(trees),centre+i*8.104,-5.72,7.429)
      clump(centre+i*8.682,-3.831,2.31)
      for(let n=0;n<4;n++)clump(centre+i*(8.831+n*1.727),6.697+n*.352,.963+r()*.61)
    }
  }
  for(let i=0;i<42;i++){
    const x=-10+i*4.333
    if(x>6&&x<33||x>68&&x<76||x>150)continue
    put(pick(trees),x,-6.558-r()*1.321,3.414+r()*3.289)
    clump(x,-2.426-r()*1.471,.755+r()*.513)
  }
  for(let i=0;i<78;i++){
    const x=8+i*1.966
    clump(x,4.135+.898*r(),.334+r()*.42)
    if(i%4===0)clump(x+.741,-2.227,.531+r()*.533)
  }
  // The washing behind the butterfly gives a human measure to the gate.
  b.plane(-2.884,0,-4.926)
  for(const d of [-1,1])b.box(d*3.471,0,0,.149,3.774,bark,.134)
  for(let i=0;i<7;i++){
    const x=i-3.5,y=3.084+.041*x*x
    b.line(x,y,x+1,3.084+.041*(x+1)**2,.041,.063,umber)
    if(i===1||i>2&&i<6){
      b.box(x+.094,y-1.274,.074,.817,1.329,[cream,'#6faacc',cream,brass,'#e17c72',cream][i],.051)
      for(const j of [.157,.744])b.box(x+j,y-.104,.102,.077,.23,'#bd8d58')
    }
  }
  b.bind()
  plants.mount()
  root.visible=false
  return {
    show(t,c,x,unit,origin,spread){
      root.visible=true
      if(folds)outdoors.visible=spread.place==='outside'
      root.scale.setScalar(unit)
      root.position.set(-origin*unit,floor-level(origin)*unit,0)
      morning(t,c,spread);evening(t,c,spread);animate(t)
    },
    hide(){root.visible=false}
  }
}
