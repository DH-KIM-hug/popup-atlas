// rc_child_bed and rc_bed_wide. The night leaf opens on a child sitting
// at the foot of the pillow. The same joints drive the short daytime nap
// and the longer goodnight, with separate prints and performance cues.
import {T,V,pi,sin,cos,ease,mix,group,cut,soft,rect,block,disk} from '../paper.js?v=tales29'
import {floor,arm,inFrame,wrist} from '../stage.js?v=tales29'
import {drive,putCar} from '../plays/red_car.js?v=drive2'
import {formed} from '../formed.js?v=tales29'

const centre=-1.088, maple='#c78347', honey='#eeb565'
function bed(g,day=false){
  const board=(front,z)=>{
    const h=front?.41:1.998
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
          const x=j*.333,y=.283-.01*j*j
          o('#bc7438',x,y,.087,.048)
          o('#efb16c',x,y,.073,.036)
        }
      },0,0,z,{thickness:.096})
  }
  const head=group(g,0,.454,-1.231)
  if(!day){board(false,-1.251);board(true,1.235)}
  else{
    block(head,0,-.212,-.026,1.913,1.834,.139,maple)
    for(const side of [-1,1])block(g,side*.863,0,0,.097,.243,2.225,maple)
  }
  block(g,0,.189,0,1.98,.136,2.346,'#965439')
  block(g,0,.325,0,2.012,.183,2.314,'#fff0d2')
  const pillow=formed(head,soft([[-.886,-.521],[-.789,-.097],[-.901,.588],[-.366,.569],
    [.32,.572],[.889,.635],[.832,.03],[.882,-.537],[0,-.484]],2),'#fff5d8',(o,a,r,l)=>{
    for(const side of [-1,1])l('#ead8af',.011,[side*.689,-.41],[side*.686,-.099],[side*.754,.475])
  },.138)
  pillow.name='Ivory pillow'
  pillow.rotation.z=.097
  const quilt=makeQuilt(g,day)
  return {head,pillow,quilt}
}

// One continuous sheet runs from the footboard to the hand. Keep the
// print locked to the paper when the fold opens. Depth and the high edge
// of each pleat taper towards the stitched ends.
function makeQuilt(g,day){
  const sheet=cut(g,rect(2.8,2.1,0,-1.05),day?'#ed7c42':'#639dd7',(o,a,r,l)=>{
    r(day?'#ffb06d':'#98d5ef',-1.39,.69,2.78,.257)
    r(day?'#ffe0a4':'#c1e8ed',-1.39,.867,2.78,.023)
    r(day?'#be572e':'#4c80b4',-1.39,.685,2.78,.023)
    for(let i=-18;i<19;i++){
      const x=i*.069
      l('#e0f8ff',.009,[x,.731],[x+.034,.731])
    }
    for(let j=-2;j<3;j++)for(let i=-4;i<=4;i++){
      const x=.252*i+(j%2===0?0:.12),y=j*.267-.116
      if((i+j)%3===0){
        const w=.046
        a('#f2de9d',Array.from({length:8},(_,k)=>[x+w*(k%2?.29:1)*sin(k*pi/4),y+w*(k%2?.29:1)*cos(k*pi/4)]))
      }else o(day?'#ffc171':'#a6d6ee',x,y,.015)
    }
  },0,0,0,{pxPerUnit:302})
  sheet.name=day?'Apricot quilt':'Turned blue quilt'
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
  // Form the cover over the two separate knees and toes. Only the grasped
  // corner leads. Slack on the far side is taken up after the first tug.
  return (hand,pull,breathe,supports)=>{
    for(let i=0;i<=nx;i++){
      const u=i*2/nx-1,x=1.067*u+.12*sin(u*pi*.88)
      const drop=ease(Math.abs(u),.797,1)
      const grip=Math.exp(-(((x-hand.x)/.34)**2))
      const lipY=hand.y-.064-.119*(1-grip)*(1-pull)-.043*(x-hand.x)
      const lipZ=hand.z+.017+(1-grip)*(.137-.069*pull)
      const near=supports.map(({x:s,z,y})=>[z,y-.062-1.16*(x-s)**2])
      for(let j=0;j<=ny;j++){
        const v=j/ny,lip=ease(v,.789,.971)
        const z=mix(1.221,lipZ,v**1.31)+.014*drop+.034*sin(pi*lip)
        let y=.623-.082*(1-ease(v,.018,.239))+.033*cos(x*pi)
        for(const [p,h] of near){
          const d=h-1.45*(z-p)**2-y
          y+=(d+Math.sqrt(d*d+.003))*.5
        }
        const edge=ease(v,.604,1)
        y=mix(y,lipY,edge)+.016*sin(6*pi*u)*(1-edge)+.033*sin(pi*lip)+.011*breathe*sin(v*pi)
        const hang=ease(Math.abs(x),.975,1.113)
        y=mix(y,.244+.052*sin(v*pi),hang)
        pos.setXYZ(j*(nx+1)+i,x-drop*.048*Math.sign(x),y,z)
      }
    }
    pos.needsUpdate=true
    geo.computeVertexNormals();geo.computeBoundingSphere()
  }
}
const daybed=g=>bed(g,true)

