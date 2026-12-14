import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {folds} from '../tide.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales12b'
import {lettering,ride,lowTable,seat,cot,lie,sweep,book} from './household.js?v=tales12b'


const apricot='#ff9226',brass='#cf8f2d',glass='#a8ebc9'
function parsley(g,x,y,z,k=1){
  const a=group(g,x,y,z)
  for(let j=-1;j<=1;j++)patch(a,0,0,0,leaf(.086,.13),j===0?fern:inks.pine).rotation.z=.841*j
  a.scale.setScalar(k)
}
function broth(g,c){
  const cap=group(g)
  const soup=disk(cap,0,0,0,.648,.557,c,(o,a,r,l)=>{
    for(let j=0;j<11;j++){
      const x=.512*sin(4.313*j),y=.371*cos(4.313*j)
      if(j%3===0)r('#ffe2a6',x,y,.054,.079)
      else o(j%2?'#ffb407':'#ffe3a4',x,y,.059,.028,.551*j)
    }
    l(ivory,.029,[-.364,-.111],[-.311,.113],[-.11,.199],[.138,.256],[.284,.137],[.225,-.046],[.079,-.078],[.026,.01])
  })
  soup.rotation.x=-pi/2
  for(let j=0;j<5;j++){
    const a=group(cap,.486*sin(j*1.252),.018,.374*cos(j*1.257))
    a.rotation.x=-1.362
    parsley(a,0,0,0)
  }
  return cap
}
export function plate(s,key,p,k,fill=1){
  const g=s.use('dish '+key,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#e1aa54',[[0,.589,.456],[.036,.751,.643],[.056,.846,.733]])
    fold(g,0,0,0,ivory,[[.056,.867,.734],[.091,.831,.712]])
    const m=disk(g,0,.095,0,.791,.664,brass)
    const a=disk(g,0,.106,0,.757,.627,'#ffecc1')
    m.rotation.x=a.rotation.x=-pi/2
    const soup=broth(g,apricot)
    soup.position.y=.125
    return {soup}
  })
  const {soup}=g.userData.parts
  soup.scale.setScalar(Math.sqrt(clamp(fill)))
  soup.rotation.y=.043*sin(s.now*2.941)
  return inFrame(g,...p.toArray(),k)
}
export function crock(s,key,p,k,fill=1,hot=false,spin=0){
  const g=s.use('bowl '+key,g=>{
    const fold=folds(s.H)
    const dye=hot?'#36303a':'#b22429'
    fold(g,0,0,0,dye,[[0,.311],[.069,.414],[.197,.602],[.426,.731],[.714,.688],[.798,.661]])
    fold(g,0,0,0,hot?'#564749':gold,[[.613,.718],[.677,.716]])
    fold(g,0,0,0,dye,[[.739,.696],[.794,.701]])
    if(hot)for(const d of sides){
      const handle=group(g,d*.717,.648,.028)
      const points=soft([[-.086,.037],[.133,.161],[.209,.045],[.143,-.169],[-.124,-.153],[-.109,-.114],[.088,-.105],[.14,.032],[-.063,-.016]],1)
      handle.scale.x=d
      patch(handle,0,0,0,points,dye)
    }
    const soup=broth(g,hot?apricot:'#6c923a')
    soup.position.y=.819
    return {soup}
  })
  const {soup}=g.userData.parts
  soup.rotation.y=spin
  soup.scale.setScalar(Math.sqrt(clamp(fill)))
  return inFrame(g,...p.toArray(),k)
}


