import {T,pi,tau,sin,cos,mix,red,ruby,cream,gold,dark,wood,leaf,ink,rose,blue,group,put,cut,soft,oval,rect,petal,paint,seed,slotted,fold,boxFold,rise} from './stock.js?v=linen3'
import {food,flower} from './cast.js?v=linen3'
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
          for(const k of sides){
            r('#85b7b0',x+k*.234-.202,1.211,.393,.962)
            r('#567675',x+k*.711-.136,1,.262,1.204)
            for(let i=0;i<4;i++)r(cream,x+k*.711-.096,1.089+i*.256,.191,.043)
          }
          r(cream,x-.036,1,.072,1.251);r(cream,x-.51,1.55,1.02,.072)
          r(wood,x-.719,.833,1.438,.187)
          for(let j=0;j<7;j++){
            o(leaf,x+(j-3)*.162,1,.131,.182,j*.733)
            o(j%2?red:gold,x+(j-3)*.162,1.104+.117*sin(j),.089)
          }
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
  cut(frame,rect(5.722,2.94),ink,null,0,0,-3.361,{pxPerUnit:58})
  const door=group(frame,hingeX,.026,.034)
  cut(door,rect(1.549,2.201,.775),blue,(o,a,r,l)=>{
    for(let i=0;i<7;i++)r('#345458',i*.222,0,.022,2.4)
    r(ink,0,.177,1.59,.119);r(ink,0,1.966,1.59,.119);o(gold,1.356,1.068,.094)
    for(let i=0;i<14;i++)o(i%4?leaf:rose,.776+.216*sin(i*.45),1.527+.253*cos(i*.45),.089,.122,i*.45)
  },0,0,0,{pxPerUnit:150})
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
    plant(flowers[(i+15)%6],i+.19,2.524+.37*cos(i),.648+r()*.466,.26*sin(i))
  }
  if(!yard)plant(models[2],2.548,-1.543,1.017,.591)
  else for(const s of sides)plant(models[s+2],s*3.962,-1.798,1.02,.686)
  for(let i=0;i<103;i++){
    const x=r()*30-15,z=(i%2?1:-1)*(1.638+1.821*r())
    if(yard&&Math.abs(x)<1.351)continue
    plant(i%8?flowers[i%6]:mushroom,x,z,.512+r()*.651,r()*.97-.481)
  }
  for(const s of sides)for(let i=0;i<9;i++)plant(models[i%6],s*(14.62+r()*3),i-4,.764+r()*.371,.527)
  if(yard)for(const s of sides)for(let i=0;i<5;i++)plant(flowers[i],s*(1.481+i*.37),-1.834+r()*.51,.74+.321*r(),r()*.6)
  return {p,door:house?.door,update(t,cover){
    const age=cover?3:yard?t<191? t-162.4:t<282?t-191.56:t<340?t-282.33:t-387.48:t-64.24
    const fall=!cover&&yard&&t>177&&t<179?easeOut(t-177.32):1
    const u=rise(age)*fall
    if(house){house.open(u);house.shell.userData.follow(u)}
    for(const {set,delay} of grove)set(rise(age-delay))
  }}
}
const easeOut=x=>1-Math.min(1,Math.max(0,x))**2
const panel=(p,x,y,z,w,h,c,fn)=>cut(p,rect(w,h),c,fn,x,y,z,{pxPerUnit:w>10?54:119,edgeWidth:.021,thickness:.042,effects:w>10?0:1})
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
    return door
  })
}
function bed(p){
  const b=group(p,2.051,0,-.922)
  panel(b,0,.382,.72,2.861,.341,wood,(o,a,r)=>r(cream,-1.451,.231,3,.17))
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
      o((i+j)%2?butter:rose,x+.15,y+.143,.027)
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
  panel(p,0,.004,5.751,21,9.234,'#c28a5b',(o,a,r,l)=>{
    for(let j=0;j<21;j++){r(j%2?'#da9b63':'#dfa975',-10.6,.46*j,21.2,.448);for(let i=-3;i<4;i++)l('#ab7447',.012,[3*i+j%2,.46*j],[3*i+j%2,.46*j+.452])}
    o(ruby,0,5.462,2.648,1.642);o(butter,0,5.462,2.46,1.474);o('#c9663c',0,5.462,2.319,1.296)
  }).rotation.x=-pi/2
  const x=kitchen?1.641:-.123
  cut(wall,rect(20,5.912),paper,(o,a,r,l,P)=>{
    r('#cb8b55',-10,0,20,.923);r(ink,-10,.851,20,.112)
    P.draw(g=>{for(let j=0;j<9;j++)for(let i=-15;i<=15;i++){
      const x=(i+j%2*.5)*.651,y=1.203+j*.532
      for(const s of sides){g.fillStyle=mint;g.beginPath();g.ellipse(x+s*.049,y,.026,.065,-s*.933,0,tau);g.fill()}
      g.fillStyle=rose;g.beginPath();g.arc(x,y+.063,.048,0,tau);g.fill()
    }})
  },0,0,0,{holes:[rect(1.997,2.018,x,1.069)],pxPerUnit:54,thickness:.042,effects:0})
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
    r(butter,-.3,.733,.6,.102);r(cream,-.4,2.01,.8,.039)
  },x+s*1.061,.887,.149)
  const shelf=group(wall,kitchen?-1.711:2.394,0,.194)
  for(let j=0;j<(kitchen?2:1);j++){
    const y=(kitchen?1.571:2.503)+.824*j
    panel(shelf,0,y,0,2.641,.143,wood)
    for(let i=-2;i<=2;i++){
      if(i>0)cut(shelf,oval(0,0,.23,.23),cream,(o)=>{o(blue,0,0,.171);o(cream,0,0,.14)},i*.461,y+.373,-.041)
      else cut(shelf,soft([[-.176,0],[.181,0],[.181,.251],[.091,.309],[.129,.456],[-.146,.456],[-.089,.316],[-.176,.259]]),[blue,rose,wood][i+2],(o,a,r)=>{r(butter,-.167,.378,.33,.053);o(cream,0,.159,.087)},i*.452,y+.142,-.059)
    }
  }
  if(kitchen)panel(wall,-1.882,0,.659,3.103,1.151,wood,(o,a,r)=>{for(let i=-1;i<=1;i++){r(cream,i-.478,.1,.95,.937);o(wood,i,.857,.048)}})
  const doors=kitchen?[]:cupboard(p),quilt=kitchen?null:bed(p),table=tea(p)
  const up=fold(p,wall,0,0,-2.979)
  return {p,doors,quilt,table,panes,update(t){up(rise(kitchen?t-.202:t<191.56?t-178.2:t<282?t-210.4:t-289))}}
}
