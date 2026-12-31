import * as T from 'three';

// Reuse one drawing surface and texture as the visitor tries different finishes.
export function createFinish(){
 const group=new T.Group();
 const canvas=document.createElement('canvas');
 canvas.width=768;canvas.height=512;
 const ctx=canvas.getContext('2d');
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;
 const plane=new T.Mesh(new T.PlaneGeometry(),new T.MeshStandardMaterial({map,roughness:.72,side:T.DoubleSide,emissiveMap:map,emissive:0xffffff}));
 group.add(plane);
 const geometry=new T.BoxGeometry();
 const bronze=new T.MeshStandardMaterial({color:0x91603c,roughness:.4});
 const pale=new T.MeshStandardMaterial({color:0xf6e1be});
 const light=new T.MeshBasicMaterial({color:0xffe4a3});
 function bar(x,y,z,w,h,d,material=bronze){
   const mesh=new T.Mesh(geometry,material);
   mesh.position.set(x,y,z);mesh.scale.set(w,h,d);group.add(mesh);
 }
 function apply(unit,width,key,ceiling){
   group.removeFromParent();
   group.clear();group.add(plane);
   unit.add(group);
   plane.visible=true;
   plane.material.emissiveIntensity=ceiling?.55:0;
   const w=width-.34;
   group.position.set(0,ceiling?4.42:1.5,ceiling?-.38:-2.14);
   group.rotation.x=ceiling?.86:0;
   plane.scale.set(w,ceiling?4.32:2.86,1);
   ctx.fillStyle=({walls:'#b57b55',wallpaper:'#3c5246',panels:'#dac299',pvc:'#edd6af',wood:'#9c603a',false:'#c5b79e',grid:'#78766c'})[key]||'#f8eedb';
   ctx.fillRect(0,0,768,512);
   const line=(x,y,a,b,color,size=3,r=0)=>{
     ctx.beginPath();ctx.roundRect(x,y,a,b,r);ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke();
   };
   if(['wood','panels','pvc'].includes(key)){
     for(let i=0;i<768;i+=3){
       ctx.fillStyle='rgba(58,26,8,'+(.11+.09*Math.sin(i*31))+')';
       ctx.fillRect(i,0,1,512);
     }
     const count=key==='panels'?38:key==='wood'?22:10;
     for(let i=1;i<count;i++)bar((i/count-.5)*w,0,.022,.028,ceiling?4.32:2.8,.047,i%7?bronze:light);
   }else if(key==='grid'){
     for(let x=0;x<768;x+=96)for(let y=0;y<512;y+=102.4){
       ctx.fillStyle=(x===192||x===480)&&y>195&&y<300?'#fff9da':'#e9e5d8';
       ctx.fillRect(x+2,y+2,92,98);
     }
   }else if(key==='floral'||key==='wallpaper'){
     const flower=(x,y,r,n)=>{
       ctx.save();ctx.translate(x,y);
       for(let i=0;i<n;i++){
         ctx.rotate(Math.PI*2/n);ctx.beginPath();
         ctx.ellipse(0,r*.49,r*.19,r*.49,0,0,Math.PI*2);
         ctx.fillStyle=key==='floral'?'#f6e1b7':'#6c8566';ctx.fill();
         ctx.strokeStyle=key==='floral'?'#b48341':'#d8c294';ctx.lineWidth=2;ctx.stroke();
       }
       ctx.restore();
     };
     if(key==='floral'){flower(384,256,251,16);flower(384,256,155,12);flower(384,256,85,8)}
     else for(let y=0;y<590;y+=120)for(let x=0;x<850;x+=120)flower(x+y%240/2,y,53,6);
   }else if(key==='walls'){
     for(let i=0;i<2500;i++){
       ctx.fillStyle='rgba(255,233,199,.047)';
       ctx.fillRect(i*73%769,256+Math.sin(i*2.37)*255,Math.abs(Math.cos(i))*54,5);
     }
   }else if(key==='screens'||key==='partitions'){
     plane.visible=false;
     for(let i=0;i<9;i++)bar(-w/2+.22,0,1.2+i*.29,.14,2.99,.09,key==='screens'?bronze:pale);
     if(key==='partitions')for(let i=0;i<5;i++)bar(-w/2+.22,-1+i*.52,2.36,.29,.06,2.56);
   }else if(key==='frames'||key==='moulding'){
     const n=key==='frames'?1:3;
     for(let i=0;i<n;i++){
       const x=(i+.5)*w/n-w/2;
       for(const side of [-1,1]){
         bar(x+side*(w/n-.22)/2,0,.06,.055,2.55,.09);
         bar(x,1.25*side,.06,w/n-.2,.06,.09);
       }
     }
     if(n===1){ctx.beginPath();ctx.arc(384,200,190,Math.PI,Math.PI*2);ctx.lineTo(574,512);ctx.lineTo(194,512);ctx.fillStyle='#74513b';ctx.fill()}
   }else if(ceiling){
     ctx.shadowColor='#a76a28';ctx.shadowBlur=22;
     for(let i=0;i<(key==='pop'?4:2);i++){
       const a=28+i*47;
       line(a,a,768-2*a,512-2*a,'#d8b77a',18,key==='pop'?200:key==='gypsum'?48:2);
       line(a,a,768-2*a,512-2*a,'#fffde7',9,key==='pop'?200:key==='gypsum'?48:2);
     }
     ctx.shadowBlur=0;
   }
   if(ceiling)for(const side of [-1,1]){
     bar(0,side*2.16,0,w,.08,.12,bronze);
     bar(side*w/2,0,0,.07,4.34,.12,bronze);
   }
   map.needsUpdate=true;
 }
 return {apply,clear:()=>group.removeFromParent()};
}