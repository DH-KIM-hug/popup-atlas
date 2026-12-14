// Separate dies for the three cloud animals and the paper crank.
import {block,red,wood,group,disk,patch,soft,trim,ivory,gold,inks,sky,pi,sin,cos,sides} from './paper.js?v=tales12b'
function cloud(scene,i){
  const g=group(scene)
  const dot=(x,y,w,h,z=.012)=>disk(g,x,y,z,w,h,'#fff7e5')
  if(i===0){
    dot(-.12,.06,.314,.231);dot(-.397,.132,.105,.113)
    dot(.161,.26,.192,.184,.04)
    for(const s of sides){
      dot(.126+s*.068,.476,.061,.196,.053).rotation.z=-s*.21+.32
      dot(s*.18,-.137,.132,.074)
    }
  }else if(i===1){
    dot(-.086,.058,.421,.302)
    patch(g,.176,.047,0,soft([[-.03,-.232],[.194,-.117],[.339,.081],[.313,.297],[.174,.348],[.105,.283],[.167,.1],[-.098,.007]]),ivory)
    dot(.407,.26,.161,.083).rotation.z=.7
    dot(-.261,-.091,.115,.057,.041).rotation.z=.381
  }else{
    dot(0,.013,.314,.197)
    dot(.252,.226,.193,.183);dot(.426,.201,.115,.085);dot(.195,.194,.076,.122,.051)
    for(const s of sides)dot(s*.187,-.153,.079,.152)
    dot(-.31,.161,.075,.17).rotation.z=.56
  }
  return g
}
export function workshop({scene,need,page,t,at,step}){
  if(page===5||page===6){
    const action=page===5?'press':'release'
    const key=need(action,()=>{
      const g=group(scene)
      block(g,0,0,0,.471,.517,.383,'#617583')
      for(const s of sides)trim(g,s*.152,.251,.202,.043,.267,gold)
      const pin=block(g,0,.49,0,.164,.132,.147,wood);pin.name='pin'
      const switchTop=disk(g,0,.57,.018,.228,.19,red)
      switchTop.rotation.x=-pi/2;switchTop.name='switch'
      return g
    })
    const top=key.getObjectByName('switch')
    const push=page===5?[2,3,4].reduce((a,j)=>a+step(j,.31,-.19)-step(j,.48,.34),0):step(5,.32)-step(5,.523,.51)
    key.position.set(page===5?-2.115:-2.826,.078,.201)
    top.position.set(0,.627-.108*push,0)
    key.getObjectByName('pin').scale.y=1-.817*push
  }
  if(page===4)for(let i=0;i<4;i++){
    const v=step(2,4.38,i*.61)
    const drop=need('water'+i,()=>patch(scene,0,0,0,soft([[0,.215],[.142,-.012],[.097,-.126],[-.076,-.131],[-.131,-.02]]),sky,o=>o(ivory,-.044,.009,.029)))
    drop.visible=v>0&&t<at(7)
    drop.position.set(-2.42+v*3.4,.832+1.268*(1-Math.min(v*4,1))+.036*sin(8*t+i),-1.61)
  }
  if(page===5||page===6||page===2){
    for(let i=0;i<3;i++){
      if(page===6&&i!==2)continue
      const part=need('stamp'+i,()=>cloud(scene,i))
      const release=step(2+i,.811,.36),float=step(5,1.392,.194*i)
      const travel=step(7,.812),sneeze=step(8,.639)
      const center=(i-1)*1.29
      part.visible=release>0
      part.rotation.set(0,(1-release)*pi*.5,.064*sin(t*3.148+i))
      if(page===5){
        part.position.set(center+(i===2?-.196*travel:0),2.027-release*.539+float*(.74+.156*cos(t*2+i)),-1.53+.36*float)
        if(i===2){
          part.position.y+=(.853-part.position.y)*travel+1.44*sneeze
          part.position.z+=travel*1.195
          part.rotation.z-=.426*sneeze
        }else if(i===0)part.position.y+=.262*float*Math.max(0,sin(t*4.86))
      }else if(page===2){
        const v=step(8,.47,i*.835)
        part.visible=v>0
        part.position.set(1.376+(i-1)*1.631*v,2.849+.228*sin(t*2+i),-2.33)
      }else{
        const v=step(6,1.64)
        part.position.set(2.448,.87+v*3.66,-1.59)
        part.visible=t<at(7)
      }
      part.scale.setScalar(page===5?.88:1.05)
    }
  }
}
