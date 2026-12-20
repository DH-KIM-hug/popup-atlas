// The added cast of the paper stage: insects, eddies, drifting seeds,
// flecks of light reflected by the slipper. Coordinates are measured on
// the playing plane. Nothing here lives in screen or CSS coordinates.
import {V,group,patch,trim,disk,soft,pi,sin,cos,tau,ease,mix,ivory,ink,gold,rose,sky} from '../paper.js?v=tales29'
import {arc,pulse,clamp,head,mouth} from '../stage.js?v=tales29'
import {cuts} from './cuts.js?v=stage1'

const red='#c94636',milk='#ffeecc',ochre='#e9a12f',jade='#6aaf9a',copper='#bf662f',slate='#324561'
const snow=['#fff6df','#d1e6ec'],petals=['#ffc0b1','#fff0cd','#e77775'],fall=[copper,ochre,'#a63c27']
const frac=x=>x-Math.floor(x)
const note=[milk,'#efaa48',rose]
const fade=u=>ease(u,0,.133)*(1-ease(u,.791,1))
const moment=(s,line,delay,duration)=>clamp((s.t-s.at(line)-delay)/duration)
const prop=(s,name)=>s.H.scene.children.find(c=>c.visible&&c.name===name)
function pin(p,v,k,roll=0,pitch=0,yaw=0){
  p.visible=k>.003
  p.position.copy(v)
  p.rotation.set(pitch,yaw,roll)
  p.scale.setScalar(Math.max(.002,k))
}
// An individual flyer follows a cubic route, settling on its middle
// landmark before it takes off. The wings close separately on landing.
function visitor(s,kind,key,color,u,points,rest=.29,size=1){
  if(!(u>0&&u<1))return
  const g=cuts(s,key,kind,1,[color])
  const m=g.userData.parts[0]
  const perch=ease(u,.41,.485)*(1-ease(u,.55+rest,.648+rest))
  const q=u<.49?.5*ease(u,0,.49):.5+.5*ease(u,.49+rest,1)
  const a=q<=.5?0:1,t=2*q-a
  const p=points[a].clone().lerp(points[a+1],t)
  p.y+=arc(t)*(.537+.107*sin(14*s.t))+.033*sin(3.75*s.t)
  const tilt=(points[a+1].x>points[a].x?-1:1)*(.433+.26*cos(5*s.t))
  pin(g,p,size*fade(u),tilt*(1-perch),-.31)
  const beat=.72+.611*sin(s.t*(kind==='wing'?24:13))
  m.children.slice(0,2).forEach((w,i)=>w.rotation.y=(i?1:-1)*mix(beat,1.014+.198*sin(4*s.t),perch))
}
// Paper pieces enter at several depths. The shape turns edge-on as
// it rolls in the air, then settles before it is lifted out of view.
function drift(s,key,kind,colors,strength,count,dir,speed=1){
  if(strength<=.001)return
  const g=cuts(s,key,kind,count,colors)
  for(const [i,m] of g.userData.parts.entries()){
    const r=frac(i*.618+.34)
    const u=frac(s.now*(.12+.046*r)*speed+i*.739)
    const z=-1.97+2.18*frac(i*.31+.91)
    const x=frac(r*3.81+.06)+dir*(u-.5)+.058*cos(6*u+i)
    const y=.06+.76*u+.066*sin(8*u+i)
    const pos=s.sight(x,y,z)
    const k=(.36+.57*r)*strength*fade(u)
    pin(m,pos,k,7*u-2*i,.63*cos(i+u*5),sin(i+u*9)*1.19)
  }
}
// A spray triggered by a single contact. Origin may be the actual prop
// after the player's hands have placed or raised it.
function scatter(s,key,kind,colors,origin,t,width,height,count=7,scale=1){
  if(!(t>0&&t<1))return
  const g=cuts(s,key,kind,count,colors)
  for(const [j,m] of g.userData.parts.entries()){
    const a=j*2.399,b=.69+.304*sin(3.38*j)
    const u=clamp(t*1.26-.235*frac(.364*j)),f=arc(u)
    const v=origin.clone().add(V(width*cos(a)*u*b,height*b*f,.376*sin(a)*u))
    pin(m,v,scale*(.61+.368*b)*fade(u),a+u*5.7*sin(a),.24*cos(a),sin(6*u+j))
  }
}
function glint(s,key,p,t,size=.71,c=milk){
  if(!(t>0&&t<1))return
  const g=cuts(s,key,'sparkle',2,[c])
  pin(g,p,arc(t)*size,.69*t)
  for(const [i,m] of g.userData.parts.entries()){
    m.position.set(.102*i,.126*i,.026*i)
    m.scale.setScalar(i?.42:1)
    m.rotation.z=.75*i
  }
}
function liftSong(s,key,o,t,c=note,n=4,direction=1){
  if(!(t>0&&t<1)||!o||o.absent)return
  const g=cuts(s,key,'note',n,c)
  s.after(()=>{
    const start=mouth(o)
    const high=1.28*(o.scale??1)
    for(const [i,m] of g.userData.parts.entries()){
      const u=clamp(1.81*t-.775*i/n),x=(.17+u*(.849+i*.103))*direction
      const p=start.clone().add(V(x,.064+high*u+.147*sin(7*u+i),.065-.192*u))
      pin(m,p,fade(u)*(.61+u*.221),.26*sin(u*7+i),0,-.26)
    }
  })
}

