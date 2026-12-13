import {T,V,pi,tau,sin,cos,mix,ease,group,cut,soft,board,disk,rect,oval,navy,cream,ink,wood,gold,sides} from './stock.js?v=toy1'
import {motor} from './motor.js?v=toy1'
import {town} from './town.js?v=fern2'
import {boy,butterfly,doll} from './cast.js?v=fern2'
export function makeFilm(H,tl){
  const {camera,scene}=H
  const kid=boy(H),fly=butterfly(scene),friends=[0,1,2,3].map(i=>doll(scene,i))
  const ids=['red','police','fire','amb','tow']
  const cars=Object.fromEntries(ids.map(id=>[id,motor(scene,id)]))
  const set=town(H)
  const cable=group(scene)
  const links=Array.from({length:12},()=>cut(cable,oval(0,0,.091,.064,16),navy,null,0,0,0,{holes:[oval(0,0,.055,.032,16)]}))
  const hook=cut(cable,soft([[-.176,.083],[-.177,-.069],[-.073,-.141],[.103,-.099],[.122,.184],[.036,.171],[.033,-.048],[-.101,-.052]],1),gold)
  function render(t,sp,coverAt,lens){
    const cover=coverAt!==undefined
    if(cover)t=coverAt
    kid.root.rotation.set(0,0,0)
    // Leave the garden on screen through "이현이가 떠난 자리에" so
    // the change to toy scale follows a beat with the car alone.
    const gardenEnd=tl.scenes[2].lines[1].t0-.541
    const chapter=cover?0:tl.scenes.find(s=>t<(s.index===1?gardenEnd:s.tOut))?.index??10
    const sc=tl.scenes[chapter],age=cover?3:t-(chapter?sc.tIn:0)
    const at=n=>sc.lines[n-1].t0,end=n=>sc.lines[n-1].t1
    const E=(a,b)=>ease(t,a,b)
    const pulse=(a,b,w=.56)=>E(a,a+w)*E(b,b-w)
    for(const obj of [kid.root,fly.g,...friends.map(f=>f.g),...Object.values(cars).map(c=>c.g)])obj.visible=false
    const cam=(x,y,z,width,yaw=.145,pitch=.289)=>{
      camera.fov=28;camera.near=.12;camera.far=100
      const dist=width/(2*Math.tan(14*pi/180)*Math.min(1.664,camera.aspect))
      camera.position.set(x+dist*sin(yaw)*cos(pitch),y+dist*sin(pitch),z+dist*cos(yaw)*cos(pitch))
      camera.lookAt(x,y,z);camera.updateProjectionMatrix()
      camera.projectionMatrix.elements[9]-=cover?0:Math.min(.141,.089*camera.aspect)
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      lens.target.set(x,y,z);lens.setFocus(x,y,z);lens.fitShadow(lens.lights,lens.target)
      lens.post.o.focusBand=.564
    }
    cable.visible=false
    const dusk=chapter===10?E(at(1),at(6)+2):0
    lens.lights.key.intensity=3.036-1.481*dusk
    lens.lights.key.color.set('#ffe9cf').lerp(new T.Color('#9faee6'),dusk*.72)
    const road=chapter>=2&&chapter<=8
    const hill=chapter===7?set.hill:0
    const car=(id,x,z,d=0,scale=1,o={})=>{
      const y=(road?.025:.008)+(hill?1.64+x*sin(hill):0)
      cars[id].drive(t,x*cos(hill),z,d,scale,{y,pitch:hill,speak:sp?.who===id?sp.level:0,...o})
    }
    // A single displacement drives the wheel pins and the camera on long runs.
    const drift=(a,b,x,X)=>{
      const f=Math.max(0,Math.min(1,(t-a)/(b-a))),r=Math.min(.26,.72/(b-a))
      const u=f<r?f*f/(2*r):f>1-r?1-r-(1-f)**2/(2*r):f-r/2
      return mix(x,X,u/(1-r))
    }
    // Smoothstep has a closed-form inverse. Sample body yaw at the footfall
    // rather than dragging a supporting foot round when the child turns.
    const stride=(x,origin,span,face,a,b)=>({
      x,heading:span>0?pi/2:-pi/2,dist:Math.abs(x-origin),distance:Math.abs(span),
      facingAt:d=>face(mix(a,b,.5-sin(Math.asin(1-2*T.MathUtils.clamp(d/Math.abs(span),0,1))/3)))
    })
    const lift=(start,height=.181)=>height*Math.max(0,sin(pi*Math.min(1,Math.max(0,(t-start)/.552))))
    const hold=(p,s=.221)=>car('red',p.x,p.z+.057,0,s,{y:p.y-.028,blink:dusk,light:dusk<.86})
    const driveAlong=(names,positions,d,z=0)=>names.forEach((id,i)=>car(id,positions[i]+d,z,d,1,{alert:sp?.who===id}))
    const tow=(x,v)=>{
      cable.visible=true
      const a=V((x-.947)*cos(hill),.025+(hill?1.64+(x-.947)*sin(hill):0)+1.109,.152)
      const b=V((x-1.347)*cos(hill),.025+(hill?1.64+(x-1.347)*sin(hill):0)+.342,.206)
      b.lerp(V(a.x,.46+a.y-.823,.144),1-v)
      links.forEach((m,i)=>{
        const f=i/links.length
        m.position.copy(a).lerp(b,f)
        m.rotation.y=i%2?.773:0
        m.visible=i<Math.ceil(links.length*v+4*(1-v))
        if(v<1)m.position.lerpVectors(a,b,i/(4+8*v))
      })
      hook.position.copy(b)
    }
    const gate=chapter===2?E(at(5),at(5)+1.963):0
    const wet=chapter===4?pulse(at(4)+1,end(5),.682):0
    const release=chapter===1?at(5)+2.29:Infinity
    set.show(chapter,age,t,{afterDrop:t-release-.553,cover,open:gate,water:wet,out:chapter===4?E(at(5)+.661,end(5)-.662):0})
    if(cover){
      const portrait=camera.aspect<1.1
      const phase=t%7.6
      const gesture=(a,b,c,d)=>ease(phase,a,b)*ease(phase,d,c)
      const attend=gesture(.11,.54,3.37,4.28)
      const wave=q=>.365*sin((q-1.104)*tau/.934)*ease(q,.892,1.288)*ease(q,3.142,2.58)
      const lift=gesture(.431,1.109,2.991,3.868),bend=gesture(.55,1.211,3.047,3.767)
      const hello={lift,bend,sweep:wave(phase),follow:.71*(wave(phase-.088)-wave(phase))}
      kid.pose(t,{x:portrait?-.182:-.786,yaw:.124,nod:.132-.189*attend+.026*cos(3*t),
        look:.126-.127*attend,tilt:-.023-.077*attend,roll:.024*lift,hello,grin:attend>.92,
        hands:[null,[.299,.895+.042*attend,.342]],grips:[0,1],fingers:[bend>.36?'open':'rest']},null)
      hold(kid.hand(1),.245)
      cam(portrait?.073:.068,portrait?1.044:1.081,0,portrait?3.427:5.367,.072,.226)
    }else if(chapter===0){
      const reach=E(at(1)+1,at(2))
      const up=E(end(4)-.281,at(5)+1.394)
      const play=pulse(at(4)-1,end(4),.568)
      const roll=.266*sin((t-at(4))*3.169)*play
      const x=-.028+roll,z=.397,scale=.241
      kid.pose(t,{x:-.452,yaw:.39,nod:.093-.347*(1-up),lean:.548*(1-up),down:.288*(1-up),
        tilt:-.106*pulse(at(2),end(2)),look:.174*cos(t*.733),
        worldHands:[null,[x,.235,z]],hands:[null,[.194,.971,.386]],weights:[0,reach*(1-up)],
        grips:[0,1],joy:play>.5},sp)
      // Blend from the roof to the hand as the child stands. Keep all wheels level.
      const grip=kid.hand(1)
      car('red',mix(x,grip.x,up),mix(z,grip.z+.057,up),roll,scale,{y:mix(.012,grip.y-.021,up)})
      cam(.077,1.079,0,5.987,.073,.295)
    }else if(chapter===1){
      // The word 톡 comes after "빨간 자동차를" in the recorded line.
      // Stop first to watch the butterfly, then run past the flower bed.
      const drop=release
      const a=at(4)-.073,b=a+2.89,c=drop-1.042,d=drop+3.24
      const e=at(7)+3.15,f=e+1.373,exit=end(9)+.127
      const face=q=>.389+.946*ease(q,at(3)-.482,a+.17)-.411*ease(q,b,b+.713)
        +.56*ease(q,c-.732,c+.181)-1.298*ease(q,at(7)-.551,at(7)+.301)
        +.518*ease(q,at(7)+1.135,at(7)+1.886)-1.692*ease(q,e-.942,e+.012)
        +.698*ease(q,f,f+.827)+1.64*ease(q,exit-.683,exit+.473)
      const run=(q,start,stop,x,X)=>stride(mix(x,X,ease(q,start,stop)),x,X-x,face,start,stop)
      const chase=q=>{
        const step=q<c?run(q,a,b,-2.369,-.973):q<e?run(q,c,d,-.973,2.371):
          q<exit?run(q,e,f,2.371,1.657):run(q,exit,exit+3.364,1.657,5.024)
        const cue=(start,stop,w=.48)=>ease(q,start,start+w)*ease(q,stop,stop-w)
        const point=cue(at(3)-.48,a+.629,.614)
        const carry=1-ease(q,drop-.117,drop+.429)
        const glance=cue(at(7)-.426,at(7)+1.92,.531)
        const peek=cue(f-.125,at(8)+.621,.638)
        const wipe=cue(at(8)+1.18,at(9)+.123,.672)
        const sad=ease(q,at(8)-.351,at(8)+1.246)*(1-.64*ease(q,exit,exit+.871))
        const lost=ease(q,at(7)-.26,at(7)+.391)
        const reach=cue(b-.681,c+.042,.59)
        const free=1-ease(q,drop,drop+.154)
        const left=wipe?[-.233+.045*sin(q*6),1.397+.04*sin(q*6),.306]:
          glance?[-.394,1.059,.369]:[-.303,.922+.036*cos(q*3.32),.315]
        const right=point?[.656,1.312,.244]:[.478,1.233,.424]
        const toward=.311+.16*reach-.257*ease(q,a,a+.396)-.791*glance+.295*cue(at(7)+1,at(7)+2.85)-.536*cue(e-.671,at(8)+.63)
        kid.pose(q,{...step,yaw:face(q),look:mix(toward,-.193+.146*cos(q*2),sad),
          nod:-.149+.38*lost+.151*glance+.061*peek-.136*wipe-.11*ease(q,at(9),at(9)+.58),
          lean:.247*peek,down:.093*peek,tilt:.064*cos(q*2.184)+.113*glance,
          hands:[left,right],weights:[Math.max(carry,glance,wipe),Math.max(point,reach)],
          grips:[free,0],fingers:[free>.31?'hold':wipe>.34?'hold':glance>.31||q<drop+.48?'open':'rest',
            point>.47?'point':reach>.28?'open':'rest'],
          wrist:[-2.643*wipe-1.873*glance,2.033*point+1.478*reach],sad,
          surprised:glance>.53,grin:point>.396||reach>.53},sp)
      }
      // Sample the release pose analytically, including when scrubbing backwards.
      // The vehicle rolls into a pocket between two banks of leaves.
      let grip
      if(t>=drop){chase(drop);grip=kid.hand(0)}
      if(t<exit+3.364)chase(t)
      else kid.root.visible=false
      if(!grip)hold(kid.hand(0))
      else{
        const air=.444,dt=t-drop,u=Math.min(1,dt/air)
        const landing=drop+air,coast=Math.min(1,Math.max(0,(t-landing)/.724))
        const bounce=Math.min(1,Math.max(0,(t-landing)/.167))
        const dx=.186*u+.152*(1-(1-coast)**2)
        car('red',grip.x+dx,grip.z+.057+.294*u,dx,.221,{
          y:mix(grip.y-.028,.008,u*u)+.238*bounce*(1-bounce),
          pitch:-.411*sin(pi*u)+.117*sin(pi*bounce)})
      }
      const wing=E(a,b),dash=E(c-.265,d-.681),escape=E(at(6),at(7))
      if(t<at(7))fly.fly(t,-.938+1.042*wing+2.827*dash+2.556*escape+.195*sin(t*2.216),
        1.755+.162*cos(t*2.97)-.418*E(b-.623,b+1)*(1-dash)+2.37*escape,-.149+.146*sin(t*3))
      cam(.031,1.011,0,7.493,.024,.239)
    }else if(chapter===2){
      const start=drift(at(2)+1.698,at(4)+2,-2.761,-.536)
      const x=start+drift(at(6),sc.tOut,0,6.18)
      const shiver=.027*pulse(at(3),at(3)+2)*sin(t*39)
      car('red',x,0,x+2.761,1,{hop:lift(at(2)+.64),pitch:shiver})
      cam(.023+E(at(6),sc.tOut)*2.182,1.297,0,9.184,-.462,.213)
    }else if(chapter===3){
      const chase=drift(sc.tIn+.43,at(2)+.26,-3.211,-1.52)+drift(at(5),at(6),0,3.123)
      const leave=drift(at(10),sc.tOut,0,3.821)
      const meet=drift(at(7)-2,at(7)+1.419,-7.739,-.81)
      car('police',chase+leave,.033,chase+leave,1,{alert:t<at(6),hop:lift(at(9)+.16)})
      car('red',meet+leave,.117,meet+leave,1,{hop:lift(at(8)+.079)})
      const arms=E(at(6),at(6)+.59)
      for(let i=0;i<2;i++){
        const f=friends[i]
        f.pose(chase+1.862+i*.763,-.16+i*.371,(chase-1.603)*8,arms)
        f.g.scale.setScalar(1-.996*E(end(6),at(7)+.342))
        f.g.visible=t<at(7)+.342
      }
      cam(.078,1.013,0,10.226,.155,.24)
    }else if(chapter===4){
      const approach=drift(at(1),at(2),-8.14,-4.642)
      const depart=drift(at(8)+1,sc.tOut,0,3.213)
      car('police',approach+depart,.494,approach+depart,.866)
      car('red',approach+1.864+depart,.411,approach+depart,.866,{hop:lift(at(6)+.261)})
      car('fire',-.206+depart,.163,depart,.942,{alert:t<end(5),hop:lift(at(7)+.302)})
      cam(-.75,1.193,0,12.498,.109,.257)
    }else if(chapter===5){
      const go=drift(at(1),at(2),-7.76,-5.052)
      const join=drift(at(7)+.442,sc.tOut,0,2.832)
      const x=drift(at(3),at(4)-.412,-7.645,2.945)
      const open=pulse(at(4)-.213,end(4)+.361,.548)
      const ambZ=-.152
      car('amb',x+join,ambZ,x+join,1,{door:open,alert:t<at(4)})
      for(const [i,id] of ['police','fire','red'].entries()){
        const dx=[0,2.206,4.218][i]
        car(id,go+dx+join,1.039,go+join,.798,{hop:id==='red'?lift(at(5)):0})
      }
      for(let i=0;i<2;i++){
        const f=friends[i+2]
        const start=at(4)+.227+i*1.741
        const back=E(start,start+.692),walk=E(start+.692,end(4)-2.214+i*1.973)
        f.pose(1.772-1.152*back-.177*walk+.167*(1-i)*sin(pi*walk),ambZ-1.964*walk,walk*15.71)
        f.g.scale.setScalar(1.054*back*(1-ease(walk,.79,1)))
        f.g.visible=back>0&&walk<1
      }
      cam(-.404,1.154,0,12.651,.019,.32)
    }else if(chapter===6){
      const d=drift(sc.tIn,sc.tOut,-7.5,7.5)
      for(const [i,id] of ['police','red','fire','amb'].entries()){
        const call=at(3)+i*1.326
        const lane=[-3.529,-1.38,1.061,3.874][i]
        const z=cos(i*pi)*.411
        car(id,d+lane,z,d,1,{alert:t>call-.29&&t<call+1.056,hop:lift(call,.122)})
      }
      cam(d+.161,1.041,0,12.247,.23,.287)
    }else if(chapter===7){
      const stop=drift(sc.tIn,at(2)+.914,-3.265,0)
      const hookOn=E(at(9),at(9)+1.373)
      const travel=drift(at(10),sc.tOut,0,2.873)
      const x=stop+travel
      const tired=pulse(at(2)+.576,at(10),1.031)
      car('red',x,0,x,1,{blink:tired*(.766+.138*sin(t*3))})
      const truck=drift(at(6)-.432,at(8)+.357,8.815,2.214)+travel
      car('tow',truck,0,truck)
      tow(truck,hookOn)
      for(const [i,id] of ['police','fire','amb'].entries()){
        const xx=x-2.099-i*2.654
        car(id,xx,0,xx,.931)
      }
      cam(-2.177+travel,1.99,0,15.036,.095,.193)
    }else if(chapter===8){
      const d=drift(sc.tIn,sc.tOut,-9.372,9.154)
      driveAlong(['tow','red','police','fire','amb'],[4.672,2.458,.279,-2.263,-5.055],d)
      tow(4.672+d,1)
      cam(d,1.093,0,15.027,.15,.271)
    }else if(chapter===9){
      const meet=drift(sc.tIn,at(2),-4.289,-1.314)+drift(at(4)-1.386,at(4)+.172,0,.364)
      const crouch=pulse(at(4)-1.202,at(4)+2.122,.931)
      const hug=E(at(4)-.311,at(4)+1.473)
      const home=drift(at(6),sc.tOut,0,3.91)
      const jump=lift(at(4)+3.38,.247)+lift(at(4)+4.34,.226)
      const move=drift(at(3)+1,at(4)-.216,0,.82)
      const x=.571+home-move
      kid.pose(t,{x,dist:home||move,distance:home?3.91:.82,heading:home?pi/2:-pi/2,
        yaw:-.354-.621*pulse(at(3),at(4))+.991*E(at(6)-1,at(6)),down:.293*crouch,
        lean:.746*crouch,y:jump,joy:t>=at(2),nod:.241-.215*hug-.48*crouch,grips:[hug,hug],
        hands:[[-.242,.909,.378],[.243,.908,.377]],reach:Math.max(crouch,hug)},sp)
      const palm=kid.hand(0).lerp(kid.hand(1),.5)
      for(const [i,id] of ['amb','fire','police','red','tow'].entries()){
        const bx=meet+(i-2)*.514
        const dx=[-.224,.018,.228,-.107,.138][i]
        const dz=i<3?-.094:.106
        car(id,mix(bx,palm.x+dx,hug),mix(.55,palm.z+dz,hug),meet,.19-.059*hug,{
          y:mix(.012,palm.y-.049+(i>=3?.121:0),hug)+lift(at(4)+i*.096,.084)*(1-hug),alert:t>at(5)&&t<at(6)})
      }
      cam(.035,.943,0,6.545,.042,.227)
    }else{
      const closed=E(at(5),at(6)+.349)
      kid.pose(t,{x:.026,y:.887,z:-.192,close:closed,nod:.018,look:.06,
        hands:[[-.188,.936,.332],[.206,.944,.367]],grips:[1,1]},sp)
      kid.root.rotation.set(0,0,-pi/2)
      const palm=kid.hand(1)
      hold(palm,.216)
      for(const [i,id] of ['tow','fire','police','amb'].entries()){
        const x=-1.737+(i%2)*.663,z=.309
        const d=drift(at(1)+i*.427,at(1)+1.861+i*.427,.297,0)
        car(id,x,z+d,-d,.204,{y:.056+Math.floor(i/2)*.445,yaw:.327*(1-E(at(1)+i*.427,at(1)+1.861+i*.427)),light:t<at(5)+i*.71,blink:closed})
      }
      cam(.003,.957,0,5.511,.109,.271)
    }
    return chapter
  }
  return {render,kid,cars,hide:set.hide}
}
