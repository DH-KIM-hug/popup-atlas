import {cloneMaterial} from 'papercraft/lib/paperkit-3d.js'
import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales29'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales29'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales29'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales29'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales29'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales29'
import {folds} from '../tide.js?v=tales29'
import {foreground} from '../stage.js?v=tales29'
import {bentStrip} from '../marionette.js?v=tales29'
import {foley} from './foley.js?v=tales29'

// The same row of tilled earth under every pull. The gap between the
// furrows is the stage. Night only falls after everyone has a bowl.
const mud='#80482f',clay='#aa6035',earth='#5b2c1c',milk='#fff1d4',plum='#994477',pea='#659240',spruce='#36633a'
const line='dcebaf',bed=.537,edge=-3.245
import {farm} from '../repertory/farm.js?v=farm1'
import {arrivals,homeward,watchers,porchPath,places} from '../repertory/turnip-company.js?v=farm1'

play.venue=farm
export default function play(s){
  if(s.farm){
    trestle(s)
    if(s.page===1)sow(s)
    else if(s.page===2)grow(s)
    else if(s.page<10)harvest(s)
    else feast(s)
    watchers(s)
    homeward(s,bulb,hole)
    for(const o of Object.values(s.cast))o.groundScale=o.scale
    return
  }
  switch(s.plate){
    case 'tn_bg_door_v2':door(s);break
    case 'tn_bg_fence_v2':bush(s);break
    case 'tn_bg_barn_v3':rafters(s);break
    case 'tn_bg_mouse_v2':den(s);break
    case 'tn_bg_feast_v2':case 'tn_lb_feast_night':feast(s);break
    default:
      if(s.page===7&&s.t>=s.at(4)-.18&&s.t<s.at(5)+1.616){snub(s);break}
      allotment(s)
      if(s.page===1)sow(s)
      else if(s.page===2)grow(s)
      else harvest(s)
  }
  for(const o of Object.values(s.cast))o.groundScale=o.scale
  if(s.cast.a)shadeTabby(s.cast.a)
}
play.width=n=>n<3?9.932:n===10?10.127:10.595
// The call before line 3 begins in the pause after line 2.
play.cueSet=(n,i,at)=>at(i)-(n===9&&i===3?3.18:0)
play.score=D=>{
  const fx=foley(D)
  fx(1,1,'birds_chirp_1',-.194,.085)
  fx(1,1,'dig_soil_1',2.036,.221)
  fx(1,1,'dig_soil_2',3.157,.211)
  fx(1,4,'pop',1.993,.219,.887)
  fx(1,5,'dig_soil_2',.48,.182,1.31)
  for(const u of [1.318,1.857])fx(1,5,'tap',u,.142,.691)
  const beforePour=D.plan.length
  fx(2,2,'water_pour_1',1.414,.102,1.266)
  if(D.plan.length>beforePour)Object.assign(D.plan.at(-1),{dur:1.061,cut:true,fadeOut:.227})
  fx(2,4,'slide_up',1.322,.174,.721)
  fx(2,5,'harp_gliss',2.539,.163,.866)
  for(const u of [3.764,4.367])fx(3,2,'tap',u,.213,.957)
  fx(3,3,'rustle_1',1.583,.178,1.27)
  fx(3,6,'thud',.759,.217)
  fx(3,8,'creak',.867,.176)
  fx(3,8,'step_grass',2.321,.216)
  fx(4,2,'step_grass',.221,.209)
  fx(4,4,'dig_soil_1',.273,.171,.717)
  for(let i=0;i<3;i++)fx(5,2,'hop',1.521+.58*i,.163,1.02+.105*i)
  fx(5,4,'pop',.064,.153,.853)
  fx(6,2,'rustle_1',-.298,.218,1.529)
  fx(6,3,'boing',.083,.199,1.12)
  fx(6,6,'dig_soil_1',1.387,.149)
  fx(7,3,'swish',1.003,.189)
  fx(7,3,'hop',1.854,.181,.795)
  fx(7,4,'bonk',1.87,.211,1.135)
  for(let i=0;i<5;i++)fx(7,7,'thud',1.873+.18*i,.131,.9+i*.167)
  for(const u of [1.128,1.346])fx(8,2,'mouse_squeak_1',u,.267)
  fx(8,3,'dig_soil_2',.681,.187,1.292)
  fx(8,6,'paper_down',.314,.186)
  fx(9,2,'rustle_1',3.511,.137)
  fx(9,3,'dig_soil_1',1.293,.217,.791)
  fx(9,3,'dig_soil_2',4.135,.218)
  fx(9,4,'pop_out',-.087,.392,.926)
  fx(9,4,'bonk',1.13,.194,.661)
  for(let i=0;i<6;i++)fx(9,4,'thud',1.428+i*.118,.133,.842+i*.168)
  fx(9,5,'ding_glock',.783,.147)
  for(let i=0;i<3;i++)fx(10,2,'chop',1.263+i*.72,.272)
  for(let i=0;i<4;i++)fx(10,i?4:3,'bubbles',i?(i-1)*1.317:1.449,.197,1.013+.069*i)
  fx(10,6,'gulp',1.358,.149)
}
// Cut the two diagonals of the page independently. The plants by the
// garden gate stay behind the actors and the little daisies touch the reader.
function sod(s,key,x,y,z,k=1){
  const g=s.use('grass '+key,g=>{
    for(let i=-6;i<=6;i++){
      const a=i*.19+.307*sin(i*3.45)
      const c=[pea,'#a6b244',spruce,'#92ad39'][(i+6)%4]
      patch(g,-a*.492,0,.041*cos(3.424*i),leaf(.209,.773+.257*cos(i*2.3)),c).rotation.z=a*.88
    }
    for(const [x,y] of [[.149,.416],[-.509,.308]]){
      patch(g,x,y,.139,petal(6,0,0,.158,.152,.418),milk)
      disk(g,x,y,.161,.059,.062,gold)
    }
  })
  inFrame(g,x,y,z,k)
  g.rotation.z=.027*sin(s.now*2.19)
}
function allotment(s){
  const {now:t,page:n}=s,late=s.plate==='tn_lb_garden_dusk'
  for(let j=0;j<3;j++){
    const p=s.sight(.884+j*.059,.746- .027*j,-1.026-j*.153)
    const k=(j===1?1.468:.998)
    flower(s,'sunflowers '+j,p,k,'sunflower',late?'#e48231':'#ffce32',1,1)
  }
  const grass=s.sight(.052,1.034,2.5)
  sod(s,'patch',...grass.toArray(),.927)
  if(n<3){
    const u=.55+.161*sin(.535*t),v=.369+.081*cos(.917*t)
    const p=s.sight(u,v,-1.039)
    flutter(s,'brimstone',...p.toArray(),.362,gold)
  }
  const furrows=s.use('ridges',g=>{
    // The ridges break the edge of the printed field without running over
    // anyone's feet in front. Alternate strata on either side of the row.
    for(let i=0;i<20;i++){
      const j=(i*13)%23
      const x=-5.2+.529*i
      disk(g,x,.055+.017*sin(j),-1.336,.38+.19*(j%4)/4,.124+.049*cos(j),shade('#8d5137',.54+j*.02))
      for(let k=0;k<3;k++){
        const r=.039+.013*((j+k)%4)
        disk(g,x+.222*(k-1),.129+.081*cos(j+k*3.1),-1.268+.036*k,r,r*.64,k===2?mud:clay)
      }
      if(j%2){
        const m=group(g,x,.024,2.626+.139*sin(j))
        disk(m,0,0,0,.171,.081,mud)
        disk(m,.13,.013,.017,.067,.04,clay)
      }
    }
  })
  inFrame(furrows,0,floor,0,1)
}
function hole(s,x,z,k=1,depth=1,show=1){
  if(k*show<.003)return
  const g=s.use('disturbed soil',g=>{
    disk(g,0,0,0,.746,.415,earth).rotation.x=-1.242
    const dark=disk(g,0,.029,0,.521,.318,'#321a17')
    dark.rotation.x=-1.256
    const rim=group(g)
    for(let j=0;j<26;j++){
      const a=j*pi/13,r=.072+.091*(j%7)/6
      const x=cos(a)*.707,z=.377*sin(a)
      patch(rim,x,.044+.042*cos(j*4.16),z,petal(7,0,0,r*1.33,r,.189),[mud,clay,'#6c331b'][j%3]).rotation.x=-.489
      if(j%3===1)disk(rim,x,.116,z+.059,.063,.031,'#ba7145')
    }
    return {dark,rim}
  })
  const {dark,rim}=g.userData.parts
  dark.scale.setScalar(.179+.821*depth)
  rim.scale.y=show
  inFrame(g,x,floor+.016,z,Math.max(.001,k*show))
}
function clods(s,key,x,z,u,h=1.019,spread=1.53){
  if(!(u>0&&u<1))return
  const g=s.use('flung earth '+key,g=>{
    for(let i=0;i<14;i++){
      const r=.039+(i*7%13)*.0084
      patch(g,0,0,0,petal(5,0,0,r*1.13,r*.73,.209),[clay,earth,mud][i%3])
    }
  })
  inFrame(g,x,floor,z)
  g.children.forEach((m,i)=>{
    const a=2.398*i
    const q=clamp((u-.046*(i%5))*1.327)
    m.position.set(spread*(.074+q)*cos(a),h*arc(q)*(.584+.053*(i%10)),(.177+.588*q)*sin(a))
    m.rotation.z=a*q
    m.scale.setScalar(Math.max(.001,1-q**5))
    m.visible=q>0&&q<1
  })
}
function leafBlade(g,c,w,h){
  const profile=[[0,0],[-.226,.152],[-.531,.254],[-.279,.317],[-.657,.491],[-.42,.53],[-.621,.686],[-.433,.746],[-.486,.887],[0,1]]
  const contour=profile.concat(profile.slice(1,-1).reverse().map(([x,y])=>[-x,y]))
  const m=patch(g,0,0,0,soft(contour.map(([x,y])=>[w*x,y*h]),2),c,(o,e,r,l)=>{
    l('#bec776',.021,[.015,0],[-.016,h*.471],[.014,h*.918])
    for(let i=0;i<4;i++)for(const d of sides){
      const z=.247+i*.137
      l('#9bb667',.009,[0,h*z],[.161*w*d,h*(z+.108)],[.314*w*d,h*(z+.137)])
    }
  })
  return m
}

