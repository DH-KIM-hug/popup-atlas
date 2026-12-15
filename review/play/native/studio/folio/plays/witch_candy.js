// 사탕 마녀의 핼러윈. The cat sits, covers its nose, stretches forward
// and eventually gets up to join the parade.
import {prepare,score,march,sample} from './ghost.js?v=tales24'
import {T,V,group,disk,patch,trim,block,soft,petal,inks,ink,ivory,red,gold,wood,sky,sides,mix,sin,cos,ease,pi} from '../paper.js?v=tales24'
import {floor,clamp,arc,pulse,go,arm,both,grasp,wave,jump,peek,hug,startle,head,mouth,wrist,inFrame} from '../stage.js?v=tales24'
import {changes} from './candy-costumes.js?v=tales24'
import {sweet,cauldron,gourd,component,light,batWings,burst,stir} from './sweets.js?v=tales24'

function invitation(s){
  const {actor,at,until,plate,step,over,beat,t,now,use,after,world}=s
  const door=plate==='wc_bg_shop_front'
  const wind=ease(t,at(1)-.312,at(2)-.31),lit=over(3,.195,.511)
  const friends=['a','e','d','c'].map((ch,i)=>{
    const o=actor(ch,[-2.453,-1.294,-.162,1.174][i],[.353,-.168,.363,-.054][i],-.653)
    if(!door){
      const follow=ease(wind,.14*i,.52+.102*i)
      o.look=mix(-1,i<2?1:i===3?-1:.61,follow)
      o.yaw=.819*o.look
      o.nod-=.311*(1-follow);o.nod+=.162*follow
      const answer=step(3,.891,.735+.153*i)
      o.look=mix(o.look,1,answer);o.yaw=mix(o.yaw,1.294,answer);o.nod-=.371*answer
      if(ch!=='d'){
        const q=over(2,-.061+.092*i,.453+.091*i)
        jump(o,q,.193);o.joy=sin(pi*q)
        wave(o,1,over(3,.101*i,.694+.092*i))
      }
    }else{
      const [x,z]=[[-2.68,.134],[-1.763,.564],[-.784,.203],[-3.598,.518]][i]
      o.x=x;o.z=z;o.look=Math.sign(-x);o.yaw=.79*o.look
      jump(o,over(4,.364+.084*i,.682+.071*i),.18)
      o.nod-=.148
      const order=[2,1,0,3][i]
      const start=at(5)-.32+.632*order,duration=[3.19,2.826,2.125,3.545][i]
      const u=clamp((t-start)/duration)
      // Follow the child single file. Once past the sill, the wall masks
      // the last step. No shrink-to-nothing at the door.
      const sill=world.root.userData.sill
      const turn=ease(u,.361,.717)
      go(o,0,sill.z-1.41,ease(u,0,.965),x<0?pi:-pi)
      const side=x<0?1:-1
      o.x=x*(1-ease(u,0,.692))
      o.z=mix(z,sill.z-1.41,ease(u,.29,.995))
      o.yaw=side*mix(mix(.79,1.732,ease(u,0,.162)),pi,turn)
      o.look=side*(1-turn);o.y+=.079*ease(u,.437,.773)
      o.absent=o.z<sill.z-.047
    }
    return o
  })
  const kid=friends[2]
  if(door){
    const witch=actor('f',.223,.192,-.697)
    const appear=step(4,1.162,-.18)
    go(witch,1.742,.431,appear,-.974)
    witch.look=-1
    witch.yaw+=.734*beat(4,.236,.682)
    wave(witch,-1,over(4,.101,.706))
    both(witch,.614,1.168,.272,beat(4,.711,.981))
    witch.nod+=.239*beat(5,.32,.84)
    witch.joy=beat(5,.263,.94)
    return
  }
  const catchIt=ease(wind,.664,.985)*(1-over(3,.38,.851))
  both(kid,.187,1.074,.441,catchIt,'hold')
  kid.nod+=.153*catchIt
  kid.joy=beat(2,.36,.921)
  jump(kid,over(2,-.112,.573),.348)
  after(()=>{
    const card=use('pumpkin invitation',g=>gourd(g,.384,true))
    const u=wind,free=1-u
    const palm=wrist(kid,-1).lerp(wrist(kid),.5)
    const start=V(-3.973+.172*sin(now*1.946),2.039+.143*sin(now*2.861),.103)
    const p=start.lerp(palm,u);p.z+=.134
    p.y+=.982*sin(pi*u)+.319*sin(4*pi*u)
    p.x+=.364*sin(pi*u*3)*free
    inFrame(card,...p.toArray(),(1-.184*u)*(1-over(3,.462,.809)),free*(.133+.407*sin(now*3.125)),free*.622*cos(now*3.332))
    card.visible=card.scale.x>.02
    if(lit>0)burst(s,'candy shop sparks',V(3.618,1.631,-.441),over(3,.22,.999),.538)
  })
}

