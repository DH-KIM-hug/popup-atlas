# cast: paper characters for the native tales

A character here is a small paper MODEL: a few sheets of printed card folded into volumes (a body, a head, sleeves,
shoes) with flat cut cards laid on them (a face, a trim, a feather). It reads from the front, the side, the back and
every angle between, it has a big readable face, and it moves only the way paper can: by turning about pins and
creases. It replaces the old figures (a frontal card with a profile card behind it).

It was built for 빨간 모자 (red_hood) first: five characters from two builders and one table of specs
(`tales/red_hood/figure.js`), and that tale is the worked example for everything below.

**Where it lives.** The library is `threejs/public/native/cast/` (beside `lib/` and `kit/`); its look-at scripts are
in `tools/native/cast/` (kept out of the folder the site is built from). From a tale folder import it as
`'../../cast/<file>.js'`:

```js
import { buildPerson } from '../../cast/person.js';
import { buildAnimal, ANIMAL_FACES } from '../../cast/animal.js';
import { PERSON_FACES } from '../../cast/faces.js';
import { garment } from '../../cast/parts.js';
import { paperKit, facet, pivot, shade } from '../../cast/paper.js';
```

The library imports only `three` and the vendored kit (`papercraft/lib/paperkit-2d.js`, `-3d.js`): nothing from a
tale, nothing from `lib/`. Keep it that way: everything that belongs to one
tale (its specs, colours, props, poses) stays in the tale's folder.

**It is shared.** When several tales are being converted at once, an edit here is an edit under everyone's feet. A
tale can add what it needs WITHOUT touching these files: its own expressions (`looks` in the spec), its own marks on
a face (`face.draw`), any print on a garment (`garment({ draw })`), and parts of its own hung on a finished figure
(section 9, "Adding to a figure"). Things other tales would want too (a crown, a new ear shape, a new eye) belong
here as OPTIONS: say so in your report so they are folded in once, in one place.

