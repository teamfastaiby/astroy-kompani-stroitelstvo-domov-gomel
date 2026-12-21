(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){nav.classList.toggle('mopen')});}
  $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav&&nav.classList.remove('mopen')});});

  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.05,rootMargin:'0px 0px -40px 0px'});
  }
  function rev(){$$('.rv').forEach(function(el){if(io){io.observe(el)}else{el.classList.add('in')}});}

  function acc(){
    $$('.faq__q').forEach(function(b){
      b.addEventListener('click',function(){
        var item=b.closest('.faq__i'),panel=$('.faq__a',item),open=item.classList.contains('on');
        $$('.faq__i').forEach(function(o){o.classList.remove('on');var pp=$('.faq__a',o);if(pp)pp.style.maxHeight='0px';});
        if(!open){item.classList.add('on');panel.style.maxHeight=(panel.scrollHeight+40)+'px';}
      });
    });
  }

  /* фильтр каталога */
  function chips(){
    var box=$('#cat'); if(!box) return;
    var items=$$('.obj',box);
    $$('.chip').forEach(function(c){
      c.addEventListener('click',function(){
        $$('.chip').forEach(function(o){o.classList.remove('on')});
        c.classList.add('on');
        var k=c.getAttribute('data-cat');
        items.forEach(function(it){
          var ok = (k==='all' || it.getAttribute('data-cat')===k);
          it.classList.toggle('hide',!ok);
        });
      });
    });
  }

  /* модалка объекта */
  function modal(){
    var box=$('#modal'); if(!box) return;
    var boxIn=$('#modalIn',box), boxPh=$('#modalPh',box);
    function open(card){
      var img=$('img',card), t=$('h3',card), p=$('.obj__desc',card), hid=$('.obj__hidden',card);
      boxPh.innerHTML='<img src="'+(img?img.getAttribute('src'):'')+'" alt="'+(t?t.textContent:'')+'">';
      boxIn.innerHTML='<div class="lbl">объект</div><h3>'+(t?t.textContent:'')+'</h3><p>'+(p?p.textContent:'')+'</p>'+(hid?hid.innerHTML:'')+
        '<div class="modal__cta"><a class="btn" href="tel:+375447022022">Позвонить</a><a class="btn btn--gh" href="finirovanie.html">Как оплатить</a></div>';
      box.classList.add('open');
      document.body.style.overflow='hidden';
    }
    function close(){box.classList.remove('open');document.body.style.overflow='';}
    $$('.obj').forEach(function(c){
      c.addEventListener('click',function(e){
        if(e.target.closest('a')) return;
        open(c);
      });
    });
    $$('.modal__bg,.modal__x',box).forEach(function(el){el.addEventListener('click',close)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }

  /* финансирование */
  function fin(){
    var box=$('#fin'); if(!box) return;
    $$('.fin__i',box).forEach(function(it){
      it.addEventListener('click',function(){
        var was=it.classList.contains('on');
        $$('.fin__i',box).forEach(function(o){o.classList.remove('on')});
        if(!was) it.classList.add('on');
      });
    });
  }

  function init(){rev();acc();chips();modal();fin();}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
