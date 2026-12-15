import {forepaws,followWrist} from './paws.js?v=tales26'
import {formed} from './formed.js?v=tales26'
import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales26'
import {folds} from './tide.js?v=tales26'
import {gaitAt} from '../../cast/rig.js'
import {tube,hinge,eyes,gait,bentStrip,align,finger} from './marionette.js?v=tales26'

import {paperBody} from '../../cast/paper-body.js?v=folio4'

const milk='#fff4df',cream='#ffddab',jet='#382c2e',peach='#ffaea3',raspberry='#e83336'
const shirts={pig:'#ff9a9e',duck:milk,cow:milk,rooster:milk,sheep:'#ffe6b9',dog:milk,cat:'#f69833',raccoon:'#87796b'}
function stripes(o,d,c,h,s=.206){
  for(let i=0;i<3;i++)patch(o,d*.019*i,h+i*.083,.046,[[-.011*d,-.031],[d*s,.005],[-.018*d,.039]],c)
}
function whiskers(g,k,c,fold){
  if(k==='cat'||k==='raccoon'){
    const tail=group(g,-.302,.393,-.214)
    const a=k==='cat'?'#b45125':jet
    for(let j=0;j<6;j++)fold(tail,0,j*.122,0,j%2?a:c,[[0,.103+.017*j,.094],[.129,.128+.014*j,.122]])
    disk(tail,0,.763,0,.194,.156,a)
    tail.rotation.z=.71
  }
}
export function spectator(H,spec){
  const {name,kind:k,size}=spec,c=shirts[k],fold=folds(H,.895)
  const duck=k==='duck',cock=k==='rooster',bird=duck||cock,tabby=k==='cat',dog=k==='dog',judge=k==='raccoon'
  const cow=k==='cow',pig=k==='pig',wool=k==='sheep'
  const dark=judge?'#332931':cow?'#453133':pig?'#943946':bird?'#f3982c':wool?'#704731':c
  const rig=paperBody(H.scene,name,size,{hip:.396,stance:.174,ankle:.089,thigh:.157,shin:.155,shoulder:.303,shoulderY:.941,shoulderZ:.034,upper:bird?.208:judge?.244:.231,fore:bird?.184:judge?.219:.204,step:.262,swing:.189,footRoll:.5})
  const {root,body,limbs}=rig,h=group(body,0,1.373,.078)
  fold(body,0,0,0,judge?milk:c,[[.258,.193,.187],[.356,.328,.24],[.626,.374,.283],[.982,.301,.209],[1.114,.199,.19]])
  if(tabby||dog)disk(body,0,.638,.252,.236,.303,milk)
  if(judge){
    for(let j=-2;j<=2;j++)trim(body,j*.125,.767,.285-.025*j*j,.065,.661,jet,.058*j)
    fold(body,0,0,0,'#736056',[[.251,.346,.232],[.473,.381,.309]])
    trim(body,0,.988,.309,.033,.279,red)
    disk(body,0,.723,.317,.057,.085,silver)
  }
  if(cow||dog)for(let j=0;j<4;j++)disk(body,.263*cos(j*1.336),.561+.219*sin(j*1.371),.246,.099,.112,cow?jet:'#df9e59')
  if(wool)for(let i=0;i<12;i++)disk(body,.347*cos(pi*i/6),.657+.318*sin(pi*i/6),.174,.134,.149,milk)
  whiskers(body,k,c,fold)
  for(const {s,hand,arm,leg,foot} of limbs){
    for(const part of [arm,leg])for(const [p,d] of [[part.base,part.upper],[part.joint,part.lower]]){
      const r=bird&&part===leg?.047:.105
      const col=judge?(p===arm.base?jet:c):bird&&part===leg?dark:c
      fold(p,0,0,0,col,[[-d-.034,.842*r,.854*r],[-.069,r,r],[.064,.879*r,.859*r]])
    }
    if(bird)for(let i=0;i<3;i++)disk(hand,s*(.082-.068*i),-.017-.034*i,.046,.059,.139,milk).rotation.z=(.411-.216*i)*s
    else{
      disk(hand,0,.017,0,.114,.124,dark)
      for(const d of sides)disk(hand,d*.061,.049,.016,.067,.096,dark)
      if(dog||tabby){
        disk(hand,0,.014,.051,.054,.044,'#ab6334')
        for(let j=-1;j<=1;j++)disk(hand,.059*j,.096,.052,.018,.022,'#ab6334')
      }
    }
    fold(foot,0,0,.039,dark,[[.001,.113,.161],[.073,.124,.172],[.142,.087,.121]])
    if(bird)for(let i=-1;i<=1;i++)disk(foot,.045*i,.025,.181,.043,.118,dark).rotation.x=1.57
  }
  formed(h,soft([[0,.368],[.266,.316],[.398,.137],[.437,-.101],[.318,-.291],[0,-.36],[-.318,-.291],[-.437,-.101],[-.398,.137],[-.266,.316]],2),wool?cream:c,o=>{
    for(const s of sides)o('#f4957c',s*.268,-.057,.058,.041)
  },.316)
  if(wool)for(let j=0;j<16;j++)disk(h,.399*cos(j*pi/8),.036+.333*sin(j*pi/8),.036,.121,.129,milk)
  for(const d of sides){
    if(pig||dog||wool||cow){
      const color=cow?jet:dog?'#e0a65d':wool?'#ffa684':'#ff8290'
      disk(h,.361*d,.208,.011,.105,.229,color).rotation.z=d*(cow||wool?-1.123:.97)
      if(cow)patch(h,.209*d,.26,0,[[0,-.062],[-.052,.032],[.073*d,.213],[.108,.014]],'#b77d42')
    }
    if(cow&&d<0||dog&&d>0)disk(h,.194*d,.102,.282,.156,.164,cow?jet:'#eabc77')
    if(tabby||judge){
      const e=group(h,d*.284,.213,.029)
      const arc=[[0,.062],[-.139,.011],[d*.093,.318],[.124,-.053]]
      patch(e,0,0,0,arc,judge?jet:c)
      patch(e,0,.015,.032,arc.map(([x,y])=>[x*.719,y*.718]),judge?cream:'#f18068')
      if(tabby)for(let j=0;j<2;j++)patch(h,.352*d,.011-.079*j,.222,[[0,-.029],[-d*.143,.011],[d*.008,.038]],'#b24821')
    }
    if(judge){
      disk(h,d*.221,.057,.284,.246,.171,cream).rotation.z=-d*.415
      disk(h,d*.217,.008,.314,.177,.121,jet).rotation.z=-d*.425
    }
  }
  if(tabby)for(let j=-1;j<=1;j++)patch(h,j*.057,.214,.281,[[-.024,.041],[0,-.073],[.024,.041]],'#993922')
  if(cock){
    for(let i=0;i<3;i++)disk(h,.099*i-.104,.367,.143,.088,.116+.049*i,raspberry).rotation.z=.35*i
    for(const d of sides)disk(h,.064*d,-.253,.271,.074,.146,raspberry)
  }
  const blink=eyes(h,{x:.183,y:.042,z:judge?.351:.321,w:.044,height:.051,yaw:.184,cheek:0,iris:jet})
  if(cow||pig)disk(h,0,-.082,.364,.168,.094,'#f48488',o=>{for(const d of sides)o('#992941',d*.058,0,.023,.038)})
  else if(!bird){
    if(tabby||judge||dog)for(const d of sides)disk(h,.081*d,-.095,.333,.117,.107,milk)
    disk(h,0,-.047,.38,.05,.04,jet)
  }
  const talk=group(h,0,cow||pig?-.21:-.137,.379)
  if(bird)disk(h,0,-.051,.397,duck?.174:.116,.061,'#f6ae1a')
  disk(talk,0,0,.008,bird?.125:.073,.067,'#8d2c2b',o=>o('#ff8678',0,-.024,.062,.035))
  if(bird)disk(talk,0,-.047,.013,duck?.14:.079,.029,'#e5841b')
  function pose(t,o){
    const {walk}=o,k=Math.max(.02,o.scale??1)*size
    const seat=o.seat||0
    root.rotation.z=o.roll
    rig.pose({x:o.x,y:o.y,z:o.z,yaw:o.yaw,dist:walk.d/k,distance:walk.total/k,heading:walk.dir,lean:o.lean,down:o.down+.204*seat,
      roll:o.tilt,...forepaws(rig,o,k,bird?.411:.396,.169),twist:o.twist||0})
    for(const l of limbs)followWrist(l)
    h.rotation.set(-.138+o.nod-.523*o.lean,o.focus-.053*sin(o.yaw),.052*sin(3.64*t+o.phase)+.093*o.tilt)
    const w=Math.max(o.gape||0,o.level,o.joy*.481)
    talk.scale.y=.217+.893*w
    talk.position.y=bird?-.082-.062*w:cow||pig?-.21:-.142
    blink(t,o)
    if(seat)for(const {s,leg,support} of limbs)leg.aim(support.clone().lerp(V(.193*s,.089,.251),seat),0)
  }
  return {root,body,rig,pose,head:h,height:1.964*size}
}
const silver='#cbc6c0'

