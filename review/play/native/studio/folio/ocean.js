// The lip of the water is an actual edge. The court, reef and shoreline
// share coordinates on either side of it. No page-sized seascape is used.
import {T,group,ease,sin,cos,pi,seed,soft} from './paper.js?v=tales28'
import {sides,umber,ivory,brass,cream,oval,arch,roof,sunburst,tint,stock,batch} from './cardstock.js?v=tales28'
import {tree,plant,groves,flower,ribbon} from './valley.js?v=tales28'
import {paperPlants} from './gardens.js?v=tales28'
import {routes} from './routes.js?v=tales28'

const gold='#f5b653',jade='#338a82',deep='#17566d',ink='#183751',seafoam='#bbe6dc'
const sand='#efce96',red='#ba4c32',rose='#e86466',stone='#e0b68c',pearl='#ffe9c9'
const tide=5.62
const crossing={
  mer_bg5_palace:[0,0],mer_bg5_witch:[-12,0],mer_bg5_night_sea_lb_glow:[0,tide],
  mer_bg2_beach:[13,tide],mer_bg5_steps:[22,tide],mer_bg5_garden:[30,tide],
  mer_bg5_deck:[0,tide],mer_bg2_dawn_sea:[0,tide],mer_bg2_morning_sea:[0,tide],
  bj_bg_chamber:[-7,0],bj_bg_chamber_bright:[-7,0],bj_bg_hall:[1,0],bj_bg_gate:[9,0],
  bj_bg_dive:[16,0],bj_bg_shore_day:[18,tide],bj_bg_shore_morning:[18,tide],
  bj_bg_shore_dusk:[18,tide],bj_bg_forest:[27,tide],'bj_bg_forest~east':[35,tide]
}
function coral(b,x,y,z,size,tone,r){
  b.plane(x,y,z,.74*(r()-.5),0,size)
  const limb=(x,y,d,a,k,w)=>{
    const X=x+d*sin(a),Y=y+d*cos(a)
    const dx=w*cos(a),dy=-w*sin(a)
    b.sheet([[x-dx,y-dy],[x+dx,y+dy],[X+dx*.69,Y+dy*.69],[X-dx*.69,Y-dy*.69]],.037*k,tone,.045)
    b.dot(X,Y,.037*k+.002,.71*w,tone)
    if(!k)return
    for(const s of sides)limb(X,Y,d*(.645+.21*r()),a*.55+s*(.313+.63*r()),k-1,w*.709)
  }
  for(let i=-1;i<=1;i++)limb(0,0,.43-.102*Math.abs(i),i*.749,3,.079)
}
function stoneFan(b,x,y,z,k,colour){
  b.plane(x,y,z,0,0,k)
  for(let i=-4;i<=4;i++){
    const a=.326*i,w=1.279-.019*i*i,u=sin(a),v=cos(a)
    b.sheet(soft([[0,-.05],[u*w-v*.282,v*w+u*.282],[u*(w+.275),v*(w+.275)],[u*w+v*.282,v*w-u*.282]],2),.223-.036*Math.abs(i),i%2?colour:tint(colour,.833),.116)
    b.line(.13*u,.13*v,u*w,v*w,.234-.036*Math.abs(i),.022,'#fff3d1')
  }
}
function spire(b,x,z,h,k,roofInk){
  b.plane(x,.037,z,.126,0,k)
  b.box(-.541,0,0,1.082,h,pearl,.996)
  for(const d of sides){
    b.box(d*.454-.046,0,.072,.092,h,stone,.07)
    b.box(d*.352-.016,0,.081,.032,h,ivory,.045)
  }
  for(let y=.215;y<h-.55;y+=.968){
    b.sheet(arch(0,y,.241,.804),.033,rose,.014)
    b.sheet(arch(0,y+.043,.185,.686),.049,'#80374d')
    b.line(0,y+.017,0,y+.619,.061,.027,gold)
    b.box(-.28,y,.087,.56,.094,ivory,.11)
  }
  b.box(-.665,h-.047,.154,1.33,.174,gold,1.239)
  const outline=soft([[0,h+1.534],[-.198,h+1.186],[-.788,h+.813],[-.713,h+.261],[-.614,h+.092],[.614,h+.092],[.713,h+.261],[.788,h+.813],[.198,h+1.186]],2)
  b.sheet(outline,.153,roofInk,1.167)
  for(let s=-2;s<=2;s++){
    const line=s*.223
    b.line(line,h+.144,line*1.157,h+.631,.167,.032,cream)
    b.line(line*1.157,h+.631,line*.291,h+1.126,.167,.032,cream)
  }
  b.dot(0,h+1.411,.195,.11,brass)
  b.sheet(sunburst(0,h+1.637,.157),.228,ivory,.041)
}
function pearlyCity(b,x,z){
  for(const i of [-2,2,-1,1,0]){
    const j=Math.abs(i)
    spire(b,x+1.086*i,z-j*.679,3.46-.51*j,.931-.143*j,j===1?'#cb6793':'#e95769')
  }
  b.plane(x,.054,z+.41,.132)
  b.sheet(arch(0,0,.985,2.284),.112,'#ed907a',.773)
  b.sheet(arch(0,0,.821,2.114),.138,pearl,.019)
  b.sheet(arch(0,0,.713,1.967),.164,'#843c59')
  for(let j=0;j<=12;j++)b.dot(.912*cos(j*pi/12),1.309+.889*sin(j*pi/12),.192,.059,ivory)
  stoneFan(b,x,2.072,z+.667,.58,'#f59c8e')
  b.plane(x,.034,z+.927)
  for(let j=0;j<4;j++)b.box(-1.381+j*.138,0,-j*.181,2.762-.276*j,.087*(j+1),j%2?stone:pearl,.185)
}
function pavilion(b,x,z,k,col,open=false){
  b.plane(x,.028,z,0,0,k)
  for(const d of sides){
    b.box(1.846*d-.131,0,0,.262,3.03,red,.313)
    for(const y of [.108,.243,2.262,2.69])b.box(1.846*d-.174,y,.064,.348,.093,gold,.421)
    b.box(1.846*d-.037,.351,.011,.049,1.811,'#e78053')
    for(let j=0;j<3;j++)flower(b,1.846*d,2.451+.175*j,.104,.111,j%2?jade:ivory)
    if(!open){
      b.box(1.132*d-.53,0,-.191,1.06,2.64,'#19516a',.182)
      for(let j=-3;j<=3;j++)b.box(1.132*d+j*.133-.017,0,-.162,.033,2.371,'#81c4bb')
      for(let j=0;j<4;j++)b.box(1.132*d-.53,.68*j,-.142,1.06,.036,'#81c4bb')
    }
  }
  b.box(-2.19,2.682,.126,4.38,.314,col,1.548)
  for(let j=-9;j<=9;j++){
    b.dot(j*.22,2.812,.157,.099,ivory)
    b.dot(j*.22,2.812,.169,.075,j%2?jade:red)
    b.dot(j*.22,2.812,.182,.031,gold)
  }
  const curve=[[-2.71,3.411],[-1.476,3.829],[-.16,4.156],[0,4.473],[.16,4.156],[1.476,3.829],[2.71,3.411],[2.454,3.079],[0,2.898],[-2.454,3.079]]
  b.sheet(curve,.205,deep,1.918)
  for(let j=-14;j<=14;j++){
    const y=3.005+.00165*j*j
    b.line(.18*j,y,.097*j,4.078-.023*Math.abs(j),.235,.088,j%2?'#2d7977':'#3b887e')
    b.dot(.18*j,y,.275,.094,'#54ac99')
    b.dot(.18*j,y,.29,.048,ivory)
  }
  for(const d of sides)b.line(0,4.252,d*1.52,3.866,.25,.061,gold)
  b.dot(0,4.378,.299,.151,brass)
}
function archipelago(b,r,king){
  // Successive cut contours overlap below the waterline.
  for(let i=0;i<4;i++){
    b.plane(0,0,-20+i*2.64)
    const p=[[-38,-2],[58,-2]]
    for(let j=0;j<=86;j++)p.push([58-1.117*j,tide-(i*.876+.282)+.386*sin(j*.417+i)+.89*(r()-.5)])
    b.sheet(p,0,[king?'#368bab':'#3ca5b6','#237993','#1d667b','#154a68'][i],.08)
  }
  for(let j=0;j<11;j++){
    const x=-22+j*5.47
    if(king)pavilion(b,x,-12.48-r()*.64,.453+.339*r(),deep)
    else if(x>-6&&x<16)spire(b,x,-11.611,2.65,.538+.314*r(),'#478a95')
  }
  b.plane(0,.007,0,0,-pi/2)
  b.box(-34,-8,0,87,23,king?'#d1c298':'#e5c78e',.21)
  for(let i=0;i<236;i++){
    const x=-17+r()*44,y=r()*9-2.9
    b.dot(x,y,.006,.067+.134*r(),i%3?'#bda978':'#fff3c6',.019+.03*r())
  }
  for(let i=0;i<86;i++){
    const x=-19+46*r(),z=-9.155+6.34*r()
    if((king&&x<12||!king&&Math.abs(x)<4.1)&&z>-6.49)continue
    b.plane(x,0,z,.233)
    b.dot(0,.111,.009,.558*r()+.209,i%2?'#4b8687':'#266b7b',.576*r()+.175)
    coral(b,x,.167,z+.081,.357+r()*.798,[rose,'#e88952','#ac739f','#4c9594','#dfad45'][i%5],r)
  }
  b.plane(0,0,-10.467)
  for(let i=0;i<154;i++){
    const x=-24+r()*64,y=r()*4.26+.264
    b.dot(x,y,.061,.018+r()*.033,'#88c9c8')
    if(i%7===0)b.sheet(sunburst(x,y,.105,4),.072,pearl)
  }
}
function slats(b,r,span,z,y,h,length,base,accent){
  b.plane(0,y,z)
  const line=[]
  for(let j=0;j<=span;j++)line.push([-31+j*length,h*(.52+.42*sin(j*.71)+r()*.15)])
  for(let j=1;j<line.length;j++){
    const [x,a]=line[j-1],[X,A]=line[j]
    b.sheet([[x,-1.171],[X,-1.171],[X,A],[x,a]],0,base,.055)
    b.line(x,a,X,A,.008,.036,accent)
    if(j%6===0)b.line(x,a-.089,X,A-.089,.011,.017,accent)
  }
}
function terraces(b,x,z){
  b.plane(x,tide+.018,z,.067)
  for(let i=0;i<4;i++)b.box(-2.128+i*.121,.146*i,-.336*i,5.94-.121*i,.145,i%2?stone:pearl,.386)
  for(const u of [0,1.249,2.498]){
    const X=.078+u
    b.box(X-.199,.51,-1.024,.398,3.532,pearl,.518)
    for(const h of [.61,.743,3.628,3.819])b.box(X-.305,h,-.976,.61,.132,stone,.594)
    b.box(X-.133,.854,-1.014,.038,2.651,ivory)
  }
  b.box(-.612,3.868,-.848,3.722,.356,pearl,.853)
  for(let j=0;j<=26;j++){
    const x=-.691+j*.138,y=4.111-.269*sin(j*.246)
    b.dot(x,y,-.751,.176,jade)
    if(j%2)flower(b,x,y,-.711,.143,j%3?rose:pearl)
    if(j<4||j>22)for(let m=0;m<4;m++){
      b.dot(x+.054*m,y-.169*m,-.731,.144,jade)
      if(m%2)flower(b,x+.054*m,y-.169*m,-.682,.105,rose)
    }
  }
}
function coast(b,r,king){
  b.plane(0,tide-.107,0,0,-pi/2)
  b.box(-44,4.84,0,111,37,'#327f9e',.078)
  for(let j=0;j<356;j++)b.dot(-27+72*r(),r()*16+5,.009,.081+r()*.761,j%2?seafoam:'#83c6bc',.017+r()*.036)
  for(const [i,c] of ['#759b9d','#4e7a85','#326b6f'].entries()){
    b.plane(0,tide,-25+2.211*i)
    const p=[[-46,-1],[68,-1]]
    for(let j=0;j<=101;j++){
      const x=68-j*1.13
      p.push([x,Math.max(-1,1.11+1.539*sin(.281*x+.54*i)-.563*i+.304*r())])
    }
    b.sheet(p,0,c,.152)
  }
  b.plane(0,tide,-17.162)
  for(let j=0;j<32;j++){
    const x=-26+77*r(),y=2.3+5.214*r(),k=.439+.519*r()
    b.sheet(soft([[-1.71,0],[-1.29,.277],[-.657,.246],[-.538,.644],[0,.804],[.613,.354],[1.069,.443],[1.473,.294],[1.853,0]].map(([a,v])=>[x+a*k,y+v*k]),2),0,ivory,.091)
  }
  b.plane(king?6.924:6.971,tide,-12.017,-.191)
  b.sheet([[-4.612,0],[-2.327,.738],[-1.262,1.181],[.278,1.012],[2.602,.714],[5.036,0]],0,'#47745d',2.131)
  if(king){
    for(let j=0;j<6;j++)tree(b,5.2+.516*j,-12.334,.337+r()*.357,'fir',groves.hanok,r,tide+.813)
  }else{
    b.sheet([[-.511,.949],[-.307,3.237],[.307,3.237],[.511,.949]],.122,ivory,.715)
    for(const i of [0,1])b.box(-.411,1.372+.863*i,.148,.822,.361,red,.817)
    b.box(-.51,3.32,.188,1.02,.67,gold,.804)
    b.sheet(roof(0,3.978,.714,.549),.234,red,.963)
    for(const d of sides)b.box(d*.435-.031,3.216,.235,.062,.803,ink)
  }
}
function headland(b,r,king){
  const shore=king?18:13
  // The beach tilts away from the reader. The terrapin enters at the
  // left-hand inlet and the return path bends around the same outcrop.
  b.plane(shore,tide,0,0,-pi/2)
  const outline=king?[[-3.449,-9],[-2.873,-2.81],[-2.582,-1.06],[-2.144,-.37],[-1.787,.266],[-1.877,1.129],[-1.665,1.818],[-.892,2.541],[.046,4.472],[3.677,7.524],[8.041,8.204],[37,11],[37,-9]]:[[-4.314,-8],[-5.566,-2.716],[-4.744,.756],[-1.937,1.258],[1.483,.996],[4.209,2.342],[6.679,6.231],[18.881,7.038],[29.76,7.93],[33.871,3.583],[31.117,-8]]
  for(const [i,c] of ['#70c4be',seafoam,sand].entries())b.sheet(outline.map(([x,y])=>[x-.207*(2-i),y+.172*(2-i)]),.015*i,c,.069)
  for(let j=0;j<152;j++)b.dot(r()*8-2,r()*3-3.23,.04,.021+.073*r(),j%3?'#d9af78':cream,.016)
  if(king){
    b.sheet([[3.066,-7],[4.814,.987],[2.932,3.823],[5.782,7.944],[10.512,9.293],[35,9.771],[35,-7]],.042,'#a2b45c',.061)
    ribbon(b,[[17.173,.333],[18.8,-.814],[21.085,-1.427],[24.529,-.44],[27.261,.079],[30.25,-.718],[34.531,.24],[42.168,-1.681]],1.307,tide+.055,'#e1bd7c','#c99a59')
    // A fan of windblown sand breaks up the end of the path. Tracks
    // run towards the inlet, beyond the last edge of the ochre sheet.
    b.plane(17.173,tide+.058,.333,0,-pi/2)
    b.sheet(oval(0,0,.699,.656,25),0,'#e1bd7c',.032)
    for(let i=0;i<8;i++){
      for(const d of sides){
        const x=-.113*i+.128*d,y=-.078*i-.153*d
        b.sheet(oval(x,y,.069,.041,11),.011,'#c89351',.016)
        b.dot(x-.05,y-.036,.013,.024,'#ffe6ac')
      }
    }
    for(const x of [20.6,21.66,22.176,22.99]){
      b.plane(x,tide,-3.667,.103)
      b.sheet([[-.68,0],[-.457,1.173],[.219,1.23],[.661,.819],[.776,0]],0,'#92746b',1.118)
      b.sheet([[-.457,1.173],[.219,1.23],[-.047,.6],[-.68,0]],.013,'#bea389')
    }
    for(let i=0;i<37;i++)plant(b,21.28+19.82*r(),-2.311-r()*2.518,.422+r()*.663,groves.hanok,r,i%3?'grass':'leaf',tide+.069)
  }else{
    for(let i=0;i<4;i++){
      b.plane(22,tide,-2.165)
      b.box(-4.084+.26*i,.007*i,-.29*i,10,.049+.086*i,i%2?stone:pearl,.329)
    }
    terraces(b,24,-2.537)
    b.plane(30,tide,0,0,-pi/2)
    b.sheet(oval(0,0,6.024,6.93,43),.056,'#83b46b',.092)
    for(let i=0;i<3;i++)b.dot(-.889,-1.617,.059+i*.002,1.774-.107*i,[stone,'#ffe8bb','#66bfbd'][i],.813-.054*i,38)
    for(let j=-3;j<4;j++)b.dot(-.876+j*.301,-1.681+.277*sin(j*1.978),.069,.12,seafoam,.031)
    for(let j=0;j<6;j++)flower(b,-.36+j*.196,-2.017,.081,.111,j%2?rose:pearl)
    tree(b,26.428,-3.711,1.24,'oak',groves.rose,r,tide)
    for(let j=0;j<39;j++)plant(b,25.6+r()*9,-3.93-1.171*r(),.331+.341*r(),groves.rose,r,'leaf',tide+.05)
    // Both from the boat and from the steps the same white palace
    // crowns the promontory. Keep its two copper spires in silhouette.
    b.plane(21.696,tide,-11.063)
    b.sheet([[-10,0],[-6,1.033],[-2.434,1.562],[2.129,1.476],[8.432,.61],[9,0]],0,'#618558',1.289)
    for(const i of [-1,0,1]){
      const x=i*1.197,h=i?3.136:4.241
      b.box(x-.717,1.329,.047,1.434,h-1.308,pearl,1.246)
      b.sheet(roof(x,h,.959,1.177),.188,'#47848c',1.48)
      for(const d of sides)b.sheet(arch(x+.249*d,h-.891,.134,.586),.092,deep)
      b.line(x,h+1.12,x,h+1.622,.216,.071,brass)
      b.sheet([[x,h+1.602],[x+.513,h+1.459],[x,h+1.33]],.219,rose)
    }
  }
}
function chamber(b){
  for(const [i,x] of [-7,1].entries()){
    for(const d of sides){
      b.plane(x+d*3.128,3.881,-2.267)
      b.line(0,.414,0,-.34,.011,.027,gold)
      b.sheet(oval(0,-.551,.189,.293),.054,rose,.238)
      for(let j=-1;j<=1;j++)b.box(-.179,-.641+.07*j,.067,.358,.023,cream)
      for(let j=-2;j<=2;j++)b.line(.023*j,-.818,.034*j,-1.056,.038,.024,brass)
    }
    b.plane(x,.036,.541,0,-pi/2)
    b.box(-4.05,0,0,8.1,4.118,'#d0b889',.182)
    for(let j=0;j<=12;j++)b.line(-4+.66*j,.018,-4+.66*j,4.095,.009,.036,'#f6d4a1')
    for(const d of sides){
      b.plane(x+d*3.664,.019,-2.018,.137*d)
      b.box(-.227,0,0,.454,4.535,'#a53c2b',.63)
      b.box(-.131,0,.009,.045,4.471,'#df7450')
      for(const h of [.128,.282,3.664,3.93])b.box(-.299,h,.081,.598,.113,gold,.759)
      for(let j=0;j<4;j++)flower(b,0,.651+.875*j,.039,.132,j%2?jade:pearl)
      if(!i)for(let a=0;a<2;a++){
        const X=d*.713
        b.box(X-.45,0,-.422,.91,3.892,'#56335d',.23)
        for(let j=0;j<5;j++)b.line(X-.337,.24+j*.707,X+.296,.641+j*.707,-.391,.057,gold)
      }
    }
    b.plane(x,.051,-2.16)
    b.box(-4.439,3.998,.089,8.878,.298,deep,1.613)
    for(let a=-12;a<=12;a++)flower(b,.329*a,4.142,.11,.116,a%2?gold:rose)
    if(!i){
      b.plane(x,.019,-3.762)
      for(const d of sides){
        for(let j=0;j<5;j++)b.box(d*(2.289+.246*j),.534,.039,.064,3.272,ink,.181)
        for(let j=0;j<8;j++)b.box(d<0?-3.48:2.144,.379+j*.461,.059,1.34,.054,ink,.142)
      }
      b.box(-4.064,0,0,8.128,.683,deep,.968)
      b.box(-4.064,.678,.089,8.128,.103,brass,.985)
    }
  }
}
function upperDeck(b,r){
  b.plane(0,tide+.051,0,0,-pi/2)
  b.box(-7.794,-6.31,0,15.588,9.719,'#944f35',.356)
  for(let i=-5;i<=3;i++){
    b.box(-7.86,i,.009,15.72,.961,i%2?'#a7633e':'#b9764c',.081)
    for(let j=-4;j<=4;j++)b.line(j*1.946+.814*(i%2),i,j*1.946+.814*(i%2),i+.976,.014,.033,umber)
  }
  b.plane(0,tide,-2.029)
  for(let j=-10;j<=10;j++){
    b.box(.683*j-.046,0,0,.092,1.117,pearl,.132)
    if(j%3===0)for(let a=-2;a<=2;a++)flower(b,.683*j+a*.136,1.097+.164*r(),.213,.139,a%3?rose:ivory)
  }
  b.box(-7.35,1.011,.121,14.7,.127,cream,.246)
  for(const d of sides){
    const x=d*4.146
    b.box(x-.11,.05,.01,.22,6.96,umber,.326)
    b.line(x,.351,d*6.425,4.688,.027,.047,ivory)
    b.sheet([[x+.173*d,1.543],[x+.173*d,5.896],[x+2.604*d,1.68]],-.073,pearl,.038)
  }
  for(let j=-7;j<7;j++){
    const y=3.681+.021*j*j,x=j*.582,Y=3.681+.021*(j+1)**2
    b.line(x,y,x+.582,Y,.171,.037,cream)
    b.line(x,y,x,y-.274,.173,.024,brass)
    b.sheet(oval(x,y-.389,.177,.214),.184,j%3?gold:rose,.164)
    b.dot(x-.031,y-.359,.196,.079,cream,.13)
  }
}
// A single coast, from the landing rock to the palace promenade. Rows
// of pine and persimmon mark the Korean path, clipped hedges the garden.
function littoral(anchor,air,king){
  const b=batch(anchor,air,'tide pools and the castle approach')
  const border=paperPlants(anchor,'planting above the tideline')
  const rand=seed(king?4215:9511)
  const tree=(key,x,z,h,level=.069)=>border.add(key,x,tide+level,z,h,(rand()-.5)*.57,.935+rand()*.134)
  if(king){
    const canopy=['k2','a5','t16','k4','k3','a2','a1','k7','k0','a0','j21','k6','k1']
    for(let i=0;i<19;i++){
      const x=22.071+i*1.058+rand()*.708
      tree(canopy[(i*7)%canopy.length],x,-4.761-rand()*2.947,2.268+rand()*1.533)
    }
    for(const [x,key] of [[21.949,'k0'],[23.8,'k4'],[25,'a5'],[29.4,'k1'],[31.5,'k7'],[33.8,'k4'],[38.6,'k3']])tree(key,x,-3.79,2.18+rand()*1.221)
    for(let n=0;n<27;n++){
      const x=20.073+rand()*19.7,z=-1.992-rand()*.927
      if(x<23.71&&z< -1.8)continue
      tree(['k11','j23','a27','a10','f16','b13','a9'][n%7],x,z,.397+rand()*.591)
      for(let j=0;j<4;j++)tree(['d19','m8','a19','f18','d2'][Math.floor(rand()*5)],x+rand()*1.24-.62,z+.27+rand()*.51,.138+rand()*.298)
    }
    for(const x of [23.55,29.924,31.566,38.588])for(let j=0;j<8;j++)tree(['j23','m12','a27','a12','a22'][j%5],x+rand()*1.123,2.217+rand()*.913,.374+rand()*.511)
    tree('s20',21.285,-2.721,.534)
    tree('k12',22.27,-2.773,.711)
  }else{
    // Friezes, arched balcony, colonnade, stone quay and boat steps.
    b.plane(21.696,tide,-10.857)
    for(const i of [-1,0,1]){
      const x=i*1.197,h=i?3.136:4.241
      for(const s of sides){
        b.box(x+s*.571-.05,1.331,.139,.098,h-1.3,'#e4ae7a',.109)
        b.sheet(arch(x+s*.261,h-.88,.168,.599),.128,'#aa715e',.076)
        b.sheet(arch(x+s*.261,h-.82,.113,.49),.146,'#394655')
        b.box(x+s*.261-.019,h-.811,.164,.038,.432,pearl)
        b.line(x+s*.882,h+.007,x,h+1.16,.169,.062,brass)
      }
      b.box(x-.703,h-.162,.153,1.406,.125,stone,.247)
      for(let j=-4;j<=4;j++)b.box(x+.147*j-.037,h-.276,.159,.074,.149,cream,.131)
      b.box(x-.647,h-.937,.203,1.294,.079,pearl,.219)
    }
    b.box(-2.068,1.19,.201,4.136,.286,stone,.451)
    b.sheet(arch(0,1.287,.453,1.593),.233,brass,.209)
    b.sheet(arch(0,1.287,.365,1.433),.261,'#614550')
    for(let j=0;j<6;j++)b.box(-.42-j*.093,.53+j*.129,1.365-j*.169,.84+j*.186,.147,j%2?pearl:stone,.226)
    for(let i=0;i<20;i++){
      const x=16.653+i*.536
      if(Math.abs(x-21.696)<1.196)continue
      tree(i%2?'t15':'t3',x,-10.327,1.026+rand()*.62,.664)
      tree(i%3?'b19':'b8',x,-9.818,.43+rand()*.366,.742)
    }
    for(const [x,key] of [[25.89,'r4'],[27.39,'r2'],[29.04,'r0'],[30.89,'t10'],[32.971,'r3'],[34.7,'t3']])tree(key,x,-4.87,2.913+rand()*1.266)
    for(let j=0;j<29;j++){
      const x=25+j*.408
      tree(['r5','b8','b20','r6','r16','b9'][j%6],x,-3.192-rand()*.453,.543+rand()*.637)
      tree(['d2','r23','d3','r25'][j%4],x,-2.862+rand()*.271,.335+rand()*.293)
    }
    for(const d of [-1,1]){
      tree('b20',22+3.764*d,-2.157,1.507)
      tree('v15',22+3.729*d,-1.884,.797)
      for(let j=0;j<9;j++)tree(['m8','m14','d2','s6','d12'][j%5],22+3.943*d+rand()*.973-.688,2.371+rand()*.716,.243+.398*rand())
    }
    for(const x of [14.615,17.303,32.8]){
      tree('s20',x,-.744,.46)
      tree('m9',x-.37,-.721,.736)
      tree('m8',x+.359,-.67,.578)
    }
  }
  const centre=king?18:13
  for(let j=0;j<36;j++){
    const x=centre+rand()*8.3-1.614,z=2.039+rand()*2.168
    b.plane(x,tide+.066,z,rand()*1.216,-1.553,rand()*.623+.56)
    b.sheet(oval(0,0,.114,.083),.006,rand()>.48?'#ca875a':'#cea26f',.023)
    if(j%3)continue
    for(let k=-3;k<=3;k++){
      const a=.366*k
      b.line(0,0,.193*sin(a),.176*cos(a),.025,.046,k%2?stone:pearl)
    }
  }
  b.bind()
  return border.mount()
}
function reefGarden(b,king){
  const r=seed(king?173:673)
  for(const centre of (king?[-10.73,-3.55,4.89,12.016,18.962]:[-15.492,-8.628,-3.783,3.716,8.541,15.821,24.831])){
    for(let j=0;j<6;j++){
      const x=centre+r()*1.477-.736,z=2.514+r()*.936,h=.344+r()*.839
      b.plane(x,.028,z,-.287+r()*.581,0,h)
      b.sheet(oval(0,.086,.446,.193),0,j%2?'#27586c':'#187579',.081)
      if(j%2===0){
        for(let k=-2;k<=2;k++){
          const dx=k*.165,y=.468+.147*cos(k+j*.413)+r()*.231
          b.sheet(soft([[0,0],[dx-.185,y*.628],[dx+.064,y],[dx+.157,y*.36]],2),k*.014,['#157579','#329e87','#87c68d','#338694','#216874'][k+2],.022)
          b.line(0,.046,dx,.687*y,.066,.019,'#92d7a3')
        }
      }else{
        for(let k=-4;k<5;k++){
          const a=.269*k
          b.line(0,.116,.49*sin(a),.119+.49*cos(a),.056,.095,k%2?'#e78666':'#fcb48b')
          b.dot(.49*sin(a),.119+.49*cos(a),.074,.057,pearl)
        }
        b.dot(0,.123,.136,.087,ivory)
      }
    }
    for(let j=0;j<7;j++){
      b.plane(centre-.977+r()*1.744,.031,1.685+r()*.539,r(),-pi*.5)
      b.sheet(sunburst(0,0,.073+r()*.113),.012,j%2?'#c87962':'#f19959',.028)
    }
  }
}

