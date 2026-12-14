import {V,group,sin,cos,pi,disk,patch,trim,block,ink,ivory,red,rose,wood,gold,sky,inks,soft,sides,ease,mix} from '../paper.js?v=tales12b'
import {inFrame,arm,both,wrist,head,mouth,axis,arc,floor,clamp} from '../stage.js?v=tales12b'
// A pin always measures the final solved joint, including turns and breathing.
export function pin(s,o,side,token,scale=1,y=0,tilt=0,x=0,z=.021,key=token,yaw=0){
  s.after(()=>{
    const p=wrist(o,side)
    s.item(token,p.x+x,p.y+y,p.z+z,scale,tilt,yaw,key)
  })
}
export function between(o){
  return wrist(o,-1).lerp(wrist(o,1),.5)
}
export function bend(o,u,amount=1){
  o.lean+=.4*u*amount;o.nod+=.25*u*amount;o.down+=.114*u*amount
}
export function scan(o,u,amp=1){
  o.look+=amp*(cos(u*pi*2)-o.look)
  o.tilt+=.12*sin(2*pi*u)
  o.yaw+=.465*sin(pi*2*u)
}
export function no(o,u,loops=2){
  const w=sin(pi*u),v=sin(u*2*loops*pi)*w
  o.yaw+=.345*v;o.look+=.794*v;o.lean-=.12*w
  both(o,.45,.993,.434,w,'open')
}
export function point(o,side,w,high=0){
  arm(o,side,.657,1.091+high,.21,w,'point')
  o.tilt-=.075*w*side;o.nod-=.297*high*w
}
export function pat(o,side,u){
  const out=sin(pi*u)
  arm(o,side,.567+.081*out,1.08+.179*out,.224,out,'open')
  o.tilt-=side*.071*out
}
export function lookUp(o,w){
  o.lean-=.182*w;o.nod-=.326*w
}
export function sprinkle(s,key,x,y,z,u,color,count=7,height=1,width=.95,drop=0){
  if(!(u>0&&u<1))return
  const g=s.use(key,p=>{
    for(let i=0;i<count;i++)disk(p,0,0,0,.039+.014*(i%2),.068+(i%3)*.012,color)
  })
  g.position.set(x,y,z)
  g.children.forEach((m,i)=>{
    const t=clamp(u*1.21-(i%4)*.06),a=i*2.399
    m.position.set(width*sin(a)*t,height*(.852+.258*cos(a))*arc(t)-drop*t*t,.296*cos(a)*t)
    m.rotation.z=-sin(a)*t*2.71;m.scale.setScalar(.85*arc(t)**.463)
  })
}
export function breath(s,o,dir,u,key='wind',length=2.411,col=ivory){
  if(!(u>0&&u<1))return
  s.after(()=>{
    const p=mouth(o)
    const g=s.use(key,g=>{
      for(let i=-1;i<=1;i++){
        const v=[]
        for(let j=0;j<=17;j++){
          const d=j/17
          v.push([d*.8,i*(d*d*.149+.056*d)+.047*sin(d*6)])
        }
        for(let j=0;j<18;j++){
          const a=j*.314,r=.135*(1-j/21)
          v.push([.802+r*sin(a),i*.219+.113-r*cos(a)])
        }
        patch(g,0,0,0,soft(v.concat([...v].reverse().map(([x,y],j)=>[x,y-.047*sin(j*pi/(v.length-1))-.007])),1),col)
      }
    })
    g.position.set(p.x+dir*.11+dir*u**2*length*.513,p.y,p.z)
    g.scale.set(dir*(.161+length*.847*arc(u)),.69+.261*arc(u),1)
    g.children.forEach((m,i)=>{m.rotation.z=(i-1)*.078; m.visible=u>i*.04&&u<.92+i*.037})
  })
}
export function concert(s,o,k,play=1,show=1){
  if(show<=0)return
  const {now}=s,w=play*show,tempo=now*7.6+o.phase,f=sin(tempo)
  o.tilt+=.093*f*w;o.nod+=.07*cos(tempo)*w
  o.joy=Math.max(o.joy||0,w*.821)
  if(k==='flute'){
    arm(o,-1,.404,1.139+.052*w,.423,show,'hold')
    arm(o,1,.069,1.136+.105*w,.428,show,'hold')
    s.after(()=>{
      const start=mouth(o).add(V(.056,-.017,.03))
      const pos=wrist(o,-1).add(V(0,.021,.039)).lerp(start,.136)
      const g=s.use('flute'+o.ch,p=>{
        trim(p,0,.453,0,.086,.933,'#c98737')
        for(let j=0;j<7;j++)disk(p,0,.192+.09*j,.025,.021,.02,ink)
        for(const y of [.111,.805,.88])trim(p,0,y,.033,.092,.024,gold)
      })
      const direction=pos.sub(start).normalize()
      direction.x=Math.min(-.68,direction.x)
      axis(g,start,start.clone().addScaledVector(direction.normalize(),o.size*1.027))
      g.scale.set(show,g.scale.y*show,show)
    })
  }else if(k==='fiddle'){
    arm(o,1,.508,1.021-.071*f*w,.393,show,'hold')
    arm(o,-1,.287,1.088+.204*f*w,.431,show,'hold')
    o.nod+=.122*w;o.tilt-=.078*w
    s.after(()=>{
      const l=wrist(o,-1),r=wrist(o,1),p=mouth(o).add(V(-.102,-.079,.071))
      const g=s.use('violin'+o.ch,g=>{
        const shape=soft([[-.225,0],[-.214,.121],[-.078,.202],[.028,.078],[.149,.196],[.262,.124],[.306,0],[.247,-.123],[.121,-.152],[.036,-.091],[-.08,-.205],[-.207,-.154]],2)
        patch(g,0,0,0,shape,'#ad5424',(o,a,r,l)=>{
          for(const d of sides)l(ink,.017,[-.042,d*.112],[.041,d*.085])
        })
        trim(g,.411,0,.032,.607,.086,wood)
        trim(g,-.073,0,.049,.106,.151,ink)
        for(const d of sides)trim(g,.307,d*.017,.063,.745,.009,ivory)
        for(let j=0;j<3;j++)disk(g,.65+j*.051,0,.049,.047,.078,ink)
      })
      inFrame(g,p.x,p.y,p.z,show,Math.atan2(r.y-p.y,r.x-p.x))
      const bow=s.use('bow'+o.ch,g=>{
        trim(g,0,.29,0,.032,.78,wood)
        trim(g,.031,.291,.015,.017,.715,ivory)
      })
      inFrame(bow,l.x,l.y,l.z+.103,show,-.437-.151*f*w)
    })
  }else{
    for(const d of sides)arm(o,d,.439,1.068+.194*w*f*d,.37,show,'hold')
    s.after(()=>{
      const g=s.use('drum'+o.ch,g=>{
        disk(g,0,-.1,0,.357,.139,red)
        patch(g,0,0,.009,soft([[-.352,.119],[.352,.119],[.337,-.17],[0,-.227],[-.321,-.168]],1),red,(o,a,r,l)=>{
          for(let j=-2;j<=2;j++)l(ivory,.018,[.157*j-.083,.062],[.151*j,-.147],[.154*j+.084,.064])
        })
        disk(g,0,.108,.042,.361,.105,gold)
        disk(g,0,.12,.068,.342,.083,ivory)
      })
      const p=o.obj.root.localToWorld(V(0,.743,.469))
      inFrame(g,p.x,p.y,p.z,show*o.size,o.tilt,o.yaw*.54)
      for(const d of sides){
        const stick=s.use('stick'+o.ch+d,g=>{
          trim(g,0,.479,0,.039,1,wood)
          disk(g,0,1,.037,.076,.17,gold)
        })
        const start=wrist(o,d),hit=clamp(.338-.484*f*d*w)
        const end=p.clone().add(V(.185*d,.138+.556*(1-hit)**1.6,.056))
        axis(stick,start,end);stick.scale.x=show
      }
    })
  }
}
