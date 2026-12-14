// Blocking that depends on a particular line in the recorded Korean text.
// Dates and seconds never travel from one book to another.
import {mix,sin,cos,pi,has} from './paper.js?v=tales12b'
export function playPart(c){
  const {id,page,i,n,name,o,step,during,fit,move,t,at,until,scene,g,actor}=c
  const first=i===0,last=i===n-1
  const arc=v=>sin(pi*v)
  const hop=(line,h=.37)=>h*arc(step(line,.894))
  function enter(line,from,to,len=2.33){
    move(from,to,step(line,len))
    if(t<at(line)-.12)o.absent=true
  }
  switch(id){
    case 'ant_grasshopper':
      if(page===7){
        if(name==='baby'){o.absent=t<at(10);o.z=.687}
        if(name==='hop'){o.reach=.818*during(2);o.sad=1-step(12);o.lean+=.267*during(9)}
        if(name==='ant')o.reach=step(12)*.69
      }
      if(page===9&&name!=='hop'){o.y+=hop(4);o.roll=.144*sin(4*t)}
      break
    case 'beauty_beast':
      if(page===3){
        move(-2.843,-.613,fit(1,7))
        if(t>=at(8)-.18){o.x=0;o.z=-.46;o.yaw=.068;o.lean=.164*during(10)}
      }
      if(page===4&&last)enter(5,3.891,1.156)
      if(page===10&&first)o.lean+=.31*step(3)
      if(page===11&&name==='beast')o.absent=true
      break
    case 'bremen':
      if(page===7||page===9){
        if(i===4){enter(4,1.166,5.755,1.77);o.z=-.464;break}
        const tier=[0,1.509,2.311,2.928]
        const start=i===1?5:6
        const up=page===9||!i?1:step(start,.778,i===3?1.564:.092)
        const down=page===9?step(5,.864,(3-i)*.232):0
        const home=[-1.18,.671,1.888,2.861][i]
        o.x=mix(home,-.322+.127*i,up*(1-down))
        o.y=.079+tier[i]*up*(1-down)+.506*(arc(up)+arc(down))
        o.yaw=1.087;o.look=1;o.z=i*.016
        if(page===9){o.open=during(3)>.23;o.nod-=.33*during(3)}
      }
      break
    case 'byeoljubu':
      if(page===4){
        if(name==='squirrel')o.absent=t>=at(4)-.18
        if(name==='boar')o.absent=t<at(4)-.18||t>=at(7)
        if(name==='rabbit')o.absent=t<at(8)-.115
        if(name==='jara')move(-2.713,-.916,fit(1,3))
        else{o.x=1.739;o.look=-1;o.yaw=-.81}
      }
      if(page===6||page===7){
        const jump=page===6?step(3,1.32):1
        const x=page===6?-1.733+3.009*fit(4,6):.216
        if(name==='jara'){o.x=x;o.y=.104;o.yaw=1.197}
        if(name==='rabbit'){o.x=x+mix(2.478,-.075,jump);o.y=.082+.874*jump+.899*arc(jump);o.yaw=jump*1.818-.99;o.hideFeet=jump>.823}
      }
      break
    case 'cinderella':
      if(page===9&&first){move(-.683,-5.326,fit(2,4));o.look=-1}
      if(page===10){
        if(name==='prince'){o.down=.203*step(9);o.lean+=.437*step(9);o.reach=.848*step(8)}
        if(name==='cind')o.x=-1.873+.563*step(7,1.568)
      }
      break
    case 'elves_shoemaker':
      if(page===6){
        if(first||last){o.z=-1.133;o.x=first?-2.594:2.594;o.nod=.249}
        else{enter(2,i===1?-3.125:3.131,i===1?-.592:.579);o.y+=hop(3,.823);o.reach=.737+.159*cos(8*t)}
      }
      if(page===10)o.y+=hop(6)+hop(8)
      break
    case 'fox_crane':
      if(page===3||page===5){
        const ok=page===3?first:!first
        o.x=(first?-1:1)*(ok?1.083:1.431)
        o.yaw=first?1.167:-1.167
        o.z=.052;o.nod=(ok?.42:.162)*(.53+.47*sin(4*t))
        o.lean=ok?.231:.107;o.sad=ok?0:step(2)
      }
      break
    case 'frog':
      if(page===3&&name==='ox')enter(2,4.109,2.124)
      if(page===5&&name==='mom'){o.puff=.648*fit(1,scene.lines.length);o.surprise=o.puff}
      break
    case 'frog_prince':
      if(page===4&&name==='frog'){const up=step(1,.912);o.x=.86;o.y=.107-.483*(1-up);o.z=.248;o.nod=-.2}
      if(page===5){
        if(first){move(-1.165,-4.882,fit(4,5));o.yaw=mix(.832,-1.186,step(4,.587));o.look=t<at(4)?1:-1;o.reach=during(3)+.786*during(4)}
        else{const v=step(1,1.863);o.x=1.362-.976*v;o.y=.076-.874*arc(v);o.z=-.814*(1-v);o.nod=-.202*step(3)}
      }
      if(page===9&&name==='frog'){o.y+=hop(5,.941)+step(5)*.483;o.z=-1.386*step(5)}
      break
    case 'gingerbread':
      if(page===10){
        if(first){move(-2.641,.144,fit(1,3));o.absent=t>at(7)+.27;o.y+=hop(3)}
        else move(3.012,1.076,fit(1,3))
      }
      break
    case 'goldilocks':
      if(name==='goldi'&&page>=5&&page<=7){
        const beds=page===7,chairs=page===6
        const slot=beds?1.912:chairs?1.349:.789
        const s=step(5,1.308),u=step(7,1.172)
        move(-slot,slot,(s+u)/2);o.yaw=.221
        if(beds){o.sleep=step(8);o.y=.581;o.z=-1.39;o.roll=1.422*o.sleep;o.x+=.634*o.sleep;o.y+=.238*o.sleep;o.hideFeet=o.sleep>.5}
        if(chairs){o.y=.619-.538*step(9);o.z=-1.256;o.roll=.643*step(9)}
        if(!beds&&!chairs)o.nod=.212+.21*cos(3*t)
      }
      if(page===9&&name==='goldi'){const v=step(6);o.x=2.514;o.sleep=1-v;o.y=.782-.702*v;o.z=-1.327+1.52*v;o.roll=1.419*(1-v);o.hideFeet=v<.62}
      break
    case 'hansel':
      if(page===9&&name==='witch'){o.lean+=.632*during(4);o.y+=4.694*step(6,2.307);o.roll=.657*during(5)}
      if(page===10){
        const x=-2.068+3.972*fit(2,scene.lines.length)
        o.x=x+[.137,-.384,.172][i];o.y=i===2?.127:.91;o.z=[-.28,.041,.286][i];o.yaw=1.172
        o.hideFeet=true
      }
      break
    case 'heungbu':
      if(name==='bird'){o.fly=1;o.y+=.692+.171*sin(t*3.618)}
      if(page===8&&last){o.absent=t<at(4);o.y+=hop(4,.724)}
      break
    case 'kkultteok':
      if(page===5){
        o.x=({nuna:-3.65,oppa:-2.52,dog:2.85,agi:3.84})[name]
        if(name==='oppa'){
          const press=[2,3,4].reduce((a,j)=>a+step(j,.31,-.19)-step(j,.48,.34),0)
          o.reach=.62+.32*press;o.lean=.067+.213*press;o.down=.129*press
        }
        if(name==='dog')move(2.85,1.96,step(7,.96))
        o.nod-=.19;o.yaw=o.x<0?.81:-.81;o.look=Math.sign(-o.x)
      }
      if([2,7].includes(page)){o.x=[-3.3,-2.13,-.982,.014][i];o.yaw=.64;o.look=1}
      if(page===6&&name==='agi'){move(-1.62,-2.46,step(4,1.689));o.look=-1;o.reach=.944*during(5);o.lean+=.235*during(5);o.yaw=-.94}
      if(page===3&&name==='dog')move(.38,1.79,step(4,1.53))
      if(page===8&&name==='dark'){o.cry=step(5)*(1-step(9));o.sad=1-step(10);o.y=.125+.186*step(10)}
      if(page===10&&name!=='dark')o.y+=hop(7)+hop(8)
      break
    case 'kongjwi':
      if(page===7){move(-2.451,1.896,fit(1,4));o.y+=hop(3,.42);o.sad=step(4)}
      if(page===9&&last){o.lean+=.285*step(5);o.down=.128*step(5)}
      break
    case 'lion_mouse':
      if(page===2){
        const v=step(4,1.082)
        if(first){move(-2.631,.797,fit(2,4));o.y+=hop(3)+.927*v+arc(v)*.518;o.z=.64}
        else{o.sleep=1-step(7);o.roll=.039}
      }
      if(page===3){o.x=first?-.598:.597;o.z=i*.627;o.sad=i===1?1:0}
      if(page===5&&first){enter(6,-3.417,-.636,2.533);o.z=1.03}
      if(page===6&&first){o.x=-.52;o.z=1.062;o.nod=.198*sin(11*t)*(1-step(5))}
      break
    case 'little_mermaid':
      if(page===3){
        const sink=step(3,1.273),save=step(4,2.115)
        o.x=first?-1.811+1.342*save:1.164-.369*save
        if(last){o.sleep=sink;o.y=.78-.611*sink;o.roll=.958*sink;o.hideFeet=true}
      }
      if(page===10&&name==='mer'){o.absent=t>=at(11)+.66;o.y=1.179}
      break
    case 'magic_jar':
      if(page===8&&name==='father'){
        const v=step(4,.863)
        o.absent=v>.92&&t<at(6);o.x=1.483-1.389*v+1.359*step(6)
        o.z=-.736;o.y+=.941*arc(v)+hop(6,.883);o.lean+=.524*during(3)
      }
      if(page===9&&first){o.reach=during(4);o.down=.212*during(5);o.sad=step(6)}
      break
    case 'magpie':
      if(page===8){const f=during(4)+during(5)+during(6);o.x=(first?-1:1)*(1.868-1.014*f);o.y=1.365+.143*sin(3*t);o.fly=1}
      if(name==='chick')o.y+=.506
      break
    case 'night_before':
      if(page===8&&first){o.absent=t<at(2);o.y+=3.125*(1-step(3,.827,-.461));o.x=2.33-2.99*step(4,1.31);o.z=.155}
      if(page===11&&first){o.y+=3.316*fit(scene.lines.length-1,scene.lines.length);o.x=-.483+2.81*step(scene.lines.length-2,1.44)}
      break
    case 'nutcracker':
      if(page===7&&name==='king')move(1.457,5.142,fit(4,scene.lines.length))
      break
    case 'patjuk':
      if(page===8&&name==='tiger'){o.x=0;o.y+=hop(2)+hop(5);o.roll=-1.178*during(4)+.314*sin(8*t)*during(8);o.sad=step(2)}
      if(page===8&&name==='jeolgu'){o.x=.448;o.y=2.671-2.528*step(7,.585);o.z=-.636}
      if(page===9)o.roll=name==='tiger'?pi*2*step(2,2.521):0
      break
    case 'princess_pea':
      if(page===8&&first)o.sleep=.413*(1-step(6))
      if(page===5&&first)o.reach=.61+.229*sin(4.9*t)
      break
    case 'rabbit':
      if(page===4){move(-2.133,i?3.478:-.271,fit(8,9));o.z=i?-.586:.594}
      if(page===9){
        if(first){o.sleep=1-step(7);o.roll=.442*o.sleep;o.z=-.845;o.x=-.87;o.y+=hop(7)}
        else{move(-2.879,2.747,fit(1,5));o.z=.619}
      }
      if(page===10){
        if(first)move(-3.64,1.172,fit(3,6))
        else move(-.831,1.328,fit(1,6))
        o.z=first?-.694:.551
      }
      break
    case 'rapunzel':
      if(page===6&&first){o.x=1.6;o.y=2.373;o.z=-1.531;o.hideFeet=true}
      if(name==='rap')o.short=page>8||page===8&&t>=at(6)+.282
      if(page===8&&last){o.reach=during(6);o.angry=step(4)}
      if(page===10){o.x*=1-.67*step(7,2.662);o.reach=step(7)}
      break
    case 'red_hen':
      if(name==='hen')o.reach=.617+.306*sin(t*4.23)
      if(page===7&&name!=='hen'&&name!=='chick')o.sad=step(5)
      break
    case 'sleeping_beauty':
      if(page===7&&name==='princess'){o.reach=during(3);o.sleep=step(5);o.roll=1.346*o.sleep;o.hideFeet=o.sleep>.7}
      if(page===11&&name==='princess'){o.sleep=1-step(3);o.roll=1.335*o.sleep;o.hideFeet=o.sleep>.65}
      break
    case 'snow_white':
      if(page===9&&name==='snow'){
        o.sleep=step(13);o.roll=-1.405*o.sleep;o.hideFeet=o.sleep>.47;o.reach=step(11)*(1-step(13));o.x=.803;o.y+=.238*o.sleep
      }
      if(page===9&&name==='granny'){o.x=-.784;o.reach=step(10)*(1-step(12));o.sad=0}
      break
    case 'sun_wind':
      if(name==='man'){
        o.uncoat=page>5||page===5&&t>=at(8)+.516
        o.lean=page===3?-.266*step(2):.061;o.roll=page===4?.031*sin(17*t):0
        o.reach=page===5?during(8):0
      }
      break
    case 'sunmoon':
      if(page===8){
        if(!last){o.x=first?.192:1.157;o.absent=t>=at(6)-.18&&t<at(9)-.18}
        if(last){o.absent=t<at(5);move(-3.366,-1.862,step(5,2.097));o.lean=.287*during(6);o.nod=.329*during(6)-.516*step(9)}
        else{o.y=.074+1.808*fit(3,4);o.yaw=first?.58:-.61;o.pull=fit(2,3)*(1-step(4));o.reach=.231;o.z=-.026}
      }
      if(page===9&&!last){o.y=.971+1.463*fit(5,8);o.pull=step(5)}
      if(page===10){
        const up=step(4,1.775),drop=step(5,.893,1.029)
        move(-.644,-3.217,step(8,2.223))
        o.y=.076+1.337*up*(1-drop);o.roll=.511*during(6)
        o.sad=step(5);o.lean=.293*during(7)
      }
      if(page===11){o.y=.294+.266*sin(2*t+1.21*i);o.x=(first?-1:1)*(1.596-3.192*step(6,1.848));o.z=i*1.556-.77}
      break
    case 'three_pigs':
      if(page===10&&first){
        o.absent=t<at(5);o.y=.931+2.833*(1-step(6,.746,-.321))+4.06*step(8,.913)
        o.z=-.175;o.x=-.661;o.surprise=step(6)
      }
      break
    case 'turnip':
      if(page===8&&last&&t<at(3))o.absent=true
      if(page===9){o.roll*=1-step(5);o.down*=1-step(5);o.pull*=1-step(4)}
      break
    case 'ugly_duckling':
      if(page===1&&name==='hero')o.absent=t<at(4)
      if(page===6){move(-1.976,.816,fit(1,3));o.nod=-.426*step(4)}
      if(page===9){o.fly=step(4);o.y=.127+step(5,2.216)*1.014;o.hideFeet=o.fly>.49}
      break
    case 'unicorn':
      if(page===10){o.x=(first?-1:1)*(1.47-.971*step(8));o.reach=step(8);o.z=first?.324:-.221}
      break
    case 'witch_candy':
      if(page===1){
        if(name==='witch')o.absent=t<at(4)-.18
        else if(!first)o.x-=.16
      }
      if(page===2||page===3){
        o.x=[-2.92,-1.124,1.473][i]
        o.look=last?-1:1;o.yaw=last?-.7:.77
        if(page===2&&name==='kid'){o.lean=.422*during(3);o.reach=.92*during(3)}
      }
      if(page===7){
        const fly=step(1,.64,-.08)-step(3,.54)
        if(first){
          o.x=-2.246+1.083*fit(1,3)
          o.y+=.057+fly*(1.341+.143*sin(5*t));o.roll=.094*sin(t*3.315);o.fly=fly
        }else{o.x=3.466;o.z=-.149;o.look=-1;o.yaw=-.63;o.nod=-.17}
      }
      if(page===9){
        if(t<at(4)-.18){
          o.absent=name!=='kid'&&name!=='witch'
          o.x=name==='kid'?-1.22:1.26;o.look=name==='kid'?1:-1;o.yaw=.659*o.look
        }else{
          const order=[3,4,2,0,1,5][i]
          const x=2.992-order*1.211
          move(x-1.66,x+1.289,fit(4,4));o.z=.151*(i%2)
          o.reach=.681;o.roll=.049*sin(6*t+i);o.yaw=.76
        }
      }
      break
    case 'wolf_goats':
      if(name==='wolf'&&page===5)enter(4,5.431,1.226)
      if(page===7&&name!=='wolf'){move(first?-2.878:-1.386,first?-.873:.462,step(4,2.643));o.z=.539}
      if(page===8&&name==='wolf')o.puff=.645*(1-step(3))
      if(page===9&&name==='wolf'){
        const soak=step(7)*(1-step(8))
        move(-1.621,.041,fit(2,5));o.z=-.613
        o.y=.084-.716*soak;o.roll=.477*soak;o.sad=step(7)
        if(t>at(9))move(.041,2.041,fit(9,9))
      }
      break
  }
}
