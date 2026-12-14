// Four independent stages, measured against wc_bg_street, wc_bg_shop_front,
// wc_bg_kitchen and wc_bg_rooftops_lb. Local coordinates run up from the sill.
// One drawing unit = 100 units on the 928 × 522 elevation.
import {printCard} from 'papercraft/lib/paperkit-2d.js'
import {paperMaterial} from 'papercraft/lib/paperkit-3d.js'
import {T,paint,group,block,disk,trim,rect,soft,petal,cut,seed,pi,sin,cos,sides,ease} from './paper.js?v=tales12b'
import {lightCue} from './lighting.js?v=tales12b'
import {plates} from './plates.js?v=tales12b'
// Use a finer sheet on wide dark cards. Otherwise a single fibre on the
// 22-unit floor prints at the size of a thumb rather than a thread.
function board(p,x,y,z,w,h,c,draw){
  const path=rect(w,h)
  if(w<4)return cut(p,path,c,draw,x,y,z,{pxPerUnit:133,edgeColor:c,thickness:.032,edgeWidth:.009})
  const paper=p.userData.stock
  const {canvas,box}=printCard(path,{sheet:paper.sheet,paint:paint(c,draw),pxPerUnit:Math.min(126,1312/w),bleed:c,tooth:.105})
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.repeat.set(1/box.w,1/box.h);map.offset.set(-box.x0/box.w,-box.y0/box.h)
  const mat=paperMaterial({map,normalMap:paper.normalMap,normalScale:.43,side:T.DoubleSide})
  return cut(p,path,c,null,x,y,z,{materials:[mat,mat],thickness:.028})
}
const patch=(p,x,y,z,path,c,draw,yaw=0,ppu=146)=>{
  const m=cut(p,path,c,draw,x,y,z,{pxPerUnit:ppu,edgeColor:c,thickness:.035,edgeWidth:.009})
  m.rotation.y=yaw
  return m
}
const night='#1f294e',tile='#713e74',lintel='#784532',brass='#f7b347',milk='#ffe5ad',clay='#db7545',ink='#312439',plum='#542b55'
const arch=(r,h)=>[[-r,0],[r,0],...Array.from({length:21},(_,j)=>[r*cos(j*pi/20),h-r+r*sin(j*pi/20)])]
const white=new T.Color('#fff')
const glow=(card,k=.54)=>{
  card.traverse(m=>{
    if(!m.isMesh)return
    for(const mat of [m.material].flat()){
      mat.emissive.set(0xffffff)
      mat.emissiveMap=mat.map
      mat.emissiveIntensity=k
    }
  })
  return card
}
function stars(g,z,n=68){
  const random=seed(1625)
  const sky=board(g,4.64,-1.54,z,12,6.51,night,(o,a,r)=>{
    for(let i=0;i<n;i++){
      const x=random()*11-5.5,y=random()*3.6+2.02
      o(milk,x,y,.014+random()*.015)
      if(i%4===0){
        a(milk,petal(4,x,y,.073,.078,.383))
      }
    }
  })
  glow(sky,.29)
}
function moon(g,x,y,r,high=false){
  const colors=high?['#45589b','#829adc','#cca6c9','#ffc45a','#ffe7aa']:['#eca044','#ffe7aa']
  colors.forEach((c,i)=>{
    const k=r*(1+.175*(colors.length-1-i))
    glow(disk(g,x,y,-.96+i*.069,k,k,c),i===colors.length-1?.86:.31)
  })
}
function bats(g,points,strings=false){
  const outline=[[0,-.036],[.067,.044],[.144,.061],[.243,-.014],[.178,-.03],[.146,-.081],[.089,-.069],[.043,-.118],[0,-.082]]
  const bat=[...outline,...outline.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
  return points.map(([x,y,z,d])=>{
    if(strings)trim(g,x,y+.162,z,.01,.343,ink)
    const m=patch(g,x,y,z+.023,bat,'#261c31')
    m.rotation.z=d
    return m
  })
}
function pumpkin(p,x,y,z,s){
  const g=group(p,x,y,z);g.scale.setScalar(s)
  trim(g,.012,.273,0,.052,.137,'#5d6036',-.25)
  const mask=disk(g,0,.126,.051,.177,.151,'#ef791a',(o,a,r,l)=>{
    o('#ff9a22',0,0,.117,.148)
    for(const v of sides)a(milk,[[.06*v,.077],[.103*v,0],[.025*v,0]])
    l(milk,.024,[-.093,-.044],[-.043,-.073],[-.016,-.051],[.026,-.073],[.085,-.04])
  })
  glow(mask,.43)
}
function fence(g,start,count,y,z){
  for(let j=0;j<count;j++){
    const x=start+.206*j
    patch(g,x,y,z,[[0,.646],[-.097,.541],[-.097,0],[.097,0],[.097,.541]],j%3?'#815038':'#976747',(o,a,r)=>{
      r('#d79660',-.094,0,.012,.518);o(ink,0,.413,.019)
    })
  }
}
function houses(g){
  const rand=seed(124)
  for(let j=0;j<2;j++){
    const c=j?'#3b3863':'#585782',z=-1.03+j*.326
    const row=[[-1,-2],[10.5,-2]]
    for(let x=10.5;x>=-1.5;x-=.61){
      const y=.962+rand()*.665-.36*j
      row.push([x,y],[x-.11,y+.204],[x-.124,y+.204],[x-.124,y+.344],[x-.211,y+.344],[x-.211,y+.204],[x-.441,y+.204],[x-.601,y])
    }
    patch(g,0,0,z,row,c,(o,a,r)=>{
      for(let k=0;k<19;k++){
        const x=k*.56,y=rand()*.33+.402
        for(let h=0;h<4;h++)r(milk,x+.063*(h%2),y+.099*(h>>1),.046,.078)
      }
    })
  }
}
function maple(p,x,y,z,scale){
  const twig=group(p,x,y,z)
  twig.scale.setScalar(scale)
  patch(twig,0,0,0,soft([[-.091,0],[-.038,1.06],[-.471,1.477],[-.042,1.207],[-.024,2.262],[.068,1.457],[.48,1.923],[.078,1.218],[.116,0]]),ink)
  for(const [i,j] of [[-.337,1.893],[.347,1.95],[.016,2.27],[.015,1.682]]){
    patch(twig,i,j,-.091,petal(11,0,0,.443,.456,.056),j>2?'#df8642':'#c1642f')
  }
}
function street(g){
  const windows=[]
  stars(g,-1.59)
  moon(g,8.37,2.98,.418)
  houses(g)
  maple(g,.043,.041,-.113,1.046)
  maple(g,9.332,.061,-.169,1.081)
  for(let i=0;i<5;i++){
    const x=.84+1.881*i,y=[1.18,1.05,1.12,1.08,1.21][i]
    const home=group(g,x,.047,-.42)
    home.rotation.y=[.06,-.13,.11,-.071,.148][i]
    const dormer=[.366,-.262,.206,-.118,0][i]
    const c=i%2?'#d49970':'#eab77d'
    block(home,0,0,0,1.726,y,.319,c)
    const chimney=i%2?.565:-.46
    board(home,chimney,y+.224,-.033,.166,.549,lintel)
    trim(home,chimney,y+.73,-.011,.248,.062,clay)
    patch(home,0,y,.199,[[-.94,0],[-.556,.604],[.545,.604],[.946,0]],i%2?plum:tile,(o,a,r,l)=>{
      for(let j=0;j<3;j++)l('#431c493d',.024,[-.9+j*.12,.021+j*.183],[.9-j*.12,.021+j*.183])
    }).rotation.x=-.461
    const win=(x,y,w,h)=>glow(board(home,x,y,.212,w,h,'#ffbd53',(o,a,r,l)=>{
      r(lintel,-.016,0,.032,h);r(lintel,-w/2,h*.45,w,.026)
    }))
    const pane=win(-.421,.518,.382,.379)
    if(i===4){
      pane.traverse(m=>{if(m.isMesh)for(const mat of [m.material].flat())windows.push(mat)})
      // The end of the street is dark until Dahyeon reads the card.
      const shutters=group(home,-.421,.721,.27)
      for(const s of sides)board(shutters,s*.263,-.211,0,.086,.433,plum)
    }
    if(i===1||i===4)patch(home,.373,0,.227,arch(.209,.867),plum,o=>o(brass,-.12,.482,.024))
    else win(.41,.518,.291,.38)
    if(i===0||i===2)for(const x of [-.719,-.137])board(home,x,.489,.211,.147,.455,plum)
    patch(home,dormer,y,.227,[[-.232,0],[.228,0],[.228,.235],[0,.448],[-.232,.235]],c)
    if(i<4)win(dormer,y+.018,.214,.22).position.z=.26
    else glow(disk(home,0,y+.129,.262,.157,.159,brass,(o,a,r)=>{
      r(lintel,-.014,-.162,.028,.328);r(lintel,-.156,-.014,.314,.028)
    }))
    if(i===4){
      for(let j=0;j<7;j++)board(home,-.66+j*.212,.818,.34,.213,.244,j%2?milk:'#c9516a').rotation.x=-.5
      disk(home,.651,1.014,.433,.142,.142,clay,(o,a,r,l)=>{
        l(milk,.029,...Array.from({length:55},(_,i)=>[.00244*i*cos(.229*i),.00244*i*sin(.229*i)]))
      })
    }
  }
  fence(g,-.13,40,0,-.106)
  for(let i=0;i<23;i++){
    const m=i%5
    patch(g,.288+.339*i,.582-.043*m*(4-m),-.061,[[-.142,0],[0,-.202],[.137,0]],['#ed8733','#2e9991','#f19696'][i%3])
  }
  for(const x of [.996,7.57]){
    trim(g,x,.57,0,.054,1.163,ink)
    patch(g,x,.894,.046,[[-.132,0],[-.171,.323],[0,.49],[.17,.323],[.13,0]],ink)
    glow(board(g,x,.93,.082,.177,.253,'#ffcd68'),1.42)
    trim(g,x,1.051,.109,.015,.25,lintel)
  }
  for(const x of [1.16,5.56,8.48])pumpkin(g,x,.02,.148,.97)
  const cutouts=bats(g,[[6.4,2.997,-.72,-.18],[7.115,2.679,-.71,.446]])
  return (t,elapsed,lit)=>{
    for(const mat of windows){
      mat.color.set('#51315d').lerp(white,lit)
      mat.emissiveIntensity=2.31*lit
    }
    cutouts.forEach((m,i)=>{
      m.rotation.y=.63*sin(t*4+i)
      m.position.x=5.65+i*.711+1.73*cos(t*.65+i*.77)
      m.position.y=2.826+.219*sin(2.813*t+i)
    })
  }
}
function spiral(o,a,r,l){
  const points=[]
  for(let i=0;i<86;i++){
    const d=i*.00481,t=i*.154
    points.push([d*cos(t),d*sin(t)])
  }
  l('#fff0cd',.116,...points)
}
function boxFlowers(g,x){
  block(g,x,.591,.163,1.096,.252,.229,tile)
  for(let i=0;i<6;i++){
    const X=x-.522+i*.206
    for(const s of sides)disk(g,X+.093*s,.87,.289,.074,.149,'#477151').rotation.z=-s*.882
    if(i%2===0)patch(g,X,.885,.33,petal(6,0,0,.104,.115,.19),i===2?'#c186b9':clay,o=>o(brass,0,0,.032))
    if(i===0||i===5)for(let k=0;k<4;k++)disk(g,X+.05*sin(k*3.2+i),.701-.129*k,.351,.058,.11,'#2b6c5b').rotation.z=.51*sin(5*k+i)
  }
}
function shop(g){
  stars(g,-1.63,49);moon(g,9,3.76,.556)
  houses(g)
  fence(g,-.069,7,0,-.061);fence(g,8.137,7,0,-.061)
  block(g,4.64,0,-.346,6.592,2.612,.675,'#fad6a0',(o,a,r)=>{
    r('#dbad71',-3.34,0,6.69,.452)
    for(let i=0;i<33;i++)o('#d49e67',3.1*sin(i*7.19),.21+1.986*Math.abs(sin(i*2.421)),.115,.073)
  })
  block(g,1.906,2.779,-.4,.471,1.201,.433,'#8a4862')
  for(let j=0;j<5;j++){
    const w=7.013-.419*j
    const pts=[[-w/2+.128,.328],[w/2-.128,.328],[w/2,0]]
    const n=15-j
    for(let i=0;i<n;i++)for(let k=1;k<=8;k++)pts.push([w/2-w*(i+k/8)/n,-.093*sin(k*pi/8)])
    const tileRow=patch(g,4.64,2.536+.216*j,.457-.113*j,pts,j%2?'#74457b':'#6a3d70',(o,a,r,l)=>{
      for(let i=1;i<n;i++)l('#552650',.014,[w/2-w*i/n,.01],[w/2-w*i/n,.253])
    },0,113)
    tileRow.rotation.x=-.504
  }
  for(const x of [2.64,6.64]){
    disk(g,x,1.385,.041,.666,.672,lintel)
    glow(disk(g,x,1.385,.079,.546,.552,'#ffb236',(o,a,r,l)=>{
      for(let i=1;i<5;i++){
        const k=i*.117
        l(milk,.009,[0,k],[-k*.28,k*.70],[-k*.667,k*.63],[-k*.681,k*.29],[-k,0])
      }
      l(milk,.009,[0,0],[-.43,.43])
    }),.792)
    for(const s of [0,1])trim(g,x,1.385,.126,.047,1.146,lintel,s*pi/2)
    boxFlowers(g,x)
  }
  patch(g,4.64,0,.053,arch(.796,2.16),lintel)
  glow(patch(g,4.64,.03,.086,arch(.604,1.913),'#ffc152',(o,a,r,l)=>{
    r('#b46924',-.64,.31,1.32,.344)
    for(let j=-2;j<=2;j++){
      const x=j*.208
      r('#fff1d0',x,.64,.016,.188)
      o('#d06922',x,.876,.096);o(milk,x,.876,.052)
      o('#a66321',x,1.148,.083,.105)
    }
    r('#b97027',-.64,1,1.33,.062)
  }),.56)
  block(g,4.64,.004,.259,1.825,.087,.52,'#ad8163')
  const door=group(g,5.257,.084,.129)
  const shut=arch(.613,1.894).map(([x,y])=>[x-.613,y])
  patch(door,0,0,0,shut,'#723b65',(o,a,r)=>{
    for(let j=0;j<8;j++)r('#542542',-j*.158,0,.019,2.1)
  })
  disk(door,-1.057,.844,.054,.069,.083,brass)
  for(const x of [1.561,7.72])block(g,x,2.043,.125,.178,.572,.194,tile)
  disk(g,4.64,2.872,.528,.673,.681,'#ec903b')
  disk(g,4.64,2.872,.583,.528,.536,'#e4668e',spiral)
  for(const s of sides){
    for(let j=0;j<3;j++){
      const x=4.64+s*(3.829+.316*j)
      trim(g,x,.679,-.191,.025,1.068,lintel)
      for(let k=0;k<4;k++)disk(g,x+cos(k*pi)*.084,.647+.163*k,-.141,.074,.144,j===1?'#d98e43':'#905d81').rotation.z=cos(k*pi)*.699
    }
  }
  const flock=bats(g,[[3.04,2.159,.219,0],[3.81,2.171,.221,0],[5.71,2.159,.212,0]],true)
  return (t,elapsed)=>{
    door.rotation.y=-.009-1.385*ease(elapsed,-.13,1.12)
    flock.forEach((m,i)=>m.rotation.z=.071*sin(t*1.811+i))
  }
}
function kitchen(g){
  board(g,4.64,-.22,-.54,11,4.69,'#4b4482',(o,a,r)=>{
    r('#492b34',-5.5,0,11,.466)
    for(const y of [3.221,3.476])r('#deb990',-5.5,y,11,.147)
  })
  disk(g,1.149,2.945,-.461,.924,.919,lintel)
  glow(disk(g,1.149,2.945,-.401,.798,.794,'#162852',(o,a)=>{
    o(milk,-.334,.286,.281);o('#162852',-.193,.352,.264)
    for(const [x,y] of [[.23,.341],[.469,.213],[.328,-.285]])a(milk,petal(5,x,y,.067,.073,.371))
  }),.33)
  for(const i of [0,1])trim(g,1.149,2.945,-.342,.088,1.622,lintel,i*pi/2)
  const jar=(x,y,z,c,k,s=1)=>{
    const j=group(g,x,y,z)
    j.scale.setScalar(s)
    patch(j,0,0,0,soft([[-.238,0],[-.24,.561],[-.141,.619],[.141,.619],[.238,.561],[.238,0]]),c,(o,a,r)=>{
      r('#ffedd0',-.25,.126,.5,.332)
      if(k%2)for(let i=-2;i<=2;i++)r(c,i*.094-.019,.127,.038,.329)
      else for(let i=-1;i<=1;i++)for(let h=-1;h<=1;h++)o(c,i*.112,.287+h*.096,.019)
    })
    trim(j,0,.628,.015,.335,.087,c)
  }
  const colors=['#e38f99','#57a99d','#138678','#ae86bd','#c99f78','#7ebcad']
  const shelf=group(g,4.734,2.213,-.214)
  block(shelf,0,0,0,5.211,.142,.447,lintel)
  for(const s of sides)patch(shelf,2.267*s,0,.146,[[-.141,0],[.141,0],[.047,-.422],[-.057,-.422]],lintel)
  colors.forEach((c,i)=>jar(2.564+i*.621,2.369,-.182,c,i,[.94,.86,1.17,1.01,.84,1.052][i]))
  pumpkin(g,6.726,2.398,-.101,1.847)
  for(const s of sides){
    const x=s<0?.473:8.907
    for(let i=0;i<3;i++){
      block(g,x,.221+.591*i,-.177,1.104,.087,.578,lintel)
      for(let j=0;j<2;j++)jar(x-.247+j*.474,.307+.591*i,-.1,colors[(i*2+j+2+s)%6],i+j,.751)
    }
    for(const k of sides)block(g,x+.519*k,.056,-.149,.085,1.988,.589,lintel)
    for(let j=0;j<3;j++){
      const X=s>0?7.28+j*.155:.619+.176*j,Y=s>0?3.81:1.927
      trim(g,X,Y-.312,.24,.015,.626,milk)
      for(let i=0;i<4;i++)for(const k of sides)disk(g,X+k*.048,Y-.21-.127*i,.271,.041,.094,j%2?'#b18ac6':'#dda870').rotation.z=k*.603
    }
  }
  for(const i of [0,1]){
    const x=8.102+.414*i
    trim(g,x,2.138,-.171,.064,.803,i?lintel:brass)
    disk(g,x,1.773,-.121,.171,.212,i?lintel:brass,o=>{
      if(!i)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)o(ink,j*.077,k*.08,.018)
    })
  }
  for(const side of sides){
    const herbs=group(g,4.64+side*4.263,0,.137)
    patch(herbs,0,0,0,[[-.29,0],[-.381,.49],[.381,.49],[.29,0]],'#614049')
    for(let k=-2;k<=2;k++){
      const stalk=group(herbs,k*.098,.453,.036)
      stalk.rotation.z=-k*.356
      trim(stalk,0,.341,0,.012,.688,milk)
      for(let i=0;i<5;i++)disk(stalk,cos(i*pi)*.072,.201+i*.104,.042,.052,.116,k%2?'#b483c5':milk).rotation.z=-cos(i*pi)*.675
    }
  }
  const flock=bats(g,[[8.13,3.19,-.132,0],[8.611,3.023,-.123,0],[8.93,3.189,-.126,0]],true)
  return t=>flock.forEach((m,i)=>m.rotation.z=.066*sin(t*1.712+i))
}
function rooftops(g){
  stars(g,-1.83,158)
  moon(g,5.927,2.608,1.112,true)
  houses(g)
  const c='#8d80ab'
  for(const [x,y] of [[.232,2.119],[1.984,1.834]]){
    patch(g,x,y,-.43,soft([[-1.18,0],[-.941,.193],[-.626,.141],[-.478,.376],[-.214,.418],[.04,.189],[.321,.231],[.862,0]]),c)
  }
  for(let i=0;i<6;i++){
    const x=i*1.781,y=.221+.133*cos(2*i)
    patch(g,x,0,-.174,[[-1.12,-.65],[-1.09,y],[-.721,y+.481],[.716,y+.481],[1.114,y],[1.114,-.65]],'#302c4a')
    board(g,x+.456,y+.333,-.21,.15,.371,'#342d4c')
    glow(board(g,x-.214,y+.211,-.12,.126,.197,milk))
    if(i%2)pumpkin(g,x-.43,y+.49,-.151,.707)
  }
  for(let j=0;j<4;j++){
    const x=1.04+2.411*j
    const y=-.07+.11*cos(j*1.91)
    board(g,x,-1.176,0,2.492,1.19+y,'#231b2c')
    if(j===0||j===3){
      const shaft=x+(j?1:-1)*.534
      board(g,shaft,y,.028,.366,.793,'#22192d')
      board(g,shaft,y+.68,.057,.473,.127,'#24192e')
    }
    const edge=[[-1.291,.169],[1.291,.169]]
    for(let k=0;k<7;k++)for(let j=0;j<=6;j++)edge.push([1.291-(k+j/6)*2.582/7,-.076*sin(j*pi/6)])
    patch(g,x,y,.064,edge,'#2d233a',(o,a,r,l)=>{
      for(let k=1;k<7;k++)l('#160f21',.019,[-1.291+k*.369,0],[-1.291+k*.369,.162])
    })
  }
  const flock=bats(g,[[1.589,3.268,-.241,-.316],[3.47,3.709,-.357,-.43],[2.833,2.488,-.241,.341],[8.612,3,-.271,.296],[8.911,2.047,-.319,-.327]])
  return t=>flock.forEach((m,i)=>m.rotation.y=.58*sin(t*3+i))
}
const designs={
  wc_bg_shop_front:[shop,3.76,'#896d6b'],
  wc_bg_street:[street,3.53,'#977264'],
  wc_bg_kitchen:[kitchen,3.77,'#68505c'],
  wc_bg_rooftops_lb:[rooftops,4.41,null]
}
export function candyStage(H,root){
  const scenes=new Map()
  const flame=new T.PointLight('#ffae48',1,5,1.47)
  root.add(flame)
  let current
  function show({idx,t,at,age,poster,camera}){
    const cue=plates.witch_candy[idx].findLast(([n])=>!n||t>=at(n)-.18)
    const [line,key,mode]=cue,[build,h,paper]=designs[key]
    if(current!==cue||t===0&&!poster){
      H.mixMood(lightCue(cue))
      root.name=key;root.userData.light=mode
      for(const s of scenes.values())s.scene.visible=false
      if(!scenes.has(key)){
        const scene=group(root),set=group(scene)
        scene.userData.stock=set.userData.stock=H.paper
        const animate=build(set)
        if(paper){
          const floor=board(scene,0,.063,5,22,13,paper,(o,a,r,l)=>{
            if(build===kitchen){
              for(let j=-5;j<=5;j++)r('#ad7350',j*1.081-.502,6.334,1.016,.589)
            }else{
              const random=seed(928)
              for(let j=0;j<29;j++){
                const x=(random()-.5)*11,y=3.135+random()*3.426
                if(Math.abs(x)<2.67)continue
                o('#e1b3975b',x,y,.173+random()*.29,.11)
              }
            }
          })
          floor.rotation.x=-pi/2
        }
        scenes.set(key,{scene,set,animate})
      }
      current=cue
    }
    const {scene,set,animate}=scenes.get(key)
    scene.visible=true
    const pitch=-camera.rotation.x,focus=Math.tan(camera.fov*pi/360)
    const y=(h/2.61-1)*focus
    const d=paper?(camera.position.y-.06)/(sin(pitch)+y*cos(pitch)):camera.position.z/cos(pitch)+2.42
    const scale=d*focus/2.61
    set.scale.setScalar(scale)
    set.rotation.x=-pitch
    set.position.set(-4.64*scale,camera.position.y-d*(sin(pitch)+y*cos(pitch)),camera.position.z-d*(cos(pitch)-y*sin(pitch)))
    const elapsed=line?t-at(line)+.18:age
    const lit=idx===0?ease(t,at(3)+.73,at(3)+1.24):1
    const fire=idx===1?ease(t,at(3)-.217,at(3)+.43):1
    animate(t,poster||idx!==0?2:elapsed,lit)
    const stove=build===kitchen
    // The invitation reaches the shop as the light spills out through the opening.
    if(build===shop&&idx===0)flame.color.set('#ffb953')
    else flame.color.set('#ffae48')
    flame.position.set(stove?.21:build===street?3.177:0,stove?.861:1.177,stove?.893:set.position.z+.47)
    flame.intensity=build===shop?2.049:stove?fire*(1.742+.216*sin(t*8.1)):build===street?3.722*lit:0
    if(build===street)root.userData.street=set
    root.userData.sill=set.localToWorld(new T.Vector3(4.64,.094,.391))
    return key
  }
  return {show,root}
}
