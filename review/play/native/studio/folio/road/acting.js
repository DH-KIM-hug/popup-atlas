// Retain the recorded acting, the hinged courses and the physical
// entrances. Reblock the journeys in the original village coordinates.
import {V,mix,ease,sin,pi,trim,block,disk,ivory,inks} from '../paper.js?v=tales29'
import {arm,both,wave,floor,inFrame,go,jump,arc,clamp} from '../stage.js?v=tales29'
import {paperPlants} from '../gardens.js?v=tales29'
import {between} from '../plays/playthings.js?v=tales29'
import {house,bundle} from '../plays/houses.js?v=tales29'
import {home,shop,S,W,B,lots,woods,across,bend,marks,origin,offset,delta,lerp,trail,travel} from './map.js?v=trail1'

const brothers='bcd'
const phase=(t,a,b)=>clamp((t-a)/(b-a))
function carry(s,o,i){
  both(o,.326,1.018,.432,1,'hold')
  s.after(()=>{
    const g=s.use('piles'+i,g=>bundle(g,i))
    const p=between(o)
    inFrame(g,p.x,p.y,p.z+.043,.896,o.tilt,o.yaw*.841)
  })
}
function finish(s){
  const {t,actor,over,beat,progress}=s
  const swing=over(1,-.002,.127)-over(1,.804,.972)
  const main=house(s,2,...B,1,0,1,'house2',swing)
  const {sill}=main.userData.parts
  const step=(x,z)=>sill.localToWorld(V(x,0,z))
  const sites=[marks.lot_left,[7.67,-4.08],B]
  for(let i=0;i<3;i++){
    const base=sites[i],after=i===2
    const grow=after?1.1:over(3,.013+i*.19,.777+i*.19)*1.066
    if(!after)house(s,2,...base,grow,0,.916,'village'+i)
    const plume=s.use('hearth smoke '+i,g=>{
      for(let j=0;j<6;j++)disk(g,0,0,0,.133,.129,ivory)
    })
    plume.children.forEach((m,j)=>{
      const v=(t*.453+.289*j+.21*i)%1
      m.position.set(base[0]+1.146-.81*v,3.41+(after?.24:0)+v*1.647,base[1]-.15)
      m.scale.setScalar(arc(v)*over(4,.064+i*.155,.54+i*.137)*(1+v*.794))
    })
    const start=.053+i*.246,p=step([0,1.043,-1.082][i],-1.119)
    const o=actor(brothers[i],p.x,p.z,-.126,p.y)
    if(i){
      const q=step(0,-1.119)
      go(o,q.x,q.z,over(1,start-.147,start),-.126)
    }
    const q=step(0,.702),exit=over(1,start,start+.205)
    go(o,q.x,q.z,exit,i===0?-1.126:1.246)
    const clear=over(1,start+.192,.724+i*.144)
    o.scale=.687+.211*clear
    o.y=mix(p.y,floor,over(1,start+.185,start+.254));o.down=.147*(1-clear)
    go(o,[-1.35,3.85,1.32][i],.345+.171*i,clear,.611-.49*i)
    const plan=beat(2,.071,.538)
    arm(o,i===0?-1:1,.488,1.293,.27,plan,'point')
    const goOut=over(2,.309,.993)
    if(!after){
      go(o,base[0]+(i===0?-1:1)*1.14,base[1]+1.212,goOut,i===0?.504:-.712)
      if(grow>0&&grow<1){
        const v=grow*4%1
        o.lean+=.468*arc(v);both(o,.27,.848+.24*sin(pi*v),.418,1,'hold')
        s.after(()=>{
          const p=between(o).lerp(V(base[0],grow*2.021+.299,base[1]),ease(v,.54,1))
          const m=s.use('evening bricks '+i,g=>bundle(g,2))
          inFrame(m,...p.toArray(),.79*ease(v,0,.19)*(1-ease(v,.81,1)),0,o.yaw)
        })
      }
    }else wave(o,-1,over(3,.215,.724))
    go(o,[-.809,2.382,.738][i],.658+.238*(i%2),over(4,.028,.836),.293-.288*i)
    o.joy=over(4,.713,1)
    wave(o,i===0?-1:1,over(5,.139+i*.073,.852+i*.043))
    jump(o,progress(5,.993,.479+i*.588),.25)
  }
  const mum=actor('a',10.64,1.512,-1.61)
  go(mum,3.702,.177,over(4,.017,.936),-.661)
  wave(mum,-1,over(5,.017,.744))
}
function ladder(s,w){
  const lift=s.page===9?s.over(6,.636,.973):s.page>9?1:0
  const leg=s.use('orchard ladder',g=>{
    for(const d of [-1,1])block(g,d*.436,0,0,.094,2.708,.096,'#98552b')
    for(let j=0;j<8;j++)block(g,0,.155+j*.313,.012,.849,.083,.104,j%2?'#d8914e':'#efb769')
  })
  const [x,z]=origin(s.page)
  inFrame(leg,-.801-x-.991*(1-lift),floor,-.028-z-.366*(1-lift),1)
  leg.rotation.set(mix(-pi/2,-.369,lift),.964*(1-lift),0,'YXZ')
  if(!w)return
  const {over,beat,t}=s
  const reach=over(6,.274,.727),climb=over(7,-.078,.425)
  go(w,-1.112,.132,reach,1.564)
  w.nod+=.472*arc(lift);w.lean+=.547*arc(lift)
  both(w,.294,1.221,.452,arc(lift),'hold')
  const u=over(7,.422,.717),v=over(7,.682,.938)
  const tread=climb*8
  w.x+=.466*climb+1.804*u+1.593*v
  w.z-=.958*climb+.432*u+.1*v
  w.y=floor+2.314*climb+.813*u+.398*v+.049*Math.abs(sin(tread*pi))
  w.scale=.886-.272*ease(climb,0,.82)
  w.yaw=mix(w.yaw,2.808,ease(climb,0,.093))-1.568*ease(climb,.778,1)
  w.yaw-=.896*over(7,.872,1)
  w.lean+=.402*over(7,.819,1);w.nod+=.37*over(7,.791,1)
  if(climb>0)w.walk={d:climb*2.318+3.397*u+1.843*v,total:7.558,dir:climb<1?w.yaw:1.573}
  for(const d of [-1,1])arm(w,d,.352,1.281+.217*d*sin(pi*tread),.426,beat(7,-.018,.373,.231),'hold')
}
export function company(base,score){
  const {at,edge,pigs,runs,deliveries}=score
  const wolves=[
    trail([marks.s_wolf_from,offset(S,-3.492,1.309)]),
    trail([offset(S,-3.492,1.309),[-3.2,21.213],...across,offset(W,-3.492,1.309)]),
    trail([[8.27,10.624],...bend.slice(2),[-2.534,1.476],[-2.67,.344],[-1.522,-.047]])
  ]
  const away=trail(woods)
  const neighbours=[0,1].map(i=>{
    const from=offset(lots[i],-2.644,2.223)
    const route=i?[from,[7.03,11.36],[6.07,9.9]]:[from,[-2.55,21.43],...across.slice(0,5)]
    route.push([3.626+i,8.361],[2.386+i,5.417],[-1.473+1.142*i,2.085+i*.472],[-3.627+i*1.328,-.047])
    const back=[...route].reverse()
    if(i)back.splice(1,3,[-1.706,1.657],[2.391,2.139],[5.109,5.743])
    back[back.length-1]=offset(lots[i],i?-.174:.745,i?.817:1.175)
    return [trail(route),trail(back)]
  })
  return function play(s){
    const {page,t,actor,cast,over,beat}=s
    const xy=origin(page),local=p=>delta(p,xy)
    const person=(ch,p,yaw)=>actor(ch,...local(p),yaw)
    const walk=(o,path,start,finish,a,b)=>travel(o,xy,path,phase(t,start,finish),a,b)
    const lot=page<3?-1:Math.min(2,page>=6?page-6:page-3)
    if(page===11)finish(s)
    else base({...s,world:{onLand:false}})
    // The three houses never trade places. Leave the two piles of
    // wreckage where they fell, including during the last pull-back.
    for(let i=0;i<3;i++){
      if(i!==lot&&page>3+i)house(s,i,...local(lots[i]),1,Number(i<2&&page>=7+i))
    }
    for(let i=0;i<3;i++){
      // Materials wait by the stall before the children turn the bend.
      if(page===1){
        const stack=s.use('piles'+i,g=>bundle(g,i))
        const [x,z]=local(offset(shop,-1.982+i*1.984,1))
        inFrame(stack,x,floor+(i?.259:.447),z,.896)
      }
      const put=at(3+i,2,.021)
      if(t<=put)continue
      const pile=s.use('yard supplies '+i,g=>{
        const cards=paperPlants(g,'Unused material')
        cards.add(['p1','p5','p8'][i],0,0,0,i===0?.583:.641,-.14)
        if(i===2)cards.add('p13',.959,0,.109,.494,.051)
        cards.mount()
      })
      const [x,z]=local(offset(lots[i],i===2?1.89:2.239,.561))
      const k=ease(t,put,put+.628)*(1-.46*ease(t,put,at(3+i,i===2?6:4)))
      inFrame(pile,x,floor,z,k)
    }
    if(page===1){
      const mom=cast.a
      mom.x=-mom.x;mom.yaw=-mom.yaw;mom.look=-mom.look
      for(let i=0;i<3;i++){
        const o=cast[brothers[i]],{depart,reach,path}=pigs[i]
        o.x=-o.x;o.yaw=-o.yaw;o.look=-o.look
        if(o.walk.total)o.walk.dir=-o.walk.dir
        if(t>=depart)walk(o,path,depart,reach,.473,.102)
      }
    }
    for(let i=0;i<3;i++){
      const ch=brothers[i],{depart,reach,path}=pigs[i],d=deliveries[i]
      if(page===2&&t<reach)walk(cast[ch],path,depart,reach,.473,.102)
      if(t>=d.start&&t<d.finish){
        const o=cast[ch]||person(ch,shop,1.36)
        walk(o,d.path,d.start,d.finish,.102,.736)
        if(page>2&&page!==i+3)carry(s,o,i)
      }
    }
    if(page===2)person('a',offset(home,1.487,-.277),-.387)
    if(page>=3&&page<=5){
      for(let i=0;i<2;i++){
        if(i>=lot)continue
        const [path,back]=neighbours[i]
        const o=cast[brothers[i]]||person(brothers[i],lots[i],.097)
        const depart=at(5,2,.836+i*.672),arrive=at(5,4,0,1.958+i*.764)
        if(t<arrive)walk(o,path,depart,arrive,.097,.534)
        if(t>=at(5,5,.093+i*.191)){
          const backAt=edge(6)-(i?3.582:.136)
          walk(o,back,at(5,5,.093+i*.191),backAt,.534,i?pi-.126:-.535)
          if(i&&t>backAt){
            const a=t-backAt
            const open=ease(a,0,.62)-ease(a,1.974,2.538)
            const glass=ease(a,2.449,3.352)
            const frame=house(s,1,...local(W),1,0,1,'house1',open,0,[0,glass])
            const {sill,windows}=frame.userData.parts
            const approach=sill.localToWorld(V(0,0,.41))
            const pass=sill.localToWorld(V(0,0,-.784))
            const seat=frame.localToWorld(V(windows[1].x+.205,.064,-.321))
            go(o,approach.x,approach.z,ease(a,.059,.759),pi-.126)
            go(o,pass.x,pass.z,ease(a,.689,1.833),pi-.126)
            go(o,seat.x,seat.z,ease(a,1.719,3.218),-.794)
            o.scale=1-.297*ease(a,.084,.742)
            o.down=.226*ease(a,.555,2.926)
            o.y=mix(floor,seat.y,ease(a,.578,.796))
          }
        }
      }
      if(lot<2&&s.cast[brothers[lot]]&&s.over(4,.337,.96)>0){
        const o=s.cast[brothers[lot]]
        for(let i=0;i<4;i++){
          const u=(s.over(4,.337,.96)*1.703+.242*i)%1
          const note=s.use('note '+i,g=>{
            disk(g,0,0,0,.074,.053,inks.cocoa)
            trim(g,.051,.109,0,.032,.235,inks.cocoa)
            trim(g,.089,.204,0,.118,.04,inks.cocoa,-.4)
          })
          inFrame(note,o.x+.438+.911*u+.129*sin(t*4+i),1.38+.988*u,o.z,arc(u)*beat(4,.341,.921),.188*sin(t*5+i))
        }
      }
    }
    for(const [i,run] of runs.entries())if(t>=run.start&&t<=run.finish){
      const o=cast[i===2?'c':'b']
      walk(o,run.path,run.start,run.finish,-.474,run.to)
      o.lean+=.172*arc(phase(t,run.start,run.finish))
      o.nod-=.092
    }
    if(page===6){
      const g=s.use('house1')
      const p=g.localToWorld(V(g.userData.parts.windows[1].x+.205,.064,-.321))
      const c=actor('c',p.x,p.z,-.794,p.y);c.scale=.703;c.down=.226
      g.userData.parts.windows[1].leaves.forEach((m,j)=>m.rotation.set(0,(j?1:-1)*2.562,0))
    }
    const w=cast.e
    if(w){
      w.stand=1-(w.haunch||0)
      w.scale=.886
      if(page===6){
        walk(w,wolves[0],at(6,2,-.119),at(6,2,.504),1.506,1.198)
      }else if(page===7){
        walk(w,wolves[1],at(7,1,.07),at(7,2,.479),.737,1.198)
      }else if(page===9){
        const facing=over(2,.271,.681)-over(3,.819,1)
        if(cast.c)cast.c.x+=.184*facing
        if(cast.b)cast.b.x+=.104*facing
        walk(w,wolves[2],at(9,1,-.264),at(9,2,.294),-1.152,1.342)
        if(t>=at(9,6,.253)){
          w.y=floor;w.roll=0;w.fly=0;w.lean=.061;w.nod=-.034
          ladder(s,w)
        }
      }
      if(page===6||page===7||page===9){
        const talk=beat(3,.46,.93)
        w.yaw-=.793*talk
        arm(w,-1,.479,1.493,.294,talk,'point')
        const fill=w.puff
        for(const d of [-1,1])arm(w,d,.381,1.015,.396,fill)
      }
      if(page===10){
        const u=over(8,.004,.371),fly=arc(u),from=[2.784,-1.709]
        const [x,z]=lerp(from,marks.wolf_land,u)
        const pop=over(8,.001,.066)
        w.x=x;w.z=z;w.y=floor+3.297*(1-u)+3.12*fly-1.455*(1-pop)
        w.absent=pop<.012;w.scale=.547+.26*ease(u,.561,1)
        w.roll=-.689*fly;w.fly=fly;w.surprise=fly
        w.walk={d:0,total:0,dir:0}
        w.down=.147*arc(over(8,.338,.406))
        s.after(()=>{
          const g=s.H.scene.getObjectByName('dust')
          if(g&&g.visible){
            // The landing here is farther along the road than in the standard play.
            g.position.x+=marks.wolf_land[0]+2.239;g.position.z+=marks.wolf_land[1]-.392
          }
        })
        if(u===1)walk(w,away,at(10,8,.371),at(10,8,1.151),-1.378,-3.061)
        if(u===1)s.after(()=>{
          const smoke=s.use('singed tail',g=>{
            for(let i=0;i<9;i++)disk(g,0,0,0,.093,.092,ivory)
          })
          smoke.children.forEach((m,i)=>{
            const v=(t*1.613+i*.114)%1
            const [x,z]=away.at(w.walk.d-1.87*v)
            m.position.set(x,.706+.71*v,z);m.scale.setScalar(arc(v))
          })
        })
      }
    }
    if((page>=5&&page<=8)||(page===9&&t<at(9,6,.253))||page>=10)ladder(s)
  }
}
