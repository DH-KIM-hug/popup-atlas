// wc_bg_street, wc_cut_parade. Seven folded layers from the last light
// on the hills down to the maple leaves on the near edge of the road.
import {T,V,cut,group,trim,disk,soft,seed,pi,sin,cos,sides,ease,mix} from './paper.js?v=tales28'
import {board,patch,lintel,brass,milk,clay,ink,plum,arch,glow} from './halloween-paper.js?v=tales28'
const barley='#edbf8b',smoke='#34304a',pine='#23364a',grape='#673867',honey='#ffb332'
const paperWhite=new T.Color('#fff')
const star=(x,y,r)=>Array.from({length:10},(_,i)=>{
  const a=i*pi/5,d=i%2?r*.443:r
  return [x+d*sin(a),y+d*cos(a)]
})
function layer(p,z){
  // A set designer marks a point on the front elevation. Keep the same
  // sight line as a row of houses folds further back into the book.
  const k=1-z*Math.tan(pi*14/180)/2.61
  const g=group(p,4.64*(1-k),.92*(1-k),z)
  g.scale.setScalar(k)
  g.userData.stock=p.userData.stock
  return g
}
function wash(P,x,y,r,c){
  P.draw(q=>{
    const g=q.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,c+'dd')
    g.addColorStop(.56,c+'65')
    g.addColorStop(1,c+'00')
    q.fillStyle=g
    q.fillRect(x-r,y-r,r*2,r*2)
  })
}
function nightfall(g){
  const sky=layer(g,-2.541)
  const rand=seed(711)
  const canopy=board(sky,4.64,-.448,0,14.6,5.65,'#1c284e',(o,a,r,l,P)=>{
    P.draw(c=>{
      const h=c.createLinearGradient(0,1.94,0,4.57)
      for(const [u,tint] of [[0,'#e08257'],[.226,'#594274'],[.463,'#263865'],[1,'#142147']])h.addColorStop(u,tint)
      c.fillStyle=h;c.fillRect(-7.3,0,14.6,5.65)
    })
    const edge=seed(731)
    for(let j=0;j<43;j++)o('#e5cb8e',(j%2?-1:1)*(4.65+edge()*2.47),2.139+edge()*2.75,.007+edge()*.008)
    for(let j=0;j<76;j++){
      const x=rand()*9.31-4.644,y=2.395+rand()*1.726
      if((x-3.472)**2+(y-3.304)**2<.456)continue
      if(j%3)o(j%2?'#ffedbb':'#faf2d8',x,y,.008+.008*rand())
      else a('#ffe4a8',q=>{
        q.beginPath()
        for(const p of star(x,y,.022+rand()*.042))q.lineTo(...p)
        q.closePath();q.fill()
      })
    }
    wash(P,3.456,3.294,.781,'#b47051')
  })
  glow(canopy,.415)
  const moon=group(layer(g,-1.979),8.11,2.835,0)
  const rim=glow(disk(moon,0,0,0,.574,.572,'#ffba44'),.498)
  const face=glow(patch(moon,.036,.009,.075,Array.from({length:72},(_,i)=>[.461*cos(pi*i/36),.465*sin(pi*i/36)]),'#ffde95',(o,a)=>{
    o('#ffe9bb',.041,-.011,.462,.454)
    for(const [x,y,k] of [[-.302,.063,.043],[-.194,.224,.091],[.317,-.129,.082],[.231,-.249,.035]])o('#f6be612c',x,y,k)
  },0,247),.678)
  moon.name='paper harvest moon'
  // Distant clouds stop well below the flight loop.
  const ridge=layer(g,-2.281)
  patch(ridge,0,0,0,soft([[-.7,.51],[10,.49],[10,2.175],[8.066,2.181],[6.531,2.683],[4.35,2.234],[1.16,2.753],[-.69,2.408]],2),'#674c7c',(o,a,r,l,P)=>{
    P.draw(c=>{
      const h=c.createLinearGradient(0,1.965,0,2.595)
      h.addColorStop(0,'#f18c576f');h.addColorStop(1,'#e4827200')
      c.fillStyle=h;c.fillRect(-.76,1,10.86,2.37)
    })
  },0,111)
  for(const [x,y,r] of [[1.871,3.112,.059],[2.972,2.787,.044],[4.963,3.357,.065],[7.239,3.245,.052],[5.862,2.888,.042],[.732,3.316,.061],[8.948,3.323,.048]]){
    glow(patch(sky,x,y,.147,star(0,0,r),'#ffd88a'),.893)
  }
  return w=>{
    face.material[0].emissiveIntensity=.672-.438*w
    face.material[0].color.copy(paperWhite).lerp(moonGold,w)
    rim.material[0].emissiveIntensity=.541+.406*w
  }
}
const moonGold=new T.Color('#ed9b51')
function skyline(g){
  const town=layer(g,-1.688),rnd=seed(2948)
  const pieces=[]
  for(let j=0;j<17;j++){
    const x=9.528-j*.624,y=1.72+.245*rnd()
    pieces.push([x,y],[x-.131,y+.172],[x-.156,y+.172],[x-.156,y+.285],[x-.25,y+.285],[x-.25,y+.171],[x-.471,y+.171],[x-.548,y+.086],[x-.619,y])
  }
  patch(town,0,0,0,[[-1,.013],[10.101,.03],[10.102,1.757],...pieces],smoke,(o,a,r,l)=>{
    for(let i=0;i<17;i++){
      const [x,y]=pieces[i*9]
      r(i%2?'#50466d':'#4b4365',x-.612,1.293,.603,y-1.29)
      if(i%3===0||i===2)for(const d of sides)for(const v of [0,1])r(milk,x-.479+.034*d,y-.189+.078*v,.053,.067)
    }
  },0,116)
  const hills=layer(g,-1.341)
  for(const [x,y,r] of [[2.407,2.238,.103],[5.293,2.117,.087],[6.812,1.992,.129]]){
    patch(hills,x,y,-.066,[[-r,-.719],[r,-.719],[r,0],[r*1.43,0],[0,.334],[-r*1.43,0],[-r,0]],'#45426a',(o,a,r,l)=>{
      o(honey,0,-.112,.027,.053);l('#282841',.014,[-.195,.003],[.195,.003])
    })
  }
  // Scalloped shrubs and the dark spires of cypresses break the roofline.
  const row=[[-.755,.014],[9.792,.014]]
  for(let i=0;i<46;i++){
    const x=9.79-.229*i,y=1.735+.249*rnd()
    const tall=[5,7,11,15,19,24,26,31,36,41].includes(i)
    const h=tall?.319+.128*rnd():.141
    for(let j=0;j<9;j++){
      const a=j*pi/8
      row.push([x-.113*(1-cos(a)),y+h*sin(a)*(1-(j%2)*.119)])
    }
  }
  patch(hills,0,0,0,row,pine,(o,a,r,l)=>{
    for(let i=0;i<122;i++)o(i%3?'#30434d':'#243751',9.78-10.58*i/122,1.697+(.017+.118*rnd()),.093,.097)
  },0,103)
}


