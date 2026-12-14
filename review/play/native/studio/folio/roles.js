// Each role is cast from its own v3w sheet. Two foxes can have different skeletons.
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {paperKit} from '../../cast/paper.js'
import {group,disk,patch,trim,oval,soft,petal,inks,ink,wood,rose,red,ivory,gold,shade,sides,sin,cos,has} from './paper.js?v=tales1'
import {expression} from './people.js?v=tales1'
import {pigment} from './markings.js?v=tales1'
export const upright=new Set([
  'goldilocks.dad','goldilocks.mom','goldilocks.baby',
  'witch_candy.bear','witch_candy.fox','witch_candy.rabbit','witch_candy.cat',
  'three_pigs.mom','three_pigs.piga','three_pigs.pigb','three_pigs.pigc',
  'wolf_goats.mom','sunmoon.tiger','byeoljubu.squirrel',
  'byeoljubu.rabbit','rabbit.rabbit','turnip.mouse','cinderella.mouse'
])
export function playerAnimal(H,spec){
  const {id,kind:k,name,size}=spec
  const party=id==='witch_candy',bear=k==='bear',pig=k==='pig',goat=k==='goat',tiger=k==='tiger',bunny=k==='rabbit',fox=k==='fox',mouse=k==='mouse'
  const c=party&&bear?'#ba7942':fox?'#f78329':pig?'#fca49e':pigment(spec)
  const cat=k==='cat'
  const toe=party&&bunny?red:pig?'#a74555':goat||fox||party&&bear?'#492932':c
  const apron=name==='mom'||has(name,'pigb pigc')
  const cloth=pig?(name==='pigb'?'#418cc2':red):goat?'#ac2933':'#ef7831'
  const rig=paperBody(H.scene,name,size,{hip:.41,stance:.172,ankle:.093,thigh:.166,shin:.157,shoulder:.346,shoulderY:1.01,shoulderZ:.07,upper:.257,fore:.23,step:.253,swing:.196,footRoll:.39})
  const {body,limbs,root}=rig,K=paperKit(H,{T:.021,ppu:160})
  const wrap=(p,n,col,rows)=>K.tube(n,rows.map(([y,w,d])=>[y,w,d,.77*Math.min(w,d)]),{parent:p,tint:col,capBottom:true,capTop:true})
  const h=group(body,0,1.467,.047),ears=[]
  const pumpkin=party&&bear
  const orange='#f59020',cream='#ffdfa8'
  wrap(body,'tummy',pumpkin?orange:apron?cloth:c,[[.287,.219,.181],[.395,.382,.268],[.643,pumpkin?.511:.427,.307],[.864,.389,.282],[1.053,.298,.207],[1.188,.183,.163]])
  if(pumpkin){
    for(const s of sides)disk(body,s*.171,.682,.278,.239,.357,'#df5314')
    disk(body,0,.68,.313,.192,.366,orange)
    disk(h,0,.402,.091,.266,.107,orange)
    trim(h,.022,.507,.099,.092,.121,inks.fern,-.31)
  }else if(apron){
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
  }else if(!pig)disk(body,0,.661,.303,.279,.323,bear?cream:ivory)
  for(const {arm,leg,hand,foot,s} of limbs){
    for(const chain of [arm,leg]){
      const w=chain===arm?.11:.128
      for(const [p,l] of [[chain.base,chain.upper],[chain.joint,chain.lower]]){
        wrap(p,'fold',c,[[-l-.03,w*.82,w*.77],[-l*.54,w,w],[.042,w*.94,w*.8]])
        disk(p,0,0,.039,w,w,c)
      }
    }
    const tip=fox||goat?toe:c
    disk(hand,0,0,.045,.116,.136,tip,(o,a,r,l)=>{
      for(const d of sides)l(shade(tip,.52),.011,[.033*d,-.051],[.042*d,-.107])
    })
    disk(hand,s*.081,.043,.064,.054,.066,tip)
    wrap(foot,'paw',toe,[[0,.118,.13],[.054,.153,.164],[.151,.123,.101]]).position.z=.041
    disk(foot,0,.076,.172,.129,.074,toe,(o,a,r,l)=>{for(const d of sides)l(shade(toe,.6),.013,[.03*d,-.032],[.038*d,.009])})
    if(pig)disk(hand,0,-.064,.093,.103,.073,toe,(o,a,r,l)=>l('#712331',.014,[0,-.079],[0,-.035]))
    const ear=group(h,s*.357,.263,pig?.131:-.035);ears.push(ear)
    const ew=mouse?.236:bunny?.121:.162,eh=bunny?.365:goat?.246:.164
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
    const shape=fox?soft([[-ew,-.101],[0,.428],[ew,.052],[.107,-.146]],1):oval(0,eh*.61,ew,eh)
    patch(ear,0,0,0,shape,c)
    patch(ear,0,.016,.032,shape,bear||fox?cream:rose).scale.set(.61,.64,1)

  }
  wrap(h,'face',c,[[-.402,.237,.124],[-.329,.419,.201],[-.139,.511,.246],[.072,.518,.249],[.273,.445,.209],[.391,.264,.163],[.427,.154,.111]])
  disk(h,0,0,.214,.496,.414,c)
  if(pig){
    disk(h,0,-.097,.294,.147,.092,'#e76873')
    for(const s of sides)disk(h,s*.051,-.09,.32,.024,.036,'#9f3949')
  }else{
    disk(h,0,-.136,.265,.19,.144,bear?'#ffe2bc':ivory)
    if(fox)for(const s of sides)disk(h,s*.224,-.163,.253,.222,.108,ivory).rotation.z=s*.184
    disk(h,0,-.079,.308,bear?.075:.053,bear?.053:.04,mouse||bunny?rose:ink)
  }
  if(goat){
    patch(h,0,.387,.244,soft([[-.229,-.071],[-.044,.119],[.203,.044],[.293,-.141],[.061,-.06],[.071,-.161]],1),ivory)
    disk(h,0,-.096,.329,.071,.046,'#ed8d8c')
    patch(h,0,-.293,.239,soft([[-.124,.035],[.083,.054],[.187,-.188],[.034,-.164],[-.001,-.235],[-.059,-.109],[-.17,-.144]],1),ivory)
    wrap(body,'wine apron',cloth,[[.214,.57,.397],[.32,.564,.381],[.659,.421,.324],[.836,.322,.301]])
    patch(body,0,.279,.404,soft([[-.226,.191],[.227,.191],[.203,.026],[0,-.037],[-.168,-.016]],2),ivory)
  }
  const face=expression(h,.296,.218,.008,k)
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
  if(fox){
    patch(h,0,.414,.197,soft([[-.327,0],[.041,.211],[.302,.062],[.142,-.017],[-.149,-.071]],1),ivory)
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
  if(party&&(fox||bunny)||id==='byeoljubu'&&bunny){
    const dye=fox?'#523478':party?gold:inks.blue
    for(const s of sides)patch(body,0,1.099,.26,soft([[0,0],[s*.32,.002],[s*.474,-.436],[s*.162,-.289]]),dye,o=>o(cream,.241*s,-.147,.028))
    disk(body,0,1.038,.295,.077,.071,gold)
  }
  const tail=group(body,0,.524,-.213)
  if(cat){
    const path=soft([[0,0],[-.466,-.251],[-.842,-.07],[-.912,.651],[-.746,.732],[-.636,.539],[-.637,.157],[-.442,.021],[-.156,.193]],2)
    patch(tail,0,0,0,path,c,(o,a,r,l)=>{
      for(let j=0;j<5;j++)l('#ae431d',.082,[-.56,.062+j*.144],[-1.016,.126+j*.144])
    })
    for(const s of sides){
      patch(h,.174*s,.333,.246,[[0,.081],[-.07,.052],[.027,-.164],[.074,.051]],'#b94920')
      for(let j=0;j<2;j++)trim(h,s*.429,-.143-.076*j,.239,.124,.037,'#bf491a',-.291*s)
    }
  }
  if(fox||tiger||k==='squirrel'||mouse){
    const w=mouse?.036:tiger?.092:.221
    patch(tail,0,0,0,soft([[-.083,0],[-.552,-.23-w],[-.879,-.07-w],[-1.045,.64],[-.71,.304+w],[-.492,.031+w],[.053,.168]],2),c,(o,a,r,l)=>{
      if(fox)r(ivory,-1.13,.328,.58,.381)
      if(tiger)for(let j=0;j<4;j++)l(ink,.059,[-.883,j*.169-.118],[-1.13,j*.169-.07])
    })
  }
  if(tiger)for(const s of sides)for(let j=0;j<3;j++)trim(h,s*(.409-.044*j),.201-j*.079,.261,.15,.034,ink,s*.413)
  function pose(t,o){
    const {walk}=o
    const hands=sides.map(s=>[s*(o.pull?.135:.481),.968+.122*o.surprise,o.pull?.553:.454])
    const weights=[o.pull,o.pull]
    weights[o.look>0?1:0]=Math.max(o.pull,o.reach)
    root.rotation.z=o.roll
    const crouch=o.haunch||0,crawl=o.crawl||0
    const {sway,turn}=rig.pose({x:o.x,y:o.y,z:o.z,yaw:o.yaw,lean:o.lean+1.742*crawl,down:o.down+.234*crouch,roll:o.tilt||0,dist:walk.d/size,distance:walk.total/size,heading:walk.dir,
      hands:o.hands||hands,weights:o.weights||weights,worldHands:o.worldHands,twist:o.twist||0})
    for(const l of limbs)l.leg.base.visible=!o.hideFeet
    h.rotation.set(-.078+o.nod-1.139*crawl+.06*o.level,-.41*sin(turn)+.189*o.look+(o.focus||0),.061*sway+.031*sin(t*2+o.phase)+.095*o.sad,'YXZ')
    tail.rotation.z=.159*sin(3*t+o.phase)+.143*sway+.237*crouch
    ears.forEach((e,i)=>e.rotation.z=sides[i]*((goat?-.035:bunny?-.219:-.357)-.134*o.sad+.072*sin(t*3.2+o.phase+i)+.137*sway))
    face(t,o)
  }
  return {rig,root,head:h,height:1.99*size,pose,quad:false}
}
