// All sound belongs to the reader's AudioContext. The director will start a
// loop in the middle if necessary, duck under the voices and stop on pause.
import {recordings} from './recordings.js?v=journey1'
import {directions} from './cues.js?v=journey1'

const stem=p=>p.key.split('/').pop().replace(/\.mp3$/,'')
const family=k=>k.replace(/_[123]$/,'')
const interlude=k=>/^(intro_|finale_|classical_|frog_lullaby_long)/.test(k)
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
function clip(k){
  if(!Object.hasOwn(recordings,k))throw Error('Unmeasured recording '+k)
  const [key,len,level,peak]=recordings[k]
  const url=new URL((key.startsWith('effects/')?'../':'../../../')+key,import.meta.url).href
  return {key,url,len,level,peak}
}
function music(D,id,at){
  const {plan,timeline}=D,finish=timeline.duration-.16
  const end=p=>p.loop?p.stop+p.fadeOut:p.t+p.dur
  const cut=(p,t,f)=>{
    if(p.loop){
      p.stop=Math.min(t,finish-.28)
      p.dur=p.stop-p.t
      p.env=p.env?.filter(([s,,r])=>s+r<p.stop)
      p.fadeOut=Math.min(f,finish-p.stop)
    }else if(end(p)>t+f){
      p.cut=true;p.dur=Math.max(.06,t+f-p.t);p.fadeOut=Math.min(f,p.dur*.45)
    }
  }
  function loop(k,t,stop,f=1.67){
    const {url,key,len,level}=clip(k)
    const p={key,url,t,src:len,gain:level,bus:'Music',loop:true,env:[],fadeIn:t===0?.73:1.47}
    cut(p,stop,f);plan.push(p)
    return p
  }
  const arranged=new Set()
  D.duck.Music=-4.5
  // Several books have a second, featured recording on the ambience
  // channel. Those songs keep their own stops and the dips beneath them.
  for(let i=plan.length-1;i>=0;i--){
    const p=plan[i],k=stem(p)
    if(p.bus==='Voice')continue
    if(p.t>=finish||id==='ant_grasshopper'&&(p.bus==='Music'||interlude(k))){
      plan.splice(i,1);continue
    }
    if(p.bus!=='Music'&&!interlude(k))continue
    // Keep a single performance when both the opening and the first
    // printed page ask for the same recording at the same time.
    const take=k+'@'+p.t.toFixed(2)
    if(arranged.has(take)||id==='red_hen'&&k.startsWith('classical_')&&p.loop){
      plan.splice(i,1);continue
    }
    arranged.add(take)
    const info=recordings[k]
    if(!info)continue
    const ratio=clamp(info[2]/p.gain,.65,3.45)
    p.gain*=ratio
    if(p.env)p.env=p.env.map(([s,g,r])=>[s,g*ratio,r])
    p.bus='Music'
    if(end(p)>finish)cut(p,Math.max(p.t+.09,finish-2.07),2.07)
  }
  const parts={
    patjuk:[[1,'el_patjuk_bgm']],
    rapunzel:[[1,'el_rapunzel_bgm']],
    sun_wind:[[1,'el_sun_wind_bgm']],
    sunmoon:[[1,'el_sunmoon_bgm'],[6,'el_sunmoon_tense'],[9,'el_sunmoon_bgm']],
    turnip:[[1,'el_turnip_bgm']],
    witch_candy:[[1,'mountain_king_box']],
    wolf_goats:[[1,'el_wolf_goats_bgm'],[2,'el_wolf_goats_tense'],[6,'el_wolf_goats_bgm']],
    ant_grasshopper:[[1,'vivaldi_summer1'],[4,'vivaldi_summer3'],[5,'vivaldi_autumn1'],[6,'vivaldi_winter1'],[10,'vivaldi_spring']]
  }[id]
  if(parts&&!plan.some(p=>p.bus==='Music'&&p.loop)){
    const entry=page=>page===1?0:timeline.scenes[page-1].tIn-.51
    for(const [i,[page,k]] of parts.entries()){
      const more=parts[i+1]
      const p=loop(k,entry(page),more?entry(more[0]):finish-2.47,more?1.72:2.47)
      if(id==='witch_candy'){
        // Both "우우" takes and the end of the procession need space.
        p.env=[[at(9,1,.415),p.gain*.393,1],[at(10,1),p.gain,1.36]]
      }
    }
  }
  // The rescue and tea are longer in this eleven-chapter telling.
  if(id==='red_hood'){
    const rescue=at(9,7,.24),tense=plan.find(p=>p.loop&&stem(p)==='el_red_hood_tense')
    if(tense&&tense.stop<rescue){
      cut(tense,rescue,2.28)
      loop('el_red_hood_bgm',rescue,finish-2.25,2.25)
    }
  }
  const songs=plan.filter(p=>p.bus==='Music').sort((a,b)=>a.t-b.t)
  if(id==='fox_crane'){
    // The final duck has an extra line after the feast.
    const last=songs.at(-1),bed=songs.at(-2)
    if(last&&!last.loop&&bed?.loop&&end(last)<finish-2){
      last.t=finish-last.dur
      cut(bed,last.t,1.57)
    }
  }
  // Close holes left when a new reading is longer than a music cue.
  // Keep the short, intentional rests before the end of a chapter.
  for(const [i,p] of songs.entries()){
    if(!p.loop)continue
    const next=songs.slice(i+1).find(q=>q.t>=p.stop-.048||end(q)>p.stop)
    // Short featured sounds (train, rooster, daegeum) can take the lead.
    // A second full tune replaces the main one for the length of its solo.
    for(const e of p.env||[]){
      if(!e[1]&&!songs.some(q=>q!==p&&!q.loop&&Math.abs(q.t-e[0])<1))e[1]=p.gain*.235
    }
    if(next&&next.t-end(p)>3.5)cut(p,next.t,Math.min(1.68,next.dur*.47))
    else if(!next&&finish-end(p)>3.7)cut(p,finish-2.25,2.25)
    if(i===0&&p.t>0&&p.t<2){p.dur+=p.t;p.t=0}
  }
  return songs
}

