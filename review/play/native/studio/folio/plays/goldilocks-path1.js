// 골디락스와 곰 세 마리. First the child discovers things in threes.
// After her nap the family discovers the consequences in the same order.
import {V,pi,sin,cos,sides,cut,group,board,block,patch,trim,disk,petal,oval,soft,leaf,ink,ivory,wood,red,fern,sky,gold,inks,mix,ease} from '../paper.js?v=tales29'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame,recess,foreground} from '../stage.js?v=tales29'
import {table,bowl,spoon,chair,chairs,bed} from './furniture.js?v=tales29'
const bears='bda',places=[-1.727,0,1.727],radii=[1.187,.984,.777]
function kitchen(s){
  const {actor,t,page,step,progress,at,beat,over}=s
  const hello=page===1,home=page===8,last=page===11
  const row=last?[-2.237,-.754,.688,2.092]:places
  table(s,last?5.761:5.105)
  const family=[...(last?'bdca':bears)].map((ch,i)=>{
    const o=actor(ch,row[i]-(home?5.288:0),-.228,-row[i]*.208)
    if(home)go(o,row[i],-.228,step(2,2.46,-.214+.259*(3-i)),-row[i]*.169)
    const size=last&&i===2?.926:radii[last&&i===3?2:i]
    let steam=0,fill=1,blow=0
    if(!hello&&o.name==='baby'){
      const on=home?step(2,.619,1.789)*(1-step(6,.532,-.346)):last?1:1-step(6,.593,-.672)
      const stool=s.use('baby step',g=>block(g,0,0,0,.813,.237,.623,'#c88247'))
      inFrame(stool,row[i],floor,-.228)
      o.y+=on*.237+.084*sin(on*pi)
    }
    if(hello){
      const u=progress(2,1.87,-4.021+i*.908),me=beat(2,.021+.332*i,.251+i*.327)
      const speaking=pulse(t,at(2)-3.936+i*.906,at(2)-1.973+i*.891,.086)
      if(speaking>.172){o.open=sin(t*14)>.01;o.level=.621}
      o.joy=sin(pi*u)
      wave(o,i===0?-1:1,u)
      o.tilt+=(i===1?-.131:.095)*me
      if(i===0){
        both(o,.684,1.091,.181,me)
        const deep=beat(3,.042,.41)
        o.nod+=.147*deep*sin(t*5.74)
        o.down+=.067*deep
      }
      if(i===1)arm(o,-1,.574,.916,.329,beat(3,.513,.879),'point')
      if(i===2){
        jump(o,over(2,.74,.917),.289)
        jump(o,over(3,.651,.846),.337)
        o.joy=Math.max(o.joy,beat(3,.571,.946))
      }
      return o
    }
    if(page===2){
      // Dad, Mum, Cub, then once more in the same order. Each breath
      // moves only that bowl's wisps, and the last little curl dies away
      // after the family has gone for its walk.
      const puff=(count,offset)=>progress(3,.88,.032+.894*(i+3*count)+offset)
      const cool=puff(0,.086)+puff(1,.086)
      const breath=beat(3,-.036,.943,.421)
      blow=arc(puff(0,0))**1.6+arc(puff(1,0))**1.6
      steam=(1-.321*cool)*(1-step(6,1.51,4.242))
      o.lean+=.12*breath+.211*blow
      o.nod+=.114*breath+.134*blow
      o.down+=.056*blow
      o.shut=blow
      o.open=blow>.352
      both(o,.347,.841+.123*blow,.388,breath)
      const simmer=beat(2,-.36,.599,.587)
      if(i===1){
        o.lean+=.135*simmer
        o.nod+=.184*simmer
        o.tilt+=.054*sin(t*5.36)*simmer
        o.joy=.582*simmer
      }else{
        o.focus+=(1-i)*.317*simmer
        o.tilt+=(i-1)*.075*simmer
        if(i===2)jump(o,over(1,.459,.701),.143)
      }
      const shock=beat(2,.829,1.001)
      startle(o,shock);peek(o,beat(4,.061,.521))
      if(i===0)arm(o,1,.691,1.138,.207,beat(5,.184,.942),'point')
      else o.look-=.746*beat(5)
      const leave=step(6,5.674,-.14+(2-i)*.322)
      go(o,row[i]+6.218,-.228,leave,1.462)
      const checkBack=arc(ease(leave,.32,.667))
      o.focus-=(i===0?.381:.61)*checkBack
      if(i===2){
        o.joy=checkBack
        wave(o,-1,ease(leave,.271,.659))
      }
    }
    if(home){
      fill=[.648,.687,0][i]
      const investigate=beat(2,.632,.995)+beat(i+3,.023,.813)
      peek(o,investigate*.745)
      if(i===0){o.angry=beat(3);arm(o,1,.433,.982,.438,o.angry)}
      if(i===1)o.tilt+=.291*sin(3.213*t)*beat(4)
      if(i===2){
        const tears=beat(5,.208,.99)
        both(o,.274,1.347,.372,tears)
        o.cry=tears;o.sad=tears;o.nod-=.271*tears
      }
      go(o,row[i]+5.831,-.271,over(6,-.1+i*.072,.963+i*.068),1.339)
    }
    if(last){
      const v=i===2?step(4,.732,-.133):step(3,.648,[2.683,1.14,0,-.087][i])
      const eat=over(5,0,1)
      fill=v*(1-.694*eat)
      steam=fill*.637
      o.joy=beat(6,.181,.994)
      if(i===1)both(o,.382,1.1,.377,beat(2,.077,.97))
      const h=beat(3,.014,.911)
      o.nod+=.274*h
      if(i===2){o.y+=.158;jump(o,progress(4,1.01,.419),.224)}
      if(i===2&&v===0)return o
      if(i===3)wave(o,1,over(6,.151,.881))
    }
    const p=bowl(s,i,row[i]+.234,size,fill,steam,blow)
    if(page===2&&i===1){
      const stir=beat(2,-.36,.599,.587)
      if(stir>0)s.after(()=>spoon(s,o,i,p,0,1,false,stir))
    }
    if(last)bite(s,o,i,p,5,0,1,2)
    return o
  })
  return family
}
function bite(s,o,i,p,line,start,end,times=1,cold=false){
  const x=(s.t-s.span(line,start))/(s.span(line,end)-s.span(line,start))
  if(x<0||x>=1)return
  const u=(x*times)%1,r=ease(u,.024,.229)*(1-ease(u,.82,.997))
  const lift=ease(u,.248,.666)*(1-ease(u,.761,.941))
  arm(o,1,.37-.12*lift,.923+.427*lift,.418-.067*lift,r,'hold')
  o.nod+=.293*r-.094*lift;o.lean+=.315*r-.231*lift
  o.open=u>.501&&u<.717
  o.shut=Math.max(o.shut,ease(u,.539,.66)*(1-ease(u,.728,.839)))
  s.after(()=>spoon(s,o,i,p,u,1,cold))
}
function taste(s){
  const {t,actor,beat,at,step,progress,over,use,after}=s
  const kid=actor('c',-3.514,-.159,1.149)
  const stool=use('table bench',g=>block(g,0,0,0,4.986,.172,.463,'#864222'))
  inFrame(stool,0,floor,-.159)
  kid.y+=.172*over(1,.086,.317)
  kid.scale=1.084
  go(kid,places[0],-.159,over(1,-.072,.92),.224)
  go(kid,0,-.159,step(5,1.465,-.537),.177)
  go(kid,places[2],-.159,step(7,1.336,-.498),-.127)
  kid.nod+=.227*beat(2)
  kid.yaw+=.519*beat(2,.369,.903)
  table(s)
  const heat=beat(4,.022,.874),frost=beat(6,.048,.851)
  for(const [i,x] of places.entries()){
    const fill=1-[.346*over(3,.47,.92),.271*over(5,.524,.864),over(8,.245,.908)][i]
    const p=bowl(s,i,x+.347,radii[i],fill,i===0?1:i===2?.37*fill:0,heat,i===1?1-.79*step(5,1,1.411):0)
    if(!i)bite(s,kid,i,p,3,.139,1.013)
    if(i===1)bite(s,kid,i,p,5,.282,1.038,1,true)
    if(i===2){
      peek(kid,beat(7,.538,.887))
      bite(s,kid,i,p,8,.119,.919,3)
    }
  }
  startle(kid,heat);kid.shut=Math.max(kid.shut,heat)
  arm(kid,-1,.481,1.327+.141*sin(14*t),.278,heat)
  both(kid,.207,1.217,.36,frost)
  kid.sad=frost;kid.tilt+=.077*sin(t*27)*frost
  kid.nod-=.102*frost;kid.down+=.097*frost
  kid.joy=beat(8,.036,.106)+beat(8,.934,1.011)
  after(()=>{
    const face=mouth(kid)
    if(heat>.01){
      const tongue=use('ouch',g=>disk(g,0,0,0,.049,.094,'#e85850'))
      inFrame(tongue,face.x,face.y-.054,face.z+.013,heat,.153)
    }
    for(const d of sides)if(frost>.01){
      const ice=use('shiver'+d,g=>patch(g,0,0,0,[[0,.189],[.099,.072],[.041,.016],[.117,-.116],[-.043,.013],[.013,.084],[-.067,.134]],sky))
      inFrame(ice,face.x+.648*d,face.y+.081+.031*sin(t*23),face.z,frost)
    }
  })
}

