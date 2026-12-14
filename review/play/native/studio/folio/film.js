import {stage} from './stage.js?v=tales16'
import {ensemble} from './ensembles.js?v=tales16'
import {playPart} from './cues.js?v=tales16'
import {books} from './books.js?v=tales16'
import {makeActor} from './animals.js?v=tales16'
import {press} from './printshop.js?v=tales16'
import {prop} from './props.js?v=tales16'
import {T,group,pi,sin,cos,mix,ease,rise,has} from './paper.js?v=tales16'
const clamp=u=>Math.max(0,Math.min(1,u))
const ground=.078
const moving='run race chase walk join enter leave pass win escape'
const high='stars notes rainbow cloud bolt moon kite sun'
const tables='meal bowls plate plates dough sandwich bread cookie porridge'
const handled='rose letter scroll map shoe nut apple herb pearl lantern seed broom hoe ball fiddle scarf cakes pouch gift basket bag'
const aliases={gown:'cind',girl:'mer',white:'hero',wife:'snake'}
export function makeFilm(H,tl,id,sheets,play){
  const b=books[id],world=press(H,id,sheets),actors={},props={}
  if(b.pages.length!==tl.scenes.length)throw Error(id+' page count')
  const {camera}=H
  const direct=stage(H,b,actors,props)
  const extras=ensemble(H,id)
  let current=-1
  function render(t,voices,cover,lens){
    const poster=cover!==undefined
    const idle=cover||0
    if(poster){t=0;voices=[]}
    const sc=poster?tl.scenes[0]:tl.scenes.find(s=>s.tOut>t)||tl.scenes.at(-1)
    const idx=sc.index
    const mirror=id==='snow_white'&&idx===8&&t<sc.lines[4].t0-.192
    const p=mirror?b.pages[0]:b.pages[idx],{act:a,prop:k,place}=p
    const stageId=mirror?'mirror':idx
    const line=n=>sc.lines[Math.min(sc.lines.length-1,Math.max(0,n-1))]
    const at=n=>line(n).t0,until=n=>line(n).t1
    const age=t-(idx?sc.tIn:0),duration=sc.tOut-(idx?sc.tIn:0)
    const step=(n,span=.78,offset=.12)=>ease(t,at(n)+offset,at(n)+offset+span)
    const during=(n,w=.6)=>step(n,w,-.19)*(1-ease(t,until(n)-.1,until(n)+w))
    const fit=(start,end)=>ease(t,at(start),until(end))
    const u=poster?0:clamp(age/duration)
    const lineIndex=sc.lines.findIndex(l=>t>=l.t0-.27&&t<l.t1+.17)
    const spoken=sc.lines[lineIndex],words=poster?'':spoken?.text||''
    const cue=(pattern,fallback)=>{const j=sc.lines.findIndex(l=>pattern.test(l.text));return j<0?fallback:j+1}

    if(!play&&current!==stageId){
      for(const x of Object.values(actors))x.root.visible=false
      for(const x of Object.values(props))x.g.visible=false

      for(const ch of p.players)actors[ch]??=makeActor(H,b.cast[ch])
      props[k]??=prop(H,k);current=stageId
    }
    const turn=poster?1:rise(age)
    const collapse=a==='huff'?step(5,.71):0

    const {g,pieces}=props[k]||{}
    const cast=[...p.players],n=cast.length
    let width=Math.max(7.08,3.13+n*1.22)
    if(n>6)width=10.73
    if(has(a,'tower climb treetop lift restless')||k==='mattresses'||k==='ladder')width=10.627
    if(has(a,'pull uproot'))width=9.17
    if(has(a,moving))width=Math.max(width,8.996)
    const upper=play?.high?.(idx+1)||has(a,'tower treetop lift climb restless')||has(k,'ladder mattresses')||place==='tower'
    const outdoors=mirror||has(place,'house castle mill barn farm gate tower temple hut factory village nightHouse straw timber brick candy thorns hanok')
    if(outdoors)width=Math.max(width,9.61)
    if(place==='tower')width=11.58
    const airborne=id==='witch_candy'&&idx===6||id==='unicorn'&&idx===10||id==='night_before'&&k==='sleigh'||id==='sunmoon'&&idx===9
    if(id==='sun_wind'||airborne)width=Math.max(9.576,width)
    const aspect=16/9
    camera.aspect=aspect
    width=Math.max(width,upper?11.12:outdoors?10.22:9.25)
    if(play?.width)width=play.width(idx+1)
    const middle=upper?2.09:airborne?1.82:width*.168
    const pitch=upper?.174:.276
    camera.fov=28;camera.near=.124;camera.far=110
    const dist=width/(2*Math.tan(14*pi/180)*Math.min(1.778,aspect))
    camera.position.set(0,middle+dist*sin(pitch),dist*cos(pitch))
    camera.lookAt(0,middle,0);camera.updateProjectionMatrix()
    lens.target.set(0,middle,0);lens.setFocus(0,middle,0)
    const plate=world.show({idx,t,at:play?.cueSet?i=>play.cueSet(idx+1,i,at):at,age,poster,camera})
    lens.fitShadow(lens.lights,lens.target)
    if(play)return direct(play,{idx,t,sc,step,during,fit,at,until,plate,poster,idle,voices,age,duration,width,turn,world})
    const pull=a==='pull'||a==='uproot',pop=a==='uproot'?step(4,.539):0
    const effort=pull&&!poster?Math.max(0,...sc.lines.map((l,j)=>/영차|당기|당겼|잡아|잡았/.test(l.text)?during(j+1)*(.73+.23*sin(6*t)):0)):0
    const pullingX=-2.864+.054*effort-.186*pop
    const end=step(sc.lines.length,.914)
    const result=step(Math.ceil(sc.lines.length*.62))
    const change=step(({frog_prince:7,nutcracker:1,beauty_beast:1,cinderella:3,ugly_duckling:3})[id]||cue(/변했|왕자가|백조였|빛이 번|사라졌/,Math.ceil(sc.lines.length*.66)),.84,-.37)
    const flight=a==='fly'||a==='swim'
    let mobile=-1
    Object.assign(g,{visible:true});g.position.set(n===1?.96:0,ground,has(k,tables)?.748:-.013)
    g.rotation.set(0,0,0);g.scale.setScalar(1)
    for(const m of pieces)m.visible=true
    if(has(k,high)){g.position.set(0,k==='rainbow'?.393:2.314+.072*sin(t),-2.31)}
    if(has(k,'door clock oven fence flag ribbon gate window cage pillow beds glass chairs stool throne fireplace chimney'))g.position.set(0,ground,-1.435)
    if(has(k,'ladder mattresses'))g.position.set(-.35,ground,-.831)
    if(k==='mattresses'&&a==='grow')pieces.forEach((m,i)=>m.visible=i<1+19*fit(2,6))
    if(pull){g.position.set(pullingX,ground+.019*Math.max(0,idx-2)+pop*.712+sin(pi*pop)*.683,0);g.rotation.z=-.119*effort+.614*pop}
    else if(a==='grow'&&k!=='mattresses'){g.scale.setScalar(.161+.932*fit(1,sc.lines.length))}
    if(a==='plant')mobile=0
    if(a==='climb'||a==='treetop'||a==='lift'){g.position.set(1.25,ground,-.478);g.scale.y=.089+.911*step(2,1.84);g.position.y+=3.44*(1-g.scale.y)}
    if(a==='snip'){const drop=step(6);g.rotation.z=1.45*drop;g.position.y+=.228*(1-drop);g.position.x=-.612;g.scale.y=.708}
    if(k==='net'){
      const net=a==='gnaw'?1-step(5,.881):step(cue(/그물에|그물 속/,2))
      g.position.set(1.039,ground+.703*(1-net),1.117)
      g.scale.setScalar(1.36);g.rotation.z=(1-net)*1.49;g.visible=net>.064
    }
    if(k==='ball'){
      const sink=a==='sink'?step(1,.935):0
      const up=a==='recover'?step(1,1.239,1.161):0
      const toss=id==='frog_prince'&&idx===1?fit(4,4):0
      const arc=Math.abs(sin(Math.max(0,t-at(2))*2.264))
      g.position.set(a==='bounce'?.191+1.213*toss:a==='recover'?1.413-1.349*up:1.404,
        ground+(a==='bounce'?.212+arc*(1-toss)+sin(pi*toss)*1.24:a==='sink'?.22-1.13*sink:up*.751-.193),-.53-toss)
      g.visible=a!=='recover'||up>.101
    }
    if(has(a,'give carry sweep work pick drop show play heal fit poison')&&has(k,handled))mobile=0
    if(id==='witch_candy'&&idx===0)mobile=1
    if(k==='fiddle')mobile=cast.indexOf('d')
    if(a==='drop'&&mobile<0)g.position.y+=1.28*(1-result)
    if(a==='multiply')pieces.forEach((m,i)=>m.visible=i<=fit(1,sc.lines.length)*pieces.length)
    if(a==='break'&&k==='jar'){g.position.y+=.87*(step(4)-step(5));g.visible=t<at(6)}
    if(a==='break')pieces.forEach((m,i)=>{if(i===pieces.length-1)m.rotation.z=-1.45*step(9)})
    if(a==='ring'){g.rotation.z=.368*sin(4*t);g.position.y=1.27}
    if(a==='brew'||a==='press'){g.position.y+=.76*Math.abs(sin(t*2.147));g.rotation.z=.139*sin(t*3)}
    if(k==='pot')pieces.forEach((m,i)=>m.position.y=1+((t*.479+i*.257)%1)*.536)
    if(k==='waves')g.position.y+=.106*sin(3*t)
    if((a==='ride'&&k==='waves')||a==='fly'&&k==='sleigh')g.position.set(-2.43+4.86*u,.62+.21*sin(2*t),.519)
    if(a==='restless')g.position.x=0
    if(a==='hide')g.position.set(-3.04,ground,.632)
    if(a==='tower')g.visible=false
    if(k==='pot'&&a==='work'&&n===3){g.position.x=.748;g.position.z=1.021}
    if(k==='moon'&&id==='sunmoon')g.position.set(.588,2.279,-1.471)
    if(k==='spring')g.position.set(.271,.066,-1.517)
    if(k==='stump')g.position.set(-2.336,.053,-1.16)
    if(has(k,'materials bricks hay logs'))g.position.set(2.996,.06,-1.013)
    if(k==='door'&&outdoors)g.visible=false
    if(k==='door'&&n>2)g.position.x=2.314
    if(k==='door'&&n===1&&!outdoors)g.position.x=1.68
    if(has(k,'jar bottle pot tank shelf gift sack basket box lantern thread')&&n%2===1)g.position.z=1.04
    if(k==='flag'&&a==='race')g.position.z=-1.679
    if(k==='ribbon'&&a==='win'){g.position.x=-.462;g.position.y=ground-.932*step(6)}
    if(k==='gate'&&id==='byeoljubu')g.position.z=-2.23
    if(k==='braid'&&place==='tower'&&a==='show')g.visible=false
    if(k==='stars'&&a==='ride')g.position.set(0,2.319,-1.1)
    if(k==='waves'&&a==='ride')g.position.set(0,.121,.659)
    if(k==='pumpkin'&&a==='grow')g.position.z=1.082
    if(k==='pillow'&&n===1)g.position.x=0
    if(a==='dream')g.position.y+=1.755+.137*sin(t)
    const talker=cast.findIndex(ch=>voices.some(v=>v.who===b.cast[ch].name))
    const bodies=[]
    for(const [i,ch] of cast.entries()){
      const obj=actors[ch],def=b.cast[ch],{size,name,kind}=def
      const sp=voices.find(v=>v.who===name||v.who===aliases[name])
      const phase=i*1.689+.219
      const focus=talker===i||talker<0?(i===0?1:-1):Math.sign(talker-i)
      const active=!!sp,emote=active||talker<0
      const weight=spoken&&!poster?during(lineIndex+1,.347):0
      const mood=re=>emote&&re.test(words)?weight:0
      const sad=mood(/울었|울음|엉엉|눈물|슬프|미안|안 돼|불쌍|흑흑|훌쩍|아파/)
      const surprise=mood(/깜짝|어머|어떡|어라|이런|세상에|와아|벌떡|깜짝|아이코|갑자기/)
      const grab=has(a,'give pick work pull sweep hold carry catch press plant heal bow lap taste fit knock feast brew play gnaw trap')
      const engaged=grab&&(!i||has(a,'feast work lap taste dance'))
      const reach=engaged?(.351+.564*weight):active?.664*weight:.117*surprise
      const nod=(active?.112:.024)*sin(t*4.7+phase)+.116*sad
      let x=n===1?-.817:(i-(n-1)*.5)*Math.min(1.887,(width-2.4)/Math.max(1,n-1))
      if(n===2)x*=1.263
      const o={x,y:ground,z:n>4?(i%2?-.493:.272):0,yaw:Math.sign(-x)*(obj.quad?.74:.51),look:focus,
        reach,phase,level:sp?.level||0,open:!!sp?.open,sad,surprise,cry:mood(/울었|눈물|엉엉|흑흑/),angry:mood(/화가|화나|소리쳤|으르렁/),
        lean:.027*sin(t*1.721+phase)+reach*.147,down:0,nod,roll:0,walk:{d:0,total:0,dir:0},sleep:0,fly:0,puff:0,pull:0}
      let visible=true
      const move=(start,stop,k,face=1)=>{
        const sign=Math.sign(stop-start)||1
        o.x=mix(start,stop,k);o.yaw=sign*face*(obj.quad?1.39:1.126);o.look=sign
        o.walk={d:Math.abs(o.x-start),total:Math.abs(stop-start),dir:sign*pi*.5}
      }
      if(has(a,'run race walk chase escape')){
        const fast=has(a,'run race chase escape')
        const begin=a==='race'?cue(/땅!|출발|달려 나갔/,5):a==='escape'?cue(/폴짝|뛰어/,3):1
        const along=fit(begin,sc.lines.length)
        const d=a==='race'&&i===0?.43:1
        move(x*.697-2.163,x*.697+2.336,clamp(along*d*(fast?1.52:1.14)))
        if(kind==='rabbit'||kind==='frog')o.y+=.246*Math.abs(sin(o.walk.d*4.34))
      }else if(has(a,'join enter leave')&&(a==='leave'?i===0:i===n-1)){
        if(a==='leave')move(x,-width*.69,fit(sc.lines.length-1,sc.lines.length))
        else move(width*.452,x,step(1,2.556))
      }
      if(a==='pass'||a==='win'){
        if(i===1)move(-3.39,2.557,fit(1,sc.lines.length-1))
        else if(a==='pass'){o.sleep=1;o.x=-.776;o.z=-.875}
        else move(-3.758,.932,fit(4,sc.lines.length))
      }
      if(flight&&(obj.bird||k==='sleigh'||kind==='mer')){
        o.y+=.591+.267*sin(2*t+phase);o.hideFeet=kind!=='deer';o.fly=1
        o.x+=1.56*(u-.5);o.yaw=1.035
        if(k==='sleigh'){o.x=g.position.x+(i?1.349:-.461);o.y=g.position.y+(i?.033:.406);o.z=.037}
      }
      if(obj.airy){o.y+=id==='sun_wind'&&n===3?.776:.452;o.y+=.119*sin(t*1.632+phase);o.z=-1}
      if(a==='ride'&&k==='waves'){
        o.x=g.position.x+(i?.044:.532);o.y=g.position.y+(i?.953:0)
        o.yaw=.961;o.hideFeet=true
      }
      if(has(a,'hop dance hatch')||mood(/폴짝|깡충|깡총/)){
        const jump=Math.max(0,sin(t*4.23+phase))**2*weight
        o.y+=.269*jump;o.roll=.119*sin(t*3.88+phase)*weight;o.fly=jump;o.reach+=jump*.219
      }
      if(a==='shiver')o.roll+=.044*sin(t*21+phase)
      if(a==='puff'&&name==='mom')o.puff=.774*u
      if(a==='burst'&&name==='mom'){const air=fit(1,3);o.puff=.782*(1-air);o.y+=1.339*sin(pi*air);o.roll=2*pi*air;o.x+=sin(2*pi*air)*1.741}
      if(a==='play'){o.roll=.096*sin(t*4.166+phase);o.reach=.58+.217*sin(t*5.19)}
      if(has(a,'feast taste lap bow work sweep gnaw pick')&&engaged){
        const bend=weight*(.515+.41*sin(t*(a==='work'?4.153:2.154)+phase))
        o.lean+=bend*.312;o.down=.09*bend;o.nod+=.281*bend
      }
      if(a==='knock'&&i===0)o.reach=.633+.271*sin(t*8.21)
      if(a==='press'&&i===0)o.lean+=.364*weight
      if(a==='scare'||a==='sick'||a==='sad'||a==='plead'){o.sad=Math.max(o.sad,.633);o.nod+=.149}
      if(a==='peek')o.lean+=.339*weight
      if(a==='blow'||a==='huff'){
        if(!i){o.lean+=.387*during(4);o.puff=.133*during(4);o.open=!!sp?.open||during(4)>.33}
        else if(collapse)move(x,width*.713,step(5,2.864,.38))
      }
      if(a==='tower'){
        if(i<4){
          const up=idx===6?step([1,5,6,7][i],1.111):1
          const height=[0,1.307,2.159,2.877][i]
          o.x=mix((i-1.5)*1.537,.03,up);o.y+=up*height+.503*sin(pi*up);o.yaw=1.036;o.z=.073*i
        }else{o.x=2.461;o.z=-1.052}
      }
      if(a==='trap'||a==='gnaw'){
        if(k==='net'){o.x=i?1.039:-.702;o.z=i?0:.984;o.yaw=i?-.841:1.162}
        if(k==='cage'&&name==='hans'){o.x=0;o.z=-1.726;g.position.z=-.993}
      }
      if(a==='climb'){
        const v=step(idx===3?5:idx===6?3:5,3.713)
        o.x=i?1.594:.757;o.y=i?2.373:ground+v*2.526;o.z=i?-1.713:0
        if(i){o.hideFeet=true;o.yaw=-.315}
        else{o.reach=.91;o.nod=-.41;o.yaw=.9;o.pull=.976}
      }
      if(a==='treetop'||a==='lift'){
        if(i<2){o.x=i?1.793:.721;o.y=(a==='lift'?1.113+4.83*result:1.842)+.161*sin(t+i);o.pull=.947}
        else{o.x=-1.29;o.nod=-.436}
      }
      if(pull){
        const homes=[-1.979,-1.229,-.614,.176,.991,1.583],run=idx>=3&&idx<8&&i===n-1
        const along=run?step(idx===7?4:2,2.036,-.121):1
        const stop=homes[i]+.115*effort+.898*pop
        move(run?3.729:stop,stop,along)
        o.yaw=-1.35;o.look=-1;o.pull=along*(idx===2?step(3):1);o.lean=.276-.164*effort
        o.roll=-pop*(obj.rig?.823:.531);o.down=.131*pop;o.z=.041*i
        if(idx===2){const fall=during(6);o.down+=.173*fall;o.roll-=.518*fall}
      }
      if(a==='restless'){o.x=.827;o.y=2.989;o.z=-.548;o.nod+=.173*sin(t*3);o.roll=1.426+.055*sin(t*1.62);o.hideFeet=true}
      if(k==='mattresses'&&a==='grow')o.x=-2.663
      if(k==='ladder'&&i===0)o.x=-2.491
      if(place==='tower'&&a==='show'&&i===1){o.x=1.523;o.y=2.373;o.z=-1.794;o.hideFeet=true}
      if(a==='ride'&&k==='stars'){o.x=-1.849+3.729*u-(i?0:.344);o.y=(i?.374:1.085)+.124*sin(t*2);o.z=i?0:-.204;o.yaw=.972;o.hideFeet=!i}
      if(k==='pot'&&a==='chimney'&&i>0){o.x=1.231*(i-2)+.839;o.z=-.678}
      if(a==='huff'&&!i)o.x=-2.479
      if(k==='braid'&&a==='snip')o.z=-.474
      if(k==='gate'&&a==='ride')o.y=.219+.118*sin(t+phase)
      if(a==='free'&&name==='wolf')o.z=-1.224
      if(a==='restless')o.look=-1
      if(k==='ladder'&&i===1){o.y+=2.596*step(3,3.89);o.x=1.346;o.reach=.782}
      if(has(a,'sleep sleepAll sleepMiddle sleepCenter sick free wake poison prick')&&!poster){
        const target=a==='sleepAll'||a==='sleepMiddle'&&i===1||a==='sleepCenter'&&name==='snow'||a==='sleep'&&i===n-1||a==='sick'&&i===1||a==='free'&&name==='wolf'||a==='wake'&&has(name,'snow princess')||a==='poison'&&name==='snow'||a==='prick'&&name==='princess'
        if(target){
          const asleep=a==='wake'?1-result:has(a,'poison prick')?result:a==='sleepAll'&&id!=='lion_mouse'?step(cue(/잠들|잠이|잠을|스르르/,sc.lines.length-1)):1
          o.sleep=asleep;o.roll=asleep*(obj.rig?1.47:.081);o.hideFeet=asleep>.6;o.lean=0
          if(obj.rig){o.y+=asleep*.194;o.x+=asleep*.663}
          if(has(k,'beds pillow glass')){o.y+=asleep*.476;o.z=-1.264}
          if(a==='sleepCenter')o.x=.81
        }
      }
      if(a==='free'&&i>2){visible=t>at(3);o.y+=.326*sin(pi*step(3,1.41))}
      if(a==='hide'&&name!=='wolf'){
        const hide=step(i?2:4,1.342);move(x,i?-4.771:-3.04,hide)
        visible=hide<.959;o.z=-.336
      }

      if(a==='chimney'&&name==='wolf')o.hideFeet=false
      if(a==='rescue'&&i===1){o.sleep=1-fit(2,sc.lines.length);o.roll=.963*o.sleep}
      if(a==='change'&&has(id,'frog_prince beauty_beast cinderella ugly_duckling nutcracker')){
        const pair=id==='nutcracker'?[1,2]:id==='cinderella'?[0,2]:[n-2,n-1]
        if(pair.includes(i)){
          const after=i===pair[1];visible=after?change>=.5:change<.5
          o.x=id==='cinderella'?-.91:.899;o.yaw=id==='cinderella'?.469:-.512
          o.y+=.311*sin(pi*change);o.roll=.156*sin(2*pi*change)
        }else o.x=id==='cinderella'?1.038:-1.2
      }
      if(id==='sun_wind'&&name==='man')o.uncoat=idx>5||idx===5&&result>.49
      if(id==='frog_prince'&&a==='recover'&&i===1)o.y-=.669*sin(pi*step(1,2.611))
      if(a==='fade'){o.y+=.846*end;o.fly=end}
      if(a==='catch'&&id==='gingerbread'&&i===0)visible=!end
      if(a==='roll')o.roll=result*1.283
      if(mobile===i){
        o.look=1;o.hold=true;o.reach=.807
        if(id==='witch_candy'&&idx===0){
          const catchUp=ease(t,at(2)-1.621,at(2)-.27)
          o.hold=catchUp>.87;o.reach*=catchUp
          o.yaw=mix(-.64,.36,catchUp);o.look=mix(-1,1,catchUp);o.nod-=.149*(1-catchUp)
        }
      }
      if(!poster)playPart({id,page:idx+1,i,n,name,o,step,during,fit,move,t,at,until,scene:sc,g,actor:obj})
      if(id==='rapunzel'&&place==='tower'&&i===1&&a!=='peek'){
        o.x=1.586;o.y=2.361;o.z=-1.813;o.hideFeet=true
      }
      if(poster&&id==="witch_candy"&&name==="witch")o.absent=true
      if(poster){o.open=false;o.sleep=0;o.roll=.021*sin(t*1.46+phase);o.yaw=Math.sign(-o.x)*.532}
      obj.pose(poster?idle:t,o);obj.root.visible=visible&&!o.absent&&!world.root.userData.portraits
      bodies.push(o)
    }
    if(mobile>=0){
      const obj=actors[cast[mobile]],o=bodies[mobile]
      g.scale.setScalar(has(k,'broom hoe fiddle')?.871:.557)
      const hand=obj.rig?.limbs[1].hand
      if(hand)hand.getWorldPosition(g.position)
      else g.position.set(o.x+.339,o.y+.53*obj.height,o.z+.369)
      g.position.y-=has(k,'broom hoe')?.562:.091
      g.position.z+=.112
      if(a==='drop'){g.position.y=mix(g.position.y,ground,result);g.position.x+=.462*result}
      if(a==='sweep'||a==='play')g.rotation.z=sin(t*4)*.442
    }
    const wrist=(i,side=1)=>{
      const obj=actors[cast[i]],v=new T.Vector3()
      if(obj.rig)return obj.rig.limbs[side].hand.getWorldPosition(v)
      const o=bodies[i];return v.set(o.x,o.y+.49*obj.height,o.z+.246)
    }
    if(a==='plant'){
      const plant=step(3,1.145,.514)
      g.position.copy(wrist(0)).lerp(new T.Vector3(-.092,.083,.256),plant)
      g.position.y+=.023+.167*sin(pi*plant)
      g.position.z+=.042;g.scale.setScalar(.593);g.visible=t<at(4)+.092
    }
    if(k==='shoe'&&a==='drop'){
      const v=id==='kongjwi'?step(4):step(2)
      const x=id==='kongjwi'?.881:-.976
      g.position.set(x,ground+.297*sin(pi*v),.514)
      g.visible=v>.013
    }
    if(a==='fit'&&k==='shoe'){
      const v=step(id==='kongjwi'?5:9)
      g.position.copy(wrist(1,0)).lerp(new T.Vector3(bodies[0].x+.16,.097,.233),v)
      g.scale.setScalar(.461)
    }
    if(k==='apple'&&a==='poison'){
      g.position.copy(wrist(0)).lerp(wrist(1,0),step(11,1.124))
      g.visible=t<at(13)+.381;g.scale.setScalar(.457)
    }
    if(a==='recover'){
      const v=step(2,.841)
      g.visible=t>at(1)+1.147
      g.position.set(.406,.174+.271*v,.232).lerp(wrist(0),step(3,1.459))
      g.scale.setScalar(.739)
    }
    if(id==='three_pigs'&&a==='chimney')g.position.x=-.661
    if(id==='sun_wind'&&k==='coat')g.visible=false
    if(id==='kkultteok'&&idx===11)g.visible=false
    if(id==='witch_candy'){
      if(idx===0){
        // Start fully inside the cover, sail on the first sentence, land
        // at the right wrist before Dahyeon reads the invitation.
        const u=ease(t,Math.max(0,at(1)-.091),at(2)-.268)
        const wind=poster?idle:t,free=1-u
        g.position.lerp(new T.Vector3(-4.062,2.152,-.332),free)
        g.position.x+=.162*free*sin(wind*2.268)
        g.position.y+=.827*sin(pi*u)+free*.159*sin(wind*3.184)
        g.rotation.z=free*(.182+.373*sin(wind*3.036))
        g.rotation.y=free*.46*cos(wind*3.036)
        g.visible=t<at(4)-.18
      }
      if(idx===1||idx===2){g.position.x=.075;g.position.z=.392;g.scale.setScalar(.84)}
      if(idx===4){
        g.position.set(bodies[0].x,.534,.35)
        g.scale.setScalar(.681*(step(1,.433,-.19)-step(5,.427)))
      }
      if(idx===6||idx===8)g.visible=false
    }
    if(id==='beauty_beast'&&idx===2&&plate==='bb_bg_dining_v2')g.visible=false
    if(id==='frog_prince'&&has(k,'spring door'))g.visible=false
    if(id==='kkultteok'&&has(k,'kite chimney door belt cloud tank rainbow button'))g.visible=false
    if(id==='unicorn'&&idx===11)g.visible=false
    if(poster&&k==='net')g.visible=false
    extras({idx,actors,step,fit,during,t,at,sc,props,bodies,poster,plate,light:world.root.userData.light,turn,collapse})
    return bodies
  }
  return {render,actors,props,stage:world.root}
}
