/* =====================================================================
   DON POLLO · Landing Page Esencial
   JavaScript puro, sin librerías.

   ÍNDICE
   1. CONFIGURACIÓN  <-- lo único que tenés que editar
   2. Enlaces de WhatsApp
   3. Menú del celular
   4. Botón flotante de WhatsApp
   5. Carrusel de productos
   6. Formulario de contacto
   7. Redes sociales y año del pie
   8. Aparición suave al hacer scroll
   ===================================================================== */
(function () {
  'use strict';

  /* ===================================================================
     1. CONFIGURACIÓN
     =================================================================== */
  var CONFIG = {
    // Número de WhatsApp con código de país y SIN "+", espacios ni guiones.
    // Argentina celular: 549 + código de área sin 0 + número sin 15.
    // Ejemplo: 5493815551234
    whatsappNumber: '549XXXXXXXXXX', // [COMPLETAR]

    // Mensaje que aparece escrito cuando la persona toca el botón.
    whatsappMessage: 'Hola! Vi tu página y quiero consultar por…',

    // Formulario. Elegí UNA opción (ver README):
    //  - Formspree:  'https://formspree.io/f/XXXXXXXX'
    //  - Web3Forms:  'https://api.web3forms.com/submit' (+ formAccessKey)
    formEndpoint: 'https://formspree.io/f/XXXXXXXX', // [COMPLETAR]
    formAccessKey: '', // solo para Web3Forms (la clave pública que te dan por email)

    // Redes sociales (dejá vacío '' para no mostrarlas). Ejemplo: 'https://instagram.com/donpollo'
    social: {
      Instagram: '',
      Facebook: ''
    }
  };

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ===================================================================
     2. ENLACES DE WHATSAPP
     Todos los elementos con [data-whatsapp] reciben el mismo enlace.
     =================================================================== */
  var waUrl = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(CONFIG.whatsappMessage);
  if (/X{4,}/.test(CONFIG.whatsappNumber)) {
    console.warn('[Don Pollo] Falta configurar whatsappNumber en js/main.js');
  }
  $$('[data-whatsapp]').forEach(function (a) {
    a.setAttribute('href', waUrl);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });

  /* ===================================================================
     3. MENÚ DEL CELULAR
     =================================================================== */
  (function menu() {
    var toggle = $('.menu-toggle');
    var nav = $('#menu');
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    // Cerrar al elegir una sección
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    // Cerrar con Escape y devolver el foco al botón
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    // Al agrandar la pantalla, dejar todo en estado cerrado
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) setOpen(false); });
  })();

  /* ===================================================================
     4. BOTÓN FLOTANTE DE WHATSAPP
     Aparece al pasar el inicio y se esconde sobre Contacto y el pie
     para no tapar contenido.
     =================================================================== */
  (function floatButton() {
    var btn = $('.wa-float');
    var hero = $('.hero');
    if (!btn || !hero || !hasIO) return;

    var heroGone = false;
    var overlap = 0; // cuántas secciones "sin botón" están a la vista

    function update() { btn.classList.toggle('is-visible', heroGone && overlap === 0); }

    btn.removeAttribute('hidden');
    new IntersectionObserver(function (entries) {
      heroGone = !entries[0].isIntersecting;
      update();
    }).observe(hero);

    var hideOn = $$('#contacto, .site-footer');
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target);
      });
      overlap = visible.size;
      update();
    }, { threshold: 0.15 });
    hideOn.forEach(function (el) { io.observe(el); });
  })();

  /* ===================================================================
     5. CARRUSEL DE PRODUCTOS
     El deslizamiento lo resuelve el CSS (scroll-snap). Acá se suman
     las flechas, los puntos y el estado de cada control.
     =================================================================== */
  (function carousel() {
    var root = $('[data-carousel]');
    if (!root) return;
    var track = $('.carousel__track', root);
    var slides = $$('.carousel__slide', root);
    var controls = $('.carousel__controls', root);
    var prev = $('.carousel__btn--prev', root);
    var next = $('.carousel__btn--next', root);
    var dotsBox = $('[data-carousel-dots]');
    if (!track || slides.length < 2) return;

    var dots = [];
    controls.removeAttribute('hidden');

    if (dotsBox) {
      slides.forEach(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel__dot';
        b.setAttribute('aria-label', 'Ir a la foto ' + (i + 1) + ' de ' + slides.length);
        b.addEventListener('click', function () { goTo(i); });
        dotsBox.appendChild(b);
        dots.push(b);
      });
      dotsBox.removeAttribute('hidden');
    }

    function current() {
      return Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    }
    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    function update() {
      var i = current();
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      dots.forEach(function (d, n) { d.setAttribute('aria-current', n === i ? 'true' : 'false'); });
    }

    prev.addEventListener('click', function () { goTo(current() - 1); });
    next.addEventListener('click', function () { goTo(current() + 1); });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', function () { goTo(current()); update(); });

    // Flechas del teclado con el carrusel enfocado
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
    });

    update();
  })();

  /* ===================================================================
     6. FORMULARIO DE CONTACTO
     Validación en el navegador, anti-spam (honeypot) y envío por
     Formspree o Web3Forms al email del cliente.
     =================================================================== */
  (function form() {
    var f = $('#contact-form');
    if (!f) return;
    var status = $('#form-status');
    var submit = $('button[type="submit"]', f);

    var rules = {
      nombre: function (v) { return v.length >= 2 ? '' : 'Escribí tu nombre.'; },
      contacto: function (v) {
        var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        var digits = v.replace(/\D/g, '');
        var isPhone = /^[\d\s()+\-.]+$/.test(v) && digits.length >= 8;
        return isEmail || isPhone ? '' : 'Ingresá un email válido o un teléfono (mínimo 8 números).';
      },
      mensaje: function (v) { return v.length >= 10 ? '' : 'Contanos un poco más (mínimo 10 caracteres).'; }
    };

    function setError(name, msg) {
      var input = f.elements[name];
      var out = $('#err-' + name);
      if (!input || !out) return;
      out.textContent = msg;
      out.hidden = !msg;
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    function setStatus(msg, kind) {
      status.textContent = msg;
      status.className = 'form__status' + (kind ? ' is-' + kind : '');
    }
    function validateField(name) {
      var msg = rules[name](f.elements[name].value.trim());
      setError(name, msg);
      return !msg;
    }

    // Revalidar al salir de cada campo y al corregir un error
    Object.keys(rules).forEach(function (name) {
      var el = f.elements[name];
      el.addEventListener('blur', function () { validateField(name); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) validateField(name); });
    });

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('', '');

      var ok = true, firstBad = null;
      Object.keys(rules).forEach(function (name) {
        if (!validateField(name)) { ok = false; if (!firstBad) firstBad = f.elements[name]; }
      });
      if (!ok) {
        setStatus('Revisá los campos marcados.', 'error');
        firstBad.focus();
        return;
      }

      // Honeypot: si un bot lo completó, simulamos éxito sin enviar nada
      if (f.elements.website && f.elements.website.value) {
        f.reset();
        setStatus('¡Listo! Recibimos tu consulta y te respondemos a la brevedad.', 'ok');
        return;
      }

      if (/X{4,}/.test(CONFIG.formEndpoint)) {
        setStatus('El formulario todavía no está activo. Escribinos por WhatsApp y te respondemos al toque.', 'error');
        return;
      }

      var data = new FormData(f);
      data.delete('website');
      if (CONFIG.formAccessKey) {
        data.append('access_key', CONFIG.formAccessKey);
        data.append('subject', 'Nueva consulta desde la web de Don Pollo');
      }

      submit.disabled = true;
      setStatus('Enviando…', '');

      fetch(CONFIG.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (json) {
            // Formspree responde 200 + ok:true; Web3Forms responde success:true
            if (res.ok && json.success !== false) return;
            throw new Error('send_failed');
          });
        })
        .then(function () {
          f.reset();
          Object.keys(rules).forEach(function (n) { setError(n, ''); });
          setStatus('¡Listo! Recibimos tu consulta y te respondemos a la brevedad.', 'ok');
        })
        .catch(function () {
          setStatus('No pudimos enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.', 'error');
        })
        .then(function () { submit.disabled = false; });
    });
  })();

  /* ===================================================================
     7. REDES SOCIALES Y AÑO DEL PIE
     =================================================================== */
  (function footer() {
    var year = $('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());

    var list = $('[data-social]');
    if (!list) return;
    var names = Object.keys(CONFIG.social).filter(function (n) { return CONFIG.social[n]; });
    names.forEach(function (n) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = CONFIG.social[n];
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = n;
      li.appendChild(a);
      list.appendChild(li);
    });
    if (names.length) list.removeAttribute('hidden');
  })();

  /* ===================================================================
     8. APARICIÓN SUAVE AL HACER SCROLL
     Sin soporte o con "reducir movimiento" no se agrega .reveal-on: todo queda visible.
     =================================================================== */
  (function reveal() {
    var items = $$('[data-reveal]');
    if (!items.length) return;
    if (!hasIO || reduceMotion) return;
    document.documentElement.classList.add('reveal-on');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  })();
})();
