// The hats, scarf, cloth colours and apron come from the cast_pig_?_calm
// and cast_mother_pig_calm sheets. The shared rig keeps its instrument pins.
import {group,soft,sin,cos,pi,sides,rect} from '../paper.js?v=tales29'
import {plate,dot,press,features} from './paper-faces-print6.js'
import {playerAnimal} from '../roles.js?v=tales29'
import {wolf} from '../wolf-print6.js'
import {books} from '../books.js?v=tales29'
import {waistcoat} from './waistcoat-print6.js'

const petal='#ffb183',earPink='#f48755',snout='#f88256',brown='#8d3c26'
const cream='#fff1c7',blue='#448cc0',red='#d73d2c',ochre='#f0ac21',leaf='#8fa544'
const bound=(g,x,y,z,w,h,c,a=0)=>{
  const m=plate(g,soft(rect(w,h,0,-h/2),1),c,x,y,z)
  m.rotation.z=a
  return m
}
function hat(h,name){
  if(name==='piga'){
    const straw=group(h,-.026,.348,.007)
    straw.rotation.z=-.067
    press(straw,soft([[-.296,0],[-.258,.161],[-.167,.224],[.164,.224],[.256,.169],[.315,0]],2),ochre,0,0,0,.181)
    bound(straw,0,.051,.195,.596,.074,'#ab5126')
    dot(straw,0,0,.031,.457,.196,'#f6bb3c').rotation.x=-1.35
  }else if(name==='pigc'){
    const cap=group(h,-.044,.356,.01)
    cap.rotation.z=-.094
    press(cap,soft([[-.355,0],[-.306,.157],[-.147,.227],[.124,.213],[.295,.142],[.34,-.01]],2),
      cream,0,0,0,.188,(o,a,r,l)=>l('#e2b477',.009,[.03,.209],[.136,.135],[.183,.009]))
    dot(cap,0,.222,.047,.052,.031,'#e5b36f')
    const brim=press(cap,soft([[-.381,.014],[-.132,.081],[.158,.053],[.302,-.023],[.167,.007],[-.064,-.012],[-.268,-.077],[-.39,-.064]],2),cream,0,0,.207,.052)
    brim.rotation.x=-.327
  }else if(name==='mom'){
    const spots=(o)=>{for(let i=-6;i<=6;i++)for(let j=-4;j<5;j++)o(cream,.097*i+.048*(j%2),j*.083,.014)}
    plate(h,soft([[-.52,-.321],[-.57,.238],[-.268,.473],[.214,.466],[.52,.32],[.526,-.318],
      [.361,-.416],[0,-.232],[-.434,-.475]],2),red,0,.008,-.115,spots)
    for(const d of sides){
      const bow=group(h,.119*d,.437,.183)
      bow.scale.x=d
      plate(bow,soft([[-.116,-.018],[-.027,.068],[.137,.184],[.223,.121],[.146,-.092],[-.038,-.048]],1),red,0,0,0,spots)
    }
    dot(h,0,.443,.222,.078,.065,'#c03623',o=>o('#ffc580',.004,.019,.023))
    plate(h,soft([[-.21,.252],[0,.393],[.24,.276],[.003,.499]],2),red,0,0,.182,spots)
  }else{
    plate(h,soft([[-.127,.348],[-.176,.492],[-.074,.399],[-.036,.524],[.006,.387],[.163,.463],[.112,.347]],1),petal,0,0,.034)
  }
}
function clothes(body,name,wrap){
  const mum=name==='mom',first=name==='piga',dye=mum?leaf:first?petal:name==='pigb'?blue:red
  wrap(body,'bib and back',mum?leaf:petal,[[.329,.202,.137],[.435,.346,.181],[.62,.379,.189],[.947,.327,.154],[1.132,.234,.146]])
  if(mum){
    wrap(body,'olive skirt',leaf,[[.248,.478,.214],[.322,.46,.217],[.805,.33,.17],[1.078,.264,.147]])
    const hem=soft([[-.242,.982],[.226,.982],[.31,.416],[-.318,.416]],1)
    plate(body,hem,cream,0,0,.234)
    for(let j=-3;j<=3;j++)dot(body,j*.082,.441+.006*j*j,.239,.066,.073,cream)
    for(const d of sides){
      bound(body,d*.197,.983,.224,.071,.279,cream,d*.225)
      for(let j=0;j<4;j++)dot(body,d*(.266-.011*j),.535+j*.072,.227,.053,.05,cream)
    }
    plate(body,soft([[-.153,.675],[.147,.675],[.134,.556],[.027,.506],[-.102,.533]],2),'#ffebbd',0,0,.258,
      (o,a,r,l)=>l('#d99754',.01,[-.144,.651],[-.12,.562],[-.032,.53],[.069,.538],[.128,.602]))
  }else if(first){
    const knot=group(body,0,1.033,.203)
    for(const d of sides){
      bound(knot,.068*d,-.196,-.014,.136,.354,ochre,.12*d)
      for(let i=0;i<3;i++)bound(knot,d*(.03+i*.041),-.391,-.01,.028,.076,'#dc8717',d*.061)
    }
    const scarf=press(knot,soft([[-.391,.149],[-.235,.069],[.118,.047],[.36,.152],[.404,.009],[.303,-.061],[-.099,-.107],[-.417,-.023]],2),ochre,0,0,.028,.046,
      (o,a,r,l)=>l('#d58019',.01,[-.36,.072],[-.138,.001],[.099,.002],[.354,.059]))
    scarf.rotation.z=-.068
  }else{
    wrap(body,'short overalls',dye,[[.293,.301,.156],[.442,.379,.195],[.644,.384,.205],[.842,.35,.185]])
    for(const d of sides){
      bound(body,d*.224,.948,.188,.108,.312,dye,d*.182)
      dot(body,d*.196,.81,.22,.053,.054,'#ffcc44')
    }
    plate(body,soft([[-.147,.681],[.156,.681],[.147,.564],[.071,.509],[-.052,.508],[-.142,.562]]),
      dye===blue?'#60a0cd':'#ed593c',0,0,.222)
  }
  return dye
}

