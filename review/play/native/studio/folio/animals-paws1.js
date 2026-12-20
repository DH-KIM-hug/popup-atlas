import {villager,nutkin} from './hood.js?v=tales29'
import {cottageWolf} from './cottage-wolf.js?v=tales29'
import {toys} from './motoring.js?v=tales29'
import {starHerd} from './prism.js?v=tales29'
import {marshBird} from './cygnet.js?v=tales29'
import {harvestPet} from './furrow.js?v=tales29'
import {skyFriends} from './zephyr.js?v=tales29'
import {barnyard} from './barnyard.js?v=tales29'
import {spectator} from './bandstand.js?v=tales29'
import {hare,tortoise} from './racers.js?v=tales29'
import {serpent} from './serpent.js?v=tales29'
import {stripedTiger,solstice} from './persimmon.js?v=tales29'
import {carver} from './waltz.js?v=tales29'
import {winter} from './winter.js?v=tales29'
import {lion,fieldMouse} from './savanna.js?v=tales29'
import {companion,forestBoar} from './companions.js?v=paws1'
import {raincloud} from './puppy.js?v=tales29'
import {songbird} from './songbird.js?v=tales29'
import {ginger} from './gingersnap.js?v=tales29'
import {livestock} from './farm.js?v=tales29'
import {frog,bull} from './pondlife.js?v=tales29'
import {fableFox} from './fablefox.js?v=tales29'
import {waterbird} from './waterbirds.js?v=tales29'
import {court,turtle} from './tide.js?v=tales29'
import {equine} from './equine.js?v=tales29'
import {insect} from './insects.js?v=tales29'
import {wolf} from './wolf.js?v=tales29'
import {playerAnimal,upright} from './roles.js?v=tales29'
import {pigment,markings} from './markings.js?v=tales29'
import {paperKit} from '../../cast/paper.js'
import {gaitAt} from '../../cast/rig.js'
import {group,oval,rect,soft,petal,disk,sides,mix,sin,cos,pi,ink,wood,ivory,red,gold,rose,navy,fern,sky,inks,shade,has,patch,trim,leaf} from './paper.js?v=tales29'
import {sorceress,paradeGuest} from './masquerade.js?v=tales29'
import {lagoon} from './lagoon.js?v=tales29'
import {expression,person} from './people.js?v=tales29'

