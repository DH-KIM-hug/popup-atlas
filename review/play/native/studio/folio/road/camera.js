// The old camera stations in narration order. Glides are sampled from
// absolute time, so a jump to the middle has the same view as playback.
import {pi,cos,sin,mix,ease} from '../paper.js?v=tales29'
import {alignGels} from '../viewpoints.js?v=tales29'
import {shots} from './stations.js?v=trail1'
import {home,shop,S,W,B,marks,origin,units,offset,lerp} from './map.js?v=trail1'
const rad=pi/180

function seat(name,p,{scale=1,y,angle,pitch,fov}={}){
  const [distance,tilt,h,lens,bearing=0]=shots[name]
  return [p[0],p[1],y??h*units,distance*units*scale,pitch??tilt,angle??bearing,fov??lens]
}
function aim(H,lens,view,xy){
  const [x,z,y,d,pitch,heading,fov]=view
  const a=heading*rad,b=pitch*rad
  const {camera}=H
  const target=lens.target.set(x-xy[0],y,z-xy[1])
  camera.fov=fov
  camera.position.set(d*cos(b)*sin(a),d*sin(b),d*cos(b)*cos(a)).add(target)
  camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  lens.setFocus(target.x,target.y,target.z)
  lens.fitShadow(lens.lights,target)
  alignGels(H)
}

