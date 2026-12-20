import {forepaws,followWrist} from './paws.js?v=tales29'
// Each role is cast from its own v3w sheet. Two foxes can have different skeletons.
import {formed} from './formed.js?v=tales29'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {paperKit} from '../../cast/paper.js'
import {V,group,disk,patch,trim,oval,soft,petal,inks,ink,wood,fern,rose,red,ivory,gold,shade,sides,sin,cos,has} from './paper.js?v=tales29'
import {expression} from './people.js?v=tales29'
import {pigment} from './markings.js?v=tales29'
export const upright=new Set([
  'beauty_beast.beast','goldilocks.dad','goldilocks.mom','goldilocks.baby',
  'three_pigs.mom','three_pigs.piga','three_pigs.pigb','three_pigs.pigc',
  'wolf_goats.mom','sunmoon.tiger','byeoljubu.squirrel',
  'byeoljubu.rabbit','rabbit.rabbit','turnip.mouse','cinderella.mouse','cinderella.driver','cinderella.footman'
])
export function playerAnimal(H,spec,pigPattern){
  const {id,kind:k,name,size}=spec
  const bear=k==='bear',pig=k==='pig',goat=k==='goat',tiger=k==='tiger',bunny=k==='rabbit',mouse=k==='mouse'
  const c=tiger?'#f68c28':pig?'#fca49e':pigment(spec)
  const beast=k==='beast'
  const court=id==='byeoljubu'
  const toe=court&&bunny?'#623820':tiger?'#ffe0ac':pig?'#a74555':goat?'#492932':c
  const apron=name==='mom'||has(name,'pigb pigc')
  const cloth=pig?(name==='pigb'?'#418cc2':red):goat?'#ac2933':'#ef7831'
  const length=beast?.561:tiger?.512:goat?.486:bear?name==='baby'?.454:.482:pig?name==='mom'?.462:.438:mouse?.402:bunny?.426:.441
  const radius=beast?.494:goat?.469:bear?.444:pig?.442:tiger?.459:.423
  const rig=paperBody(H.scene,name,size,{hip:.41,stance:.172,ankle:.093,thigh:.166,shin:.157,shoulder:beast?.364:.341,shoulderY:1.01,shoulderZ:.081,upper:length*.527,fore:length*.473,step:.253,swing:.196,footRoll:.39})
  const {body,limbs,root}=rig,K=paperKit(H,{T:.021,ppu:160})
  const wrap=(p,n,col,rows)=>K.tube(n,rows.map(([y,w,d,x,z])=>[y,w,d,.77*Math.min(w,d),x,z]),{parent:p,tint:col,capBottom:true,capTop:true})
  const h=group(body,0,1.467,.047),ears=[]
  if(pig&&pigPattern){
    const {tail,face,muzzle}=pigPattern({rig,h,ears,wrap,name})
    return perform({rig,h,tail,face,ears,radius,size,muzzle})
  }
  const cream='#ffdfa8'
  wrap(body,'tummy',apron?cloth:c,[[.287,.219,.181],[.395,.382,.268],[.643,.427,.307],[.864,.389,.282],[1.053,.298,.207],[1.188,.183,.163]])
  if(apron){
    const pocket=name==='mom'?ivory:shade(cloth,.88)
    patch(body,0,.405,.318,soft([[-.239,.266],[.239,.266],[.202,.048],[0,-.014],[-.213,.045]]),pocket,(o,a,r,l)=>{
      for(let j=-3;j<=3;j++)l('#813920',.008,[j*.054,.216],[j*.054+.031,.216])
    })
    for(const s of sides){
      trim(body,s*.219,.905,.252,.108,.374,cloth,-s*.171)
      disk(body,s*.204,.786,.308,.043,.042,gold)
      if(name==='mom')for(let j=0;j<=3;j++)disk(body,s*(.033+j*.077),.408,.321,.046,.031,pocket)
    }
    if(name==='mom'&&pig){
      patch(body,0,.367,.312,soft([[-.364,0],[-.312,.22],[-.232,.58],[.226,.58],[.344,.253],[.36,.027]],2),ivory,(o,a,r,l)=>{
        l('#deaa8e',.021,[-.195,.259],[.008,.202],[.191,.267])
      })
      for(const d of sides)trim(body,.234*d,.962,.237,.093,.289,ivory,-.16*d)
    }
  }else if(!pig&&!tiger&&!beast&&!court)disk(body,0,.661,.303,.279,.323,bear?cream:ivory)
  for(const {arm,leg,hand,foot,s} of limbs){
    for(const chain of [arm,leg]){
      const w=chain===arm?(beast||bear?.114:mouse?.082:.096):.128
      for(const [p,l] of [[chain.base,chain.upper],[chain.joint,chain.lower]]){
        const tip=chain===arm&&p===arm.joint?.702:.881
        wrap(p,'fold',c,[[-l-.038,w*tip,w*.651],[-l+.021,w*.898,w*.787],[-l*.54,w,w*.901],[.023,w*.931,w*.837],[.064,w*.68,w*.584]])
      }
    }
    hand.scale.setScalar(mouse?.766:pig||bunny?.863:bear?.94:1)
    const tip=goat||tiger||court&&bunny?toe:c
    if(tiger){
      for(const p of [arm.base,arm.joint,leg.base]){
        patch(p,0,0,.113,[[-.103,-.021],[.122,-.109],[-.068,-.102]],'#512e21')
      }
    }
    disk(hand,0,0,.045,.116,.136,tip,(o,a,r,l)=>{
      for(const d of sides)l(shade(tip,.52),.011,[.033*d,-.051],[.042*d,-.107])
    })
    disk(hand,s*.081,.043,.064,.054,.066,tip)
    wrap(foot,'paw',toe,[[0,.118,.13],[.054,.153,.164],[.151,.123,.101]]).position.z=.041
    disk(foot,0,.076,.172,.129,.074,toe,(o,a,r,l)=>{for(const d of sides)l(shade(toe,.6),.013,[.03*d,-.032],[.038*d,.009])})
    if(pig)disk(hand,0,-.064,.093,.103,.073,toe,(o,a,r,l)=>l('#712331',.014,[0,-.079],[0,-.035]))
    const ear=group(h,s*.357,.263,pig?.131:-.035);ears.push(ear)
    const ew=mouse?.236:bunny?.121:.162,eh=bunny?.365:goat?.246:.164
    if(tiger){
      disk(ear,0,.105,.012,.144,.154,'#573021',o=>o('#ffe0ae',0,.006,.079,.09))
      continue
    }
    if(goat){
      ear.position.set(s*.344,.184,.061)
      ear.scale.x=s
      const lop=soft([[-.103,.099],[.089,.163],[.226,.064],[.476,-.129],[.455,-.248],[.304,-.337],[.174,-.31],[.011,-.122]])
      patch(ear,0,0,0,lop,ivory)
      patch(ear,.031,-.039,.026,lop,'#f3a08d').scale.set(.838,.706,1)
      const horn=soft([[.044,.184],[.067,.47],[.243,.654],[.45,.658],[.541,.531],[.382,.571],[.257,.488],[.221,.279]],1)
      const side=group(h,0,0,.013);side.scale.x=s
      patch(side,0,0,0,horn,'#c89359',(o,a,r,l)=>{
        for(let j=0;j<4;j++)l('#895735',.017,[.064+.065*j,.424+.103*j],[.223+.074*j,.382+.061*j])
      })
      continue
    }
    if(pig){
      const flap=soft([[-.115,-.025],[-.083,.104],[.061,.143],[.223,.056],[.219,-.101],[.069,-.121]],1)
      patch(ear,0,0,0,flap,c)
      patch(ear,0,0,.04,soft([[-.033,.113],[.128,.137],[.251,.035],[.127,-.155],[.063,-.106]],1),'#f88c91')
      ear.scale.x=s
      continue
    }
    const shape=oval(0,eh*.61,ew,eh)
    patch(ear,0,0,0,shape,c)
    patch(ear,0,.016,.032,shape,court||bear?cream:rose).scale.set(.61,.64,1)
    if(court&&bunny){
      ear.position.x=s*.191
      patch(ear,0,.444,.027,soft([[-.098,.014],[0,.162],[.092,.068],[.061,-.051]],1),toe)
    }

  }
  if(bear||pig){
    const shape=soft([[0,.432],[.26,.397],[.477,.251],[.538,.045],[.516,-.154],[.405,-.315],[.194,-.402],[-.19,-.402],[-.405,-.315],[-.516,-.154],[-.538,.045],[-.477,.251],[-.26,.397]],2)
    formed(h,shape,c,o=>{
      for(const d of sides)o(pig?'#ec837a':'#eb966b',d*.313,-.094,.063,.053)
      if(bear)o('#ffe2bc',0,-.132,.181,.146)
    },.302)
    if(bear)disk(h,0,-.079,.309,.068,.046,'#46241d')
    else disk(h,0,-.081,.313,.134,.084,'#e87576',o=>{
      for(const d of sides)o('#963d47',d*.046,0,.021,.032)
    })
  }else{
    const jaw=mouse?.269:bunny?.374:.34,w=mouse?.483:tiger?.551:.519
    formed(h,soft([[0,.432],[.282,.387],[.447,.26],[w,.082],[w,-.13],[jaw,-.338],[.16,-.396],[0,-.41],[-.16,-.396],[-jaw,-.338],[-w,-.13],[-w,.082],[-.447,.26],[-.282,.387]],2),c,(o,a,r,l)=>{
      for(const d of sides){
        o(tiger?'#de7132':'#f29c86',d*.307,-.089,.082,.056)
        if(tiger){
          for(let j=0;j<3;j++)l('#60321f',.037,[d*(.368+.043*j),.222-.098*j],[d*(.296+.034*j),.174-.089*j])
          l('#60321f',.038,[d*.118,.387],[d*.08,.236])
          o('#ffdfa1',d*.193,-.205,.264,.131,.235*d)
        }
      }
      o(tiger?'#ffdfa1':beast?'#f5c277':ivory,0,-.149,bunny?.179:.198,.139)
      if(tiger)l('#60321f',.042,[0,.413],[0,.159])
      if(mouse||bunny)for(const d of sides)for(const j of sides)l('#985840',.009,[d*.115,-.132],[d*.352,-.133+.059*j])
    },.302)
    if(!goat)disk(h,0,-.081,.303,bunny?.04:.054,.035,mouse||bunny?rose:ink)
  }
  if(goat){
    patch(h,0,.387,.244,soft([[-.229,-.071],[-.044,.119],[.203,.044],[.293,-.141],[.061,-.06],[.071,-.161]],1),ivory)
    disk(h,0,-.096,.301,.071,.046,'#ed8d8c')
    if(name!=='mom'){
      const wool={kid:'#ad493e',two:'#355e87',three:'#ba7612',four:'#428679',five:'#935584',six:'#778b3d',seven:'#2e7696'}
      const c=wool[name]
      wrap(body,'knitted vest',c,[[.365,.406,.301],[.487,.459,.313],[.663,.442,.318],[.849,.408,.291],[1.042,.315,.236],[1.12,.261,.195]])
      patch(body,0,.83,.318,soft([[-.233,.071],[0,.017],[.233,.069],[.114,-.118],[0,-.143],[-.119,-.111]]),ivory)
      for(const y of [.62,.49])disk(body,0,y,.324,.036,.037,gold)
      for(const ear of ears)ear.scale.multiplyScalar(.799)
    }else{
    patch(h,0,-.293,.239,soft([[-.124,.035],[.083,.054],[.187,-.188],[.034,-.164],[-.001,-.235],[-.059,-.109],[-.17,-.144]],1),ivory)
    wrap(body,'wine apron',cloth,[[.214,.57,.397],[.32,.564,.381],[.659,.421,.324],[.836,.322,.301]])
    patch(body,0,.279,.404,soft([[-.226,.191],[.227,.191],[.203,.026],[0,-.037],[-.168,-.016]],2),ivory)
    }
  }
  const face=H.printFace?H.printFace(h,{name,kind:k,animal:true,height:.013,depth:.302,spread:mouse?.165:bunny?.185:.194,lip:-.18})
    :expression(h,.283,mouse?.174:bunny?.192:.208,.008,k,true)
  if(bear&&name==='mom')patch(h,.353,.244,.279,petal(5,0,0,.135,.13,.2),rose,o=>o(gold,0,0,.046))
  if(name==='dad'||name==='pigc'){
    for(const s of sides)disk(body,s*.103,1.066,.259,.109,.08,red).rotation.z=s*.34
    disk(body,0,1.066,.291,.057,.06,shade(red))
  }
  if(name==='baby'||id==='rabbit'||name==='piga'){
    const dye=bear?inks.olive:pig?gold:red
    trim(body,0,1.057,.248,.675,.128,dye)
    trim(body,.263,.93,.297,.125,.321,dye,.24)
  }
  if(name==='piga'){
    const cap=group(h,.074,.424,.047)
    cap.rotation.z=.164
    disk(cap,0,0,0,.389,.271,'#f2c36f').rotation.x=-1.434
    wrap(cap,'straw hat','#eaae52',[[0,.231,.183],[.102,.183,.141],[.146,.137,.112]])
    wrap(cap,'ribbon','#be6839',[[.028,.227,.184],[.074,.21,.166]])
  }
  if(name==='mom'&&pig){
    const scarf=group(h,0,.352,.091)
    patch(scarf,0,0,0,soft([[-.39,-.066],[-.263,.128],[0,.165],[.266,.104],[.399,-.06]],1),red)
    for(const i of [-1,1])disk(h,-.473,.124+i*.069,-.011,.179,.072,'#b03538').rotation.z=.543*i
  }
  if(name==='pigc'){
    const cap=group(h,-.067,.421,.018);cap.rotation.z=-.189
    wrap(cap,'baker cap',ivory,[[0,.287,.203],[.092,.223,.173],[.149,.095,.074]])
    disk(cap,0,.006,.186,.289,.114,ivory).rotation.x=-1.307
    trim(cap,0,.097,.184,.013,.105,'#d8b688')
  }
  const tail=group(body,0,.524,-.213)
  if(court&&bunny){
    wrap(body,'waistcoat','#3a77b8',[[.549,.448,.342],[.728,.456,.352],[1.072,.336,.248],[1.172,.216,.211]])
    for(let j=0;j<2;j++)disk(body,0,.698+.207*j,.368-.029*j,.046,.048,gold)
    for(const d of sides)trim(h,d*.027,-.207,.358,.049,.081,ivory)
    disk(tail,0,-.083,-.131,.181,.169,ivory)
    disk(body,0,.447,.274,.249,.131,cream)
  }
  if(court&&k==='squirrel'){
    patch(tail,0,0,0,soft([[-.023,-.059],[-.821,-.261],[-1.073,.067],[-.824,.657],[-1.11,1.28],[-1.696,.903],[-1.508,1.697],[-.768,1.809],[-.384,1.388],[-.718,.693],[.021,.229]],2),c,(o,a,r,l)=>{
      l(wood,.127,[-.412,.119],[-.729,.46],[-.596,1.148],[-.89,1.556],[-1.33,1.363],[-1.267,1.025])
    },-.509)
    for(const d of sides)disk(body,d*.111,.727,.275,.127,.284,ivory)
  }
  if(tiger||k==='squirrel'&&!court||mouse){
    const w=mouse?.036:tiger?.092:.221
    patch(tail,0,0,0,soft(tiger?[[-.062,.031],[-.697,-.267],[-1.124,-.088],[-1.137,.621],[-.953,.652],[-.898,.443],[-.929,.086],[-.583,-.056],[-.084,.184]]:[[-.083,0],[-.552,-.23-w],[-.879,-.07-w],[-1.045,.64],[-.71,.304+w],[-.492,.031+w],[.053,.168]],2),c,(o,a,r,l)=>{
      if(tiger){r(ink,-1.24,.489,.44,.25);for(let j=0;j<4;j++)l(ink,.076,[-.818,j*.163-.146],[-1.193,j*.163-.09])}
    })
  }
  if(id==='cinderella'&&name!=='mouse'){
    const lizard=k==='lizard'
    const cloth=lizard?'#235843':'#c93932'
    wrap(body,'coat',cloth,[[.347,.417,.302],[.737,.46,.317],[1.046,.349,.244],[1.164,.237,.198]])
    patch(body,0,.62,.342,[[-.194,-.269],[-.106,.239],[-.209,.548],[.201,.546],[.114,.231],[.192,-.269]],ivory)
    for(let i=0;i<3;i++)disk(body,0,.566+.154*i,.375,.036,.033,gold)
    for(const d of sides){
      trim(body,.218*d,.872,.311,.051,.527,gold,-d*.397)
      disk(body,d*.116,1.089,.302,.139,.087,ink)
      for(const {arm,s} of limbs)if(d===s)wrap(arm.base,'coat sleeve',cloth,[[-arm.upper-.019,.109,.129],[.074,.167,.174]])
    }
    if(!lizard){
      wrap(h,'top hat',inks.navy,[[.337,.376,.284],[.467,.398,.362],[.885,.505,.413]])
      disk(h,0,.331,0,.627,.409,inks.navy).rotation.x=-1.489
      trim(h,0,.442,.399,.794,.061,gold)
      disk(h,0,.449,.433,.096,.094,gold)
    }else{
      for(const d of sides)disk(h,d*.337,.207,.116,.169,.168,fern)
      patch(tail,0,0,0,soft([[-.136,.124],[-.701,-.219],[-1.077,-.187],[-1.437,.299],[-1.466,-.164],[-1.003,-.429],[-.672,-.457],[-.021,-.199]],1),c)
    }
  }
  if(beast){
    const dye='#172e57'
    for(const d of sides){
      const arm=limbs[d<0?0:1].arm
      wrap(arm.base,'cream shirt',ivory,[[-.288,.134,.126],[-.133,.174,.173],[.063,.158,.158]])
      wrap(arm.joint,'cuff',ivory,[[-.122,.137,.144],[.028,.146,.128]])
      for(let i=0;i<3;i++)disk(arm.end,d*.053*(i-1),-.091+.012*i,.113,.043,.078,c)
    }
    wrap(body,'vest',dye,[[.519,.413,.329],[.683,.469,.378],[.991,.413,.303],[1.178,.207,.208]])
    patch(body,0,.102,-.202,soft([[-.647,0],[-.489,.951],[-.369,1.212],[.29,1.196],[.503,1.034],[.701,-.003]],1),dye)
    for(const d of sides){
      trim(body,d*.131,1.016,.332,.151,.316,ivory,-.796*d)
      disk(body,d*.28,1.092,.352,.061,.058,gold)
      disk(h,d*.487,.318,.069,.127,.137,c,o=>o(ivory,0,0,.079))
    }
    for(let j=0;j<3;j++)disk(body,0,.638+j*.116,.38,.033,.033,gold)
    const locks='#65351e'
    patch(h,0,0,-.153,petal(14,0,0,.687,.668,.046),locks)
    for(let j=0;j<18;j++){
      const a=j*.349066
      const tuft=soft([[-.109,-.116],[-.149,.113],[-.019,.211],[.264,.241],[.158,.152],[.267,.106],[.137,.069],[.158,-.074]],1)
      patch(h,.488*sin(a),.441*cos(a),.192+j*.001,tuft,j%3?'#703d21':'#83482a').rotation.z=-a
    }
    for(let i=-1;i<=1;i++)disk(h,i*.145,.34+.03*i,.258,.117,.159,'#703d21').rotation.z=-.746
  }
  const disguise=tiger?group(body):null
  if(tiger){
    const band='#542d24'
    for(const s of sides){
      const side=group(h)
      side.scale.x=s
      for(let j=0;j<3;j++)patch(body,.396*s,.53+.158*j,.219,[[.013*s,.079],[-.165*s,.031],[0,-.014]],band)
    }
    const bump=group(h,.058,.414,.081)
    disk(bump,0,0,0,.129,.129,'#db5a4c',o=>o('#ffae87',-.043,.065,.051,.026,.422))
    h.userData.bump=bump
    const belly=group(body,0,.654,.301)
    wrap(belly,'rounded breast','#ffe1a2',[[-.351,.118,.068],[-.273,.231,.114],[-.037,.316,.176],[.179,.281,.128],[.309,.176,.069],[.358,.089,.041]])
    body.userData.full=belly
    wrap(disguise,'sm charcoal skirt','#51434b',[[.213,.555,.421],[.487,.491,.394],[.804,.403,.347]])
    wrap(disguise,'sm jacket','#f89493',[[.772,.455,.371],[1.071,.322,.284],[1.218,.179,.183]])
    for(const d of sides){
      trim(disguise,d*.129,1.003,.346,.073,.377,ivory,-.664*d)
      const l=limbs[d<0?0:1]
      l.sleeve=wrap(l.arm.base,'sm sleeve','#ec878b',[[-.306,.161,.148],[.055,.129,.134]])
    }
    trim(disguise,.067,.661,.438,.084,.426,'#ae394a',.197)
    trim(disguise,.094,.837,.421,.292,.083,'#ae394a',.154)
  }
  return perform({rig,h,tail,face,ears,radius,size,disguise,tiger,beast,goat,bunny})
}
// New head patterns share every footfall, hand target and costume cue.
function perform({rig,h,tail,face,ears,radius,size,disguise,tiger,beast,goat,bunny,muzzle}){
  const {root,limbs,body}=rig
  function pose(t,o){
    const {walk}=o
    const hands=sides.map(s=>[s*(o.pull?.135:.481),.968+.122*o.surprise,o.pull?.553:.454])
    const weights=[o.pull,o.pull]
    weights[o.look>0?1:0]=Math.max(o.pull,o.reach)
    root.rotation.z=o.roll
    const crouch=o.haunch||0,crawl=o.crawl||0
    const {sway,turn}=rig.pose({x:o.x,y:o.y,z:o.z,yaw:o.yaw,lean:o.lean+1.742*crawl,down:o.down+.234*crouch,roll:o.tilt||0,dist:walk.d/size,distance:walk.total/size,heading:walk.dir,
      ...forepaws(rig,o,size,radius,goat||o.disguise?.267:.177,o.hands||hands,o.weights||weights),twist:o.twist||0})
    for(const l of limbs){
      followWrist(l)
      l.leg.base.visible=!o.hideFeet
      if(l.sleeve)l.sleeve.visible=!!o.disguise
      if(o.ride){
        l.legError=l.leg.aim(l.support.clone().lerp(V(l.s*.369,.141,.089),o.ride),0)
        l.leg.end.rotateX(-.214*o.ride)
      }else if(o.seat||o.climb){
        const lift=o.climb?.5+.5*l.s*sin(o.climb):.4
        const dest=V(l.s*(o.seat?.331:.154),.115+.244*lift,.221+.064*lift)
        l.legError=l.leg.aim(l.support.clone().lerp(dest,o.seat||o.tuck||1),0)
        l.leg.end.rotateX(-(o.seat||.19)*.761)
      }
    }
    if(disguise){
      disguise.visible=!!o.disguise
      h.userData.bump.scale.setScalar(o.bump||0)
      h.userData.bump.position.set(.115,.459,.228)
      const full=o.belly||0
      body.userData.full.scale.set(1+.287*full,1+.067*full,1+.597*full)
      body.userData.full.visible=!o.disguise
      body.userData.full.position.z=.196+.074*full
    }
    h.rotation.set(-.078+o.nod-1.139*crawl+.06*o.level,-(tiger?.116:.41)*sin(turn)+.189*o.look+(o.focus||0),.061*sway+.031*sin(t*2+o.phase)+.095*o.sad,'YXZ')
    if(beast){
      if(o.lie)for(const l of limbs){
        const p=V(l.s*.178,.165,.209)
        l.legError=l.leg.aim(l.support.clone().lerp(p,o.lie),0)
        l.leg.end.rotateX(-.45*o.lie)
      }
      h.rotation.z-=(o.lie||0)*1.046
      h.rotation.y-=(o.lie||0)*.128
    }
    tail.rotation.z=.159*sin(3*t+o.phase)+.143*sway+.237*crouch
    ears.forEach((e,i)=>e.rotation.z=sides[i]*((goat?-.035:bunny?-.219:-.357)-.134*o.sad+.072*sin(t*3.2+o.phase+i)+.137*sway))
    face(t,o)
  }
  return {rig,root,head:h,muzzle,height:1.99*size,pose,quad:false}
}
