// Where a spread is seen from, in degrees. Positive azimuth stands to
// the reader's right. Elevation, when specified, is measured from level.
// The keys follow the printed sets rather than an alternating page number.
// Optional last entries offset the aim in fractions of the spread
// (right and up) and set a fixed camera distance relative to that spread.
// A locked zero is intentional for apertures, reflections and silhouettes.
import {V,sin,cos,pi,mix} from './paper.js?v=tales29'
const lane={
  frog_bg_pond_v2:[-5,22],frog_lb_pond_night:[-5,22],
  frog_bg_meadow_v2:[-8,19],frog_lb_meadow_sun:[-9,15],
  gb_bg_evening_hill:[-9,18],gb_bg_evening_hill_lb:[-9,18],
  mg_bg_night:[-8,16],mg2_bg_porch_v2:[-11,16],mg2_bg_dawn_v2:[-11,16],
  gl_lb_forest_dawn:[-15,16],gl_lb_door_dusk:[7,15],
  cf4_cut_hug_bg:[-14,20],mg_bg_belltower:[-6,14],
  br_bg_mill_v2:[-3,13],br_bg_road_v2:[-6,16],br_bg_wall:[-7,10],
  br_bg_roof:[-8,10],br_bg_meadow_v2:[-14,12],br2_bg_walk:[-10,13],
  br_lb_window_glow_v3:[-4,12],br_bg_morning_v2:[13,15]
}
const views={
  // ant_grasshopper
  'ag_bg_summer_v2':[23,26],
  'ag_bg_ant_eye':[-7],
  'ag_bg_leafstage_v2':[10],
  'ag_bg_autumn_v2':[18,24],
  'ag_lb_snow_dusk':[12,20],
  'ag_bg_door':[0],
  'ag_bg_cellar':[-12,17],
  'ag_lb_cellar_lamp_glow':[-12,17],
  'ag_bg_spring':[-22,24],
  // beauty_beast
  'bb_bg_cottage':[-11],
  'bb_bg_cottage_front':[22,21],
  'bb_bg_snow_forest_lb_glow':[-19,23],
  'bb_bg_dining_v2':[13],
  'bb_bg_garden_v2':[-20,23],
  'bb_bg_room_v2':[-10],
  'bb_bg_garden_bloom_v2':[-16,20],
  // bremen
  'br_bg_mill_v2':[8],
  'br_bg_road_v2':[-19,21],
  'br_bg_wall':[-6],
  'br_bg_roof':[-15,16],
  'br_bg_meadow_v2':[-22,25],
  'br2_bg_walk':[-24,19],
  'br_lb_window_glow_v3':[0],
  'br_bg_house_pov':[0],
  'br_lb_house_burst':[0],
  'br_bg_table_v2':[12],
  'br_bg_darkroom':[6],
  'br_bg_forest_night':[17,21],
  'br_bg_morning_v2':[21,23],
  // byeoljubu
  'bj_bg_chamber':[-16,13],
  'bj_bg_hall':[-14,12],
  'bj_bg_shore_day':[24,27,0,0,1.06],
  'bj_bg_forest':[22,22],
  'bj_bg_forest~east':[18,19],
  'bj_bg_shore_dusk':[21,27,0,0,1.072],
  'bj_bg_dive':[13,17],
  'bj_bg_gate':[-20,14],
  'bj_bg_shore_morning':[-21,21,0,0,1.075],
  'bj_bg_chamber_bright':[-14,12],
  // cinderella
  'cd2_bg_kitchen_v2':[12],
  'cd2_bg_parlor_v2':[-8],
  'cd2_bg_kitchen_night_v2':[9],
  'cd2_bg_garden_v2':[-21,20],
  'cd2_bg_ballroom_v2':[12,15],
  'cd2_bg_stairs_lb_glow':[0],
  // elves_shoemaker
  'es_bg_shop_evening':[-16,20,0,0,1.04],
  'es_bg_shop_morning':[11],
  'es_bg_shop_day':[17,18],
  'es_bg_shop_night_lb':[-9],
  'es_bg_shop_night':[-8],
  'es_bg_shop_xmas':[12],
  // fox_crane
  'fc_bg_forest_v2':[21,24],
  'fc_bg_fox_den':[-14],
  'fc_bg_pondhouse_v2':[6],
  'fc_lb_pondhouse_dusk':[7],
  'fc_bg_crane_room_v2':[11],
  'fc_bg_fox_den~split':[0],
  'fc_bg_feast_day_v3':[-17,20],
  'fc_lb_feast_night':[-17,20],
  // frog
  'frog_bg_pond_v2':[-7],
  'frog_bg_meadow_v2':[19,26],
  'frog_lb_meadow_sun':[19,26],
  'frog_lb_pond_night':[6],
  // frog_prince
  'fp_bg_yard_v2':[19,24],
  'fp_bg_pond_v2':[-8],
  'fp_bg_dining_v3':[14,17],
  'fp_bg_room_night_lb':[-8],
  'fp_bg_room_v2':[-8],
  // gingerbread
  'gb_bg_kitchen':[9],
  'gb_bg_yard_snow':[-21,24],
  'gb_bg_barn':[-18,20],
  'gb_bg_field':[-23,23],
  'gb_bg_pasture':[-22,19],
  'gb_bg_pigpen_hill':[-16,21],
  'gb_bg_forest_edge':[-15,19],
  'gb_bg_evening_hill':[20,23],
  'gb_bg_evening_hill_lb':[20,23],
  // goldilocks
  'gl_bg_kitchen_v2':[-11],
  'gl_lb_forest_dawn':[-24,23],
  'gl_bg_door_v2':[0],
  'gl_bg_living':[13,18],
  'gl_bg_bed_side_v2':[-7],
  'gl_lb_door_dusk':[8],
  // hansel
  'hg_bg_house_night_v2':[10],
  'hg_bg_cottage_night_lb2':[-21,21],
  'hg_bg_trail':[-18,20],
  'hg_bg_cottage_v2':[-20,22],
  'hg_bg_glade':[22,24],
  'hg_bg_ground':[24,31],
  'hg_bg_house_lb':[-7],
  'hg_bg_roof':[6],
  'hg_bg_cage_v2':[10],
  'hg_bg_oven_v2':[-8],
  'hg_bg_river_v2':[-8],
  // heungbu
  'hb_bg_sky_spring_v2':[-7],
  'hb_bg_nolkitchen_v3':[13],
  'hb_bg_eaves':[9],
  'hb_bg_yard_v3b':[10],
  'hb_bg_sky_autumn':[22,19],
  'hb_bg_nol_eaves_v2':[-9],
  'hb_bg_nolyard_v2':[-11],
  'hb_bg_nolyard_ruin':[-11],
  'hb_bg_giwa_v2':[9],
  // kkultteok
  'cf4_bg_01_road':[-22,24],
  'cf4_bg_02_hill':[-19,27],
  'cf4_bg_03_chimney':[-16,19],
  'cf4_bg_04_door':[0],
  'cf4_bg_05_belt_v2':[12],
  'cf4_bg_06_press_v2':[10],
  'cf4_bg_07_button_v2':[-9],
  'cf4_bg_08_tank_room':[-13],
  'cf4_bg_09_bell_room':[-9],
  'cf4_bg_10_corner_close':[0],
  'cf4_bg_12_storm':[-14,20],
  'cf4_cut_hug_bg':[0],
  'cf4_bg_13_rain':[-18,24],
  'cf4_bg_14_soil_v2':[0],
  'cf4_bg_15_rainbow_v2':[-5],
  'cf4_bg_16_road_bloom':[-17,20],
  'cf4_bed_wide_bg':[0],
  // kongjwi
  'kj_bg_yard_v2':[9],
  'kj_bg_field_v2':[23,23],
  'kj_bg_jar_v2':[0],
  'kj_bg_jarbottom':[0],
  'kj_bg_mat_v2':[-17,22],
  'kj_bg_loom_v2':[12],
  'kj_bg_stream_v3':[0],
  'kj_bg_feast':[-11],
  'kj_bg_gate_v2':[0],
  'kj_bg_wedding':[10],
  // lion_mouse
  'lm_bg_savanna_v2':[22,23],
  'lm_bg_grass_v2':[15,17],
  'lm_lb_night_forest':[-17,20],
  'lm_lb_night_net':[-7,15],
  'lm_lb_morning_nosun':[21,24],
  // little_mermaid
  'mer_bg5_palace':[-18,13],
  'mer_bg5_night_sea_lb_glow':[-12,10],
  'mer_bg2_beach':[-23,20,0,0,1.065],
  'mer_bg5_witch':[17,14],
  'mer_bg5_steps':[14,13],
  'mer_bg5_garden':[23,21,0,0,1.04],
  'mer_bg5_deck':[-17,13],
  'mer_bg2_dawn_sea':[0],
  'mer_bg2_morning_sea':[-10,10],
  // magic_jar
  'mj_bg_field':[25,25],
  'mj_bg_pit_empty':[0],
  'mj_bg_jarfront_v2':[-18,23],
  'mj_bg_village_v2':[-21,23],
  'mj_bg_richgate':[-7],
  'mj_bg_hall':[11],
  'mj_bg_hallwide':[13],
  'mj_bg_feast_lb':[18,25],
  // magpie
  'mg2_bg_path_v2':[-19,23],
  'mg_bg_bigtree':[-7],
  'mg_bg_nest':[0],
  'mg_bg_night':[17,18],
  'mg2_bg_porch_v2':[19,20],
  'mg_bg_paperdoor':[-11],
  'mg_bg_moonnest':[0],
  'mg2_bg_belltower_night':[0],
  'mg2_bg_dawn_v2':[18,20],
  'mg_bg_belltower':[7],
  // night_before
  'nb_bg_living':[-17,20,0,0,1.03],
  'nb_bg_kids':[-6],
  'nb_bg_parents':[7],
  'nb_bg_parents_open':[7],
  'nb_bg_yard':[0],
  'nb_bg_living_tall':[-9],
  'nb_bg_sky_lb':[0],
  // nutcracker
  'nc_bg_party':[13],
  'nc_bg_table':[-9],
  'nc_bg_chair_evening':[6],
  'nc_bg_parlor_night':[-12],
  'nc_bg_floor_night':[10,19],
  'nc_bg_snow_lb':[4],
  'nc_bg_sweets':[-21,23],
  'nc_bg_morning':[10],
  // patjuk
  'scene_a_field':[23,26],
  'pj_bg_kitchen_v4b':[-12],
  'pj_bg_yard_v2':[9],
  'pj_lb_yard_moon':[4],
  // princess_pea
  'pp_bg_room_day_v2':[6],
  'pp_bg_gate_night_lb_glow':[0],
  'pp_bg_guest_day_v2':[-12],
  'pp_bg_guest_night_lb_glow':[-12],
  'pp_bg_yard_day_v2':[21,23],
  // rabbit
  'rab_bg_village_v2':[-21,22],
  'rab_bg_alley_v2':[-15,20],
  'rab_bg_stands_v2':[0],
  'rab_bg_start_v2':[-19,24],
  'rab_bg_hill_v2':[-24,28],
  'rab_bg_shade_v2':[-7],
  'rab_lb_dream':[0],
  'rab_bg_grass_low_v2':[-22,22],
  'rab_bg_stream_v2':[0],
  'rab_lb_dawn':[-6],
  'rab_bg_finish_v2':[-9],
  'rab_lb_party':[-11],
  // rapunzel
  'rp_bg_cottage':[11],
  'rp_bg_garden_night_lb_glow':[0],
  'rp_bg_forest_day_v2':[12,10],
  'rp_bg_room_v2':[-9],
  'rp_bg_forest_dusk_v2':[12,10],
  'rp_bg_field_v2':[-19,23],
  'rp_bg_forest_night_lb':[15,16],
  // red_hen
  'hen_bg_yard':[21,24],
  'hen_bg_field':[-10],
  'hen_bg_field_gold':[-11],
  'hen_bg_mill':[-16,20],
  'hen_bg_kitchen':[13],
  'hen_bg_kitchen_lb':[11],
  'hen_bg_yard_morning':[20,24],
  // sleeping_beauty
  'sb_bg_room_v2':[10],
  'sb_bg_hall_v2':[-13],
  'sb_bg_outside_v2':[21,19],
  'sb_bg_stairs':[-6],
  'sb_bg_tower':[9],
  'sb_bg_bedroom_v2':[0],
  'sb_bg_bedroom_night_lb':[0],
  'sb_bg_outside_v3':[-7],
  'sb_bg_kitchen_v2':[10],
  'sb_bg_chapel_v2':[-11],
  // snow_white
  'sw_bg_queen_room_v2':[12],
  'sw_bg_forest_v2':[-21,22],
  'sw_bg_house_front_v2':[11,17],
  'sw_bg_house_table2':[-9],
  'sw_bg_house_bed2':[0],
  'sw_bg_hill_v2':[-15,20],
  // sun_wind
  'sw_bg_sky':[0],
  'sw_bg_high_v2':[21,21],
  'sw_bg_field_v2':[-18,19],
  'sw_lb_field_wind2':[-18,19],
  'sw_lb_field_sun2':[-18,19],
  'sw_bg_stream_v2':[0],
  // sunmoon
  'sm_bg_cottage_v3b':[9],
  'sm_bg_kitchen':[-11],
  'sm_bg_hill_gold_v2':[14,22],
  'sm_bg_hill_dusk_v2':[13,21],
  'sm_bg_hill_night_v2':[13,21],
  'sm_bg_room2_lamp':[6],
  'sm_bg_door2_lamp':[0],
  'sm_bg_backyard2_night':[-5],
  'sm_lb_tree_moon':[0],
  'sm_bg_well_top_night':[0],
  'sm_lb_sky_rope':[0],
  'sm_lb_sorghum2':[19,23],
  'sm_bg_heaven_v2':[0],
  // three_pigs
  'tp_bg_meadow_v2':[26,31,0,-.008,1.07],
  'tp_bg_shop':[17,19],
  'tp_bg_strawlot_v2':[27,29,0,-.014,1.08],
  'tp_bg_woodlot_v2':[32,34,0,-.021,1.106],
  'tp_bg_bricklot_v3':[22,23],
  'tp_bg_brick_outv2':[12,19],
  'tp_bg_brick_in':[10],
  'tp_lb_brick_dusk_glow':[14,8],
  'tp_lb_hearth':[-15,19],
  'tp_bg_sunset':[14,8],
  'tp_lb_village_sunset_glow':[11,12],
  // turnip
  'tn_bg_garden_v2':[-9],
  'tn_bg_door_v2':[-7],
  'tn_bg_fence_v2':[-9],
  'tn_bg_barn_v3':[-9],
  'tn_bg_mouse_v2':[-6],
  'tn_lb_garden_dusk':[-9],
  'tn_bg_feast_v2':[-18,21],
  'tn_lb_feast_night':[-18,22],
  // ugly_duckling
  'ud_bg_nest2':[0],
  'ud_bg_pond_v2':[-6],
  'ud_bg_yard_v2':[24,25],
  'ud_bg_reeds':[-8],
  'ud_bg_swamp':[8],
  'ud_lb_swamp_dusk_glow':[8],
  'ud_bg_autumn_v2':[-23,24],
  'ud_lb_winter_moon':[-14,21],
  'ud_bg_cabin':[8],
  'ud_bg_spring_v2':[7],
  'ud_bg_reflect':[0],
  // unicorn
  'uc_bg2_hill':[-20,20],
  'uc_bg2_cloudland':[-7],
  'uc_bg2_night_forest':[16,19],
  'uc_bg2_waterfall':[0],
  'uc_bg2_dusk_road':[-19,20],
  'uc_bg2_moon_night':[-11,18],
  'uc_bed_wide':[0],
  // witch_candy
  'wc_bg_street':[-15,14],
  'wc_bg_shop_front':[-11,13],
  'wc_bg_kitchen':[14,18],
  'wc_bg_rooftops_lb':[-8],
  // wolf_goats
  'wg_bg_kitchen_v2':[12],
  'wg_bg_inside_door':[-9],
  'wg_bg_door_v2':[0],
  'wg_bg_house_v2':[10],
  'wg_bg_messy_v2':[9],
  'wg_bg_tree':[-18,21],
  'wg_lb_tree_sunset':[-18,21],
  'wg_lb_well_moon_glow':[0],
  'wg_bg_well_v2':[0],
  // red_car
  'rc_bg_room_v2':[-9],
  'rc_bg_yard_v2':[-19,23],
  'rc_bg_gate_v2':[0],
  'rc_bg_road_a_v3':[-12],
  'rc_bg_road_b_v3':[-10],
  'rc_bg_road_c_v3':[-11],
  'rc_bg_road_long_v3':[-6],
  'rc_bg_road_hill_v4':[-8],
  'rc_bg_playground_v2':[-10],
  'rc_bed_wide':[0],
  // red_hood
  'rh_bg_kitchen_v2':[-11],
  'rh_bg_door_v2':[0],
  'rh_bg_trail':[-24,23],
  'rh_bg_tree':[-13,18],
  'rh_bg_flowers':[25,32,0,-.012,1.067],
  'rh_bg_shortcut_lb':[0],
  'rh_bg_cottage_v2':[-10,14],
  'rh_bg_bed_v2':[0],
  'rh_bg_room_v3':[0],
  'rh_bg_table_v3':[10],
}
const rad=pi/180
function shot(id,plate,idx){
  // A return to a familiar room can be seen from another seat, but
  // neighbouring lines of the same performance must keep their axis.
  if(id==='three_pigs'){
    if(idx===5)return [-21,20]
    if(idx===6)return [-24,22]
  }
  if(id==='witch_candy'&&idx===8&&plate==='wc_bg_street')return [0] // choreography across the moon
  if(id==='witch_candy'&&idx===5)return [-14,19]
  if(id==='goldilocks'&&idx===4)return [13,19]
  if(id==='red_hood'&&idx===6&&plate==='rh_bg_trail')return [18,20]
  return views[plate]
}

