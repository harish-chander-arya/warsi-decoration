const bedroom=['Custom POP ceiling designs','PVC ceiling panels','Wallpaper','Decorative wall finishes'];
export const rooms=[
 ['Living room','Living',0,-5.9,5.4,19,9,['Gypsum false ceiling','Decorative POP ceiling','Wall moulding','Feature walls and wallpaper']],
 ['Entrance and hallway','Hall',0,-1.7,3,6,12,['Decorative moulding','Wallpaper','Patra finishes','False ceiling designs']],
 ['Dining room','Dining',0,1.95,4.3,22,7,['Decorative ceiling patterns','Moulding','Integrated ceiling lighting concepts']],
 ['Modular kitchen','Kitchen',0,6.35,4.5,20,21,['PVC ceiling','Gypsum ceiling','Wall panel finishes']],
 ['Master bedroom','Master',1,-4.8,6,8,23,bedroom],
 ['Guest bedroom','Guest',1,.65,4.9,13,24,bedroom],
 ['Home office','Office',1,5.35,4.5,7,12,['Grid ceiling','Partitions','PVC panels','Decorative wall finishes']]
].map(([name,short,floor,x,width,a,b,services],id)=>({name,short,floor,x,width,photos:[a,b],services,id}));
