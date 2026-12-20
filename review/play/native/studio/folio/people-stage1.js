import {formed} from './formed.js?v=tales29'
import {wardrobe,finishDoll} from './tailoring.js?v=tales29'
import {paperBody} from '../../cast/paper-body.js?v=folio4'
import {outfit,bellSkirt} from '../../cast/paper-outfit.js?v=fern2'
import {V,group,cut,oval,rect,soft,disk,sides,mix,ease,sin,cos,pi,ink,wood,ivory,red,gold,rose,navy,fern,sky,inks,shade,has,patch,trim} from './paper.js?v=tales29'

export function expression(head,z,w,y,kind,formed=false){
  const eyes=[],brows=[],tears=[],joy=[]
  const portrait=formed?.person
  const insect=formed?.insect
  const softEye=portrait&&formed.young
  const dark=portrait?'#422724':'#392325'
  for(const s of sides){
    const x=s*w
    if(!formed)disk(head,x*1.42,y-.091,z+.002,.074,.055,'#f29373',(o)=>{for(const a of sides)o('#ffce9e',a*.016,0,.006,.019,-.33)})
    const cup=has(kind,'frog crab')
    const eye=group(head,cup?s*.289:x,cup?.288:y,cup?.283:z+.015)
    if(formed){
      const rx=softEye?.041:portrait?.035:kind==='mouse'?.036:.04,ry=softEye?.052:portrait?.044:.048
      cut(eye,oval(0,0,rx,ry),dark,o=>{
        o('#885136',0,-ry*.518,rx*.599,ry*.279)
        o('#fff8db',-rx*.274,ry*.349,rx*.266,ry*.22)
      },0,0,.001,{edgeWidth:0,thickness:.005,pxPerUnit:454}).castShadow=false
      eye.rotation.y=.146*s
    }else disk(eye,0,0,0,cup?.052:.042,cup?.06:.052,ink,(o)=>{o(ivory,-.01,.017,.01);o('#a9633e',.007,-.026,.012,.006)})
    eyes.push(eye)
    joy.push(patch(head,x,y,z+.038,soft([[-.061,-.024],[-.038,.031],[.001,.047],[.044,.028],[.062,-.023],[.026,.005],[0,.014],[-.021,.009]],1),ink))
    brows.push(disk(head,x,y+.092,z+.012,.061,.011,'#653629'));brows.at(-1).visible=!cup
    tears.push(patch(head,x*1.22,y-.093,z+.027,soft([[0,.056],[-.037,-.017],[0,-.061],[.04,-.016]]),sky))
    if(formed){
      const brow=brows.at(-1),lid=joy.at(-1)
      for(const m of [brow,lid]){
        m.rotation.y=.141*s
        m.castShadow=false
        m.position.z=z+.011
      }
      brow.scale.set(.81,.735,1)
      lid.scale.set(.819,.84,.38)
    }
  }
  const smile=patch(head,0,y-.170,z+.052,soft([[-.073,.023],[0,-.016],[.073,.023],[.047,-.026],[0,-.043],[-.047,-.026]]),ink)
  const laugh=patch(head,0,y-.174,z+.062,soft([[-.094,.046],[0,.021],[.094,.046],[.055,-.063],[0,-.081],[-.055,-.063]],1),'#722137',o=>o('#ff9181',0,-.069,.06,.037))
  const talk=disk(head,0,y-.165,z+.059,.061,.055,'#722137',o=>o(rose,0,-.032,.046,.024))
  if(formed)for(const m of [smile,laugh,talk]){
    m.position.y+=portrait?.019:insect?.024:kind==='pig'?-.039:-.009
    m.position.z=portrait?.201:insect?.257:.295
    m.scale.z=.316
    m.scale.x=portrait?.806:.901
    m.rotation.x=portrait?.153:.11
    m.castShadow=false
  }
  let lips
  return (t,o)=>{
    const shut=Math.max(o.shut||0,o.sleep||0,1-Math.abs((t+o.phase)%3.89-.18)/.126)
    eyes.forEach((e,i)=>{
      const s=sides[i]
      e.scale.y=(1-.904*shut)*(1+.169*o.surprise-.196*o.angry);e.position.x=(has(kind,'frog crab')?.289:w)*s+.029*o.look
      joy[i].visible=o.joy>.51||!!o.wink&&s===o.wink;e.visible=!joy[i].visible
      if(formed){
        e.position.z=z+.018-.005*s*o.look
        brows[i].visible=portrait&&!softEye||o.angry+o.sad+o.surprise>.15
        brows[i].scale.y=.646+.313*o.angry
      }
      brows[i].rotation.z=-s*(.08+.42*o.sad-.37*o.angry)
      brows[i].position.y=y+(portrait?.086:.094)+.033*o.surprise-.025*shut
      tears[i].visible=o.cry>.3
      tears[i].position.y=y-.093-.254*((t+i*.23)%1)**2
    })
    if(kind==='wooden'){laugh.visible=talk.visible=smile.visible=false;return}
    laugh.visible=o.joy>.58
    laugh.scale.y=.71+.433*(o.open?o.level:.22)
    talk.visible=!laugh.visible&&(o.open||o.surprise>.74)
    smile.visible=!talk.visible&&!laugh.visible;smile.rotation.z=o.frown||o.sad>.38?pi:0
    if(o.shade>.025){
      if(!lips){
        lips=group(head,0,y-.174,z+.064)
        const dye='#211929'
        disk(lips,0,0,0,.064,.077,dye)
        patch(lips,0,-.002,.004,soft([[-.106,.05],[0,.017],[.112,.05],[.079,-.057],[0,-.089],[-.079,-.057]],1),dye,v=>v('#db7467',0,-.067,.052,.021))
      }
      smile.visible=laugh.visible=talk.visible=false
      lips.visible=true;lips.scale.setScalar(o.shade)
      const [round,grin]=lips.children
      round.visible=o.joy<=.5||!o.joy;grin.visible=!round.visible
      round.scale.y=.826+.291*o.surprise+.215*(o.open?o.level:.143*sin(t*6.2+o.phase))
      grin.scale.y=.937+.139*cos(t*8.631)
    }else if(lips)lips.visible=false
    talk.scale.y=.51+.65*Math.max(o.level,o.surprise,o.joy||0)
  }
}
function hairdo(h,k,c,hair,v){
  if(v.who==='unicorn.kid'||v.who.startsWith('ugly_duckling.')||v.who.startsWith('turnip.')||v.who.startsWith('snow_white.')||v.who==='sun_wind.man')return
  const long=!v.who.startsWith('sleeping_beauty.')&&!v.who.startsWith('rapunzel.')&&!v.who.startsWith('princess_pea.')&&!v.who.startsWith('nutcracker.')&&!v.who.startsWith('night_before.')&&!v.who.startsWith('little_mermaid.')&&!v.who.startsWith('hansel.')&&!v.who.startsWith('gingerbread.')&&!v.who.startsWith('cinderella.')&&!v.kerchief&&!v.plait&&!has(v.who,'turnip.girl patjuk.halmi')&&has(k,'apron girl dress mer royal braid lady fairy witch')
  if(long){
    for(const s of sides){
      const lock=group(h,s*.317,-.096,-.09)
      disk(lock,0,0,0,.152,k==='mer'?.67:.368,hair)
      if((k==='apron'||k==='girl')&&v.who!=='goldilocks.goldi'){
        disk(lock,.072*s,-.148,.071,.132,.152,hair)
        disk(lock,.098*s,-.026,.108,.081,.042,c).rotation.z=s*.63
      }
    }
  }
  disk(h,0,.083,-.209,.436,.436,hair)
  const part=has(k,'boy kid scholar hanbok soldier')?[[.22,.069],[.187,.159],[.118,.067],[.061,.066],[.03,.17],[-.013,.066],[-.206,.081],[-.275,.149]]:[[.234,.127],[.151,.207],[.067,.296],[-.055,.145],[-.205,.072],[-.135,.161],[-.31,.083]]
  patch(h,0,0,.198,soft([[-.438,-.092],[-.46,.206],[-.328,.411],[-.081,.512],[.184,.484],[.367,.379],[.465,.181],[.401,-.056],[.306,.105],...part,[-.327,.156]],1),hair,(o,a,r,l)=>{
    for(let i=0;i<3;i++)l('#fff3d239',.014,[-.368+.085*i,.21],[-.245+.086*i,.331],[-.135+i*.074,.394])
  },0,235)
  if(k==='braid'){const plait=group(h);plait.name='plait';for(let j=0;j<9;j++)disk(plait,.384+.025*sin(j*2.6),-.16-j*.137,.015,.096,.127,hair).rotation.z=(j%2?1:-1)*.53}
  if(v.who==='sunmoon.mom'){
    for(const d of sides)disk(h,d*.289,-.059,-.09,.189,.442,hair).rotation.z=d*.143
  }
  if(v.who.startsWith('heungbu.')||v.who.startsWith('gingerbread.')||v.who.startsWith('hansel.'))return
  if(v.who.startsWith('elves_shoemaker.')&&k==='elf')return
  if(v.who==='cinderella.fairy'||v.who==='bremen.miller'||v.who==='sunmoon.mom'||v.who==='sunmoon.girl'||v.kerchief||v.hat)return
  if(v.who.startsWith('sleeping_beauty.')||v.who.startsWith('rapunzel.')||v.who.startsWith('princess_pea.')||v.who==='patjuk.halmi'||v.who.startsWith('nutcracker.')||v.who.startsWith('night_before.')||v.who.startsWith('magpie.')||v.who.startsWith('kongjwi.')||v.who.startsWith('little_mermaid.')||v.who.startsWith('magic_jar.'))return
  if(v.crown){
    patch(h,0,.388,.116,[[-.167,0],[-.23,.236],[-.083,.114],[0,.283],[.093,.101],[.233,.245],[.159,0]],gold,(o,a,r)=>{r('#b96725',-.17,.024,.34,.018);o(red,0,.098,.036,.047)})
  }else if(has(k,'witch fairy elf dwarf santa girl cap bandit')){
    const tall=has(k,'witch fairy dwarf'),hat=k==='santa'?red:c
    if(k!=='girl'){
      const cone=patch(h,0,.312,.128,soft([[-.41,0],[-.233,.319],[tall?.125:-.016,tall?.717:.34],[.354,tall?.555:.235],[.39,0]],1),hat,(o,a,r)=>r(k==='santa'?ivory:gold,-.38,.059,.78,.06))
      disk(h,0,.306,.161,tall?.57:.42,.068,k==='santa'?ivory:shade(hat))
      if(!tall)disk(h,.302,.55,.137,.087,.086,ivory)
    }else if(v.who!=='turnip.girl')disk(h,.19,.453,0,.224,.203,hair)
  }else if(has(k,'noble scholar hanbok')){
    disk(h,0,.458,-.021,.16,.168,hair)
    if(k==='noble'){trim(h,0,.498,.096,.49,.364,ink);disk(h,0,.329,.161,.625,.048,ink)}
    else trim(h,0,.34,.159,.74,.061,k==='scholar'?ivory:red)
  }else if(k==='soldier'){
    trim(h,0,.553,.1,.704,.535,navy);trim(h,0,.342,.14,.744,.066,gold);disk(h,0,.53,.141,.08,.088,gold)
  }
}
// When a sleeper sits up with both legs extended the lap has three
// sections. Bend the two lower rings towards the toes. Keep the waist
// registered to the hips and return the pleats to their rest positions
// on the first frame out of this pose (also when seeking backwards).
function foldedLap(dress,w,supported){
  if(!w&&!supported&&!dress.extended)return
  const geo=dress.cloth.geometry
  const a=geo.attributes.position
  const base=dress.extended??=a.array.slice()
  for(let i=0;i<base.length;i+=3){
    const y=base[i+1],z=base[i+2]
    if(y>.791){a.array.set(base.subarray(i,i+3),i);continue}
    const hem=y<.482
    a.array[i]=base[i]*(1-w*(hem?.229:.038))
    a.array[i+1]=mix(y,hem?.564+.388*z:.625+.682*z,w)
    a.array[i+2]=mix(z,hem?.417-.069*z:.171+.571*z,w)
  }
  a.needsUpdate=true
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  if(!w&&!supported)delete dress.extended
}
export function person(H,spec){
  const {id,name,kind:k,color,size,hair}=spec,v=wardrobe(spec)
  const c=v.c,skin=k==='goblin'?'#92adce':'#ffcea1',locks=v.hair||inks[hair]||(has(k,'santa elder king dwarf')?inks.ash:has(k,'kid hanbok noble scholar')?ink:shade(wood))
  const skirt=!v.shorts&&has(k,'apron lady fairy witch girl dress royal hanbok braid')
  const rig=paperBody(H.scene,name,size,skirt?{step:.279,swing:.104,footRoll:.33,...(id==='turnip'?{upper:.291,fore:.284}:{})}:{}),{body,neck,root,limbs}=rig
  const trimColor=v.edge||(has(k,'prince soldier king noble royal')?gold:ivory)
  const sleeve=v.who==='sleeping_beauty.granny'?'#794220':v.who==='rapunzel.mother'||id==='patjuk'?ivory:id==='nutcracker'&&has(name,'fritz clara')?ivory:v.who==='nutcracker.fairy'?'#ccda66':id==='magic_jar'&&k==='hanbok'?ivory:id==='kongjwi'?(name==='step'?'#252856':name==='fairy'?'#ffabae':c):k==='goblin'?skin:v.who==='heungbu.hwife'?ivory:v.who==='heungbu.nwife'?'#983577':id==='hansel'&&name!=='witch'||v.who==='gingerbread.grandpa'||v.who==='frog_prince.prin'?ivory:v.who==='elves_shoemaker.shoe'?'#ffe1ae':v.who==='sunmoon.mom'?'#fa9c9b':v.who==='turnip.grandma'?ivory:c
  const wrap=outfit(H,rig,{sleeve,cuff:trimColor,skin,hose:v.hose||(skirt?ivory:navy),shortSleeve:id==='unicorn'||id==='sun_wind'||v.who==='rapunzel.rap'||v.who==='princess_pea.pea'||v.who==='magic_jar.farmer'||id==='little_mermaid'&&name!=='prince'||v.who==='turnip.girl'||k==='elf'||v.who==='elves_shoemaker.shoe'||v.who==='hansel.hans',leather:id==='turnip'||id==='ugly_duckling'?(name==='grandpa'||name==='farmer'?'#3a2824':name==='grandma'?'#774022':red):id==='snow_white'? '#64371e':id==='sleeping_beauty'?(name==='princess'||name==='maid'?ivory:k==='fairy'?shade(c,.716):'#743716'):id==='rapunzel'?'#703719':v.who==='princess_pea.pea'?skin:v.who==='princess_pea.prince'?'#8c5638':id==='patjuk'?'#ce9348':v.who==='nutcracker.clara'?ivory:v.who==='nutcracker.fairy'?'#b9415a':id==='night_before'?'#693627':v.who==='magpie.sch'?'#bc8445':v.who==='magic_jar.farmer'||v.who==='little_mermaid.girl'?skin:id==='kongjwi'?(name==='kong'||k==='fairy'?ivory:name==='pat'?'#bc3057':ink):id==='kkultteok'?(name==='agi'?skin:name==='oppa'?'#216bbe':ivory):k==='goblin'?skin:v.who==='heungbu.heung'?'#c39243':id==='heungbu'?'#382632':id==='hansel'?name==='witch'?'#442134':'#59361f':v.who==='frog_prince.prin'?ivory:v.who==='cinderella.gown'?'#bbeeff':v.who==='cinderella.cind'?wood:v.who==='goldilocks.goldi'?wood:has(k,'girl royal apron')?red:shade(wood),sole:v.who==='princess_pea.pea'?skin:id==='patjuk'?'#9e6839':v.who==='nutcracker.clara'?'#de9986':v.who==='nutcracker.fairy'?'#922b47':v.who==='magic_jar.farmer'||v.who==='little_mermaid.girl'?skin:v.who==='kongjwi.kong'?'#e1c8aa':id==='kkultteok'?(name==='agi'?skin:ivory):v.who==='cinderella.gown'?'#619dd6':ink,trim:v.who==='princess_pea.pea'?skin:trimColor,boots:v.who!=='nutcracker.fritz'&&(id!=='night_before'||k==='santa')&&id!=='magpie'&&id!=='magic_jar'&&id!=='kkultteok'&&!skirt&&v.who!=='hansel.hans'})
  // Only the back and two narrow sides. A folded return keeps an
  // edge-on sleeve from collapsing to a single dark line. Leave room
  // for the drawn pleat, highlights and cuff on the original front.
  for(const {arm} of limbs)if(arm.base.getObjectByName('sleeve')){
    wrap(arm.base,'inner fold',sleeve,[[-arm.upper-.038,.038,.03,.014,0,-.022],[-arm.upper+.042,.06,.046,.023,0,-.032],[-.081,.073,.053,.031,0,-.042],[.029,.047,.043,.018,0,-.029]])
    wrap(arm.joint,'cuff fold',sleeve,[[-arm.lower+.043,.041,.037,.014,0,-.011],[-.104,.056,.049,.021,0,-.021],[-.022,.061,.057,.029,0,-.027],[.031,.038,.046,.013,0,-.026]])
  }
  const dress=skirt&&bellSkirt(H,rig,{hem:.253,dress:v.who==='rapunzel.gothel'?'#60331c':v.who==='nutcracker.fairy'?'#8b375e':v.who==='hansel.step'?'#627080':v.who==='gingerbread.threshb'?'#e4a130':v.who==='kongjwi.kong'?'#f3dfb3':c,apron:v.who==='rapunzel.mother'||v.who==='sleeping_beauty.granny'?null:v.who==='nutcracker.clara'?'#f5a773':k==='apron'||v.who==='hansel.step'?ivory:null,trim:trimColor})
  if(id==='snow_white'&&skirt){
    // The waist of the gown follows the skirt, including the return as
    // the doll bends to sit. Cover the common narrow leather waistband.
    const band=name==='granny'?c:trimColor
    wrap(dress.cloth,'cloth sash',band,[[.789,.299,.213,.099],[.885,.265,.18,.081]])
  }
  const jacket=v.who==='rapunzel.mother'?ivory:v.who==='rapunzel.gothel'?'#61311c':v.who==='nutcracker.clara'?'#f5a773':v.who==='magpie.wife'?'#225342':id==='sunmoon'&&name==='mom'?'#fa9c9b':v.who==='sunmoon.girl'?'#ffb1b3':v.who==='heungbu.hwife'?ivory:v.who==='heungbu.nwife'?'#983577':k==='hanbok'&&color!=='yellow'?ivory:c
  wrap(body,'coat',jacket,[[.569,.235,.157,.079],[.826,.22,.15,.067],[1.089,.264,.149,.071],[1.18,.097,.08,.032]])
  wrap(body,'neck',skin,[[1.106,.089,.071,.032],[1.354,.099,.072,.029]])
  for(const s of sides)trim(body,s*.098,1.084,.154,.183,.096,trimColor,s*.55)
  if(id==='unicorn'||id==='snow_white'||id==='sun_wind'||id==='rapunzel'||id==='princess_pea'||id==='sleeping_beauty'){
    // Embroidered cuffs, brooch, sash and belt belong to this court.
  }else if(id==='patjuk'){
    trim(body,-.056,.998,.17,.078,.425,ivory,.685)
    trim(body,.036,.921,.18,.091,.514,ivory,-.634)
    trim(body,.09,.884,.221,.279,.041,'#b7771a',.226)
    for(const d of sides)trim(body,.062+d*.061,.681,.21,.075,.447,gold,.164*d)
  }else if(id==='nutcracker'){
    // Each jacket, apron and petal layer is cut in waltz.js.
  }else if(id==='magpie'){
    for(const d of sides)trim(body,d*.091,1.076,.178,.251,.043,ivory,d*.617)
  }else if(has(k,'hanbok noble scholar kid')){
    trim(body,0,.991,.17,.074,.38,ivory,-.66)
    trim(body,.055,.887,.194,.211,.049,red)
    trim(body,.068,.762,.193,.053,.247,red,.19)
  }else{
    trim(body,0,.801,.164,.458,.064,has(k,'santa soldier')?ink:shade(c))
    for(let j=0;j<3;j++)disk(body,0,.86+.073*j,.179,.02,.02,trimColor)
  }
  if(v.who==='sunmoon.boy'){
    patch(body,-.148,1.024,.206,soft([[-.066,0],[-.053,.047],[0,.011],[.062,.055],[.071,-.008],[0,-.082]]),red)
  }
  const head=group(neck,0,.392,0)
  if(id==='night_before'&&k==='santa')head.scale.set(1.104,1.024,1.071)
  if(v.who==='goldilocks.goldi')head.scale.setScalar(1.133)
  // Print the cheeks and nose before pressing the face. The jaw, temples
  // and ear tabs meet around the same rounded edge when the doll turns.
  const young=has(k,'kid child girl boy elf')||has(name,'agi oppa nuna goldi clara fritz hans gretel son daughter girl boy')
  const elder=has(k,'santa elder granny dwarf')||has(name,'grandpa grandma father granny')
  const jaw=young?.317:elder?.297:.265,cheek=young?.412:.392
  const faceCut=soft([[0,.376],[.255,.353],[.386,.234],[.395,.052],[cheek,-.119],[jaw,-.25],[.148,-.331],[0,-.345],[-.148,-.331],[-jaw,-.25],[-cheek,-.119],[-.395,.052],[-.386,.234],[-.255,.353]],2)
  formed(head,faceCut,skin,(o,a,r,l)=>{
    for(const d of sides){
      const x=(young?.239:.225)*d
      o(k==='goblin'?'#ca8892':young?'#f39a7c':elder?'#edaa84':'#f3a082',x,-.124,young?.078:.064,.047,.119*d)
      o('#ffdbbb80',x-.013,-.11,.039,.013)
      if(has(name,'goldi hans gretel agi girl son'))for(let j=-1;j<=1;j++)o('#bf724d',x+j*.022,-.123+.012*j*j,.0065)
      if(elder)l('#b67359',.008,[d*.222,-.049],[d*.257,-.06])
    }
    o(k==='goblin'?'#686386':'#cc7756',.002,-.107,elder?.037:.024,elder?.024:.016)
    o(k==='goblin'?'#a2bec6':'#ffdbb4',-.005,-.1,elder?.026:.017,.011)
  },.202)
  if(id==='snow_white'&&k==='dwarf')head.scale.set(1.094,.985,1.066)
  const bare=v.who==='nutcracker.godfather'
  wrap(head,'hair',bare?skin:locks,[[.209,.39,.18,.078],[.368,.323,.173,.069],[.462,.181,.143,.044],[.49,.081,.072,.027]])
  // Join the front fringe and the back paper cut around the temples.
  // The folded return stays visible in profile during a full turn.
  if(!bare)wrap(head,'nape',locks,[[-.323,.128,.052,.031,0,-.153],[-.204,.321,.079,.046,0,-.14],[.109,.423,.098,.063,0,-.121],[.293,.384,.108,.063,0,-.104],[.428,.267,.097,.059,0,-.094],[.487,.142,.074,.039,0,-.087]])
  if(!bare&&!(id==='snow_white'&&has(k,'dwarf witch')))for(const d of sides)wrap(head,'temple',locks,[[-.063,.022,.084,.033,d*.389,.104],[.134,.048,.185,.075,d*.384,.013],[.301,.089,.184,.077,d*.323,.011],[.446,.077,.148,.079,d*.159,.01]])
  for(const s of sides)disk(head,s*.381,-.067,.024,.082,.096,skin,o=>o('#f0966b',0,0,.034,.048))
  if(!bare)hairdo(head,k,c,locks,v)
  finishDoll({head,body,wrap,limbs,dress},spec,v,locks)
  const face=H.printFace&&v.who!=='nutcracker.doll'&&k!=='santa'
    ?H.printFace(head,{name,kind:k,elder,height:young?-.062:-.048,spread:young?.151:elder?.144:.149,lip:elder?-.207:-.194})
    :expression(head,.187,young?.158:elder?.142:.151,young?-.047:-.034,v.who==='nutcracker.doll'?'wooden':k,{person:true,young})
  if(id!=='ugly_duckling'&&id!=='turnip'&&id!=='snow_white'&&id!=='night_before'&&has(k,'santa king elder dwarf cobbler')&&v.who!=='beauty_beast.father'&&v.who!=='elves_shoemaker.shoe'){
    patch(head,0,-.157,.202,soft([[-.351,.065],[-.182,-.055],[0,-.113],[.195,-.05],[.332,.075],[.268,-.159],[.123,-.254],[-.097,-.269],[-.274,-.17]]),locks)
    for(const s of sides)disk(head,s*.081,-.141,.225,.097,.031,locks).rotation.z=-s*.23
  }
  const tail=k==='mer'&&id!=='little_mermaid'?group(body):null
  if(tail){
    wrap(tail,'tail',c,[[.046,.071,.064,.041],[.421,.251,.17,.071],[.735,.219,.15,.082]])
    for(const s of sides)disk(tail,s*.125,.081,.018,.208,.087,c).rotation.z=s*.53
  }
  const extra=group(body)
  if(has(k,'coat prince king')){
    patch(extra,0,0,-.171,soft([[-.281,1.121],[.267,1.12],[.413,.391],[0,.312],[-.394,.38]]),k==='coat'?wood:shade(c))
    for(const s of sides)trim(extra,s*.147,.855,.19,.171,.52,k==='coat'?wood:c,s*.071)
  }
  const normalStep=rig.measure.step,normalSwing=rig.measure.swing
  function pose(t,o){
    const {x,y,z,yaw,walk,reach,pull,lean,down,look,sleep}=o
    const side=look>0?1:0,weights=[pull,pull]
    weights[side]=Math.max(reach,pull)
    const hands=sides.map(s=>[s*(pull?.137:.357),pull?.991:.99+.204*o.surprise+.071*sin(3*t),pull?.545:.364])
    // Rotation order belongs to this pose. A child tucked into bed cannot
    // leave a different set of axes behind when seeking back to the river.
    root.rotation.set(0,yaw,o.roll,o.rotationOrder||'XYZ')
    const stride=o.run||0
    const units=size*(o.groundScale||1)
    rig.measure.step=mix(normalStep,skirt?.354:.547,stride)
    rig.measure.swing=mix(normalSwing,skirt?.146:.321,stride)
    const {turn,sway}=rig.pose({x,y,z,yaw,dist:walk.d/units,distance:walk.total/units,heading:walk.dir,
      hands:o.hands||hands,weights:o.weights||weights,worldHands:o.worldHands,lean,down,roll:(o.tilt||0)+.021*sin(t*2+o.phase),twist:o.twist||(pull?-.16:0)})
    if(head.userData.knot)head.userData.knot.rotation.set(-.276+.359*lean,.33*look,.101+.457*look+.066*sin(t*3.617)+.17*sway)
    if(head.userData.hat)head.userData.hat.visible=!o.noHat
    if(dress){
      dress.fit()
      foldedLap(dress,o.extendedLegs||0,o.clothPlane!==undefined)
      dress.cloth.visible=!o.behindCounter
      // Roll the folded skirt forward about its waistband when sitting.
      const sit=o.seat||0,angle=.852*sit
      dress.cloth.rotation.x=-angle
      dress.cloth.position.y+=.806*(1-cos(angle))
      dress.cloth.position.z=.806*sin(angle)
      if(o.resting!==undefined||dress.rest){
        dress.rest??=dress.cloth.scale.clone()
        const gather=o.resting||0
        dress.cloth.scale.copy(dress.rest).multiply(V(1+.303*gather,1-.389*gather,1+.299*gather))
        dress.cloth.position.y+=.864*.389*gather
      }
    }
    // aim() has already levelled the ankle against the shin. Compose
    // the pose with that correction so the sole keeps its floor contact.
    if(o.seat)for(const l of limbs){
      const hang=.088*sin(t*5.841+l.i*pi)*(o.kick||0)
      const goal=o.groundSeat?V(l.s*.133,rig.measure.ankle,.247):V(l.s*.141,.235+hang*.43,.282+hang*.914)
      l.legError=l.leg.aim(l.support.clone().lerp(goal,o.seat),0)
      l.leg.end.rotateY(l.s*.119).rotateX(o.groundSeat?0:-.29*o.seat-.9*hang)
    }
    if(o.extendedLegs)for(const l of limbs){
      const p=id==='turnip'?V(l.s*.137,.261+.064*l.s,.429):V(l.s*.137,.493,.444)
      l.legError=l.leg.aim(l.support.clone().lerp(p,o.extendedLegs),0)
      l.leg.end.rotateY(l.s*.075).rotateX(-1.271*o.extendedLegs)
    }
    if(o.toes){
      // Raise the heels about the toe edge. Keep both toe tips planted.
      const pitch=.542*o.toes
      root.position.y+=size*(o.scale??1)*(.196*sin(pitch)-rig.measure.ankle*(1-cos(pitch)))
      for(const l of limbs)l.leg.end.rotateX(pitch)
    }
    if(o.tipBack){
      const l=limbs[1]
      l.legError=l.leg.aim(l.support.clone().lerp(V(.178,.282,-.359),o.tipBack),0)
      l.leg.end.rotateX(.869*o.tipBack)
    }
    if(o.offerSole){
      const l=limbs[0]
      const p=V(-.157,.222,.283)
      l.legError=l.leg.aim(l.support.clone().lerp(p,o.offerSole),0)
      l.leg.end.rotateY(-.063).rotateX(-.147*o.offerSole)
    }
    if(o.leap)for(const l of limbs){
      const leg=V(l.s*.143,.141+(l.i?.062:.133),l.i?.221:-.194)
      l.legError=l.leg.aim(l.support.clone().lerp(leg,o.leap),0)
      l.leg.end.rotateY(.081*l.s).rotateX((l.i?-.17:.362)*o.leap)
    }
    if(o.ride)for(const l of limbs){
      const hoof=V(l.s*.396,.261,.122)
      l.legError=l.leg.aim(l.support.clone().lerp(hoof,o.ride),0)
      l.leg.end.rotateY(.105*l.s).rotateX(-.269)
    }
    if(o.climb)for(const l of limbs){
      const swing=sin(o.climb)*l.s
      const goal=o.climbing?V(l.s*.123,.196+.077*swing,.164+.062*swing):V(l.s*(.195+.057*swing),.263+.149*swing,.263+.044*swing)
      l.legError=l.leg.aim(l.support.clone().lerp(goal,o.tuck??1),0)
      l.leg.end.rotateY(l.s*.158).rotateX(-.194).rotateZ(.096*swing)
    }
    if(o.genuflect){
      // The support boot steps forward. The other shin folds back until
      // its knee and the rolled toe both bear on the paper stage.
      const w=o.genuflect
      const heel=ease(w,.454,1)
      for(const l of limbs){
        const rear=l.s===1
        const advance=rear?-heel:ease(w,0,.456)
        const pitch=rear?1.391*heel:0
        const y=rig.measure.ankle*cos(pitch)+.195*sin(pitch)+.036*sin(pi*Math.abs(advance))
        const foot=V(l.s*rig.measure.stance,y,(rear?.249:.276)*advance)
        l.legError=l.leg.aim(foot,0)
        l.leg.end.rotateX(pitch)
      }
    }
    if(o.supports){
      // Solve each ankle on its own tread. The play specifies the actual
      // sole centre so changing the actor's height never moves the stair.
      const scale=root.scale.x
      for(const l of limbs){
        const contact=o.supports[l.i]
        const target=contact.p.clone()
        target.y+=scale*rig.measure.ankle
        const v=root.worldToLocal(target)
        l.legError=l.leg.aim(v,0)
        l.leg.end.rotateY(l.s*.057).rotateX(contact.pitch||0)
      }
    }
    if(dress&&o.clothPlane!==undefined){
      // Press the edge of the pleats flat against the mattress. The
      // inverse matrix lets the hem keep its contact as the hips turn.
      const mesh=dress.cloth,geo=mesh.geometry,a=geo.attributes.position
      mesh.updateWorldMatrix(true,false)
      const inverse=mesh.matrixWorld.clone().invert()
      const v=V()
      for(let i=0;i<a.count;i++){
        v.fromBufferAttribute(a,i).applyMatrix4(mesh.matrixWorld)
        if(v.y<o.clothPlane){
          v.y=o.clothPlane
          v.applyMatrix4(inverse)
          a.setXYZ(i,v.x,v.y,v.z)
        }
      }
      a.needsUpdate=true
      geo.computeVertexNormals()
      geo.computeBoundingSphere()
    }
    head.userData.style?.(t,o)
    extra.visible=id!=='snow_white'&&id!=='sleeping_beauty'&&id!=='rapunzel'&&id!=='princess_pea'&&!o.uncoat&&id!=='nutcracker'&&id!=='frog_prince'
    if(k==='braid')head.getObjectByName('plait').visible=!o.short
    head.rotation.set(-.104+.017*cos(t*2)+.072*o.level+o.nod,-(id==='sunmoon'?.19:.53)*sin(turn)+.157*look+(o.focus||0),.039*sway+.029*sin(2*t+o.phase)+.21*sleep,'YXZ')
    face(t,o)
    for(const l of limbs){
      if(l.rubber)l.rubber.visible=!!o.boots
      l.leg.base.visible=!tail&&!o.hideFeet
      const w=(o.weights||weights)[l.i]
      const style=o.signs?.[l.i]||(pull>.34||o.hold&&l.i===side?'hold':w>.54?'open':'rest')
      const angle=style==='point'?l.s*(o.fingerAngle??1.63):style==='open'?undefined:w*l.s*.81
      l.gesture.show(style,0,angle)
    }
  }
  return {root,pose,rig,head,human:true,dress,height:2.09*size}
}
