// The two excerpts have the same duration and begin just before the narration.
// Keep one audible clock. The silent film can catch up after a seek or buffering.
const $=id=>document.getElementById(id)
const paper=$('paper'),old=$('old'),both=[paper,old]
const run=$('run'),bar=$('time'),output=document.querySelector('output')
const chapters=Array.from(document.querySelectorAll('nav button'))
let playing=false,epoch=0,drag=false,seeking=false,frame=0,waiting=0
let chapter=-1,second=-1
function show(value){
  bar.value=value
  if(second!==Math.floor(value)){
    second=Math.floor(value)
    output.textContent='0:'+String(second).padStart(2,'0')+' / 0:27'
    bar.setAttribute('aria-valuetext',second+'초 / 27초')
  }
  let active=0
  chapters.forEach((a,i)=>{if(value>=+a.dataset.to)active=i})
  if(active===chapter)return
  chapter=active
  chapters.forEach((a,i)=>a.setAttribute('aria-current',String(i===active)))
}
function button(){
  run.classList.toggle('pause',playing)
  run.firstElementChild.textContent=playing?'멈춤':paper.ended||+bar.value===27?'다시 보기':+bar.value?'이어서 보기':'함께 재생'
}
function notice(text=''){
  $('notice').textContent=text
  $('notice').hidden=!text
}
function pause(){
  ++epoch
  playing=false
  clearTimeout(waiting)
  cancelAnimationFrame(frame)
  for(const film of both)film.pause()
  old.playbackRate=1
  button()
}
function setTime(t){
  for(const film of both)film.currentTime=t
  old.playbackRate=1
  show(t)
}
function stopAtEnd(){
  pause()
  notice()
  if(old.readyState&&old.currentTime<26.98)old.currentTime=27
  show(27)
  button()
}
function update(){
  if(!playing)return
  if(paper.ended){stopAtEnd();return}
  if(!seeking){
    const t=paper.currentTime,d=t-old.currentTime
    if(!old.seeking&&!paper.seeking&&old.readyState>=2){
      // Audio output can hold the new film on a frame just after a seek.
      // Limit drift to about two original frames before re-aligning it.
      if(Math.abs(d)>.078)old.currentTime=t
      const rate=Math.abs(d)<.027?1:d<0?.91:1.09
      if(old.playbackRate!==rate)old.playbackRate=rate
    }
    show(t)
  }
  frame=requestAnimationFrame(update)
}
async function play(t){
  if(t!==undefined){
    pause()
    setTime(t)
  }
  else if(paper.ended||+bar.value>=26.99)setTime(0)
  const serial=++epoch
  playing=true
  button()
  notice()
  clearTimeout(waiting)
  waiting=setTimeout(()=>notice('두 장면을 불러오고 있어요.'),900)
  try{
    await Promise.all([paper.play(),old.play()])
    if(serial!==epoch)return
    clearTimeout(waiting)
    notice()
    if(!old.seeking&&!paper.seeking&&Math.abs(paper.currentTime-old.currentTime)>.043)old.currentTime=paper.currentTime
    cancelAnimationFrame(frame)
    update()
  }catch(error){
    if(serial!==epoch)return
    pause()
    notice('두 영상을 함께 재생하기 어려워요. 아래에서 새 영상만 크게 열 수 있어요.')
  }
}
function toggle(){
  if(playing){
    pause()
    notice()
    if(!paper.seeking&&Math.abs(old.currentTime-paper.currentTime)>.03)old.currentTime=paper.currentTime
    show(paper.currentTime)
    button()
  }else play()
}
run.onclick=toggle
for(const film of both)film.onclick=toggle
paper.onended=()=>{if(paper.ended)stopAtEnd()}
chapters.forEach(link=>link.onclick=()=>play(+link.dataset.to))
bar.oninput=()=>{
  if(!seeking){
    drag=playing
    seeking=true
    pause()
    notice()
  }
  setTime(+bar.value)
  button()
}
bar.onchange=()=>{
  seeking=false
  if(+bar.value===27)stopAtEnd()
  else if(drag)play()
  drag=false
}
$('mute').onclick=()=>{
  paper.muted=!paper.muted
  $('mute').setAttribute('aria-pressed',String(paper.muted))
  $('mute').setAttribute('aria-label',paper.muted?'소리 켜기':'소리 끄기')
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&playing)toggle()
})
addEventListener('keydown',e=>{
  if(e.code!=='Space'||e.target.closest('a,button,input')||e.repeat)return
  e.preventDefault()
  toggle()
})
show(0)