export function bottle(s,key,p,k,fill=1,turn=0,tip=0){
  const g=s.use('long glass '+key,g=>{
    const fold=folds(s.H)
    // A back panel and two rolled edges leave the centre open. The
    // guest's bill can be seen through the opening as the level drops.
    const glassCut=soft([[-.247,0],[-.253,1.043],[-.218,1.248],[-.071,1.344],[-.062,2.053],[.069,2.053],[.076,1.345],[.247,1.163],[.253,.017],[.231,0]],1)
    patch(g,0,.014,-.169,glassCut,glass)
    for(const d of sides){
      const a=group(g)
      a.scale.x=d
      patch(a,0,0,.008,soft([[.026,2.011],[.081,2.019],[.082,1.359],[.273,1.174],[.266,.002],[.197,.008],[.198,1.142],[.028,1.321]],1),'#86c695')
      trim(a,.239,.588,.106,.037,1.109,ivory)
      trim(a,.079,1.714,.043,.024,.657,ivory)
    }
    fold(g,0,0,0,'#8fcfb0',[[.011,.231],[.077,.251]])
    const mark=group(g,0,.075,0)
    fold(mark,0,0,0,apricot,[[0,.224],[1.017,.224]])
    for(let j=0;j<5;j++){
      const sprig=group(mark)
      sprig.rotation.y=j*1.561
      for(let i=0;i<4;i++){
        parsley(sprig,.109*(i%2?1:-1),.016+.217*i,.214,.918)
        trim(sprig,-.089*(i%2?1:-1),.118+.229*i,.237,.079,.058,'#fff7bc',.432)
      }
    }
    const bow=group(g,0,1.616,0)
    ribbon(group(bow,0,0,.132),red,.736)
    const lip=group(g,0,2.038,0)
    for(let i=0;i<12;i++){
      const m=group(lip)
      m.rotation.y=i*pi/6
      trim(m,0,0,.103,.063,.042,i<4||i>9?'#ffda79':brass)
    }
    return {mark,bow,lip}
  })
  inFrame(g,...p.toArray(),k,tip)
  const {mark,bow}=g.userData.parts
  mark.scale.y=clamp(fill)
  mark.visible=fill>.01
  mark.rotation.y=turn
  bow.rotation.y=turn
  return g.localToWorld(V(0,2.039,0))
}
export function bench(s,key,p,w,high,c){
  const a=lowTable(s,key,p.x,p.z,w,high,wood)
  const cloth=s.use('cloth '+key,g=>{
    block(g,0,0,0,w+.069,.053,1.077,ivory,(o,a,r,l)=>{
      for(let j=0;j<w/.369;j++)o(gold,-w*.5+.087+.369*j,.024,.021,.016)
    })
    trim(g,0,-.085,.552,w+.069,.297,c)
    const count=Math.ceil(w/.436)
    for(let j=0;j<count;j++){
      const x=w*((j+.5)/count-.5)
      if(w<5)disk(g,x,-.174,.581,.277,.117,c)
      else patch(g,x,-.026,.583,[[-.158,0],[0,-.143],[.158,0]],gold)
    }
  })
  inFrame(cloth,p.x,high+.066,p.z)
  return a
}
export function butterfly(s,p,scale,drink=0){
  const g=s.use('guest butterfly',g=>{
    const wings=[]
    for(const d of sides){
      const a=group(g)
      const wing=group(a)
      wing.scale.x=d
      const upper=soft([[.043,.046],[.091,.286],[.369,.515],[.511,.417],[.447,.107],[.23,.034]],2)
      patch(wing,0,0,0,upper,'#e96421',(o,a,r,l)=>{
        for(let i=0;i<4;i++)o(gold,.354+.076*sin(i),.399-.086*i,.037,.036)
        o('#bd3f1a',.231,.201,.056,.151,-.794)
      })
      disk(wing,.237,-.11,0,.184,.153,gold,(o,a,r,l)=>{
        for(let j=-1;j<=1;j++)o(ivory,.126*cos(j),.083*j,.034,.028)
      }).rotation.z=-.735
      wings.push(a)
      trim(g,d*.083,.353,.028,.031,.221,ink,d*-.49)
      disk(g,d*.142,.449,.042,.047,.043,ink)
    }
    for(let j=0;j<4;j++)disk(g,0,-.184+j*.089,.086,.077,inks.cocoa)
    disk(g,0,.154,.146,.135,.129,inks.cocoa,(o,a,r,l)=>{
      for(const d of sides){
        o(ink,d*.047,.015,.016,.022)
        o(rose,d*.082,-.027,.032,.027)
      }
      l(ink,.009,[-.037,-.032],[0,-.051],[.037,-.032])
    })
    return {wings}
  })
  inFrame(g,...p.toArray(),scale,.129*sin(4.187*s.t),-.24)
  for(const [j,m] of g.userData.parts.wings.entries())m.rotation.y=sides[j]*(.73+.634*sin(s.t*(drink>.5?7:16.117)))
}

