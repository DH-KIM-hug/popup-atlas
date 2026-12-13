// Tailor every sleeve and stocking to its two pins. A joint is covered
// from either side of the bend, even when the camera sees the cut edge.
import * as T from 'three'
import {paperKit} from './paper.js'

export function outfit(H,rig,{sleeve,cuff,skin,hose,leather,sole,trim,boots=false,shortSleeve=false}){
  const kit=paperKit(H,{T:.016,ppu:184,depth:.18})
  function wrap(parent,name,tint,rings){
    return kit.tube(name,rings,{parent,tint,capTop:true,capBottom:true})
  }
  const round=(y,r)=>[y,r,r,r*.58]
  for(const limb of rig.limbs){
    const {leg,foot}=limb
    const c=leg.upper,d=leg.lower
    if(shortSleeve){
      // The bare forearm narrows into the wrist without a shirt cuff. A
      // narrow return on each cut keeps it visible as it turns edge-on.
      const {arm}=limb,a=arm.upper,b=arm.lower
      wrap(arm.base,'upper arm',skin,[[-a-.042,.043,.028,.015],[-a,.067,.042,.021],[-.103,.073,.054,.024]])
      wrap(arm.base,'short sleeve',sleeve,[[-.177,.105,.083,.034],[.01,.102,.082,.036],[.061,.06,.054,.024]])
      wrap(arm.base,'hem',cuff,[[-.184,.107,.086,.037],[-.162,.106,.086,.036]])
      wrap(arm.joint,'forearm',skin,[[-b-.019,.046,.033,.015],[-b+.061,.055,.038,.016],
        [-.061,.072,.046,.019],[.006,.067,.044,.019],[.043,.046,.028,.014]])
    }
    sleeves(kit,limb,{sleeve,cuff,skin,shortSleeve})
    wrap(leg.base,'thigh',hose,[round(-c-.043,.048),round(-c,.068),round(.03,.085)])
    wrap(leg.joint,'stocking',hose,[round(-d-.044,.05),round(-.094,.062),round(.013,.067),round(.046,.046)])
    const h=rig.measure.ankle
    wrap(foot,'outsole',sole,[[0,.088,.146,.046,0,.047],[.031,.094,.15,.051,0,.047]])
    wrap(foot,'shoe',leather,[[.029,.091,.147,.05,0,.047],[.073,.093,.145,.055,0,.047],
      [.104,.086,.119,.051,0,.033],[h+.012,.079,.085,.044,0,-.002],[h+(boots?.133:.027),.077,.079,.042]])
    wrap(foot,'instep',trim,[[.101,.088,.038,.023,0,.098],[h+.009,.079,.029,.014,0,.068]])
  }
  return wrap
}
// A skirt hangs around the legs. The waistband follows the hip height,
// but the hem does not rotate with a reach or a turn of the shoulders.
export function bellSkirt(H,rig,{hem,dress,apron,trim}){
  const K=paperKit(H,{T:.022,ppu:252})
  const rings=[[hem,.417,.348,.163],[.622,.344,.277,.125],[.884,.245,.162,.075]]
  const cloth=K.tube('pleated skirt',rings,{parent:rig.root,tint:dress,inside:dress,capTop:true,
    paint(P,S){
      S.fill(P,f=>f.side==='f'&&apron?apron:dress)
      S.print(P,(c,f)=>{
        if(f.kind!=='side')return
        const {x0,x1,y1}=f.box
        const w=x1-x0
        const line=(ax,ay,bx,by,col,width)=>{
          c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()
        }
        const flat=f.side==='f'&&apron
        if(!flat){
          for(let j=1;j<=3;j++){
            const a=(j-2)*.63
            line(f.h0*a,0,f.h1*a,y1,'#50221455',.013)
            line(f.h0*a+.012,0,f.h1*a+.009,y1,'#ffbf7f44',.008)
          }
        }
        if(!f.i){
          const n=Math.round(w/.07)
          c.fillStyle=trim
          for(let j=0;j<n;j++){
            c.beginPath();c.arc(x0+(j+.5)*w/n,.002,.039,0,Math.PI*2);c.fill()
          }
          line(x0,.053,x1,.053,flat?dress:trim,.009)
        }else line(x0,y1-.023,x1,y1-.023,'#773822',.051)
      })
    }})
  return {cloth,rings,fit(){cloth.position.y=rig.body.parent.position.y-rig.measure.hip}}
}

// A folded sleeve has one broad die-cut face with a narrow return along
// the seam. The two cards meet on the elbow pin, with the cuff on top.
// Cut on the bias, so the shoulder stays covered when the hand is raised.
function rounded(outline){
  return outline.flatMap(([x,y],i)=>{
    const [a,b]=outline[(i+1)%outline.length]
    return [[.81*x+.19*a,.81*y+.19*b],[.19*x+.81*a,.19*y+.81*b]]
  })
}
function stroke(g,c,w,...pts){
  g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round'
  g.beginPath();for(const [x,y] of pts)g.lineTo(x,y)
  g.stroke()
}