// The root has one continuous skin. Flatten the buried sections just
// below the lip of the hole until the family lifts it out.
function bulb(s,x,y,z,k,leaves,tilt=0,unearth=0,grip=null,tension=0){
  if(k<.003)return
  const {now:t}=s
  const g=s.use('the turnip',g=>{
    const fold=folds(s.H)
    const parts=[]
    const add=(c,rows)=>{
      const form=fold(g,0,0,0,c,rows),a=form.geometry.attributes.position
      parts.push({form,a,rest:a.clone()})
    }
    add(milk,[[-1.593,.019,.017],[-1.327,.084,.066],[-1.194,.381,.242],[-1.001,.661,.393],[-.792,.817,.513],[-.558,.836,.515],[-.341,.769,.483],[-.186,.617,.427],[-.025,.317,.231]])
    add(plum,[[-.34,.769,.485],[-.268,.733,.481],[-.116,.588,.407],[-.041,.381,.263],[.007,.177,.136]])
    const brush=group(g)
    for(let i=-9;i<=9;i++){
      const a=i*.147
      const m=group(brush,.777*sin(a),-.309+.021*cos(i*2.396),.486*cos(a))
      m.rotation.y=a
      disk(m,0,0,0,.102,.046+.024*cos(i*1.824),i%4?plum:'#b15889').rotation.x=-.183
      if(i%2===0)disk(m,.018,-.063,.027,.068,.018,plum)
    }
    const rootlets=group(g,0,-1.195,0)
    for(const d of sides)patch(rootlets,.05*d,.054,0,soft([[-.074,.017],[.084,.017],[.061*d,-.117],[.246*d,-.173],[.143*d,-.226],[.18*d,-.307],[.084*d,-.201],[.162*d,-.182],[0,-.118]],1),milk)
    const stalks=[]
    for(let i=-2;i<=2;i++){
      const stem=group(g,i*.036,-.026,-.054+.047*sin(i*3.82))
      trim(stem,0,.403,-.023,.076,.941,'#b3be77')
      const b=leafBlade(stem,[spruce,'#74a559','#2f633a','#698e44','#416f39'][i+2],i?.661:.726,1.43-.067*Math.abs(i))
      b.position.y=.735-.067*Math.abs(i)
      stalks.push(stem)
    }
    const handles=sides.map((d,i)=>{
      const stem=group(g)
      const curl=bentStrip(fold,stem,'#8eaa56',10,()=>.057)
      const fan=group(g)
      const b=leafBlade(fan,i?'#85a953':'#477635',.439,.887)
      b.rotation.y=.371*d
      return {fan,curl,d}
    })
    return {parts,stalks,handles,brush,rootlets}
  })
  inFrame(g,x,y,z,k,tilt)
  const {parts,stalks,handles,brush,rootlets}=g.userData.parts
  const limit=mix((floor-y-.011)/k,-1.62,unearth)
  for(const {form,a,rest} of parts){
    for(let i=0;i<rest.count;i++){
      const v=rest.getY(i)
      a.setY(i,Math.max(limit,v))
    }
    a.needsUpdate=true
    form.frustumCulled=false
  }
  brush.visible=limit<-.319
  rootlets.visible=unearth>.852&&s.page!==2
  for(const [i,m] of stalks.entries()){
    const w=i-2
    const a=.067-.389*w+.057*sin(1.86*t+i)-.175*tension-.084*Number(w===2)
    m.rotation.set(.12*cos(i*1.74),.202*w,a,'ZXY')
    m.scale.setScalar(Math.max(.004,leaves*(1-.094*Math.abs(w))))
  }
  handles.forEach(({fan,curl,d},i)=>{
    const start=V(.09,.001,.149*d)
    let pin=V(.486,.831,.117*d).multiplyScalar(leaves)
    const w=grip?.w||0
    if(w>0)pin.lerp(g.worldToLocal(wrist(grip.o,d)),w)
    const theta=mix(-.638-.194*d,1.104+.171*d,w)
    const q=pin.clone().add(V(-.194,-.082,.068*d))
    curl(start,start.clone().lerp(pin,.395).add(V(-.092,.184,.016)),q,pin)
    fan.position.copy(pin)
    fan.rotation.z=theta+.068*sin(t*4.18+i)
    fan.scale.setScalar(leaves*(1-.151*i)*(1-.326*w))
  })
  return g
}

