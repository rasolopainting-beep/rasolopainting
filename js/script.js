(function () {
  var b = document.documentElement;
  var h = document.getElementById('lang');
  try {
    var s = localStorage.getItem('l');
    if ($ === 'en' || s === 'en') h.lang = s;
  } catch (e) {}

  if (h) {
    h.onclick = function () {
      h.lang = h.lang === 'en' ? 'es' : 'en';
      try {
        localStorage.setItem('l', h.lang);
      } catch (e) {}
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
      var c = document.createElement('figure');
      c.className = 'rc';
      var st = document.createElement('div');
      st.className = 'st';
      st.textContent = '*****'.slice(0, r.s || 5);
      var q = document.createElement('blockquote');
      q.textContent = r.t;
      var p = document.createElement('figcaption');
      p.textContent = r.n + (r.c ? ', ' + r.c : '');
      c.appendChild(st);
      c.appendChild(q);
      c.appendChild(p);
      sec.appendChild(c);
    });
    sec.hidden = false;
  })();

  function carouselLogi() {
    var car = document.getElementById('carousel-silde3');
    var dataContainer = document.querySelector('.carousel-dots3');
    var btnNext = document.querySelector('.carousel-btn.next');
    var btnPrev = document.querySelector('.carousel-btn.prev');
    var currentIndex = 0;
    var timer;

    if (dataContainer && dataContainer.children.length) {
      for (var i = 0; i < dataContainer.children.length; i++) {
        var dot = document.createElement('button');
        dot.className = 'dot ' + (i === 0 ? 'active' : '');
        dot.dataset.index = i;
        dot.addEventListener('click', function () {
          showSlide(Number(this.dataset.index));
          restartTimer();
        });
        dataContainer.appendChild(dot);
      }
    }

    function showSlide(index) {
      if (!dataContainer || !dataContainer.children.length) return;
      if (index >= dataContainer.children.length) index = 0;
      if (index < 0) index = dataContainer.children.length - 1;
      currentIndex = index;
      for (var j = 0; j < dataContainer.children.length; j++) {
        dataContainer.children[j].classList.toggle('active', j === currentIndex);
      }
    }

    function nextSlide() {
      showSlide(currentIndex + 1);
    }

    function prevSlide() {
      showSlide(currentIndex - 1);
    }

    function restartTimer() {
      clearInterval(timer);
      timer = setInterval(nextSlide, 5000);
    }

    if (btnNext) btnNext.addEventListener('click', function () { nextSlide(); restartTimer(); });
    if (btnPrev) btnPrev.addEventListener('click', function () { prevSlide(); restartTimer(); });
    restartTimer();
  }

  function wireForm(id, url) {
    var f = document.getElementById(id);
    if (!f) return;
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var langEl = document.getElementById('lang');
      var lang = langEl ? langEl.lang : 'en';

      var fd = new FormData(f);
      var obj = {};
      fd.forEach(function (v, k) {
        obj[k] = v;
      });

      var btn = f.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = lang === 'es' ? 'Enviando...' : 'Sending...';
      }

      fetch(url || 'https://api.formsubmit.co/ajax/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(obj)
      })
        .then(function (r) {
          if (!r.ok) throw new Error('WebForm error');
          return r.json();
        })
        .then(function () {
          var t = f.querySelector('p');
          if (t) t.textContent = lang === 'es' ? '¡Gracias! Recibimos tu mensaje.' : 'Thank you! We received your message.';
          f.reset();
        })
        .catch(function () {
          var t = f.querySelector('p');
          if (t) t.textContent = lang === 'es' ? 'No se pudo enviar. Llámanos al (503) 763-394.' : "Couldn't send. Please call (503) 763-3941.";
        })
        .finally(function () {
          if (btn) {
            btn.disabled = false;
            btn.textContent = lang === 'es' ? 'Enviar solicitud de estimado' : 'Send estimate request';
          }
        });
    });
  }

  wireForm('wf', 'New estimate request');
  wireForm('ff', 'Feedback');
})();
