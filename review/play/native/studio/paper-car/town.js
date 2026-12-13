import {T,pi,tau,sin,cos,seed,soft,group,cut,petal,rect,oval,board,disk,block,paint,boxFold,slotted,fold,rise,red,ruby,ink,wood,leaf,navy,gold,cream,orange,sky,mint,rose,paperWhite as white,sides} from './stock.js?v=toy1'
const denim='#4275af',pear='#91b643',pink='#e58886',plum='#955870',sand='#eab875'
const palette=[denim,mint,gold,rose,orange,pear]
function bookcase(p){
  const g=group(p,-2.11,0,-1.05)
  board(g,0,0,-.241,1.213,1.974,ink)
  for(const s of sides)board(g,.57*s,0,0,.501,2.043,wood).rotation.y=pi/2
  for(let j=0;j<4;j++){
    const y=.058+.636*j
    block(g,0,y,0,1.245,.076,.522,wood)
    if(j===3)break
    for(let i=0;i<5;i++){
      const b=board(g,-.439+i*.188,y+.078,.113,.151,.373+.042*((i+j)%4),palette[(i+j*3)%6],
        (o,a,r)=>{r(cream,-.077,.056,.159,.032);r(white,-.062,.234,.124,.059)})
      b.rotation.z=i===4?-.268:.013
    }
  }
  for(let i=-2;i<=2;i++)disk(g,.116*i,2.36,0,.086,.287,leaf).rotation.z=-.507*i
  cut(g,[[-.161,0],[.161,0],[.24,.318],[-.24,.318]],mint,(o,a,r)=>r(white,-.25,.216,.505,.044),0,2.041,.07)
}
function room(p){
  board(p,0,.008,16,34,20,'#c1824d',(o,a,r,l)=>{
    for(let j=0;j<40;j++){
      r(j%2?'#e7b477':'#eab773',-17,.5*j,34,.483)
      for(let i=-6;i<=6;i++)l('#b77f52',.018,[i*2.75+j%2,.5*j],[i*2.75+j%2,.5*j+.49])
    }
    o(white,0,15.76,2.183,1.309);o('#6db9ac',0,15.76,2.092,1.224)
    for(let i=0;i<64;i++)o(cream,1.99*cos(i*tau/64),15.76+1.12*sin(i*tau/64),.057,.022,i*tau/64)
    for(let i=-1;i<=1;i++)o(cream,i*.897,15.76,.154)
  }).rotation.x=-pi/2
  const wall=group(p)
  board(wall,0,0,0,24,12,'#f9d9a2',(o,a,r)=>{
    r('#d59658',-12,0,24,.464)
    for(let i=-14;i<15;i++)for(let j=0;j<9;j++){
      const x=i*.572+j%2*.28,y=.767+j*.423
      o('#e9b382',x,y,.026,.066,.82);o('#e9b382',x+.067,y,.026,.067,-.82)
    }
  })
  board(wall,0,.421,.046,16,.09,wood)
  const win=group(wall,.853,1.08,.062)
  board(win,0,0,0,1.982,1.742,sky,(o,a,r)=>{
    o(gold,.428,1.243,.226)
    for(let i=-3;i<=3;i++)o(i%2?pear:mint,i*.37,.116,.377,.364+.127*cos(i*2))
    r(wood,-.033,0,.066,1.799);r(wood,-1,.886,2,.061)
  })
  cut(win,rect(2.094,1.871),wood,null,0,-.064,.041,{holes:[rect(1.944,1.725,0,.073)]})
  board(win,0,-.113,.124,2.373,.102,wood)
  for(const s of sides){
    cut(win,soft([[-.262,0],[.262,0],[.086,.701],[.331,1.94],[-.325,1.94],[-.1,.687]],1),pink,(o,a,r)=>{
      for(const k of sides)a('#ce5e61',[[k*.221,1.933],[k*.073,.688],[k*.067,1.93]])
      r(cream,-.33,.621,.668,.102);r(cream,-.334,.087,.671,.049)
    },s*1.012,-.162,.163)
  }
  const night=board(win,0,0,.019,1.932,1.736,navy,(o,a,r)=>{
    o(cream,.432,1.252,.241);o(navy,.348,1.32,.209)
    for(let j=0;j<14;j++)o(cream,.821*sin(j*27),.814+.727*cos(j*17),.022)
    r(wood,-.033,0,.066,1.799);r(wood,-1,.886,2,.061)
  })
  const up=fold(p,wall,0,0,-1.745)
  const shelf=group(p)
  bookcase(shelf)
  const bed=group(p,.967,0,-.273)
  for(const s of sides){
    block(bed,s*1.15,0,0,.108,s<0?.73:1.164,1.048,wood)
    for(const q of sides)disk(bed,1.15*s,s<0?.73:1.164,.49*q,.092,.094,wood)
  }
  block(bed,0,.241,0,2.219,.193,1.011,white)
  block(bed,.604,.439,0,.705,.122,.893,cream)
  const quilt=group(bed,-.586,.455,0)
  const pattern=(o,a,r)=>{
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)o(white,(i-2.5)*.183,j*.201+.073,.029)
    r(white,.432,0,.115,1.231)
  }
  board(quilt,0,0,.549,1.146,.672,denim,pattern)
  board(quilt,0,.672,.549,1.146,1.116,denim,pattern).rotation.x=-pi/2
  const toys=group(p)
  for(let i=0;i<3;i++)block(toys,1.132+i*.317,0,.186-i*.145,.306,.321+(i%2)*.19,.341,[denim,gold,mint][i])
  disk(toys,1.331,.185,.67,.259,.159,gold,(o)=>o(orange,-.012,.019,.116,.061))
  disk(toys,1.468,.377,.678,.144,.141,gold,(o)=>o(ink,.073,.018,.021))
  disk(toys,1.616,.344,.716,.081,.036,orange)
  const garage=group(p,-1.412,0,.305)
  board(garage,0,0,-.253,1.317,.926,navy)
  for(const i of [-1,0,1])board(garage,i*.659,0,0,.513,.916,wood).rotation.y=pi/2
  for(const i of [0,1,2])block(garage,0,.445*i,0,1.376,.046,.527,wood)
  cut(garage,[[-.749,.926],[.746,.926],[0,1.251]],red,(o)=>o(white,0,1.046,.075),0,0,.261)
  return (age,sleep,cover)=>{
    shelf.position.x=cover?-.587:0
    up(rise(age));night.visible=bed.visible=garage.visible=sleep;toys.visible=!sleep
  }
}
function house(p,x,z,hospital){
  const w=hospital?3.5:2.734,d=1.998,h=hospital?2.385:1.891
  const shell=boxFold({w,d,wallH:h,roofH:.881,overhang:.147,paper:p.userData.paper,thickness:.048,edgeWidth:.018,print:{pxPerUnit:92},
    paints:{
      front:paint(hospital?white:'#ffc275',(o,a,r)=>{
        r(wood,-2,0,4,.143)
        for(const s of sides)for(let i=0;i<(hospital?2:1);i++){
          const mx=s*w*.296,y=.371+i*.95
          r(wood,mx-.312,y,.624,.746);r(sky,mx-.262,y+.05,.53,.632)
          r(cream,mx-.031,y,.062,.72);r(cream,mx-.279,y+.357,.557,.059)
        }
      }),
      gable:paint('#efad74'),roof:paint(hospital?mint:'#d25b43',(o,a,r)=>{
        for(let j=0;j<5;j++)for(let i=-6;i<=6;i++)o(hospital?'#7ab9a4':'#ed8454',.373*i+.182*(j%2),.347*j,.182,.224)
      })
    }})
  board(shell,0,0,.038,.762,1.344,hospital?navy:leaf,(o,a,r)=>{
    r(cream,-.361,1.111,.731,.084);o(gold,.273,.557,.061)
  })
  for(const s of sides){
    const box=group(shell,w*.296*s,.281,.08)
    block(box,0,0,0,.752,.147,.247,wood)
    for(let j=-2;j<=2;j++)disk(box,j*.136,.183,.051,.064,.103,j%2?leaf:rose).rotation.z=-j*.341
    board(shell,s*(w/2-.07),0,.051,.085,h,wood)
  }
  board(shell,0,1.345,.124,.989,.097,wood)
  // The paper awning moves with the front wall.
  const awning=board(shell,0,1.391,.221,1.02,.422,hospital?mint:rose,(o,a,r)=>{
    for(let i=-2;i<=2;i++)r(cream,i*.219-.052,0,.104,.449)
  })
  awning.rotation.x=-1.287
  if(hospital){
    disk(shell,0,2.004,.126,.552,.552,white,(o,a,r)=>{
      r(red,-.389,-.132,.778,.264);r(red,-.132,-.389,.264,.778)
    })
  }
  return fold(p,shell,x,0,z)
}
// A folded pocket along the near side of the path. Its side wall screens
// the toy from the child's eyes. The low front leaves let the audience see in.
function hidingPlace(yard){
  const patch=group(yard)
  const shield=group(patch,.182,.003,.746)
  shield.rotation.y=pi/2
  cut(shield,soft([[-.338,0],[-.363,.274],[-.263,.547],[-.132,.461],
    [-.056,.859],[.11,.678],[.207,.767],[.305,.365],[.311,0]],1),'#588039',
    (o,a,r,l)=>{
      for(const sign of sides)l('#a8bc53',.016,[0,.026],[.137*sign,.351],[.18*sign,.52])
    })
  const leafAt=(x,z,k,angle,color)=>{
    const pivot=group(patch,x,.004,z)
    pivot.scale.setScalar(k);pivot.rotation.z=angle
    cut(pivot,soft([[-.068,0],[-.197,.279],[-.136,.589],[.014,.811],
      [.179,.606],[.193,.259],[.072,.017]],1),color,(o,a,r,l)=>{
      l('#bfd269',.014,[0,0],[.017,.233],[.016,.641])
      for(const s of sides)for(let j=0;j<3;j++){
        const y=.126+j*.138
        l('#b4c95d',.011,[.009,y],[s*(.147-j*.021),y+.113])
      }
    })
    return pivot
  }
  for(const [x,z,k,theta,c] of [
    [.263,.612,1.071,-.205,'#668939'],[.271,.728,.782,-.854,pear],[.402,.839,.744,-.449,leaf],
    [.244,.935,.628,.179,'#82a344'],[.506,.89,.511,-.921,pear],
    [-.452,.544,.687,.219,leaf],[-.552,.658,.599,.991,pear],[-.534,.757,.423,.551,'#779c42'],
    [-.238,.563,.463,.534,'#87a933'],[-.119,.573,.382,-.265,leaf],
    [.148,.964,.393,-.218,leaf],[-.393,.994,.227,-1.133,pear],[-.339,.983,.266,.739,leaf],[-.327,.999,.377,-.56,pear],[-.214,1.01,.207,-1.213,leaf]
  ])leafAt(x,z,k,theta,c)
  for(const [x,z,h] of [[.482,.885,.59],[.182,.951,.478],[-.563,.879,.315]]){
    board(patch,x,0,z,.017,h,leaf)
    cut(patch,petal(7,0,0,.101,.104,.202),x>.3?gold:white,(o)=>o(orange,0,0,.043),x,h,z+.017)
  }
  const tip=leafAt(.039,.998,.258,.818,'#82aa48')
  return {patch,shield,update(dt){
    const flutter=dt>0?Math.exp(-4*dt)*sin(dt*17):0
    tip.rotation.z=.818-.713*flutter
    shield.rotation.x=.127*flutter
  }}
}
function garden(p){
  for(let j=-11;j<=11;j++){
    cut(p,[[-.149,0],[.149,0],[.149,.803],[0,1.023],[-.149,.803]],white,null,j*.362,0,-1.744,{pxPerUnit:87})
  }
  for(const y of [.178,.622])board(p,0,y,-1.785,8.34,.087,cream)
  for(let i=-7;i<=7;i++){
    const f=group(p,i*.463,0,-1.21+.097*sin(i))
    board(f,0,0,0,.027,.477,leaf)
    disk(f,.081,.19,.028,.064,.143,pear).rotation.z=-.61
    cut(f,petal(7,0,0,.156,.154,.211),i%2?white:orange,(o)=>o(gold,0,0,.06),0,.463,.044)
    f.scale.setScalar(.832+.284*sin(i*3.66))
  }
  const slide=group(p,-2.946,0,-.651)
  for(const s of sides)board(slide,s*.38,0,0,.094,1.44,wood)
  for(let j=0;j<6;j++)board(slide,0,j*.222,0,.777,.067,orange)
  block(slide,0,1.312,0,.928,.161,.581,denim)
  const chute=block(slide,.892,.647,.161,2.033,.101,.429,orange)
  chute.rotation.z=-.777
  for(const s of sides)board(chute,0,.036,s*.212,2.037,.161,red)
  return slide
}
function gateway(p){
  for(const s of sides){
    for(let j=0;j<4;j++)block(p,s*1.674,j*.676,0,.813,.671,.708,palette[j+1])
    cut(p,[[-.553,0],[.553,0],[0,.904]],red,null,s*1.674,2.717,.264)
  }
  cut(p,soft([[-1.351,2.633],[-1.33,2.163],[0,2.951],[1.337,2.163],[1.356,2.633],[0,3.514]],1),gold,(o)=>{
    for(let i=-3;i<=3;i++)o(cream,i*.33,2.934-.104*Math.abs(i),.052)
  })
  return sides.map(s=>{
    const hinge=group(p,s*1.267,.024,0)
    board(hinge,-s*.628,0,0,1.246,2.351,denim,(o,a,r)=>{
      for(let j=-2;j<=2;j++)r(navy,j*.243,0,.027,2.402)
      for(const y of [.205,1.971])r(mint,-.716,y,1.431,.145)
      o(gold,-s*.461,1.096,.105)
    })
    return hinge
  })
}
function skyLine(p){
  const rng=seed(1221)
  // The page extends beyond the set in portrait. A separate sky behind
  // the last hill hides the far edge of the grass without masking a tree.
  board(p,0,-.271,-10.24,61,28,'#9bceee')
  disk(p,3.89,5.642,-8.362,.793,.794,gold,(o)=>o('#ffdf7f',-.073,.092,.637))

  for(let i=-2;i<=2;i++){
    disk(p,i*8,.012,-8+i*.063,7,2.68+.831*sin(i+2),'#9bc6a1')
    disk(p,i*8+3,0,-7.25+i*.051,6,2.143+.46*cos(i+3),'#86b693')
  }
  for(let j=-3;j<=3;j++){
    const cloud=group(p,j*6.61-1.738,4.071+1.171*cos(j*3),-6.587)
    cut(cloud,soft([[-1.491,0],[-1.25,.516],[-.63,.56],[-.41,1.131],[.351,1.263],[.824,.573],[1.224,.534],[1.513,0]],2),white,null,0,0,0,{pxPerUnit:63})
  }
  const trees=[leaf,pear,'#4b9272'].map((c,i)=>slotted(soft([[-.11,0],[.11,0],[.11,.772],[.82,.771],[1.021,1.925],[.36,3.152],[-.495,3.016],[-1.067,1.875],[-.818,.814],[-.11,.836]],2),c,(o,a,r,l)=>{
    r(wood,-.082,0,.166,1.903)
    for(const s of sides)for(let k=0;k<3;k++){
      const y=.956+.411*k
      l(wood,.036,[0,y],[s*.456,y+.376])
      o('#c2cb63',s*.492,y+.412,.076,.186,-s*.756)
      o(i?gold:rose,s*.253,y+.456,.063)
    }
  }))
  for(let i=-12;i<=12;i++){
    const tree=trees[(i+12)%3].clone()
    tree.scale.setScalar(.612+rng()*.487)
    tree.position.set(i*1.943+.611,0,-4.974+rng()*.526);tree.rotation.y=.66
    p.add(tree)
  }
}
export function town(H){
  const all=group(H.scene),inside=group(all),outside=group(all),yard=group(outside),toys=group(outside)
  const setRoom=room(inside),slide=garden(yard),hide=hidingPlace(yard)
  skyLine(outside)
  // Repeated clumps use the same print and die to keep the long road light.
  const clump=group(new T.Group())
  for(let i=-2;i<=2;i++){
    disk(clump,i*.137,.162,.034*cos(i),.119,.232,i%2?leaf:pear).rotation.z=-i*.422
  }
  for(const s of sides)cut(clump,petal(6,s*.214,.335,.087,.089,.167),s<0?white:gold,(o)=>o(orange,s*.214,.335,.034),0,0,.091)
  for(let i=-25;i<=25;i++){
    const bush=clump.clone()
    bush.position.set(i*.819,0,-2.928+.153*sin(i*7))
    bush.scale.setScalar(.79+.313*sin(i*13))
    outside.add(bush)
    if(i%3!==0){
      const edge=clump.clone()
      edge.position.set(i*.952,0,2.62+.239*cos(i))
      edge.scale.setScalar(.771+.338*sin(i*3.71));outside.add(edge)
    }
  }
  const path=group(toys)
  board(path,0,.013,2.07,53,4.14,'#b47c49',(o,a,r,l)=>{
    for(let i=-14;i<14;i++){
      for(let j=0;j<3;j++)r((i+j)%2?'#e8ba7b':'#f1c98c',i*2,j*1.38,1.977,1.355)
      for(const y of [.094,3.879])r(white,i*2,y,1.806,.122)
    }
  }).rotation.x=-pi/2
  // The buildings, road and vehicles all use the same slope on the hill.
  const bank=board(path,0,-2.826,2.043,52,2.833,'#aec775',(o,a,r)=>{
    for(let i=-36;i<=36;i++)o(i%2?pear:leaf,i*.487,2.74,.089,.303,i*.57)
  })
  const village=group(path),blocks=group(path)
  village.userData.paper=H.paper
  const houses=[house(village,1.584,-1.991,false),house(village,-4.721,-2.441,false),house(village,5.67,-2.333,false)]
  const clinic=group(path)
  clinic.userData.paper=H.paper
  const unfoldClinic=house(clinic,.469,-2.201,true)
  const gate=group(toys),doors=gateway(gate)
  const brick=palette.map(c=>{
    const g=block(new T.Group(),0,0,0,.715,.628,.653,c)
    for(const s of sides)block(g,s*.172,.611,0,.2,.172,.267,c)
    return g
  })
  for(let j=-10;j<=10;j++){
    for(let k=0;k<2+Math.floor((1+cos(j*2.54))*1.62);k++){
      const piece=brick[(j+12+k)%6].clone()
      piece.position.set(j*.783,k*.642,-3.583+.224*cos(j))
      blocks.add(piece)
    }
  }
  const flames=Array.from({length:3},(_,i)=>{
    const f=group(village,.864+i*.716,1.336,-1.743)
    cut(f,soft([[-.472,0],[-.557,.78],[-.337,.59],[-.081,1.957],[.225,.821],[.368,1.193],[.492,.411],[.273,0]],1),red,
      (o,a)=>a(gold,soft([[-.266,0],[-.276,.558],[-.115,.374],[.059,1.249],[.401,0]],1)))
    return f
  })
  const spray=Array.from({length:26},(_,j)=>disk(village,0,0,0,.086,.072,j%3?sky:white))
  // Pencil towers and a pinwheel mark the long road. The hill is the repair shop.
  const way=group(path),workshop=group(path)
  const mills=[]
  for(let i=-4;i<=4;i++){
    const cluster=group(way,i*4.61,0,-3.215)
    for(let j=0;j<3;j++){
      const x=j*.544,h=1.31+.547*(j===1?2:1)+.421*sin(i)
      const tint=palette[(i+j+6)%6]
      board(cluster,x,0,0,.512,h,tint,(o,a,r)=>r(cream,-.26,h-.285,.535,.098))
      cut(cluster,[[-.252,0],[.252,0],[0,.69]],cream,(o,a,r)=>r(tint,-.15,.402,.301,.312),x,h,0)
    }
    const pole=group(cluster,2.835,0,.044)
    board(pole,0,0,0,.101,1.976,wood)
    const hub=group(pole,0,1.924,.066)
    for(let k=0;k<4;k++){
      const blade=group(hub)
      blade.rotation.z=k*pi/2
      cut(blade,[[0,0],[.431,.751],[-.337,.768]],palette[k])
      cut(blade,[[0,0],[-.337,.768],[-.117,.432]],white,null,0,0,.024)
    }
    disk(hub,0,0,.067,.131,.132,orange)
    mills.push(hub)
  }
  const shop=group(workshop,1.683,0,-3.06)
  board(shop,0,0,0,4.727,2.675,'#e9a251',(o,a,r)=>{
    r(navy,-1.252,0,2.504,2.18)
    for(let j=0;j<6;j++)r('#416784',-1.234,1.12+.164*j,2.461,.144)
    for(const side of sides){
      r(white,side*1.808-.372,1.202,.744,.852)
      r(sky,side*1.808-.293,1.268,.588,.696)
    }
  })
  block(shop,0,2.505,.037,5.014,.289,.47,red)
  for(const s of sides){
    for(let i=0;i<3;i++)disk(shop,s*2.173,.292+i*.331,.204,.306,.304,navy,(o)=>o(cream,0,0,.126))
  }
  disk(shop,0,2.674,.341,.587,.587,navy,(o,a,r)=>{
    o(gold,0,0,.455);o(navy,0,0,.261);o(white,0,0,.083)
  })
  const hill=.114
  function show(scene,age,t,opt={}){
    const room=scene===0||scene===10
    inside.visible=room;outside.visible=!room
    H.scene.background.set(room?'#f6cf92':'#a4d6ec')
    if(room){setRoom(age,scene===10,opt.cover);return}
    yard.visible=scene===1||scene===9
    hide.patch.visible=scene===1
    hide.update(opt.afterDrop||0)
    slide.visible=scene===9
    toys.visible=!yard.visible
    if(!toys.visible)return
    bank.visible=scene===7;path.rotation.z=scene===7?hill:0
    // keep the road above the ground along the entire incline
    path.position.y=scene===7?1.64:0
    gate.visible=scene===2
    if(gate.visible){
      gate.position.set(1.06,0,0);gate.rotation.y=-1.223
      doors.forEach((d,i)=>d.rotation.y=-sides[i]*1.605*(opt.open||0))
    }
    village.visible=scene===4
    clinic.visible=scene===5
    blocks.visible=scene===2||scene===3
    way.visible=scene===6||scene===8
    workshop.visible=scene===7
    if(way.visible)mills.forEach((m,i)=>m.rotation.z=t*.662+i)
    if(clinic.visible)unfoldClinic(rise(age))
    if(village.visible){
      houses.forEach((h,i)=>h(rise(age-i*.104)))
      flames.forEach((f,j)=>{
        const k=Math.min(1,Math.max(0,3*opt.out-j))
        f.visible=k<1;f.rotation.x=-1.55*k
        f.scale.y=(1-k)*(.927+.137*sin(7*t+3*j))
        f.rotation.z=.142*sin(4*t+j)
      })
      spray.forEach((m,i)=>{
        const u=(t*1.279+i/26)%1
        m.visible=u<opt.water
        m.position.set(-1.352+u*3.014,1.173+u*.814+1.106*sin(u*pi)+.066*cos(i*17),.178-1.912*u)
      })
    }
  }
  return {show,path,hill,hide}
}