function seedInHand(s,o,x,z,show,roll,drop){
  const g=s.use('seed',g=>{
    const fold=folds(s.H)
    fold(g,0,-.026,0,'#5f3429',[[-.062,.039,.051],[-.047,.096,.064],[.018,.101,.072],[.088,.061,.061],[.162,.013,.012]])
    disk(g,-.034,.036,.081,.023,.056,'#ffdc8f').rotation.z=-.421
    const shell=disk(g,0,.017,-.012,.117,.129,'#ebb463')
    shell.rotation.z=-.14
  })
  const p=wrist(o,1)
  p.x+=.034-.139*roll
  p.y+=.097+.019*sin(pi*roll)
  p.z+=.023
  const u=drop
  p.x=mix(p.x,x,u)
  p.z=mix(p.z,z,u)
  p.y=mix(p.y,floor+.096,u*u)+.277*arc(u)
  inFrame(g,...p.toArray(),1.144*show*(1-.989*ease(u,.893,1)),.191+roll*2.563+3.778*u)
}
function handSpade(s,d,x,z,stroke,put){
  const g=s.use('trowel',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#a65a2e',[[-.177,.045],[-.113,.059],[.171,.052],[.209,.063]])
    fold(g,0,-.172,0,'#bfb08a',[[-.046,.062],[.007,.066]])
    const point=group(g,0,-.233,.004)
    patch(point,0,0,0,soft([[-.16,-.014],[-.046,-.019],[-.032,.113],[.031,.113],[.044,-.02],[.169,-.031],[.139,-.226],[0,-.379],[-.13,-.231]],1),'#6e7370',(o,e,r,l)=>{
      l('#c5cfc8',.014,[.142,-.06],[.105,-.201],[.006,-.334])
      l('#454e54',.018,[0,.012],[0,-.253])
    })
    return {point}
  })
  const tilt=mix(-1.14+.224*stroke,1.541,put)
  const from=wrist(d,1)
  const end=V(x+1.022,floor+.133,z+.362)
  from.lerp(end,ease(put,.36,.971))
  from.y+=.238*arc(put)
  inFrame(g,...from.toArray(),1.161,tilt)
  return g.userData.parts.point.localToWorld(V(0,-.379,0))
}
function sow(s){
  const {t,at,progress,step,beat,poster}=s
  const x=s.farm?edge:-.669,z=s.farm?bed:.844
  const d=s.actor('d',x+.996,z-.291,-1.146)
  const shovel=step(1,1.043,3.574)
  const stroke=[2.121,3.189].reduce((m,j)=>m+pulse(t,at(1)+j,at(1)+j+.068,.327),0)
  const form=step(1,.373,1.939)*.514+step(1,.325,3.027)*.486
  const sweep=step(5,.851,.219),seal=step(5,.582,1.171)
  const pat=[1.318,1.857].reduce((m,j)=>m+pulse(t,at(5)+j,at(5)+j+.056,.224),0)
  const crouch=step(1,.767,.699)-step(2,.993,-.283)+step(4,.939,2.459)-step(5,.976,1.944)
  const hold=step(2,1.459,-.039)*(1-step(4,.649,2.099))
  const show=step(2,.431,.541)
  const roll=step(2,2.139,1.757)
  const tip=step(4,.597,.538),drop=progress(4,.929,1.146)
  const leave=step(5,2.617,2.439)
  d.yaw+=-.212*crouch-.279*hold
  d.x-=.106+.142*sweep
  d.lean+=.163*sweep*(1-leave)
  const turn=step(5,.733,1.944)
  d.yaw=mix(d.yaw,1.784,turn)
  d.look=mix(-1,1,turn)
  if(s.farm){
    const u=step(5,3.294,2.701)
    if(u)porchPath(s,d,u,false)
    else d.yaw=mix(d.yaw,1.784,turn)
  }else if(leave>0)go(d,3.829,-3.176,leave,2.413)
  d.nod+=.372*crouch+.214*hold+.077*stroke
  d.lean+=.349*crouch+.126*stroke+.076*hold+.482*pat
  d.down+=.196*crouch+.047*stroke+.134*pat
  d.genuflect=crouch
  d.focus+=-.12*hold
  d.twist=-.524*(crouch+hold*(1-crouch))
  d.focus+=.096*crouch
  arm(d,1,.224,.926-.099*stroke-.103*shovel,.297,1-step(2,.322,-.455),'hold')
  arm(d,-1,.34,.697,.269,crouch,'hold')
  const bless=beat(3,.168,.826)
  d.joy+=bless*.8
  d.nod+=.131*sin(s.now*3.73)*bless
  arm(d,1,.229-.122*roll,.961+.093*hold-.199*tip,.512,hold,'open')
  arm(d,-1,.213,1.162,.331,bless,'open')
  const cover=beat(5,.034,.471,.39)
  arm(d,1,.215,.756+.041*(1-pat),.357,cover,'open')
  grasp(d,1,V(x+.231,floor+.087,z+.03),pat)
  hole(s,x,z,.803,mix(1,0,sweep),poster?.646:form*(1-.717*seal))
  s.after(()=>{
    handSpade(s,d,x,z,stroke,shovel)
    if(s.farm&&shovel===1)s.use('trowel').scale.multiplyScalar(1-leave)
    if(hold>.01)d.obj.rig.limbs[1].hand.rotateZ((1-tip)*1.473*hold)
    if(show>0&&drop<1)seedInHand(s,d,x,z,show,roll,drop)
    for(let j=0;j<2;j++)clods(s,'scoop '+j,x,z,progress(1,.716,j?3.252:2.193),.483,.561)
    const push=progress(5,.841,.341)
    if(push>0&&push<1)clods(s,'cover',x+.279*(1-push),z,push,.144,.316)
  })
}

function wateringCan(s,x,z,d,water,put){
  const g=s.use('green watering can',g=>{
    const fold=folds(s.H),pine='#255a47'
    const can=group(g,0,-.574,0)
    fold(can,0,0,0,pine,[[0,.267,.231],[.031,.277,.241],[.498,.195,.171]])
    for(const [y,r] of [[0,.289],[.454,.216]])fold(can,0,y,0,'#92a755',[[0,r,r*.873],[.052,r,r*.873]])
    const hoop=bentStrip(fold,can,pine,14,()=>.037)
    hoop(V(-.156,.414,0),V(-.236,.671,0),V(.288,.593,0),V(.182,.386,0))
    const back=bentStrip(fold,can,pine,13,()=>.044)
    back(V(.141,.441,0),V(.504,.658,0),V(.611,.06,0),V(.217,.076,0))
    const spout=group(can,-.135,.092,0)
    spout.rotation.z=.891
    fold(spout,0,0,0,pine,[[0,.12],[.588,.044]])
    fold(spout,0,.514,0,pea,[[0,.046],[.106,.142],[.148,.136]])
    const rose=group(spout,0,.651,0)
    for(let j=-1;j<=1;j++)disk(rose,.064*j,0,.121,.013,.013,ink)
    trim(can,-.029,.244,.241,.01,.278,'#b4c97c',-.402)
    for(let j=0;j<3;j++)patch(can,.029*(j-2),.132+.071*j,.245,leaf(.097,.133),'#b4c97c').rotation.z=(j%2?.62:-.91)
    return {rose}
  })
  const p=wrist(d,1)
  p.lerp(V(x+1.672,floor+.617,z+.377),ease(put,.264,.911))
  inFrame(g,...p.toArray(),1.061,.931*water)
  const drops=s.use('water drops',g=>{
    for(let i=0;i<28;i++)patch(g,0,0,0,soft([[-.063,-.084],[0,.129],[.058,-.063],[0,-.109]],2),i%4?'#75cbf0':'#d2f4ff')
  })
  drops.visible=water>=.003
  if(!drops.visible)return
  const spout=g.userData.parts.rose.getWorldPosition(V())
  drops.children.forEach((m,i)=>{
    const u=(2.533*s.now+.618*i)%1,a=sin(2.391*i)
    const b=1-(1-u)**2
    m.position.set(mix(spout.x,x+.346*a,b),mix(spout.y,floor,u**1.64),mix(spout.z,z+.276*cos(i*2.397),u))
    m.rotation.z=-1.127+.997*u
    m.scale.setScalar(water*Math.sqrt(arc(u))*.631)
  })
}
function grow(s){
  const {t,now,at,step,progress,beat}=s
  const x=s.farm?edge:-.669,z=s.farm?bed:.844
  const d=s.farm?s.actor('d',s.farm.doorX,s.farm.doorZ+.393,2.851):s.actor('d',3.977,-2.393,-1.146)
  const arrive=step(1,3.333,-.098)
  if(s.farm){
    porchPath(s,d,arrive,true)
    if(!arrive)d.yaw=mix(2.851,.116,ease(t,at(1)-1.112,at(1)-.159))
  }
  else go(d,x+1.218,z-.367,arrive,-1.189)
  const water=step(2,.412,1.069)-step(2,.412,2.092)
  const lower=step(3,1.12,-.344)
  const lean=arc(lower),peering=beat(3,.304,.792,.751)
  const retreat=step(4,2.043,1.929)
  d.twist=-.42*(1-lower)-.291*peering
  d.nod+=.376*water+.387*peering
  d.lean+=.228*water+.704*lean+.493*peering
  d.down+=.232*lean+.183*peering
  d.genuflect=lean
  d.focus+=.237*peering*sin(t*4.042)+.09*water
  d.tilt+=.206*peering*cos(t*4.042)
  arm(d,1,.332,.793+.409*water,.298+.172*water,1-ease(lower,.692,1),'hold')
  arm(d,-1,.349,.817,.316,lean,'open')
  const pointSun=step(2,.481,2.226)-step(2,.511,3.605)
  point(d,-1,pointSun,.303)
  d.nod-=.433*pointSun
  if(retreat)go(d,x+2.054,-.131,retreat,-1.166)
  if(retreat>0)d.yaw=-1.189+.023*retreat-.147*sin(pi*retreat)
  d.look=-1
  d.surprise+=beat(4,.297,.974)+beat(5,.396,.952)
  d.nod-=.324*beat(5,.49,.962)
  both(d,.611,1.214,.263,beat(5,.591,.954),'open')
  const bendDown=step(6,1.27,.033)*(s.farm?1-step(6,1.103,4.137):1)
  bend(d,bendDown)
  point(d,1,bendDown,-.29)
  const bud=.163+.081*step(2,1.263,.123)+.181*step(2,1.475,2.117)+.221*step(4,1.158,.78)+.157*step(4,1.433,2.451)
  const big=step(5,2.505,1.513)
  const k=bud+.19*big-(s.farm?.02*step(6,1.063,4.261):0)
  const see=step(6,.834,.088)*(s.farm?1-step(6,.861,4.31):1)
  const y=floor+.309*k
  hole(s,x,z,k*1.064,.323)
  if(see){
    const underground=s.use('inside the soil',g=>{
      patch(g,0,0,0,soft([[-1.36,0],[1.36,0],[1.285,-.972],[.43,-1.227],[-.4,-1.228],[-1.226,-.97]],1),earth,(o,a,r,l)=>{
        for(let j=0;j<39;j++)o(j%3?mud:clay,1.251*sin(j*1.742),-.12-.961*((j*7)%41)/41,.054+.022*cos(j),.027)
      })
      for(const d of sides){
        patch(g,1.031*d,0,.039,soft([[0,0],[.264*d,0],[.265*d,-.66],[.112*d,-1.01],[-.37*d,-1.138]],1),'#a3532d')
      }
    })
    // The soil opens like a flap in front of the planted row. Draw the
    // two layers over the foreground bank, leaving the actual ground intact.
    const flap=(obj,order)=>{
      if(!s.farm||obj.userData.overBank)return
      obj.userData.overBank=true
      obj.traverse(m=>{
        if(!m.isMesh)return
        const paper=mat=>Object.assign(cloneMaterial(mat),{depthTest:false,depthWrite:false})
        m.material=Array.isArray(m.material)?m.material.map(paper):paper(m.material)
        m.renderOrder=order++
      })
    }
    flap(underground,40)
    const p=s.farm?V(edge+.07,.124,.943):s.sight(.431,.817,3.448)
    inFrame(underground,p.x,p.y,p.z,.884)
    underground.scale.y=.861*see
    const root=s.use('buried taproot',g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,milk,[[-.876,.011,.019],[-.758,.052,.069],[-.663,.081,.081],[-.592,.259,.117],[-.435,.499,.178],[-.259,.592,.177],[-.056,.563,.129],[.012,.519,.047]])
      for(const d of sides){
        patch(g,.037*d,-.601,.036,soft([[-.071,.012],[.063,.012],[.132*d,-.079],[.211*d,-.101],[.193*d,-.184],[.167*d,-.115],[.068*d,-.091]],1),milk)
      }
      for(let i=0;i<3;i++)disk(g,.293-.036*i,-.238-.062*i,.162,.094-.022*i,.012,'#efc995')
    })
    flap(root,64)
    inFrame(root,p.x,p.y+.035,p.z+.045,.473+.543*step(6,2.499,.473))
    root.scale.y*=see*.731
    root.rotation.x=-.212
  }
  const tilt=(.027*sin(now*4.17)+.061*arc(retreat))*(s.farm?1-step(6,.68,4.23):1)
  bulb(s,x,y,z,k,mix(.631,1,bud),tilt,0)
  s.after(()=>{
    wateringCan(s,x,z,d,water,lower)
    if(s.farm)s.use('green watering can').scale.multiplyScalar(1-step(6,1.162,3.969))
  })
}