function trail(s){
  const {actor,t,at,over,progress,after,use,beat}=s
  const kid=actor('c',-3.234,.258,.763)
  go(kid,-.558,.237,over(2,-.085,.958),.719)
  for(const a of [.176,.433,.726])jump(kid,over(2,a,a+.144),.159)
  kid.joy=beat(2,.094,.73)
  const fly=over(3,-.119,1.094)
  const butterfly=use('butterfly',g=>{
    disk(g,0,0,0,.028,.131,wood)
    return sides.map(d=>{
      const m=group(g)
      for(const v of sides)disk(m,d*.105,.094*v,0,.105,.127,gold,o=>o('#ce421b',0,0,.069,.097)).rotation.z=-v*d*.416
      return m
    })
  })
  inFrame(butterfly,2.387-2.614*fly+.711*sin(pi*fly),.622+arc(fly)*1.471+.094*sin(t*5),.315+.593*sin(pi*fly),.822)
  butterfly.userData.parts.forEach((m,i)=>m.rotation.y=sides[i]*1.054*sin(t*17))
  kid.nod-=.192*arc(fly)
  const point=beat(4,.633,.994)
  const picking=beat(4,-.091,.439,.69)
  kid.tilt-=.677*picking;kid.lean+=.712*picking;kid.down+=.158*picking
  kid.nod+=.331*picking
  const keep=s.step(4,.481,-.942)
  arm(kid,1,.317,.936-.306*picking,.319,keep,'hold')
  arm(kid,-1,.646,1.233,.276,point,'point')
  kid.yaw+=.591*point;kid.nod-=.209*point
  after(()=>{
    const hand=wrist(kid)
    for(let i=0;i<3;i++){
      const flower=use('picked flower '+i,g=>{
        trim(g,0,-.057,0,.024,.355,fern)
        for(const d of sides)disk(g,.062*d,-.029*d-.079,.018,.082,.034,fern).rotation.z=d*.63
        patch(g,0,.147,.027,petal(6,0,0,.111,.113,.157),[red,'#ef903f',gold][i],o=>o(ivory,0,0,.034))
      })
      const u=over(4,-.058+.146*i,.058+.146*i)
      const pos=V(-.17+.172*i,.312,.551).lerp(hand,u)
      inFrame(flower,pos.x,pos.y+.062*u,pos.z+.052+.031*i,1.11,-.55*(i-1)-.173*u)
    }
  })
}
function pineDoor(s){
  const frame=s.use('pine door',g=>{
    const arch=[[-.643,0],[.643,0],...Array.from({length:29},(_,i)=>[.643*cos(i*pi/28),1.28+.643*sin(i*pi/28)])]
    const room=group(g)
    patch(room,0,0,0,arch,'#57382e').scale.set(1.07,1.055,1)
    patch(room,0,0,.036,arch,'#efbd76',(o,a,r,l)=>{
      for(let j=0;j<10;j++)l('#dc974e',.013,[-.67,j*.207],[.67,j*.207])
      r('#8b4a2c',-.67,0,1.34,.567)
      for(let j=-1;j<=1;j++){
        const x=.389*j
        r('#af6637',x-.146,.109,.294,.38)
        o(gold,x,.358,.033,.024)
        o(ivory,x,.83,.151,.139)
        o(['#ac3023','#5894a1','#86a552'][j+1],x,.83,.11,.095)
        o(ivory,x,.83,.096,.082)
      }
      for(const y of [.591,1.19]){
        r('#5b2c21',-.67,y,1.34,.094)
        r('#a85c37',-.67,y+.043,1.34,.043)
      }
      for(let j=0;j<4;j++){
        const x=-.372+j*.243
        r(j%2?'#aa372c':'#ebe19f',x-.081,1.275,.162,.168)
        o('#905334',x,1.456,.087,.032)
      }
      for(const d of sides)o('#5b803b',d*.536,1.17,.105,.164)
    })
    for(let j=0;j<4;j++)block(g,0,-.059,-.283-.566*j,1.531,.058,.569,j%2?'#bb7a4e':'#cf8d52')
    const hinge=group(g,-.643,0,.088)
    patch(hinge,.643,0,0,arch,'#754128',(o,a,r,l)=>{
      for(let j=-2;j<=2;j++)r('#502513',j*.228-.013,0,.018,2)
      for(const y of [.231,1.317])l('#9d6236',.071,[-.633,y],[.633,y])
    })
    disk(hinge,1.093,.821,.069,.068,.071,gold)
    block(g,0,-.108,.135,1.541,.109,.433,'#a89b8c')
    return {hinge,room}
  })
  inFrame(frame,0,.178,-1.137)
  frame.scale.y=1.219
  const {hinge,room}=frame.userData.parts
  recess(s,frame,room,2.313)
  if(!s.site)foreground(s,'log cabin jamb',[[.512,.265],[.77,.265],[.77,.733],[.555,.733],[.556,.452],[.548,.393],[.528,.346],[.512,.329]],-1.13)
  hinge.rotation.y=0
  return hinge
}
function doorway(s){
  const {actor,t,step,at,beat,over}=s
  const u=step(6,1.491,-.171),hinge=pineDoor(s)
  const kid=actor('c',-3.178,.291,1.404)
  go(kid,-.907,-.581,over(1,-.12,.978),1.579)
  kid.nod-=.249*beat(2)
  let tap=0
  for(const a of [.019,.366,1.254,1.621])tap+=pulse(t,at(3)+a,at(3)+a+.032,.121)
  const knock=beat(3,-.016,.677)
  kid.yaw+=.197*knock
  grasp(kid,1,V(-.553+.094*tap,.928+.036*tap,-.793-.173*tap),knock)
  kid.lean+=.067*tap
  const call=beat(4,.017,.981)
  both(kid,.241,1.356,.241,call)
  kid.tilt+=.205*beat(5,.161,.779)
  kid.yaw-=.421*beat(5,.042,.967)
  // The knob is on the right in the drawing. Swing the free edge inward
  // on the left post and let her stop to listen before stepping over the sill.
  hinge.rotation.y=1.473*u+.026*tap+.032*sin(15*u)*arc(u)-.157*step(6,1.399,4.856)
  const listen=beat(6,.214,.482)
  kid.nod+=.102*listen;kid.tilt-=.132*listen
  kid.lean+=.183*listen
  kid.focus+=.123*listen
  const approach=step(6,1.792,1.286)
  const cross=step(6,1.649,3.092)
  const inside=step(6,1.41,4.741)
  go(kid,.047,-.757,approach,1.758)
  go(kid,.096,-2.008,cross,2.296)
  go(kid,1.664,-2.194,inside,1.413)
  kid.y+=.098*ease(approach,.498,1)+.084*arc(ease(approach,.426,1))-.023*cross
  kid.yaw-=.473*arc(approach)
  kid.focus-=.287*arc(approach)
  kid.lean+=.087*arc(cross)
  arm(kid,-1,.352,1.021,.182,listen,'open')
  kid.absent=inside===1
}

