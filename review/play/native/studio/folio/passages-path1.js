// One score for playback, a direct seek, and the frame inspector. The
// boundaries come from the recorded lines, never from a frame counter.
import {cloneMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,V,mix,cos,sin,ease,pi} from './paper.js?v=tales29'
import {alignGels} from './viewpoints.js?v=tales29'
import {lightCue} from './lighting.js?v=tales29'
import {plates} from './plates.js?v=tales29'
import {routes} from './routes.js?v=tales29'
import {go,arc} from './stage.js?v=tales29'
import {batch,stock} from './cardstock.js?v=tales29'
import {paperPlants} from './gardens.js?v=tales29'

// Sight lines on the exterior prints, measured at the window or the
// doorway. The spot belongs to the building for both directions of travel.
const windows={
  ag_bg_door:[.276,.573],br_lb_window_glow_v3:[.686,.264],
  br_lb_house_burst:[.434,.54],gb_bg_yard_snow:[.491,.55],
  gl_bg_door_v2:[.50,.545],gl_lb_door_dusk:[.47,.54],
  hg_bg_cottage_night_lb2:[.652,.466],hg_bg_cottage_v2:[.644,.46],
  mg2_bg_porch_v2:[.627,.497],nb_bg_yard:[.172,.453],
  pj_bg_yard_v2:[.174,.547],rp_bg_forest_day_v2:[.633,.287],
  rp_bg_forest_dusk_v2:[.633,.287],sm_bg_cottage_v3b:[.455,.509],
  wg_bg_door_v2:[.498,.537],rh_bg_cottage_v2:[.50,.594]
}
function openingFor(from,to){
  if(from.lot!==to.lot||from.mode===to.mode)return
  const outside=from.mode==='inside'?to:from
  const inside=outside===to?from:to
  if(inside.mode!=='inside'||outside.key==='gl_lb_door_dusk'&&outside===from)return
  // Alternate the close view at the latch with the longer walk to
  // the house. In the sleigh scene follow the team, not the window.
  if(outside.key==='wg_bg_door_v2'&&outside===to)return
  if(outside.key==='nb_bg_yard'&&outside===from)return
  if(outside.key==='br_lb_house_burst'&&outside===to)return [.574,.517]
  return windows[outside.key]
}
const lerpAngle=(a,b,v)=>a+Math.atan2(sin(b-a),cos(b-a))*v
const cover=(id,index)=>id==='three_pigs'&&index===5
const winter=key=>/snow|winter/.test(key)?2:/autumn/.test(key)?1:0
const submerged=id=>id==='byeoljubu'||id==='little_mermaid'
export function passages(tl,id,play){
  const {sets}=routes[id]
  const cues=plates[id].flatMap((page,i)=>page.map(cue=>{
    const [n,key,light]=cue,sc=tl.scenes[i]
    const at=k=>sc.lines[k-1].t0
    const time=n?(play.cueSet?play.cueSet(i+1,n,at):at(n))-.18:sc.tIn
    const [lot,mode]=sets[key]
    return {t:time,n,idx:i,key,lot,mode,light,cue}
  }))
  return cues.slice(1).map((to,j)=>{
    const from=cues[j],{t,n,idx}=to
    const open=from.mode==='outside'&&to.mode==='outside'
    const street=open&&(submerged(id)||winter(from.key)===winter(to.key))
    const same=from.key===to.key&&from.light===to.light
    // These two passages already have their own articulated endpapers.
    const bound=id==='red_hood'&&(idx===7&&n===2||idx===9&&!n)
    const style=bound?'bound':same?'stay':street?'travel':from.mode==='inside'||to.mode==='inside'?'door':'bend'
    const long=style==='travel'&&from.lot!==to.lot
    // The lead after a paragraph is already in the narration track.
    // In-line cues have shorter, asymmetric breath marks.
    const inLine=n!==0
    const lead=tl.scenes[idx].tFirst-t
    const wait=from.key==='ag_bg_door'
    const march=id==='witch_candy'&&idx===8&&n===4
    const unhook=id==='red_car'&&idx===9
    const before=wait?.127:march?.758:unhook?.876:inLine?.668:long?1.479:style==='stay'?.913:1.337
    const after=march?.134:inLine?.43:Math.min(style==='stay'?.873:1.179,lead-.018)
    const house=id==='three_pigs'&&style==='door'
    const opening=openingFor(from,to)
    const pad=cover(id,idx)?2.11:1
    const start=t-Math.min(house&&n===8?1.069:before*pad,(t-from.t)*.47)
    const end=t+Math.min(house&&n===8?.168:after,(cues[j+2]?.t-t||10)*.47)
    let dir=Math.sign(to.lot-from.lot)||(to.mode==='inside'?1:from.mode==='inside'?-1:1)
    if(id==='red_car')dir=idx===10?-1:1
    if(id==='three_pigs'&&idx===9&&n)dir=-1
    return {j,t,start,end,from,to,dir,style,house,opening}
  })
}

