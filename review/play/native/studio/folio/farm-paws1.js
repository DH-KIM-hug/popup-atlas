import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales29'
import {folds} from './tide.js?v=tales29'
import {gaitAt} from '../../cast/rig.js'
import {tube,bentStrip,hinge,eyes,gait,align,finger} from './marionette.js?v=tales29'

const pink='#f6a59f',snout='#e0786b',sable='#433339',sugar='#fff8ec',black='#413e47',leather='#804b2a'
function curlTail(root,fold,pig){
  const g=group(root)
  const hose=bentStrip(fold,g,pig?pink:sugar,15,u=>pig?.024:.037)
  const b=group(g)
  if(pig){
    hose(V(),V(.047,.182,-.047),V(.104,.237,-.168),V(.031,.159,-.264))
    for(let j=0;j<11;j++){
      const a=j*.531
      b.rotation.y=pi/2
      trim(b,-.261+.081*sin(a),.091+.075*cos(a),0,.038,.056,pink,-a-pi/2)
    }
  }else{
    for(let j=-1;j<=1;j++)patch(b,.031*j,0,0,leaf(.124,.248),black,null,1.574).rotateZ(pi-.421*j)
  }
  return (t,o)=>{
    g.rotation.x=.196*sin(t*3.269)+.469*o.fly
    if(!pig){
      const q=V(.189*sin(t*4.296),-.593+o.fly*.566,-.361-.272*o.fly)
      hose(V(),V(0,.078,-.31),V(q.x,-.231,-.337),q)
      b.position.copy(q)
    }
  }
}
function spots(body,d){
  const g=group(body,d*.411,0,0)
  g.rotation.y=d*pi/2
  g.scale.x=-d
  patch(g,-.213,0,.012,soft([[-.316,.231],[-.114,.353],[.049,.293],[.307,.366],[.287,.218],[.166,.146],[.19,-.157],[.027,-.286],[-.027,-.238],[-.016,-.016],[-.189,-.134],[-.378,.066]],2),black)
  disk(g,.286,-.196,.01,.163,.116,black).rotation.z=.436
  disk(g,.433,.123,.012,.092,.173,black).rotation.z=-.837
}
function collar(root,fold){
  const g=group(root)
  fold(g,0,0,0,leather,[[-.061,.309,.234],[.061,.303,.249]])
  const bell=group(g,0,-.116,.154)
  fold(bell,0,0,0,gold,[[-.186,.158],[-.151,.154],[.066,.068]])
  disk(bell,0,-.19,.018,.049,.056,inks.ochre)
  return {g,bell}
}
export function livestock(H,spec){
  const pig=spec.kind==='pig'
  const c=pig?pink:sugar
  const root=group(H.scene),body=group(root),h=group(root),fold=folds(H)
  root.name=spec.name
  const rump=pig?.429:.668,leg=pig?.379:.686
  fold(body,0,0,0,c,[[-.396,.216,.449],[-.311,.337,.643],[-.163,.423,.797],[.116,.423,.839],[.293,.381,.728],[.421,.221,.568]])
  if(pig)body.scale.z=.792
  else{
    fold(body,0,-.28,-.336,pink,[[-.218,.119],[-.124,.249],[.057,.256]])
    for(const d of sides){
      fold(body,.129*d,-.469,-.343,snout,[[-.117,.057],[-.017,.062]])
      spots(body,d)
    }
  }
  const tail=curlTail(group(body,0,.174,-.78),fold,pig)
  const neck=tube(fold,root,c,.319,.199)
  const collarPin=pig?null:collar(root,fold)
  fold(h,0,0,0,c,[[-.361,.154,.142],[-.318,.301,.252],[-.177,.388,.299],[.088,.424,.303],[.295,.313,.227],[.372,.157,.12]])
  if(!pig)for(let j=-1;j<=1;j++)disk(h,.103*j,.311-.023*j*j,.222,.101,.104,sugar)
  const blink=eyes(h,{x:.194,y:.077,z:.277,w:.044,cheek:.078,height:.059,yaw:.447})
  const muzzle=group(h,0,pig?-.082:-.229,.267)
  const r=pig?.166:.262
  if(pig)fold(muzzle,0,-.099,-.057,c,[[-.133,.092,.057],[-.029,.176,.099],[.051,.167,.124]])
  fold(muzzle,0,0,0,pig?snout:'#ffa287',[[-r*.64,r*.53,.087],[0,r,.166],[r*.517,r*.753,.118],[r*.617,r*.617,.087]])
  const smile=patch(muzzle,0,pig?-.129:-.086,pig?.042:.129,soft([[-.069,.031],[0,-.011],[.087,.028],[.043,-.048],[-.033,-.044]],1),'#a53226')
  const open=disk(muzzle,0,pig?-.139:-.079,pig?.051:.135,.078,.064,'#983222',o=>o(rose,0,-.037,.046,.024))
  const tongue=disk(muzzle,0,pig?-.178:-.098,pig?.075:.154,.053,.074,'#f56879')
  const ears=[],legs=[]
  for(const d of sides){
    disk(muzzle,d*r*.396,.014,pig?.133:.142,.026,.034,pig?'#8f423a':'#bf5f48').rotation.y=d*.241
    const ear=group(h,d*.308,.182,0)
    ear.scale.x=d
    if(pig)patch(ear,0,0,.153,soft([[-.147,.087],[.013,.23],[.207,.128],[.184,-.192],[.086,-.179]],1),'#dc726b')
    else{
      patch(ear,0,0,0,soft([[-.113,.052],[.192,.176],[.326,.037],[.163,-.103],[.012,-.071]],2),c)
      disk(ear,.124,.018,.024,.147,.071,pink)
      const horn=bentStrip(fold,h,'#f7c666',10,u=>.089-.08*u*u)
      horn(V(.208*d,.291,-.033),V(.319*d,.379,-.026),V(.302*d,.506,.026),V(.214*d,.579,.058))
    }
    ears.push(ear)
    for(const fore of [false,true]){
      const chain=hinge(fold,root,c,c,pig?.112:.141,.086,.062,fore?1:-1,leg*.532)
      const hoof=group(root)
      fold(hoof,0,0,.018,pig?leather:sable,[[-.064,.082,.129],[.022,.104,.124],[.098,.077,.081]])
      legs.push({chain,hoof,d,fore})
    }
  }
  function pose(t,o){
    const {walk,yaw,tilt,nod,lean,level,fly,down,seat=0,graze=0,pant=0}=o
    const g=gait(o,leg,pig?.304:.527,.285)
    root.position.set(o.x,o.y,o.z);root.rotation.set(0,yaw,o.roll,'ZXY')
    const angle=walk.dir-yaw
    const y=g.hip+.237-.202*seat-down
    body.position.set(0,y,0)
    body.rotation.set(.042*g.q-.294*fly-.411*seat+.069*graze,0,.031*g.q)
    for(const {chain,hoof,d,fore} of legs){
      const p=V(d*.216,y-.132+(fore?1:-1)*.177*seat,fore?.711*rump:-.766*rump)
      const step=g.feet[fore===(d===1)?0:1]
      const q=V(p.x+step.z*sin(angle),.067+step.y,p.z+step.z*cos(angle)+(fore?-.066:.249)*seat)
      q.z+=fly*(fore?.279:-.266)
      q.y+=fly*(fore?.205:.137)
      if(o.paws&&fore)q.lerp(root.worldToLocal(o.paws.clone().add(V(0,.062,d*.168))),o.climb)
      chain.pose(p,q)
      hoof.position.copy(q)
      hoof.rotation.set(-step.pitch*pi/180+.371*fly,.034*d,0)
    }
    tail(t,o)
    h.position.set(0,y+(pig?.131:.537)+.036*g.q-.142*lean+.187*seat+.226*fly-.939*graze,rump+.182+.153*graze)
    h.rotation.set(.021+nod+.17*lean+.179*pant+.819*graze+.064*level,-.608*sin(yaw)+.045*o.look+o.focus,tilt+.054*g.q,'YXZ')
    const p=V(0,y+.166,rump*.747)
    neck.place(p,h.position)
    if(collarPin){
      const {g:band,bell}=collarPin
      band.position.lerpVectors(p,h.position,.409)
      band.rotation.x=.304+1.781*graze
      bell.rotation.x=-band.rotation.x+.137*sin(7.73*t)
    }
    for(const [i,m] of ears.entries())m.rotation.z=sides[i]*(.092*sin(6*t+i)+.192*fly)
    smile.visible=!(o.open||o.bite>.221||pant>.327)
    open.visible=!smile.visible
    open.scale.y=.424+.713*Math.max(level,o.bite||0,pant)
    tongue.visible=pant>.481
    tongue.scale.y=pant*(1+.381*sin(t*12.058))
    blink(t,o)
  }
  return {root,head:h,pose,body,legs,muzzle:.421,quad:true,height:(pig?1.269:2.137)*spec.size}
}