// A heave starts at the back and reaches the leaves after a short delay.
// The return is slower until the last pull, when there is no resistance.
function heave(s,i){
  const {page:n,at,t}=s
  const knots={
    3:[[4,0,2.391],[4,2.673,1.981],[5,1.623,1.611]],
    4:[[3,3.414,2.457],[4,1.87,1.871]],
    5:[[3,4.064,2.511],[5,.521,1.994],[5,2.674,2.232]],
    6:[[1,-.161,1.81],[5,3.349,2.091],[6,.91,1.648],[6,3.155,1.715]],
    7:[[1,-.012,1.872],[1,2.107,1.836],[6,.127,2.054],[6,2.293,2.624]],
    8:[],
    9:[[1,.293,2.574],[2,.116,2.446],[3,-3.296,3.211],[3,.082,1.826],[3,2.026,1.667],[3,3.768,1.723],[3,5.93,2.556]]
  }
  let effort=0
  for(const [cue,start,duration] of knots[n]){
    const q=(t-at(cue)-start-.044*(5-i))/duration
    effort+=ease(q,-.153,.315)*(1-ease(q,.504,1))-.29*pulse(q,-.18,-.146,.202)
  }
  return effort
}
function relatives(s,o,i,grab,idle,load,rest,fall,sit,up){
  const {t,page:n,at,step,beat,progress}=s
  const free=1-rest-fall-sit
  const human=i<3
  const tired=n===7?step(7,.947,-.272):n===8?1-step(4,.639):0
  const k=load*free
  const wake=arc(sit),air=sin(pi*fall)
  o.angry+=.412*Math.max(0,k)
  o.shut+=k*(.71+.256*cos(t*3.844+i))+.912*air
  o.sad+=tired*.613
  o.surprise+=air
  if(n===9)o.joy+=fall*.917
  o.joy+=n===9?((1-step(6,.389))*.911+.257)*step(5,.468,.238+i*.153):0
  o.tilt+=.056*load*sin(9.46*t+i)+.043*air
  o.nod+=.17*k+.282*tired+.213*rest-.292*air
  o.focus+=idle+(human?[.212,.294,.304][i]:.201)*grab
  if(human){
    o.twist=.401*sin(o.yaw)*(1-.604*idle)
    o.lean+=(.169-(.559-.095*i)*k)*grab-.858*fall+.082*rest+.226*wake
    o.down+=(.062+.053*k+.029*i)*grab+.389*rest+.426*fall
    // Keep the leading shoe planted in the row through the weight shift.
    if(grab>0&&o.walk.d===o.walk.total&&!rest&&!fall){
      const spread=(i?.107:.139)*grab
      o.supports=sides.map(d=>({
        p:V(o.x-d*spread*o.size,o.y,o.z+d*.126*o.size),pitch:0
      }))
    }
    if(i===0)both(o,.147,1.029+.034*k,.493+.022*k,grab,'hold')
    if(rest+fall){
      o.extendedLegs=clamp(rest+fall)
      o.resting=.187*rest
      both(o,.493,.859+.374*air,.171,clamp(rest+fall),'open')
    }
    if(up){
      const cheer=arc(up)
      both(o,.539,1.456,.176,cheer,'open')
      jump(o,up,.312)
      o.leap=cheer
    }
  }else{
    o.brace=grab
    o.lean+=-.294*k*grab+.223*rest
    o.sit=rest
    o.flop=fall
    o.down+=.037*grab+.013*k
    o.ready=Math.max(o.ready||0,up?arc(up):0)
    o.reachUp=o.ready
    if(i===5&&o.ready)both(o,.371,1.104,.171,o.ready,'open')
    if(up)jump(o,up,.235)
  }
}
function connection(s,o,prev,i,grab){
  if(grab<=0||i===0)return
  // The skirt is a separate folded piece. Fix the paws to the back seam,
  // not to the shoulder of the girl or to the moving foliage behind her.
  if(i<=3){
    const anchor=i===3?prev.obj.dress.cloth:prev.obj.rig.body
    const [w,y,z]=i===1?[.179,.831,-.208]:i===2?[.173,.814,-.208]:[.129,.743,-.239]
    for(const d of sides)grasp(o,d,anchor.localToWorld(V(w*d,y,z)),grab)
    o.obj.pose(s.now,o)
  }else{
    const tail=prev.obj.tailEnd
    const p=o.obj.root.localToWorld(V(0,i===4?.897:.749,i===4?.736:.378))
    prev.tug=grab
    prev.tailToward=p
    prev.obj.pose(s.now,prev)
    const tip=tail.getWorldPosition(V())
    for(const d of sides)grasp(o,d,tip.clone().add(V(d*.013,0,d*(i===4?.049:.044))),grab)
    o.obj.pose(s.now,o)
  }
}
function harvest(s){
  const {t,page:n,at,now,progress,step,over,beat,cast}=s
  const end=n===9,returning=n===7&&t>at(4)
  const release=end?step(4,.233,-.129):0
  const final=end?step(5,1.149,.39):0
  const count=(n===6||n===7||n===8)&&t<at(2)?n-3:Math.min(6,n-2)
  const sit=end?step(5,.873,.638):0
  const solo=n===3
  const hands=[]
  for(let i=0;i<count;i++){
    const key=line[i],size=s.b.cast[key].size
    const wait=n===4||n===5
    const next=i===count-1
    const rise=n===8?step(6,.671,.561-.09*i):0
    const bushed=n===7?step(7,.542,1.466+.18*i):n===8?1-rise:0
    const flop=end?step(4,.671,.797+.118*i):solo?step(6,.687,.194):0
    const recovered=end?step(5,.884,.714+i*.129):solo?step(7,.909,-.434):0
    const down=flop*(1-recovered)
    const rest=bushed*(i===5?0:1)
    const cheer=end?progress(5,1.22,1.633+i*.158):0
    const fallen=end?step(4,1.133,.312+.118*i):0
    const arcUp=end?arc(fallen):solo?arc(flop):0
    const load=heave(s,i)
    const gx=[-1.889,-1.172,-.548,.206,1.379,2.383][i]
    const gz=bed+[0,.021,.049,.102,.146,.206][i]
    const grin=end?step(6,.901,-.311+i*.073):0
    let x=gx+fallen*(.287+i*.197)+.244*rest
    if(solo)x+=.756*(s.farm?down:flop)
    if(n===7||n===8)x+=i*.213*rest
    let yaw=-1.519
    const turn=solo?step(7,.944,.628):n===4&&!next?1-step(2,.99,.357):n===4?step(5,.773,-.411):n===5?(i===1?1-step(3,.705,.927):0):0
    let notice=0
    if(n>=6&&!end&&t<at(2))notice=step(1,.675,n===8?2.823:1.719)
    if(n===8&&i<5&&t>=at(4)-.18)notice=1-step(5,.85,.325+.125*i)
    if(s.farm&&n>=6&&!end){
      notice=step(1,.675,n===8?2.823:1.719)*(1-step(2,.686,-.258))
      if(n===8&&i<5)notice+=step(4,.861,-.38)*(1-step(5,.85,.325+.125*i))
    }
    const thanks=grin*(i===5?0:1)
    yaw+=turn*2.711+notice*(n===8?i<3?1.824:2.541:i<3?.014:.15)+thanks*(i===0?2.384:1.549)
    if(n===9)yaw+=down*.401
    if(solo)yaw+=down*.762
    const o=s.actor(key,x,gz+.464*down*(i%2?.479:1),yaw)
    o.focus+=-.067*(1-turn)+.358*turn+.71*notice*(i<3?1:.521)
    o.nod+=.089*notice+.217*thanks
    if(n===8&&i===4&&t>=at(4)){
      const q=progress(4,2.6)
      o.focus+=.256*sin(q*pi*4)
      o.nod+=.164*sin(pi*q);o.sad+=.429*arc(q)
    }
    let grab=1
    if(solo){
      const u=step(1,2.43,.211)
      o.x=s.farm?edge+2.054:1.624;o.z=s.farm?-.131:-.828;o.yaw=s.farm?-1.166:-1.519
      go(o,x,gz,u,yaw)
      o.nod+=.226*beat(1,.56,1)
      const pat=[3.764,4.367].reduce((a,m)=>a+pulse(t,at(2)+m-.031,at(2)+m+.029,.226),0)
      const clap=beat(2,.558,.919,.434)
      both(o,.306-.267*pat,1.064,.356,clap,'open')
      grab=step(3,1.338,.622)*(1-step(6,.238,-.146))
      o.sad+=beat(5,.067,.621)
      o.surprise+=beat(6,0,.162)
      const call=beat(7,.659,1)
      arm(o,-1,.235,1.377,.377,call,'open')
      wave(o,1,progress(7,1.794,1.722))
    }else if(wait){
      grab=step(3,.887,(n===4?.12:1.429)+i*.116)
      if(next){
        const u=step(2,n===4?2.263:3.492,-.159)
        o.x=s.farm?(n===4?2.573:2.982):5.917;o.z=s.farm?(n===4?-1.044:-1.538):-1.621;o.yaw=s.farm?-1.298:-1.283
        go(o,x,gz,u,-1.519)
        o.run=1
        if(n===4){
          wave(o,1,progress(2,1.536,1.571))
          grab*=1-step(5,.592,-.982)
          arm(o,-1,.248,1.358,.353,beat(5,0,.971),'open')
          wave(o,1,progress(5,2.441))
          o.yaw+=turn*2.711
        }else{
          for(let j=0;j<3;j++){
            const hop=progress(2,.58,1.072+.58*j)
            jump(o,hop,.191+.079*(j%2));o.leap=(o.leap||0)+arc(hop)
          }
          wave(o,1,progress(2,1.475,2.708))
        }
      }else{
        o.yaw+=.176*sin(3.92*t)*beat(1,.135,.684)
        o.focus+=.347*beat(2,.034,.686)
        if(i===1)wave(o,-1,progress(3,1.353,-.247))
      }
    }else if(n===6&&i===3){
      const u=step(4,2.211,.241)
      o.x=4.027;o.z=.192
      go(o,x,gz,u,-1.519)
      o.bark=beat(4,0,.314,.158)*(.613+.31*sin(14*t))
      o.joy+=beat(4,.341,.871)
      grab=step(5,.95,.997)
    }else if(returning){
      const u=step(5,1.439,1.611)
      if(i>=3){
        o.x=i===3?1.194:3.716
        o.z=gz+.136
        go(o,x,gz,u,-1.519)
      }
      grab=step(5,.911,2.701+.233*i)
    }else if(n===8){
      if(i===5){
        if(t<at(2)){o.absent=true;continue}
        o.x=4.167;o.z=.384
        go(o,x,gz,step(5,1.876,.964),-1.436)
        grab=step(5,.904,2.972)
        const talk=progress(5,1.676,-.166)
        arm(o,1,.267,1.216,.129,arc(talk),'open')
        jump(o,talk,.179)
      }else grab=step(6,1.06,.986+.155*i)
    }
    if(s.farm){
      grab=arrivals(s,o,i,x,gz,grab)
    }
    grab*=1-release
    if(n===7)grab*=1-step(7,.448,.716+.057*i)
    grab*=1-rest
    o.y+=arcUp*(.308+(i%2)*.133)
    if(end&&i===5){
      const tiny=pulse(t,at(4)-1.896,at(4)-.227,.21)
      o.nod+=.138*tiny
      o.surprise+=.84*tiny;o.earsUp=tiny
    }
    const recover=arc(recovered)
    relatives(s,o,i,grab,.183*notice,load,rest,down,recover*.241,cheer)
    if(end){
      if(!i){
        const salute=progress(6,2.189,1.468)
        bend(o,arc(salute),.881)
        arm(o,-1,.133,1.069,.257,arc(salute),'hold')
        wave(o,1,progress(6,1.84,-.294))
      }else if(i===5){
        const salute=progress(6,1.522,2.476)
        o.lean+=.603*arc(salute);o.nod+=.331*arc(salute)
        o.joy+=.822*arc(salute)
      }
    }
    hands.push(grab)
  }
  s.after(()=>{
    for(let i=1;i<count;i++)if(cast[line[i]])connection(s,cast[line[i]],cast[line[i-1]],i,hands[i])
    uproot(s,hands[0])
  })
}
function uproot(s,grip){
  const {page:n,step,at,t,progress,cast}=s
  const gain=(p,l,j=0)=>n<p?0:n===p?step(l,.562,j):1
  const lift=.157*gain(4,4,.033)+.114*gain(5,4,-.137)+.092*gain(6,6,1.296)
  const end=n===9
  const u=end?progress(4,1.403,-.117):0
  const pop=ease(u,.034,.713)
  const fly=arc(u)
  const shake=end?(step(3,1.369)-step(4,.224,-.122)):0
  const load=heave(s,0)*(1-pop)
  const tilt=shake*.123*sin(t*6.529)-.179*pop+.392*fly
  const x=edge-.187*pop+.154*fly
  const y=mix(floor+.311+lift,s.farm?1.564:1.459,pop)+1.21*fly+.094*shake*sin(6.544*t)
  hole(s,edge,bed,1.213,.6+.4*pop)
  bulb(s,x,y,bed,.973,1,tilt,pop,{o:cast.d,w:grip},load)
  if(end){
    clods(s,'out',edge,bed,progress(4,1.445,-.032),2.338,2.564)
    clods(s,'back',edge,bed,progress(4,.81,1.174),.644,1.286)
    if(shake>.011)clods(s,'shake',edge,bed,progress(3,.927,3.958),.823,1.37)
  }
  if(n>3&&n<=6)clods(s,'step',edge,bed,progress(n===6?6:4,.79,n===6?1.351:0),.504,.972)
}