function keep(m){
  return {p:m.position.clone(),q:m.quaternion.clone(),s:m.scale.clone(),visible:m.visible}
}
function reset(m,f){
  m.position.copy(f.p);m.quaternion.copy(f.q);m.scale.copy(f.s);m.visible=f.visible
}
const extras=['lean','tilt','look','nod','roll','reach','down','shut','sleep','joy','sad','cry','angry','surprise','fly','pull','puff','rear','focus','level','haunch','pant','drive','clock','frontArc','pitch','stand','tail','swim','blink','slope','lower','spring','lift','squat','crouch']
const stationary=o=>o.portrait||o.sleep>.6||o.resting||o.seated||o.lie||o.sit>.5
const visible=o=>o&&!o.absent&&(o.scale??1)>.009
function blendBody(left,right,u,t,travel,air,voice,bend=0){
  const o={...(u<.5?left:right)}
  const a=left.scale??1,b=right.scale??1
  for(const k of extras){
    const l=left[k],r=right[k]
    if((typeof l==='number'||l==null)&&(typeof r==='number'||r==null)&&(l!=null||r!=null))o[k]=mix(l??0,r??0,u)
  }
  o.scale=mix(a,b,u)
  o.y=mix(left.y,right.y,u)
  const x=right.x+travel,dist=Math.hypot(x-left.x,right.z-left.z)
  const car=typeof o.drive==='number'
  const stroll=!car&&dist>.153&&!stationary(left)&&!stationary(right)&&!air&&Math.abs(right.y-left.y)<.497&&Math.min(a,b)>.138
  const walking=stroll
  o.yaw=lerpAngle(left.yaw,right.yaw,u)
  if(walking){
    o.x=left.x;o.z=left.z;o.yaw=left.yaw
    go(o,x,right.z,u,right.yaw,left.yaw)
    o.x-=travel*u
    if(bend){
      // A shallow curve with horizontal tangents at the two endpoints.
      // Face the local tangent of the path and keep the soles in step.
      const offset=arc(u),dz=right.z-left.z,dx=x-left.x
      const tangent=8*bend*offset*(1-2*u)
      const turn=Math.atan2(dx,dz+tangent)-Math.atan2(dx,dz)
      o.z+=bend*offset*offset
      o.yaw+=turn
      o.walk.dir+=turn
    }
    // Begin and land from the very same phase if a run spans the joint.
    const quiet=Math.min(ease(u,0,.113),1-ease(u,.887,1))
    if(left.walk.total||right.walk.total){
      const from=u<.5?left.walk:right.walk
      if(quiet<1&&from.total>0&&from.d>0&&from.d<from.total){
        o.walk.dir=lerpAngle(from.dir,o.walk.dir,quiet)
      }
    }
  }else{
    o.x=mix(left.x,right.x,u);o.z=mix(left.z,right.z,u)
    if(!car&&air)o.y+=sin(u*pi)*.174
  }
  if(car){
    o.clock=t
    // Let the axles continue across the join, including when the two
    // scenes have independent wheel counters.
    o.drive=left.drive+(x-left.x)*u
  }
  if(left.weights||right.weights){
    o.weights=[];o.hands=[];o.worldHands=[]
    for(const i of [0,1]){
      o.weights[i]=mix(left.weights?.[i]||0,right.weights?.[i]||0,u)
      for(const key of ['hands','worldHands']){
        const L=left[key]?.[i],R=right[key]?.[i]
        o[key][i]=L&&R?L.map((n,j)=>mix(n,R[j],u)):L||R||null
      }
    }
  }
  if(voice){o.speaking=voice.speaking;o.open=voice.open;o.level=voice.level}
  return o
}

