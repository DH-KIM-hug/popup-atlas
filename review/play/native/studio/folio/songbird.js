import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales21'
import {folds} from './tide.js?v=tales21'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,align,finger} from './marionette.js?v=tales21'

// The first fold opens from the breast. The outer vanes hinge a moment
// later and trail on the upstroke. Feet tuck beneath the belly in flight.
const charcoal='#232333',buttermilk='#fff3dc',indigo='#203565',beak='#dc8d2f'
const kinds={
  redbreast:['#804626','#663619',beak,'#b7291c'],
  canary:['#e6a037','#d38d24','#f48126','#fff3cb'],
  swallow:[indigo,'#6585a9',charcoal,buttermilk],
  bluebird:['#526e9a','#96acc4',beak,buttermilk],
  robin:['#e4652d','#b2391a','#f5af36','#ffecc5'],
  sparrow:['#984826','#c17c37',beak,'#ffeaca'],
  owl:['#764327','#b08052',beak,'#f8d69b'],
  magpie:[charcoal,'#354979','#504546',buttermilk],
  fledgling:['#454357','#737482','#ffba53','#e8dfcc']
}
function wing(parent,d,color,stripe,chest,magpie){
  const g=group(parent,.277*d,.104,.101)
  const rest=group(g)
  const elbow=group(rest,.026,-.193,-.427)
  const wrap=magpie?group(g):null
  if(wrap){
    patch(wrap,0,0,0,soft([[0,0],[.197,.143],[.534,.083],[.726,-.317],[.597,-.694],[.461,-.716],[.358,-.322],[.032,-.143]],1).map(([x,y])=>[d*x,y]),color)
    for(let i=0;i<5;i++)disk(wrap,d*(.14+.091*i),-.146-.032*i,.026,.076,.158,i<3?chest:stripe).rotation.z=-.682*d
  }
  const fan=[]
  function plume(h,x,y,z,l,w,c,a){
    const m=disk(h,x,y,z,w,l,c)
    m.rotation.set(a,d*pi/2,0,'YXZ')
    return m
  }
  for(let j=0;j<6;j++)fan.push(plume(elbow,.007*j*d,.107-.048*j,-.069-.018*j,.351-.023*j,.076,color,.83+.111*j))
  for(let j=0;j<5;j++)plume(rest,.092*d,.063-.079*j,-.266-.007*j,.269,.082,stripe,.881+.106*j)
  if(magpie)for(let j=0;j<5;j++)plume(rest,.119*d,.046-.052*j,-.139,.213,.061,chest,.792+.141*j)
  else plume(rest,.132*d,.028,-.111,.198,.157,color,1.141)
  return (t,f,phase,relax=0,shelter=0)=>{
    const lift=.49+.519*sin(phase)
    const bend=.523+.44*sin(phase-1.163)
    g.rotation.set(-.381*f+.066*relax,-d*f*(.674+.381*lift),d*(.098+f*(1.741*lift-.446)),'YZX')
    if(wrap){
      wrap.visible=shelter>.01
      wrap.position.z=.156
      wrap.scale.setScalar(shelter)
      wrap.rotation.set(.257,1.473*d,-.094*d)
    }
    if(shelter){
      g.rotation.x+=.069*shelter
      g.rotation.y-=d*2.693*shelter
      g.rotation.z-=d*.241*shelter
    }
    rest.rotation.y=d*.062*cos(3.256*t+d)
    elbow.rotation.set((.471-.711*bend)*f,-.474*d*f,d*f*(.419+.824*bend))
    for(const [i,m] of fan.entries())m.rotation.x=.83+.111*i-.139*f*(2-i)*lift
  }
}
function satchel(body,h,fold){
  const blue='#28519a'
  const cap=group(h,.016,.321,.022)
  cap.rotation.z=-.176
  fold(cap,0,0,0,blue,[[.003,.345,.321],[.134,.39,.335],[.233,.241,.226],[.248,.158,.141]])
  fold(cap,0,.023,0,'#14315a',[[-.051,.341,.315],[.038,.353,.32]])
  disk(cap,.015,0,.286,.348,.202,blue).rotation.x=-1.347
  disk(cap,.023,.119,.357,.066,.066,gold)
  trim(body,0,.111,.382,.086,.691,wood,-.876)
  const bag=group(body,-.38,-.122,.471)
  bag.rotation.z=.223
  trim(bag,0,0,0,.428,.391,'#914d2c')
  trim(bag,.071,.134,.019,.302,.19,ivory,-.146)
  patch(bag,0,0,.051,[[-.23,.08],[.23,.08],[0,-.068]],'#ad6e37')
  disk(bag,0,-.065,.069,.035,.037,gold)
}
export function songbird(H,spec){
  const {name,kind:k,id}=spec
  const species=id==='sleeping_beauty'?'canary':k==='chick'||has(name,'chick nestling')?'fledgling':k==='bird'?id==='rapunzel'?'robin':id==='hansel'?'bluebird':'sparrow':k
  const swallow=species==='swallow',owl=species==='owl',magpie=species==='magpie',baby=species==='fledgling',sparrow=species==='sparrow'
  const [c,edge,bill,chest]=kinds[species]
  const fold=folds(H,id==='magpie'?.638:.868),root=group(H.scene),body=group(root),h=group(root)
  root.name=name
  fold(body,0,0,0,c,[[-.293,.206,.271],[-.142,.319,.461],[.036,.35,.483],[.221,.302,.426],[.281,.169,.248]])
  fold(body,0,-.067,.073,chest,[[-.267,.132,.192],[-.176,.281,.387],[.043,.344,.447],[.119,.258,.392]])
  const shade=k==='redbreast'?'#ba351c':swallow?'#e95723':sparrow?'#583222':magpie?c:chest
  fold(body,0,.126,.314,shade,[[-.109,.164,.181],[.056,.242,.214],[.229,.164,.159]])
  const fan=group(body,0,.032,-.377)
  const black=magpie||swallow
  const toeColor=black?ink:beak
  const wings=[],legs=[]
  for(const d of sides){
    const side=group(fan,.085*d,0,0)
    side.rotation.y=-d*(swallow?.293:.163)
    const l=swallow?.53:magpie?.411:baby?.123:.319
    if(swallow)patch(side,0,0,-.023,[[.089,.016],[.006,1.121],[-.132,.004]],c).rotation.x=-1.34
    else{
      disk(side,0,.12,-l*.907,.111,l,c).rotation.x=-1.264
      disk(side,d*.037,.073,-l*.756,.084,.895*l,magpie?edge:c).rotation.x=-1.147
    }
    wings.push(wing(body,d,c,edge,chest,magpie))
    const foot=group(root)
    const thigh=tube(fold,root,toeColor,.034,.026)
    for(let j=-1;j<2;j++){
      const toe=group(foot,0,.027,0)
      toe.rotation.y=.56*j
      fold(toe,0,0,0,toeColor,[[0,.026],[.135,.021],[.186,.009]]).rotation.x=1.643
    }
    const wrap=group(thigh.m,0,.53,0)
    fold(wrap,0,0,0,ivory,[[-.29,.054],[.268,.049]])
    for(const side of sides)disk(wrap,.041*side,0,.053,.065,.113,red).rotation.z=.12*side
    legs.push({foot,thigh,wrap,d})
  }
  const w=owl?.431:baby?.409:.322
  fold(h,0,0,.024,c,[[-w*.837,w*.587,w*.703],[-.085,w*.98,w*.954],[.101,w,w*.953],[w*.871,w*.641,w*.609],[w*1.121,w*.217,w*.196]])
  const eyeY=owl?.048:.043
  for(const d of sides){
    const cheek=group(h,.215*d,-.033,.178)
    cheek.rotation.y=d*.732
    if(owl||sparrow||!black&&!baby){
      disk(cheek,0,.026,owl?.082:.052,owl?.199:.181,owl?.222:.162,chest)
      if(sparrow)disk(cheek,d*.122,.014,.069,.054,.068,'#582e1c')
    }
    if(magpie)disk(cheek,.006*d,.099,.087,.095,.091,chest)
    if(owl&&(id==='rabbit'||id==='snow_white')){
      cheek.position.set(.196*d,-.023,.36)
      cheek.rotation.y=.425*d
    }
    if(owl)disk(h,.275*d,.235,.119,.065,.227,c).rotation.z=-.744*d
  }
  if(owl&&id==='rabbit')satchel(body,h,fold)
  if(baby&&id==='magpie')for(const d of sides){
    const cheek=group(h,.236*d,.034,.347)
    cheek.rotation.y=.492*d
    disk(cheek,0,0,0,.082,.089,ivory)
    for(let j=0;j<3;j++)patch(body,d*(.042+.079*j),.041,.479-.039*j,leaf(.108,.16-.017*j),'#f7ebd6').rotation.z=Math.PI-.427*d
  }
  if(magpie&&name==='mom'){
    for(const d of sides)disk(h,.044+.066*d,.321,.169,.081,.062,'#ff8e95').rotation.z=-.328*d
    disk(h,.044,.321,.185,.041,.043,'#e57788')
  }
  if(baby||!black&&!owl)for(let i=0;i<3;i++)patch(h,i*.047,.266,.009,leaf(.089,.215),c).rotation.z=.451+i*.17
  const softEye=baby&&id==='magpie'
  const blink=eyes(h,{x:softEye?.232:owl?.166:baby?.296:magpie?.278:.253,y:softEye?.033:eyeY,z:softEye?.371:owl?(id==='rabbit'||id==='snow_white'?.483:.448):baby?.357:magpie?.261:.255,w:baby?.061:.049,height:.055,yaw:softEye?.492:owl?.423:.797,cheek:.067,iris:'#331c20'})
  const jaw=group(h,0,-.047,.261)
  for(const lower of [false,true]){
    const part=lower?jaw:group(h,0,-.037,.264)
    const piece=fold(part,0,0,0,lower&&!black?'#d87229':bill,[[0,.12,.069],[.089,.113,.052],[.247,.009,.009]])
    piece.rotation.x=lower?1.721:1.578
  }
  if(owl)jaw.position.z+=.112
  const tip=group(h,0,-.051,.512)
  function pose(t,o){
    const {yaw,walk,dip=0,swim=0,tilt,nod,fly,flap=fly,band=0}=o
    const g=gait(o,.271,.313)
    const phase=13.1*t+(o.phase||0)
    const y=g.hip+.288-o.down-.109*dip
    root.position.set(o.x,o.y,o.z);root.rotation.set(0,yaw,o.roll,'ZXY')
    body.position.set(0,y,.017)
    body.rotation.set(.133*fly+.285*o.lean+.393*dip-.159*o.sad,.056*g.q,.084*g.q)
    fan.rotation.x=.108*sin(5.127*t)+.236*dip
    h.position.set(.047*g.q,y+.341-.284*dip+.035*sin(4.641*t)+.038*o.level,.271+.247*fly+.162*dip)
    if(owl){h.position.z-=.073;h.position.y+=.151}
    h.rotation.set(nod+.063*g.q+1.126*dip+.133*o.sad,-.239*sin(yaw)+o.focus,tilt-.047*g.q,'YXZ')
    if(o.feed)align(o,h,tip.position,o.feed,dip)
    jaw.rotation.x=.131*o.surprise+.405*o.level+(o.open?.358:0)+(o.gape||0)
    const rest=o.roost||0
    if(rest){
      body.position.y-=.02*rest
      body.rotation.x+=.429*rest
      h.position.y-=.328*rest
      h.position.z+=.277*rest
      h.rotation.x+=.475*rest
      fan.rotation.x-=.179*rest
    }
    for(const [i,{foot,d,thigh,wrap}] of legs.entries()){
      const step=g.feet[i]
      const p=V(.111*d,y-.173,.065)
      const q=V(.119*d,.024+step.y,.093+step.z)
      q.y+=.172*fly
      q.z-=.29*fly+.289*rest
      q.y+=.151*rest
      q.x+=step.z*sin(walk.dir-yaw)
      thigh.place(p,q)
      wrap.visible=band>.012&&d>0
      wrap.scale.y=band
      foot.position.copy(q);foot.rotation.x=fly*2.11
      wings[i](t,flap,phase+.211*i,o.sad,o.shelter)
    }
    blink(t,o)
  }
  return {root,head:h,body,tip,legs,pose,muzzle:.509,height:spec.size*(owl?1.569:1.194)}
}

