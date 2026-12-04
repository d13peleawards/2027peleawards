/* Replaces the two bits of Gatsby/React behavior the static archive pages lost:
   1. judge "BIO" toggles   2. the mobile menu. No dependencies. */
(function () {
  // 1. BIO toggles: each judge card holds a collapsed div (height:0; opacity:0) next to its button.
  document.querySelectorAll('button').forEach(function (btn) {
    if (btn.getAttribute('display') === ',none') return; // hamburger
    var el = btn, panel = null;
    for (var i = 0; i < 4 && el && !panel; i++) {
      el = el.parentElement;
      if (el) panel = el.querySelector('div[style*="height:0"][style*="opacity:0"]');
    }
    if (!panel) return;
    var icon = btn.querySelector('svg');
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.style.height = open ? 'auto' : '0';
      panel.style.opacity = open ? '1' : '0';
      panel.style.overflow = open ? 'visible' : 'hidden';
      if (icon) { icon.style.transition = 'transform 200ms ease-out'; icon.style.transform = open ? 'rotate(45deg)' : ''; }
    });
  });

  // 2. Mobile menu: the old site rendered it in React; rebuild it from the desktop nav links.
  var burger = document.querySelector('button[display=",none"]');
  var links = document.querySelectorAll('div[display="none,flex"] a');
  if (!burger || !links.length) return;
  var color = getComputedStyle(links[0]).color;
  var panel = document.createElement('nav');
  panel.setAttribute('aria-label', 'Menu');
  panel.style.cssText = 'display:none;position:fixed;top:0;left:0;right:0;z-index:1000;background:#fff;' +
    'padding:6.5rem 1.875rem 2rem;box-shadow:0 10px 30px rgba(0,0,0,.25);max-height:100vh;overflow:auto';
  var close = document.createElement('button');
  close.setAttribute('aria-label', 'Close menu');
  close.textContent = '×';
  close.style.cssText = 'position:absolute;top:1.25rem;right:1.5rem;font-size:3rem;line-height:1;background:none;border:0;cursor:pointer;color:' + color;
  panel.appendChild(close);
  links.forEach(function (a) {
    var c = document.createElement('a');
    c.href = a.href;
    c.textContent = a.textContent.trim();
    c.style.cssText = 'display:block;padding:.35rem 0;font-size:2rem;font-weight:700;text-transform:uppercase;text-decoration:none;color:' + color +
      ';font-family:' + getComputedStyle(a).fontFamily;
    panel.appendChild(c);
  });
  document.body.appendChild(panel);
  function set(open) { panel.style.display = open ? 'block' : 'none'; burger.setAttribute('aria-expanded', String(open)); }
  burger.setAttribute('aria-label', 'Open menu');
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', function () { set(true); });
  close.addEventListener('click', function () { set(false); });
  panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
