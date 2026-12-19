// One press-formed palm with four round-ended, overlapping paper tabs.
// Every tab has a fold at the knuckle. A thumb opposes the folds. The
// palm faces +Z, fingers point down, and the thumb is on the actor's outside.
import {group,soft,mix} from '../paper.js?v=tales29'
import {formed} from '../formed.js?v=tales29'
export function makeHand(l,skin){
  const wrist=group(l.hand,0,0,0),palm=group(wrist,0,0,0)
  palm.scale.x=l.s
  const piece=(parent,name,points,x,y,z,d,paint)=>{
    const m=formed(parent,soft(points,2),skin,paint,d)
    m.name=name;m.position.set(x,y,z)
    return m
  }
  piece(palm,'folded palm',[[-.052,.078],[.045,.078],[.081,.017],[.078,-.065],
    [.022,-.08],[-.065,-.067],[-.082,.012]],0,-.041,0,.052,(o,a,r,line)=>{
    line('#cc754d77',.005,[-.041,-.023],[-.008,-.016],[.021,-.016])
    line('#d7784a66',.005,[.04,-.021],[.023,-.002],[.025,.022])
  })
  const digits=[.072,.091,.099,.087].map((h,j)=>{
    const pin=group(palm,(j-1.5)*.036,-.089,.002),w=j===0?.018:.021
    piece(pin,'finger '+j,[[-w,.024],[w,.024],[w*.96,-h*.68],[w*.61,-h],
      [-.53*w,-h],[-w*.9,-h*.77]].map(([x,y])=>[x,y+h*.37]),0,-h*.37,0,.026)
    return pin
  })
  const thumb=group(palm,.049,-.037,.016)
  piece(thumb,'folded thumb',[[-.026,.047],[.031,.049],[.033,-.021],
    [.019,-.056],[-.017,-.056],[-.03,-.029]],0,-.035,.002,.032)
  function curl(open,grip=0,point=false){
    for(const [j,pin] of digits.entries()){
      const extend=point&&j===3?1:open
      pin.rotation.set(-mix(.84-.08*j+grip*.69,.054,extend),0,(j-1.5)*(.027+.116*extend),'ZXY')
    }
    thumb.rotation.set(-.64+.46*open-.29*grip,-.25-.53*grip,.36+.67*open-.71*grip,'YXZ')
  }
  function show(kind,_,angle=0){
    const hold=kind==='hold'||kind==='promise',open=kind==='open'||kind==='point'
    wrist.rotation.set(hold?-.42:-.11,-l.s*(open?.24:hold?.47:1.12),angle,'ZXY')
    curl(kind==='open'?1:0,hold||kind==='point'?1:0,kind==='point')
  }
  // Hand under the chassis, fingers up around the sill. Roll the hand over
  // to the roof as the toy comes down to the rug.
  function carry(roll){
    wrist.rotation.set(mix(-1.29,-1.92,roll),-l.s*.159,0,'YXZ')
    curl(0,0)
    for(const pin of digits)pin.rotation.x=mix(-.935,.973,roll)
    thumb.rotation.set(-.4+.59*roll,-.08-.14*roll,.863-.697*roll)
  }
  l.gesture={wrist,curl,show,carry}
}