// The leaders change depth before the tail catches up. The tail and
// pectoral fin are different flaps on each fish.
function shoal(s,u,dir,salt=0){
  if(u<=0||u>=1)return
  const g=cuts(s,'glassy minnows','fish',7,[jade,'#f4bc62','#a5d5c2'])
  const flow=ease(u,0,1)
  for(const [i,m] of g.userData.parts.entries()){
    const ahead=flow*1.76-.138-i*.062
    const y=.263+.057*sin(7*ahead+salt)+.051*(i%3-1)-.018*i
    const z=-1.414+.421*sin(5*ahead+i*.213)
    const start=s.sight(dir===1?ahead:1-ahead,y,z)
    pin(m,start,fade(u)*(.77+.16*cos(i*4)),.142*cos(8*ahead+i*.15),0,dir<0?pi:0)
    m.children[0].rotation.y=sin(s.t*11.38-i)*.846
    m.children[2].rotation.x=sin(s.t*6.817+i)*.631
  }
}
function rushes(s,side,k,blue=false){
  if(k<=0)return
  const g=s.use(blue?'fan coral':'bent reed '+side,g=>{
    const blades=[]
    for(let i=0;i<7;i++){
      const blade=group(g,(i-3)*.16,0,.033*(i%3))
      const height=.573+.649*(.5+.5*cos(17*i))
      const c=(blue?['#357f83','#5da89d','#70ab81']:['#70833e','#67974a','#8baa52'])[i%3]
      const shape=soft([[-.064,-.047],[-.102,height*.35],[.076,height*.76],[.043,height*1.12],[.188,height*.873],[.017,height*.42],[.097,0]])
      patch(blade,0,0,0,shape,c,(o,a,r,l)=>l('#e9da82',.012,[0,0],[-.03,height*.34],[.081,height*.794]))
      if(i%3===1){
        trim(blade,0,height*.515,.018,.026,height*1.11,c)
        if(blue)patch(blade,0,height+.09,.043,soft([[0,-.1],[-.197,.152],[-.155,.199],[-.037,.117],[.022,.319],[.09,.342],[.082,.126],[.204,.221],[.262,.182],[.055,-.11]],1),'#e7826c')
        else disk(blade,0,height+.1,.036,.065,.202,'#8d542d',o=>o('#c38b45',-.024,.054,.013,.082))
      }
      blades.push(blade)
    }
    return blades
  })
  const z=1.052,v=s.sight(.5+side*.429,.81,z)
  v.y=.067
  pin(g,v,k,0,0,-side*.28)
  const cast=Object.values(s.cast).filter(o=>!o.absent)
  for(const [i,m] of g.userData.parts.entries()){
    let lean=0
    for(const o of cast){
      const d=o.x-v.x-m.position.x
      lean+=.25*Math.sign(d)*ease(1.03-Math.abs(d),0,1.03)*ease(1.44-Math.abs(o.z-v.z),0,1.44)
    }
    m.rotation.z=.102*(3-i)+.082*sin(s.now*1.924+i*.617)+lean
  }
}
// Sequential buds on a climbing paper vine. The hinge at the foot
// supports the new flower, even on a jump to the last syllable.
function briar(s,side,open){
  if(open<=.002)return
  const g=s.use('trellis '+side,g=>{
    const branches=[]
    for(let i=0;i<6;i++){
      const q=group(g,.177*sin(i*1.36),i*.385,.031*i)
      const dx=.177*(sin((i+1)*1.36)-sin(i*1.36))
      patch(q,0,0,0,[[-.052,-.053],[.042,-.036],[dx+.033,.421],[dx-.044,.421]],'#41634b')
      const d=i%2?1:-1
      patch(q,0,.072,.024,soft([[0,0],[.113*d,.193],[.362*d,.163],[.183*d,-.02]]),'#499264',
        (o,a,r,l)=>l('#afb765',.012,[0,0],[.268*d,.122]))
      const flower=group(q,-.083*d,.238,.068)
      for(let j=0;j<3;j++)patch(flower,0,0,j*.027,Array.from({length:40},(_,k)=>{
        const a=k*pi/20,r=(.206-.049*j)*(.83+.171*cos(5*a+j))
        return [r*cos(a),r*sin(a)]
      }),[red,'#f47866',milk][j])
      branches.push([q,flower])
    }
    return branches
  })
  const start=s.sight(.5+.434*side,.78,1.138)
  start.y=.065
  pin(g,start,1)
  for(const [i,[b,m]] of g.userData.parts.entries()){
    const u=clamp(open*7.13-i)
    b.visible=u>.001
    b.scale.setScalar(Math.max(.002,ease(u,0,.92)))
    m.rotation.y=side*(.165+1.4*(1-u)+.091*cos(s.now*2.271+i))
    m.rotation.z=3*u+.067*sin(s.t*2+i)
    m.scale.setScalar(.003+ease(u,.56,1)*(.893+.167*sin(i)))
  }
}
function onProp(s,name,f){
  s.after(()=>{
    const g=prop(s,name)
    if(g&&g.scale.x>.08)f(g.getWorldPosition(V()),g)
  })
}
function meadow(s,key,x,y,end){
  const at=s.sight
  return [at(x,.26,-1.029),at(y,.58,.18),at(end,.158,-.672)]
}
function runner(s,key,o,weight,kind='seed',c=fall){
  if(!o||o.absent||weight<.06||!o.walk?.total||o.walk.d>=o.walk.total)return
  const g=cuts(s,key,kind,5,c)
  const a=o.walk.dir
  for(const [j,p] of g.userData.parts.entries()){
    const phase=frac(o.walk.d*1.215-j*.217),swing=(j%2?1:-1)*o.size
    const trail=phase*(.798+.23*cos(j))
    const v=V(o.x-trail*sin(a)+swing*.113,o.y+.021+arc(phase)*(.127+j*.027),o.z-trail*cos(a)+swing*.097)
    pin(p,v,fade(phase)*weight*(.43+.062*j),phase*6+j)
  }
}
function inland(s,shot,gate,time){
  const {page:p,cast:a,at,t,over,beat}=s
  const n=shot.first,part=shot.i+1
  const hit=(line,delay=0,duration=2.15)=>moment(s,line,delay,duration)
  switch(s.H.performanceScore.id){
  case 'red_hood':
    if(p===3)visitor(s,'swallow','oak resident',slate,hit(2,.14,4.37),meadow(s,'oak',.91,.62,.087),.061,1.228)
    if(p===5){
      const u=hit(3,.317,6.724)
      visitor(s,'wing','blue meadow visitor','#66b8bf',u,meadow(s,'poppy',.018,.32,1.074),.164)
      if(a.a&&u>0&&u<1){
        a.a.focus+=.107*sin(2*pi*u)
        a.a.nod-=.134*ease(u,.56,.83)*fade(u)
      }
    }
    if(p===6&&n===1)runner(s,'shortcut',a.e,gate,'pip',['#d3a467','#b1733f'])
    if(p===11&&n===2)onProp(s,'willow basket',v=>glint(s,'basket clasp',v.add(V(.351,.57,.213)),hit(1,.41,.81)))
    break
  case 'goldilocks':
    if(p===3)visitor(s,'wing','follow the path',ochre,hit(1,.24,6.56),meadow(s,'log',.033,.543,.93),.175)
    // The first and the second chair hold. A pegged joint pops loose
    // from the *small* chair only as Goldilocks loses her balance.
    if(p===6&&shot.beats.length){
      const u=clamp((t-shot.beats.at(-1).start-.16)/1.08)
      if(a.c)scatter(s,'two wooden pegs','seed',[copper,ochre],V(a.c.x,.37,a.c.z+.207),u,.84,.49,3,.797)
    }
    if(p===10&&n===2)runner(s,'scuffed path',a.c,gate,'maple',[ochre,copper])
    break
  case 'wolf_goats':
    if(p===3&&n===1&&a.c){
      const u=hit(2,.332,1.324)
      s.after(()=>scatter(s,'crumbs of chalk','pip',[milk,'#ffedcd'],mouth(a.c),u,.684,.294,5,.625))
    }
    if(p===7&&n===2)drift(s,'leaves by the sleeper','maple',fall,gate*.65,6,-.32,.717)
    if(p===10)visitor(s,'wing','after the well',rose,hit(2,0,5.5),meadow(s,'well',.03,.184,.904),.21)
    break
  case 'witch_candy':
    if(p===1&&n===1){
      const cards=cuts(s,'bat companions','swallow',3,[slate,'#352741'])
      for(const [i,c] of cards.userData.parts.entries()){
        const u=clamp(time*1.68-i*.086)
        pin(c,s.sight(1.09-1.27*u,.18+.071*sin(i+9*u),-1.123),fade(u)*.778,-.268)
        c.children[0].rotation.y=.94*sin(16*t-i)
        c.children[1].rotation.y=-c.children[0].rotation.y
      }
    }
    // The colour drawn from the pot anticipates the next ingredient.
    if(p===3||p===6||p===8){
      const c=p===3?['#ffd163',ivory]:p===6?[gold,'#e48339']:['#cd9eea','#fbd2e2']
      scatter(s,'candy fragrance '+p,p===8?'bloom':'sparkle',c,V(0,1.266,.984),hit(p===8?1:2,.587,1.87),.723,1.01,5,.613)
    }
    if(p===10)scatter(s,'last wrapper','scrap',[rose,ochre,jade],V(0,1.284,.775),hit(3,1.26,2.194),3.54,1.74,9,.87)
    break
  case 'byeoljubu':
    if(part===2||part===8||part===9||part===14){
      shoal(s,hit(part===8?4:2,.2,8.45),part===8||part===14?-1:1,part)
      rushes(s,part===9?-1:1,gate*.892,true)
    }
    if(part===3||part===12)visitor(s,'swallow','distant sea bird',milk,hit(2,0,5.6),meadow(s,'tide',.026,.284,1.02),.013,.921)
    if(part===5)runner(s,'boar at the fork',a.a,gate,'maple',fall)
    break
  case 'little_mermaid':
    if(p===1||p===5||p===6){
      shoal(s,hit(p===1?2:1,.24,p===6?4.4:8.23),p===5?1:-1,2)
      if(p!==5)rushes(s,-1,gate*(p===6?1.35:.938),true)
    }
    if(p===4){
      const shell=cuts(s,'tide line','shell',4,[milk,rose])
      for(const [i,m] of shell.userData.parts.entries()){
        pin(m,V(-3.08+i*.275,.115+.025*cos(i),1.335-.128*sin(i)),gate*(i===2?.78:.481),2*i,-1.104)
      }
    }
    if(p===10)drift(s,'flower at the rail','bloom',petals,gate*beat(8,.09,1)*.78,10,-.83,1.391)
    if(p===11)visitor(s,'swallow','white on the horizon',milk,clamp(time*1.4),[s.sight(-.12,.222,-2),s.sight(.429,.288,-1.76),s.sight(1.1,.061,-2)],.041,1.215)
    break
  case 'rabbit':
    if(part===6||part===14||part===15)runner(s,'dust from the hare',a.a,gate,'pip',['#c28a46','#e1b25f'])
    if(part===7)visitor(s,'wing','nap companion','#6bbdca',hit(1,2.12,5.15),meadow(s,'branch',.882,.367,.119),.218)
    if(part===11)rushes(s,1,gate*.831)
    if(part===16)drift(s,'finish ribbons','scrap',[red,gold,jade],gate*beat(1,.14,.96),12,.43,1.44)
    break
  case 'frog':
    if([1,2,5,6,7,9].includes(part)){
      rushes(s,-1,gate*.944)
      if(part===2||part===7)rushes(s,1,gate*.789)
    }
    if(p===1||p===8)visitor(s,'wing','pond skimmer',sky,hit(1,.122,5.81),meadow(s,'lily',.01,.708,1.02),.023,.816)
    if(p===6&&a.d)scatter(s,'droplets from the bank','drop',[sky,'#e2ffef'],V(a.d.x,.29,a.d.z),hit(1,.46,1.54),1.731,1.03,8,.595)
    break
  }
}

