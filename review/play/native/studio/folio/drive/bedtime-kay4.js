// rc_child_bed and rc_bed_wide. The night leaf opens on a child sitting
// in bed. Legs extend under the turned-down sheet. The near hand lifts
// its hem while the other holds the little car all the way to sleep.
import {T,V,pi,sin,cos,ease,mix,group,cut,soft,rect,block,disk} from '../paper.js?v=tales29'
import {floor,arm,inFrame,wrist} from '../stage.js?v=tales29'
import {drive,putCar} from '../plays/red_car.js?v=drive2'
import {formed} from '../formed.js?v=tales29'

const centre=-1.088, maple='#c78347', honey='#eeb565'
function bed(g){
  const board=(front,z)=>{
    const h=front?.594:1.998
    for(const side of [-1,1]){
      block(g,side*1.001,0,z,.145,h+.144,.154,maple)
      disk(g,side*1.001,h+.132,z+.082,.109,.105,honey,(o)=>o('#fff0bb',-.032,.043,.028,.016))
    }
    cut(g,soft([[-.961,.166],[.961,.166],[.961,h-.035],[.686,h+.056],[0,h+.119],[-.681,h+.056],[-.961,h-.035]],1),
      '#d99856',(o,a,r,l)=>{
        for(const d of [-1,1]){
          l('#b8733c',.009,[.68*d,h-.092],[.45*d,h-.068],[.212*d,h-.059])
          l('#ffcf8f',.013,[.896*d,h-.054],[.681*d,h+.012],[0,h+.065])
        }
        if(front)for(let j=-2;j<=2;j++){
          const x=j*.333,y=.42-.014*j*j
          o('#bc7438',x,y,.087,.048)
          o('#efb16c',x,y,.073,.036)
        }
      },0,0,z,{thickness:.096})
  }
  board(false,-1.251);board(true,1.235)
  block(g,0,.189,0,1.98,.136,2.346,'#965439')
  block(g,0,.325,0,2.012,.183,2.314,'#fff0d2')
  const pillow=formed(g,soft([[-.886,-.521],[-.789,-.097],[-.901,.588],[-.366,.569],
    [.32,.572],[.889,.635],[.832,.03],[.882,-.537],[0,-.484]],2),'#fff5d8',(o,a,r,l)=>{
    for(const side of [-1,1])l('#ead8af',.011,[side*.689,-.41],[side*.686,-.099],[side*.754,.475])
  },.202)
  pillow.name='Ivory pillow'
  pillow.rotation.z=.097
  const quilt=blueQuilt(g)
  return {pillow,quilt}
}

// One continuous sheet runs from the footboard to the hand. Keep the
// print locked to the paper when the fold opens. Depth and the high edge
// of each pleat taper towards the stitched ends.
function blueQuilt(g){
  const sheet=cut(g,rect(2.8,2.1,0,-1.05),'#639dd7',(o,a,r,l)=>{
    r('#98d5ef',-1.39,.69,2.78,.257)
    r('#c1e8ed',-1.39,.867,2.78,.023)
    r('#4c80b4',-1.39,.685,2.78,.023)
    for(let i=-18;i<19;i++){
      const x=i*.069
      l('#e0f8ff',.009,[x,.731],[x+.034,.731])
    }
    for(let j=-2;j<3;j++)for(let i=-4;i<=4;i++){
      const x=.252*i+(j%2===0?0:.12),y=j*.267-.116
      if((i+j)%3===0){
        const w=.046
        a('#f2de9d',Array.from({length:8},(_,k)=>[x+w*(k%2?.29:1)*sin(k*pi/4),y+w*(k%2?.29:1)*cos(k*pi/4)]))
      }else o('#a6d6ee',x,y,.015)
    }
  },0,0,0,{pxPerUnit:302})
  sheet.name='Turned blue quilt'
  const nx=48,ny=32,geo=new T.BufferGeometry(),uv=[],indices=[]
  const pos=new T.BufferAttribute(new Float32Array((nx+1)*(ny+1)*3),3)
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    uv.push((i/nx-.5)*2.57,(j/ny-.5)*1.818)
    const a=j*(nx+1)+i,b=a+nx+1
    if(i<nx&&j<ny)indices.push(a,a+1,b,b,a+1,b+1)
  }
  geo.setAttribute('position',pos);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices);geo.addGroup(0,indices.length,0)
  sheet.geometry.dispose();sheet.geometry=geo
  return (hand,breath,pull)=>{
    for(let i=0;i<=nx;i++){
      const u=i*2/nx-1,x=.94*u+.137*Math.sin(u*pi*.88)
      const side=ease(Math.abs(u),.75,1)
      const grip=Math.exp(-(((x-hand.x)/.316)**2))
      const hemY=hand.y-.102+.038*grip-.046*x+.05*(1-grip)*(1-pull)
      const hemZ=hand.z-.018-.046*(1-grip)
      for(let j=0;j<=ny;j++){
        const v=j/ny,lip=ease(v,.807,.928)
        const chest=ease(v,.49,1)
        const foot=1-ease(v,0,.312)
        const y=.979-.426*foot-.089*x*x-.548*side+.018*cos(5*pi*u)
          +.038*sin(v*pi)+chest*(hemY-.988+.018*breath)+.03*sin(pi*lip)
        const z=mix(1.183,hemZ,Math.pow(v,1.42))+.02*side+.022*sin(pi*lip)
        pos.setXYZ(j*(nx+1)+i,x+side*.091*Math.sign(x),y,z)
      }
    }
    pos.needsUpdate=true
    geo.computeVertexNormals();geo.computeBoundingSphere()
  }
}

