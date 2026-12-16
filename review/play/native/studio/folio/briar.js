import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales28'

const flax='#fff1d3',wine='#b72723',ribbon='#ffd771',spice='#7b411c'
function velvet(g,y,z,w,c,q=.22,h=.065){
  trim(g,0,y,z,w,h,c)
  disk(g,0,y,z+.045,q*.276,q*.261,ribbon)
}
function rosette(g,x,y,z,c,k=1){
  const p=group(g,x,y,z)
  p.scale.setScalar(k)
  for(let j=0;j<6;j++){
    const a=j*pi/3
    disk(p,.07*cos(a),.07*sin(a),0,.072,.049,c).rotation.z=a
  }
  disk(p,0,0,.031,.056,.052,ribbon)
  return p
}
function diadem(h,wrap,small=false){
  const rim=group(h,.041,.411,.052)
  rim.rotation.z=small?-.057:.039
  rim.scale.setScalar(small?.887:1.114)
  wrap(rim,'gold circlet','#ec9e21',[[-.041,.202,.137,.077],[.061,.231,.158,.088]])
  patch(rim,0,0,.169,[[-.207,-.038],[-.252,.132],[-.143,.077],[-.109,.183],[-.041,.112],[.012,.215],[.088,.113],[.171,.187],[.172,.071],[.259,.137],[.21,-.037]],gold,(o,a,r,l)=>{
    l('#fff0a5',.014,[-.191,-.007],[.18,-.007])
    o('#ffd576',0,.062,.048,.037)
  })
  return rim
}
function plait(p,hair,lace){
  const parts=[]
  for(let j=0;j<7;j++){
    const q=group(p,.021*sin(3.141*j+1.328),-.076*j,.017)
    disk(q,0,0,0,.076,.103,j%2?hair:shade(hair,1.126),(o,a,r,l)=>l('#ffd4735f',.011,[-.026,-.026],[.018,.064])).rotation.z=j%2?-.423:.415
    parts.push(q)
  }
  trim(p,0,-.494,.081,.121,.044,lace)
  disk(p,0,-.584,0,.071,.088,hair)
  return p
}

