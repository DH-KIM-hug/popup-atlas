import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,align,finger} from './marionette.js?v=tales29'

const russet='#ef6922',bib='#fff0cb',black='#3e201e',blush='#ff8a8d'
function tail(root,fold){
  const brush=group(root),curve=group(brush)
  curve.rotation.x=-.367
  fold(curve,0,0,0,russet,[[0,.118,.112],[.269,.232,.247],[.512,.287,.307],[.712,.227,.281],[.913,.196,.189]])
  for(const d of sides){
    const tuft=patch(curve,.088*d,0,.052,soft([[.043,.717],[.287,.584],[.256,.816],[.138,.758],[.197,1.067],[.081,1.317],[-.104,1.172],[-.231,1.043],[-.262,.787],[-.121,.893],[-.162,.68]],1),bib,null,pi/2)
    tuft.rotation.x=.067
  }
  fold(curve,0,0,-.016,bib,[[.766,.23,.251],[1.039,.199,.201],[1.226,.104,.124],[1.31,.013,.07]])
  return brush
}
function foxMask(root,fold){
  const h=group(root)
  fold(h,0,0,-.011,russet,[[-.237,.184,.154],[-.156,.328,.296],[.06,.359,.312],[.228,.271,.235],[.328,.094,.153]])
  const ears=[]
  for(const d of sides){
    const ear=group(h,.192*d,.208,-.088)
    ears.push(ear)
    const shape=soft([[-.151,0],[-.147,.19],[d*.114,.558],[.161,.143],[.132,-.071]],1)
    patch(ear,0,0,0,shape,russet)
    patch(ear,.021*d,.042,.034,shape,black).scale.set(.695,.669,1)
    fold(ear,0,.012,0,russet,[[-.048,.149,.138],[.087,.119,.094],[.227,.086,.061]])
    const cheek=group(h,d*.226,-.044,.104)
    cheek.rotation.y=d*.696
    const tuft=group(cheek);tuft.scale.x=d
    patch(tuft,0,0,.021,[[-.217,.11],[.202,.183],[.123,.062],[.323,.043],[.208,-.019],[.36,-.113],[.116,-.147],[0,-.22],[-.149,-.183]],russet)
    patch(tuft,0,-.033,.062,soft([[-.217,.017],[.228,.029],[.141,-.052],[.283,-.098],[.141,-.156],[.197,-.191],[-.087,-.192],[-.234,-.074]],1),bib)
  }
  const upper=group(h,0,-.061,.081)
  upper.rotation.x=pi/2+.121
  fold(upper,0,0,0,bib,[[0,.301,.149],[.171,.241,.111],[.441,.107,.067],[.564,.058,.043]])
  fold(upper,0,0,-.079,russet,[[.031,.316,.16],[.197,.241,.099],[.434,.101,.047],[.561,.042,.014]])
  const nose=group(h,0,-.072,.656)
  fold(nose,0,0,0,black,[[-.071,.058,.055],[.014,.09,.087],[.081,.054,.051]])
  disk(nose,0,.034,.076,.02,.013,'#976b58')
  const jaw=group(h,0,-.149,.18)
  const chin=group(jaw)
  chin.rotation.x=pi/2+.111
  fold(chin,0,0,0,bib,[[.016,.173,.088],[.314,.109,.059],[.422,.074,.041]])
  fold(chin,0,0,-.033,black,[[.094,.164,.052],[.347,.107,.039],[.424,.071,.023]])
  fold(chin,0,0,-.091,'#ef8675',[[.109,.067,.017],[.221,.091,.018],[.297,.057,.012]])
  const tongue=group(jaw,0,0,.327)
  fold(tongue,0,0,0,'#f87581',[[0,.061,.029],[.19,.092,.044],[.296,.083,.041],[.346,.054,.027],[.365,.021,.019]])
  const blink=eyes(h,{x:.256,y:.054,z:.242,w:.039,height:.054,yaw:.839,cheek:.075,iris:black})
  return {h,nose,jaw,tongue,ears,blink}
}
export function fableFox(H,spec){
  const {name,size}=spec
  const root=group(H.scene)
  root.name=name
  const fold=folds(H)
  const body=group(root)
  fold(body,0,0,0,russet,[[-.142,.167,.173],[.041,.274,.283],[.459,.253,.266],[.738,.287,.294],[.883,.179,.148]])
  const brush=tail(root,fold)
  const ruff=group(root)
  fold(ruff,0,0,0,bib,[[-.289,.139,.127],[0,.291,.206],[.326,.224,.194]])
  for(const d of sides){
    const q=group(ruff,0,0,.144)
    q.scale.x=d
    patch(q,0,0,0,[[.01,.196],[.259,.191],[.307,.016],[.257,.053],[.303,-.161],[.181,-.117],[.204,-.241],[.124,-.193],[-.024,-.339]],bib)
  }
  const {h,nose,jaw,tongue,ears,blink}=foxMask(root,fold)
  h.scale.setScalar(1.133)
  const links=[],limbs=[]
  for(const fore of [false,true])for(const [i,d] of sides.entries()){
    const paw=group(root)
    fold(paw,0,0,.039,black,[[-.063,.096,.141],[.016,.093,.154],[.094,.071,.093]])
    const limb=hinge(fold,root,russet,black,fore?.109:.177,.087,.068,fore?-1:1,fore?.369:.321)
    if(!fore){
      limbs.push({foot:paw,armError:0,legError:0})
    }else limbs[i].hand=paw
    links.push({fore,d,i,paw,limb})
  }
  function pose(t,o){
    const {yaw,walk,tilt,lean,prone=0,stretch=0,stand=0,haunch=0,sad,fly,level,lick=0,touch=0}=o
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,yaw,o.roll,'ZXY')
    const g=gait(o,.557,.569)
    const dir=walk.dir-yaw
    const pitch=1.467-stand*1.426-.634*haunch+.423*lean+.107*prone+.623*stretch
    const hip=V(0,g.hip+.117-.394*haunch-o.down-.381*prone+.074*stretch,-.417*(1-stand))
    const shoulders=hip.clone().add(V(.031*g.q,.763*cos(pitch)+.022*sin(t*3.43),.763*sin(pitch)))
    body.position.copy(hip)
    body.rotation.set(pitch,0,-.037*g.q)
    brush.position.copy(hip).add(V(0,.02,-.189))
    brush.rotation.set(-.361-1.189*prone+.314*stretch-.812*(o.pinned||0)-.678*sad+.157*sin(t*2.637)+.128*g.q+.079*stand,.09*sin(t*3.157),.319*sin(t*(o.wag?9.19:2.636))*(.671+(o.wag||0)))
    const neck=V(0,.427+.032*g.q+.074*stand-.168*lean,.234-.131*stand)
    neck.y-=.275*prone+.163*stretch
    neck.z+=.229*prone+.227*stretch
    h.position.copy(shoulders).add(neck)
    const headTurn=-.348*sin(yaw)+.085*o.look+o.focus
    h.rotation.set(mix(-.057+.158*sad+.161*lean+o.nod,o.sniff??.472,touch),headTurn*(1-touch),tilt+.039*g.q,'YXZ')
    if(o.pinned&&o.feed){
      // The caught nose is the pivot of the jump. Move the whole paper
      // figure against the rim, keeping the snout and neck at full length.
      const delta=o.feed.clone().sub(nose.getWorldPosition(V()))
      root.position.addScaledVector(delta,o.pinned)
    }else align(o,h,nose.position.clone().multiplyScalar(h.scale.x),o.feed,touch)
    ruff.position.lerpVectors(shoulders,h.position,.299)
    ruff.rotation.set(.241-.816*lean,0,-.097*g.q)
    ruff.scale.y=Math.max(.769,shoulders.distanceTo(h.position)*1.669)
    const legSwing=o.scramble||0
    for(const {fore,d,i,paw,limb} of links){
      const p=(fore?shoulders:hip).clone()
      p.x+=(fore?.187:.158)*d
      const step=g.feet[fore?1-i:i]
      // Shoulder sway must not drag the planted paw sideways.
      const q=V((fore?.187:.158)*d+step.z*sin(dir),.071+step.y,p.z+step.z*cos(dir)+(fore?-.053:.29)*haunch)
      if(fore){
        q.lerp(V(d*.238,p.y-.532,.318),stand)
        finger(o,root,i,q)
      }
      q.z+=fore?.421*prone+.651*stretch:.123*prone-.168*stretch
      if(fly>0)q.lerp(p.clone().add(V(.073*d,-.216+.196*d*sin(10*t),fore?.497:-.447)),fly)
      if(legSwing)q.lerp(p.clone().add(V(.133*d,-.435+.141*cos(14*t+i),fore?.103+.106*d*sin(10*t):.207*d*sin(15*t))),legSwing)
      limb.pose(p,q);paw.position.copy(q)
      paw.rotation.set(-step.pitch*pi/180-.182*fly,.044*d,0)
    }
    for(const [i,ear] of ears.entries())ear.rotation.set(-.376-.698*sad+.089*cos(t*4+i),.145*sides[i],-sides[i]*(.217+sad*.361))
    jaw.rotation.x=.008+.198*o.surprise+.317*(o.open?Math.max(.61,level):0)+.221*lick+.169*(o.joy||0)
    tongue.visible=lick>.01
    tongue.rotation.x=1.943+.247*lick
    tongue.scale.y=.134+.697*lick
    blink(t,o)
  }
  return {root,head:h,nose,body,brush,jaw,tongue,pose,quad:true,rig:{limbs},muzzle:.489,height:1.982*size}
}
