import {createFinish} from './finish.js';
﻿import * as T from 'three';
import {gsap} from 'gsap';
import {rooms} from './rooms.js';
import {buildResidence} from './residence.js';

export function initModel(host,reduced,select,fallback){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,.1,100);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const fill=new T.HemisphereLight(0xfff6e5,0xc5a889,1.38);
 const sun=new T.DirectionalLight(0xffedd0,2.04);
 sun.position.set(6,11,7);
 sun.castShadow=true;
 sun.shadow.mapSize.setScalar(innerWidth<700?1024:2048);
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:.1,far:32});
 sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.normalBias=.025;
 const accent=new T.PointLight(0xffddb0,0,5,1.7);
 scene.add(fill,sun,accent);
 const {units,plot,cap}=buildResidence(scene);
 const finish=createFinish();
 const pins=[...host.querySelectorAll('.pins button')];
 const canvas=renderer.domElement;
 canvas.setAttribute('aria-label','Bungalow cutaway. Drag horizontally to rotate or use the room buttons.');
 host.prepend(canvas);
 let width,height,visible=false,frame=0,selected=-1,view=0,lost=false;
 const state={angle:-.52,pitch:.41,x:0,y:3,z:0,span:23,tall:14,open:0,dim:1,split:0};
 const clamp=T.MathUtils.clamp;
 const ray=new T.Raycaster(),cursor=new T.Vector2(),target=new T.Vector3();
 function invalidate(){
   if(visible&&!frame&&!lost)frame=requestAnimationFrame(draw);
 }
 function draw(){
   frame=0;
   if(!visible||lost||!width||!height)return;
   const s=state,aspect=width/height;
   const size=Math.max(s.tall,s.span/aspect)/2;
   Object.assign(camera,{left:-size*aspect,right:size*aspect,top:size,bottom:-size});
   camera.updateProjectionMatrix();
   target.set(s.x,s.y,s.z);
   camera.position.setFromSphericalCoords(40,Math.PI/2-s.pitch,s.angle).add(target);
   camera.lookAt(target);
   cap.position.y=6.34+s.open*3;
   cap.visible=s.open<.96;
   cap.children[0].material.transparent=true;
   cap.children[0].material.opacity=1-T.MathUtils.smoothstep(s.open,.15,.96);
   plot.visible=view!==3&&selected<0;
   units.forEach(({unit,inside,sides,facade},i)=>{
     const r=rooms[i],active=i===selected;
     unit.position.y=r.floor*(3.31+s.split);
     unit.visible=selected>=0?r.floor===rooms[selected].floor:
       view===2?!r.floor:view===3?!!r.floor:true;
     const opacity=1-T.MathUtils.smoothstep(s.open,.12,.64);
     facade.visible=opacity>0;
     facade.children.forEach(obj=>{
       const glass=obj.geometry.type==='PlaneGeometry';
       obj.material.transparent=glass||opacity<1;
       obj.material.opacity=opacity*(glass?.27:1);
     });
     sides.visible=selected<0;
     inside.traverse(obj=>obj.material?.color.setScalar(active?1.06:s.dim));
   });
   renderer.render(scene,camera);
   pins.forEach((pin,i)=>{
     const {unit}=units[i];
     pin.hidden=!unit.visible||selected>=0||s.open<.55;
     if(pin.hidden)return;
     target.set(unit.position.x,unit.position.y+2.45,unit.position.z+1.42).project(camera);
     pin.style.left=(target.x+1)*50+'%';
     pin.style.top=(1-target.y)*50+'%';
   });
 }
 const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;invalidate();
 });
 observer.observe(host);
 const resize=new ResizeObserver(()=>{
   width=host.clientWidth;height=host.clientHeight;
   renderer.setPixelRatio(Math.min(devicePixelRatio,width<700?1.25:1.65));
   renderer.setSize(width,height,false);invalidate();
 });
 resize.observe(host);
 canvas.addEventListener('webglcontextlost',e=>{
   e.preventDefault();lost=true;observer.disconnect();resize.disconnect();gsap.killTweensOf(state);
   canvas.remove();fallback();
 });
 let drag;
 canvas.onpointerdown=e=>{
   drag={x:e.clientX,y:e.clientY,angle:state.angle};
   canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
   if(!drag)return;
   const dx=e.clientX-drag.x;
   if(Math.abs(dx)>5){
     drag.moved=true;
     gsap.killTweensOf(state,'angle');
     state.angle=clamp(drag.angle-dx*.004,-.89,.89);
     invalidate();
   }
 };
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
   if(!drag)return;
   const click=!drag.moved&&Math.abs(e.clientY-drag.y)<8;
   drag=null;if(!click)return;
   const rect=canvas.getBoundingClientRect();
   cursor.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
   ray.setFromCamera(cursor,camera);
   const targets=[];
   units.forEach(({unit})=>unit.traverseVisible(obj=>{if(obj.isMesh)targets.push(obj)}));
   const hits=ray.intersectObjects(targets,false);
   if(hits.length){
     let obj=hits[0].object;
     while(obj.parent!==scene)obj=obj.parent;
     select(units.findIndex(u=>u.unit===obj));
   }
 };
 function move(values,immediate){
   gsap.killTweensOf(state);
   if(reduced||immediate){Object.assign(state,values);invalidate()}
   else gsap.to(state,{...values,duration:1.05,ease:'power3.inOut',onUpdate:invalidate});
 }
 return {
   light(cool){
     fill.color.set(cool?0xdcefff:0xfff6e5);
     sun.color.set(cool?0xd7ebff:0xffedd0);
     accent.color.set(cool?0xbadfff:0xffddb0);invalidate();
   },
   show(mode,id,progress=null,key=null,ceiling=false){
     view=mode;selected=id;
     renderer.shadowMap.needsUpdate=true;
     finish.clear();
     if(id>=0&&key)finish.apply(units[id].unit,rooms[id].width,key,ceiling);
     const r=rooms[id],p=progress??(mode?1:0),single=mode>1;
     accent.intensity=r?3:0;
     if(r)accent.position.set(r.x,r.floor*3.31+2.52,.42);
     move(r?{x:r.x,y:r.floor*3.31+(ceiling?2.99:1.36),z:-r.floor*.36,span:r.width+2.15,tall:ceiling?8.18:7.1,
       angle:-r.x*.052+.09,pitch:ceiling?.22:.55,open:1,dim:.24,split:0}:
       {x:0,z:0,y:single?(mode===3?4.45:1.18):3.05+p*.35,
       angle:single?.18:-.52+.82*p,pitch:single?.59:.41-.14*p,
       span:single?21:23,tall:single?10:14,open:clamp((p-.14)*1.6,0,1),
       dim:1,split:single?0:p*.85},progress!==null);
   }
 };
}