function cap(h,c,edge,wrap,name){
  const peak=group(h,0,.322,.049)
  const lean={fred:-.128,forange:.102,fyellow:.127,fgreen:-.039,fblue:.066,fpurple:.104,young:-.151}[name]
  peak.rotation.z=lean
  wrap(peak,'pointed hat',c,[[-.023,.373,.227,.137],[.126,.296,.202,.117],[.608,.008,.01,.003]])
  wrap(peak,'band',shade(c,.707),[[-.014,.379,.24,.152],[.041,.358,.224,.134]])
  if(name==='fblue')patch(peak,.009,.174,.201,petal(5,0,0,.106,.096,.126),edge)
  if(name==='fpurple')for(const d of sides)rosette(peak,d*.193,.029,.186,edge,.297)
}
function fairyLocks(h,wrap,hair,name,c){
  if(name==='forange'){
    for(const d of sides){
      const braid=plait(group(h,d*.338,-.128,.143),hair,c)
      braid.rotation.z=d*.095
    }
  }else if(name==='fyellow'||name==='fpurple'){
    const d=name==='fyellow'?-1:1
    const knot=group(h,d*.416,-.163,-.111)
    knot.rotation.z=d*.395
    disk(knot,0,0,0,.196,.177,hair)
    if(name==='fpurple'){
      disk(knot,0,-.133,0,.105,.22,hair)
      trim(knot,0,.005,.094,.24,.048,c)
    }
  }else if(name==='fgreen'){
    for(const d of sides)wrap(h,'long black hair',hair,[[-.773,.081,.036,.027,d*.441,-.176],[-.392,.137,.128,.064,.361*d,-.136],[.121,.132,.17,.094,.336*d,-.06]])
  }else for(const d of sides){
    wrap(h,'short bob',hair,[[-.313,.039,.076,.031,.283*d,-.099],[-.202,.155,.164,.112,.345*d,-.097],[.119,.13,.156,.067,.329*d,-.081]])
    if(name!=='fred')for(let i=0;i<(name==='fblue'?5:2);i++){
      const lock=group(h,d*(.39+.048*cos(i*3.21)),.072-i*.131,-.022-.01*i)
      disk(lock,0,0,0,.126,.137,hair)
      disk(lock,.03*d,-.013,.033,.089,.064,shade(hair,1.174))
    }
  }
}
function apron(g,wrap,c,edge){
  wrap(g,'linen',edge,[[.378,.336,.218,.091],[.674,.277,.197,.072],[.831,.234,.18,.071]])
  patch(g,0,0,.18,[[-.143,.732],[-.117,1.027],[.121,1.027],[.141,.732]],edge)
  for(const d of sides){
    trim(g,d*.137,1.034,.178,.041,.216,edge,d*-.211)
    disk(g,d*.117,.967,.196,.021,.021,c)
  }
  trim(g,0,.453,.229,.551,.031,shade(edge,.754))
}
function epaulets(body,c){
  for(const d of sides){
    disk(body,.232*d,1.117,.131,.112,.048,c).rotation.z=-.238*d
    for(let i=0;i<4;i++)trim(body,(.17+.037*i)*d,1.068-.008*i,.143,.023,.067,gold,.121*d)
  }
}
export function briarCostume({head:h,body,wrap,limbs},spec,v,hair){
  const {name,kind:k}=spec,{c,edge}=v
  if(k==='fairy'){
    cap(h,c,edge,wrap,name)
    fairyLocks(h,wrap,hair,name,c)
    velvet(body,.777,.166,.461,edge)
    for(const d of sides){
      disk(body,.083*d,1.094,.178,.127,.066,edge).rotation.z=d*.517
      const arm=limbs[d>0?1:0].arm
      wrap(arm.joint,'bell sleeve',c,[[-.232,.104,.102,.061],[-.037,.066,.066,.033]])
      wrap(arm.joint,'embroidered hem',edge,[[-.237,.109,.103,.062],[-.21,.102,.099,.061]])
    }
  }
  if(name==='princess'){
    diadem(h,wrap,true)
    const braid=plait(group(h,-.328,-.149,.136),hair,rose)
    braid.scale.setScalar(1.164)
    for(const d of sides)disk(body,d*.111,1.09,.181,.116,.079,flax).rotation.z=d*.461
    velvet(body,.81,.174,.466,flax)
    h.userData.style=(t,o)=>{
      braid.rotation.z=.138+.041*sin(4.2*t)+.184*o.lean-.36*o.sleep
      braid.rotation.x=-.153-.188*o.sleep
      braid.rotation.y=-.297*o.yaw
    }
  }
  if(name==='old'||name==='queen'){
    const silver=name==='old'
    wrap(h,'braided bun',hair,[[.281,.237,.168,.081,.023,-.071],[.514,.267,.189,.09,.03,-.092],[.663,.16,.15,.07,.055,-.099],[.688,.039,.081,.028,.064,-.084]])
    for(const d of sides){
      disk(h,d*.277,.222,.176,.201,.096,hair).rotation.z=-.647*d
      if(!silver)disk(h,d*.381,-.163,.022,.03,.053,flax)
    }
    if(silver){
      for(const d of sides){
        wrap(body,'cloak',shade(c,.826),[[.206,.133,.161,.073,d*.286,.028],[.531,.117,.159,.073,d*.246,.005],[.993,.107,.164,.054,d*.209,.018],[1.147,.094,.108,.054,d*.113,.016]])
        disk(h,.381*d,-.091,-.091,.097,.19,hair)
      }
      patch(body,0,0,.186,[[-.112,1.079],[.117,1.079],[.261,.327],[-.242,.328]],flax)
      wrap(body,'fur collar',c,[[1.011,.292,.163,.089],[1.151,.214,.144,.054]])
      disk(body,0,1.057,.192,.049,.056,gold)
    }else{
      const crown=diadem(h,wrap,true)
      crown.position.y=.558
      velvet(body,.823,.177,.436,gold)
      for(const d of sides)disk(h,.326*d,-.133,-.154,.127,.151,hair)
      rosette(body,.031,1.067,.19,flax,.434)
    }
  }
  if(name==='king'||name==='prince'){
    const ruler=name==='king'
    const crown=diadem(h,wrap,!ruler)
    if(!ruler)crown.rotation.z=.157
    wrap(body,'tunic',c,[[.383,.338,.212,.104],[.812,.233,.169,.082]])
    wrap(body,'gold braid',gold,[[.381,.344,.218,.12],[.419,.341,.217,.106]])
    velvet(body,.799,.193,.477,gold,.377,.087)
    if(ruler){
      wrap(body,'mantle',wine,[[.354,.481,.104,.057,0,-.251],[.896,.349,.079,.035,0,-.211],[1.114,.267,.101,.051,0,-.118]])
      for(const d of sides){
        patch(body,0,0,.133,[[.104*d,1.168],[.301*d,1.114],[.393*d,.311],[.309*d,.294],[.201*d,.996]],wine,null,.342*d)
        disk(body,.159*d,1.092,.177,.212,.089,wine).rotation.z=.195*d
        for(let j=0;j<3;j++)disk(h,d*(.151+.111*j),.366-.057*j,.097,.139,.12,hair)
      }
      disk(body,0,1.041,.198,.093,.067,gold)
    }else{
      epaulets(body,ribbon)
      for(const d of sides){
        trim(body,d*.023,.959,.176,.016,.237,gold)
        patch(h,d*.361,.245,.113,soft([[-.018*d,.133],[.194*d,-.062],[.102*d,-.03],[.071*d,-.119],[-.022*d,-.096]]),hair)
      }
    }
  }
  if(name==='grandpa'){
    for(const d of sides){
      patch(body,0,0,.196,[[.05*d,.623],[.067*d,.96],[.163*d,1.167],[.244*d,1.049],[.222*d,.583]],spice)
      for(let i=0;i<3;i++)disk(body,.118*d,.68+i*.107,.222,.019,.021,gold)
    }
    for(const d of sides)disk(h,d*.254,-.198,.135,.131,.126,flax)
  }
  if(name==='granny'){
    wrap(body,'lace blouse','#784320',[[.656,.237,.163,.081],[1.093,.275,.167,.077],[1.171,.127,.119,.048]])
    velvet(body,.713,.166,.468,c)
  }
  if(name==='kid'||name==='cook'){
    apron(body,wrap,c,flax)
    wrap(h,'chef hat',flax,[[.302,.424,.239,.156],[.488,.39,.257,.169]])
    for(let j=-2;j<=2;j++)disk(h,.148*j,.561-.031*Math.abs(j),.044,.189,.171,flax)
    if(name==='cook')for(const d of sides)disk(h,d*.096,-.133,.236,.122,.058,hair).rotation.z=.15*d
  }
  if(name==='maid'){
    wrap(h,'cap',flax,[[.187,.454,.274,.109],[.373,.398,.224,.092],[.549,.217,.121,.066]])
    for(let j=-2;j<=2;j++)disk(h,.144*j,.373-.021*j*j,.157,.112,.067,flax)
    patch(body,0,0,.176,[[-.13,.74],[-.097,1.022],[.107,1.022],[.129,.742]],flax)
  }
  if(name==='guarda'||name==='guardb'){
    wrap(h,'helmet',flax,[[.102,.458,.282,.109],[.317,.404,.26,.121],[.472,.243,.196,.076],[.553,.076,.123,.066]])
    wrap(h,'brass',gold,[[.103,.468,.29,.117],[.149,.457,.289,.116]])
    trim(h,0,.334,.263,.057,.436,gold)
    for(const d of sides)disk(h,.413*d,.017,.075,.068,.098,gold)
    for(let j=-2;j<=2;j++)disk(h,.057*j,.632+.073*cos(j),.012,.062,.154,name==='guarda'?wine:gold).rotation.z=-.252*j
    if(name==='guarda')for(const d of sides)disk(h,d*.092,-.142,.231,.113,.051,hair).rotation.z=.23*d
    epaulets(body,flax)
    velvet(body,.799,.188,.486,gold)
    wrap(body,'doublet',c,[[.477,.325,.194,.074],[.793,.22,.163,.076]])
    wrap(body,'trim',gold,[[.458,.331,.206,.083],[.487,.329,.201,.078]])
  }
}
