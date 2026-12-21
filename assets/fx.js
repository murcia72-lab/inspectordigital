(function(){
var u=encodeURIComponent(location.href.split('#')[0]),t=encodeURIComponent(document.title);
var m={wa:'https://wa.me/?text='+t+'%20'+u,fb:'https://www.facebook.com/sharer/sharer.php?u='+u,x:'https://twitter.com/intent/tweet?text='+t+'&url='+u,li:'https://www.linkedin.com/sharing/share-offsite/?url='+u};
document.querySelectorAll('[data-share]').forEach(function(a){a.href=m[a.getAttribute('data-share')];a.target='_blank';a.rel='noopener'});
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!('IntersectionObserver' in window))return;
var els=document.querySelectorAll('section:not(#inicio):not(.hero) > div > *, .body > *, .sharebox .in > *');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');io.observe(el)}});
})();