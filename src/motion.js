import {useEffect} from 'react';

const targets=[
 '.intro-feature-copy','.intro-feature-art','.intro-principles>div',
 '.section-heading','.signature-heading','.signature-service','.project-card','.service-card',
 '.photo-story-image','.photo-story-copy','.process-studio-heading','.process-tabs','.process-detail-panel',
 '.feedback-card','.faq-section>div:first-child','.faq-item','.values-grid>article',
 '.capability-section>div','.contact-option','.contact-form-card','.contact-cta .cta-inner>div',
 '.reviews-promise>div','.page-banner-copy','.page-banner-art',
].join(',');

export function useSiteMotion(path){
 useEffect(()=>{
  const scope=document.getElementById('main');
  if(!scope)return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer,changes,scanFrame=0,scrollFrame=0;
  const reveal=el=>{el.dataset.motion='shown';observer?.unobserve(el)};
  const clear=()=>{observer?.disconnect();changes?.disconnect();cancelAnimationFrame(scanFrame);scope.querySelectorAll('[data-motion]').forEach(el=>{delete el.dataset.motion;el.style.removeProperty('--reveal-delay')})};
  const scan=()=>{
   scope.querySelectorAll(targets).forEach(el=>{
    if(el.dataset.motion)return;
    const siblings=Array.from(el.parentElement.children);
    el.style.setProperty('--reveal-delay',`${(siblings.indexOf(el)%3)*65}ms`);
    el.dataset.motion='pending';
    observer.observe(el);
   });
  };
  const setup=()=>{
   clear();
   if(preference.matches||!('IntersectionObserver' in window))return;
   observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)reveal(entry.target)}),{threshold:.06,rootMargin:'0px 0px 45px 0px'});
   scan();
   changes=new MutationObserver(records=>{if(records.some(r=>r.addedNodes.length)){cancelAnimationFrame(scanFrame);scanFrame=requestAnimationFrame(scan)}});
   changes.observe(scope,{childList:true,subtree:true});
  };
  const onAnimationEnd=event=>{if(event.animationName==='section-reveal'&&event.target.dataset.motion==='shown')event.target.dataset.motion='complete'};
  const onFocus=event=>{const el=event.target.closest('[data-motion="pending"]');if(el)reveal(el)};
  const updateProgress=()=>{
   scrollFrame=0;
   const distance=document.documentElement.scrollHeight-window.innerHeight;
   document.documentElement.style.setProperty('--reading-progress',String(distance>0?Math.min(1,Math.max(0,window.scrollY/distance)):0));
  };
  const onScroll=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateProgress)};
  setup();updateProgress();
  scope.addEventListener('focusin',onFocus);
  scope.addEventListener('animationend',onAnimationEnd);
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  preference.addEventListener('change',setup);
  return()=>{clear();cancelAnimationFrame(scrollFrame);scope.removeEventListener('focusin',onFocus);scope.removeEventListener('animationend',onAnimationEnd);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);preference.removeEventListener('change',setup)};
 },[path]);
}
