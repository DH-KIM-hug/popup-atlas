// The original plays supply locomotion, joint constraints and prop pins.
// Rehearse each accent in three phases. Angles are radians and the vertical
// compression is in local doll units, applied before either IK solve.
import {sin,cos,pi,mix,ease} from '../paper.js?v=tales29'
import {clamp,arm} from '../stage.js?v=tales29'

const list=names=>new Set(names.split(' '))
const physical=list('climb dangle drop heavy jump land pull kick rise run shake sit slide spring stamp stumble swim tap strike turn')
const sustained=list('curl bend lean sleep hide watch listen hush carry brace promise ride sit sing laugh warm')
const flash=list('answer bite catch flash kick knock land shock snap stamp stop strike tap wake')
const soft=list('hush sleep watch listen')
const free=list('answer call deny lift open show wave warn warm')
const humanHands=list('boy girl kid royal dress elf scholar apron prince hanbok cobbler granny child lady elder fairy witch noble braid king cap santa')
// pitch, lean, lateral tilt, compress, emotional expression, weight.
// Negative pitch raises the chin. The delayed return is computed below.
const cues={
 answer:[.15,.033,.036,0,'joy',.33],bend:[.169,.128,0,.037],bite:[.13,.088,-.038,.015],
 brace:[.053,.085,0,.05],call:[-.132,.079,.067,0,'surprise',.39],carry:[.109,-.06,.038,.027],
 catch:[.126,.052,.04,.043,'surprise',.29],cheer:[-.14,-.035,.116,.01,'joy',.79],
 climb:[-.122,.089,.082,.025],close:[.027,.073,.045,.014],count:[.063,.035,.011],
 creep:[-.08,.084,.02,.049],curl:[.128,.079,.117,.045],dance:[-.059,.035,.108,.021,'joy',.53],
 dangle:[.162,.063,.071],deny:[-.055,-.027,.051],dip:[.184,.084,0,.031],draw:[.136,.055,.031],
 drink:[-.159,-.05,.042],drop:[.139,.063,-.077,.055,'surprise',.44],enter:[-.036,.048,.033],
 flash:[-.112,-.048,.052,0,'surprise',.48],heavy:[.13,.068,.044,.053],hide:[.093,.086,.086,.045],
 hug:[.09,.067,.123,0,'joy',.338],hush:[.021,-.018,.024],inflate:[-.119,-.083,.013,.027],
 jump:[-.105,-.048,.05,.041,'joy',.46],kick:[-.099,.05,.054,.017],
 knock:[.027,.092,.076,.019],land:[.153,.076,.018,.066],laugh:[-.123,-.032,.112,.03,'joy',.83],
 lean:[-.041,.112,.047,.018],lift:[-.171,-.059,.024],listen:[-.025,.075,.17],
 lower:[.21,.047,.049,.021],offer:[.04,.071,.018],open:[-.066,-.051,.064,0,'joy',.39],
 pass:[.048,.046,.035],place:[.153,.087,.039,.028],promise:[.088,.03,.075],
 puff:[-.037,.083,.021],pull:[-.088,-.107,.058,.033],reach:[-.033,.084,.044,.013],
 ready:[.084,.063,0,.041],release:[.093,.023,.048,.027],return:[-.071,.02,-.063],
 ride:[-.091,.049,.038],rise:[-.144,-.062,.023],rock:[.039,.045,.12],
 rub:[.071,.042,.115],run:[-.031,.055,.055],scan:[-.044,.035,.066],
 search:[.097,.089,.061,.015],shake:[.068,.044,.076],shock:[-.163,-.105,-.067,.023,'surprise',.71],
 show:[-.043,.036,.063],sing:[-.092,.032,.084,0,'joy',.38],sink:[.031,-.043,.054,.054],
 sit:[.075,.059,.049,.031],sleep:[.071,-.018,.061],slide:[-.121,-.058,.104,.033],
 smile:[-.056,-.01,.075,0,'joy',.655],snap:[.093,.076,.035,.012],sniff:[.106,.082,.075],
 spring:[-.122,.027,-.071,.035],stamp:[.097,.048,.029,.048],stop:[-.096,-.071,.038,.029],
 stretch:[-.153,-.064,.015],strike:[.113,.063,.057,.04],stumble:[-.075,-.053,.095,.044],
 swim:[-.04,.079,.085],tap:[.084,.052,.032,.022],tip:[.105,.089,.049],
 turn:[-.022,.036,.055],wake:[-.116,-.026,.007,0,'surprise',.35],warm:[-.078,.06,.091],
 warn:[.054,.04,.049],watch:[-.059,.032,.072],wave:[-.043,.02,.079,0,'joy',.4],work:[.115,.072,.039,.017]
}

