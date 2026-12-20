// One spine between the hind and fore girdles. It can fold up to sit,
// rise onto two feet to knock, or lie on the grass with all four paws out.
import {paperKit} from '../../cast/paper.js'
import {gaitAt} from '../../cast/rig.js'
import {V,sin,cos,pi,group,sides,patch,disk,soft,trim,ivory,mix,shade} from './paper.js?v=tales29'
const slate='#8c898a', soot='#343340', cream='#ffedc8',pink='#f29291',white='#fff6dd'
const down=V(0,-1,0),up=V(0,1,0)
export function wolf(H,{name,size,id},costume){
  const root=group(H.scene),spine=group(root),h=group(root),kit=paperKit(H,{T:.019,ppu:170})
  const grey=id==='wolf_goats'?'#aaa3a1':slate
  root.scale.setScalar(size);root.name=name
  function shell(p,n,c,rings){
    return kit.tube(n,rings.map(([y,x,d])=>[y,x,d,.87*Math.min(x,d)]),{parent:p,tint:c,capTop:true,capBottom:true})
  }
  // The strips are aligned to +Y between hip and shoulder, parallel to
  // the grass for a trot. The pale ventral seam lies along their +Z face.
  shell(spine,'back',grey,[[-.201,.137,.145],[-.019,.255,.238],[.42,.228,.216],[.754,.267,.265],[.91,.162,.169]])
  const bib=shell(spine,'bib',cream,[[-.071,.125,.084],[.3,.173,.141],[.631,.183,.124],[.893,.113,.095]])
  bib.position.z=.128
  const belly=group(spine,0,.345,.211)
  shell(belly,'rounded waist',cream,[[-.452,.134,.123],[-.345,.343,.276],[-.104,.421,.368],[.117,.424,.367],[.334,.339,.284],[.457,.193,.152]])
  const tail=group(root),tuft=group(tail)
  const plume=soft([[0,0],[-.293,-.189],[-.581,-.177],[-.799,-.097],[-.653,-.071],[-1.031,.207],[-.807,.174],[-1.045,.541],[-.725,.475],[-.819,.638],[-.438,.466],[-.219,.141],[.025,.114]],1)
  for(const side of sides){
    patch(tuft,.048*side,0,0,plume,grey,(o,a,r,l)=>{
      a(soot,[[-1.27,-.211],[-.629,-.207],[-.559,.058],[-.687,.035],[-.542,.261],[-.705,.223],[-.565,.522],[-.736,.444],[-.691,.671],[-1.267,.774]])
    },-pi/2)
  }
  const print=costume?.({root,h,spine,shell,tail,bib})
  const face=print?.face||ordinaryFace()
  function ordinaryFace(){
    const ruff=group(h,0,-.212,-.107)
    patch(ruff,0,0,.19,soft([[-.243,.179],[-.254,-.128],[-.18,-.061],[-.154,-.224],[-.104,-.162],[.019,-.344],[.101,-.176],[.176,-.236],[.148,-.064],[.261,-.118],[.19,.098]],1),cream)
    for(const side of sides){
      patch(ruff,side*.142,0,0,soft([[-.179,.245],[-.416,-.083],[-.308,-.069],[-.535,-.321],[-.36,-.286],[-.521,-.543],[-.173,-.417],[-.178,-.575],[.107,-.197],[.193,.085]],1),grey,null,-pi/2)
    }
    shell(h,'mask',grey,[[-.233,.197,.146],[-.164,.288,.257],[.089,.313,.248],[.242,.211,.192],[.292,.114,.126]])
    const ears=[],eyes=[]
    for(const s of sides){
      const ear=group(h,.174*s,.163,-.092);ears.push(ear)
      const points=soft([[-.113,0],[-.103,.152],[.094*s,.566],[.125,.17],[.139,-.066]],1)
      patch(ear,0,0,0,points,grey)
      patch(ear,0,.017,.031,points,pink).scale.set(.57,.781,1)
      const cheek=group(h,.182*s,-.071,.084)
      const side=soft([[-.167,.119],[-.389,-.019],[-.245,-.023],[-.397,-.17],[-.216,-.14],[-.285,-.26],[.112,-.18],[.295,-.072],[.106,.054]],1)
      patch(cheek,0,0,0,side,cream,(o)=>o(pink,.022,-.069,.065,.053),-pi/2)
      cheek.rotation.y=s*.695
      const socket=group(h,s*.123,.062,.236)
      socket.rotation.y=s*.42
      disk(socket,0,0,0,.106,.122,white)
      const pupil=disk(socket,0,-.002,.024,.054,.072,soot,o=>o('#fff',-.012,.024,.014))
      const brow=disk(h,s*.136,.202,.218,.091,.021,soot)
      const lid=disk(h,s*.134,.052,.244,.095,.016,soot)
      eyes.push({socket,pupil,brow,lid,s})
    }
    const jaw=group(h,0,-.121,.144)
    function tube(p,y,z,length,thick,col){
      const strip=shell(p,'snout',col,[[0,.165,thick],[length*.331,.151,thick*.79],[length*.85,.102,thick*.66],[length,.082,thick*.76]])
      strip.position.set(0,y,z);strip.rotation.x=pi/2-.101
    }
    tube(jaw,-.018,0,.411,.062,cream)
    tube(jaw,.007,0,.416,.046,soot)
    tube(h,-.077,.134,.469,.089,cream)
    shell(h,'nose',soot,[[-.112,.041,.043],[-.067,.102,.093],[.019,.119,.109],[.093,.074,.052]]).position.set(0,0,.621)
    const tongue=group(jaw,0,0,.381)
    patch(tongue,0,0,0,soft([[-.064,0],[-.043,-.158],[.016,-.184],[.061,-.151],[.042,.018]],2),pink,(o,a,r,l)=>l('#c04357',.01,[0,.011],[0,-.08]))
    return (t,o,g)=>{
      const {sleep,sad,angry,surprise,phase}=o
      const lie=o.lie??sleep
      const close=Math.max(o.shut,sleep)
      const blink=close>.52||sin(t*1.811+phase)>.996
      eyes.forEach(({socket,pupil,brow,lid,s},i)=>{
        socket.visible=!blink;lid.visible=blink
        socket.scale.y=1-.65*close+.188*surprise-.224*angry
        pupil.position.x=.034*o.look-.013*s
        brow.rotation.z=s*(.37*angry-.572*sad)
        brow.position.y=.204+.059*surprise-.022*angry
        ears[i].rotation.set(-.238-.553*sad-.751*(o.wet||0)-.275*g.env+.12*sin(t*2.4+i),0,-s*(.187+.27*sad))
      })
      jaw.rotation.x=.028+.297*(o.open?Math.max(.651,o.level):0)+.217*surprise+.17*sad+.321*(o.pant||0)
      tongue.visible=(o.pant||0)>.1
      tongue.rotation.x=-.51-.129*sin(t*9)
    }
  }
  const legs=[],limbs=[]
  for(const front of [false,true])for(const s of sides){
    const thigh=group(root),shin=group(root),paw=group(root)
    for(const [p,w] of [[thigh,front?.074:.105],[shin,.066]]){
      const shape=shell(p,'fold',grey,[[-1,w*.685,.063],[-.71,w*.863,.073],[-.199,w,.091],[.092,w*.791,.061]])
      disk(p,0,-.047,0,w,.201,grey).rotation.y=pi/2
    }
    function pawPrint(c){
      const g=group(paw)
      shell(g,'paw',c,[[-.072,.108,.135],[-.022,.116,.146],[.064,.077,.094]]).position.z=.048
      disk(g,0,-.021,.168,.096,.056,c,(o,a,r,l)=>{
        for(const sign of sides)l(shade(c,.41),.012,[sign*.029,-.04],[sign*.023,-.009])
      })
      return g
    }
    const foot=pawPrint(costume?front?'#807472':'#595050':id==='wolf_goats'?slate:soot),flour=front?pawPrint(white):null
    legs.push({s,front,thigh,shin,paw,foot,flour})
    if(front)limbs.push({hand:paw,foot:legs[s<0?0:1].paw})
  }
  function bone(m,a,b){
    const v=V().subVectors(b,a)
    m.position.copy(a);m.scale.y=v.length()
    m.quaternion.setFromUnitVectors(down,v.normalize())
  }
  function pose(t,o){
    const {walk,yaw,sleep,phase,sad,puff,angry,surprise}=o
    const upright=o.stand??(id==='wolf_goats'?1:0),sit=o.haunch||0,lie=o.lie??sleep
    const scale=size*Math.max(.06,o.scale??1)
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const g=gaitAt(walk.d/scale,walk.total/scale||.4,{L:.601,step:upright>.5?.51:.603,lift:.25})
    const dir=walk.dir-yaw,breathe=.016*sin(t*3+phase)+.037*puff
    const hip=V(0,mix(g.hip+.057-.37*sit-o.down,.249,lie),-.382*(1-upright))
    const pitch=mix(1.448-.793*sit-1.387*upright+.267*o.lean+.032*g.q,1.498,lie)
    const shoulder=hip.clone().add(V(.027*g.q,.796*cos(pitch)+breathe,.796*sin(pitch)))
    spine.position.copy(hip);spine.quaternion.setFromUnitVectors(up,shoulder.clone().sub(hip).normalize())
    spine.scale.set(1+.31*puff,1,1+.39*puff)
    const plump=o.belly||0
    belly.visible=plump>.016
    belly.scale.setScalar(.06+plump*(.964+breathe))
    // On the ground the belly rolls towards the audience and both rear feet
    // fold forward. The ears stay planted alongside the folded collar.
    spine.rotateY(lie*(-Math.sign(yaw)||1)*1.84)
    h.position.copy(shoulder).add(V(0,mix(.358+.098*upright+.047*g.q-.147*o.lean,.099,lie),mix(.214-.162*upright,.397,lie)))
    h.rotation.set(-.064+o.nod+.181*o.lean-.18*lie,-.465*sin(yaw)+.126*o.look,.08*g.q+.469*lie+o.tilt,'YXZ')
    face(t,o,g)
    tail.position.copy(hip).add(V(0,.062,-.137))
    tail.rotation.set(.116+.17*sin(t*3.63)+.139*g.q-.435*sad-.435*lie,.215*o.look,0)
    for(const {front,s,thigh,shin,paw,foot,flour} of legs){
      const start=(front?shoulder:hip).clone()
      start.x+=s*(front?(costume?.242:.203):.184)
      const step=g.feet[(front?1:-1)*s>0?1:0]
      const extended=.329*lie+(front?0:.282*sit)
      const stance=s*(front?(costume?.242:.203):.184)
      const pad=front?hip.z+.796*sin(pitch-.032*g.q*(1-lie)):hip.z
      let end=V(stance+step.z*sin(dir),.073+step.y,pad+step.z*cos(dir)+extended)
      if(front){
        const i=s<0?0:1,hand=o.hands?.[i],w=o.weights?.[i]||0
        const idle=V((costume?.427:.354)*s,start.y-.545-.167*g.env,(costume?.143:.22)-.201*g.q*s)
        end.lerp(idle,upright*(1-lie))
        end.lerp(V(s*.273,.359+.123*s,.218+s*.193),lie)
        if(hand)end.lerp(V(...hand),w)
        if(o.worldHands?.[i])end.lerp(root.worldToLocal(V(...o.worldHands[i])),w)
        foot.visible=!o.white||!o.white.includes(s);flour.visible=!foot.visible
      }
      const launch=o.fly||0
      if(launch)end.lerp(start.clone().add(V(.221*s,.15+sin(t*7+s)*.2,front?.42:-.457)),launch)
      const bend=front?-1:1
      const limb=limbs[s<0?0:1]
      limb[front?'armError':'legError']=Math.max(0,end.distanceTo(start)-.764)
      const middle=start.clone().lerp(end,.53)
      const f=V().subVectors(end,start)
      const extension=Math.max(.004,.372**2-.25*f.lengthSq())
      const perp=V(0,f.z,-f.y).normalize()
      middle.addScaledVector(perp,Math.sqrt(extension)*bend)
      bone(thigh,start,middle);bone(shin,middle,end)
      paw.position.copy(end);paw.rotation.set(-.009*step.pitch-.241*launch,.036*s,0)
      thigh.visible=shin.visible=paw.visible=!o.hideFeet
    }
  }
  return {root,head:h,quad:true,pose,height:2.35*size,rig:{limbs},muzzle:print?.muzzle??.578}
}
