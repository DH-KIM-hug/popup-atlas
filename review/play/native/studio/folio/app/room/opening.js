// A tap on the mark plays the opening again. Chapter links and returns stay put.
const screen = document.getElementById('overture')
const logo = document.getElementById('welcome')
const params = new URLSearchParams(location.search)
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const key = 'paper-room-opening-ink'
let serial = 0
let end, previous
function close() {
  ++serial
  clearTimeout(end)
  if (screen.open) screen.close()
  screen.classList.remove('playing')
  if (previous?.isConnected && previous !== document.body) previous.focus({preventScroll:true})
}
function play() {
  const current = ++serial
  previous = document.activeElement
  screen.showModal()
  // Keep the escape available even on a slow connection or a bad image.
  end = setTimeout(close, 3400)
  const artwork = [...screen.querySelectorAll('img')].map(m=>m.decode())
  Promise.race([Promise.allSettled(artwork),new Promise(resolve=>setTimeout(resolve,720))]).then(()=>{
    if (serial !== current || !screen.open) return
    clearTimeout(end)
    screen.classList.add('playing')
    end = setTimeout(close, reduce.matches ? 1600 : 2490)
  })
}
screen.addEventListener('click',close)
screen.addEventListener('cancel',e=>{e.preventDefault();close()})
screen.addEventListener('keydown',e=>{
  if (e.key==='Enter'||e.key===' ') {e.preventDefault();close()}
})
window.addEventListener('pagehide',close)
logo.addEventListener('click',play)
let seen = false
try { seen = !!sessionStorage.getItem(key) } catch {}
if (params.get('splash')==='1' || (!seen && !location.hash && !params.has('all') && !reduce.matches && params.get('splash')!=='0')) {
  try {sessionStorage.setItem(key,'1')} catch {}
  play()
}
