import {group,cut,soft,petal,board,block,oval,rect,disk,sides,seed,slotted,put,mix,sin,cos,pi,ink,wood,ivory,red,gold,rose,navy,fern,pine,sky,inks,shade,has,patch,trim,leaf} from './paper.js?v=tales12b'
import {paperKit} from '../../cast/paper.js'
export function prop(H,k){
  const g=group(H.scene),pieces=[]
  g.name=k
  const dot=(x,y,w,h,c,z=0)=>disk(g,x,y,z,w,h,c)
  const bar=(x,y,w,h,c,a=0,z=0)=>trim(g,x,y,z,w,h,c,a)
  const panel=(path,c,x=0,y=0,z=0,draw)=>patch(g,x,y,z,path,c,draw)
  const slat=(x,y,w,h,c=wood)=>block(g,x,y,0,w,h,.34,c)
  function bowl(x,y,s,col=ivory){
    const base=group(g,x,y,0)
    const K=paperKit(H,{T:.02,ppu:117})
    K.tube('rim',[[0,.195,.189,.102],[.044,.219,.218,.119],[.211,.358,.359,.187],[.25,.363,.362,.189]],{tint:col,parent:base,capBottom:true})
    disk(base,0,.234,0,.337,.337,k==='porridge'?inks.wine:k==='spring'?sky:inks.oat).rotation.x=-pi/2
    base.scale.setScalar(s)
  }
  function sprig(x,y,w,c){
    for(let i=-2;i<=2;i++)panel(leaf(w*.44,w*(1-.084*Math.abs(i))),i%2?fern:c,x,y,i*.032).rotation.z=i*.414
  }
  const basket=()=>{dot(0,.344,.41,.399,wood);dot(0,.35,.344,.334,ivory,.016);panel([[-.49,.432],[.493,.432],[.368,0],[-.355,0]],inks.ochre,0,0,.048,(o,a,r,l)=>{for(let j=0;j<4;j++)r(gold,-.478,j*.128,.955,.034)})}
  if(k==='well'){
    for(let i=0;i<12;i++){
      const a=i*pi/6
      block(g,.741*sin(a),0,.741*cos(a),.389,.543,.157,i%2?inks.slate:inks.ash).rotation.y=a
    }
    dot(0,.442,.684,.668,sky).rotation.x=-pi/2
    for(const s of sides)bar(s*.746,1.157,.09,1.566,wood)
    bar(0,1.841,1.886,.136,wood)
  }else if(k==='turnip'){
    panel(soft([[0,-.73],[-.38,-.309],[-.715,.02],[-.818,.51],[-.503,.786],[0,.744],[.477,.799],[.777,.569],[.724,.013],[.353,-.347]]),ivory,0,0,0,(o,a,r,l)=>{
      o('#e58ea6',0,.698,.812,.279);o('#b95c80',0,.739,.398,.091)
      for(let j=0;j<4;j++)l('#c48e5b',.024,[-.536+j*.075,.29-j*.177],[-.293+j*.039,.287-j*.177])
    })
    sprig(0,.739,1.098,inks.lime)
  }else if(k==='bowl'){bowl(0,0,1.13,ivory)}else if(k==='spring'||k==='shell'){bowl(0,0,k==='spring'?2.12:1.2,sky)}else if(k==='chalk'){bar(0,.24,.144,.489,ivory,.317)}else if(has(k,'net cage')){
    if(k==='net')for(const s of sides)for(let j=-3;j<=3;j++)bar(j*.261,.953, .039,2.17,inks.ochre,s*.511,s*.018)
    else for(let j=-3;j<=3;j++)bar(j*.295,.818,.069,1.635,ink)
    for(const y of [.104,1.678])bar(0,y,2.153,.066,wood)
  }else if(has(k,'rope braid')){
    for(let j=0;j<23;j++)pieces.push(dot(.033*(j%2?1:-1),3.417-.141*j,.116,.163,j%2?gold:inks.honey,.002*j))
    for(const [i,m] of pieces.entries())m.rotation.z=i%2?.538:-.538
    bar(0,.214,.29,.071,red,0,.074)
  }else if(has(k,'mattresses ladder beds pillow glass cradle')){
    const count=k==='beds'?3:1,stack=has(k,'mattresses ladder')
    for(let j=0;j<count;j++){
      const x=(j-(count-1)*.5)*1.913,w=count===3?1.751:2.667
      block(g,x,.043,0,w,.261,1.17,wood)
      for(let i=0;i<(stack?20:1);i++){
        const m=block(g,x,.303+.116*i,0,w-.091,stack?.11:.211,1.108,[rose,ivory,sky,gold,inks.teal][i%5],(o)=>{for(let t=0;t<12;t++)o(ivory,(t-6)*.217,.056,.024)})
        pieces.push(m)
      }
      if(!stack)block(g,x-.28*w,.5,0,.502,.185,.84,ivory)
      for(const s of sides)slat(x+s*w*.5,0,.082,.773)
    }
    if(k==='ladder'){
      for(const s of sides)bar(1.716+s*.27,1.421,.068,3.02,wood,-.049,.635)
      for(let j=0;j<11;j++)bar(1.646+j*.013,.16+j*.239,.588,.043,wood,0,.641)
    }
  }else if(has(k,'chairs stool throne')){
    for(let i=0;i<(k==='chairs'?3:1);i++){
      const x=k==='chairs'?(i-1)*1.35:0
      const m=group(g,x,0,0)
      for(const s of sides)block(m,s*.329,0,0,.109,.456,.519,wood)
      block(m,0,.454,0,.851,.118,.653,wood);block(m,0,.519,-.291,.837,.866,.096,k==='throne'?red:inks.oat)
      pieces.push(m)
    }
  }else if(has(k,'meal bowls plate porridge plates sandwich bread dough cookies cookie')){
    for(const s of sides)block(g,s*.918,0,0,.141,.523,.629,wood)
    block(g,0,.502,0,2.574,.124,.99,inks.ochre)
    if(has(k,'sandwich bread dough cookie')){
      dot(0,.79,.518,.201,k==='dough'?ivory:inks.honey,.043)
      for(let i=-2;i<=2;i++)bar(i*.14,.847,.042,.127,k==='cookie'?red:ivory,-.461,.081)
      if(k==='sandwich')bar(0,.741,1.06,.092,fern)
    }else for(let i=0;i<(k==='plate'?1:k==='plates'?7:3);i++)bowl(k==='plate'?0:k==='plates'?(i-3)*.351:(i-1)*.783,.636,k==='plates'?.47:k==='plate'?1.21:1.012-.112*i,[ivory,ink,ivory][i%3])
  }else if(has(k,'jar bottle pot bucket tank')){
    const c=k==='bottle'?inks.teal:k==='pot'?ink:wood
    const K=paperKit(H,{T:.027,ppu:155})
    K.tube(k,[[0,.297],[.408,.534],[.752,.468],[.912,k==='bottle'?.109:.338],[k==='bottle'?1.51:1,.417*(k==='bottle'?.34:1)]].map(([a,b])=>[a,b,b,b*.62]),{parent:g,capBottom:true,tint:c})
    dot(0,k==='bottle'?1.509:1,k==='bottle'?.147:.413,.409,ink).rotation.x=-pi/2
    bar(0,.565,.699,.079,gold,0,.518)
    if(k==='pot')for(let i=0;i<5;i++)pieces.push(dot(.282*sin(5*i),1.133+i*.097,.082,.083,i%2?rose:gold))
  }else if(k==='window'){
    for(const s of sides){bar(.66*s,.654,.093,1.39,wood);bar(0,.667+.642*s,1.41,.088,wood)}
    bar(0,.657,.052,1.321,wood)
  }else if(has(k,'oven fireplace chimney door gate clock')){
    const entry=has(k,'door gate'),h=entry||k==='clock'?2.343:1.473
    block(g,0,0,0,entry?1.802:1.374,h,.425,k==='oven'?inks.brick:wood)
    if(k==='clock'){
      dot(0,h-.637,.497,.498,ivory,.251)
      bar(.143,h-.553,.349,.073,wood,.476,.282)
      bar(0,h-.754,.051,.267,wood,0,.282)
      dot(0,.494,.218,.216,gold,.234)
    }else{
      panel(soft([[-.564,0],[.564,0],[.564,h-.51],[0,h],[-.564,h-.51]],1),entry?inks.oat:ink,0,0,.239)
      if(entry)dot(.384,.86,.074,.074,gold,.274)
      else for(let i=-1;i<=1;i++)panel(leaf(.348,.687-.182*Math.abs(i)),i?inks.rust:gold,i*.218,.047,.279)
    }
  }else if(has(k,'bridge fence ribbon flag')){
    const finish=has(k,'flag ribbon')
    for(const s of sides)slat(s*(finish?1.842:1.187),0,.083,finish?1.852:.97)
    for(const y of finish?[1.548]:[.27,.751])bar(0,y,finish?3.843:2.691,.153,finish?red:wood)
    if(finish)for(let i=0;i<11;i++)panel([[-.16,0],[.16,0],[0,-.274]],i%2?gold:ivory,(i-5)*.336,1.466,.028)
  }else if(has(k,'ship coach sleigh')){
    panel(soft([[-1.74,.941],[-1.227,0],[1.224,0],[1.799,.896],[.403,.46],[-.987,.425]]),k==='ship'?wood:red,0,0,.123)
    if(k==='ship'){bar(0,1.449,.069,2.417,wood);panel([[.047,.812],[1.208,.944],[.059,2.644]],ivory)}
    else if(k==='sleigh'){
      for(const s of sides)bar(s*.827,.046,.085,.424,gold)
      bar(0,-.075,3.366,.097,gold);bar(1.761,.016,.292,.083,gold,.768)
      for(let j=0;j<5;j++)dot((j-2)*.373,.257,.049,.049,gold,.158)
    }else{
      panel(oval(0,.926,1.136,.833),inks.ochre,0,0,-.053,(o)=>o(sky,0,1.049,.69,.472))
      for(const s of sides)dot(s*.834,.094,.237,.241,ink,.151)
    }
  }else if(has(k,'shoes shoe leather')){
    for(const s of k==='shoes'?sides:[1]){
      const m=panel(soft([[-.413,0],[.456,0],[.39,.261],[.111,.263],[-.021,.579],[-.414,.521]],1),k==='shoe'?sky:inks.brick,k==='shoes'?s*.494:0,0,0,(o,a,r)=>{r(wood,-.44,.017,.94,.066);o(gold,-.08,.297,.093)})
    }
  }else if(has(k,'ball seed pearl apple pumpkin gourd pea nut sun moon acorn button eggs bubbles foam stones ice grain coins crumbs cakes beans rice')){
    const count=has(k,'bubbles foam stones grain coins crumbs cakes beans rice')?8:k==='eggs'?4:1
    for(let i=0;i<count;i++){
      const radius=count>1?.138:k==='pea'||k==='seed'?.118:k==='ball'?.214:k==='sun'||k==='moon'?.541:.304
      const c=has(k,'apple button')?red:k==='pea'||k==='gourd'?fern:has(k,'ice bubbles')?sky:k==='stones'?inks.slate:k==='pumpkin'?inks.rust:has(k,'nut seed acorn beans')?wood:has(k,'ball coins grain sun')?gold:ivory
      const m=dot((i-(count-1)*.5)*.249,radius,radius,radius,c,.055*(i%3))
      disk(m,-radius*.28,radius*.29,.027,radius*.215,radius*.121,ivory)
      pieces.push(m)
    }
    if(has(k,'gourd apple pumpkin'))sprig(0,.553,.233,fern)
  }else if(has(k,'rose wheat hay bush leaf lily sprout herb')){
    sprig(0,0,k==='wheat'?1.224:.771,has(k,'wheat hay')?gold:inks.lime)
    if(has(k,'rose lily'))panel(petal(6,0,0,.312,.303),k==='rose'?red:rose,0,.714,.138,o=>o(gold,0,0,.069))
  }else if(k==='mirror'){
    for(const s of sides)bar(.281*s,.162,.104,.397,wood,-s*.34)
    dot(0,.791,.646,.708,navy);dot(0,.791,.575,.643,gold,.026);dot(0,.791,.537,.606,'#a8c9df',.054)
    for(const s of sides)dot(.592*s,.791,.056,.054,gold,.063)
    panel(petal(6,0,0,.138,.129,.212),gold,0,1.476,.073)
  }else if(k==='bell'){
    bar(0,1.167,.062,.523,wood,0,-.043)
    dot(0,.981,.149,.201,inks.ochre)
    dot(0,.081,.088,.116,wood)
    panel(soft([[-.521,.104],[-.403,.364],[-.317,.823],[0,1.035],[.317,.823],[.402,.364],[.521,.104]]),inks.ochre,0,0,.052,(o,a,r,l)=>{
      for(const y of [.21,.251,.721])l('#e3ac54',.023,[-.512,y],[.526,y])
      for(let j=-1;j<=1;j++)o('#925328',j*.207,.471,.067,.084)
      r('#ffd78289',-.241,.113,.065,.751)
    })
    bar(0,.147,1.053,.067,gold,0,.085)
  }else if(has(k,'wheel thread ring medal drum')){
    dot(0,.52,.519,.523,gold)
    dot(0,.52,.387,.392,k==='mirror'?sky:k==='ring'?ivory:inks.ochre,.032)
    if(k==='wheel')for(let j=0;j<6;j++)bar(0,.52,.933,.048,wood,j*pi/6,.06)
  }else if(has(k,'sack basket nest pouch')){
    basket()
  }else if(has(k,'broom tools hoe')){
    for(const x of k==='tools'?[-.4,0,.4]:[0]){
      bar(x,.68,.06,1.372,wood,-.236)
      bar(x-.175,.15,.399,.24,k==='broom'?gold:inks.slate,0,.03)
    }
  }else if(has(k,'letter map scroll fan')){
    panel(rect(.784,.533),ivory,0,0,0,(o,a,r,l)=>{l(wood,.029,[-.398,.529],[0,.197],[.398,.529]);o(red,0,.226,.074)})
  }else if(has(k,'rainbow cloud waves stars notes bolt kite')){
    if(k==='rainbow')for(let j=0;j<6;j++)panel([...Array.from({length:31},(_,i)=>[(2.731-j*.147)*cos(pi*i/30),(2.731-j*.147)*sin(pi*i/30)]),...Array.from({length:31},(_,i)=>[(2.579-j*.147)*cos(pi*(30-i)/30),(2.579-j*.147)*sin(pi*(30-i)/30)])],[red,inks.rust,gold,fern,sky,inks.plum][j])
    else if(k==='bolt')panel([[0,0],[.464,1.16],[.152,1.06],[.427,1.84],[-.407,.735],[-.051,.813]],gold)
    else if(k==='kite')panel([[0,0],[.391,.571],[0,1],[-.399,.571]],red)
    else for(let j=0;j<5;j++){
      const x=(j-2)*.487
      if(k==='notes'){dot(x,.381+.216*sin(j),.127,.085,ink);bar(x+.092,.592+.216*sin(j),.059,.427,ink)}
      else pieces.push(panel(petal(5,0,0,k==='stars'?.178:.546,k==='stars'?.185:.384,k==='stars'?.295:.042),k==='waves'?sky:k==='stars'?gold:ivory,x,.242+.212*sin(j),j*.027))
    }
  }else if(k==='stump'||k==='logs'){
    for(const j of k==='logs'?[-1,0,1]:[0]){
      const trunk=block(g,j*.376,0,0,k==='logs'?.368:.811,k==='logs'?.366:.586,.676,wood,(o,a,r,l)=>{
        for(let i=-3;i<=3;i++)l('#5a2f23',.023,[.122*i,0],[.122*i+.039,.289],[.122*i,.66])
      })
      if(k==='logs')dot(j*.376,.182,.156,.156,inks.oat,.357)
      else dot(0,.604,.423,.352,inks.oat).rotation.x=-pi/2
    }
  }else if(k==='lantern'){
    const body=group(g)
    disk(body,0,.704,0,.138,.165,wood)
    disk(body,0,.704,.035,.101,.117,ivory)
    block(body,0,.117,0,.469,.408,.331,'#ffc957')
    for(const s of sides)trim(body,s*.219,.331,.185,.039,.451,wood)
    bar(0,.084,.591,.106,wood,0,.195)
    panel([[-.331,0],[0,.217],[.339,0]],wood,0,.531,.211)
    dot(0,.282,.064,.143,ivory,.196)
  }else if(has(k,'gift box belt materials bricks mat')){
    const c=k==='gift'?red:k==='bricks'?inks.brick:k==='lantern'?gold:wood
    block(g,0,0,0,1.096,.72,.789,c,(o,a,r)=>{for(let j=0;j<4;j++)r(shade(c),-.56,j*.175,1.12,.022)})
    if(k==='gift'){bar(0,.35,.151,.74,gold,0,.422);bar(0,.351,1.118,.156,gold,0,.421)}
  }else if(k==='fiddle'){
    dot(0,.25,.229,.251,wood);dot(0,.541,.174,.165,wood);bar(0,.681,.091,.741,ink,0,.043);bar(0,.343,.491,.034,ivory,.187,.083)
  }else if(has(k,'ghost bat')){
    panel(k==='bat'?[[-.817,.72],[-.252,.65],[0,.36],[.251,.65],[.819,.72],[.42,.015],[0,.216],[-.413,.014]]:soft([[-.5,0],[-.374,.871],[0,1.13],[.374,.89],[.538,0],[0,.146]]),k==='bat'?navy:ivory)
    for(const s of sides)dot(s*.097,.438,.036,.052,k==='bat'?ivory:ink,.061)
  }else if(has(k,'candies ingredients')){
    for(let j=-2;j<=2;j++){bar(.347*j,.235,.043,.5,ivory);dot(.347*j,.591-.19*cos(j),.179,.18,[gold,rose,sky,fern,red][j+2],.035)}
  }else if(has(k,'coat scarf stockings')){
    for(const s of sides)bar(s*.182,.376,.27,.773,red,s*.179)
    bar(0,.719,.586,.117,ivory)
  }else if(k==='footprints')for(let j=0;j<8;j++)dot(j*.368-1.4,.048,.146,.081,wood,.175*(j%2)).rotation.x=-pi/2
  else throw Error('Missing prop '+k)
  return {g,pieces}
}
