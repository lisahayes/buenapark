(function () {
  var root = document.documentElement;
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.mob-drawer');
  var overlay = document.querySelector('.mob-overlay');
  function setOpen(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    root.classList.toggle('no-scroll', open);
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = drawer.querySelector('a,button'); if (f) f.focus(); }
  }
  if (burger) burger.addEventListener('click', function () { setOpen(!drawer.classList.contains('open')); });
  document.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  var mq = window.matchMedia('(min-width: 769px)');
  function onMq(e) { if (e.matches) setOpen(false); }
  if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);

  document.querySelectorAll('.faq-q').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.parentNode.nextElementSibling;
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
      a.style.maxHeight = open ? '0px' : a.scrollHeight + 'px';
    });
  });
})();
