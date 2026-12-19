// Two impressions of the nursery, printed with the same floor, curtains,
// little sailboat and brass drawer pulls. One faces the morning garden,
// the other is turned over for the journey home.
import {group,pi,sin,cos,seed,ease} from '../paper.js?v=tales29'
import {batch,oval,ivory,cream,bark,red,brass,umber,slate,tint,sunburst} from '../cardstock.js?v=tales29'
import {room,home,human} from './map.js?v=drive2'
const pine='#b37341',denim='#386d98',berry='#cf5260',jade='#388e80',white='#fff9e9'
const jackets=[denim,brass,berry,jade,'#b47aa5','#a8bd62',red]
function shelf(b,x,z,night){
  b.plane(x,0,z,night?-.071:.054)
  b.box(-.657,0,0,1.314,2.241,'#643e33',.078)
  for(const side of [-1,1])b.box(side*.618-.052,0,.342,.102,2.27,pine,.364)
  for(let j=0;j<=4;j++){
    const y=j*.547
    b.box(-.682,y,.366,1.364,.081,pine,.39)
    b.line(-.65,y+.058,.64,y+.058,.37,.009,'#e1ae61')
    if(j===4)break
    if(j===0){
      for(const d of [-1,1]){
        b.box(d*.283-.266,.083,.321,.536,.431,d>0?jade:'#d5924b',.206)
        b.dot(d*.283,.311,.331,.059,umber)
        b.dot(d*.283,.316,.338,.039,brass)
      }
    }else for(let i=0;i<6;i++){
      const h=.299+.129*cos(i*2.16+j)**2,u=-.517+.137*i
      const v=i===5?.178:0,c=jackets[(i+2*j)%7]
      b.sheet([[u,y+.081],[u+.118,y+.081],[u+.118+v,y+h+.076],[u+v,y+h+.076]],.229,c,.166)
      for(const r of [.18,.77,.85])b.line(u+.012+r*v,y+.082+r*h,u+.102+r*v,y+.082+r*h,.235,.011,cream)
    }
  }
  b.sheet([[-.202,2.275],[.202,2.275],[.258,2.57],[-.258,2.57]],.172,red,.11)
  b.box(-.28,2.532,.193,.56,.063,'#db844a')
  for(let i=-2;i<=2;i++){
    const x=.21*i,y=2.991-.1*Math.abs(i)
    b.sheet([[0,2.575],[x*.5-.111,y-.119],[x,y],[x*.5+.112,y-.139]],.143+.003*i,i%2?'#519368':'#317757')
    b.line(0,2.574,x*.87,y-.043,.154,.012,'#99b56a')
  }
}
function windowPane(b,x,night){
  b.plane(x,1.035,-1.835)
  b.box(-1.084,-.054,.04,2.168,1.967,bark,.091)
  b.box(-1.008,.018,.053,2.016,1.824,night?'#263969':'#91d1e9')
  if(night){
    b.dot(.437,1.287,.057,.303,'#ffe5a7',.303,36)
    for(let i=0;i<19;i++){
      const a=.923*cos(i*2.657),h=1+.767*sin(i*2.205)
      if(Math.hypot(a-.437,h-1.287)>.4)b.sheet(sunburst(a,h,.041+.014*cos(i)),.061,white)
    }
  }else{
    for(let j=0;j<3;j++)b.dot(.33+j*.22,1.271,.064+j*.002,.251,white,j===1?.269:.173)
    for(let j=0;j<9;j++)b.dot(-.829+j*.219,.218,.071+j*.002,.189,j%2?'#6d9f5d':'#92b661',.18+.134*cos(j))
  }
  b.box(-1.144,-.073,.243,2.288,.121,'#e0a461',.22)
  b.box(-.037,.043,.117,.074,1.841,'#b27d51',.036)
  b.box(-1.049,.873,.116,2.098,.074,'#ac7d58',.033)
  b.box(-1.423,1.944,.216,2.846,.064,bark,.061)
  for(const d of [-1,1]){
    b.dot(1.462*d,1.978,.221,.079,brass)
    for(let j=0;j<5;j++){
      const u=(j-2)*.146*d,v=(j-2)*.054*d,h=.041*cos(j*2.4)
      const a=1.025*d+u,k=1.02*d+v
      b.sheet([[a-.115,h],[a+.137,h],[k+.106,.653],[a+.148,1.973],[a-.103,1.973],[k-.07,.663]],.253+.012*j,
        j%2?'#d76872':'#ec8a87',.018)
      b.line(a,h+.065,a+.094,h+.073,.318,.014,cream)
    }
    b.box(d*1.021-.196,.593,.341,.392,.106,'#dd9f45',.012)
    b.dot(d*1.021,.644,.364,.084,brass)
  }
}
export function nursery(parent,mat,night,folds=false){
  const root=group(parent,night?home:room,0,0)
  root.scale.setScalar(1/human)
  let b=batch(root,mat,night?'Moonlight in the nursery':'The little bedroom')
  const side=night?-1:1,r=seed(1122)
  const x=4.364*side
  b.plane(0,0,0,0,-pi/2)
  for(let i=-9;i<=5;i++){
    const y=i*.386
    b.box(-4.365,y,-.014,8.73,.388,'#855432',.13)
    for(let j=-2;j<=2;j++){
      const x0=Math.max(-4.365,j*2.718-.716-(i%2)*1.061)
      const x1=Math.min(4.365,(j+1)*2.718-.72-(i%2)*1.061)
      if(x1<x0)continue
      b.box(x0,y,-.005,x1-x0,.378,tint('#d8a05b',.9+.19*r()))
      for(let k=0;k<4;k++){
        const a=x0+r()*(x1-x0-.28),h=y+.057+r()*.29
        b.line(a,h,Math.min(x1,a+.184+r()*.411),h+.008,.001,.006,'#bc874f')
      }
    }
  }
  const centre=night?-.056:-.452
  for(const [i,col] of [ivory,'#71b3a2','#559d90','#7abab1'].entries()){
    b.sheet(oval(centre,-.414,2.244-.074*i,1.342-.048*i,62),.005+i*.004,col)
  }
  for(let i=0;i<46;i++){
    const a=2*pi*i/46
    b.line(centre+2.139*cos(a),-.414+1.268*sin(a),centre+2.139*cos(a+.077),-.414+1.268*sin(a+.077),.022,.021,brass)
  }
  for(let i=-2;i<=2;i++)b.sheet(sunburst(centre+i*.712,-.488,i?.14:.194),.024,cream)
  // In the theatre cut the back has its own crease. The rug and the
  // actor's foot pins stay flat while the painted wall folds away.
  const crease=folds?group(root,0,0,-1.99):null
  const panel=crease?group(crease,0,0,1.99):root
  if(crease){
    b.bind()
    b=batch(panel,mat,night?'Bedtime wall':'Playroom wall')
  }
  b.plane(0,0,-1.99)
  b.box(-4.366,0,0,8.732,4.94,night?'#705456':'#f1dbad',.189)
  for(let j=-31;j<=31;j++){
    b.box(j*.14,0,.006,.017,4.94,night?'#7b605b':'#edd2a1')
    if(j%2)for(let k=0;k<9;k++)b.dot(j*.14,.33+.388*k+(j%4===1?.19:0),.012,.017,night?'#a37a61':'#dcb583')
  }
  b.box(-4.359,.021,.079,8.718,.202,pine,.064)
  b.box(-4.359,.206,.088,8.718,.037,'#e7b673',.063)
  shelf(b,-3.037,-1.61,night)
  windowPane(b,1.571,night)
  b.plane(-.814,2.119,-1.934,.021)
  b.box(-.682,-.502,.063,1.364,1.004,pine,.07)
  b.box(-.617,-.446,.071,1.234,.892,white)
  b.box(-.556,-.381,.082,1.112,.762,'#9bd3de')
  b.dot(.301,.191,.092,.119,brass)
  b.box(-.556,-.382,.097,1.112,.261,'#519bac')
  b.sheet([[-.402,-.122],[.283,-.122],[.102,-.244],[-.316,-.244]],.104,red)
  b.sheet([[-.118,-.086],[-.118,.296],[.153,-.086]],.109,ivory)
  b.sheet([[-.151,-.086],[-.398,-.086],[-.151,.188]],.109,brass)
  b.plane(x,0,0,-pi/2*side)
  b.box(side>0?-1.996:.993,0,0,1.003,3.5,'#edc589',.128)
  b.box(-1.118,2.479,0,2.246,1.021,'#e9b97a',.125)
  b.box(-1.035*side-.072,0,.104,.144,2.542,bark,.221)
  b.box(-1.155,2.424,.108,2.31,.149,bark,.213)
  const hinge=group(panel,x,0,-.963)
  const door=batch(hinge,mat,'Painted door on its brass pin')
  door.plane(0,0,0,-pi/2)
  door.box(0,.026,0,1.941,2.368,jade,.096)
  for(const y of [.194,1.271]){
    door.box(.16,y,.018,1.618,.906,'#28766e')
    door.box(.225,y+.065,.027,1.488,.776,'#55a897')
  }
  door.dot(1.716,1.107,.074,.081,brass)
  door.plane(0,0,1.941,pi/2)
  for(const y of [.194,1.271]){
    door.box(.16,y,.111,1.618,.906,'#26756c')
    door.box(.225,y+.065,.122,1.488,.776,'#4c9c88')
  }
  door.dot(.226,1.107,.148,.081,brass)
  door.bind()
  if(night){
    b.plane(1.416,0,0)
    b.box(-1.157,.088,0,2.314,1.367,'#623c32',.325)
    for(const d of [-1,1])b.box(1.111*d-.039,.045,.497,.082,1.436,pine,.633)
    for(const y of [.078,.672,1.445])b.box(-1.182,y,.519,2.364,.079,'#ca8c4e',.622)
    b.box(-1.052,.187,.415,2.104,.408,'#8f5735')
    for(const d of [-1,1])b.dot(.56*d,.373,.429,.06,brass)
    b.box(.452,1.526,.216,.068,.381,brass)
    b.sheet([[.139,1.788],[.831,1.788],[.676,2.192],[.297,2.192]],.228,'#ffda88',.24)
    b.dot(.482,1.781,.203,.11,'#fff0b2')
  }
  b.bind()
  return (t,c,spread)=>{
    if(crease){
      root.visible=spread.place===(night?'night':'room')
      crease.rotation.x=-1.34*spread.flat
      hinge.rotation.y=0
      return
    }
    const k=night?1-ease(t,c.at(11,1,1.666),c.at(11,1,3.611)):ease(t,c.at(1,5,4.098),c.at(2,1,-1.426))
    hinge.rotation.y=-1.612*side*k
  }
}
