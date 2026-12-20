// The small brown riding horse, the Bremen donkey, the reindeer, and the
// rainbow pony have different silhouettes but their weight falls on four hooves.
import {T,V,pi,sin,cos,mix,group,soft,patch,trim,disk,petal,ink,wood,rose,ivory,red,navy,sky,gold,shade,sides} from './paper.js?v=tales29'
import {paperKit} from '../../cast/paper.js'
import {gaitAt} from '../../cast/rig.js'
const spectrum=['#d95859','#f18c35','#ffd45a','#59af68','#5976c7','#784490']
export function equine(H,spec){
  const {kind:k,name,id,size}=spec
  const fawn=k==='fawn'
  const donkey=k==='donkey',deer=k==='deer'||fawn,white=k==='unicorn',sleigh=id==='night_before'
  const pearl=id==='cinderella',ride=id==='beauty_beast',saddle=ride||id==='rapunzel'
  const c=white?'#fff8eb':donkey?'#999396':pearl?'#fff2da':sleigh?'#e9b96c':fawn?'#cb813d':deer?'#995736':'#af6439'
  const locks=white?spectrum[5]:pearl?'#f6cc79':donkey?'#352735':'#543124'
  const tip=white?gold:pearl?'#a67d48':donkey?'#443645':'#512d25'
  const K=paperKit(H,{T:.019,ppu:162})
  const root=group(H.scene),spine=group(root),torso=group(spine)
  root.name=name
  function fold(p,x,y,z,rows,base=c){
    const corner=p===spine||p===torso?.895:.596
    const t=K.tube('fold',rows.map(([y,w,d])=>[y,w,d,corner*Math.min(w,d)]),{parent:p,tint:base,capBottom:true,capTop:true})
    t.position.set(x,y,z)
    return t
  }
  const hip=deer?.809:.884
  const ly=hip+.119
  fold(torso,0,ly,0,[[-.392,.131,.369],[-.289,.257,.681],[-.128,.329,.831],[.093,.344,.851],[.262,.282,.789],[.348,.161,.596]])
  const neck=group(torso,0,ly+.05,.56)
  if(fawn)neck.scale.set(.818,.909,.82)
  fold(neck,0,0,0,[[-.302,.223,.304],[.034,.318,.331],[.382,.229,.235],[.763,.203,.233],[.936,.149,.115]])
  if(ride||donkey||deer)fold(neck,0,.038,.231,[[-.214,.121,.048],[.148,.142,.121],[.615,.067,.047]],'#ffe7b8')
  if(donkey||deer)disk(torso,0,ly-.329,0,.246,.701,ivory).rotation.x=-pi*.5
  if(fawn)for(const d of sides){
    // Rosettes lie on both sides of the folded back, above the flank.
    const spots=[[.094,-.446,.076],[.198,-.592,.073],[.215,-.286,.084],[.078,-.161,.061],[.251,-.034,.059],[.135,.129,.075]]
    for(const [y,z,r] of spots){
      const x=.358-.341*Math.max(0,y-.083)-.151*Math.max(0,-z-.338)
      const a=disk(torso,d*x,ly+y,z,r*1.178,r,ivory)
      a.rotation.set(-.356,d*(pi/2+Math.max(0,-z-.337)*.727),-.179)
    }
    disk(torso,d*.268,ly-.157,.096,.516,.104,'#ffe9bd').rotation.y=d*1.5708
  }
  if(saddle){
    const c=ride?'#663b28':'#ad2726'
    fold(torso,0,ly+.313,-.037,[[-.075,.326,.397],[.083,.279,.371],[.137,.206,.298]],c)
    for(const d of sides){
      const base=group(torso,d*.283,ly+.16,-.037)
      base.rotation.y=d*pi/2
      patch(base,0,0,.033,soft([[-.382,.199],[-.179,.14],[.372,.223],[.347,-.147],[.208,-.231],[-.279,-.222]],1),c,(o,a,r,l)=>{
        l('#d28b59',.022,[-.309,.106],[-.301,-.127],[-.127,-.189],[.163,-.167],[.293,-.114],[.334,.154])
      })
      if(ride){
        trim(base,.031,-.381,0,.083,.491,tip)
        trim(base,.022,-.562,0,.192,.063,'#bd8935')
        disk(base,.406,.004,-.033,.229,.154,'#edd2a6')
      }
    }
  }
  if(ride||id==='unicorn'&&k==='horse'){
    const dye=ride?'#472923':'#4285b9'
    fold(neck,0,.101,0,[[.051,.289,.321],[.131,.294,.312]],dye)
    if(!ride)for(const d of sides)disk(neck,d*.113,.207,.337,.142,.073,dye).rotation.z=.249*d
  }
  let bell=null
  if(sleigh){
    const c=['#cb2f22','#326437','#316fb6','#f39618','#7c4392','#e76721','#36afb5','#ef8eab'][['deer','dancer','prancer','vixen','comet','cupid','donner','blitzen'].indexOf(name)]
    fold(neck,0,.13,.013,[[.003,.331,.336],[.139,.307,.316]],c)
    bell=group(neck,0,.201,.343)
    fold(bell,0,0,0,[[-.196,.111,.11],[-.135,.103,.098],[-.052,.071,.071],[0,.018,.022]],gold)
    disk(bell,0,-.185,.021,.062,.061,'#7e4d2a')
    for(const d of sides){
      disk(neck,d*.284,.179,.116,.081,.076,gold).rotation.y=d*1.231
      disk(hornTip(d),0,0,0,.081,.126,c).rotation.y=d*1.432
    }
    function hornTip(d){return group(neck,d*.246,.21,-.17)}
  }
  const tail=group(torso,0,ly+.144,-.766)
  if(deer){
    disk(tail,0,.091,-.096,.115,.246,ivory).rotation.x=-.813
    if(fawn)for(const d of sides){
      const side=group(tail,d*.025,0,0)
      side.rotation.y=d*1.571
      disk(side,.112*d,.104,0,.086,.203,c).rotation.z=-d*.488
      disk(side,.161*d,.077,.018,.064,.176,ivory).rotation.z=-d*.678
    }
  }else if(donkey){
    trim(tail,0,-.282,-.17,.061,.703,c,.075).rotation.x=.481
    disk(tail,.017,-.62,-.37,.121,.18,locks)
  }else{
    const curve=soft([[.025,.025],[-.12,.167],[-.339,.162],[-.521,-.072],[-.481,-.426],[-.651,-.814],[-.453,-.712],[-.538,-1.16],[-.226,-.943],[-.153,-.643],[-.127,-.267],[.002,-.158]],2)
    for(const d of sides){
      const plane=group(tail,d*.068,0,-.017)
      plane.rotation.y=d*pi/2
      plane.scale.x=-d
      patch(plane,0,0,.037,curve,locks,(o,a,r,l)=>{
        if(white)for(let j=0;j<6;j++)l(spectrum[j],.087,[0,.127-j*.068],[-.38+j*.047,.089-.052*j],[-.459+j*.049,-.594],[-.609+j*.058,-1.101])
        else l(shade(locks,1.56),.023,[-.125,.075],[-.278,.027],[-.338,-.268],[-.379,-.664])
      })
    }
  }
  const h=group(neck,0,.819,.111)
  fold(h,0,0,0,[[-.329,.141,.197],[-.211,.319,.248],[-.027,.363,.314],[.199,.301,.273],[.291,.203,.192],[.342,.121,.117]])
  const muzzle=group(h,0,-.206,.298)
  fold(muzzle,0,0,0,[[-.22,.118,.134],[-.162,.218,.201],[-.008,.247,.237],[.142,.202,.183],[.186,.183,.086]],donkey||ride||deer?'#f8debb':white?'#fff4df':c)
  const smile=patch(muzzle,0,-.066,.231,soft([[-.092,.008],[-.019,-.028],[.078,.014],[.051,-.041],[0,-.067],[-.071,-.053]],1),ink)
  const open=disk(muzzle,0,-.074,.236,.091,.081,'#682031',o=>o(rose,.0,-.037,.064,.025))
  if(fawn){
    muzzle.scale.set(.787,.761,.777)
    disk(muzzle,0,.068,.236,.099,.063,'#422622')
  }
  const ears=[],eyes=[]
  for(const d of sides){
    const side=group(h,.219*d,-.001,.215)
    side.rotation.y=d*.681
    const eye=group(side,0,.024,.041)
    disk(eye,0,0,0,white?.073:.052,white?.09:.066,white?navy:ink,(o)=>o(ivory,-.017,.026,.017))
    const lid=disk(side,0,.027,.046,.083,.015,ink)
    const brow=trim(side,-d*.016,.112,.027,.101,.019,tip)
    disk(side,.051*d,-.079,.041,.059,.056,rose)
    eyes.push([eye,lid,brow,d])
    const ear=group(h,.178*d,.226,-.098)
    const eh=donkey?.736:fawn?.507:deer?.407:.337
    const shape=soft([[-.038,0],[-.119,.43*eh],[-.081,.791*eh],[0,eh*1.126],[.093,.78*eh],[.126,.44*eh],[.029,-.019]],2)
    patch(ear,0,0,0,shape,c)
    patch(ear,0,.026,.021,shape,deer?'#ffe5bc':'#efaaa5').scale.set(.59,.783,1)
    ears.push(ear)
    disk(muzzle,.107*d,.043,.203,.034,.044,tip).rotation.y=d*.425
    if(ride||saddle||sleigh){
      const stripe=group(h,.289*d,-.046,.139)
      stripe.rotation.y=d*.807
      trim(stripe,.009*d,-.093,.028,.036,.497,tip,-d*.347)
      disk(stripe,-.064*d,-.263,.019,.041,.043,gold)
    }
    if(deer&&!fawn){
      const horn=group(h,d*.096,.21,-.074)
      horn.scale.x=d
      if(sleigh){
        horn.rotation.y=1.047
        horn.rotation.z=.253*d
      }
      patch(horn,0,0,-.085,soft([[0,0],[.073,.336],[-.027,.459],[.029,.494],[.128,.436],[.152,.663],[.222,.679],[.217,.453],[.363,.586],[.418,.53],[.362,.391],[.201,.302],[.09,-.031]],1),locks)
    }
  }
  if(!deer){
    for(let j=0;j<6;j++){
      const u=j*.117
      const lock=disk(neck,0,.251+u,-.241,.26,.154,white?spectrum[5-j]:locks)
      lock.rotation.x=.789
      for(const d of sides){
        const m=patch(neck,.179*d,.318+u,-.122,soft([[-.014,.113],[-.219,.026],[-.438,-.231],[-.204,-.184],[-.113,-.112],[0,-.196]],1),white?spectrum[5-j]:locks)
        m.rotation.y=-pi*.5
      }
    }
    for(let j=0;j<3;j++)disk(h,.14*j-.15,.276-.037*j,.216,.106,.167,white?spectrum[j]:locks).rotation.z=-.867
  }
  if(white){
    patch(h,0,.287,.195,[[.076,0],[-.076,0],[.036,.603]],ivory,(o,a,r,l)=>{
      for(let i=0;i<6;i++)l(gold,.033,[-.105,.109*i],[.091,.109*i+.112])
    }).rotation.x=.444
  }
  const legs=[]
  for(const fore of sides)for(const d of sides){
    const joint=group(spine,d*.184,hip,.503*fore)
    const knee=group(joint),hoof=group(knee)
    const length=(hip-.116)*.511
    knee.position.y=hoof.position.y=-length
    fold(joint,0,0,0,[[-length-.039,.074,.071],[-length*.702,.1,.109],[-length*.211,.164,.189],[.027,.167,.211],[.183,.053,.125]])
    fold(knee,0,0,0,[[-length,.061,.067],[-length*.337,.071,.089],[.051,.091,.084]])
    fold(hoof,0,0,.024,[[-.116,.103,.143],[-.073,.107,.143],[.037,.084,.082]],tip)
    legs.push({d,fore,joint,knee,hoof,length})
  }
  const clamp=v=>Math.max(0,Math.min(1,v))
  function pose(t,o){
    const {walk}=o,unit=size*Math.max(.06,o.scale??1)
    const grazing=fawn?o.graze||0:0
    const gait=gaitAt(walk.d/unit,walk.total/unit||.426,{L:hip,step:.462,lift:.254})
    root.position.set(o.x,o.y,o.z)
    root.rotation.set(0,o.yaw,o.roll,'ZXY')
    const sit=Math.max(o.haunch||0,o.sleep),leap=o.fly||0
    if(bell)bell.rotation.x=.217+.351*sin(t*17.136+o.phase)*((o.perk||0)+leap)
    spine.position.y=gait.hip-hip-.516*sit-.113*o.down
    torso.rotation.x=.156*o.lean-.206*leap+.044*gait.q
    torso.rotation.z=o.tilt
    neck.rotation.x=(fawn?.431:.302)+1.597*grazing+o.lean*.34+sit*.483+.052*sin(t*2.789)+.048*gait.q
    h.rotation.set(-.159-.997*grazing+o.nod+.353*o.sad-.344*leap+.056*o.level,-.392*sin(o.yaw)+.142*o.look+o.focus,.087*o.sad+.043*gait.q,'YXZ')
    tail.rotation.y=.282*sin(3.472*t)+.284*gait.q
    tail.rotation.x=.098*cos(t*2.592)-.43*sit+.553*leap
    ears.forEach((m,i)=>m.rotation.z=-sides[i]*((deer?.828:.239)+o.sad*.438+.047*sin(t*6.174+i)+(o.perk||0)*.332))
    const shut=Math.max(o.shut,o.sleep,clamp(1-Math.abs((t+o.phase)%3.901-.244)/.118))
    eyes.forEach(([eye,lid,brow,d])=>{
      eye.scale.y=1-shut;eye.visible=shut<.754;lid.visible=!eye.visible
      eye.position.x=.022*o.look
      brow.rotation.z=-d*(.136+.437*o.sad-.37*o.angry)
    })
    open.visible=o.open||o.surprise>.7
    smile.visible=!open.visible
    smile.rotation.z=o.sad>.361?pi:0
    open.scale.y=.619+.725*o.level
    for(const {d,fore,joint,knee,hoof,length} of legs){
      const f=gait.feet[d*fore>0?1:0]
      const kick=fore<0?o.kick||0:0
      const bound=sleigh&&leap?sin(t*8.134+o.phase*.517+d*1.87):0
      const z=f.z*cos(walk.dir-o.yaw)+fore*(.759+.311*bound)*leap+.093*leap*d+.259*sit-.741*kick
      const y=Math.max(.072,hip+spine.position.y-.116-f.y-(.154+.121*bound)*leap-.69*kick)
      const a=Math.acos(Math.min(.9999,.5*Math.hypot(y,z)/length))
      const fold=fore>0?1:-1
      const beta=Math.atan2(-z,y)-fold*a
      joint.rotation.set(beta,0,Math.atan2(f.z*sin(walk.dir-o.yaw),Math.hypot(y,z))+.11*d*sit,'ZXY')
      knee.rotation.x=2*a*fold
      hoof.rotation.x=-beta-knee.rotation.x+.65*f.pitch*pi/180+.314*leap*fore
      hoof.rotation.z=-joint.rotation.z
    }
  }
  return {root,pose,head:h,bell,muzzleRoot:muzzle,quad:true,back:torso,legs,height:2.44*size,muzzle:.487}
}