function act(s,o,q,j){
  const {verb,start,span}=q
  const v=cues[verb]
  if(!v)throw Error('Missing blocking '+verb)
  const [pitch,lean,tilt,lower=0,expression,intensity]=v
  const dt=s.t-start-j*.093
  if(dt<-.17||dt>=span)return
  const duration=sustained.has(verb)?span:Math.min(span,flash.has(verb)?1.42:2.26)
  if(dt>duration)return
  const hit=Math.min(duration*.41,flash.has(verb)?.23:.51)
  const rebound=physical.has(verb)
  const weight=ease(dt,0,hit)*(1-ease(dt,duration*(sustained.has(verb)?.67:.49),duration))
  const prep=ease(dt,-.17,.018)*(1-ease(dt,.018,hit))
  const spring=rebound?.211*sin(Math.max(0,dt-hit)*8.1)*Math.exp(-4.1*Math.max(0,dt-hit)):0
  const amplitude=(weight*(1+spring)-prep*(rebound?.358:.14))
  const sign=(o.x>.02?-1:1)*(j%2?-1:1)
  const asleep=o.sleep>.4||o.absent||o.portrait
  if(asleep&&verb!=='wake')return
  const planted=o.walk?.total>0&&o.walk.d>0&&o.walk.d<o.walk.total
  const pinned=o.hands||o.worldHands||o.reach>.01||o.ride||o.seat||o.climb||o.hold
  const torque=(planted?.46:pinned?.28:.85)*amplitude
  const head=(pinned?.6:1)*amplitude
  o.nod+=pitch*head
  o.lean+=lean*torque
  o.tilt+=tilt*sign*torque
  if(!pinned&&!planted&&!o.fly&&!o.roll&&o.down<.08)o.down+=lower*weight
  if(expression&&!o.angry&&!o.cry&&!o.sad)o[expression]=Math.max(o[expression],weight*intensity)
  const phase=clamp(dt/duration)
  const wave=sin(phase*2*pi)*weight
  switch(verb){
    case 'scan': case 'search':
      o.focus+=sign*.24*wave
      o.look=mix(o.look,-sign*cos(phase*2*pi),weight*.92)
      break
    case 'deny':o.focus+=.196*sin(phase*4*pi)*weight;break
    case 'count':case 'tap':case 'knock':case 'work':o.nod+=.067*sin(6*pi*phase)*weight;break
    case 'sing':case 'dance':case 'rock':case 'ride':case 'swim':o.tilt+=sign*.083*wave;break
    case 'stumble':case 'shake':case 'heavy':o.tilt+=.063*sin(18*dt)*weight;break
    case 'laugh':case 'sniff':case 'bite':o.nod+=.064*sin(15*dt)*weight;break
    case 'listen':case 'stop':o.focus+=sign*.094*weight;break
    case 'sleep':case 'hug':case 'warm':o.shut=Math.max(o.shut,.92*weight);break
    case 'flash':case 'shock':o.shut=Math.max(o.shut,prep*.94);break
    case 'draw':case 'pass':case 'turn':case 'return':o.look=mix(o.look,sign,Math.abs(wave)*.71);break
  }
  // A free arm may emphasise a line. A hand already holding something
  // (including a two-actor constraint) never relinquishes its target here.
  if(!pinned&&!planted&&free.has(verb)&&o.obj.human&&humanHands.has(s.b.cast[o.ch].kind)&&
     !o.behindCounter&&!o.roll&&!o.hidden&&!o.fly&&Math.abs(o.lean)<.23&&weight>.002){
    const side=o.x>0?-1:1
    const high=verb==='call'||verb==='wave'
    const near=verb==='warm'||verb==='answer'
    arm(o,side,near?.138:high?.43:.31,high?1.278+.036*wave:near?.98:.892+.034*wave,
        near?.256:.354,.72*weight,verb==='warn'?'point':'open')
  }
}

