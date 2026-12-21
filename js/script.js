(function () {
  var h = document.documentElement;
  var b = document.getElementById('lang');
  try {
    var s = localStorage.getItem('l');
    if (s === 'es' || s === 'en') h.lang = s;
  } catch (e) {}

  if (b) {
    b.onclick = function () {
      h.lang = h.lang === 'en' ? 'es' : 'en';
      try { localStorage.setItem('l', h.lang); } catch (e) {}
    };
  }

  var y = document.getElementById('y');
  if (y) y.textContent = String(new Date().getFullYear());

  var REVIEWS = [];
  (function () {
    var l = document.getElementById('rvl');
    var sec = document.getElementById('reviews');
    if (!l || !sec || !REVIEWS.length) return;
    REVIEWS.forEach(function (r) {
      var c = document.createElement('figure'); c.className = 'rc';
      var st = document.createElement('div'); st.className = 'st'; st.textContent = '★★★★★'.slice(0, r.s || 5);
      var q = document.createElement('blockquote'); q.textContent = r.t;
      var p = document.createElement('figcaption'); p.textContent = r.n + (r.c ? ', ' + r.c : '');
      c.append(st, q, p); l.appendChild(c);
    });
    sec.hidden = false;
  })();

  (function carouselLogic() {
    var slides = document.querySelectorAll('.carousel-slide');
    var dotsContainer = document.querySelector('.carousel-dots');
    var prevBtn = document.querySelector('.carousel-btn.prev');
    var nextBtn = document.querySelector('.carousel-btn.next');
    var currentIndex = 0;
    var intervalTime = 5000;
    var timer;

    if (!dotsContainer || slides.length <= 1) return;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.onclick = function () { showSlide(i); };
      dotsContainer.appendChild(dot);
    });

    function showSlide(index) {
      var dots = dotsContainer.querySelectorAll('.dot');
      slides[currentIndex].classList.remove('active');
      if (dots[currentIndex]) dots[currentIndex].classList.remove('active');
      currentIndex = (index + slides.length) % slides.length;
      slides[currentIndex].classList.add('active');
      if (dots[currentIndex]) dots[currentIndex].classList.add('active');
      resetTimer();
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(function () { showSlide(currentIndex + 1); }, intervalTime);
    }

    if (prevBtn) prevBtn.onclick = function () { showSlide(currentIndex - 1); };
    if (nextBtn) nextBtn.onclick = function () { showSlide(currentIndex + 1); };

    resetTimer();
  })();

  var KEY = 'PEGA_AQUI_TU_ACCESS_KEY';

  function wire(fid, sid, subject) {
    var f = document.getElementById(fid);
    var s = document.getElementById(sid);
    if (!f || !s) return;
    var btn = f.querySelector('button[type="submit"]');

    f.onsubmit = function (ev) {
      ev.preventDefault();
      var en = h.lang === 'en';
      var o = { access_key: KEY, subject: subject, from_name: 'RA SOLO PAINTING website' };

      f.querySelectorAll('input,select,textarea').forEach(function (el) {
        if (el.type === 'radio') {
          if (el.checked) o.Rating = el.value + '/5';
          return;
        }
        var l = f.querySelector('label[for="' + el.id + '"] .en');
        o[l ? l.textContent : el.id] = el.value;
      });

      if (KEY.indexOf('PEGA') === 0) {
        s.textContent = en ? 'Form not connected yet.' : 'El formulario aún no está conectado.';
        return;
      }

      if (btn) btn.disabled = true;
      s.textContent = en ? 'Sending...' : 'Enviando...';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(o)
      })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.success) throw new Error('Web3Forms error');
          f.reset();
          s.textContent = en ? 'Thank you! We received your message.' : '¡Gracias! Recibimos tu mensaje.';
        })
        .catch(function () {
          s.textContent = en ? 'Could not send. Please call (360) 763-3948.' : 'No se pudo enviar. Llámanos al (360) 763-3948.';
        })
        .finally(function () {
          if (btn) btn.disabled = false;
        });
    };
  }

  wire('qf', 'st', 'New estimate request');
  wire('ff', 'st2', 'New feedback');
})();
