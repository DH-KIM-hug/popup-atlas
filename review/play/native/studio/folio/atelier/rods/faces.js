// One cutting pattern unit is the width of the child's cheeks. Layer the
// crown *behind* the ears and the snout in front so the edges catch light.
import {inks,shade,has,soft,petal,sin,cos,ease} from '../../paper.js?v=tales29'
import {at,card,circle,curve,tile,ink,skin,pink,cream,gold,red} from './stock.js'
const sides=[-1,1],blush='#f78376',coffee='#784026'
export const birds='rooster hen duck chick young baby swan goose magpie swallow redbreast bluebird bird crane gull owl'
const long='horse donkey unicorn deer fawn'
const crowns='king prince royal mer'
const korean='hanbok noble scholar kid'
export const human='apron royal elder boy girl prince lady witch scholar noble child cap cobbler dress fairy soldier elf hanbok kid king bandit dwarf braid santa mer coat thief'
export function palette({kind:k,id,name,color,hair}){
  const c=inks[color]||cream
  const local=has(k,korean)||has(id,'sunmoon heungbu kongjwi magpie magic_jar kkultteok red_car patjuk')
  const hood=id==='red_hood'&&name==='hood'
  const elder=has(k,'elder santa dwarf')||/grann|halmi|grand/.test(name)
  const locks=elder?'#ece0cc':inks[hair]||(local?'#35242a':coffee)
  const girl=has(k,'apron royal girl lady witch dress fairy hanbok braid mer')&&name!=='king'
  const person=has(k,human)
  const bird=has(k,birds)
  const special={cookie:'#ce7a31',hopper:'#8cb044',lion:'#f9ad3a',fox:'#e86b2e',ant:'#c9553b',tiger:'#ed8d27',donkey:'#928b8a',pig:'#f99e90',wolf:'#878391',squirrel:'#bb5826',baby:'#b3a89c',beast:'#925128',dog:'#fff1d1'}
  const fur=person?skin:(special[k]||c)
  const coat=id==='three_pigs'&&k==='pig'?(inks[hair]||'#ba4447'):id==='wolf_goats'&&k==='goat'?(name==='mom'?red:inks[{kid:'red',two:'sky',three:'gold',four:'plum',five:'fern',six:'blue',seven:'rose'}[name]]):hood?red:name==='snow'?'#35638c':c
  return {id,k,name,c,person,bird,hood,elder,girl,fur,coat,locks,local}
}
export function rosette(p,x,y,z,r,c=red){
  card(p,petal(5,0,0,r,r,.24),c,x,y,z,null,.015)
  circle(p,x,y,z+.022,r*.37,r*.37,gold,.012)
}
function headdress(p,v){
  const {k,locks,elder,local,hood,girl,name,coat,id}=v
  if(hood){
    card(p,curve([-.64,-.36],[-.79,.2,-.45,.72,.08,.722],[.642,.722,.889,-.35,.53,-.51],[.17,-.75,-.45,-.677,-.64,-.36]),red,0,0,-.087)
    tile(p,0,-.39,-.061,1.25,.34,'#992126')
  }
  const long=girl&&!elder&&!local&&!hood
  circle(p,0,long?-.038:.05,-.052,.58,long?.637:.522,locks)
  if(local&&girl||elder&&girl)circle(p,.17,.499,-.055,.228,.179,locks)
  if(long)for(const s of sides)circle(p,s*.406,-.218,-.043,.225,.363,locks)
  for(const s of sides){
    const lock=circle(p,s*.239,.319,.036,.314,.148,locks,.024,(o,l,r,line)=>line('#ffeeb842',.012,[-.22,.03],[-.093,.077],[.03,.09]))
    lock.rotation.z=-s*(girl?.48:.26)
  }
  if(girl&&!elder&&!local)circle(p,-.113,.37,.065,.191,.119,locks).rotation.z=.59
  if(hood)rosette(p,-.43,.35,.084,.116,'#f5bf43')
  else if(name==='snow'||name==='mirror'){
    for(const s of sides)circle(p,s*.114,.536,.08,.15,.091,red).rotation.z=.31*s
    circle(p,0,.526,.114,.08,.07,'#a42528')
  }else if(has(k,crowns)&&k!=='mer'&&name!=='kid'||has(name,'king queen reflection')){
    card(p,soft([[-.237,.45],[-.315,.751],[-.122,.639],[0,.826],[.14,.633],[.309,.735],[.236,.45]],1),gold,0,0,.07,(o,l,r)=>{
      r('#fff3a2',-.24,.483,.48,.027)
      o(red,0,.602,.049)
    })
  }else if(k==='witch'||k==='fairy'||k==='dwarf'||k==='elf'||k==='santa'){
    const pointed=k==='witch',hat=pointed?'#422343':coat
    card(p,curve([-.47,.385],[-.281,.789,.012,1.031,.46,.771],[.189,.815,.43,.666,.501,.37]),hat,0,0,0)
    if(pointed||k==='fairy'){
      tile(p,0,.475,.058,.797,.113,pointed?'#bd5444':gold,.032)
      circle(p,0,.389,.089,.717,.111,hat,.029)
      rosette(p,-.295,.51,.108,.109,gold)
    }else{
      tile(p,0,.386,.061,1.075,.157,k==='santa'?cream:shade(hat,.86),.025)
      circle(p,.451,.763,.04,.123,.118,cream)
    }
  }else if(has(k,'noble scholar')){
    tile(p,0,.61,.065,.591,.418,ink,0,1)
    circle(p,0,.423,.101,.755,.073,'#37252b')
    tile(p,0,.515,.107,.589,.036,'#75442a')
  }else if(k==='soldier'){
    tile(p,0,.573,.074,.813,.408,ink,0,1)
    tile(p,0,.43,.103,.88,.074,gold)
    rosette(p,0,.579,.123,.101,gold)
  }else if(k==='cap'||k==='cobbler'||k==='bandit'||k==='thief'){
    circle(p,0,.434,.064,.535,.229,coat)
    tile(p,0,.379,.093,1.132,.117,k==='bandit'?ink:shade(coat,.78))
    if(k==='bandit')circle(p,.365,.45,.123,.084,.089,gold)
  }else if(girl||k==='mer')rosette(p,-.412,.363,.069,.105,has(name,'pat queen')?gold:'#f96459')
  if(elder&&!girl){
    card(p,petal(11,0,0,.466,.319,.078),cream,0,-.29,.019)
    for(const d of sides)circle(p,.123*d,-.154,.118,.15,.075,'#fff8e9').rotation.z=-.24*d
  }
  if(k==='soldier'||k==='bandit'||k==='noble'){
    for(const d of sides)circle(p,.115*d,-.143,.108,.126,.058,ink).rotation.z=d*.224
  }
}
function ears(p,v){
  const {k,fur,id,name,coat,bird}=v
  if(k==='lion'||k==='beast'){
    card(p,petal(12,0,0,.829,.762,.076),k==='lion'?'#b64a20':'#653427',0,0,-.144)
    card(p,petal(11,0,0,.73,.649,.064),k==='lion'?'#dc6420':'#844121',0,0,-.106)
  }
  if(k==='frog'||k==='cookie'||k==='turtle')return
  if(bird){
    if(k==='rooster'||k==='hen'){
      for(let j=-1;j<=1;j++)circle(p,j*.162,.473,-.06,.112,j?.147:.201,red).rotation.z=-.37*j
      circle(p,.016,-.437,-.046,.117,.152,red)
    }else if(k==='chick'||k==='baby')circle(p,-.079,.451,-.055,.069,.138,fur).rotation.z=.59
    return
  }
  if(k==='sheep')card(p,petal(10,0,0,.656,.569,.09),cream,0,.033,-.083)
  if(k==='unicorn'){
    card(p,soft([[-.135,.351],[.054,.988],[.127,.378]],1),gold,0,0,-.036,(o,l,r,line)=>{
      for(let i=0;i<3;i++)line('#fff2ac',.021,[-.139,.48+i*.113],[.13,.55+i*.113])
    })
    for(let j=0;j<4;j++)circle(p,-.329-j*.065,.135-j*.153,-.061,.27,.283,['#db5681','#dca240','#63bca9','#7778bd'][j])
  }
  for(const d of sides){
    const ear=at(p,d*.373,.313,-.075)
    if(has(k,'ant hopper')){
      tile(ear,-.033*d,.185,0,.039,.535,ink,-d*.27)
      circle(ear,.039*d,.461,0,.078,.073,fur)
    }else if(has(k,'wolf cat fox squirrel')){
      card(ear,soft([[-.233,-.142],[.105*d,.437],[.24,-.146]],1),fur)
      card(ear,soft([[-.117,-.047],[.074*d,.257],[.128,-.056]],1),pink,0,0,.03)
    }else if(has(k,'donkey rabbit')){
      ear.rotation.z=-d*(k==='rabbit'?.23:.335)
      const w=k==='rabbit'?.145:.132,h=k==='rabbit'?.401:.328
      circle(ear,0,h*.72,0,w,h,fur)
      circle(ear,0,h*.72,.029,w*.52,h*.773,pink)
    }else if(k==='pig'){
      card(ear,soft([[-.247,-.09],[.016,.28],[.267,.006],[.219,-.201]],2),shade(fur,.797))
    }else if(k==='dog'||k==='puppy'){
      circle(ear,.149*d,-.138,.051,.205,.353,'#bc743f').rotation.z=.27*d
    }else if(has(k,long+' goat sheep cow ox boar beast')){
      if(has(k,'ox cow goat beast deer fawn')){
        tile(ear,-d*.112,.155,.014,.092,.345,k==='goat'?'#d49656':cream,-d*.348)
        if(k==='deer'||k==='fawn')tile(ear,-d*.051,.194,.018,.187,.063,cream,d*.36)
      }
      circle(ear,d*.13,.028,0,.219,.121,fur).rotation.z=d*.43
      circle(ear,d*.16,.047,.029,.124,.056,pink).rotation.z=d*.43
    }else{
      const w=k==='mouse'?.284:.208
      circle(ear,.019*d,.024,0,w,w,shade(fur,.91))
      circle(ear,.019*d,.024,.031,w*.61,w*.61,k==='bear'?cream:pink)
    }
  }
  if(k==='mouse'&&name==='king')card(p,[[-.18,.371],[-.24,.62],[-.062,.534],[0,.69],[.11,.534],[.235,.62],[.18,.37]],gold,0,0,.044)
  if(k==='goat'||k==='pig'&&name==='mom')rosette(p,-.322,.378,.062,.11,coat)
  if(id==='three_pigs'&&k==='pig'&&name!=='mom'){
    circle(p,0,.424,.037,.32,.147,coat)
    tile(p,.045,.366,.069,.761,.082,name==='piga'?'#f6cb64':shade(coat,.85))
  }
}
export function face(parent,v){
  const {person,k,fur,bird,name,elder,girl}=v
  const p=at(parent),froggy=k==='frog',snub=has(k,'pig boar cow ox'),billed=bird&&k!=='owl'
  const muzzle=!person&&!bird&&!has(k,'frog turtle ant hopper cookie')
  const tint=k==='sheep'?'#805141':fur
  const dome=curve([0,.484],[-.357,.484,-.542,.262,-.562,-.058],[-.587,-.364,-.319,-.458,0,-.458],[.334,-.458,.607,-.344,.563,-.051],[.537,.273,.33,.484,0,.484])
  card(p,dome,tint,0,0,0,(o,l,r,line)=>{
    if(k==='cookie')for(const s of sides)o(cream,s*.328,-.091,.026)
    if(k==='tiger'||k==='cat')for(let j=-1;j<=1;j++)o(shade(fur,.29),j*.132,.412,.045,.144,.19*j)
    if(k==='dog'||k==='puppy')o('#d8954e',-.231,.078,.185,.19)
    if(k==='ant'||k==='hopper')for(const d of sides)o(cream,d*.233,.038,.172,.213)
    if(has(k,'swallow magpie owl wolf fox raccoon'))for(const d of sides)o(cream,d*.206,-.086,.259,.252)
    if(has(k,'horse donkey deer fawn'))o(cream,0,.251,.076,.192)
    if(has(k,'mouse cat fox tiger rabbit'))for(const d of sides)for(const y of [-.205,-.136])line(ink,.012,[d*.36,y],[d*.509,y-.033])
  })
  if(k==='cookie')card(p,petal(18,0,0,.612,.55,.047),'#fff2ce',0,0,-.025)
  if(person)headdress(p,v)
  else ears(p,v)
  const bonnet=at(p,0,0,.124)
  if(k==='wolf'&&v.id==='red_hood'){
    card(bonnet,petal(13,0,0,.591,.166,.088),cream,0,.298,.019)
    card(bonnet,curve([-.509,.377],[-.493,.854,.483,.917,.512,.373]),'#bc8acd',0,0,0,(o,l,r,line)=>{
      for(let j=-2;j<=2;j++)o(cream,j*.15,.465+.09*cos(j),.034)
    })
    rosette(bonnet,-.339,.397,.054,.088)
  }
  const look=at(p,0,0,.042),eyes=[]
  const eyeY=froggy?.334:person?-.03:.015
  for(const d of sides){
    const x=d*(froggy?.275:.228)
    if(froggy){
      circle(p,x,.331,.019,.218,.214,fur)
      circle(p,x,.34,.048,.149,.144,cream)
    }
    const lid=at(look,x,eyeY,froggy?.038:0)
    const pupil=circle(lid,0,0,.022,.059,.068,ink,.014,null,.004)
    const shut=card(lid,curve([-.089,-.014],[-.072,.087,.062,.087,.091,-.014],[.091,-.036],[.028,.026,-.031,.026,-.089,-.036]),ink,0,0,.024,null,.011,310,.004)
    const brow=tile(lid,0,.129,.028,.135,.03,ink,d*.438)
    const tear=circle(lid,d*.014,-.138,.074,.044,.079,'#94dafa')
    eyes.push({pupil,shut,brow,tear,d})
    circle(look,d*.36,froggy?.004:-.132,0,.085,.072,person?blush:pink,.017)
    if(person&&elder&&girl)card(look,curve([x-.113,eyeY],[x-.113,.121,x+.113,.121,x+.113,eyeY],[x+.113,-.187,x-.113,-.187,x-.113,eyeY]),'#ad7d45',0,0,-.006,null,.014)
  }
  const snout=at(look,0,muzzle?-.178:-.206,.054)
  if(muzzle){
    const w=has(k,long+' ox cow wolf')?.287:.23
    circle(snout,0,0,0,w,.18,snub?'#f57c77':cream,.023)
    if(snub)for(const d of sides)circle(snout,d*.085,.033,.028,.031,.047,'#904133')
    else circle(snout,0,.087,.042,k==='mouse'?.041:.078,.055,k==='rabbit'?blush:ink,.025)
  }
  if(k==='crane'){
    card(snout,soft([[-.039,.176],[.791,-.037],[-.039,.021]],1),'#c7782a')
    circle(p,0,.411,.053,.198,.098,red)
  }
  if(bird)card(snout,soft([[-.15,.105],[0,.204],[.15,.105],[0,-.024]],1),gold)
  const mouth=at(snout,0,bird?.054:muzzle?-.044:.016,.042)
  const smile=card(mouth,curve([-.105,.036],[-.091,.061,-.078,.043,-.066,.026],[-.02,-.033,.028,-.031,.072,.033],[.101,.068,.117,.041,.102,.009],[.047,-.091,-.056,-.093,-.105,.036]),ink,0,0,.002,null,.013,350,.004)
  const talk=circle(mouth,0,0,.002,.094,.088,'#6c3021',.015,o=>o('#fd8a7a',0,-.066,.06,.026),.004)
  if(billed)circle(mouth,0,-.015,.022,k==='crane'?.27:.158,.054,'#f19134')
  return {p,act(o,t,dir){
    bonnet.visible=(o.bonnet??o.disguise??0)>.45
    const sleep=o.sleep>.44||o.shut>.54,sad=o.sad>.49||o.cry>.25,angry=o.angry>.33
    look.position.x=dir*(froggy?.039:person?.061:.102)
    if(k==='crane')snout.scale.x=dir<0?-1:1
    snout.position.x=dir*(person?.008:.04)
    const blink=Math.max(0,1-Math.abs((t+o.phase*2)%4.178-1.51)/.104)
    for(const {pupil,shut,brow,tear,d} of eyes){
      shut.visible=sleep||o.joy>.72
      shut.rotation.z=sleep?Math.PI:0
      pupil.visible=!shut.visible
      pupil.scale.y=Math.max(.071,1-blink)
      brow.visible=!sleep&&!froggy&&(angry||sad)
      brow.rotation.z=(angry?.37:-.41)*d
      tear.visible=o.cry>.36
      tear.position.y=-.12-.124*((t*1.82+o.phase)%1)
    }
    talk.visible=!!o.open||o.surprise>.49
    talk.scale.y=.6+.52*Math.max(o.surprise||0,o.level||0)
    smile.visible=!talk.visible&&!billed
    smile.rotation.z=sad||angry?Math.PI:0
    smile.scale.x=sleep?.53:1
  }}
}