function pig({rig,h,ears,wrap,name}){
  const {body,limbs}=rig
  const dye=clothes(body,name,wrap)
  for(const {arm,hand,leg,foot,s} of limbs){
    for(const [p,len,r] of [[arm.base,arm.upper,.105],[arm.joint,arm.lower,.094],
      [leg.base,leg.upper,.136],[leg.joint,leg.lower,.124]]){
      const c=p===arm.base&&name==='mom'||p===leg.base?dye:petal
      wrap(p,'paper limb',c,[[-len-.034,.8*r,.626*r],[-len+.018,r,.749*r],[.015,r,.771*r],[.066,.648*r,.583*r]])
    }
    wrap(hand,'little cloven hand',brown,[[-.091,.074,.047],[-.079,.09,.056],[.014,.092,.063],[.039,.084,.057]])
    plate(hand,[[0,-.043],[-.021,-.098],[.018,-.098]],'#5e2d22',0,0,.064)
    wrap(foot,'little cloven foot',brown,[[0,.107,.115,0,.033],[.041,.122,.116,0,.032],[.093,.119,.096],[.105,.098,.081]])
    plate(foot,[[0,.058],[-.027,0],[.022,0]],'#592d23',0,0,.152)
    const ear=group(h,s*.393,.245,.178)
    ears.push(ear)
    const fold=group(ear)
    fold.scale.set(s*1.207,1.168,1)
    dot(fold,.021,.011,.011,.11,.128,earPink)
    plate(fold,soft([[-.065,.158],[.033,.196],[.235,.022],[.14,-.124],[.094,-.137],[.034,-.093]],1),petal,0,0,.041)
  }
  const tail=group(body,.298,.579,-.042)
  const spiral=[]
  for(let i=0;i<19;i++){
    const k=i/18,a=k*pi*2.42,r=.109-.088*k
    spiral.push([.129-r*cos(a),.054+r*sin(a)])
  }
  for(let i=0;i<spiral.length-1;i++){
    const [x,y]=spiral[i],[a,b]=spiral[i+1],theta=Math.atan2(b-y,a-x)
    bound(tail,(x+a)*.5,(y+b)*.5,.004*i,Math.hypot(b-y,a-x)+.02,.03,petal,theta)
  }
  press(h,soft([[0,.416],[.323,.388],[.465,.201],[.494,-.041],[.426,-.228],[.209,-.359],
    [0,-.387],[-.244,-.354],[-.439,-.212],[-.483,-.027],[-.471,.211],[-.303,.398]],2),
    petal,0,0,0,.193,o=>{for(const d of sides)o('#ff875f',d*.295,-.091,.068,.064)})
  press(h,soft([[-.148,-.031],[-.107,.087],[0,.107],[.112,.083],[.154,-.035],[.09,-.102],[-.092,-.102]],2),
    snout,0,-.063,.219,.04,o=>{for(const d of sides)o('#973d24',.056*d,0,.023,.032)})
  hat(h,name)
  const {express}=features(h,true)
  function face(t,o){
    const shut=Math.max(o.shut,sin(1.93*t+o.phase)>.996?1:0)
    express(t,o,shut,o.open)
  }
  return {ears,tail,face,muzzle:.226}
}
export function family(H,actors){
  for(const [ch,spec] of Object.entries(books.three_pigs.cast)){
    actors[ch]=spec.kind==='wolf'?wolf(H,spec,waistcoat):playerAnimal(H,spec,pig)
  }
}
