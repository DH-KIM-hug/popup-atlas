// Small movable cuts. One press per design. Repeated copies can bend at
// separate pins and still share geometry and print stock.
import {pi,sin,cos,group,patch,trim,disk,oval,petal,soft,ink,ivory,gold,rose,shade} from '../paper.js?v=tales29'
const clay='#b95b32',mint='#5f9b83',milk='#fff4cb',lake='#306486'
const stitch=(c,x,a,b)=>{for(let i=0;i<4;i++)c(a,.008,[x+i*.038,b],[x+.02+i*.038,b])}

function wing(g,c){
  for(const d of [-1,1]){
    const h=group(g,0,0,0)
    h.scale.x=d
    patch(h,0,0,0,soft([[0,-.014],[.063,.098],[.219,.138],[.231,.052],[.119,-.022],[.172,-.078],[.09,-.143],[0,-.021]]),c,(o,a,r,l)=>{
      l(shade(c,.6),.009,[.008,0],[.142,.066],[.23,.082])
      o(milk,.147,.074,.034,.026)
      o(ink,.141,.068,.013,.016)
      o(milk,.107,-.072,.023,.018)
    })
  }
  disk(g,0,0,.018,.021,.087,ink)
  for(const d of [-1,1])trim(g,d*.017,.097,.015,.009,.075,ink,-d*.61)
}
function swallow(g,c){
  for(const d of [-1,1]){
    const m=group(g,0,0,0)
    m.scale.x=d
    patch(m,0,0,0,soft([[0,-.018],[.09,.111],[.293,.128],[.171,.069],[.087,-.013],[0,-.043]],1),c,(o,a,r,l)=>l(ivory,.01,[.036,0],[.128,.076],[.219,.108]))
  }
  patch(g,0,0,.026,[[.038,.052],[.039,-.058],[.067,-.161],[0,-.097],[-.067,-.161],[-.039,-.048],[-.039,.052]],c)
  disk(g,0,.052,.024,.052,.048,c)
  patch(g,0,.062,.044,[[.014,0],[.067,.032],[.041,-.011]],gold)
}
function fish(g,c){
  patch(g,-.184,0,.002,[[-.083,.084],[.087,.003],[-.077,-.077],[-.056,0]],shade(c,.78))
  patch(g,0,0,.018,soft([[-.202,.003],[-.032,.095],[.109,.077],[.212,.004],[.084,-.08],[-.08,-.066]]),c,(o,a,r,l)=>{
    o(milk,.103,.022,.023);o(ink,.104,.021,.012)
    l(milk,.013,[.034,.065],[.007,.021],[.021,-.047])
    for(let i=0;i<3;i++)o(milk,-.033-.036*i,.012,.008,.012)
  })
  patch(g,-.01,0,.037,[[.002,0],[-.084,-.041],[-.053,.009]],shade(c,.55))
}
function plume(g,c){
  patch(g,0,0,0,soft([[-.114,-.097],[-.094,.004],[-.018,.085],[.049,.109],[.032,.071],[.119,.133],[.177,.132],[.137,.031],[.029,-.056],[.019,-.02],[-.003,-.062]],1),c,(o,a,r,l)=>{
    l(shade(c,.58),.01,[-.117,-.098],[-.016,.008],[.083,.071],[.159,.12])
    for(let i=0;i<4;i++)l(shade(c,.71),.006,[-.067+i*.034,-.047+i*.026],[-.057+i*.034,.02+i*.022])
  })
}
function seed(g,c){
  patch(g,0,0,0,soft([[-.092,0],[-.013,.063],[.079,.037],[.113,-.024],[.036,-.044],[-.04,-.039]]),c,(o,a,r,l)=>{
    l(shade(c,.51),.009,[-.07,0],[0,.014],[.092,-.017])
    o(milk,-.019,.028,.023,.006)
  })
}
function maple(g,c){
  const pts=[[0,-.121],[.021,-.072],[.136,-.053],[.1,-.031],[.159,.021],[.1,.018],[.1,.067],[.045,.035],[.056,.126],[.03,.105],[0,.18]]
  patch(g,0,0,0,[...pts,...pts.slice(1,-1).reverse().map(([x,y])=>[-x,y])],c,(o,a,r,l)=>{
    l(shade(c,.56),.011,[0,-.119],[0,.133])
    for(const d of [-1,1])l(shade(c,.56),.007,[0,-.044],[.091*d,.011])
  })
}
function frost(g,c){
  const points=[]
  for(let i=0;i<6;i++)for(const [offset,length] of [[-.53,.031],[-.2,.067],[-.37,.093],[-.063,.08],[0,.146],[.063,.08],[.37,.093],[.2,.067]]){
    const a=i*pi/3+offset
    points.push([cos(a)*length,sin(a)*length])
  }
  patch(g,0,0,0,points,c,o=>o('#8ebfce',0,0,.019))
}
function bloom(g,c){
  patch(g,0,0,0,petal(5,0,0,.128,.115,.235),c,(o,a,r,l)=>{
    for(let i=0;i<5;i++)o(milk,.031*cos(i*2*pi/5),.031*sin(i*2*pi/5),.012)
    o(gold,0,0,.024)
  })
}
function heart(g,c){
  patch(g,0,0,0,soft([[0,-.109],[.128,.036],[.082,.11],[0,.044],[-.076,.119],[-.113,.038]]),c,(o,a,r,l)=>l(milk,.011,[-.075,.021],[-.064,.054],[-.04,.061]))
}
function sparkle(g,c){
  patch(g,0,0,0,[[0,.169],[.029,.042],[.113,.008],[.024,-.029],[0,-.151],[-.021,-.036],[-.105,.003],[-.027,.032]],c,o=>o('#fffcdf',0,0,.027,.04))
}
function note(g,c){
  patch(g,0,0,0,soft([[-.066,-.132],[-.128,-.114],[-.115,-.042],[-.034,-.022],[0,-.042],[0,.162],[.111,.096],[.097,.003],[.063,.064],[.033,.08],[.033,-.098]],1),c,(o,a,r,l)=>{
    o(shade(c,.45),-.047,-.077,.044,.02,.23)
    l(milk,.009,[.011,.022],[.011,.124])
  })
}
function bell(g,c){
  patch(g,0,0,0,soft([[-.122,-.054],[-.082,.014],[-.079,.123],[.002,.154],[.082,.107],[.089,.022],[.128,-.063]],1),c,(o,a,r,l)=>{
    l(clay,.012,[-.117,-.039],[.11,-.039]);o(milk,-.037,.046,.009,.039)
  })
  disk(g,0,-.08,-.008,.029,.035,clay)
}
function shell(g,c){
  patch(g,0,0,0,soft([[-.039,-.116],[-.201,.048],[-.153,.109],[-.125,.082],[-.074,.158],[0,.107],[.061,.149],[.092,.074],[.17,.114],[.203,.018],[.041,-.114]],1),c,(o,a,r,l)=>{
    for(let j=-2;j<=2;j++)l(milk,.013,[.012*j,-.087],[.066*j,.109-.013*Math.abs(j)])
  })
  disk(g,0,-.084,.022,.041,.035,ivory)
}
function drop(g,c){
  patch(g,0,0,0,soft([[0,.149],[.094,-.025],[.044,-.099],[-.06,-.092],[-.087,-.012]]),c,o=>o(ivory,-.026,-.022,.012,.027))
}
function penny(g,c){
  disk(g,0,0,0,.114,.115,c,(o,a,r,l)=>{
    o('#ad692a',0,0,.091);o(c,0,0,.079);r('#975623',-.031,-.031,.062,.062);o(ivory,-.038,.048,.029,.01,-.55)
  })
}
function scrap(g,c){
  patch(g,0,0,0,[[-.112,.014],[-.065,.084],[.103,.052],[.069,-.071],[-.108,-.056],[-.071,-.007]],c,(o,a,r,l)=>stitch(l,-.082,milk,.027))
}
function pip(g,c){
  disk(g,0,0,0,.066,.059,c,(o,a,r,l)=>{o(milk,-.018,.019,.019,.011);o(shade(c),.021,-.024,.022,.01)})
}
const dies={wing,swallow,fish,plume,seed,maple,frost,bloom,heart,sparkle,note,bell,shell,drop,penny,scrap,pip}
export function cuts(s,key,kind,count,palette){
  const groupKey='cut '+key
  return s.use(groupKey,root=>{
    const models=[]
    return Array.from({length:count},(_,i)=>{
      const index=i%palette.length
      if(models[index]){
        const copy=models[index].clone()
        root.add(copy)
        return copy
      }
      const p=group(root)
      dies[kind](p,palette[index]||mint)
      models[index]=p
      return p
    })
  })
}
