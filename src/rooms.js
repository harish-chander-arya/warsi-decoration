export const rooms=[
 ['Living room','Living',0,-5.9,5.4],
 ['Entrance and hallway','Hall',0,-1.7,3],
 ['Dining room','Dining',0,1.95,4.3],
 ['Modular kitchen','Kitchen',0,6.35,4.5],
 ['Master bedroom','Master',1,-4.8,6],
 ['Guest bedroom','Guest',1,.65,4.9],
 ['Home office','Office',1,5.35,4.5],
].map(([name,short,floor,x,width],id)=>({name,short,floor,x,width,id,
 ceiling:[
 'gypsum pop false floral wood pvc','false gypsum pop wood','floral pop gypsum false wood',
 'pvc gypsum grid wood','pop gypsum pvc floral wood','pvc false pop gypsum','grid pvc gypsum wood'
 ][id].split(' '),
 wall:[
 'moulding wallpaper panels walls screens frames punning','frames walls moulding wallpaper punning panels',
 'moulding panels wallpaper screens frames','panels punning screens','wallpaper panels moulding walls screens',
 'panels wallpaper punning moulding','partitions screens panels walls punning'
 ][id].split(' ')
}));