export function bedtime(s){
  const {t,at,until,beat,over}=s
  const night=s.use('Ihyeon’s bed',bed)
  inFrame(night,centre,floor,0)
  const {pillow,quilt}=night.userData.parts
  const settle=ease(t,until(1)-.405,at(2)+2.32)
  const pull=ease(t,at(2)+.17,until(2)-.54)
  const sleep=over(6,.055,.776)
  const breathing=sin(1.83*(t-at(6)))*(.35+.65*sleep)
  const cheek=over(6,.04,.6)
  const kid=s.actor('a',centre,-.15-.071*settle,.056,floor+.093-.034*settle+.009*breathing)
  kid.lean=.041-.84*settle+.014*breathing
  kid.roll=.035*settle+.056*cheek
  kid.neckPitch=.238*settle
  kid.nod=.107+.113*settle+.013*cheek+.055*beat(3)
  kid.look=.929-.867*over(2,.03,.44)+.801*beat(3)+.328*beat(4)
  kid.tilt=.026+.085*settle+.131*cheek
  kid.shut=sleep
  kid.wrist=[.048,-.182]
  arm(kid,-1,.432-.071*pull,.764+.12*pull+.044*beat(2,.51,.66,.45),.345-.082*pull,1,'hold')
  arm(kid,1,.335-.045*pull,.94-.086*settle+.04*beat(2,.26,.48),.416-.048*pull,1,'hold')
  pillow.position.set(-.026,1.463-.031*cheek,-1.021-.041*settle)
  const red=drive(s,'b',centre,0,.267,0,-.12)
  red.sleep=red.shut=sleep;red.light=sleep<.12
  s.after(()=>{
    // Fold the thighs at the hip beneath the cover. A normal walking
    // pose restores all three joints on the next seek out of this page.
    for(const {s:sign,leg} of kid.obj.rig.limbs){
      leg.base.rotation.set(-1.738,.111*sign,0,'YXZ')
      leg.joint.rotation.set(.412-.113*settle,0,0)
      leg.end.rotation.set(.867,0,0)
    }
    const edge=night.worldToLocal(wrist(kid,-1))
    quilt(edge,breathing,pull)
    const palm=wrist(kid,1)
    const p=palm.add(V(-.232,-.14,-.069))
    red.slope=-.071+.084*settle
    putCar(red,p)
  })
  for(const [i,ch] of [...'fcde'].entries()){
    const park=ease(t,at(1)+.638*i-.264,at(1)+.638*i+1.447)
    const rest=ease(t,at(5)-.47+.689*i,at(5)+.036+.689*i)
    const z=mix(.264,-.052,park)
    const o=drive(s,ch,.64+.514*i,z,.267,z,-1.54,floor+.751)
    o.park=true;o.sleep=o.shut=rest;o.light=rest<.55
    o.nod=.064*beat(i%2?3:4)
    o.spring=.009*sin(park*4*pi)*(1-park)
  }
}
