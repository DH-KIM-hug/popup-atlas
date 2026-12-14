// Colour separations and costume pieces taken from the character studies
// in tools/native/cutbook/figures.txt. A costume belongs to a story and role.
import {group,soft,disk,patch,trim,sides,ink,wood,gold,ivory,navy,red,rose,inks,shade,has,sin,cos,pi,petal} from './paper.js?v=tales6'
const swatch={
  'cinderella.step':['#50253b','#553227','#dfc6ac'],
  'cinderella.fairy':['#a98dc9','#f9e4ce','#faf0d4'],
  'cinderella.cind':['#87786c','#75452c','#eddece','#ffcf9c'],
  'cinderella.gown':['#adcfee','#75452c','#e9f2ff','#ffdcb5'],
  'cinderella.sisa':['#ec7889','#ae5532','#ffe9c7'],
  'cinderella.sisb':['#e6ab37','#372728','#fff0c4'],
  'cinderella.prince':['#234e85','#623727','#fed876','#f7deb0'],
  'bremen.miller':['#f2dba9','#544038','#edd6ae','#67452c'],
  'bremen.boss':['#cd2828','#2e2123','#f8ecd7','#2e2123'],
  'witch_candy.kid':['#59307a','#4b2820','#f3af35','#fff1ca'],
  'witch_candy.witch':['#562870','#43baa3','#eda738','#ffe6ab'],
  'goldilocks.goldi':['#cf2830','#ffbf39','#fff1ce','#fff1d6'],
  'kkultteok.nuna':['#2f835c','#392527','#fff1cf','#28538f'],
  'kkultteok.oppa':['#51b4df','#322329','#ffd74c','#51b4df'],
  'kkultteok.agi':['#fff2da','#392727','#f4c744','#ecbd53'],
  'turnip.grandpa':['#235639','#f6ecda','#dd9a31','#673b2b'],
  'turnip.grandma':['#d96821','#bcb5a9','#fff0ce','#f6dfc4'],
  'turnip.girl':['#cf3034','#583323','#dc392e','#ffedda'],
  'frog_prince.prin':['#f7cb33','#edb928','#fff3c9'],
  'frog_prince.prince':['#203c75','#85522a','#f9c451','#fff1c9'],
  'frog_prince.king':['#b62925','#d7d0bc','#eab648'],
  'princess_pea.king':['#754226','#eee6d4','#f9e8c8'],
  'princess_pea.queen':['#ae2929','#e5dacc','#faeaca'],
  'unicorn.kid':['#ed8092','#563328','#ffcf64'],
  'snow_white.snow':['#fff0ce','#2e2631','#87bad0'],
  'snow_white.hunter':['#315733','#754328','#b78b4b'],
  'sunmoon.girl':['#eca3b0','#41252c','#bb4861'],
  'sunmoon.boy':['#396698','#302639','#f3ddbf','#ffe5bb'],
  'sunmoon.mom':['#584246','#3f2a23','#bd4656'],
  'kongjwi.kong':['#fbca59','#302329','#fff0ca'],
  'kongjwi.step':['#6e2048','#272132','#cf9251'],
  'heungbu.nwife':['#283f7a','#242033','#ad2c59'],
  'heungbu.heung':['#ebd7b1','#362727','#fff0cb','#b88f61'],
  'magic_jar.wife':['#557bad','#2f241f','#ddb186'],
  'magpie.wife':['#253458','#251f22','#fbebc9'],
  'magpie.sch':['#6d9ed1','#241d21','#ffebcf','#537eb6'],
  'patjuk.halmi':['#2a4e9b','#bab2a4','#e4a939'],
  'gingerbread.grandpa':['#345638','#efeadc','#e4b060','#60402b'],
  'gingerbread.granny':['#80237c','#e9e3d7','#80b5cb'],
  'gingerbread.threshb':['#ce8726','#643a26','#1351a0'],
  'beauty_beast.belle':['#276041','#6c3f28','#fff1d5'],
  'beauty_beast.father':['#704329','#b5a69b','#f5dfbb','#62412e'],
  'little_mermaid.lady':['#e38183','#985033','#ffefdc'],
  'little_mermaid.witch':['#34314f','#d7e5d7','#4d7e6d'],
  'night_before.father':['#7392b3','#48251d','#faecd6','#809dba'],
  'nutcracker.clara':['#995576','#71321c','#edab83'],
  'nutcracker.prince':['#ae3723','#553623','#f3c252'],
  'elves_shoemaker.shoe':['#366436','#98613e','#f8dcac','#705641'],
  'elves_shoemaker.elfa':['#c5b39b','#f8bc32','#c5b39b','#ffcea1'],
  'elves_shoemaker.elfb':['#c5b39b','#944319','#c5b39b','#ffcea1'],
  'elves_shoemaker.custa':['#285ab0','#85502f','#e6ce94','#5b4636'],
  'elves_shoemaker.custb':['#dc8e73','#82401b','#f7e1b9'],
  'elves_shoemaker.custc':['#25462d','#fff0d6','#e3c07b','#684e38'],
  'elves_shoemaker.wife':['#247975','#863d21','#fce5bf'],
  'hansel.hans':['#4784a7','#c9853e','#fbe4b8','#82512a'],
  'rapunzel.rap':['#abba4c','#efbd32','#fff2c9'],
  'rapunzel.gothel':['#224839','#aba69e','#5f361d'],
  'sleeping_beauty.king':['#f2e3bf','#6a3623','#ce9929'],
  'sleeping_beauty.queen':['#1e3672','#663920','#e0ba4c'],
  'sleeping_beauty.prince':['#246044','#563122','#e9bf50'],
  'sleeping_beauty.old':['#bcb39e','#ebe6dd','#f8ebca'],
  'sun_wind.man':['#b73620','#33251d','#8d9b54','#573323']
}
export function wardrobe(spec){
  const {id,name,kind:k}=spec,who=id+'.'+name
  const [color,hair,edge,hose]=swatch[who]||[]
  const crown=has(k,'king royal prince lady')&&name!=='gown'&&name!=='old'&&name!=='gothel'&&name!=='step'
  const hat=has(who,'turnip.grandpa beauty_beast.father sun_wind.man ugly_duckling.farmer magic_jar.farmer hansel.father snow_white.hunter sleeping_beauty.grandpa elves_shoemaker.custa elves_shoemaker.custc')
  const kerchief=has(who,'bremen.brown turnip.grandma elves_shoemaker.wife bremen.boss bremen.robber sleeping_beauty.granny')
  const plait=has(who,'frog_prince.prin hansel.gret sleeping_beauty.princess kongjwi.kong')
  const shorts=id==='kkultteok'||who==='hansel.hans'
  return {c:color||inks[spec.color],hair,edge,hose,crown,hat,kerchief,plait,shorts,who}
}
function bow(h,x,y,z,c,r=1){
  const g=group(h,x,y,z);g.scale.setScalar(r)
  for(const s of sides){
    patch(g,0,0,0,soft([[0,0],[s*.15,.093],[s*.132,-.084]],1),c)
    trim(g,.06*s,-.092,-.023,.06,.184,c,.45*s)
  }
  disk(g,0,0,.024,.04,.046,c)
}
export function finishDoll({head:h,body,wrap,limbs},spec,v,locks){
  const {name,id,kind:k}=spec,{c,edge,who,plait,hat,kerchief}=v
  if(hat){
    const flat=who==='turnip.grandpa'||who==='elves_shoemaker.custc'
    const a=group(h,0,.374,.007),straw=has(who,'magic_jar.farmer ugly_duckling.farmer sun_wind.man sleeping_beauty.grandpa')
    const felt=flat?'#683624':straw?'#dfa552':who==='snow_white.hunter'?c:'#69412b'
    h.userData.hat=a
    a.rotation.z=flat?-.139:-.057
    wrap(a,'hat',felt,[[-.035,.427,.277,.092],[flat?.129:.224,.367,.248,.102],[flat?.207:.245,.239,.191,.089]])
    disk(a,0,-.009,.029,flat?.48:.563,.389,felt).rotation.x=-1.501
    if(!flat)wrap(a,'band',straw?red:shade(felt),[[.016,.428,.284,.098],[.089,.409,.28,.098]])
  }
  if(who==='byeoljubu.sage'){
    const green='#255c46'
    wrap(body,'wind cloak',ivory,[[.122,.591,.362],[.318,.572,.327],[.892,.347,.224],[1.163,.301,.159]])
    for(const d of sides){
      trim(body,.092*d,.643,.302,.091,1.004,green,-.113*d)
      disk(h,d*.329,-.149,-.052,.184,.548,ivory).rotation.z=d*.211
      trim(h,d*.154,.093,.31,.172,.045,ivory,.193*d)
      const tuft=patch(h,d*.071,-.192,.348,soft([[-.198,.031],[.061,.107],[.189,-.073],[.006,-.818],[-.198,-.317]],1),ivory)
      tuft.rotation.z=.177*d
    }
    disk(h,0,.458,.052,.222,.191,ivory)
    for(let j=-4;j<=4;j++)disk(h,0,.438,.245,.037,.193,green).rotation.z=j*.364
  }
  if(who==='bremen.miller'){
    wrap(h,'cap',ivory,[[.305,.451,.319,.172],[.449,.468,.337,.213],[.536,.342,.278,.151],[.591,.176,.147,.141]])
    wrap(h,'brim','#ebd0a9',[[.244,.457,.348,.142],[.341,.47,.361,.181]])
    wrap(body,'flour apron','#b57e4b',[[.471,.324,.225,.14],[.746,.356,.264,.141],[.967,.257,.196,.122]])
    for(const d of sides){
      trim(body,d*.176,.994,.195,.063,.315,'#b57e4b',d*-.145)
      disk(body,d*.174,.953,.212,.028,.029,wood)
    }
  }
  if(id==='bremen'&&k==='bandit'){
    wrap(body,'sweater',c,[[.536,.241,.184,.082],[.694,.369,.271,.163],[.916,.339,.226,.167],[1.073,.283,.164,.104]])
    for(const [y,w,d] of [[.693,.371,.274],[.866,.351,.249],[1.019,.322,.205]]){
      wrap(body,'stripe',ivory,[[y-.026,w,d,.141],[y+.043,w-.013,d-.011,.139]])
    }
    wrap(body,'belt',ink,[[.542,.313,.233,.106],[.643,.361,.261,.125]])
    trim(body,0,.594,.285,.141,.085,gold)
    trim(body,0,.594,.309,.091,.044,ink)
    const knot=group(h,-.37,.291,.076)
    for(const d of sides)disk(knot,-.073,.027+d*.067,.071,.149,.055,red).rotation.z=-d*.457
  }
  if(id==='cinderella'){
    if(name==='gown'||name==='step'||name==='fairy'){
      const bun=group(h,name==='gown'?-.146:0,.391,-.088)
      for(let i=-2;i<=2;i++)disk(bun,i*.083,.058-.017*i*i,.021*i,.129,.177,locks).rotation.z=i*.521
      if(name==='gown')trim(bun,0,-.026,.156,.476,.046,'#b2d1df',.094)
    }
    if(name==='cind'){
      const pony=group(h,-.271,-.156,-.197)
      patch(pony,0,0,0,soft([[-.13,.184],[-.1,-.227],[-.378,-.56],[-.092,-.473],[-.166,-.697],[.12,-.528],[.164,-.291],[.069,.132]],1),locks)
      bow(pony,-.081,-.145,.087,ivory,.718)
      for(const d of sides)trim(body,d*.149,1.035,.192,.069,.277,ivory,d*-.252)
      trim(body,0,.946,.207,.346,.226,ivory)
    }
    if(name==='sisa'||name==='sisb'){
      const first=name==='sisa'
      for(const d of first?sides:[1]){
        const p=group(h,d*.404,.154,-.141)
        if(first)for(let j=0;j<7;j++)disk(p,d*(.104+.073*cos(j*2.518)),.117-.083*j,j*.024,.134,.144,locks).rotation.z=d*.588
        else patch(p,0,0,0,soft([[-.071,.148],[.16,.229],[.247,.06],[.171,-.321],[.302,-.522],[.068,-.381],[-.049,-.239],[.089,-.038]],1),locks)
        if(!first||d<0)bow(p,.078*d,.184,.162,c,.88)
      }
    }
    if(name==='fairy'){
      for(const d of sides){
        trim(body,d*.232,.857,.116,.123,.574,'#9579b3',-d*.291)
        disk(body,d*.166,1.173,.117,.221,.112,'#9678bc').rotation.z=-d*.352
      }
      bow(body,0,1.153,.226,'#8465a6')
    }
    if(name==='prince'){
      for(const d of sides){
        trim(body,d*.146,.864,.221,.032,.391,gold)
        disk(body,d*.235,1.148,.077,.106,.052,gold)
        for(let j=0;j<3;j++){
          disk(body,d*.209,.793+.103*j,.213,.024,.026,gold)
          trim(body,d*(.194+j*.037),1.097,.141,.023,.13,gold,-.234*d)
        }
      }
      bow(body,0,1.031,.253,ivory,.712)
    }
  }
  if(who==='beauty_beast.sisa'){
    disk(h,.083,.394,-.083,.214,.233,locks)
    for(let j=0;j<5;j++)disk(h,-.206+j*.122,.376+.034*sin(j),.141,.073,.099,locks)
  }
  if(who==='beauty_beast.sisb'){
    for(const d of sides)for(let j=0;j<3;j++){
      disk(h,d*(.36+.084*j),.024-.089*j,.076,.134,.129,locks)
      disk(h,d*(.39+.079*j),.056-.09*j,.142,.068,.047,shade(locks,1.496))
    }
  }
  if(who==='beauty_beast.belle'){
    const pony=group(h,-.291,-.134,-.129)
    for(let j=0;j<4;j++)disk(pony,-.112-.019*j,-.126*j,-.089,.142,.169,locks)
    bow(pony,-.141,-.076,.165,gold,.941)
  }
  if(who==='beauty_beast.father'){
    for(const d of sides){
      trim(body,d*.259,.591,.071,.198,1.007,c,d*.142)
      trim(body,d*.159,1.017,.19,.103,.293,ivory,-d*.463)
    }
    trim(body,0,.827,.184,.293,.375,'#78784a')
    for(let j=0;j<3;j++)disk(body,0,.746+j*.103,.221,.023,.024,wood)
    patch(h,0,-.223,.078,petal(9,0,0,.296,.183,.068),locks)
  }
  if(who==='frog_prince.prince'||who==='frog_prince.king'){
    const male=who==='frog_prince.prince'
    const color=male?'#256245':'#b13723'
    wrap(body,'court mantle',color,[[.261,.459,.161,.049,0,-.331],[.313,.455,.163,.093,0,-.309],[.835,.311,.137,.056,0,-.204],[1.154,.279,.104,.062,0,-.073]])
    for(const d of sides){
      disk(body,.189*d,1.146,.106,.17,.101,male?color:ivory).rotation.z=-.231*d
      disk(body,.138*d,1.116,.228,.051,.052,gold)
      trim(body,.22*d,.853,.186,.033,.51,gold,-d*.141)
    }
    trim(body,0,.791,.231,.461,.067,ivory)
    if(male)trim(body,0,.893,.211,.069,.468,ivory)
    for(const y of [.792,.994])disk(body,0,y,.251,.06,.064,gold)
  }
  if(who==='frog_prince.prin'){
    for(const d of sides)disk(body,.131*d,1.119,.133,.121,.078,ivory).rotation.z=.271*d
    disk(body,0,.86,.206,.218,.044,'#eab232')
  }
  if(who==='beauty_beast.prince'){
    patch(h,0,.409,.023,[[-.212,0],[-.244,.207],[-.114,.101],[0,.249],[.131,.106],[.218,.241],[.194,.001]],gold)
    for(const d of sides)disk(body,.221*d,1.087,.151,.059,.044,gold)
  }
  if(kerchief){
    const scarf=who==='sleeping_beauty.granny'?ivory:red
    wrap(h,'folded scarf',scarf,[[.133,.452,.256,.124],[.34,.404,.245,.118],[.507,.239,.175,.076],[.546,.114,.116,.051]])
    for(const s of sides)disk(h,.392*s,.101,-.054,.113,.337,scarf).rotation.z=s*.248
    bow(h,-.301,-.179,-.208,scarf)
  }
  if(plait){
    const a=group(h,who==='frog_prince.prin'?-.368:.361,-.092,.04)
    if(who==='frog_prince.prin'){a.rotation.z=-.097;a.position.z=.114;a.scale.y=1.352}
    for(let j=0;j<6;j++)disk(a,.021*(j%2),-.075*j,.012*j,.092-j*.004,.085,locks).rotation.z=j%2?.49:-.49
    bow(a,.012,-.405,.107,red,.69)
  }
  if(has(who,'goldilocks.goldi sunmoon.girl')||k==='elf'&&name==='elfb'&&id!=='elves_shoemaker'){
    for(const s of sides){
      disk(h,.435*s,.15,-.045,.181,.206,locks)
      if(who!=='goldilocks.goldi')bow(h,.392*s,.274,.109,rose,.7)
    }
  }
  if(who==='turnip.girl'||who==='patjuk.halmi'){
    disk(h,0,.306,-.304,.236,.239,locks)
    trim(h,0,.322,-.239,.322,.076,edge||red)
  }
  if(has(who,'princess_pea.queen hansel.witch magic_jar.father')){
    for(const s of sides)disk(h,s*.159,-.052,.237,.112,.102,ink,o=>o('#fcd3a4',0,0,.094,.087))
    trim(h,0,-.048,.242,.102,.021,ink)
  }
  if(has(k,'bandit')||has(who,'magic_jar.rich kongjwi.won beauty_beast.father')){
    for(const s of sides)disk(h,.093*s,-.149,.247,.121,.048,k==='bandit'?ink:locks).rotation.z=-.34*s
  }
  if(id==='witch_candy'){
    for(const {leg} of limbs)for(const y of [-.166,-.068,.017]){
      wrap(leg.joint,'candy stripes','#ee8833',[[y,.069,.071,.032],[y+.041,.069,.071,.032]])
    }
    // A separate brim encircles the crown, at a jaunty angle.
    const crown=group(h,0,.334,.015)
    crown.rotation.z=name==='kid'?.146:-.159
    const brim=disk(crown,0,0,0,.658,.462,c)
    brim.rotation.x=-1.482
    wrap(crown,'purple felt',c,[[-.024,.423,.327,.237],[.084,.373,.296,.214],[.274,.299,.229,.172],[.449,.182,.151,.111],[.524,.097,.089,.066]])
    wrap(crown,'satin band',name==='kid'?'#342149':gold,[[.084,.383,.302,.211],[.137,.366,.286,.205]])
    const bend=group(crown,-.017,.444,.014)
    bend.rotation.z=name==='kid'?1.181:1.279
    wrap(bend,'folded hat tip',c,[[-.057,.118,.114,.069],[.057,.158,.121,.081],[.207,.093,.073,.059],[.298,.036,.043,.031]])
    if(name==='kid')patch(crown,0,.228,.286,Array.from({length:10},(_,i)=>{
      const a=i*pi/5,r=i%2?.068:.128
      return [Math.sin(a)*r,Math.cos(a)*r]
    }),gold)
    if(name==='kid'){
      for(const s of sides)patch(body,0,1.14,-.108,soft([[0,.022],[s*.258,-.028],[s*.517,-.432],[s*.293,-.509],[0,-.361]]),c)
      bow(body,0,1.027,.213,'#f18a23',1.21)
      for(const s of sides)disk(h,s*.396,-.19,.024,.124,.199,locks).rotation.z=s*.351
    }else{
      for(let i=-1;i<2;i++)patch(body,.142*i,.833,.221,petal(5,0,0,.071,.071,.333),gold)
    }
  }
  if(who==='goldilocks.goldi'){
    for(const s of sides){
      disk(h,s*.451,-.152,-.018,.195,.191,locks)
      disk(h,s*.301,-.343,-.101,.157,.133,locks)
      disk(h,s*.236,.278,.172,.139,.128,locks)
      disk(h,s*.064,.322,.191,.103,.103,locks)
      disk(body,s*.097,1.092,.169,.098,.083,ivory)
    }
    // The original has one bow above the right curl, not two pigtails.
    bow(h,.362,.307,.259,red,1.284)
    for(const s of sides)disk(h,.431*s,-.101,.107,.176,.191,locks,(o,a,r,l)=>{
      l('#c78b1b',.016,...Array.from({length:32},(_,j)=>[j*.004*Math.cos(.29*j),j*.004*Math.sin(.29*j)]))
    })
  }
  if(who==='witch_candy.witch'){
    for(const s of sides){
      for(let i=0;i<=6;i++){
        const x=.362+.237*Math.sin(.449*i)
        const y=.217-.094*i
        const m=disk(h,s*x,y,.066+.036*(i%2),.163,.159,i%2?'#5fcbb8':'#7cdfbf',(o,a,r,l)=>{
          l('#287c72',.024,...Array.from({length:24},(_,j)=>[j*.0044*Math.cos(j*.388),j*.0044*Math.sin(j*.388)]))
        })
        m.rotation.z=i
      }
      for(let i=0;i<3;i++)disk(h,s*(.116+i*.144),.232-.049*i,.248,.116,.106,'#6bd2bb',(o)=>o('#399d97',-.026,.023,.036))
      disk(body,.104*s,1.093,.187,.117,.117,ivory)
    }
    trim(body,0,.819,.182,.578,.129,'#db7620')
  }
  if(id==='kkultteok'){
    const kid=who==='kkultteok.nuna'
    const stamps=(o,a,r,l)=>{
      for(let j=0;j<4;j++){
        if(kid)r([ivory,gold,navy,c][j],-.24,j*.125,.48,.128)
        for(let i=-1;i<2;i++){
          const x=i*.15,y=j*.124+.056
          if(name==='oppa'){
            o(gold,x,y,.047,.031);r(ink,x-.012,y-.025,.019,.049);o(ivory,x+.021,y+.032,.019,.021)
          }else{
            o(kid?shade(c):navy,x,y,.033,.03)
            for(const s of sides)o(kid?ivory:gold,x+s*.025,y+.031,.015,.018)
          }
        }
      }
    }
    patch(body,0,.596,.169,soft([[-.224,0],[.224,0],[.218,.443],[0,.539],[-.224,.443]],1),c,stamps,0,324)
    for(const l of limbs)wrap(l.leg.base,'pajamas',kid?navy:v.hose,[[-.284,.097,.098,.045],[.016,.106,.105,.046]])
    if(kid)for(const s of sides)disk(h,s*.351,-.083,-.115,.185,.338,locks).rotation.z=.353*s
  }
  if(who==='unicorn.kid'){
    patch(h,0,.47,.341,petal(5,0,0,.099,.095,.41),gold)
    bow(body,0,.919,.224,red,.76)
  }
  if(has(k,'royal fairy prince king')&&edge)disk(body,0,1.022,.204,.048,.061,gold,o=>o('#8dcac5',0,0,.029,.04))
}
