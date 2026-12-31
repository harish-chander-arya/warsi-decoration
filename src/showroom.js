import {designs} from './catalog.js';
import {services} from './content.js';
﻿import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {rooms} from './rooms.js';
import {business,photo} from './content.js';
import './showroom.css';

export function startShowroom(reduced){
 const root=document.querySelector('.villa'),host=root.querySelector('.viewport');
 const panel=root.querySelector('.room-card'),note=root.querySelector('.villa-note');
 const photoView=root.querySelector('.villa-photo'),light=root.querySelector('[data-light]');
 let surface="ceiling",key;
 let model,mode=0,id=-1,manual=false,cool=false,progress=0,trigger;
 const sticky=matchMedia('(min-height:780px) and (min-width:901px)');
 if(!reduced)root.classList.add('scroll-villa');
 new IntersectionObserver(([entry])=>{
   document.body.classList.toggle('viewing-villa',entry.isIntersecting);
 },{rootMargin:'-55% 0px -5%'}).observe(root);
 function update(animate=true){
   const r=rooms[id];
   root.classList.toggle('inspecting',!!r);
   root.querySelectorAll('[data-room]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.room===id));
   root.querySelectorAll('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.view===mode&&!r));
   panel.hidden=!r;
   if(r){
     const current=services.find(s=>s.id===key);
     const photos=designs[key].filter(n=>n!==current.image);
     const pair=[photos[r.id%photos.length],photos[(r.id+1)%photos.length]];
     const message=encodeURIComponent('Hello Warsi Decoration, I would like to discuss '+current.name+' for my '+r.name.toLowerCase()+'.');
     panel.innerHTML=`<button class="villa-back">← Back to Full Bungalow</button>
       <h3>${r.name}</h3>
       <div class="finish-choices">
       <div>${['ceiling','wall'].map((v,i)=>`<button data-surface="${v}" aria-pressed="${surface===v}">${i?'Walls & partitions':'Ceiling'}</button>`).join('')}</div>
       <select aria-label="Preview a finish">${r[surface].map(v=>`<option value="${v}" ${v===key?'selected':''}>${services.find(s=>s.id===v).name}</option>`).join('')}</select></div>
       <div class="room-photos">${pair.map((n,i)=>`<button data-preview="${pair}" data-index="${i}"><img src="${photo(n)}" alt="View ${current.short} reference ${i+1}"></button>`).join('')}</div>
       <p class="finish-note">Design inspiration · <a href="/gallery/?filter=${key}#collection">See collection ↗</a></p>
       <a class="room-enquiry" href="https://wa.me/${business.whatsapp}?text=${message}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a>`;
     photoView.src=photo(pair[0]);
     if(!reduced&&animate)gsap.from(panel.children,{y:9,opacity:0,stagger:.055,duration:.38});
   }else photoView.src=photo(19);
   model?.show(mode,id,manual?null:progress,r?key:null,!!r&&surface==="ceiling");
 }
 function choose(next){
   surface="ceiling";key=rooms[next].ceiling[0];manual=true;id=next;mode=1;update();
 }
 panel.addEventListener('change',e=>{
   if(e.target.matches('select')){key=e.target.value;update(false);panel.querySelector('select').focus({preventScroll:true})}
 },true);
 root.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.hasAttribute('data-preview'))return;
   if(btn.dataset.surface){
     surface=btn.dataset.surface;key=rooms[id][surface][0];update(false);
     panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});
   }else if(btn.hasAttribute('data-room'))choose(+btn.dataset.room);
   else if(btn===light){
     cool=!cool;light.textContent=cool?'Cool light':'Warm light';
     light.setAttribute('aria-pressed',cool);model?.light(cool);
   }else{
     id=-1;manual=true;mode=Number(btn.dataset.view??(btn.matches('.villa-back')?1:0));update();
   }
 });
 function fallback(){
   model=null;trigger?.kill();root.classList.remove('live','scroll-villa');
   note.textContent='Photo tour / Choose a room to explore its finishes';
   ScrollTrigger.refresh();
 }
 const load=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   load.disconnect();
   import('./model.js').then(({initModel})=>{
     model=initModel(host,reduced,choose,fallback);
     root.classList.add('live');
     if(!reduced){
       trigger=ScrollTrigger.create({trigger:root,start:()=>sticky.matches?'top top+='+document.querySelector('.header').offsetHeight:'top 56%',
         end:()=>sticky.matches?'bottom bottom':'top 5%',onUpdate:self=>{
           progress=self.progress;
           if(manual)return;
           mode=progress>.46?1:0;
           root.querySelectorAll('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.view===mode));
           model?.show(mode,id,progress);
         }});
       ScrollTrigger.refresh();
     }else{
       mode=1;progress=1;note.textContent='Drag to rotate / Select a room';
     }
     update(false);
   }).catch(err=>{console.warn('Using bungalow photo tour',err);fallback()});
 },{rootMargin:'800px'});
 load.observe(root);
}