export function score(D,id){
  const {plan,timeline}=D
  const line=(ch,n)=>timeline.scenes[ch-1].lines[n-1]
  const at=(ch,n,u=0)=>{const {t0,t1}=line(ch,n);return t0+(t1-t0)*u}
  const songs=music(D,id,at)
  const old=plan.filter(p=>p.bus==='SFX'&&!p.key.startsWith('voice/'))
  const remove=new Set()
  const accents=[]
  for(const [ch,n,,, ...sounds] of directions[id].beats){
    const {t0,t1}=line(ch,n)
    for(const [name,u,gain,rate=1,limit=Infinity] of sounds){
      const {url,key,len,peak,level}=clip(name)
      const t=at(ch,n,u),dur=Math.min(limit,len/rate,timeline.duration-t-.12)
      // Move the source effect from a page's "before" or "after" action.
      // Keep a separate spoken imitation, e.g. the three cars' own voices.
      for(const p of old){
        const k=stem(p)
        const lead=id==='red_car'&&name.endsWith('_siren')?4.51:1.31
        if(family(k)===family(name)&&p.t>=t0-lead&&p.t<t1+.525)remove.add(p)
        else if(Math.abs(p.t-t)<.144&&/^(pop|ding|thud|boom|paper_down|bonk|whistle_down|marimba_\d+)$/.test(k))remove.add(p)
      }
      const amp=Math.min(gain*(peak<.28?1.68:1),.48/peak,level*2.21)
      const p={url,key,t,dur,rate,gain:amp,bus:'SFX',cut:dur<len/rate,
        fadeIn:.009,fadeOut:Math.min(dur*.18,dur>1?.21:.053)}
      accents.push(p)
    }
  }
  for(let i=plan.length-1;i>=0;i--){
    const p=plan[i],name=stem(p)
    if(remove.has(p)){plan.splice(i,1);continue}
    if(p.bus!=='SFX'||p.key.startsWith('voice/')||name.startsWith('ghost_'))continue
    // An internal turn on a printed leaf stays quiet on a long landscape.
    if(/^page_turn/.test(name)){
      if(p.t>2){plan.splice(i,1);continue}
      p.gain=Math.min(p.gain,.184)
    }
    const info=recordings[name]
    if(info)p.gain=Math.min(p.gain,.53/info[3],info[2]*2.55)
  }
  plan.push(...accents)
  // The little tune is in the foreground while its player performs.
  for(const p of accents){
    if(!/fiddle|flute|siren|beomjong|harp|trumpet/.test(p.key))continue
    const m=songs.find(q=>q.loop&&p.t>q.t+q.fadeIn+.26&&p.t+p.dur+.54<q.stop)
    if(!m)continue
    const a=p.t-.24,z=p.t+p.dur
    if(m.env?.some(([t,,r])=>t+r>a-.16&&t<z+.55))continue
    m.env??=[]
    m.env.push([a,m.gain*.48,.214],[z,m.gain,.48])
    m.env.sort((a,b)=>a[0]-b[0])
  }
  // Leave 1.94 dB of headroom for transients landing on a spoken vowel.
  // The relative level within the mix, including each ramp, is preserved.
  for(const p of plan){
    p.gain*=.8
    if(p.env)p.env=p.env.map(([t,g,r])=>[t,g*.8,r])
  }
}
