import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rooms } from './rooms.js';

const ivory=0xf1e5cc, stone=0xcaba9e, oak=0x955e3d, walnut=0x583828, brass=0xc79753,
 ink=0x262922, moss=0x656f4e, sage=0x969b7c, light=0xffde94, linen=0xfff8ec;
const cube=new T.BoxGeometry(), orb=new T.SphereGeometry(.5,12,8), drum=new T.CylinderGeometry(.5,.5,1,24);
const leaf=new T.IcosahedronGeometry(.5,1);

// Reserve the lower strip for untextured finishes in the same draw call.
function grainMap(){
 const canvas=document.createElement('canvas');
 canvas.width=256;canvas.height=256;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,256,256);
 for(let i=0;i<256;i++){
   ctx.strokeStyle='rgba(55,25,4,'+(.10+.08*Math.sin(i*47))+')';
   ctx.beginPath();
   for(let y=0;y<202;y+=3)ctx.lineTo(i+3*Math.sin(.05*y+i*.09)+1.4*Math.sin(.12*y+i*.023),y);
   ctx.stroke();
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 map.wrapS=T.RepeatWrapping;
 return map;
}
const grain=grainMap();
// Bake each fixed assembly into one indexed mesh with per-vertex finishes.
function assembly(parent){
 const node=new T.Group(), positions=[], normals=[], colors=[], indices=[],uv=[];
 parent.add(node);
 const point=new T.Vector3(),matrix=new T.Matrix4(),normal=new T.Matrix3();
 function shape(geometry,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
   const offset=positions.length/3, {position,normal:n}=geometry.attributes;
   matrix.makeRotationFromEuler(new T.Euler(rx,ry,rz)).scale(new T.Vector3(w,h,d)).setPosition(x,y,z);
   normal.getNormalMatrix(matrix);
   const tint=new T.Color(color);
   if(color===light)tint.multiplyScalar(2.4);
   for(let i=0;i<position.count;i++){
     point.fromBufferAttribute(position,i).applyMatrix4(matrix);
     positions.push(point.x,point.y,point.z);
     if(color===oak||color===walnut){
       uv.push((point.x+point.z)*.78,.24+.73*(position.getY(i)+.5));
     }else uv.push(.5,.08);
     const shade=color===light?1:1-.18*Math.max(0,1-point.y*2);
     point.fromBufferAttribute(n,i).applyNormalMatrix(normal);
     normals.push(point.x,point.y,point.z);
     colors.push(tint.r*shade,tint.g*shade,tint.b*shade);
   }
   if(geometry.index) for(const i of geometry.index.array)indices.push(offset+i);
   else for(let i=0;i<position.count;i++)indices.push(offset+i);
 }
 const box=(...args)=>shape(cube,...args);
 const round=(c,x,y,z,w,h,d,r=.06,...angles)=>{
   const g=new RoundedBoxGeometry(w,h,d,1,r);
   shape(g,c,x,y,z,1,1,1,...angles);
   g.dispose();
 };
 const cyl=(c,x,y,z,w,h,d=w,...rot)=>shape(drum,c,x,y,z,w,h,d,...rot);
 const ball=(...args)=>shape(orb,...args);
 function plant(x,y,z,size=1){
   cyl(stone,x,y+.19*size,z,.39*size,.38*size);
   for(let i=0;i<11;i++){
     const a=i*2.4;
     shape(leaf,i%2?moss:sage,x+.19*size*Math.cos(a),y+(.65+i*.027)*size,z+.19*size*Math.sin(a),.22*size,.81*size,.17*size,0,-a,.2+i*.055);
   }
 }
 function finish(){
   const g=new T.BufferGeometry();
   for(const [key,data] of Object.entries({position:positions,normal:normals,color:colors}))g.setAttribute(key,new T.Float32BufferAttribute(data,3));
   g.setIndex(indices);
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.78,map:grain}));
   mesh.receiveShadow=true;
   node.add(mesh);
   return node;
 }
 return {node,box,round,cyl,ball,plant,shape,finish};
}