const patterns={
  rest:[[-46,63],[39,63],[57,3],[54,-50],[42,-84],[22,-85],[12,-96],[-7,-94],[-19,-87],[-33,-89],[-48,-67],[-51,-23],[-67,-44],[-82,-32],[-80,-9],[-58,16]],
  open:[[-43,57],[41,57],[67,3],[88,-69],[71,-78],[55,-62],[44,-35],[51,-105],[28,-112],[15,-45],[9,-119],[-14,-119],[-19,-48],[-34,-108],[-55,-104],[-54,-29],[-88,-46],[-107,-41],[-102,-19],[-64,13]],
  hold:[[-47,63],[42,63],[66,19],[64,-30],[54,-50],[32,-49],[19,-62],[-5,-59],[-18,-65],[-43,-58],[-55,-24],[-67,12]],
  promise:[[-56,41],[-9,54],[-8,107],[6,149],[47,151],[65,127],[51,110],[30,114],[31,78],[54,28],[58,-19],[35,-51],[-32,-57],[-62,-29]],
  point:[[-45,62],[44,62],[62,11],[59,-36],[30,-54],[-6,-47],[-20,-124],[-49,-123],[-54,-29],[-80,-12],[-77,9]]
}

function sleeves(kit,l,{sleeve,cuff,skin,shortSleeve}){
  const {arm,hand,s}=l,a=arm.upper,b=arm.lower
  const ink='#814120',light='#fff1ca'
  function part(parent,name,color,path,detail,offset={}){
    const print=P=>{P.fill(color);if(detail)P.draw(detail)}
    const card=kit.card([rounded(path),print],{name,parent,tint:color,thick:.027,
      rim:.004,k:1.8,tone:.006,...offset})
    card.scale.x=s
    return card
  }
  if(!shortSleeve){
    const upper=[[-.061,.053],[.005,.072],[.082,.037],[.101,-.063],
      [.072,-a-.015],[.039,-a-.054],[-.038,-a-.051],[-.069,-a+.007],[-.089,-.078]]
    const lower=[[-.06,.036],[.005,.059],[.063,.031],[.068,-.047],[.054,-b+.024],[-.056,-b+.023],[-.073,-.043]]
    part(arm.base,'sleeve',sleeve,upper,g=>{
      stroke(g,'#78412748',.014,[.071,-.05],[.026,-.126],[.051,-.19])
      stroke(g,'#fff1ca88',.009,[-.047,.014],[-.057,-.06],[-.034,-.169])
      stroke(g,'#7a3a1838',.017,[-.081,-.173],[.076,-.195])
    })
    part(arm.base,'shoulder pleat',sleeve,[[.023,.054],[.104,.012],[.115,-.055],[.065,-.201],[.04,-.127],[.069,-.035]],null,
      {ry:.68*s,z:.028,thick:.022})
    part(arm.joint,'elbow',sleeve,lower,g=>{
      stroke(g,'#8345235c',.011,[-.054,-.006],[-.027,-.046],[.042,-.063])
      stroke(g,'#fff1ca91',.009,[-.051,-.082],[-.042,-.161])
    },{z:.014,thick:.035})
    part(arm.joint,'cuff',cuff,[[-.076,-b+.099],[.072,-b+.086],[.078,-b+.027],
      [.046,-b+.013],[.018,-b+.025],[0,-b+.012],[-.025,-b+.024],[-.052,-b+.015],[-.073,-b+.031]],g=>{
      stroke(g,ink,.007,[-.079,-b+.084],[.077,-b+.071])
      stroke(g,light,.011,[-.071,-b+.053],[.072,-b+.042])
    },{z:.018,thick:.046})
  }

  // The grip stays at the solved wrist. Alternate hand cuts revolve on
  // a second pin, so a prop never inherits the waving or pointing gesture.
  const wrist=new T.Group()
  hand.add(wrist)
  const cards={}
  for(const [name,points] of Object.entries(patterns)){
    cards[name]=part(wrist,name==='rest'?'palm':name,skin,points.map(([x,y])=>[x*.001,y*.001]),g=>{
      const sep='#b7623e'
      if(name==='rest'){
        stroke(g,sep,.005,[-.018,-.087],[-.022,-.053])
        stroke(g,sep,.005,[.015,-.087],[.011,-.055])
      }else if(name==='hold'||name==='promise'){
        for(const x of [-.02,.016])stroke(g,sep,.006,[x,-.061],[x-.005,-.032])
      }else if(name==='open'){
        stroke(g,'#d8885b',.006,[-.057,-.028],[-.03,-.007],[-.011,-.006])
      }
    },{z:.014,thick:.029,k:2.6})
  }
  const thumb=part(wrist,'folded thumb',skin,[[-.066,.034],[-.043,.049],[.02,.016],[.032,-.011],
    [.017,-.026],[-.041,-.008],[-.065,.004]],null,{z:.043,thick:.021})
  const delta=new T.Vector3()
  l.gesture={wrist,cards,thumb,show(kind,wave=0,angle){
    for(const [name,card] of Object.entries(cards))card.visible=name===kind
    const hold=kind==='hold'||kind==='promise'
    thumb.visible=hold
    if(angle!==undefined){
      wrist.rotation.set(.035,-s*.092,angle,'YXZ')
      return
    }
    const elbow=hand.worldToLocal(arm.joint.getWorldPosition(delta))
    const drift=T.MathUtils.clamp(-elbow.x*2.3,-.51,.51)
    const lift=T.MathUtils.smoothstep(l.target.y,.77,1.26)
    wrist.rotation.set(.09,-s*.22,hold?0:T.MathUtils.lerp(drift,s*(2.76+wave),lift),'YXZ')
  }}
}
