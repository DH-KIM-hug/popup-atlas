// 커다란 순무 · paper spec, 16:9. A seated child looks across the furrows.
// Study tn_bg_garden_v2, door_v2, fence_v2, barn_v3, mouse_v2, feast_v2,
// tn_lb_garden_dusk and feast_night, and the old popup's single farm.
// Cut and score cream rag stock. Layered pasture, actual planted rows,
// cottage with a hinged door, gambrel barn, stacked hay, one fixed supper table.
// #fff1c9 #79412f #9a5637 #b8382a #e76534 #f8b938 #e2ca58 #8fab42 #476e3a #254e43 #94cfe0 #414077
// Warm raking key, broad sky fill. Through the evening the windows glow,
// the sun descends and the same hills become silhouettes.
import {T,group,V,seed,pi,sin,cos,mix,ease} from '../paper.js?v=tales29'
import {batch,stock,oval,tint,arch,sunburst} from '../cardstock.js?v=tales29'
import {lightCue} from '../lighting.js?v=tales29'
import {floor} from '../stage.js?v=tales29'

const straw='#efbb60',ivory='#ffeecc',brown='#784026',walnut='#502e2a',leaf='#72923d',pine='#346043',berry='#b7352b'
const roof='#bd3a26',orange='#ed832d',gold='#ffc13b'
const turnip=-3.245,bed=.537,porch=.59,patio=-2.73,doorX=2.49,doorZ=-5.24
const scallop=(x,y,w,h,n=9)=>Array.from({length:n*4},(_,j)=>{
  const t=j*pi/(2*n),s=1+.073*sin(n*t)
  return [x+w*s*cos(t),y+h*s*sin(t)]
})
const blade=(x,y,w,h,a=0)=>[[0,0],[-.39,.26],[-.52,.56],[-.32,.86],[0,1],[.38,.84],[.5,.58],[.37,.23]].map(([u,v])=>[x+u*w*cos(a)+v*h*sin(a),y+v*h*cos(a)-u*w*sin(a)])

