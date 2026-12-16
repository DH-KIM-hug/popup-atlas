// Both camera edits use the same performance. Give the director all the
// cues once, so a seek, a pause or a switch of view never restarts a song.
// Music and the two solos are the recordings from 톡톡. The original
// pop-up supplies the straw, hammer, houses, doors, wolf and fire.
const local={
  el_three_pigs_bgm:43.487,el_wolf_goats_tense:23.519,pigs_band_long:22,
  pig_flute:2.42,pig_violin:2.744,
  build_straw_rustle_2:1.66,build_hammer_knock_1:.322,build_hammer_knock_3:.156,
  house_straw_blow_apart_1:3.115,house_wood_wobble_1:2.84,house_wood_collapse_1:2.9,
  door_creak_open_1:1.955,door_shut_1:.695,wolf_sniff_1:2.275,fire_ignite_1:1.41
}
const shared={page_turn:1.6,drum:.7,knock:.95,blow:1.1,latch_click:.923,
  pot_boil:8.5,el_nb_chimney_slide:1.48,splash:1.3,zip_away:.5}
// The hands follow smoothstep. Convert the contact fraction of the
// stroke back to a fraction of the recorded line.
const contact=x=>.5-Math.sin(Math.asin(1-2*x)/3)
export function score(D){
  const {plan,timeline,at}=D
  const cue=(name,t,gain,opts={})=>{
    const own=Object.hasOwn(local,name)
    const key=(own?'effects/pigs/':'sound/tt/sfx/')+name+'.mp3'
    const url=new URL((own?'../':'../../../')+key,import.meta.url).href
    const len=own?local[name]:shared[name]
    const dur=(len-(opts.off||0))/(opts.rate||1)
    if(!Number.isFinite(t+dur+gain))throw Error('Missing pig cue '+name)
    plan.push({url,key,t,gain,dur,bus:'SFX',...opts})
  }
  const family='R01_meadow:2',straw='R03_straw:4',wood='R04_wood:4'
  const brick='R05_brick:6',playing='R06_huff_straw:1'
  const solos=[
    // 피리를 삐리리 / 바이올린을 깽깽. Skip the flute's silent pickup.
    // Let each answer ring into the pause before the next brother.
    ['pig_flute',at(family,.206),1.08,.55,.425],
    ['pig_violin',at(family,.536),1.26,.57,0],
    ['pig_flute',at(straw,.538),1.98,.5,.425],
    ['pig_violin',at(wood,.538),2.74,.54,0],
    ['pig_flute',at(playing,.103),1.98,.445,.425]
  ]
  // A separate music edit, if installed, already owns the Music bus.
  if(!plan.some(p=>p.bus==='Music')){
    D.duck.Music=-4.5
    const home='el_three_pigs_bgm',wolf='el_wolf_goats_tense'
    const finale=timeline.duration-local.pigs_band_long-.16
    const parts=[
      [0,home,.49],[at('R06_huff_straw:2',-.126),wolf,.47],
      [at('R08_inside:1',-.22),home,.49],[at('R09_knock:1',-.247),wolf,.47],
      [at('R11_village:1',-.32),home,.49],[finale,'pigs_band_long',.388]
    ]
    for(let i=0;i<parts.length;i++){
      const [t,name,gain]=parts[i]
      if(i===parts.length-1){
        cue(name,t,gain,{bus:'Music',fadeIn:1.25,fadeOut:2.06})
        break
      }
      const stop=parts[i+1][0],env=[]
      for(const [,a,dur] of solos)if(a>t&&a+dur<stop){
        env.push([a-.29,gain*.46,.265],[a+dur-.064,gain,.374])
      }
      cue(name,t,gain,{bus:'Music',loop:true,src:local[name],dur:stop-t,
        stop,fadeIn:i===0?.67:1.48,fadeOut:1.48,env})
    }
  }
  for(const [name,t,dur,gain,off] of solos){
    cue(name,t,gain,{off,dur,cut:true,fadeIn:.015,fadeOut:.13})
  }
  cue('page_turn',at(family,.775),.39,{dur:.55,cut:true,fadeOut:.09})

  // The same 3, 5 and 10 strokes as build() in three_pigs.js.
  function strokes(start,end,n,play){
    for(let i=0;i<n;i++)play(start+(end-start)*contact((i+.876)/n),i)
  }
  const build=(line,n,play)=>strokes(at(line,-.041),at(line,.981),n,play)
  build('R03_straw:3',3,(t,i)=>cue('build_straw_rustle_2',t-.48,.47,{rate:[1.1,1.18,1.02][i]}))
  build('R04_wood:3',5,(t,i)=>cue(i%2?'build_hammer_knock_3':'build_hammer_knock_1',t,.5,{rate:1.08-i*.035}))
  const lay=(t,i)=>D.sound('build.brick',t,{gain_db:3,rate:1.046-.04*(i%3)})
  strokes(at('R05_brick:2',.374),at(brick,.269),10,lay)
  // Alternate sticks at the extrema of the youngest's concert() pose.
  const phase=3*1.693+.231
  for(let n=Math.ceil((at(brick,.63)*7.6+phase)/Math.PI-.5);;n++){
    const t=((n+.5)*Math.PI-phase)/7.6
    if(t>at(brick,1))break
    cue('drum',t-.058,n%2?.42:.55,{rate:n%2?1.31:1.12})
  }

  function door(line,a,b){
    const span=at(line,b)-at(line,a)
    cue('door_creak_open_1',at(line,a),.447,{off:.815,rate:1.12/span,fadeIn:.04,fadeOut:.079})
  }
  const shut=(line,u)=>cue('door_shut_1',at(line,u)-.264,.364)
  door('R06_huff_straw:2',-.093,.006)
  shut('R06_huff_straw:2',.407)
  cue('wolf_sniff_1',at('R06_huff_straw:2',.161),.37)
  door('R07_huff_wood:1',-.012,.201)
  shut('R07_huff_wood:1',.942)
  door('R08_inside:3',-.052,.119)
  shut('R08_inside:4',.412)
  cue('latch_click',at('R08_inside:4',.74)-.56,.49)
  door('R11_village:1',-.002,.127)
  shut('R11_village:1',.972)

  function steps(t,num,pace,level){
    for(let j=0;j<num;j++)D.sound('foot.pig.grass',t+pace*j,{gain_db:level-j%2,rate:j%2?1.21:1.045})
  }
  steps(at('R01_meadow:7',.066),10,.344,2)
  steps(at('R06_huff_straw:6'),12,.25,5)
  steps(at('R07_huff_wood:6'),14,.247,6)
  steps(at('R09_knock:1',.094),7,.54,7)
  for(let j=0;j<3;j++){
    cue('knock',at('R09_knock:2')+.251+j*.509,.523,{dur:.218,cut:true,fadeOut:.04})
  }
  // Follow the visible breaths and the first moving course of each house.
  function huff(line,n,begin){
    const part=(1-begin)/n
    for(let i=0;i<n;i++){
      const t=at(line,begin+part*(i+.406))
      cue('blow',t,.431,{rate:.818+.073*i})
      if(n===4)D.sound('house.brick_hold',t+.68,{gain_db:-3})
    }
  }
  huff('R06_huff_straw:4',1,.324)
  cue('house_straw_blow_apart_1',at('R06_huff_straw:5')-.356,.682)
  huff('R07_huff_wood:4',2,-.011)
  cue('house_wood_wobble_1',at('R07_huff_wood:4',.421),.621)
  cue('house_wood_collapse_1',at('R07_huff_wood:5')-.345,.553)
  huff('R09_knock:4',4,-.013)
  D.sound('wolf.flop',at('R09_knock:5')+.79,{gain_db:-2})
  cue('build_straw_rustle_2',at('R10_pot:1',.143),.45)
  cue('pot_boil',at('R10_pot:3',.137),.373,{fadeIn:1.1,fadeOut:.74})
  cue('fire_ignite_1',at('R10_pot:4',.337),.309)
  cue('pot_boil',at('R10_pot:5',-.106),.45,{dur:6.88,cut:true,fadeIn:.75,fadeOut:.68})
  cue('el_nb_chimney_slide',at('R10_pot:5',.683),.418,{rate:.782})
  cue('splash',at('R10_pot:6')-.254,.358)
  cue('zip_away',at('R10_pot:7',.613),.363,{rate:.763})
  strokes(at('R11_village:3',.033),at('R11_village:3',.83),6,lay)
}
