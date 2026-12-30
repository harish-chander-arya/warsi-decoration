import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {rooms} from './rooms.js';
import {business,photo} from './content.js';
import './showroom.css';

export function startShowroom(reduced){
 const root=document.querySelector('.villa'),host=root.querySelector('.viewport');
 const panel=root.querySelector('.room-card'),note=root.querySelector('.villa-note');
 const photoView=root.querySelector('.villa-photo'),light=root.querySelector('[data-light]');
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
     const message=encodeURIComponent('Hello Warsi Decoration, I would like to discuss finishes for my '+r.name.toLowerCase()+'.');
     panel.innerHTML=`<button class="villa-back">← Back to Full Bungalow</button>
       <h3>${r.name}</h3><div class="room-photos">${r.photos.map((n,i)=>`<a href="${photo(n)}" target="_blank" rel="noopener"><img src="${photo(n)}" alt="View ${r.short} finish inspiration ${i+1}"></a>`).join('')}</div>
       <ul>${r.services.map(text=>'<li>'+text+'</li>').join('')}</ul>
       <a class="room-enquiry" href="https://wa.me/${business.whatsapp}?text=${message}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a>`;
     photoView.src=photo(r.photos[0]);
     if(!reduced&&animate)gsap.from(panel.children,{y:9,opacity:0,stagger:.055,duration:.38});
   }else photoView.src=photo(19);
   model?.show(mode,id,manual?null:progress);
 }
 function choose(next){
   manual=true;id=next;mode=1;update();
 }
 root.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.hasAttribute('data-room'))choose(+btn.dataset.room);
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
