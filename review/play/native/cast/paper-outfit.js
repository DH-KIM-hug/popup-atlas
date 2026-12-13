// Tailor every sleeve and stocking to its two pins. A joint is covered
// from either side of the bend, even when the camera sees the cut edge.
import {paperKit} from './paper.js'

export function outfit(H,rig,{sleeve,cuff,skin,hose,leather,sole,trim,boots=false}){
  const kit=paperKit(H,{T:.016,ppu:184,depth:.18})
  function wrap(parent,name,tint,rings){
    return kit.tube(name,rings,{parent,tint,capTop:true,capBottom:true})
  }
  const round=(y,r)=>[y,r,r,r*.58]
  for(const {arm,leg,hand,foot} of rig.limbs){
    const a=arm.upper,b=arm.lower,c=leg.upper,d=leg.lower
    wrap(arm.base,'sleeve',sleeve,[round(-a-.053,.04),round(-a,.074),round(-.105,.096),round(-.027,.104),round(.055,.074),round(.078,.036)])
    wrap(arm.joint,'elbow',sleeve,[round(-b+.039,.064),round(-.019,.079),round(.042,.061),round(.063,.034)])
    wrap(arm.joint,'cuff',cuff,[round(-b+.026,.073),round(-b+.081,.076)])
    wrap(hand,'palm',skin,[[-.074,.047,.031,.02],[-.018,.077,.058,.036],[.056,.061,.047,.028]])
    wrap(leg.base,'thigh',hose,[round(-c-.043,.048),round(-c,.068),round(.03,.085)])
    wrap(leg.joint,'stocking',hose,[round(-d-.044,.05),round(-.094,.062),round(.013,.067),round(.046,.046)])
    const h=rig.measure.ankle
    wrap(foot,'outsole',sole,[[0,.088,.146,.046,0,.047],[.031,.094,.15,.051,0,.047]])
    wrap(foot,'shoe',leather,[[.029,.091,.147,.05,0,.047],[.073,.093,.145,.055,0,.047],
      [.104,.086,.119,.051,0,.033],[h+.012,.079,.085,.044,0,-.002],[h+(boots?.133:.027),.077,.079,.042]])
    wrap(foot,'instep',trim,[[.101,.088,.038,.023,0,.098],[h+.009,.079,.029,.014,0,.068]])
  }
  return wrap
}
// A skirt hangs around the legs. The waistband follows the hip height,
// but the hem does not rotate with a reach or a turn of the shoulders.
export function bellSkirt(H,rig,{hem,dress,apron,trim}){
  const K=paperKit(H,{T:.022,ppu:252})
  const rings=[[hem,.417,.348,.163],[.622,.344,.277,.125],[.884,.245,.162,.075]]
  const cloth=K.tube('pleated skirt',rings,{parent:rig.root,tint:dress,inside:dress,
    paint(P,S){
      S.fill(P,f=>f.side==='f'&&apron?apron:dress)
      S.print(P,(c,f)=>{
        const {x0,x1,y1}=f.box
        const w=x1-x0
        const line=(ax,ay,bx,by,col,width)=>{
          c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()
        }
        const flat=f.side==='f'&&apron
        if(!flat){
          for(let j=1;j<=3;j++){
            const a=(j-2)*.63
            line(f.h0*a,0,f.h1*a,y1,'#50221455',.013)
            line(f.h0*a+.012,0,f.h1*a+.009,y1,'#ffbf7f44',.008)
          }
        }
        if(!f.i){
          const n=Math.round(w/.07)
          c.fillStyle=trim
          for(let j=0;j<n;j++){
            c.beginPath();c.arc(x0+(j+.5)*w/n,.002,.039,0,Math.PI*2);c.fill()
          }
          line(x0,.053,x1,.053,flat?dress:trim,.009)
        }else line(x0,y1-.023,x1,y1-.023,'#773822',.051)
      })
    }})
  return {cloth,rings,fit(){cloth.position.y=rig.body.parent.position.y-rig.measure.hip}}
}