export default function goldilocks(s){
  switch(s.page){
    case 1:case 2:case 11:return kitchen(s)
    case 3:return trail(s)
    case 4:return doorway(s)
    case 5:return taste(s)
    case 6:return tryChairs(s)
    case 7:return nap(s)
    case 8:return returnHome(s)
    case 9:return awake(s)
    case 10:return repair(s)
  }
}
goldilocks.openings={gl_bg_door_v2:[.413,.586,.702]}
goldilocks.width=page=>[3,4,8].includes(page)?10.333:[6,7,9,10].includes(page)?8.694:7.578

function tryChairs(s){
  const {actor,t,step,at,beat,progress,over}=s
  const kid=actor('c',-3.528,.951,.789)
  go(kid,chairs[0],.701,over(1,.041,.954),.803)
  const up=over(3,.049,.723),off=over(5,-.198,.047),mid=over(5,.384,.689)
  const stop=over(7,-.127,.071),small=over(7,.481,.815)
  const first=up-off,second=mid-stop
  const crash=step(9,.489,.311)
  const squash=over(6,.013,.423)*(1-stop)
  const heights=chairs.map((x,i)=>chair(s,i,x,i===2?crash:0,squash))
  go(kid,0,.701,over(5,.009,.407),.151)
  go(kid,chairs[2],.701,over(7,.038,.486),.079)
  const sit=first+second+small
  kid.seat=sit
  kid.kick=beat(4,.08,.928)
  both(kid,.336,.722,.354,kid.seat)
  kid.y+=first*(heights[0]-floor-.501*kid.size)+second*(heights[1]-floor-.501*kid.size)+small*(heights[2]-floor-.501*kid.size)
  kid.y+=.232*(arc(up)+arc(mid)+arc(small))+.128*arc(off)+.106*arc(stop)
  kid.y=Math.max(kid.y,floor-.102)
  kid.z=mix(kid.z,.298*first+.157*second+.073*small,sit)+.594*crash
  kid.yaw=mix(kid.yaw,.073,sit)
  kid.tilt+=.118*kid.kick*sin(t*5.816)
  kid.nod+=.341*kid.kick
  const climb=beat(3,.059,.611)
  both(kid,.427,1.282,.321,climb)
  kid.lean+=.387*climb
  startle(kid,beat(6,.212,.788))
  kid.joy=beat(8,.038,.433)
  kid.nod+=.381*beat(8,.714,.996)
  kid.tilt+=.079*sin(21*t)*beat(8,.752,1.026)
  startle(kid,beat(9,.047,.485))
  kid.tilt+=.392*crash;kid.sad=crash
  const u=progress(9,.879,.314)
  if(u>0&&u<1){
    const splinters=s.use('crack',g=>{
      for(let i=0;i<11;i++)trim(g,0,0,0,.049,.156,i%3?gold:wood)
    })
    splinters.children.forEach((m,i)=>{
      const a=i*2.398
      inFrame(m,chairs[2]+.896*sin(a)*u,.398+arc(u)*(.746+.382*cos(a))-.354*u,.149+.116*cos(a),sin(pi*u),a+u*1.52)
    })
  }
}
const beds=[-2.497,0,2.353]
function lie(o,v,y,sleep){
  o.x+=.689*v;o.z=mix(o.z,.028,v)
  o.y+=v*(y-floor+.412)
  o.yaw=mix(o.yaw,0,v);o.roll=1.402*v
  o.look*=1-v;o.sleep=sleep
  o.nod-=.112*v
  arm(o,-1,.307,1.316,.249,v)
  arm(o,1,.189,.886,.318,v)
}
function nap(s){
  const {actor,t,step,over,beat}=s
  const kid=actor('c',-3.226,.936,.61)
  arm(kid,1,.137,1.391,.312,beat(1,.028,.392))
  kid.shut=beat(1,.017,.361)
  go(kid,beds[0],.864,over(2,.09,.762),.391)
  go(kid,beds[1],.864,over(5,-.171,.209),.397)
  go(kid,beds[2],.864,over(7,-.126,.293),.262)
  const v=[over(3,.082,.447)-over(4,.669,.941),over(5,.226,.548)-over(6,.628,.923),over(7,.33,.796)]
  const sleep=over(8,.061,.371)
  for(const [i,x] of beds.entries()){
    const sinking=i===1?over(5,.481,.914)*(1-over(6,.627,.916)):0
    const y=bed(s,i,x,v[i],0,sinking)
    if(v[i]>0)lie(kid,v[i],y,sleep)
  }
  upstairs(s,kid,0,0)
  kid.y+=.107*arc(step(3,.361,1.881))
  kid.surprise=beat(4,-.057,.463)+beat(6,-.05,.547)
  kid.sad=beat(4,.323,.693)+beat(6,.437,.741)
  kid.joy=beat(7,.75,.998)
  kid.y+=.014*sleep*sin(2.07*t)
}

