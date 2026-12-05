(function(){var l=localStorage.getItem('lang')||'bn';
function set(x){document.body.className=x;localStorage.setItem('lang',x);document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.set===x)});document.documentElement.lang=x}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){set(b.dataset.set)}});set(l)})})();
