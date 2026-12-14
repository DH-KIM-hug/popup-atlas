import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales12b'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales12b'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales12b'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales12b'

export function gem(g,x,y,z,r=.09,c=ivory){
  return patch(g,x,y,z,[[-.293*r,0],[0,r],[.293*r,0],[0,-r]],c)
}
export function ribbon(g,c=red,k=1){
  const a=group(g)
  for(const d of sides){
    const p=group(a)
    p.scale.x=d
    trim(p,.105,-.169,0,.107,.305,c,.511)
    patch(p,0,0,.027,soft([[0,.041],[.151,.168],[.267,.141],[.31,-.131],[.178,-.043],[.093,-.058],[-.017,-.012]],1),c,(o,a,r,l)=>l(shade(c,.53),.019,[.031,-.012],[.132,.041],[.244,.052]))
    disk(p,.193,-.066,.036,.103,.057,shade(c,.611)).rotation.z=-.166
  }
  trim(a,0,0,.067,.137,.138,shade(c,1.217))
  a.scale.setScalar(k)
  return a
}
export function clockFace(s,key,p,k,minutes,ring=0,trimColor=gold){
  const g=s.use('clock face '+key,g=>{
    for(const [j,c] of [wood,trimColor,'#ffe9b3'].entries()){
      const r=.693-j*.058
      disk(g,0,0,.021*j,r,r,c,j===2?(o,a,r,l,P)=>{
        for(let i=1;i<=12;i++){
          const t=i*pi/6
          if(i%3)l(ink,.021,[.463*sin(t),.463*cos(t)],[.511*sin(t),.511*cos(t)])
          else P.draw(q=>{
            q.save()
            q.translate(.483*sin(t),.483*cos(t))
            q.scale(.001,-.001);q.font='bold 146px Georgia,serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle=ink
            q.fillText(i,0,0)
            q.restore()
          })
        }
      }:null)
    }
    const hands=[]
    for(let i=0;i<2;i++){
      const a=group(g,0,0,.061+.032*i),h=i?.434:.347
      patch(a,0,0,0,[[-.037,-.053],[-.019,h-.094],[-.047,h-.112],[0,h],[.041,h-.096],[.021,h-.083],[.032,-.054]],i?wood:ink)
      hands.push(a)
    }
    disk(g,0,0,.123,.052,.055,gold)
    const bell=group(g,0,.916,.118)
    disk(bell,0,-.201,.013,.053,.066,wood)
    patch(bell,0,0,.047,soft([[-.186,-.214],[-.126,-.129],[-.092,-.013],[.089,.038],[.133,-.154],[.178,-.21]],1),gold)
    return {hands,bell}
  })
  inFrame(g,...p.toArray(),k)
  const {hands,bell}=g.userData.parts
  hands[0].rotation.z=-2*pi*minutes/720
  hands[1].rotation.z=-2*pi*minutes/60
  bell.rotation.z=.802*ring*sin(10.283*s.t)
}
export function chandelier(s,key,p,k=1){
  const g=s.use('lustre '+key,g=>{
    trim(g,0,.393,0,.034,.891,wood)
    trim(g,0,.094,.043,.167,.582,'#c78320')
    disk(g,0,-.179,.076,.768,.159,inks.ochre)
    disk(g,0,-.116,.081,.789,.092,gold)
    for(let i=-2;i<=2;i++){
      const m=group(g,.336*i,.036+.071*i*i,.107)
      trim(m,0,-.143,-.073,.046,.566,gold,.521*-i)
      trim(m,0,.049,0,.081,.351,ivory)
      patch(m,0,.196,0,leaf(.097,.185),gold)
      disk(m,0,-.164,0,.137,.053,gold)
      gem(g,.273*i,-.512+.047*i*i,.057,.184,sky)
      trim(g,.273*i,-.294+.021*i*i,.037,.028,.172,inks.ochre)
    }
  })
  inFrame(g,...p.toArray(),k,.017*sin(s.now*2.326))
}
export function wand(s,o,d,w,cast=0,withStar=true,target=null){
  const side=o.yaw>0?1:-1
  arm(o,d,.594,.926+.114*cast,.33,w,'hold')
  s.after(()=>{
    const a=wrist(o,d)
    const b=a.clone().add(V(side*mix(.206,.832,cast),mix(.851,.573,cast),.136))
    if(target)b.lerp(target,cast)
    cord(s,'wand '+o.ch,a,b,.043,wood)
    if(withStar){
      const star=s.use('star wand '+o.ch,g=>{patch(g,0,0,0,petal(5,0,0,.159,.156,.292),gold)})
      inFrame(star,...b.toArray(),w,.482*sin(s.now))
    }else if(w>.04)sparks(s,'tip',b,cast,.422,5)
  })
}
export function sparks(s,key,p,u,r=1.17,n=16){
  if(u<=0||u>=1)return
  const g=s.use('diamonds '+key,g=>{
    for(let j=0;j<n;j++){
      const m=group(g)
      const dye=j%3?ivory:gold
      gem(m,0,0,0,.141,dye)
      gem(m,0,0,.008,.096,dye).rotation.z=pi*.5
    }
  })
  g.position.copy(p)
  g.children.forEach((m,j)=>{
    const a=2*pi*(j/n+1.43*u),k=(u*2.44+j*.373)%1
    m.scale.setScalar(Math.sqrt(arc(k))*arc(u))
    m.position.set(r*(.867+.211*cos(j*2.747))*sin(a),r*(k*1.896-.954),.687*r*cos(a))
  })
}
export function twirl(s,a,b,u,w=1,n=1){
  const spin=2*pi*u*n
  const p=V((a.x+b.x)/2,.929+.06*sin(4*spin),(a.z+b.z)/2)
  for(const [i,o] of [a,b].entries()){
    const d=sides[i],r=.519
    const x=d*cos(spin),z=-d*sin(spin)
    o.x=mix(o.x,p.x+r*x,w);o.z=mix(o.z,p.z+r*z,w)
    o.yaw=mix(o.yaw+(u>.5?2*pi*n:0),spin-d*.813,w)
    o.walk={d:n*u*2*pi*r,total:n*2*pi*r,dir:Math.atan2(z,-x)}
    o.lean+=.076*w*cos(4*spin)
    o.tilt+=.083*d*w*sin(2*spin)
    o.joy=w
    const hand=p.clone().add(V(.201*sin(spin),0,.201*cos(spin)))
    grasp(o,-d,hand,w)
    arm(o,d,.663,.814+.101*cos(4*spin),.271,w,'open')
  }
}
