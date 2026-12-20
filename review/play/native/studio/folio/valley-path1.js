import {sides,tau,bark,umber,cream,ivory,red,brass,slate,oval,quad,roof,arch,sunburst,tint,stock,batch} from './cardstock.js?v=tales29'
// One physical landscape per tale. Fold the banks, buildings, leaves and
// their return edges into batches on the same fibrous stock as the cast.
import {T,V,group,mix,ease,sin,cos,pi,seed,soft} from './paper.js?v=tales29'
import {hedgerows,dress} from './gardens.js?v=tales29'
import {plates} from './plates.js?v=tales29'
import {routes} from './routes.js?v=tales29'
const groves={
  valley:['#839364','#a0b661','#547e46','#275e48','#f6b43d','#df7650'],
  pine:['#909952','#708633','#44794b','#214e44','#e57746','#ffcf52'],
  woods:['#899e5c','#98ad53','#4d7643','#1b5442','#e26551','#ffd676'],
  maple:['#c7a266','#eca338','#ce6630','#863e35','#b73d27','#f4b846'],
  orchard:['#95b466','#94b83c','#557f31','#335a31','#e04a2c','#ffd776'],
  marsh:['#b5b765','#99bd5b','#4c8240','#1e6354','#f8de60','#ec8874'],
  rose:['#aac47d','#9eb056','#386d4a','#245242','#ed827c','#f9bcc1'],
  frost:['#e6e5e4','#8ba6aa','#537b77','#245457','#b73234','#ffd376'],
  winter:['#acc382','#87a454','#326852','#254e48','#cf3d32','#ffcd63'],
  grain:['#bdb969','#9cba4c','#67843c','#415c32','#e59725','#f7d258'],
  coast:['#ddb87c','#9ec870','#39836d','#1b5967','#eb7d70','#efa744'],
  cloud:['#c4cf85','#acc269','#649656','#436754','#f28c49','#fbe18a'],
  plain:['#dbac62','#c2943a','#83753a','#53502c','#e27b27','#fee598'],
  hanok:['#c7b470','#91a677','#5e7b48','#274f47','#e88721','#dc5756'],
  festival:['#95b768','#b8c943','#568949','#325e48','#eb5049','#f2c444'],
  toy:['#a9c86a','#a2bb48','#4da273','#347465','#ee6051','#fbd249'],
  lantern:['#7e665e','#b66e34','#614360','#362842','#ed7530','#ffc14f']
}
function ridge(b,x,y,z,w,h,c,r){
  const pts=[[x-w,-2],[x+w,-2]]
  for(let j=0;j<=40;j++){
    const a=j/40
    pts.push([x+w-2*w*a,y+h*(.421+.26*sin(a*23.4+x)+.172*sin(a*7.353+z)+r()*.057)])
  }
  b.plane(0,0,z)
  b.sheet(pts,0,c,.067)
}
function crown(b,x,y,z,w,h,col,r,teeth=13){
  const pts=[]
  for(let i=0;i<teeth;i++){
    const a=(i-.5)*tau/teeth,d=(i+.5)*tau/teeth
    const k=.88+r()*.061
    for(const [j,s] of [[a,k],[.68*a+.32*d,1],[.31*a+.69*d,1]]){
      pts.push([x+w*cos(j)*s,y+h*sin(j)*s])
    }
  }
  b.sheet(soft(pts,1),z,col,.049)
}
function flower(b,x,y,z,k,c){
  for(let i=0;i<5;i++)b.dot(x+sin(tau*i/5)*k*.63,y+cos(tau*i/5)*k*.63,z,k*.54,c,k*.54,7)
  b.dot(x,y,z+.007,.4*k,brass,.4*k,7)
}
function plant(b,x,z,k,pal,r,kind='leaf',y=.058){
  if(pal===groves.frost){
    b.plane(x,y,z,0,0,k)
    b.sheet(oval(0,.028,.518,.181+r()*.119),.01,'#f0f2f6',.053)
    if(kind==='grass')b.line(0,0,.268,.44,.003,.021,bark)
    return
  }
  const [,a,c,d,e,f]=pal
  b.plane(x,y,z,r()*.87-.42,0,k)
  for(let j=-2;j<=2;j++){
    const off=.3*j,h=.37+.41*r()
    b.sheet([[0,0],[off*.71-.094,h*.423],[off,h],[off*.68+.105,h*.411],[.034,0]],j*.026,j%2?a:c,.019)
    b.line(0,0,off*.89,h*.782,j*.026+.003,.014,d)
  }
  if(kind==='grass')return
  const col=r()<.5?e:r()<.5?f:ivory
  for(const i of [-1,0,1]){
    const h=.617+.427*r(),j=.31*i,z=.105+.022*i
    b.line(j*.26,0,j,h,z,.029,d)
    if(kind==='grain'){
      for(let a=0;a<5;a++)for(const s of sides)b.line(j,h+.076*a,j+.099*s,h+.097+.076*a,z+.007,.065,a>2?'#ffda6c':'#eca939')
    }else if(kind==='reeds'){
      b.box(j-.043,h,z,.086,.336,'#9e5029')
    }else flower(b,j,h,z+.024,.088+.055*r(),col)
  }
}
function tree(b,x,z,k,kind,pal,r,y=.047){
  const [,a,c,d,e,f]=pal
  const snow=kind==='snow',pine=snow||kind==='fir'
  const flat=kind==='acacia',autumn=kind==='maple',pink=kind==='pink'
  const top=pink?'#ef9392':autumn?'#ed9b27':a
  const mid=pink?'#dc6b75':autumn?'#c44728':c
  const dark=autumn?'#853622':d
  b.plane(x,y,z,r()*.65-.31,0,k)
  if(pine){
    b.box(-.099,0,0,.198,1.21,bark,.13)
    for(let i=0;i<4;i++){
      const h=.436+.57*i,w=1.086-i*.201
      const shape=[[-w,h+.149],[-w*.61,h+.644],[-.144,h+1.114],[0,h+1.448],[w*.506,h+.685],[w,h+.106],[w*.45,h+.188],[w*.593,h+.057],[w*.204,h+.14],[0,h],[-w*.31,h+.141],[-w*.661,h+.057],[-w*.51,h+.231]]
      b.sheet(shape,.031+i*.073,i===0?dark:i===3?c:i%2?mid:d,.056)
      if(snow)b.sheet(shape.map(([a,v])=>[a*.955,h+.248+(v-h)*.849]),.052+i*.073,'#f1eddf',.016)
      else for(const s of sides)b.line(0,h+.72,w*.464*s,h+.32,.056+i*.073,.028,i%2?dark:mid)
    }
    return
  }
  const h=flat?2.644:2.158
  b.sheet([[-.29,0],[-.153,.263],[-.161,1.103],[-.584,1.78],[-.112,1.393],[.045,h],[.216,1.438],[.619,1.71],[.134,1.143],[.165,.224],[.277,0]],.13,bark,.214)
  for(const s of sides){
    b.line(.03*s,1.039,.823*s,h-.073,.18,.108,bark)
    b.line(.063*s,.098,.056*s,1.103,.146,.028,umber)
  }
  if(flat){
    for(let i=-1;i<=1;i++)crown(b,i*1.021,h-.33*Math.abs(i),.015-i*.12,1.304,.46,i?mid:top,r)
    return
  }
  crown(b,0,h,-.05,1.239,1.23,dark,r)
  for(const i of [-1,1,0]){
    const X=i*.579,Y=h+.141+(i?-.307:.482),Z=i===0?.299:.162
    crown(b,X,Y,Z,.779,.789,i===0?top:mid,r,10)
    b.line(.935*X,Y-.533,X,Y+.461,Z+.018,.039,cream)
    for(let j=-1;j<=1;j++)for(const s of sides){
      const dx=X+s*(j===1?.25:.37),v=Y+.332*j
      b.line(X,Y+.163*j-.099,dx,v,Z+.026,.027,cream)
      b.sheet([[dx-.011*s,v],[dx+.041*s,v+.14],[dx+.174*s,v+.156],[dx+.129*s,v+.025]],Z+.036,i?top:dark,.012)
      if((kind==='apple'||kind==='orange')&&j!==0){
        b.dot(dx,v,Z+.054,.092,kind==='apple'?red:'#ee9528')
        b.dot(dx-.027,v+.032,Z+.069,.022,cream)
      }else if(pink||kind==='oak'&&r()<.39)flower(b,dx,v,Z+.056,.093,pink?ivory:f)
    }
  }
}
function windowpane(b,x,y,z,w,h,shutters=false){
  b.box(x-w/2-.055,y-.046,z,w+.11,h+.096,umber,.061)
  b.box(x-w/2,y,z+.02,w,h,'#f9c462')
  b.box(x-.025,y,z+.032,.05,h,cream)
  b.box(x-w/2,y+h*.52,z+.033,w,.041,cream)
  b.box(x-w*.62,y-.07,z+.084,w*1.24,.092,cream,.124)
  if(shutters)for(const s of sides){
    const X=x+s*w*.774
    b.box(X-w*.157,y,z+.065,w*.314,h,'#347666',.044)
    for(let j=1;j<5;j++)b.box(X-w*.136,y+h*j/5,z+.072,w*.272,.019,'#82bc97',.012)
    for(const j of [.078,h-.076])b.dot(X,y+j,z+.086,.021,umber)
  }
}
function house(b,x,z,k,kind,pal,r,angle=.083){
  const straw=kind==='straw',barn=kind==='barn',logs=kind==='cabin',tile=kind==='tile'
  const brick=kind==='brick',factory=kind==='factory',sweet=kind==='candy',royal=kind==='castle'||kind==='palace'
  const snowy=pal===groves.frost
  const wall=barn?'#bd4638':logs?'#aa5933':brick?'#b85639':sweet?'#ffe1af':factory?'#e9e3c7':cream
  const roofInk=tile?'#424c65':straw?'#d99027':factory?'#428998':royal?'#526c8a':sweet?'#ba4e75':logs?'#7f3931':'#b44029'
  const spin=(dx,y,dz,a=0)=>b.plane(x+k*(dx*cos(angle)+dz*sin(angle)),.06+k*y,z+k*(dz*cos(angle)-dx*sin(angle)),angle+a,0,k)
  if(kind==='stall'){
    spin(0,0,0)
    b.box(-1.6,0,-.577,3.2,1.87,bark,.121)
    for(const s of sides)b.box(s*1.519-.082,0,.146,.163,2.099,umber,.14)
    b.box(-1.648,0,.149,3.296,.773,'#ad623e',.213)
    b.box(-1.721,.753,.258,3.442,.129,brass,.31)
    for(let i=-5;i<=5;i++){
      b.box(i*.291-.132,.038,.166,.269,.692,i%2?'#8c4227':'#b8643c',.084)
      b.dot(i*.291,.672,.181,.021,brass)
    }
    for(let j=0;j<4;j++)b.box(-1.446,.962+j*.227,-.534,2.892,.021,umber)
    for(const side of sides)for(let j=0;j<3;j++)b.line(side*(1.456-.202*j),1.864,side*(1.456-.202*j),1.629-j*.118,-.164,.019,cream)
    for(let j=-6;j<=6;j++){
      const y=1.467+.371*(j/6)**2
      b.sheet([[j*.219-.084,y],[j*.219+.083,y],[j*.219,y-.189]],-.077,j%2?brass:'#84b9a7',.017)
    }
    for(let i=-5;i<=5;i++){
      const t=i*.344
      b.box(t-.172,1.915,.411,.344,.455,i%2?red:cream,.897)
      b.dot(t,1.918,.443,.172,i%2?red:cream)
    }
    return
  }
  if(kind==='tower'||kind==='bell'){
    spin(0,0,0)
    b.box(-.729,0,0,1.458,3.68,'#dfbc88',1)
    b.sheet(arch(0,2.389,.404,1.11),.061,'#4d3839',.028)
    b.box(-.859,2.34,.08,1.718,.156,bark,.162)
    b.sheet(roof(0,3.64,1.137,1.662),.146,slate,1.285)
    b.dot(0,5.247,.149,.123,brass)
    if(kind==='bell'){b.dot(0,2.971,.165,.289,brass,.377);b.box(-.367,2.568,.18,.734,.102,brass)}
    return
  }
  const width=1.74,high=1.746,depth=1.733
  spin(0,0,0)
  b.box(-width,0,0,2*width,high,wall,depth)
  if(logs||brick||barn){
    for(let i=0;i<8;i++){
      const y=.218*i
      b.box(-width,y,.013,width*2,.023,brick?'#f0c498':umber)
      if(brick)for(let j=0;j<6;j++)b.box(-width+.066+(i%2)*.273+j*.565,y,.016,.021,.22,'#efd9aa')
      if(logs)for(const d of sides)b.dot(d*width,y+.103,.022,.106,'#d49359')
    }
  }
  b.box(-1.791,0,.029,3.582,.124,'#9c7455',.128)
  if(factory){
    b.box(.884,1.728,-.53,.612,3.224,'#f7eedc',.516)
    for(let i=0;i<4;i++)b.box(.882,2.59+i*.601,-.519,.617,.265,red)
    b.box(.79,4.849,-.413,.801,.221,slate,.632)
  }else if(!straw&&!barn&&!tile){
    b.box(-1.343,1.621,-.366,.421,1.416,'#a5573e',.417)
    b.box(-1.424,2.888,-.324,.593,.148,'#6a3933',.548)
  }
  b.sheet(arch(0,0,.424,1.443),.067,umber,.119)
  b.sheet(arch(0,.058,.354,1.298),.083,barn?red:tile?'#805133':logs?'#c77a47':'#99452e',.027)
  for(let j=-1;j<=1;j++)b.box(j*.174,.061,.091,.013,1.167,umber)
  b.dot(.226,.623,.114,.056,brass)
  for(const d of sides){
    if(tile||barn||!logs&&!brick)b.box(d*1.617-.067,0,.072,.134,high,umber,.086)
    windowpane(b,d*1.048,.591,.066,.506,.589,!tile&&!barn&&!straw)
    if(!barn&&!factory)for(let j=-1;j<=1;j++)flower(b,d*1.048+j*.186,.571,.171,.091,j?red:ivory)
    if(barn)b.line(-.318*d,.121,.318*d,1.137,.123,.049,cream)
  }
  // Stone plinth, finial and the flower boxes sit proud of the wall.
  for(let j=0;j<9;j++){
    const X=-1.737+j*.389
    if(j!==3&&j!==4&&j!==5)b.box(X,.009,.078,.361,.159,j%2?'#987259':'#bb9771',.109)
  }
  for(const d of sides){
    if(!barn&&!factory){
      b.box(d*1.048-.317,.342,.169,.634,.129,'#b04829',.197)
      b.box(d*1.048-.353,.454,.184,.706,.053,'#f7bd76',.231)
      for(let j=-2;j<=2;j++)b.line(d*1.048+j*.12,.482,d*1.048+j*.152,.559+.057*cos(j*2),.197,.038,'#416333')
    }
    b.box(.165*d-.076,.166,.113,.152,.036,umber)
    b.box(.165*d-.076,1.026,.113,.152,.036,umber)
    for(let j=0;j<4;j++)b.dot(d*(.123+j*.12),1.543-.056*j,.083,.065,'#47734d',.037)
  }
  b.box(-.517,.009,.263,1.034,.091,'#b59169',.362)
  const peak=tile||straw?.79:1.123
  b.sheet(roof(0,high-.02,width,peak),0,wall,depth)
  if(!straw&&!tile){
    b.dot(0,high+.299,.04,.238,bark)
    b.dot(0,high+.299,.068,.176,'#ffd98a')
    b.box(-.02,high+.113,.071,.04,.362,cream)
    b.box(-.181,high+.283,.075,.362,.036,cream)
  }
  for(const d of sides){
    const run=2.021,h=peak+.114
    // A pair of slopes meet over the ridge. Both eaves project past
    // the wall on all four sides and cast their own shadow.
    spin(0,high+peak,.244)
    b.sheet([[0,0],[d*run,-h],[d*run,-h-.098],[0,-.108]],0,roofInk,depth+.54)
    for(let j=0;j<6;j++){
      const f=j/6
      spin(0,high+peak-.044*f,.261)
      b.line(d*run*f,-f*h,d*run*(f+.19),-(f+.19)*h,.028,.113,j%2?roofInk:tint(roofInk,1.16))
    }
    // Courses run all the way over both slopes. Their exposed lower
    // edges stay visible when the camera comes around the bend.
    for(let j=0;j<6;j++){
      for(let l=0;l<7;l++){
        const u=j/6,v=(j+1)/6,edge=.254-.318*l
        spin(0,high+peak+.046,edge)
        b.sheet([[d*run*u,-h*u],[d*run*v,-h*v+.024],[d*run*v,-h*v-.031],[d*run*u,-h*u-.035]],0,
          snowy?'#f7efe5':tint(roofInk,.955+.179*sin(l*16.12+j*28.89)),.308)
      }
    }
    spin(0,high+peak,.298)
    b.line(0,0,d*run,-h,.021,.096,snowy||sweet?ivory:tile?'#778689':straw?'#f5cc64':'#d47746')
    if(sweet)for(let i=0;i<7;i++)b.dot(d*.305*i,-h*.15*i,.054,.102,i%2?ivory:'#fa8998')
  }
  if(tile||straw){
    spin(0,high-.036,.303)
    b.sheet([[-2.149,.123],[-1.054,peak*.913],[1.054,peak*.913],[2.149,.123],[1.815,-.08],[0,-.21],[-1.815,-.08]],.02,roofInk,.233)
    for(let i=-20;i<=20;i++)b.line(.065*i,.702-.011*Math.abs(i),.095*i,-.186+.011*Math.abs(i),.057,.056,tile?'#636b78':'#edb951')
  }
  if(royal){
    for(const d of [-1,0,1]){
      const h=d?3.281:4.154
      spin(d*1.804,0,d?.183:-1.677)
      b.box(-.536,0,0,1.072,h,'#f1d7b2',1.064)
      windowpane(b,0,h-.853,.054,.314,.504)
      b.sheet(roof(0,h,.836,1.395),.102,roofInk,1.33)
      b.box(-.028,h+1.181,.123,.056,.795,brass)
      b.sheet([[0,h+1.953],[.663,h+1.772],[0,h+1.601]],.126,red)
    }
  }
  if(kind==='mill'){
    spin(0,1.819,.429)
    for(let i=0;i<4;i++){
      const a=.633+pi/2*i,u=cos(a),v=sin(a)
      b.line(0,0,u*1.468,v*1.468,.026,.094,umber)
      b.line(u*.501+.14*v,v*.501-.14*u,u*1.469+.14*v,v*1.469-.14*u,.019,.245,ivory)
    }
    b.dot(0,0,.09,.147,brass)
  }
}
function ribbon(b,path,width,y,col,edge){
  const curve=new T.CatmullRomCurve3(path.map(([x,z])=>V(x,0,z)))
  const pts=[]
  for(let i=0;i<=76;i++){
    const u=i/76,p=curve.getPoint(u),v=curve.getTangent(u)
    pts.push([p.x,p.z,v.z*width/2,-v.x*width/2])
  }
  b.plane(0,y,0,0,-pi/2)
  for(let i=1;i<pts.length;i++){
    const edgeAt=(j,d)=>[pts[j][0]+d*pts[j][2],-pts[j][1]-d*pts[j][3]]
    b.sheet([edgeAt(i-1,-1),edgeAt(i,-1),edgeAt(i,1),edgeAt(i-1,1)],0,col,.047)
    for(const d of sides)b.line(...edgeAt(i-1,d),...edgeAt(i,d),.006,.033,edge)
  }
}
function bridge(b,x,z,k){
  b.plane(x,.131,z,.079,-pi/2,k)
  for(let j=-7;j<=7;j++){
    b.box(-.823,j*.217,.024-.00048*j*j,1.646,.202,j%2?'#ba7341':'#d39a64',.079)
    for(const s of sides)b.dot(s*.654,.217*j+.09,.035-.00048*j*j,.023,umber)
  }
  for(const s of sides){
    b.plane(x+.718*s,.111,z,1.649,0,k)
    for(let j=-1;j<=1;j++)b.box(1.331*j-.057,0,.022,.114,.696,bark,.113)
    b.box(-1.461,.436,.061,2.922,.101,'#d39a64',.093)
  }
}
function bunting(b,x,y,z,w,pal){
  b.plane(x,y,z)
  const step=w/16
  for(let i=0;i<16;i++){
    const X=step*i,h=-.616*sin(pi*i/16),H=-.616*sin(pi*(i+1)/16)
    b.line(X,h,X+step,H,0,.026,bark)
    b.sheet([[X+.045,h],[X+step-.045,H],[X+step*.5,h-.31]],.018,[red,pal[5],cream,'#559c9a'][i%4],.021)
  }
}
const spacing=8.32
const buildings=new Set('mill inn cottage stall tower cabin hut tile gate straw barn brick palace castle candy factory shop bakery village kitchen bell den'.split(' '))
function landscape(id,anchor,mat,story,season,site){
  const {land,places}=story,pal=groves[season||land]
  const rand=seed([...id].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,179))
  let b=batch(anchor,mat,'the valley and its running paths')
  const count=places.length,end=spacing*(count-1),span=end+66
  const village=['valley','hanok','rose','frost','winter','grain','toy','festival','maple'].includes(land)||id==='kkultteok'
  const river=['valley','marsh','festival','toy','coast'].includes(land)||['sun_wind','hansel','kongjwi','cinderella','patjuk','nutcracker','goldilocks'].includes(id)
  const crossing=places.includes('bridge')?places.indexOf('bridge'):id==='three_pigs'?2:places.indexOf('trail')
  const winter=season==='frost'||land==='frost',upland=land==='pine'||land==='woods',meadow=land==='plain'||id==='ant_grasshopper'
  const near=[]
  const fir=winter?'snow':land==='plain'?'acacia':'fir'
  const kind=winter?'snow':season==='maple'?'maple':({hanok:'orange',rose:'pink',valley:'apple',orchard:'apple',maple:'maple',plain:'acacia',frost:'snow',winter:'fir'})[land]||'oak'
  const water=winter?'#98c9d5':land==='coast'?'#369aab':'#438990'
  const sand=winter?'#d4d9e2':land==='hanok'?'#edcf9d':land==='lantern'?'#aa826f':'#d6b989'
  const pos=i=>i*spacing
  const [g,,c]=pal
  b.plane(0,-.067,0,0,-pi/2)
  b.box(-33,-21,0,span,62,g,.16)
  const rim=land==='plain'?'#c2894e':winter?'#adc1d3':'#66816b'
  for(let i=0;i<4;i++)ridge(b,end/2+i,1.076-i*.257,-24+i*3.07,span*.81,(meadow?3.13:upland?5.34:4.47)-i*.922,[tint(rim,1.6),tint(rim,1.21),rim,c][i],rand)
  const trees=meadow?9:upland?38:21
  for(let i=0;i<trees;i++){
    const x=-18+(end+36)*(i+rand()*.736)/trees
    const size=.354+rand()*(upland?.985:.571)
    tree(b,x,-13+rand()*1.55,size,meadow||winter||rand()>.53?kind:fir,pal,rand)
  }
  // Each strip has its own returned edge. Leave a break in the skyline
  // between high tree crowns so the direction of light stays readable.
  b.plane(0,0,-17.259)
  for(let j=0;j<18;j++){
    const x=-12+(end+24)*(j+.426*rand())/18
    const y=3.247+1.862*rand(),k=.536+.624*rand()
    const line=[[-1.311,0],[-1.251,.239],[-.561,.213],[-.472,.576],[.11,.782],[.371,.274],[.766,.367],[.944,.141],[1.471,.13],[1.52,0]]
    b.sheet(soft(line.map(([a,h])=>[x+a*k,y+k*h]),2),0,ivory,.071)
  }
  const stream=[],road=[],trail=[]
  for(let i=-3;i<count+3;i++){
    const x=pos(i)
    stream.push([x,-6.58],[x+spacing*.5,-6.115+(i%2)*.515])
    road.push([x,.315],[x+spacing*.46,1.41*(i%2?1:-1)])
    trail.push([x,-9.1],[x+spacing*.54,-10.25])
  }
  if(river){
    ribbon(b,stream,2.322,.01,sand,'#d6be93')
    ribbon(b,stream,1.892,.021,water,'#f5e4b8')
    b.plane(0,.031,0,0,-pi/2)
    for(let j=0;j<97;j++)b.dot(-13+rand()*(end+28),6.31-.465*rand()+.595*rand(),.001,.064+.41*rand(),'#aad3be',.018,7)
  }
  ribbon(b,road,2.344,.022,sand,'#c49d72')
  ribbon(b,trail,.953,.018,sand,'#bc976d')
  const hills=b.bind()
  for(let i=0;i<count;i++){
    const x=pos(i),what=places[i],side=i%2?1:-1
    b=batch(anchor,mat,what+' at '+i)
    const cross=x+side*1.55
    const spans=river&&(i===crossing||id==='three_pigs'&&i===0)
    if(spans){
      bridge(b,cross,-6.423,1.012)
      ribbon(b,[[x,.38],[x-.346*side,-1.593],[cross,-4.7],[cross,-5.218]],1.101,.032,sand,'#caa378')
      ribbon(b,[[cross,-7.652],[cross,-8.481],[x,-9.742]],.96,.036,sand,'#caa378')
    }else if(buildings.has(what)&&!meadow){
      ribbon(b,[[x+side*.842,.183],[x-side*.885,-1.06],[x-side*2.132,-3.809]],.98,.032,sand,'#caa378')
    }
    b.plane(x,.001,0,0,-pi/2)
    for(let j=0;j<112;j++){
      const X=rand()*8.31-4.154,Z=rand()*8.233-3.242
      if(Z<1.751||Math.abs(X-side*.778)<1.23)continue
      b.dot(X,Z,0,.033+rand()*.135,j%4?tint(g,.803):tint(g,1.277),.019+.046*rand(),7)
    }
    const pigLot=id==='three_pigs'&&i>=2
    // Some buildings have moving pieces in the play itself. Keep their
    // lot clear for the actual tower, and mount the vanes on one axle.
    const keep=id==='rapunzel'&&what==='tower'
    const grinder=id==='red_hen'&&what==='mill'
    const custom=site?.landmark(id,i,b,x,windowpane,flower)
    if(!custom&&!pigLot&&!keep&&!grinder&&buildings.has(what)){
      const x0=what==='stall'||what==='factory'?x+.132:x-side*2.11
      house(b,x0,what==='stall'?-1.85:-3.672,what==='stall'?1.18:what==='tower'?1.149:.925,what==='gate'||what==='village'&&land==='hanok'?'tile':what,pal,rand,side*.237)
    }
    if(site&&id==='gingerbread'&&i===5)house(b,x-2.73,-3.05,1.08,'cottage',pal,rand,0)
    if(grinder){
      b.plane(x-2.761,.049,-2.665)
      b.sheet([[-1.276,0],[1.276,0],[.836,2.73],[-.836,2.73]],0,cream,1.535)
      b.sheet(arch(0,0,.333,1.103),.051,umber,.087)
      b.box(-1.112,1.315,.067,2.224,.136,bark,.165)
      for(let j=-5;j<=5;j++)b.box(.192*j-.022,1.452,.117,.044,.447,bark,.188)
      b.box(-1.128,1.856,.142,2.256,.055,bark,.132)
      b.sheet(roof(0,2.581,1.16,1.124),.194,red,1.872)
      b.sheet(oval(0,2.471,.283,.271),.363,bark,.676)
      b.dot(0,2.471,.377,.131,brass)
    }
    if(what==='pond'||what==='shore'||what==='reeds'){
      b.plane(x,.007,-3.643,0,-pi/2)
      b.dot(1.157,0,0,2.746,sand,1.808,39)
      b.dot(1.157,0,.012,2.569,water,1.618,41)
      for(let j=0;j<9;j++)b.dot(.382+rand()*2.33,rand()*1.56-.821,.017,.211,'#9ecfc2',.024)
    }
    if(what==='arch'&&land==='rose'){
      b.plane(x,0,-3.664)
      for(const m of sides){
        b.box(2.55*m-.17,0,.032,.34,2.813,cream,.656)
        b.box(2.55*m-.223,2.63,.048,.446,.192,brass,.719)
      }
      for(let j=0;j<30;j++){
        const x=2.584*cos(pi*j/29),y=2.765+.768*sin(pi*j/29)
        b.sheet(oval(x,y,.237,.221),.11,c,.27)
        flower(b,x,y,.147,.131,j%2?'#f4827e':ivory)
      }
    }else if(what==='arch'||what==='finish'||what==='village'&&land==='festival'){
      b.plane(x,0,-3)
      for(const s of sides)b.box(3.286*s-.083,0,0,.166,3.475,bark,.16)
      bunting(b,x-3.286,3.391,-2.948,6.572,pal)
    }
    const cluster=village&&(i===0||['village','castle','shop','gate','barn','factory'].includes(what))
    if(cluster){
      const korean=land==='hanok'||land==='maple'
      const row=korean?['tile','straw','straw']:land==='rose'?['tower','cottage','castle']:['cottage','barn','cabin']
      for(let j=0;j<(what==='village'?3:2);j++){
        house(b,x-3.412+2.663*j,-9.76-rand()*.427,.463+.199*rand(),row[j],pal,rand,(rand()-.5)*.91)
      }
    }else if(land==='valley'&&i===4)house(b,x-2.88,-9.811,.67,'mill',pal,rand,.36)
    if(land==='valley'&&i===3){
      for(const d of sides)for(let j=0;j<4;j++){
        b.plane(x+d*(2.697+j*.304),.062,-1.986-rand()*.578,rand()*.37,0,.834+rand()*.594)
        b.box(-.071,0,0,.142,.304,cream,.126)
        b.sheet(soft([[-.274,.204],[-.243,.351],[-.104,.459],[.147,.426],[.298,.216]],2),.037,j%2?red:'#ca6834',.173)
        for(const s of sides)b.dot(.101*s,.302,.052,.034,ivory)
      }
    }
    if(land==='valley'&&i===4){
      for(let j=0;j<13;j++)plant(b,x+2.437+rand()*1.45,-3.43-rand()*1.268,.241+.582*rand(),groves.rose,rand)
      b.plane(x-2.38,.051,-2.141,-.417)
      for(let j=0;j<4;j++)for(let a=0;a<4-j;a++){
        b.box((a+.5*j)*.458,j*.177,.037*j,.435,.165,j%2?'#b0422e':'#d06a43',.337)
      }
    }
    for(const s of sides){
      const mass=upland||what==='fir'||what==='cabin'||what==='trail'
      const nTrees=id==='sun_wind'&&i<2?0:mass?2+(s===side?1:0):meadow||what==='field'||what==='reeds'?0:(s===side?1:0)
      for(let j=0;j<(land==='plain'?nTrees:mass?1:0);j++){
        const X=x+s*(mass?2.93+rand()*1.231:2.617+.767*rand())
        const which=land==='maple'&&j!==0?'maple':mass||winter||land==='winter'?fir:land==='valley'&&i>0?i===3||i===2?'fir':'oak':kind
        tree(b,X,-3.319-j*1.647-.792*rand(),.746+rand()*(mass?.915:.496),which,pal,rand)
      }
      if(land!=='plain'&&!mass&&what!=='reeds'&&s===side&&village&&i%3!==1){
        b.plane(x+s*2.988,.021,-3.171,s*.286)
        for(let j=-2;j<=2;j++)b.box(j*.521-.052,0,.061,.103,.816,'#a66b42',.103)
        for(const h of [.236,.514])b.box(-1.207,h,.08,2.414,.095,'#cf9154',.094)
      }
      for(let j=0;j<4;j++){
        const X=x+s*(2.915+rand()*1.076)
        plant(b,X,(pigLot&&i===4?-3.36:-1.44)-rand()*3.626,.324+rand()*.579,pal,rand,j%2?'grass':what==='reeds'?'reeds':'leaf')
      }
      for(let j=0;j<2;j++){
        const X=x+s*(3.755+rand()*.55)
        plant(b,X,1.991+rand()*1.017,.389+rand()*.496,pal,rand,j%2?'grass':'leaf')
      }
    }
    if(!winter&&(['straw','hay','field','grass'].includes(what)||land==='grain'||land==='plain')){
      for(let j=0;j<28;j++)plant(b,x+rand()*6.833-3.382,-4.19+rand()*.745,.624+rand()*.364,pal,rand,land==='plain'?'grass':'grain')
    }
    if(!winter&&(what==='grass'||what==='clover'||what==='anthill'||what==='reeds')){
      for(let j=-3;j<=3;j++)plant(b,x+j*1.228,-2.954,.932+rand()*1.149,pal,rand,what==='reeds'?'reeds':'leaf')
    }
    if(what==='anthill'){
      b.plane(x+2.088,0,-2.086,-.12)
      for(let j=0;j<7;j++)b.sheet(arch(0,.197*j,1.466-.147*j,1.82-.193*j),.011*j,j%2?'#bf633a':'#d98344',.131)
      b.sheet(arch(0,0,.489,.943),.165,umber,.081)
      if(winter){
        for(let j=-4;j<=4;j++){
          const h=1.812-.043*j*j
          b.sheet(oval(j*.323,h,.36,.204),.162,'#f1f2f6',.069)
        }
        b.sheet(arch(0,1.448,.224,.363),.171,umber,.082)
        b.sheet(arch(0,1.469,.17,.305),.191,brass,.024)
      }
    }
    if(!custom&&(what==='acacia'||what==='oak'||what==='maple')){
      if(site&&id==='magpie'&&what==='maple')tree(b,x-3.47,-3.792,1.068,what,pal,rand)
      else if(id==='sun_wind')tree(b,x-4.91,-4.142,.706,what,pal,rand)
      else tree(b,x+(i%2?-1:1)*2.683,-3.114,1.264,what,pal,rand)
    }
    if(what==='acacia')for(const s of sides)tree(b,x+s*3.955,-6.866,.83,'acacia',pal,rand)
    if(what==='meadow'||what==='garden'||what==='knoll'){
      for(let j=0;j<32;j++)plant(b,x-3.3+rand()*6.74,-2.346-rand()*2.515,.217+rand()*.434,pal,rand)
    }
    if(id==='rabbit'&&places.includes('shade')){
      if(what==='shade'){
        tree(b,x+.543,-2.531,1.416,'oak',pal,rand)
        for(const s of sides)plant(b,x+s*3.755,-1.637,.683,pal,rand)
      }
      if(what==='bridge'){
        // The far ribbon runs under the bridge. A tributary crosses the
        // running path and the nearer folded rim covers the swimming feet.
        b.plane(x,.093,0,0,-pi/2)
        const row=(w,v,a)=>Array.from({length:43},(_,j)=>[-w+j*w/21,v+a*sin(.827*j)])
        b.sheet([...row(4.026,-3.58,.116),...row(4.073,1.912,.172).reverse()],0,'#53abbb',.057)
        for(let i=0;i<84;i++){
          b.dot((rand()-.5)*7.497,rand()*4.918-3.256,.012,.065+rand()*.31,i%3?'#8cc8cd':'#c5dfd8',.022,9)
        }
        b.plane(x,0,1.714)
        for(let i=0;i<2;i++){
          const pts=row(3.958,.285-.092*i,.043)
          b.sheet([...pts.reverse(),[-3.958,-.013],[3.958,-.013]],.056*i,i?'#408fa3':'#81cad2',.042)
        }
        for(const s of sides)for(let j=0;j<6;j++)plant(b,x+s*(4.056+.191*rand()),-.765-.657*j,.537+rand()*.618,pal,rand,'reeds')
      }
      if(what==='arch')for(const s of sides){
        b.plane(x+2.684*s,0,-1.006)
        for(const d of [-1,1])b.box(1.089*d-.057,.01,-.193,.114,.691,bark,.237)
        b.box(-1.487,.607,.037,2.974,.116,'#c7793d',.591)
        for(const h of [.873,1.088])b.box(-1.487,h,-.541,2.974,.145,'#ad522e',.128)
        for(const d of [-1,1])b.box(1.397*d-.05,.028,-.601,.1,1.162,bark,.116)
      }
    }
    if(id==='red_hen'&&what==='field'){
      const speck=seed(583)
      b.plane(x,.038,0,0,-pi/2)
      for(let i=0;i<4;i++){
        const y=-1.767+.62*i
        const furrow=Array.from({length:27},(_,j)=>[-1.739+.211*j,y+.072*speck()+.043*sin(j*.58)])
        b.sheet([...furrow,...furrow.slice().reverse().map(([a,h])=>[a+.039,h+.617])],.002,'#8c482b',.031)
        for(let j=0;j<42;j++){
          const X=-1.573+.126*j
          b.dot(X,y+.308+.066*speck(),.011,.186,i%2?'#b06a39':'#bc7746',.236+.086*speck(),9)
          b.dot(X,y+.142+.391*speck(),.017,.017+speck()*.042,j%3?'#e3ab70':'#6d3621',.019,6)
        }
      }
    }
    near.push(b.bind())
  }
  hedgerows(id,anchor,mat,story,season,spacing,{winter,river,crossing,meadow,village,upland,color:g})
  return {near,hills}
}
// Make a return at either side of the opening and a real stage below it.
// The middle stays clear for cutouts whose thresholds need the old sight line.
function returns(parent,mat,width,pal,inside,royal,snow,land){
  const b=batch(parent,mat,inside?'folded room with exposed boards':'edges of the clearing')
  const rand=seed(Math.round(width*997)+land.length)
  if(inside){
    const x=width*.5+1.433,h=width*.474+1.075
    const frame=royal?'#9d6442':land==='hanok'?'#873b2c':'#9c5536'
    const moulding=royal?'#eab85a':'#d99f68'
    for(const d of sides){
      b.plane(d*x,.038,-4.22,d*1.24)
      b.box(d<0?0:-4.27,0,0,4.27,h,frame,.117)
      for(let i=0;i<5;i++)b.box((d<0?.06:-4.21)+i*.857,.498,.07,.742,h-.876,royal?'#ba6347':'#c08c61',.062)
      b.box(d<0?0:-4.27,.12,.16,4.27,.183,umber,.214)
      b.box(d<0?0:-4.27,h-.158,.165,4.27,.157,moulding,.234)
      // The front post is the hinge of a second, splayed wall.
      // Its panel faces inwards and the dado continues past the corner.
      const span=width*.29,step=span/3
      b.plane(d*(x-1.398),.038,-.127,-d*1.185)
      const start=d<0?-span:0
      b.box(start,0,0,span,h+.24,frame,.136)
      for(let j=0;j<3;j++){
        const u=start+step*j+.048,w=step-.096
        b.box(u,.464,.062,w,h-.552,royal?'#b65742':'#bc7e50',.036)
        for(const y of [.486,h-.18])b.box(u+.027,y,.082,w-.054,.022,moulding)
        for(const side of [.027,w-.048])b.box(u+side,.489,.082,.021,h-.663,moulding)
        b.sheet([[u+w*.5-.063,.75],[u+w*.5,.859],[u+w*.5+.063,.75],[u+w*.5,.641]],.087,moulding)
      }
      for(const y of [.092,.356,h-.059])b.box(start,y,.083,span,.076,moulding,.049)
      b.box(start,0,.098,span,.098,umber,.107)
      b.plane(d*(x-1.398),0,-.127)
      b.box(-.199,.026,0,.396,h,frame,.337)
      for(const y of [.094,.288,h-.318,h-.142])b.box(-.264,y,.043,.526,.092,moulding,.44)
    }
    b.plane(0,.024,0,0,-pi/2)
    b.box(-x,-width*.457,-.056,x*2,width*.457+4.4,'#945e39',.209)
    // The bare return is visible as the room opens out from a window.
    // A folded lip, brass pins and marquetry continue round its corners.
    const edge=width*.457
    const stain=royal?'#7c3d33':land==='hanok'||land==='maple'?'#83372c':'#714130'
    const inlay=royal?'#ecc574':'#d2915b'
    for(const inset of [.092,.252]){
      b.box(-x+inset,-edge+inset,-.049,2*(x-inset),.036,inlay)
      for(const d of sides)b.box(d*(x-inset)-.018,-edge+inset,-.049,.036,edge+4.351-inset,inlay)
    }
    for(let i=-6;i<=6;i++){
      const cx=i*(x-.56)/6,cy=.172-edge
      b.sheet([[cx-.114,cy],[cx,cy-.053],[cx+.114,cy],[cx,cy+.053]],-.042,inlay)
      b.dot(cx,cy,-.038,.036,stain)
      if(i<6)b.line(cx+.166,cy,cx+(x-.56)/6-.166,cy,-.043,.023,stain)
    }
    b.plane(0,.024,edge)
    b.box(-x,-.262,.006,2*x,.207,stain,.061)
    for(const h of [-.24,-.106])b.box(-x+.012,h,.013,2*x-.024,.022,inlay)
    for(const d of sides)for(let i=0;i<3;i++)b.dot(d*(x-.153-i*.169),-.163,.02,.039,brass)
    b.plane(0,0,-4.571)
    b.box(-x,0,0,x*2,h+.412,frame,.13)
    b.box(-x-.13,h+.277,.062,x*2+.26,.213,moulding,.196)
  }else{
    for(const d of sides)for(let j=0;j<8;j++){
      const x=d*width*(.362+.064*rand())
      if(snow){b.plane(x,.065,2);b.dot(0,.033,0,.31,'#ecf3f5',.138)}
      else plant(b,x,1.972+rand()*1.34,.276+rand()*.392,pal,rand,j%3?'grass':'leaf',.089)
    }
  }
  return b.bind()
}
// Evening is seen across the very same stream. The low sun slides
// behind three cut ridges and the windows on the opposite bank turn gold.
function evening(H,parent){
  const ink=stock(H),b=batch(parent,ink,'sun behind the village')
  const r=seed(650)
  ink.emissive.set('#321003')
  b.plane(0,0,-12.01)
  b.box(-28,-2,0,56,17,'#a44365',.033)
  for(let j=0;j<5;j++){
    const y=6.303-j*.843
    const pts=[[-28,-2],[28,-2]]
    for(let i=0;i<=84;i++)pts.push([28-i*.668,y+.322*sin(i*.343+j)+.17*cos(i*.518-j)])
    b.sheet(pts,.052+j*.047,['#cf4560','#e85d57','#f78b5a','#fb9b5b','#ffc26e'][j],.023)
  }
  const x=-2.84,y=3.427
  for(let j=0;j<5;j++)b.sheet(oval(x,y,2.44-j*.306,2.44-j*.306,72),.29+j*.021,['#f48744','#ffa64d','#ffbd57','#ffce64','#fff1a6'][j],.019)
  for(let i=0;i<3;i++){
    const pts=[[-24,-1],[24,-1]]
    for(let j=0;j<=66;j++)pts.push([24-.728*j,2.852-.596*i+.572*sin(j*.31+.921*i)+r()*.127])
    b.sheet(pts,.431+.213*i,['#cc5b50','#9a3e53','#5d3350'][i],.11)
  }
  b.plane(0,0,-11.15)
  for(let i=0;i<14;i++){
    const X=1.69+i*.785,Y=1.244+.548*sin(i*.327)+.551*r()
    b.box(X-.388,.291,.017,.776,Y,'#432840',.073)
    b.sheet(roof(X,Y+.286,.455,.611*r()+.254),.022,'#48263c',.095)
    for(const s of sides)b.box(X+s*.182-.046,Y-.036,.031,.096,.169,brass)
  }
  for(let j=0;j<51;j++){
    const x=-15+30*r()
    if(Math.abs(x+2.776)<2.317)continue
    b.sheet(roof(x,.13,.223+.274*r(),1.476+r()*1.799),.057,'#392740',.041)
  }
  const result=b.bind()
  result.castShadow=result.receiveShadow=false
  return result
}
const nocturnal=new Set(['moon','dark','glow','storm'])
export function panorama(H,id,world,play,theatre=false){
  const route=routes[id],pal=groves[route.land],mat=stock(H)
  const story=theatre&&id==='rabbit'?{...route,places:['village','arch','grass','bridge','shade','finish']}:route
  const anchor=group(H.scene),grounds=new Map()
  function ground(season,site){
    const key=site?'play/'+season:season
    if(!grounds.has(key)){
      const base=group(anchor)
      const land=site&&play.road
        ?play.road(H,base,mat,{tree,plant,ribbon,flower,ridge,crown,spacing})
        :landscape(id,base,mat,story,season,site)
      grounds.set(key,{base,...land})
    }
    for(const [s,model] of grounds)model.base.visible=key===s
    return grounds.get(key)
  }
  const west=id==='three_pigs'?evening(H,anchor):null
  const scenery=group(H.scene),edges=new Map()
  // Each doorway and its jambs have one physical width, even when the
  // next page changes the lens. Resolve it in story order, including
  // when jumping directly to a later chapter.
  const widths=new Map()
  plates[id].forEach((page,i)=>{
    for(const [,key] of page)if(!widths.has(key))widths.set(key,play.width(i+1))
  })
  const sky={moon:'#263052',glow:'#392658',storm:'#41566a',dark:'#242743',rain:'#75929e',amber:'#f1ae76',dawn:'#edd1aa',sea:'#56899d',snow:'#ebecfa'}
  const {camera,scene}=H
  const royal=story.land==='rose'
  const lights=new T.Color()
  const backs=new T.Color()
  anchor.name='land of '+id
  const mobile=(id==='witch_candy'?new Set([1,2,10]):new Set(story.visits))
  const move=(ctx,lens)=>{
    const {idx,plate,age,poster,width,sc}=ctx
    const station=ctx.site?.lot(plate)
    const [i,mode]=station==null?story.sets[plate]:[station,'outside']
    const inside=mode==='inside',outside=mode==='outside',light=world.root.userData.light
    anchor.position.x=-spacing*i
    const night=nocturnal.has(light)
    const sundown=west&&(light==='amber'||light==='glow')
    if(west){
      west.visible=!!sundown
      west.position.x=spacing*4
    }
    const approach=idx===0&&mobile.has(1)&&plate===ctx.opening
    const travel=Math.min(idx===0?4.06:outside?3.16:2.17,sc.lines[0].t1-(idx?sc.tIn:0)-.07)
    const phase=poster||!approach?0:1-ease(age,.106,travel)
    const wide=outside?1:inside?.589:id==='witch_candy'?.098:.119
    const high=idx===0?1:outside?.663:.436
    const add=phase*high*wide
    const before=idx?story.sets[ctx.previous]?.[0]:i===0?1:0
    const from=Math.sign((before??0)-i)||(i? -1:1)
    // Live on the same fixed lots. A story fold can change the season
    // or open a room without moving the neighbouring house or the stream.
    anchor.visible=outside||(inside&&id!=='witch_candy'&&add>.00001)
    if(anchor.visible){
      const season=story.land==='frost'||/snow|winter/.test(plate)?'frost':/autumn/.test(plate)?'maple':''
      const {near,tick}=ground(ctx.site&&play.road?'road':season,ctx.site)
      tick?.(ctx.t,night)
      for(const [lot,m] of near.entries())m.visible=outside||lot!==i
    }
    anchor.position.y=outside?.035:-.094
    world.root.visible=!outside
    const elevation=world.root.userData.wall??plate
    const openingWidth=widths.get(elevation)??width
    scenery.scale.x=width/openingWidth
    const key=elevation+mode+light
    if(scenery.userData.key!==key){
      for(const child of scenery.children)child.visible=false
      if(!outside&&id!=='witch_candy'){
        if(!edges.has(key)){
          const opening=group(scenery)
          returns(opening,mat,openingWidth,pal,inside,royal,light==='snow',story.land)
          dress(opening,mat,id,story.land,openingWidth,elevation,inside,light==='snow')
          edges.set(key,opening)
        }
        edges.get(key).visible=true
      }
      scenery.userData.key=key
    }
    const backdrop=sky[light]||(story.land==='frost'?'#c6cdd7':'#c1d7da')
    scene.background.copy(backs.set(backdrop))
    mat.color.set(sundown?'#ffbe98':night?'#8c93bf':light==='amber'?'#ffd59e':light==='dawn'?'#ffebd4':'#ffffff')
    mat.emissive.copy(lights.set(night?'#0d0c1c':'#080500'))
    if(add>0||outside){
      const across=id==='three_pigs'&&idx>=2&&idx<=6
      const w=outside?width*.036:0,dx=from*width*(add*(across?1.284:outside?.791:.486)+phase*(1-phase)*.075)
      camera.position.x=dx
      camera.position.y+=(sundown?-width*.152:outside?width*(id==='three_pigs'?.026:-.037):0)+width*.789*add
      // Registered openings have no scenery outside the cut. Pass
      // just inside its margins until the threshold fills the frame.
      if(!inside&&!outside&&id!=='witch_candy'){
        camera.fov=28-9.2*add
        camera.updateProjectionMatrix()
        camera.position.z-=width*.18*add
      }else camera.position.z+=w+width*.398*add
      lens.target.x=dx*(across?.662:.472)
      lens.target.y+=add*.224+(sundown?id==='three_pigs'?.402:.159:0)
      lens.target.z=-width*add*.167
      camera.lookAt(lens.target)
      camera.updateMatrixWorld()
      lens.setFocus(...lens.target.toArray())
      lens.fitShadow(lens.lights,lens.target)
    }
    world.root.userData.address=i
    world.root.userData.arrival=add
    world.root.userData.outside=outside

  }
  return {move,anchor,scenery,materials:[mat]}
}
export {tree,plant,groves,flower,ribbon}