// Roof returns, lit rooms and shutters are separate from the brick print.
function masonry(a,b,w,h,tint){
  return (o,m,r,l)=>{
    for(const d of sides)for(let j=0;j<7;j++){
      if((j+a)%3===1)continue
      const len=.059+.066*((a+j*b)%2)
      r(tint,d<0?-w/2:w/2-len,.058+j*.143,len,.077)
    }
    r('#603d393b',-w/2,h-.054,w,.063)
  }
}
function cottages(g){
  const row=layer(g,-.702),lights=[]
  // Close the outer lanes on either side of the bakery with fruit trees.
  for(const d of sides){
    const x=4.64+d*5.51
    bushes(row,x,.016,.074,2.109,1.07,'#4e3851')
    for(let i=0;i<3;i++){
      const stem=x+d*(i-1)*.577,h=1.442+i*.448
      board(row,stem,0,.102,.106,h,'#522f31')
      for(let j=0;j<3;j++)bushes(row,stem,h-.651+j*.269,.137+j*.027,1.148-j*.274,.53,['#993c24','#bd4725','#db6d23'][j])
    }
  }
  const slate=['#643a67','#59335e','#562f5d','#724175','#512e57']
  const ochre=['#fac883','#ffdd9f','#f5b076','#ffe398','#ffd4a0']
  for(let i=0;i<5;i++){
    const [x,w,h,top,bay]=[
      [1.326,2.096,.972,1.682,-.628],[3.446,1.878,.948,1.606,-.444],
      [5.169,1.532,.94,1.698,-.492],[6.875,1.712,.913,1.583,-.33],[8.522,1.514,.955,1.742,.027]
    ][i]
    const c=ochre[i],tile=slate[i],shop=i===4
    const home=group(row,x,.014,(i%2)*.075)
    home.rotation.y=[-.063,.116,-.087,.096,.077][i]
    board(home,0,0,0,w,h,c,masonry(i,3,w,h,'#bc794c5c'))
    const lit=[],flaps=[]
    function pane(x,y,w,h,z=.058,rounded=false,shutters=false){
      const frame=group(home,x,y,z),a=w/2
      const plank=rounded?arch(a,h):[[-a,0],[a,0],[a,h],[-a,h]]
      patch(frame,0,-.034,0,plank,'#723b30').scale.set(1.198,1.132,1)
      const glass=glow(patch(frame,0,0,.031,plank,'#ffa534',(o,p,r,l,P)=>{
        wash(P,0,h*.54,h*.73,'#fff7af')
        const cross=y<1?lintel:'#b85b30'
        r(cross,-.012,0,.024,h)
        r(cross,-a,h*.55,w,.022)
      }),.761)
      trim(frame,0,-.025,.081,w+.098,.04,'#a35338')
      lit.push(glass.material[0])
      if(shutters)for(const d of sides){
        const q=group(frame,d*(a+.036),-.027,.036)
        board(q,d*.076,0,0,.151,h+.058,'#613953',(o,a,r,l)=>{
          for(let j=0;j<7;j++)l('#371f3b',.012,[-.068,.028+j*.057],[.068,.028+j*.057])
        })
        flaps.push({q,d})
      }
    }
    if(!shop){
      const ridge=top-h,r=w*.5
      const roof=patch(home,0,h,.031,[[-r-.088,0],[-r+.186,ridge],[r-.131,ridge],[r+.093,0]],tile,(o,a,r,l,P)=>{
        // The staggered ends are nicked into the lower edge of every shingle.
        for(let j=0;j<4;j++){
          const y=ridge*(j+.04)*.25
          l('#d99cb126',.012,[-1.176,y+.024],[1.176,y+.024])
          l('#361b391f',.012,[-1.13,y+.007],[1.13,y+.007])
          for(let k=-5;k<=5;k++){
            const x=.206*(k-.5*j%1)
            l('#38193733',.009,[x,y],[x*.963,y+ridge*.247])
          }
        }
      })
      roof.rotation.x=-.347
      trim(home,0,h-.021,.056,w+.18,.062,'#482540')
      patch(home,bay,.017,.095,[[-.339,0],[.347,0],[.361,h],[0,top-.154],[-.357,h]],c,masonry(i,5,.71,h,'#c078472c'))
      for(const d of sides)trim(home,bay+d*.196,h+(ridge-.176)/2,.14,.068,Math.hypot(ridge-.132,.485),tile,d*.652)
      pane(bay,h+.022,.192,.27,.166,i===0||i===2)
      const front=bay+.751
      const dormer=group(home,front,h,.129)
      patch(dormer,0,0,.011,[[-.164,0],[.159,0],[.153,.219],[0,.407],[-.164,.219]],c)
      for(const d of sides)trim(dormer,d*.098,.294,.055,.046,.316,plum,d*.72)
      pane(front,h+.061,.146,.183,.171)
      if(i===1||i===3){
        patch(home,.263,.067,.104,arch(.18,.708),plum,(o,a,r,l)=>{
          for(const d of sides)r('#502733',d*.086,.009,.014,.532)
          o(honey,0,.519,.129,.136);r(lintel,-.014,.435,.029,.255);o(brass,-.106,.293,.017)
        })
        pane(.635,.449,.181,.361)
        pane(bay,.426,.269,.427,.183,false,i===1)
      }else{
        pane(front,.412,.317,.414,.074,false,true)
        pane(bay,.439,.212,.398,.172,true)
        if(i===0)pane(.81,.526,.146,.339,.093,true)
      }
    }else{
      patch(home,0,h-.011,.047,[[-w/2,0],[0,.853],[w/2,0]],c)
      for(const d of sides)trim(home,d*.398,h+.368,.096,.118,1.262,tile,d*.761)
      glow(disk(home,0,h+.285,.137,.149,.151,honey,(o,a,r,l)=>{
        r(lintel,-.016,-.162,.03,.331)
        r(lintel,-.162,-.014,.316,.027)
      }),.563)
      board(home,-.418,0,.092,.297,.753,plum,o=>o(brass,.093,.315,.016))
      pane(-.418,.458,.202,.261,.134)
      pane(.171,.246,.579,.604,.141)
      for(let j=0;j<9;j++){
        const edge=[[-.077,.181],[.077,.181]]
        for(let i=0;i<=10;i++)edge.push([.077*cos(i*pi/10),-.071*sin(i*pi/10)])
        patch(home,-.616+j*.154,.853,.264,edge,j%2?milk:'#cf5268').rotation.x=-.543
      }
      trim(home,.716,1.027,.172,.422,.038,ink)
      trim(home,.806,.903,.187,.018,.213,ink)
      disk(home,.806,.742,.254,.141,.145,'#d24c57',(o,a,r,l)=>{
        l(milk,.024,...Array.from({length:67},(_,j)=>[.00178*j*cos(.227*j),.00178*j*sin(.227*j)]))
      })
    }
    const flue=group(home,[.687,.023,.09,.451,-.426][i],top-.186,-.291)
    board(flue,0,-.542,0,.147,.864,'#ce855c',(o,a,r,l)=>{
      for(let j=0;j<=4;j++)r('#ae623b',j%2?-.064:-.016,.401+j*.085,.067,.071)
    })
    trim(flue,0,.334,.018,.207,.068,barley)
    for(const d of sides)trim(flue,d*.037,.397,-.042,.061,.152,'#874231')
    lights.push((litShop,t,wind)=>{
      // One shutter pair swings into the wake, then swings back.
      for(const {q,d} of flaps)q.rotation.y=-d*(.138+.871*wind)
      for(const m of lit){
        if(shop)m.color.set('#483058').lerp(paperWhite,litShop)
        m.emissiveIntensity=(shop?litShop:1)*(.69+.79*wind+.053*sin(3.101*t+i))
      }
    })
  }
  return lights
}