function kitchen(s){
  const {actor,beat,t,at,step,over,progress,now,page,use,after}=s
  const kid=actor('d',-1.679,.584,.72),witch=actor('f',1.973,.441,-.793)
  const cat=actor('b',-3.118,.734,.96)
  cat.haunch=1
  const friends=['e','a','c'].map((ch,i)=>{
    const o=actor(ch,(i-1)*.916,-.711,(1-i)*.273,.664)
    o.nod+=.171;o.look=(1-i)*.721
    return o
  })
  use('watching bench',g=>{
    block(g,0,.551,-.707,3.331,.103,.74,'#ab6242')
    for(const s of sides)block(g,s*1.465,floor,-.711,.172,.481,.637,'#693136')
    trim(g,0,.439,-.368,3.224,.204,'#85314c')
  })
  const all=[kid,witch,cat,...friends]
  const respond=(n,delay=0)=>{
    for(const [i,o] of all.entries()){
      const u=progress(n,.831,delay+i*.074)
      jump(o,u,i<2?.194:.269)
      startle(o,pulse(t,at(n)+delay+.168+i*.061,at(n)+delay+.849+i*.102))
      o.joy=over(n,.486,.783)*(1-step(n+1,.611))
    }
  }
  let fire=1,boil=.711,spin=0,flash=0
  const water=new T.Color(page===9?'#362543':'#76b5d9')
  if(page===2){
    const give=over(2,.077,.699)
    const spark=over(2,.536,.909)
    const reach=beat(2,.35,.873,.61)
    witch.look=-1
    arm(witch,-1,.574,1.214,.312,beat(1,.111,.431))
    arm(witch,-1,.461,.853,.344,beat(1,.615,.986),'point')
    kid.nod+=.192*beat(1,.606,.988)
    kid.lean+=reach*.369;kid.down+=.142*reach;kid.nod+=.106*reach
    go(kid,-1.031,.916,give,1.098)
    go(kid,-1.679,.586,over(3,.019,.263),.756)
    arm(kid,1,.394,.638,.283,reach,'hold')
    fire=step(3,.63,-.208);boil=step(3,1.569,.617)
    after(()=>{
      if(t>=at(2)-.24&&fire<1){
        const ember=use('ember',g=>light(patch(g,0,0,0,petal(6,0,0,.104,.128,.31),gold),1.86))
        ember.position.copy(wrist(kid)).lerp(V(-.185,.324,1.049),spark)
        ember.position.y+=arc(spark)*.181
        ember.scale.setScalar(beat(2,.013,1.23)*(1-fire))
      }
    })
    respond(3)
    const tip=beat(3,.571,.91,.631)
    for(const o of all)peek(o,tip*.813)
    cat.haunch-=beat(4)
    jump(cat,over(4,-.1,.81),.316)
    cat.look=1;cat.nod-=.268*beat(4)
    for(const o of friends)o.look-=beat(4)
  }
  if(page===3){
    const sniff=beat(1,-.12,.72)
    cat.nod-=.369*sniff;cat.shut=sniff;cat.yaw+=.497*sniff*sin(9*t)
    cat.sad=sniff;both(cat,.176,1.289,.37,sniff)
    go(cat,-3.426,.895,over(1,.31,.869),.541)
    witch.joy=beat(2,0,.154)
    arm(witch,-1,.549,1.215,.331,beat(2,.167,.469),'point')
    arm(witch,-1,.091,1.341,.33,beat(2,.537,.704),'hold')
    both(witch,.633,1.146,.239,beat(2,.781,.99))
    for(const [i,k] of ['ladybird','lantern','fish'].entries()){
      const u=over(2,.13+i*.083,.298+i*.083)
      const q=over(2,.541+i*.037,.739+i*.057)
      const ingredient=use('display '+k,g=>component(g,k))
      const x=(i-1)*.789*(1-q)
      inFrame(ingredient,x,2.916+.281*sin(pi*u)+.116*sin(3*t+i),.855,1.32*u*(1-q),.169*sin(t*3+i))
      ingredient.visible=u>0&&q<1
    }
    for(const o of friends)o.nod-=.469*beat(2,.141,.861)
    kid.nod-=.361*beat(2,.139,.791)
    jump(kid,progress(3,.907),.375)
    wave(kid,1,over(3,-.104,.948));kid.joy=beat(3)
  }
  if([4,6,8].includes(page)){
    const first=page===4,final=page===8
    const drop=first?2:3,pop=final?4:5,end=first?8:final?5:7
    const ingredients=first?['snot','lantern']:final?[0,1,2]:['ladybird','fish']
    const recipe=first?3:final?5:4
    go(witch,1.764,.621,over(4,-.142,.136),-.921)
    go(witch,1.973,.441,over(5,.041,.476),-.694)
    const startPop=final?s.span(4,.659):at(5)
    const mixColor=new T.Color(first?'#ff841f':final?'#362543':'#9149c6')
    if(page===6)water.lerp(new T.Color('#ff901f'),1-over(2,.113,.749))
    if(page===8)water.lerp(new T.Color('#9149c6'),1-over(1,.198,.736))
    arm(witch,-1,.629,1.221,.281,beat(1,.039,.543))
    witch.nod+=.177*beat(1,.631,.963)
    kid.nod-=.184*beat(1,.194,.842)
    if(final)startle(kid,beat(2))
    for(const [i,k] of ingredients.entries()){
      const span=1/ingredients.length
      const u=over(drop,i*span,(i+1)*span-.023)
      const show=step(drop,.411,-.498+i*.059)
      const ingredient=use('ingredient '+k,g=>component(g,k))
      const palm=ease(u,.171,.354)*(1-ease(u,.611,.812))
      arm(kid,1,.406,1.263+.223*sin(u*pi),.342,palm,'hold')
      kid.lean+=.181*palm;kid.nod-=.198*palm
      const splash=pulse(u,.92,.947,.049)
      flash=Math.max(flash,splash)
      after(()=>{
        const pos=V(-2.829+i*.68,2.966,.117)
        pos.lerp(wrist(kid),ease(u,.037,.347)).lerp(V(.146*i-.148,1.178,.683),ease(u,.507,.977))
        pos.y+=.514*arc(ease(u,0,.343))+1.013*arc(ease(u,.49,.973))
        inFrame(ingredient,...pos.toArray(),show*(1-ease(u,.896,.999))*(1+.391*sin(pi*u)),u*2*pi)
        ingredient.visible=show>.01&&u<.999
      })
      for(const o of friends){o.nod-=.117*arc(u);o.look=mix(o.look,-.772*(1-u),arc(u))}
      if(u>.839)water.lerp(new T.Color(i===0?'#e94d42':final&&i===1?'#ff952e':i===2?'#284a8b':'#e4985e'),ease(u,.841,.997))
      const splashU=clamp((t-s.span(drop,(i+1)*span-.074))/.571)
      burst(s,'splash'+i,V(0,1.327,.812),splashU,.312)
    }
    if(first){
      const yuck=beat(3,.027,.849)
      startle(kid,yuck);kid.sad=yuck;kid.shut=yuck;kid.yaw+=yuck*.271*sin(13*t)
      arm(kid,-1,.164,1.389,.258,yuck)
      cat.nod-=.381*yuck
    }
    spin=final?over(4,-.088,.622):over(4,.043,.893)
    stir(s,witch,spin)
    const stirTime=arc(spin)
    cat.crawl=.757*stirTime;cat.haunch=1-stirTime
    both(cat,.313,.991,.534,stirTime)
    cat.yaw+=.358*stirTime
    water.lerp(mixColor,ease(spin,.073,.957))
    kid.lean+=.305*stirTime;kid.nod+=.213*stirTime
    for(const [i,o] of friends.entries()){
      const reach=beat(drop,.13+i*.13,.29+i*.185)
      o.nod+=.176*reach-.114*beat(drop,-.08,.716)
      o.lean+=.174*reach
      o.tilt+=.106*reach*(1-i)
      o.look=mix(o.look,-1,beat(drop,-.092,.49))
      const follow=sin(spin*6*pi-i*.463)*stirTime
      o.look+=.573*follow
      o.tilt+=.124*follow
      o.nod+=.183*stirTime
      o.focus+=.126*follow
      if(i===0)arm(o,-1,.411,1.163,.44,reach,'open')
      if(i===1)both(o,.258,.961,.474,stirTime,'hold')
      if(i===2)o.shut+=.956*beat(drop,.727,.861)
    }
    boil+=.521*stirTime
    const u=clamp((t-startPop)/1.19)
    flash+=sin(u*pi)
    respond(pop,startPop-at(pop))
    burst(s,'sugar stars',V(0,1.367,.812),u,1.386)
    const reach=step(pop,.687,startPop-at(pop)+.783)
    const bite=final?over(end,.74,1.272):over(end,.033,.469)
    arm(kid,1,mix(.477,.145,bite),mix(1.213,1.416,bite),.333,reach,'hold')
    kid.nod-=sin(pi*u)*.307;kid.nod+=.146*bite
    kid.joy=beat(end,.54,.912)
    if(final){
      const eatIt=ease(t,s.span(5,.844),s.span(5,1.224))
      kid.shade=eatIt
      const mirror=beat(5,.812,1.404)
      kid.surprise=mirror
      kid.joy*=1-mirror
      kid.shut=arc(bite)
      for(const [i,o] of [cat,witch,...friends].entries()){
        const high=beat(5,-.273,.423)
        const left=beat(5,.612+i*.033,1.735)
        o.nod-=.362*high
        o.lean+=.145*left
        o.look=mix(o.look,i?-1:1,left)
        o.focus+=(i?-1:1)*left*.307
        o.surprise=Math.max(o.surprise,left*.716)
      }
    }
    if(!final){
      wave(witch,-1,over(end-1,.139,.864))
      witch.joy=beat(end,.098,.911)
    }
    after(()=>{
      if(final){
        const up=clamp((t-startPop)/1.116),take=over(5,.404,.813)
        const pos=V(-.218*up,1.202+1.473*up+.077*sin(t*3.96),1.02)
        const dish=use('milk white plate',g=>{
          disk(g,0,0,-.085,.619,.133,ivory)
          disk(g,0,.045,-.039,.554,.092,'#dbbda3')
        })
        inFrame(dish,...pos.toArray(),up*(1-ease(take,0,.716)))
        const c=use('black lozenge',g=>sweet(g,5))
        pos.y+=.284
        pos.lerp(wrist(kid),take).lerp(mouth(kid),bite)
        pos.y+=.361*arc(take)
        inFrame(c,...pos.toArray(),up*(1-bite)*(1.551-.62*take),.116*sin(t*4))
        return
      }
      for(let j=0;j<3;j++){
        const up=clamp((t-startPop-.153*j)/1.55)
        if(!up||j&&up>=1||!j&&bite===1)continue
        const candy=use('first taste '+recipe+'-'+j,g=>sweet(g,recipe))
        const dest=j?V(j===1?1.467:-1.73,1.019,-.514):wrist(kid).lerp(mouth(kid),bite)
        const p=V(0,1.237,.626).lerp(dest,up)
        p.y+=arc(up)*(j?1.611:2.197)
        inFrame(candy,...p.toArray(),(j?.862:1.183)*(1-bite)*(j?1-ease(up,.632,1):1),2*pi*up)
      }
    })
  }
  cauldron(s,fire,boil,water,spin,flash)
  return all
}

