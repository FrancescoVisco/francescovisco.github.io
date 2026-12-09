/* SiteForge runtime: animazioni, parallasse, header, contatori, galleria, menu */
(function(){
var d=document,w=window,html=d.documentElement;html.classList.add('js');
if(w.__sfOff)w.__sfOff();var offs=[];function on(t,e,f,o){t.addEventListener(e,f,o);offs.push(function(){t.removeEventListener(e,f,o)})}w.__sfOff=function(){offs.forEach(function(f){f()})};
d.querySelectorAll('[data-thm]').forEach(function(b){on(b,'click',function(){var cur=html.dataset.theme||(w.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),nv=cur==='dark'?'light':'dark';html.dataset.theme=nv;try{localStorage.setItem('sf-theme',nv)}catch(e){}})});
var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
function cs(el,p){return getComputedStyle(el).getPropertyValue(p)}
/* titoli parola per parola */
d.querySelectorAll('[data-split] .tt').forEach(function(t){if(t.getAttribute('data-sp'))return;t.setAttribute('data-sp','1');var i=0;t.innerHTML=t.textContent.split(/(\s+)/).map(function(p){if(!p||/^\s+$/.test(p))return p;return '<span class="w" style="--wi:'+(i++)+'">'+p.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>'}).join('')});
/* contatori */
function count(el){var raw=String(el.getAttribute('data-count'));var to=parseFloat(raw.replace(',','.'));if(isNaN(to))return;var dec=(raw.split(/[.,]/)[1]||'').length,comma=raw.indexOf(',')>-1,t0=0,dur=1600;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3),v=(to*e).toFixed(dec);el.textContent=comma?v.replace('.',','):v;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
/* fine dell'ingresso a cascata: gli effetti hover tornano rapidi */
function settle(el){var st=parseFloat(cs(el,'--st'))||90,ad=parseFloat(cs(el,'--ad'))||.8,dl=parseFloat(cs(el,'--dl'))||0,n=el.querySelectorAll('[data-i]').length;setTimeout(function(){el.classList.add('is-done')},(ad+dl)*1000+n*st+80)}
function show(e){e.classList.add('is-in');if(e.hasAttribute('data-stagger'))settle(e);if(e.hasAttribute('data-count')&&!rm)count(e)}
var els=d.querySelectorAll('[data-anim],[data-split],[data-count]');
if(rm||!('IntersectionObserver' in w)){els.forEach(function(e){e.classList.add('is-in','is-done')})}
else{var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{threshold:0,rootMargin:'0px 0px -10% 0px'});els.forEach(function(e){if(e.hasAttribute('data-count'))e.textContent='0';io.observe(e)})}
/* parallasse degli sfondi */
var par=[].slice.call(d.querySelectorAll('[data-par]'));
if(par.length&&!rm){var pt=false;var upd=function(){pt=false;var vh=w.innerHeight;par.forEach(function(b){var r=b.parentNode.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;var sp=parseFloat(b.getAttribute('data-par'))||.2,lim=r.height*.17,off=-(r.top+r.height/2-vh/2)*sp;off=Math.max(-lim,Math.min(lim,off));b.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)'})};on(w,'scroll',function(){if(!pt){pt=true;requestAnimationFrame(upd)}},{passive:true});on(w,'resize',upd);upd()}
/* header durante lo scroll */
var hd=d.querySelector('.t-header');if(hd){var ly=w.scrollY;var hs=function(){var nt0=d.getElementById('navt');if(nt0&&nt0.checked)return;var y=w.scrollY;hd.classList.toggle('scrolled',y>12);if(hd.classList.contains('fx-hide')){var nt=d.getElementById('navt');hd.classList.toggle('hid',y>ly&&y>160&&!(nt&&nt.checked))}ly=y};on(w,'scroll',hs,{passive:true});var ntg=d.getElementById('navt');if(ntg)on(ntg,'change',hs);hs();var hm=function(){var nt1=d.getElementById('navt');if(nt1&&nt1.checked)return;var hh=hd.offsetHeight;if(hh)html.style.setProperty('--hdrh',hh+'px')};hm();var hmt;on(w,'resize',function(){hm();clearTimeout(hmt);hmt=setTimeout(hm,450)});if(w.ResizeObserver)new ResizeObserver(hm).observe(hd,{box:'border-box'})}
/* barra di lettura */
var pb=d.querySelector('.sprog');if(pb){var pr=function(){var h=html.scrollHeight-w.innerHeight;pb.style.transform='scaleX('+(h>0?Math.min(1,w.scrollY/h):0)+')'};on(w,'scroll',pr,{passive:true});pr()}
/* dissolvenza tra le pagine */
if(html.classList.contains('pf')&&!rm){on(d,'click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return;var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(mailto|tel|https?):/i.test(h))return;e.preventDefault();html.classList.add('leaving');setTimeout(function(){location.href=a.href},220)});on(w,'pageshow',function(){html.classList.remove('leaving')})}
/* galleria a scorrimento */
d.querySelectorAll('.car').forEach(function(c){var t=c.querySelector('.track');c.querySelectorAll('[data-car]').forEach(function(b){on(b,'click',function(){t.scrollBy({left:t.clientWidth*.8*(+b.getAttribute('data-car')),behavior:rm?'auto':'smooth'})})})});
/* menu mobile */
d.querySelectorAll('.nav a').forEach(function(a){on(a,'click',function(){var t=d.getElementById('navt');if(t)t.checked=false})});
/* lightbox delle gallerie */
var lbs=[].slice.call(d.querySelectorAll('[data-lb]')).concat([].slice.call(d.querySelectorAll('img[data-zoom]')));
if(lbs.length){var it=html.lang==='it',ov=d.createElement('div');ov.className='lb';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.innerHTML='<button class="lb-x" aria-label="'+(it?'Chiudi':'Close')+'">×</button><button class="lb-p" aria-label="'+(it?'Precedente':'Previous')+'">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-n" aria-label="'+(it?'Successiva':'Next')+'">›</button>';d.body.appendChild(ov);
var list=[],cur=0,back=null;var paint=function(){var im=list[cur],big=ov.querySelector('img');big.src=im.src;big.alt=im.alt;var fg=im.closest('figure'),cap=fg&&fg.querySelector('figcaption');ov.querySelector('figcaption').textContent=(cap?cap.textContent:'')+(list.length>1?(cap&&cap.textContent?'  ·  ':'')+(cur+1)+' / '+list.length:'');ov.classList.toggle('single',list.length<2)};
var open=function(l,i){list=l;cur=i;back=d.activeElement;paint();ov.classList.add('on');html.style.overflow='hidden';ov.querySelector('.lb-x').focus()};
var close=function(){ov.classList.remove('on');html.style.overflow='';if(back)back.focus()};
var go=function(k){cur=(cur+k+list.length)%list.length;paint()};
lbs.forEach(function(g){var l=g.tagName==='IMG'?[g]:[].slice.call(g.querySelectorAll('img')).filter(function(im){return !im.closest('a')});l.forEach(function(im,i){im.setAttribute('tabindex','0');on(im,'click',function(e){e.preventDefault();open(l,i)});on(im,'keydown',function(e){if(e.key==='Enter'){e.preventDefault();open(l,i)}})})});
on(ov,'click',function(e){if(e.target===ov||e.target.closest('.lb-x'))close();else if(e.target.closest('.lb-p'))go(-1);else if(e.target.closest('.lb-n'))go(1)});
on(d,'keydown',function(e){if(!ov.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)});
var tx=0;on(ov,'touchstart',function(e){tx=e.touches[0].clientX},{passive:true});on(ov,'touchend',function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)go(dx<0?1:-1)})}
})();