export function makeActor(H,spec){
  const {id,name,kind:k,color,size,hair}=spec
  if(id==='byeoljubu'&&k==='boar')return forestBoar(H,spec)
  if(id==='bremen'&&has(k,'donkey cat dog rooster'))return companion(H,spec)
  if(id==='witch_candy')return k==='witch'?sorceress(H,spec):paradeGuest(H,spec)
  if(id==='red_hood'){
    if(k==='wolf')return cottageWolf(H,spec)
    if(k==='bluebird')return songbird(H,spec)
    return k==='squirrel'?nutkin(H,spec):villager(H,spec)
  }
  if(id==='red_car')return toys(H,spec)
  if(id==='unicorn')return k==='royal'?person(H,spec):starHerd(H,spec)
  if(id==='ugly_duckling')return k==='cat'?harvestPet(H,spec):has(k,'elder apron')?person(H,spec):marshBird(H,spec)
  if(id==='turnip')return has(k,'dog cat mouse')?harvestPet(H,spec):person(H,spec)
  if(id==='sun_wind')return k==='coat'?person(H,spec):has(k,'bluebird redbreast')?songbird(H,spec):skyFriends(H,spec)
  if(id==='snow_white'){
    if(has(k,'redbreast bluebird owl'))return songbird(H,spec)
    if(k==='rabbit')return hare(H,spec)
    if(k==='fawn')return equine(H,spec)
    return person(H,spec)
  }
  if(id==='sleeping_beauty')return k==='bird'?songbird(H,spec):k==='puppy'?companion(H,spec):person(H,spec)
  if(id==='red_hen')return barnyard(H,spec)
  if(id==='rapunzel'&&k==='rabbit')return hare(H,spec)
  if(id==='rapunzel'&&k==='bird')return songbird(H,spec)
  if(id==='rabbit'){
    if(k==='rabbit')return hare(H,spec)
    if(k==='turtle')return tortoise(H,spec)
    if(k==='owl'||k==='bird')return songbird(H,spec)
    return spectator(H,spec)
  }
  if(id==='patjuk'){
    if(k==='tiger')return stripedTiger(H,spec)
    if(k==='turtle')return turtle(H,spec)
    return k==='hanbok'?person(H,spec):solstice(H,spec)
  }
  if(id==='nutcracker')return k==='mouse'?fieldMouse(H,spec):carver(H,spec,person)
  if(id==='night_before'){
    if(k==='mouse')return fieldMouse(H,spec)
    if(k==='deer')return equine(H,spec)
    return winter(H,spec,person)
  }
  if(id==='magpie'){
    if(k==='magpie')return songbird(H,spec)
    if(k==='snake')return serpent(H,spec)
    return person(H,spec)
  }
  if(id==='magic_jar'){
    if(k==='dog')return companion(H,spec)
    if(k==='bird')return songbird(H,spec)
    return person(H,spec)
  }
  if(id==='little_mermaid')return lagoon(H,spec,person)
  if(id==='lion_mouse')return k==='lion'?lion(H,spec):fieldMouse(H,spec)
  if(id==='kongjwi'){
    if(k==='bird')return songbird(H,spec)
    if(k==='ox')return bull(H,spec)
    if(k==='frog')return frog(H,spec)
  }
  if(id==='kkultteok'){
    if(k==='dog')return companion(H,spec)
    if(k==='cloud')return raincloud(H,spec)
  }
  if(id==='heungbu'){
    if(has(k,'swallow chick'))return songbird(H,spec)
    return person(H,spec)
  }
  if(id==='hansel'){
    if(k==='bird'||k==='owl')return songbird(H,spec)
    if(k==='duck')return waterbird(H,spec)
  }
  if(id==='frog_prince'&&k==='frog')return frog(H,spec)
  if(id==='frog'){
    if(k==='frog')return frog(H,spec)
    if(k==='ox')return bull(H,spec)
    if(k==='duck')return waterbird(H,spec)
  }
  if(id==='gingerbread'&&k==='cookie')return ginger(H,spec)
  if(id==='gingerbread'&&has(k,'pig ox'))return livestock(H,spec)
  if(k==='fox'&&has(id,'fox_crane gingerbread'))return fableFox(H,spec)
  if(id==='fox_crane'&&has(k,'crane swan goose duck'))return waterbird(H,spec)
  if(id==='byeoljubu'&&court[name])return court[name](H,spec)
  if(has(k,'apron elder prince dress bandit cap scholar fairy lady royal elf cobbler king witch noble hanbok girl boy mer santa soldier braid dwarf coat kid'))return person(H,spec)
  if(has(k,'horse donkey deer unicorn'))return equine(H,spec)
  if(id==='ant_grasshopper')return insect(H,spec)
  if(k==='wolf')return wolf(H,spec)
  if(H.printFace&&id==='wolf_goats'&&k==='goat')return playerAnimal(H,spec)
  if(upright.has(id+'.'+name))return playerAnimal(H,spec)
  const c=pigment(spec),accent=inks[hair]||shade(c),pale=k==='wolf'?inks.oat:ivory
  const root=group(H.scene),torso=group(root),K=paperKit(H,{T:.022,ppu:144})
  root.name=name;root.scale.setScalar(size)
  function strip(p,label,color,y,w,d,h){
    return K.tube(label,[[-h,w*.54,d*.52],[0,w,d],[h*.63,w*.92,d*.86],[h,w*.64,d*.65]].map(([a,b,l])=>[a+y,b,l,Math.min(b,l)*.63]),{parent:p,tint:color,capBottom:true,capTop:true})
  }
  const bird=has(k,'rooster gull crane bird duck swallow magpie owl chick hen goose swan')
  const airy=has(k,'sun wind cloud spirit')
  const obj=has(k,'chestnut mound mortar frame mat pin cookie')
  const long=has(k,'horse donkey unicorn deer ox')
  const cat=has(k,'wolf fox dog cat squirrel tiger')
  const quad=long||cat||has(k,'lion boar turtle goat sheep pig bear mouse')
  const low=has(k,'frog turtle mouse ant crab')
  const legs=[],wings=[],ears=[]
  let tail
  const y0=long?.68:low?.276:quad?.464:.389
  const z0=quad?.428:0,deep=quad?.69:.311
  const hy=y0+(long?.924:k==='crane'||k==='swan'||k==='goose'?1.103:low?.682:quad?.737:.916)
  const h=group(torso,0,hy,z0+(quad?.085:.151))
  if(!airy&&!obj){
    strip(torso,'belly',c,y0+.276,.36,deep,low?.265:.377)
    if(!quad)disk(torso,0,y0+.199,deep+.01,.211,.187,has(k,'ant hopper')?accent:ivory)
    if(k==='frog'){
      const belly=disk(torso,0,.417,.343,.32,.242,inks.lime)
      torso.userData.belly=belly
    }
    if(k==='turtle'){
      strip(torso,'shell',inks.olive,.713,.434,.719,.354)
      for(const s of sides)for(let i=0;i<3;i++)disk(torso,s*.414,.763,.31*(i-1),.123,.134,fern).rotation.y=s*pi/2
    }
    if(hy>y0+.868)strip(torso,'neck',c,y0+.71,.162,.16,.427).position.z=z0
    if(quad){
      tail=group(torso,0,y0+.32,-.585)
      const bushy=has(k,'fox squirrel wolf')
      patch(tail,0,0,0,leaf(bushy?.54:.175,bushy?.82:.5),accent,(o,a,r)=>{if(bushy)r(ivory,-.23,.56,.46,.3)},pi/2)
      tail.rotation.x=-.86
      if(k==='dog'||k==='pig'||hair){
        strip(torso,'collar',inks[hair]||inks.blue,hy-.32,.342,.289,.069).position.z=z0
        disk(torso,0,hy-.362,z0+.297,.069,.071,gold)
      }
    }
  }
  const bodyOnly=airy||obj||has(k,'octopus snake')
  if(!bodyOnly||k==='cookie')for(const j of quad?[-1,1]:[0])for(const s of sides){
    const pivot=group(root,s*(quad?.212:.162),y0,j*.38)
    const foot=group(pivot,0,-y0+.069,0)
    const footInk=k==='goat'?'#9f744b':bird?inks.rust:long||k==='wolf'?ink:c
    const w=bird?.046:low?.071:.09
    strip(pivot,'leg',bird?gold:c,-y0*.396,w,w*1.09,y0*.56)
    disk(foot,0,.004,.057,w+.029,.079,footInk).rotation.y=pi/2
    strip(foot,'paw',footInk,.007,w+.019,.139,.073).position.z=.044
    legs.push({pivot,foot,j,s})
  }
  if(!quad&&!airy&&!has(k,'snake'))for(const s of sides){
    const wing=group(torso,s*.308,y0+.573,.073)
    const len=k==='crane'||k==='swan'?.74:.48
    patch(wing,0,0,0,soft([[0,.096],[.237,-.09],[.202,-.326],[.13,-len],[.027,-len+.057],[-.112,-.144]]),bird?accent:c,(o,a,r,l)=>{
      if(bird)for(let i=0;i<3;i++)l('#fff3db70',.022,[.03+i*.055,-.131],[.063+i*.047,-.287])
    },0)
    wing.scale.x=s;wings.push(wing)
  }
  if(airy){
    patch(h,0,0,0,k==='sun'?petal(13,0,0,.867,.867,.206):petal(7,0,0,.951,.591,.095),k==='sun'?inks.rust:c)
    disk(h,0,0,.041,.556,.504,k==='wind'?ivory:c)
    disk(h,0,0,.077,.446,.405,k==='wind'?ivory:c)
  }else if(obj){
    const w=k==='pin'?.22:.525
    patch(h,0,-.16,0,k==='cookie'?oval(0,0,.474,.521):soft([[-w,-.62],[-w,.127],[0,.626],[w,.127],[w,-.62]]),c)
    if(k==='cookie'){
      disk(torso,0,.762,0,.371,.463,c)
      for(let i=0;i<3;i++)disk(torso,0,.543+.17*i,.035,.062,.066,[red,fern,red][i])
    }
    if(k==='frame'||k==='mat')for(let j=0;j<5;j++)trim(h,0,-.566+.071*j,.032,.928,.021,wood)
  }else{
    if(has(k,'lion beast sheep'))patch(h,0,0,-.147,petal(12,0,0,.684,.649,.071),k==='lion'?inks.rust:k==='sheep'?ivory:wood)
    strip(h,'mask',c,0,.427,.227,.389)
    if(k==='snake')for(let j=0;j<5;j++)disk(torso,.12*sin(j),.192+.249*j,0,.343-j*.028,.176,j%2?c:accent)
    if(k==='octopus')for(let j=-3;j<=3;j++)disk(torso,j*.149,.324-.052*cos(j),.09,.096,.314,c).rotation.z=j*.37
    if(has(k,'frog turtle'))disk(h,0,-.19,.209,.375,.182,inks.lime)
    if(k==='unicorn')patch(h,0,.208,.018,[[-.105,0],[0,.59],[.112,0]],gold,(o,a,r,l)=>{for(let i=0;i<4;i++)l(ivory,.028,[-.1,.08+i*.107],[.1,.17+i*.107])})
    if(has(k,'unicorn horse donkey'))for(let i=0;i<4;i++)disk(h,-.211+i*.102,.322,.184,.084,.162,k==='unicorn'?[red,gold,fern,inks.blue][i]:wood).rotation.z=-.61
    for(const s of sides){
      const ear=group(h,s*.295,.236,has(k,'frog crab')?.139:-.036)
      if(has(k,'frog crab')){
        disk(ear,0,.047,.084,.161,.159,c);disk(ear,0,.052,.119,.121,.114,ivory)
      }else if(has(k,'hopper ant')){
        trim(ear,0,.154,0,.031,.382,ink);disk(ear,0,.362,0,.046,.056,ink)
      }else if(has(k,'hen rooster chick')){
        disk(h,s*.083,.394,.036,.102,.134,red)
      }else if(!bird&&k!=='snake'&&k!=='octopus'){
        if(k==='goat'){
          const shape=soft([[-.146,.087],[0,.143],[.155,.011],[.441,-.168],[.397,-.269],[.236,-.33],[.107,-.244]],2)
          ear.scale.x=s;ear.position.set(.292*s,.163,.048)
          patch(ear,0,0,0,shape,'#fff0d4')
          patch(ear,.046,-.044,.024,shape,'#f6978b').scale.set(.781,.714,1)
          ears.push([ear,s,-s*.063])
          const horn=group(h,s*.188,.286,-.037)
          trim(horn,0,.15,.014,.113,.308,'#be8651',-.294*s)
          for(let j=0;j<3;j++)trim(horn,s*.029*j,.105+j*.079,.04,.119,.017,wood,-.219*s)
          continue
        }
        const tall=k==='rabbit'||k==='donkey',round=has(k,'bear mouse lion tiger')
        const w=k==='mouse'?.263:.157,H=tall?.411:.156
        const path=round||tall?oval(0,H*.53,w,H):soft([[-w,-.11],[.028,.375],[w+.034,-.097]],1)
        patch(ear,0,0,0,path,c)
        patch(ear,0,0,.036,path,k==='wolf'||k==='fox'?ink:rose).scale.set(.58,.68,1)
        if(k==='deer'){
          for(const j of [0,1])trim(ear,(.019-j*.101)*s,.253+j*.111,0,.052,.254,wood,-s*.743)
        }
        if(k==='deer'||k==='goat'||k==='ox')trim(ear,-s*.083,.178,0,.081,k==='deer'?.547:.319,wood,-s*.18)
      }
      ear.rotation.z=-s*(k==='dog'?1.84:.38)
      ears.push([ear,s,ear.rotation.z])
      if(k==='tiger')for(let j=0;j<3;j++)trim(h,s*(.293-j*.028),.206-j*.077,.226,.173,.031,ink,s*.394)
    }
    if(bird){
      const len=k==='crane'?.693:k==='duck'||k==='goose'?.361:.189
      const bill=strip(h,'bill',inks.rust,0,.115,len/2,.054)
      bill.rotation.x=.06;bill.position.set(0,-.106,.209+len/2)
    }else if(!has(k,'frog crab turtle ant hopper')){
      const snout=k==='pig'?'#df6f72':pale
      disk(h,0,-.112,.228,k==='pig'?.168:.141,.096,snout)
      if(k==='pig')for(const s of sides)disk(h,s*.076,-.109,.264,.028,.041,wood)
      else disk(h,0,-.087,.266,.061,.045,k==='mouse'||k==='goat'?rose:ink)
    }
  }
  const face=expression(h,airy||obj?.105:.254,k==='frog'||k==='crab'?.19:.177,k==='frog'||k==='crab'?-.041:.015,k)
  if(k==='tiger'||k==='cat'||k==='fox'||k==='wolf'){
    for(const side of sides){
      for(let j=0;j<3;j++)trim(h,side*.258,-.101-j*.047,.267,.122,.012,k==='wolf'?ivory:ink,(j-1)*.25*side)
      if(k==='tiger')for(let j=0;j<3;j++)trim(torso,side*.364,y0+.437,.193*j-.189,.062,.277,ink,.16).rotation.y=pi/2
    }
  }
  if(k==='dragon'||k==='beast'||k==='goblin'){
    for(const side of sides)patch(h,side*.316,.208,.015,soft([[-.097,0],[.086,0],[.165*side,.414],[.002,.252]],1),gold)
    patch(torso,0,y0+.16,.357,soft([[-.268,.48],[.265,.48],[.356,-.132],[0,-.058],[-.356,-.132]]),navy,(o,a,r)=>{for(let j=0;j<3;j++)o(gold,0,.027+.126*j,.025)})
  }
  if(k==='rabbit'&&id==='rabbit'){trim(torso,0,.979,.364,.605,.088,red);trim(torso,.239,.876,.374,.118,.294,red,.435)}
  if(k==='ant'||k==='hopper'){
    for(const s of sides)for(const j of [0,1])trim(torso,.331*s,.494+j*.214,.026,.09,.385,shade(c),s*(.78+j*.5))
    if(k==='hopper')for(const s of sides)disk(torso,.354*s,.617,-.213,.239,.534,inks.lime).rotation.z=.316*s
  }
  if(k==='pig'||k==='sheep'){
    const tie=inks[hair]||[navy,rose,red,fern,gold,inks.teal,inks.lilac][name.length%7]
    for(const s of sides)patch(h,0,-.374,.081,[[0,0],[s*.123,.082],[s*.136,-.069]],tie)
  }
  markings(spec,h,torso,c,y0,strip)
  if(k==='boar'){
    disk(h,0,-.112,.302,.173,.141,'#bb8574')
    for(const d of sides){
      disk(h,d*.072,-.108,.33,.031,.048,inks.cocoa)
      patch(h,d*.17,-.169,.321,soft([[0,-.061],[d*.166,.009],[d*.137,.228],[d*.086,.059]],1),ivory)
      for(let j=0;j<3;j++)trim(h,.441*d,-.051-.071*j,0,.116,.219,c,-d*.561)
    }
    for(let j=0;j<5;j++)patch(torso,0,1.113+.042*j,.421-.131*j,[[.192,0],[.051,.253],[0,-.069]],ink,null,pi/2)
  }
  if(k==='gull')for(const d of sides){
    patch(torso,0,.674,-.216,leaf(.376,.863),inks.slate,null,d*.268).rotation.x=-1.387
    for(let j=0;j<3;j++)disk(wings[d<0?0:1],.127-.072*j,-.347-.055*j,0,.123,.246,j?'#98918b':inks.slate).rotation.z=.31
  }
  if(k==='dog'){
    h.userData.tongue=disk(h,0,-.218,.306,.061,.144,'#ff9f97',(o,a,r,l)=>l('#b34b50',.012,[0,.042],[0,-.076]))
    for(const s of sides){
      disk(torso,.167*s,.855,.664,.137,.178,ivory).rotation.z=s*.576
    }
  }
  if(k==='cat'){
    tail.children[0].visible=false
    patch(tail,0,0,.01,soft([[-.033,0],[-.18,.026],[-.21,.674],[-.116,.961],[.092,1.069],[.157,.912],[.008,.867],[-.084,.639],[.064,.081]],2),c,(o,a,r,l)=>{
      for(let j=0;j<4;j++)l('#cf6023',.078,[-.269,j*.211+.18],[.079,j*.222+.124])
    },pi/2)
    tail.rotation.x=-.228
    for(const d of sides){
      patch(h,.16*d,.278,.214,[[-.076,.036],[.055,.018],[.029,-.101]],'#bd5a21')
      trim(h,.314*d,.116,.225,.148,.045,'#cf6a28',d*.338)
    }
  }
  if(k==='rooster'){
    for(const [j,d] of [red,gold,ink,red,gold].entries()){
      const feather=patch(torso,0,.611+j*.051,-.261,soft([[0,-.151],[-.379,-.077],[-.717,.352],[-.994,.273],[-1.094,-.129],[-1.207,.213],[-1.041,.549],[-.793,.642],[-.265,.318],[.014,.024]],1),d,null,-pi/2)
      feather.scale.setScalar(.744+.055*j)
      feather.rotation.x=.154*j
    }
    for(let j=-1;j<=1;j++)disk(h,j*.138,.368,.092,.144,.193,red).rotation.z=-.556*j
    disk(h,0,-.307,.236,.104,.144,red)
    disk(h,0,-.081,.387,.151,.073,gold)
    for(const d of sides)for(let j=-1;j<=1;j++)disk(torso,.192*d,.832+.101*j,-.121,.145,.209,ivory).rotation.z=-d*.319
  }
  const sizeY=hy+(airy?.8:.433)
  function pose(t,o){
    const {walk,sleep,phase}=o
    const unit=size*Math.max(.06,o.scale??1),dist=walk.d/unit,total=walk.total/unit
    const g=gaitAt(dist,total||.32,{L:y0,step:y0*.86,lift:.21})
    root.visible=true;root.position.set(o.x,o.y+sleep*.115*size,o.z)
    root.rotation.set(0,o.yaw,o.roll,'ZXY')
    const lowPose=Math.max(sleep,o.haunch||0)
    torso.position.y=(g.hip-y0)*.7+.012*sin(t*2+phase)-lowPose*(y0-.044)-o.down
    torso.rotation.x=o.lean*.47+sleep*.173-(o.haunch||0)*.352
    torso.rotation.z=.687*o.tilt
    if(k==='goat'){
      const rear=o.rear||0
      torso.rotation.x-=.637*rear
      torso.position.z=.467*rear
      torso.position.y+=.331*rear
    }
    torso.scale.set(1+o.puff*.28,.99+.16*o.puff,1+.19*o.puff)
    if(torso.userData.belly)torso.userData.belly.scale.set(1+o.puff,1+.71*o.puff,1)
    for(const {pivot,foot,j,s} of legs){
      const f=g.feet[(j||1)*s>0?1:0]
      const heading=walk.dir-o.yaw
      const leap=o.fly*(k==='deer'?.613:k==='goat'?.856:.252)
      const z=f.z*cos(heading)+leap*j*y0+.24*lowPose
      const x=f.z*sin(heading)+s*(o.splay||0)*y0
      const height=Math.max(.058,y0-f.y-o.down-.275*lowPose)
      pivot.rotation.set(-Math.atan2(z,height),0,Math.atan2(x,Math.hypot(height,z)),'XZY')
      pivot.position.y=(y0-.069)*cos(pivot.rotation.x)*cos(pivot.rotation.z)+.069+f.y+lowPose*.018+leap*.098
      pivot.position.z=j*.38
      if(j===1&&k==='goat'&&o.rear){
        pivot.rotation.z+=s*o.rear*1.41
        pivot.rotation.x-=.144*o.rear
        pivot.position.y+=.621*o.rear
        pivot.position.z=.369-.111*o.rear
      }
      foot.rotation.x=-pivot.rotation.x
      foot.rotation.z=-pivot.rotation.z
      pivot.visible=!o.hideFeet&&sleep<.58
    }
    for(const [i,w] of wings.entries())w.rotation.z=sides[i]*(.16+.09*sin(t*2.3+phase)+o.reach*.93+o.fly*(1.35+.573*sin(t*8)))
    if(k==='gull'&&o.signal)wings[0].rotation.z=-1.669*o.signal
    h.rotation.set(-.104-(k==='cat'||k==='dog'?.171*sleep:0)+.069*sin(2.3*t+phase)+o.nod+.1*o.level,-.69*sin(o.yaw)+.21*o.look+(o.focus||0),.06*g.q+.177*sleep,'YXZ')
    if(k==='dog'){h.userData.tongue.visible=!!o.pant;h.userData.tongue.scale.y=o.pant||0;h.userData.tongue.position.y=-.139-.117*(o.pant||0)}
    if(k==='goat')h.rotation.x+=.716*(o.rear||0)
    if(tail)tail.rotation.y=.25*sin(t*3+phase)+.36*g.q+.4*o.surprise
    for(const [ear,s,z] of ears)ear.rotation.z=z+s*((o.perk||0)*.49+.065*sin(t*3+phase)+.132*g.q-.31*o.sad+.211*o.surprise)
    face(t,o)
  }
  return {root,pose,head:h,height:sizeY*size,quad,bird,airy,legs}
}
