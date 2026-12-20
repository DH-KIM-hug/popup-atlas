// Paper spec · look at a loose right leaf in a left-bound picture book.
// Subject: the outgoing performance printed to the fore-edge, with the next
// stage underneath. 16:9, seated lens. The lower corner leads the hand.
// Oat rag stock from the set, blind rule, two-colour woodcut sprigs.
// #fff4dd #f4e2bc #e0ba7a #b87840 #8e613c #b65335 #ad925b #627353 #304b43
// Key from high left, broad warm fill, rolling highlight and a contact shadow.
// The actors keep breathing on the speaking side. No camera push, black or
// opaque intertitle between two readings.
import {T} from '../paper.js?v=tales29'
import {recordings} from '../journey/recordings.js?v=journey1'

function endpaper(H){
  const paper=document.createElement('canvas')
  paper.width=1536;paper.height=864
  const g=paper.getContext('2d')
  g.fillStyle='#fff4dd'
  g.fillRect(0,0,1536,864)
  // Slight register shifts in the seed and the two leaves of each block.
  function sprig(x,y,angle,size){
    g.save()
    g.translate(x,y);g.rotate(angle);g.scale(size,size)
    g.strokeStyle='#8e613c';g.lineWidth=1.6
    g.beginPath();g.moveTo(-3,13);g.quadraticCurveTo(3,6,0,-9);g.stroke()
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.translate(0,side*3)
      g.fillStyle=side>0?'#627353':'#ad925b'
      g.beginPath();g.moveTo(1,6);g.quadraticCurveTo(13,7,16,-7)
      g.quadraticCurveTo(4,-6,1,6);g.fill()
      g.restore()
    }
    g.fillStyle='#b65335'
    g.beginPath();g.arc(-1,-12,4.8,0,Math.PI*2);g.fill()
    g.restore()
  }
  g.globalAlpha=.43
  for(let i=0;i<13;i++)for(let j=0;j<8;j++){
    const x=76+116*i+46*(j%2),y=70+104*j
    if(x>1482)continue
    sprig(x,y,(i%2===0?1:-1)*.34,.74+.13*Math.cos(17*i+j))
    g.fillStyle='#b87840'
    g.beginPath();g.arc(x+37,y+41,2,0,Math.PI*2);g.fill()
  }
  g.strokeStyle='#b87840';g.globalAlpha=.74
  for(const [d,w] of [[21,3],[28,1]]){
    g.lineWidth=w;g.strokeRect(d,d,1536-2*d,864-2*d)
  }
  g.globalAlpha=1
  g.globalCompositeOperation='multiply'
  g.fillStyle=g.createPattern(H.paper.sheet,'repeat')
  g.fillRect(0,0,1536,864)
  return new T.CanvasTexture(paper)
}