function animate(o,t){
  const {obj}=o
  obj.root.visible=true
  obj.root.scale.setScalar(o.size*Math.max(.003,o.scale??1))
  obj.pose(t,o)
}
// The plane of each registered doorway depends on its own camera. Keep
// both rooms in three dimensions. Freeze only the unloaded stage pieces
// during a change of room. Shared actors stay live, including their rigs.
function wing(H,world,materials){
  const g=new T.Group(),release=[],byRoot=new Map()
  H.scene.updateMatrixWorld(true)
  for(const top of H.scene.children){
    if(!top.visible||top.isLight||!top.isGroup)continue
    const piece=new T.Group()
    top.traverseVisible(m=>{
      if(m.isLight){piece.add(m.clone());return}
      if(!m.isMesh)return
      let {geometry,material}=m
      if(materials.has(material))material=materials.get(material)
      if(top!==world.root&&material===world.stock?.material){
        // Foreground door jambs and reeds share the press's mutable ink.
        // Hold the correct impression until the whole return has passed.
        material=cloneMaterial(material)
        release.push(material)
      }
      if(top===world.root&&world.stock){
        geometry=geometry.clone()
        material=cloneMaterial(material)
        release.push(geometry,material)
      }
      const copy=new T.Mesh(geometry,material)
      copy.layers.mask=m.layers.mask
      copy.castShadow=m.castShadow;copy.receiveShadow=m.receiveShadow
      copy.renderOrder=m.renderOrder;copy.frustumCulled=m.frustumCulled
      copy.matrixAutoUpdate=false;copy.matrix.copy(m.matrixWorld)
      if(top.name==='house2'){
        let panel=m
        while(panel.parent&&panel.parent!==top)panel=panel.parent
        copy.userData.hinge=panel.userData.hinge
      }
      piece.add(copy)
    })
    if(piece.children.length){g.add(piece);byRoot.set(top,piece)}
  }
  release.push(...materials.values())
  return {g,byRoot,release}
}

function threshold(H,id,style,plate){
  const g=new T.Group(),mat=stock(H),b=batch(g,mat,'return along the fold')
  const land=routes[id].land
  const outside=style==='bend',korean=land==='maple'||land==='hanok'
  const plant=paperPlants(g,'at the opening')
  if(outside){
    const frost=/snow|winter/.test(plate)||land==='frost'
    const branch=frost?'w2':korean?'k7':land==='lantern'?'c9':land==='marsh'?'s15':land==='pine'?'f1':land==='toy'?'v0':'t15'
    const foot=frost?'w7':korean?'k11':land==='lantern'?'c11':land==='marsh'?'s0':land==='toy'?'d1':'b19'
    plant.add(branch,0,0,-.23,land==='toy'?3.044:4.373,.125)
    plant.add(foot,.118,0,-.077,.843,-.198)
    plant.add(frost?'w14':land==='lantern'?'c15':'m14',-.469,0,0,.51,.16)
  }else{
    const frame=korean?'#903626':'#714632',band=land==='rose'?'#f0c570':'#c58953'
    b.plane(0,0,0)
    b.box(-.136,-.206,.03,.272,7.78,frame,.397)
    b.box(-.088,-.206,.078,.171,7.76,band,.048)
    for(const y of [.024,.167,.616,3.924,4.384,4.49])b.box(-.194,y,.126,.388,.091,band,.551)
    for(const y of [1.063,3.516])b.sheet([[-.051,y],[0,y+.142],[.051,y],[0,y-.146]],.103,frame,.011)
    b.bind()
    if(land!=='plain')plant.add(korean?'j7':land==='lantern'?'c15':land==='rose'?'v15':'v14',.138,0,.191,.49)
  }
  plant.mount()
  return g
}

