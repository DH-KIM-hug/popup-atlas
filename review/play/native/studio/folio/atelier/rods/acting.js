// The exceptions here refer to the unchanged audio edition. Staging notes use
// seconds, so a reverse seek into the middle of an embrace has the same pose.
import {V,pi,cos,sin,mix,ease} from '../../paper.js?v=tales29'

export function block(H,spec,t,o){
  const {id,name}=spec
  if(id==='cinderella'&&t>=266.801&&t<301.471&&o.walk?.total===4.617){
    // The ninth plate's runner has ten landings. Arrest both coordinates
    // on each tread. The glass slipper stays on the fifth landing.
    const steps=[0,.087,.185,.282,.381,.508,.61,.709,.81,.902,1]
    const u=o.walk.d/o.walk.total
    const j=Math.max(1,steps.findIndex(s=>s>=u))
    const a=steps[j-1],b=steps[j],p=ease(u,a+.11*(b-a),b-.19*(b-a))
    const v=mix(a,b,p),z=mix(-1.511,.289,v),cam=H.camera
    const pitch=-cam.rotation.x,f=Math.tan(cam.fov*pi/360)
    const y=(1-2*mix(.345,.684,v))*f
    const d=(cam.position.z-z)/(cos(pitch)+y*sin(pitch))
    o.x=(2*mix(.808,.456,v)-1)*f*cam.aspect*d
    o.z=z
    o.y=mix(cam.position.y+d*(y*cos(pitch)-sin(pitch)),.078,ease(v,.917,1))+.103*sin(pi*p)
    o.scale=.633+.116*v
    o.walk={d:0,total:0,dir:0}
    if(name==='gown')o.lost=v>=.508
    if(name==='prince')o.y+=.013
  }
  if(id==='hansel'&&t>403.4&&t<416.42){
    // Show both children to the audience during the lift. A small rock of
    // the handles replaces a full revolution that would hide one face.
    const w=ease(t,403.4,405.04)*(1-ease(t,414.81,416.42))
    const d=name==='gret'?1:name==='hans'?-1:0
    const rock=sin((t-405.04)*2.9)
    const lift=ease(t,404.9,406.1)*(1-ease(t,415.1,416.1))
    o.x=mix(o.x,.133+d*1.005+.069*rock,w)
    o.z=mix(o.z,.648+Math.abs(d)*.12,w)
    o.y=mix(o.y,.078+Math.abs(d)*lift*(.689+.043*d*rock),w)
    o.yaw=mix(o.yaw,-d*.47,w)
    o.tilt+=w*(d*.11+rock*.035)
    o.holdChildren=w
    o.worldHands=null
    o.hands=null
  }
  if(id==='unicorn'&&name==='kid'&&t>312.4&&t<318.47){
    const hug=ease(t,312.471,313.768)
    o.x-=.47*hug
    o.cuddle=hug
    o.tilt-=.185*hug
  }
}
export function hold(v,o,t,d,target){
  const {id,name}=v
  if(o.holdChildren){
    if(name==='father')target.lerp(V(d*.808,.967),o.holdChildren)
    else{
      const orient=name==='gret'?1:-1
      target.lerp(V(-orient*(d===orient?.264:.705),d===orient?.627:.807),o.holdChildren)
    }
  }
  if(o.cuddle){
    target.lerp(V(d===1?.796:.359,d===1?1.122:.897),o.cuddle)
  }
  if(id==='red_hood'&&name==='granny'){
    const h=ease(t,298.25,299.43)*(1-ease(t,303.23,304.76))
    if(h)target.lerp(V(d===1?.608:.345,d===1?.693:.831),h)
  }
  if(id==='kkultteok'&&name!=='dog'&&t>394.7&&t<399){
    const w=ease(t,394.7,395.61)*(1-ease(t,398.01,399))
    target.lerp(V(name==='agi'?d*.52:name==='nuna'?.497:-.497,.815+.119*d),w)
  }
}