// The cutaway in tn_cut_glare5. Keep the fence low and let the
// zigzag measure the space left between the two noses.
function snub(s){
  const {now:t,at,step,progress,beat,sight}=s
  const q=sight(0,.514,-1.252)
  const sky=s.use('blue field',g=>{
    const clouds=[]
    trim(g,0,0,0,-q.x*2.35,10.12,'#61bce5')
    for(let j=0;j<4;j++){
      const m=group(g,-5.762+3.833*j,1.79+.782*sin(j*2.113),.113)
      cloud(m,'#fff0d4')
      clouds.push(m)
    }
    for(let j=-8;j<=8;j++){
      const x=.892*j
      disk(g,x,-1.178,.242,1.127,.752+.243*sin(j*3.719),'#418445')
      disk(g,x+.16,-1.29,.343,.856,.653+.204*cos(j*5.426),'#73a33d')
      if(j%3===1||j%3===-1)trim(g,x,-.963,.426,.181,1.331,'#976133')
    }
    trim(g,0,-.924,.392,15.161,.18,'#a06f42')
    for(let j=-10;j<=10;j++){
      const x=j*.616
      patch(g,x,-1.478,.547,leaf(.327,.73+.412*sin(j)),pea).rotation.z=.513*sin(2.46*j)
    }
    return {clouds}
  })
  inFrame(sky,0,q.y,q.z)
  const meet=step(4,1.129,.311),stare=beat(4,.423,.936,.252)
  const huff=step(5,.811,-.074)
  for(const d of sides){
    const dog=d===-1
    const o=s.actor(dog?'b':'a',d*3.127,.751,-d*1.286)
    o.scale=dog?2.224:2.422
    const target=dog?-2.204:2.13
    go(o,target,.651,meet,-d*1.396)
    o.angry+=.967*stare
    o.sad+=.431*huff*Number(dog)
    o.nod+=.061+.26*stare
    o.focus-=d*.226
    o.lean+=.261*stare
    o.down+=stare*(dog?.009:.055)
    o.yaw+=d*huff*(dog?2.457:1.273)
    if(!dog)o.tilt+=.168*arc(huff)
    if(!dog)o.nod-=.561*huff
    if(dog)o.earsUp=stare
  }
  s.after(()=>{
    const spark=beat(4,.468,.894,.137)
    if(!spark)return
    const a=s.cast.a.obj.nose.getWorldPosition(V()),b=s.cast.b.obj.nose.getWorldPosition(V())
    const p=a.lerp(b,.5)
    const jolt=s.use('two noses',g=>{
      const sharp=[[-.557,.097],[-.143,.261],[-.214,.014],[.119,.21],[.044,-.083],[.493,.071],[-.134,-.304],[-.019,-.01],[-.376,-.142],[-.323,.12]]
      patch(g,0,-.037,.044,sharp,'#f69d17')
      patch(g,0,.032,.06,sharp,'#fff134')
      for(const d of sides)for(let j=0;j<3;j++){
        const m=group(g)
        patch(m,0,0,0,[[0,.865],[-.067,.911],[-.021,1.364],[.125,1.139]],'#ffde2f')
        m.rotation.z=-d*(.371+.19*j)
        m.position.set(d*(.664+.326*j),.538+.308*cos(j*4.21),-1.11)
      }
    })
    inFrame(jolt,p.x,p.y,p.z+.374,(.842+.101*sin(t*22.77))*spark,.176*sin(t*19.314))
  })
}

