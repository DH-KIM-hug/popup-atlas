// Colour separations and costume pieces taken from the character studies
// in tools/native/cutbook/figures.txt. A costume belongs to a story and role.
import {group,soft,disk,patch,trim,sides,ink,wood,gold,ivory,navy,red,rose,fern,sky,inks,shade,has,sin,cos,pi,petal} from './paper.js?v=tales17'
import {briarCostume} from './briar.js?v=tales17'
import {onTheRoad} from './zephyr.js?v=tales17'
import {appleCostume} from './ebony.js?v=tales17'
const swatch={
  'snow_white.dwarfa':['#f7be25','#fff3d8','#b08042','#da921a'],
  'snow_white.dwarfb':['#258549','#fff7d9','#2c6242','#226335'],
  'snow_white.dwarfc':['#c72625','#fff7df','#981d14','#9f2418'],
  'snow_white.dwarfd':['#f67616','#fff9dd','#b9401e','#e56414'],
  'snow_white.dwarfe':['#4392c7','#fff8dc','#296498','#28678f'],
  'snow_white.dwarff':['#244681','#fff6dc','#19285c','#1f376a'],
  'snow_white.dwarfg':['#874222','#fff2d9','#6e3619','#67331c'],
  'snow_white.queen':['#501957','#311f23','#e5ab37'],
  'snow_white.reflection':['#501957','#311f23','#e5ab37'],
  'snow_white.granny':['#656068','#e2dacf','#44404b'],
  'snow_white.prince':['#2c5583','#57341e','#e6b74d','#fff3dc'],
  'snow_white.mirror':['#fff7e8','#262328','#81bbdf'],
  'sleeping_beauty.princess':['#ec7f97','#f3bc31','#fff5ce'],
  'sleeping_beauty.grandpa':['#fcf0d1','#fff5e4','#734126','#f9e9c1'],
  'sleeping_beauty.granny':['#e6a637','#97877f','#fff1cf'],
  'sleeping_beauty.fred':['#bd2926','#783f1f','#ffecb4'],
  'sleeping_beauty.forange':['#ed711f','#91512b','#ffdf9e'],
  'sleeping_beauty.fyellow':['#f2ba36','#5f3325','#fff2cb'],
  'sleeping_beauty.fgreen':['#285d43','#30211d','#ffecbd'],
  'sleeping_beauty.fblue':['#2078ba','#b46426','#fff7c9'],
  'sleeping_beauty.fpurple':['#813b95','#d36a21','#e7c5ec'],
  'sleeping_beauty.young':['#78c3f0','#ffbf29','#fff4ca'],
  'sleeping_beauty.cook':['#d96b2d','#854226','#fff8df','#915d34'],
  'sleeping_beauty.kid':['#346450','#462618','#fff1d4','#f7eac9'],
  'sleeping_beauty.maid':['#273e70','#7a461d','#fff7df'],
  'sleeping_beauty.guarda':['#be342b','#643317','#eab742','#ffedd0'],
  'sleeping_beauty.guardb':['#be342b','#976133','#eab742','#ffedd0'],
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
  'kkultteok.agi':['#fff2da','#392727','#f4c744','#ffcea1'],
  'ugly_duckling.farmer':['#245736','#f9efda','#e3ab47','#603623'],
  'ugly_duckling.grandma':['#d45b19','#c6b5a5','#ffeacc','#ecd6ad'],
  'turnip.grandpa':['#235639','#f6ecda','#dd9a31','#673b2b'],
  'turnip.grandma':['#d96821','#bcb5a9','#fff0ce','#f6dfc4'],
  'turnip.girl':['#cf3034','#583323','#dc392e','#ffedda'],
  'frog_prince.prin':['#f7cb33','#edb928','#fff3c9'],
  'frog_prince.prince':['#203c75','#85522a','#f9c451','#fff1c9'],
  'frog_prince.king':['#b62925','#d7d0bc','#eab648'],
  'princess_pea.prince':['#263c7a','#73472f','#fff2cb','#563529'],
  'princess_pea.pea':['#fcf1ce','#ac6c36','#356346','#ffcea1'],
  'princess_pea.king':['#754226','#eee6d4','#f9e8c8'],
  'princess_pea.queen':['#ae2929','#e5dacc','#faeaca'],
  'unicorn.kid':['#ff9eb3','#553126','#fff4df'],
  'snow_white.snow':['#fff7e8','#262328','#81bbdf'],
  'snow_white.hunter':['#365832','#6a3819','#9a702b','#603b21'],
  'sunmoon.girl':['#eca3b0','#41252c','#bb4861'],
  'sunmoon.boy':['#396698','#302639','#f3ddbf','#ffe5bb'],
  'sunmoon.mom':['#584246','#3f2a23','#bd4656'],
  'kongjwi.kong':['#fbca59','#302329','#fff0ca'],
  'kongjwi.step':['#662045','#272132','#fff0d7'],
  'kongjwi.fairy':['#6aafdb','#312329','#e7f7ff'],
  'kongjwi.bride':['#d82e32','#302329','#f9c55b'],
  'kongjwi.pat':['#ed476a','#40272b','#ffe9d7'],
  'kongjwi.won':['#1c4092','#2a1e28','#fbd37a'],
  'heungbu.nol':['#bc365e','#251c22','#ffdc98','#ffefd0'],
  'heungbu.hwife':['#5779a4','#292435','#967058'],
  'heungbu.son':['#79b1b2','#392830','#fff3ce','#745444'],
  'heungbu.daughter':['#b63344','#352431','#ebad3f'],
  'heungbu.nwife':['#283f7a','#242033','#ad2c59'],
  'heungbu.heung':['#ebd7b1','#362727','#fff0cb','#b88f61'],
  'magic_jar.farmer':['#ffe3ac','#322b2c','#edc184','#ffcea1'],
  'magic_jar.father':['#a09da5','#fcf5df','#ffe5ba','#fff2da'],
  'magic_jar.rich':['#ad2025','#221c1e','#ffdf98','#fff2d3'],
  'magic_jar.wife':['#426aa4','#2f241f','#ddb186'],
  'magpie.wife':['#184735','#251f22','#86ab73'],
  'magpie.sch':['#76a8d8','#241d21','#ffebcf','#ffebcf'],
  'patjuk.halmi':['#2a4e9b','#bab2a4','#e4a939'],
  'gingerbread.grandpa':['#345638','#efeadc','#e4b060','#60402b'],
  'gingerbread.granny':['#80237c','#e9e3d7','#80b5cb'],
  'gingerbread.threshb':['#37559b','#643a26','#f4b83c'],
  'gingerbread.thresha':['#3f6ab5','#613621','#ffce4b','#3e5eb5'],
  'gingerbread.mowa':['#c72c1e','#e39449','#f7dd99'],
  'gingerbread.mowb':['#13778b','#6b361f','#ffe3b7','#623c2a'],
  'beauty_beast.belle':['#276041','#6c3f28','#fff1d5'],
  'beauty_beast.father':['#704329','#b5a69b','#f5dfbb','#62412e'],
  'little_mermaid.mer':['#fff3df','#f5ab36','#fff3d4'],
  'little_mermaid.girl':['#fff3df','#f5ab36','#f1c187','#ffcea1'],
  'little_mermaid.sisa':['#fff3df','#6b3525'],
  'little_mermaid.sisb':['#fff3df','#352932'],
  'little_mermaid.sisc':['#fff3df','#8c4325'],
  'little_mermaid.sisd':['#fff3df','#ffe098'],
  'little_mermaid.sise':['#fff3df','#c54629'],
  'little_mermaid.granny':['#ffdf9e','#f0ebd9'],
  'little_mermaid.king':['#fee9c0','#fff1de'],
  'little_mermaid.prince':['#2457ab','#282633','#ffca47','#213661'],
  'little_mermaid.visitor':['#fff1e4','#985033','#ffd6af'],
  'little_mermaid.lady':['#e38183','#985033','#ffefdc'],
  'little_mermaid.witch':['#252648','#fbf0d7','#4d7e6d'],
  'night_before.father':['#7498c6','#63311d','#fff0cf','#7498c6'],
  'night_before.child':['#94bd56','#6e3c26','#fff1cf','#83a546'],
  'night_before.child2':['#f5aa31','#622f22','#fff4ce','#e6a142'],
  'night_before.mom':['#ec87a3','#703729','#fae7ba','#fff6dc'],
  'night_before.santa':['#c7241d','#fff0cf','#fff4d5','#c92922'],
  'nutcracker.clara':['#9e536c','#9a5029','#ffe9c9'],
  'nutcracker.doll':['#c13025','#854322','#f5b236','#203255'],
  'nutcracker.flat':['#c52a20','#783619','#f9b83b','#22355e'],
  'nutcracker.round':['#213561','#7a3b22','#fab641','#fff0cc'],
  'nutcracker.godfather':['#8c3655','#b0947c','#fcd991','#694332'],
  'nutcracker.fairy':['#b54960','#683520','#bfda69','#ffceae'],
  'nutcracker.fritz':['#b34925','#5b3019','#fff3d7','#354260'],
  'nutcracker.prince':['#ae3723','#553623','#f3c252'],
  'elves_shoemaker.shoe':['#366436','#98613e','#f8dcac','#705641'],
  'elves_shoemaker.elfa':['#c5b39b','#f8bc32','#c5b39b','#ffcea1'],
  'elves_shoemaker.elfb':['#c5b39b','#944319','#c5b39b','#ffcea1'],
  'elves_shoemaker.custa':['#285ab0','#85502f','#e6ce94','#5b4636'],
  'elves_shoemaker.custb':['#dc8e73','#82401b','#f7e1b9'],
  'elves_shoemaker.custc':['#25462d','#fff0d6','#e3c07b','#684e38'],
  'elves_shoemaker.wife':['#247975','#863d21','#fce5bf'],
  'hansel.hans':['#4687b4','#d7852b','#fbebc1','#76411f'],
  'hansel.gret':['#bc1e29','#bb6b24','#fff2c8'],
  'hansel.father':['#b44924','#663f28','#ffe3ad','#633922'],
  'hansel.step':['#983d38','#685448','#ffe5ae'],
  'hansel.witch':['#63235b','#bdb0ae','#cc5e77','#432132'],
  'rapunzel.prince':['#f8e6b6','#683822','#73432c','#273a63'],
  'rapunzel.father':['#774424','#693820','#ffe2ab','#283956'],
  'rapunzel.mother':['#eeb941','#67402a','#ffe9c6','#ffe8c1'],
  'rapunzel.rap':['#abba4c','#efbd32','#fff2c9'],
  'rapunzel.gothel':['#224839','#aba69e','#5f361d'],
  'sleeping_beauty.king':['#f2e3bf','#6a3623','#ce9929'],
  'sleeping_beauty.queen':['#1e3672','#663920','#e0ba4c'],
  'sleeping_beauty.prince':['#246044','#563122','#e9bf50','#ffedd3'],
  'sleeping_beauty.old':['#bcb39e','#ebe6dd','#f8ebca'],
  'sun_wind.man':['#77a352','#493026','#487b3d','#643824']
}
export function wardrobe(spec){
  const {id,name,kind:k}=spec,who=id+'.'+name
  const [color,hair,edge,hose]=k==='goblin'?['#88a7c4','#482927','#c78521','#85a1c1']:swatch[who]||[]
  const crown=id!=='nutcracker'&&has(k,'king royal prince lady')&&name!=='gown'&&name!=='old'&&name!=='gothel'&&name!=='step'
  const hat=has(who,'turnip.grandpa beauty_beast.father ugly_duckling.farmer magic_jar.farmer hansel.father snow_white.hunter sleeping_beauty.grandpa elves_shoemaker.custa elves_shoemaker.custc')
  const kerchief=has(who,'bremen.brown turnip.grandma elves_shoemaker.wife bremen.boss bremen.robber sleeping_beauty.granny')
  const plait=has(who,'frog_prince.prin hansel.gret sleeping_beauty.princess kongjwi.kong kongjwi.bride')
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
export function finishDoll({head:h,body,wrap,limbs,dress},spec,v,locks){
  const {name,id,kind:k}=spec,{c,edge,who,plait,hat,kerchief}=v
  if(hat){
    const flat=who==='turnip.grandpa'||who==='elves_shoemaker.custc'
    const a=group(h,0,.374,.007),straw=has(who,'magic_jar.farmer ugly_duckling.farmer sleeping_beauty.grandpa')
    const felt=flat?'#683624':straw?'#dfa552':who==='snow_white.hunter'?c:'#69412b'
    h.userData.hat=a
    a.rotation.z=flat?-.139:-.057
    wrap(a,'hat',felt,[[-.035,.427,.277,.092],[flat?.129:.224,.367,.248,.102],[flat?.207:.245,.239,.191,.089]])
    disk(a,0,-.009,.029,flat?.48:.563,.389,felt).rotation.x=-1.501
    if(!flat)wrap(a,'band',who==='magic_jar.farmer'?wood:straw?red:shade(felt),[[.016,.428,.284,.098],[.089,.409,.28,.098]])
  }
  if(id==='turnip'||id==='ugly_duckling'){
    // These three face into the page in profile. The back of each cap,
    // scarf or bun carries as much of the silhouette as the printed front.
    if(name==='grandpa'||name==='farmer'){
      const peak=group(h.userData.hat,0,-.052,.196)
      if(id==='turnip')wrap(peak,'peak','#572d1e',[[0,.429,.234,.117],[.047,.43,.262,.126]])
      if(name==='farmer'){
        const straw=h.userData.hat
        wrap(straw,'rust ribbon','#b83b25',[[.023,.433,.334,.096],[.111,.414,.317,.148]])
        for(let i=0;i<13;i++)disk(straw,.381*cos(pi*i/12),.051,.171*sin(pi*i/12),.012,.009,'#f4c471')
        trim(body,.083,.797,.227,.123,.082,'#9b581a')
        trim(body,.083,.797,.243,.079,.048,gold)
      }
      wrap(h,'side whiskers',locks,[[-.448,.123,.071,.042,0,.126],[-.348,.319,.121,.076,0,.081],[-.246,.396,.117,.067,0,.06],[-.113,.384,.093,.076,0,.037]])
      for(const d of sides){
        for(let j=0;j<3;j++)disk(h,d*(.113+.079*j),-.344+.035*j,.187,.107,.104,locks)
        disk(h,d*.31,-.16,.145,.094,.146,locks)
        disk(h,d*.168,.081,.219,.089,.026,locks).rotation.z=d*.162
      }
      wrap(h,'berry nose','#ed8a69',[[-.153,.062,.067,.047,0,.252],[-.096,.106,.101,.092,0,.254],[-.027,.06,.08,.057,0,.24]])
      wrap(body,'gathered jacket',c,[[.554,.352,.224,.129],[.733,.284,.192,.106],[.852,.269,.169,.071]])
      wrap(body,'saffron belt',edge,[[.746,.302,.206,.102],[.834,.291,.202,.087]])
      trim(body,.146,.665,.227,.066,.245,edge,.247)
      trim(body,.064,.688,.239,.064,.222,edge,-.27)
    }else if(name==='grandma'){
      if(id==='ugly_duckling'){
        wrap(body,'shawl','#ffecd1',[[.936,.373,.198,.117],[1.018,.381,.183,.151],[1.195,.211,.141,.109]])
        for(let j=-3;j<=3;j++)disk(body,j*.096,.931,.213-.011*j*j,.059,.049,'#ffecd1')
        bow(body,0,1.079,.228,red,.844)
      }
      const hood=group(h,0,.028,-.096)
      hood.rotation.x=.351
      if(id==='ugly_duckling'){
        hood.position.set(0,.054,-.097)
        hood.scale.z=1.157
        hood.rotation.x=.019
        const bun=group(h,0,-.093,-.369)
        wrap(bun,'silver bun',locks,[[-.163,.077,.117,.049],[.001,.259,.211,.097],[.157,.144,.12,.067]])
        for(const d of sides){
          const kerchief=group(h,d*.28,.122,-.251)
          kerchief.rotation.y=d*1.493
          patch(kerchief,0,0,.113,[[0,.308],[d*.369,.208],[d*.127,-.393],[-d*.309,-.207]],red)
          disk(h,.218*d,.186,.24,.211,.086,'#f5dfce').rotation.z=-.451*d
        }
        bow(h,0,-.389,.216,red,.81)
      }
      wrap(hood,'scarlet kerchief',red,[[-.149,.381,.209,.084],[.139,.493,.326,.16],[.378,.416,.303,.151],[.493,.227,.19,.095],[.512,.107,.107,.082]])
      for(const d of sides){
        disk(h,.26*d,.127,.22,.218,.087,locks).rotation.z=-.509*d
        disk(body,.092*d,1.096,.182,.113,.071,ivory).rotation.z=.572*d
      }
      for(const d of sides){
        const back=group(h,.378*d,.032,-.124)
        back.rotation.y=d*pi/2
        disk(back,0,0,.062,.216,.273,red).rotation.z=-.388*d
        disk(back,-.127*d,-.056,.089,.058,.192,locks).rotation.z=-.516*d
      }
      const knot=group(h,.194,-.217,-.27)
      knot.rotation.y=-.896
      bow(knot,0,0,0,red,1.132)
      wrap(body,'apron tie',ivory,[[.794,.301,.223,.101],[.853,.279,.197,.091]])
      bow(body,.154,.829,-.189,ivory,.768)
    }else{
      const bun=group(h,0,.374,-.215)
      bun.rotation.x=-.611
      wrap(bun,'puff',locks,[[-.122,.084,.081,.04],[.092,.229,.174,.106],[.264,.194,.155,.097],[.321,.117,.098,.079]])
      wrap(bun,'hair tie',red,[[-.051,.197,.142,.081],[.027,.212,.151,.083]])
      for(const d of sides){
        disk(h,.21*d,.159,.187,.232,.081,locks).rotation.z=-.608*d
        disk(h,.392*d,-.183,-.054,.068,.133,locks).rotation.z=.428*d
      }
    }
    return
  }
  if(id==='sun_wind')return onTheRoad(h,body,wrap,limbs,locks)
  if(id==='snow_white')return appleCostume({h,body,wrap,limbs},spec,v,locks)
  if(id==='magpie'){
    if(name==='sch'){
      const hat=group(h,0,.364,-.017)
      h.userData.hat=hat
      wrap(hat,'gat','#25212a',[[-.012,.309,.259,.192],[.279,.252,.196,.171],[.321,.232,.174,.116]])
      disk(hat,0,0,0,.706,.572,'#2b2730').rotation.x=-1.526
      wrap(body,'linen robe',c,[[.303,.421,.257,.136],[.719,.305,.189,.081],[1.138,.276,.174,.105]])
      wrap(body,'tie',ivory,[[.741,.313,.203,.103],[.795,.311,.202,.109]])
      for(const d of sides){
        trim(body,.1*d,1.049,.201,.319,.052,ivory,d*.644)
        trim(body,.063*d,.536,.253,.054,.516,ivory,.15*d)
        for(let j=0;j<4;j++)disk(hat,.307*d,-.491-.057*j,.11,.029,.034,'#282128')
        for(let j=0;j<3;j++)disk(hat,(.182-j*.056)*d,-.697-.031*j,.13,.031,.036,'#282128')
      }
      const basket=group(body,0,.753,-.381)
      body.userData.pack=basket
      wrap(basket,'bamboo','#a96e35',[[0,.246,.172,.08],[.567,.264,.183,.075],[.633,.228,.14,.042]])
      for(const y of [.064,.33,.585])wrap(basket,'braid','#efce90',[[y,.274,.191,.076],[y+.046,.275,.191,.078]])
      for(const d of sides){
        trim(basket,d*.174,.327,.164,.043,.632,ivory)
        trim(basket,d*.174,.327,-.164,.043,.632,ivory)
        trim(basket,d*.219,.268,.55,.049,.293,'#d8bc86',d*.31)
      }
    }else{
      const amber='#eeb74b'
      disk(h,.278,-.18,-.202,.221,.165,locks)
      trim(h,.415,-.134,-.028,.303,.025,amber,-.04)
      patch(h,.56,-.137,-.017,petal(5,0,0,.083,.097,.437),'#91b891')
      disk(h,.559,-.139,.007,.032,.032,ivory)
      for(const d of sides){
        trim(body,d*.09,1.061,.197,.248,.041,ivory,d*.625)
        trim(body,.084+d*.058,.936,.216,.139,.084,'#122e23',d*.183)
      }
      for(let i=0;i<5;i++)trim(body,.116+.015*i,.931-.076*i,.218+i*.024,.062,.062,amber,.785)
    }
  }
  if(id==='magic_jar'){
    const pale='#fff0cd',honey='#f1b344'
    if(name==='farmer'){
      const cap=h.userData.hat
      cap.scale.set(1.192,1.116,1.216)
      for(let j=-5;j<=5;j++){
        const x=.068*j
        trim(cap,x,.144,.272-.261*x*x,.011,.077,'#b46c2d',.184)
        trim(cap,x*1.407,-.012,.371-.344*x*x,.016,.047,'#8b5128',-.177)
      }
      patch(h,0,-.168,.208,soft([[-.339,.078],[-.17,-.075],[0,-.113],[.174,-.075],[.329,.086],[.232,-.211],[.154,-.228],[.111,-.311],[.041,-.275],[-.057,-.339],[-.132,-.266],[-.247,-.243]],1),'#413934')
      wrap(body,'hemp coat',c,[[.566,.316,.214,.101],[.777,.259,.179,.091],[1.087,.273,.175,.087]])
      trim(body,0,.921,.203,.062,.421,pale,-.577)
      wrap(body,'straw rope',wood,[[.708,.283,.198,.094],[.756,.278,.191,.094]])
      for(const d of sides)trim(body,.181+d*.037,.637,.229,.054,.184,wood,d*.284)
      for(const {leg,arm,foot} of limbs){
        wrap(leg.base,'rolled trouser','#6e5749',[[-.295,.103,.112,.047],[-.18,.129,.121,.059],[.04,.144,.149,.061]])
        wrap(leg.joint,'rolled cuff','#a17d5e',[[-.11,.102,.092,.044],[-.018,.123,.124,.047]])
        const m=group(arm.base,0,-.095,.091)
        trim(m,0,0,0,.134,.114,'#958372',.209)
        for(const d of sides)trim(m,d*.053,.016,.017,.014,.062,ivory,.231)
        const instep=foot.getObjectByName('instep')
        if(instep)instep.visible=false
        for(let i=-1;i<=1;i++)trim(foot,i*.041,.056,.201,.008,.037,'#c67652')
      }
    }else if(name==='father'){
      disk(h,0,.475,-.151,.156,.17,locks)
      trim(h,0,.503,.012,.242,.041,wood)
      for(const s of sides){
        const p=[]
        for(const d of sides)for(let j=0;j<=28;j++){
          const a=(d>0?j:28-j)*2*pi/28
          p.push([(.121+d*.011)*sin(a),(.11+d*.011)*cos(a)])
        }
        patch(h,s*.159,-.052,.282,p,'#492a24')
        disk(h,s*.151,.089,.256,.113,.031,locks).rotation.z=s*.276
        disk(h,s*.069,-.394,.188,.093,.201,locks).rotation.z=-s*.263
        trim(body,.129*s,1.052,.222,.281,.053,pale,-s*.588)
      }
      trim(h,0,-.047,.278,.091,.021,ink)
      wrap(body,'ramie',c,[[.328,.337,.234,.118],[.879,.306,.209,.133],[1.12,.267,.188,.092]])
      wrap(body,'white tie',pale,[[.684,.322,.218,.125],[.774,.317,.216,.117]])
      trim(body,.186,.542,.247,.067,.383,pale,-.138)
    }else if(name==='rich'){
      const crown=group(h,0,.431,-.021)
      crown.rotation.z=-.094
      h.userData.hat=crown
      wrap(crown,'horsehair','#231f25',[[0,.309,.251,.171],[.333,.232,.192,.132],[.371,.211,.173,.127]])
      disk(crown,0,0,0,.687,.513,'#211e21').rotation.x=-1.542
      disk(h,0,-.352,.114,.069,.074,locks)
      wrap(body,'red silk',c,[[.342,.409,.238,.157],[.823,.333,.224,.149],[1.12,.315,.198,.091]])
      wrap(body,'scarlet sash','#d03728',[[.733,.357,.24,.123],[.837,.345,.235,.123]])
      for(const d of sides){
        trim(body,.122*d,1.035,.226,.344,.069,pale,d*.594)
        for(let i=0;i<3;i++){
          const m=patch(body,d*(i===1?.257:.132),[.482,.625,.932][i],i===2?.223:.261,petal(5,0,0,.083,.073,.435),honey)
          disk(m,0,0,.014,.022,.022,c)
        }
        patch(limbs[d<0?0:1].arm.base,0,-.107,.086,petal(5,0,0,.065,.066,.422),honey)
      }
    }else if(k==='hanbok'){
      disk(h,-.123,.416,-.162,.192,.178,locks)
      trim(h,-.157,.428,.033,.552,.033,wood,.171)
      wrap(body,'ivory jacket',pale,[[.801,.255,.192,.089],[1.062,.269,.198,.088],[1.144,.18,.16,.072]])
      for(const s of sides)trim(body,s*.121,1.044,.207,.246,.044,'#dfb889',s*.529)
      bow(body,.116,.884,.241,'#745148',.747)
    }
  }
  if(id==='kongjwi'){
    if(k==='hanbok'||k==='fairy'){
      const cloth={step:'#262e63',pat:'#fa7d91',kong:'#ffcc57',bride:'#b9222c',fairy:'#fa97ac'}[name]||ivory
      wrap(body,'jeogori',cloth,[[.822,.243,.176,.061],[1.085,.269,.171,.076],[1.145,.171,.13,.083]])
      for(const d of sides)trim(body,.119*d,1.075,.196,.319,.055,ivory,d*.571)
      bow(body,.112,.902,.223,name==='step'?'#a96c95':name==='fairy'?'#3362bc':name==='kong'?'#efa735':'#b52350',.828)
      if(name==='bride'){
        wrap(h,'wedding bun',locks,[[.267,.211,.187,.103],[.516,.252,.199,.134],[.635,.131,.127,.072]])
        wrap(h,'jokduri','#2c2126',[[.448,.19,.177,.089],[.637,.224,.165,.108],[.715,.187,.153,.086]])
        for(const d of sides){
          const p=group(h,.386*d,.291,-.111)
          p.rotation.z=d*.141
          trim(p,0,-.332,.037,.132,1.132,red)
          for(let j=0;j<4;j++)patch(p,0,.013-.211*j,.074,petal(5,0,0,.057,.056,.141),gold)
          trim(p,0,-.851,.077,.136,.059,gold)
          trim(h,d*.167,.45,.219,.343,.027,gold,d*.148)
          disk(h,.179*d,.574,.212,.066,.076,gold)
          for(let i=0;i<4;i++)disk(h,d*.091,.514-.051*i,.259,.022,.034,i%2?ivory:gold)
          disk(h,d*.256,-.128,.249,.05,.043,'#d44836')
          trim(body,d*.108,1.017,.241,.09,.298,ivory,d*.742)
          trim(body,d*.089,.968,.252,.026,.226,gold,d*.742)
        }
        patch(h,0,.576,.231,petal(6,0,0,.138,.15,.186),'#dd2028')
        disk(h,0,.576,.248,.064,.065,gold)
        disk(h,0,.178,.238,.032,.032,'#d6363c')
      }
      if(name==='kong'||name==='bride'){
        const a=group(h,.159,-.117,-.218)
        h.userData.knot=a
        for(let j=0;j<8;j++){
          const b=group(a,.018*(j%2),-.089*j,-.059*j)
          disk(b,0,0,.012,.104-j*.004,.091,locks).rotation.z=j%2?.47:-.47
          disk(b,0,0,-.043,.091,.092,locks).rotation.y=pi/2
        }
        bow(a,0,-.663,-.389,'#d32a31',.849)
        disk(a,0,-.721,-.458,.074,.096,locks)
      }else if(name==='pat'){
        for(const d of sides){
          disk(h,.374*d,.321,-.076,.191,.196,locks)
          disk(h,.359*d,.321,-.071,.174,.191,locks).rotation.y=1.572
          bow(h,d*.388,.262,.063,'#eb6489',.799)
        }
      }else{
        wrap(h,'pin bun',locks,[[.324,.132,.168,.088],[.52,.201,.194,.156],[.661,.132,.152,.083],[.679,.039,.084,.02]])
        trim(h,0,.465,.021,.744,.028,gold,.107)
        patch(h,.248,.504,.172,petal(6,0,0,.112,.109,.271),name==='fairy'?gold:'#f4ac56')
        disk(h,.248,.501,.192,.043,.043,ivory)
        if(name==='fairy'){
          for(const d of sides){
            disk(h,d*.289,.283,.153,.203,.137,locks).rotation.z=-.599*d
            trim(h,.352*d,.306,.139,.021,.311,gold)
            disk(h,.353*d,.161,.156,.039,.047,'#d14761')
            trim(h,.353*d,.031,.157,.058,.183,sky)
            const ribbon=group(body,.224*d,1.085,-.184);ribbon.scale.x=d
            for(let j=0;j<2;j++){
              patch(ribbon,0,-j*.094,-.026*j,soft([[-.088,.077],[.111,.36],[.511,.298],[.634,.128],[.551,-.116],[.447,-.214],[.692,-.629],[.956,-.638],[.795,-.872],[.531,-.739],[.358,-.524],[.278,-.189],[.549,.019],[.418,.224],[.181,.279],[.033,.041]],2),j?'#ed7797':'#b6e1ee')
            }
          }
        }
      }
    }else if(name==='won'){
      wrap(h,'samo','#232233',[[.267,.44,.271,.153],[.521,.378,.254,.136],[.716,.318,.194,.16],[.755,.17,.154,.094]])
      for(const d of sides)trim(h,.504*d,.377,-.067,.497,.17,'#161932',d*.114)
      trim(h,0,-.28,.219,.067,.163,locks,.073)
      wrap(body,'court robe',c,[[.226,.396,.239,.156],[.427,.391,.238,.128],[.772,.281,.207,.077]])
      trim(body,0,.671,.246,.721,.102,ink)
      for(let j=-2;j<=2;j++)trim(body,.126*j,.663,.268,.095,.073,gold)
      trim(body,0,.957,.227,.392,.337,gold)
      trim(body,0,.957,.252,.361,.312,'#20335f')
      for(const d of sides){
        trim(body,.091*d,1.012,.281,.151,.046,gold,.573*d)
        disk(body,.137*d,.918,.291,.041,.039,gold)
      }
      trim(body,0,.969,.301,.041,.143,gold,.131)
      for(let j=-1;j<=1;j++)trim(body,0,.88+.034*j,.297,.271,.014,gold,.044*j)
    }else{
      wrap(h,'headcloth',ivory,[[.179,.423,.261,.171],[.273,.441,.272,.137]])
      trim(body,0,.665,.184,.571,.088,'#15265b')
      trim(body,0,.744,.178,.609,.081,'#f2bd4c')
      trim(body,0,.824,.192,.598,.085,'#d74b2b')
    }
  }
  if(id==='heungbu'){
    const patchwork=(parent,x,y,z,col,w=.109)=>{
      const g=group(parent,x,y,z)
      trim(g,0,0,0,2*w,1.613*w,col,-.135)
      for(let j=-1;j<=1;j++)for(const d of sides)trim(g,d*w,j*w*.612,.019,.012,.053,wood,1.45)
    }
    if(name==='heung'){
      disk(h,0,.499,-.087,.147,.158,locks)
      wrap(h,'headband','#efd8a9',[[.157,.457,.31,.159],[.246,.453,.318,.161]])
      for(const d of sides)trim(h,.51,.207+.059*d,-.093,.239,.072,'#f4ddb5',.413*d)
      wrap(body,'patched hem',c,[[.456,.314,.201,.118],[.784,.281,.183,.113]])
      trim(body,0,.66,.223,.604,.056,'#aa805a')
      patchwork(body,.213,.568,.214,'#a6764f',.077)
      patchwork(limbs[0].arm.base,-.012,-.134,.083,'#798299',.069)
      patchwork(limbs[1].leg.base,.018,-.133,.093,'#885b49',.073)
      for(const {leg,foot} of limbs){
        wrap(leg.joint,'trouser',v.hose,[[-.178,.103,.092,.04],[-.032,.127,.116,.058],[.089,.096,.101,.041]])
        for(let i=-1;i<=1;i++)trim(foot,i*.048,.076,.192,.014,.059,wood,.033*i)
      }
    }else if(name==='nol'){
      const crown=group(h,0,.419,.01)
      h.userData.hat=crown
      wrap(crown,'gat',ink,[[0,.273,.244,.172],[.417,.197,.167,.131]])
      disk(crown,0,0,0,.697,.446,ink).rotation.x=-1.609
      disk(crown,0,.077,.225,.041,.041,gold)
      for(const d of sides){
        const whisker=group(h,.078*d,-.157,.278)
        whisker.scale.x=d
        patch(whisker,0,0,0,soft([[-.086,.038],[.013,.093],[.148,-.011],[.213,.071],[.187,-.043],[.093,-.048],[-.018,.036],[-.094,.009]],1),ink)
        trim(h,.375*d,-.021,.149,.018,.665,ink,-.313*d)
      }
      wrap(body,'brocade',c,[[.338,.414,.241,.155],[.726,.389,.229,.129],[1.123,.304,.184,.121]])
      wrap(body,'sash','#682332',[[.653,.405,.247,.129],[.735,.401,.252,.135]])
      for(const d of sides){
        trim(body,d*.106,1.031,.212,.271,.074,ivory,-.553*d)
        for(let i=0;i<2;i++){
          const m=patch(body,d*(i?.19:.243),i?.884:.486,i?.233:.259,petal(5,0,0,.107,.092,.424),'#eda256')
          disk(m,0,0,.012,.033,.033,c)
        }
      }
      disk(body,0,.69,.278,.066,.063,gold)
      trim(body,.173,.521,.26,.054,.342,'#672031',.151)
    }else if(k==='hanbok'){
      const pin=group(h,0,.383,-.013)
      for(const d of sides)disk(pin,d*.106,.042,0,.173,.172,locks)
      trim(pin,0,.057,.033,.638,.025,wood,-.11)
      disk(pin,.321,.017,.051,.058,.061,gold)
      if(name==='hwife')patchwork(limbs[1].arm.base,.016,-.127,.073,'#8ca1be',.068)
      for(const d of sides)trim(body,d*.108,1.033,.179,.307,.068,ivory,-d*.691)
      bow(body,.14,.901,.218,name==='nwife'?navy:'#725241',.629)
    }else if(k==='goblin'){
      for(let j=0;j<9;j++){
        const a=pi*(j-4)/8
        disk(h,.36*sin(a),.124+.341*cos(a),.115,.139,.127,locks)
      }
      wrap(h,'horn','#ffe0a1',[[.358,.125,.092,.069,0,.188],[.54,.082,.073,.044,0,.207],[.749,.012,.022,.009,0,.173]])
      for(const d of sides)disk(h,d*.28,-.095,.206,.084,.094,'#f77d74')
      wrap(body,'tiger skirt','#ee8c2b',[[.341,.398,.224,.168],[.656,.304,.199,.096]])
      for(let j=-2;j<3;j++)patch(body,.129*j,.389,.23,[[0,0],[-.063,.219],[.043,.166]],ink)
      bow(body,0,.611,.26,ivory,.673)
    }else{
      disk(h,0,.487,-.034,.146,.158,locks)
      if(k==='kid'){
        disk(h,0,.404,.131,.204,.214,c)
        disk(h,0,.603,.087,.123,.136,c)
        patch(h,0,.721,.063,[[0,0],[.043,.131],[.197,.107],[.154,.041]],fern)
      }
    }
  }
  if(id==='hansel'){
    if(name==='father'||name==='hans'){
      const father=name==='father'
      wrap(body,'waistcoat',c,[[.551,.328,.202,.112],[.727,.29,.189,.11],[1.124,.261,.168,.09]])
      trim(body,0,.863,.201,.169,.581,ivory)
      wrap(body,'belt',father?'#382719':'#744321',[[.609,.335,.216,.093],[.687,.314,.211,.091]])
      trim(body,0,.65,.241,.139,.104,gold)
      trim(body,0,.65,.255,.08,.048,wood)
      for(const d of sides){
        disk(body,.163*d,.794,.202,.027,.028,wood)
        disk(body,.163*d,.963,.202,.027,.028,wood)
        if(father){
          disk(h,d*.091,-.148,.246,.113,.041,locks).rotation.z=-d*.311
          disk(h,d*.26,-.187,.151,.084,.168,locks).rotation.z=-d*.421
          disk(h,d*.125,-.292,.162,.166,.104,locks)
        }else{
          const tuft=group(h,.174*d,.31,.141)
          for(let j=0;j<3;j++)patch(tuft,.059*j*d,.016,.038,soft([[-.139,.041],[-.042,.161],[d*(.104+j*.046),.192],[.101,.031],[.083,-.068]],1),locks)
        }
      }
      if(!father)for(const {leg} of limbs){
        wrap(leg.joint,'wool stocking',ivory,[[-.227,.069,.071,.035],[-.081,.076,.078,.04],[-.004,.078,.079,.041]])
      }
    }
    if(name==='gret'){
      const a=group(h,-.352,-.086,.041)
      for(let j=0;j<6;j++)disk(a,-.021*(j%2),-.075*j,.012*j,.092-j*.004,.085,locks).rotation.z=j%2?-.49:.49
      bow(a,-.012,-.405,.107,red,.69)
      for(const d of sides){
        trim(body,.144*d,1.043,.164,.078,.274,c,d*.204)
        trim(body,0,.883,.196,.019,.242,ivory,d*.891)
        disk(body,d*.193,.665,.194,.034,.033,red)
      }
    }
    if(name==='step'||name==='witch'){
      const witch=name==='witch',w=witch?.406:.337,shawl=witch?edge:c
      disk(h,0,.239,-.304,.238,.252,locks)
      wrap(body,'shawl',shawl,[[.897,w,.254,.142],[1.149,.341,.191,.129],[1.233,.168,.111,.075]])
      for(const d of sides)trim(body,.157*d,1.002,.249,.189,.389,shawl,d*-.696)
      if(witch){
        for(let j=-6;j<=6;j++)trim(body,.062*j,.848,.247-.003*j*j,.038,.182,edge,.032*j)
        for(const d of sides){
          const rim=group(h,.155*d,-.038,.245)
          for(let j=0;j<14;j++){
            const a=pi*j/7
            trim(rim,.112*cos(a),.113*sin(a),0,.021,.061,'#402637',a)
          }
          trim(rim,d*.137,.031,-.042,.109,.022,ink,d*.249)
        }
        trim(h,0,-.024,.257,.085,.022,ink)
        // Set the turned-down nose on the bridge, under the two open lenses.
        const nose=group(h,0,-.08,.234)
        nose.rotation.x=1.733
        wrap(nose,'nose','#ffc48a',[[0,.057,.058],[.141,.066,.07],[.256,.032,.053],[.313,.018,.033]])
        disk(h,.038,-.141,.426,.014,.016,'#944c2f')
        const crown=group(h,.017,.334,.015)
        h.userData.hat=crown
        disk(crown,0,.017,.01,.657,.476,'#492342').rotation.x=-1.456
        wrap(crown,'cone','#4f1c4a',[[-.049,.422,.337,.188],[.128,.387,.294,.151],[.41,.222,.178,.114],[.6,.077,.071,.033]])
        wrap(crown,'band','#a34569',[[.007,.432,.338,.173],[.127,.398,.302,.163]])
        const tip=group(crown,.033,.563,.018)
        tip.rotation.z=-1.741
        wrap(tip,'creased hat','#4f1c4a',[[-.093,.079,.071,.039],[.081,.059,.052,.026],[.279,.017,.013,.007]])
        trim(crown,.038,.201,.271,.173,.172,'#be6e8f',.292)
        for(const d of sides)trim(body,.186*d,.651,.183,.114,.127,'#a64479',d*-.319)
      }
    }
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
  if(id==='gingerbread'){
    const granny=name==='granny',grandpa=name==='grandpa',boy=name==='thresha',girl=name==='threshb',woman=name==='mowa'
    const moss='#19568c'
    if(granny){
      wrap(h,'loose bun',locks,[[.313,.147,.072,.061,0,-.086],[.529,.22,.198,.088,0,-.086],[.716,.109,.096,.042,0,-.086]])
      wrap(body,'blue shawl','#437aa9',[[.867,.427,.208,.083,0,-.043],[.958,.4,.221,.119,0,-.038],[1.15,.236,.178,.067]])
      bow(body,.057,1.027,.226,'#467eb3',1.14)
    }
    if(girl){
      wrap(h,'kerchief',moss,[[.234,.435,.261,.132],[.437,.327,.219,.091],[.534,.161,.149,.069]])
      bow(h,-.416,-.132,-.142,moss,1.263)
      for(let j=0;j<7;j++)disk(h,.377+.016*sin(j*pi+.642),-.105-j*.091,.092+.016*j,.091-j*.003,.097,locks).rotation.z=j%2?.521:-.56
      bow(h,.397,-.656,.211,moss,.651)
    }
    if(woman||boy){
      const color=woman?'#1c747c':'#eeb321'
      wrap(body,'knit scarf',color,[[1.059,.241,.207,.058],[1.207,.299,.236,.087]])
      for(let j=0;j<2;j++)trim(body,.166+j*.072,.959,.231,.089,.371-.056*j,color,.139)
    }
    if(grandpa||woman||name==='mowb'){
      const hat=group(h,0,.341,-.043)
      h.userData.hat=hat
      const dye=grandpa?'#e8ac35':woman?'#167388':'#bc2b27'
      wrap(hat,'wool cap',dye,[[-.057,.435,.293,.173],[.061,.466,.329,.176],[.199,.389,.291,.086],[.293,.168,.161,.108]])
      if(name!=='mowb'){
        wrap(hat,'rib knit',shade(dye,1.31),[[-.068,.464,.337,.172],[.041,.493,.349,.142]])
        disk(hat,.17,.291,-.083,.137,.143,dye)
        for(let j=-4;j<=4;j++)trim(hat,j*.08,-.013,.353,.011,.084,dye)
      }else{
        disk(hat,0,-.028,.215,.411,.316,dye).rotation.x=-1.473
        for(const d of sides)disk(h,.093*d,-.127,.237,.109,.052,locks).rotation.z=-.274*d
        wrap(body,'long coat',c,[[.428,.325,.211,.075,0,-.032],[.961,.248,.183,.094]])
      }
    }
    if(grandpa){
      for(const d of sides){
        trim(body,d*.147,.774,.169,.132,.103,'#29482d',-.07*d)
        disk(body,d*.143,.776,.192,.022,.025,gold)
      }
    }
    for(let j=0;j<3;j++)disk(body,0,.724+.122*j,.186,.022,.028,gold)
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
  if(id==='sleeping_beauty')return briarCostume({head:h,body,wrap,limbs},spec,v,locks)
  if(plait&&id!=='kongjwi'){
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
  if(who==='patjuk.halmi'){
    const bun=group(h,.132,-.044,-.257)
    disk(bun,0,0,0,.269,.237,'#ae9b8b')
    trim(bun,0,.014,.021,.712,.029,'#bc822c',.127)
    disk(bun,.368,.063,.029,.044,.036,'#d1962c')
    for(const d of sides)disk(h,d*.201,.243,.216,.26,.103,locks).rotation.z=-.541*d
  }
  if(id==='rapunzel'){
    // A little curl below the temples changes to a full bob when the braid is cut.
    if(name==='rap'){
      const bob=group(h)
      wrap(bob,'short locks',locks,[[-.341,.301,.124,.061,0,-.129],[-.257,.479,.182,.098,0,-.123],[.026,.452,.167,.066,0,-.09],[.342,.277,.119,.081,0,-.092]])
      for(const d of sides){
        disk(h,.387*d,-.076,.054,.096,.164,locks).rotation.z=.396*d
        disk(bob,.415*d,-.148,.012,.117,.181,locks).rotation.z=.277*d
        disk(bob,.344*d,-.24,-.017,.146,.102,'#eeb435')
        disk(body,d*.079,1.054,.169,.098,.112,ivory).rotation.z=.492*d
      }
      wrap(body,'lime silk',c,[[.589,.246,.167,.083],[.717,.242,.163,.067],[1.046,.237,.147,.058]])
      h.userData.style=(_,o)=>{bob.visible=!!o.cropped}
      return
    }
    if(name==='gothel'||name==='mother'){
      const mother=name==='mother'
      const bun=group(h,mother?-.242:.044,mother?-.017:.409,mother?-.273:-.131)
      wrap(bun,'coil',locks,[[-.171,.153,.114,.071],[-.067,.221,.194,.09],[.082,.201,.178,.086],[.183,.097,.089,.056]])
      for(let i=0;i<3;i++)disk(bun,.066*(i-1),.065,.142,.084,.096,shade(locks,.92+.069*i)).rotation.z=-.406
      for(const d of sides){
        disk(h,.375*d,.063,.145,.086,.184,locks).rotation.z=.389*d
        for(let i=0;i<4;i++)disk(h,d*(.386+.036*sin(2.276*i)),-.123-.069*i,.052,.068,.072,locks)
      }
      if(mother){
        wrap(body,'waist ribbon','#d39725',[[.735,.238,.179,.094],[.822,.239,.174,.094]])
        bow(body,-.231,.78,-.101,'#efaf32',1.296)
        return
      }
    }
    if(name==='father'){
      const cap=group(h,0,.298,.063)
      cap.rotation.z=.102
      wrap(cap,'flatcap','#865031',[[-.05,.452,.326,.181],[.043,.495,.344,.182],[.136,.457,.302,.217],[.23,.302,.191,.093],[.251,.183,.123,.081]])
      disk(cap,.017,-.02,.216,.478,.248,'#603419').rotation.x=-1.359
      patch(h,0,-.191,.187,soft([[-.373,.112],[-.266,.036],[-.16,.066],[-.059,.069],[0,.023],[.085,.074],[.149,.059],[.294,.013],[.374,.118],[.299,-.114],[.014,-.196],[-.247,-.135]]),locks)
      for(const d of sides)disk(h,.079*d,-.147,.224,.077,.032,locks).rotation.z=-.262*d
      wrap(body,'cord','#f0cd88',[[.738,.235,.165,.066],[.776,.234,.163,.063]])
      for(const d of sides)trim(body,.151+.046*d,.674,.147,.039,.212,'#f0cd88',.41*d)
      return
    }
    // The mantle hangs from the same yoke as the sleeve. Cut in three
    // facets, it trails the rider, billows in the spell and gathers to climb.
    const prince=name==='prince',dye=prince?'#be2026':c
    const lining=shade(dye,.818),cloak=group(body,0,1.129,-.115)
    patch(cloak,0,0,-.046,soft([[-.242,.063],[.243,.063],[.463,-.869],[.099,-.966],[-.391,-.927]],1),lining)
    for(const d of sides){
      const panel=group(cloak,d*.116,.034,-.029)
      panel.rotation.y=d*.35
      patch(panel,0,0,0,soft([[-.114,.026],[.074,.015],[.235,-.138],[.415,-.872],[.22,-.956],[-.122,-.922]].map(([x,y])=>[x*d,y]),1),dye,(o,a,r,l)=>{
        l(lining,.027,[.064*d,-.246],[d*.246,-.897])
      })
      disk(body,.143*d,1.102,.103,.204,.089,dye).rotation.z=.398*d
      if(!prince)patch(body,0,0,.173,[[.099*d,1.131],[.251*d,1.093],[.379*d,.249],[.24*d,.241]],dye,null,d*.234)
    }
    disk(body,0,1.053,.198,.073,.072,gold,o=>o('#fff09c',-.019,.019,.027,.026))
    if(prince){
      const crown=group(h,.111,.44,.06)
      crown.rotation.z=-.197
      wrap(crown,'gold band',gold,[[0,.148,.114,.052],[.091,.171,.12,.048]])
      patch(crown,0,.027,.122,[[-.176,0],[-.226,.188],[-.089,.087],[.012,.238],[.079,.073],[.222,.184],[.163,0]],gold)
      wrap(body,'belt','#673422',[[.735,.236,.166,.066],[.831,.238,.164,.064]])
      trim(body,0,.791,.192,.124,.093,gold)
      trim(body,0,.791,.215,.067,.051,wood)
      for(const l of limbs)wrap(l.leg.joint,'boot cuff','#a05a30',[[-.157,.101,.098,.037],[-.042,.108,.104,.042]])
    }
    h.userData.style=(t,o)=>{
      const speed=Math.min(1,Math.max(0,Math.min(o.walk.d,o.walk.total-o.walk.d))*4.37)
      const wind=(o.wind||0)+.32*(o.ride||0),pull=o.tuck||0
      cloak.rotation.set(.203+.302*speed+.447*wind+.058*sin(4*t)*(.16+speed+wind)+.211*pull,0,.079*sin(t*5)*wind)
      cloak.scale.set(1-.096*pull,1-.186*pull,1)
    }
    return
  }
  if(id==='princess_pea'){
    if(name==='pea'){
      const sash='#30604a'
      const hair=group(h,-.273,-.221,-.155),loose=group(h),tendrils=[]
      wrap(hair,'low knot',locks,[[-.217,.109,.088,.036],[-.109,.202,.146,.083],[.106,.178,.153,.084],[.191,.109,.123,.043]])
      patch(loose,0,0,-.277,soft([[-.414,.101],[-.274,.381],[.012,.476],[.293,.321],[.443,.061],[.381,-.282],[.462,-.62],[.396,-.588],[.422,-.793],[.288,-.61],[.218,-.703],[.154,-.633],[.055,-.836],[-.054,-.631],[-.194,-.721],[-.23,-.494],[-.331,-.814],[-.433,-.593],[-.389,-.258]],1),locks,(o,a,r,l)=>{
        for(let i=-2;i<=2;i++)l('#63362294',.019,[.047*i,.355],[.133*i,.048],[.151*i-.067,-.289],[.156*i,-.567])
      })
      bow(hair,-.036,.067,.078,sash,1.148)
      for(const d of sides)trim(hair,-.109+.041*d,-.027,.122,.071,.312,sash,d*.477-.411)
      for(const d of sides){
        const m=group(loose,d*.327,.188,-.087)
        tendrils.push(m)
        wrap(m,'wet lock',shade(locks,.832),[[-.853,.031,.034,.014,d*.042],[-.676,.094,.065,.034,d*.093],[-.41,.128,.092,.054,d*.041],[-.17,.123,.111,.055],[.064,.098,.095,.049]])
        patch(m,0,-.194,.236,soft([[0,.123],[d*.105,-.184],[d*.063,-.411],[d*.163,-.647],[d*.006,-.478],[-.049*d,-.183]],1),locks)
      }
      h.userData.style=(t,o)=>{
        loose.visible=!!o.wet;hair.visible=!o.wet
        tendrils.forEach((m,j)=>m.rotation.z=.096*sin(t*4.807+j*2.797)+.211*o.lean)
      }
      wrap(body,'green sash',sash,[[.851,.267,.199,.096],[.935,.254,.187,.076]])
      for(const d of sides){
        disk(body,.109*d,1.071,.176,.121,.059,ivory).rotation.z=.352*d
        const puff=limbs[d>0?1:0].arm.base
        wrap(puff,'organdy',c,[[-.191,.094,.091,.027],[-.116,.134,.121,.046],[-.021,.126,.093,.044],[.049,.057,.053,.031]])
      }
      return
    }
    if(name==='queen'){
      const frames='#603228'
      const bun=group(h,.133,.416,-.161)
      wrap(bun,'silver bun',locks,[[-.095,.204,.135,.045],[.091,.169,.162,.055],[.163,.109,.092,.021]])
      for(const d of sides){
        const lens=group(h,d*.158,-.046,.271)
        for(let j=0;j<19;j++){
          const a=j*2*pi/19
          trim(lens,.125*sin(a),.124*cos(a),0,.051,.016,frames,-a)
        }
        trim(h,d*.325,-.011,.197,.146,.021,frames,d*.322).rotation.y=.527*d
        trim(lens,-.061,.07,.016,.037,.013,ivory,.622)
        const lace=group(body,.137*d,1.106,.213)
        patch(lace,0,0,0,soft([[-.124,.087],[.159,.063],[.183,-.206],[.106,-.319],[.107,-.515],[-.043,-.351],[-.101,-.181]],1),ivory,(o,a,r,l)=>{
          for(let j=0;j<9;j++)o('#ac602d',.043+.07*sin(j*2.74),-.049-.036*j,.013,.013)
        })
        lace.scale.x=d
        for(let j=0;j<6;j++)disk(lace,.116-.012*j,-.07*j,.013,.051,.058,ivory,o=>o('#bb7458',.006,.008,.01,.012))
      }
      trim(h,0,-.046,.271,.068,.021,frames)
      disk(body,0,1.057,.249,.057,.066,gold,o=>o('#af2234',0,.002,.038,.048))
      return
    }
    const prince=name==='prince'
    const rim=group(h,prince?.121:0,.411,.084)
    rim.rotation.z=prince?-.256:.057
    wrap(rim,'crown',gold,[[.018,.172,.135,.048],[.102,.197,.147,.057]])
    patch(rim,0,.075,.149,[[-.208,.143],[-.083,.067],[0,.193],[.079,.081],[.224,.163],[.178,-.006],[-.188,-.006]],gold)
    if(prince){
      for(const d of sides){
        patch(body,0,1.134,.194,[[0,.053],[d*.163,.059],[d*.209,-.075],[d*.056,-.178]],ivory)
        const ankle=limbs[d>0?1:0].leg.joint
        wrap(ankle,'boot cuff','#8c5638',[[-.139,.098,.102,.038],[-.027,.113,.108,.046]])
      }
      wrap(body,'belt','#5b3227',[[.739,.245,.178,.081],[.823,.243,.181,.079]])
      trim(body,0,.782,.198,.137,.092,gold)
      trim(body,0,.782,.216,.082,.059,wood)
    }else{
      for(const d of sides){
        trim(body,d*.169,.798,.185,.067,.584,ivory,d*-.091)
        for(let j=0;j<6;j++)disk(body,d*(.053+j*.047),1.005+.02*j,.197,.076,.098,ivory)
      }
      wrap(body,'brown velvet',c,[[.382,.308,.154,.081],[.697,.251,.167,.086],[.988,.233,.159,.078]])
      wrap(body,'ermine hem',ivory,[[.371,.311,.162,.083],[.446,.307,.169,.089]])
      disk(body,0,.99,.208,.072,.082,gold)
    }
    return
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
    const oldest=name==='nuna',young=name==='agi',sole=young?'#ffcea1':oldest?ivory:'#1756a5'
    const stripes=['#9abdeb','#fee150','#4e335e','#729dda','#2f825b']
    function print(o,r,x,y,j,i){
      if(name==='oppa'){
        if((i+j)%3===1){
          o('#cd3227',x,y,.046,.042)
          r(ivory,x-.023,y-.005,.046,.011)
          o('#79c942',x+.012,y+.04,.018,.011)
        }else{
          o(ivory,x+.009,y+.028,.021,.025,-.43)
          o(ivory,x-.017,y+.029,.016,.028,.69)
          o('#ffd616',x,y,.06,.032)
          for(const k of sides)r(ink,x+k*.012,y-.028,.011,.056)
          o(ink,x-.034,y+.003,.006)
        }
      }else if(oldest){
        if(j%4===2){
          o(ivory,x,y-.009,.034,.027)
          for(const d of sides)o(ivory,x+d*.017,y+.022,.011,.033,d*.141)
        }else if(j%4===1){
          o('#ee6029',x,y-.009,.022,.041,.392)
          o('#488934',x-.014,y+.025,.028,.016)
        }else{
          for(const d of sides)o('#323363',x+d*.018,y-.013,.018,.018)
          o('#2a6153',x+.009,y+.018,.016,.013)
        }
      }else{
        for(const d of sides)o('#635275',x+d*.019,y,.01,.039,-d*.425)
        o('#cd9117',x,y,.012)
        o(gold,x+.058,y+.035,.01)
      }
    }
    const stamps=(o,a,r)=>{
      for(let j=0;j<5;j++){
        if(oldest)r(stripes[j],-.29,j*.121,.59,.126)
        for(let i=0;i<3;i++)print(o,r,(i-1)*.163,.067+j*.121,j,i)
      }
    }
    patch(body,0,.532,.199,soft([[-.28,0],[.278,0],[.242,.53],[0,.609],[-.259,.53]],1),c,stamps,0,397)
    patch(body,0,.544,-.183,soft([[-.259,0],[.267,0],[.233,.518],[0,.558],[-.244,.518]],1),c,stamps,pi,305)
    for(const d of sides){
      if(young){
        disk(body,.115*d,1.068,.227,.131,.119,'#fbca31').rotation.z=d*.39
        disk(h,.382*d,-.047,-.076,.136,.265,locks).rotation.z=d*.211
      }
      if(oldest){
        patch(h,.283*d,.046,-.083,soft([[-.163,-.153],[.127,-.473],[.206,-.483],[.173,-.386],[.233,-.452],[.274,-.359],[.138,.019],[.088,.207],[-.163,.166]],1),locks).scale.x=d
      }
    }
    h.scale.setScalar(young?1.204:1.107)
    for(const l of limbs){
      const h=group(l.foot)
      l.rubber=h
      wrap(h,'rubber boot','#ffc32e',[[.001,.111,.166,.052,0,.035],[.093,.114,.16,.066,0,.041],[.163,.093,.104,.059],[.298,.112,.106,.057]])
      wrap(h,'boot trim','#f08813',[[.279,.115,.113,.047],[.311,.117,.114,.039]])
      wrap(h,'tread','#ca771d',[[0,.121,.166,.062,0,.043],[.036,.123,.176,.052,0,.051]])
      if(young){
        for(let j=-1;j<2;j++)disk(l.foot,j*.049,.057,.204,.026,.032,sole)
        wrap(l.leg.base,'shorts','#ffe193',[[-.186,.112,.114,.071],[.017,.124,.119,.056]])
      }
      for(const [j,part] of [l.leg.base,l.leg.joint,l.arm.base,l.arm.joint].entries()){
        if(young&&j<2)continue
        const w=j<2?.099:.077
        const base=oldest?stripes[j]:c
        if(j<2)wrap(part,'trousers',base,[[-.284,.082,.088,.046],[-.029,.101,.106,.044],[.014,.109,.111,.052]])
        patch(part,0,-.146,j<2?.115:.078,soft([[-w,-.119],[w,-.116],[w,.156],[-w,.158]],1),base,(o,m,r)=>{
          if(oldest)r(stripes[3-j],-w,-.141,w*2,.118)
          print(o,r,0,.038,j,l.i)
          print(o,r,0,-.064,j+1,l.i)
        },0,339)
      }
    }
  }
  if(who==='unicorn.kid'){
    h.scale.setScalar(1.139)
    // Short bob with a curved return behind each ear and three separate
    // folded bangs. A tilted coronet rests on the hair.
    wrap(h,'bob',locks,[[-.296,.282,.107,.076,0,-.141],[-.164,.489,.151,.083,0,-.113],[.169,.448,.191,.101,0,-.091],[.368,.332,.182,.086,0,-.041],[.492,.141,.127,.054,0,-.02]])
    for(const d of sides){
      disk(h,d*.391,-.027,-.018,.106,.249,locks).rotation.z=.179*d
      patch(h,0,0,.198,soft([[.097*d,.403],[.323*d,.382],[.483*d,.072],[.504*d,-.158],[.443*d,-.243],[.438*d,-.083],[.362*d,.1],[.396*d,.026],[.276*d,.149],[.129*d,.331]],1),locks)
    }
    patch(h,0,0,.215,soft([[-.393,.031],[-.391,.29],[-.191,.482],[.121,.522],[.332,.374],[.361,.09],[.272,.191],[.281,.129],[.139,.308],[.012,.104],[.039,.189],[-.183,.063],[-.137,.167],[-.343,.063],[-.306,.142]],1),locks,(o,a,r,l)=>{
      for(let i=0;i<3;i++)l('#d697624d',.015,[-.328+.088*i,.241],[-.205+.071*i,.361],[-.13+i*.063,.406])
    })
    const crown=group(h,-.088,.422,.059)
    crown.rotation.z=.229
    wrap(crown,'coronet',gold,[[0,.124,.114,.047],[.081,.152,.136,.046]])
    patch(crown,0,.011,.146,[[-.113,0],[-.168,.169],[-.071,.091],[0,.215],[.058,.096],[.165,.163],[.125,0]],'#ffcf4e')
    for(const d of [-1,0,1])disk(crown,d*.165,.231-.049*Math.abs(d),.146,.022,.023,gold)
    const wine='#c64163',pink='#ff8fa7'
    for(const l of limbs)wrap(l.arm.base,'puff',pink,[[-.169,.065,.062,.031],[-.117,.111,.098,.042],[-.039,.099,.112,.041],[.043,.069,.058,.03]])
    const cloth=dress.cloth
    wrap(cloth,'ribbon',wine,[[.781,.298,.219,.082],[.865,.276,.197,.079]])
    bow(cloth,0,.831,.256,wine,1.24)
    for(const d of [-1,0,1]){
      const star=group(cloth,d*.25,.458+.041*Math.abs(d),.321-.022*Math.abs(d))
      star.rotation.set(-.211,d*.419,-d*.341)
      patch(star,0,0,.018,Array.from({length:10},(_,i)=>{
        const r=i%2?.051:.103
        return [r*sin(i*pi/5),r*cos(i*pi/5)]
      }),'#ffcf4f')
    }
    return
  }
  if(has(k,'royal fairy prince king')&&edge)disk(body,0,1.022,.204,.048,.061,gold,o=>o('#8dcac5',0,0,.029,.04))
}
