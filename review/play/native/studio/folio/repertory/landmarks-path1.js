// Registered to the action on the apron. The jambs of the cabin must
// really leave an opening for the swinging pine door and the child.
import {arch,roof,oval,cream,red,bark,brass,umber} from '../cardstock.js?v=tales29'
import {pi,cos,sin} from '../paper.js?v=tales29'

function cabin(b,x,windowpane,flower){
  b.plane(x,.043,-1.237)
  b.box(-2.79,0,-2.27,5.58,2.97,'#5b3429',.158)
  for(const d of [-1,1]){
    const start=d<0?-2.79:.658
    for(let j=0;j<12;j++){
      const low=.242*j,w=2.135+(j%2)*.066
      b.box(start-(d<0?j%2*.066:0),low,.036,w,.235,j%2?'#b16b40':'#c88149',.273)
      b.sheet(oval(d*2.736,low+.121,.137,.113),.089,'#da9659',.302)
      b.dot(d*2.736,low+.121,.096,.062,'#a56145')
    }
    b.box(d*2.564-.126,0,0,.252,2.816,bark,2.357)
    b.box(d*.662-.05,.012,.088,.1,1.77,umber,.243)
    windowpane(b,d*1.714,1.201,.11,.884,.931,true)
    b.box(d*1.714-.536,.879,.275,1.072,.192,'#854730',.271)
    for(let j=-2;j<=2;j++)flower(b,d*1.714+j*.192,1.121+.036*sin(j*7),.304,.093,j%2?red:cream)
  }
  b.box(-.681,2.45,0,1.362,.469,bark,.27)
  const arc=arch(0,.096,.651,2.36).slice(2)
  for(let i=1;i<arc.length;i++){
    const a=arc[i-1],c=arc[i]
    b.sheet([a,[a[0],2.52],[c[0],2.52],c],.043,'#aa6639',.156)
    b.line(...a,...c,.096,.112,umber)
  }
  b.box(-2.761,2.748,.096,5.522,.143,umber,.385)
  b.box(1.707,3.162,-.881,.418,1.285,umber,.396)
  b.box(1.632,4.392,-.833,.571,.141,'#a8593b',.449)
  b.sheet(roof(0,2.868,2.933,1.804),.067,'#d89859',2.501)
  for(let i=0;i<6;i++){
    const w=2.547-i*.392
    b.box(-w,2.897+.231*i,.109,2*w,.208,i%2?'#ba784b':'#c08650')
  }
  b.sheet(oval(0,3.492,.38),.174,umber,.128)
  b.dot(0,3.492,.19,.298,'#ffcd64')
  for(const d of [-1,1]){
    b.line(d*.303,3.493,-d*.303,3.493,.204,.061,bark)
    b.line(0,3.188,0,3.796,.204,.061,bark)
    b.line(0,4.708,d*3.257,2.677,.17,.296,umber)
    b.line(0,4.857,d*3.215,2.864,.215,.146,'#497663')
    b.line(0,4.744,d*3.237,2.732,.222,.065,'#77967b')
  }
}
function tiledRoof(b,w){
  const top='#394758'
  b.box(-w+.38,2.18,.084,w*2-.76,.297,'#994733',.73)
  b.box(-w+.25,2.321,.128,w*2-.5,.115,'#417766',.981)
  b.sheet([[-w,2.797],[-w+.74,2.803],[-w+.935,3.347],[w-.935,3.347],[w-.74,2.803],[w,2.797],[w-.4,2.496],[-w+.4,2.496]],.172,top,1.283)
  for(let j=-10;j<=10;j++){
    const u=j*.091
    b.line(u*w,2.538+.25*u*u,u*(w-.893),3.34,.201,.059,'#647583')
    b.dot(u*w,2.515+.25*u*u,.219,.076,'#91a1a7')
    b.dot(u*w,2.515+.25*u*u,.223,.032,top)
  }
  b.box(.823-w,3.34,.132,2*w-1.646,.121,top,.685)
}
function temple(b,x){
  b.plane(x-.471,.04,-2.084)
  b.box(-2.204,0,.167,4.408,.263,'#9e9482',1.761)
  for(const d of [-1,1]){
    for(const z of [-1.026,0]){
      b.box(1.567*d-.119,.225,z,.238,2.156,'#934c38',.253)
      b.box(1.567*d-.208,.223,z+.063,.416,.236,'#cebea2',.46)
      b.box(1.567*d-.26,2.031,z+.081,.52,.196,'#3e866c',.476)
    }
    b.line(d*1.58,1.64,d*.893,2.238,.038,.152,'#984732')
  }
  tiledRoof(b,2.37)
  b.box(-.061,1.723,-.536,.122,.498,umber,.096)
  b.sheet(arch(0,.649,.503,1.326),-.126,'#497669',.739)
  for(const y of [.631,.779,1.497])b.box(-.536,y,-.092,1.072,.063,'#b4ae71',.816)
  b.dot(0,1.164,-.081,.164,'#83a186')
  b.dot(0,1.164,-.073,.085,brass)
}
function gate(b,x){
  b.plane(x+2.243,.038,-2.096)
  for(const d of [-1,1]){
    const start=d<0?-5.524:1.369
    b.box(start,0,-.51,4.163,1.569,'#d6b48a',.186)
    b.box(start,1.556,-.421,4.163,.167,'#435566',.393)
    for(let i=0;i<18;i++)b.dot(start+.12+.23*i,1.678,-.392,.107,'#657884')
    b.box(d*1.412-.135,0,0,.27,2.262,'#99513a',.427)
    b.box(d*1.412-.246,0,.127,.492,.327,'#b5a290',.602)
    for(let i=0;i<5;i++)b.box(d*(.144+i*.25)-.117,0,-.215,.238,2.214,i%2?'#8d492f':'#a16141',.137)
    for(const y of [.377,1.821])b.box(d*.639-.586,y,-.126,1.172,.111,umber,.094)
    b.dot(d*.218,1.037,-.094,.127,umber)
    b.dot(d*.218,1.037,-.087,.069,brass)
  }
  tiledRoof(b,2.255)
}
// The chain of pads belongs to the water, not the group of frogs.
export function pad(i){
  return {x:(i-2)*1.56,z:-.869+.154*cos(i*3.27),y:.153}
}
function pond(b,x,flower){
  b.plane(x,.043,-.655,0,-pi/2)
  b.sheet(oval(0,0,4.444,3.455,56),.003,'#a6925d',.061)
  b.sheet(oval(0,0,4.232,3.291,56),.027,'#6ab8bd',.042)
  b.sheet(oval(-.147,.293,3.885,2.873,53),.035,'#438ea8')
  for(let i=0;i<50;i++){
    const a=i*2.399,n=.66+i*.061
    b.dot(n*cos(a),.782*n*sin(a),.042,.103+.059*(i%4),i%3?'#80c8ce':'#bdddc3',.021,7)
  }
  for(let i=0;i<5;i++){
    const p=pad(i)
    b.plane(x+p.x,p.y-.035,p.z,0,-pi/2)
    const edge=Array.from({length:20},(_,j)=>[.762*sin(j*.296-.16),-.629*cos(j*.296-.16)])
    b.sheet([[0,0],...edge],0,i%2?'#85ae4a':'#a1bd4c',.057)
    for(let j=2;j<=18;j+=3)b.line(0,0,...edge[j],.004,.018,'#c6d86c')
  }
  for(let i=0;i<28;i++){
    const a=i*.192+.548,u=x+4.244*cos(a),z=-.697-3.161*sin(a)
    if(u>x+2.664&&z>-1.93)continue
    const h=.525+.46*sin(a*13)**2
    b.plane(u,.058,z)
    for(let j=-1;j<=1;j++){
      const d=.231*j
      b.sheet([[0,0],[d-.112,h*.537],[d*1.735,h],[d+.104,h*.453],[.09,0]],d*.33,j?'#84953d':'#4b833e',.026)
    }
    if(i%2){
      b.line(0,0,.121,h+.314,.096,.036,'#59753c')
      b.box(.066,h+.183,.113,.114,.288,'#935232',.045)
    }else flower(b,.109,.427,.116,.127,i%4?'#ffc75a':'#fff1df')
  }
}
export function landmark(id,i,b,x,windowpane,flower){
  if(id==='frog'&&i===1)pond(b,x,flower)
  else if(id==='goldilocks'&&i===2)cabin(b,x,windowpane,flower)
  else if(id==='magpie'&&i===3)temple(b,x)
  else if(id==='magic_jar'&&i===3)gate(b,x)
  else return false
  return true
}
