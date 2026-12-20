import {group,soft,pi,sides,rect,sin} from '../paper.js?v=tales29'
import {plate,press,dot} from './paper-faces-print6.js'
const grey='#90847c',ash='#494047',fur='#ffe6b4',gold='#e89b20',ink='#35221f'
export function waistcoat({h,spine,shell,tail,bib}){
  bib.visible=false
  tail.scale.set(.79,.79,.79)
  shell(spine,'Folded collar',grey,[[.731,.204,.148],[.902,.191,.197],[1.147,.181,.157],[1.281,.134,.104]])
  shell(spine,'Marigold waistcoat',gold,[[-.037,.262,.251],[.148,.309,.264],[.554,.276,.249],[.78,.283,.268],[.854,.232,.218]])
  plate(spine,soft([[-.128,1.135],[.142,1.147],[.209,.854],[.106,.842],[.082,.721],[.025,.784],[.001,.648],[-.071,.796],[-.114,.737],[-.186,.887]],1),fur,0,0,.284)
  for(const s of sides){
    const side=group(spine,s*.19,.072,.222)
    side.rotation.set(.028,.42*s,.177*s)
    plate(side,soft(rect(.163,.158),1),s<0?'#cb4931':'#5da6bd',0,0,.015,(o,a,r,l)=>{
      for(let i=-2;i<3;i++)l('#ffe5aa',.007,[i*.028,.132],[i*.028+.014,.132])
    })
  }
  for(const y of [.189,.394])dot(spine,0,y,.282,.066,.066,'#ffc763',(o,a,r,l)=>{
    for(const d of sides)l('#934322',.011,[-.016,.017*d],[.016,-.017*d])
  })
  const head=group(h,0,-.063,.017)
  for(const s of sides){
    const ear=group(head,s*.219,.237,-.036);ear.scale.x=s
    const tri=soft([[-.157,.007],[.073,.381],[.154,.158],[.156,-.138]],1)
    plate(ear,tri,grey)
    plate(ear,tri,'#f59a64',.025,.015,.022).scale.set(.634,.647,1)
  }
  const edge=[[0,.368],[.211,.314],[.335,.154],[.502,.042],[.41,.044],[.512,-.074],
    [.357,-.059],[.414,-.146],[.211,-.146],[.102,-.255],[0,-.336]]
  const both=half=>[...half,...half.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
  press(head,soft(both(edge),1),grey,0,0,0,.198)
  const bibEdge=[[0,.011],[.283,.054],[.465,-.034],[.356,-.034],[.474,-.124],[.311,-.106],[.363,-.18],[.178,-.147],[.046,-.351],[0,-.377]]
  plate(head,soft(both(bibEdge),1),fur,0,-.047,.211)
  const eyes=[],brows=[],puffs=[]
  for(const d of sides){
    const g=group(head,d*.151,.081,.211)
    const white=dot(g,0,0,.003,.092,.077,'#ffcf5a')
    const pupil=dot(g,0,0,.019,.034,.056,ink)
    const brow=plate(g,soft(rect(.247,.032,0,-.016),1),ink,0,.071,.038)
    eyes.push({white,pupil});brows.push(brow)
    puffs.push(press(head,soft(both([[0,.135],[.117,.099],[.157,.022],[.129,-.121],[0,-.166]]),2),
      fur,.208*d,-.098,.21,.089))
  }
  const jaws=group(head,0,-.08,.231)
  plate(jaws,soft([[-.212,.031],[0,-.042],[.206,.031],[.125,-.176],[0,-.279],[-.138,-.17]],2),
    '#832c24',0,0,0,o=>o('#f57254',0,-.229,.114,.077))
  for(const d of sides)plate(jaws,[[-.037,0],[.035,0],[0,-.089]],'#fff9dd',.118*d,-.008,.019)
  const lip=dot(head,0,-.171,.263,.069,.061,'#c94932',o=>o('#672724',0,0,.036,.028))
  const nose=press(head,soft([[-.109,0],[-.074,.062],[.094,.061],[.105,0],[0,-.085]],2),ash,0,-.024,.258,.082)
  function face(t,o){
    const effort=o.puff||0,shock=o.surprise||0,sad=o.sad||0,threat=o.angry||0
    const squeeze=o.shut>.53||sin(t*1.816+o.phase)>.997
    const blow=effort>.13||o.shut>.36&&o.open
    // Turn to three quarters when addressing the window. Keep the
    // silhouette of both ears even when the feet point along the path.
    const aim=Math.min(1,effort*1.3+.91*o.shut)
    spine.rotateY(-.689*sin(o.yaw))
    h.rotation.y-=(.378-.521*aim)*sin(o.yaw)-.036*o.look
    const call=Math.max(o.open?.85:0,shock,.38*threat,o.pant||0)
    jaws.visible=!blow;jaws.scale.y=.146+.774*call
    lip.visible=blow
    nose.position.y=-.021+.02*effort
    for(const [i,d] of sides.entries()){
      const {white,pupil}=eyes[i]
      white.visible=pupil.visible=!squeeze
      white.scale.y=.813-.158*threat+.298*shock
      pupil.position.x=-d*.013+o.look*.021
      pupil.scale.y=white.scale.y
      brows[i].position.y=squeeze?0:.054+.054*shock
      brows[i].rotation.z=d*(.297+.205*threat-.565*sad-.316*shock)
      puffs[i].visible=blow
      puffs[i].scale.setScalar(.72+.38*effort)
    }
  }
  return {face,muzzle:.289}
}
