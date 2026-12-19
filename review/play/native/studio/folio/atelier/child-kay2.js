// Short hair follows a rolled rim from the forehead to the nape. The fringe
// is cut to the asymmetric part and three tips on rc_child_stand / turn.
import {pi,sin,cos,cut,group,oval,rect,soft,sides,patch,disk} from '../paper.js?v=tales29'
import {outfit} from '../../../cast/paper-outfit.js?v=fern2'
import {formed} from '../formed.js?v=tales29'
import {facePrint,surface} from './print.js?v=press1'
const hair='#392823',skin='#ffd09a',cuff='#ef9c27',shirt='#ffca39',blue='#3876ad'
function hairCut(head){
  const pattern=[[-pi,-.21],[-2.16,-.175],[-1.73,-.072],[-1.43,-.006],[-1.29,-.073],
    [-1.11,.067],[-.77,.135],[-.73,.041],[-.415,.145],[-.377,.053],
    [-.047,.151],[-.017,.052],[.186,.118],[.526,.226],[.728,.128],[1.021,.068],
    [1.287,-.083],[1.49,.02],[1.72,-.058],[2.18,-.183],[pi,-.21]]
  const shell=cut(head,rect(2.8,.8,0,-.3),hair,(o,a,r,l)=>{
    for(let j=-10;j<10;j++){
      const x=j*.128
      const d=x>.207?.144:-.182
      l('#9f593c49',.013,[x,.032],[x-d*.34,.127],[x-d*.755,.219],[x-d,.274])
      l('#28192069',.008,[x+.03,.087],[x+.03-d*.34,.182],[x+.03-d*.755,.258])
    }
  },0,0,0,{edgeWidth:0,pxPerUnit:213})
  shell.name='wrapped hair and fringe'
  // Include tips in the angular mesh. A slight sweep pulls each lock across
  // the forehead without making a separate plate in front of the face.
  surface(shell,(angle,t)=>{
    const f=(angle/pi+1)*.5*(pattern.length-1)
    const i=Math.max(0,Math.min(pattern.length-2,Math.floor(f)))
    const u=f-i,[a,y]=pattern[i],[b,z]=pattern[i+1]
    const rim=Math.asin((y+u*(z-y)-.032)/.422)
    const rise=Math.max(0,(t-.1)/.9)
    const v=rim+(pi/2-rim)*rise
    const theta=a+u*(b-a)+.26*sin(rise*pi)*(1-rise)
    const r=cos(v)*(1+.025*cos(9*theta+.41)*cos(v))*(t===0?.826:t<.1?.967:1)
    return [.454*r*sin(theta),.032+.422*sin(v),.382*r*cos(theta)-.017,(a+u*(b-a))*.403,.032+.422*sin(v)]
  },(pattern.length-1)*4,20)
  const tuft=patch(head,.083,.414,.005,soft([[-.142,-.014],[-.059,.053],[.026,.061],[.02,.113],[.133,.049],[.185,-.033]],1),hair)
  tuft.rotation.y=-.314
}
function returnFolds(limb){
  // Turn the four existing gestures into slightly cupped paper hands. The
  // wrist pin stays put, including the separate thumb on a held object.
  const {gesture}=limb
  for(const [kind,card] of Object.entries(gesture.cards)){
    const geo=card.geometry,pos=geo.attributes.position
    const curl=kind==='rest'?.026:kind==='hold'?.016:.011
    for(let j=0;j<pos.count;j++){
      const x=pos.getX(j),t=Math.min(1,Math.max(0,-pos.getY(j)/.112))
      pos.setZ(j,pos.getZ(j)+curl*t*t-.009*(x/.082)**2)
    }
    pos.needsUpdate=true;geo.computeVertexNormals()
  }
  const pad=formed(gesture.cards.rest,oval(0,0,.023,.043,18),skin,null,.019)
  pad.position.set(-.05,-.01,.016)
  pad.rotation.z=-.39
}
export function child(H,rig){
  const {neck,body,limbs}=rig
  const wrap=outfit(H,rig,{shortSleeve:true,sleeve:shirt,cuff,skin,hose:skin,leather:'#fff8df',sole:'#cf9c66',trim:'#f8dfbc'})
  wrap(body,'neck',skin,[[1.077,.111,.082,.053],[1.387,.104,.081,.05]])
  wrap(body,'shorts',blue,[[.513,.212,.149,.069],[.683,.217,.156,.054]])
  wrap(body,'t-shirt',shirt,[[.613,.254,.174,.078],[.775,.236,.166,.074],[.968,.229,.163,.07],[1.097,.269,.151,.078],[1.149,.211,.128,.055],[1.181,.116,.1,.04]])
  wrap(body,'collar',cuff,[[1.149,.182,.134,.089],[1.183,.116,.101,.058]])
  wrap(body,'turned hem','#f5b932',[[.601,.253,.176,.078],[.635,.256,.177,.078]])
  const pocket=cut(body,soft([[-.06,.052],[.06,.052],[.056,-.033],[0,-.063],[-.056,-.033]],1),'#ffd858',(o,a,r,l)=>{
    l('#cd7e28',.008,[-.056,.026],[.056,.026])
    o('#d74f38',.022,.046,.012)
  },.103,.926,.172,{edgeWidth:.002,thickness:.009,pxPerUnit:423})
  pocket.rotation.y=.016
  for(const l of limbs){
    const {leg,foot,s}=l
    wrap(leg.base,'denim',blue,[[-.164,.112,.105,.054],[.029,.108,.114,.05]])
    wrap(leg.base,'turned cuff','#5695be',[[-.169,.115,.11,.052],[-.135,.116,.111,.051]])
    wrap(leg.joint,'sock','#fff5d8',[[-.25,.069,.067,.039],[-.158,.07,.068,.041]])
    for(const i of [0,1]){
      const strap=cut(foot,soft(rect(.131,.028),1),'#fff9ef',null,0,.097+.025*i,.155-.042*i,{thickness:.009,edgeWidth:.002,pxPerUnit:334})
      strap.rotation.x=-.78;strap.rotation.z=.042*s
    }
    returnFolds(l)
  }
  return portraitOf(neck)
}
export function portraitOf(neck){
  const head=group(neck,0,.401,0)
  head.name='이현이'
  const portrait=facePrint(head,skin)
  for(const s of sides){
    const ear=formed(head,oval(0,0,.082,.095,24),skin,(o,a,r,l)=>{
      o('#ec996d',.006*s,0,.043,.056)
      o('#ffc88d',-.009*s,-.013,.031,.035)
    },.049)
    ear.position.set(.393*s,-.107,-.006);ear.rotation.y=.535*s
  }
  hairCut(head)
  return {head,eyes:portrait.eyes,express(t,o,sp,shut){
    portrait.animate(t,{...o,joy:o.grin?1:0,surprise:o.surprised?1:0,look:o.look*2.3},shut,sp?.open)
  }}
}
