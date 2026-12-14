// Signatures from the animal sheets. Keep the prints on the articulated
// part that carries them, including tails, bibs and headwear.
import {group,patch,trim,disk,soft,petal,pi,sin,cos,sides,inks,ink,ivory,red,gold,sky,rose,navy,wood,fern,shade,has} from './paper.js?v=tales12b'
const furs={
  'byeoljubu.boar':'#645249','byeoljubu.rabbit':'#dea15d','byeoljubu.squirrel':'#ef8327',
  'bremen.rooster':'#fff7e8','bremen.dog':'#fff3d5','frog_prince.frog':'#42774b','turnip.cat':'#efb134','bremen.cat':'#e9a333','ugly_duckling.cat':'#f3be40',
  'red_hen.cat':'#a68f83','witch_candy.cat':'#e87e23','kongjwi.ox':'#3e3130','gingerbread.cow':'#fbedd6',
  'goldilocks.dad':'#603629','goldilocks.mom':'#7a4931','goldilocks.baby':'#a96539',
  'kkultteok.dark':'#4d4250','beauty_beast.beast':'#835130','byeoljubu.king':'#32908c',
  'heungbu.dok':'#7d9db9','witch_candy.kid':'#694187'
}
export function pigment({id,name,kind,color}){
  return furs[id+'.'+name]||(kind==='ant'?'#b52b20':kind==='hopper'?'#90b838':kind==='pig'?'#fa9e98':inks[color])
}
export function markings({id,kind:k,name},h,torso,c,y,strip){
  function cap(color,ribbon){
    disk(h,0,.389,.01,.475,.314,color).rotation.x=-1.526
    strip(h,'felt',color,.484,.314,.197,.112)
    trim(h,0,.433,.213,.571,.058,ribbon)
  }
  function bib(body,edge){
    patch(torso,0,y-.031,.68,soft([[-.316,.024],[.293,.024],[.286,.42],[-.281,.42]]),body,(o,a,r)=>{
      r(edge,-.151,.091,.305,.173)
      for(const s of sides)o(gold,s*.215,.341,.033)
    })
    for(const s of sides)trim(torso,s*.236,y+.29,.698,.081,.403,body,s*.063)
  }
  if(k==='dog'){
    for(const s of sides){
      disk(h,.396*s,.073,-.016,.145,.236,'#d49658').rotation.z=s*.416
      for(let j=0;j<3;j++)disk(torso,.361*s,y+.32+j*.052,-.37+j*.16,.075,.07,'#dcaa70').rotation.y=s*pi/2
      if(has(id,'turnip kkultteok bremen')){
        trim(torso,.373*s,y+.231,.03,.105,.61,'#2675bf').rotation.y=s*pi/2
        trim(torso,.387*s,y+.339,.107,.68,.089,'#2675bf').rotation.y=s*pi/2
      }
    }
    disk(h,-.19,.137,.213,.152,.166,'#e5a859')
  }
  if(k==='cat'||k==='tiger'){
    for(const s of sides)for(let j=0;j<3;j++)patch(torso,s*.356,y+.365,.19*j-.3,[[0,-.16],[-.072,.16],[.085,.162]],id==='red_hen'?ink:k==='tiger'?ink:'#c66427',null,s*pi/2)
  }
  if(k==='goat'){
    const color=({kid:red,two:inks.rust,three:gold,four:rose,five:sky,six:inks.plum,seven:ivory})[name]||red
    const collar=['five','six'].includes(name)?color:color===rose?'#cd7641':red
    strip(torso,'ribbon',collar,.852,.332,.274,.065).position.z=.565
    patch(h,-.018,.338,.186,soft([[-.221,.017],[-.131,.117],[.055,.149],[.192,.023],[.116,-.103],[.017,-.057],[-.122,-.149]],1),ivory)
    patch(h,0,-.339,.154,soft([[-.117,.015],[.122,.04],[.042,-.144],[0,-.198],[-.094,-.076]],1),ivory)
    disk(torso,0,.692,.875,.152,.15,color,(o,a,r)=>{o(ink,0,-.007,.028);r(ink,-.01,-.15,.02,.141);o('#fff5',-.04,.066,.04)})
    for(const s of sides)for(let j=0;j<3;j++)disk(torso,s*.294,.701,.212-j*.213,.132,.148,ivory).rotation.y=s*pi/2
    if(name==='mom')bib(red,ivory)
  }
  if(k==='pig'){
    if(name==='piga'){cap('#deb16a','#b65f3e');trim(h,.207,-.467,.071,.121,.332,gold,.46)}
    if(name==='pigc')for(let i=-1;i<2;i++)disk(h,i*.111,.392,.112,.142,.085,ivory).rotation.z=i*-.4
    if(name==='pigb'||name==='pigc')bib(name==='pigb'?'#3984ac':red,name==='pigb'?sky:'#d84e4c')
    if(name==='mom'){cap(red,'#a12323');bib(ivory,'#f6dca3')}
  }
  if(id==='goldilocks'&&k==='bear'){
    disk(torso,0,y+.194,.692,.281,.278,'#efd4a4')
    if(name==='mom'){bib(inks.rust,ivory);patch(h,.35,.258,.194,petal(5,0,0,.138,.132,.21),rose,o=>o(gold,0,0,.048))}
    if(name==='dad')for(const s of sides)patch(h,0,-.357,.212,[[0,0],[s*.189,.09],[s*.187,-.081]],red)
    if(name==='baby')trim(h,0,-.314,.22,.676,.131,inks.olive)
  }
  if(k==='hen'&&id==='red_hen'){
    patch(h,.168,.271,.046,soft([[-.318,.201],[.157,.293],[.463,-.304],[.11,-.271]]),inks.blue,(o)=>{for(let j=0;j<5;j++)o(ivory,j*.102-.07,.157-j*.08,.034)})
    trim(torso,0,.678,.358,.52,.456,ivory)
    trim(torso,0,.715,.386,.281,.159,inks.blue)
  }
  if(has(k,'crab octopus turtle')&&id==='byeoljubu'||k==='owl')cap(k==='owl'?inks.blue:ink,gold)
  if(k==='owl'||k==='magpie'||k==='swallow')disk(torso,0,y+.284,.325,.233,.218,ivory)
  if(k==='turtle'){
    for(const s of sides)for(let i=-1;i<2;i++)disk(torso,.409*s,.875,.298*i,.141,.153,i===0?fern:shade(fern)).rotation.y=s*pi/2
    if(id==='rabbit')trim(h,0,.211,.228,.747,.078,inks.olive)
  }
  if(k==='unicorn'){
    const rainbow=['#db4539','#f69331','#fbcc48','#58ab80','#5193ba','#705399']
    for(let j=0;j<6;j++){
      const color=rainbow[j]
      disk(torso,-.057+j*.025,y+.314,-.824+j*.047,.126,.411,color).rotation.x=.541
      disk(h,-.349+j*.028,.087,-.149+j*.049,.095,.396,color).rotation.z=.321
    }
  }
  if(k==='frog'){
    for(const s of sides){
      disk(torso,.359*s,.296,.19,.128,.233,c).rotation.z=-s*.468
      for(let j=0;j<3;j++)disk(torso,s*(.251+j*.084),.082,.293,.057,.088,c).rotation.z=-s*(.56*j-.14)
    }
  }
  if(k==='cookie'){
    for(const s of sides)for(let j=0;j<3;j++)trim(torso,s*(.17+j*.057),.72+.04*(j%2),.079,.087,.035,ivory,s*(j%2?-.62:.62))
  }
  if(id==='patjuk'){
    if(k==='mortar'){disk(h,0,.17,.146,.48,.103,ink);trim(h,.19,.428,.182,.172,.648,wood,-.439)}
    if(k==='mound')for(let i=0;i<3;i++)disk(h,0,i*.211-.338,-.019,.63-i*.124,.19,c)
    if(k==='frame')for(const s of sides)trim(h,.326*s,-.09,.044,.091,1.62,wood,.111*s)
    if(k==='pin')trim(torso,0,.346,0,.092,.693,inks.slate)
    if(k==='mat')for(let j=0;j<5;j++)trim(h,-.44+j*.22,-.052,.045,.029,1.066,ivory)
  }
}
