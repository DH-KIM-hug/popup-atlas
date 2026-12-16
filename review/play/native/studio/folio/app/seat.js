// A short performance and a full reading use the same director. No audio
// timer, second canvas or truncated copy of a chapter runs in the parent.
export function seat(id){
  const host=parent.paperHouse
  if(!host||!host.accepts(window,id))return null
  const sheet=document.createElement('link')
  sheet.rel='stylesheet'
  sheet.href=new URL('./seat.css?v=box1',import.meta.url)
  document.head.append(sheet)
  const get=k=>document.getElementById(k),bar=get('progress')
  const {prefs}=host
  let hooks,program,stopping=false,lastLine,short=host.short
  const present=()=>host.accepts(window,id)
  function limits(){
    bar.min=short?.start||0;bar.max=short?.end||program.duration
    document.body.classList.toggle('excerpt',!!short)
    get('back').textContent=short?'‹ 장면표':'‹ 책으로'
  }
  function restart(start,segment){
    short=segment;stopping=false;lastLine=null;limits();hooks.play(start)
    get('pause').focus({preventScroll:true})
  }
  function update(t,held){
    if(!program||!present()||stopping||held||!window.__tale?.playing)return
    if(t>=(short?.end??program.duration)-.025){
      stopping=true
      queueMicrotask(()=>{
        if(!present()||!stopping)return
        hooks.pause()
        host.finish()
      })
      return
    }
    if(short||t<.1)return
    // Save the next line in a gap. A line already underway restarts with
    // its first syllable. No writes on each animation frame.
    const line=program.lines.find(l=>l.t1>t)
    if(!line||line===lastLine)return
    lastLine=line
    host.note({line:line.id,chapter:line.scene.index+1,start:Math.max(0,line.t0-.31)})
  }
  return {
    mix(D){
      for(const p of D.plan){
        if(p.bus==='Voice'||p.key.startsWith('voice/'))continue
        if(p.bus==='Music'?prefs.music:prefs.effects)continue
        p.gain=0
        if(p.env)p.env=[]
      }
    },
    update,
    connect(D,controls){
      const T=window.__tale
      if(!present()){T.stop();return}
      if(Object.values(T.audio.decoded).includes(false)||!T.audio.ctx){
        T.stop()
        host.error('소리를 모두 가져오지 못했어요. 다시 열어 주세요.')
        return
      }
      program=D.timeline
      hooks=controls
      limits()
      const close=()=>{
        const back=!!short
        host.leave()
        if(back)host.showTickets()
      }
      get('back').addEventListener('click',e=>{e.stopImmediatePropagation();close()},true)
      addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}})
      document.addEventListener('visibilitychange',()=>{
        if(document.hidden&&T.playing&&present())hooks.pause()
      })
      const end=new MutationObserver(()=>{
        if(T.finished&&present()&&!stopping){stopping=true;host.finish()}
      })
      end.observe(get('end'),{attributes:true,attributeFilter:['class']})
      host.loaded({restart})
    }
  }
}