// Open the actual house from chapter five on its sill. The two rooms
// are fitted between the side walls; no wipe or change of viewport.
// At the two stops each group has exactly its ordinary camera and scale.
function brickInterior({track,a,b}){
  const entering=track.to.mode==='inside'
  const outside=entering?a:b,inside=entering?b:a
  const yard=outside.wing.g,room=inside.wing.g
  const [root,house]=[...outside.wing.byRoot].find(([g])=>g.name==='house2')
  const hinge=outside.things.get(root).p
  const wall=new T.Group(),roof=new T.Group()
  for(const part of [...house.children]){
    const k=part.userData.hinge
    if(k==='front')wall.add(part)
    if(k==='roof')roof.add(part)
  }
  const garden=new T.Group()
  for(const g of [...yard.children])if(g!==house)garden.add(g)
  yard.add(wall,roof,garden)
  const stack=outside.wing.byRoot.get(outside.people.get('e')?.obj.root)
  const roofRider=stack&&outside.people.get('e').y>2
  // He ducks down through the stack before the roof lifts.
  const top=outside.people.get('e')
  const chimney=roofRider?V(top.x,top.y,top.z):null
  const up=inside.people.get('e'),jump=inside.wing.byRoot.get(up?.obj.root)
  return (scene,c,renderer,u)=>{
    const q=entering?u:1-u
    const opening=ease(q,.016,.431),approach=ease(q,.139,.985)
    // Swing the facade towards the reader and lift the roof. The room
    // starts behind the brickwork and is drawn forward on its own fold.
    wall.rotation.x=1.538*opening
    wall.position.copy(hinge).applyQuaternion(wall.quaternion).negate().add(hinge)
    wall.position.y-=.435*opening
    // The printed back has a second silhouette of the roof. Tuck it
    // below the sill before exposing the back wall of the living room.
    house.position.y=-3.87*ease(q,.001,.147)
    garden.position.z=-3.089*ease(q,.018,.439)
    roof.position.y=5.22*ease(q,roofRider?.148:0,.757)
    if(roofRider){
      const dive=ease(q,0,.182)
      stack.quaternion.setFromAxisAngle(V(0,0,1),1.155*dive)
      stack.position.copy(chimney).applyQuaternion(stack.quaternion).negate().add(chimney)
      stack.position.x+=.202*dive
      stack.position.y-=1.113*dive
      stack.position.z-=.554*dive
      stack.visible=dive<1
    }
    if(jump){
      const flight=ease(1-q,0,.495)
      jump.visible=q>.463
      jump.position.y=5.037*flight
      jump.position.x=1.32*flight
    }
    yard.position.z=-6.17*approach
    yard.position.y=-2.26*approach
    room.scale.setScalar(.172+.194*opening+.634*approach)
    room.position.set(hinge.x*(1-approach),.104*(1-approach),
      (hinge.z-1.111+.863*opening)*(1-approach))
    room.visible=q>.00001
    yard.visible=q<.99999
    scene.add(yard,room)
    renderer.render(scene,c)
  }
}

// A window works as the point of attachment. Set the floor down first
// and open the interior on that crease. Keep the bodies embedded in their
// own room so a seated child or a person at an upper window never walks
// through the sky. The perspective and the shadows are shared throughout.
function unfoldRoom({track,a,b}){
  const entering=track.to.mode==='inside'
  const outside=entering?a:b,inside=entering?b:a
  const yard=outside.wing.g,room=inside.wing.g
  const [x,y]=track.opening
  const cam=outside.camera
  const ray=V(x*2-1,1-y*2,.5).unproject(cam).sub(cam.position)
  const jamb=cam.position.clone().addScaledVector(ray,(2.124-cam.position.z)/ray.z)
  const crease=V(0,1.023,-1.376)
  return (scene,c,renderer,u)=>{
    const q=entering?u:1-u
    const lift=ease(q,.011,.746),near=ease(q,.074,.981)
    const edge=.097*ease(q,0,.163)+.903*near
    // Keep the outer sheet registered to the lens as it recedes.
    // It remains under the open room all the way out to its margins.
    const distance=1+near*.707
    const behind=c.matrixWorld.clone()
      .multiply(new T.Matrix4().makeScale(distance,distance,distance))
      .multiply(cam.matrixWorldInverse)
    behind.decompose(yard.position,yard.quaternion,yard.scale)
    room.rotation.x=.187*(1-lift)
    room.rotation.y=(x>.5?-1:1)*.664*(1-lift)
    room.scale.setScalar(Math.max(.0001,edge))
    room.position.copy(crease).applyQuaternion(room.quaternion).multiplyScalar(-edge)
    room.position.addScaledVector(jamb,1-near).addScaledVector(crease,near)
    room.visible=q>.00001
    yard.visible=q<.99999
    scene.add(yard,room)
    renderer.render(scene,c)
  }
}