// A small plank or stone atlas with edge occlusion and contact shadows.
function surface(node,width,id){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=256;
 const ctx=canvas.getContext('2d');
 let seed=42;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const tile=id===1||id===3;
 ctx.fillStyle=tile?'#ab9b86':'#785239';ctx.fillRect(0,0,256,256);
 const step=tile?48:13;
 for(let y=0;y<256;y+=step){
   for(let x=tile?0:-rand()*100;x<256;x+=tile?48:108){
     ctx.fillStyle=tile?'#e5d8bd':rand()>.5?'#c69769':'#d1a475';
     ctx.fillRect(x,y,tile?47:107.5,step-.6);
     for(let k=0;k<30;k++){
       ctx.fillStyle='rgba(85,51,28,.065)';
       ctx.fillRect(x+rand()*50,y+rand()*step,rand()*55,.55);
     }
   }
 }
 const grad=ctx.createRadialGradient(128,130,45,128,130,170);
 grad.addColorStop(0,'#35220f00');grad.addColorStop(1,'#35220f95');
 ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
 ctx.shadowBlur=17;ctx.shadowColor='#251600';ctx.fillStyle='#42251255';
 ctx.fillRect(0,0,256,14);
 if(id!==1)ctx.fillRect(85,id>=4?36:93,88,80);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const plane=new T.Mesh(new T.PlaneGeometry(width,4.8),new T.MeshStandardMaterial({map}));
 plane.receiveShadow=true;
 plane.rotation.x=-Math.PI/2;plane.position.y=.006;node.add(plane);
}

function furnish(a,id,w){
 const {box:b,round:r,cyl:c,ball,plant}=a;
 const rug=(x,z,width,depth)=>{
   r(stone,x,.029,z,width,.04,depth);
   r(ivory,x,.053,z,width-.18,.014,depth-.18);
   for(let j=-2;j<=2;j++) b(0xcdbc9c,x+j*.095,.062,z,.022,.005,depth-.2);
 };
 function table(x,y,z,width,depth){
   c(walnut,x,y/2,z,width*.42,y,depth*.51);
   for(let i=0;i<18;i++){
     const t=i*Math.PI/9;c(oak,x+width*.21*Math.sin(t),y/2,z+depth*.255*Math.cos(t),.033,y);
   }
   c(brass,x,y,z,width,.07,depth);c(ivory,x,y+.05,z,width,.05,depth);
 }
 function seat(x,z,sign){
   for(const i of [-1,1])for(const j of [-1,1])b(walnut,x+i*.21,.23,z+j*.19,.048,.46,.048);
   r(moss,x,.48,z,.62,.16,.57);
   r(sage,x,.74,z+sign*.26,.62,.57,.135,.065,sign*.13);
 }
 function art(x,y,width){
   b(brass,x,y,-2.17,width,1.24,.07);b(linen,x,y,-2.12,width-.08,1.16,.04);
   c(0xb57953,x-.12,y+.12,-2.09,.58,.02,.58,Math.PI/2);
   ball(moss,x+.1,y-.18,-2.065,width*.65,.38,.03,0,0,.3);
 }
 if(id===0){
   rug(0,.24,3.97,2.55);art(-.45,1.79,1.75);
   r(walnut,-.48,.22,-1.23,3.49,.29,1.12);
   for(let i=-1;i<=1;i++){
     const x=-.48+i*1.09;
     r(linen,x,.46,-1.18,1.08,.27,1.06,.115);
     r(ivory,x,.82,-1.65,1.08,.8,.34,.14,-.15);
     r(i?moss:0xba774d,x+.16,.83,-1.29,.56,.56,.22,.1,-.24,0,.18*i);
   }
   for(const x of [-2.22,1.26])r(ivory,x,.59,-1.21,.28,.75,1.22,.12);
   r(ivory,-1.82,.4,-.18,1.03,.42,1.13,.12);
   table(0,.39,.38,1.45,.93);table(.87,.31,.77,.68,.68);
   plant(-.25,.48,.35,.29);plant(1.98,0,-1.3,1.46);
   c(moss,1.82,.31,.53,.98,.57);c(sage,1.82,.61,.53,1,.13);
 }else if(id===1){
   b(walnut,-.56,1.35,-2.18,1.24,2.7,.14);
   for(let i=0;i<10;i++)b(oak,-1.08+i*.12,1.35,-2.09,.06,2.68,.055);
   b(brass,-.15,1.19,-2.02,.04,.68,.055);
   for(let i=0;i<16;i++){
     b(walnut,.68,.095+i*.18,1.88-i*.25,1.15,.13,.265);
     b(light,.68,.067+i*.18,2.015-i*.25,1.09,.022,.01);
     b(brass,.12,.48+i*.18,1.88-i*.25,.022,.81,.022);
   }
   b(ink,.12,2.245,.005,.06,.065,4.91,.624);
   plant(-.92,0,.22,1.2);
 }else if(id===2){
   rug(0,0,3.62,2.85);table(0,.8,0,2.78,1.19);
   for(let i=-1;i<=1;i++)for(const s of [-1,1]){
     seat(i*.88,s*.95,s);c(stone,i*.88,.89,s*.33,.36,.028);c(linen,i*.88,.91,s*.33,.29,.023);
   }
   plant(0,.89,0,.41);art(0,1.85,1.36);
   r(oak,0,.45,-1.88,3.32,.86,.55);
 }else if(id===3){
   for(let i=-3;i<=3;i++){
     b(i===-3?ink:moss,i*.59,.49,-1.84,.575,.93,.76);
     b(i===-3?ink:oak,i*.59,2.18,-1.97,.575,1,.59);
     b(brass,i*.59,.84,-1.44,.28,.03,.02);
     if(i===-3)b(ink,i*.59,1.23,-1.84,.58,.9,.75);
   }
   b(linen,.29,.98,-1.84,3.56,.09,.85);b(light,.29,1.66,-1.72,3.56,.04,.05);
   b(ink,.7,1.04,-1.84,.95,.035,.59);
   for(const x of [.45,.93])c(stone,x,1.06,-1.84,.24,.015);
   r(walnut,0,.5,.18,2.78,.99,.94);r(ivory,0,1.03,.18,2.97,.11,1.16);
   b(ink,-.57,1.09,.18,.71,.02,.5);c(brass,-.57,1.28,-.12,.04,.4);b(brass,-.57,1.47,0,.04,.04,.28);
   for(const x of [-.85,0,.85]){c(ink,x,.36,1.21,.09,.72);c(moss,x,.76,1.21,.48,.13)}
   plant(.81,1.09,.21,.42);
 }else if(id<6){
   const width=id===4?2.48:1.98;
   rug(0,.13,width+1.22,3.38);
   for(let i=-4;i<=4;i++)r(id===4?stone:sage,i*width/8,1,-1.93,width/8-.01,1.91,.22,.075);
   r(walnut,0,.25,-.39,width+.14,.38,2.85);
   r(linen,0,.55,-.39,width,.36,2.81,.14);
   r(ivory,0,.75,-.04,width+.06,.28,2.22,.12);
   for(let i=-1;i<=1;i+=2){
     r(linen,i*width*.24,.92,-1.4,width*.44,.3,.65,.14,.3);
     r(id===4?moss:0xa96947,i*.37,1,-1.07,.63,.48,.25,.12,-.27);
     const x=i*(width/2+.52);
     r(oak,x,.36,-1.56,.72,.66,.66);c(brass,x,.87,-1.56,.085,.42);c(light,x,1.18,-1.56,.39,.32);
   }
   r(id===4?moss:0xb28262,0,.91,.62,width+.09,.14,.62);
   if(id===4){r(stone,0,.35,1.64,2.18,.59,.65,.18);plant(2.27,0,-.73,1.3)}
 }else{
   for(let i=0;i<5;i++){
     b(walnut,0,.4+i*.53,-2,3.8,.065,.49);
     for(let j=0;j<8;j++)b([moss,stone,oak,ivory][(i+j)%4],-1.64+i%2*1.65+j*.116,.6+i*.53,-2,.102,.32+j%3*.05,.26);
   }
   rug(0,.21,2.94,2.22);seat(0,-.7,-1);
   b(oak,0,.85,.13,2.59,.12,.95);
   for(const x of [-1,1])b(ink,x,.43,.13,.14,.86,.83);
   b(ink,0,1.32,.29,1.08,.61,.068);b(brass,0,1.08,.29,.09,.32,.1);
   plant(.93,.91,.21,.43);plant(-1.62,0,-1.11,1.4);
 }
}