function homestead(H,root,stockMat,rnd){
  const b=batch(root,stockMat,'half-lap cottage and gambrel barn')
  const lit=stockMat.clone()
  lit.emissive.set('#ff9e34')
  const windows=batch(root,lit,'lamps inside the farm')
  function window(x,y,w,h,z){
    b.box(x-w/2-.08,y-.07,z,w+.16,h+.18,walnut,.08)
    windows.box(x-w/2,y,z+.017,w,h,'#fbd480')
    b.box(x-.023,y,z+.037,.046,h,brown,.025)
    b.box(x-w/2,y+h*.52,z+.04,w,.05,brown,.024)
    b.box(x-w/2-.136,y-.087,z+.12,w+.272,.103,'#b26a36',.146)
    for(const s of [-1,1]){
      const a=x+s*(w*.5+.183)
      b.box(a-.115,y-.005,z+.06,.23,h+.044,'#35645b',.068)
      for(let i=0;i<6;i++)b.box(a-.085,y+.046+i*h/6,z+.071,.17,.029,'#759a78')
    }
  }
  const x=1.456,z=doorZ
  b.plane(x,.002,z)
  windows.plane(x,.002,z)
  b.box(-2.09,0,-.04,4.18,2.044,'#ad5b36',2.704)
  for(let i=0;i<10;i++){
    b.box(-2.116,i*.206,.002,4.232,.183,i%2?'#c98651':'#ce8f59',.071)
    for(let j=0;j<4;j++){
      const a=-1.994+rnd()*3.357,y=.056+i*.206+.093*rnd()
      b.line(a,y,a+.158+.462*rnd(),y+.011,.008,.009,'#b17047')
    }
  }
  for(const d of [-1,1])b.box(1.985*d-.067,0,.069,.134,2.01,brown,.118)
  b.box(-2.147,.006,.073,4.294,.171,'#997762',.24)
  for(let j=0;j<15;j++)b.box(-2.106+.283*j,.018,.081,.253,.118,j%2?'#d8b389':'#af8e76')
  window(-1.073,.868,.78,.817,.136)
  for(let i=0;i<10;i++){
    const px=-1.547+.108*i,h=.155+rnd()*.093
    b.sheet(blade(px,.768,.113,h,(rnd()-.5)*1.19),.309,i%2?pine:leaf,.014)
    if(i%2===0)b.sheet(scallop(px,.774+h,.08,.064,6),.342,i%4?'#e1493e':ivory)
  }
  b.box(-1.645,.595,.36,1.14,.167,'#a34a2f',.189)
  b.box(-1.675,.732,.39,1.204,.057,'#e68d4f',.086)
  const ox=doorX-x
  b.box(ox-.582,.063,.12,1.164,1.951,walnut,.082)
  for(const d of [-1,1])b.box(ox-.061+d*.536,.052,.177,.122,1.987,'#f1bd72',.118)
  b.box(ox-.74,.017,.412,1.48,.107,'#af8362',.341)
  // Individual overlapping clay shingles, a ledge and a working porch.
  b.plane(x,2.034,z+.241,0,-1.076)
  b.box(-2.348,0,.042,4.696,2.415,brown,.116)
  for(let j=0;j<8;j++)for(let i=0;i<14;i++){
    const a=-2.357+i*.34+(j%2?-.054:0),v=j*.298
    b.sheet([[a,v],[a+.17,v-.053],[a+.337,v],[a+.337,v+.343],[a,v+.343]],.062+.018*j,
      ['#b8322b','#cb412e','#d24e31','#d75635'][Math.floor(rnd()*4)],.028)
  }
  b.plane(x,0,z)
  b.box(-2.384,1.921,.346,4.768,.116,'#823b29',.129)
  b.box(-1.651,2.351,-.686,.558,1.288,'#947972',.427)
  for(let j=0;j<6;j++)for(let i=0;i<2;i++)
    b.box(-1.65+.276*i,2.49+.188*j,-.649,.26,.17,j%2?'#be8a6a':'#b7927c',.049)
  b.box(-1.724,3.602,-.601,.709,.155,'#ead1a0',.559)
  b.sheet([[ox-.86,1.946],[ox+.86,1.946],[ox,2.634]],.412,brown,.812)
  for(const d of [-1,1]){
    b.line(ox,2.657,ox+d*.914,1.941,.47,.113,ivory)
    b.line(ox,2.737,ox+d*.958,2.005,.488,.106,roof)
  }
  b.dot(ox,2.219,.451,.14,straw)
  b.dot(ox,2.219,.462,.093,pine)
  const gate=group(root,doorX-.459,.128,doorZ+.172)
  const door=batch(gate,stockMat,'planked kitchen door')
  for(let i=0;i<5;i++)door.box(i*.179,0,0,.172,1.79,i%2?'#855033':'#985637',.041)
  for(const h of [.153,1.536])door.box(0,h,.022,.893,.101,brown,.035)
  door.dot(.744,.795,.08,.064,gold)
  door.bind()
  // Barn ridge, loft opening and sliding doors all occupy one lot.
  b.plane(5.916,0,-4.137,-.194)
  b.sheet([[-1.468,0],[1.468,0],[1.468,1.976],[1.082,2.881],[0,3.549],[-1.082,2.881],[-1.468,1.976]],0,berry,2.327)
  for(let i=0;i<17;i++){
    const x=-1.435+.17*i
    b.box(x,0,.019,.148,Math.min(3.4-.6*Math.abs(x),1.895+2.421*(1.464-Math.abs(x))),i%2?'#c34633':'#b0392d')
  }
  for(const d of [-1,1]){
    b.box(d*1.384-.042,0,.065,.084,1.985,ivory,.064)
    b.line(0,3.57,d*1.113,2.884,.118,.097,ivory)
    b.line(d*1.103,2.916,d*1.549,1.94,.116,.105,ivory)
    b.line(0,3.643,d*1.163,2.949,.144,.081,walnut)
    b.line(d*1.139,2.979,d*1.588,1.963,.144,.082,walnut)
    b.line(.024*d,.133,.859*d,1.657,.103,.083,ivory)
    b.line(.025*d,1.665,.865*d,.136,.111,.083,ivory)
    b.box(d*.894-.04,.04,.132,.08,1.696,ivory,.074)
  }
  b.box(-.036,.04,.144,.072,1.696,ivory,.076)
  b.box(-1.06,1.708,.183,2.12,.118,ivory,.118)
  b.box(-.666,2.001,.074,1.332,.854,ivory,.101)
  b.box(-.59,2.072,.124,1.18,.707,walnut)
  for(let j=0;j<22;j++){
    const a=-.549+.049*j
    b.line(a,2.072,a-.034,2.166+rnd()*.166,.148,.044,straw)
  }
  b.box(-.722,2.048,.46,1.444,.071,'#b58149',.396)
  // Straw sheaves between the hayloft and the ground.
  b.plane(4.856,0,-2.826,.135)
  for(const [a,h] of [[-.65,0],[.31,0],[-.13,.55]]){
    b.box(a,h,.26,.944,.555,straw,.71)
    for(let j=0;j<22;j++){
      const pos=h+.012+rnd()*.51,u=a+rnd()*.753
      b.line(u,pos,u+.165,pos-.019,.267,.014,j%2?'#d5883c':'#ffdc7e')
    }
    for(const k of [.129,.766])b.box(a+k,h,.28,.049,.553,'#99632e')
  }
  b.bind()
  windows.bind()
  return {gate,lit}
}

