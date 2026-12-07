// The Quiet Meridian: chart data for one unmapped sector.
export const SECTOR = { w: 2600, h: 1700 };
export const PLANETS = [
  { id:'thalassa', name:'Thalassa', kind:'Ocean world', x:520, y:520, r:120, c1:'#57e6d9', c2:'#0b4f8a', site:'Tideglass Landing', he3:34, find:'Bioluminescent reef rings the equator' },
  { id:'cinder', name:'Cinder Veil', kind:'Volcanic world', x:1250, y:380, r:92, c1:'#ffb35c', c2:'#7a1e12', site:'Ashfall Landing', he3:26, find:'Obsidian spires hum at dawn' },
  { id:'sylva', name:'Sylvaris', kind:'Jungle world', x:1980, y:640, r:108, c1:'#9be15d', c2:'#14532d', site:'Canopy Landing', he3:30, find:'A ruin sleeps under the canopy' },
  { id:'pale', name:'Pale Choir', kind:'Ice world', x:820, y:1180, r:84, c1:'#e8f6ff', c2:'#5b7fa6', site:'Frostbell Landing', he3:22, find:'Ice bells ring in the wind' },
  { id:'ember', name:'Ember Drift', kind:'Desert world', x:1620, y:1240, r:98, c1:'#ffd27d', c2:'#9a4a12', site:'Duneglass Landing', he3:28, find:'Glass dunes mirror the stars' },
  { id:'violet', name:'Violetta', kind:'Crystal world', x:2280, y:1280, r:76, c1:'#d8a7ff', c2:'#4c1d95', site:'Prism Landing', he3:40, find:'Crystal fields sing in chords' },
];
export function seededStars(n){const out=[];let s=1234567;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};for(let i=0;i<n;i++)out.push({x:rnd()*SECTOR.w,y:rnd()*SECTOR.h,r:rnd()*1.8+0.4,tw:rnd()*6.28});return out}