| file | what it is |
|---|---|
| `paper.js` | the plumbing. `paperKit(H, opts)` gives one character's stock: `K.tube` (a sheet folded round rings), `K.sheet` (any folded sheet from facets), `K.piece` / `K.card` (a drawn, cut card), `K.faces` (replacement cards), `K.seat`, `K.glue`. Also `pivot`, `facet`, `clips`, and the drawing helpers `blob`, `sym`, `line`, `ribbon`, `curveThrough`, `D2`, `shade`, `mix` |
| `rig.js` | the skeleton of everything that stands on two legs, and `pose(p)`: walking from the distance walked, run, sneak, leap, crouch, sit, recline, arms, head, tail |
| `parts.js` | `garment(o)` (a tube's painter: colour blocks, hem, apron, belt, collar, buttons, dots), `buildArms`, `buildLegs` |
| `faces.js` | a person's face card: `PERSON_FACES`, `drawFace` |
| `person.js` | `buildPerson(H, spec)`, `buildHead`, and `figureApi` (what every figure answers) |
| `animal.js` | `buildAnimal(H, spec)`: a standing storybook animal with a muzzle; `ANIMAL_FACES` |
| `tools/native/cast/` (repo root) | look-at scripts: `turn.py` (turnarounds), `film.py` (motion tiles through the film's lens, and a clip scan), `follow.py` (one figure, a lens that goes with it), `held.py` (a carried thing against the ground), `pairs.py` (before / after sheets), `rows.example.json` (red_hood's turnaround rows) |

The doc comments above `buildPerson`, `buildAnimal`, `makeRig`, `pose`, `garment`, `K.tube` are the reference for
every option. This guide says how the pieces fit, why they are the way they are, and what cost time.

## Converting a tale: the order that worked

1. **Shoot the "before" stills first** (section 10), 12 to 16 moments across the film, before touching anything.
2. Read the tale's own cast code and its `staging.js`. List: who is in it and how tall on stage; every face name
   the staging asks for; what is put on and taken off; what is carried; every pose key the staging sets; what
   the figures sit on, lie in, walk round.
3. Write the specs (sections 3, 4); keep the tale's factory and export names so `tale.js` does not change.
   Get all the figures STANDING in the film with no page errors before any acting. Look at the turnarounds.
4. Add the review hooks to `tale.js` (section 10).
5. Change the staging's one generic pose function to hand the rig `gait` and `leap` (section 7), then go through
   the scenes: every place the old code tipped, sank, bobbed or popped a card becomes a pose (section 11).
6. Rebuild anything a hand carries as a small folded model (section 8).
7. Scan for clips (whole film at 2 fps, fast actions at 12), then the project's checks, then the "after" stills
   with the same command, and look at every pair.

Do not re-block scenes, move the camera or change timing: the cast is the only thing that changes.

---

## 1. The design language

What makes these read as folded paper toys, and not as low-poly CG:

1. **Every volume is ONE folded sheet.** `K.tube` folds a strip round a chain of rings; each ring is an eight-sided
   plan (a rectangle with chamfered corners), so every facet is flat and the thing could be cut from card and glued.
   The sheet is printed as its NET (every facet at its true shape), so a hem, a belt or a stripe runs round the folds
   unbroken. Never colour per facet: steps of colour at the folds look like barrel hoops.
2. **Few rings.** A body is 3 to 6 rings, a limb segment 3 or 4, a head 5. More rings and smooth shading is where it
   turns into a game model. The silhouette keeps its corners; only the light runs softly round the folds
   (`round: 0.8`, the default: rolled card, not creased; `round: 0` for a crisp box).
3. **Open ends are hollow and show the paper's thickness.** A skirt's hem, a sleeve's end, a hood: cut edges with a
   thin DARK printed cut line and a darker inside. Folds get no line. No pale or white rim anywhere: a card's lit
   edge is a light tone of its own colour (`tint`).
4. **Detail is print and cut layers, never geometry.** Buttons, belts, aprons, collars, cheeks, fur tufts are layers
   of the sheet's print (`S.layer`: a lip and a short shadow, as if a second paper were glued on). Geometry is only
   for what would be a separate piece of card: a nose wedge, a bun, a braid, an ear, a jaw.
5. **Flat cards where paper would be flat**: the face (a card on the flat front of the head), a hood's trim, glasses
   (a card with the lenses cut out: real holes), fangs, cheek fur, a feather. A flat card must never be the only
   thing seen from some angle: lay it on a volume, fold it in a V, or turn several round an axis.
6. **Matte card, quiet tooth.** No felt, no plush, no fuzz, no gloss. The kit's paper normal map is turned down
   (`bump: 0.6`) because the lens comes close.
7. **It moves by rotation only.** Joints are pivots; a face changes by swapping the card (replacement animation, the
   way stop-motion paper puppets do it); nothing stretches, scales or fades.

**Proportions** (model units: every model stands about 2 tall; `height` scales it to the stage; `w` is a HALF width):

| | head h / half width | legs | notes |
|---|---|---|---|
| child (hood, 1.7 on stage) | 0.8 / 0.42 | 0.49 | the head is 40 % of the figure; short legs, big shoes |
| woman (mama, 2.3) | 0.6 / 0.3 | 0.72 | a long cone of a dress |
| granny (2.05) | 0.56 / 0.33 | 0.62 | a wider head, a stoop of 5 deg, a bun on top, glasses |
| man (hunter, 2.45) | 0.5 / 0.27 | 0.8 | a box of a coat wider than the head, a hat brim wider still |
| standing animal (wolf, 2.55) | skull 0.31 | 0.72 | the head is a wedge 0.8 long; thin limbs, big paws, a brush tail |

Toy proportions: a big head, a simple body, hands as mittens (the forearm's end widens), shoes 0.24 to 0.32 long.
Give each character ONE strong silhouette idea (a pointed hood, a bun at the nape, a top bun and a shawl, a hat brim
and a beard, ears and a muzzle and a tail) and one main colour. A cast must not look like one doll in five colours:
vary the head's width and height, the body's taper, the height, and what breaks the outline.

**Faces.** Big, low, wide-set eyes (the eye line at 36 to 42 % of the head's height), brows that carry the feeling,
round cheeks, a tiny nose (a printed dot plus a folded wedge, so a profile has one), a mouth small when shut and big
when open. The face card covers the whole flat front of the head; the hair that frames it (fringe, parting) is a
layer of the same card, and the rest of the hair is printed on the head sheet behind it.

**What I tried that looked wrong** (do not go back there):

- a frontal card plus a profile card behind it (a T): slivers from three quarters and from behind;
- the face as a disc on a barrel-shaped head: it floats. The head needs a FLAT front the card lies on (the front
  corners get their own small chamfer, `cf`) and a round back;
- colour per facet, or a layer drawn inside each facet's outline: hoops and seams at every fold (layers are drawn
  past the folds on purpose and clipped to the facet);
- braids as flat cards, a cap as a pillbox, ears as flat triangles: each became a small rolled sheet or a V fold;
- the wolf as "a grey person with ears and a muzzle card": it reads as a mask. He became a wolf when the head was
  rolled ALONG the nose (skull, cheeks, muzzle in one sheet), the eyes went onto the two upper slopes of the face,
  and the jaw became its own hinged sheet;
- tipping the whole figure back to lie down, sinking it into the floor to sit, bobbing a rigid card to walk, arm
  poses that pop between two values: all of these are the rig's job now (section 7), with eased blends;
- a flat prop in a 3D hand (the old basket card): edge-on from the side. Held things are small models (section 8).

---

## 2. A character in a tale

A tale keeps a small table of specs and one factory. `tales/red_hood/figure.js` is the model:

```js
import { buildPerson } from '../../cast/person.js';
import { buildAnimal } from '../../cast/animal.js';
export const CAST = { hood: { kind: 'person', name: 'hood', height: 1.7, /* ... */ }, wolf: { kind: 'animal', /* ... */ } };
export const buildFigure = (H, spec) => (spec.kind === 'animal' ? buildAnimal(H, spec) : buildPerson(H, spec));
```

`H` is the tale's harness (`createHarness`). Build once, add `fig.group` to the scene, and every frame the staging
does three things: place and turn the group, `fig.setFace(name, open, level)`, `fig.pose(p)`.

A figure's origin is on the ground between its feet; it faces +z at `rotation.y = 0`. Two kinds of unit appear:
MODEL units (the spec: the model is about 2 tall) and STAGE units (the film: `height`, positions, and the pose
keys `y, dx, dz, seat, gait.s, gait.total`). One model unit is `height / 2` stage units.

### What every figure answers (`figureApi` in person.js)

| member | |
|---|---|
| `group` | the root: the staging sets `position` and `rotation.y` |
| `pose(p)` | section 7. A pure function of `p`: call it every frame with the whole pose |
| `setFace(name, open = false, level = 1)` | the expression by name; `open` = the mouth on a loud syllable, `level` 0..1 how loud (an animal's jaw follows it). A name the figure does not have shows its first face |
| `wear(part, on)` | show / hide what the spec marked `wear` (a hood and capelet, a gown, a cap) |
| `speakerPoints()` | four world points on the face (its middle, two round it, the mouth) for the director's speaker check |
| `headPoint(x, y, z)` | a point of the head, in the world |
| `clips()` | the cards and sheets that cut into each other in the pose it is in now (`[]` = clean) |
| `hands` | `[left, right]` groups at the hands; add a prop's group to one and it hangs plumb (section 8) |
| `faces`, `wearables`, `spec`, `rig`, `head`, `extras`, `hipHeight`, `scale`, `expr` | for staging and tools |

Left and right everywhere: index 0 = `L` = the figure's -x (the picture's left when it faces the lens), 1 = `R`.

---

## 3. A person: `buildPerson(H, spec)`

All sizes in model units. The red_hood table has four complete examples; this is every option.

```js
{ kind: 'person', name: 'mama', height: 2.3,        // height on stage
  seed: 5200,                                        // its prints and paper tones: give each character its own
  skin: '#f6d2b4', ppu: 240,                         // print px per model unit
  legs: { thigh: 0.36, shin: 0.36, foot: 0.09,       // foot = the ankle's height; the hips are at foot + thigh + shin
          hipX: 0.09, w: 0.05, ankle: 0.04, thighW,  // half widths
          color: '#e9dcc8',                          // the shin: a stocking, a trouser leg
          thighColor, hidden: true,                  // hidden: under a skirt, no thigh is built
          boot: { color, y },                        // a boot up the shin, to y above the ankle
          shoe: { color, len: 0.24, w: 0.07, heel, sole, strap, topW, topL, topBack } },
  body: [                                            // tubes on the hips, from the inside out
    { name: 'dress', tint: BLUE,
      rings: [[0.13, 0.36, 0.3, 0.12], /* ... */],   // [y from the GROUND, half width, half depth, chamfer, x, z, front chamfer]
      paint: garment({ /* section 5 */ }),
      wear: 'cape', capTop, capBottom, k },          // wear: a name the tale shows / hides it by; k: print resolution x
  ],
  wearing: ['cape'],                                 // which `wear` names start on (default: none)
  arms: { x: 0.265, y: 1.245, z: 0,                  // the shoulder
          upper: 0.29, fore: 0.29, w: 0.048, wF: 0.042, sleeve: BLUE, foreColor,
          cuff: { color, h }, hand: 0.05, handLen: 0.11,
          out: 9, raiseOut: 34 },                    // rest angle away from the body; more when raised past the shoulder
  neck: 1.4, neckZ: 0,                               // the height the head turns at
  head: { w: 0.3, d: 0.27, h: 0.6,                   // half width, half depth, height
          hair: '#7a4a2a', hairDeep: '#5a3420',
          cut: 'up',                                 // 'long' | 'up' | 'short' | 'bald' | [four hairline heights x h, front round to back]
          plateTop: 0.9,                             // the face card's top, x h (default 0.95; lower under a hat brim or a hood)
          beard: '#8a5630', bun: 'top' | 'back', bunR,
          braids: { tie, r, len },
          hat: { y, h, crown, band, brimW, feather },   // y x h: where the brim sits
          hood: { color, trim, wear: 'hood' },
          glasses: '#8a6a4a' },                      // the frame's colour: a cut card with holes
  face: { ex: 0.4,                                   // the eyes' spacing, x the head's half width (default 0.37)
          ey: 0.4, er: 0.075, my: 0.19,              // the eyes' height and size, the mouth's height, x the head's height
          fringe: 'part',                            // 'bangs' | 'part' | 'swept' | 'short' | 'none'
          beard, wrinkles, nose, cheek, eye, brow, browW, mouthK,
          draw(c, ink, F, look, open) {} },          // the tale's own marks on the face card (section 6)
  faces: ['kind', 'worry'],                          // ONLY the expressions the tale uses (each is two prints)
  looks: { /* name: { eyes, brow, brow2, mouth, talk } */ },   // the tale's own expressions (section 6)
  // how it moves (rig.js makeRig; all optional):
  stoop, step, stepLift, footRoll, runStep, runAt, runLift, runLean, armSwing, sitThigh, sitKnee, maxThigh, legTuck,
  kneeMax, neckBend, carryYaw, leanAt }
```

What the builder decides by itself:

- **A skirt** (`legs.hidden`): the thigh stops at 40 deg (`maxThigh`), a jump tucks the legs less (`legTuck 0.45`).
- **A floor-length skirt** (its hem within 12 % of the leg's length of the shoe's top): small flat steps (`step
  0.5`), almost no foot lift, little heel-to-toe roll, and the body leans about its HEM, not its hips (`leanAt`): a
  long cone leaning about the hips swings its hem back off the feet and through the shins.
- A hood's trim stands in front of the face, so braids come forward of it while the hood is on.
- The head and the neck are one glued joint (`K.glue`); the nose is glued to the face cards.

Getting a body right: the first ring is the hem, the last ring closes in to the neck (0.1 wide, 0.05 under `neck`).
A dress is a cone (mama: hem 0.36 wide, waist 0.165, shoulders 0.2); a coat is a box with `capBottom: true` over
trousers; a capelet or shawl is a second short tube over the shoulders. The shoulders (`arms.x`) sit just outside
the top of the body tube. Look at the turnaround after every change.

## 4. A standing animal: `buildAnimal(H, spec)`

The same rig as a person (it walks, sits, lies, carries the same way), a different head.

```js
{ kind: 'animal', name: 'wolf', height: 2.55, seed: 5500,
  fur: '#8e96a4', furDeep: '#687082', belly: '#ebe5da',   // belly = the light fur: chest, lips, paws
  inner: '#dba6a2', nose: '#2c2e3e', cheek,                // inside the ears, the nose block, a printed cheek
  legs: { thigh, shin, foot, hipX, w, ankle, thighW, shoe: { len: 0.32, w: 0.09, heel: 0.1 } },   // the shoe is the paw
  arms: { x, y, upper, fore, w, wF, hand: 0.07, handLen: 0.13, out: 13 },
  body: [{ name: 'body', capBottom: true, rings, paint }, { name: 'gown', wear: 'gown', rings, paint }],
  neck: 1.33,
  head: { back: [-0.24, 0.17, 0.15, 0.27],     // four sections ALONG THE NOSE, each
          wide: [-0.04, 0.31, 0.24, 0.27],     //   [z forward of the neck, half width, half height, the centre's height]:
          base: [0.24, 0.14, 0.1, 0.17],       //   the back of the skull, the cheeks, the muzzle's base, its tip
          tip:  [0.58, 0.095, 0.07, 0.15] },
  jaw: { len, open: 40 },                       // the hinged lower jaw; open = deg when wide
  ears: { h: 0.3, w: 0.085, x: 0.24, tilt: 20 },
  eye: { color: '#e8b838', r, at: 0.4 },        // on the two upper slopes of the face
  ruff: 0.24,                                   // cheek fur cards: their length; 0 = none
  fangs: false,                                 // a gentle animal has none (default: two fangs over the lip)
  tail: { at: [0, 0.88, -0.26], len: 0.8, w: 0.17, up: 118, tip },   // leave out for no tail
  cap: { color, frill, band, dots, w, frillW, wear: 'cap' },         // a frilled cap between the ears
  faces: ['sly', 'normal', 'lick', 'grin', 'roar', 'surprised', 'sleep', 'scared'],
  looks: { /* name: { eyes, jaw, talk, tongue } */ },
  stoop: 8, neckBend: 17, step, stepLift, footRoll, kneeMax, runStep, runAt, runLift, runLean, armSwing }
```

The muzzle's four sections make the species: a long tip = a wolf or a fox; shorter and blunter (`tip` z about 0.35,
wider and taller) = a dog or a bear; a small skull with a small pointed muzzle = a mouse or a cat. `ears.h` long =
a rabbit. A thin `tail.w` makes a cat's or a mouse's tail. Extra pose keys: `lick` (-1..1, the tongue across the
lips), `ears` (deg back), `jaw` (0..1, overrides the face's).

What is fixed in the builder today, and wants an option when a tale needs it (a few lines each): the ears are
pointed V folds (no round bear or mouse ears, no floppy dog ears); the eyes are almond eyes with an iris, a lid and
a brow (a dot-eyed gentle animal wants a new kind in `drawEye`; a dark `eye.color` goes some of the way); a darker
stripe runs from the crown down the muzzle and a cheek is printed; no whisker cards, no pig's snout disc or curly
tail; `sitThigh`, `sitKnee`, `maxThigh`, `legTuck`, `leanAt`, `carryYaw` are not passed through from the spec.

## 5. Painting a tube: `garment(o)` (parts.js)

`garment` returns a painter for `K.tube`. Heights are the tube's own ring heights (for body tubes: from the ground).

| option | |
|---|---|
| `color` | the cloth |
| `blocks: [[fromY, colour], ...]` | colour blocks, each from its y up (a skirt and a blouse in one sheet) |
| `dots: { color, r, gap, top, bottom }`, `stripes: { color, gap, w }` | printed pattern |
| `hem: { y, color, scallop }` | a band from the bottom up to y, its top edge scalloped |
| `yoke: { y, color, scallop }` | a band from y up with a scalloped lower edge |
| `apron: { color, top, bottom, k, scallop, wrap }` | a layer on the front (`k`: its share of the front; `wrap`: round onto the front corners) |
| `panel: { color, top, bottom, k }` | a rounded front panel (a belly, a bib) |
| `belt: { y, h, color, buckle }` | a band right round, a buckle on the front |
| `collar: { y, color, points, scallop }` | a band from y up; `points` = two lapels |
| `buttons: { color, ys, r, x }` | down the front |
| `cap` | the caps' colour |
| `draw(P, S)` | anything else: `S.fill(P, colour or f => colour)`, `S.layer(P, colour, (c, f) => {}, { lip, shadow })` one cut layer over every facet, `S.print(P, (c, f) => {})` flat ink |

Inside a draw callback `c` is a canvas 2D context in model units with the facet's own origin: x along its bottom
edge (0 = the middle), y up its slope. The facet `f` has `side` (`'f' 'fr' 'r' 'br' 'b' 'bl' 'l' 'fl'`, or `'top'` /
`'bottom'` for caps), `i` (which segment, from the bottom), `y0` / `y1` (its rings' heights), `L` (its slope
length), `Y(height)` (a ring height to its own y), `hw` (half width), `kind` (`'side'` | `'cap'`). Draw across the
whole strip (`c.fillRect(-9, f.Y(a), 18, f.Y(b) - f.Y(a))`) and let the clip cut it: that is what makes a band
continuous round the folds. The wolf's chest in red_hood/figure.js is an example of a `draw` layer.

`buildArms(K, R, name, A)` and `buildLegs(K, R, name, Lg)` put sleeve / forearm-and-hand and thigh / shin / shoe
tubes on a rig's pivots (their options are the spec's `arms` and `legs`). Joints: the lower part's top is capped,
tapers above the pin and stops short of the upper part's open end, so an elbow or a knee folds to about 100 degrees
with nothing cutting through.

---

## 6. Faces and the mouth

**A person** (faces.js): one CARD per (expression, mouth shut / open). `spec.faces` lists the names; the builder
makes `name` and `name+` for each and `setFace(name, open)` shows one. `PERSON_FACES`:

| name | eyes | mouth shut / open | brows |
|---|---|---|---|
| `happy` | dot | smile / smileOpen | level |
| `joy` | arc (closed, smiling) | grin / grinBig | lifted |
| `curious` | big | o / oBig | one raised |
| `surprised` | wide | oBig / gasp | high arcs |
| `scared` | fear (small pupils) | wavy / eek | inner ends up |
| `sad` | low (half shut) | frown / frownOpen | inner ends up |
| `kind` | soft | smile / smileOpen | gentle |
| `worry` | dot | flat / flatOpen | inner ends up |
| `sleep` | shut | flat / o | level |

- A look is `{ eyes, brow: [lift, tilt, arch], brow2, mouth, talk }`: `eyes` one of `dot big soft wide fear arc shut
  low`; `mouth` (shut) and `talk` (open) one of `smile smileOpen grin grinBig o oBig gasp flat flatOpen frown
  frownOpen wavy eek`; brows in eye sizes: how high, tilt (+ = the inner end up), arch; `brow2` = the other brow.
- **Brows say the feeling.** Inner ends UP = sad, worried, scared. Raised arcs = surprised. Inner ends DOWN (a
  negative tilt) is only for a stern or cross face. "Scared" that reads as "angry" is the commonest mistake: look at
  every expression the tale uses in a close turnaround row.
- **A tale's own expressions** go in its spec, not in faces.js:
  `looks: { cross: { eyes: 'dot', brow: [1.6, -0.7, 0], mouth: 'frown', talk: 'frownOpen' } }, faces: ['happy', 'cross']`.
  A look may carry keys of its own (`tear: true`) for the tale's `face.draw` to read.
- **A tale's own marks** on the face card: `face: { draw(c, ink, F, look, open) { ... } }` is called after the
  features, in the card's units: the eyes are at `(+-F.ex, F.ey)` with size `F.er`, the mouth at `(0, F.my)`, the
  head is `F.w` half wide and `F.h` high. `c.fillStyle = ink(colour)` starts a new cut layer, `ink(colour,
  'print')` is flat ink. Freckles, a tear, a moustache, an eye patch.
- A new eye or mouth KIND is a branch in `eye()` / `mouth()` in faces.js (shared: an option for everyone).
- The first name in `spec.faces` is the resting face. Each name costs two prints: list only what the tale uses.

**An animal** (animal.js): the eyes are replacement cards on the face's two upper slopes (kinds `round sly wide fear
arc shut`; the brow and the lid are on the card); the mouth is the hinged jaw. `ANIMAL_FACES`: `normal sly lick grin
roar surprised scared sleep`, each `{ eyes, jaw (at rest, 0..1), talk (on a loud syllable), tongue }`. While a
syllable is loud the jaw opens between `jaw` and `talk` by the voice's level, so the mouth follows the envelope.

**The mouth follows the clip.** The director gives `D.speaking(t)` -> `{ who, level, open }`. The staging passes it
on every frame:

```js
const sp = D.speaking(t), me = sp && sp.who === name;
fig.setFace(faceNameAt(t), me ? sp.open : false, me ? sp.level : 0);
```

Whoever speaks also nods a little (`headPitch: me ? -2 + 3 * sp.level : 0` in red_hood). `fig.speakerPoints()` feeds
the director's speaker check (`check_lines.py`): hand it to the director as the tale's `speakerPoint`.

---

## 7. The rig and `pose(p)` (rig.js)

```
root (group; scaled to height / 2; the staging places and turns it)
  hop       a lift / shift of the whole figure (p.y, p.dx, p.dz)
    pelvis  at the hips: the body tubes, arms, neck -> head, tail ride on it (lean, twist, sway)
    leg -> knee -> foot   on the hip joints; they do NOT lean or twist with the body. Two-bone IK from the feet
```

`pose(p)` is a pure function: build the whole `p` each frame. Angles in degrees, lengths in stage units.

| key | |
|---|---|
| `gait: { s, total, T, run, lift }` | walking: `s` of `total` walked along this stretch, `T` = the seconds the stretch takes. Each foot stays planted where it landed while the hip passes over it; the first and last steps bring the feet together. Faster than `runAt` footfalls a second it runs by itself; `run: true` forces a run |
| `leap: k` | 0..1 through a jump: the legs tuck, the arms go up, the body tips. The HEIGHT is the staging's (the group's y) |
| `crouch` | x the leg's length: the hips come down, the knees bend |
| `sneak: k` | a crouched tiptoe: longer soft steps, paws up, a lean |
| `sit: k`, `seat` | sitting: `seat` = the height of what is sat on above the figure's ORIGIN |
| `recline: k`, `seat` | sitting with the legs out and the body back (on the ground, in a bed) |
| `y, dx, dz` | lift / shift of the whole figure in its own frame |
| `lean, sway, twist` | the body: forward (+), sideways roll, turn about the spine |
| `headYaw, headPitch (+ down), headRoll` | |
| `armL / armR: [swing, out, bend, twist]` | swing + = forward and up, out = away from the body, bend = the elbow (0..100). Leave an arm out (or `null`) and the gait swings it; a posed arm keeps a fifth of the swing |
| `legs: [[thigh, knee, foot], [..]]`, `legsK` | the legs by hand (deg), blended in by `legsK` 0..1 |
| `tucked: true \| 'tail'` | under the covers: legs and tail not shown \| only the tail hidden (it is lain on) |
| `tail, tailUp` | wag (yaw) and lift |
| animal: `lick, ears, jaw` | section 4 |

`pose` returns `{ lean, sway, twist, q, env, run }` (`q` -1..1 = how far the right foot is ahead, `env` 0 at a stand).

**Motion options** (in the spec; all optional): `step` (0.95: the footfall distance x the leg's length), `stepLift`
(0.13), `footRoll` (1), `kneeMax` (98), `runStep` (2.0), `runAt` (3.3 footfalls a second), `runLift` (0.3),
`runLean` (12), `armSwing` (1), `sitThigh` / `sitKnee` (86 / 84), `maxThigh`, `legTuck`, `stoop` (lean at rest),
`neckBend` (24: how far the head tips to stay level while the body leans), `carryYaw` (32: things in a hand hang
turned out by this much), `leanAt`.

What the user objected to in the old figures, and what answers it here:

- **"뒤로 걷는데?"** (it travels one way and faces another): the staging turns the figure INTO its way before it
  moves (0.35 s), and walks round corners (`via`). A step back or a hop sideways must say so (`facing: true`).
- **"팔자걸음"** (splayed feet): the feet point where the figure faces; nothing turns them out.
- **"휘청거려"** (it sways like a drunk): body roll in a walk is 0.5 deg, twist 6 deg. Do not add sway on top.
- **Skating, a hopping sticker**: steps come from distance, so feet never slide. Never add a bob of your own.

### How the staging drives it

The tale's staging owns WHERE and WHEN (each figure's way through the film); the rig owns HOW the body does it.
red_hood's `way()` (staging.js) answers, for a time `t`, `{ p, yaw, moving, run, vis, hop, dist, total, T, leap }`,
and one generic function turns that into the start of a pose:

```js
fig.group.position.set(w.p[0], w.p[1] + w.hop, w.p[2]); fig.group.rotation.y = rad(w.yaw);
const p = { gait: w.moving && !w.leap ? { s: w.dist, total: w.total, T: w.T, run: w.run } : null, leap: w.leap,
            headPitch: me ? -2 + 3 * sp.level : 0, tail: 8 * Math.sin(t * 2.2) };
// ... the scene's acting adds to p (arms, lean, sit ...), then:
fig.setFace(face, me ? sp.open : false, me ? sp.level : 0); fig.pose(p);
```

`dist` / `total` = the distance gone and the length of the stretch being walked, `T` its duration, `leap` 0..1
through a hop (`hop` is its height now). That is all a tale's own way function must add to drive this rig. Useful
segment options in red_hood's: `via: [[x, z], ...]` (walk round furniture, turning through each corner), `hop: h`
(a jump of that height), `facing: true` (keep or turn to the given yaw instead of facing the travel: a hop back onto
a bed), `run: true`, `y` (the height it ends at: onto a bed).

Small helpers red_hood's staging uses for acting (copy them):

```js
const mixA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// an arm eased towards a pose: k 0 leaves it (null = the rig's own swing), 1 = the pose. No arm ever jumps.
const armTo = (fig, a, b, k) => (k <= 0 ? a : mixA(a ?? [0, fig.rig.M.armOut ?? 10, 8], b, Math.min(1, k)));
// 0..1 between t0 and t1, eased in and out
const on = (t, t0, t1, rise = 0.25, fall = rise) => ease.io(clamp((t - t0) / rise)) * (1 - ease.io(clamp((t - t1) / fall)));
// three knocks at t0, t0 + 0.32, t0 + 0.64 (where the knock sounds are): the fist back (1) and on the door (0)
const knocks = (t, t0) => (t > t0 - 0.32 && t < t0 + 0.64 ? Math.abs(Math.sin((t - t0) * Math.PI / 0.32)) : 0);
```

Recipes that worked (numbers from red_hood; start there and look):

- **Carrying** on the arm: `armR = [26, 26, 72]` (the elbow bent, the hand in front of the hip, clear of the
  skirt). The thing hangs from `fig.hands[1]` (section 8).
- **Reaching / handing over**: `[60, 15, 20]`. **Hands up in fright**: `[46, 64, 24]` and `[72, 24, 74]`, `lean: -9`.
- **Knocking**: `[104, 46, 50 + 32 * knocks(t, t0)]` seen from behind (the fist beside the head, where the lens
  sees it), or low and out `[42, 42, 20 + 24 * knocks(t, t0)]` when that hand holds something.
- **Bending to pick**: `lean: 14 * c, crouch: 0.15 * c, headPitch: 12 * c`, the free arm to `[36, 20, 10]`, with
  `c` an eased 0..1..0 that is held at 0 while the figure walks (walking while bent cuts the dress with the shins).
- **Sitting on a stool**: the way ends in front of the stool; then `{ sit: k, seat: stoolHeight, dz: -back * k }`,
  `k` eased over 0.6 s, `back` = how far behind the standing spot the stool is (0.5). Put a real stool there
  (`buildStool` in red_hood/props.js). A child in a skirt: `sitThigh: 55, sitKnee: 55` in the spec.
- **Lying in a bed** (the wolf): the figure stands ON the mattress (the group's y), then `{ sit: 1, seat:
  mattressTop - fig.group.position.y, lean: -58, dz: -0.25, legs: [[135, 93, 24], [128, 88, 24]], tucked: 'tail',
  armL: [76, 24, 22], armR: [76, 24, 22] }`: hips on the mattress, the body back on the pillow, knees up under the
  quilt, paws at its edge. Sitting up to talk: `lean: -20`, `seat` + 0.45, legs `[[88, 83, 0], [84, 80, 0]]`. A
  quilt card in front hides the legs.
- **A hug**: both step in (`dz: 0.14, dx: -0.24`), lean to each other (8 and 12), arms round (`[72, -2, 24]` /
  `[80, 2, 14]`; bring `out` in only once the arm is up), heads turned aside (`headYaw` -30 / 34) so faces do not cut.
- **Getting into bed**: a hop with `facing: true` up and back over the bed's side, ending at `y` = the mattress.
- **A leap out, a dive**: `hop` on the way plus `leap`; for a dive add `lean: 58 * k` and trailing `legs`.

---

## 8. Things in the hands, and furniture to sit on

`fig.hands[i]` is a group at the middle of the hand whose frame HANGS PLUMB whatever the arm does, turned out by
`carryYaw`. Add a prop's group to it and it hangs like a carried thing; a `rotation.y` on the prop's group turns it
further (red_hood's basket: 20 deg more, so it hangs fore and aft beside her skirt).

Build props with the same kit so they match the cast. Examples in `tales/red_hood/props.js`: `buildBasket` (an open
tub `K.tube` with `capBottom`, a handle bent from a strip of five facets with `K.sheet`, the bread, bottle and apple
as little tubes; its origin at the handle's top), `buildBouquet` (five flower cards turned round the bunch and
leaning out of it, fanned away from the arm that holds it: never one flat card), `buildStool` (a stump: one tube
with a printed top).

- The hips drop up to 0.09 model units in every step, and a posed arm keeps a fifth of the swing: a hanging thing
  dips about 0.12 model units and swings toward the legs. Give it that much clear of the ground and of the lifted
  shoe, and keep its top below a skirt's hem wherever it is under the skirt in plan.
- `tools/native/cast/held.py TALE NAME T0 T1` prints how low it comes and every clip while it is carried. Scan the whole time
  it is held, bends and hand-overs included.
- `fig.clips()` ignores a held thing against the forearm that holds it and held things against each other;
  everything else counts (a basket through a skirt is reported).

---

## 9. A NEW body plan from the same pieces

Use the builders as they are whenever you can (section 12). When a character is not a biped with a person's head or
a muzzle, write a small builder in the tale's folder from the same primitives, so it matches.

**The primitives** (`const K = paperKit(H, { T: 0.028, ppu: 240, seed })`; one kit per character):

- `K.tube(name, rings, { parent, paint, tint, capTop, capBottom, sides, lift, round, inside, x, y, z, rx, ry, rz,
  materials, thick, k })`: rings from the bottom up, `[y, halfWidth, halfDepth, chamfer, x, z, frontChamfer]`.
  A tube along another axis is the same tube laid over: with `rx: rad(90)` the ring "heights" run FORWARD and a
  ring is `[z, halfWidth, halfHeight, chamfer, 0, -centreHeight]` (the animal's head and jaw). `sides` keeps only
  some of the eight sides (a hood open at the front: `sides: (i) => (i < 3 ? ['r', 'br', 'b', 'bl', 'l'] : null)`).
  `inside` = the colour inside an open end. `materials: other.material` shares one print between mirrored limbs.
  `lift`: ring heights are measured from that far below the parent (a garment's from the ground: `lift: rig.hipY`).
- `K.sheet(name, facets, opts)` with `facet([v0, v1, v2, ...], { cut: [...] })`: any folded sheet from flat polygons
  in space (`THREE.Vector3` corners, counter-clockwise seen from outside; `cut[i]` is for the edge from corner i to
  the next: true = a cut edge, false = a fold). Ears, a strip handle, a wing, a fin (see the ears in animal.js and
  the basket's handle in red_hood/props.js).
- `K.card(K.piece((c, ink) => { ... }, w, h, name, { layer: { depth } }), { parent, x, y, z, rx, ry, rz, tint, thick,
  back, holes, rim })`: a drawn, cut card. In `draw`, x is centred and y runs up from 0; `c.fillStyle = ink(colour)`
  starts a new cut layer (a lip and a shadow), `ink(colour, 'print')` is flat ink on the layer below; the outline
  of everything drawn is the cut. `back: false` when the card lies on a sheet. `tint` = its main colour.
  Drawing helpers: `blob(c, pts)` a smooth closed shape, `sym(half)` mirrors a right half, `ribbon(c, pts, w0, w1)`
  a tapered strip, `line(c, ink, colour, w, pts)` a printed stroke, `D2.ell(c, x, y, rx, ry)`, `D2.rect`.
- `K.faces(names, (name) => K.piece(...), { parent, name, ... })`: replacement cards, one showing (`.show(name)`).
- `K.seat(sheetMesh, (f) => f.side === 'br' && f.i === 1)`: a group lying ON a facet; cards put there are glued on
  (an eye on a slope, a patch).
- `K.glue(K.slot(), a, b)`: a real glued joint: the clip check skips the pair. Glue ONLY real joints.
- `pivot(parent, x, y, z, name)`: a joint. Everything that moves hangs on one.

**The shape of a builder** (person.js and animal.js are two examples of exactly this):

1. a rig: a root `THREE.Group` scaled to `height / 2`, a pivot for every joint, and `pose(p)` that sets rotations
   from `p` and returns `{ lean, sway, twist, q, env }`. For anything two-legged reuse `makeRig`. For other
   skeletons copy its structure (root -> hop -> body; legs on `hop`, not on the body) and reuse
   `gaitAt(s, D, { L, step, lift })`: for ONE PAIR of legs it gives, after `s` of a way `D` long (same units as the
   leg's length `L`), each foot (`feet[i] = { z ahead of the hip, y, pitch }`) and the hip's height, with the feet
   planted and a stand at both ends;
2. parts on the pivots (`K.tube`, `K.sheet`, `K.card`; `buildLegs` / `buildArms` if they fit);
3. a face: `K.faces` cards for a flat face, or eye cards and a hinged jaw or beak;
4. `return figureApi({ K, R, S, name, worn, extras, face, names, points, onFace, onPose, onWear })`, where `R` has
   at least `{ group, pose, head, hands, hipY }` (`hands` may be `[]`), `S.height` is set, `names` are the face
   names, `face` is a `K.faces` set or null, and `points` are four points of the face in the HEAD pivot's own
   coordinates. Then the staging, the speaker check and all the tools work unchanged.

The least a builder is (a shape to start from, not tested code):

```js
import * as THREE from 'three';
import { paperKit, pivot, rad } from '../../cast/paper.js';
import { garment } from '../../cast/parts.js';
import { figureApi } from '../../cast/person.js';

export function buildHen(H, S) {                       // S: { name, height, seed, color, faces }
  const K = paperKit(H, { T: 0.028, ppu: 240, seed: S.seed }), n = S.name;
  const g = new THREE.Group(); g.name = n; g.scale.setScalar(S.height / 2);
  const hop = pivot(g, 0, 0, 0, `${n} hop`), body = pivot(hop, 0, 0.9, 0, `${n} body`), head = pivot(body, 0, 0.55, 0.4, `${n} head`);
  K.tube(`${n} body`, [[-0.55, 0.16, 0.2, 0.07], [-0.2, 0.4, 0.42, 0.16], [0.3, 0.38, 0.4, 0.15], [0.6, 0.16, 0.2, 0.07]],
    { parent: body, rx: rad(90), capTop: true, capBottom: true, tint: S.color, paint: garment({ color: S.color }) });
  // ... a head tube on `head`, a beak (the lower half on its own pivot), wings on shoulder pivots, legs on `hop`
  const pose = (p = {}) => {
    hop.position.set((p.dx ?? 0) / g.scale.x, (p.y ?? 0) / g.scale.x, (p.dz ?? 0) / g.scale.x);
    body.rotation.x = rad(p.lean ?? 0); head.rotation.set(rad(p.headPitch ?? 0), rad(p.headYaw ?? 0), 0);
    // p.gait -> gaitAt(p.gait.s / g.scale.x, p.gait.total / g.scale.x, { L, step, lift }) -> the legs, the body's height
    return { lean: p.lean ?? 0, sway: 0, twist: 0, q: 0, env: 0 };
  };
  const R = { group: g, hop, head, hands: [], hipY: 0.9, pose };
  return figureApi({ K, R, S, name: n, worn: {}, extras: {}, face: null, names: S.faces || ['normal'],
    points: [[0, 0.12, 0.2], [-0.1, 0.16, 0.14], [0.1, 0.16, 0.14], [0, 0.02, 0.3]] });
}
```

Sketches for the plans the other tales need (none of these is built yet: build, look at the turnaround, adjust):

- **Four legs** (lion, donkey, ox, horse, deer, sheep, unicorn, a dog, cat or pig on all fours, a turtle): the trunk
  is ONE tube laid along z (4 or 5 rings from rump to chest). Hind and fore legs are two pairs on `hop`, at the rump
  and at the shoulders, each leg thigh -> shin -> hoof on pivots (three short tubes, as `buildLegs` makes them).
  Walk: `gaitAt` once for the hind pair and once for the fore pair with the two feet swapped (diagonal legs move
  together: a trot, which also starts and ends standing square); the trunk's two ends follow the two `hip` heights.
  The head is animal.js's recipe (skull, muzzle, jaw, eyes on the slopes, V-fold ears) on a neck pivot at the top
  of the chest. A mane is a strip of tufts folded along the neck (`K.sheet`), horns and antlers are V folds, a tail
  is the spindle tube or a tuft on a thin one. A turtle's shell is a low dome tube with a printed pattern.
- **Birds** (hen, rooster, chick, duck, goose, swan, crane, magpie, sparrow): an egg of a body laid along z, the
  tail end up; the neck one to three short tubes on pivots (a swan's S, a crane's long neck); a small head tube
  with a beak of two little tubes, the lower one on a hinge that opens with the voice like the jaw; eye cards on
  `K.seat`s on the head's sides; each wing a folded sheet of two or three facets on a shoulder pivot (it flaps about
  the crease); two thin legs on hip pivots with flat three-toed feet (a card folded forward), walked by `gaitAt`
  with short steps and the head nodding with `q`. Comb, wattle and tail feathers are cards folded in a V. A duck
  on water has no legs to show: the body bobs.
- **Frogs and toads**: a squat wide tube whose front IS the head; the mouth is the whole lower front on a hinge at
  the back; two eye domes on top (little capped tubes with eye cards on their fronts); long hind legs of three
  tubes folded beside the body (a hop = `leap`: they straighten and fold again), small fore legs.
- **Fish, a mermaid's tail**: a tube along its length, tapering to the tail in two or three segments on pivots; it
  swims by a wave of yaw down the segments; fins are folded cards. A mermaid is a person's upper half (reuse
  `makeRig`, `buildArms`, `buildHead`, the face; build no legs) with the tail hung on the pelvis.
- **Insects** (ant, grasshopper): two or three little tubes along z (head, thorax, abdomen), six legs each a strip
  folded at the knee (`K.sheet`, two facets) on a hip pivot, moving in alternate threes; antennae thin folded
  strips; a face card on the head's flat front.
- **Toys and things with faces** (a car, a nutcracker, a gingerbread man, a mirror, a cloud): a nutcracker is a
  person spec with boxy rings (small chamfers) and a hinged jaw; a gingerbread man is one thick cut card with
  replacement faces, kept from turning edge-on by the staging (or two crossed); a car is a tube laid along z with
  capped ends, wheels as short tubes on axle pivots turned by the distance driven (`angle = s / r`), a face on the
  windscreen (`K.seat` + `K.faces`); a cloud is two or three crossed cards with a face card.

Match the rest of the cast: card thickness `T: 0.028`, `ppu: 240`, a chamfer of a third to a half of the smaller
half-size, dark eyes `#2b1a12` with a white glint, printed cheeks, a seed of its own, and never a single flat card
that can turn edge-on to the lens.

### Adding to a figure (no change to the library)

A finished figure is a tree of pivots you can hang more paper on, with a kit of your own:

```js
const fig = buildPerson(H, spec), K = paperKit(H, { seed: spec.seed + 50 }), { w, d, h } = spec.head;
// a crown: the head pivot's origin is the neck joint and y runs up to the top of the head (h). Near the top the head
// has narrowed to about 0.55 w by 0.6 d, its centre 0.1 d forward: start just outside that and adjust by eye
K.tube('queen crown', [[0.97 * h, 0.6 * w, 0.64 * d, 0.05, 0, 0.1 * d], [0.97 * h + 0.15, 0.72 * w, 0.76 * d, 0.06, 0, 0.1 * d]],
  { parent: fig.head, tint: GOLD, inside: shade(GOLD, -0.3), paint: garment({ color: GOLD }) });
```

(A shape to start from: look at it, and run `fig.clips()` through the tools, before trusting the numbers.)

`fig.head` (the head), `fig.rig.pelvis` (the body: its origin is at the hips, so pass `lift: fig.rig.hipY` to give
ring heights from the ground), `fig.rig.arms / elbows / hands / legs / knees / feet / tail`, `fig.extras` (what the
builder made besides the body: `hat`, `feather`, `bun`, `glasses`; the animal's `ears`, `jaw`, `tongue`).
`fig.clips()` checks whatever hangs in the figure's group, yours included. To show and hide your part with
`fig.wear`, wrap `fig.wear` in the tale's figure file.

---

## 10. Looking (the only real test)

The checks prove nothing broke; whether it is GOOD is judged by eye. Run from the repo root with the project's
venv, ONE Playwright tool at a time.

```sh
T=tools/native/cast

# "before" stills, BEFORE touching the cast; the same command later for the "after" folder
build/native_venv/bin/python tools/native/shoot.py TALE --size 1180x820 --ss 2 --out BEFORE_DIR n01@13.0 n02@27.4 ...
build/native_venv/bin/python $T/pairs.py BEFORE_DIR AFTER_DIR OUT_PREFIX          # before | after, four pairs a sheet

# turnarounds: every figure at rest, and once more wearing everything -> OUT_DIR/turn_<row>.png
# (six views: front, both three-quarters, profile, back three-quarter, back)
build/native_venv/bin/python $T/turn.py TALE OUT_DIR --at X,Z --t SEC
# ... or rows of your own: poses, faces, several figures in one picture (copy rows.example.json and change it)
build/native_venv/bin/python $T/turn.py TALE OUT_DIR --rows my_rows.json --at SPOT+DX,DZ --t SEC [row ...]

# motion tiles through the film's own lens, and every clip met on the way -> OUT_DIR/film_<name>.jpg
build/native_venv/bin/python $T/film.py TALE OUT_DIR walk:57:64 knock:165:170 --fps 8 --cols 8
# the whole film played from 0 with no pictures: every clip, and the page errors (then 12 fps over each fast action)
build/native_venv/bin/python $T/film.py TALE OUT_DIR all:0:DURATION --fps 2 --noimg

# one figure, a lens that goes with it: is the walk a walk? are the feet planted? do the arms swing?
build/native_venv/bin/python $T/follow.py TALE OUT.jpg WHO T0 T1 --fps 8 --side 90

# a carried thing: how low it comes, and the clips while it is carried
build/native_venv/bin/python $T/held.py TALE basket T0 T1 --fps 4
```

What red_hood ran (its turnaround spot is clear ground near the home door; 23 s is when the basket is full):

```sh
build/native_venv/bin/python $T/turn.py red_hood artifacts/native/red_hood/fable_trial --rows $T/rows.example.json --at HD+3.2,5 --t 23
build/native_venv/bin/python $T/film.py red_hood artifacts/native/red_hood/fable_trial hood:57.0:64.0 wolf:150.0:158.0 --fps 8 --cols 8 --prefix walk
build/native_venv/bin/python $T/follow.py red_hood artifacts/native/red_hood/fable_trial/walk_hood_side.jpg hood 57.6 62.6 --cols 10
```

`--at` is where the turnaround stands: stage `x,z`, or one of the tale's `__tale.spots` plus an offset. `--t` is the
film time the page is held at: which sets are up, what is in the hands. A row may carry its own `"t"`.

**Hooks the tools need in the tale's `tale.js`** (in `D.attach(H, { ..., expose: { ... } })`). Every tale has `seek`
and most have `still`, `clips` and `spots`; `still.cast` (the `posed` function), `where` and `cast` are red_hood's
additions. Copy them from `tales/red_hood/tale.js`:

```js
let still = null;
// review only: put figures where the review wants them, in any pose and face
const posed = (spec) => { for (const [k, o] of Object.entries(spec)) { const f = cast[k]; if (!f) continue;
  f.group.visible = o.visible !== false; if (o.at) f.group.position.set(o.at[0], o.y ?? 0, o.at[1]);
  if (o.yaw != null) f.group.rotation.y = o.yaw * Math.PI / 180;
  for (const [part, on] of Object.entries(o.wear || {})) f.wear(part, on);
  if (o.face) f.setFace(o.face, !!o.open, o.level ?? 1); if (o.pose) f.pose(o.pose); } };
// in the hooks:  update(t, dt) { film.update(still ? (still.t ?? 1) : t, dt); if (still && still.cast) posed(still.cast); ... }
// in expose:
still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
where: (k) => { const g = cast[k].group; return { at: [g.position.x, g.position.z], y: g.position.y, yaw: g.rotation.y * 180 / Math.PI, visible: g.visible }; },
cast: () => Object.fromEntries(Object.entries(cast).map(([k, f]) => [k, { height: f.spec.height, faces: f.faces, wear: f.wearables }])),
clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [k, v] of Object.entries(cast)) if (v.group.visible) o[k] = v.clips().map(f); return o; },
spots: film.spots,
```

(`cast` here is the tale's `{ name: figure }` table.) `__tale.still({ t, cam, cast })` holds the film at `t`, with a
lens of your own (`cam: { at: [x, y, z], yaw, pitch, dist, band }`) and figures posed by hand (`cast: { name: { at:
[x, z], y, yaw, face, open, wear, pose, visible } }`, applied after the film's own update). It is cheap at any
time, because the staging is a pure function of `t`; `seek(t)` plays from 0 and gets slow late in a film.
`window.__papercraft.scene` is there when a scratch script must measure something (`getObjectByName`).

**What to look for**

- Turnarounds: all six views of every figure, and of every pose the tale uses (walk, run, sit, lie, hug, carry).
  Does each read at a glance? Any card edge-on? Any hollow end showing where it should not?
- Clips: `through` = one card passes through another; `overlap` = closer than their thickness (it will flicker).
  Aim for none. A 2 fps scan misses a one-frame graze: rescan every knock, hop, reach and hand-over at 12 fps.
- Walk tiles: feet planted, the body facing where it goes, arms swinging, no hop, no sway; a floor-length skirt
  glides on small steps.
- Every expression the tale uses, in the shot that uses it. Mouths open on the loud syllables.
- Then the project's own checks: `build/native_venv/bin/python tools/native/check_lines.py TALE --source
  ~/projects/2026/patjuk-game` (exit 0), `tools/native/gpu_mem.py TALE`, `tools/native/sheets.py TALE lines` and
  look at the lines sheet tile by tile; then the "after" stills beside the "before".

---

## 11. Keeping a tale's old staging calls working

Each tale has its own cast code and its own pose keys. In red_hood the factory kept its name and its exports
(`buildFigure(H, spec)`, `CAST`, `HUMAN_FACES`, `WOLF_FACES`) and the figure kept its members (`group`, `hands`,
`setFace`, `wear`, `pose`, `headPoint`, `clips`) and its face names, so `tale.js` changed only for the review hooks
and two stools, and the staging changed only where it used to do the body's work itself:

| the old staging did | now |
|---|---|
| `y: bob`, `step: sin(phase)`, arm swing from the phase | `gait: { s: w.dist, total: w.total, T: w.T, run: w.run }` (the way reports distance: four fields added to what its `at(t)` returns) |
| `lie: deg` (the whole card tipped back) | `sit` / `recline` + `seat` + `lean` + `legs` + `tucked` |
| sinking `y` to sit | `sit: k, seat: h, dz: -back * k` and a stool under it |
| `armL: [swing, out]` set inside `if (t > a && t < b)` | `[swing, out, bend]` eased with `armTo` and `on` |
| `speakerPoint` from hard-coded head points | `fig.speakerPoints()` |
| `setFace(name, open)` | the same, plus `level` so a jaw follows the voice |
| a hop = `y` only | `leap: k` (the body tucks) while the way lifts the group |
| a figure snapping round to face its target | the way turns it in over 0.35 s; `via` round furniture; `facing: true` for a hop back |

If a tale's old face names differ from `PERSON_FACES`', keep the tale's names: give them as `looks` in the spec
(`looks: { glad: PERSON_FACES.happy }`), so the staging's face tracks stay as they are.

Keep on-stage heights close to the old figures' so doors, beds and tables still fit. Change a way only where the
new body shows a fault the flat card hid (walking through a table, a hop that crosses the bed's corner, an arm too
short to reach), make the smallest change, and list it in your report.

---

## 12. What the builders cover

**As they are (a spec only):** children, mothers and fathers, grannies and old men (beard, bald or short hair,
glasses, a stoop), farmers / hunters / millers / shoemakers (a hat with a band and a feather, coat, belt, boots),
anyone in a dress, an apron, a shawl, a capelet, a hooded cape, a nightgown and cap; small people (elves, dwarfs: a
small `height`); a standing animal with a muzzle and pointed ears (wolf, fox, a cat or dog with pricked ears), long
ears (rabbit), with or without fangs, with or without a tail, dressed or not.

**With a small addition** (hung on the figure from the tale's folder as in section 9, or better as a new option
here, 5 to 20 lines): crowns, a witch's pointed hat, a stocking cap, a veil; long loose hair or a ponytail below
the head; a long cloak open at the front (pass `sides` through to the body tube); wings on a fairy's back (a
folded sheet on the pelvis); round or floppy ears, a pig's snout and curly tail, dot eyes for a gentle animal,
whiskers; a nutcracker's hinged jaw on a person.

**A new body plan** (section 9): four-legged walkers (lion, donkey, ox, horse, deer, sheep, unicorn, cats, dogs and
pigs on all fours, a turtle), birds (hen, rooster, chick, duck, goose, swan, crane, magpie, sparrow), frogs and
toads, fish and mermaid tails, snakes, insects (ant, grasshopper), and things with faces (cars, a mirror, a cloud,
a gingerbread man).

---

## 13. Pitfalls that cost time

- **The legs hang from `hop`, not from the pelvis.** Lean, twist and sway move the body over legs that stay put.
  Past about 20 deg of lean or 26 deg of twist the body leaves its legs: crouch as well, or step.
- **`seat` is measured from the figure's origin**, in stage units. A figure standing on a bed has its origin on the
  mattress: `seat: top - fig.group.position.y`.
- **Skirts.** A thigh under a skirt stops at 40 deg; a floor-length skirt leans about its hem. A leaning cone dips
  at the front: whatever hangs in front of the skirt (a basket) meets the hem.
- **Short legs run early.** Speed over step length decides walk or run: a child with short legs breaks into a run
  at walking speeds unless `step` is longer and `runAt` higher (hood: `step: 1.15, runAt: 4.4`).
- **A big head is in the way of the arms.** Raised arms move outward by `raiseOut`; a hand with a prop stays below
  the chin or out to the side; a hug turns the heads aside. A hat brim or a hood's trim needs `plateTop` lowered so
  the face card stays under it.
- **Hops must clear what they cross** (the bed's side, the window's sill): look at the tiles. A hop back needs
  `facing: true`, or the figure spins round to face its travel.
- **A carried thing dips with every step and deepest in a bend.** Bend less, or carry higher; and do not bend while
  walking.
- **A flat thing in a 3D hand is a sliver from somewhere.** Build held props as small folded models or several
  cards turned round an axis.
- **Glue only real joints.** `K.glue` hides the pair from the clip check; over-gluing hides real faults.
- **Ease every arm pose.** A pose set inside `if (t > a && t < b)` pops. Blend with `armTo` and `on`.
- **A long dress lying down shows its hollow cone.** Cap its bottom (`capBottom`) or keep a quilt over it.
- **Knees fold to about 98 deg** (`kneeMax`): deeper `legs` overrides cut the shin into the thigh.
- **Prints cost memory.** Every sheet and every face card is a print: red_hood went from 470 MB of GPU memory with
  the old cast to 548 MB with the new one (five figures, two stools, a basket). List only the faces used, share
  `materials` between mirrored parts, and leave `ppu` alone unless the lens never comes close.
- **A wrong face name fails at build** ("cast: X has no look ..."): the page does not load. Read the console.
- **A trailing `//` comment inside a one-line block swallows the rest of the line** ("Unexpected end of input").
  Write acting blocks on several lines, and run `node --check file.js` after every edit.
- **`still()` vs `seek()`**: use `still({ t })` for anything late in the film; `seek` replays from 0.
- **`__tale.timeline.byId` is not on the page**: read line times from `__tale.timeline.lines` (`id, t0, t1, segs`).
- **One Playwright tool at a time.** Headless Chromes with `--user-data-dir=runs/_prof/...` belong to other agents:
  never kill them. Kill only your own, by PID.
- **`check_lines` failing on `script` alone is not your cast**: that test compares `script.json` with the source
  repo and `tools/native/cuts/<tale>.json`. Report it; edit neither.
