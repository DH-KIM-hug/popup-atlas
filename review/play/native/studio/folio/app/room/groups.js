// The read-aloud library's home.js ROWS and tales/catalog.js share these IDs.
// An animal or princess can appear with both its friends and its home country.
const original=['red_car','kkultteok','witch_candy','unicorn']
const aesop=['frog','rabbit','sun_wind','lion_mouse','fox_crane','ant_grasshopper']
const korean=['patjuk','sunmoon','kongjwi','heungbu','magpie','magic_jar','byeoljubu']
const christmas=['nutcracker','night_before','gingerbread','elves_shoemaker']
const princess=['cinderella','snow_white','little_mermaid','beauty_beast','princess_pea','rapunzel','frog_prince','sleeping_beauty']
const animals=['three_pigs','rabbit','goldilocks','bremen','ugly_duckling','wolf_goats','red_hen','magpie','byeoljubu',...aesop.filter(id=>id!=='rabbit')]
const world=['red_hood','three_pigs','turnip','goldilocks','bremen','ugly_duckling','wolf_goats','hansel','red_hen',...princess]
export const collections=[
 ['original','창작 동화',original],
 ['animal','동물 이야기',animals],
 ['christmas','크리스마스',christmas],
 ['princess','공주',princess],
 ['korean','우리나라 옛이야기',korean],
 ['world','세계 옛이야기',world]
]
