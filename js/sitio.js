(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Contacto ---------- */
  const c = window.CONTACTO || {};
  const caja = $('#contacto-opciones');
  const canales = [];
  const wa = (c.whatsapp || '').replace(/\D/g, '');
  const tel = (c.telefono || '').replace(/[^\d+]/g, '');
  const correo = (c.correo || '').trim();
  const mensaje = encodeURIComponent(c.mensaje || '');
  if (wa) canales.push(['Escribir por WhatsApp', `https://wa.me/${wa}?text=${mensaje}`, true]);
  if (tel) canales.push([`Llamar al ${c.telefono.trim()}`, `tel:${tel}`]);
  if (correo) canales.push(['Enviar un correo', `mailto:${correo}?subject=${encodeURIComponent('Casa en arriendo en Chada')}&body=${mensaje}`]);

  // El botón del inicio usa el primer canal disponible; sin canales, baja a la sección de contacto
  $$('[data-contacto]').forEach((a) => {
    a.href = canales.length ? canales[0][1] : '#contacto';
    if (!wa) a.textContent = 'Consultar por la casa';
    else { a.target = '_blank'; a.rel = 'noopener'; }
  });

  if (canales.length) {
    caja.replaceChildren(...canales.map(([texto, destino, externo], i) => {
      const a = document.createElement('a');
      a.className = i ? 'boton boton-claro' : 'boton';
      a.href = destino;
      a.textContent = texto;
      if (externo) { a.target = '_blank'; a.rel = 'noopener'; }
      return a;
    }));
  } else if (c.pendienteTitulo) {
    const p = document.createElement('p');
    p.className = 'pendiente';
    const titulo = document.createElement('strong');
    titulo.textContent = c.pendienteTitulo;
    p.replaceChildren(titulo, c.pendienteTexto || '');
    caja.replaceChildren(p);
  }

  /* ---------- Menú ---------- */
  const menu = $('#menu');
  const botonMenu = $('.menu-boton');
  const abrirMenu = (si) => {
    menu.classList.toggle('abierto', si);
    botonMenu.setAttribute('aria-expanded', si);
    botonMenu.textContent = si ? 'Cerrar' : 'Menú';
  };
  botonMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.barra')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); botonMenu.focus(); }
  });

  /* ---------- Aparición al desplazarse y sección actual ---------- */
  if ('IntersectionObserver' in window) {
    if (!sinMovimiento.matches) {
      const ver = new IntersectionObserver((entradas) => entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove('espera');
        ver.unobserve(e.target);
      }), { rootMargin: '0px 0px -6% 0px' });
      $$('.aparece').forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('espera'); ver.observe(el); }
      });
    }
    const enlaces = $$('a', menu);
    const actual = new IntersectionObserver((entradas) => entradas.forEach((e) => {
      const a = enlaces.find((x) => x.hash === `#${e.target.id}`);
      if (!a) return;
      if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -54% 0px' });
    $$('main section[id]').forEach((s) => actual.observe(s));
  }

  /* ---------- Visor de fotos ---------- */
  const visor = $('.visor');
  if (!visor.showModal) return; // sin soporte, cada foto se abre como enlace normal
  const imagen = $('.visor-escena img');
  const escena = $('.visor-escena');
  const fotos = $$('[data-foto]').map((a) => ({
    id: a.dataset.foto, src: a.getAttribute('href'), pie: a.dataset.pie, alt: $('img', a).alt
  }));
  let n = 0;
  let turno = 0;
  let cierre;

  const mostrar = (i) => {
    n = (i + fotos.length) % fotos.length;
    const f = fotos[n];
    const mio = ++turno;
    imagen.classList.remove('lista');
    $('.visor-cuenta').textContent = `${n + 1} de ${fotos.length}`;
    $('.visor-pie').textContent = f.pie;
    const previa = new Image();
    previa.onload = previa.onerror = () => {
      if (mio !== turno) return; // ya se pidió otra foto
      imagen.src = f.src;
      imagen.alt = f.alt;
      void imagen.offsetWidth; // fija el estado inicial para que la transición se vea
      imagen.classList.add('lista');
    };
    previa.src = f.src;
    [n + 1, n - 1].forEach((k) => { new Image().src = fotos[(k + fotos.length) % fotos.length].src; });
  };

  const abrir = (id) => {
    clearTimeout(cierre);
    if (!visor.open) visor.showModal();
    document.documentElement.classList.add('visor-abierto');
    void visor.offsetWidth;
    visor.classList.add('visible');
    mostrar(Math.max(0, fotos.findIndex((f) => f.id === id)));
  };
  const cerrar = () => {
    visor.classList.remove('visible');
    clearTimeout(cierre);
    cierre = setTimeout(() => visor.close(), sinMovimiento.matches ? 0 : 250);
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-foto], [data-abre]');
    if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    abrir(el.dataset.foto || el.dataset.abre);
  });
  $('.visor-cerrar').addEventListener('click', cerrar);
  $('.visor-ant').addEventListener('click', () => mostrar(n - 1));
  $('.visor-sig').addEventListener('click', () => mostrar(n + 1));
  visor.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  visor.addEventListener('close', () => {
    visor.classList.remove('visible');
    document.documentElement.classList.remove('visor-abierto');
  });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') mostrar(n + 1);
    if (e.key === 'ArrowLeft') mostrar(n - 1);
  });

  // Deslizar con el dedo; un toque fuera de la foto cierra
  let x0 = null;
  let y0 = 0;
  let deslizo = false;
  escena.addEventListener('touchstart', (e) => {
    deslizo = false;
    x0 = e.touches.length === 1 ? e.touches[0].clientX : null;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  escena.addEventListener('touchend', (e) => {
    if (x0 === null || (window.visualViewport && visualViewport.scale > 1.05)) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) { deslizo = true; mostrar(n + (dx < 0 ? 1 : -1)); }
    x0 = null;
  });
  escena.addEventListener('click', (e) => { if (e.target === escena && !deslizo) cerrar(); });
})();
