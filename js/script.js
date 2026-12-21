(function () {
  const I18N = {
    en: {
      langLabel: "ES / EN",
      heroTitle: "Exteriors that look new and hold up to Pacific Northwest rain.",
      heroSub: "Commercial and residential painting across the Pacific Northwest. Careful prep, clean lines, and a straight estimate.",
      pill: "Licensed & Bonded LLC, free estimates",
      ctaEstimate: "Get a free estimate",
      ctaWork: "See our work",
      servicesTitle: "Our services",
      howTitle: "How it works",
      recentTitle: "Recent projects",
      refTitle: "Refer a friend. You both save $100.",
      refBody: "Your friend gets $100 off their job, and you get $100 off your next job with us. They just need to mention your name when they ask for an estimate.",
      refBtn: "Ask for an estimate",
      estTitle: "Ask for an estimate",
      estBody: "Send your address, the area to paint and a few photos. We reply with a clear estimate and set a time to visit.",
      serving: "Serving the Pacific Northwest.",
      faqTitle: "Common questions",
      fbTitle: "Complaints, suggestions and ratings",
      fbSub: "Tell us how we did. Your message goes straight to the owner, and we answer every one.",
      sendBtn: "Send",
      sending: "Sending...",
      sentOk: "Thank you! We received your message.",
      sentErr: "Could not send right now. Please call or message us."
    },
    es: {
      langLabel: "EN / ES",
      heroTitle: "Exteriores que lucen nuevos y resisten la lluvia del Pacífico Noroeste.",
      heroSub: "Pintura comercial y residencial en el Pacífico Noroeste. Buena preparación, líneas limpias y estimados claros.",
      pill: "LLC con licencia y fianza, estimados gratis",
      ctaEstimate: "Pedir estimado gratis",
      ctaWork: "Ver trabajos",
      servicesTitle: "Nuestros servicios",
      howTitle: "Cómo funciona",
      recentTitle: "Proyectos recientes",
      refTitle: "Recomienda a un amigo. Ambos ahorran $100.",
      refBody: "Tu amigo recibe $100 de descuento en su trabajo y tú $100 en el siguiente. Solo debe mencionar tu nombre al pedir estimado.",
      refBtn: "Pedir estimado",
      estTitle: "Pedir un estimado",
      estBody: "Envía tu dirección, el área a pintar y algunas fotos. Te respondemos con un estimado claro y agendamos visita.",
      serving: "Sirviendo al Pacífico Noroeste.",
      faqTitle: "Preguntas frecuentes",
      fbTitle: "Quejas, sugerencias y calificaciones",
      fbSub: "Cuéntanos cómo trabajamos. Tu mensaje va directo al dueño y respondemos todos.",
      sendBtn: "Enviar",
      sending: "Enviando...",
      sentOk: "¡Gracias! Recibimos tu mensaje.",
      sentErr: "No se pudo enviar ahora. Llámanos o escríbenos."
    }
  };

  const PROJECTS = [
    {
      img: "assets/project-patio.jpg",
      en: "Patio side, caulking and trim",
      es: "Lateral de patio, sellado y molduras"
    },
    {
      img: "assets/project-exterior.jpg",
      en: "Full exterior repaint and garage doors",
      es: "Repintado exterior completo y puertas de garaje"
    },
    {
      img: "assets/project-deck.jpg",
      en: "Deck & balcony prep and finish",
      es: "Preparación y acabado de terraza y balcón"
    }
  ];

  const langBtn = document.getElementById("lang");
  let currentLang = "en";

  try {
    const saved = localStorage.getItem("site_lang");
    if (saved === "es" || saved === "en") currentLang = saved;
  } catch (_) {}

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("site_lang", lang);
    } catch (_) {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang] && I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    if (langBtn) langBtn.textContent = I18N[lang].langLabel;
    renderProject(projectIdx);
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(currentLang === "en" ? "es" : "en");
    });
  }

  // Recent projects switcher over How-It-Works background
  const howBand = document.getElementById("how-band");
  const recentCaption = document.getElementById("recent-caption");
  const prevBtn = document.getElementById("prev-project");
  const nextBtn = document.getElementById("next-project");
  let projectIdx = 0;

  function renderProject(idx) {
    const item = PROJECTS[idx];
    if (!item) return;
    if (howBand) howBand.style.backgroundImage = `url('${item.img}')`;
    if (recentCaption) recentCaption.textContent = item[currentLang] || item.en;
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      projectIdx = (projectIdx - 1 + PROJECTS.length) % PROJECTS.length;
      renderProject(projectIdx);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      projectIdx = (projectIdx + 1) % PROJECTS.length;
      renderProject(projectIdx);
    });
  }

  // Star rating selector
  const ratingInput = document.getElementById("rating-value");
  const starBtns = Array.from(document.querySelectorAll(".star-btn"));
  function setRating(val) {
    if (ratingInput) ratingInput.value = String(val);
    starBtns.forEach((btn) => {
      const v = Number(btn.dataset.value);
      btn.classList.toggle("active", v <= val);
    });
  }
  starBtns.forEach((btn) => {
    btn.addEventListener("click", () => setRating(Number(btn.dataset.value)));
  });
  setRating(5);

  // Forms (replace endpoint URLs with your real FormSubmit/Formspree endpoint)
  function bindForm(formId, endpoint) {
    const form = document.getElementById(formId);
    if (!form) return;
    const status = form.querySelector(".form-status");
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = I18N[currentLang].sending;
      }
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error("Request failed");
        if (status) status.textContent = I18N[currentLang].sentOk;
        form.reset();
        setRating(5);
      } catch (_) {
        if (status) status.textContent = I18N[currentLang].sentErr;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent =
            formId === "estimate-form" ? I18N[currentLang].ctaEstimate : I18N[currentLang].sendBtn;
        }
      }
    });
  }

  bindForm("estimate-form", "https://formsubmit.co/ajax/TU_CORREO_AQUI");
  bindForm("feedback-form", "https://formsubmit.co/ajax/TU_CORREO_AQUI");

  const y = document.getElementById("y");
  if (y) y.textContent = String(new Date().getFullYear());

  applyLang(currentLang);
})();