function furrows(root,mat,rnd){
  const b=batch(root,mat,'cut banks and bean rows')
  b.plane(0,-.035,0,0,-pi/2)
  b.box(-24,-10,0,48,32,'#a2b548',.141)
  b.sheet([[-6,1.45],[-4,3.716],[-1,5.673],[5.79,6.638],[8.1,1.776],[3.7,.566],[2,-1.9]],.039,'#d6a564',.03)
  b.sheet([[-1,.53],[.77,1.631],[3.33,3.567],[3.72,2.84],[1.73,.535],[.81,-.716]],.046,'#e4b472')
  // The central soil is wide enough to seat every helper. The near ridges
  // sit below the line of sight to their soles.
  b.sheet([[-8,-4.8],[-7,.628],[-4.82,1.327],[.87,.817],[4.88,.068],[5.07,-4.92]],.074,'#a96a3e',.06)
  for(let i=0;i<5;i++){
    const v=-1.56-.55*i,pts=[]
    for(let j=0;j<=70;j++)pts.push([-7.6+.19*j,v+.059*sin(j*3)+.053*rnd()])
    pts.push([5.7,v-.628],[-7.6,v-.628])
    b.sheet(pts,.085+.004*i,i%2?'#754026':'#85492d',.028)
  }
  for(let i=0;i<760;i++){
    const x=-6.6+rnd()*12,y=-3.63+rnd()*4.4
    b.dot(x,y,.113,.009+.053*rnd(),i%4?'#c0814f':'#6d402c',.016+rnd()*.019,7)
  }
  for(let i=0;i<99;i++){
    const x=-5.811+.105*i
    b.sheet(oval(x,-1.654-.066*sin(i),.126+(.107*rnd()),.066+rnd()*.067,8),.126,i%2?'#965030':'#a55d36',.022)
  }
  b.plane(0,0,0)
  const fence=(a,y,z,count,step,h,paint)=>{
    b.plane(a,y,z)
    for(const k of [.241,h*.706])b.box(-.106,k,-.02,count*step,.088,'#ad784a',.1)
    for(let i=0;i<count;i++){
      const x=i*step,t=h+.054*sin(i)
      b.sheet([[x,0],[x+step*.746,0],[x+step*.746,t],[x+step*.375,t+.143],[x,t]],.056,paint,.065)
      b.dot(x+.091,.281,.069,.018,brown)
    }
  }
  fence(-10,0,-3.917,31,.311,.888,'#f7ce83')
  fence(3.543,0,-4.318,3,.319,.937,ivory)
  fence(3.463,0,-1.399,4,.289,.589,'#f4d99d')
  fence(7.129,0,-2.115,23,.344,1.048,ivory)
  b.plane(0,0,0)
  function bloom(x,h,z,r,c){
    b.sheet(scallop(x,h,r,r,10),z,c,.027)
    b.dot(x,h,z+.025,r*.436,brown,r*.435,14)
    for(let j=0;j<7;j++)b.dot(x+.264*r*sin(j*.897),h+.264*r*cos(j*.897),z+.032,.045*r,straw)
  }
  for(let j=0;j<27;j++){
    const x=-7.503+j*.259,z=-2.811+.319*cos(j*1.731),u=rnd()
    if(x<-4.773||x>-1.51){
      const h=.621+u*1.941
      b.box(x-.031,.003,z,.062,h,leaf,.049)
      for(let k=1;k<4;k++)b.sheet(blade(x,k*h*.212,.211,.523,k%2?-.991:.986),z+.035,k%2?pine:leaf,.015)
      bloom(x,h,z+.043,.133+u*.221,j%3?gold:'#e46928')
    }
  }
  for(let i=0;i<20;i++){
    const x=-7.43+.348*i,z=-1.893+.158*sin(1.72*i)
    if(x<-4.709){
      b.dot(x,.182,z,.249,'#90bd54',.214)
      for(const a of [-1.02,-.46,.26,.95])b.sheet(blade(x,.052,.224,.403,a),z+.058*cos(a),a>0?'#678f46':'#568051',.012)
    }else if(x>-.689){
      b.sheet([[x-.113,.265],[x+.099,.267],[x+.01,.006]],z,orange,.112)
      for(const a of [-.725,0,.725])b.sheet(blade(x,.239,.112,.291+rnd()*.153,a),z+.038,pine,.019)
    }
  }
  for(const [x,z,r] of [[-5.871,1.903,1.11],[-4.943,2.455,.69],[3.947,-1.034,.791],[4.746,-.971,1.13],[5.102,1.936,.922],[5.877,1.27,1.131]]){
    for(let j=-4;j<=4;j++){
      const a=.303*j
      b.sheet(blade(x,.064,.386*r,(.712+.344*rnd())*r,a),z+.043*cos(a),[leaf,pine,'#8baf3d'][Math.abs(j)%3],.029)
      if(j%3===0)bloom(x+.488*r*sin(a),.067+r*(.244+.387*rnd()),z+.141,.118*r,j?ivory:'#fc754d')
    }
  }
  b.plane(4.315,0,-.128)
  b.sheet(arch(0,0,.568,.548),0,'#8e5738',.492)
  b.sheet(arch(0,0,.253,.333),.02,'#4d261e')
  for(let j=0;j<10;j++){
    const a=j*pi/9
    b.dot(.328*cos(a),.038+.332*sin(a),.036,.082,'#b77645',.091)
  }
  b.bind()
}

