// The silent reel is the same WebGL performance as the narrated book.
// A clip is measured from the start of its first line to the end of its last.
import {catalog} from './catalog.js?v=tales10'
export const clips={
  witch_candy:[['솥에서 퐁퐁',4,4,6],['초대장',1,1,3],['가게 문 앞',1,4,5],['불씨를 톡',2,2,4],['달밤 비행',7,1,3],['몰래 따라온 유령',9,4,4],['여섯 변신',10,3,5],['손잡고 폴짝',10,7,9],['까만 사탕',8,4,5],['어? 내 입이!',9,1,3],['들켰다!',9,4,4,4.12,8.86],['달을 돌아 뿅!',9,4,4,8.51]],
  goldilocks:[['후후, 뜨거워!',2,2,4],['숲의 나비',3,2,4],['똑똑똑',4,3,6],['세 그릇',5,3,8],['의자 세 개',6,3,9],['이불 속',9,3,6],['함께 수리해요',10,5,8]],
  three_pigs:[['세 형제가 좋아하는 것',1,1,3],['사락사락 짚',3,2,4],['나무와 망치',4,2,4],['막내와 벽돌',5,3,6],['짚 모자',6,4,6],['무너진 판자',7,4,6],['빗장을 철컥',8,3,5],['지붕 위',9,4,7],['굴뚝에서 풍덩',10,5,8],['저녁 연주',11,3,5]],
  wolf_goats:[['엄마의 당부',1,3,6],['굵은 목소리',2,1,5],['분필을 와작',3,3,5],['밀가루 묻은 발',4,3,6],['시계 속 막내',5,2,4],['엄마 품으로',6,4,7],['슥삭, 폴짝',8,2,3],['우물에 풍덩',9,6,9],['일곱 방울',10,1,4]],
  sunmoon:[['떡 한 개',3,2,5],['텅 빈 바구니',5,4,8],['누구 손일까',6,5,7],['구멍 너머',6,8,11],['장독 뒤에 꼭',7,3,7],['우물 속 얼굴',8,5,9],['미끌미끌',8,12,17],['구름 여섯 겹',9,4,8],['낡은 동아줄',10,3,7],['자리 바꾸기',11,4,8]],
  ant_grasshopper:[['잎 우산과 에취',4,2,6],['커다란 한 알',2,2,4],['나비와 바이올린',3,1,4],['데굴데굴 도토리',5,2,4],['첫눈',6,1,5],['문을 열어 줄까',7,2,6],['아기 개미의 부탁',7,9,14],['네 친구',8,4,7],['겨울 음악회',9,2,6],['함께 영차',10,3,7]],
  beauty_beast:[['한 송이만',4,2,6],['싹싹 빗자루',1,6,8],['따각따각',2,7,10],['눈보라와 불빛',3,3,8],['모자가 툭',4,8,11],['벨의 방',6,7,10],['저녁마다',7,3,9],['마법 거울',8,2,6],['약속의 반지',9,7,10],['샘물 세 방울',10,2,7],['빙글빙글',11,4,7]],
  bremen:[['덤불 속 멍멍',2,1,6],['네 목소리',5,1,3],['창문에 닿으려면',7,2,6],['와장창',9,1,5],['어둠 속 두 눈',10,4,14],['도둑이 본 것',10,15,18]],
  byeoljubu:[['문어와 먹물',2,3,6],['새우 화공의 그림',2,8,11],['길을 찾아서',4,2,9],['등을 꼭 잡아요',6,2,6],['가운데 문',7,2,6],['벌러덩',8,2,6],['바위 위 인사',10,1,7],['약주머니',11,3,6],['건강해진 용왕',12,1,3]],
  cinderella:[['머리에 리본을',2,5,8],['호박 마차',4,2,5],['여섯 마리',5,2,6],['은빛 드레스',6,2,5],['궁전으로',6,7,9],['오렌지 두 알',7,5,9],['열두 시',8,2,6],['계단의 한 짝',9,1,7],['꼭 맞는 구두',10,3,11],['화해',11,3,8]],
  elves_shoemaker:[['가죽 한 장',1,2,6],['바늘땀',2,1,6],['첫 손님',3,1,5],['짝 맞추기',4,5,9],['촛불',5,4,7],['한밤중의 바느질',6,1,7],['아주 작은 구두',8,1,6],['선물',9,1,5],['새 옷을 입고',10,4,9],['의자와 걸상 너머',11,1,5],['발자국',12,1,6]],
  fox_crane:[['꼬리와 긴 다리',1,2,6],['수프를 휘휘',2,2,6],['콕, 콕, 딱딱',3,3,6],['연못에 노을이',4,1,5],['코가 쏙!',5,3,7],['그릇이 달라요',6,1,4],['새 손님들',7,2,5],['날개와 앞발',8,2,5],['같이 먹어요',8,5,8]],
  frog:[['이슬과 기지개',1,1,4],['몰래 폴짝',1,5,5],['큰 그림자',2,2,4],['꼬리부터 뿔까지',3,2,5],['엄마에게',4,1,4],['후우, 후우',5,2,7],['휘리릭 퐁당',6,1,4],['황소의 도전',7,2,5],['개굴개굴 합창',8,2,4]],
  frog_prince:[['성 뜰의 금공',1,2,5],['샘 위로 휙',2,2,4],['풍덩!',3,1,4],['세 가지 약속',4,1,6],['금공을 물고',5,1,5],['문 앞에서 똑똑',6,1,7],['아버지의 말씀',7,3,8],['빵 한 입씩',8,2,6],['베개와 마법',9,4,8],['함께 통통',10,3,5]],
  gingerbread:[['진저브레드 아이 틀',1,5,5],['설탕 신발',2,2,4],['오븐에서 폴짝',3,3,7],['돌아오너라',4,1,4],['헛간의 탈곡',5,1,2],['들판의 일꾼',6,1,2],['건초 먹는 소',7,1,2],['돼지까지 아홉',8,4,6],['나무 그늘의 기지개',9,5,8],['휙, 막아선 여우',10,1,4],['한입씩',10,5,9],['작은 불빛',11,2,6]],
  hansel:[['문틈으로',1,3,6],['주머니에 쏙',2,2,4],['달빛 길',3,4,5],['빵 부스러기',4,5,7],['부엉부엉',5,6,9],['마지막 부스러기',6,3,6],['지붕의 구멍 다섯',7,4,6],['심술쟁이 마녀',8,1,4],['별 열쇠',8,7,11],['날아간 모자',9,3,7],['흰 오리',10,3,7],['아빠와 빙글빙글',11,3,8]],
  heungbu:[['초가와 기와집',1,1,4],['볼에 붙은 밥알',2,2,5],['새끼 제비 세 마리',3,2,4],['손바닥 위에서',3,5,7],['초가집 한 바퀴',4,1,3],['박씨가 또르르',5,2,5],['첫 번째 박',6,1,5],['보물과 박 요정',6,6,7],['놀부와 새끼 제비',7,3,5],['쏟아진 흙탕물',8,3,5],['무너진 기와집',8,6,7],['형님의 눈물',9,2,6],['다 같이 저녁밥',10,1,3]],
  kkultteok:[['꿀떡이가 맡은 냄새',1,7,12],['퐁! 구름의 변신',2,3,9],['문틈으로 쏙',3,4,8],['물방울과 나팔',4,3,9],['강아지 구름과 코 맞대기',5,2,8],['은우의 빨간 단추',6,3,8],['먹구름들의 빨대',7,1,6],['아기 먹구름 달래기',8,6,13],['인사였어!',9,6,14],['장화로 첨벙',10,2,8],['딸기가 빨갛게',10,9,14],['아기 구름과 무지개',11,1,7],['창밖의 손님',12,1,5]],
  kongjwi:[['팥쥐의 떡',1,1,6],['검은 소와 쟁기',2,3,6],['새는 독',3,2,5],['두꺼비가 막은 구멍',4,1,5],['참새와 멍석',5,3,7],['한밤중의 베틀',6,1,4],['선녀의 선물',6,4,6],['개울에 빠진 나비 꽃신',7,2,5],['북과 장구와 꽹과리',8,2,4],['부채 뒤에서 빼꼼',8,4,6],['꽃신의 주인',9,1,5],['달밤 혼례',10,1,4],['떡 나눠 먹기',10,5,7]],
  lion_mouse:[['드르렁과 콧방울',1,2,4],['바람에 흔들리는 갈기',1,5,5],['풀숲의 생쥐',2,2,4],['갈기 미끄럼틀',2,5,7],['꼬리를 탁',3,1,2],['두 손과 작은 앞니',3,4,6],['껄껄 웃다 놓아주기',4,3,6],['밤 숲의 그물',5,1,4],['울음소리를 듣고',5,5,8],['달빛 아래 사각사각',6,1,3],['마지막 매듭',6,4,5],['늦은 밤의 인사',6,6,8],['갈기 꼭 잡아',7,1,3],['두 친구의 달리기',7,4,6]],
  little_mermaid:[['언니 다섯과 꼬리치기',1,7,12],['유리병과 조약돌',1,4,6],['불꽃 일곱 송이',2,2,7],['폭풍 속 구조',3,1,7],['바위 뒤에서',4,1,8],['할머니 손의 별',5,4,7],['마녀의 조개와 진주',6,7,9],['약을 마시고 첫걸음',7,1,6],['연못 곁의 춤',8,3,6],['꽃을 두른 갑판',9,2,8],['단발이 된 언니들',10,1,6],['새벽의 결심',10,7,10],['무지개 거품',10,10,12],['돛을 미는 바람',11,2,6]],
  magic_jar:[['괭이 끝에 쨍',1,2,6],['영차 영차 으랏차',2,1,5],['똑똑 두드려 보기',3,1,3],['둘이 된 괭이',3,3,5],['마당을 구르는 엽전',4,2,5],['이웃 다섯 집',5,2,6],['항아리를 꼭 안고',6,3,6],['금더미에서 쏙',7,1,5],['아버지가 풍덩',8,1,5],['여덟 아버지',8,6,8],['밥 나르기',9,1,3],['항아리가 쨍그랑',9,4,7],['남은 아버지',9,7,9],['노을 아래 잔치',10,1,6]]
}
const $=q=>document.querySelector(q),menu=$('select'),box=$('iframe'),slider=$('input'),label=$('output')
const titles=new Map(catalog.map(([key,name])=>[key,name]))
for(const id of Object.keys(clips))menu.add(new Option(titles.get(id),id))
let book,choice,clock,lines,elapsed=0,from,to,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,previous=0,serial=0
function seek(offset){
  if(!clock)return
  if(offset<elapsed){clock.restart();clock.step(from+offset)}
  else clock.step(offset-elapsed)
  elapsed=offset
  slider.value=offset
  label.textContent=Math.floor(elapsed)+' / '+Math.ceil(to-from)+'초'
  const t=from+elapsed
  const text=lines.find(l=>l.t0<=t&&l.t1+.15>t)?.text||''
  if($('#spoken').textContent!==text)$('#spoken').textContent=text
}
function tick(now){
  if(clock&&!paused&&!document.hidden){
    const next=elapsed+Math.min(.1,Math.max(0,(now-previous)/1000))
    seek(next>to-from?0:next)
  }
  previous=now
  requestAnimationFrame(tick)
}
function pause(stop){
  paused=stop;$('#pause').textContent=stop?'계속 보기':'멈춤'
}
async function open(){
  const [title,number]=location.hash.slice(1).split('/')
  const id=Object.hasOwn(clips,title)?title:'witch_candy'
  choice=clips[id][Number(number)-1]?Number(number)-1:0
  const [name,chapter,start,stop,entry,finish]=clips[id][choice]
  const rev=++serial
  menu.value=id
  $('#title').textContent=titles.get(id)
  $('nav').replaceChildren(...clips[id].map(([label],i)=>{
    const a=document.createElement('a')
    a.textContent=label;a.href='#'+id+'/'+(i+1)
    a.setAttribute('aria-current',String(i===choice))
    return a
  }))
  const status=$('#status')
  status.textContent='종이 무대를 펼치고 있어요'
  status.hidden=false
  clock=null;$('#spoken').textContent=''
  const url='play.html?v=tales10&book='+id
  $('#play').href=url
  if(book!==id){
    book=id
    box.src=url+'&capture&cap=0'
  }
  const timeout=performance.now()+36000
  while(rev===serial){
    const win=box.contentWindow,api=win?.__tale
    if(api?.ready&&api.tale===id){
      const tl=api.timeline,sc=tl.scenes[chapter-1]
      lines=tl.lines.filter(l=>l.scene===sc.key)
      from=Math.max(sc.tIn,lines[start-1].t0+(entry??-.318))
      to=Math.min(sc.tOut,finish?lines[start-1].t0+finish:stop===lines.length?sc.tOut:lines[stop-1].t1+.771)
      slider.max=to-from;elapsed=Infinity
      $('#play').href=url+'&t='+from.toFixed(3)
      clock=win.__papercraft
      seek(0);previous=performance.now()
      status.hidden=true
      return
    }
    if(performance.now()>timeout){
      status.textContent='장면을 열지 못했어요. 아래에서 동화를 열어 주세요.'
      return
    }
    await new Promise(done=>setTimeout(done,36))
  }
}
menu.onchange=()=>location.hash=menu.value
slider.oninput=()=>seek(+slider.value)
$('#pause').onclick=()=>pause(!paused)
$('#again').onclick=()=>{seek(0);pause(false)}
addEventListener('hashchange',open)
pause(paused)
open()
requestAnimationFrame(tick)
