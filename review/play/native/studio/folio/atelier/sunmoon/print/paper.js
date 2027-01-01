// Registration is measured in pixels on the unmodified transparent sheet.
// A pin may be off-centre. The printed face, cream back and the shadow pass
// bend together in depth. The end pins stay fixed even during a flex.
import {T} from '../../../paper.js?v=tales29'
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'

const bend=`
  uniform vec2 curl;
  attribute vec2 sheet;
  varying vec2 stock;
`
const move=`
  stock=sheet;
  float k=clamp(sheet.y,0.0,1.0);
  transformed.z+=4.0*k*(1.0-k)*curl.x+sheet.x*sheet.x*curl.y;
`
const light=`
  objectNormal.xy-=vec2(2.0*sheet.x*curl.y,4.0*(2.0*clamp(sheet.y,0.0,1.0)-1.0)*curl.x);
  objectNormal=normalize(objectNormal);
`

// Expression plates replace only the ink inside the eye and mouth windows.
// The original fixed colour, grain and blush surround the new ink.
const features=`
  uniform vec4 eyes;
  uniform vec4 lips;
  uniform vec4 expression;
  uniform vec2 pixels;
  float spot(vec2 p,vec2 r){
    return 1.0-smoothstep(.91,1.07,length(p/r));
  }
  vec3 feature(vec3 rgb){
    vec2 pt=vec2(vMapUv.x,1.-vMapUv.y)*pixels;
    vec2 m=pt-lips.xy;
    bool tiger=lips.w>0.5;
    vec3 ink=vec3(.090,.024,.016);
    if(expression.y>0.5){
      for(int j=0;j<2;j++){
        vec2 e=pt-(j==0?eyes.xy:eyes.zw);
        if(abs(e.x)<45.&&abs(e.y)<33.){
          vec2 g=vec2(lips.x-10.,lips.y+(tiger?56.:32.))+e*.25;
          vec3 paper=textureLod(map,vec2(g.x/pixels.x,1.-g.y/pixels.y),0.).rgb;
          float closed=spot(vec2(e.x,e.y-5.+.011*e.x*e.x),vec2(31.,6.));
          rgb=mix(paper,ink,closed);
        }
      }
    }
    float width=lips.z;
    if((expression.x>0.||expression.z>0.5)&&abs(m.x)<width+5.&&m.y> -17.&&m.y<34.){
      vec2 g=vec2(lips.x+8.,lips.y+(tiger?56.:32.))+m*.17;
      vec3 paper=textureLod(map,vec2(g.x/pixels.x,1.-g.y/pixels.y),0.).rgb;
      float y=m.y-1.;
      if(expression.x>0.){
        float h=8.+16.*expression.x;
        vec2 uv=vec2(m.x/(width*.65), (y-8.)/h);
        vec3 inside=mix(vec3(.092,.012,.014),vec3(.82,.136,.121),spot(uv-vec2(.02,.89),vec2(.78,.58)));
        rgb=mix(paper,inside,spot(uv,vec2(1.)));
      }else{
        rgb=mix(paper,ink,spot(vec2(m.x,y-1.-.010*m.x*m.x),vec2(26.,5.)));
      }
      if(tiger&&m.y<2.&&abs(m.x)<3.)rgb=ink;
    }
    return rgb;
  }
`

export async function sheet(url){
  const map=await new T.TextureLoader().loadAsync(url.href)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const pixels=new T.Vector2(map.image.width,map.image.height)
  return function piece(parent,name,rect,start,ppu,opts={}){
    const [x,y,right,bottom]=rect,[ox,oy]=start
    const [ex,ey]=opts.end||[ox,oy+ppu]
    const length=Math.hypot(ex-ox,ey-oy),dx=(ex-ox)/length,dy=(ey-oy)/length
    const shape=new T.PlaneGeometry(1,1,16,24)
    const {position,uv}=shape.attributes,coords=[]
    // Some adjacent shapes on the sheet share a diagonal gutter.
    for(let i=0;i<uv.count;i++){
      const u=uv.getX(i),v=1-uv.getY(i),py=y+v*(bottom-y)
      const left=x+(opts.left?.(py)??0),end=right+(opts.right?.(py)??0)
      const px=left+u*(end-left)
      const across=(px-ox)*dy-(py-oy)*dx,along=(px-ox)*dx+(py-oy)*dy
      position.setXYZ(i,across/ppu,-along/ppu,0)
      coords.push(across/ppu,opts.end?along/length:v)
      uv.setXY(i,px/pixels.x,1-py/pixels.y)
    }
    shape.setAttribute('sheet',new T.Float32BufferAttribute(coords,2))
    const curl=new T.Vector2(),expression=new T.Vector4(),fist={value:0}
    const face=opts.face
    function bind(m,side){
      const stock=m.onBeforeCompile
      m.onBeforeCompile=(sh,renderer)=>{
        stock.call(m,sh,renderer)
        sh.uniforms.curl={value:curl}
        sh.vertexShader=bend+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+move)
          .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+light)
        sh.fragmentShader='varying vec2 stock;\n'+sh.fragmentShader
        let cut=''
        if(opts.joint){
          const end=opts.joint==='elbow'?1:0
          cut+=`if((stock.y-${end}.0)*${end?1:-1}.0>0.&&length(vec2(stock.x,(stock.y-${end}.0)*${(length/ppu).toFixed(5)}))>.139)discard;\n`
        }
        if(opts.joint==='wrist'){
          sh.uniforms.fist=fist
          sh.fragmentShader='uniform float fist;\n'+sh.fragmentShader
          cut+='if(stock.y>1.43-.697*fist)discard;\n'
        }
        if(side==='back')cut+='diffuseColor.rgb=vec3(.92,.694,.411);\n'
        if(face&&side==='front'){
          Object.assign(sh.uniforms,{pixels:{value:pixels},eyes:{value:new T.Vector4(...face.eyes)},lips:{value:new T.Vector4(...face.lips)},expression:{value:expression}})
          sh.fragmentShader=sh.fragmentShader.replace('void main() {',features+'\nvoid main() {')
          cut+='diffuseColor.rgb=feature(diffuseColor.rgb);\n'
        }
        sh.fragmentShader=sh.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n'+cut)
      }
      m.customProgramCacheKey=()=>['rod-sheet',side,!!face,opts.joint||'',opts.joint?length/ppu:0].join('/')
      return m
    }
    const material=()=>paperMaterial({map,side:T.DoubleSide,alphaTest:.54})
    const front=new T.Mesh(shape,bind(material(),'front'))
    front.name=name
    front.receiveShadow=front.castShadow=true
    front.customDepthMaterial=bind(new T.MeshDepthMaterial({map,alphaTest:.54,depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),'depth')
    const back=new T.Mesh(shape,bind(material(),'back'))
    back.position.set(.008,-.009,-.026)
    front.add(back)
    parent.add(front)
    return {mesh:front,curl,expression,fist,length:length/ppu}
  }
}
