import {group,cut,soft,petal,board,block,oval,rect,disk,sides,seed,slotted,put,mix,sin,cos,pi,ink,wood,ivory,red,gold,rose,navy,fern,pine,sky,inks,shade,has,patch,trim,leaf} from './paper.js?v=tales12b'
const inside='den cottage hearth hall royal nightRoom salon ball shop workshop kitchen bedroom bakery works loom court christmas loft cauldron'
const night='nightHouse nightRoom night moon dusk blizzard storm lantern workshop roof deep cauldron christmas'
const wet='pond spring stream well reeds lake falls'
const sea='reef palace ocean deep storm deck'
const houses='house castle mill wall farm nightHouse gate steps candy barn village hanok hut factory temple tower straw timber brick thorns'
const snow='snow blizzard roof ice'
function windowPane(p,x,y,z,w,c,lit){
  const a=group(p,x,y,z)
  const arch=soft([[-.5,0],[.5,0],[.5,1],[.292,1.29],[0,1.39],[-.292,1.29],[-.5,1]],1)
  patch(a,0,0,0,arch,c)
  patch(a,0,.063,.035,arch,lit?gold:inks.teal,(o,a,r,l)=>{
    for(let i=0;i<7;i++)l('#fcf3d746',.042,[-.5,i*.286],[.5,i*.286+.495])
  }).scale.set(.834,.879,1)
  trim(a,0,.615,.064,.052,1.088,ivory);trim(a,0,.68,.068,.873,.056,ivory)
  trim(a,0,.007,.066,1.18,.117,c)
  a.scale.setScalar(w)
}
function tree(p,r,col,conifer,bloom){
  const g=group(p)
  const trunk=soft([[-.28,0],[-.142,.65],[-.174,1.06],[-.575,1.694],[-.461,1.693],[-.037,1.28],[.027,2.094],[.139,2.095],[.131,1.12],[.464,1.49],[.547,1.482],[.179,.795],[.265,0]],1)
  put(g,slotted(trunk,wood,(o,a,r,l)=>{l('#bc7949',.033,[-.074,.102],[-.039,.529],[-.062,.827])}))
  const n=conifer?3:2
  for(let j=0;j<n;j++){
    const w=(conifer?1:.998)-.163*j
    const pts=conifer?soft([[-w,0],[-.57,.63],[0,1.66],[.73,.51],[w,0],[.46,.136],[0,-.099],[-.46,.095]],1):petal(7,0,.71,w,.911,.06)
    const marks=Array.from({length:25},()=>[(r()-.5)*1.61*w,.015+r()*1.501,r()*pi])
    put(g,slotted(pts,j?col:shade(col,.76),(o,a,rr,l)=>{
      marks.forEach(([x,y,ang],i)=>{o(i%3?shade(col,1.26):shade(col),x,y,.064,.149,ang)
        if(bloom&&i%4===0){o(rose,x,y,.088);o(ivory,x,y,.036)}})
    }),j*.047,(conifer?.811:1.358)+j*.621,0)
  }
  return g
}
function house(p,k,c,r){
  const tower=k==='tower',fort=has(k,'castle gate steps thorns'),korean=has(k,'hanok hut temple')
  const roof=korean?pine:k==='candy'?rose:k==='straw'?gold:fort?c:inks.brick
  const w=tower?2.24:3.76,h=tower?4.47:2.209,d=2.27
  const g=group(p)
  block(g,0,0,0,w,h,d,k==='brick'?inks.brick:k==='timber'?inks.oat:k==='straw'?'#e8c262':'#ffe0ac',(o,a,r,l)=>{
    for(let j=0;j<15;j++){
      const y=.254*j
      if(k==='straw'){l('#b27732',.035,[y-w/2,0],[y-w/2+.201,h]);continue}
      l('#9357335e',.024,[-w/2,y],[w/2,y])
      if(k!=='timber')for(let x=-w/2+(j%2)*.346;x<w/2;x+=.73)l('#f4d5a5a0',.028,[x,y],[x,y+.254])
    }
  })
  const slope=korean?.61:1.032
  for(const s of sides){
    patch(g,s*w/2,h,0,[[-d/2,0],[d/2,0],[0,slope]],'#f9c280',null,s*pi/2)
    const panel=board(g,0,h-.119,s*(d/2+.227),w+.506,Math.hypot(d/2+.227,slope+.119),roof,(o,a,r,l)=>{
      for(let j=0;j<9;j++)for(let i=-5;i<=5;i++){
        const x=(i+.5*(j%2))*.486,y=j*.275
        o(shade(roof),x,y,.25,.18);o(roof,x,y+.045,.247,.178)
        if(k==='candy')o([red,ivory,gold][j%3],x,y,.095)
      }
    });panel.rotation.x=-s*Math.atan2(d/2+.227,slope+.119)
    trim(g,0,h-.127,s*(d/2+.237),w+.56,.119,korean?red:wood)
  }
  trim(g,0,h+slope,0,w+.66,.114,shade(roof))
  if(!tower){
    const door=patch(g,0,0,d/2+.029,soft([[-.5,0],[.5,0],[.5,1.38],[0,1.74],[-.5,1.38]],1),korean?red:wood,(o,a,r)=>{
      for(let i=0;i<5;i++)r('#542819',-.466+i*.19,0,.018,1.57)
      for(let i=0;i<2;i++)r('#c58751',-.48,.28+i*.894,.98,.061)
      o(gold,.33,.721,.061)
    })
    for(const s of sides){
      windowPane(g,s*1.154,.739,d/2+.018,.72,wood,k==='nightHouse')
      block(g,s*1.15,.581,d/2+.112,.978,.21,.202,roof)
      for(let j=0;j<5;j++)disk(g,s*1.15+(j-2)*.172,.834+.071*r(),d/2+.134,.093,.084,[rose,red,ivory][j%3])
    }
    if(fort)for(const s of sides){
      block(g,2.06*s,0,0,1.22,3.431,1.609,ivory)
      patch(g,2.06*s,3.407,.836,[[-.851,0],[0,1.374],[.851,0]],c)
      windowPane(g,2.06*s,2,.841,.604,wood)
    }
  }else windowPane(g,0,2.632,d/2+.032,1.117,wood)
  if(k==='mill'){
    const blades=group(g,0,2.67,1.623)
    for(let i=0;i<4;i++){
      const wing=group(blades);wing.rotation.z=i*pi/2
      board(wing,0,.179,0,.344,1.485,ivory,(o,a,r)=>{for(let j=0;j<8;j++)r(wood,-.186,j*.2,.38,.025)})
    }
    disk(blades,0,0,.071,.158,.158,wood);g.userData.blades=blades
  }
  if(k==='factory'||k==='brick')block(g,1.096,h,-.31,.49,2.14,.586,wood)
  return g
}
function room(p,c,lit,k){
  const g=group(p),royal=has(k,'ball royal hall court'),shop=has(k,'shop workshop works loom den cauldron')
  board(g,0,0,-3.89,24,10,lit?'#84617b':royal?'#ebba8d':'#f7ce91',(o,a,r)=>{
    for(let x=-12;x<12;x+=.394){r('#fff2d22e',x,0,.189,8);for(let j=0;j<10;j++)o('#9354443b',x,j*.584,.043,.08,.43)}
    r(wood,-12,0,24,.667);r(gold,-12,.635,24,.05)
  })
  for(const s of sides){
    const x=s*3.426
    block(g,x*1.58,0,-3.861,.327,6.711,.785,wood)
    windowPane(g,x,.93,-3.824,1.722,wood,!lit)
    for(const i of sides){
      const curtain=group(g,x+i*.906,1.016,-3.65)
      curtain.scale.x=i
      patch(curtain,0,0,0,soft([[-.217,0],[-.058,.747],[-.505,2.48],[.303,2.48],[.176,.738],[.343,0]],1),c,(o,a,r,l)=>{
        for(let j=0;j<3;j++)l('#ffffff43',.044,[-.127+.13*j,0],[.038,.764],[-.368+j*.27,2.37])
        r(gold,-.25,.685,.56,.128)
      })
    }
  }
  if(shop||has(k,'kitchen bakery hearth cottage')){
    for(let j=0;j<2;j++){
      block(g,0,1.71+j*.817,-3.511,3.398,.155,.521,wood)
      for(let i=0;i<6;i++){
        const x=(i-2.5)*.513
        const b=group(g,x,1.874+j*.817,-3.415)
        patch(b,0,0,0,soft([[-.154,0],[.154,0],[.203,.293],[.102,.413],[.097,.535],[-.096,.535],[-.105,.401],[-.204,.316]]),[c,ivory,ink,red,inks.teal][(i+j)%5],(o,a,r)=>r(gold,-.2,.173,.4,.078))
      }
    }
  }else{
    disk(g,0,2.445,-3.768,.61,.611,wood)
    disk(g,0,2.445,-3.73,.521,.521,ivory,(o,a,r,l)=>{for(let j=0;j<12;j++)o(wood,.421*sin(j*pi/6),.421*cos(j*pi/6),.026);l(wood,.044,[-.23,.178],[0,0],[.292,.158])})
  }
  if(k==='christmas')tree(g,seed(46),pine,true,true).position.set(-3.682,0,-2.084)
  return g
}
export function scenery(H,b){
  const root=group(H.scene),[main,accent]=b.inks.map(i=>inks[i])
  const lib=new Map(),rng=seed(482+main.charCodeAt(3)*81)
  const get=(key,make)=>{
    if(!lib.has(key))lib.set(key,make())
    const obj=lib.get(key);obj.visible=true;return obj
  }
  const floor=(color,indoor)=>get('floor'+color,()=>{
    const m=board(root,0,.02,13,36,32,color,(o,a,r,l)=>{
      if(indoor)for(let i=0;i<32;i++){
        r('#98653866',-18,i,36,.037)
        for(let j=0;j<11;j++)r('#97664659',-18+j*3.7+(i%2)*1.85,i,.029,1)
      }
    })
    m.rotation.x=-pi/2;return m
  })
  const motions=[]
  let facade
  function open(page,idx,lights){
    const k=page.place,indoor=has(k,inside),dark=has(k,night),cold=has(k,snow),water=has(k,sea),air=k==='cloud'||k==='sunrise'
    const field=k==='savanna'||k==='field'||k==='amber'
    for(const obj of lib.values())obj.visible=false
    motions.length=0;facade=null
    H.scene.background.set(dark?'#41517a':water?'#86c6ce':k==='sunrise'?'#ffcc91':'#b3deee')
    lights.key.color.set(dark?'#bdc9f6':'#ffeac9')
    lights.key.intensity=dark?2.35:3.06
    floor(indoor?'#d6a46e':cold?'#e7e8de':water?'#6db7c4':air?'#c6dfee':k==='beach'?'#f2cc8b':field?'#cfb15d':dark?'#648378':'#afbf66',indoor)
    if(!indoor){
      const tint=dark?'#46537d':water?'#81c8d3':k==='sunrise'?'#ffd39f':'#b3dff0'
      get('sky'+tint,()=>board(root,0,-1,-10.14,48,26,tint))
    }
    if(indoor){
      get('room'+k,()=>room(root,accent,dark,k))
      get('rug',()=>{
        const m=patch(root,0,.05,0,oval(0,0,4.513,2.029),main,(o)=>{o(gold,0,0,4.32,1.938);o(ink,0,0,4.26,1.863);o(main,0,0,4.19,1.798)},0,65)
        m.rotation.x=-pi/2;return m
      })
    }else{
      const bg=get('hills'+[dark,water,cold,air,field],()=>{
        const g=group(root)
        for(let j=0;j<3;j++){
          const col=(air?[ivory,'#f3dfc9','#d0eff4']:cold?['#8daac1','#c1d4d4','#f0e6dd']:water?['#398396','#54a8af','#6ebbc3']:dark?['#52548a','#33436d','#325655']:field?['#c38b52','#d59f57','#e3bc67']:['#659e8c','#97b268','#89a852'])[j]
          const pts=Array.from({length:49},(_,i)=>[i*.636-15,2.85-.61*j+.683*cos(i*.46+j*3)+.37*sin(i*.72)+.18*rng()])
          patch(g,0,0,-9+j*1.74,soft([[-15,-1],...pts,[15,-1]],1),col,null,0,26)
        }
        for(const s of sides){
          const c=group(g,4.71*s,4.397+(s+1)*.429,-7.02)
          for(let i=0;i<3;i++)disk(c,(i-1)*.768,.28*(i%2),i*.025,.907,.422,dark?'#9ca3bf':ivory)
        }
        if(dark)disk(g,2.463,4.09,-7.617,.471,.477,ivory)
        return g
      })
      bg.position.x=sin(idx)*1.9
      if(!air&&!water&&!has(k,wet)){
        get('path',()=>{
          const m=patch(root,0,.046,.09,soft([[-10,-1.273],[-4,-.95],[0,-1.486],[6,-1.01],[10,-2.21],[10,.86],[5,1.497],[0,1.064],[-5,1.893],[-10,2.498]]),'#e9c78a',(o)=>{for(let j=0;j<95;j++)o(j%2?'#fce2a7':'#d0a561',rng()*18-9,rng()*2.56-1.28,.045+.047*rng(),.033)},0,41)
          m.rotation.x=-pi/2;return m
        })
      }
      if(has(k,wet)||k==='beach'){
        get('pool',()=>{
          const m=patch(root,0,.053,0,soft(oval(0,0,5.778,2.398,22).map(([x,y])=>[x,y+rng()*.79])),'#78bfca',(o,a,r)=>{for(let j=0;j<61;j++)o(j%2?'#b0e6da':'#5ba1b8',rng()*12-6,rng()*5-2,.069+rng()*.372,.026)},0,71)
          m.rotation.x=-pi/2;return m
        }).position.z=has(k,'pond lake')?0:-2.364
      }
      if(!air){
        const trees=get('grove'+[field,water,cold,k==='blossom',k==='pine'],()=>{
          const g=group(root)
          for(let j=0;j<6;j++){
            const col=water?[inks.coral,inks.lilac,inks.teal]:cold?[pine,'#97bcbc',pine]:field?[inks.rust,inks.honey,inks.olive]:[fern,pine,'#96b344']
            const tr=tree(g,rng,col[j%3],cold||k==='pine'||water,k==='blossom')
            tr.scale.setScalar((.735+rng()*.69)*(water?.61:1))
            tr.position.set((j%2?1:-1)*[5.415,6.642,3.771][j>>1],0,[-1.662,-.072,-4.342][j>>1])
            tr.rotation.y=(.198+rng()*.37)*(j%2?1:-1)
          }
          return g
        })
        trees.position.x=.326*cos(idx*1.547)
        const thicket=get('flowers'+[water,field,cold],()=>{
          const g=group(root)
          for(let i=0;i<18;i++){
            const x=(i%2?1:-1)*(3.843+rng()*2.814),z=i<8?2.721+rng()*.84:-1.37-rng()*2.1
            const u=group(g,x,.074,z),a=rng()
            for(let j=0;j<3;j++)patch(u,0,0,j*.034,leaf(.38,.414+a*.591),water?inks.teal:j%2?fern:pine).rotation.z=(j-1)*.624
            patch(u,.086,.376+a*.328,.102,petal(5,0,0,.158,.147,.16),[accent,ivory,rose,gold][i%4],o=>o(gold,0,0,.047))
          }
          return g
        })
        thicket.position.x=.26*sin(idx*1.631)
      }
      if(has(k,houses)){
        facade=get('house'+k,()=>house(root,k,accent,rng))
        facade.position.set(k==='tower'?1.478:k==='straw'||k==='timber'||k==='brick'?1.602:1.495*cos(idx*1.61),.061,-3.36)
        facade.rotation.y=-.108
        if(facade.userData.blades)motions.push(t=>facade.userData.blades.rotation.z=t*.481)
      }
    }
    get('wings'+k,()=>wings(root,b,k,{indoor,air,water,cold,dark}))
    if(cold||has(k,'rain storm blossom')){
      const weather=get('weather'+k,()=>{
        const g=group(root)
        for(let i=0;i<39;i++)disk(g,rng()*14-7,0,rng()*4-3,.031,cold?.029:k==='blossom'?.067:.126,cold?ivory:k==='blossom'?rose:sky)
        return g
      })
      motions.push(t=>weather.children.forEach((m,j)=>{m.position.y=6-(t*(cold?.65:2.84)+j*1.687)%6;m.rotation.z=.28+.217*sin(j+t)}))
    }
  }
  return {open,update(t,rise,collapse){
    for(const fn of motions)fn(t)
    if(facade)facade.rotation.x=-(1-rise)*1.53+collapse*1.557
  }}
}
import {wings} from './details.js?v=tales12b'