// Distance is measured on the stock in units of one book width. A flat
// recto feeds a cylinder tangent to the crease. The free end continues
// along the last tangent. Both surfaces share the same unscaled UVs.
const space=`
  uniform vec2 axis;
  uniform float crease, radius;
  const float arc=2.94;
  float rolled(float s){
    float a=clamp(s/radius,0.,arc);
    return radius*sin(a)+(s-radius*a)*cos(a);
  }
`
const bend=space+`
  varying vec2 at;
  varying float angle;
  void main(){
    at=uv;
    vec2 p=uv*vec2(1.,.5625);
    float s=dot(p,axis)-crease;
    angle=clamp(s/radius,0.,arc);
    float z=radius*(1.-cos(angle))+(s-radius*angle)*sin(angle);
    p+=axis*(rolled(s)-s);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,z,1.);
  }
`
const sheet=space+`
  uniform sampler2D recto,verso;
  varying vec2 at;
  varying float angle;
  void main(){
    vec2 p=at*vec2(1.,.5625);
    float s=dot(p,axis)-crease;
    float slant=sin(angle);
    vec3 ink;
    if(gl_FrontFacing){
      ink=texture2D(recto,at).rgb;
      // Locate the free edge in this section, including the triangular
      // portion of the sheet where the bottom edge reaches the curl first.
      float tip=s+min((1.-p.x)/axis.x,p.y/-axis.y);
      float reach=rolled(tip)-rolled(s);
      float shade=smoothstep(1.53,2.18,tip/radius)*exp(-max(0.,reach)/.062);
      ink*=1.-vec3(.22,.245,.28)*shade;
      ink*=1.+.11*sin(angle*2.)-.38*slant*slant;
    }else{
      ink=texture2D(verso,at).rgb;
      float distanceIn=1.-at.x;
      float edge=1.-smoothstep(.0004,.0028,distanceIn);
      float shade=pow(max(slant,0.),2.7);
      ink*=1.-vec3(.275,.321,.369)*shade;
      ink+=vec3(.044,.039,.032)*sin((angle-1.57)*2.24);
      ink=mix(ink,vec3(.75,.55,.32),edge*.73);
      ink+=.081*exp(-abs(distanceIn-.004)*480.);
    }
    gl_FragColor=vec4(ink,1.);
  }
`
const below=space+`
  uniform sampler2D nextPage;
  varying vec2 at;
  void main(){
    vec2 p=at*vec2(1.,.5625);
    float gap=max(0.,dot(p,axis)-crease-radius);
    float shade=(.21*exp(-gap/.061)+.18*exp(-gap/.013))
      *smoothstep(-.136,.015,crease+radius+.5625*(-axis.y));
    vec3 ink=texture2D(nextPage,at).rgb;
    gl_FragColor=vec4(ink*(1.-vec3(.88,.955,1.)*shade),1.);
  }
`
function binding(H){
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(0,1,.5625,0,.1,5)
  camera.position.z=2
  const uniforms={axis:{value:new T.Vector2()},crease:{value:0},radius:{value:0},
    recto:{value:null},verso:{value:endpaper(H)},nextPage:{value:null}}
  function layer(geometry,vertexShader,fragmentShader){
    const mesh=new T.Mesh(geometry,new T.ShaderMaterial({
      uniforms,vertexShader,fragmentShader,side:T.DoubleSide,toneMapped:false
    }))
    mesh.frustumCulled=false
    scene.add(mesh)
  }
  layer(new T.PlaneGeometry(1,1),`
    varying vec2 at;
    void main(){
      at=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(uv.x,uv.y*.5625,-.01,1.);
    }`,below)
  layer(new T.PlaneGeometry(1,1,176,32),bend,sheet)
  function target(){
    return new T.WebGLRenderTarget(1,1,{depthBuffer:false,stencilBuffer:false})
  }
  const held=target(),live=target()
  return {
    held,live,
    draw(r,u,leaving){
      // Ease into the lift, keep the printed edge legible across the
      // actors, then settle out of sight on the other side of the spine.
      const a=.18
      const p=(u<a?u*u/(2*a):u>1-a?1-a-(1-u)**2/(2*a):u-a*.5)/(1-a)
      const lift=Math.sin(Math.PI*p)
      uniforms.axis.value.set(1,-(.204-.131*p+.061*lift)).normalize()
      uniforms.radius.value=.08+.047*lift
      uniforms.crease.value=1.004-1.314*p+.026*lift
      uniforms.recto.value=(leaving?live:held).texture
      uniforms.nextPage.value=(leaving?held:live).texture
      r.render(scene,camera)
    }
  }
}

// Capture the colour-graded output, with each set's own lighting and depth
// of field. The shared papercraft renderer still performs its regular passes.
function printTo(post,r,target,finish){
  return {
    setRenderTarget(v){r.setRenderTarget(v??target)},
    render(s,c){
      r.render(s,c)
      if(s!==post.quad||r.getRenderTarget()!==target)return
      r.setRenderTarget(null)
      post.renderer=r
      finish?.()
    }
  }
}

export function bindBook(H,D,film,page){
  const r=H.renderer
  const list=film.tracks.filter(e=>page(e.to,e))
  const [key,,level]=recordings.page_turn
  for(const e of list){
    const start=Math.max(e.t-.775,e.start),end=Math.min(e.t+.67,e.end)
    e.leaf={start,end}
    // Only the first .45 s of this recording contains the page rustle.
    // Keep it in the reader's SFX mix for mute, pause and direct seeking.
    const rate=e.to.n?1.06:.94
    D.plan.push({url:new URL('../../../'+key,import.meta.url).href,key,
      t:start+.32*(end-start),dur:.54/rate,cut:true,rate,gain:level*.215,
      bus:'SFX',fadeIn:.012,fadeOut:.055})
  }
  let book,cache,enabled=true
  function render(t,voices,poster,lens){
    const e=enabled&&poster===undefined&&list.find(({leaf})=>leaf.start<t&&t<leaf.end)
    if(!e)return film.render(t,voices,poster,lens)
    book??=binding(H)
    const {post}=lens,{held,live}=book
    const {width,height}=post.rtScene
    const leaving=t<e.t
    const u=(t-e.leaf.start)/(e.leaf.end-e.leaf.start)
    // Only the listening side holds its boundary pose. Refresh on a seek,
    // resize or crossing the spoken cue, never advance the other clock.
    if(cache?.e!==e||cache.leaving!==leaving||held.width!==width||held.height!==height){
      live.setSize(width,height)
      held.setSize(width,height)
      const other=e.t+(leaving?.00005:-.00005)
      film.render(other,D.speakingAll(other),undefined,lens)
      post.renderer=printTo(post,r,held)
      try{post.render(other)}finally{
        post.renderer=r
        r.setRenderTarget(null)
      }
      cache={e,leaving}
    }
    const cast=film.render(t,voices,poster,lens)
    post.renderer=printTo(post,r,live,()=>book.draw(r,u,leaving))
    return cast
  }
  return {render,list,enable(flag){enabled=flag;cache=null}}
}
