import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade} from '../paper.js?v=tales26'
import {floor,clamp,arc,pulse,go,arm,both,grasp,jump,wave,hug,peek,startle,head,wrist,mouth,axis,inFrame} from '../stage.js?v=tales26'
import {pin,between,bend,scan,no,point,pat,lookUp,sprinkle,breath,concert} from './playthings.js?v=tales26'
import {folds} from '../tide.js?v=tales26'
import {lettering,ride,lowTable,seat,sitDown,cot,lie,sweep,book} from './household.js?v=tales26'
import {hanok,onggi,blossom,riceBowl,grainSack,spoon,mat} from './village.js?v=tales26'
import {sack,loaf,coin,berry,shrub} from './market.js?v=tales26'
import {dim,weather,flutter,music,cord,steam,flame,cloud,stoneware,stars,holdTogether,halo} from './craft.js?v=tales26'
import {flower,strawberry,strawberryBed} from './flowerbed.js?v=tales26'
import {foreground} from '../stage.js?v=tales26'
import {hops,lotus,ring,reed,skimmer} from './pond.js?v=tales26'
import {bubbles,shoal,kelp,surf,splash,rock} from './sea.js?v=tales26'
import {clockFace,chandelier,ribbon,gem,twirl,wand,sparks} from './ball.js?v=tales26'


// The sesame cakes and the painted shoes are each passed on, piece by piece.
const clay='#80402f',rim='#aa6747',rice='#fff6de',sesame='#c79454',pink='#ea738d',crimson='#bf2445',blue='#3989cf'
export default function play(s){
  const b=s.actor(s.page===10?'t':'b',0)
  ;[null,yard,field,well,hole,grain,loom,stones,party,gate,wedding][s.page](s,b)
}
play.width=i=>[0,10.71,11.6,10.4,8.575,10.21,8.98,10.53,11.67,10.6,10.18][i]

function cake(s,id,p,k=1,roll=0){
  const m=s.use('sesame '+id,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,rice,[[-.077,.052],[-.046,.157],[.025,.171],[.085,.139],[.107,.063]])
    for(let i=0;i<7;i++){
      const a=i*2.382,r=i*.015
      const seed=disk(g,sin(a)*r,.109-.002*i,cos(a)*r,.011,.023,sesame)
      seed.rotation.set(-1.275,0,i)
    }
  })
  inFrame(m,...p.toArray(),k,roll)
  m.rotation.x=.586
}
function saucer(s,id,p,k=1){
  const m=s.use('tray '+id,g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,wood,[[0,.334],[.04,.454],[.118,.499],[.133,.459],[.048,.393]])
    disk(g,0,.064,0,.42,.419,'#c78c62').rotation.x=-pi/2
  })
  inFrame(m,...p.toArray(),k)
}
function munch(s,o,k,n){
  const u=n%1,bite=pulse(u,.394,.618,.248)*k
  o.joy=k*(.376+.442*bite)
  both(o,.166-.037*bite,1.021+.328*bite,.449-.122*bite,k,'hold')
  o.nod+=.127*bite
  o.shut=.88*bite
  o.tilt+=.064*sin(n*2*pi)
  o.level=Math.max(o.level,k*.49*(1+sin(n*6*pi)))
  return bite
}
function yard(s,b){
  const {over,beat,t}=s
  Object.assign(b,{x:1.11,z:.843,yaw:-.548,look:-1})
  const d=s.actor('d',-2.881,.112,.327)
  const f=s.actor('f',-1.363,.072,.737)
  const order=beat(4,.049,.833)
  sitDown(d,1)
  d.tilt-=.242*sin(t*2.392)*beat(3,.014,.315)
  const bite=munch(s,d,1,2*over(3,.252,.969)+.953*over(5,0,1))
  const p=V(-2.294,.098,1.124)
  saucer(s,'yard',p)
  for(const i of sides)cake(s,i,p.clone().add(V(i*.176,.148,-.014)))
  s.after(()=>cake(s,'pat',between(d).lerp(mouth(d),.89*bite),1-.182*over(3,.537,.952)))
  f.angry=.458+.537*order
  point(f,1,order,-.183)
  f.yaw-=.471*order;f.nod+=.133*order
  arm(f,-1,.32,.931,.088,1)
  wave(b,-1,over(1,.074,.863));b.joy=1-over(4,.017,.211)
  bend(b,beat(4,.711,.889),.82)
  const u=over(5,.011,.983)
  go(b,2.339,.793,u,-.531)
  b.yaw-=.84*arc(u)
  sweep(s,b,u,over(4,.843,1)*(1-over(6,0,.391)))
  b.nod+=.321*arc(u)
  for(let i=0;i<16;i++){
    const p=clamp((u-i%5*.118)*2.167)
    const l=s.use('fallen '+i,g=>{
      patch(g,0,0,0,leaf(.188,.379),[gold,'#c24d21',fern,'#ea8734'][i%4])
      trim(g,0,.126,.02,.009,.301,wood)
    })
    inFrame(l,mix(.328+.891*(1+cos(i*2.551)),2.814+.295*sin(i),p),.099+.012*(i%4)+arc(p)*(.154+.128*sin(i)),1.292+.264*cos(i*2),.721+.196*sin(i),i+p*3.41)
    l.rotation.x=-1.275+.693*arc(p)
  }
  b.joy+=over(6,.124,.672)
  b.shut=beat(6,.537,.735)
  both(b,.197,1.098,.341,over(6,.198,.521))
}