export function ocean(H,id,world){
  const king=id==='byeoljubu',story=routes[id],r=seed(king?9385:9307)
  const anchor=group(H.scene),mat=stock(H),water=stock(H),air=stock(H)
  anchor.name='land of '+id
  function build(name,stock,draw){
    const b=batch(anchor,stock,name)
    draw(b)
    return b.bind()
  }
  build('coral roads',mat,b=>archipelago(b,r,king))
  build('the coast',air,b=>coast(b,r,king))
  const promontory=build('headland',air,b=>headland(b,r,king))
  const canopy=littoral(anchor,air,king)
  build('pearl beds',mat,b=>reefGarden(b,king))
  const shallows=build('lagoon',water,b=>{
    b.plane(0,tide-.081,0,0,-pi/2)
    b.box(-44,-12,0,111,16.879,'#337f9e',.074)
    for(let j=0;j<183;j++)b.dot(-26+68*r(),r()*9-4.38,.009,.067+r()*.484,j%2?seafoam:'#82b5c9',.013+r()*.036)
  })
  const palace=build(king?'pavilions':'pearl spires',mat,b=>{
    if(king){
      for(const x of [-4.42,3.996])coral(b,x,.056,-3.311,1.733,rose,r)
      for(let i=0;i<4;i++)pavilion(b,-9+5.25*i,-8.462,.855,i%2?deep:jade)
      pavilion(b,10.24,-5.878,.918,deep)
      ribbon(b,[[22.983,8.468],[18,1],[15.052,-1.644],[12.478,-2.121],[10.742,-4.62]],1.302,.054,'#d2c492',ivory)
      chamber(b)
    }else{
      pearlyCity(b,5.277,-6.296)
      ribbon(b,[[-2.634,8.196],[-.54,3.144],[1.614,-1.744],[3.49,-2.83],[4.978,-5.107]],1.274,.039,'#ffdfad',pearl)
      stoneFan(b,-9.246,.047,-2.982,1.774,'#dfbab0')
      b.plane(-9.246,0,-2.429)
      b.sheet(arch(0,0,.551,1.235),.11,'#ceb197',.179)
      b.sheet(arch(0,0,.432,1.085),.184,'#0c3342')
      for(let j=0;j<6;j++)coral(b,-17+.55*j,.03,-2.634+1.712*r(),1.11+r(),'#8555a1',r)
    }
  })
  const deck=king?null:build('lantern deck',mat,b=>upperDeck(b,r))
  const waves=Array.from({length:5},(_,j)=>build('wave '+j,water,b=>{
    slats(b,r,280,-2.36-2.428*j,tide+.009,.121+.041*j,.291,j%2?'#3299a3':'#42abae',seafoam)
    b.plane(0,tide+.034,-2.35-2.428*j,0,-pi/2)
    for(let n=0;n<95;n++)b.dot(r()*53-21,r()*1.8,.013,.091+r()*.333,seafoam,.022)
  }))
  const shafts=build('shafts through the water',mat,b=>{
    b.plane(0,0,-9.425)
    for(let j=-5;j<10;j++){
      const x=j*4.635,w=.563+r()*.852
      for(const a of [0,1.436]){
        const y=a?.23:w
        b.sheet([[x+a,tide],[x+a+y,tide],[x+a+y+4.689,.346],[x+a+3.578,.346]],.007*j,'#65ccd0')
      }
    }
  })
  shafts.material=mat.clone()
  shafts.material.transparent=true
  shafts.material.depthWrite=false
  shafts.material.opacity=.188
  shafts.castShadow=false
  const dark=build('moon and stars',air,b=>{
    b.plane(0,tide,-12.59)
    for(let i=0;i<146;i++)b.sheet(sunburst(-22+44*r(),1.411+6.917*r(),.034+r()*.067,4),0,ivory)
    b.dot(6.974,5.427,0,1.141,'#e6ac69',1.141,52)
    b.dot(6.974,5.427,.014,.971,'#ffecad',.971,52)
  })
  const hull=king?null:build('passing keel',water,b=>{
    b.plane(0,tide,-5.824,-.286)
    b.sheet([[-3.036,.162],[2.831,.191],[2.091,-.447],[1.136,-.578],[-1.677,-.519]],0,'#173858',1.084)
    for(let j=-2;j<=2;j++)b.line(.941*j,-.031,.941*j-.124,-.419,.046,.079,'#356078')
  })
  const foam=build('the foreshore',water,b=>{
    b.plane(0,tide+.005,-4.841)
    for(let j=0;j<167;j++){
      const x=-31+j*.42
      b.box(x,-.167,.013,.423,.164,'#599dbc')
      b.dot(x,-.084,.026,.22,seafoam,.045)
    }
  })
  foam.castShadow=false
  const front=build('lip of the water',water,b=>{
    b.plane(0,tide,-5.25)
    for(let j=0;j<161;j++){
      const x=j*.42-25
      b.line(x,-.029+.047*sin(j),x+.42,-.026+.047*sin(j+1),0,.089,seafoam)
    }
  })
  // Look down across the promontory first, then descend below the cut
  // edge of the ocean. Only an arrival gets a travelling camera.
  const topsail=king?null:build('topsail at the surface',air,b=>{
    b.plane(0,tide,-5.824,-.286)
    b.sheet([[-3.036,.147],[2.831,.179],[2.982,.916],[.616,.731],[-1.969,.747],[-3.284,1.046]],.011,'#853e2c',1.086)
    for(let j=-2;j<=2;j++){
      b.dot(j*.971,.429,.058,.148,gold)
      b.dot(j*.971,.429,.071,.095,ink)
    }
    for(const d of sides){
      const x=d*1.03+.318
      b.line(x,.452,x,3.696,.044,.114,umber)
      for(let j=0;j<2;j++){
        const y=1+j*1.054,w=.792-.111*j
        b.sheet([[x-w,y],[x+w,y],[x+w*.76,y+.987],[x-w*.78,y+.987]],.117,ivory,.077)
        b.line(x-w*.904,y+.186,x+w*.904,y+.186,.134,.054,stone)
      }
      b.sheet([[x,3.686],[x+.682,3.518],[x,3.339]],.042,gold)
    }
  })
  const seaLight=stock(H)
  seaLight.emissive.set('#ffe7b1');seaLight.emissiveIntensity=.74
  dark.material=seaLight
  for(const leaf of [shallows,...waves,front,anchor.getObjectByName('the coast'),dark])leaf.castShadow=false
  const visits=new Set(story.visits),tone=new T.Color()
  function move(ctx,lens){
    const {width,plate,idx,age,sc,t,poster,opening,previous}=ctx
    const [x,y]=crossing[plate]
    const first=idx===0,under=y===0
    const home=plate==='mer_bg5_palace',cave=plate==='mer_bg5_witch'
    const light=world.root.userData.light
    const night=light==='moon'||light==='glow',dusk=light==='amber',dawn=light==='dawn'
    const launch=idx===0&&visits.has(1)&&opening===plate&&!poster
    const span=Math.min(first?4.057:under?2.918:2.616,sc.lines[0].t1-(first?0:sc.tIn)-.21)
    const amount=launch?1-ease(age,.106,span):0
    const sign=previous?Math.sign(crossing[previous][0]-x)||1:1
    const surfacing=idx!==0&&previous&&crossing[previous][1]!==y
    const rise=first?amount*4.522:under&&surfacing?amount*2.162:0
    const look=first?amount*2.676:under&&surfacing?amount*1.299:0
    const blueHour=dawn||dusk
    world.root.visible=false
    Object.assign(world.root.userData,{address:story.sets[plate][0],arrival:amount,outside:true})
    anchor.position.set(-x,-y,0)
    palace.visible=under
    canopy.visible=shallows.visible=promontory.visible=!under
    if(topsail){
      topsail.visible=home&&first
      topsail.position.x=5.848-14.82*ease(age,.16,57)
      topsail.position.y=.064*sin(t*2.18)
    }
    front.visible=under;foam.visible=under
    if(hull){
      hull.visible=home&&first
      hull.position.x=5.848-14.82*ease(age,.16,57)
      hull.position.y=.064*sin(t*2.18)
    }
    if(deck)deck.visible=plate==='mer_bg5_deck'
    dark.visible=night||first&&!king
    for(const [i,m] of waves.entries()){
      m.position.x=.449*sin(t*1.144+1.177*i)
      m.position.y=.029*sin(t*1.85+i*1.162)
      m.visible=(under?i>=2:!king&&x===0||i>2)
    }
    shafts.visible=under
    shafts.position.x=.187*sin(t*.55)
    mat.color.set(cave?'#89aac0':night?'#f5dbcf':under?'#ceeaef':'#fff4de')
    mat.emissive.set(under?cave?'#0c0f16':'#14131b':'#080500')
    water.color.set(night?'#664dab':blueHour?'#bdb6d5':under?'#8cc9e6':'#caebff')
    air.color.set(night?'#65567b':dawn?'#ffe4c2':dusk?'#ffc891':'#fef4df')
    if(!under&&king&&x===18){
      // Daybreak and dusk are cast from the left across the same beach.
      air.emissive.set(dawn?'#120901':dusk?'#1d0900':'#020300')
    }else air.emissive.set('#000000')
    const sky=night?'#332651':dawn?'#f3b496':dusk?'#f8a261':'#acd7e1'
    H.scene.background.copy(tone.set(under?cave?'#123052':'#268397':sky))
    if(under&&rise>0)H.scene.background.lerp(tone.set(king?'#c7e4ea':'#896da0'),ease(rise,2.3,6.1))
    const {camera}=H
    const dx=sign*amount*width*(first?(king?.843:.514):surfacing?.769:.531)
    camera.position.x=dx
    camera.position.y+=rise+amount*width*(first?.182:.34)
    camera.position.z+=width*(.054+amount*(first?.714:.374))
    lens.target.set(dx*(first&&king?.651:.551),width*.156+look+amount*.19,-1.362*amount)
    camera.lookAt(lens.target)
    camera.updateMatrixWorld()
    lens.setFocus(...lens.target.toArray())
    lens.fitShadow(lens.lights,lens.target)
  }
  return {move,anchor,materials:[mat,water,air],tide,levels:[canopy,palace,shallows,promontory,topsail,front,foam,hull,deck,dark,...waves,shafts].filter(Boolean)}
}
