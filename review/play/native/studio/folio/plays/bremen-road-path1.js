// All dimensions on the lane are measured from the centre of a playing
// area. The cast and the folded stock use these very same contact points.
import {pi,cos,sin,seed,group} from '../paper.js?v=tales29'
import {batch,tint,arch,oval,roof,sunburst,brass,umber,cream,bark,ivory,sides} from '../cardstock.js?v=tales29'
import {floor} from '../stage.js?v=tales29'

export const pins={
  cat:{x:1.34,y:2.09,z:-1.43},
  rooster:{x:2.72,y:2.66,z:-1.44},
  owl:{x:-2.24,y:3.13,z:-1.58},
  window:{x:2.64,y:3.15,z:-1.14}
}
const red='#ae4334',pine='#285243',slate='#4a5361',honey='#ffc859'
const meadow=['#99ad66','#a8bb52','#578340','#295743','#e2624f','#ffcf57']
const wood=['#698161','#6c9c72','#397366','#1f4545','#9188bf','#efbd72']

// Slate and terracotta tiles overlap at the lip of the eaves. Each roof
// has a ridge behind the facade, so the side and front read from the bend.
function roofTiles(b,x,z,w,h,rise,c){
  b.plane(x,h,z)
  b.sheet([[-w,0],[w,0],[w-.35,rise],[-w+.35,rise]],0,c,1.26)
  const n=Math.ceil(2*w/.354)
  for(let i=0;i<5;i++){
    const half=w-.07*i,step=2*half/n,low=i*rise/5
    for(let j=0;j<n;j++){
      const a=-half+j*step,d=.07*(1-2*j/n)
      const edge=-.07*i+.42
      b.sheet([[a,low],[a+.145*step,low-.046],[a+.79*step,low-.046],[a+step-.009,low],
        [a+step+d-.008,low+.218*rise],[a+d,low+.218*rise]],edge,
        tint(c,[1.1,.94,1.23,1.01,1.14][(3*j+i)%5]),.103)
    }
  }
  b.box(-w+.27,rise,.152,2*w-.54,.105,tint(c,.81),.26)
  b.box(-w,-.14,.334,2*w,.103,umber,.67)
}
function windowFrame(b,x,y,w,h,glass,frame=cream){
  b.box(x-w*.5-.092,y-.095,.056,w+.184,h+.19,umber,.135)
  b.box(x-w*.5,y,.091,w,h,glass,.049)
  for(const d of sides)b.box(x+d*.5*w-.039,y-.06,.133,.078,h+.112,frame,.064)
  b.box(x-.027,y,.147,.054,h,frame,.069)
  b.box(x-w*.5,y+h*.526,.144,w,.049,frame,.072)
  b.box(x-w*.633,y-.104,.229,w*1.266,.107,frame,.289)
}
function door(b,x,w,h){
  b.sheet(arch(x,0,w+.093,h+.117),.085,umber,.137)
  b.sheet(arch(x,0,w,h),.129,'#965031',.075)
  for(let i=-3;i<=3;i++){
    const X=i*w*.267
    b.box(x+X-.116*w,0,.139,.235*w,h-w+Math.sqrt(w*w-X*X)-.067,i%2?'#a96641':'#b47348')
  }
  for(const y of [.24,h-.456])b.box(x-w,y,.17,w*1.36,.073,slate,.061)
  b.dot(x+.54*w,h*.427,.175,.086,umber)
  b.dot(x+.54*w,h*.427,.182,.054,brass)
}
function vines(b,x,y,z,n,flower){
  for(let i=0;i<n;i++){
    const X=x+.061*sin(i*2.18),Y=y-i*.14
    b.line(X,Y,x+.061*sin((i+1)*2.18),Y-.14,z,.034,pine)
    const d=i%2?1:-1
    b.sheet([[X,Y],[X+d*.164,Y-.018],[X+d*.237,Y-.19],[X+d*.079,Y-.158]],z+.014,i%3?'#52834c':'#91a949',.028)
    if(i%4===2)flower(b,X-.06*d,Y-.087,z+.053,.096,'#f3846e')
  }
}
function mill(b,base,mat,ribbon,flower){
  // The wheel's bearings belong to the mill, even after the donkey leaves.
  b.plane(.76,.035,-2.25)
  b.box(-1.92,0,0,3.84,2.23,'#d8c6a4',2.17)
  for(let j=0;j<8;j++)for(let i=0;i<7;i++){
    const X=-1.9+i*.548+.251*(j%2)
    if(X>1.409)continue
    b.box(X,.267*j,.014,.526,.246,['#e4d6b9','#cdbda7','#e2cfb3','#efe0c2'][(i+2*j)%4],.061)
  }
  b.box(.781,2.62,-.497,.391,1.243,'#ad6344',.42)
  b.box(.717,3.827,-.46,.529,.131,umber,.49)
  door(b,-1.014,.425,1.739)
  windowFrame(b,.714,.909,.788,.827,honey,umber)
  for(const s of sides)b.box(.714+.651*s-.102,.898,.099,.204,.829,'#48776c',.086)
  vines(b,-.227,2.076,.187,13,flower)
  vines(b,1.641,2.031,.183,8,flower)
  roofTiles(b,.76,-2.25,2.111,2.23,1.148,red)
  b.plane(-3.19,.034,-2.106,.057)
  b.sheet(oval(0,.59,.642,.642,32),.04,'#a19483',.237)
  b.sheet(oval(0,.59,.542,.542,32),.072,'#cbbca2',.051)
  for(let i=0;i<12;i++){
    const a=i*pi/6
    b.line(.148*cos(a),.59+.148*sin(a),.518*cos(a+.17),.59+.518*sin(a+.17),.079,.018,'#938475')
  }
  b.dot(0,.59,.097,.105,umber)
  const channel=[[5.4,-13],[4,-8],[3.692,-3.542],[3.86,-1.792],[5.909,-1.465],[7.216,-5],[6.647,-9],[6,-12]]
  ribbon(b,channel,.973,.019,'#afac85','#958970')
  ribbon(b,channel,.773,.032,'#5babc2','#a3d9d0')
  for(const d of sides){
    b.plane(3.686,.035,-2.48)
    b.box(.543*d-.107,0,0,.214,1.281,bark,.503)
    b.box(.543*d-.128,1.252,.094,.256,.117,umber,.647)
  }
  const axle=group(base,3.689,1.145,-2.017)
  axle.rotation.y=-.329
  const blades=batch(axle,mat,'twelve buckets on one axle')
  for(let j=0;j<12;j++){
    const a=j*pi/6,c=cos(a),s=sin(a),X=cos(a+pi/6),Y=sin(a+pi/6)
    for(const z of [.175,-.186]){
      blades.line(0,0,c*.954,s*.954,z,.084,bark)
      blades.sheet([[c,s],[X,Y],[.866*X,.866*Y],[.866*c,.866*s]],z+.014,'#75422c',.068)
    }
    blades.sheet([[c*.939-s*.087,s*.939+c*.087],[c*.939+s*.087,s*.939-c*.087],
      [c*1.084+s*.077,s*1.084-c*.077],[c*1.084-s*.077,s*1.084+c*.077]],.157,'#b87342',.384)
    blades.dot(.926*c,.926*s,.198,.027,brass)
  }
  blades.sheet(oval(0,0,.184),.218,umber,.581)
  blades.dot(0,0,.23,.082,brass)
  blades.bind()
  return axle
}
function wall(b,x,y,r,flower){
  const p=pins.cat,top=p.y-y
  b.plane(x+p.x,y,p.z+.274)
  for(let j=-4;j<=4;j++){
    const X=.684*j,H=top-.135*Math.max(0,Math.abs(j)-1),w=.668
    b.box(X-.333,0,-.052,w,H-.138,'#958777',.45)
    for(let i=0;i<6;i++){
      const h=(H-.158)/6,a=X-.335+r()*.013
      const c=['#b3a898','#c8b9a5','#a89d94','#cdb9a1'][Math.floor(r()*4)]
      b.box(a,i*h,.018,w,h-.022,c,.105)
      if((i+j)%2)b.box(a+.253,i*h,.026,.016,h-.01,'#867970')
      if(r()<.43)b.line(a+.38,i*h+.095,a+.51,i*h+.086,.029,.019,'#d9c5ad')
    }
    b.box(X-.337,H-.159,.063,.676,.159,'#a27456',.684)
    b.box(X-.337,H-.046,.072,.676,.046,'#dfa571',.714)
    if(j%2===0&&j)vines(b,X,H-.056,.094,4+Math.abs(j*2),flower)
  }
}
function roost(b,x,y,flower){
  const p=pins.rooster,h=p.y-y
  b.plane(x+p.x,y,p.z-.323)
  b.box(-1.937,0,0,3.874,h-.27,'#f3d8a6',1.912)
  b.sheet(roof(0,h-.27,1.938,1.425),-.118,'#ecbd89',1.849)
  b.box(.816,h+.245,-.634,.391,.938,'#9b5946',.366)
  b.box(.786,h+1.16,-.549,.474,.099,umber,.45)
  door(b,.688,.46,1.889)
  windowFrame(b,-.83,.884,.764,.947,honey,umber)
  for(const d of sides)b.line(d*1.936,1.484,d*.998,h-.394,.07,.092,bark)
  for(const j of [-1.88,-.156,1.88])b.box(j-.052,0,.086,.104,h-.132,bark,.136)
  vines(b,-1.637,h-.183,.177,9,flower)
  roofTiles(b,x+p.x,p.z-.435,2.126,h-.149,1.167,'#99543d')
  b.plane(x+p.x,p.y,p.z)
  b.box(-2.177,-.176,.244,4.354,.176,'#984836',.621)
  for(let j=-7;j<=7;j++)b.box(.29*j-.141,-.108,.262,.281,.108,'#cf7046',.058)
}
function cottage(b,x,y,flower){
  const p=pins.window,h=p.y-y
  b.plane(x+p.x,y,p.z-.238)
  b.box(-2.977,0,0,4.943,4.604,'#b3a797',2.054)
  for(let i=0;i<29;i++){
    const X=-2.851+4.178*((i*17)%41)/41
    b.box(X,.157+(i%11)*.39,.021,.54,.214,i%2?'#a79789':'#ceba9d',.057)
  }
  b.box(-3.02,0,.068,5.027,.248,'#726963',.27)
  door(b,-1.829,.508,2.121)
  windowFrame(b,0,h,1.382,1.303,'#ffdc89')
  for(const s of sides){
    b.box(s*1.067-.205,h,.176,.41,1.36,'#517064',.154)
    for(let i=0;i<6;i++)b.box(s*1.067-.17,h+.09+i*.209,.189,.338,.055,'#76907a',.026)
  }
  vines(b,1.684,4.304,.229,20,flower)
  vines(b,-2.73,4.298,.229,13,flower)
  roofTiles(b,x+p.x-.508,p.z-.4,2.749,4.687,1.335,'#804838')
}