export function cameraScore(H,{at,edge}){
  const seats=[]
  function move(start,end,name,p,opt={}){
    seats.push({start,end,name,p,opt})
  }
  const player=(key,fallback,dx=0,dz=0)=>frame=>offset(frame[key]||fallback,dx,dz)
  move(-2,-1,'crane_high',home,{scale:.836})
  move(0,4.31,'story',home,{scale:.974,y:1.34})
  move(at(1,1,.966),at(1,2,.168),'medium',offset(home,-.616,.55),{scale:.928})
  move(at(1,3,.042),at(1,3,.913),'story',home,{scale:.927})
  move(at(1,3,.969),at(1,4,.227),'face',offset(home,1.487,-.277),{scale:1.253,y:1.378})
  move(at(1,4,.909),at(1,5,.312),'medium',offset(home,.969,.759),{scale:.776,y:1.174})
  move(at(1,6,.209),at(1,7,.144),'high',player('c',home,0,-.383),{scale:.661,angle:-21,pitch:48})
  move(at(1,7,.891),at(2,1,.109),'high',player('c',shop),{scale:.603,angle:3,pitch:59})
  move(at(2,1,.128),at(2,1,.948),'story',shop,{scale:.877,angle:21,pitch:23})
  move(at(2,2,.571),at(3,1,.12),'establish',offset(S,1.81,-4.17),{scale:.858,y:.415})
  move(at(3,1,.213),at(3,1,.903),'story',offset(S,-.61,.633),{scale:.839})
  for(let i=0;i<3;i++){
    const x=[S,W,B][i],n=3+i,k=i===2?6:4
    if(i){
      move(at(n-1,4,.757),at(n,1,.421),'story',offset(x,-.661,.543),{scale:i===2?.971:.859})
    }
    move(at(n,k,.033),at(n,k,.481),'low_up',offset(x,i===2?-.51:-.939,.802),{scale:i===2?.979:1.031,y:1.397})
  }
  move(at(5,6,.719),at(5,6,1.095),'high',offset(B,.212,2.726),{scale:.937})
  move(at(5,6,1.095),at(6,1,.541),'high',offset(S,.21,.77),{scale:.774})
  for(let k=0;k<2;k++){
    const n=6+k,p=k?W:S
    if(!k)move(at(6,1,.55),at(6,2,-.06),'story',offset(p,-.75,.991),{scale:.937})
    move(at(n,2,-.041),at(n,2,.278),'low_wolf',player('e',p,1.104,0),{scale:1.054,y:1.236})
    move(at(n,2,.367),at(n,2,.702),'ots',offset(p,-1.521,.756),{scale:1.261,y:1.274})
    move(at(n,2,.945),at(n,3,.123),k?'front':'window',offset(p,k?0:-1.122,k?0:-.125),{
      y:k?1.291:1.045,scale:k?.911:1.32,angle:-6
    })
    move(at(n,3,.311),at(n,3,.55),'huff_two',offset(p,-1.61,.817),{scale:1.155,y:1.285})
    move(at(n,4,.914),at(n,5,.28),'story',offset(p,-.593,1.117),{scale:.832,y:1.389})
    const track=k?f=>lerp(f.b||W,f.c||W,.53):player('b',S,.741,-.712)
    move(at(n,5,.791),at(n,6,.278),'high',track,{scale:k?.742:.82,y:.824,angle:k?29:4})
    move(at(n,6,.766),at(n+1,1,.26),'story',offset(k?B:W,-.656,.489),{scale:.906,angle:k?16:0})
  }
  move(at(8,1,.816),at(8,2,.347),'medium',[-.609,.288],{scale:.836,y:1.167})
  move(at(8,2,.872),at(8,3,.2),'story',[.314,-.018],{scale:.838,y:1.307})
  move(at(8,3,.703),at(8,3,.926),'front',[1.38,-.971],{scale:.927,y:1.219})
  move(at(8,4),at(8,5),'stage',[-.011,.079],{scale:.972,y:1.218})
  move(at(9,1,.548),at(9,2,.309),'story',[-.106,.252],{scale:.804,y:1.219})
  move(at(9,2,.311),at(9,2,.752),'ots',[.082,-.752],{scale:1.279,y:1.308})
  move(at(9,3,.804),at(9,4,.14),'stage',[.273,-.586],{scale:.609,y:1.341})
  move(at(9,4,.938),at(9,5,.401),'medium',[-1.134,-.133],{scale:.648,y:1.063})
  move(at(9,6,.149),at(9,6,.604),'roof',[.363,-.76],{scale:.739,y:1.655})
  move(at(9,6,.922),at(9,7,.293),'roof_close',marks.b_climb,{y:2.363,scale:.899})
  move(at(9,7,.441),at(9,7,.79),'roof_close',[1.586,-1.65],{y:3.691,scale:.84})
  move(at(10,1),at(10,2),'roof',[1.536,-1.146],{scale:.924,y:2.271})
  move(at(10,8,-.009),at(10,8,.153),'high',f=>lerp(B,f.e||B,.771),{scale:.721,y:4.183})
  move(at(10,8,.195),at(10,8,.413),'chase',player('e',B,.819,-.576),{scale:1.249,y:1.106,pitch:32,angle:12})
  move(at(10,8,.79),edge(11)-.037,'village',B,{scale:.797,y:1.455})
  move(at(11,1,.159),at(11,1,.71),'story',[1.35,-.211],{scale:.88})
  move(at(11,2,.361),at(11,3,.204),'village',[1.776,-1.39],{scale:1.089,y:1.221,pitch:19})
  move(at(11,4,.154),at(11,4,.934),'medium',[1.149,.037],{scale:1.057,y:1.278})
  move(at(11,5,.645),at(11,5,1,2.751),'pull_back',marks.est,{scale:1.055,y:.604})
  for(let i=1;i<seats.length;i++)if(seats[i-1].end>seats[i].start)throw Error('overlapping shot '+i)
  function pose(q,frame){
    return seat(q.name,typeof q.p==='function'?q.p(frame):q.p,q.opt)
  }
  return {
    outdoor(ctx,lens,cast){
      const xy=origin(ctx.idx+1),frame={}
      for(const o of cast)frame[o.ch]=offset(xy,o.x,o.z)
      const t=ctx.poster?at(1,1,.96):ctx.t
      const j=seats.findLastIndex(q=>t>=q.start),next=seats[j]
      const u=ease(t,next.start,next.end)
      let view=pose(next,frame)
      if(j>0&&u<1){
        const prev=pose(seats[j-1],frame)
        view=view.map((x,i)=>mix(prev[i],x,u))
      }
      aim(H,lens,view,xy)
      const data=ctx.world.root.userData
      data.view=next.name;data.aim=view;data.outside=true;data.span=2*view[3]*Math.tan(view[6]*rad/2)*16/9
      data.framing=view[5]
    },
    room(ctx,lens){
      const {t,idx}=ctx
      const turn=idx===7?ease(t,at(8,4,.748),at(8,5,.743)):1
      const p=idx===7?[mix(-2.484,0,turn),.048]:[-.128,.083]
      // Pull back enough to include the two pigs at the handles.
      const distance=idx===7?5.671+1.026*turn:7.516
      const q=seat('inside',p,{scale:distance/(shots.inside[0]*units),y:idx===7?1.358:1.496,
        pitch:idx===7?9:8,angle:idx===7?6:-4,fov:39})
      aim(H,lens,q,[0,0])
    }
  }
}
