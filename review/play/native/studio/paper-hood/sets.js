import {T,pi,tau,sin,cos,mix,red,ruby,cream,gold,dark,wood,leaf,ink,rose,blue,group,put,cut,soft,oval,rect,petal,paint,seed,slotted,fold,boxFold,rise} from './stock.js?v=folio4'
import {food,flower} from './cast.js?v=folio4'
const sides=[-1,1],lilac='#a87fb0',butter='#f9db91',mint='#83aa77',pine='#275952'
function trees(i){
  const fir=i%3===1,dy=(i%4)*.12
  const crown=fir?[[.18,0],[.18,.739],[1.32,.614],[.73,1.68],[1.168,1.413],[.611,2.411],[.953,2.231],[.382,3.17],[.635,3.111],[0,4.577]]:
    [[.163,0],[.16,1.012],[.721,.841],[1.412,1.281],[1.298,1.799],[1.696,2.367],[1.222,2.833],[1.244,3.407],[.592,3.827],[.513,4.267],[0,4.441]]
  const outline=soft([...crown,...crown.slice(0,-1).reverse().map(([x,y])=>[-x-.11*sin(y*3),y])],fir?1:2)
  return slotted(outline,fir?pine:['#4c7842','#738938','#678431'][i%3],(o,a,r,l)=>{
    if(fir)for(let j=0;j<5;j++){
      const w=1.43-j*.21,y=1.018+j*.674
      a(j%2?'#41755b':'#356751',soft([[-w,y-.233],[0,y+.883],[w,y-.233],[0,y+.084]]))
    }
    else for(let j=0;j<5;j++)o(['#81a345','#a6ae37','#5e903b','#8caa52'][(j+i)%4],sin(j*6.1+i)*.663,1.57+.492*j,.883-.047*j,.778)
    a('#70422a',[[-.22,-.1],[.217,-.1],[.07,2.532],[-.021,3.847],[-.104,2.145]])
    l('#a26031',.044,[-.08,0],[-.019,1.447],[0,2.921])
    for(const s of sides)for(let j=0;j<4;j++){
      const y=1.146+j*.573+(s>0?.136:0),x=s*(.948-.144*j)
      l('#784326',.077,[0,y],[x,y+.434])
      for(let k=0;k<3;k++)o(['#ccbe54','#4f8c58','#93aa4f','#d58a28'][(i+j+k)%4],x*(1.17-k*.336),y+.437-.148*k+dy*.29,.101,.223,s*(k%2?1.076:-.44))
    }
  })
}
function garden(i){
  const f=group(new T.Group()),color=[cream,gold,red,'#6688b3','#ff9b60'][i%5]
  const width=.53+.132*(i%3)
  cut(f,soft([[-width,0],[-.607,.416],[-.381,.228],[-.437,.642],[-.203,.383],[0,.864],[.132,.363],[.426,.69],[.334,.271],[width,.477],[width*.743,0]],1),leaf,(o,a,r,l)=>{
    for(let k=-3;k<=3;k++)o(k%2?'#94ac41':'#608742',k*.155,.214,.082,.233,-k*.312)
  },0,0,-.057,{pxPerUnit:121})
  for(let j=-1;j<=1;j++){
    const b=flower(f,.221*j,0,.026,.511+.149*sin(i+j*3.52),j===1?cream:color)
    b.rotation.z=-.241*j
  }
  return f
}
function flyAgaric(){
  const p=group(new T.Group())
  cut(p,soft([[-.18,0],[.18,0],[.078,.344],[.128,.552],[-.093,.551]]),cream,(o)=>o('#e1ad71',0,.42,.15,.151))
  cut(p,soft([[-.447,.367],[-.388,.642],[-.142,.929],[.11,.938],[.372,.708],[.476,.4],[.135,.476]]),red,(o)=>{
    for(let i=0;i<6;i++)o(cream,.297*cos(i),.669+.161*sin(i),.052,.057)
    o(butter,0,.664,.052)
  },0,0,.037)
  return p
}
// The fascia rides the moving eave. The ridge hinge holds the chimney upright.
function roofTrim(shell){
  const {roofFront,ridge}=shell.userData.parts
  const trim=group(roofFront,0,-.264,.05)
  const hem=[[-3.166,.079],[3.166,.079]]
  for(let i=9;i>=-9;i--){
    const x=i/3
    hem.push([x+.166,-.096],[x+.092,-.187],[x,-.204],[x-.092,-.187],[x-.166,-.096])
  }
  cut(trim,hem,ruby,(o,a,r)=>{
    r('#c45832',-3.2,-.052,6.4,.083)
    r(butter,-3.2,-.066,6.4,.018)
    for(let j=-9;j<=9;j++)o(cream,j/3,-.126,.032)
  },0,0,0,{pxPerUnit:110})
  const chimney=group(ridge,-1.927,-.154,0)
  panel(chimney,0,0,.162,.596,.966,'#ae4a30',(o,a,r,l)=>{
    for(let i=0;i<5;i++){
      const y=i*.18
      r('#ef9960',-.31,y,.62,.018)
      r('#ef9960',i%2?.104:-.116,y,.023,.18)
    }
  })
  for(const sign of sides)panel(chimney,.293*sign,0,0,.322,.966,'#893529').rotation.y=pi/2
  panel(chimney,0,.894,.191,.78,.164,ink,(o,a,r)=>r('#db7744',-.39,.081,.79,.042))
  panel(chimney,0,1.057,.192,.78,.404,wood).rotation.x=-pi/2
}
function windowBox(wall,x){
  const w=group(wall,x,.815,.046)
  cut(w,rect(1.167,1.496),wood,(o,a,r)=>r('#c06738',-.62,1.394,1.25,.068),0,0,0,{holes:[rect(.978,1.196,0,.205)]})
  panel(w,0,.187,.052,.056,1.211,butter)
  panel(w,0,.76,.055,1.05,.057,cream)
  for(const s of sides){
    const shutter=group(w,s*.583,.102,.036)
    shutter.rotation.y=-s*.505
    panel(shutter,s*.125,0,0,.25,1.298,pine,(o,a,r)=>{
      r('#568377',-.093,.058,.186,1.183)
      for(let j=0;j<8;j++)r('#38655a',-.093,.16+j*.139,.186,.042)
    })
    panel(w,s*.635,-.056,.174,.361,.246,wood).rotation.y=pi/2
  }
  panel(w,0,-.056,.351,1.304,.239,'#b85430',(o,a,r)=>{
    r(ink,-.67,.164,1.34,.08)
    for(let j=-3;j<=3;j++)o(butter,j*.172,.093,.021)
  })
  panel(w,0,.179,.374,1.39,.048,wood)
  const plants=group(w,0,.152,.198)
  for(let i=-2;i<=2;i++){
    const f=flower(plants,i*.209,0,.057*cos(i*3),.31+.081*sin(i*4+x),i%2?cream:red)
    f.rotation.z=-i*.125
  }
}
function cottage(p,H){
  const frame=group(p,0,0,-2.311),hingeX=-.773
  const shell=boxFold({w:5.732,d:3.39,wallH:2.94,roofH:1.531,overhang:.31,paper:H.paper,thickness:.053,edgeWidth:.023,print:{pxPerUnit:124},
    holes:{front:[rect(1.554,2.243,0,.019)]},
    paints:{
      front:paint('#f1ce91',(o,a,r,l)=>{
        r(wood,-3,0,6,.236);r(ink,-3,2.657,6,.241)
        for(const s of sides){
          const x=1.745*s
          r(wood,s*2.711-.1,0,.166,3);r(wood,s*.834-.071,0,.142,2.39)
          r(ink,x-.583,.917,1.166,1.394);r(blue,x-.49,1.026,.98,1.184)
          for(const k of sides)r('#85b7b0',x+k*.234-.202,1.026,.404,1.19)
        }
        r(ink,-.95,2.237,1.9,.121);o(wood,0,2.444,.369,.181);o(gold,0,2.444,.263,.093)
      },.415),
      gable:paint(butter,(o,a,r)=>{r(wood,-4,0,8,.267);r(wood,-4,2.611,8,.183)}),
      // Print the overlapping shingle rows together. Each tile used to
      // allocate, shade and read back a full roof-sized relief mask.
      roof:paint('#a65329',(o,a,r,l,P)=>P.draw(g=>{
        for(let j=0;j<6;j++)for(let i=-8;i<=8;i++){
          const x=i*.465+.221*(j%2),y=j*.483-.198
          const tile=soft([[x-.225,y+.544],[x-.225,y],[x,y-.15],[x+.225,y],[x+.225,y+.544]],1)
          g.beginPath()
          for(const [u,v] of tile)g.lineTo(u,v)
          g.closePath()
          g.strokeStyle='#90461f';g.lineWidth=.025;g.stroke()
          g.fillStyle=['#dfa433','#d78e32','#edae45','#c67d29'][(Math.abs(i)+j)%4]
          g.fill()
          g.fillStyle='#f3bd5f';g.fillRect(x-.09,y+.054,.031,.288)
        }
      }))
    }})
  frame.add(shell)
  roofTrim(shell)
  for(const side of sides){
    windowBox(frame,1.745*side)
    panel(frame,side*.853,0,.037,.137,2.322,ink,(o,a,r)=>r('#a25834',-.039,0,.078,2.4))
  }
  panel(frame,0,2.237,.117,1.949,.13,wood)
  panel(frame,0,2.361,.177,2.043,.057,ink)
  panel(frame,0,2.419,.182,2.043,.187,wood).rotation.x=-pi/2
  cut(frame,rect(5.722,2.94),ink,null,0,0,-3.361,{pxPerUnit:58})
  const door=group(frame,hingeX,.026,.034)
  cut(door,rect(1.549,2.201,.775),blue,(o,a,r,l)=>{
    for(let i=0;i<7;i++)r('#345458',i*.222,0,.022,2.4)
    for(const y of [.174,1.959])r(ink,-.02,y,1.61,.119)
  },0,0,0,{pxPerUnit:150})
  const wreath=group(door,.776,1.405,.047)
  cut(wreath,oval(0,0,.338,.342),pine,(o,a,r)=>{
    for(let i=0;i<16;i++)o(i%3?leaf:mint,.275*sin(i*pi/8),.28*cos(i*pi/8),.049,.126,i*pi/8-.692)
  },0,0,0,{holes:[oval(0,0,.193,.196)]})
  for(const s of sides)cut(wreath,oval(s*.093,.304,.115,.061),red,null,0,0,.043).rotation.z=s*.307
  for(const i of [-1,0,1])cut(wreath,petal(6,.268*sin(i),-.266*cos(i),.087,.087,.236),i?butter:rose,null,0,0,.054)
  cut(door,oval(0,0,.103,.109),gold,(o)=>o(butter,-.026,.029,.034),1.361,1.057,.063)
  return {door,open:fold(p,frame,0,0,-2.311),shell}
}
const flora=new WeakMap()
export function outdoors(H,yard){
  if(!flora.has(H))flora.set(H,{
    models:Array.from({length:6},(_,i)=>trees(i)),
    flowers:Array.from({length:6},(_,i)=>garden(i)),mushroom:flyAgaric()
  })
  const {models,flowers,mushroom}=flora.get(H)
  const p=group(H.scene),r=seed(yard?19:107),grove=[]
  const house=yard?cottage(p,H):null
  function plant(m,x,z,k,angle){
    // A clearing for the three flowers. Moving the front border out
    // keeps the stems visible from the high and low camera positions.
    if(!yard&&z>1.62&&Math.abs(x)<1.17)z+=2.36
    const copy=m.clone();copy.scale.setScalar(k)
    const set=fold(p,copy,x,0,z,angle)
    grove.push({set,delay:r()*.27+.041*Math.max(0,3-z)})
  }
  for(let j=0;j<3;j++)for(let i=-9;i<=9;i++){
    const x=i*1.924+r(),z=-3.153-j*2.947-r()*.94
    if(yard&&Math.abs(x)<4&&j<2)continue
    plant(models[Math.floor(r()*6)],x,z,.628+r()*.652,.441+.42*r())
  }
  if(!yard)for(let i=-13;i<=13;i++){
    plant(flowers[(i+14)%6],i+.317,-1.723+.362*sin(i*.96),.614+r()*.664,.31*sin(i))
    plant(flowers[(i+15)%6],i+.19,2.846+.26*cos(i),.648+r()*.466,.26*sin(i))
  }
  if(!yard)plant(models[2],3.736,-1.654,1.123,.24)
  else for(const s of sides)plant(models[s+2],s*3.962,-1.798,1.02,.686)
  for(let i=0;i<103;i++){
    const x=r()*30-15,z=(i%2?1:-1)*(1.888+1.821*r())
    if(yard&&Math.abs(x)<1.351)continue
    plant(i%8?flowers[i%6]:mushroom,x,z,.512+r()*.651,r()*.97-.481)
  }
  for(const s of sides)for(let i=0;i<9;i++)plant(models[i%6],s*(14.62+r()*3),i-4,.764+r()*.371,.527)
  if(yard)for(const s of sides)for(let i=0;i<5;i++)plant(flowers[i],s*(1.481+i*.37),-1.834+r()*.51,.74+.321*r(),r()*.6)
  // Forest understory: three creased leaf silhouettes at each trunk.
  // Printed fronts share their card stock across both sets.
  const shrub=group(new T.Group())
  for(const side of [-1,0,1]){
    const shoot=group(shrub,side*.156,0,side*.039)
    const tip=side?.81:1
    const blade=cut(shoot,soft([[0,0],[-.269,.327],[-.201,.657],[.03,tip],[.198,.64],[.222,.281]],1),
      side===1?'#749544':side?'#416c39':'#3d7350',(o,a,r,l)=>{
        l('#b5ba51',.022,[0,.027],[.009,.684])
        for(let i=0;i<3;i++)l('#9fae51',.016,[-.123,.253+i*.13],[0,.175+i*.13],[.127,.264+i*.13])
      },0,0,0,{pxPerUnit:92})
    blade.rotation.z=-.69*side;shoot.rotation.y=side*.47
  }
  for(let i=-14;i<=14;i++){
    if(yard&&Math.abs(i)<4)continue
    plant(shrub,i+r()*.33,-2.06-r()*.481,.501+r()*.68,r()*.69)
    if(!yard&&Math.abs(i)>1)plant(shrub,i+.64,2.925+r()*.575,.62+r()*.596,r()-.44)
  }
  // Layer the bank behind the tree trunks and the loose blossoms in front.
  // The break at centre keeps the three pickable stems and the feet readable.
  const meadow=group(p)
  if(!yard){
    for(let i=0;i<5;i++){
      const f=flowers[[0,2,1,3,2][i]].clone()
      f.position.set(.934+i*.435,0,1.343+.168*sin(i*2))
      f.rotation.y=.249*sin(i*1.67)
      f.scale.setScalar(.518+.19*sin(i*1.574))
      meadow.add(f)
    }
    for(let i=0;i<3;i++){
      const f=flowers[i+2].clone()
      f.position.set(-1.41-i*.549,0,1.432-.338*i)
      f.scale.setScalar(.558+i*.093)
      meadow.add(f)
    }
  }
  // In portrait the top and bottom of the spread extend beyond the playing area.
  for(const sign of sides){
    for(let j=0;j<2;j++){
      const hill=soft([[-14,-1],[14,-1],[14,2.913],[7,5.438],[3,5.598],[-3,3.372],[-10,5.98],[-14,3.65]])
      cut(p,hill,j?'#acc18e':'#96ab71',null,sign*(9+j*4),0,-12.5-3*j+.212*sign,{pxPerUnit:26,effects:0}).scale.x=sign
    }
    for(let j=0;j<7;j++){
      plant(shrub,sign*(1.637+j*.692),5.754+.62*sin(j),.764+.102*j,sign*.312)
      if(j%2===0)plant(flowers[j%5],sign*(1.49+j*.725),5.643+.594*sin(j),.826,-sign*.258)
    }
  }
  return {p,door:house?.door,update(t,cover){
    meadow.visible=!yard&&t>=115.32&&t<148.38
    const age=cover?3:yard?t<191? t-162.4:t<282?t-191.56:t<340?t-282.33:t-387.48:t-64.24
    const fall=!cover&&yard&&t>177&&t<179?easeOut(t-177.32):1
    const u=rise(age)*fall
    if(house){house.open(u);house.shell.userData.follow(u)}
    for(const {set,delay} of grove)set(rise(age-delay))
  }}
}
const easeOut=x=>1-Math.min(1,Math.max(0,x))**2
const panel=(p,x,y,z,w,h,c,fn)=>cut(p,rect(w,h),c,fn,x,y,z,{pxPerUnit:w>30?38:w>10?54:119,edgeWidth:.021,thickness:.042,effects:w>10?0:1})
// The same small cut tulip appears on the cottage, the curtain and the
// cupboard. Keep secondary colours quiet behind faces and hands.
function tulip(p,x,y,z,k,color){
  const sprig=group(p,x,y,z)
  sprig.scale.setScalar(k)
  cut(sprig,soft([[-.026,0],[-.262,.253],[-.122,.234],[-.022,.121],[-.021,.369],[.026,.369],[.022,.156],[.251,.293],[.183,.097],[.029,0]],1),pine)
  cut(sprig,soft([[-.169,.508],[-.068,.448],[0,.583],[.083,.436],[.17,.502],[.136,.291],[0,.216],[-.122,.293]],1),
    color,(o)=>o(butter,0,.333,.046,.069),0,0,.035)
}
function windowTrim(wall,x,kitchen){
  const hue=kitchen?'#a03c24':'#704773'
  const pelmet=group(wall,x,3.094,.185)
  const edge=[[-1.47,.135],[1.47,.135]]
  for(let n=7;n>=-7;n--){
    edge.push([n*.193+.096,-.028],[n*.193,-.16],[n*.193-.096,-.028])
  }
  cut(pelmet,soft(edge,1),hue,(o,a,r,l)=>{
    r(kitchen?'#da6534':'#966398',-1.6,.01,3.2,.079)
    for(let n=-7;n<=7;n++)o(cream,.193*n,-.047,.023)
  })
  for(const side of sides){
    panel(pelmet,1.28*side,-2.083,-.127,.118,2.08,hue)
    const knot=group(pelmet,side*1.067,-1.407,.047)
    for(const s of sides)cut(knot,oval(.101*s,0,.123,.068),hue,null,0,0,0).rotation.z=s*.27
    cut(knot,oval(0,0,.057,.058),gold,null,0,0,.036)
  }
}
function kitchenTrim(wall){
  const apron=group(wall,-1.88,0,.695)
  for(const s of [-1,0,1]){
    cut(apron,rect(.802,.766),wood,null,s,.188,0,{holes:[rect(.762,.719,0,.024)],thickness:.023})
    tulip(apron,s,.334,.024,.73,'#bf4f2a')
  }
  panel(wall,-1.881,1.147,.725,3.236,.081,ink)
  panel(wall,-1.881,1.22,.726,3.236,.761,'#ad6038').rotation.x=-pi/2
  for(const s of sides)panel(wall,-1.88+1.55*s,0,.328,.69,1.158,wood).rotation.y=pi/2
  const pot=group(wall,-2.74,1.222,.274)
  cut(pot,soft([[-.343,.024],[-.414,.302],[-.283,.476],[.211,.469],[.477,.302],[.316,.018]]),blue,(o,a,r)=>{
    r(cream,-.446,.112,.874,.097)
    for(let i=-2;i<=2;i++)o(gold,.137*i,.166,.023)
  })
  for(const s of sides)cut(pot,oval(.385*s,.339,.154,.093),ink,null,0,0,-.045,{holes:[oval(.385*s,.339,.106,.054)]})
  cut(pot,oval(0,.436,.39,.087),pine,null,0,0,.035)
  cut(pot,oval(0,.551,.089,.075),wood)
  const clock=group(wall,-4.234,2.193,.164)
  cut(clock,soft([[-.404,-.359],[-.446,.261],[0,.682],[.45,.261],[.403,-.359]],1),ink)
  cut(clock,oval(0,.058,.362,.358),cream,(o,a,r,l)=>{
    for(let i=0;i<12;i++)o(wood,.296*sin(i*pi/6),.058+.296*cos(i*pi/6),.017)
    l(ink,.034,[-.182,.166],[0,.058],[.094,.287]);o(ruby,0,.058,.036)
  },0,0,.043)
  cut(clock,rect(.038,.252),wood,null,0,-.57,-.019)
  cut(clock,oval(0,-.621,.126,.127),gold,null,0,0,.026)
  return clock
}
function cupboard(p){
  const a=group(p,-2.432,0,-1.69)
  panel(a,0,0,-.535,2.163,2.839,'#402029')
  panel(a,0,.138,0,2.142,1.163,wood).rotation.x=-pi/2
  for(const s of sides)panel(a,s*1.051,0,0,1.172,2.819,wood).rotation.y=s*pi/2
  panel(a,0,2.682,.563,2.279,.148,ink)
  cut(a,soft([[-1.107,2.794],[0,3.259],[1.141,2.788]]),wood,(o)=>o(gold,0,2.929,.137,.066),0,0,.581)
  return sides.map(s=>{
    const door=group(a,s*1.014,.016,.578)
    panel(door,-s*.507,0,0,1.011,2.681,wood,(o,a,r,l)=>{
      r(ink,-.442,.191,.884,2.371);r('#ad6634',-.39,.243,.78,2.256)
      for(let i=0;i<3;i++)l('#955628',.025,[-.262+.259*i,.32],[-.242+.259*i,2.403])
      o(gold,-s*.34,1.253,.068)
    })
    for(const y of [.576,1.709])tulip(door,-s*.502,y,.047,.912,butter)
    panel(door,-s*.503,1.31,.053,.757,.041,wood)
    return door
  })
}
function bed(p){
  const b=group(p,2.051,0,-.922)
  panel(b,0,.382,.72,2.861,.341,wood,(o,a,r)=>{
    r(cream,-1.451,.231,3,.17)
    r(ink,-1.451,.022,3,.036)
    for(let i=-7;i<=7;i++){
      o(butter,i*.18,.147,.035)
      for(const sign of sides)o('#d78144',i*.18+sign*.055,.139,.016,.041,-sign*.746)
    }
  })
  panel(b,0,.714,.719,2.841,1.49,cream).rotation.x=-pi/2
  for(const s of sides){
    const post=group(b,s*1.429,0,0);post.rotation.y=pi/2
    panel(post,0,.216,0,1.498,s>0?1.511:.73,wood,(o,a,r)=>r(ink,-.8,.41,1.6,.043))
    for(const k of sides)panel(post,k*.73,0,.054,.095,s>0?1.927:1.014,ink)
  }
  // Two sloped folds bridge the sleeper. The front drop joins the top
  // at the same crease, with a narrow ivory binding at the open end.
  const pillow=group(b,-.63,.746,0)
  cut(pillow,soft([[-.61,.01],[-.56,.172],[-.18,.235],[.51,.189],[.57,.01]]),cream,null,0,0,0,{thickness:1.01})
  const quilt=group(p,2.017,.736,-.922)
  const pattern=(o,a,r)=>{
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      const x=-.75+.3*i,y=j*.286
      r((i+j)%2?lilac:cream,x,y,.302,.288)
      for(let k=0;k<4;k++){
        const a=k*pi/2
        o((i+j)%2?'#dcc1db':'#eab99d',x+.15+.057*cos(a),y+.143+.057*sin(a),.039,.023,a)
      }
      o((i+j)%2?butter:rose,x+.15,y+.143,.026)
    }
    r(cream,-.757,0,.088,1.6)
  }
  const flap=group(quilt,.728,0,0)
  panel(flap,0,-.168,.794,1.49,.846,lilac,pattern)
  panel(flap,0,.678,.794,1.49,.587,lilac,pattern).rotation.x=-.966
  panel(flap,0,1.012,.311,1.49,1.061,lilac,pattern).rotation.x=-pi/2
  quilt.userData.frame=b
  return quilt
}
function tea(p){
  const a=group(p,0,0,.24)
  for(const x of [-.87,.87])panel(a,x,0,.31,.175,.97,ink)
  cut(a,oval(0,0,1.26,.712),cream,(o)=>o('#efd9ae',0,0,.93,.474),0,1,.011,{pxPerUnit:126}).rotation.x=-pi/2
  panel(a,0,.837,.568,2.154,.167,cream,(o,a,r)=>{for(let i=-6;i<=6;i++)o(rose,i*.163,.095,.04)})
  for(let j=-1;j<=1;j++){
    const f=food(a,j+1);f.position.set(j*.692,j?1.165:1.045,.251);f.scale.setScalar(1.38)
    cut(a,oval(0,0,.223,.064),blue,(o)=>o(cream,0,.023,.187,.028),j*.692,1.066,.247)
  }
  cut(a,soft([[-.166,0],[.173,0],[.204,.251],[.124,.409],[-.111,.409],[-.143,.219],[-.378,.317],[-.243,.071]]),blue,(o,a,r)=>{r(gold,-.235,.138,.51,.046);o(cream,0,.349,.134,.032)},.392,1.044,-.021)
  return a
}
export function interior(H,kitchen){
  const p=group(H.scene),wall=group(p),paper=kitchen?'#f9dcab':'#f4d5b1'
  panel(p,0,.004,17.251,36,20.734,'#c28a5b',(o,a,r,l)=>{
    for(let j=0;j<46;j++){r(j%2?'#da9b63':'#dfa975',-18.1,.46*j,36.2,.448);for(let i=-6;i<7;i++)l('#ab7447',.012,[3*i+j%2,.46*j],[3*i+j%2,.46*j+.452])}
    o(ruby,0,16.962,2.648,1.642);o(butter,0,16.962,2.561,1.578)
    o(kitchen?'#b54e2f':'#99403a',0,16.962,2.486,1.509)
    for(let i=0;i<72;i++){
      const t=i*tau/72
      o(i%3?'#e48754':butter,2.349*cos(t),16.962+1.405*sin(t),.078,.033,t)
    }
    o(kitchen?'#d77b48':'#be5a38',0,16.962,2.167,1.302)
    o(kitchen?'#c9663c':'#b64d36',0,16.962,2.111,1.258)
  }).rotation.x=-pi/2
  // Folded rails cast a thin, continuous shadow under the wallpaper.
  for(const [y,h,z,c] of [[.049,.128,.052,wood],[.807,.096,.062,wood],[.902,.052,.108,'#dfa662']]){
    panel(wall,0,y,z,12,h,c)
  }
  const x=kitchen?1.641:-.123
  cut(wall,rect(34,10.124),paper,(o,a,r,l,P)=>{
    r('#cb8b55',-17,0,34,.923);r(ink,-17,.851,34,.112)
    for(let i=-12;i<13;i++){
      r('#b87544',.502*i,.086,.031,.776)
      r('#e6ae72',.502*i+.031,.086,.019,.771)
    }
    P.draw(g=>{for(let j=0;j<17;j++)for(let i=-27;i<=27;i++){
      const x=(i+j%2*.5)*.651,y=1.203+j*.532
      for(const s of sides){g.fillStyle=mint;g.beginPath();g.ellipse(x+s*.049,y,.026,.065,-s*.933,0,tau);g.fill()}
      g.fillStyle=rose;g.beginPath();g.arc(x,y+.063,.048,0,tau);g.fill()
    }})
  },0,0,0,{holes:[rect(1.997,2.018,x,1.069)],pxPerUnit:44,thickness:.042,effects:0})
  // The window is a real aperture. Two casements swing out into the
  // space between the wall and a separate print of the wood outside.
  const view=group(wall,x,1.041,.048)
  cut(view,rect(2.205,2.195),wood,null,0,0,0,{holes:[rect(1.957,1.99,0,.093)]})
  panel(view,0,-.032,.086,2.382,.112,wood)
  const panes=sides.map(s=>{
    const hinge=group(view,.984*s,.085,.031)
    panel(hinge,-.492*s,0,0,.985,2.001,cream,(o,a,r)=>{
      r('#a8cdd0',-.454,.044,.91,1.923)
      if(s<0)o(gold,-.124,1.463,.189)
      for(let j=-1;j<2;j++)o(mint,j*.296,.361,.24,.436+.174*cos(j*2))
      r(cream,-.51,.97,1.02,.081)
    })
    return hinge
  })
  if(!kitchen)panel(p,0,-.3,-6.421,17,5.25,'#b4d2c2',(o,a,r)=>{
    for(let j=-11;j<=11;j++)o(j%2?pine:leaf,.74*j,1.017,.77,1.2+.53*cos(j*4))
    r('#b1b76a',-9,0,18,.884)
  })
  for(const s of sides)cut(wall,soft([[-.313,0],[.213,0],[.087,.802],[.36,2.214],[-.394,2.208],[-.141,.811]],1),kitchen?'#d9773e':lilac,(o,a,r)=>{
    for(const i of sides){
      a(kitchen?'#b75130':'#865790',[[i*.246,2.23],[i*.103,.791],[i*.068,2.23]])
      a(kitchen?'#f8a951':'#c99bc1',[[i*.21,.013],[i*.091,.746],[i*.064,.013]])
    }
    r(butter,-.3,.733,.6,.102);r(cream,-.4,2.01,.8,.039)
    r(cream,-.401,.094,.808,.039)
    for(let i=-2;i<=2;i++)o(butter,i*.113,.184,.023)
  },x+s*1.061,.887,.149)
  windowTrim(wall,x,kitchen)
  const clock=kitchen?kitchenTrim(wall):null
  panel(wall,0,4.012,.126,34,.148,wood,(o,a,r)=>r(ink,-17,.104,34,.044))
  for(const side of sides)panel(wall,4.996*side,0,.108,.203,9.994,wood,(o,a,r)=>r(ink,-.019,0,.048,9.994))
  const shelf=group(wall,kitchen?-2.363:2.394,0,.194)
  for(let j=0;j<(kitchen?2:1);j++){
    const y=(kitchen?1.571:2.503)+.824*j
    panel(shelf,0,y,.091,2.641,.124,wood,(o,a,r)=>{
      r('#d38b4d',-1.339,.061,2.678,.032)
      r(ink,-1.339,0,2.678,.032)
    })
    panel(shelf,0,y+.126,.105,2.641,.296,wood).rotation.x=-pi/2
    for(const side of sides)cut(shelf,[[0,0],[.281,.268],[0,.268]],ink,null,side*1.063,y-.264,-.165).rotation.y=-pi/2
    for(let i=-2;i<=2;i++){
      if(kitchen&&i<0&&!j)continue
      if(i>0)cut(shelf,oval(0,0,.23,.23),cream,(o)=>{o(blue,0,0,.171);o(cream,0,0,.14)},i*.461,y+.373,-.041)
      else cut(shelf,soft([[-.176,0],[.181,0],[.181,.251],[.091,.309],[.129,.456],[-.146,.456],[-.089,.316],[-.176,.259]]),[blue,rose,wood][i+2],(o,a,r)=>{r(butter,-.167,.378,.33,.053);o(cream,0,.159,.087)},i*.452,y+.142,-.059)
    }
  }
  if(kitchen)panel(wall,-1.882,0,.659,3.103,1.151,wood,(o,a,r)=>{for(let i=-1;i<=1;i++){r(cream,i-.478,.1,.95,.937);o(wood,i,.857,.048)}})
  if(kitchen){
    const stool=group(p,1.935,0,.216)
    for(const s of sides)for(const z of [-.203,.203]){
      panel(stool,.263*s,0,z,.091,.695,wood).rotation.z=s*.085
      panel(stool,.263*s,0,z,.091,.695,ink).rotation.y=pi/2
    }
    for(const z of [-.207,.207])panel(stool,0,.55,z,.57,.143,wood,(o,a,r)=>{
      r(ink,-.29,.101,.59,.018)
      for(let i=-2;i<=2;i++)o(butter,i*.106,.054,.017)
    })
    panel(stool,0,.708,.312,.81,.632,cream).rotation.x=-pi/2
    panel(stool,0,.568,.323,.81,.156,cream,(o,a,r)=>{
      for(let j=0;j<2;j++)for(let i=0;i<11;i++)if((i+j)%2)r('#c75a3a',-.411+i*.076,j*.076,.078,.078)
    })
  }
  const doors=kitchen?[]:cupboard(p),quilt=kitchen?null:bed(p),table=tea(p)
  const up=fold(p,wall,0,0,-2.979)
  return {p,doors,quilt,table,panes,update(t){if(clock)clock.rotation.z=.026*sin(t*3.36);up(rise(kitchen?t-.202:t<191.56?t-178.2:t<282?t-210.4:t-289))}}
}