// Draw adjoining rooms into disjoint portions of the same multisample
// target. The final lens, depth and colour pass is still the kit's own.
// No frame grabs or video textures are used. At the handoff the moving
// figures are rendered only once, on the apron shared by the two rooms.
function roomView(H,post,move){
  const {renderer:r,scene}=H
  return {
    setRenderTarget:rt=>r.setRenderTarget(rt),
    getPixelRatio:()=>r.getPixelRatio(),
    render(s,c){
      if(s!==scene)return r.render(s,c)
      const {a,b,join,track,u,front}=move
      const rt=post.rtScene,w=rt.width,h=rt.height
      const first=track.dir>0?a:b,second=track.dir>0?b:a
      const exact=w*(track.dir>0?1-u:u),x=Math.round(exact)
      const bg=scene.background,clear=r.autoClear
      const hidden=scene.children.filter(m=>m.visible&&m.isGroup)
      for(const m of hidden)m.visible=false
      function side(state,start,count,shift){
        if(count<=0)return
        rt.scissorTest=true
        rt.scissor.set(start,0,count,h)
        rt.viewport.set(0,0,w,h)
        r.setRenderTarget(rt)
        scene.background=state.sky
        const g=state.wing.g,cam=state.camera
        scene.add(g)
        // A small dolly, in addition to the passage between rooms.
        // Leave enough overlap beyond the edge of the printed floor.
        const phase=arc(u)
        cam.zoom=1+.034*phase
        cam.position.x=state.eye.x+(shift>0?-1:1)*state.width*.014*phase
        cam.setViewOffset(w,h,-shift,0,w,h)
        // A phone render target may be taller than the printed 16:9 film.
        // setViewOffset overwrites the shot aspect with the target aspect.
        cam.aspect=c.aspect
        cam.updateProjectionMatrix()
        r.render(scene,cam)
        scene.remove(g)
      }
      try{
        if(move.showRoom){
          move.showRoom(scene,c,r,u)
          return
        }
        side(first,0,x,exact-w)
        side(second,x,w-x,exact)
        rt.scissorTest=false
        rt.scissor.set(0,0,w,h);rt.viewport.set(0,0,w,h)
        r.setRenderTarget(rt)
        scene.background=null
        r.autoClear=false
        for(const m of front)m.visible=true
        // Put the hinge on the join line at the back of the apron.
        const at=V(2*x/w-1,0,.5).unproject(c).sub(c.position).normalize()
        join.position.copy(c.position).addScaledVector(at,(-1.99-c.position.z)/at.z)
        join.position.y=.048
        const width=mix(a.width,b.width,u)
        join.scale.setScalar(width*.116*ease(u,0,.108)*(1-ease(u,.892,1)))
        scene.add(join)
        // Each room has its own depth origin. Its floor must never cut
        // through a shoe on the common playing strip.
        const apron=[]
        const bias=.143*arc(u)
        for(const m of front){
          apron.push([m,keep(m)])
          m.position.lerp(c.position,bias)
          m.scale.multiplyScalar(1-bias)
        }
        try{r.render(scene,c)}finally{for(const [m,f] of apron)reset(m,f)}
      }finally{
        if(join)scene.remove(join)
        scene.remove(a.wing.g,b.wing.g)
        rt.scissorTest=false
        rt.scissor.set(0,0,w,h);rt.viewport.set(0,0,w,h)
        scene.background=bg;r.autoClear=clear
        for(const m of hidden)m.visible=true
      }
    }
  }
}