// Keep the seat of the shorts on the mattress. Prop the knees, then
// extend each shin at its own pace. No turning of the whole figure.
export function sit(kid,side,thigh,knee,toe,w=1){
  const {s,leg}=kid.obj.rig.limbs[side]
  const hinge=(pin,x,y=0)=>{
    const target=new T.Euler(x,y,0,'YXZ')
    pin.quaternion.slerp(new T.Quaternion().setFromEuler(target),w)
  }
  hinge(leg.base,thigh,.107*s)
  hinge(leg.joint,knee)
  hinge(leg.end,toe-knee-thigh)
}

// entry is the transfer from the chair. At night the first frame is
// already seated. The cover waits in a roll until the fingers reach it.
export function tuck(s,kid,red,{day=false,entry=1,catchHem,tug,legs,rest,cuddle,sleep,breath,look}){
  const bedstead=day?s.use('Nap on the rug',daybed):s.use('Ihyeon’s bed',bed)
  inFrame(bedstead,centre,floor,0)
  const {pillow,quilt}=bedstead.userData.parts
  const reach=catchHem*(1-tug)
  kid.x=mix(kid.x,centre,entry)
  kid.z=mix(kid.z,.106-.237*legs-.057*rest,entry)
  kid.y=mix(kid.y,floor+.099-.039*rest+.006*breath,entry)
  kid.yaw=mix(kid.yaw,.039+.122*look-.028*rest,entry)
  kid.lean=mix(kid.lean,.053+.254*reach-.94*rest+.013*breath,entry)
  kid.nod=mix(kid.nod,.11+.085*reach+.135*rest-.129*look+.048*cuddle,entry)
  kid.neckPitch=.288*rest
  kid.roll=entry*(-.047*reach+.036*rest+.064*sleep)
  kid.tilt=mix(kid.tilt,.021+.091*rest+.086*sleep-.046*look,entry)
  kid.look=mix(kid.look,.211+1.06*look-.872*reach,entry)
  kid.focus=mix(kid.focus,.371*look-.168*reach,entry)
  kid.shut=sleep
  kid.bedSocks=true
  kid.toGrip=entry
  kid.wrist=[.082,-.167]
  const lift=sin(pi*tug)
  arm(kid,-1,.427-.119*catchHem+.042*tug,.646+.084*catchHem+.18*tug+.077*lift,
    .122+.286*catchHem-.166*tug,entry,catchHem>.46?'hold':'rest')
  arm(kid,1,mix(.384,.397-.061*cuddle,entry),mix(.962,.916-.141*rest+.03*cuddle,entry),
    mix(.39,.449-.082*rest+.035*cuddle,entry),1,'hold')
  pillow.position.set(-.053,.909-.019*sleep,.15-.038*rest)
  pillow.rotation.x=-.169
  red.sleep=red.shut=sleep;red.light=sleep<.12
  s.after(()=>{
    const supports=[]
    const local=(object,p=V())=>bedstead.worldToLocal(object.localToWorld(p))
    for(const {i,leg,foot} of kid.obj.rig.limbs){
      const u=ease(legs,i*.214,.786+i*.214)
      sit(kid,i,mix(-1.626,-2.231+.578*u,entry),mix(1.502,1.469-1.255*u,entry),mix(-.04,-.811+.341*u,entry))
      supports.push(local(leg.joint,V(0,.117,0)),local(foot,V(0,.148,.222)))
    }
    const hand=bedstead.worldToLocal(wrist(kid,-1))
    const edge=V(-.364,.74,.736).lerp(hand,catchHem)
    quilt(edge,tug,breath,supports)
    red.slope=-.064+.09*rest
    putCar(red,wrist(kid,1).add(V(0,-.024,.002).lerp(V(-.232,-.14,-.069),entry)))
  })
  return bedstead
}

export function bedtime(s){
  const {t,at,until,beat,over}=s
  const kid=s.actor('a',centre,.106,.038)
  const red=drive(s,'b',centre,0,.267,0,-.12)
  const sleep=over(6,.026,.712)
  const settle=ease(t,until(1)-.112,until(2)-.215)
  const gaze=1-ease(t,at(1)+.361,at(1)+1.3)+.971*beat(3,-.079,.711,.691)+.491*beat(4,.07,.39,.955)
  tuck(s,kid,red,{
    catchHem:ease(t,at(1)+.63,at(1)+1.796),
    legs:ease(t,at(1)+1.72,until(1)+.826),
    tug:.718*ease(t,at(1)+1.788,until(1)+.568)+.282*ease(t,at(2)+.131,at(2)+1.76),
    rest:settle,cuddle:over(2,.036,.618),sleep,
    breath:sin(1.73*(t-at(6)))*(.42+.58*sleep),look:gaze
  })
  kid.nod+=.091*beat(3,.501,.599,.438)
  for(const [i,ch] of [...'fcde'].entries()){
    const park=ease(t,at(1)+.638*i-.264,at(1)+.638*i+1.447)
    const rest=ease(t,at(5)-.47+.689*i,at(5)+.036+.689*i)
    const z=mix(.264,-.052,park)
    const o=drive(s,ch,.64+.514*i,z,.267,-z,-1.54,floor+.751)
    o.park=true;o.sleep=o.shut=rest;o.light=rest<.55
    o.nod=.064*beat(i%2?3:4)
    o.spring=.009*sin(park*4*pi)*(1-park)
  }
}
