import {T,pi,tau,sin,cos,group,dot,ball,box,cyl,stick,line,lathe,batch,shade,flower,food,cream,red,dark,gold,leaf,seed} from './forms.js'
const wood=0x93502d, oak=0x72371f, light=0xd38547, blue=0x578981,sky=0x95d5df, violet=0x966cad
const dyes=[0xfff1c3,0xffbd29,0xef5345,0x7a87cc,0xffafd0]
const pick=(r,list)=>list[Math.floor(r()*list.length)]
function tree(p,r,x,z,h){
  const a=group(p,x,0,z);a.scale.setScalar(h/5)
  const tilt=r()-.5
  for(let i=0;i<6;i++){
    const k=i*tau/6
    stick(a,oak,.13,[0,.51,0],[.65*sin(k),0,.65*cos(k)])
  }
  stick(a,0x78432c,.343,[0,-.1,0],[tilt,3.1,0])
  for(let i=0;i<9;i++){
    const k=i*tau/9
    stick(a,i%3?0x87472b:0x613723,.029,[.333*sin(k),0,.333*cos(k)],[tilt+.333*sin(k),3,.333*cos(k)])
  }
  for(let j=-1;j<=1;j++){
    const x=tilt+j*1.06,y=4.12+r()-.59*Math.abs(j)
    stick(a,0x673828,.219,[tilt*.72,2.05,0],[x,y,0])
    for(let k=0;k<6;k++)dot(a,pick(r,[0x377654,0x609339,0x869d33,0x236450]),x+.69*sin(k),y+.51*r(),.65*cos(k),.9+r()*.32,.85,.95)
  }
  shade(a,0,0,1.39,.89)
}
function bush(p,r,x,z,k){
  for(let j=0;j<9;j++){
    const a=tau*j/9
    dot(p,pick(r,[0x5e933d,0x357347,0x7da83b,0x356643,0x9cb937]),x+.29*k*sin(a),.28*k,z+.26*k*cos(a),.15*k,(.29+r()*.27)*k,.16*k).rotation.set(.73*cos(a),0,-.76*sin(a))
  }
}
function mushroom(p,x,z,k){
  const a=group(p,x,0,z);a.scale.setScalar(k)
  dot(a,cream,0,.164,0,.099,.205,.092)
  ball(a,0xe34420,0,.345,0,.224,.137,.214)
  for(let i=0;i<7;i++)dot(a,cream,.148*sin(i),.438,.149*cos(i),.036)
  dot(a,cream,0,.477,0,.044)
}
function windowFrame(p,x,y,z,w,h,inside){
  const a=group(p,x,y,z)
  box(a,sky,0,0,0,w,h,.072)
  for(let i=0;i<5;i++)dot(a,i%2?0x7aab61:0x4f894a,w*(i-2)*.198,-h*.277,.032,w*.109,h*(.22+i%2*.16),.024)
  for(let s of [-1,0,1]){
    box(a,cream,s*w/2,0,.088,.078,h,.115)
    box(a,cream,0,s*h/2,.088,w+.08,.083,.115)
  }
  box(a,light,0,-h/2-.062,.111,w+.34,.127,.301)
  if(inside){
    stick(a,oak,.04,[-w*.77,h/2+.136,.217],[w*.77,h/2+.136,.217])
    for(let s of [-1,1]){
      const curtain=group(a,s*w*.537,0,.237)
      lathe(curtain,inside===1?0xe68b48:violet,[[-h*.679,.255,.135],[-.246,.116,.111],[h/2+.12,.303,.153]],.091)
      cyl(curtain,cream,0,-.232,0,.143,.098,.14)
    }
  }else for(let i=-3;i<=3;i++)flower(a,i*.123,-h/2,.22,.19+.087*(i%2),dyes[(i+5)%5])
}
function cottage(p){
  const a=group(p,0,0,-2.45)
  box(a,0xffdd96,0,1.494,-1.6,5.62,2.988,3.2)
  for(let s of [-1,1]){
    box(a,oak,s*2.731,1.511,.015,.21,3.02,.238)
    windowFrame(a,s*1.801,1.501,.059,.947,1.075,0)
    box(a,oak,s*.847,1.053,.031,.159,2.11,.232)
    const roof=group(a,0,4.759,-1.596)
    roof.rotation.z=-s*.556
    box(roof,oak,s*1.971,0,0,4.036,.192,4.43)
    for(let i=0;i<10;i++)for(let j=0;j<11;j++){
      const tile=group(roof,s*(.17+i*.392),.19,j*.403-2.016)
      box(tile,[0xb54e24,0xc55524,0xda692e,0xe27930][(i*3+j*7)%4],0,0,0,.491,.153,.398)
      dot(tile,0xe58539,s*.211,-.011,0,.137,.083,.198)
    }
    box(roof,0x783627,s*1.967,.03,2.255,4.049,.266,.14)
    for(let i=0;i<13;i++)dot(roof,cream,s*(i+.5)*.314,-.107,2.231,.157,.137,.05)
  }
  for(let i=0;i<18;i++)box(a,0xf4c478,0,2.925+.101*i,-1.57,5.64-i*.31,.11,3.182)
  box(a,oak,0,2.873,.031,5.61,.151,.156)
  cyl(a,blue,0,3.59,.054,.331,.114,.331).rotation.x=pi/2
  for(let i=0;i<16;i++)dot(a,cream,.332*cos(tau*i/16),3.59+.332*sin(tau*i/16),.126,.081)
  box(a,cream,0,3.59,.128,.613,.061,.072);box(a,cream,0,3.59,.128,.061,.614,.072)
  box(a,0xb95736,-1.86,3.841,-2,.54,1.635,.563)
  box(a,cream,-1.86,4.643,-2,.67,.163,.677)
  ball(a,oak,0,2.014,.021,.93,.789,.147)
  box(a,0x3c2122,0,1.011,.019,1.629,2.043,.085)
  ball(a,0x3c2122,0,2.007,.088,.804,.684,.083)
  const door=group(p,-.803,0,-2.303)
  ball(door,blue,.803,2.011,0,.804,.649,.081)
  for(let i=0;i<8;i++)box(door,i%2?blue:0x507a76,.104+i*.2,1.039,.031,.196,2.077,.118)
  ball(door,gold,1.359,1.048,.186,.096)
  for(let i=0;i<15;i++)dot(door,i%4?leaf:red,.81+.231*sin(tau*i/15),1.681+.257*cos(tau*i/15),.143,.082)
  batch(door)
  return door
}
export function outdoors(scene,yard){
  const p=group(scene),a=group(p),r=seed(yard?408:104)
  box(a,0x96b449,0,-.097,0,70,.18,56)
  for(let i=0;i<19;i++){
    const x=i*2.31-21
    dot(a,i%2?0x619a83:0x76a786,x,0,-16-r()*5,6,3+r()*5,5)
    for(let j=0;j<3;j++)dot(a,0xfff6da,x+.92*j,6.58+sin(i*34)*2+r(),-16,1.4,.612,1)
  }
  for(let i=0;i<43;i++){
    const x=i*.77-16
    for(let j=0;j<4;j++)dot(a,j%2?0x276652:0x377c53,x,1.91+.791*j,-9.31+sin(i)*2,1.56-j*.31,1.62,1.49-j*.264)
    if(i%3===0&&(!yard||Math.abs(x)>4))tree(a,r,x,-4.71-r()*1.2,4.7+r()*2)
  }
  for(let i=0;i<120;i++){
    const x=r()*32-16
    if(!yard||Math.abs(x)>3.31)bush(a,r,x,-2.82-r()*2.57,.83+r()*.946)
  }
  const path=yard?group(a,0,0,2):group(a)
  if(yard)path.rotation.y=pi/2
  box(path,0xe8b56d,0,-.03,0,34,.071,2.475)
  for(let i=0;i<150;i++){
    const x=r()*32-16,z=r()*2.363-1.16
    dot(path,pick(r,[0xffda93,0xd19956,0xf3c784]),x,.006,z,.038+r()*.128,.009,.037+r()*.073)
    dot(path,0xe8b56d,x,0,Math.sign(z)*1.22,.475,.01,.105+r()*.231)
  }
  const door=yard?cottage(p):null
  if(!yard){
    tree(a,r,2.66,-1.432,5.326)
    for(const x of [-10,-6,7,12])tree(a,r,x,-1.7,5.07)
  }else for(let s of [-1,1])tree(a,r,s*4.09,-1.771,5.9)
  for(let i=0;i<162;i++){
    const x=r()*22-11,z=(r()<.57?-1:1)*(1.56+r()*2.48)
    if(yard&&Math.abs(x)<1.7)continue
    if(i%3===0)bush(a,r,x,z,.41+r()*.63)
    for(let j=0;j<3;j++)flower(a,x+r()*.324,z<0?0:-.046,z+r()*.195,.18+.28*r(),pick(r,dyes)).rotation.z=r()-.5
    if(i%10===0)mushroom(a,x-.211,z,.62+r()*.613)
  }
  for(let i=0;i<380;i++){
    const x=r()*28-14,z=(r()<.52?-1:1)*(1.41+r()*2.47)
    if(yard&&Math.abs(x)<1.6)continue
    dot(a,pick(r,[0x669134,0x8aa838,0xc8cd48]),x,.059,z,.035,.138+r()*.09,.043).rotation.z=r()*1.3-.65
  }
  if(yard)for(const s of [-1,1])for(let i=0;i<14;i++){
    const x=s*(1.64+r()*1.42),z=-2.08+r()*.98
    bush(a,r,x,z,.67)
    flower(a,x,0,z,.464+r()*.47,pick(r,dyes)).rotation.z=r()-.5
  }
  if(!yard)for(let i=0;i<30;i++){
    const x=(i%2?1:-1)*(15+r()*6)
    dot(a,i%2?0x5d9772:0x75976a,x,0,r()*14-8,4,3.21,2.017)
  }
  batch(a)
  const motes=group(p)
  for(let i=0;i<72;i++)dot(motes,0xfff6a1,r()*19-9,r()*5,r()*6-3,.011+r()*.016)
  batch(motes)
  return {p,door,update(t){motes.position.set(.32*sin(t),.24*sin(t*.72),.14*cos(t))}}
}
function cupboard(p){
  const x=-2.432,z=-1.694
  const frame=group(p,x,0,z)
  box(frame,0x432327,0,1.356,-.502,2.03,2.712,.153)
  for(let s of [-1,1])box(frame,wood,s*1.01,1.366,0,.146,2.732,1.12)
  for(let y of [.115,2.683])box(frame,oak,0,y,0,2.29,.181,1.262)
  ball(frame,wood,0,2.705,0,1,.273,.438)
  dot(frame,gold,0,2.768,.444,.081)
  batch(frame)
  return [-1,1].map(s=>{
    const door=group(p,x+s*.958,.166,z+.557)
    box(door,wood,-s*.469,1.211,0,.926,2.417,.126)
    box(door,oak,-s*.47,1.211,.063,.697,2.153,.062)
    box(door,light,-s*.47,1.211,.077,.624,2.068,.076)
    ball(door,gold,-s*.813,1.165,.166,.081)
    return batch(door)
  })
}
function bed(p){
  const b=group(p,2.045,0,-.91)
  for(let s of [-1,1]){
    box(b,wood,s*1.402,.541,0,.123,s>0?1.821:.922,1.492)
    for(let k of [-1,1]){
      const h=s>0?1.792:1.042
      cyl(b,oak,1.389*s,h/2,k*.731,.077,h,.077);ball(b,light,1.389*s,h,k*.731,.11)
    }
  }
  box(b,oak,0,.424,0,2.88,.292,1.491)
  box(b,cream,0,.62,0,2.74,.283,1.481)
  ball(b,cream,.877,.87,0,.566,.292,.711)
  const quilt=group(p,1.702,.731,-.886)
  for(let i=0;i<6;i++)for(let j=-2;j<=2;j++){
    const y=.44-j*j*.065
    ball(quilt,(i+j)%2?0xab83c1:0xffd5c1,(i-2.5)*.33,y,j*.306,.26,.174,.264)
  }
  for(let i=0;i<6;i++)box(quilt,i%2?0xab83c1:0xffd5c1,(i-2.5)*.33,-.03,.753,.332,.457,.075)
  ball(quilt,cream,.928,.191,.012,.141,.435,.841)
  batch(b);quilt.userData.frame=b;return batch(quilt)
}
export function interior(scene,kitchen){
  const p=group(scene),a=group(p),r=seed(123)
  for(let j=0;j<25;j++)box(a,pick(r,[0xc88553,0xd19562,0xd99863]),0,-.072,j*.49-3,24,.144,.485)
  box(a,0xffdfa6,0,2.71,-3.041,21,5.643,.203)
  box(a,oak,0,.182,-2.889,21,.364,.142)
  box(a,light,0,1.111,-2.926,21,.092,.121)
  for(let j=0;j<8;j++)for(let i=-12;i<=12;i++){
    const x=(i+j%2*.5)*.617,y=j*.531+1.423
    dot(a,0xea9b71,x,y,-2.928,.047,.073,.028)
    for(let s of [-1,1])dot(a,0xa4aa6b,x+s*.051,y-.071,-2.931,.031,.056,.024).rotation.z=-s*.76
  }
  windowFrame(a,kitchen?1.556:-.24,2.003,-2.768,1.89,1.633,kitchen?1:2)
  const doors=kitchen?[]:cupboard(p),quilt=kitchen?null:bed(p)
  const shelf=group(a,kitchen?-1.705:2.571,0,-2.726)
  for(let j=0;j<(kitchen?2:1);j++){
    const y=kitchen?1.664+j*.844:2.431
    box(shelf,oak,0,y,0,2.511,.112,.448)
    for(let i=-2;i<=2;i++){
      const x=i*.448
      if(i<1){
        const jar=group(shelf,x,y+.064,0)
        lathe(jar,[blue,light,0xd65328][i+2],[[0,.12],[.186,.181],[.281,.113],[.38,.109]])
        cyl(jar,cream,0,.384,0,.124,.042,.124)
        if(!i)for(let k=-1;k<=1;k++)flower(jar,0,.361,0,.301,dyes[k+1]).rotation.z=k*.591
      }else{
        ball(shelf,cream,x,y+.298,0,.225,.225,.052)
        ball(shelf,blue,x,y+.298,.046,.161,.161,.018)
        ball(shelf,cream,x,y+.298,.061,.131,.131,.011)
      }
    }
  }
  if(kitchen){
    box(a,0xe2a559,-1.867,.54,-2.376,3.11,1.08,.848)
    box(a,oak,-1.867,1.125,-2.376,3.27,.135,.965)
    for(let i=0;i<4;i++){
      box(a,cream,-2.99+i*.761,.565,-1.929,.72,.952,.088)
      ball(a,wood,-2.99+i*.761,.814,-1.857,.054)
    }
  }
  for(let i=0;i<5;i++)dot(a,[oak,cream,0xb7422a,0xe2a052,0xbb462b][i],0,.012+i*.003,.2,2.347-i*.183,.012,1.514-i*.124)
  batch(a)
  const table=group(p,0,0,.204)
  cyl(table,oak,0,.464,0,.233,.936,.233)
  cyl(table,wood,0,.115,0,.732,.141,.555)
  cyl(table,cream,0,.976,0,1.191,.133,.718)
  for(let i=0;i<31;i++)dot(table,cream,1.119*sin(tau*i/31),.929,.69*cos(tau*i/31),.121,.126,.064)
  for(let i=-1;i<=1;i++){
    const x=i*.714
    cyl(table,blue,x,1.069,.112,.234,.042,.201)
    cyl(table,cream,x,1.089,.112,.192,.023,.17)
    const item=food(table,i+1);item.position.set(x,i===0?1.11:1.201,.129)
    item.scale.setScalar(1.23)
  }
  ball(table,blue,.361,1.251,-.183,.192,.213,.183)
  cyl(table,cream,.361,1.443,-.183,.137,.033,.137)
  dot(table,blue,.361,1.491,-.183,.051)
  stick(table,blue,.061,[.261,1.194,-.171],[.057,1.381,-.167])
  batch(table)
  return {p,doors,quilt,table}
}