export function rehearse(tl,rows,tracks){
  if(tracks.length+1!==rows.length)throw Error('Shot count changed')
  return rows.map(([chapter,first,role,view,join,commands],i)=>{
    const sc=tl.scenes[chapter-1],prev=tracks[i-1],next=tracks[i]
    if(prev&&(prev.to.idx!==sc.index||(prev.to.n||1)!==first))throw Error('Scene mismatch '+chapter+'.'+first)
    const entry=prev?.t??0,exit=next?.t??tl.duration
    const begin=prev?.end??0,end=next?.start??tl.duration
    const beats=commands.map(([line,lag,roles,verb],n)=>{
      const l=sc.lines[line-1],other=commands[n+1]
      const start=l.t0+lag
      const finish=other?sc.lines[other[0]-1].t0+other[1]:exit
      if(!Object.hasOwn(cues,verb)||finish<start)throw Error([chapter,line,verb])
      return {start,span:Math.max(.3,Math.min(finish-start,soft.has(verb)?4.85:3.95)),roles,verb,line}
    })
    return {i,chapter,first,role,view,join,beats,begin,end,entry,exit}
  })
}

export function perform(s,shot){
  if(s.poster)return
  const {cast,t,sc}=s
  const active=Object.values(cast).filter(o=>!o.absent&&!o.sleep&&!o.portrait)
  const line=sc.lines.find(l=>t>=l.t0&&t<=l.t1)
  const speaker=active.find(o=>o.speaking)
  const listener=active.find(o=>shot.role.includes(o.ch)&&o!==speaker)
  // Move the listener's eyes before the head. Avoid aim changes on a
  // geometric contact, a running beat, a sleeper, or a posed reflection.
  if(speaker&&listener&&line&&Math.abs(speaker.x-listener.x)>.4){
    const dx=speaker.x-listener.x
    const f=ease(t,line.t0,line.t0+.39)*(1-ease(t,line.t1-.29,line.t1))
    if(!(listener.walk.total||listener.worldHands||listener.reach||listener.ride||listener.roll)){
      const glance=Math.sign(dx)*f
      listener.look=mix(listener.look,Math.sign(dx),f*.51)
      listener.focus+=.088*glance
      listener.nod+=.042*f*sin(2.31*(t-line.t0))
    }
  }
  const before=ease(t,shot.begin,shot.begin+.78)*(1-ease(t,shot.begin+.84,shot.begin+1.79))
  const left=shot.end-t
  const finish=ease(left,0,.33)*(1-ease(left,.45,1.29))
  for(const o of active){
    if(!shot.role.includes(o.ch)||o.hands||o.worldHands||o.roll||o.walk.total||o.ride||o.shut>.4)continue
    const sign=o.x<0?1:-1
    o.nod+=before*(shot.view==='low'||shot.view==='table'?.054:-.052)
    o.tilt+=sign*finish*(shot.join==='end'?.073:.043)
    if(shot.join==='end')o.nod+=.061*ease(t,shot.end-3.55,shot.end-2.28)
  }
  for(const q of shot.beats){
    if(t<q.start-.18||t>=q.start+q.span+.3)continue
    for(const [j,ch] of [...q.roles].entries())if(cast[ch])act(s,cast[ch],q,j)
  }
}
