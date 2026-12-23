import {rect,seed} from '../../paper.js?v=tales29'

// The operator works behind a low wooden rail. Short red wings bound the
// playing space. Their cut contours and the table hide the moving rod ends.
export function theatre({scene,at,card,circle,curve,wood},cx=-.96){
  const wings=[]
  const rail=at(scene,cx,.615,2.451)
  card(rail,rect(14,.89,0,-.824),'#85382b',0,0,0,(o,l,r)=>{
    r('#ba4e2d',-7,-.16,14,.162)
    r('#f0b64e',-7,-.19,14,.027)
    for(let i=-18;i<=18;i++)o('#e7a141',i*.384,-.314,.034,.035)
  },.119,120)
  card(rail,rect(14,.148,0,-.07),'#ba6630',0,.142,.027,wood(),.22,119,.021)
  card(rail,rect(14,.052),'#ebac4d',0,.136,.154,null,.04,112)
  for(const d of [-1,1]){
    const wing=at(scene,cx+4.76*d,0,1.996)
    wings.push(wing)
    const edge=curve([-.522,7.727],[-.422,6.191,.153,4.276,.517,2.764],
      [.328,1.846,.054,.54,-.08,-.57],[1.93,-.57],[1.93,7.727])
    for(const [i,color] of ['#a32f2b','#7f1c21','#be3830','#882329','#c33c2c'].entries()){
      card(wing,edge.map(([x,y])=>[d*x,y]),color,i*d*.196,0,.064*i,null,.056,96,.02)
    }
    card(wing,curve([.383,2.94],[.8,2.748,1.148,2.744,1.648,2.744],
      [1.648,2.528],[1.11,2.48,.659,2.546,.391,2.742]).map(([x,y])=>[x*d,y]),'#e6a845',0,0,.328)
    circle(wing,d*.485,2.842,.416,.128,.126,'#ffcb66',.067)
  }
  return wings
}
export function handle(p,width,height,x,y,z,{card}){
  const h=height,w=width
  const shaft=card(p,rect(w,h,0,-h),'#d18d4a',x,y,z,(o,l,r,line)=>{
    const rng=seed(95)
    r('#ffe4a794',.205*w,-h,.188*w,h)
    for(let i=0;i<8;i++){
      const a=(rng()-.5)*w,b=rng()*h
      line('#6f371c73',.008,[a,-b],[a+.018,-b+.423],[a+.011,-b+.817])
    }
  },w*.47,184,.011)
  return shaft
}

