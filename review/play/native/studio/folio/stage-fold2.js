// A play is evaluated from the audio clock, including during a reverse seek.
// A director blocks the actors first. Only then can the props follow the actual
// pins in the hands or the mouth. All positions below are in the book's units.
import {T,V,pi,sin,cos,sides,group,ease,mix} from './paper.js?v=tales29'
import {makeActor} from './animals.js?v=tales29'
import {prop} from './props.js?v=tales29'
export const floor=.078
export const clamp=u=>Math.max(0,Math.min(1,u))
export const pulse=(t,a,b,r=.32)=>ease(t,a-r,a)*(1-ease(t,b,b+r))
export const arc=u=>4*u*(1-u)
export function go(o,x,z,u,endFace,startFace=o.yaw){
  const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz)
  if(!d||u<=0)return
  const heading=Math.atan2(dx,dz),dir=Math.sign(dx)||1
  const face=heading*(o.obj.quad?.98:.91)
  const turn=(a,b,p)=>a+Math.atan2(sin(b-a),cos(b-a))*p
  const enter=ease(u,0,Math.min(.36,.14/d)),exit=ease(u,Math.max(.6,1-.19/d),1)
  o.x+=dx*u;o.z+=dz*u;o.walk={d:d*u,total:d,dir:heading}
  o.yaw=turn(turn(startFace,face,enter),endFace??face,exit)
  o.look=mix(mix(o.look,dir,enter),Math.sign(endFace??dir),exit)
  o.lean+=.087*enter*(1-exit)
}
// A hand target measured on the paper body. Weight 0 returns the free arm
// to the counter-swing of the opposite foot.
export function arm(o,s,x,y,z,w=1,style){
  if(w<=0)return
  const i=s<0?0:1
  o.hands??=[null,null];o.weights??=[0,0];o.signs??=[]
  // A hand has one active target. In particular, once a stitch is done
  // the arm must be able to lift away from its former point on the table.
  if(o.worldHands)o.worldHands[i]=null
  o.hands[i]=[s*x,y,z];o.weights[i]=w;o.signs[i]=style
  o.reach=Math.max(o.reach,w)
}
export function grasp(o,s,point,w=1){
  if(w<=0)return
  o.worldHands??=[null,null];o.signs??=[]
  o.weights??=[0,0]
  const i=s<0?0:1
  o.worldHands[i]=point.toArray();o.weights[i]=w;o.signs[i]='hold'
}
export function both(o,x,y,z,w=1,style){for(const s of sides)arm(o,s,x,y,z,w,style)}
export function jump(o,u,h=.36){
  if(u<=0||u>=1)return
  // Crouch on both soles, extend, then land and absorb the impact.
  const a=clamp((u-.18)/.61)
  const compression=u<.18?sin(pi*u/.18):u>.79?sin(pi*(u-.79)/.21):0
  o.y+=h*arc(a);o.down+=.081*compression;o.lean+=.136*compression
  o.fly+=arc(a);o.nod-=.103*sin(2*pi*a)
}
export function wave(o,s,u){
  const w=ease(u,0,.2)*(1-ease(u,.78,1)),p=sin(5*pi*u)
  arm(o,s,.566+.106*p,1.294-.061*p,.269,w,'open')
  o.tilt+=s*.105*w;o.nod-=.102*w;o.fly=Math.max(o.fly,w*.55)
}
export function startle(o,w){
  o.surprise=Math.max(o.surprise,w);o.lean-=.349*w;o.nod-=.105*w
  both(o,.536,1.164,.281,w,'open')
}
export function peek(o,w){
  o.lean+=.397*w;o.nod+=.231*w;o.down+=.077*w
  o.tilt+=.097*w*o.look
}
export function hug(o,w){
  both(o,.157,1.174,.404,w)
  o.shut=Math.max(o.shut,w);o.nod+=.168*w
}
export function head(o,x=0,y=0,z=0){
  return o.obj.head.localToWorld(V(x,y,z))
}
export function mouth(o){
  return head(o,0,o.obj.human?-.206:-.153,o.obj.muzzle??(o.obj.human?.283:.386))
}
export function wrist(o,s=1){
  const hand=o.obj.rig?.limbs[s<0?0:1].hand||o.obj.hands?.[s<0?0:1]
  if(hand)return hand.getWorldPosition(V())
  return o.obj.root.localToWorld(V(.277*s,.693,.436))
}
export function axis(m,a,b){
  const v=V().subVectors(b,a)
  m.position.copy(a)
  m.scale.y=v.length()
  if(m.scale.y>1e-7)m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
  return m
}
export function inFrame(m,x,y,z,scale=1,tilt=0,yaw=0){
  m.position.set(x,y,z);m.scale.setScalar(scale);m.rotation.set(0,yaw,tilt)
  return m
}
export function stage(H,b,actors,props){
  const stock=new Map()
  const use=(key,make)=>{
    // An optional rehearsal hook can spot unrelated props sharing one name.
    H.inspectStock?.(key,make)
    if(!stock.has(key)){
      H.nextPiece?.()
      const g=group(H.scene)
      g.name=key
      g.userData.parts=make(g)||{}
      stock.set(key,g)
    }
    const g=stock.get(key)
    g.visible=true
    return g
  }
  const item=(name,x=0,y=floor,z=0,scale=1,tilt=0,yaw=0,key=name)=>{
    if(!props[key])H.nextPiece?.()
    const {g}=props[key]??=prop(H,name)
    g.visible=true
    return inFrame(g,x,y,z,scale,tilt,yaw)
  }
  const aliases={girl:'mer',gown:'cind',white:'hero',wife:'snake',bride:'kong'}
  return function direct(play,ctx){
    const {t,sc,voices,poster,at,until,idx}=ctx
    const now=poster?ctx.idle:t
    for(const {root} of Object.values(actors))root.visible=false
    for(const {g} of Object.values(props))g.visible=false
    for(const g of stock.values())g.visible=false
    const cast={},queue=[],after=f=>queue.push(f)
    const actor=(ch,x,z=0,yaw=-Math.sign(x)*.413,y=floor)=>{
      const def=b.cast[ch],{name,size}=def
      if(!actors[ch])H.nextPiece?.()
      if(!actors[ch]){
        const puppet=makeActor(H,def)
        if(H.performanceScore){
          // A fold may restore an equivalent quaternion with X and Z
          // both near pi after a turn beyond 90 degrees. Rigs which
          // set only yaw and roll would then put the head underground.
          // Start a fresh pose for normal playback AND for a crossing.
          const pose=puppet.pose
          puppet.pose=function(t,body){
            this.root.rotation.set(0,0,0)
            return pose.call(this,t,body)
          }
        }
        actors[ch]=puppet
      }
      const obj=actors[ch]
      H.bob?.dress?.(obj,def)
      const phase=(ch.charCodeAt(0)-97)*1.693+.231
      const voice=voices.find(v=>v.who===name||v.who===aliases[name])
      const o={ch,obj,name,size,x,y,z,yaw,phase,level:voice?.level||0,open:!!voice?.open,speaking:!!voice,
        lean:.021*sin(now*1.73+phase),nod:.025*cos(now*2.04+phase),look:Math.sign(yaw),tilt:0,roll:0,reach:0,down:0,focus:0,rear:0,
        sleep:0,shut:0,joy:0,sad:0,cry:0,angry:0,surprise:0,fly:0,pull:0,puff:0,walk:{d:0,total:0,dir:0}}
      cast[ch]=o
      return o
    }
    const span=(n,a=0)=>mix(at(n),until(n),a)
    const over=(n,a=0,b=1)=>ease(t,span(n,a),span(n,b))
    const beat=(n,a=0,b=1,r=.29)=>pulse(t,span(n,a),span(n,b),r)
    const progress=(n,d=1,offset=0)=>clamp((t-at(n)-offset)/d)
    // A landmark on the original elevation projected onto a prop's playing
    // plane. Specify the visible fractions of the finished page and depth.
    const sight=(x,y,z=0)=>{
      const {camera}=H,pos=camera.position
      const pitch=-camera.rotation.x,focus=Math.tan(camera.fov*pi/360)
      const v=(1-2*y)*focus,d=(pos.z-z)/(cos(pitch)+v*sin(pitch))
      return V((x*2-1)*focus*camera.aspect*d,pos.y+d*(v*cos(pitch)-sin(pitch)),z)
    }
    const s={...ctx,H,b,props,sight,now,actor,cast,after,use,item,span,over,beat,progress,page:idx+1}
    play(s)
    const bodies=Object.values(cast)
    for(const o of bodies){
      const {obj}=o
      // Folding a cast member into a tiny pocket ends its walk. A zero
      // stride length would ask the footfall solver for infinitely many steps.
      if((o.scale??1)<.06){
        o.walk={d:0,total:0,dir:o.yaw}
        if(o.scale<.003){
          // Hidden actors still solve their pose and attachment points. Keep
          // the inverse world transform defined even before a cutout unfolds.
          o.absent=true
          o.scale=.003
        }
      }
      obj.root.scale.setScalar(o.size*(o.scale??1))
      if(o.speaking&&!o.sleep){
        o.nod+=.056*o.level
        o.tilt+=.033*sin(now*3.1+o.phase)
      }
      obj.pose(now,o)
      // Reflections and portraits keep the actor's own face and expression.
      if(!!o.portrait!==!!obj.cameo){
        obj.cameo=!!o.portrait
        obj.root.traverse(n=>{if(n.isMesh)n.layers.set(obj.cameo?2:0)})
        obj.head.traverse(n=>{if(n.isMesh)n.layers.set(0)})
      }
      obj.root.visible=!o.absent
    }
    for(const callback of queue)callback()
    return bodies
  }
}

