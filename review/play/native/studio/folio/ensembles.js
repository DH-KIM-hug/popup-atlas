import {dressStage} from "./bindings.js?v=tales12b"
import {workshop} from './workshop.js?v=tales12b'
// Additional performers and connected mechanisms. A copy of a folded figure
// shares its printed geometry. Its position and its timing belong to this set.
import {group,patch,trim,board,disk,soft,petal,rect,block,pi,sin,cos,ivory,wood,ink,red,gold,sky,fern,inks,sides} from './paper.js?v=tales12b'
import {prop} from './props.js?v=tales12b'
export function ensemble(H,id){
  const stock=new Map()
  return function stage({idx,actors,step,fit,during,t,at,sc,props,bodies,poster,plate,light,turn,collapse}){
    const page=idx+1
    for(const part of stock.values())part.visible=false
    const need=(key,build)=>{
      if(!stock.has(key))stock.set(key,build())
      const part=stock.get(key)
      part.visible=true
      return part
    }
    dressStage({id,idx,plate,light,H,stock,need,bodies,t,step,fit,poster,turn,collapse,props})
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
    if(id==='beauty_beast'&&page===3&&plate==='bb_bg_dining_v2')add('meal',0,.078,.633,1)
    if(id==='ant_grasshopper'&&page===4){
      const shower=need('shower',()=>{
        const g=group(H.scene,-1.538,3.03,-1.413)
        for(let j=0;j<7;j++)disk(g,(j-3)*.823,.221*cos(j*2.61),-.049*j,.906,.537,j%2?'#7082a1':'#8295b2')
        for(let j=0;j<38;j++)trim(g,0,0,.1,.017,.164,'#cee9f2',-.229)
        return g
      })
      shower.position.x=-2.131+2.016*fit(1,3)
      shower.children.slice(7).forEach((m,i)=>{
        const d=(t*1.221+i*.377)%1
        m.position.x=i*2.871%6-3+.51*d;m.position.y=-.312-2.57*d;m.visible=t>=at(2)
      })
    }
    if(id==='magpie'){
      if(page===4)props.nest.g.visible=false
      if(page===8){
        const bell=props.bell.g
        bell.position.set(-.163,1.297,-1.173)
        bell.rotation.z=.061*sin(3*t)+.251*(during(6)+during(7)+during(8))*sin(7*t)
      }
      if(page===9)props.bell.g.visible=false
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
        props.rope.g.visible=false
        // One tree and one well. On the close view only the reflection
        // and the tiger remain. The children sit on the overhanging bough.
        if(plate==='sm_lb_tree_moon'){
          const branch=need('bough',()=>{
            const g=group(H.scene)
            patch(g,0,0,0,soft([[-2.57,-.64],[-1.94,-.19],[-1.322,-.093],[1.058,.013],[1.4,.29],[1.221,-.124],[-.659,-.292],[-1.536,-.395],[-2.544,-.888]]),'#322a49')
            for(let i=0;i<5;i++)disk(g,1.244+.21*sin(2*i),.105+.208*cos(i),.061,.153,.116,i%2?'#69598f':'#383568')
            return g
          })
          branch.position.set(.862,1.861,-.29)
        }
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
      workshop({scene:H.scene,need,page,t,at,step})
      if(page===4){
        const steam=add('cloud',.145,1.296+step(7,1.693)*1.38,-1.62,.736)
        steam.visible=t>=at(6)
      }
      if(page===10){
        const V=step(10)
        add('rose',.664,.081,.522,.026+V*.564)
      }
    }
    if(id==='witch_candy'){
      if(page===7){
        const wings=need('batWings',()=>{
          const pair=group(H.scene)
          for(const s of sides){
            const wing=group(pair)
            const path=[[0,0],[.16,.51],[.426,.716],[.98,.756],[.819,.535],[.751,.21],[.594,.272],[.443,.19],[.333,.041],[.171,.116]]
            patch(wing,0,0,0,path.map(([x,y])=>[x*s,y]),'#403164',(o,a,r,l)=>{
              for(const [x,y] of [[.751,.21],[.333,.041],[.955,.732]])l('#876194',.022,[0,.101],[s*.32,.482],[x*s,y])
            })
          }
          return pair
        })
        const v=step(1,.482,-.169)-step(3,.462)
        wings.visible=v>.01
        wings.scale.setScalar(v)
        wings.position.set(bodies[0].x,bodies[0].y+.562,bodies[0].z-.14)
        wings.children.forEach((wing,i)=>{
          wing.rotation.y=sides[i]*.749*sin(11*t)
          wing.rotation.z=sides[i]*.221*cos(11*t)
        })
      }
      if(page===9&&plate==='wc_bg_street'){
        bodies.forEach((body,i)=>{
          const veil=need('veil'+i,()=>{
            const g=group(H.scene)
            patch(g,0,0,0,[[-.361,.009],[-.205,.442],[0,.384],[.21,.416],[.333,.021],[.206,.12],[.102,.034],[-.01,.094],[-.133,.029],[-.201,.104]],'#fff1d9',(o,a,r,l)=>{
              for(const s of sides)l('#dfc3cb',.023,[s*.242,.074],[s*.17,.322])
            })
            return g
          })
          const size=[.86,.64,.77,.84,.64,1.131][i]
          veil.position.set(body.x,body.y+.346*size,body.z+.318)
          veil.scale.setScalar(size);veil.rotation.z=.107*sin(6*t+i)
        })
      }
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