function distance(H,root,mat,rnd){
  const b=batch(root,mat,'paper hayfields and the orchard')
  const grove=(x,d,h,i)=>{
    const w=.331*h,col=['#8ab054','#6b974a','#568351','#376444'][i%4]
    b.box(x-.062,0,d,.124,h*.819,brown,.082)
    for(const s of [-1,1])b.line(x,h*.324,x+s*w*.53,h*.685,d+.049,.072,brown)
    b.sheet(scallop(x,h*.725,w,h*.37,11),d-.134,col,.127)
    b.sheet(scallop(x-.147*w,h*.708,w*.764,h*.316,7),d-.037,tint(col,1.27),.049)
    for(let j=0;j<13;j++){
      const v=6.28*rnd(),a=.85*rnd()
      b.sheet(blade(x+a*w*cos(v),h*.67+w*a*sin(v),.136,.247,1.576*sin(v)),d+.083,j%4?col:'#e2be46',.01)
    }
  }
  b.plane(0,0,0)
  for(let j=0;j<4;j++){
    const pts=[[-33,-2],[33,-2]]
    for(let i=100;i>=0;i--){
      const x=-33+i*.66
      pts.push([x,1.29+j*.722+1.11*sin(.248*x+1.736*j)+.379*cos(.684*x-j)])
    }
    b.sheet(pts,-9-j*2.58,['#b4b749','#85aa52','#557e55','#608a86'][j],.132)
  }
  for(let i=0;i<26;i++){
    const x=-23+1.792*i
    if(x>-.58&&x<3.6)continue
    grove(x,-7.669-rnd()*1.54,2.815+2.778*rnd(),i)
  }
  grove(-6.551,-4.1,3.96,7)
  grove(8.303,-3.715,4.19,4)
  b.bind().castShadow=false
  const unlit=(c)=>new T.MeshBasicMaterial({map:H.paper.map,color:c,side:T.DoubleSide})
  const clouds=group(root),milk=unlit('#fffcde'),stars=group(root),night=unlit('#ffde97')
  const c=batch(clouds,milk,'clouds'),s=batch(stars,night,'star holes')
  for(let j=0;j<10;j++){
    const x=-31+j*6.963,y=4.68+2.456*rnd(),r=.471+rnd()*.641
    c.box(x-r*1.48,y,-18,3*r,.51*r,ivory)
    for(const k of [-1,0,1])c.dot(x+k*r,y+.439*r,-18+.004*k,(k?.544:.884)*r,ivory)
  }
  for(let i=0;i<114;i++)s.sheet(sunburst(rnd()*43-21,rnd()*7+3,.039+rnd()*.111,4),-17,ivory)
  c.bind().castShadow=false
  s.bind().castShadow=false
  const solar=unlit('#ffde71'),disc=group(root)
  const sun=batch(disc,solar,'the sun and harvest moon')
  sun.dot(0,0,0,1.187,ivory,1.187,48)
  sun.bind().castShadow=false
  const palette=['#ffde71','#ff9347','#ffe392'].map(c=>new T.Color(c))
  const fleece=['#fff9e7','#ffa071','#605585'].map(c=>new T.Color(c))
  return (t,dusk,dark)=>{
    clouds.position.x=.763*sin(t*.143)
    stars.visible=dark>.12
    night.color.copy(palette[2]).multiplyScalar(dark)
    milk.color.copy(fleece[0]).lerp(fleece[1],dusk).lerp(fleece[2],dark)
    solar.color.copy(palette[0]).lerp(palette[1],dusk).lerp(palette[2],dark)
    disc.position.set(-5.366+1.06*dusk,6.312-2.145*dusk+2.354*dark,-16.85)
  }
}