function bushes(g,x,y,z,w,h,c){
  const row=[[-w/2,0],[w/2,0]]
  const n=Math.max(3,Math.round(w/.119))
  for(let i=0;i<n;i++){
    const v=h*(.551+.147*cos(i*2.488)+.349*sin(pi*(i+.5)/n))
    for(let j=0;j<6;j++){
      const q=j/5
      row.push([w*.5-w*(i+q)/n,v+h*.132*sin(pi*q)])
    }
  }
  return patch(g,x,y,z,row,c,(o,a,r,l)=>{
    for(let j=0;j<14;j++){
      const u=.35*w*sin(j*1.216)
      o('#94974759',u,h*(.546+.271*cos(j*3.708)),.016,.034,.483*cos(j*1.331))
    }
  })
}
function autumn(g){
  const woods=layer(g,-.225)
  for(const d of sides){
    const m=group(woods,4.64+d*4.577,.017,.088)
    const ochre=['#ad4c24','#c76735','#d48338','#dc782c','#bc5227']
    for(let i=0;i<5;i++){
      const x=d*[.142,-.237,.057,-.083,-.234][i],y=[1.361,1.517,1.93,2.105,1.82][i]+.114*d
      const r=i===4?.388:.483
      const outline=Array.from({length:109},(_,j)=>{
        const a=j*2*pi/109
        const u=r*(.97+.085*cos(13*a)+.034*cos(31*a))
        return [u*cos(a),u*sin(a)]
      })
      patch(m,x,y,.014*i,outline,ochre[i])
    }
    const branch=patch(m,0,0,.122,[[-.121,0],[-.067,1.427],[-.412,1.703],[-.496,1.941],[-.377,1.775],[-.337,1.955],[-.32,1.732],[-.053,1.555],[.024,2.173],[-.087,2.336],[.044,2.223],[.194,2.429],[.081,2.156],[.04,1.799],[.274,1.97],[.337,2.178],[.35,1.956],[.047,1.682],[.142,0]],'#593126')
    branch.scale.x=d
  }
  for(const [x,k] of [[.147,1.13],[.472,.729],[1.057,.589],[2.205,.806],[2.635,.624],[4.652,.761],[6.181,.819],[7.503,.753],[9.164,.723]]){
    bushes(woods,x,.039,.069,.556,k,'#304038')
  }
}
function garlands(g){
  const plank=[[-.116,0],[-.116,.422],[0,.508],[.116,.422],[.116,0]]
  const fence=layer(g,-.092)
  board(fence,4.011,0,0,8.119,.414,'#572f23',(o,a,r,l)=>{
    for(let j=0;j<39;j++){
      const x=-4.06+.208*j
      r(j%3?'#754330':'#663c29',x,.017,.186,.394)
      r('#c87b46',x,.036,.009,.372)
      o('#401f1a',x+.089,.302,.013)
    }
  })
  trim(fence,3.8,.027,.053,8.426,.066,'#663721')
  for(let i=0;i<36;i++){
    const x=.116+i*.223
    if(i%4===0)patch(fence,x,0,.048,plank,i%8?'#6d402b':'#623823')
    else patch(fence,x,.386,.012,[[-.105,0],[0,.099],[.104,0]],i%3?'#754330':'#663c29')
  }
  const flags=[]
  for(const [a,b] of [[1.184,2.706],[2.926,4.183],[4.834,6.439],[6.663,7.873]]){
    const row=[[a,.548]]
    for(let j=1;j<19;j++)row.push([mix(a,b,j/18),.548-.112*sin(pi*j/18)])
    for(let j=18;j>=0;j--)row.push([mix(a,b,j/18),.532-.112*sin(pi*j/18)])
    patch(fence,0,0,.103,row,'#ebca8e')
    for(let j=0;j<4;j++){
      const x=a+(j+.512)*(b-a)/4
      const y=.541-.112*sin(pi*(x-a)/(b-a))
      const q=patch(fence,x,y,.116,[[-.13,.008],[.13,.008],[-.008,-.199]],['#de7042','#319688','#e48479','#ef9624'][j])
      q.rotation.z=-.215*cos(pi*(x-a)/(b-a))
      flags.push(q)
    }
  }
  for(const [x,k] of [[.732,1],[4.481,.827],[6.584,.561]]){
    const web=group(fence,x,.254,.143)
    web.scale.setScalar(k)
    const pt=(j,r)=>[r*cos(j*pi/4+.196),r*.861*sin(j*pi/4+.196)]
    // A single cut with open cells. The tips touch the posts and a
    // second hanging strand on each side anchors it to the pickets.
    const holes=[]
    const edge=(i,r,slack)=>{
      const s=.007/r
      return [pt(i+s,r),pt(i+.5,r-slack),pt(i+1-s,r)]
    }
    for(let i=0;i<8;i++)for(const r of [.103,.194,.289])
      holes.push([...edge(i,r,.133*r),...edge(i,r-.079,.133*(r-.079)).reverse()])
    const border=Array.from({length:16},(_,i)=>pt(i/2,i%2?.264:.306))
    cut(web,border,'#ffebbf',null,0,0,.012,{holes,thickness:.014,pxPerUnit:254,edgeWidth:.003})
    for(const d of sides){
      trim(web,d*.307,.157,0,.011,.239,milk,-d*.387)
      trim(web,d*.323,-.115,0,.012,.252,milk,d*.38)
    }
  }
  return t=>flags.forEach((m,i)=>m.rotation.x=-.251+.136*sin(2.978*t-.822*i))
}

