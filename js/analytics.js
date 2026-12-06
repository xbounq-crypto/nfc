/* Яндекс Метрика: цели. Счётчик подключён в <head> index.html (window.YM_ID). */
(function(){
var ID=window.YM_ID;if(!ID)return;
var $=function(s){return document.querySelector(s)};
function goal(name,params){try{window.ym&&ym(ID,'reachGoal',name,params)}catch(e){}}
function sec(el){var s=el.closest('section,header,footer');return s?(s.id||s.tagName.toLowerCase()):'page'}
function txt(el){return (el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,60)}

document.addEventListener('click',function(e){
  var t=e.target;if(!t.closest)return;var el;
  if(el=t.closest('#tg')){goal('click_telegram');return}
  if(el=t.closest('#mx')){goal('click_max');return}
  if(el=t.closest('#ph')){goal('click_phone');return}
  if(el=t.closest('a[href="#contact"]')){goal('click_order',{from:sec(el)});return}
  if(el=t.closest('#upb')){goal('upload_png_open');return}
  if(el=t.closest('#fch button')){goal('hero_chip',{name:txt(el)});return}
  if(el=t.closest('#ftabs button')){goal('format_switch',{name:txt(el)});return}
  if(el=t.closest('#tabs button')){goal('group_switch',{name:txt(el)});return}
  if(el=t.closest('#sw-dots button')){goal('variant_switch',{name:txt(el)});return}
  if(el=t.closest('#gd button, #pv, #nx')){goal('gallery_view',{name:txt(el)});return}
},true);

/* загрузка собственного PNG на макет (сам выбор файла) */
var uf=$('#upf');if(uf)uf.addEventListener('change',function(){if(uf.files&&uf.files[0])goal('upload_png_done')},true);

/* открытие вопросов FAQ (toggle не всплывает, ловим на захвате) */
document.addEventListener('toggle',function(e){
  var d=e.target;if(d&&d.tagName==='DETAILS'&&d.open&&d.closest('#faq')){var s=d.querySelector('summary');goal('faq_open',{q:s?txt(s):''})}
},true);

/* доскролл до блока с контактами, один раз */
var c=$('#contact');
if(c&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){
    if(en.some(function(x){return x.isIntersecting})){goal('reach_contact');io.disconnect()}
  },{threshold:.4});
  io.observe(c);
}
})();