function door(s){
  const {t,sight,at,step,progress}=s
  const anchor=sight(.343,.674,-1.893),eave=sight(.343,.418,-1.893)
  const height=eave.y-anchor.y
  const open=step(8,.838,.907)*(1-step(8,.876,3.574))
  const cottage=s.use('the kitchen door',g=>{
    const w=.728*height
    block(g,0,0,-.171,w,height,.037,'#482219')
    block(g,0,.076,-.139,w*.827,height*.94,.029,'#8a4022')
    for(const d of sides){
      block(g,d*w*.566,0,-.048,.136,height+.114,.147,'#642e19')
      block(g,d*w*.507,0,.033,.046,height,.08,'#aa6435')
    }
    block(g,0,height,-.049,w+.341,.127,.15,wood)
    block(g,0,-.077,.087,w+.353,.122,.489,'#94715b')
    const hinge=group(g,-w*.5,.018,.046)
    for(let j=0;j<6;j++){
      block(hinge,(j+.5)*w/6,.024,0,w/6-.008,height-.045,.062,j%2?'#955432':'#864224')
    }
    for(const h of [.19,.799]){
      block(hinge,w*.501,h*height,.04,w,.086,.082,'#6e331d')
      for(const d of sides)disk(hinge,w*(.5+.392*d),h*height+.041,.094,.031,.032,ink)
    }
    disk(hinge,w*.884,height*.438,.085,.069,.071,'#dfa048')
    return {hinge}
  })
  inFrame(cottage,...anchor.toArray())
  cottage.userData.parts.hinge.rotation.y=-1.771*open
  steam(s,'woodsmoke',sight(.146,.086,-2.012),.483,.533,2.619,'#fff6dd',2)
  const p=sight(.937,.999,2.191)
  sod(s,'cabin',...p.toArray(),.933)
  const u=step(8,1.261,1.441),v=step(8,3.323,2.702)
  const c=s.actor('c',anchor.x,anchor.z-.637,.119,anchor.y+.018)
  c.scale=mix(.689,1,u)
  if(v>0){
    c.x=anchor.x+.359;c.z=.121;c.y=floor
    go(c,4.82,.836,v,1.361,.221)
  }else{
    go(c,anchor.x+.359,.121,u,.221)
    c.y=mix(c.y,floor,u)
  }
  c.run=1
  c.nod+=.231*(1-u)
  c.focus+=.554*arc(u)
  c.surprise+=.713*arc(u)
  arm(c,1,.47,.916,.189,arc(v),'hold')
}
function pumpkins(s,x,y,z,k){
  const g=s.use('harvest',g=>{
    for(const [a,b,r,c] of [[0,0,.77,'#da4a19'],[-.454,.29,.538,'#f77718'],[.381,.231,.489,'#f9ab1f']]){
      const p=group(g,a,0,b)
      p.scale.setScalar(r)
      trim(p,-.068,.794,0,.147,.419,'#512519',.306)
      for(let i=2;i>=0;i--)for(const d of i?[1,-1]:[1]){
        disk(p,.164*i*d,.405,.048*(2-i),.223,.419-.046*i,shade(c,1-i*.213))
        disk(p,.164*i*d,.423,.049*(2-i)+.016,.186,.394-.046*i,c)
      }
      patch(p,.162,.773,.123,leaf(.325,.494),pea).rotation.z=-1.366
    }
  })
  inFrame(g,x,y,z,k)
}
function garland(s){
  for(const d of sides){
    const points=Array.from({length:13},(_,j)=>s.sight((d>0?.846:.154)+.0244*(j-6),-.026+.091*sin(j*pi/12),.272))
    for(let i=0;i<12;i++){
      const a=points[i],b=points[i+1]
      cord(s,'straw '+d+'/'+i,a,b,.026,'#794027')
      const flag=s.use('flag '+d+'/'+i,g=>patch(g,0,0,0,[[-.126,0],[.126,0],[0,-.303]],[red,gold,'#268b89',rose,milk][i%5]))
      flag.position.lerpVectors(a,b,.5)
      flag.rotation.set(-.18+.421*sin(s.now*3.271+.386*d*i),.188*cos(s.now*2.71+i),Math.atan2(b.y-a.y,b.x-a.x))
    }
  }
}

function bush(s){
  const {t,at,step,beat,progress,sight,now}=s
  const mid=sight(.474,.89,.117)
  const rustle=beat(2,.112,.863,.254)
  const lift=progress(3,1.17,.112)
  const up=arc(lift),spring=ease(lift,0,1)
  const g=s.use('behind the hedge',g=>{
    for(let r=0;r<3;r++){
      const c=['#385c25','#587b2d','#8eaa44'][r]
      const a=group(g,0,0,.083*r)
      patch(a,0,0,0,soft([[-1.687,-.101],[-1.654,.181],[0,2.51-.513*r],[1.353,.616],[1.66,.158],[1.677,-.143]],1),c)
      for(let i=-6;i<=6;i++){
        const x=.222*i,y=.176+(1.636-.528*r)*cos(i*.245)
        disk(a,x,y,0,.346+.071*cos(i*2.263),.318+.082*sin(i*2+r),c)
        patch(a,x,y,.062,leaf(.209,.371),shade(c,i%2?.74:1.373)).rotation.z=sin(i*2.743+r)
      }
    }
  })
  inFrame(g,mid.x,floor,.275,1.03)
  const shiver=rustle*.058+up*.093
  g.children.forEach((m,i)=>m.rotation.z=shiver*sin(now*23.77+i))
  const dog=s.actor('b',mid.x+3.311*spring,-1.029+1.819*spring,mix(.121,1.346,spring),floor+2.382*up)
  dog.scale=1.418
  dog.y+=rustle*(.18+.091*cos(16.01*t))
  dog.earsUp=rustle+up
  dog.fly+=up
  dog.bark=rustle*(.52+.457*cos(13.3*t))
  dog.joy+=.747*up
  const turn=step(3,.914,1.47)
  dog.yaw-=2.29*turn
  dog.focus+=.638*up-.2*turn
  const call=beat(3,.433,.846)
  dog.nod-=.23*call
  dog.ready=call*.925
  dog.reachUp=.523*call
  jump(dog,progress(3,.913,2.213),.228)
  const exit=step(3,1.63,3.864)
  if(exit)go(dog,1.576,1.767,exit,-1.243)
  const p=sight(.122,.806,-1.183)
  for(let i=0;i<6;i++){
    const x=p.x+.215*(i-3)
    const q=s.use('garden gate '+i,g=>{
      patch(g,0,0,0,[[-.096,0],[.096,0],[.096,.938],[0,1.084],[-.096,.938]],'#ffdda7')
      disk(g,0,.691,.033,.026,.03,mud)
    })
    inFrame(q,x,floor,-.72)
    if(i%2)flower(s,'pickets '+i,V(x,floor,-1.152),1.371,'cosmos',i===3?'#f395a2':'#e45956',1,1)
  }
  for(const h of [.336,.81])cord(s,'plank '+h,V(p.x-.806,h,-.823),V(p.x+.646,h,-.823),.146,wood)
  if(lift>0&&lift<1){
    for(let j=0;j<6;j++){
      const q=s.use('shaken leaves '+j,g=>patch(g,0,0,0,leaf(.156,.283),j%2?pea:spruce))
      inFrame(q,mid.x+(.513+.291*j)*spring*cos(3*j+.143),1.713+up*(1.372+.13*j)-.697*spring,.644,Math.sqrt(up),sin(j+.11)*3.14*lift)
    }
  }
}

