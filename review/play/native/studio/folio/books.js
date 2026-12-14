// A page is place / players in stage order / cutout or mechanism / blocking.
// Lower-case letters name individual performers, including non-speaking parts.
// Costume = cut, main ink, height multiplier, optional second ink.
export const books={}
function book(id,inks,company,pages){
  const cast={}
  company.split(' ').forEach((item,i)=>{
    const [name,kind,color,size,hair]=item.split('.')
    if(size&&!(Number(size)>=32&&Number(size)<150))throw Error(id+' height '+item)
    cast[String.fromCharCode(97+i)]={id,name,kind,color,size:Number(size||100)/100,hair}
  })
  books[id]={id,inks:inks.split(' '),cast,pages:pages.trim().split(/\s+/).map(s=>{
    const [place,players,prop,act]=s.split('/')
    return {place,players,prop,act}
  })}
}
book('ant_grasshopper','fern gold brick','ant.ant.wood ants.ant.wood.82 baby.ant.brick.58 hop.hopper.fern helper.ant.wood.87 pal.ant.wood.80',`
grass/ad/wheat/play grass/abd/grain/carry grass/bd/fiddle/play rain/ad/leaf/shelter amber/ab/grain/carry snow/ad/leaf/shiver den/acd/door/knock den/abcd/grain/feast den/abcd/fiddle/play blossom/ad/fiddle/dance`)
book('beauty_beast','pine rose honey','beast.beast.cocoa.119 belle.apron.fern.93.wood father.elder.moss prince.prince.navy sisa.dress.plum.91 sisb.dress.lime.92 horse.horse.wood.102',`
cottage/cbef/box house/bcef/rose/give blizzard/c/lantern/walk roses/ca/rose/pick hearth/bc/rose/give castle/ba/door/enter hall/ba/meal/feast royal/ba/mirror/show house/bcef/ring/show roses/ba/spring/sleep castle/bad/rose/change`)
book('bremen','moss brick gold','boss.bandit.rust cat.cat.honey.65 dog.dog.ivory.80 donkey.donkey.slate.112 miller.cap.oat robber.bandit.pine rooster.rooster.ivory.54 brown.bandit.wood.92',`
mill/de/sack/leave lane/dc/bush/join wall/dcb/fence/join farm/dcbg/fence/join grass/dcbg/notes/play dusk/dcbg/lantern/walk nightHouse/dcbg/window/tower nightRoom/afg/meal/peek nightHouse/dcbgf/window/tower nightRoom/cbgf/stool/scare farm/dcbg/notes/dance`)
book('byeoljubu','jade coral navy','boar.boar.cocoa crab.crab.coral.60 doctor.carp.honey.94 gull.gull.ivory.64 jara.turtle.olive.91 king.dragon.teal.115 octo.octopus.coral.74 rabbit.rabbit.oat.84 sage.elder.ivory squirrel.squirrel.rust.66 painter.shrimp.coral.78',`
reef/cf/fan/sick palace/egf/scroll/show beach/de/shell/walk pine/aehj/acorn/join glade/eh/pouch/show ocean/eh/waves/ride reef/beh/gate/ride palace/ehf/throne/bow palace/ehf/pouch/show beach/eh/shell/leave pine/ei/herb/give palace/ef/herb/dance`)
book('cinderella','blue lilac gold','cind.apron.slate.94.wood fairy.fairy.lilac prince.prince.navy sisa.dress.rose.99.rust sisb.dress.gold.98.ink step.lady.wine gown.royal.sky.94.wood mouse.mouse.slate.49 white1.horse.ivory.59 white2.horse.ivory.59 white3.horse.ivory.59 white4.horse.ivory.59 white5.horse.ivory.59 white6.horse.ivory.59 driver.mouse.slate.67 footman.lizard.fern.72',`
hearth/afde/broom/sweep salon/adef/letter/show nightRoom/ab/broom/sad moon/ab/pumpkin/grow moon/ahb/coach/show moon/abg/stars/change ball/gce/clock/dance ball/gc/clock/dance steps/gc/shoe/drop salon/acde/shoe/fit hall/gdec/rose/bow`)
book('elves_shoemaker','teal red honey','custa.cap.blue custb.apron.rose custc.cap.pine elfa.elf.red.58 elfb.elf.fern.58 shoe.cobbler.wood wife.apron.teal.95.rust',`
shop/fg/leather/work shop/fg/shoes/show shop/fa/shoes/give shop/fbc/coins/show workshop/fg/lantern/peek workshop/fdeg/shoes/work shop/fg/thread/work shop/fg/gift/work workshop/fg/gift/peek workshop/de/gift/show workshop/fdeg/shoes/dance shop/fg/shoes/feast`)
book('fox_crane','rust teal moss','crane.crane.ivory.117 fox.fox.rust.93 duck.duck.ivory.87',`
glade/ba/letter/give kitchen/ba/plate/feast kitchen/ba/plate/lap pond/ab/lily/enter salon/ab/bottle/lap pond/ba/bottle/bow garden/ba/meal/feast lantern/ab/meal/dance`)
book('frog','jade yellow sky','baby.frog.lime.67 babyb.frog.fern.64 babyc.frog.lime.63 mom.frog.olive.99 ox.ox.cocoa.144 uncle.frog.pine.89 duck.duck.ivory.71',`
pond/dabc/lily/hop grass/abc/leaf/hop grass/abce/fence/join pond/ad/lily/hop pond/abdc/lily/puff pond/abdcg/bubbles/burst grass/abdce/flag/hop moon/dabcf/lily/sleepAll`)
book('frog_prince','leaf gold coral','frog.frog.fern.56 king.king.red.117 prin.royal.yellow.95.gold prince.prince.navy.99',`
castle/c/ball/bounce spring/c/ball/bounce spring/c/ball/sink spring/ca/spring/plead spring/ca/ball/recover gate/ca/door/knock hall/cab/throne/bow hall/ca/meal/feast bedroom/cad/pillow/change roses/cd/ball/bounce`)
book('gingerbread','teal cranberry honey','cow.ox.oat.104 fox.fox.rust.95 grandpa.elder.fern granny.apron.plum.96.ash man.cookie.honey.72 mowa.apron.red.93.gold mowb.cap.teal pig.pig.rose.98 thresha.boy.blue.97 threshb.dress.blue.95.wood',`
kitchen/dc/dough/work kitchen/dc/cookie/work bakery/dce/oven/escape snow/dce/footprints/chase barn/ije/wheat/chase grass/fge/hay/chase pasture/ae/fence/chase lane/he/fence/chase stream/eb/bush/join stream/eb/crumbs/catch hearth/cd/cookie/show`)
book('goldilocks','red honey moss','baby.bear.honey.63 dad.bear.cocoa.118 goldi.apron.red.81.gold mom.bear.wood',`
kitchen/bda/bowls/feast kitchen/bda/bowls/leave pine/c/bush/walk house/c/door/knock kitchen/c/bowls/taste salon/c/chairs/break bedroom/c/beds/sleepAll kitchen/bda/bowls/enter bedroom/bdac/beds/sleep salon/cbda/chairs/bow kitchen/bdca/bowls/feast`)
book('hansel','pine coral cream','bird.bird.blue.48 duck.duck.ivory.75 father.cap.rust gret.apron.red.75.wood hans.boy.teal.80 step.lady.wine witch.witch.plum owl.owl.wood.63',`
nightRoom/edcf/lantern/peek nightHouse/ed/stones/pick pine/edc/stones/walk lane/ecd/crumbs/drop glade/ed/bush/sad pine/ade/crumbs/lap candy/ed/candies/enter bakery/edg/cage/trap bakery/edg/oven/scare stream/edb/waves/ride house/edc/box/give`)
book('heungbu','jade rose gold','dok.goblin.rust.109 heung.scholar.oat nol.noble.wine nwife.hanbok.rose.94 bird.swallow.navy.51 hwife.hanbok.blue.92 nestling.chick.blue.42 sister.chick.blue.39 brother.chick.blue.45 son.boy.teal.57 daughter.hanbok.coral.55 grain.kid.cream.42 gem.kid.gold.45 blossom.kid.rose.43 trickster.goblin.rust.71 imp.goblin.rust.83 mate.swallow.navy.51 recovered.swallow.navy.49 young.swallow.navy.42 small.swallow.navy.41',`
village/bc/rice/show hanok/bcd/rice/bow hut/be/nest/heal amber/be/nest/fly blossom/be/seed/drop hut/b/gourd/grow hanok/ced/nest/pick hanok/ca/gourd/burst hanok/bc/coins/bow village/bcd/meal/feast`)
book('kkultteok','teal gold coral','agi.boy.ivory.68.ink dark.cloud.slate.71 nuna.dress.fern.85.ink oppa.boy.sky.82.ink dog.dog.ivory.61.blue first.cloud.slate.64 second.cloud.slate.54 third.cloud.slate.62 fourth.cloud.slate.58',`
lane/cdae/kite/walk factory/cdae/chimney/show factory/cdea/door/knock works/cdae/belt/work works/cdea/cloud/work works/acde/button/press works/cdae/tank/show works/cdbae/cloud/grow storm/acbde/bolt/shiver rain/cdae/sprout/grow meadow/cdae/rainbow/show bedroom/cda/pillow/sleepAll`)
book('kongjwi','pine yellow rose','fairy.fairy.sky kong.hanbok.yellow.94.ink ox.ox.cocoa.118 pat.hanbok.rose sparrow.bird.wood.50 step.hanbok.plum toad.frog.olive.64 won.noble.blue.109 bird1.bird.wood.43 bird2.bird.wood.49 bird3.bird.wood.44 bird4.bird.wood.46 bird5.bird.wood.48 drum.scholar.rose.82 janggu.scholar.blue.87 gong.scholar.gold.83 plum.hanbok.lilac.98 wheat.hanbok.fern.96 mint.hanbok.jade.89 bride.hanbok.red.94.ink',`
hanok/bdf/broom/sweep field/bcf/hoe/work well/bf/well/work hut/bg/jar/show yard/bef/rice/lap loom/ba/thread/work stream/b/shoe/drop hanok/bdh/shoe/show court/bh/shoe/fit village/bfh/meal/feast`)
book('lion_mouse','gold rust moss','lion.lion.honey.136 mouse.mouse.slate.46',`
savanna/a/stump/sleepAll savanna/ba/stump/sleep savanna/ab/stump/catch savanna/ab/stump/plead dusk/ba/net/trap dusk/ba/net/gnaw grass/ba/stump/dance`)
book('little_mermaid','ocean gold lilac','granny.mer.plum.104.ash lady.dress.ivory mer.mer.teal.94.gold prince.prince.navy sisa.mer.rose.98.cocoa sisb.mer.blue.98.ink sisc.mer.lilac.98.wood sisd.mer.jade.98.honey sise.mer.coral.98.rust witch.mer.pine girl.dress.ivory.94.gold king.mer.navy.108.ash visitor.dress.ivory',`
reef/lacefghi/shell/swim ocean/cd/ship/swim storm/cd/waves/rescue beach/cdm/shell/sleepMiddle palace/ac/pearl/show deep/cj/bottle/give steps/ckd/pearl/join roses/kd/rose/walk deck/kdb/ring/bow sunrise/kefghidb/foam/swim beach/k/foam/fade`)
book('magic_jar','pine ochre brick','farmer.boy.oat father.elder.ash rich.noble.wine.104 wife.hanbok.blue father.elder.ash father.elder.ash father.elder.ash father.elder.ash father.elder.ash father.elder.ash father.elder.ash aunt.hanbok.coral teen.kid.jade.77 uncle.boy.honey boy.kid.blue.72 lady.hanbok.lilac dog.dog.ivory.54 bird.bird.cocoa.43',`
field/a/hoe/work field/a/jar/grow hut/ad/tools/multiply yard/ad/coins/multiply village/almnopq/rice/give hanok/ac/jar/give court/c/coins/multiply court/cbefghijk/jar/multiply court/cbefghijk/jar/break village/acdlmnopq/meal/feast`)
book('magpie','pine teal rust','chick.magpie.ink.41 dad.magpie.navy.67 mom.magpie.ink.65 sch.noble.sky snake.snake.olive.98 wife.hanbok.pine nestling.magpie.ink.38 pal.magpie.ink.56 pal2.magpie.navy.53 pal3.magpie.navy.51 pal4.magpie.navy.57',`
pine/d/scroll/walk tallTree/cade/nest/trap tallTree/dbce/nest/scare tallTree/acb/nest/fly nightHouse/de/lantern/knock nightRoom/df/lantern/trap moon/bc/moon/fly temple/bc/bell/ring nightRoom/de/bell/scare temple/d/bell/sad blossom/abcd/nest/dance`)
book('night_before','pine red honey','santa.santa.red.93 child.boy.fern.77 father.cap.navy deer.deer.wood.78 dancer.deer.wood.78 prancer.deer.wood.78 vixen.deer.wood.78 comet.deer.wood.78 cupid.deer.wood.78 donner.deer.wood.78 blitzen.deer.wood.78 mom.apron.rose.93 child2.girl.honey.74 mouse.mouse.ash.43',`
christmas/cb/gift/sleepAll bedroom/b/candies/dream nightRoom/c/window/peek nightRoom/c/window/show snow/ad/sleigh/fly snow/ad/sleigh/fly roof/ad/sleigh/fly christmas/ac/fireplace/enter christmas/ac/sack/show christmas/ac/stockings/give christmas/ac/fireplace/leave snow/ad/sleigh/fly`)
book('nutcracker','navy red gold','clara.dress.rose.88.wood doll.soldier.red.42 fairy.fairy.rose.96 fritz.boy.rust.91 godfather.cap.plum.109 king.mouse.slate.54 prince.prince.red.94 grey.mouse.slate.42 brown.mouse.cocoa.42 flat.soldier.red.34 round.soldier.navy.34',`
christmas/ade/gift/give christmas/aeb/box/enter christmas/abd/nut/break nightRoom/ab/scarf/heal nightRoom/ab/clock/show nightRoom/bfhijk/drum/chase nightRoom/abfhijk/shoe/scare salon/abg/stars/change snow/ag/bridge/walk candy/acg/candies/dance bedroom/ab/pillow/show`)
book('patjuk','rust pine gold','bam.chestnut.wood.57 ddong.mound.cocoa.62 halmi.hanbok.blue.96.ash jara.turtle.olive.46 jeolgu.mortar.slate.67 jige.frame.wood.99 myeongseok.mat.gold.79 songgot.pin.slate.64 tiger.tiger.honey.111',`
field/c/beans/work field/ci/beans/scare hearth/c/pot/sad hearth/acd/porridge/feast hearth/bche/porridge/feast yard/cfg/porridge/feast nightHouse/ci/door/knock hearth/aidhe/pot/scare nightHouse/bigf/mat/roll yard/cadbhfge/porridge/feast`)
book('princess_pea','blue rose gold','king.king.wine.109 pea.dress.ivory.90.wood prince.prince.blue queen.lady.wine.99.ash',`
castle/c/map/walk storm/b/door/shiver gate/abd/door/knock bedroom/d/pea/drop bedroom/d/mattresses/grow bedroom/db/ladder/show bedroom/b/mattresses/restless bedroom/bd/pea/sad hall/bcd/ring/dance`)
book('rabbit','leaf red gold','rabbit.rabbit.ivory.91 turtle.turtle.olive.95 owl.owl.wood.84 cat.cat.rust.77 duck.duck.ivory.76 cow.cow.ivory.82 pig.pig.rose.77 rooster.rooster.ivory.78 sheep.sheep.ivory.78 dog.dog.ivory.80 judge.raccoon.ash.95 robin.bird.sky.74 wren.bird.gold.74 printA.rabbit.ivory.91 printB.turtle.olive.95',`
meadow/ab/flag/join lane/ab/flag/bow meadow/cdab/drum/play track/ba/flag/race grass/a/footprints/run glade/a/stump/sleepAll cloud/a/medal/dream track/b/flag/run glade/ab/stump/pass finish/ab/ribbon/win meadow/abd/medal/dance`)
book('rapunzel','moss plum gold','father.cap.cocoa gothel.lady.pine.103.ash mother.apron.rose prince.prince.red rap.braid.lime.93.gold horse.horse.wood.105 bird.bird.rust.43 bunny.rabbit.ivory.36',`
wall/ac/herb/show moon/ab/herb/pick tower/be/braid/show tower/be/braid/climb loft/e/notes/play tower/bd/notes/peek tower/de/braid/climb loft/eb/braid/snip tower/db/braid/climb meadow/de/rose/join`)
book('red_hen','red teal yellow','cat.cat.slate.76 chick.chick.yellow.45 dog.dog.ivory.87 hen.hen.red.99 pig.pig.rose.94 sky.chick.yellow.45 mint.chick.yellow.45',`
farm/adbce/seed/show field/db/sprout/grow field/adbec/wheat/work mill/adce/sack/work kitchen/cdbea/dough/work bakery/db/oven/show kitchen/adbce/bread/feast kitchen/adce/sandwich/work kitchen/adbce/sandwich/give farm/adbce/meal/feast`)
book('sleeping_beauty','rose blue honey','fblue.fairy.blue.65.oat fgreen.fairy.fern.65.ink forange.fairy.rust.65.wood fpurple.fairy.plum.65.rust fred.fairy.red.65.wood fyellow.fairy.yellow.65.ink grandpa.elder.cocoa granny.apron.ochre.93.ash king.king.wine old.lady.ash.95.ash prince.prince.navy princess.royal.rose.91.gold queen.lady.blue young.fairy.sky.74.oat cook.boy.rust.99 kid.boy.fern.74 maid.apron.blue.91 guarda.soldier.red.96 guardb.soldier.red.94 dog.puppy.ivory.74 bird.bird.honey.52',`
royal/im/cradle/show hall/iam/plates/feast hall/ijn/cradle/scare hall/abcdef/cradle/dance hall/ijn/cradle/show loft/lh/wheel/enter loft/lhm/wheel/prick ball/inm/clock/sleepAll thorns/gk/gate/walk royal/kl/pillow/sleep ball/jlkim/rose/wake`)
book('snow_white','pine red navy','dwarfa.dwarf.yellow.64 dwarfb.dwarf.fern.63 dwarfc.dwarf.red.62 dwarfd.dwarf.rust.63 dwarfe.dwarf.sky.64 dwarff.dwarf.navy.64 dwarfg.dwarf.cocoa.63 granny.witch.slate hunter.cap.pine mirror.royal.ivory.90.ink prince.prince.blue queen.lady.plum snow.royal.ivory.90.ink owl.owl.cocoa.84 blue.bluebird.blue.56 robin.redbreast.rust.54 rabbit.rabbit.ochre.55 fawn.fawn.ochre.79 reflection.lady.plum',`
royal/mlji/mirror/show pine/imn/bush/leave house/m/door/knock kitchen/m/plates/taste bedroom/m/beds/sleepAll kitchen/abcdmefg/lantern/peek bedroom/abcmdefg/beds/wake bedroom/abcdmefg/beds/work house/ljhm/apple/poison blossom/abcdmefgkop/glass/sleepCenter blossom/abcdmefgkop/rose/wake`)
book('sun_wind','sky gold jade','man.coat.brick sun.sun.yellow wind.wind.sky swift.bluebird.sky kite.redbreast.red',`
cloud/bc/cloud/show cloud/bc/flag/bow pasture/cab/leaf/blow pasture/cab/leaf/shiver pasture/cab/sun/shine meadow/cab/coat/drop stream/a/waves/show cloud/bc/rainbow/dance`)
book('sunmoon','jade rust rose','boy.kid.blue.78.ink girl.hanbok.rose.74.ink mom.hanbok.rose.98.ink rich.hanbok.plum tiger.tiger.honey.124',`
hut/abc/rice/leave hanok/cd/cakes/give pine/ce/cakes/give hill/ce/cakes/give dusk/ce/basket/chase nightHouse/abe/door/knock well/abe/well/peek tallTree/abe/rope/treetop cloud/abe/rope/lift field/e/wheat/fall sunrise/ab/moon/change`)
book('three_pigs','leaf brick honey','mom.pig.rose.112 piga.pig.rose.84.gold pigb.pig.blush.87.blue pigc.pig.rose.89.red wolf.wolf.slate.117',`
meadow/abcd/basket/leave village/bcd/materials/show straw/b/hay/build timber/c/logs/build brick/bd/bricks/build straw/eb/hay/huff timber/ebc/logs/huff hearth/bcd/pot/work brick/ed/bricks/blow hearth/ebcd/pot/chimney village/bcd/meal/dance`)
book('turnip','fern red honey','cat.cat.honey.57 dog.dog.ivory.66 grandma.apron.rust.94.ash grandpa.elder.pine girl.girl.red.74.wood mouse.mouse.slate.39',`
garden/d/seed/plant garden/d/turnip/grow garden/d/turnip/pull garden/dc/turnip/pull garden/dce/turnip/pull garden/dceb/turnip/pull garden/dceba/turnip/pull garden/dcebaf/turnip/pull garden/dcebaf/turnip/uproot kitchen/dcebaf/meal/feast`)
book('ugly_duckling','teal gold lilac','cat.cat.honey.84 pip.chick.yellow.65 farmer.elder.pine.115 geese.goose.ivory.97 hen.hen.rust.89 hero.baby.slate.84 mom.duck.ivory.107 rooster.rooster.ivory.107 swan.swan.ivory.94 pearl.swan.ivory.104 peep.chick.yellow.62 pipi.chick.yellow.61 peony.chick.yellow.64 goose2.goose.ivory.93 goose3.goose.ivory.91 cob.swan.ivory.96 cygnus.swan.ivory.93 mute.swan.ivory wing.swan.ivory ducks.duck.ivory.98 white2.duck.ivory.94 grandma.apron.rust.101 ash.young.slate.97',`
reeds/gbklmf/eggs/hatch pond/gbklmf/lily/swim farm/ehftug/fence/sad reeds/f/bush/peek lake/fdno/waves/fly amber/wipqrs/leaf/leave ice/cw/ice/rescue hearth/cwaev/stool/sad blossom/w/waves/fly lake/j/waves/change lake/gbklmjipq/lily/dance`)
book('unicorn','lilac gold sky','deer.deer.wood.94 horse.horse.oat kid.royal.rose.84.wood sheep.sheep.ivory.79 uni.unicorn.ivory.105 mother.sheep.ivory.91',`
hill/c/kite/show cloud/cd/cloud/enter lane/cd/map/walk moon/ac/lantern/join pine/ca/leaf/show falls/b/rainbow/enter grass/bc/basket/feast lane/c/footprints/walk meadow/c/footprints/peek blossom/ce/rainbow/join cloud/ce/stars/ride bedroom/ce/pillow/sleepAll`)
book('witch_candy','plum gold coral','bear.bear.wood.80 cat.cat.ink.65 fox.fox.rust.76 kid.witch.plum.77.wood rabbit.rabbit.ivory.69 witch.witch.plum.107.teal',`
village/adef/letter/give cauldron/bdf/pot/work cauldron/bdf/ingredients/show cauldron/df/pumpkin/brew lantern/df/pumpkin/change cauldron/df/bat/brew lantern/df/bat/change cauldron/df/candies/brew lantern/abcdef/ghost/change lantern/abcdef/ghost/dance`)
book('wolf_goats','leaf blue rose','kid.goat.ivory.55 mom.goat.ivory.99 wolf.wolf.slate.128 two.goat.ivory.60 three.goat.ivory.57 four.goat.ivory.59 five.goat.ivory.53 six.goat.ivory.58 seven.goat.ivory.50',`
kitchen/badefghi/basket/leave cottage/adefghic/door/knock house/ac/chalk/show cottage/adefghic/door/knock salon/adefghic/clock/hide salon/ba/clock/peek glade/bac/stump/sleep glade/bacdefghi/stones/free well/c/well/fall meadow/badefghi/meal/feast`)
