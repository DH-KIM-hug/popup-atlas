// Keep the upright skeleton and the instrument pins. Only the face and
// folds use the proportions of the little pig on the island.
import {pi,sin,cos,cut,patch,group,oval,soft,disk,shade,sides} from '../paper.js?v=tales29'
import {formed} from '../formed.js?v=tales29'
import {facePrint} from './print.js?v=press1'
const pink='#ffa9a0',hoof='#b84751',milk='#fff3ce',honey='#ffc650'
function ear(h,s){
  const pivot=group(h,s*.297,.257,.052)
  const fold=group(pivot)
  fold.rotation.z=s*.066;fold.scale.x=s
  const back=soft([[-.115,-.04],[-.032,.176],[.068,.2],[.18,.006],[.179,-.042],[.047,-.145]],1)
  const flap=patch(fold,0,0,0,back,pink,(o,a)=>{
    a('#ec7c76',[[-.042,.133],[.055,.164],[.139,.026],[.11,-.052],[.018,-.079]])
    a('#d76465',[[.038,.136],[.186,.026],[.177,-.035],[.099,-.044]])
  })
  flap.rotation.y=-.17
  const foldOver=soft([[-.039,.154],[.054,.203],[.286,.069],[.235,-.039],[.114,-.124],[.048,-.041]],1)
  const tip=cut(fold,foldOver,'#ffa69a',(o,a,r,l)=>{
    l('#ffc3ad',.012,[.038,.182],[.103,.147],[.231,.064])
    l('#e0766b',.01,[-.014,.117],[.026,.069],[.06,.014],[.095,-.061])
  },0,0,.015,{thickness:.018,edgeWidth:.002,pxPerUnit:281})
  // Pin the paper at the top crease and roll the tip towards the reader.
  const pos=tip.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),x=pos.getX(i),u=(.19-y)/.3
    pos.setZ(i,pos.getZ(i)+.163*x+.109*u-.006*y)
  }
  pos.needsUpdate=true;tip.geometry.computeVertexNormals()
  return pivot
}
function nose(h,wrap){
  // .081 radius on the GLB's .185 half-head. Shorten the projection to
  // leave the mouthpiece clear when the first brother plays his flute.
  const stem=group(h,0,-.041,.304);stem.rotation.x=pi/2
  wrap(stem,'snout fold','#e77170',[[0,.142,.101],[.059,.156,.113],[.108,.153,.115]])
  const plate=formed(h,oval(0,0,.157,.121,38),'#f5807b',(o,a,r,l)=>{
    for(const d of sides){
      o('#a03d47',d*.059,.004,.024,.038)
      o('#77303c',d*.058,.013,.019,.023)
    }
    l('#ffac92',.009,[-.072,.089],[-.026,.103],[.011,.106])
  },.031)
  plate.position.set(0,-.041,.405)
}
function outfit(body,name,wrap){
  const mum=name==='mom',hat=name==='piga'
  const cloth=hat?pink:mum?'#d15558':name==='pigb'?'#438fc1':'#db3b40'
  wrap(body,'round tummy',pink,[[.296,.198,.173],[.434,.366,.254],[.647,.412,.298],[.874,.372,.249],[1.061,.298,.213],[1.196,.186,.165]])
  if(hat){
    wrap(body,'scarf',honey,[[.943,.361,.271],[.989,.369,.276],[1.097,.333,.231],[1.113,.25,.194]])
    const tie=patch(body,.261,.887,.257,soft([[-.075,.152],[.05,.135],[.081,-.122],[.045,-.14],[.041,-.094],[.024,-.152],[-.018,-.14],[-.036,-.099],[-.042,-.147],[-.075,-.151]],1),honey,(o,a,r,l)=>l('#de8423',.012,[-.058,.088],[.054,.117]))
    tie.rotation.z=.297;tie.rotation.y=.404
    return
  }
  wrap(body,'trousers',cloth,[[.28,.231,.18],[.368,.349,.248],[.553,.418,.309],[.712,.411,.303]])
  const bib=mum?milk:cloth
  const front=patch(body,0,.664,mum?.337:.312,soft(mum?
    [[-.319,-.226],[-.254,.247],[0,.268],[.254,.247],[.319,-.226],[0,-.267]]:
    [[-.281,.216],[0,.226],[.281,.216],[.285,-.047],[0,-.066],[-.285,-.047]],1),bib,
    (o,a,r,l)=>l('#ffe9c180',.009,[-.263,.181],[.263,.181]))
  const pos=front.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i)
    pos.setZ(i,pos.getZ(i)-(mum?.423:.417)*x*x-.167*Math.max(0,y))
  }
  pos.needsUpdate=true;front.geometry.computeVertexNormals()
  for(const s of sides){
    // The strip returns over the shoulder. Both ends run into the waist.
    for(const d of sides)wrap(body,'strap',bib,[
      [.654,.054,.023,s*.226,d*.242],[.841,.053,.028,s*.215,d*.255],
      [.965,.055,.028,s*.221,d*.187],[1.052,.054,.042,s*.241,d*.125],
      [1.095,.055,.075,s*.246,d*.054]
    ])
    disk(body,s*.215,.836,mum?.32:.308,.047,.047,'#f9bf52',(o)=>{
      for(const v of sides)o('#ae5a2d',v*.014,0,.006)
    })
  }
  if(mum){
    for(let i=-4;i<=4;i++){
      const x=i*.064
      disk(body,x,.438+.032*Math.abs(i/4),.338-.423*x*x,.037,.034,milk)
    }
  }
  const pocket=soft([[-.19,.103],[.19,.103],[.18,-.054],[.074,-.105],[0,-.114],[-.131,-.082],[-.19,-.035]],1)
  cut(body,pocket,shade(bib,.859),(o,a,r,l)=>{
    for(let i=-4;i<=4;i++)l('#ffebb090',.007,[i*.037-.009,.078],[i*.037+.01,.078])
    l('#ffedcf8c',.008,[-.163,.044],[-.152,-.031],[-.097,-.062],[0,-.085],[.083,-.067],[.15,-.034],[.158,.043])
  },0,mum?.612:.581,mum?.354:.321,{thickness:.018,edgeWidth:.005,pxPerUnit:226})
  return cloth
}
function hats(h,name,wrap){
  if(name==='piga'){
    const hat=group(h,.032,.396,-.008)
    hat.rotation.z=.22
    const reed='#eeb054'
    const brim=cut(hat,oval(0,0,.373,.305,40),'#f7c977',(o,a,r,l)=>{
      o('#df8c42',0,0,.317,.259)
      o('#f6b663',0,0,.306,.248)
    },0,.006,0,{edgeWidth:.006,thickness:.031,pxPerUnit:239})
    brim.rotation.x=-pi/2
    wrap(hat,'straw hat',reed,[[.008,.246,.213],[.119,.205,.18],[.166,.154,.142]])
    wrap(hat,'sienna ribbon','#ad542c',[[.024,.245,.211],[.072,.23,.202]])
    wrap(hat,'straw seam','#ffce7f',[[.113,.211,.179],[.124,.206,.178]])
  }else if(name==='pigc'){
    const hat=group(h,-.056,.38,.012);hat.rotation.z=-.186
    wrap(hat,'cap',milk,[[-.02,.272,.217],[.059,.262,.205],[.142,.163,.148],[.171,.076,.069]])
    disk(hat,0,0,.181,.277,.155,milk).rotation.x=-1.345
    patch(hat,0,.062,.213,[[-.009,0],[.009,0],[.007,.094],[-.007,.094]],'#dfbb86').rotation.x=-.742
    disk(hat,0,.173,.022,.035,.019,'#f1d6a5')
  }else if(name==='mom'){
    const scarf=group(h,0,.35,.042)
    wrap(scarf,'kerchief','#d44546',[[-.08,.385,.31],[.03,.339,.267],[.134,.238,.206],[.166,.055,.068]])
    for(const s of sides)disk(scarf,-.406,.066+s*.033,.031,.147,.079,'#c74340').rotation.z=.547*s
    disk(scarf,-.341,.069,.074,.061,.069,'#e15a54')
    for(let i=-2;i<=2;i++)disk(scarf,i*.103,-.014,.317-.87*(i*.103)**2,.017,.017,milk)
  }
}
function hoofTip(p,x,y,z,w,d){
  const cloven=soft([[-.93,.68],[.93,.68],[.903,-.28],[.66,-.71],[.237,-.741],[.021,-.271],[-.142,-.719],[-.642,-.657],[-.885,-.381]].map(([x,y])=>[x*w,y*w]),1)
  const tip=formed(p,cloven,hoof,(o,a,r,l)=>l('#742b35',.009,[0,-.681*w],[.012*w,-.128*w]),d)
  tip.position.set(x,y,z);tip.scale.y=.907
}
function curledTail(body){
  const pin=group(body,0,.496,-.268)
  const ribbon=[]
  for(const edge of sides){
    for(let j=0;j<=36;j++){
      const t=(edge>0?36-j:j)/36,r=.166-.107*t+.021*edge,a=pi*(1.11+2.65*t)
      ribbon.push([.157+r*cos(a),.031+r*sin(a)])
    }
  }
  patch(pin,0,0,0,ribbon,'#fc9887',null,1.17)
  return pin
}
export function pig({rig,h,ears,wrap,name}){
  const cloth=outfit(rig.body,name,wrap)
  for(const {s,arm,leg,hand,foot} of rig.limbs){
    for(const [chain,w] of [[arm,.099],[leg,.127]]){
      for(const [piece,l,r] of [[chain.base,chain.upper,w],[chain.joint,chain.lower,w*.925]]){
        wrap(piece,'limb',pink,[[-l-.031,r*.67,r*.66],[-l+.03,r*.92,r*.873],[-l*.5,r,r*.925],[.022,r*.94,r*.86],[.067,r*.635,r*.612]])
      }
    }
    if(cloth)wrap(leg.base,'trouser hem',cloth,[[-.097,.135,.135],[.027,.15,.152]])
    hand.scale.setScalar(.89)
    wrap(hand,'forehoof',pink,[[-.063,.107,.094],[.033,.101,.089],[.091,.073,.068]])
    hoofTip(hand,0,-.058,.021,.118,.092)
    wrap(foot,'hoof',hoof,[[.002,.12,.131],[.036,.139,.149],[.126,.108,.11]]).position.z=.036
    hoofTip(foot,0,.069,.129,.114,.069)
    ears.push(ear(h,s))
  }
  const portrait=facePrint(h,pink,true)
  nose(h,wrap);hats(h,name,wrap)
  const tail=curledTail(rig.body)
  function face(t,o){
    const blink=Math.max(o.shut,o.sleep,1-Math.abs((t+o.phase)%3.89-.18)/.126)
    portrait.animate(t,o,blink,o.open)
  }
  return {face,tail,muzzle:.345}
}
