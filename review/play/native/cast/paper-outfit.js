// Tailor every sleeve and stocking to its two pins. A joint is covered
// from either side of the bend, even when the camera sees the cut edge.
import {paperKit} from './paper.js'

export function outfit(H,rig,{sleeve,cuff,skin,hose,leather,sole,trim,boots=false}){
  const kit=paperKit(H,{T:.016,ppu:184,depth:.18})
  function wrap(parent,name,tint,rings){
    return kit.tube(name,rings,{parent,tint,capTop:true,capBottom:true})
  }
  const round=(y,r)=>[y,r,r,r*.58]
  for(const {arm,leg,hand,foot} of rig.limbs){
    const a=arm.upper,b=arm.lower,c=leg.upper,d=leg.lower
    wrap(arm.base,'sleeve',sleeve,[round(-a-.053,.04),round(-a,.074),round(-.105,.096),round(-.027,.104),round(.055,.074),round(.078,.036)])
    wrap(arm.joint,'elbow',sleeve,[round(-b+.039,.064),round(-.019,.079),round(.042,.061),round(.063,.034)])
    wrap(arm.joint,'cuff',cuff,[round(-b+.026,.073),round(-b+.081,.076)])
    wrap(hand,'palm',skin,[[-.074,.047,.031,.02],[-.018,.077,.058,.036],[.056,.061,.047,.028]])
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