export function business(id,s,shot){
  if(s.poster)return
  const t=s.t
  const gate=ease(t,shot.begin,shot.begin+.55)*(1-ease(t,shot.end-.64,shot.end))
  if(gate<=0)return
  const time=clamp((t-shot.begin)/Math.max(.001,shot.end-shot.begin))
  inland(s,shot,gate,time)
  country(s,shot,gate,time)
  court(s,shot,gate,time)
}
function country(s,shot,gate,time){
  const {page:p,cast:a,t,beat,over,at,sight}=s
  const n=shot.first,j=shot.i+1
  const hit=(line,delay=0,duration=2.15)=>moment(s,line,delay,duration)
  switch(s.H.performanceScore.id){
  case 'bremen':
    if(p===1)drift(s,'chaff from the mill','seed',[ochre,milk],gate*.68,9,.67,1.21)
    if(p===6)visitor(s,'swallow','last bird to roost',slate,hit(1,.262,6.39),
      [sight(-.09,.151,-2.68),sight(.381,.311,-1.975),sight(.849,.213,-2.81)],.077,.91)
    if(p===10&&n===1&&a.g){
      // Under the rafters a loose tail feather follows the rooster.
      const u=hit(9,.28,3.497)
      const g=cuts(s,'loose feather','plume',1,['#bf7146'])
      pin(g,V(a.g.x+.534*sin(7*u),mix(a.g.y+.48,.21,u),a.g.z+.391),fade(u)*.98,2.25*sin(6*u))
    }
    break
  case 'lion_mouse':
    if(p===1||p===2){
      const lean=gate*(.75+.091*sin(1.68*t))
      rushes(s,1,lean)
    }
    if(p===5&&a.a)runner(s,'dry grass',a.a,gate,'seed',[milk,copper])
    if(p===6&&a.b){
      const u=hit(2,.674,1.31)
      s.after(()=>scatter(s,'nibbled hemp','seed',[milk,'#b58337'],mouth(a.b),u,.699,.37,6,.53))
    }
    if(p===7)visitor(s,'wing','visitor on a mane',ochre,hit(3,.03,5.1),meadow(s,'grass',.845,.489,.05),.11)
    break
  case 'ant_grasshopper':
    if(p===2)visitor(s,'wing','sunny bank',milk,hit(1,.167,7.19),meadow(s,'grass',.903,.282,.68),.072,.776)
    if(p===4||p===5)drift(s,'windfall','maple',fall,gate*(p===4?.59:.81),7,.56,p===4?.773:1.014)
    if(p===6)drift(s,'first flakes','frost',snow,gate*.817,13,.477,1.28)
    if(p===10)liftSong(s,'tune in spring',a.d,hit(2,.52,2.91),note,3,-1)
    break
  case 'fox_crane':
    if(p===1)visitor(s,'wing','invitation companion',rose,hit(2,.71,5.781),meadow(s,'field',.81,.523,-.12),.203,.817)
    if(p===3&&a.a){
      // A drop never makes it up the long beak.
      const u=hit(3,.552,1.033)
      s.after(()=>{
        const v=mouth(a.a)
        v.y-=.314*u*u
        pin(cuts(s,'one drop','drop',1,['#e8b554']),v,.45*fade(u))
      })
    }
    if(p===4&&n===1)rushes(s,-1,gate*.792)
    if(p===7||p===8)drift(s,'cloth beside the brook','bloom',petals,gate*.62,6,.31,.827)
    break
  case 'sun_wind':
    if(p>=2&&p<=6){
      // The leaf crosses the whole path in a gust. Later its stalk tips
      // down in the warmth and it falls next to the traveller.
      const gust=p===3?beat(3,.01,.914)+beat(6,.014,.94):p===4?beat(2,.092,.993):0
      const calm=p>=5
      const strength=calm?.164:p===2?.324:.58+.56*gust
      const g=cuts(s,'three stages of wind','maple',8,fall)
      for(const [i,m] of g.userData.parts.entries()){
        const u=frac((t-shot.begin)*(.132+i*.017)+.612*i+gust*.027)
        const x=calm?.728-.246*u+.08*sin(7*u+i):1.37*u-.19
        const y=calm?.12+.688*u:.319+.44*frac(i*.353)+.09*sin(9*u+i)
        pin(m,sight(x,y,-.867+.122*i),gate*fade(u)*strength,3*i+u*(calm?3:12),sin(t+i)*.5)
      }
    }
    if(p===7)rushes(s,1,gate*.91)
    break
  case 'sunmoon':
    if(p===3||p===4)drift(s,'leaves over the pass','maple',fall,gate*.823,9,-.619,1.17)
    if(p===8&&n===9)runner(s,'ground at the trunk',a.e,gate,'seed',[copper,ochre])
    if(p===9){
      const u=hit(2,.216,4.79)
      const g=cuts(s,'stars on the rope','sparkle',7,[milk,gold])
      g.userData.parts.forEach((m,i)=>{
        const f=clamp(u*1.4-.064*i)
        pin(m,sight(.5+.029*cos(i*3.73),.783-.094*i,.23),gate*.66*arc(f),t*.73+i)
      })
    }
    break
  case 'patjuk':
    if(p===2)visitor(s,'swallow','fleeing the field',slate,hit(2,.01,3.77),meadow(s,'field',.911,.312,-.06),.031)
    if(p===6||p===9)drift(s,'snow in the yard','frost',snow,.73*gate,12,-.269,.82)
    if(p===7&&n>1&&a.i){
      const u=hit(6,3.865,.826)
      s.after(()=>scatter(s,'chestnut shell','seed',[copper,'#8c4735'],head(a.i,.02,.266,.332),u,.858,.412,5,.688))
    }
    break
  case 'magpie':
    if(p===1||p===2)drift(s,'maple canopy','maple',fall,.844*gate,7,.37,.74)
    if(p===3)scatter(s,'bark from the branch','seed',[copper,milk],sight(.679,.353,-.77),hit(1,.428,1.67),1.24,.537,6,.726)
    if(p===8){
      const u=hit(6,.03,3.87)
      const g=cuts(s,'temple feather','plume',1,[slate])
      pin(g,sight(.536+.121*cos(u*8),.38+.376*u,.313),fade(u),2.19*sin(5*u))
    }
    if(p===11)drift(s,'spring beneath the tree','bloom',petals,.711*gate,8,-.55,.859)
    break
  case 'heungbu':
    if(p===4)drift(s,'autumn farewell','maple',fall,.77*gate,8,.41,1.093)
    if(p===5)drift(s,'return in blossom','bloom',petals,.73*gate,7,-.37,.883)
    if(p===6){
      const q=shot.beats.find(b=>b.verb==='catch')
      if(q)scatter(s,'husk from the gourd','seed',[milk,'#a36a28'],sight(.482,.591,.276),
        clamp((t-q.start+.086)/1.598),1.192,1.204,9,.815)
    }
    if(p===10&&n===3)visitor(s,'swallow','return to the old eaves',slate,hit(3,.013,7.48),
      [sight(-.08,.23,-1.3),sight(.411,.174,-.94),sight(.794,.304,-1.764)],.029,1.166)
    break
  case 'kongjwi':
    if(p===2)runner(s,'furrow behind the ox',a.c,gate,'pip',[copper,'#854937'])
    if(p===4&&n===1){
      const q=sight(.552,.674,-.316),u=hit(1,.01,1.826)
      q.y+=.684*(1-u*u)
      pin(cuts(s,'drop at the hole','drop',1,[sky]),q,.81*fade(u))
    }
    if(p===5&&a.e)scatter(s,'millet by the beak','seed',[gold,milk],V(a.e.x,.083,a.e.z+.083),hit(2,.452,1.453),1.29,.396,9,.844)
    if(p===7||p===9&&n===1)rushes(s,p===7?-1:1,gate*.799)
    if(p===10)drift(s,'silk petals','bloom',petals,gate*.717,9,.394,.651)
    break
  case 'magic_jar':
    if([2,3,4,7].includes(p))onProp(s,'onggi',(v,g)=>{
      const lip=v.clone().add(V(.283,.961,.122).multiplyScalar(g.scale.x))
      glint(s,'lip of onggi',lip,hit(p===4?3:1,1.004,.95),.807)
      if(p===4)scatter(s,'loose cash','penny',[gold,'#ea9d2b'],v.add(V(0,.858,0)),clamp((t-s.span(3,.632))/1.758),1.051,1.035,4,.691)
    })
    if(p===10)drift(s,'wind crossing the village','maple',fall,.631*gate,6,.48,.718)
    break
  case 'kkultteok':
    if(j===1||j===5||j===20)runner(s,'petals on the road',a.e,gate,'bloom',petals)
    if(p===8&&n===1)glint(s,'drop on the cloud',sight(.678,.72,-.216),hit(3,.886,.872),.833,sky)
    if(p===10&&n===9)visitor(s,'wing','after the storm',ochre,hit(9,.041,6.524),meadow(s,'sprout',-.06,.614,.938),.133,1.13)
    if(p===12)glint(s,'star outside',sight(.878,.183,-1.116),clamp(time*1.89-.849),.736)
    break
  case 'unicorn':
    if(p===1||p===8||p===11)drift(s,'orchard in the wind',p===8?'maple':'bloom',p===8?fall:petals,.711*gate,8,p===8?-.416:.551,p===8?.92:.61)
    if(p===4||p===5)visitor(s,'wing','forest guide',milk,hit(2,.192,6.11),meadow(s,'hedge',.944,.284,.667),.076,.846)
    if([6,7,10].includes(p)&&a.e){
      const u=hit(2,.537,1.482)
      s.after(()=>glint(s,'unicorn crest',head(a.e,0,.638,.124),u,1.103))
    }
    break
  case 'ugly_duckling':
    if(j===4||j===5||j===11)rushes(s,1,gate)
    if(j===6){
      const g=cuts(s,'lost feathers','plume',3,['#eadab3',slate])
      for(const [i,m] of g.userData.parts.entries()){
        const u=clamp(time*1.64-.11*i)
        pin(m,sight(.29+.211*i+.076*cos(9*u+i),.11+u*.69,-.739+i*.29),gate*fade(u)*.87,.862*cos(9*u+i))
      }
    }
    if(j===7)drift(s,'late leaves','maple',fall,.707*gate,6,-.46,.78)
    if(j===8)drift(s,'ice on the bank','frost',snow,.828*gate,11,.496,1.078)
    if(j===12)visitor(s,'wing','second spring',milk,hit(1,1.072,6.951),meadow(s,'pond',.935,.703,.038),.093)
    break
  case 'red_hen':
    if(p===2||p===3||p===4)drift(s,'chaff over the field','seed',[milk,ochre],gate*(p===4?.79:.48),9,.733,p===4?1.43:.684)
    if(p===5&&a.d){
      const q=V(a.d.x,.979,a.d.z+.239)
      scatter(s,'first flour','pip',snow,q,hit(2,.162,1.419),.68,.511,8,.572)
    }
    if(p===9)glint(s,'fresh butter',sight(.512,.522,.422),hit(1,.795,.829),.675)
    break
  case 'turnip':
    if(j===2)visitor(s,'wing','under the sunflowers',milk,hit(1,.51,4.71),meadow(s,'sun',.909,.483,.07),.131,.755)
    if(p===9&&n===3){
      const u=hit(4,.033,1.577)
      scatter(s,'clods beside the taproot','pip',['#784434',copper,'#b88049'],V(-3.245,.141,.769),u,1.826,1.104,12,1.183)
      scatter(s,'loose seed husks','seed',[gold,milk],V(-3.193,.507,.658),u,1.427,1.69,5,.61)
    }
    if(j===19)drift(s,'garden after supper','maple',fall,.514*gate,7,.216,.64)
    break
  }
}
// The four ribbon markers are attached to the actual fifth, tenth,
// fifteenth and twentieth mattresses, including their flights and bounce.
function linen(s){
  const g=s.use('five at a time',g=>[4,9,14,19].map((j,i)=>{
    const tab=group(g)
    const c=[red,'#256d72','#ba4e63',ochre][i]
    patch(tab,0,0,0,[[-.098,.044],[.098,.044],[.097,-.226],[0,-.167],[-.094,-.231]],c,(o,a,r,l)=>{
      for(const d of [-1,1])for(let i=0;i<4;i++)l(milk,.008,[.078*d,.029-i*.057],[.078*d,.004-i*.057])
      o(milk,0,-.038,.031)
      o(c,0,-.038,.013)
    })
    return tab
  }))
  g.userData.parts.forEach((tab,i)=>{
    const bed=prop(s,'mattress '+(i*5+4))
    tab.visible=!!bed
    if(!bed)return
    tab.position.copy(bed.localToWorld(V(-1.266+.62*i,.06,.701)))
    tab.quaternion.copy(bed.quaternion)
    tab.scale.copy(bed.scale)
    tab.rotateX(-.178-.137*cos(4*s.now+i))
  })
}
function court(s,shot,gate,time){
  const {page:p,cast:a,t,beat,sight}=s
  const n=shot.first,j=shot.i+1
  const hit=(l,d=0,r=2.15)=>moment(s,l,d,r)
  switch(s.H.performanceScore.id){
  case 'frog_prince':
    if(p>=2&&p<=5){
      rushes(s,1,.932*gate)
      if(p===2||p===5)onProp(s,'sun ball',v=>glint(s,'shine from the water',v.add(V(-.071,.089,.123)),hit(2,.523,.84),.716))
      if(p===4)visitor(s,'wing','dragonfly in the garden',jade,hit(1,.71,4.85),meadow(s,'fountain',.031,.544,.911),.057,.73)
    }
    if(p===10){
      briar(s,-1,gate)
      visitor(s,'wing','second meeting',gold,hit(2,.147,6.457),meadow(s,'gold',.08,.745,.417),.085,.718)
    }
    break
  case 'princess_pea':
    if(p===2)drift(s,'squall at the castle','drop',[sky,'#95b9dc'],.78*gate,13,.623,2.071)
    if([5,6,7,8].includes(p))linen(s)
    if(p===8||p===9)onProp(s,'one garden pea',v=>glint(s,'a very small pea',v.add(V(.079,.07,.089)),hit(3,.427,.74),.584))
    break
  case 'beauty_beast':
    if(p===3&&n===1)drift(s,'snow at the gate','frost',snow,gate*.72,13,.461,1.413)
    if(p===4||p===6&&n===1||p===10||p===11){
      const bloom=p===10?.26+.74*s.over(5,.033,.982):p===4?ease(time,0,.197):1
      briar(s,-1,gate*bloom)
      if(p===11)briar(s,1,gate)
      if(p===4||p===10)drift(s,'red in the garden','heart',[red,'#dd6057',rose],gate*beat(p===4?3:5,.084,.998),7,-.261,1.24)
    }
    break
  case 'sleeping_beauty':
    if(p===2)drift(s,'first gifts','bloom',[rose,ochre,'#9871b0',sky],gate*.65*beat(2),7,.347,1.174)
    if(p===8&&n===5||p===9||p===10&&n===1||p===11&&n===1){
      const u=p===8?ease(time,0,.861):p===11?1-ease(time,.06,.371):1
      if(p!==11&&p!==10)for(const d of [-1,1])briar(s,d,u*gate)
      if(p===9)drift(s,'century in the hedge',n===1?'maple':'bloom',n===1?fall:petals,.714*gate,7,.498,1.31)
    }
    if(p===11&&n===7)drift(s,'wedding roses','bloom',petals,gate*.826,9,.33,.979)
    break
  case 'cinderella':
    if(p===4)visitor(s,'wing','little lantern',gold,hit(1,.14,4.92),meadow(s,'gold',.024,.291,.817),.139,.69)
    if(p===7||p===8){
      const g=cuts(s,'ballroom reflections','sparkle',7,[milk,gold])
      g.userData.parts.forEach((m,i)=>{
        const u=frac(.181*t+i*.173)
        const v=sight(.154+.102*i,.219+.065*sin(i*3.553),-1.384)
        pin(m,v,gate*.48*fade(u),.341*cos(5*u))
      })
    }
    if(p===9||p===10){
      const name=p===9?'slipper left behind':'slipper recovered'
      onProp(s,name,v=>glint(s,'slipper bow',v.add(V(-.07,.119,.166)),hit(p===9?3:1,1.211,.881),.788))
    }
    break
  case 'snow_white':
    if(p===2)runner(s,'flight into the wood',a.m,gate,'maple',[copper,'#798b47'])
    if(p===3||p===7&&n===7)visitor(s,'wing','opening the shutters',ochre,hit(n,.07,6.27),meadow(s,'window',.921,.392,.136),.168,.783)
    if(p===9&&n===5)onProp(s,'ruby apple false',v=>glint(s,'red skin',v.add(V(.079,.078,.13)),hit(5,1.27,.947),.682))
    if(p===10&&n===5||p===11)drift(s,'blossoms on the glass','bloom',petals,gate*.768,8,p===11?.57:-.184,.78)
    break
  case 'rapunzel':
    if(p===3||p===4||p===6||p===7&&n===1){
      visitor(s,'swallow','laps of the tower',slate,hit(1,1.263,6.99),
        [sight(.017,.218,-2.067),sight(.542,.188,-.761),sight(.976,.261,-1.873)],.047,.959)
    }
    if(p===5)drift(s,'loose hair ribbons','scrap',[milk,rose],.65*gate*beat(3),4,-.371,1.18)
    if(p===9&&n===7)drift(s,'tower in a gust','maple',fall,.917*gate,9,-.973,1.438)
    if(p===10&&n===1)drift(s,'flowers on the way back','bloom',petals,.718*gate,6,.32,.59)
    break
  case 'hansel':
    if(j===3||j===5||j===8)runner(s,'pine cones beside the path',a.e,gate,'seed',[ochre,copper])
    if(j===9&&a.a)scatter(s,'crumbs under sparrows','seed',[milk,ochre],V(a.a.x,.087,a.a.z),hit(2,.529,1.38),.872,.31,7,.54)
    if(j===12||j===13){
      for(let i=0;i<4;i++)onProp(s,'roof candy '+i,v=>glint(s,'sugar '+i,v.add(V(.055,.035,.087)),hit(n,.738+i*.662,.661),.694))
    }
    if(p===10)rushes(s,1,gate*.887)
    break
  case 'gingerbread':
    if(p===3||p===4)runner(s,'sugar at the door',a.e,.86*gate,'seed',[milk,ochre])
    if(p===5||p===6)drift(s,'straw above the chase','seed',[ochre,milk],gate*.648,8,.711,1.651)
    if(p===7||p===8||p===9)runner(s,'snow at the heels',a.e,gate,'pip',snow)
    if(p===11&&n===6)drift(s,'last flakes over the village','frost',snow,gate*.814,12,.281,.641)
    break
  case 'night_before':
    if(p===5||p===6||p===7){
      // Trace a pair and then its partner. The bells are fastened to
      // the harness beneath each animal's neck, never to the scenery.
      for(const [i,ch] of [...'defghijk'].entries()){
        const deer=a[ch]
        if(!deer||deer.absent||!deer.obj.head)continue
        const g=cuts(s,'sleigh bell '+i,'bell',1,[i%2?ochre:gold])
        s.after(()=>{
          const swing=sin(12*t-.28*i)
          const point=head(deer,0,-.331,.081)
          pin(g,point,(deer.scale??1)*.42*gate,.451*swing,0,.127*deer.yaw)
        })
      }
    }
    if(p===12&&n===1)glint(s,'moon spark',sight(.784,.209,-.652),hit(2,1.17,1.205),1.14)
    break
  case 'elves_shoemaker':
    if(p===1||p===2||p===6||p===7||p===12){
      const g=cuts(s,'offcuts under the workbench','scrap',5,['#99492d','#b67236','#753735'])
      g.userData.parts.forEach((m,i)=>{
        const laid=V(-1.972+.327*i,.111+.009*i,1.621+.118*cos(4*i))
        const u=p===7?clamp((t-s.at(4)-i*.879)/.712):1
        const v=V(i%2?-1.469:-.523,.977,1.054).lerp(laid,u)
        v.y+=arc(u)*.273
        pin(m,v,(p===7?ease(u,0,.13):1)*gate*(.973+.238*cos(i)),i+u*pi,-1.485*u)
      })
    }
    if(p===10&&a.d)liftSong(s,'little song',a.d,hit(3,.141,2.834),[milk,rose],3,1)
    break
  case 'nutcracker':
    if(p===3&&a.b){
      const u=hit(2,.719,1.089)
      s.after(()=>scatter(s,'first walnut','seed',['#80402b',copper],mouth(a.b),u,.634,.391,5,.662))
    }
    if(p===4&&n===1||p===8||p===11){
      const man=p===8?a.g:a.b
      if(man?.obj.knot)s.after(()=>glint(s,'blue knot',man.obj.knot.getWorldPosition(V()),hit(2,3.04,.799),.574,sky))
    }
    if(p===9)drift(s,'bridge in the forest','frost',snow,gate*.886,13,-.37,.877)
    if(p===10)drift(s,'sugar blossoms','bloom',petals,.652*gate,8,.38,.813)
    break
  }
}