function rafters(s){
  const {now:t,step,sight,at,progress,beat}=s
  garland(s)
  pumpkins(s,...sight(.072,.979,3.287).toArray(),1.258)
  // Follow the sloping eave. Both hind paws leave the trim before the
  // body begins to roll forward. On landing the shoulders dip first.
  const p=sight( .654,.274,-1.414),q=sight(.632,.813,.327)
  const e=sight(.587,.211,-1.438),f=sight(.687,.344,-1.438)
  cord(s,'roof tile',e,f,.102,'#5f2c18')
  const watch=beat(2,.2,.922)
  const u=progress(3,1.083,.846),bounce=arc(u),crouch=beat(3,.129,.236,.178),light=step(3,.819,.847)
  const w=step(3,.759,2.469)
  const x=mix(p.x,q.x,u)+.627*bounce
  const cat=s.actor('a',x,mix(p.z,q.z,u),-1.129)
  cat.scale=mix(1.119,1.49,u)
  cat.y=mix(p.y,floor,u*u)+.663*bounce
  cat.sit=.94*(1-step(3,.441,.317))
  cat.call=.912*watch
  cat.earsUp=watch
  cat.down+=.133*crouch+.163*pulse(t,at(3)+1.931,at(3)+1.976,.197)
  cat.nod+=.413*(1-w)+.263*bounce-.316*watch
  cat.tilt+=.159*sin(6.53*t)*watch
  cat.fly=bounce;cat.lean+=.395*bounce
  cat.roll=.217*bounce
  cat.focus+=.134*sin(t*4.79)*watch-.24*w
  if(w)go(cat,q.x-.529,.482,w,-1.382)
  cat.sunlight=.093+.907*light
  const m=s.use('landing shadow',g=>disk(g,0,0,0,.631,.216,'#81943c'))
  inFrame(m,cat.x,floor+.021,cat.z,Math.max(.001,ease(u,.57,1)))
  m.rotation.x=-1.438
}
function shadeTabby(cat){
  const a=cat.obj
  if(!a.shadowInBarn&&cat.sunlight===undefined)return
  if(!a.shadowInBarn){
    const paint=a.shadowInBarn=[]
    a.root.traverse(m=>{
      if(!m.isMesh)return
      const copy=mat=>{
        if(!mat.color)return mat
        const p=mat.clone()
        paint.push({p,c:p.color.clone()})
        return p
      }
      m.material=Array.isArray(m.material)?m.material.map(copy):copy(m.material)
    })
  }
  for(const {p,c} of a.shadowInBarn)p.color.copy(c).multiplyScalar(cat.sunlight??1)
}

function den(s){
  const {t,progress,sight,step,beat}=s
  const p=sight(.488,.695,-1.316)
  const ear=beat(2,.201,.679,.27)
  const u=progress(3,.898,.603),rise=ease(u,0,.663)
  const w=step(3,1.553,1.488)
  const v=sight(.647,.852,.779)
  const m=s.actor('f',p.x+(.214+(v.x-p.x-.214)*u)*u,mix(p.z,v.z,u),.24+1.014*u)
  m.scale=mix(1.197,1.719,u)
  m.y=mix(p.y-.746,floor,u)+1.366*arc(u)+.34*ear
  m.earsUp=ear+.371*arc(u)
  m.nod+=.209*ear
  m.fly=arc(u)
  m.surprise+=arc(u)
  m.focus+=.107*sin(11.6*t)+.316*ear
  m.tilt+=.179*ear
  if(w)go(m,2.964,1.131,w,.296)
  if(u<.891)foreground(s,'lip of den',[[0,.747],[.39,.718],[.454,.692],[.488,.683],[.536,.699],[.617,.735],[1,.798],[1,1],[0,1]],-1.074)
  const shadow=s.use('mouse tunnel',g=>{
    patch(g,0,0,0,soft([[-.39,0],[-.312,.281],[-.157,.394],[.068,.417],[.313,.279],[.367,0]],2),'#372115')
    for(let j=0;j<10;j++){
      const a=j*pi/9
      const r=.083+.037*cos(j*4.87)
      disk(g,.392*cos(a),.41*sin(a),.061,r,r*.831,j%2?mud:'#815029')
    }
  })
  inFrame(shadow,p.x,p.y,p.z-.247,1.137)
  clods(s,'scuff',p.x,p.z+.5,progress(3,.62,.558),1.012,.763)
  const grass=sight(.041,1.016,1.78)
  sod(s,'wild growth',...grass.toArray(),.924)
}