export function farm(H,tl){
  const root=group(H.scene),mat=stock(H),rnd=seed(397)
  root.name='Turnip • shared kitchen garden'
  furrows(root,mat,rnd)
  const {gate,lit}=homestead(H,root,mat,rnd)
  const clouds=distance(H,root,mat,rnd)
  const day=lightCue([0,'tn_bg_feast_v2','sun',59,19,19])
  const late=lightCue([0,'tn_bg_feast_v2','amber',59,14,37])
  const lamp=lightCue([0,'tn_lb_feast_night','glow',59,76,31])
  for(const a of [day,late,lamp])Object.assign(a.post,{
    focusBand:.608,ramp:.39,maxBlur:5.3,hazeAmount:.205,hazeStart:3.6,hazeEnd:19.4,
    haze:'#ecdfbd',contrast:1.033,falloff:.067,exposure:.976,saturation:.967})
  const shine={...day,ki:day.ki*1.23,key:'#ffdf9b',post:{...day.post,exposure:1.044}}
  Object.assign(late,{key:'#ffb65b',ki:2.629,fill:'#edb9a0',fi:1.263})
  Object.assign(late.post,{tint:[1.076,.873,.826],haze:'#e88357'})
  Object.assign(lamp,{key:'#ffcf85',ki:2.039,fill:'#abb0f6',fi:1.286,sky:'#8ba0d9'})
  Object.assign(lamp.post,{exposure:.86,tint:[.961,.938,1.111],haze:'#493863'})
  const sky=['#88cdea','#ff9966','#383668'].map(c=>new T.Color(c))
  const at=(p,n,d=0)=>tl.scenes[p-1].lines[n-1].t0+d
  const cam=H.camera
  return {
    show(on){root.visible=on},
    place(ctx,lens){
      const {t,idx}=ctx
      const dinner=idx===9
      const dusk=ease(t,at(9,1),at(9,3,2.1))
      const dark=ease(t,at(10,3,1),at(10,6,1.457))
      const move=ease(t,at(9,6,2.687),at(10,2,-.49))
      const a=dinner?porch:0,b=dinner?patio:0
      root.position.set(-a,floor-.04,-b)
      root.visible=true
      const opens=(p,n,sec,d)=>ease(t,at(p,n,d),at(p,n,d+.769))-ease(t,at(p,n,d+sec),at(p,n,d+sec+.813))
      gate.rotation.y=-1.678*(opens(1,5,5.444,3.33)+opens(3,8,3.176,-.416)+opens(4,3,3.098,-.29))
      clouds(t,dusk,dark)
      lit.emissiveIntensity=.08+.441*dusk+1.02*dark
      const sun=opens(2,2,1.677,2.216)
      if(sun>0)H.mixMood(day,shine,sun)
      else if(dark>0)H.mixMood(late,lamp,dark)
      else H.mixMood(day,late,dusk)
      H.scene.background.copy(sky[0]).lerp(sky[1],dusk).lerp(sky[2],dark)
      // Each hold lasts through a whole action. Widen only when another
      // helper needs room. No cut to an isolated doorway or animal insert.
      const plant=ease(t,at(2,5),at(3,1,.485))
      const family=ease(t,at(3,7,-.213),at(3,8,.127))
      const helpers=ease(t,at(5,5,3.12),at(6,2,-.413))
      const high=ease(t,at(6,6,4.33),at(7,2,-.314))-ease(t,at(7,4,.323),at(7,5,-.15))
      const finish=ease(t,at(10,6,1.844),tl.duration-.485)
      const x=mix(-2.041+.412*plant+1.276*family+.574*helpers+.229*high,porch,move)
      const y=mix(1.479+.04*plant+.041*family+.173*helpers+.2*high,1.538,move)
      const z=mix(.33,patio+.075,move)
      const width=mix(8.974+.364*plant+1.328*family+.829*helpers+.857*high,10.774,move)+finish*.587
      const pitch=mix(.19+.028*plant-.047*family+.053*helpers-.067*high,.302,move)
      const yaw=mix(-.138+.077*plant+.107*family-.082*helpers,.171,move)
      const distance=width/(2*Math.tan(14*pi/180)*(16/9))
      lens.target.set(x-a,y,z-b)
      cam.position.set(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)).multiplyScalar(distance).add(lens.target)
      cam.lookAt(lens.target);cam.updateMatrixWorld()
      lens.setFocus(...lens.target.toArray())
      lens.fitShadow(lens.lights,lens.target)
      ctx.plate=dinner?(dark>.54?'tn_lb_feast_night':'tn_bg_feast_v2'):dusk>.5?'tn_lb_garden_dusk':'tn_bg_garden_v2'
      ctx.farm={turnip,bed,doorX,doorZ,at,a,b,porch,patio,move,dusk,dark}
      ctx.world.root.userData.journey='farm'
    }
  }
}
