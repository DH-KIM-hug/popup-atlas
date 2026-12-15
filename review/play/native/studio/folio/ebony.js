import {V,pi,sin,cos,sides,group,patch,trim,disk,block,board,oval,rect,petal,soft,leaf,ink,ivory,wood,red,rose,fern,sky,gold,navy,inks,mix,ease,shade,has} from './paper.js?v=tales26'
import {folds} from './tide.js?v=tales26'
import {gaitAt} from '../../cast/rig.js'

const silk='#fff6de',honey='#f6c435',brass='#ba7430',cocoa='#512e1e'
function circlet(h,wrap,small=false){
  const a=group(h,0,.389,.087)
  a.rotation.z=small?-.052:.121
  wrap(a,'crown',honey,[[0,.171,.132,.047],[.073,.187,.154,.047]])
  for(let j=-1;j<=1;j++){
    const v=group(a,.113*j,.041,.134-.031*j*j)
    v.rotation.y=.79*j
    const r=small?.17:.23
    patch(v,0,0,0,[[-.08,0],[j*.069,r],[.082,0]],honey)
    if(!small)disk(v,j*.069,r,.016,.032,.033,honey)
  }
  return a
}
function cropped(h,wrap,c){
  for(const d of sides){
    wrap(h,'bob',c,[[-.268,.076,.046,.039,d*.353,-.079],[-.193,.177,.171,.091,d*.342,-.052],[.132,.111,.204,.091,d*.347,.009],[.329,.081,.177,.079,d*.279,.007]])
    disk(h,.386*d,-.079,.126,.082,.178,c).rotation.z=.104*d
    disk(h,.335*d,-.243,.084,.112,.054,c).rotation.z=.451*d
    const wisps=patch(h,d*.353,-.021,.116,soft([[.03*d,.146],[.112*d,.181],[.151*d,-.161],[.083*d,-.221],[.09*d,-.086]],1),shade(c,1.269))
    wisps.rotation.z=.29*d
  }
  // The little square fringe is cut with five uneven nicks.
  patch(h,0,0,.207,soft([[-.394,.031],[-.422,.179],[-.353,.32],[-.199,.427],[.07,.473],[.356,.352],[.417,.064],[.294,.115],[.257,.211],[.262,.102],[.171,.095],[.136,.173],[.136,.092],[-.101,.097],[-.113,.197],[-.15,.099],[-.244,.105],[-.226,.208],[-.282,.099]],1),c,(o,a,r,l)=>{
    for(let j=0;j<3;j++)l('#ffc8aa35',.01,[.157+.05*j,.336],[.251+.049*j,.227])
  })
}
function dwarf({h,body,wrap,limbs},name,c,hair){
  const i=name.charCodeAt(5)-97
  const curve=[-.219,.281,.226,-.241,.196,.254,-.119][i]
  const cap=group(h,0,.267,0)
  cap.rotation.z=.058*sin(1.769*i)
  const height=.492+.079*cos(i*2.14)
  wrap(cap,'soft cap',c,[[-.135,.478,.264,.111],[.001,.474,.271,.126],[.187,.382,.213,.093,curve*.117],[.38,.235,.133,.081,curve*.293],[height+.109,.138,.079,.057,curve*.876],[height+.146,.056,.04,.019,curve*1.193]])
  wrap(cap,'knit band',shade(c,.836),[[-.151,.483,.274,.118],[-.082,.487,.279,.113],[-.061,.481,.269,.121]])
  const q=group(cap,curve*1.133,height+.104,0)
  q.rotation.z=-Math.sign(curve)*2.328
  wrap(q,'floppy end',c,[[-.094,.081,.066,.056],[.097,.069,.056,.026],[.174,.011,.012,.005]])
  h.userData.hat=cap
  const beard=group(h,0,-.133,.094)
  for(let j=-3;j<=3;j++){
    const x=.092*j
    disk(beard,x,-.199+.0146*j*j,.034,.135,.117+.029*cos(i*3.14),hair)
  }
  for(const d of sides){
    disk(beard,.311*d,-.051,.018,.084,.171,hair).rotation.z=-d*.421
    disk(h,.057*d,-.146,.226,.106,.033,silk).rotation.z=-d*.186
  }
  wrap(h,'round nose','#f2a56f',[[-.151,.052,.046,.029,0,.246],[-.077,.099,.071,.04,0,.251],[-.005,.056,.047,.017,0,.244]])
  wrap(body,'wool shirt',c,[[.403,.362,.197,.109],[.813,.241,.189,.124]])
  wrap(body,'belt',cocoa,[[.625,.327,.216,.12],[.742,.301,.201,.127]])
  trim(body,0,.685,.236,.193,.153,honey)
  trim(body,0,.685,.259,.124,.081,cocoa)
  for(const limb of limbs)wrap(limb.foot,'boot trim',shade(cocoa,1.318),[[.204,.104,.109,.065],[.263,.109,.113,.061]])
  h.userData.style=(t,o)=>{
    cap.rotation.z=.054*sin(1.76*i)+.078*sin(4.2*t+i)+.131*o.lean
    cap.rotation.x=-(o.tipHat||0)*.211
    q.rotation.z=-Math.sign(curve)*2.328+.125*sin(4.779*t+i)
    beard.rotation.x=.205*o.nod+.149*o.level
  }
}
export function appleCostume(parts,spec,v,hair){
  const {h,wrap,body,limbs}=parts
  const {name,kind:k}=spec,{c,edge}=v
  if(k==='dwarf')return dwarf(parts,name,c,hair)
  if(name==='snow'||name==='mirror'){
    cropped(h,wrap,hair)
    circlet(h,wrap,true)
    const bow=group(body)
    h.userData.style=(_,o)=>{bow.visible=!o.behindCounter}
    wrap(body,'blue ribbon',edge,[[.786,.273,.203,.094],[.898,.258,.19,.092]])
    for(const [j,d] of sides.entries()){
      const a=limbs[j].arm.base
      wrap(a,'pleated puff',c,[[-.264,.067,.069,.04],[-.217,.112,.09,.043],[-.057,.126,.107,.079],[.036,.093,.103,.051]])
      disk(bow,.226*d,.821,-.183,.176,.101,edge).rotation.z=d*.364
      trim(bow,.278*d,.574,-.208,.144,.512,edge,d*.434)
      trim(body,.094*d,1.097,.177,.197,.082,silk,-d*.19)
      disk(limbs[j].foot,0,.113,.119,.065,.017,cocoa)
    }
    return
  }
  if(name==='queen'||name==='reflection'){
    const crown=circlet(h,wrap)
    crown.rotation.z=.112
    for(const d of sides){
      const bun=group(h,.273*d,.244,-.101)
      disk(bun,.047*d,.04,0,.239,.201,hair)
      disk(bun,.054*d,.019,.004,.235,.213,hair).rotation.y=d*.864
      patch(h,0,0,.192,soft([[0,.477],[.354*d,.341],[.42*d,.054],[.316*d,-.11],[.281*d,.014],[-.034*d,.226]],1),hair)
      disk(h,.359*d,-.124,.176,.032,.047,honey)
      const epaulette=limbs[d===1?1:0].arm.base
      wrap(epaulette,'puff',shade(c,1.44),[[-.166,.116,.11,.061],[-.075,.131,.106,.066],[.025,.116,.101,.06],[.064,.062,.083,.049]])
      wrap(epaulette,'piping',honey,[[-.211,.102,.092,.056],[-.171,.11,.099,.046]])
      patch(body,0,0,-.193,[[d*.038,.874],[.534*d,1.412],[d*.316,1.476],[d*.04,1.361]],'#391d43')
      trim(body,.116*d,.786,.197,.269,.06,honey,.316*d)
    }
    const flush=group(h,0,-.111,.219)
    for(const d of sides)disk(flush,d*.221,0,0,.129,.094,'#d44e42')
    h.userData.style=(t,o)=>flush.scale.setScalar(o.redFace||.0001)
    return
  }
  if(name==='granny'){
    wrap(h,'hood',c,[[-.349,.421,.193,.101,0,-.153],[-.032,.531,.244,.126,0,-.16],[.368,.438,.304,.169,0,-.082],[.588,.203,.23,.162,.024,-.094],[.647,.128,.111,.077,.124,-.164]])
    for(const d of sides){
      patch(h,0,0,.211,soft([[.576*d,-.374],[.466*d,.279],[.131*d,.627],[-.017*d,.615],[-.039*d,.479],[.338*d,.105],[.301*d,-.288]],1),c)
      trim(h,d*.168,.317,.225,.428,.041,shade(c,1.176),-d*.727)
      wrap(body,'wool cape',c,[[.191,.186,.119,.058,d*.358,-.159],[.337,.181,.119,.069,d*.331,-.156],[1.031,.123,.092,.059,d*.279,-.044],[1.201,.158,.074,.049,d*.154,-.002]])
      const arm=limbs[d===1?1:0].arm
      wrap(arm.joint,'flared sleeve',shade(c,.773),[[-.168,.119,.092,.046],[.014,.077,.077,.045]])
    }
    wrap(h,'pointed nose','#efb480',[[-.132,.027,.063,.019,0,.299],[-.09,.086,.173,.054,0,.321],[.047,.042,.058,.041,0,.203]])
    disk(h,.323,-.103,.238,.018,.018,cocoa)
    disk(body,0,1.064,.208,.087,.071,edge)
    return
  }
  if(name==='hunter'){
    const cap=h.userData.hat
    patch(cap,.372,.05,.119,leaf(.13,.328),silk,(o,a,r,l)=>l(brass,.014,[0,.044],[0,.281])).rotation.z=-.462
    for(const d of sides){
      patch(h,0,0,.197,soft([[d*.141,-.322],[d*.027,-.422],[d*.021,-.256],[d*.218,-.169],[d*.382,-.053],[d*.394,-.26]],1),hair)
      disk(h,d*.083,-.142,.239,.119,.041,hair).rotation.z=-d*.219
      patch(body,0,0,.185,[[.004*d,.951],[.143*d,1.172],[.351*d,1.069],[.399*d,.913],[.239*d,.962],[.199*d,.861]],'#446538')
    }
    wrap(body,'tunic',c,[[.437,.364,.238,.114],[.802,.222,.187,.092]])
    wrap(body,'belt',cocoa,[[.664,.314,.223,.123],[.799,.26,.204,.117]])
    trim(body,0,.724,.241,.159,.133,edge)
    trim(body,0,.724,.268,.091,.082,cocoa)
    return
  }
  if(name==='prince'){
    circlet(h,wrap)
    for(let j=-2;j<=2;j++){
      const d=j%2?1:-1
      disk(h,j*.151,.29-.026*j*j,.183,.112,.184,hair).rotation.z=.313*d-.396*j
      if(j>=0)disk(body,-.019,.876+.094*j,.191,.029,.032,honey)
    }
    wrap(body,'waistcoat',c,[[.521,.267,.194,.139],[.816,.219,.148,.093]])
    for(const d of sides){
      trim(body,.146*d,.661,.227,.077,.437,honey,-d*.548)
      disk(body,.248*d,1.115,.102,.121,.057,honey)
      for(let j=0;j<4;j++)trim(body,(.189+.041*j)*d,1.071,.139,.024,.09,brass,.072*d)
      trim(body,d*.108,1.106,.18,.166,.061,silk,d*.221)
    }
  }
}
