const slides=['assets/carousel-01.png','assets/carousel-02.png','assets/carousel-03.png','assets/carousel-04.png','assets/carousel-05.png','assets/carousel-06.png'];let current=0;const image=document.getElementById('carousel-image'),count=document.getElementById('slide-count'),dots=[...document.querySelectorAll('#dots button')];function showSlide(n){current=(n+slides.length)%slides.length;image.src=slides[current];image.alt=`PickMeRight carousel slide ${current+1} of 6`;count.textContent=`${String(current+1).padStart(2,'0')} / 06`;dots.forEach((d,i)=>d.classList.toggle('active',i===current));}document.getElementById('prev').addEventListener('click',()=>showSlide(current-1));document.getElementById('next').addEventListener('click',()=>showSlide(current+1));dots.forEach((d,i)=>d.addEventListener('click',()=>showSlide(i)));const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();

/* Social Media Management section */
document.documentElement.classList.add('js');
(function(){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt=n=>n.toLocaleString('en-US');
  function countUp(el){
    const end=+el.dataset.count,pre=el.dataset.prefix||'';
    if(reduce){return;}
    const t0=performance.now(),dur=1100;
    (function tick(t){const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=pre+fmt(Math.round(end*e));if(p<1)requestAnimationFrame(tick);})(t0);
  }
  const items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{entries.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');const n=en.target.querySelector('[data-count]');if(n)countUp(n);io.unobserve(en.target);});},{threshold:.15});
    items.forEach(el=>io.observe(el));
  }else{items.forEach(el=>el.classList.add('in'));}

  /* Magnitudo gallery: add image filenames here. Only images that exist are shown. */
  const magnitudoDesigns=['assets/magnitudo-01.png','assets/magnitudo-02.png','assets/magnitudo-03.png','assets/magnitudo-04.png','assets/magnitudo-05.png','assets/magnitudo-06.png'];
  const wrap=document.getElementById('social-gallery'),grid=document.getElementById('gallery-grid');
  magnitudoDesigns.forEach((src,i)=>{
    const img=new Image();
    img.onload=()=>{
      const a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener';
      img.alt='Magnitudo Technologies social media design '+(i+1);img.loading='lazy';
      a.appendChild(img);a.className='reveal';grid.appendChild(a);wrap.hidden=false;
      requestAnimationFrame(()=>a.classList.add('in'));
    };
    img.src=src;
  });
})();