function branch(b,x,y){
  const owl=pins.owl,X=x+owl.x
  b.plane(X,y,owl.z-.139)
  const H=owl.y-y
  b.sheet([[-1.4,0],[-1.216,.473],[-1.146,4.332],[-.914,5.863],[-.57,5.993],[-.779,3.171],[-.726,1],[-.331,0]],.14,'#744432',.382)
  b.line(-.95,2.64,-1.929,3.79,.129,.229,umber)
  b.line(-1,3.65,.391,4.874,.156,.149,bark)
  b.line(-.886,2.224,.14,H-.102,.189,.177,bark)
  b.box(-.984,H-.174,.321,1.945,.174,'#96623f',.377)
  b.box(.489,H-.227,.348,.586,.164,'#96623f',.388)
  b.line(.937,H-.136,1.442,H+.267,.151,.093,bark)
  for(let i=0;i<11;i++){
    const a=.778*i
    b.sheet(oval(1.333+.382*cos(a),H+.44+.184*sin(a),.198,.169,9),.074+i*.011,i%2?pine:'#55854d',.043)
  }
}
export function road(H,base,mat,{tree,plant,ribbon,flower,ridge,crown,spacing}){
  const r=seed(7904),y=floor-.035,end=spacing*6
  const b=batch(base,mat,'the mill race, lane, orchard and forest')
  b.plane(0,-.011,0,0,-pi/2)
  b.box(-34,-25,0,end+69,61,'#91a655',.232)
  for(const [i,col] of ['#8b9fc6','#a5b3bc','#779b83','#819e51','#c1b467'].entries())
    ridge(b,end/2+3*i,1.581-i*.309,-23+i*2.73,72,5.046-i*.814,col,r)
  for(let i=0;i<44;i++){
    const x=-13+1.82*i
    tree(b,x,-10-r()*2,.385+.763*r(),i%3||x>37?'fir':'oak',x>37?wood:meadow,r)
  }
  b.plane(0,0,-14.86)
  for(let i=0;i<10;i++){
    const x=i*6.391-13,h=3.91+1.622*r()
    for(let j=-2;j<=2;j++)b.sheet(oval(x+j*.562,h,.773,.639-.192*Math.abs(j)),j*.018,ivory,.042)
  }
  const path=[[-22,.204],[-8,.419],[-1,.884],[2,.925],[5.315,.369],[8.36,.468],
    [13.9,.848],[17,.325],[20.7,.771],[25,.348],[29,1.216],[33,.313],[37,.446],
    [41,.098],[45,-.293],[50,.112],[54,1.311],[63,-.031]]
  ribbon(b,path,3.472,.042,'#e6c393','#ca9f71')
  ribbon(b,[[6.621,-1.269],[8.342,-2.549],[10.844,-4.571],[8.311,-7.435],[12.614,-10.91]],1.289,.026,'#dec593','#a59665')
  for(const x of [32,34.3,35.8]){
    b.plane(x,.097,-8.513)
    b.box(-.575,0,0,1.149,.733,cream,.621)
    b.sheet(roof(0,.684,.708,.586),.09,red,.791)
    b.box(-.137,0,.035,.274,.451,umber)
  }
  // Shadow cuts, scattered petals and wheel tracks stay on the ground.
  b.plane(0,.046,0,0,-pi/2)
  for(let i=0;i<693;i++){
    const x=-8+r()*(end+17),z=r()*6-2.261
    if(Math.abs(z-.466)<.954)continue
    b.dot(x,-z,0,.032+.098*r(),z>2.81?'#698844':i%2?'#c39c69':'#fae4b2',.012+.019*r(),6)
  }
  b.bind()
  const ink=mat.clone()
  ink.emissive.set('#ffca69')
  const glass=batch(base,ink,'the four lit panes')
  const p=pins.window
  glass.plane(end+p.x,p.y-.035,p.z-.134)
  for(const d of sides)for(let i=0;i<2;i++)glass.box(d<0?-.648:.042,i?.729:.018,.003,.607,i?.569:.63,'#ffe2a5')
  const light=glass.bind()
  light.castShadow=false
  const sky=batch(base,ink,'the moon above the firs')
  sky.plane(spacing*5+5.34,4.351,-9.158)
  sky.sheet(oval(0,0,.671,.671,40),.031,'#ffeca9',.078)
  for(let i=-10;i<=14;i++){
    if(!i)continue
    sky.sheet(sunburst(.78*i,1.095*sin(.644*i)+.315,.052+.062*r(),4),.045,ivory)
  }
  const skyLight=sky.bind()
  skyLight.castShadow=false
  const sundisk=batch(base,ink,'sunset over the meadow')
  sundisk.plane(spacing*4-.784,3.212,-10.311)
  sundisk.sheet(oval(0,0,.788,.788,48),0,honey,.064)
  const sun=sundisk.bind()
  sun.castShadow=false
  // The first pool of light seen by the rooster is already on this path.
  const guide=batch(base,mat,'a trail lamp beside the cottage')
  guide.plane(5*spacing+5.371,2.131,-2.474)
  guide.box(-.263,-2.137,0,.102,2.518,umber,.114)
  guide.box(-.292,.293,.031,.517,.079,bark,.117)
  guide.box(-.135,-.173,.088,.27,.314,umber,.189)
  guide.sheet(roof(0,.15,.201,.165),.112,slate,.283)
  guide.bind()
  const wick=batch(base,ink,'lamp through the trees')
  wick.plane(5*spacing+5.371,2.131,-2.351)
  wick.box(-.096,-.114,.011,.192,.224,honey)
  const wickLight=wick.bind()
  wickLight.castShadow=false
  let axle
  for(let i=0;i<=6;i++){
    const x=spacing*i,pal=i>=5?wood:meadow
    const f=batch(base,mat,'mill lane '+i)
    if(i===0)axle=mill(f,base,mat,ribbon,flower)
    if(i===2)wall(f,x,y,r,flower)
    if(i===3)roost(f,x,y,flower)
    if(i===5)branch(f,x,y)
    if(i===6)cottage(f,x,y,flower)
    const trees=i>=5?8:i===4?2:4
    for(let j=0;j<trees;j++){
      const a=x-4+8*j/trees
      const fir=i>=5||j===2
      if(i===2&&j>=3||i===4&&j===1||i===5&&j>5||i===6&&j<2)continue
      tree(f,a,-4.12-r()*3.427,.559+r()*.814+(i>=5?.547:0),fir?'fir':'oak',pal,r)
    }
    if(i<5)for(const d of sides){
      const u=i===3?-2:0
      f.plane(x+u+d*3.543,.04,-3.586,.134*d)
      for(const h of [.304,.613])f.box(-1.081,h,.127,2.162,.079,'#ac673b',.086)
      for(let j=-2;j<=2;j++)f.box(j*.484-.055,0,.062,.11,.717+.237*r(),bark,.163)
    }
    for(let j=0;j<23;j++){
      const a=x-4.16+8.32*(j+.65*r())/23,front=j%5===0
      const z=front?2.78+r()*1.096:-1.359-r()*1.666
      const k=(front?.218:.318)+r()*(front?.226:.537)
      if(!front&&((i===1&&Math.abs(a-x+1.152)<1.15)||(i===6&&Math.abs(a-x-.81)<.865)||(i===0&&a>x-1.343)))continue
      plant(f,a,z,k,pal,r,i>4||j%4===1?'grass':i===3?'grain':'leaf')
    }
    if(i>=5||i===4)for(let j=0;j<14;j++){
      const a=x-3.784+8.136*r()
      f.plane(a,0,-3.891+.537*r())
      crown(f,0,.27,0,.483+.444*r(),.483+.478*r(),pal[j%2+1],r,7)
    }
    if(i===0||i===1)for(let j=0;j<6;j++){
      const X=x-4.54+j*.393,h=1+r()*.505
      f.plane(X,.01,-2.811+.488*r())
      f.line(0,0,.086,h,.026,.049,pine)
      for(let k=0;k<11;k++)f.dot(.086+.158*cos(2*pi*k/11),h+.158*sin(2*pi*k/11),.03,.084,honey)
      f.dot(.086,h,.042,.128,umber)
    }
    f.bind()
  }
  return {near:[],tick(t,night){
    axle.rotation.z=-.412*t
    light.visible=skyLight.visible=wickLight.visible=night
    sun.visible=!night
  }}
}