function drop(s,key,p,k){
  const m=s.use('drop '+key,g=>{
    patch(g,0,0,0,soft([[0,.19],[-.099,.024],[-.082,-.089],[.078,-.096],[.093,.034]],2),blue)
    disk(g,-.032,.014,.024,.014,.036,'#d1fcfe')
  })
  inFrame(m,...p.toArray(),k)
}
function field(s,b){
  const {beat,over,t,step}=s
  Object.assign(b,{x:4.699,z:.777,yaw:-.759,look:-1})
  go(b,2.997,.819,over(1,.053,.903),-.782)
  const f=s.actor('f',3.081,-.083,-.683)
  go(f,.531,-.161,over(1,0,.86),-.518)
  const order=beat(2,.116,.89)
  f.angry=order;point(f,-1,order,-.156)
  arm(f,1,.306,.898,.137,order)
  go(f,-6.737,-.412,over(3,.127,1),-1.521)
  f.absent=over(3)===1
  scan(b,over(3,.062,.519),.603)
  const dig=beat(4,.047,.822),sigh=beat(3,.518,.903)
  b.sad=sigh+.541*dig
  b.shut=.77*sigh
  b.nod+=.362*sigh
  const swing=over(4,.022,.82)*4,hit=Math.pow(sin(pi*swing),6)*dig
  bend(b,.531*dig+.531*hit,1.077)
  arm(b,-1,.218,.739-.182*hit,.464,dig,'hold')
  arm(b,1,.126,.942-.194*hit,.474,dig,'hold')
  s.after(()=>{
    if(dig>0){
      const a=wrist(b,1),p=wrist(b,-1),d=p.clone().sub(a).normalize()
      const q=a.clone().lerp(p,2.462)
      q.y=mix(.655+.211*cos(2*pi*swing),floor+.116,hit)
      q.x=Math.min(q.x,b.x-.736)
      cord(s,'hoe handle',a.clone().addScaledVector(d,-.151),q,.071,'#bd8143')
      const tool=s.use('hoe blade',g=>{
        patch(g,0,0,0,soft([[-.073,.058],[.039,.077],[.04,-.023],[.214,-.287],[-.013,-.216]],1),'#47404b')
        trim(g,0,0,.026,.114,.079,ink)
      })
      inFrame(tool,...q.toArray(),dig,-.316)
      for(let i=0;i<4;i++)sprinkle(s,'clods '+i,q.x,floor+.028,q.z,clamp((swing-i-.423)*2.275),clay,5,.341,.693)
    }
    for(let i=0;i<5;i++){
      const u=clamp((swing-i*.525-1.087)*1.413)
      if(u>0&&u<1)drop(s,'perspiration '+i,head(b,(i%2?.38:-.36),.044,.221).add(V(-.168*u,-u*u*1.328,.065)),.913*arc(u))
    }
  })
  arm(b,-1,.317,1.489,.32,beat(4,.896,.997),'open')
  const c=s.actor('c',7.52,-.417,-1.461)
  const come=over(5,-.085,.507),plough=over(6,-.106,.826)
  go(c,.822,.166,come,-1.235)
  const origin=c.x
  go(c,-3.32,.385,plough,-1.182)
  c.lean+=.137*arc(plough)
  c.stamp=beat(5,.584,.938)*sin(t*6.39)
  c.wag=.881;c.nod+=.179*sin(t*5)*beat(5,.537,.907)
  b.surprise=beat(5,.13,.564)
  b.joy=.354*over(5,.577,.956)+.634*beat(6,.672,.928)
  b.x+=c.x-origin
  b.z-=.307*over(5,.741,1)
  if(plough>0&&plough<1){
    b.walk={dir:-1.517,d:4.142*plough,total:4.142}
  }
  b.yaw-=.409*over(5,.777,1)
  const grip=over(5,.761,1)*(1-over(6,.847,.975))
  bend(b,.618*grip)
  both(b,.18,.825,.487,grip,'hold')
  wave(b,-1,over(6,.78,1.052))
  s.after(()=>{
    const q=V(c.x+1.487,floor+.136,c.z+.172)
    const handle=between(b)
    const top=q.clone().add(V(.369,.755,.078)).lerp(handle,grip)
    for(const d of sides){
      const point=c.obj.body.localToWorld(V(d*.516,.023,.451))
      const joint=q.clone().add(V(0,0,.15*d))
      cord(s,'traces '+d,point,joint,.076,'#c98d53')
      const end=top.clone().add(V(0,0,.174*d)).lerp(wrist(b,d),grip)
      cord(s,'handrail '+d,joint,end,.072,'#b47b49')
    }
    const share=s.use('share',g=>{
      patch(g,0,0,0,[[-.293,-.193],[-.074,-.034],[.03,.141],[.122,.114],[.173,-.154]],'#6b5860')
      trim(g,0,.124,.064,.205,.083,clay)
    })
    inFrame(share,...q.toArray())
    for(let i=0;i<19;i++){
      const x=4.718-i*.363,k=ease(x-q.x,-.16,.256)
      if(!k)continue
      const m=s.use('earth '+i,g=>{
        for(let j=0;j<3;j++)disk(g,j*.113,.021,.113*j,.199-.021*j,.126-.011*j,[clay,'#643724','#9f6843'][j])
      })
      inFrame(m,x,floor+.036,q.z+.132+.097*sin(i*2),k,.137*sin(i*3.81))
    }
  })
}

 
// Reveal the section of the same pot only after the view from the bottom.
// The coloured water is built in nested strips inside the belly of the jar.
function ongi(s,p,inside,fill){
  const m=s.use(inside?'jar sliced':'jar glazed',g=>{
    const film=[]
    const lathe=folds(s.H)
    const outline=[[-.34,0],[-.38,.132],[-.52,.25],[-.637,.61],[-.591,.866],[-.43,1.094],[-.392,1.13],[-.421,1.22]]
    if(inside){
      const shape=outline.concat([...outline].reverse().map(([x,y])=>[-x,y]))
      patch(g,0,0,0,soft(shape,1),rim)
      const wall=patch(g,0,.083,.016,soft(shape,1),'#542620')
      wall.scale.set(.911,.879,1)
      for(let j=0;j<16;j++){
        const w=[.346,.412,.447,.48,.505,.533,.549,.56,.554,.542,.524,.492,.453,.382,.351,.347][j]
        const c=j<6?'#215a99':j<12?'#2a80c9':'#55b4df'
        const y=.123+.064*j
        const r=group(g,0,y,.039+.005*j)
        const edge=Array.from({length:29},(_,i)=>[(i/14-1)*w,.073+.014*sin(i*.681+j)])
        patch(r,0,0,0,[[-w,-.021],[w,-.021],...edge.reverse()],c)
        film.push(r)
      }
    }else{
      lathe(g,0,0,0,clay,outline.map(([x,y])=>[y,-x,-x*.683]))
      for(const [y,w] of [[.118,.39],[.694,.658],[.976,.539]])lathe(g,0,0,0,rim,[[y,w,w*.707],[y+.037,w-.008,w*.702]])
      for(let i=-3;i<=3;i++){
        const a=i*.346,glaze=group(g,.559*sin(a),.938,.405*cos(a))
        glaze.rotation.y=a
        disk(glaze,0,0,0,.112,.062+.084*cos(i*1.247)**2,'#4d2924')
      }
      disk(g,0,.123,.292,.087,.061,'#31161a')
    }
    lathe(g,0,1.159,0,rim,[[0,.446,.307],[.048,.482,.313],[.116,.427,.312]])
    disk(g,0,1.282,0,.377,.274,'#401e1a').rotation.x=-pi/2
    const surface=disk(g,0,1.304,0,.384,.276,'#6acffa')
    surface.rotation.x=-pi/2
    return {film,surface}
  })
  const {film,surface}=m.userData.parts
  surface.scale.setScalar(ease(fill,.895,1))
  surface.position.y=1.286+.008*sin(6.331*s.now)
  for(const [j,l] of film.entries()){l.scale.y=clamp(fill*16-j);l.visible=l.scale.y>.017}
  inFrame(m,...p.toArray(),inside?1.05:.82)
}
function jet(s,key,start,target,k,bow=.213){
  if(k<.028)return
  const u=(s.now*2.495)%1
  const place=a=>start.clone().lerp(target,a).add(V(0,bow*arc(a),.048*sin(a*pi)))
  for(let j=0;j<8;j++){
    const a=j/8,b=(j+1)/8,p=place(a),q=place(b)
    const w=k*(.143+.041*sin(j*1.271-u*2*pi))
    const m=cord(s,key+j,p,q,.159,blue)
    m.scale.x=w/.159
    const offset=V(-.022,.003,.026)
    const line=cord(s,key+' gilt '+j,p.add(offset),q.add(offset),.038,'#ace6ff')
    line.scale.x=k
  }
  for(let j=0;j<4;j++){
    const u=(s.now*1.892+j*.25)%1
    drop(s,key+j,place(u).add(V((j%2?-1:1)*.104,.13*arc(u),.018)),k*arc(u)*.447)
  }
}
function pail(s,b,pour,hold,source,load,top,out,away=0){
  const y=.951+.428*pour
  both(b,.294,y,.451+.147*pour,hold,'hold')
  b.lean-=.106*pour
  s.after(()=>{
    const g=s.use('wooden pail',g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#b97742',[[-.19,.228],[.179,.262]])
      for(let j=0;j<10;j++){
        const m=group(g);m.rotation.y=j*pi/5
        trim(m,0,0,.251,.012,.366,'#895133',0).rotation.x=.086
      }
      for(const y of [-.148,.093])fold(g,0,y,0,'#6a3829',[[0,.258+y*.1],[.051,.264+y*.1]])
      for(const d of sides)trim(g,d*.253,.013,0,.047,.36,rim,-.096*d)
      disk(g,0,.185,0,.263,.258,'#603525').rotation.x=-pi/2
      const water=disk(g,0,.201,0,.238,.24,'#73c8ec')
      water.rotation.x=-pi/2
      return {water}
    })
    const q=between(b)
    const at=source.clone().lerp(q,hold).lerp(V(b.x+.501,.285,b.z+.223),away)
    at.y+=.127*pour;at.x-=.124*pour
    inFrame(g,...at.toArray(),1,1.122*pour,-.12)
    g.userData.parts.water.scale.setScalar(load)
    const start=g.localToWorld(V(-.163,.207,.081))
    jet(s,'pour',start,top,out,.068)
    if(out>.28)splash(s,'pail',top,(s.now*2.777)%1,.221*out)
  })
}
function well(s,b){
  const {beat,over,t}=s,p=V(-.311,floor,.423)
  const f=s.actor('f',2.686,.072,-.628)
  const order=beat(2,.032,.798)
  point(f,-1,order,-.147);f.angry=order
  arm(f,1,.314,.921,.141,order)
  go(f,6.674,-.419,over(3,-.215,.404),1.428)
  f.absent=f.x>6
  const returnHome=over(1,.014,.859),fetch=over(3,.124,.532),back=over(4,.727,1.117),again=over(5,.084,.504)
  Object.assign(b,{x:-5.821,z:-.057,yaw:.816,look:1})
  go(b,-2.414,.147,returnHome,.548)
  // Pass in front of the pot before tipping it from the right.
  const u=fetch-back+again
  if(fetch>0)go(b,.776,.743,fetch,-1.141)
  if(back>0)go(b,-2.414,.147,back,-1.253)
  if(again>0)go(b,.776,.743,again,-1.141)
  b.z+=1.288*arc(u)
  const lift=over(3,-.185,.142),set=over(5,.758,.873)
  const pour=beat(3,.654,.927,.529)+beat(5,.568,.707,.453)
  bend(b,beat(3,-.105,.069)+beat(5,-.041,.062)+beat(5,.795,.861))
  const wet=beat(4,.074,.478)
  startle(b,wet)
  b.nod+=.312*wet+.252*set
  b.sad=over(4,.306,.594)
  b.cry=over(5,.771,.947)
  b.tilt+=.136*set
  const flow=beat(3,.716,.886,.349)+beat(5,.611,.696,.289)
  pail(s,b,pour,lift*(1-set),V(-3,.313,.401),1-over(3,.701,.916)+over(5,-.083,.074)-over(5,.598,.688),p.clone().add(V(.037,1.067,0)),flow,set)
  ongi(s,p,false,.71*flow)
  const leak=pulse(t,s.span(3,.802),s.span(4,.511),.293)+beat(5,.644,.766,.343)
  const pool=V(.573,.103,.963)
  jet(s,'leak',p.clone().add(V(0,.096,.241)),pool,leak,.17)
  const spill=s.use('puddle',g=>{
    for(let i=0;i<4;i++)disk(g,.393*cos(i*1.717),.01*i,.223*sin(2.718*i),.366,.233,i%2?blue:'#5aafdf').rotation.x=-pi/2
  })
  inFrame(spill,...pool.toArray(),over(3,.768,.969)+.349*over(5,.687,.82))
  if(leak>.03){
    splash(s,'wet skirt',pool,(t*1.827)%1,.798*leak)
    ring(s,'ripple',pool,(t*2.116)%1,.674*leak)
  }
  for(let i=0;i<4;i++){
    const u=clamp((t-s.span(4,.103)-i*.196)*.739)
    if(u>0&&u<1)drop(s,'wet'+i,V(b.x+.261*cos(i*2.107),.921-u*.724,b.z+.284),arc(u)*.879)
  }
  both(b,.198,1.301,.361,set)
}

 
function hole(s,b){
  const {over,beat,t,plate}=s
  if(plate==='kj_bg_jarbottom'){
    const a=over(1,-.052,.614),tilt=over(2,.05,.482),land=over(3,.023,.51)
    const p=s.sight(.558-.06*tilt,.568-.308*a,-1.704)
    b.scale=2.052
    both(b,.527,1.182,.381,beat(3,.433,.94),'open')
    Object.assign(b,{x:p.x,y:p.y-2.851,z:p.z,yaw:-.114,look:1.77*land-.938})
    b.nod+=.255-.173*tilt+.19*land
    b.sad=1-tilt;b.tilt+=.145*sin(t*2.531)
    b.surprise=beat(2,.044,.46)
    b.joy=beat(3,.527,1.058)
    foreground(s,'rim',[[0,0],[.188,0],[.194,.134],[.212,.223],[.241,.32],[.284,.466],[.345,.49],[.429,.524],[.5,.54],[.567,.523],[.64,.494],[.72,.437],[.765,.275],[.788,.183],[.799,.033],[.794,0],[1,0],[1,1],[0,1]],-.382)
    const arrive=over(2,-.058,.431)
    const q=s.sight(.358,.81,.378)
    const start=s.sight(-.18,.714,-.179)
    const g=s.actor('g',start.x,start.z,.83,start.y)
    g.scale=1.44
    hops(g,q,arrive,1,1.39,.371)
    const plug=s.sight(.501,.915,1.95)
    const h=hops(g,plug,land,1,.968,.039)
    g.down+=.128*ease(land,.754,1)
    g.croak=beat(2,.416,.843)*(.517+.453*sin(9*t))
    g.tilt-=.13*beat(2,.607,.918)
    g.absent=arrive===0
    arm(g,1,.804,.776,.194,beat(2,.463,.938),'open')
    b.look+=.527*h
    for(let i=0;i<4;i++){
      const u=(t*1.091+.25*i)%1
      if(land<.82)drop(s,'seep '+i,plug.clone().add(V(.172*cos(i*1.7),.363*(1-u),.021)),arc(u)*.83)
    }
    splash(s,'plugged',plug,over(3,.418,.763),1.086)
    ring(s,'plugged',plug,over(3,.472,.928),1.397)
    halo(s,'plugged',plug,over(3,.522,.852),'#ffeec3',7,1.124)
  }else{
    const p=V(-.424,floor,.516),fill=over(4,.124,.933)
    ongi(s,p,true,fill)
    const g=s.actor('g',p.x,p.z+.213,.055,.158)
    g.scale=.562;g.down=.064
    g.tilt+=.145*beat(5,.467,.918)
    Object.assign(b,{x:.856,y:floor,z:.271,yaw:-1.151,look:-1,scale:1.217})
    b.joy=over(5,.325,.86)
    const pour=beat(4,.123,.829,.561)
    const set=over(5,-.016,.284)
    pail(s,b,pour,1-set,V(1.459,.251,.305),1-fill,p.clone().add(V(0,1.342,0)),beat(4,.233,.821,.549),set)
    bend(b,beat(5,.426,.672))
    both(b,.197,1.123,.312,set)
    if(fill>.377)bubbles(s,'tiny',p.clone().add(V(.251,.574,.154)),.392,6,.652,.118)
    halo(s,'filled',p.clone().add(V(0,1.42,.31)),over(5,.038,.321),'#feef9a',6,.546)
  }
}

 
function basket(s,key,p,c){
  const g=s.use('basket '+key,g=>{
    const fold=folds(s.H)
    for(let j=0;j<6;j++){
      const y=.073*j,r=.302+y*.429
      fold(g,0,y,0,j%2?c:shade(c,.819),[[0,r],[.037,r+.019],[.071,r+.034]])
      for(let i=-2;i<=2;i++){
        const a=.655*i+.23*(j%2)
        const m=trim(g,sin(a)*(r+.03),y+.037,cos(a)*(r+.03),.022,.062,shade(c,.568))
        m.rotation.y=a
      }
    }
    disk(g,0,.428,0,.444,.442,shade(c,.671)).rotation.x=-pi/2
    for(let j=0;j<19;j++){
      const r=.077*Math.sqrt(j)
      disk(g,r*sin(2.39*j),.521-.167*r,r*cos(2.39*j),.078,.061,key==='pepper'?(j%2?'#af2932':'#892334'):j%2?'#ffdf65':'#e9ae32')
    }
  })
  return inFrame(g,...p.toArray(),.812)
}
function grain(s,b){
  const {t,over,beat}=s
  const f=s.actor('f',-4.992,-.967,.611)
  go(f,-2.295,-.544,over(1,-.013,.66),.805)
  go(f,-6.573,-1.556,over(3,-.114,.873),-1.49)
  const lower=over(1,.624,.964)
  const order=beat(2,.154,.893)
  bend(f,beat(1,.638,.852))
  f.angry=order;point(f,1,order,-.27)
  both(f,.294,.857,.44,1-lower,'hold')
  s.after(()=>{
    const p=between(f).add(V(0,-.19,.022)).lerp(V(-2.111,.102,.494),lower)
    basket(s,'pepper',p,'#c42828')
  })
  Object.assign(b,{x:2.608,yaw:-.762,look:-1,z:-.254})
  mat(s,'woven',V(0,.09,-.165),1.342,'#dba959')
  basket(s,'rice',V(2.162,floor,1.143),'#edb726')
  b.sad=over(2,.418,.928)-over(4,.163,.581)
  no(b,over(3,.115,.817),1)
  lookUp(b,beat(4,.099,.708))
  b.surprise=beat(4,.164,.831)
  peek(b,beat(5,.114,.882))
  const work=s.fit(5,6)
  b.joy=beat(6,.731,.978)+beat(7,.114,.61)
  both(b,.165,1.148,.361,beat(6,.324,.899))
  wave(b,-1,over(7,.133,.953))
  for(const [i,ch] of [...'eijklm'].entries()){
    const sign=i%2?1:-1
    const enter=over(4,-.11+.067*i,.528+.057*i)
    const leave=over(7,.221+.047*i,.78+.042*i)
    const x=-1.281+1.218*(i%3)+.287*(i>2)
    const z=i>2?.849:-.92
    const cycle=(t*1.976+i*.342)%1
    const dip=Math.pow(sin(cycle*pi),6)*s.beat(5,0,2.37)
    const feed=clamp(1.28*work-i*.051)
    const o=s.actor(ch,mix(sign*6.271,x,enter)-5.818*sign*leave,z+.366*arc(enter),-sign*mix(1.141,.501,enter),floor+(1-enter)*(2.513+i*.352)+leave*(4.23-i*.283)+.174*sin(9.332*t)*arc(enter))
    o.absent=!enter||leave>=1
    o.fly=(1-enter)+leave
    o.flap=clamp(o.fly*4+.212*beat(4,.475,.897)+.122*dip)
    const hop=arc(clamp((cycle-.75)*4))*s.beat(6,0,.977)
    o.y+=hop*.128;o.tilt+=.216*hop
    o.dip=dip
    o.gape=.364*dip
    const spot=V(x-.224*sign,.112,z+.316)
    o.feed=spot
    const crop=s.use('husk '+i,g=>{
      for(const white of [false,true]){
        const r=group(g)
        for(let j=0;j<18;j++){
          const d=.092*Math.sqrt(j)
          const m=disk(r,d*sin(j*2.377),.041-.08*d,d*cos(j*2.377),.061,.037,white?rice:j%3?gold:'#db861a')
          m.rotation.set(-.764,0,j*.308)
        }
      }
    })
    crop.position.copy(spot)
    const inc=over(1,.758,1.174)
    crop.scale.setScalar(inc)
    for(const [j,m] of crop.children[1].children.entries()){
      const ready=feed*18>j
      m.visible=ready
      crop.children[0].children[j].visible=!ready
    }
    if(dip>0&&feed>0&&feed<1)sprinkle(s,'husks '+i,spot.x,.144,spot.z,clamp((cycle-.383)*1.682),sesame,4,.362,.538)
  }
}

 
function butterflyShoes(s,id){
  return s.use('flower slipper '+id,g=>{
    const fold=folds(s.H)
    fold(g,0,-.003,.059,crimson,[[0,.091,.175],[.042,.114,.174],[.128,.101,.16],[.159,.088,.105]])
    fold(g,0,.165,.033,'#ffcbab',[[0,.091,.133],[.009,.076,.13]])
    disk(g,0,.182,.033,.064,.112,'#944446').rotation.x=-pi/2
    const side=[[-.126,.009],[-.121,.207],[-.069,.209],[.043,.152],[.169,.146],[.23,.191],[.298,.052],[.227,-.011],[-.058,-.012]]
    for(const d of sides){
      const layer=group(g,.102*d,0,0)
      layer.rotation.y=-pi/2
      const main=patch(layer,0,0,0,soft(side,1),pink,(o,a,r,l)=>{
        l(crimson,.017,[-.112,.194],[-.011,.167],[.114,.14],[.218,.156])
        l('#fff0a3',.011,[-.106,.164],[-.048,.151],[.046,.127],[.198,.133])
        l(fern,.01,[-.056,.042],[.027,.061],[.08,.055],[.156,.122])
      })
      patch(layer,0,0,-.013*d,soft([[.197,.001],[.175,.098],[.216,.122],[.219,.193],[.255,.184],[.318,.041],[.262,-.009]],1),crimson)
      trim(layer,.061,.006,-.01*d,.364,.012,'#ae7026')
      for(let i=0;i<2;i++){
        const x=.106*i-.054
        patch(layer,x,.083,-.014*d,petal(5,0,0,.046,.045,.194),'#ffceae')
        disk(layer,x,.083,-.029*d,.014,.014,gold)
      }
      for(const a of sides)disk(layer,.141+a*.021,.081,-.017*d,.021,.039,ivory).rotation.z=a*-.7
    }
    disk(g,0,.073,.247,.111,.075,crimson)
  })
}
function foot(o,i){
  return o.obj.rig.limbs[i].foot
}
function slip(s,b,i){
  const a=foot(b,i),m=butterflyShoes(s,i)
  m.position.copy(a.getWorldPosition(V()))
  m.quaternion.copy(a.getWorldQuaternion(m.quaternion.clone()))
  m.scale.setScalar(b.size*(b.scale||1))
  return m
}
function loomWindow(s,night){
  if(!night)return
  const a=s.sight(.375,.415,-3.23),b=s.sight(.606,.204,-3.23)
  const g=s.use('opening on the mountains',g=>{
    const w=b.x-a.x,h=b.y-a.y
    board(g,0,0,0,w,h,'#263157',(o,a,r,l)=>{
      for(let j=0;j<21;j++)o('#f6efd9',w*.471*cos(j*2.52),h*(.613+.278*sin(j*3.721)),.015)
    })
    disk(g,.273*w,.669*h,.028,.214,.214,'#fff2b3')
    for(let j=0;j<3;j++){
      const ridge=Array.from({length:31},(_,i)=>[w*(i/30-.5),h*(.386-.085*j+.099*sin(i*.481+j)+.04*sin(i*2.149))])
      patch(g,0,0,.061+.04*j,[[-w*.5,0],[w*.5,0],...ridge.reverse()],['#4b5275','#323f59','#1d2b3a'][j])
    }
    for(const d of sides)trim(g,d*w/2,h*.5,.17,.084,h+.14,wood)
    for(const y of [0,h])trim(g,0,y,.169,w+.137,.099,wood)
  })
  inFrame(g,(a.x+b.x)*.5,a.y,a.z)
  g.rotation.x=-s.H.camera.rotation.x
  const lamp=V(-2.945,.717,.218)
  const stand=s.use('lamp',g=>{
    const fold=folds(s.H)
    fold(g,0,0,0,'#793b20',[[0,.248],[.073,.205],[.179,.103],[.466,.045],[.522,.145],[.606,.209]])
    fold(g,0,.607,0,'#926044',[[0,.217],[.061,.251],[.08,.243]])
  })
  inFrame(stand,lamp.x,floor,lamp.z)
  flame(s,'wick',lamp,.767)
  dim(s,.097+.023*sin(s.t*9.2),'#2e2451')
}
function loom(s,b){
  const {t,beat,over}=s
  const weave=over(2,-.112,-.016)-over(4,-.147,.132)
  const draw=s.fit(2,3),seated=over(1,.482,.885)-over(4,.173,.417)
  const loom=s.use('loom',g=>{
    for(const d of sides){
      block(g,.661*d,0,0,.087,.105,1.184,wood)
      for(const z of [-.501,.457])block(g,.667*d,.012,z,.122,z<0?1.317:.66,.114,'#9a6035')
      for(const y of [.595,1.104])disk(g,.653*d,y,y<.7?.589:-.335,.046,.046,'#efb779')
      block(g,.642*d,.588,0,.073,.078,.902,wood)
    }
    const shuttle=group(g)
    patch(shuttle,0,0,0,soft([[-.243,0],[-.113,.068],[.145,.071],[.276,.008],[.126,-.055],[-.09,-.057]],1),clay)
    trim(shuttle,0,0,.015,.216,.072,'#d1734e')
    const heddle=group(g)
    for(let i=-9;i<=9;i++){
      const x=i*.057
      const c=i%3?'#f2dba6':'#fff8e8'
      const warp=board(g,x,.748,.428,.028,1.002,c)
      warp.rotation.x=-1.164
      trim(heddle,x,.143,0,.02,.316,c)
    }
    for(const y of [0,.306])trim(heddle,0,y,0,1.152,.074,'#a46439')
    block(g,0,1.24,-.501,1.56,.097,.147,wood)
    block(g,0,.601,.51,1.628,.148,.164,wood)
    const roll=group(g,0,.721,.584)
    const cloth=board(roll,0,0,0,1.106,.693,'#fff1cd',(o,a,r,l)=>{
      for(let j=-10;j<11;j++)l('#c7b08359',.011,[j*.05,0],[j*.05,.703])
      for(let j=0;j<20;j++)l('#e9c2979a',.007,[-.553,.033*j],[.553,.033*j])
      for(const d of sides)r('#b6534a',d*.507-.008,.004,.019,.684)
      r('#c99556',-.55,.015,1.103,.029)
    })
    roll.rotation.x=2.839
    return {shuttle,heddle,roll}
  })
  inFrame(loom,-1.547,floor,-.174,1,0,.939)
  const {shuttle,heddle,roll}=loom.userData.parts
  const beatTime=(t-s.at(2))*5.6,pass=sin(beatTime)*weave
  roll.scale.y=.128+.872*draw
  shuttle.position.set(.389*pass,.881,.453)
  heddle.position.set(0,1.013+.046*cos(beatTime*2)*weave,-.362+.045*sin(beatTime*2)*weave)
  Object.assign(b,{x:1.093,z:-.172,yaw:-.942,look:-1})
  go(b,-.604,.039,over(1,.066,.558),-1.026)
  go(b,.014,.337,over(4,.362,.61),.656)
  go(b,.138,.61,over(4,.602,.888),.797)
  b.down+=.209*seated;b.lean+=.12*seated+.083*weave*cos(beatTime*2)
  b.nod+=.185*seated+.143*beat(3,.547,.861)
  b.shut=beat(3,.56,.681)
  const shuttlePoint=shuttle.getWorldPosition(V())
  for(const d of sides){
    const catchEnd=clamp(.362+.925*d*pass)
    arm(b,d,.258,.866,.481,seated,'hold')
    if(weave)grasp(b,d,shuttlePoint.clone().add(V(.081,.02,-d*.048)),weave*(.174+.826*catchEnd))
  }
  const bench=s.use('loom stool',g=>{
    for(const d of sides)for(const q of sides)block(g,.239*d,0,.175*q,.067,.378,.075,wood)
    block(g,0,.342,0,.68,.086,.548,'#c47a3a')
  })
  inFrame(bench,-.415,floor,-.003)
  b.resting=.182*seated
  loomWindow(s,s.t>=s.at(3)-.18)
  const come=over(4,-.068,.507),offer=over(4,.545,.929),give=over(5,.087,.493)
  const a=s.actor('a',1.933-.641*offer,.391,-.74,4.73*(1-come)+.431-.279*offer+.047*sin(t*3.031))
  a.absent=come===0
  a.joy=.963*beat(4,.216,.684)
  a.tilt+=.109*sin(t*1.877)
  both(a,.59,1.213,.263,1-offer,'open')
  both(a,.295,.978,.454,offer*(1-over(5,.403,.613)),'hold')
  a.nod+=.319*beat(5,.614,.846)
  lookUp(b,beat(4,.136,.879))
  b.look+=1.78*beat(4,.129,.353)
  b.surprise=beat(4,.184,.841)
  b.joy=beat(5,.569,.839)
  const take=over(5,-.116,.272)
  both(b,.307,1.006+.135*beat(6,.213,.881),.492,take,'hold')
  bend(b,beat(5,.738,.881),.731)
  b.nod+=.187*beat(6,.038,.969)
  sparks(s,'visit',V(a.x,a.y+1.172,a.z),s.over(4,.043,.671),1.412,15)
  if(come>0)s.after(()=>{
    const p=between(a).lerp(between(b),give)
    const pack=s.use('folded silk',g=>{
      for(const i of [0,1,2]){
        block(g,0,i*.073,0,.68-i*.027,.086,.413,[ivory,'#ffecbe','#facc50'][i])
      }
      trim(g,0,.126,.233,.072,.266,'#c33750')
      const bow=ribbon(g,crimson,.406)
      bow.position.set(0,.164,.259)
    })
    inFrame(pack,p.x,p.y-.128,p.z,offer)
    for(let i=0;i<2;i++){
      const m=butterflyShoes(s,'gift'+i)
      inFrame(m,p.x-.054,p.y+.114,p.z+sides[i]*.106,offer,.017,sides[i]*.233+1.496)
    }
    const q=p.clone().add(V(0,.119,.173))
    sparks(s,'butterflies',q,over(6,-.024,.557),.713,12)
    const f=over(6,.216,.934)
    flutter(s,'thread',p.x-.819*arc(f),p.y+.173+.921*arc(f),p.z+.239,.811*arc(f),'#ffdb93')
  })
}

 
function silk(s,b){
  s.after(()=>{
    const trim=s.use('embroidery',g=>{
      const fold=folds(s.H)
      fold(g,0,0,0,'#ebb351',[[.313,.423,.364],[.337,.422,.356]])
      for(let i=0;i<14;i++){
        const a=pi*i/7,h=group(g,.415*sin(a),.391,.349*cos(a))
        h.rotation.y=a
        patch(h,0,0,.008,petal(5,0,0,.043,.044,.174),'#ea9783')
        disk(h,0,0,.018,.016,.017,'#ffcf52')
      }
    })
    const cloth=b.obj.dress.cloth
    cloth.getWorldPosition(trim.position)
    cloth.getWorldQuaternion(trim.quaternion)
    cloth.getWorldScale(trim.scale)
  })
}
function stones(s,b){
  const {t,beat,over}=s
  const bank=s.sight(.182,.879,2.085)
  const first=s.sight(.312,.747,.121)
  const last=s.sight(.69,.747,.121)
  const far=s.sight(.838,.891,2.326)
  Object.assign(b,{x:bank.x,y:bank.y,z:bank.z,yaw:.632,look:1})
  const start=over(2,.331,.989),step=clamp((t-s.span(3,.054))/(s.span(3,.914)-s.span(3,.054))),away=over(5,.363,.966)
  let effort=hops(b,first,start,1,.716,.973)
  effort+=hops(b,last,step,3,.746,.879)
  effort+=hops(b,far,away,1,.757,.928)
  b.joy=beat(1,.313,.844)+.36*arc(step)
  b.nod+=.179*beat(1)+.244*beat(2,.131,.348)
  const off=over(4,-.067,.088),drift=over(4,.078,1.024)
  b.surprise=beat(4,.063,.317)
  b.sad=over(4,.337,.59)
  const lean=beat(4,.208,.915)
  bend(b,lean,.851)
  arm(b,1,.643,.892,.271,lean,'open')
  b.tilt-=.17*lean
  b.focus+=.278*drift
  both(b,.514,1.162,.261,effort,'open')
  b.leap=effort
  both(b,.167,1.027,.367,beat(5,.041,.353))
  silk(s,b)
  const splashPoint=s.sight(.75,.823,1.041)
  s.after(()=>{
    const left=slip(s,b,0)
    slip(s,b,1)
    if(!off)return
    // No scale change at release. Keep both the blossom and the sock visible.
    const dest=splashPoint.clone()
    dest.x+=3.742*drift
    dest.y+=.061*sin((t-s.span(4,.088))*5.174)*drift
    left.position.lerp(dest,off)
    left.position.y+=arc(off)*.424
    const rotation=left.quaternion.clone()
    left.rotation.set(.141,1.535+.187*sin(5.711*t),-.123+.091*cos(4.409*t),'ZXY')
    left.quaternion.slerp(rotation,1-off)
    left.rotateZ(-1.073*arc(off))
    splash(s,'butterfly',splashPoint,over(4,.067,.231),.77)
    ring(s,'shoes',splashPoint,over(4,.072,.389),.739)
    if(off>.94)surf(s,'shoe',dest.add(V(.039,-.036,.198)),.193,blue)
  })
  if(t<s.at(3))s.after(()=>sparks(s,'on both feet',foot(b,1).getWorldPosition(V()),over(1,.213,.899),.354,7))
  for(let j=0;j<5;j++){
    const u=(t*.113+j/5)%1
    const p=s.sight(u,.57+.071*cos(j*3.84)+.013*sin(t*2.61+j),-.336)
    const m=s.use('leaf in stream '+j,g=>{
      patch(g,0,0,0,petal(5,0,0,.147,.123,.297),j%2?gold:'#d7462b')
      trim(g,0,.063,.019,.013,.144,wood)
    })
    inFrame(m,...p.toArray(),.927,sin(5.5*u)*3.2)
    m.rotation.x=-.793
  }
}
 
