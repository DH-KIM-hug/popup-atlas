// The prints are loose sheets from the original pop-up. Score each one
// along its own vertical grain. Keep the banks, the bends and the close
// planting in separate depth ranges, with a clear lane for the cast.
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,seed,cos,sin,pi} from './paper.js?v=tales29'
import {prints} from './woodcuts.js?v=tales29'
import {batch,tint} from './cardstock.js?v=tales29'
const sources={t:'forest_broadleaf',f:'forest_conifer',m:'meadow_field',b:'bushes_hedges',d:'small_decor',s:'stream_water',
  h:'village_houses',v:'village_props',p:'story_build_props',k:'korean_nature',j:'korean_village',a:'autumn',
  r:'spring_blossom',w:'winter_snow',c:'story_wc_decor',l:'story_hearth',g:'story_wg_room',u:'story_rp_room',e:'story_houses'}
let map,stock
export async function loadPrints(){
  map=await new T.TextureLoader().loadAsync(new URL('./woodcuts.webp?v=tales29',import.meta.url).href)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
}
const series=(prefix,list)=>list.map(n=>prefix+n)
const birch=series('t',[0,4,5,6,9,13,16,17,21,22,24])
const pine=series('f',[0,1,2,3,6]),pink=series('r',[0,1,2,3,4])
const copses=series('b',[1,2,4,5,6,7,9,10,11,13,18,19,25,26])
const flowers='m11 m12 m13 m14 d0 d1 d2 d4 d7 d18 d19 d28 m15 d6 m28'.split(' ')
const grass='m8 m9 m10 d10 d11 d12 d13 m15'.split(' ')
const country='k0 k1 k2 k3 k4 k6 k7 k8 j19 j21'.split(' ')
const garden='t3 r0 r2 r3 t15 t24 t6 t10 t19'.split(' ')
const bank='s0 s1 s2 s3 s4 s5 s6 s20 b12'.split(' ')
const straw='m0 m1 m8 m9 m10 m28'.split(' ')
const bough='a0 a1 a2 a3 a5 a6 a7'.split(' ')
const snow='w0 w1 w2 w3 w5'.split(' ')
const scrub='f15 f16 f17 f18 f19 f20 f24 f25 d15 d8 d9 d13'.split(' ')
const pick=(rand,array)=>array[Math.floor(rand()*array.length)]
const hash=id=>[...id].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,6671)
export function paperPlants(parent,title,mat){
  if(!stock){
    stock=paperMaterial({map,side:T.DoubleSide,alphaTest:.44,vertexColors:true})
    stock.alphaToCoverage=true
  }
  const xyz=[],uv=[],colors=[],faces=[]
  const {width:W,height:H}=map.image
  function add(key,x,y,z,h,angle=0,shade=1,w=0,bend=.037){
    const [u,v,tw,th]=prints[sources[key[0]]+'_'+key.slice(1)]
    const width=w||h*tw/th,thin=h<.42
    const strips=thin?1:4
    // A second, slightly lower, umber edge gives the stock its thickness.
    for(let back=thin?0:1;back>=0;back--){
      const start=xyz.length/3
      for(let i=0;i<=strips;i++){
        const a=i/strips,offset=(a-.5)*width,fold=bend*h*(1-4*(a-.5)**2)-back*Math.min(.026,h*.023)
        const c=shade*(.877+.145*sin((i+.43)*2.482))*(back?.33:1)
        for(const b of [0,1]){
          xyz.push(x+offset*cos(angle)+fold*sin(angle),y+h*b-back*.008,z-offset*sin(angle)+fold*cos(angle))
          uv.push((u+.44+a*(tw-.88))/W,1-(v+.44+(1-b)*(th-.88))/H)
          colors.push(c,c*(back?.72:.994),c*(back?.43:.954))
        }
        const k=start+2*i
        if(i<strips)faces.push(k,k+2,k+1,k+1,k+2,k+3)
      }
    }
  }
  function mount(){
    if(!faces.length)return null
    const g=new T.BufferGeometry()
    for(const [key,attr,n] of [['position',xyz,3],['color',colors,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(attr,n))
    g.setIndex(faces);g.computeVertexNormals();g.computeBoundingSphere()
    const mesh=new T.Mesh(g,stock)
    mesh.name=title
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
    return mesh
  }
  return {add,mount}
}
export function hedgerows(id,anchor,mat,story,season,spacing,flags){
  const {places,land}=story,{winter,river,crossing,meadow,village,upland}=flags
  const korean=land==='hanok'||land==='maple',royal=land==='rose',autumn=season==='maple'||land==='maple'
  const prairies=land==='plain',marsh=land==='marsh',pigs=id==='three_pigs'
  const grassColor=flags.color
  const t=winter?snow:autumn?bough:korean?country:royal?garden:upland?[...pine,...pine,'t16','t4']:marsh?['s15','t22','t4','r13']:land==='orchard'?['t1','t2','t10','t19','t24']:land==='cloud'?pink:birch
  const shrubs=winter?['w6','w7','w8','w14','w17','w20']:autumn?['a8','a9','a10','a12','a13','a22','a27']:korean?['k11','k12','j22','j23','j24']:royal?['b8','b20','b23','r5','r6','r14','b9']:copses
  const trail=winter?shrubs:autumn?[...shrubs,'a19']:marsh?bank:prairies?straw:upland?scrub:flowers
  const close=winter?shrubs:prairies?straw:marsh?bank:upland?[...grass,...scrub]:grass
  const r=seed(hash(id))
  const range=(min,max)=>min+(max-min)*r()
  const other=prefix=>pick(r,prefix)
  for(let i=-1;i<=places.length;i++){
    const pos=i*spacing,here=places[i],sign=i%2?1:-1
    const {add,mount}=paperPlants(anchor,'planting along '+(here||'the ridge')+' '+i)
    const b=batch(anchor,mat,'folded banks '+i)
    const put=(k,x,z,h,yaw=range(-.32,.32),c=1,y=.049)=>add(k,pos+x,y,z,h,yaw,c)
    function drift(x,z,rx,rz,c,level){
      const pts=[]
      for(let j=0;j<27;j++){
        const a=2*pi*j/27,k=.859+r()*.142
        pts.push([rx*k*cos(a),rz*k*sin(a)])
      }
      b.plane(pos+x,level,z,0,-pi/2)
      b.sheet(pts,0,c,.041)
    }
    // Stagger tree lines and leave an occasional air gap over the path.
    const rnd=range(-.56,.56)
    const horizon=prairies?2:meadow?4:upland?11:8
    for(let n=0;n<horizon;n++){
      const x=-4.16+spacing*(n+.14+r()*.72)/horizon
      const key=other(prairies?['k0','k1','k6']:n%4||korean||royal||winter||autumn?t:pine)
      put(key,x,-range(10.76,14.22),range(1.62,3.42)*(meadow?.62:1),range(-.56,.56),.768)
    }
    if(village&&i%2===0&&!['tower','castle','cottage'].includes(here)){
      put(other(winter?['w9','w10']:korean?['j0','j1','j2']:['h1','h2','h4','h13','h15']),rnd-2.17,-9.29,range(1.46,1.94))
    }
    for(let n=0;n<9;n++){
      const x=-4.11+(n+r()*.86)*.925
      if(i===crossing&&Math.abs(x-sign*1.55)<.87)continue
      const z=river?-8.38:-7.18
      const key=other(n%3||prairies?shrubs:t)
      put(key,x,z-r()*.59,(n%3||prairies?range(.45,.96):range(1.87,3.55)),range(-.32,.32),.89)
      if(river&&!winter){
        if(i===0&&pigs&&Math.abs(x+1.55)<.76)continue
        put(other(bank),x,-5.028-r()*.2,range(.25,.61))
        if(n%3===1)put(other(['s16','s22']),x,-5.53,range(.09,.19),0,1,.036)
      }
    }
    const front=i%2===0?1:-1
    for(const side of [-1,1]){
      const x=side*(3.55+.351*r()),z=-range(2.64,4.33)
      if(!(pigs&&i===1)&&(!meadow||i===places.length-1)&&!(id==='sun_wind'&&i<2)){
        const tree=other(pigs&&i===3?pine:upland&&side===front?birch:t)
        put(tree,x,z,range(2.55,4.04),-side*range(.07,.451))
      }
      // An irregular two-ply bank casts a broken line, leaving the road clear.
      const dz=-2.689+r()*.51
      drift(x,dz,range(1.23,1.825),range(.8,1.41),tint(grassColor,.78),.021)
      drift(x,dz,range(1.132,1.577),range(.69,1.26),tint(grassColor,.925),.054)
      const nursery=side===sign?trail:close
      for(let j=0;j<4;j++){
        // At sunset the right-hand plot carries a third cottage.
        // Leave its doorway clear all the way back to the rear wall.
        const border=pigs&&here==='brick'&&side===1
        const X=x+side*(.233-j*.49+r()*.307)
        if(pigs&&side===1&&X<3.167)continue
        put(other(shrubs),border?X+1.81:X,dz+.359+r()*.4,range(.411,.994),range(-.41,.41),1,.088)
        for(let n=0;n<3;n++)put(other(n?nursery:trail),(border?X+1.81:X)+range(-.323,.324),dz+range(.971,1.26),range(.154,.475),range(-.43,.41),1,.087)
      }
      // Near flowers pass below the figures, rather than through their feet.
      const verge=range(2.764,3.361)
      for(let n=0;n<9;n++){
        const X=side*(verge+range(-.644,.846)),Z=range(2.43,3.36)
        put(other(n%2?close:trail),X,Z,range(.243,.624),range(-.48,.43))
      }
      if(side===front&&!prairies)put(other(shrubs),side*3.79,3.67,range(.866,1.424))
    }
    const decor={
      cottage:winter?['w18','w15']:korean?['j7','j14']:['v5','v13'],stall:['v11','v7'],hill:['m24','m8'],
      barn:winter?['w13','w14']:['m6','m23'],mill:['v27','m3'],bakery:['v27','v11'],shop:['v15','v0'],
      straw:korean?['j7','k14']:['m3','m16'],tile:['k17','j7'],gate:korean?['j6','k22']:['v22','v0'],
      cabin:winter?['w18','w13']:['v17','f13'],village:korean?['k18','j6']:['v6','v0'],
      bridge:['s20','s3'],well:['v18','v20'],hay:['m5','m6'],fence:['m17','m20'],field:korean?['k14','k13']:['m3','m16'],
      brick:['p13','p17'],tower:['r5','b8'],garden:['m27','r16'],oak:['f14','f18'],maple:['a19','a22'],trail:['d24','f14']
    }[here]
    if(decor&&!prairies&&(!winter||decor[0][0]==='w')){
      put(decor[0],-2.613,-1.619,here==='brick'?.42:.731)
      put(decor[1],-3.174,-2.272,here==='shop'||here==='village'?1.75:1.052)
    }
    if(pigs&&here==='stall'){
      // The market carries what each brother will use on the next lot.
      for(let k=0;k<3;k++)put(['p0','p5','p8'][k],-1.16+1.186*k,-1.438,k===0?.867:.475)
    }
    if(pigs&&here==='straw')for(let k=0;k<10;k++)put(other(straw),-3.42+k*.417,-3.274+r()*.434,range(.706,1.164))
    mount()
    b.bind()
  }
}

// A separate hinge gets a separate piece of print. All of the pieces
// share one sampler so revealing the next course needs no image fetch.
export function veneer(parent,key,x,y,z,w,h,from=0,to=1){
  const [u,v,a,b]=prints[key],{width:W,height:H}=map.image
  const geo=new T.PlaneGeometry(w,h)
  const uv=geo.attributes.uv
  for(let j=0;j<4;j++)uv.setXY(j,(u+.2+(a-.4)*uv.getX(j))/W,1-(v+.2+(b-.4)*(1-from-(to-from)*uv.getY(j)))/H)
  if(!stock)paperPlants(parent,'')
  const material=paperMaterial({map,side:T.DoubleSide,alphaTest:.39})
  const part=new T.Mesh(geo,material)
  part.position.set(x,y+h/2,z)
  part.castShadow=part.receiveShadow=true
  parent.add(part)
  return part
}

// The side returns sit in front of the scored wall yet behind the cast.
// Tie the small objects to the particular room. A shelf travels with the
// room and never with the actor standing in front of it.
export function dress(parent,mat,id,land,width,plate,inside,snow){
  const {add,mount}=paperPlants(parent,'cutouts on the returns')
  const r=seed(hash(id+plate))
  const korean=land==='maple'||land==='hanok'
  if(!inside){
    const trail=/forest|trail|wood|path|clearing|yard|meadow|valley|lake|garden|grove|glade|pond|grass|field|hill|reeds|flower|snow|clover|summer|spring|stump/.test(plate)
    if(!trail||/bed|room|floor|tower|ceiling|door|table|corner|loft|shortcut|sky|tree_top/.test(plate))return
    const pool=snow||land==='frost'?['w6','w7','w8','w14']:land==='plain'?straw:land==='marsh'?bank:korean?['k12','a12','k11','j22','j24','d18']:land==='rose'?['b8','r6','r16','r14','d6']:land==='pine'||land==='woods'?scrub:flowers
    for(const side of [-1,1]){
      const x=width*(.417+.024*r())
      for(let j=0;j<7;j++)add(pick(r,pool),side*(x+.83*r()-.32),.089,1.16+r()*1.295,width*(.022+.053*r()),-side*.341)
    }
    mount()
    return
  }
  const kitchen=/kitchen|hearth|oven|brick_in/.test(plate)
  const palace=land==='rose'&&!kitchen&&!/cottage|tower/.test(plate)||/queen|ballroom|chapel|palace|guest/.test(plate)
  const workshop=id==='elves_shoemaker'||id==='kkultteok'
  const stairs=/chair|stair|floor|door|tower|cage|press|button|corner|road_hill/.test(plate)
  const silver=id==='kkultteok'||id==='red_car'
  const red=palace?'#893b46':korean?'#86382e':silver?'#50788b':'#814528'
  const brass=silver?'#abc3c3':'#e0a451'
  const b=batch(parent,mat,'woodwork and household objects')
  for(const d of [-1,1]){
    const k=width*.109
    const x=d*width*.485
    b.plane(x,.093,-.153,d*.133,0,k)
    // Hand-painted dado and turned brass pin on the upright.
    for(const side of [-1,1])b.box(side*.109-.013,.158,.102,.026,4.89,brass,.033)
    for(const h of [.248,.369,2.955,3.056,4.267]){
      b.box(-.178,h,.128,.356,.049,red,.092)
      b.box(-.159,h+.048,.121,.318,.022,brass,.066)
    }
    for(let j=0;j<4;j++){
      const y=1.343+j*.271
      b.sheet([[0,y-.116],[.084,y],[0,y+.12],[-.084,y]],.13,brass,.045)
      b.dot(0,y,.154,.037,red)
    }
    if(palace&&!stairs){
      // Two folds are gathered into one tie and split below the knot.
      for(let j=0;j<4;j++){
        const a=d*(.06-.101*j),h=1.511,w=.197+.038*j
        b.sheet([[a-w,5.21],[a+w,5.21],[a+.07,h],[a+.154,.121],[a,.082],[a-.075,h]],.152+.033*j,j%2?'#a23952':'#7d2641',.052)
        b.line(a,h+.123,a-.068*d,4.519,.153+.033*j,.023,'#cd7059')
      }
      b.box(-.398,1.477,.284,.687,.134,brass,.218)
      b.dot(-d*.217,1.536,.298,.111,'#ffd790')
      for(let j=-2;j<3;j++)b.line(-d*.217,1.521,-d*.217+j*.042,1.166,.317,.028,brass)
    }else if(korean&&!stairs){
      for(let j=0;j<4;j++)b.box(-.111+j*.066,3.184,.148,.022,.931,brass,.017)
      for(let j=0;j<5;j++)b.box(-.114,3.195+.226*j,.157,.246,.017,brass,.018)
    }else if(workshop){
      for(const h of [.532,2.83,3.211,4.194]){
        b.dot(0,h,.157,.068,brass)
        b.line(-.04,h+.018,.041,h-.02,.175,.018,red)
      }
    }
  }
  if(!stairs){
    const props=korean?['j7','j8']:kitchen?['g3','l5']:palace?['v15','v14']:workshop?[]:
      id==='night_before'||id==='nutcracker'?['v14','g12']:id==='red_car'?[]:/bed|kids|parents/.test(plate)?['g3','u6']:['g12','v14']
    if(id==='three_pigs')props[0]='l5'
    if(id==='goldilocks'&&/living/.test(plate))props[0]='g0'
    props.forEach((key,i)=>{
      const h=key==='g0'?2.04:key==='u6'?1.12:key==='l5'?.451:.611
      add(key,(i?1:-1)*width*(id==='three_pigs'?.485:.471),.066,-1.387,h*(width/9.7),(i?-.17:.17))
    })
  }
  b.bind()
  mount()
}