// Blocking, recesses and cut lines are laid out on a reference elevation.
// Move the actual perspective camera only once everything has been pinned.
// The room, the props, the ground contacts and the shadows stay put.
export function frameSet(H,ctx,lens,reference,id){
  const {camera}=H,{target}=lens,{world,plate,idx,width}=ctx
  const data=world.root.userData
  const [bearing,down,shift=0,raise=0,dolly=1]=ctx.site&&lane[plate]||shot(id,plate,idx)
  data.reference=reference
  data.framing=bearing
  data.span=camera.position.z*.92
  if(bearing===0&&down==null)return
  const p=camera.position
  const dist=p.distanceTo(target),alpha=Math.atan2(p.x-target.x,p.z-target.z)
  const phi=Math.asin((p.y-target.y)/dist)
  const launch=data.arrival||0
  const heading=bearing*rad*(1-.24*launch)+Math.max(-.08,Math.min(.08,alpha))
  const pitch=down==null?phi:mix(down*rad,phi,launch)
  const radius=dist*mix(dolly,1,launch)
  target.x+=width*shift*(1-launch)
  target.y+=width*raise*(1-launch)
  p.set(radius*cos(pitch)*sin(heading),radius*sin(pitch),radius*cos(pitch)*cos(heading)).add(target)
  camera.lookAt(target)
  camera.updateMatrixWorld()
  lens.setFocus(...target.toArray())
  lens.fitShadow(lens.lights,target)
  alignGels(H)
}
export function alignGels(H){
  const {camera}=H,p=camera.position
  for(const m of H.scene.children){
    if(!m.visible||!m.name.startsWith('gel '))continue
    m.position.copy(p).add(camera.getWorldDirection(V()))
    m.quaternion.copy(camera.quaternion)
  }
}