function mallet(s,key,o,d,p,hit,ball){
  s.after(()=>{
    const q=wrist(o,d)
    const end=q.clone().add(V(.117*d,.417,.037)).lerp(p,hit)
    cord(s,'stick '+key,q.clone().lerp(end,-.192),end,ball?.039:.027,'#c99154')
    if(ball){
      const m=s.use('tip '+key,g=>{disk(g,0,0,0,.071,.077,ivory)})
      inFrame(m,...end.toArray())
    }
  })
}
function percussion(s){
  const play=s.over(2,-.146,.115)*(1-.481*s.over(5))
  for(let i=0;i<3;i++){
    const x=-1.572+i*1.527,z=-1.215-.292*(i%2)
    const o=s.actor('nop'[i],x,z,.027)
    const call=s.beat(3,.034+i*.325,.237+i*.321)
    const tempo=s.t*1.328+i*.317,u=tempo%1
    const beat=(.414+.586*play)*(.391+.609*call)
    const hit=Math.pow(sin(pi*u),6)
    o.joy=call
    o.tilt+=beat*.163*sin(tempo*2*pi)
    o.down+=beat*.108*hit
    o.nod+=beat*.213*hit
    const p=V(x,.628,z+.456)
    if(i===0){
      const k=s.use('buk',g=>{
        for(const d of sides){
          trim(g,d*.317,-.349,-.113,.819,.124,clay,d*1.089)
          trim(g,d*.386,-.514,-.094,.242,.077,red)
        }
        for(const [j,c] of [clay,red,'#fbc481','#fff0c8'].entries())disk(g,0,0,.048*j,.476-j*.038,.467-j*.038,c)
        for(let j=0;j<16;j++){
          const a=pi*j/8
          disk(g,.421*sin(a),.412*cos(a),.164,.025,.027,gold)
        }
      })
      inFrame(k,...p.toArray(),.981,0,.186)
    }else if(i===1){
      const janggu=s.use('janggu',g=>{
        const fold=folds(s.H)
        const drum=group(g);drum.rotation.z=pi/2
        fold(drum,0,0,0,'#85442a',[[-.46,.361],[-.289,.338],[-.078,.163],[.078,.163],[.289,.338],[.46,.361]])
        for(const d of sides){
          fold(drum,0,.453*d,0,rice,[[-.047,.377],[.044,.377]])
          trim(g,0,.264*d,.296,.949,.032,red)
          trim(g,.156*d,.013,.355,.596,.028,red,d*.718)
          trim(g,.165*d,.016,.382,.082,.074,clay)
        }
        trim(g,0,0,.378,.909,.036,crimson)
      })
      inFrame(janggu,...p.toArray(),1,-.145,.36)
    }else{
      const brass=s.use('kkwaenggwari',g=>{
        for(const [j,c] of ['#b68032','#ffcb4b','#e3a838'].entries()){
          const r=[.327,.282,.115][j]
          disk(g,0,0,j*.039,r,r,c)
        }
      })
      p.add(V(-.107,.137+.043*sin(tempo*2*pi),0))
      inFrame(brass,...p.toArray(),1,.092*hit,.263)
      grasp(o,-1,p.clone().add(V(-.16,.15,-.083)))
    }
    for(const d of sides){
      if(i===2&&d===-1)continue
      const strike=Math.pow(sin(pi*(u+(d<0?.5:0))),6)
      const tip=p.clone().add(i===1?V(.433*d,.171-.121*d,.174):V(i?.083:.237*d,.161,.194))
      arm(o,d,i===1?.576:.42,1.183-.176*strike,.319+.086*strike,1,'hold')
      mallet(s,'band'+i+d,o,d,tip,strike,i!==1||d===1)
      if(call&&strike>.47)halo(s,'beat '+i+d,tip,clamp(1-(strike-.467)*1.86),'#ffe680',7,.535)
    }
    music(s,'tune '+i,V(x+.471,1.662,z),play*(.197+.867*call),3,[red,'#47b9bf',gold][i])
  }
}
function fan(s,o,w,show){
  const u=w-.839*show
  const y=.953+.408*u
  both(o,.145,y,.448,w,'hold')
  o.nod+=.201*u;o.tilt+=.144*show
  o.shut=.71*w*(1-show)
  o.sad=.74*w
  if(w>.001)s.after(()=>{
    const m=s.use('peony fan '+o.ch,g=>{
      const surface=Array.from({length:25},(_,i)=>[sin((i-12)*.097)*.628,cos((i-12)*.097)*.628])
      patch(g,0,0,0,[[0,0],...surface],'#ffedc2',(o,a,r,l)=>{
        for(let j=-5;j<=5;j++)l('#b97545',.014,[0,0],[.628*sin(.217*j),.628*cos(.217*j)])
        l('#624326',.019,[-.473,.282],[-.317,.353],[-.177,.362],[.073,.413],[.311,.358])
      })
      for(let i=-2;i<=2;i++){
        const a=i*.403,r=.476+.05*cos(3*i)
        patch(g,sin(a)*r,cos(a)*r,.019,petal(5,0,0,.081,.079,.181),i%2?red:crimson)
        disk(g,sin(a)*r,cos(a)*r,.041,.023,.023,gold)
      }
      for(let j=-5;j<=5;j++)trim(g,.119*sin(j*.216),.119*cos(j*.216),.028,.036,.296,'#8b4032',-j*.216)
    })
    const p=between(o)
    inFrame(m,p.x,p.y-.094,p.z+.071,w,-show*.144,o.yaw*.293)
  })
}
function party(s,b){
  const {t,beat,over}=s
  percussion(s)
  Object.assign(b,{x:-5.918,z:1.261,yaw:1.224,look:1})
  go(b,-2.767,1.12,over(1,.026,.942),.548)
  const dance=over(3,-.298,.417)*(1-over(5,.013,.549))
  b.joy=beat(2,.095,.627)+dance*(.369+.353*sin(t*2.262))
  const turn=over(4,.073,.682)
  b.yaw+=2*pi*turn
  b.x+=.64*arc(turn)
  b.tilt+=.172*sin(7.837*t)*dance
  b.down+=.086*dance*(.5+.5*sin(7.983*t))
  for(const d of sides)arm(b,d,.555,1.183+.3*d*sin(t*3.846),.228,dance,'open')
  b.surprise=beat(5,.39,.773)
  b.tilt+=.156*beat(6)
  bowTo(s,b,over(6,.234,.89))
  s.after(()=>slip(s,b,1))
  silk(s,b)
  for(const [i,ch] of ['d','f'].entries()){
    const o=s.actor(ch,6.439+i*1.628,.654+.36*i,-1.298)
    const come=over(4,.059+.089*i,.771+.067*i)
    go(o,2.34+1.347*i,.826+.119*i,come,-.514)
    o.absent=come<=0
    const move=come*(1-over(5,.012,.278))
    o.tilt+=.187*move*sin(6.891*t+4*i)
    o.joy=move
    both(o,.581,1.194+.178*cos(t*3.617+i),.274,move,'open')
    startle(o,beat(5,.063,.259))
    o.yaw+=.312*over(5,.195,.522)
    fan(s,o,over(5,.264+i*.116,.739+i*.111),i?0:over(6,.155,.677))
    if(!i)o.focus-=.277*over(6,.229,.638)
  }
}
function bowTo(s,o,u){
  const k=sin(pi*u)**2
  bend(o,k,.968)
  both(o,.103,.856,.337,k)
}

 
function kneeling(h,u){
  h.down+=.373*u
  h.lean+=.596*u
  h.nod+=.24*u
  h.hideFeet=u>.846
}
function gate(s,b){
  const {over,t,beat}=s
  if(s.plate==='kj_bg_stream_v3'){
    b.absent=true
    const p=s.sight(.694,.758,.166)
    const h=s.actor('h',p.x,p.z,-.99,p.y)
    const drift=over(1,-.174,.275),reach=over(1,.154,.305),up=over(1,.336,.612)
    const q=s.sight(.091+.534*drift,.836+.004*sin(t*6.38),1.119)
    kneeling(h,over(1,.051,.286)-up)
    h.surprise=beat(1,.198,.429)
    arm(h,-1,.416,1.24,.379,up,'hold')
    grasp(h,-1,q,reach-up)
    arm(h,1,.202,.934,.326,up)
    h.yaw+=.549*up
    s.after(()=>{
      const pos=q.clone().lerp(wrist(h,-1).add(V(-.014,.008,.02)),reach)
      const m=butterflyShoes(s,0)
      inFrame(m,...pos.toArray(),.94,-up*.211,1.52)
      if(up<.632)surf(s,'shoe',q.clone().add(V(.033,-.039,.192)),.197*(1-up),blue)
      for(let i=0;i<3;i++){
        const u=clamp((t-s.span(1,.391)-.276*i)*1.635)
        if(u>0&&u<1)drop(s,'silk '+i,pos.clone().add(V(.092*cos(i*2.1),-u*u*1.21,.021)),.463*arc(u))
      }
    })
    return
  }
  const h=s.actor('h',-.697,.381,.644)
  const wait=beat(2,.133,.92)
  h.tilt+=wait*.076;h.nod+=.109*wait
  h.focus+=.371*sin(t*2.857)*wait
  const trial=(t-s.at(3))*3/(s.until(3)-s.at(3))
  const arrive=over(2,.061,.93)
  let tryOn=0,guest
  for(const [i,ch] of [...'qrs'].entries()){
    const q=s.actor(ch,5.974+1.267*i,.664,-1.259)
    const f=trial-i
    go(q,.706+i*1.329,.718,arrive,-.943)
    for(let j=0;j<i;j++)go(q,.706+(i-j-1)*1.329,.718,ease(trial,j+.568,j+1.086),-.943)
    const fit=pulse(f,.258,.394,.208)
    const fail=pulse(f,.422,.702,.161)
    q.nod+=.314*fit
    q.offerSole=fit
    q.sad=ease(f,.376,.549)*(1-over(4,.37,.718))
    q.joy=over(5,.612,.854)
    both(q,.146+.041*sin(14*t+i),1.157,.361,q.joy)
    q.tilt+=fail*.179
    q.yaw+=fail*.29*sin(f*17.313)
    both(q,.114,.952,.342,1-ease(f,.427,.698))
    const goBack=ease(f,.529,1.268)
    go(q,-.204,-.618,goBack,-1.156)
    go(q,-3.886+1.144*i,-.461,ease(f,1.248,2.565),.65)
    if(fit){guest=q;tryOn=fit}
  }
  const come=over(4,-.073,.617)
  Object.assign(b,{x:5.904,z:1.013,yaw:-1.172,look:-1,absent:come<=0})
  go(b,.683,.707,come,-.944)
  if(come>0){
    s.after(()=>slip(s,b,1))
    silk(s,b)
  }
  const hold=beat(4,.441,.864)
  b.tilt+=hold*.156
  const on=over(5,.189,.461)
  const lift=over(5,.038,.296)-over(5,.534,.748)
  b.offerSole=lift
  b.nod+=.241*lift
  b.joy=over(5,.49,.793)
  both(b,.151,1.107,.413,come,'hold')
  const bend=over(5,-.081,.253)-over(5,.544,.916)
  h.joy=over(5,.617,.878)
  const crouch=over(3,-.156,.073)-over(3,.882,1.075)
  const fitting=Math.max(bend,crouch)
  h.x+=.21*fitting+.052*bend
  h.z+=.405*fitting
  h.yaw+=.878*fitting
  h.focus-=.22*fitting
  kneeling(h,bend+.984*crouch)
  h.down+=.149*fitting
  h.lean+=.139*tryOn-.219*bend
  h.angry=0;h.sad=beat(3,.757,.967)
  const present=over(4,.333,.659)
  both(h,.169,1.141-.239*crouch-.219*present,.493,1,'hold')
  const open=over(5,.518,.796)
  if(open)arm(h,1,.457,1.297,.303,open,'open')
  s.after(()=>{
    // Only the successful fitting crosses the toes and locks onto the ankle.
    const m=butterflyShoes(s,0)
    const target=guest||b
    const sole=foot(target,0)
    const pos=sole.getWorldPosition(V())
    const approach=pos.clone().add(V(-.275,.018,.081))
    const w=guest?tryOn:bend
    if(w>0){
      const p=approach.clone().lerp(pos,on)
      for(const d of sides)grasp(h,d,p.clone().add(V(d<0?-.253:-.028,.095,d*-.143)),w*(1-open))
      h.obj.pose(t,h)
    }
    const hand=between(h).add(V(.006,-.027,.032))
    const q=hand.lerp(approach,guest?tryOn:0).lerp(pos,on)
    inFrame(m,...q.toArray(),.94,-.172+.19*crouch,-1.517)
    m.quaternion.slerp(sole.getWorldQuaternion(m.quaternion.clone()),on)
    sparks(s,'fit',pos,over(5,.413,.813),.648,9)
  })
}

 
function wedding(s,b){
  const {over,beat,t}=s
  const h=s.actor('h',-1.866,-.218,.453)
  Object.assign(b,{x:1.692,y:floor,z:-.183,yaw:-.461,look:-1})
  const walk=over(1,.065,.785)
  go(h,-.748,.361,walk,.631)
  go(b,.742,.378,walk,-.644)
  const bow=over(2,.047,.747),turn=over(3,-.217,.369)
  const bowing=Math.pow(sin(bow*pi),2)
  for(const [i,o] of [h,b].entries()){
    const w=walk*(1-over(4,.596,.932))
    both(o,.124,.966+.158*bowing,.338,w)
    o.nod+=.074*bowing
    bowTo(s,o,bow)
    o.joy=beat(2,.762,1.075)
    o.yaw+=sides[i]*turn*1.041
    o.look+=sides[i]*turn*1.851
  }
  const d=s.actor('d',5.693,.532,-.556)
  const f=s.actor('f',-6.117,.518,.669)
  const people=[f,h,b,d]
  const sorry=over(3,.361,.895),smile=over(4,.126,.515)
  for(const [i,o] of [f,d].entries()){
    go(o,sides[i]*2.478,.613,over(3,-.12+i*.13,.216+i*.125),-sides[i]*.557)
    bowTo(s,o,sorry)
    o.cry=beat(3,.463,.735)
    o.sad=1-smile
    o.joy=over(4,.531,.817)
    both(o,.149,1.164,.29,smile)
  }
  const welcome=beat(4,.242,.933)
  b.joy=smile
  h.joy=.769*smile
  b.tilt+=.112*welcome
  both(b,.578,1.098,.271,welcome,'open')
  weather(s,'cherry',.831*beat(2,.337,.933),null,.323,32)
  s.after(()=>{
    const gown=s.use('bride skirt',g=>{
      const fold=folds(s.H)
      for(const y of [.282,.327,.418])fold(g,0,y,0,gold,[[0,.428-(y-.28)*.19,.371-(y-.28)*.15],[.023,.424-(y-.28)*.19,.366-(y-.28)*.15]])
      for(let j=0;j<10;j++){
        const a=j*pi*.2
        const h=group(g,.388*sin(a),.488,.33*cos(a))
        h.rotation.y=a
        patch(h,0,0,.019,petal(5,0,0,.075,.074,.171),gold)
        disk(h,0,0,.03,.032,.033,'#e56840')
      }
      for(const d of sides){
        const h=group(g,.137*d,.676,.298)
        h.rotation.z=d*.449
        trim(h,0,0,.021,.163,.498,'#fff3d2')
        for(let i=-1;i<=1;i++)patch(h,0,i*.127,.049,petal(5,0,0,.059,.058,.183),i?gold:red)
      }
    })
    const cloth=b.obj.dress.cloth
    cloth.getWorldPosition(gown.position)
    cloth.getWorldQuaternion(gown.quaternion)
    cloth.getWorldScale(gown.scale)
    if(!b.hideFeet)for(let i=0;i<2;i++)slip(s,b,i)
  })
  const meal=over(5,-.356,.389)
  const sit=over(5,-.201,.529)
  if(!meal)return
  const table=lowTable(s,'wedding',0,1.241,4.19,.321,'#953c29')
  table.scale.set(1,meal,1)
  for(let i=0;i<2;i++)saucer(s,'shared'+i,V(sides[i]*1.106,.429,1.242),meal)
  for(const [i,o] of people.entries()){
    const side=i<2?1:-1
    const edge=i===0||i===3
    const n=(t-s.span(6,0))*.593-i*.126
    const take=over(5,.261+.073*i,.761+.072*i)
    o.yaw=mix(o.yaw,side*(edge?.913:-.061),meal)
    o.x=mix(o.x,[-2.317,-.631,.631,2.317][i],meal)
    o.z=mix(o.z,edge?.842:.391,meal)
    if(i===1){o.down+=.365*sit;o.hideFeet=sit>.647}
    else sitDown(o,sit)
    o.tilt+=.072*meal*sin(8.122*t+i)
    const laugh=beat(6,.613,.948)
    const bite=munch(s,o,take,Math.max(0,n))
    o.joy=Math.max(o.joy,laugh,.699*beat(7,.302,1.089))
    o.nod+=.129*laugh*sin(13.3*t+i)
    const p=V(-side*(1.091+(edge?.209:-.197)),.574,1.152)
    s.after(()=>{
      const q=between(o).lerp(mouth(o),bite*.897)
      const dest=p.clone().lerp(q,take)
      dest.y+=.283*arc(take)
      cake(s,'guest '+i,dest,meal*(1-.307*over(6,.091,.779)))
    })
    if(edge)cake(s,'rest '+i,V(-1.101*side,.572,1.407),meal)
  }
}



