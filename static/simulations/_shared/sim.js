/* Shared by every simulation: frame height, dark mode, keyboard and screen-reader support. */
(function () {
  var root = document.documentElement;

  // ---- Dark mode: follow the site's theme
  function isLightPage() {
    var nodes = [document.body, root];
    for (var i = 0; i < nodes.length; i++) {
      var m = getComputedStyle(nodes[i]).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.1)) return 0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2] > 128;
    }
    return true;
  }
  function watchTheme() {
    // A page with its own dark design opts out of the automatic one.
    if (root.hasAttribute('data-own-theme')) return;
    var light = isLightPage();
    var parentRoot;
    try { parentRoot = window.parent !== window && window.parent.document.documentElement; } catch (e) { /* embedded elsewhere */ }
    if (!parentRoot) return;
    var apply = function () {
      root.classList.toggle('sim-dark', light && parentRoot.getAttribute('data-theme') === 'dark');
    };
    apply();
    new MutationObserver(apply).observe(parentRoot, {attributes: true, attributeFilter: ['data-theme']});
  }

  // ---- Frame height: tell the page how tall the content really is
  function contentHeight() {
    var bottom = 0;
    Array.prototype.forEach.call(document.body.children, function (el) {
      var position = getComputedStyle(el).position;
      if (position === 'fixed' || position === 'absolute' || !el.getClientRects().length) return;
      bottom = Math.max(bottom, el.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(el).marginBottom) || 0));
    });
    var body = getComputedStyle(document.body);
    return Math.ceil(bottom + window.scrollY + (parseFloat(body.paddingBottom) || 0) + (parseFloat(body.marginBottom) || 0));
  }
  var last = 0;
  var grows = 0;
  function sendHeight() {
    var h = contentHeight();
    if (!h || window.parent === window || (h <= window.innerHeight && window.innerHeight - h < 2)) return;
    // Stop if the content only grows because the frame does.
    grows = h > last && window.innerHeight >= last ? grows + 1 : 0;
    if (grows > 20) return;
    last = h;
    window.parent.postMessage({iframeHeight: h}, window.location.origin);
  }
  function queueHeight() { requestAnimationFrame(sendHeight); }

  // ---- Keyboard and screen readers: make clickable boxes behave like buttons
  var NATIVE = 'a[href],button,input,select,textarea,label,summary,option';
  function name(el) {
    return (el.getAttribute('placeholder') || el.id || 'Option').replace(/[-_]/g, ' ');
  }
  function labelFor(el) {
    if ((el.labels && el.labels.length) || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return;
    var before = el.previousElementSibling;
    var row = el.parentElement && el.parentElement.previousElementSibling;
    var near = [before, row].filter(Boolean).map(function (n) { return n.textContent.trim(); })
      .find(function (t) { return t && t.length < 120; });
    if (!near && el.type === 'checkbox' && el.parentElement) near = el.parentElement.textContent.trim().slice(0, 120);
    el.setAttribute('aria-label', near || name(el));
  }
  function syncState(el) {
    if (!el.dataset.simButton) return;
    var c = el.classList;
    var on = ['selected', 'active', 'checked', 'done', 'open', 'expanded', 'completed'].some(function (k) { return c.contains(k); });
    if (on || el.hasAttribute('aria-pressed')) {
      if (el.getAttribute('aria-pressed') !== String(on)) el.setAttribute('aria-pressed', String(on));
    }
  }
  function enhance() {
    document.querySelectorAll('input,select,textarea').forEach(labelFor);
    document.querySelectorAll('button').forEach(function (b) {
      if (!/[\p{L}\p{N}]/u.test(b.textContent) && !b.getAttribute('aria-label') && !b.title) {
        b.setAttribute('aria-label', /[×✕✖]/.test(b.textContent) ? 'Close' : name(b));
      }
    });
    document.querySelectorAll('body *').forEach(function (el) {
      if (el.dataset.simButton || el.closest(NATIVE) || el.hasAttribute('tabindex')) return;
      var explicit = el.hasAttribute('onclick') || typeof el.onclick === 'function';
      if (!explicit) {
        if (getComputedStyle(el).cursor !== 'pointer') return;
        if (el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer') return;
      }
      el.dataset.simButton = '1';
      el.tabIndex = 0;
      // A button may not contain other controls, so those boxes stay plain groups.
      el.setAttribute('role', el.querySelector(NATIVE + ',[onclick]') ? 'group' : 'button');
      syncState(el);
    });
    document.querySelectorAll('[id*="feedback" i],[id*="result" i],[id*="verdict" i],[id*="summary" i],[class~="feedback"]').forEach(function (el) {
      if (!el.hasAttribute('aria-live') && !el.closest(NATIVE)) el.setAttribute('aria-live', 'polite');
    });
  }
  document.addEventListener('keydown', function (e) {
    var el = e.target;
    if ((e.key !== 'Enter' && e.key !== ' ') || !el.dataset || !el.dataset.simButton) return;
    e.preventDefault();
    el.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, view: window}));
  });

  function start() {
    watchTheme();
    enhance();
    var pending;
    new MutationObserver(function (changes) {
      changes.forEach(function (c) { if (c.type === 'attributes') syncState(c.target); });
      if (!pending) pending = requestAnimationFrame(function () { pending = 0; enhance(); sendHeight(); });
    }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden']});
    if (window.ResizeObserver) new ResizeObserver(queueHeight).observe(document.body);
    window.addEventListener('resize', queueHeight);
    document.addEventListener('click', function () { grows = 0; });
    [0, 300, 1000, 3000].forEach(function (ms) { setTimeout(sendHeight, ms); });
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