export default function candy(s){
  switch(s.page){
    case 1:return invitation(s)
    case 5:return lantern(s)
    case 7:return rooftop(s)
    case 9:return parade(s)
    case 10:return finale(s)
    default:return kitchen(s)
  }
}
candy.prepare=prepare
candy.score=score
// The shop has many individual strips of paper. The first real frame of
// the last page must be cheap even for a reader opening the parade link.
candy.rehearse=({scenes})=>[
  scenes[9].tFirst,
  scenes[1].tFirst,
  scenes[6].tFirst,
  scenes[8].lines[3].t0+19.3
]
candy.airborne=p=>p===7
candy.width=page=>page===9?9.985:page===1||page===10||page===5?10.061:page===7?9.782:8.793

function lantern(s){
  const {actor,now:t,beat,page,over,step,progress,use,after}=s
  const kid=actor('d',-1.387,.38,.289),witch=actor('f',1.181,.044,-.826)
  const on=step(1,.423,-.173)-step(5,.456,-.094)
  for(const j of [1,5]){
    const u=progress(j,.964,-.172)
    jump(kid,u,.297);burst(s,'spell',V(kid.x,1.062,.747),u,1.15)
  }
  kid.joy=beat(1,.364,.95)
  both(kid,.616,1.265,.164,on)
  const check=beat(2,0,.627)
  kid.nod+=.463*check;kid.lean+=.336*check
  both(kid,.349,.82,.328,check)
  witch.joy=beat(3,.042,.464)
  both(witch,.173,1.312,.296,beat(3,.011,.46))
  arm(witch,-1,.603,1.067,.315,beat(3,.536,.926),'point')
  for(const [i,ch] of ['e','a','c','b'].entries()){
    const side=i<2?-1:1
    const o=actor(ch,side*(2.54+i%2*1.097),-.146+i%2*.447,-side*.875)
    const cheer=progress(3,1.042,.42+i*.348)
    jump(o,cheer,.361)
    o.joy=beat(3);o.nod+=.291*on
    wave(o,-side,over(4,.092*i,.54+.131*i))
  }
  go(kid,-.109,.932,over(4,.103,.857),-.238)
  const beam=use('lantern light',g=>{
    const point=new T.PointLight('#ffb637',1,5.619,1.268)
    g.add(point);return point
  })
  beam.position.set(kid.x,.934,kid.z+.809)
  beam.userData.parts.intensity=on*(3.318+1.142*over(4,.034,.591))
  after(()=>{
    const lamp=use('pumpkin dress',g=>light(gourd(g,.511),1.062))
    const pos=kid.obj.rig.body.localToWorld(V(0,.627,.34))
    inFrame(lamp,...pos.toArray(),on*(.962+.033*sin(4.38*t)),kid.tilt)
    lamp.visible=on>.01
    for(const d of sides){
      const blush=use('lantern cheek'+d,g=>light(disk(g,0,0,0,.069,.066,'#ff8426'),.874))
      inFrame(blush,...head(kid,.221*d,-.134,.237).toArray(),on)
      blush.visible=on>.011
    }
  })
}
function rooftop(s){
  const {actor,now:t,over,step,age,progress,beat,after,use}=s
  const flight=step(1,1.063,-.203)-step(3,.831,-.266)
  const path=over(1,.119,1.192)*.46+over(2,-.069,1.173)*.54
  const kid=actor('d',mix(-3.289,1.216,path),.094,.81)
  const witch=actor('f',3.508,.027,-.889)
  kid.y+=.061+flight*(1.616+.156*sin(t*3.64)+.326*sin(pi*path))
  kid.roll=-flight*(.769+.113*sin(t*4.1))
  kid.nod-=.317*flight;kid.joy=beat(1,.461,.999)
  both(kid,.349,1.281,.422,flight)
  wave(kid,1,over(2,.223,.941))
  witch.nod-=.383*flight;witch.joy=beat(2)
  wave(witch,-1,over(2,.318,.967))
  after(()=>{
    const wings=use('kid bat wings',batWings)
    const point=kid.obj.rig.body.localToWorld(V(0,.951,-.22))
    inFrame(wings,...point.toArray(),flight,kid.roll*.433)
    wings.visible=flight>.001
    wings.children.forEach((m,i)=>{
      m.rotation.y=sides[i]*.976*sin(10.826*t)
      m.rotation.z=sides[i]*.316*cos(10.826*t)
    })
    for(const n of [1,3])burst(s,'night magic',point,progress(n,.96,-.11),.899)
  })
}
function parade(s){
  if(s.plate==='wc_bg_kitchen')return sample(s,kitchen(s))
  march(s)
}
function finale(s){
  const {actor,t,step,at,over,progress,beat,use,after}=s
  const cast=[...'deacbf'].map((ch,i)=>actor(ch,[-.918,-2.219,3.523,2.121,-3.595,.611][i],i===0?.428:i===5?.24:-.207+.41*(i%2)))
  const [kid,,,,,witch]=cast
  const kettle=cauldron(s,0,1,new T.Color('#c881e6'))
  const gone=step(3,1.321,.479)
  inFrame(kettle,0,.078,.992,.751*(1-gone))
  kettle.visible=gone<.996
  const conjure=beat(1,.397,.98)
  both(witch,.589,1.289,.273,conjure,'open')
  for(const o of cast)if(o!==witch)o.nod+=.26*conjure
  const meet=over(7,.048,.876),leap=progress(8,1.121,1.348)
  go(kid,-.451,.383,meet,.523)
  go(witch,.528,.331,meet,-.521)
  for(const [i,o] of cast.entries()){
    const n=step(2,1.617,.356+i*.493),eat=step(3,.693,1.526+.071*i)
    const side=o.x<0?1:-1
    const reach=ease(n,.484,.891)*(1-step(4,.45))
    arm(o,side,mix(.454,.132,eat),mix(1.134,1.36,eat),.357,reach,'hold')
    if(i===5){
      arm(o,1,.471,1.228,.327,reach,'hold')
      jump(o,progress(3,.896,.137),.316)
    }
    o.nod-=.31*sin(pi*n);o.joy=beat(3,.035,.64)
    after(()=>{
      const candy=(j,side,u)=>{
        if(u<=0||eat===1)return
        const m=use('last sweet '+j,g=>sweet(g,j%6))
        const p=V(0,1.043,1.017).lerp(wrist(o,side).lerp(mouth(o),eat),u)
        p.y+=arc(u)*(1.815+.127*(j%3))
        inFrame(m,...p.toArray(),(1-eat)*.92,2*pi*u)
      }
      candy(i,side,n)
      if(i===5)candy(6,1,step(2,1.497,4.891))
    })
    const u=progress(4,.973,1.062+i*.814)
    const magic=step(4,.299,.998+i*.814)-step(5,.41,i*.084)
    jump(o,u,.359)
    o.change=magic
    o.joy=Math.max(o.joy,magic)
    o.tilt+=.129*magic*sin(t*4.87+o.phase)
    both(o,.576,1.267+.097*sin(6*t+i),.26,magic)
    if(magic>0){
      const seconds=t-at(4)-.998-i*.814
      if(i===0){
        o.roll=.323*magic*sin(5.3*seconds)
        o.x-=.113*magic*sin(5.3*seconds)
        o.yaw+=.486*magic
        o.twist=.363*magic
        o.focus-=.444*magic
        o.down+=.119*magic
        o.y-=.071*ease(magic,.58,1)
      }
      if(i===1){
        both(o,.678,1.225+.093*cos(t*5.147),.188,magic,'open')
        for(const start of [1.194,3.026,5.008])jump(o,clamp((seconds-start)/1.259),.993*magic)
      }
      if(i===2){
        both(o,.759,1.122+.177*sin(t*5.163),.217,magic,'open')
        o.tilt+=.161*magic*sin(6.592*seconds)
        jump(o,clamp((seconds-3.68)/1.027),.381*magic)
      }
      if(i===3||i===4){
        const bat=i===3
        if(bat)both(o,.686,1.193+.127*cos(t*6.316),.228,magic,'open')
        o.y+=magic*((bat?1.297:.958)+.257*cos(3.99*seconds+i))
        o.x+=magic*(bat?-.307:.268)*cos(2.831*seconds)
        o.roll=magic*((bat?-.226:.164)+.176*cos(2.662*seconds+i))
        o.nod+=magic*(bat?.26:.093)
        o.focus-=.286*magic*o.look
      }
      if(i===5){
        o.tilt+=.081*magic*sin(6.67*seconds)
        arm(o,-1,.331,.961,.615,magic,'hold')
      }
      after(()=>{
        const suit=use('costume '+i,g=>changes(s.H,g,o.obj,o.obj.root.name))
        suit.userData.parts.fit(t,magic)
        burst(s,'surprise '+i,head(o,0,0,.387),u,.776)
      })
    }
    if(i===0||i===5){
      jump(o,leap,.49)
      const take=step(8,.716,-.059)*(1-step(9,.582,-.879))
      const hand=V(.017,.949+.49*arc(clamp((leap-.18)/.61)),.674)
      grasp(o,side,hand,take)
    }else wave(o,side,over(6,.12+.064*i,.613+.032*i))
    const salute=beat(9,.041,1.17,.446)
    both(o,.539,1.309+.101*sin(6*t+i),.215,salute,'open')
    o.joy=Math.max(o.joy,salute,i===0||i===5?.936*beat(8,.144,.989):0)
    jump(o,progress(9,.866,.13*i),.316)
  }
  jump(kid,progress(7,.911,.176),.352)
  arm(witch,-1,.47,1.136,.335,beat(6,.167,.943))
  burst(s,'turn back',V(0,2.276,.986),over(5,0,.564),2.379)
  burst(s,'final confetti',V(0,2.633,1.543),progress(8,3.37,1.546),3.373,true)
  for(const d of sides)burst(s,'farewell '+d,V(2.5*d,2.874,1.461),progress(9,4.293,.369),1.779,true)
}
