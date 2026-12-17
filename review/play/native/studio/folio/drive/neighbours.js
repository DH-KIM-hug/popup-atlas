import {pi,cos,sin,group} from '../paper.js?v=tales29'
import {batch,roof,ivory,cream,bark,red,brass,umber,slate,arch,tint,sunburst} from '../cardstock.js?v=tales29'
import {level,park,clinic,castle} from './map.js?v=drive2'
const blue='#3276aa',clay='#ca6544',teal='#3e9186',rose='#e58d8a',pink='#ce5b76'
const palette=[brass,teal,red,blue,pink,'#9bb442','#936899']
function clock(b,x,y,z){
  b.dot(x,y,z,.331,bark)
  b.dot(x,y,z+.01,.289,cream)
  b.line(x,y,x-.183,y+.124,z+.02,.046,slate)
  b.line(x,y,x+.009,y+.25,z+.023,.037,slate)
  b.dot(x,y,z+.03,.041,brass)
}
function pane(b,x,y,w,z,c){
  b.box(x-w*.67,y-.061,z,w*1.34,w*1.46,cream,.09)
  b.box(x-w*.5,y,z+.012,w,w*1.214,c)
  b.line(x,y,x,y+w*1.203,z+.028,.041,ivory)
  b.line(x-w*.5,y+w*.611,x+w*.5,y+w*.611,z+.028,.047,ivory)
  b.box(x-w*.713,y-.104,z+.062,w*1.426,.092,ivory,.115)
}
export function house(b,x,z,k,wall,c){
  b.plane(x,level(x)-.038,z,.081*sin(x*13.43),0,k)
  b.box(-1.325,.012,0,2.65,1.759,wall,1.487)
  b.sheet(roof(0,1.723,1.36,1.061),0,wall,1.487)
  for(let i=0;i<8;i++)b.line(-1.315,.173+i*.199,1.315,.173+i*.199,.008,.009,tint(wall,.746))
  b.box(.654,1.836,-.432,.389,1.004,clay,.337)
  b.box(.603,2.751,-.41,.499,.109,cream,.379)
  for(const d of [-1,1]){
    const y=1.672
    b.line(0,2.824,d*1.539,y,.104,.211,c)
    b.sheet([[0,2.853],[1.546*d,1.706],[1.492*d,1.548],[0,2.66]],.121,c,1.741)
    for(let i=0;i<8;i++)b.dot(d*(i+.46)*.196,2.729-i*.143,.143,.053,tint(c,1.257))
    pane(b,.883*d,.716,.472,.041,blue)
  }
  clock(b,0,2.065,.057)
  b.sheet(arch(0,0,.324,1.162),.062,cream)
  b.sheet(arch(0,0,.272,1.107),.086,c)
  b.dot(.166,.42,.112,.043,brass)
}
function hospital(b){
  b.plane(clinic+3.336,0,-1.392)
  for(const d of [-1,1]){
    b.box(1.522*d-.591,0,-.219,1.182,2.214,'#f6dcb7',1.432)
    b.box(1.522*d-.646,2.071,-.113,1.292,.177,blue,1.779)
    for(const y of [.357,1.263])pane(b,1.526*d,y,.442,-.151,'#599bb4')
  }
  b.box(-1.029,0,.015,2.058,2.715,ivory,1.842)
  b.sheet(roof(0,2.66,1.094,.791),.049,ivory,1.833)
  for(const d of [-1,1]){
    b.line(0,3.452,d*1.192,2.611,.086,.133,blue)
    b.box(d*.828-.052,0,.087,.104,2.51,'#a2cdd3')
    for(let i=0;i<14;i++)b.line(.718*d,.114+i*.156,.718*d,.202+i*.156,.096,.022,rose)
  }
  b.dot(0,2.361,.078,.657,'#e9bc8a',.657,32)
  b.dot(0,2.361,.089,.589,cream,.589,32)
  b.box(-.164,1.889,.117,.328,.944,red)
  b.box(-.472,2.197,.119,.944,.328,red)
  b.sheet(arch(0,0,.617,1.518),.112,'#8bb8c5')
}
function blocks(b){
  for(let i=0;i<24;i++){
    const x=8.09+1.074*i,z=i<9?-2.497:-4.533+.656*sin(i)
    const h=i===15?5:2+Math.floor((1+sin(i*8.163))*1.44)
    b.plane(x,0,z,.069*cos(i))
    for(let j=0;j<h;j++){
      const c=palette[(j+5*i)%7]
      b.box(-.532,.696*j,0,1.064,.681,c,.983)
      b.line(-.49,j*.696+.642,.491,j*.696+.642,.019,.024,tint(c,1.441))
      for(const d of [-1,1])b.dot(.271*d,j*.696+.35,.042,.103,tint(c,1.154))
    }
    if(i%3===0)b.sheet(roof(0,h*.696,.621,.77),.07,i%2?blue:clay,1.131)
    else for(const d of [-1,1])b.box(d*.274-.13,h*.696,-.115,.26,.138,brass,.311)
  }
  // A police garage and a narrow passage out into the main road.
  b.plane(castle-6.615,0,-2.865,-.13)
  b.box(-1.704,0,0,3.408,2.664,'#8ebdd3',1.318)
  b.box(-1.771,2.587,.052,3.542,.189,blue,1.52)
  b.sheet(arch(0,0,1.317,2.513),.059,'#213f5c')
  b.sheet(sunburst(0,2.485,.503,6),.101,brass,.073)
  for(const d of [-1,1])b.box(1.521*d-.081,.014,.136,.162,2.228,ivory,.177)
}
function rail(b){
  b.plane(0,0,0,0,-pi/2)
  for(let i=0;i<76;i++)b.box(59+i*.52,2.46,.041,.233,1.413,bark,.059)
  for(const d of [-1,1]){
    b.box(59,3.122+.409*d,.138,39.52,.136,'#544340',.083)
    b.box(59,3.147+.409*d,.142,39.52,.058,'#c99e71')
  }
  // The moving train crosses a blue truss bridge on its own back track.
  for(const z of [-3.892,-2.518]){
    b.plane(81.145,0,z)
    b.box(-3.773,0,0,7.546,.221,'#244d67',.221)
    for(let i=-5;i<=5;i++){
      const x=i*.653,h=1.942-.071*i*i
      b.line(x,.171,x,h,.021,.074,blue)
      if(i!==5){
        b.line(x,h,x+.653,1.942-.071*(i+1)**2,.063,.156,blue)
        b.line(x,.171,x+.653,1.942-.071*(i+1)**2,.024,.067,'#519ab1')
      }
      b.dot(x,h,.078,.043,cream)
    }
  }
}
function playground(b){
  const x=park
  b.plane(x-4.219,0,-3.357,.087)
  for(const d of [-1,1]){
    b.line(2.748*d,0,2.245*d,5.276,.007,.239,bark)
    b.line(2.748*d,0,2.245*d,5.276,.021,.081,'#b78153')
    b.dot(2.24*d,5.14,.137,.136,brass)
  }
  b.box(-2.68,4.886,.033,5.36,.312,bark,.267)
  for(const d of [-1,1]){
    for(const j of [-1,1])b.line(d+.513*j,4.872,d+.513*j,1.089,.138,.05,'#82634a')
    b.box(d-.692,.945,.291,1.384,.17,d<0?blue:red,.588)
  }
  b.plane(x+8.376,0,-3.019,-.134)
  for(const d of [-1,1])b.box(1.027*d-.114,0,0,.228,5.153,'#b07a41',.274)
  for(let i=0;i<9;i++)b.box(-1.038,.376+.446*i,.127,2.076,.176,brass,.19)
  b.sheet(roof(0,5.112,1.476,1.273),.162,teal,1.022)
  b.sheet([[-1.106,4.047],[-4.033,.487],[-4.731,.332],[-4.78,.01],[-3.917,.036],[-1.054,3.621]],.276,'#e36539',.899)
  b.line(-1.081,4.035,-4.033,.449,.304,.114,'#ffac48')
  b.plane(x+.151,0,-4.067)
  for(let i=0;i<4;i++)b.box(-1.774,.759+.301*i,.012,3.548,.241,'#ab6b3d',.153)
  for(const d of [-1,1])b.box(1.426*d,0,0,.149,1.68,bark,.164)
}
export function neighbours(root,mat){
  const b=batch(root,mat,'A block fortress, ambulance bay and railway')
  blocks(b)
  house(b,37.219,-3.904,1.172,'#ffdaab','#905877')
  house(b,49.358,-3.468,1.048,rose,teal)
  hospital(b)
  rail(b)
  house(b,70.19,-4.748,1.241,'#f7d163','#356b79')
  for(let i=0;i<8;i++)house(b,88+i*8.017,-7.95-1.133*cos(i),.831+.37*sin(i)**2,
    i%2?cream:'#f5b192',palette[i%7])
  playground(b)
  b.bind()
  const wheels=[]
  for(const x of [66.7,96.1,114.741,139.221]){
    const top=level(x)+3.036
    const base=batch(root,mat,'Flour mill')
    base.plane(x,top,-5.242)
    base.sheet([[-1.006,-3.349],[1.006,-3.349],[.571,0],[-.571,0]],0,cream,1.271)
    base.sheet(roof(0,-.043,.831,.938),.058,red,1.38)
    pane(base,0,-2,.461,.062,blue)
    base.bind()
    const hub=group(root,x,top,-4.998)
    const vane=batch(hub,mat,'Four folded vanes')
    for(let j=0;j<4;j++){
      const a=j*pi*.5,pt=(u,v)=>[u*cos(a)-v*sin(a),u*sin(a)+v*cos(a)]
      vane.line(0,0,...pt(1.788,0),0,.072,bark)
      vane.sheet([pt(.536,0),pt(1.718,0),pt(1.71,.448),pt(.678,.23)],.041,j%2?brass:ivory,.022)
      for(let i=0;i<4;i++)vane.line(...pt(.829+.247*i,0),...pt(.829+.247*i,.249+.042*i),.047,.018,clay)
    }
    vane.dot(0,0,.077,.203,red);vane.dot(0,0,.092,.097,brass)
    vane.bind()
    wheels.push(hub)
  }
  return t=>wheels.forEach((w,i)=>w.rotation.z=t*(.334+.054*i))
}
