(function(){
  var hd=document.querySelector('.hd'), b=document.querySelector('.burger');
  if(b){b.addEventListener('click',function(){
    var o=hd.classList.toggle('open');
    b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Закрыть меню':'Открыть меню');
  });
  document.querySelectorAll('.nav a,.hd__mob-cta a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');b.setAttribute('aria-expanded',false)})});}

  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -4% 0px'});
    items.forEach(function(el){io.observe(el)});
  }else{items.forEach(function(el){el.classList.add('in')})}

  var f=document.getElementById('form');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var m=f.querySelector('.form__msg'), n=f.name.value.trim(), p=f.phone.value.trim(), t=f.task.value.trim();
    if(!n||!p||!t||!f.agree.checked){m.className='form__msg err';m.textContent='Заполните имя, телефон и задачу и поставьте согласие.';return}
    var body='Имя: '+n+'\nТелефон: '+p+'\nЧто нужно: '+t;
    m.className='form__msg';m.textContent='Открываем почтовую программу с готовым письмом.';
    location.href='mailto:ferosplav_03@mail.ru?subject='+encodeURIComponent('Заявка с сайта')+'&body='+encodeURIComponent(body);
  })}
})();