function returnHome(s){
  const {plate,actor,t,step,over,beat}=s
  if(plate==='gl_lb_door_dusk'){
    if(s.site)pineDoor(s)
    for(const [i,ch] of [...bears].entries()){
      const o=actor(ch,-4.705-i*1.271,.18+.237*i,1.362)
      go(o,.707-i*1.297,-.497+.376*i,over(1,-.212+.064*i,.964+.087*i),1.876)
    }
  }else if(plate==='gl_bg_kitchen_v2')kitchen(s)
  else{
    for(const [i,x] of chairs.entries())chair(s,i,x,i===2?1:0,0,-.944)
    const dad=actor('b',-3.348,.133,.816),mom=actor('d',-.745,.463,1.028),baby=actor('a',1.327,.843,-.572)
    dad.angry=beat(7,.341,.922)
    dad.nod+=.257*dad.angry;dad.tilt+=.163*dad.angry
    arm(dad,1,.606,1.139,.349,dad.angry,'point')
    peek(baby,beat(7,.236,.934))
    const tears=step(8,.351)-step(9,.876,1.271)
    baby.cry=tears;baby.sad=tears;baby.shut=tears
    baby.tilt+=.081*sin(11*t)*tears
    both(baby,.27,1.361,.331,tears)
    const meet=over(9,-.154,.35),hold=step(9,.639,.849)
    go(mom,.907,.402,meet,.268)
    mom.lean+=.148*hold;mom.tilt-=.144*hold;mom.down+=.123*hold
    baby.nod+=.199*hold
    grasp(mom,1,V(1.498,.669,1.039),hold)
    grasp(mom,-1,V(1.014,.729,1.049),hold)
    hug(baby,hold)
    dad.sad=beat(9,.127,.887)
  }
}
// A single window above the chest. The hem catches on the brass pull
// below the sill. Both the window and the pull survive the page break.
function upstairs(s,kid,attempt,caught){
  const z=-1.373
  const p=s.sight(.112,.442,z)
  const w=s.sight(.208,.442,z).x-p.x
  const g=s.use('upstairs sill',g=>{
    block(g,0,0,0,2*w,.119,.351,'#85442c')
    // A short brass coat hook, screwed into the cabinet return.
    const hook=group(g)
    disk(hook,0,0,.041,.075,.083,'#8e5323')
    trim(hook,.029,.024,.093,.048,.143,'#d28b35',-.763)
    disk(hook,.066,.078,.124,.045,.045,gold)
    return {hook}
  })
  inFrame(g,...p.toArray())
  const {hook}=g.userData.parts
  hook.position.copy(s.sight(.199,.649,-.18)).sub(p)
  if(attempt<=0)return
  const latch=hook.localToWorld(V(.065,.074,.126))
  const step=s.sight(.261,.731,.229)
  const run=attempt
  go(kid,step.x,step.z,run,-1.27)
  kid.lean+=.124*run
  kid.nod+=.077*caught
  kid.surprise=caught
  const escape=s.page===9?1-s.over(8,-.157,.362):0
  kid.yaw=mix(kid.yaw,mix(.592,-1.302,escape),run)
  kid.look=mix(kid.look,mix(1,-1,escape),run)
  // The reach to the sill leads the tug. After she turns she takes
  // the cloth in her own hand and eases it off the hook.
  const free=s.page===10?s.beat(1,.165,.814):0
  arm(kid,1,.418,1.434,.355,run*escape,'open')
  arm(kid,-1,.349,1.398,.34,run*escape,'open')
  if(free){
    kid.down+=.162*free
    kid.lean+=.156*free
    kid.yaw-=1.398*free
    kid.nod+=.122*free
    grasp(kid,-1,latch,free)
  }
  if(caught<=0)return
  const fabric=s.use('caught hem',g=>{
    const m=patch(g,0,0,0,[[0,0],[.931,.078],[1,-.014],[.974,-.122]],red,(o,a,r,l)=>l(ivory,.012,[.041,-.004],[.982,-.098]))
    return {m}
  })
  s.after(()=>{
    const {cloth}=kid.obj.dress
    const {m}=fabric.userData.parts
    // Choose the part of the actual folded hem nearest the catch,
    // independent of the direction she turns back to the bears.
    const pt=cloth.worldToLocal(latch.clone())
    const theta=Math.atan2(pt.z,pt.x)
    const end=cloth.localToWorld(V(.331*cos(theta),.309,.265*sin(theta)))
    const start=end.clone().lerp(latch,caught)
    const delta=end.clone().sub(start)
    fabric.position.copy(start)
    fabric.quaternion.setFromUnitVectors(V(1,0,0),delta.clone().normalize())
    m.scale.set(delta.length(),caught,1)
    fabric.visible=delta.length()>.004
  })
}
function awake(s){
  const {actor,over,beat,step,progress,at,t}=s
  const kid=actor('c',beds[2],.527,0)
  const wake=step(5,.696,-.395),cover=1-wake,lift=over(4,.08,.714)*(1-wake)
  const bedTop=bed(s,2,beds[2],cover,lift)
  const down=over(6,-.071,.152)
  lie(kid,cover,bedTop,1-step(5,.279,-.11))
  kid.y+=(bedTop-floor)*wake*(1-down)+.201*arc(down)
  kid.z+=.418*down
  const flee=over(6,.111,.994)
  go(kid,-2.779,.648,flee,-1.173)
  const family=[...bears].map((ch,i)=>{
    const o=actor(ch,-3.081-i*1.347,-.297+i*.219,1.29)
    go(o,[-1.981,-.666,.401][i],[-.203,-.128,.17][i],over(2,-.147+.072*(2-i),.783+.068*(2-i)),.917)
    startle(o,beat(5,.061,.654))
    jump(o,progress(5,.884,.041+i*.079),.184)
    return o
  })
  const baby=family[2]
  go(baby,1.347,.627,over(3,.101,.773),1.063)
  peek(baby,beat(3,.709,.936))
  grasp(baby,1,V(1.691,.801+.174*lift,.454),beat(4,.094,.923))
  startle(kid,beat(5,.093,.871))
  const catchIt=step(7,.225,.571)
  kid.tilt-=.341*sin(pi*catchIt)
  kid.nod+=.214*catchIt
  kid.yaw+=1.773*over(8,-.151,.365)
  upstairs(s,kid,step(7,.814,-.487),catchIt)
  kid.sad=beat(8,.257,.897)
  for(const [i,o] of family.entries()){
    // Make a clear lane to the window and leave the little bed in view.
    go(o,[-1.182,.104,1.043][i],[-.205,-.194,.604][i],over(6,-.067,.533+.082*i),-.734)
    o.look=mix(o.look,-1,flee)
  }
}
function repair(s){
  const {actor,t,plate,over,beat,progress,after,use}=s
  if(plate==='gl_bg_bed_side_v2'){
    const kid=actor('c',-2.779,.648,.6)
    bed(s,2,beds[2],0)
    upstairs(s,kid,1-over(1,.721,1.041),1-over(1,.539,.768))
    kid.lean+=.061*beat(1,.123,.784)
    for(const [i,ch] of [...bears].entries())actor(ch,[-1.182,.104,1.043][i],[-.205,-.194,.604][i],-.734)
    return
  }
  const kid=actor('c',-2.612,.659,.754),dad=actor('b',2.776,.056,-.921)
  const mom=actor('d',1.428,-.287,-.86),baby=actor('a',.751,.614,-.673)
  const sorry=beat(3,.121,.739)
  kid.lean+=.497*sorry;kid.nod+=.298*sorry;kid.sad=sorry
  both(kid,.122,.819,.271,sorry)
  wave(dad,-1,over(4,.016,.501))
  dad.nod+=.116*sin(7.36*t)*beat(4,.619,.901)
  const fix=over(6,.14,.947)
  go(kid,-1.236,.043,over(5,.173,.912),.788)
  const broken=1-fix
  const x=-.347
  chair(s,2,x,broken,0,.145)
  peek(baby,beat(6));peek(mom,beat(6,.471,.906))
  const active=beat(6,.029,.897)
  const strike=(1+cos(10.852*t))*.5
  arm(kid,1,.435,1.32-.564*strike,.326,active,'hold')
  kid.nod+=.119*active
  kid.lean+=.254*active*strike
  after(()=>{
    if(active>.042){
      const hammer=use('mallet',g=>{
        trim(g,0,.218,0,.053,.488,'#ae6731')
        block(g,0,.364,0,.352,.152,.132,inks.slate)
        for(const d of sides)trim(g,.159*d,.436,.077,.041,.174,inks.ash)
      })
      inFrame(hammer,...wrist(kid).toArray(),active,-.239-1.21*strike)
    }
  })
  for(const [i,o] of [kid,baby,mom,dad].entries()){
    o.joy=beat(7,.212,.87)+beat(8,.427,.941)
    jump(o,progress(7,.945,.209+i*.189),.25)
  }
  go(baby,-.639,.746,over(8,.019,.497),-.807)
  const meet=over(8,.502,.762)
  both(kid,.336,1.122,.421,meet);both(baby,.359,1.009,.432,meet)
  kid.tilt-=.142*meet;baby.tilt+=.119*meet
}
