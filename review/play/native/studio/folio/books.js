// Stage direction lives in plays/<id>.js. Letters a, b, ... refer to
// performers in the order listed here, including silent parts.
// Each entry gives the name, cut, ink and optional height and hair ink.
export const books={}
function book(id,chapters,company){
  const cast={}
  company.split(' ').forEach((item,i)=>{
    const [name,kind,color,size,hair]=item.split('.')
    if(size&&!(Number(size)>=32&&Number(size)<150))throw Error(id+' height '+item)
    cast[String.fromCharCode(97+i)]={id,name,kind,color,size:Number(size||100)/100,hair}
  })
  books[id]={id,cast,chapters}
}

book('ant_grasshopper',10,'ant.ant.wood ants.ant.wood.82 baby.ant.brick.58 hop.hopper.fern helper.ant.wood.87 pal.ant.wood.80')
book('beauty_beast',11,'beast.beast.cocoa.119 belle.apron.fern.93.wood father.elder.moss prince.prince.navy sisa.dress.plum.91 sisb.dress.lime.92 horse.horse.wood.102')
book('bremen',11,'boss.bandit.rust cat.cat.honey.65 dog.dog.ivory.80 donkey.donkey.slate.112 miller.cap.oat robber.bandit.pine rooster.rooster.ivory.54 brown.bandit.wood.92')
book('byeoljubu',12,'boar.boar.cocoa crab.crab.coral.60 doctor.carp.honey.94 gull.gull.ivory.64 jara.turtle.olive.91 king.dragon.teal.115 octo.octopus.coral.74 rabbit.rabbit.oat.84 sage.elder.ivory squirrel.squirrel.rust.66 painter.shrimp.coral.78')
book('cinderella',11,'cind.apron.slate.94.wood fairy.fairy.lilac prince.prince.navy sisa.dress.rose.99.rust sisb.dress.gold.98.ink step.lady.wine gown.royal.sky.94.wood mouse.mouse.slate.49 white1.horse.ivory.59 white2.horse.ivory.59 white3.horse.ivory.59 white4.horse.ivory.59 white5.horse.ivory.59 white6.horse.ivory.59 driver.mouse.slate.67 footman.lizard.fern.72')
book('elves_shoemaker',12,'custa.cap.blue custb.apron.rose custc.cap.pine elfa.elf.red.58 elfb.elf.fern.58 shoe.cobbler.wood wife.apron.teal.95.rust')
book('fox_crane',8,'crane.crane.ivory.117 fox.fox.rust.93 duck.duck.ivory.87')
book('frog',8,'baby.frog.lime.67 babyb.frog.fern.64 babyc.frog.lime.63 mom.frog.olive.99 ox.ox.cocoa.144 uncle.frog.pine.89 duck.duck.ivory.71')
book('frog_prince',10,'frog.frog.fern.56 king.king.red.117 prin.royal.yellow.95.gold prince.prince.navy.99')
book('gingerbread',11,'cow.ox.oat.104 fox.fox.rust.95 grandpa.elder.fern granny.apron.plum.96.ash man.cookie.honey.72 mowa.apron.red.93.gold mowb.cap.teal pig.pig.rose.98 thresha.boy.blue.97 threshb.dress.blue.95.wood')
book('goldilocks',11,'baby.bear.honey.63 dad.bear.cocoa.118 goldi.apron.red.81.gold mom.bear.wood')
book('hansel',11,'bird.bird.blue.48 duck.duck.ivory.75 father.cap.rust gret.apron.red.75.wood hans.boy.teal.80 step.lady.wine witch.witch.plum owl.owl.wood.63')
book('heungbu',10,'dok.goblin.rust.109 heung.scholar.oat nol.noble.wine nwife.hanbok.rose.94 bird.swallow.navy.51 hwife.hanbok.blue.92 nestling.chick.blue.42 sister.chick.blue.39 brother.chick.blue.45 son.boy.teal.57 daughter.hanbok.coral.55 grain.kid.cream.42 gem.kid.gold.45 blossom.kid.rose.43 trickster.goblin.rust.71 imp.goblin.rust.83 mate.swallow.navy.51 recovered.swallow.navy.49 young.swallow.navy.42 small.swallow.navy.41')
book('kkultteok',12,'agi.boy.ivory.68.ink dark.cloud.slate.71 nuna.dress.fern.85.ink oppa.boy.sky.82.ink dog.dog.ivory.61.blue first.cloud.slate.64 second.cloud.slate.54 third.cloud.slate.62 fourth.cloud.slate.58')
book('kongjwi',10,'fairy.fairy.sky kong.hanbok.yellow.94.ink ox.ox.cocoa.118 pat.hanbok.rose sparrow.bird.wood.50 step.hanbok.plum toad.frog.olive.64 won.noble.blue.109 bird1.bird.wood.43 bird2.bird.wood.49 bird3.bird.wood.44 bird4.bird.wood.46 bird5.bird.wood.48 drum.scholar.rose.82 janggu.scholar.blue.87 gong.scholar.gold.83 plum.hanbok.lilac.98 wheat.hanbok.fern.96 mint.hanbok.jade.89 bride.hanbok.red.94.ink')
book('lion_mouse',7,'lion.lion.honey.136 mouse.mouse.slate.46')
book('little_mermaid',11,'granny.mer.plum.104.ash lady.dress.ivory mer.mer.teal.94.gold prince.prince.navy sisa.mer.rose.98.cocoa sisb.mer.blue.98.ink sisc.mer.lilac.98.wood sisd.mer.jade.98.honey sise.mer.coral.98.rust witch.mer.pine girl.dress.ivory.94.gold king.mer.navy.108.ash visitor.dress.ivory')
book('magic_jar',10,'farmer.boy.oat father.elder.ash rich.noble.wine.104 wife.hanbok.blue father.elder.ash father.elder.ash father.elder.ash father.elder.ash father.elder.ash father.elder.ash father.elder.ash aunt.hanbok.coral teen.kid.jade.77 uncle.boy.honey boy.kid.blue.72 lady.hanbok.lilac dog.dog.ivory.54 bird.bird.cocoa.43')
book('magpie',11,'chick.magpie.ink.41 dad.magpie.navy.67 mom.magpie.ink.65 sch.noble.sky snake.snake.olive.98 wife.hanbok.pine nestling.magpie.ink.38 pal.magpie.ink.56 pal2.magpie.navy.53 pal3.magpie.navy.51 pal4.magpie.navy.57')
book('night_before',12,'santa.santa.red.93 child.boy.fern.77 father.cap.navy deer.deer.wood.78 dancer.deer.wood.78 prancer.deer.wood.78 vixen.deer.wood.78 comet.deer.wood.78 cupid.deer.wood.78 donner.deer.wood.78 blitzen.deer.wood.78 mom.apron.rose.93 child2.girl.honey.74 mouse.mouse.ash.43')
book('nutcracker',11,'clara.dress.rose.88.wood doll.soldier.red.42 fairy.fairy.rose.96 fritz.boy.rust.91 godfather.cap.plum.109 king.mouse.slate.54 prince.prince.red.94 grey.mouse.slate.42 brown.mouse.cocoa.42 flat.soldier.red.34 round.soldier.navy.34')
book('patjuk',10,'bam.chestnut.wood.57 ddong.mound.cocoa.62 halmi.hanbok.blue.96.ash jara.turtle.olive.46 jeolgu.mortar.slate.67 jige.frame.wood.99 myeongseok.mat.gold.79 songgot.pin.slate.64 tiger.tiger.honey.111')
book('princess_pea',9,'king.king.wine.109 pea.dress.ivory.90.wood prince.prince.blue queen.lady.wine.99.ash')
book('rabbit',11,'rabbit.rabbit.ivory.91 turtle.turtle.olive.95 owl.owl.wood.84 cat.cat.rust.77 duck.duck.ivory.76 cow.cow.ivory.82 pig.pig.rose.77 rooster.rooster.ivory.78 sheep.sheep.ivory.78 dog.dog.ivory.80 judge.raccoon.ash.95 robin.bird.sky.74 wren.bird.gold.74 printA.rabbit.ivory.91 printB.turtle.olive.95')
book('rapunzel',10,'father.cap.cocoa gothel.lady.pine.103.ash mother.apron.rose prince.prince.red rap.braid.lime.93.gold horse.horse.wood.105 bird.bird.rust.43 bunny.rabbit.ivory.36')
book('red_hen',10,'cat.cat.slate.76 chick.chick.yellow.45 dog.dog.ivory.87 hen.hen.red.99 pig.pig.rose.94 sky.chick.yellow.45 mint.chick.yellow.45')
book('sleeping_beauty',11,'fblue.fairy.blue.65.oat fgreen.fairy.fern.65.ink forange.fairy.rust.65.wood fpurple.fairy.plum.65.rust fred.fairy.red.65.wood fyellow.fairy.yellow.65.ink grandpa.elder.cocoa granny.apron.ochre.93.ash king.king.wine old.lady.ash.95.ash prince.prince.navy princess.royal.rose.91.gold queen.lady.blue young.fairy.sky.74.oat cook.boy.rust.99 kid.boy.fern.74 maid.apron.blue.91 guarda.soldier.red.96 guardb.soldier.red.94 dog.puppy.ivory.74 bird.bird.honey.52')
book('snow_white',11,'dwarfa.dwarf.yellow.64 dwarfb.dwarf.fern.63 dwarfc.dwarf.red.62 dwarfd.dwarf.rust.63 dwarfe.dwarf.sky.64 dwarff.dwarf.navy.64 dwarfg.dwarf.cocoa.63 granny.witch.slate hunter.cap.pine mirror.royal.ivory.90.ink prince.prince.blue queen.lady.plum snow.royal.ivory.90.ink owl.owl.cocoa.84 blue.bluebird.blue.56 robin.redbreast.rust.54 rabbit.rabbit.ochre.55 fawn.fawn.ochre.79 reflection.lady.plum')
book('sun_wind',8,'man.coat.brick sun.sun.yellow wind.wind.sky swift.bluebird.sky kite.redbreast.red')
book('sunmoon',11,'boy.kid.blue.78.ink girl.hanbok.rose.74.ink mom.hanbok.rose.98.ink rich.hanbok.plum tiger.tiger.honey.124')
book('three_pigs',11,'mom.pig.rose.112 piga.pig.rose.84.gold pigb.pig.blush.87.blue pigc.pig.rose.89.red wolf.wolf.slate.117')
book('turnip',10,'cat.cat.honey.57 dog.dog.ivory.66 grandma.apron.rust.94.ash grandpa.elder.pine girl.girl.red.74.wood mouse.mouse.slate.39')
book('ugly_duckling',11,'cat.cat.honey.84 pip.chick.yellow.65 farmer.elder.pine.115 geese.goose.ivory.97 hen.hen.rust.89 hero.baby.slate.84 mom.duck.ivory.107 rooster.rooster.ivory.107 swan.swan.ivory.94 pearl.swan.ivory.104 peep.chick.yellow.62 pipi.chick.yellow.61 peony.chick.yellow.64 goose2.goose.ivory.93 goose3.goose.ivory.91 cob.swan.ivory.96 cygnus.swan.ivory.93 mute.swan.ivory wing.swan.ivory ducks.duck.ivory.98 white2.duck.ivory.94 grandma.apron.rust.101 ash.young.slate.97')
book('unicorn',12,'deer.deer.wood.94 horse.horse.oat kid.royal.rose.84.wood sheep.sheep.ivory.79 uni.unicorn.ivory.105 mother.sheep.ivory.91')
book('witch_candy',10,'bear.bear.wood.80 cat.cat.ink.65 fox.fox.rust.76 kid.witch.plum.77.wood rabbit.rabbit.ivory.69 witch.witch.plum.107.teal')
book('wolf_goats',10,'kid.goat.ivory.55 mom.goat.ivory.99 wolf.wolf.slate.128 two.goat.ivory.60 three.goat.ivory.57 four.goat.ivory.59 five.goat.ivory.53 six.goat.ivory.58 seven.goat.ivory.50')
book('red_car',11,'child.child.yellow.100.ink red.car.red police.car.blue fire.car.red amb.car.ivory tow.car.rust stripe.thief.navy.64 cocoa.thief.wood.64 bear.doll.cocoa.47 rabbit.doll.ivory.41')
book('red_hood',11,'hood.girl.red.89.wood mama.apron.rust.116.cocoa granny.apron.lilac.102.ivory hunter.cap.olive.126.wood wolf.wolf.slate.97 blue.bluebird.sky.39 song.bluebird.sky.37 nut.squirrel.rust.39')
