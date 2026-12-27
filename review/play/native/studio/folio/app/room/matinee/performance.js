// Use the existing rod performances. Goldilocks is the one recorded play.
const atelier=location.pathname.includes('/review/play/native/')?
  new URL('../../../atelier/',location.href).href:'https://dh-kim-hug.github.io/popup-atlas/review/play/native/studio/folio/atelier/'
const chapters=[0,24.35,55.44,79.65,105.46,143.19,186.06,223.85,268.76,307.37,342.031]

export function performanceView($,prefs,read,save,returned){
  const dialog=$('show'),screen=$('screen'),loading=$('loading')
  const status=loading.querySelector('p')
  let player,timer,deadline
  function leave(){
    if(!dialog.open)return
    clearInterval(timer)
    clearTimeout(deadline)
    if(player.tagName==='VIDEO')player.pause()
    else player.contentWindow?.__tale?.stop()
    screen.replaceChildren()
    player=null
    window.__nativeAudioCtx?.close().catch(()=>{})
    window.__nativeAudioCtx=null
    dialog.close()
    returned()
  }
  window.__closeNative=leave
  $('exit').onclick=$('return').onclick=leave
  dialog.oncancel=e=>{e.preventDefault();leave()}
  addEventListener('pagehide',leave)

  return function perform({id,name},start=0,end=null){
    if(dialog.open)return
    const film=id==='goldilocks'
    if(window.matineeImages){
      // Standalone preview opens the previously released performance.
      const path=film?'goldilocks/?v=peek1':'rods/play.html?v=peek1&book='+id
      window.open(atelier+path+'&t='+start+'&cap='+Number(prefs.captions),'_blank','noopener,noreferrer')
      return
    }
    let started=false,last=-1
    function note(time,done,timeline){
      if(end!=null){
        if(done||time>=end)leave()
        return
      }
      if(!started){
        started=true
        save({current:id,recent:[id,...(read().recent||[]).filter(k=>k!==id)]})
      }
      let line,chapter,at
      if(!done){
        if(film){
          chapter=chapters.filter(t=>t<=time).length
          at=Math.max(chapters[chapter-1],Math.floor(time/5)*5)
        }else{
          // Resume just before the first syllable, or the next line in a gap.
          line=timeline.lines.find(l=>l.t1>time)
          if(!line)return
          chapter=timeline.scenes.findIndex(s=>s.key===line.scene)+1
          at=Math.max(0,line.t0-.31)
        }
        if(at===last)return
      }
      const marks={...read().marks}
      if(done){
        if(!marks[id])return
        delete marks[id]
        last=-1
      }else{
        last=at
        marks[id]={chapter,start:at,line:line?.id}
      }
      save({marks})
    }
    loading.hidden=false
    $('return').hidden=true
    status.textContent=name+' 무대를 준비하고 있어요…'
    dialog.showModal()
    function ready(){
      clearTimeout(deadline)
      loading.hidden=true
      $('return').hidden=!film
      player.focus()
    }
    function failed(){
      loading.hidden=false
      status.textContent='공연을 열지 못했어요. 연결을 확인하고 다시 골라 주세요.'
    }
    deadline=setTimeout(failed,45000)
    if(film){
      const video=player=document.createElement('video')
      video.setAttribute('aria-label',name)
      video.controls=video.playsInline=true
      video.crossOrigin='anonymous'
      const subtitles=document.createElement('track')
      subtitles.kind='subtitles'
      subtitles.srclang='ko'
      subtitles.label='한글'
      subtitles.default=prefs.captions
      subtitles.src=atelier+'goldilocks/ko.vtt'
      video.append(subtitles)
      video.onloadedmetadata=()=>{
        if(player!==video)return
        video.currentTime=start
        ready()
      }
      video.ontimeupdate=()=>{
        if(player===video&&!video.paused)note(video.currentTime,false)
      }
      video.onended=()=>{if(player===video)note(video.duration,true)}
      video.onerror=()=>{if(player===video)failed()}
      video.src=atelier+'goldilocks/goldilocks.mp4'
      screen.append(video)
      video.play().catch(()=>{}) // Native controls remain available on iOS.
      return
    }
    // The player borrows the AudioContext resumed by the original tap.
    try{
      window.__nativeAudioCtx=new (window.AudioContext||window.webkitAudioContext)()
      window.__nativeAudioCtx.resume().catch(()=>{})
    }catch{}
    const frame=player=document.createElement('iframe')
    frame.title=name
    frame.allow='autoplay; fullscreen'
    frame.src='../../../atelier/rods/play.html?embed&aspect=16:9&book='+id+'&t='+start+'&cap='+Number(prefs.captions)
    screen.append(frame)
    let attached=false,bus
    timer=setInterval(()=>{
      const tale=frame.contentWindow?.__tale
      if(!tale)return
      if(!attached){
        attached=true
        const doc=frame.contentDocument
        doc.getElementById('title').textContent=name
        doc.querySelector('canvas').setAttribute('aria-label',name)
        // Let the director's embed handler return here instead of navigating
        // the inner frame to the older programme list.
        doc.getElementById('back').onclick=null
        doc.addEventListener('keydown',e=>{if(e.key==='Escape')leave()})
      }
      if(!tale.ready)return
      if(loading.hidden===false){
        if(!tale.audio.ctx||Object.values(tale.audio.decoded).includes(false)){
          clearInterval(timer)
          clearTimeout(deadline)
          tale.stop()
          status.textContent='소리를 모두 불러오지 못했어요. 다시 열어 주세요.'
          return
        }
        ready()
      }
      // The director recreates the gains after each seek or pause.
      if(tale.audio.bus.Voice!==bus){
        bus=tale.audio.bus.Voice
        if(!prefs.music)tale.audio.bus.Music?.disconnect()
        if(!prefs.effects){
          tale.audio.bus.SFX?.disconnect()
          tale.audio.bus.Ambience?.disconnect()
        }
      }
      if(tale.playing||tale.finished)note(tale.time,tale.finished,tale.timeline)
    },100)
  }
}
