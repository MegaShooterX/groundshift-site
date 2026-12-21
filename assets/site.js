// vídeos só tocam quando aparecem na tela (e mudos, em laço); o do herói começa ao carregar
(function () {
  var vids = document.querySelectorAll('video[data-lazy]');
  if (!('IntersectionObserver' in window)) { vids.forEach(function (v) { v.setAttribute('controls', ''); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.dataset.loaded) { v.src = v.dataset.src; v.dataset.loaded = '1'; }
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (v.dataset.loaded) { v.pause(); }
    });
  }, { threshold: 0.35 });
  vids.forEach(function (v) { io.observe(v); });
})();

// trailer: o botão grande começa o vídeo com som; botão de som nos vídeos curtos e nos cartões
(function () {
  var box = document.getElementById('theater'), big = document.getElementById('playbig');
  if (box && big) {
    var v = box.querySelector('video');
    big.addEventListener('click', function () { box.classList.add('on'); v.muted = false; v.play(); });
  }
  document.querySelectorAll('.media video,.short video').forEach(function (v) {
    var b = document.createElement('button');
    b.className = 'snd'; b.type = 'button'; b.setAttribute('aria-label', 'Sound');
    var on = '<svg class="i"><use href="#i-volume"/></svg>', off = '<svg class="i"><use href="#i-mute"/></svg>';
    b.innerHTML = off;
    b.addEventListener('click', function (e) { e.stopPropagation(); v.muted = !v.muted; b.innerHTML = v.muted ? off : on; });
    v.parentNode.appendChild(b);
  });
})();