// Set a printed room farther behind its working door, keeping the outline
// registered to the opening from this page's fixed seat. Leave real space
// between the panel and jamb for a puppet to walk through and turn aside.
export function recess(s,door,room,depth){
  const eye=door.worldToLocal(s.H.camera.position.clone())
  const k=depth/(s.H.camera.position.z-door.position.z)
  room.position.copy(eye).multiplyScalar(-k)
  room.scale.setScalar(1+k)
}

// A nearer cut from a printed set. The vertices lie on the same rays as
// the original contour, so a wall can hide an actor without a second rim.
// Coordinates below are fractions of the printed sheet, measured from the top.
export function foreground(s,name,outline,z,original=null){
  if(!original&&s.world.onLand)throw Error('Unregistered cut '+name+' on '+s.plate)
  const g=s.use('near '+name+' on '+s.plate,g=>{
    const a=outline.map(([x,y])=>new T.Vector2(x,y))
    const faces=T.ShapeUtils.triangulateShape(a,[])
    const n=a.length
    const uv=[],xyz=[],colors=[],indices=[]
    const crease=original?null:s.world.crease
    const vertex=({x,y},back=0)=>{
      const i=xyz.length/3
      uv.push(x,1-(crease?crease.stock(y):y))
      const v=s.sight(x,y,z)
      xyz.push(v.x,v.y,v.z-back*.063)
      colors.push(1,1,1)
      return i
    }
    // A face spanning two folds would interpolate straight across the
    // crease. Split the triangles in screen space before projecting them.
    function clip(poly,row,d){
      const out=[]
      for(let j=0;j<poly.length;j++){
        const p=poly[j],q=poly[(j+1)%poly.length]
        if(d*(p.y-row)>=0)out.push(p)
        if((p.y-row)*(q.y-row)<0)out.push(new T.Vector2(mix(p.x,q.x,(row-p.y)/(q.y-p.y)),row))
      }
      return out
    }
    if(crease){
      const rows=[0,...crease.rows,1]
      for(const face of faces)for(let j=1;j<rows.length;j++){
        const poly=clip(clip(face.map(i=>a[i]),rows[j-1],1),rows[j],-1)
        if(poly.length<3)continue
        const ids=poly.map(p=>vertex(p))
        for(let k=2;k<ids.length;k++)indices.push(ids[0],ids[k-1],ids[k])
      }
    }else{
      for(const p of a)vertex(p)
      indices.push(...faces.flat())
    }
    const start=xyz.length/3
    for(const back of [0,1])for(const p of a)vertex(p,back)
    for(let i=0;i<n;i++){
      const j=(i+1)%n
      indices.push(start+i,start+j,start+n+i,start+n+i,start+j,start+n+j)
    }
    const geometry=new T.BufferGeometry()
    for(const [label,buf,d] of [['position',xyz,3],['uv',uv,2],['color',colors,3]])geometry.setAttribute(label,new T.Float32BufferAttribute(buf,d))
    geometry.setIndex(indices);geometry.computeVertexNormals()
    const m=new T.Mesh(geometry,original?s.world.cutMaterial(original):s.world.stock.material)
    m.receiveShadow=true;g.add(m)
  })
  return g
}
