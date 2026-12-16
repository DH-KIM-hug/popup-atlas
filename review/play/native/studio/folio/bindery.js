// Printed faces for the theatre. Coordinates are hundredths of a stage unit.
import {paperSheet,rng} from 'papercraft/lib/paperkit-2d.js'

const imprint='톡톡팝업동화'
const dark='#191632',silk='#ba1831',gold='#f5ca71',pale='#fff2bf',red='#782038'
const tau=Math.PI*2
export function sheet(w,h,draw,scale=1.8){
  const c=document.createElement('canvas')
  c.width=Math.round(w*scale);c.height=Math.round(h*scale)
  const g=c.getContext('2d')
  g.scale(c.width/w,c.height/h);draw(g,w,h)
  return c
}
const paper=paperSheet({size:512,color:'#eadcca',seed:401,fibres:1.8,mottle:.09,grain:.065,tooth:.044})
function grain(g,weight=.31){
  g.save()
  g.globalCompositeOperation='source-atop';g.globalAlpha=weight
  g.fillStyle=g.createPattern(paper,'repeat')
  g.fillRect(0,0,1400,1400);g.restore()
}
function shade(g,w,h,c=.42){
  const v=g.createRadialGradient(w*.42,h*.37,w*.22,w*.5,h*.52,w*.64)
  v.addColorStop(0,'#16091f00');v.addColorStop(1,'rgba(15,4,23,'+c+')')
  g.fillStyle=v;g.fillRect(0,0,w,h)
}
function band(g,x,y,x1,y1,...cols){
  const v=g.createLinearGradient(x,y,x1,y1)
  cols.forEach((c,i)=>v.addColorStop(i/(cols.length-1),c))
  return v
}
function shape(g,p,c,line,w=1){
  if(c){g.fillStyle=c;g.fill(p)}
  if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke(p)}
}
function box(g,x,y,w,h,r,c,line,weight){
  const p=new Path2D();p.roundRect(x,y,w,h,r);shape(g,p,c,line,weight)
}
function dot(g,x,y,r,c,stroke,t){
  const p=new Path2D();p.arc(x,y,r,0,tau);shape(g,p,c,stroke,t)
}
function path(g,d,c,stroke,t){shape(g,new Path2D(d),c,stroke,t)}
function star(g,x,y,r,c,k=5){
  const p=new Path2D()
  for(let i=0;i<2*k;i++){
    const a=i*Math.PI/k,f=i%2?.415*r:r
    p.lineTo(x+f*Math.sin(a),y-f*Math.cos(a))
  }
  p.closePath();shape(g,p,c)
}
function foil(g,h=620){
  return band(g,0,0,h*.862,h,'#ffc668','#fff0af','#d69d40','#fff8cc','#e9aa44','#ffe990','#fff8c8')
}
function lettering(g,text,x,y,size,colour,width=800,style='serif',tracking=style==='serif'?.057:.028){
  const family=style==='serif'?'"AppleMyungjo","NanumMyeongjo","Batang","Noto Serif KR",serif':'Story,"Apple SD Gothic Neo",sans-serif'
  g.save()
  g.textAlign='center';g.textBaseline='middle';g.font='800 '+size+'px '+family
  if('letterSpacing'in g)g.letterSpacing=tracking*size+'px'
  g.fillStyle=colour;g.fillText(text,x,y,width)
  g.restore()
}
function bulb(g,x,y,k=1){
  g.save();g.shadowColor='#ffb03e';g.shadowBlur=13*k
  dot(g,x,y,k*4.52,'#ecaa42')
  g.shadowBlur=6*k;dot(g,x,y,k*3.67,'#fff4ac')
  g.shadowBlur=0;dot(g,x-.54,y-.54,k*2.48,'#fffce0');g.restore()
}
function arcwork(g,x,y,s,t,r){
  g.save();g.translate(x,y);g.scale(s,t)
  for(const a of [.29,.71,1]){
    const p=new Path2D();p.arc(0,0,r*a,0,Math.PI/2)
    shape(g,p,null,gold,1.33)
  }
  for(let i=0;i<=8;i++){
    const a=i*Math.PI/16,p=new Path2D()
    p.moveTo(0,0);p.lineTo(r*Math.cos(a),r*Math.sin(a))
    shape(g,p,null,gold,1.36)
  }
  g.restore()
}
function valance(g,x,y,w,h,n){
  const u=w/n
  for(let i=0;i<n;i++){
    const a=x+u*i
    g.save();g.translate(a,y);g.scale(u/100,h/100)
    const b=band(g,0,0,92,38,'#81112c','#c61d2c','#de3341','#91182c')
    path(g,'M-1 0L-1 46Q50 149 101 46V0Z',b)
    path(g,'M0 41Q50 146 100 41',null,'#f9bd59',4)
    path(g,'M0 36Q46 107 100 36Q50 126 0 36','#8d0b284d')
    g.restore()
  }
}
function side(g,w,h){
  g.save();g.scale(w/142,h/402)
  const folds=['#6b0d22','#c51931','#e12b2f','#90102a','#640e25','#bb1728','#e42d39','#92102a','#c4132d','#ed4340','#770920']
  path(g,'M0 0H141Q140 132 77 254Q121 360 117 402H0Z',band(g,0,0,128,12,...folds),'#681124',3)
  path(g,'M136 0Q139 139 78 253Q113 334 114 402',null,gold,3)
  path(g,'M0 229Q23 262 80 244L82 259Q25 276 0 242Z',gold,'#995123',1.4)
  path(g,'M66 256L58 312H80L70 256',gold)
  dot(g,69,258,8,pale,'#bc8840',3);g.restore()
}
export function wood(g,w,h){
  const r=rng(11201)
  g.fillStyle='#73472f';g.fillRect(0,0,w,h)
  for(let i=0;i<5;i++){
    const h0=h/5
    g.save();g.translate(0,h0*i)
    g.fillStyle=['#805335','#69432e','#825234','#7b4a2e','#6e432d'][i]
    g.fillRect(0,0,w,h0+1);g.beginPath();g.rect(0,0,w,h0);g.clip()
    for(let j=0;j<940;j++){
      const y=r()*h0,phase=y*.037
      const p=new Path2D()
      for(let k=0;k<=100;k++){
        const x=k*w/100
        const d=Math.cos(tau*k/100)
        const a=y+7*Math.sin(phase+tau*.02*k)+25*Math.sin(phase*.7+tau*.01*k)+2*Math.sin(phase*2+3*d)+r()*.62
        p.lineTo(x,a)
      }
      shape(g,p,null,j%2?'#2e120b14':'#ffdda40d',.16+r()**4*1.59)
    }
    for(let j=0;j<2;j++){
      g.save();g.translate(w*(.12+.75*r()),h0*(.09+.82*r()));g.rotate(r()*.04-.02)
      for(let k=0;k<32;k++){
        g.beginPath();g.ellipse(0,0,7+4.51*k,1+.72*k,0,0,tau)
        g.strokeStyle=k%3?'#2d110821':'#ffcc841b';g.lineWidth=.3+r();g.stroke()
      }
      g.restore()
    }
    g.fillStyle='#210e0a94';g.fillRect(0,0,w,1.5)
    g.fillStyle='#fbcc856b';g.fillRect(0,h0-1,w,1.25)
    g.restore()
  }
  grain(g,.035)
}
export function cloth(g,w,h){
  g.fillStyle=band(g,0,0,w,h,'#2a2750','#171633','#2f2244','#141431');g.fillRect(0,0,w,h)
  grain(g,.048);shade(g,w,h)
  const metallic=foil(g)
  for(const m of [15,21,34])box(g,m,m,w-2*m,h-2*m,14,null,metallic,m===21?3:1.4)
  for(const d of [1,-1]){
    const x=d<0?w-35:35
    arcwork(g,x,35,d,1,103)
    arcwork(g,x,h-35,d,-1,49)
    const cx=d<0?w-74:74
    for(let i=0;i<5;i++)star(g,cx,187+i*62,[9,18,7,15,10][i],metallic,i%2?5:4)
  }
  box(g,301,13,258,35,16,'#fff0c6',gold,2)
  lettering(g,imprint,430,32,20,'#833222',230,'serif',.28)
  const outer='M122 453V229C122 120 201 61 430 61S738 120 738 229V453Z'
  path(g,outer,'#361020',metallic,9)
  for(let i=0;i<25;i++){
    const a=(i/24-.5)*Math.PI
    bulb(g,430+327*Math.sin(a),213-164*Math.cos(a),.9)
  }
  for(const x of [103,757])for(let y=240;y<451;y+=26)bulb(g,x,y,.88)
  for(const s of [1,-1]){
    star(g,430+270*s,493,9,metallic)
    box(g,430+s*209-46,492,92,1,0,metallic)
    star(g,430+s*146,493,5,metallic,4)
  }
}
export function frontMask(g,w,h){
  const p=new Path2D('M123 453V229C123 120 202 61 430 61S737 120 737 229V453Z')
  g.save();g.clip(p)
  g.save();g.translate(121,52);side(g,93,405);g.restore()
  g.save();g.translate(w-121,52);g.scale(-1,1);side(g,93,405);g.restore()
  valance(g,127,53,606,61,7)
  g.restore()
  const m=foil(g)
  shape(g,p,null,m,9)
  box(g,120,448,620,7,2,m)
}
export function jacket(g,w,h,title,index,count){
  lettering(g,title,430,548,64,foil(g),674)
  lettering(g,'제 '+String(index+1).padStart(2,'0')+' 권',430,495,23,pale,212)
}
export function ticket(g,w,h,n,index){
  box(g,0,0,w,h,6,'#fce3b0')
  grain(g,.24)
  for(const d of [5,9])box(g,d,d,w-2*d,h-2*d,4,null,'#af4c39',d===5?1.3:.7)
  for(let y=3;y<86;y+=6)box(g,43,y,1,3,0,'#824331')
  g.save();g.translate(24,45);g.rotate(-Math.PI/2)
  lettering(g,'NO. '+String(index+1).padStart(2,'0'),0,1,12,'#94273a',76)
  g.restore()
  lettering(g,'초 대 권',125,28,22,'#94273a',130)
  box(g,61,42,127,1,0,'#b65936')
  lettering(g,'모두 '+n+'장',125,60,15,dark,125,'ui')
  for(const x of [65,184])star(g,x,59,5,'#a03527')
  dot(g,47,11,7,'#911b23','#672722',1);dot(g,45,9,3,'#f66e4a')
}
export function picture(g,w,h,image){
  g.save()
  g.clip(new Path2D('M122 453V229C122 120 201 61 430 61S738 120 738 229V453Z'))
  g.drawImage(image,73,54,714,402)
  shade(g,w,h,.51)
  g.restore()
}
export function curtain(g,w,h){
  side(g,w,h)
  grain(g,.042)
}
export function arch(g,w,h){
  const m=foil(g,h)
  box(g,0,0,w,h,2,'#72152b',m,5)
  grain(g,.039)
  box(g,11,14,w-22,h-30,4,null,gold,2)
  box(g,32,26,w-64,h-54,4,dark,m,6)
  for(let i=0;i<25;i++){
    const x=39+i*32.5
    path(g,'M'+x+' 33l16 26 16-26Z',['#d42a2a','#ffe194','#3c9c98','#ec9c3a','#e27d77'][i%5])
  }
  box(g,31,57,w-62,10,0,m)
  for(const x of [24,w-24]){
    for(let y=40;y<599;y+=31)bulb(g,x,y,.7)
  }
  for(const x of [62,w-62])for(const y of [84,568])star(g,x,y,12,gold)
}
export function stageSign(g,w,h,title){
  const m=foil(g,h)
  const p=new Path2D('M3 42Q38 40 46 15H248Q327 -10 406 15H608Q613 40 651 42V119Q618 122 608 148H46Q38 122 3 119Z')
  shape(g,p,dark,m,4)
  for(let k=0;k<26;k++){
    const x=54+k*21.8
    bulb(g,x,26-(k>9&&k<16?5:0),.808)
    bulb(g,x,136,.808)
  }
  for(const x of [22,w-22])for(let y=54;y<120;y+=26)bulb(g,x,y,.7)
  lettering(g,title,w/2,83,58,m,w-120)
  for(const x of [45,w-45])star(g,x,81,12,gold,4)
}
export function fan(g,w,h){
  g.translate(w/2,h-1)
  for(let i=-8;i<=8;i++){
    g.save();g.rotate(i*.169)
    box(g,-14,-165,28,175,14,i%2?'#fff1c9':'#af1634',gold,2)
    dot(g,0,-154,3,i%2?'#b93927':gold)
    g.restore()
  }
  dot(g,0,0,101,dark,gold,5)
  star(g,0,-49,42,gold);star(g,0,-49,32,'#e78331')
}
export function balcony(g,w,h,side){
  const m=foil(g,h)
  box(g,1,0,w-2,h,7,'#ab2333',m,4)
  box(g,13,20,w-26,h-34,5,dark,m,2)
  for(const x of [9,w-9])box(g,x-2,0,4,h,0,m)
  for(const y of [15,235,h-16])box(g,0,y,w,7,0,m)
  valance(g,6,23,w-12,43,4)
  path(g,'M32 418V332A54 54 0 0 1 140 332V418Z','#2d1b3c',m,4)
  for(const s of [1,-1]){
    g.save();g.translate(86,159)
    if(s===1&&side===1){
      for(const d of [1,-1]){
        g.save();g.translate(d*17,-35);g.rotate(d*.19)
        box(g,-12,-47,24,58,12,'#f4e0bd');box(g,-6,-42,12,47,8,'#eb9694');g.restore()
      }
      dot(g,0,0,40,'#f5e5c0')
      for(const d of [1,-1]){dot(g,d*15,-5,4,dark);dot(g,d*26,6,6,'#ec9282')}
      dot(g,0,5,4,'#a95940')
      path(g,'M0 30L-22 21V46L0 33L22 46V21Z',silk)
    }else if(s===1){
      path(g,'M-41 -62L-14 -50Q0 -59 16 -49L41 -62L44 -7Q47 38 0 38T-44 -7Z','#b87645',gold,2)
      for(const d of [1,-1]){
        dot(g,d*20,-21,21,'#ffdfa6');dot(g,d*18,-20,10,dark);dot(g,d*18-2,-24,3,pale)
      }
      path(g,'M-10 -5H10L0 9Z',gold)
      path(g,'M-10 -66L-34 -87H34L10 -66Z',gold)
      star(g,0,-78,6,dark)
    }else{
      for(let i=0;i<5;i++)star(g,-56+28*i,154+(i%2?35:13),7,m,4)
      star(g,0,208,23,m)
    }
    g.restore()
  }
  box(g,0,185,w,51,5,'#f9dfab',gold,3)
  for(let i=0;i<5;i++)star(g,18+34*i,211,8,red)
  grain(g,.048)
}
export function footlights(g,w,h){
  box(g,0,6,w,h-6,0,red,gold,3)
  for(let i=0;i<20;i++){
    const x=17+i*34.5
    box(g,x-10,6,20,18,6,dark,gold,1.1)
    bulb(g,x,10,1.31)
  }
}
export function leaf(g,w,h){
  const m=foil(g)
  g.fillStyle=band(g,0,0,0,h,'#6b1222','#a21a30','#94162a','#79132b')
  g.fillRect(0,0,w,h);grain(g,.06);shade(g,w,h,.25)
  for(const i of [14,21])box(g,i,i,w-i*2,h-i*2,10,null,m,i===14?2.4:1)
  for(const s of [1,-1]){
    const x=s===1?22:w-22
    arcwork(g,x,h-22,s,-1,103)
    arcwork(g,x,22,s,1,76)
  }
  for(let i=-2;i<=2;i++)star(g,430+42*i,338,13-Math.abs(i)*1.7,m)
  lettering(g,imprint,430,422,56,m,585,'serif',.23)
  for(const x of [241,619])box(g,x-120,517,240,2,0,m)
  star(g,430,517,24,m,4)
  for(const x of [385,475])dot(g,x,517,4,gold)
}
const scenes={
  sea:['#124a75','#22a7b1','#1c676d','#145775'],
  lake:['#5bafa5','#eaeeba','#60ae9c','#528876'],
  pines:['#40798c','#fed68d','#33675b','#1b4f4b'],
  night:['#1c1943','#735187','#3f376c','#232745'],
  village:['#6199a0','#ffdf94','#648c6e','#325750'],
  town:['#488da7','#ffddad','#528455','#37716c'],
  fields:['#c2754d','#fee291','#a99c45','#7b723d'],
  snow:['#1a2a57','#728eb9','#acced9','#417280'],
  court:['#644482','#f1a284','#684675','#353257'],
  cloud:['#5289c5','#f1e5ca','#d5e8e2','#84b2cb']
}
function hill(g,w,h,k,colour){
  const p=new Path2D();p.moveTo(0,h)
  for(let i=0;i<=w;i+=2)p.lineTo(i,h*(.55+.11*k+.092*Math.sin(i*.011+k*3)+.12*Math.sin(i*.008+k*.7)))
  p.lineTo(w,h);shape(g,p,colour)
}
export function landscape(g,w,h,theme,id){
  const r=rng(8482),[high,low,near,far]=scenes[theme]
  const sea=theme==='sea',night=['night','snow','court'].includes(theme)
  g.fillStyle=band(g,0,0,0,h*.81,high,low);g.fillRect(0,0,w,h)
  if(!sea){
    dot(g,548,177,55,night?'#fff3bd':'#ffdf84')
    if(!night)for(let i=0;i<12;i++){
      const x=r()*w,y=55+r()*132
      for(let j=-2;j<=2;j++)dot(g,x+j*22,y,12+(2-Math.abs(j))*9,'#f5e5ca')
    }
  }
  for(let i=0;i<91;i++){
    const x=r()*w,y=r()*h*.77
    if(sea)dot(g,x,y,2+8*r(),null,'#befcfa85',2)
    else if(night)star(g,x,y,r()*6+1,pale,4)
  }
  hill(g,w,h,0,far)
  if(['court','sea','night'].includes(theme)){
    for(let i=-3;i<=3;i++){
      const x=w/2+49*i,y=126+Math.abs(i)*21+(i%2?31:0)
      box(g,x-26,y,52,h-y,3,theme==='sea'?'#428d98':'#54406c','#f8bf8485',2)
      path(g,'M'+(x-34)+' '+y+'l34 -66 34 66Z',near,'#f6da93',2)
      for(let j=0;j<3;j++)box(g,x-7,y+15+j*28,14,21,7,'#ffdb8e')
      star(g,x,y-68,6,gold)
    }
  }
  hill(g,w,h,1,near)
  if(['pines','snow','town','fields','village'].includes(theme)){
    for(let i=0;i<24;i++){
      const x=r()*w,y=h*(.71+r()*.15)
      g.save();g.translate(x,y);g.scale(.451+r()*.62,.51+r()*.68)
      if(id!=='three_pigs'&&i%3===2&&!['pines','snow'].includes(theme)){
        box(g,-39,-57,78,57,1,'#ffdb9f')
        path(g,'M-52 -56L0 -98 52 -56Z',theme==='village'?dark:'#9c3927')
        box(g,-9,-38,18,38,5,far)
      }else{
        box(g,-4,-99,8,99,0,'#624132')
        for(let k=0;k<=2;k++){
          g.translate(0,-29)
          path(g,'M-48 0L0 -82 48 0Z',i%2?far:'#1e5b56')
          if(theme==='snow')path(g,'M-38 -18L0 -82 38 -18Q4 -33 -38 -18','#eef3e3')
        }
      }
      g.restore()
    }
  }
  hill(g,w,h,2,far);landmark(g,id,theme);shade(g,w,h);grain(g,.069)
}
export function frieze(g,w,h,theme){
  const r=rng(337),[,low,near,far]=scenes[theme]
  const wet=['sea','lake'].includes(theme),snow=['snow','cloud'].includes(theme)
  for(let j=0;j<2;j++){
    let x=0
    while(x<=w+20){
      const n=.32+.68*Math.pow(Math.abs(x/w-.5)*2,2)
      const k=(32+r()*29)*n
      dot(g,x,h-k*(j?.31:1.02),k,snow?(j?'#e0e9e5':'#9dc2cf'):wet?(j?'#1a8494':'#76c0b7'):j?far:near,wet?'#c5f5e1':low,1.6)
      if(!wet&&!snow&&r()>.4)dot(g,x-7,h-k*.855,r()*4+2,'#fda452')
      x+=k*1.2
    }
  }
  grain(g,.055)
}
// Loose foreground scenery and hanging ornaments sit on their own folds.
export function ornaments(g,w,h){
  for(let i=0;i<5;i++){
    const x=12+i*31,y=[72,131,101,55,78][i]
    box(g,x,0,1.36,y,0,'#deab59')
    star(g,x,y,i===1?15:11,gold);star(g,x,y,i===1?9:7,pale)
  }
}
export function wingset(g,w,h,theme){
  const water=['sea','lake'].includes(theme),winter=['snow','cloud'].includes(theme)
  if(water){
    g.lineCap='round'
    for(const d of ['M55 205Q39 141 69 110T77 27M55 159Q15 144 18 77M53 128Q133 120 120 69M67 85Q31 86 37 47','M132 196L149 152L141 121M146 154L175 133']){
      path(g,d,null,'#ae4463',17);path(g,d,null,'#fa8865',12)
    }
    for(let i=0;i<7;i++){
      g.save();g.translate(91,204);g.rotate(.313*(i-3))
      box(g,-12,-92+i%2*22,24,96,12,i%2?'#41a799':'#76d9bf',gold,2)
      g.restore()
    }
  }else if(theme==='court'){
    for(let j=0;j<4;j++){
      const x=44+j*32,y=66+j*34
      box(g,x-7,y,14,220,5,'#427460')
      for(let i=0;i<8;i++)dot(g,x+16*Math.cos(i*.785),y+16*Math.sin(i*.785),13,j%2?'#e790a3':'#b52444',pale,1.6)
      dot(g,x,y,14,gold)
    }
  }else{
    for(const [x,y,s,c] of [[56,12,1,'#2b6a60'],[121,82,.656,'#478365']]){
      g.save();g.translate(x,y);g.scale(s,s)
      box(g,-9,87,18,116,0,'#864736')
      for(let i=2;i>=0;i--){
        g.save();g.translate(0,i*39)
        const p='M-55 97L0 0 55 97Q0 114 -55 97Z'
        path(g,p,c,winter?pale:'#9ac475',2)
        if(winter)path(g,'M-45 81L0 0 45 81Q0 66 -45 81','#cee3e3')
        for(let k=-1;k<=1;k++)dot(g,k*22,74+(k%2)*7,4,i%2?gold:'#ed7950')
        g.restore()
      }
      g.restore()
    }
  }
  grain(g,.057)
}
// Landmarks sit low enough to read underneath the marquee, between the players.
function house(g,x,y,s,style=0){
  g.save();g.translate(x,y);g.scale(s,s)
  box(g,21,-87,15,48,0,'#8f4140')
  box(g,-42,-60,84,60,0,['#e7b653','#b9774c','#b04d42','#e8c18d'][style])
  for(let n=0;n<5;n++){
    if(style===2)for(let i=0;i<4;i++)box(g,i*20-39,-55+n*11,17,8,1,n%2?'#d5794e':'#e98d5e')
    if(style===1)box(g,-42,-55+n*11,84,1,0,'#733938')
    if(!style)box(g,-34+15*n,-58,1,54,0,'#fedc80')
  }
  path(g,'M-55 -57L0 -104 55 -57Z',['#e9a234','#784631','#1d4a57','#b33930'][style],'#ffe5a4',3)
  box(g,-13,-42,26,42,9,'#54313c',gold,2)
  dot(g,6,-20,3,gold)
  for(const d of [-28,28]){
    box(g,d-9,-44,18,20,2,pale,'#744039',2)
    box(g,d-1,-44,2,20,0,'#744039');box(g,d-8,-35,16,2,0,'#744039')
  }
  dot(g,0,-72,8,'#ffe78e','#9b5930',3)
  g.restore()
}
function landmark(g,id,theme){
  g.save()
  if(id==='three_pigs'){
    path(g,'M0 375Q328 201 758 352V490H0Z','#41816a')
    path(g,'M0 425Q156 311 268 312Q487 285 758 411V490H0Z','#276855')
    path(g,'M268 295Q296 348 379 358Q426 351 490 295M379 292V360Q321 404 369 494',null,'#c9a564',10)
    for(let j=0;j<3;j++)house(g,266+112*j,289+14*Math.abs(j-1),.941,j)
  }else if(id==='turnip'){
    path(g,'M0 434Q370 267 758 443V490H0Z','#7c4f2f')
    g.translate(379,296)
    for(let i=-2;i<=2;i++){
      g.save();g.rotate(i*.42)
      box(g,-18,-144,36,121,18,i%2?'#69a451':'#498152','#f2d68c',2)
      box(g,-1,-116,2,102,1,'#bed46e')
      g.restore()
    }
    path(g,'M0 -55C-108 -77 -91 46 -5 56L28 87 17 59C119 15 76 -78 0 -55','#ffeab1','#ac5729',4)
    path(g,'M-66 -30Q0 -8 66 -32C53 -63 -47 -72 -66 -30','#c44751')
    path(g,'M-101 70Q-26 34 52 51L95 66Z','#a56d3c')
    for(let i=0;i<3;i++)box(g,-54+i*12,6+i*13,34-i*5,4,2,'#dda35c')
  }else if(id==='magic_jar'){
    path(g,'M0 467Q396 224 758 469V491H0Z','#448366')
    box(g,277,344,212,23,11,'#1e4642')
    g.translate(380,295)
    path(g,'M-39 -58H39Q41 -39 56 -31C81 7 61 45 39 64H-39C-61 45 -81 7 -56 -31Q-41 -39 -39 -58Z','#904635',gold,3)
    for(const y of [-37,27])box(g,-57,y,114,4,2,'#f3bb68')
    box(g,-51,-62,102,12,5,'#6d3034',gold,2)
    star(g,0,-5,26,gold);star(g,0,-5,15,red)
    for(let j=-1;j<=1;j++)star(g,45*j,-103+Math.abs(j)*13,13,gold,4)
  }else if(id==='witch_candy'){
    g.translate(380,233);g.rotate(-.172)
    path(g,'M-46 -13A46 46 0 0 1 46 -13Q93 -44 74 -15L52 4L64 50Q49 68 31 51Q11 77 -2 49Q-19 71 -34 49Q-47 69 -62 56L-51 6Q-90 -18 -70 -23Z','#f9efd1')
    for(const s of [-1,1]){dot(g,s*17,-18,5,dark);dot(g,s*31,-3,7,'#efa99e')}
    dot(g,0,1,8,dark)
  }else if(id==='rapunzel'){
    box(g,347,160,64,328,0,'#efd39c')
    for(let y=260;y<489;y+=23)box(g,347,y,64,2,0,'#cf9f72')
    path(g,'M332 178L379 97 427 178Z',red,gold,3)
    box(g,365,193,28,47,14,dark)
    for(let n=0;n<20;n++)dot(g,376+9*Math.sin(n*.7),230+n*7,8,n%2?gold:'#ed9d27')
  }else if(['town','village','pines','fields'].includes(theme)&&!['lion_mouse','rabbit','ant_grasshopper'].includes(id)){
    path(g,'M0 428Q379 164 758 431V490H0Z','#376754')
    house(g,379,313,1.103,theme==='village'?2:3)
    path(g,'M372 313Q420 329 382 367T468 495H298Q304 398 355 367T372 313','#e5bb73')
  }
  g.restore()
}