function lamp(g,x){
  const post=group(g,x,.017,0)
  post.scale.y=x<4?1:1.068
  post.name=x<4?'lamp beside the web':'lamp at the sweet shop'
  const side=[[.129,0],[.119,.064],[.082,.091],[.064,.311],[.044,.326],[.041,.993],[.063,1.029],[.083,1.067]]
  const iron='#392839'
  patch(post,0,0,0,[...side,...[...side].reverse().map(([x,y])=>[-x,y])],iron,(o,a,r,l)=>{
    r('#82554e',-.025,.051,.014,.842)
    for(const y of [.058,.263,1.004])r('#8f695d',-.128,y,.26,.019)
  })
  const hinge=group(post,0,1.078,.02)
  patch(hinge,0,0,0,[[-.109,-.042],[.102,-.042],[.18,.315],[.208,.358],[.034,.524],[-.043,.524],[-.214,.362],[-.185,.317]],iron,(o,a,r,l)=>{
    for(const d of sides)l('#8a655d',.018,[0,.536],[d*.105,.334])
    r('#996455',-.198,.327,.393,.016)
  })
  disk(hinge,0,.535,0,.041,.043,ink)
  const glass=glow(patch(hinge,0,0,.032,[[-.082,.007],[.081,.007],[.145,.302],[-.144,.302]],'#ffc159',(o,a,r,l,P)=>{
    wash(P,0,.158,.159,'#fffec1')
    for(const d of sides)l('#713a24',.014,[d*.04,-.004],[d*.054,.326])
  }),1.243)
  return (t,w)=>{
    hinge.rotation.z=.196*sin(10.15*t)*w
    glass.material[0].emissiveIntensity=1.174+.051*sin(4.841*t+x)+w*1.591
  }
}
function bats(g){
  const a=[[0,.049],[.033,.087],[.049,.029],[.087,.064],[.146,.087],[.234,.011],[.167,-.004],[.142,-.061],[.076,-.059],[.036,-.123],[0,-.073]]
  const shape=[...a,...a.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
  const flock=Array.from({length:3},(_,j)=>patch(g,0,0,-1.571+j*.067,shape,'#1d1a2b'))
  return (t,w)=>flock.forEach((m,j)=>{
    const d=t*.487+j*.671
    m.rotation.y=.932*cos(8.693*t+j)
    m.rotation.z=.262*cos(3.265*t+2*j)
    m.scale.setScalar(.681+.089*j)
    m.position.x=6.047+j*.411+1.262*cos(d)-.754*w
    m.position.y=2.944+.126*j+.137*sin(1.129*t+j)+.134*sin(4.618*t+j)
  })
}
const mapleLeaf=[[-.161,.064],[-.084,.07],[-.089,.166],[-.044,.114],[0,.245],[.047,.136],[.106,.172],[.085,.076],[.169,.131],[.171,.053],[.231,.023],[.12,-.064],[.147,-.118],[.017,-.079],[.011,-.198],[-.006,-.179],[-.015,-.068],[-.144,-.12],[-.121,-.045],[-.228,.03],[-.157,.033]]
function leaf(p,x,y,z,k,color,a){
  const obj=patch(p,x,y,z,mapleLeaf,color,(o,a,r,l)=>{
    l('#873b1e74',.011,[0,-.189],[0,.196])
    for(const d of sides)l('#a5532681',.008,[0,-.064],[d*.155,.035])
  })
  obj.scale.setScalar(k)
  obj.rotation.set(-1.391,a,.123,'YXZ')
  return obj
}
function jack(p,x,y,z,k,wink){
  const g=group(p,x,y,z)
  g.scale.setScalar(k)
  trim(g,-.035,.493,-.028,.087,.191,'#4c632a',.323)
  for(const d of sides)disk(g,d*.159,.216,0,.184,.229,'#d94c11').rotation.z=-d*.26
  const face=patch(g,0,.216,.056,soft([[-.334,-.142],[-.207,.258],[0,.296],[.242,.229],[.319,-.141],[.189,-.251],[-.181,-.254]],2),'#f17911',(o,a,r,l,P)=>{
    o('#ff8c13',0,.007,.177,.242)
    for(const d of sides){
      l('#c5460f',.013,[d*.054,.271],[d*.182,.041],[d*.179,-.067],[d*.096,-.219])
      const x=.115*d
      if(wink&&d<0)l(milk,.037,[x-.052,.062],[x,.098],[x+.041,.062])
      else a('#ffef82',[[x-.066,.025],[x+.046,.157],[x+.068,.037]])
    }
    a('#ffed70',[[-.209,-.031],[-.124,-.063],[-.121,-.105],[-.075,-.106],[-.071,-.066],[.072,-.068],[.089,-.104],[.133,-.109],[.14,-.053],[.207,-.021],[.117,-.144],[.018,-.164],[-.134,-.148]])
    wash(P,0,-.023,.15,'#ffdc4f')
  },0,217)
  glow(face,.368)
  return g
}
export function curb(scene){
  const placement=[
    [-3.807,2.191,1.278],[-4.143,1.65,.773],[3.704,2.164,1.187],[4.024,1.306,.842],
  ]
  for(const [i,[x,z,k]] of placement.entries()){
    const g=jack(scene,x,.081,z,k,i===1)
    g.rotation.y=-x*.076
  }
  for(const d of sides){
    bushes(scene,d*4.054,.081,2.871,.943,.369,'#ad4e23')
    bushes(scene,d*3.573,.079,2.721,.766,.222,'#743425')
    for(let j=0;j<6;j++)leaf(scene,d*(2.181+j*.254+.126*cos(j*2.36)),.124+.009*(j%3),2.097+.319*cos(j*4.21+d),.584+.082*(j%4),[brass,'#ba4d18',clay][j%3],d*(j+.472))
    for(const [x,z,k] of [[4.195,.268,1],[4.396,.49,.655],[3.898,-.287,.703]])leaf(scene,d*x,.128,z,k,d>0?clay:brass,d*x)
  }
}
export function street(g){
  const lunar=nightfall(g)
  skyline(g)
  const panes=cottages(g)
  autumn(g)
  const flags=garlands(g)
  const lanterns=[lamp(g,.996),lamp(g,7.57)]
  const batsPass=bats(g)
  // The centres belong to the same folded elevation used by the flight.
  // A brush past a lamp lights the vellum, while the nearby shutters turn.
  const glowAt=(p,x,y,d)=>p?1-ease(Math.hypot(p.x-x,p.y-y),.236,d):0
  let time=0,shop=1
  g.userData.wake=(position,amplitude=0)=>{
    const p=position?g.worldToLocal(position.clone()):null
    const light=(x,y,r)=>amplitude*glowAt(p,x,y,r)
    const eclipse=light(8.261,2.857,1.167)
    lunar(eclipse)
    batsPass(time,eclipse)
    lanterns.forEach((w,j)=>w(time,light(j?7.57:.996,1.317,.938)))
    panes.forEach((w,j)=>w(shop,time,light(1.26+j*1.879,1.136,1.59)))
  }
  return (t,elapsed,lit)=>{
    time=t;shop=lit
    g.userData.wake(null)
    flags(t)
  }
}
