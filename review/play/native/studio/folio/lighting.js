// A sun or a window in the drawing sets the side of the key. The same
// scenery can change light at a line break (e.g. the ants' summer shower).
import {routes} from './routes.js?v=tales27'
const landscape=new Set(Object.entries(routes).flatMap(([id,s])=>['little_mermaid','byeoljubu'].includes(id)?[]:Object.keys(s.sets).filter(k=>s.sets[k][1]==='outside')))
const lights={
  sun:  ['#fff1d8',2.92,'#f2f6ff',1.04,'#e9f3ff','#d7bd9a',1.01,'#674633'],
  snow: ['#fff2de',2.56,'#dbeaff',1.21,'#cfdfff','#edf2ff',1.06,'#485998'],
  home: ['#ffe6c5',2.84,'#fff0ee',1.04,'#fff2df','#dda669',.92,'#78412c'],
  sea:  ['#bcf8ff',2.45,'#b8d6ff',1.26,'#87efeb','#5b8d9a',1.14,'#1c636a'],
  dawn: ['#ffe0b6',2.47,'#e1e2ff',1.25,'#fcd9cd','#ae90bc',.95,'#923950'],
  amber:['#ffce88',2.8,'#ffd1ce',1.03,'#ffd8a2','#b98091',.8,'#85384c'],
  den:  ['#ffda95',2.48,'#ffd5c1',1.07,'#ffd8af','#bd7c54',.72,'#69271f'],
  gala: ['#ffdda2',2.4,'#ffdee1',.98,'#e8ceff','#b17662',.87,'#763554'],
  fire: ['#ffc789',2.18,'#ffe1d4',1.04,'#c7c4ff','#cb9082',.93,'#6e394b'],
  glow: ['#ffda98',1.71,'#cdd3ff',1.09,'#a9bbff','#ac8299',.66,'#573e7f'],
  moon: ['#d1e1ff',1.58,'#bcbeff',.94,'#8bafff','#907995',.82,'#4e4f8a'],
  dark: ['#a6c7ff',1.04,'#f5b994',.81,'#858dea','#60456d',.64,'#333878'],
  storm:['#b3cdff',1.49,'#dfedff',.81,'#9dbfe2','#778c8f',.72,'#425778'],
  rain: ['#d9e6ef',1.95,'#e4ebfc',1,'#c2d7ef','#a4c1aa',.81,'#476378']
}
export function lightCue([,name,mode,,x=16,y=26]){
  const [key,ki,fill,fi,sky,skyG,si,leak]=lights[mode]
  const nocturnal=['dark','moon','glow','storm'].includes(mode)
  const dir= [(x<50?-1:1)*Math.max(.33,Math.abs(x-50)/42),1.46-y/98,.72]
  const post={
    focusBand:.76,hazeAmount:0,maxBlur:2.2,greenDesat:.045,
    exposure:1.01,saturation:.956,contrast:.936,tint:[1,1,1.014],
    shadowTint:nocturnal?'#453f89':leak,shadowLift:nocturnal?.054:.029,
    falloff:.026,edgeLine:.06
  }
  if(landscape.has(name))Object.assign(post,{maxBlur:8.4,focusBand:.431,ramp:.323,hazeAmount:nocturnal?.084:.197,hazeStart:2.41,hazeEnd:12.36,shadowLift:.02,contrast:1.058,exposure:.958,tint:[1,.98,.93]})
  if(name.startsWith('mer_')||name.startsWith('bj_'))Object.assign(post,{maxBlur:7.5,focusBand:.494,ramp:.36,hazeAmount:.143,hazeStart:3.17,hazeEnd:13.46,haze:mode==='sea'?'#64b8c9':'#e5cc9d',contrast:1.027})
  if(landscape.has(name)&&mode==='sun'){
    // A low side light picks out the cut edges, especially where a
    // porch or a tree meets the road. Let the unlit side keep its ink.
    dir[0]=Math.sign(dir[0])*Math.max(.819,Math.abs(dir[0])*1.314)
    dir[1]*=.769
    dir[2]=.838
    Object.assign(post,{contrast:1.071,saturation:.877,tint:[1,.987,.96],greenDesat:.075,falloff:.084,hazeAmount:.226,hazeStart:2.73,hazeEnd:11.68})
    return {key:'#ffe1bb',ki:3.432,fill,fi:.695,sky,skyG,si:.517,leak:'#593a22',dir,post}
  }
  if(name==='tp_lb_hearth'||name==='tp_bg_brick_in'){
    Object.assign(post,{contrast:1.073,falloff:.215,tint:[1,.972,.939],exposure:1.02})
  }
  return {key,ki,fill,fi,sky,skyG,si,leak,dir,post}
}
