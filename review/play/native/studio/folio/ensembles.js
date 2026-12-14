// Additional performers and connected mechanisms. A copy of a folded figure
// shares its printed geometry. Its position and its timing belong to this set.
import {group,patch,trim,board,disk,soft,petal,rect,block,pi,sin,cos,ivory,wood,ink,red,gold,sky,fern,inks,sides} from './paper.js?v=fold2'
import {prop} from './props.js?v=fold2'
export function ensemble(H,id){
  const stock=new Map()
  return function stage({idx,actors,step,fit,during,t,at,sc,props,bodies,poster}){
    const page=idx+1
    for(const part of stock.values())part.visible=false
    const need=(key,build)=>{
      if(!stock.has(key))stock.set(key,build())
      const part=stock.get(key)
      part.visible=true
      return part
    }
    function add(k,x,y,z,scale=1){
      const obj=need(k,()=>prop(H,k).g)
      obj.position.set(x,y,z);obj.scale.setScalar(scale)
      return obj
    }
    function twin(ch,name,x,y,z,scale,yaw){
      const obj=need(name,()=>{
        const source=actors[ch].root
        const m=source.clone(true)
        m.name=name;H.scene.add(m)
        return m
      })
      obj.position.set(x,y,z);obj.scale.setScalar(scale);obj.rotation.set(0,yaw,0)
      return obj
    }
    if(id==='magic_jar'){
      if([3,4,7].includes(page))add('jar',.086,.083,-1.208,.925)
      if(page===8||page===9){
        const fade=page===9?step(6,.617):0
        for(let i=0;i<7;i++){
          const v=page===9?1:step(6,.846,i*.339)
          const x=(i-3)*1.148*v
          const f=twin('b','father'+i,x,.085+.793*sin(v*pi),-1.553,.753,-.064*x)
          f.visible=v>.012&&fade<.99;f.rotation.z=.066*sin(3*t+i)
          f.rotation.x=-1.566*fade
        }
        if(fade>.3)add('stones',.22,.081,.679,.691)
      }
    }
    if(id==='night_before'&&[5,6,7,12].includes(page)){
      const sleigh=props.sleigh.g,x=-3.416+3*fit(1,sc.lines.length),y=.83+.151*cos(t*2.7)
      sleigh.position.set(x,y,.271);sleigh.scale.setScalar(.688)
      actors.a.root.position.set(x-.176,y-.191,-.077);actors.a.root.scale.setScalar(.798)
      actors.d.root.visible=false
      for(let j=0;j<8;j++){
        const u=j>>1,v=j%2
        const m=twin('d','reindeer'+j,x+1.621+u*.887+.279*v,y+.224*u+.382*v+.089*cos(t*3+j),.327-v*.931,.463,1.182)
        m.rotation.z=.146+.086*sin(t*4.4+j)
      }
      const reins=need('reins',()=>trim(H.scene,0,0,0,4.328,.023,wood,.243))
      reins.position.set(x+2.558,y+.639,.128)
    }else if(id==='night_before'&&actors.a)actors.a.root.scale.setScalar(1.08)
    if(id==='sunmoon'){
      if(page===8){
        const tree=need('tree',()=>{
          const tree=group(H.scene,1.222,.059,-.477)
          patch(tree,0,0,0,soft([[-.434,0],[-.224,1.23],[-1.36,2.333],[-.772,2.156],[-.059,1.763],[.028,3.584],[.269,3.402],[.234,1.804],[1.295,2.279],[.353,1.372],[.432,0]]),wood)
          for(let j=0;j<3;j++)patch(tree,(j-1)*1.196,3.513+.647*(j%2),-.3,petal(7,0,0,1.491,1.261,.084),j%2?fern:inks.pine)
          block(tree,0,1.641,.239,2.073,.121,.649,wood)
          return tree
        })
        tree.rotation.y=-.185
        props.rope.g.visible=false
        add('well',-.921,.066,.784,.694)
      }
      if(page===10){
        const rope=add('rope',-.341,.372+3.48*(1-step(3)),.162)
        rope.rotation.z=.052*sin(3*t)
        rope.visible=t<at(5)+1.326
      }
      if(page===11){
        const v=step(2)
        const x=bodies[0].x
        const sun=add('sun',x,1.483,-1.362,1.936)
        sun.visible=v>.15;sun.rotation.y=pi*.5*(1-v)
        const moon=props.moon.g
        moon.position.set(-x,1.481,-1.308);moon.scale.setScalar(1.846);moon.visible=sun.visible
      }
    }
    if(id==='turnip'){
      if(page<=2) {
        const hole=need('hole',()=>disk(H.scene,0,.081,.156,.287,.184,wood))
        hole.rotation.x=-pi/2;hole.position.x=page===1?-.12:.896
        hole.visible=page===1&&t<at(5)
      }
      if(page>=3&&page<=9){
        const stem=need('stem',()=>patch(H.scene,0,0,0,soft([[-.076,0],[.53,.229],[.438,.381],[-.118,.091]]),fern))
        stem.position.set(props.turnip.g.position.x+.197,.723,.114)
        stem.rotation.z=.348-.236*during(4)
        stem.visible=page!==9||t<at(4)+.32
      }
    }
    if(id==='heungbu'&&[6,8].includes(page)){
      const v=step(4)
      const food=add(page===6?'coins':'stones',.179,.072,.807,.988)
      food.visible=v>.05;food.position.y+=.697*sin(pi*v)
      props.gourd.g.rotation.z=-.9*v
    }
    if(id==='kkultteok'){
      if(page===4||page===5){
        need('belt',()=>{
          const p=group(H.scene,0,.121,-1.062)
          block(p,0,.512,0,4.945,.264,.887,inks.teal)
          for(let i=-5;i<=5;i++)disk(p,i*.424,.647,.436,.122,.122,wood,o=>o(gold,0,0,.045))
          for(const s of sides)block(p,s*1.718,0,0,.271,.533,.49,inks.ochre)
          return p
        })
        if(page===4)props.belt.g.visible=false
        add('cloud',-2+4*fit(2,sc.lines.length),1.048+1.776*step(6,1.526),-.876,.556)
        if(page===5)props.cloud.g.visible=false
      }
      if(page===6){
        const puff=add('cloud',.447,.948+3.092*step(6,1.646),-1,.346)
        puff.visible=t<at(7)+.51
      }
      if(page===10){
        const V=step(10)
        add('rose',.664,.081,.522,.026+V*.564)
      }
    }
    if(id==='witch_candy'){
      if([4,6,8].includes(page))add('pot',0,.085,.367,.763)
      if(page===10){
        const v=step(4,.414)*(1-step(5,.406))
        for(let i=0;i<bodies.length;i++){
          const cape=need('cape'+i,()=>prop(H,'ghost').g)
          const o=bodies[i]
          cape.visible=v>.093
          cape.position.set(o.x,o.y,o.z+.613);cape.scale.setScalar(.833*v)
        }
        props.ghost.g.visible=false
      }
    }
    if(id==='cinderella'&&page===5){
      for(let i=0;i<5;i++){
        const x=-1.662+.643*i
        twin('h','mouse'+i,x,.072+.128*Math.max(0,sin(6*t+i)),.779,.381,-x*.661)
      }
    }
    if(id==='princess_pea'&&[5,6,7].includes(page)){
      const hidden=add('pea',page===7?0:-.349,.213,-.228,.577)
      hidden.visible=page===5&&t<at(2)
    }
    if(id==='frog_prince'&&[2,3,4,5].includes(page)){
      const rings=need('ripples',()=>{
        const g=group(H.scene,1.376,.104,-1.444)
        for(let i=0;i<3;i++){
          const q=group(g,0,.002*i,0)
          for(let j=0;j<16;j++){
            const a=j*pi/8
            trim(q,.436*sin(a),0,.436*cos(a),.163,.022,ivory).rotation.y=a
          }
        }
        return g
      })
      rings.visible=page===3||page===5
      rings.children.forEach((q,i)=>q.scale.setScalar(.181+((t*.593+i*.328)%1)*1.883))
    }
    if(id==='little_mermaid'&&page===11){
      add('ship',-3.682+6.737*fit(1,6),.117,-1.49,.642)
    }
  }
}