export function bindPassages(H,tl,id,play,world,land,actors,props,draw){
  const tracks=passages(tl,id,play),{camera,scene}=H
  const rooms=new Map()
  let active=null,postRenderer
  const restore=new Map()
  const data=world.root.userData
  function poseAt(t,lens,spread){
    const cast=draw(t,[],undefined,lens)
    const people=new Map(cast.filter(visible).map(o=>[o.ch,o]))
    const roots=new Set(Object.values(actors).map(o=>o.root))
    const things=new Map()
    for(const m of scene.children){
      if(!m.isGroup||!m.visible||!m.children.length||m===world.root||m===land.anchor||m===land.scenery||roots.has(m))continue
      const state=keep(m)
      if(!spread){
        state.joints=new Map()
        m.traverse(child=>{
          if(child!==m&&child.matrixAutoUpdate)state.joints.set(child,keep(child))
        })
      }
      things.set(m,state)
    }
    const materials=new Map((land.materials||[]).map(m=>[m,cloneMaterial(m)]))
    const levels=new Map((land.levels||[]).map(m=>[m,{...keep(m),mat:m.material}]))
    return {materials,levels,light:data.liveOutdoor?data.foldLight:null,frameWidth:land.scenery?.scale.x,camera:camera.clone(),eye:camera.position.clone(),aim:lens.target.clone(),reference:data.reference,width:data.span,
      place:land.anchor.position.clone(),sky:scene.background.clone(),people,things,
      wing:spread?wing(H,world,materials):null}
  }
  function rehearse(track,lens){
    const {style,start,end,from,to}=track
    const spread=style==='door'||style==='bend'
    const a=poseAt(start,lens,spread),b=poseAt(end,lens,spread)
    const phase=spread?track.dir*(a.width+b.width)*.5:a.place.x-b.place.x
    const travel=style==='stay'?0:phase
    const companions=[],loose=[],joints=[]
    function carry(m){
      for(const state of [a,b]){
        const g=state.wing?.byRoot.get(m)
        if(g)g.visible=false
      }
    }
    for(const [ch,left] of a.people){
      const right=b.people.get(ch)
      if(track.house||track.opening||!right||left.portrait!==right.portrait)continue
      const dx=right.x-left.x+travel
      if(spread){
        // When a room changes the relation between the figures and the
        // furniture is the cue. Only a real journey crosses its threshold.
        if(stationary(left)||stationary(right))continue
        const follows=Math.abs(dx)<Math.abs(travel)*1.041||id==='red_hood'&&ch==='a'&&to.idx<=4
        if(!follows&&!(id==='red_car'&&left.drive!=null&&Math.abs(left.x-right.x)>3.1))continue
      }

      const root=left.obj.root
      carry(root)
      companions.push({ch,left,right,root})
    }
    const handProps=new Set(Object.values(props).map(p=>p.g))
    for(const [m,L] of a.things){
      const R=b.things.get(m)
      if(!R)continue
      if(spread&&id==='red_hood'&&/^(willow basket|snack )/.test(m.name)&&!companions.some(p=>p.ch==='a'))continue
      if(spread&&(!companions.length||!handProps.has(m)&&!/^(the silver hook|piles|flute|basket|willow basket|snack |held |satchel|ribbon)/.test(m.name)))continue
      carry(m)
      loose.push({m,L,R})
      if(L.joints)for(const [child,l] of L.joints){
        const r=R.joints.get(child)
        if(!r||!l.visible&&!r.visible)continue
        if(l.visible===r.visible&&l.p.equals(r.p)&&l.q.equals(r.q)&&l.s.equals(r.s))continue
        joints.push({m:child,L:l,R:r})
      }
    }
    const move={track,a,b,travel,companions,loose,joints,spread,front:[],u:0,water:new Map()}
    // Water is a stack of separate leaves. Look through the waterline
    // while rising, then let the surface become opaque under the boat.
    for(const [m,L] of a.levels){
      const R=b.levels.get(m)
      if(L.visible===R.visible)continue
      const mat=cloneMaterial(L.mat)
      mat.transparent=true;mat.depthWrite=L.mat.depthWrite
      move.water.set(m,{mat,L,R})
    }
    if(spread){
      if(track.house)move.showRoom=(track.interior||brickInterior)(move)
      else if(track.opening)move.showRoom=unfoldRoom(move)
      else{
        const key=style+':'+winter(to.key)+(track.journey?.hinge?':'+track.seam:'')
        if(!rooms.has(key)){
          const gate=track.journey?.hinge?.(H,id,track)
          rooms.set(key,gate||threshold(H,id,style,to.key))
        }
        move.join=rooms.get(key)
      }
      move.renderer=roomView(H,lens.post,move)
    }
    return move
  }
  function close(){
    if(!active)return
    for(const state of [active.a,active.b]){
      if(state.wing){
        for(const out of state.wing.release)out.dispose()
      }else{
        for(const material of state.materials.values())material.dispose()
      }
    }
    for(const {mat} of active.water.values())mat.dispose()
    if(active.ink)for(const mat of active.ink.materials.values())mat.dispose()
    active=null
  }
  function adjust(m){
    if(!restore.has(m))restore.set(m,keep(m))
  }
  function render(t,voices,poster,lens){
    postRenderer??=lens.post.renderer
    lens.post.renderer=postRenderer
    for(const [m,state] of restore){
      reset(m,state)
      if(state.mat)m.material=state.mat
    }
    restore.clear()
    const event=poster===undefined?tracks.find(c=>c.start<t&&t<c.end):null
    const exiting=!!active&&event!==active.track
    if(exiting)close()
    data.passage=null
    if(!event){
      const cast=draw(t,voices,poster,lens)
      if(exiting&&!data.liveOutdoor)world.relight?.()
      return cast
    }
    if(event.style==='bound'||event.continuous){
      const cast=draw(t,voices,poster,lens)
      // A seek straight from the middle of a travelling shot can leave
      // its blended light on a plate that has already been registered.
      if(exiting&&!data.liveOutdoor)world.relight?.()
      data.passage={index:event.j,style:event.style,at:event.t,start:event.start,end:event.end,u:ease(t,event.start,event.end),travel:0,actors:event.castAcross||''}
      return cast
    }
    if(!active)active=rehearse(event,lens)
    const cast=draw(t,voices,poster,lens)
    const {a,b,spread,travel,loose,companions,front}=active
    const {start,end,style,from,to}=event
    const u=ease(t,start,end),lift=arc(u)
    active.u=u
    data.passage={index:event.j,style,at:event.t,start,end,u,travel,actors:companions.map(c=>c.ch).join('')}
    const sky=scene.background
    const local=style==='travel'
    sky.copy(a.sky).lerp(b.sky,u)
    if(from.cue!==to.cue){
      H.mixMood(a.light??lightCue(from.cue),b.light??lightCue(to.cue),u)
    }
    if(a.camera.fov!==b.camera.fov){
      camera.fov=mix(a.camera.fov,b.camera.fov,u)
      camera.updateProjectionMatrix()
    }
    camera.position.lerpVectors(a.eye,b.eye,u)
    camera.quaternion.slerpQuaternions(a.camera.quaternion,b.camera.quaternion,u)
    lens.target.lerpVectors(a.aim,b.aim,u)
    if(!spread){
      // Follow the arc around the action. A straight chord between
      // opposing seats would push the lens into the actors halfway.
      const radius=mix(a.eye.distanceTo(a.aim),b.eye.distanceTo(b.aim),u)
      camera.position.set(0,0,radius).applyQuaternion(camera.quaternion).add(lens.target)
      camera.lookAt(lens.target)
    }
    const lamp=event.journey&&event.staging==='light'
    if(lamp)world.lamplight(event,u,active,(m,original)=>{
      adjust(m)
      restore.get(m).mat=original
    })
    if(local||lamp){
      for(const [m,left] of a.materials){
        const right=b.materials.get(m)
        m.color.lerpColors(left.color,right.color,u)
        m.emissive.lerpColors(left.emissive,right.emissive,u)
      }
    }
    if(local){
      land.anchor.position.lerpVectors(a.place,b.place,u)
      const out=Math.min(1.62,Math.abs(travel)/8.32)
      const delta=lift*out
      // A little height lets the next bend come into view, then the
      // sight line settles before speech. No repeated chapter fly-in.
      // Rise above the bend on the long way home. From up here the
      // stream, bridge and the two neighbouring lots stay in view.
      if(event.journey)event.journey.cross(active,lens,u,delta)
      else{
        const valley=id==='three_pigs',sea=submerged(id)
        camera.position.y+=delta*(sea?.491:valley?3.844:1.621)
        camera.position.z+=delta*(valley?2.24:1.762)
        camera.position.x+=delta*(valley?-2.051:-.913)*Math.sign(travel)
        lens.target.z-=delta*(valley?1.428:.63)
      }
      camera.lookAt(lens.target)
      for(const [m,{L,R,mat}] of active.water){
        const v=L.visible?1-u:u
        restore.set(m,{...keep(m),mat:L.mat})
        m.visible=v>.001
        m.material=mat
        mat.color.copy(L.mat.color)
        mat.emissive.copy(L.mat.emissive)
        mat.opacity=L.mat.opacity*ease(v,.055,.96)
        m.position.lerpVectors(L.p,R.p,u)
      }
    }else if(!spread&&!data.outside&&world.register){
      // Keep the actual floor and the wall at their world heights. Only
      // the registration of the print depends on the intermediate lens.
      const l=a.reference,r=b.reference
      world.register({fov:28,position:{y:mix(l.y,r.y,u),z:mix(l.z,r.z,u)},rotation:{x:-mix(l.pitch,r.pitch,u)}})
      if(land.scenery){
        adjust(land.scenery)
        land.scenery.scale.x=mix(a.frameWidth,b.frameWidth,u)
      }
    }else if(!spread&&!data.outside&&!(event.journey&&id==='witch_candy')){
      // The same plate can be registered to two different sight lines.
      // Match the screen-space width while the foreground takes a step.
      const base=t<event.t?a:b
      adjust(world.root)
      camera.updateMatrixWorld()
      const ratio=camera.position.z/base.eye.z
      const transform=camera.matrixWorld.clone()
        .multiply(new T.Matrix4().makeScale(ratio,ratio,ratio))
        .multiply(base.camera.matrixWorldInverse)
      for(const layer of [world.root,land.scenery]){
        if(!layer)continue
        adjust(layer)
        transform.decompose(layer.position,layer.quaternion,layer.scale)
      }
    }
    camera.updateMatrixWorld()
    if(!spread)alignGels(H)
    lens.setFocus(...lens.target.toArray())
    lens.fitShadow(lens.lights,lens.target)
    // A line within the same action can change the lens and the light.
    // The original clock still owns the gestures, snow and contact pins.
    if(event.staging==='live'&&event.journey)return cast
    front.length=0
    const actual=new Map(cast.map(o=>[o.ch,o]))
    const crossing=new Map()
    const bend=local&&event.journey&&!loose.length&&!active.joints.length&&Math.abs(travel)>3
      ?Math.sign(travel)*Math.min(.39,.031*Math.abs(travel)):0
    for(const {ch,left,right,root} of companions){
      const o=blendBody(left,right,u,t,travel,submerged(id)||left.fly>.17||right.fly>.17,actual.get(ch),bend)
      if(local&&event.journey)play.crossActor?.(o,left,right,u,travel)
      animate(o,t)
      crossing.set(ch,o)
      front.push(root)
    }
    const fixed=new Set()
    for(const {m,L,R} of loose){
      adjust(m);fixed.add(m)
      m.position.lerpVectors(L.p,R.p,u)
      m.quaternion.slerpQuaternions(L.q,R.q,u)
      m.scale.lerpVectors(L.s,R.s,u)
      m.visible=true;front.push(m)
      play.cross?.(m,crossing,t,event,u)
    }
    for(const {m,L,R} of active.joints){
      adjust(m)
      m.position.lerpVectors(L.p,R.p,u)
      m.quaternion.slerpQuaternions(L.q,R.q,u)
      m.scale.lerpVectors(L.s,R.s,u)
      const p=mix(+L.visible,+R.visible,u)
      if(p<1)m.scale.multiplyScalar(Math.max(.001,p))
      m.visible=p>.001
    }
    if(spread){
      lens.post.renderer=active.renderer
    }else{
      // Stationary stage business stays pinned to its lot while the
      // camera moves, even after the following chapter has begun.
      for(const [state,arriving] of [[a,false],[b,true]]){
        const shift=local?land.anchor.position.x-state.place.x:0
        const rise=local?land.anchor.position.y-state.place.y:0
        const show=arriving?ease(u,.356,.941):1-ease(u,.062,.668)
        for(const [m,f] of state.things){
          if(fixed.has(m))continue
          adjust(m)
          reset(m,f)
          m.position.x+=shift;m.position.y+=rise
          const close=Math.abs(f.p.x+(arriving?travel:-travel))<(arriving?a:b).width*.638
          if(!local||Math.abs(travel)<1||close){
            m.scale.multiplyScalar(Math.max(.0001,show))
            m.visible=show>.001
          }
        }
        for(const [ch,o] of state.people){
          if(crossing.has(ch))continue
          if(a.people.has(ch)&&b.people.has(ch)&&arriving!==(u>.5))continue
          let body={...o,x:o.x+shift,y:o.y+rise}
          const near=Math.abs(o.x+(arriving?travel:-travel))<(arriving?a:b).width*.635
          if(local&&Math.abs(travel)>=1&&near){
            const sign=Math.sign(travel)*(arriving?1:-1)
            const off=sign*(arriving?a:b).width*.689-(arriving?travel:-travel)
            if(arriving){
              body.x=off
              go(body,o.x,o.z,show,o.yaw,-sign*1.427)
            }else{body.x=o.x;go(body,off,o.z,1-show,sign*1.427,o.yaw)}
            body.x+=shift
          }else if(!local||Math.abs(travel)<1){
            const margin=state.width*.677
            const side=Math.sign(o.x)||(arriving?-1:1)
            const exit=margin*side
            if(Math.abs(o.x)<margin&&!stationary(o)&&!o.portrait&&o.y<.71){
              if(arriving){
                body.x=exit
                go(body,o.x,o.z,show,o.yaw,side*-1.413)
              }else go(body,exit,o.z,1-show,side*1.428,o.yaw)
            }else body.scale=(o.scale??1)*Math.max(.003,show)
          }
          if(body.scale<.062)body.walk={d:0,total:0,dir:0}
          animate(body,t)
          crossing.set(ch,body)
        }
      }
    }
    for(const [ch,o] of actual)if(!crossing.has(ch))crossing.set(ch,o)
    return [...crossing.values()]
  }
  return {render,tracks,resetPassage:()=>{if(active)close()}}
}
