// Local X is forward. Each tyre turns about its own axle in local Z.
// The tread strip follows the same outline as the two printed side panels.
import {T,pi,tau,sin,cos,group,cut,soft,rect,oval,board,disk,block,red,ruby,gold,navy,paperWhite as white,orange,cream,dark,sides} from './stock.js?v=toy1'
const specs={
  red:[1.74,1.014,'#dc3224',ruby,.187],
  police:[1.947,1.037,white,navy,.186],
  fire:[2.692,1.17,'#c4392b',ruby,.192],
  amb:[2.32,1.231,white,'#b54a35',.193],
  tow:[2.18,.972,orange,'#8f412c',.188]
}
export function motor(scene,id){
  const [length,h,c,trim,r]=specs[id],b=length/2,w=.351,y=.149
  const g=group(scene),shell=group(g),tyres=[],eyes=[],lamps=[]
  const isRed=id==='red',cop=id==='police',ambulance=id==='amb',truck=id==='fire'||id==='tow'
  g.name=id
  const glass=truck?.69:ambulance?.609:.592
  const roofFront=b-(truck?.352:.446),pillar=roofFront-(truck?.39:ambulance?.352:.334)
  const body=soft([[-b,y],[b,y],[b,glass-.153],[b-.077,glass-.069],[b-.236,glass],
    [roofFront,h],[pillar+.017,h],...(truck?[[pillar-.061,h],[pillar-.074,id==='fire'?.799:.475],[-b,id==='fire'?.799:.475]]:
    [[-b+.336,h],[-b+.112,cop?glass:h-.184],[-b,glass-.103]])],1)
  for(let i=0;i<body.length;i++){
    const [x0,y0]=body[i],[x1,y1]=body[(i+1)%body.length]
    const len=Math.hypot(x1-x0,y1-y0)
    const q=group(shell,x0,y0,0)
    q.rotation.z=Math.atan2(y1-y0,x1-x0)-pi/2
    const strip=board(q,0,0,0,w*2,len+.007,c)
    strip.rotation.y=pi/2
  }
  const backDoor=group(shell,-b+.015,.205,-w)
  const flash=group(shell)
  for(const s of sides){
    const face=group(shell,0,0,s*w)
    cut(face,body,c,(o,a,rct,l)=>{
      rct(trim,-b,.15,length,.042)
      if(cop)rct(navy,-b,.321,length,.158)
      if(truck&&id==='fire'){
        rct(cream,-b,.418,length,.063)
        for(let i=0;i<3;i++){
          const x=-b+.144+i*.377
          rct(ruby,x,.505,.346,.249)
          rct('#e05836',x+.022,.527,.302,.201)
          rct(cream,x+.126,.683,.084,.02)
        }
      }
      if(id==='tow')for(let j=0;j<6;j++){
        const x=-b+.08+.135*j
        l('#753325',.047,[x,.329],[x+.079,.436])
      }
      for(const x of [-b+.336,b-.366])o('#5b3540',x,.168,.227,.225)
      if(!truck&&!ambulance){
        const x=pillar-.051
        a('#fceacd',soft([[-b+.19,glass-.038],[x,glass-.038],[x,h-.119],[-b+.356,h-.119]],1))
      }
      if(ambulance){
        rct('#ffebc5',-b+.107,.606,.569,.479)
        rct(red,-.323,.73,.434,.141);rct(red,-.186,.587,.154,.427)
        rct(red,-b,.39,length,.044)
      }
      l(trim,.014,[pillar-.032,glass-.054],[pillar-.029,.267])
      rct(trim,pillar+.014,glass-.098,.099,.031)
    },0,0,0,{pxPerUnit:218,thickness:.024})
    const x=pillar+.052,X=b-.278,Y=h-.101
    const pane=soft([[x-.048,glass-.041],[X+.021,glass-.041],[roofFront-.012,Y],[x-.048,Y]],1)
    cut(face,pane,'#fff1d1',null,0,0,s*.022,{thickness:.014})
    for(let j=0;j<2;j++)eyes.push(disk(face,x+.082+j*.145,(Y+glass)/2-.032,s*.041,.039,.05,'#302422'))
    for(const x of [-b+.336,b-.366]){
      const tyre=group(g,x,r,s*(w+.043))
      cut(tyre,oval(0,0,r,r,40),navy,(o,a,rct,l)=>{
        for(let i=0;i<12;i++){
          const t=i*tau/12
          l('#374978',.016,[r*.83*cos(t),r*.83*sin(t)],[r*.93*cos(t+.04),r*.93*sin(t+.04)])
        }
        o(cream,0,0,r*.456);o(gold,0,0,r*.225)
        o('#fff0ca',r*.661,0,.016)
      },0,0,0,{thickness:.064,edgeWidth:.011})
      tyres.push(tyre)
    }
    for(const sign of sides)cut(face,soft(rect(.201,.135),2),trim,null,sign*(b-.055),.162,s*.025)
    if(id==='fire')disk(face,-b+.198,.591,s*.026,.154,.154,navy,(o)=>{
      for(let i=4;i;i--)o(i%2?'#ced0ba':'#59607a',0,0,i*.033)
    })
  }
  const glassFront=board(shell,b-.217,glass,0,.607,Math.hypot(b-.217-roofFront,h-glass)*.82,'#fae9c4')
  glassFront.rotation.order='YXZ';glassFront.rotation.y=pi/2;glassFront.rotation.x=-Math.atan2(b-.217-roofFront,h-glass)
  for(const s of sides){
    const lamp=group(shell,b+.011,.411,s*.221)
    lamp.rotation.y=pi/2
    disk(lamp,0,0,0,.086,.084,trim)
    lamps.push(disk(lamp,0,0,.034,.069,.07,'#ffe289',(o)=>o(white,-.012,.014,.04)))
  }
  block(shell,b-.008,.166,0,.079,.117,.754,trim)
  if(cop||ambulance||id==='fire'){
    const x=truck?pillar+.193:.073
    block(shell,x,h-.027,0,.41,.044,.337,navy)
    for(const s of sides)block(shell,x+s*.099,h+.024,0,.181,.112,.289,cop&&s>0?navy:red)
    for(let j=-1;j<=1;j++)board(flash,x+j*.238,h+.193,.026,.044,.159,gold).rotation.z=-j*.621
  }
  if(ambulance){
    board(backDoor,.348,0,0,.69,.79,white,(o,a,rr)=>{rr(red,.0,.399,.069,.241);rr(red,-.09,.487,.249,.065)})
    backDoor.rotation.y=-pi/2
  }
  if(id==='fire'){
    for(const side of sides){
      const ladder=group(shell,-.422,1.018,side*.208)
      ladder.rotation.z=.036
      for(const y of [-.09,.077])board(ladder,0,y,0,1.806,.048,cream)
      for(let i=-5;i<=5;i++)board(ladder,i*.157,-.066,0,.032,.15,white)
      for(const x of [-.6,.45])board(ladder,x,-.254,0,.078,.17,navy)
    }
  }
  if(id==='tow'){
    const boom=group(shell,-.172,.487,0)
    for(const s of sides){
      const arm=group(boom,0,0,s*.113)
      arm.rotation.z=.862
      board(arm,0,-.088,0,.157,1.182,'#8c4328')
      for(const y of [0,1.019])disk(arm,0,y,s*.034,.093,.093,'#5c3624',(o)=>o(gold,0,0,.041))
    }
  }
  function drive(t,x,z,d,scale=1,opt={}){
    const {y=0,pitch=0,yaw=0,hop=0,speak=0,blink=0,light=true,alert=false,door=0}=opt
    g.visible=true;g.scale.setScalar(scale);g.position.set(x,y+hop,z);g.rotation.set(0,yaw,pitch,'YXZ')
    shell.rotation.z=.035*speak+.014*sin(4*t)*speak
    shell.position.y=.013*speak
    for(const tyre of tyres)tyre.rotation.z=-d/(scale*r)
    const phase=(t+length*3)%4.28
    for(const e of eyes)e.scale.y=1-.892*Math.max(blink,Math.max(0,1-Math.abs(phase-.113)/.105))
    for(const l of lamps)l.visible=light
    flash.visible=alert&&sin(t*11)>.01
    backDoor.rotation.y=-pi/2-pi*.491*door
  }
  return {g,drive,tyres,length,r,eyes}
}