// A single round-ended board. Grandfather has the left end for cutting
// and Grandmother brings the black pot to the right, between the guests.
function trestle(s){
  const g=s.use('kitchen table',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#99502b',[[.556,1.311,.574],[.64,1.379,.677],[.758,1.368,.679]])
    fold(g,0,0,0,'#b7683d',[[.747,1.394,.697],[.814,1.39,.691]])
    for(const d of sides)for(const z of sides){
      const foot=group(g,1.021*d,0,.29*z)
      fold(foot,0,0,0,wood,[[0,.083],[.149,.069],[.413,.111],[.512,.143],[.552,.091],[.61,.139]])
    }
    for(const d of sides)trim(g,d*.576,.483,.409,1.114,.171,'#743a21')
    block(g,0,.359,0,2.057,.108,.093,'#6e391e')
  })
  inFrame(g,s.farm?s.farm.porch-s.farm.a:0,floor,.346+(s.farm?s.farm.patio-s.farm.b:0))
}
function soup(s,key,p,k,pot,fill=1,hot=0,yaw=0){
  const g=s.use('soup '+key,g=>{
    const fold=folds(s.H)
    const c=pot?'#39313b':'#fff4dc',rim=pot?'#564b53':'#fffcf1'
    fold(g,0,0,0,c,[[0,.343],[.06,.466],[.132,.517],[.257,.607],[.53,.648],[.584,.639]])
    fold(g,0,.573,0,rim,[[0,.658],[.058,.657]])
    if(pot){
      for(const d of sides){
        const bail=bentStrip(fold,g,'#3b3740',12,()=>.049)
        bail(V(d*.552,.344,0),V(d*.947,.464,0),V(d*.879,.674,0),V(d*.581,.535,0))
      }
    }else{
      fold(g,0,.011,0,'#dbb187',[[0,.371],[.047,.436]])
      fold(g,0,.441,0,'#edbc75',[[0,.646],[.017,.646]])
    }
    disk(g,0,.634,0,.603,.599,pot?'#221b25':'#ecdbc0').rotation.x=-pi/2
    const stock=group(g,0,.648,0)
    disk(stock,0,0,0,.598,.591,pot?'#ffdf99':'#ffc251').rotation.x=-pi/2
    for(let i=0;i<14;i++){
      const h=Math.sqrt(i/14)*.513,a=i*2.399
      const x=cos(a)*h,z=h*sin(a)
      if(i%3===0){
        const sprig=group(stock,x,.024,z)
        sprig.rotation.set(-1.389,a,0,'YXZ')
        for(const j of [-1,0,1])patch(sprig,0,-.057,0,leaf(.062,.133),pea).rotation.z=j*.743
      }else{
        const carrot=i%3===1,r=carrot?.137:.159
        const chop=block(stock,x,-.026,z,r,.083,carrot?.073:r,carrot?'#f47125':'#fffeed')
        chop.rotation.set(.133*cos(i),a,.158*sin(i))
      }
    }
    return {stock}
  })
  inFrame(g,...p.toArray(),k,0,yaw)
  const stock=g.userData.parts.stock
  stock.visible=fill>.014
  stock.scale.setScalar(Math.sqrt(Math.max(.001,fill)))
  stock.rotation.y=hot*(1.741+.114*cos(s.now*5.31))
  stock.position.y=.648+.013*hot*sin(s.now*7.31)
  if(hot>0){
    const vent=g.localToWorld(V(0,.68,0))
    steam(s,'turnip soup '+key,vent,hot*k*.784,.661*k,1.393,milk,pot?3:2)
    if(pot){
      const beads=s.use('simmer',g=>{
        for(let j=0;j<8;j++)disk(g,0,0,0,.049,.049,'#fff6d8')
      })
      inFrame(beads,...vent.toArray(),k)
      beads.children.forEach((b,j)=>{
        const u=(s.now*1.684+.38*j)%1
        b.position.set(.318*cos(2.39*j),.226*u+.023,.332*sin(2.39*j))
        b.scale.setScalar(hot*Math.sqrt(arc(u)))
      })
    }
  }
  return g
}
function slice(s,d,cut,put){
  const {now:t,step,progress,at}=s
  const board=s.use('cutting board',g=>{
    block(g,0,0,0,.968,.061,.579,'#d58d4e')
    for(let j=-2;j<=2;j++)trim(g,.169*j,.031,.293,.031,.047,'#b46d39')
  })
  const scoop=step(2,.76,5.082)-step(3,.726,.267)
  const bowlSide=.285
  const edge=V(-.738+.414*scoop,.903+.494*scoop,.331)
  const set=s.farm?step(1,1.249,1.632):1
  inFrame(board,...edge.toArray(),set,-.22*scoop)
  const touch=step(2,.549,4.297)-step(3,.519,1.039)
  if(touch){
    for(const side of sides)grasp(d,side,board.localToWorld(V(.174*side,.019,-.214)),touch)
    d.obj.pose(s.now,d)
  }
  const fold=folds(s.H)
  for(let i=0;i<4;i++){
    const u=i===3?0:progress(2,.473,1.263+.72*i)
    const part=s.use('turnip slice '+i,g=>{
      const m=group(g)
      m.rotation.z=pi/2
      const end=i===0||i===3
      const a=i===0?.102:i===3?.217:.198
      const b=i===3?.114:i===0?.202:.21
      fold(m,0,0,0,milk,[[-.077,a,a],[-.034,mix(a,.212,.681)],[.031,mix(b,.22,.822)],[.077,b,b]])
      disk(m,.121,0,.03,.065,.078,plum).rotation.y=1.266
      return m
    })
    const fall=progress(2,.461,5.662+.141*i)
    const a=board.localToWorld(V(.219-.147*i+.055*ease(u,0,1)+.178*scoop,.216-.053*u,.011+.079*u))
    a.lerp(V(bowlSide,1.19,.384),fall)
    a.y+=.071*arc(u)+.184*arc(fall)
    inFrame(part,...a.toArray(),set*(.93-.138*scoop)*(1-.99*ease(fall,.623,1)),-.667*ease(u,0,1)+1.929*fall-.22*scoop)
    part.visible=fall<.959
  }
  const blade=s.use('kitchen chopper',g=>{
    trim(g,0,0,0,.076,.34,'#592e1c',.17)
    disk(g,0,.031,.038,.016,.016,gold)
    patch(g,0,-.181,0,soft([[-.039,.096],[.292,.052],[.293,-.156],[-.057,-.151]],1),'#b3b5ae',(o,e,r,l)=>{
      l('#fff7dc',.026,[-.036,-.123],[.267,-.126])
    })
  })
  if(s.farm)put+=1-step(2,.717,-.457)
  const hand=wrist(d,1)
  hand.lerp(V(-.811,.937,.771),put)
  inFrame(blade,...hand.toArray(),1.023*set,.182*(1-cut)-1.546*put,-1.144*(1-put))
  blade.rotation.x=-1.48*put
}
function serve(s,o,i,wait,sip,k){
  // Every guest gets a bowl sized to their palms or forepaws.
  const human=o.obj.human
  const side=o.x<0?1:-1
  const center=between(o)
  const r=(human?.387:i===5?.326:.341)*k
  center.y-=(human?.216:.184)*k
  const v=ease(wait,0,1)
  const start=V(.338,1.476,.473)
  start.lerp(center,v)
  start.y+=arc(v)*(1.2-.092*(i%3))
  start.z+=.539*arc(v)
  if(wait>.004){
    const g=soup(s,o.ch,start,r*(.71+.29*v),false,1-.177*sip,.733*(1-sip),o.yaw)
    g.rotation.x=-.282*sip
  }
}
function feast(s){
  const {t,at,progress,step,now,beat}=s
  if(!s.farm){
    garland(s)
    pumpkins(s,...s.sight(.931,.974,3.076).toArray(),1.167)
    trestle(s)
  }
  const night=s.plate==='tn_lb_feast_night'
  const heat=step(3,.839,-.062)
  const serving=step(5,2.577,-.261)
  const potUp=step(2,1.179,3.693)
  const tool=step(2,.785,3.262)
  const stir=beat(3,.059,.922,.449)
  const by=at(2)
  let cut=0
  for(const dt of [1.263,1.983,2.703])cut+=pulse(t,by+dt-.02,by+dt+.029,.274)
  for(let i=0;i<6;i++){
    const [x,z,scale,yaw]=s.farm?places[i]:[
      [-.773,-.151,1.057,.197],[.587,-.173,1.071,-.277],[-3.719,.844,1.109,.871],
      [-2.379,.587,1.153,.791],[2.069,.446,1.214,-.817],[3.346,.956,1.604,-.982]
    ][i]
    const left=x<0?1:-1
    const dest=yaw
    const join=step(1,2.138,-.323+.136*i)
    const o=s.actor(line[i],x-left*(i<2?1.04:2.336),z-1.146,left*.537)
    o.scale=scale
    go(o,x,z,join,dest)
    const k=o.size*o.scale
    const wait=progress(5,.749,.084+[2,3,0,1,4,5][i]*.397)
    const reach=step(5,.638,-.192+[2,3,0,1,4,5][i]*.397)
    const sniff=beat(4,.156+.047*i,.614+.037*i,.536)
    const sip=step(6,.76,.071+.138*i)*(1-step(6,.712,1.704+.091*i))
    o.nod+=.121*sniff+.184*reach+.134*sip
    o.tilt+=.077*sniff*sin(now*3.641)
    o.focus+=left*.23*(1-reach)
    o.lean+=.173*sniff
    if(i===0){
      const lift=step(2,.874,-.468)
      o.nod+=.398*beat(2,0,.94)
      o.lean+=.133*cut+.089*lift*(1-tool)
      const piece=step(2,.398,1.44)+step(2,.394,2.156)
      grasp(o,1,V(-.589-.152*piece,1.558-.286*cut,.177),lift*(1-tool))
      arm(o,-1,.259,.973,.355,lift*(1-tool),'hold')
      const leanIn=step(2,.753,5.061)-step(3,.727,.263)
      if(leanIn){
        o.twist=.116*leanIn
        o.x+=.104*leanIn
        o.lean+=.167*leanIn
        o.focus+=.299*leanIn
      }
      s.after(()=>slice(s,o,cut,tool))
    }else if(i===1){
      const lift=step(2,.678,3.009)-step(2,.491,5.557)
      o.nod+=.207*lift+.141*stir
      const settle=step(2,.684,4.53)
      const chef=step(3,1.176,-.851)
      const show=step(2,.573,3.256)
      const take=step(2,.983,3.544)
      const pot=V(.589-.295*settle,.431+.468*take+.159*arc(take),.128+.191*settle)
      bend(o,(1-take)*lift,.796)
      o.x-=.113*settle
      o.z+=.084*settle
      if(chef)go(o,1.07,-.091,chef,-.416)
      o.twist=-.233
      for(const d of sides)grasp(o,d,V(pot.x+.504*d,pot.y+.354,pot.z),lift)
      const r=s.cast.c
      arm(r,-1,.386+.075*sin(t*4.8),1.317,.409,stir,'hold')
      s.after(()=>{
        if(show>0)soup(s,'cauldron',pot,.69*show,true,heat,heat)
        if(stir>.01){
          const m=s.use('stirring spoon',g=>spoon(g,'#b56323',true))
          const grip=wrist(r,-1)
          const target=V(.318+.122*sin(t*4.61),1.313,.362+.107*cos(t*4.61))
          const l=grip.distanceTo(target)
          axis(m,grip,target)
          m.scale.set(stir*.698,l/.44,stir*.698)
        }
      })
    }else{
      o.lean+=.174*beat(2,.223,.882)
      o.nod+=.117*sin(8.721*t)*beat(2,.224,.443)
      o.focus+=.107*cos(4.66*t)
      o.joy+=.894*sniff
      if(i===3||i===4)o.sit=(s.farm?step(2,.637,-.457+.079*i):step(1,.548,.86+.239*i))*(1-reach)
    }
    if(reach>.001){
      if(i<3){
        both(o,.182,1.003+.301*sip,.426-.078*sip,reach,'hold')
      }else{
        o.ready=reach
        const m=i===5
        both(o,.153,m?.637+.147*sip:.952+.333*sip,m?.341:.381,reach,'hold')
      }
    }
    o.joy+=sip*.913+(s.farm?s.farm.dark*.428:night?.428:0)
    if(wait)s.after(()=>serve(s,o,i,wait,sip,k))
  }
}
