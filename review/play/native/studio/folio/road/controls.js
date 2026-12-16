// One director, one seek bar and one set of voices in both performances.
export function controls(tl,{jump,view},scenes){
  const nav=document.querySelector('nav')
  nav.classList.add('road')
  const sheet=document.createElement('link')
  sheet.rel='stylesheet'
  sheet.href=new URL('./controls.css?v=trail1',import.meta.url)
  document.head.append(sheet)
  const choices=document.createElement('div')
  choices.className='views'
  choices.role='group'
  choices.setAttribute('aria-label','같은 대목의 연출 비교')
  const jumpTo=document.createElement('select')
  jumpTo.setAttribute('aria-label','장면 선택')
  jumpTo.add(new Option('장면 선택',''))
  const labels=scenes||[
    ['엄마의 배웅',1,1],['재료 가게',2,1],['짚집 짓기',3,2],['나무집 짓기',4,2],
    ['벽돌집 짓기',5,3],['늑대가 나타났어요',6,1],['둥근 창문',6,3],
    ['다리를 건너서',6,5],['나무집 안으로',7,1],['두 형제의 대답',7,3],
    ['막내에게 달려요',7,5],['벽돌집 안으로',8,3],['빗장을 철컥',8,4],
    ['끄떡없는 벽돌집',9,2],['사다리와 굴뚝',9,6],['보글보글 솥',10,4],
    ['늑대의 도망',10,7],['세 채의 벽돌집',11,1],['마을의 저녁',11,4]
  ]
  for(const [name,ch,n] of labels){
    const scene=tl.scenes[ch-1]
    const start=ch===1&&n===1?0:Math.max(scene.tIn,scene.lines[n-1].t0-1.1)
    const title=(ch<10?'0':'')+ch+'장 · '+name
    jumpTo.add(new Option(title,start))
  }
  const change=active=>{
    for(const b of choices.children)b.setAttribute('aria-pressed',String(b.value===active))
  }
  for(const [key,label] of [['now','현재판'],['original',scenes?'팝업 연출':'원작 연출']]){
    const b=document.createElement('button')
    b.type='button';b.value=key;b.textContent=label
    b.onclick=()=>{
      if(b.getAttribute('aria-pressed')==='true')return
      change(key)
      view(key==='original')
    }
    choices.append(b)
  }
  change('original')
  jumpTo.onchange=()=>{
    if(jumpTo.value==='')return
    jump(+jumpTo.value)
    jumpTo.selectedIndex=0
    jumpTo.blur()
  }
  nav.append(choices,jumpTo)
}
