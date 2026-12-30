import { startShowroom } from './showroom.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import media from './media.json';
import { business } from './content.js';
gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (q, p=document)=>p.querySelector(q);
const $$ = (q, p=document)=>Array.from(p.querySelectorAll(q));

const menuButton=$('.menu-toggle'), menu=$('#navigation');
function setMenu(open){menuButton?.setAttribute('aria-expanded',String(open));menuButton?.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu?.classList.toggle('open',open)}
menuButton?.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
menu?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

if(!reduce){
  const tl=gsap.timeline({defaults:{duration:.85,ease:'power3.out'}});
  if($('.hero')){
    tl.from('.hero-location',{opacity:0,y:15,duration:.55}).from('.hero-line',{opacity:0,y:34,stagger:.11},'-=.3').from('.hero-copy>p,.hero-actions',{opacity:0,y:18,stagger:.12},'-=.48');
    const rooms = $$('.room');
    const chapters = $$('.chapter');
    const tour = gsap.timeline({
      defaults:{ease:'none'},
      scrollTrigger:{trigger:'.tour', start:()=> 'top top+=' + $('.header').offsetHeight,
        end:'bottom bottom', scrub:.35}
    });
    tour.to('.tour-copy',{autoAlpha:0,yPercent:-18,duration:.48},0);
    rooms.forEach((room,i)=>{
      tour.to(room,{scale:1.55,duration:1.55},i);
      if(!i) return;
      tour.fromTo(room,{clipPath:'inset(39% 42% round 18px)' ,opacity:0},
        {clipPath:'inset(0% 0% round 0px)',opacity:1,duration:.67,ease:'power2.inOut'},i-.55);
      const label=chapters[i-1];
      tour.fromTo(label,{autoAlpha:0,y:35},{autoAlpha:1,y:0,duration:.25},i);
      if(i===1) tour.to(label,{autoAlpha:0,y:-45,duration:.25},1.48);
    });
    tour.to('.rail i',{scaleX:1,duration:tour.duration()},0);
    document.querySelector('.tour').classList.add('active');
    ScrollTrigger.refresh();
  }else if($('.page-copy')){
    tl.from('.page-copy .eyebrow,.page-copy h1,.page-copy>p:last-child',{opacity:0,y:22,stagger:.11}).from('.interior-hero-image',{clipPath:'inset(0 0 100% 0)'},'-=.85');
  }
  $$('.reveal').forEach(el=>{
    gsap.from(el,{opacity:0,y:30,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}});
  });
  $$('.parallax-img').forEach(el=>{
    gsap.fromTo(el,{yPercent:-1},{yPercent:-9,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.8}});
  });
  const vc=$('.video-cover img');
  if(vc)gsap.fromTo(vc,{yPercent:-2},{yPercent:-16,ease:'none',scrollTrigger:{trigger:'.video-band',start:'top bottom',end:'bottom top',scrub:.8}});
}
const feature=$('#service-feature-image');
if(feature){
  let token=0;
  function changeService(row){
    if(row.classList.contains('current')) return;
    $$('.service-row').forEach(r=>r.classList.toggle('current',r===row));
    const thisToken=++token;
    const pre=new Image();pre.onload=()=>{
      if(thisToken!==token)return;
      feature.src=pre.src; feature.alt=row.dataset.serviceTitle+' design inspiration';
      $('#service-image-label').textContent=row.dataset.serviceTitle;
      if(!reduce)gsap.fromTo(feature,{opacity:.55,scale:1.025},{opacity:1,scale:1,duration:.38,ease:'power2.out',overwrite:true});
    };pre.src=row.dataset.serviceImage;
  }
  $$('.service-row').forEach(row=>{row.addEventListener('mouseenter',()=>changeService(row));row.addEventListener('focus',()=>changeService(row));});
}
const dialog=$('#media-dialog');
const box=$('.dialog-media');
const closeBtn=$('.dialog-close'), prevBtn=$('.dialog-prev'), nextBtn=$('.dialog-next');
let list=[], currentIndex=0, lastFocus=null;
function renderDialog(){
  const item=list[currentIndex];if(!item)return;
  box.replaceChildren();
  let el;
  if(item.type==='video'){
    el=document.createElement('video');
    el.src=item.src;el.poster=item.poster;el.controls=true;el.autoplay=true;el.muted=true;el.playsInline=true;el.preload='metadata';
    box.append(el);
    el.play().catch(()=>{});
  }else{
    el=document.createElement('img');el.src=item.src;el.alt=item.title+' inspiration';box.append(el);
  }
  $('.dialog-caption').textContent=item.title+(list.length>1?' · '+(currentIndex+1)+' / '+list.length:'');
  prevBtn.hidden=nextBtn.hidden=list.length<2;
}
function openDialog(items,index=0){if(!items.length)return;list=items;currentIndex=index;lastFocus=document.activeElement;renderDialog();if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';closeBtn.focus();}
function move(delta){if(!list.length)return;currentIndex=(currentIndex+delta+list.length)%list.length;renderDialog()}
closeBtn?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('close',()=>{box.replaceChildren();document.body.style.overflow='';lastFocus?.focus()});
prevBtn?.addEventListener('click',()=>move(-1));nextBtn?.addEventListener('click',()=>move(1));
dialog?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&e.target.tagName!=='VIDEO')move(-1);if(e.key==='ArrowRight'&&e.target.tagName!=='VIDEO')move(1)});
dialog?.addEventListener('click',e=>{if(e.target===dialog||e.target===box)dialog.close()});
$$('[data-play]').forEach(button=>button.addEventListener('click',()=>{const item=media.find(m=>m.type==='video'&&m.id===Number(button.dataset.play));if(item)openDialog([item]);}));
const grid=$('#gallery-grid');
if(grid){
  const priorities=[8,76,7,13,74,6,54,23,67,25,46,81,9,32,12,14,66,27,79,85];
  const photos=media.filter(x=>x.type==='photo').sort((a,b)=>(priorities.indexOf(a.id)>=0?priorities.indexOf(a.id):100+a.id)-(priorities.indexOf(b.id)>=0?priorities.indexOf(b.id):100+b.id));
  const videos=media.filter(x=>x.type==='video');
  const ordered=[];photos.forEach((ph,i)=>{ordered.push(ph);if(i%4===3&&videos.length>Math.floor(i/4))ordered.push(videos[Math.floor(i/4)])});
  videos.filter(v=>!ordered.includes(v)).forEach(v=>ordered.push(v));
  let filter='All',limit=18,filtered=ordered;
  const controls=$$('.filter'), loadMore=$('#load-more');
  function show(append=false){
    if(!append)grid.replaceChildren();
    filtered=filter==='All'?ordered:ordered.filter(x=>x.category===filter);
    const displayed=grid.children.length;
    filtered.slice(displayed,limit).forEach((m,i)=>{
      const card=document.createElement('button');card.type='button';card.className='media-card';card.setAttribute('aria-label',m.type==='video'?'Play '+m.title:'View '+m.title+' image '+m.id);
      const img=document.createElement('img');img.loading=displayed===0&&i<3?'eager':'lazy';img.decoding='async';img.src=m.type==='video'?m.poster:m.src;img.alt=m.title;
      card.append(img);
      if(m.type==='video'){const play=document.createElement('span');play.className='media-play';play.textContent='▶';card.append(play)}
      const label=document.createElement('span');label.className='media-label';
      const text=document.createElement('span');text.textContent=m.type==='video'?'Video '+String(m.id).padStart(2,'0'):m.category;
      const arrow=document.createElement('span');arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
      label.append(text,arrow);card.append(label);card.addEventListener('click',()=>openDialog(filtered,displayed+i));grid.append(card);
    });
    $('#gallery-count').textContent='Showing '+Math.min(limit,filtered.length)+' of '+filtered.length+' items';
    loadMore.hidden=limit>=filtered.length;
    ScrollTrigger.refresh();
  }
  function setFilter(value){filter=value;limit=18;controls.forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});show()}
  controls.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
  loadMore.addEventListener('click',()=>{limit+=18;show(true)});
  const requested=new URLSearchParams(location.search).get('filter');
  setFilter(controls.some(b=>b.dataset.filter===requested)?requested:'All');
}
const enquiry=$('#enquiry-form');
if(enquiry){
  const select=$('#service'), requested=new URLSearchParams(location.search).get('service');
  if(Array.from(select.options).some(o=>o.value===requested))select.value=requested;
  enquiry.addEventListener('submit',e=>{
    e.preventDefault();if(!enquiry.reportValidity())return;
    const d=Object.fromEntries(new FormData(enquiry).entries());
    const message='Hello Warsi Decoration, I would like to enquire about an interior project.\n\nName: '+d.name+'\nPhone: '+d.phone+'\nService: '+d.service+'\nLocation: '+d.location+'\nDetails: '+(d.details||'Not provided');
    window.open('https://wa.me/'+business.whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
    $('#form-status').textContent='Your message is ready in WhatsApp. Please review and send it there.';
  });
}
if($('.villa')) startShowroom(reduce);
window.addEventListener('load',()=>ScrollTrigger.refresh());
const ambient=$('.ambient-video');
if(ambient&&!reduce&&'IntersectionObserver' in window){
  const motionObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting){
        if(!ambient.getAttribute('src'))ambient.src=ambient.dataset.src;
        ambient.play().then(()=>ambient.classList.add('playing')).catch(()=>{});
      }else ambient.pause();
    }
  },{threshold:.15});
  motionObserver.observe(ambient);
}
