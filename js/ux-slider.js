/* v44 (Alex, 30/11): Producto en móvil y tablet — los casos en un slider lateral, como el de la primera web.
   El slider es scroll horizontal nativo con imán (CSS: .ux__casos); aquí solo el contador, las barras y las flechas. */
(function () {
  var caja = document.querySelector('[data-ux-slider]');
  if (!caja) return;
  var lista = caja.querySelector('.ux__casos');
  var n = caja.querySelector('[data-ux-n]');
  var barras = [].slice.call(caja.querySelectorAll('.ux__nav-barras span'));
  var prev = caja.querySelector('[data-ux-prev]'), next = caja.querySelector('[data-ux-next]');
  if (!lista || !barras.length) return;
  var items = [].slice.call(lista.children);
  var actual = 0;

  function indice() {
    // la tarjeta cuyo borde izquierdo está más cerca del borde izquierdo visible de la lista
    var x = lista.getBoundingClientRect().left + parseFloat(getComputedStyle(lista).scrollPaddingLeft || 0);
    var mejor = 0, d = Infinity;
    items.forEach(function (it, i) { var dd = Math.abs(it.getBoundingClientRect().left - x); if (dd < d) { d = dd; mejor = i; } });
    // al final del todo, la última
    if (lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 4) mejor = items.length - 1;
    return mejor;
  }
  function pintar() {
    var i = indice();
    if (i === actual && n.textContent) return;
    actual = i;
    n.textContent = String(i + 1).padStart(2, '0');
    barras.forEach(function (b, k) { b.classList.toggle('is-on', k === i); });
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === items.length - 1;
  }
  var raf = 0;
  lista.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(pintar); }, { passive: true });
  function ir(i) {
    i = Math.max(0, Math.min(items.length - 1, i));
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pad = parseFloat(getComputedStyle(lista).scrollPaddingLeft || 0);
    lista.scrollTo({ left: lista.scrollLeft + items[i].getBoundingClientRect().left - lista.getBoundingClientRect().left - pad, behavior: reduce ? 'auto' : 'smooth' });
  }
  if (prev) prev.addEventListener('click', function () { ir(actual - 1); });
  if (next) next.addEventListener('click', function () { ir(actual + 1); });
  barras.forEach(function (b, k) { b.addEventListener('click', function () { ir(k); }); });
  n.textContent = '';
  pintar();
})();