export function buildResidence(scene){
 const base=assembly(scene);
 base.round(ink,0,-.42,0,19.8,.36,7.7,.15);
 base.round(stone,0,-.24,0,19.56,.14,7.5);
 for(let i=0;i<3;i++)base.box(ivory,-1.7,-.15+i*.05,3.41-i*.32,3,.12,.43);
 for(const side of [-1,1]){
   base.box(moss,side*5.44,-.14,3.17,6.5,.16,.83);
   for(let j=0;j<13;j++)base.shape(leaf,j%2?sage:moss,side*(2.57+j*.48),.02,3.19,.67,.47,.71);
   for(const z of [-1.9,1.64]){
     const x=side*9.16;
     base.cyl(walnut,x,.88,z,.16,2.13);
     for(let k=0;k<9;k++)base.shape(leaf,k%3?moss:sage,x+.37*Math.sin(k*2.4),1.74+k*.15,z+.31*Math.cos(k*2.4),1.14,1.23,1.04);
   }
 }
 const plot=base.finish();
 const roof=assembly(scene);
 roof.box(ink,0,.14,0,16.55,.27,5.83);
 roof.box(light,0,.29,0,16.46,.037,5.8);
 roof.box(ivory,0,.42,0,16.65,.23,5.94);
 roof.box(stone,0,.55,0,16.1,.04,5.32);
 for(let i=0;i<13;i++)roof.box(walnut,-6.6+i*.31,.74,0,.14,.32,5.2);
 roof.box(ink,3,.65,0,4.42,.23,2.5);
 for(let i=-2;i<=2;i++)roof.box(0x7e9594,3+i*.85,.78,0,.8,.04,2.31);
 const cap=roof.finish();
 const units=rooms.map(({x,floor,id,width:w})=>{
   const unit=new T.Group();scene.add(unit);unit.position.set(x,floor*3.31,-floor*.36);
   const a=assembly(unit),{box:b,cyl:c}=a;
   b(ivory,0,-.1,0,w,.2,4.96);
   b(walnut,0,-.12,2.49,w,.11,.05);
   b(id===6?ink:stone,0,1.51,-2.34,w,3.02,.14);
   b(ivory,0,.1,-2.23,w,.18,.08);
   // Timber battens, picture rails and a three-sided recessed cove.
   for(let j=0;j<9;j++)b(j%2?oak:walnut,-w/2+.12+j*.091,1.5,-2.23,.055,2.99,.12);
   if([0,2,4,5].includes(id))for(const s of [-1,1]){
     b(ivory,s*(w/2-.96),1.54,-2.23,.045,2.44,.05);
     b(ivory,0,1.54+s*1.22,-2.23,w-1.9,.045,.05);
   }
   b(ivory,0,2.94,-2.02,w,.16,.88);
   b(light,0,2.83,-1.67,w,.044,.085);
   for(const s of [-1,1]){
     const edge=s*(w/2-.12);
     b(ivory,edge,2.94,0,.25,.17,4.81);
     b(light,edge-s*.14,2.89,0,.045,.043,4.76);
     b(stone,edge,.36,-1.39,.12,.71,1.92);
     for(let j=0;j<4;j++)c(light,edge,2.83,-1.4+j*1.12,.118,.04);
   }
   if(id===6)for(let j=0;j<4;j++)b(ink,0,2.98,-2.1+j*.18,w,.042,.034);
   if(id===0||id===2||id===3){
     for(let j=-1;j<=1;j++){
       const x=j*.62,y=2.29+Math.abs(j)*.18;
       c(brass,x,(3+y)/2,0,.016,3-y);
       c(oak,x,y+.11,0,.131,.17);a.ball(light,x,y,0,.29,.29,.29);
     }
   }
   const wall=assembly(unit);
   if(id===0||id===4||id===2){
     for(const s of [-1,1]){
       b(oak,s*(w/2-.4),2.97,-.12,.09,.12,3.44);
       b(light,s*(w/2-.46),2.934,-.12,.03,.055,3.42);
     }
     wall.box(oak,0,2.97,1.6,w-.72,.12,.09);
     wall.box(light,0,2.935,1.54,w-.89,.05,.035);
   }
   surface(a.node,w,id);
   const furniture=assembly(a.node);
   furnish(furniture,id,w);
   furniture.finish().children[0].castShadow=true;
   const inside=a.finish();inside.userData.room=id;
   for(const side of [-1,1]){
     const edge=side*(w/2-.05);
     wall.box(ivory,edge,1.54,-1.08,.1,3.08,2.54);
     wall.box(ink,edge,1.54,2.34,.11,3.08,.12);
     wall.box(oak,edge,2.81,1.26,.1,.46,2.2);
   }
   const sides=wall.finish();
   const front=assembly(unit);
   front.box(ink,0,2.93,2.4,w,.32,.16);
   front.box(light,0,2.74,2.38,w,.035,.12);
   for(let j=0;j<5;j++)front.box(ink,-w/2+j*w/4,1.46,2.4,.055,2.92,.085);
   for(let j=0;j<9;j++)front.box(oak,-w/2+.06+j*.09,1.47,2.49,.058,2.94,.17);
   if(id===1){
     front.box(walnut,0,1.35,2.45,1.39,2.7,.16);
     front.box(brass,.44,1.26,2.56,.044,.98,.04);
     front.box(ink,0,2.81,2.9,3,.13,1.2);
   }else{
     for(let j=0;j<7;j++)front.cyl(ivory,w/2-.1-j*.075,1.39,2.29,.092,2.78,.13);
   }
   if(floor){
     front.box(ivory,0,-.08,2.8,w,.17,.87);
     front.box(ink,0,.89,3.16,w,.055,.065);
     for(let j=0;j<6;j++)front.box(ink,-w/2+j*w/6,.44,3.16,.037,.9,.04);
   }
   const glass=new T.Mesh(new T.PlaneGeometry(w,2.78),new T.MeshStandardMaterial({color:0x819ca1,transparent:true,opacity:.27}));
   glass.position.set(0,1.4,2.41);front.node.add(glass);
   return {unit,inside,sides,facade:front.finish()};
 });
 return {units,plot,cap};
}
