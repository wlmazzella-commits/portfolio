// ===== Modo claro / oscuro =====
const raiz = document.documentElement;
const botonTema = document.querySelector('.tema');
let temaGuardado = null;
try { temaGuardado = localStorage.getItem('tema'); } catch (e) {}
const prefiereClaro = window.matchMedia('(prefers-color-scheme: light)').matches;

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  const claro = tema === 'claro';
  botonTema.setAttribute('aria-pressed', String(claro));
  botonTema.setAttribute('aria-label', claro ? 'Activar modo oscuro' : 'Activar modo claro');
  // El ícono de la pestaña acompaña el modo de la web
  const icono = document.getElementById('icono');
  if (icono) icono.href = claro ? 'img/icono-claro.png' : 'img/icono-oscuro.png';
}
aplicarTema(temaGuardado || (prefiereClaro ? 'claro' : 'oscuro'));

botonTema.addEventListener('click', () => {
  const nuevo = raiz.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  aplicarTema(nuevo);
  try { localStorage.setItem('tema', nuevo); } catch (e) {}
});

// ===== Aparición al hacer scroll =====
const observarRevelar = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observarRevelar.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach((el) => observarRevelar.observe(el));

// ===== Proyectos: la imagen fija cambia según el texto activo =====
const pasos = document.querySelectorAll('.historia__paso');
const imagenes = document.querySelectorAll('.historia__imagen');
// El caso activo es el último que llegó a la altura del centro de la imagen
// (en celular, donde no hay imagen fija, se usa el centro de la pantalla)
const visualCasos = document.querySelector('#proyectos .historia__visual');
let pendienteCaso = false;
function marcarCaso() {
  pendienteCaso = false;
  if (!pasos.length) return;
  let centro = window.innerHeight / 2;
  if (visualCasos && getComputedStyle(visualCasos).display !== 'none' && getComputedStyle(visualCasos).position === 'sticky') {
    const v = visualCasos.getBoundingClientRect();
    centro = v.top + v.height / 2;
  }
  let activo = pasos[0];
  pasos.forEach((p) => { if (p.getBoundingClientRect().top <= centro) activo = p; });
  const id = activo.dataset.proyecto;
  pasos.forEach((p) => p.classList.toggle('activo', p === activo));
  imagenes.forEach((img) => img.classList.toggle('activa', img.dataset.proyecto === id));
  fundirCasos();
}
// En compu, cada caso se ve entero mientras está quieto al lado de la imagen y se va
// desvaneciendo a medida que se aleja: el que se va y el que llega se cruzan, nunca queda vacío
function fundirCasos() {
  const fijos = [...pasos].map((p) => p.querySelector('.historia__fijo'));
  const enCompu = visualCasos && fijos[0] && getComputedStyle(fijos[0]).position === 'sticky';
  pasos.forEach((p, n) => {
    if (!enCompu) { p.style.opacity = ''; p.style.transition = ''; p.style.pointerEvents = ''; return; }
    const v = visualCasos.getBoundingClientRect();
    const distancia = Math.abs(fijos[n].getBoundingClientRect().top - v.top);
    const o = Math.max(0, 1 - distancia / v.height);
    p.style.transition = 'none';
    p.style.opacity = o.toFixed(3);
    // Mientras el caso se ve, se puede tocar; solo se apaga cuando ya casi desapareció
    p.style.pointerEvents = o > 0.15 ? '' : 'none';
  });
}
const pedirCaso = () => { if (!pendienteCaso) { pendienteCaso = true; requestAnimationFrame(marcarCaso); } };
window.addEventListener('scroll', pedirCaso, { passive: true });
window.addEventListener('resize', pedirCaso);
marcarCaso();

// ===== Progreso de capítulos =====
const capitulos = [...document.querySelectorAll('.capitulo')];
const enlacesCap = document.querySelectorAll('.progreso a');
const relleno = document.querySelector('.progreso__relleno');

function actualizarProgreso() {
  if (!relleno || !capitulos.length) return;
  const medio = window.innerHeight / 2;
  let i = 0;
  capitulos.forEach((c, n) => {
    if (c.getBoundingClientRect().top <= medio) i = n;
  });
  const actual = capitulos[i].id;

  // La línea se llena capítulo por capítulo: llega hasta el nombre del capítulo
  // actual y avanza hacia el siguiente a medida que se lee.
  const linea = relleno.parentElement.getBoundingClientRect();
  const finDe = (a) => a.getBoundingClientRect().bottom - linea.top;
  const desde = finDe(enlacesCap[i]);
  let hasta, avance;
  if (i < capitulos.length - 1) {
    hasta = finDe(enlacesCap[i + 1]);
    // En el primer capítulo se cuenta desde arriba de todo, para que la línea arranque en "Hola"
    const ini = i === 0 ? medio - window.scrollY : capitulos[i].getBoundingClientRect().top;
    const fin = capitulos[i + 1].getBoundingClientRect().top;
    avance = (medio - ini) / (fin - ini);
  } else {
    hasta = desde; // el último capítulo ya llega al final de la línea
    avance = 0;
  }
  avance = Math.min(1, Math.max(0, avance));
  relleno.style.height = (desde + (hasta - desde) * avance) + 'px';
  enlacesCap.forEach((a) => {
    if (a.dataset.cap === actual) a.setAttribute('aria-current', 'step');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', actualizarProgreso, { passive: true });
window.addEventListener('resize', actualizarProgreso);
actualizarProgreso();

// ---------- Foto animada de la portada: tiras + flash ----------
(() => {
  const lienzo = document.getElementById('foto-flash');
  if (!lienzo) return;
  const fotos = ['img/wal-1-recorte.png', 'img/wal-2-recorte.png', 'img/wal-3-recorte.png', 'img/wal-4-recorte.png'];
  fotos.forEach(f => { new Image().src = f; });
  const azar = (a, b) => Math.random() * (b - a) + a;
  const elegir = () => fotos[Math.floor(Math.random() * fotos.length)];
  const N = 8;
  const tiras = [];
  for (let k = 0; k < N; k++) {
    const t = document.createElement('div');
    t.className = 'foto-flash__tira';
    const img = document.createElement('img');
    img.alt = ''; img.src = fotos[0];
    t.appendChild(img);
    lienzo.insertBefore(t, lienzo.firstChild);
    tiras.push({ t, img, k });
  }
  function ubicar() {
    const h = lienzo.clientHeight;
    tiras.forEach(({ t, img, k }) => {
      t.style.top = (k * h / N) + 'px';
      t.style.height = (h / N + 1) + 'px';
      img.style.height = h + 'px';
      img.style.top = -(k * h / N) + 'px';
    });
  }
  ubicar();
  new ResizeObserver(ubicar).observe(lienzo);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let base = 0, cuadro = 0;
  setInterval(() => {
    cuadro++;
    // Cada 4 cuadros la foto se rearma entera; en el medio, se parte en pedazos
    if (cuadro % 4 === 0) {
      base = (base + 1) % fotos.length;
      tiras.forEach(s => { s.img.src = fotos[base]; s.t.style.transform = 'none'; });
    } else {
      const cuantas = 2 + Math.floor(Math.random() * 4);
      for (let n = 0; n < cuantas; n++) {
        const s = tiras[Math.floor(Math.random() * N)];
        s.img.src = elegir();
        s.t.style.transform = `translateX(${azar(-40, 40)}px)`;
      }
    }
    // Flash: 1 cada 8 cuadros (~1 por segundo), por debajo del límite de 3 por segundo
    if (cuadro % 8 === 0) {
      lienzo.classList.add('flash');
      setTimeout(() => lienzo.classList.remove('flash'), 90);
    }
  }, 130);
})();

/* ===== Ampliar pantallas (caso 04) ===== */
(() => {
  const pantallas = document.querySelectorAll('.pantalla');
  if (!pantallas.length) return;
  const capa = document.createElement('div');
  capa.className = 'lupa';
  capa.setAttribute('role', 'dialog');
  capa.setAttribute('aria-modal', 'true');
  capa.setAttribute('aria-label', 'Pantalla ampliada');
  capa.hidden = true;
  capa.innerHTML = '<button class="lupa__cerrar" type="button" aria-label="Cerrar">×</button><div class="lupa__contenido"></div>';
  document.body.appendChild(capa);
  const contenido = capa.querySelector('.lupa__contenido');
  const cerrarBtn = capa.querySelector('.lupa__cerrar');
  let origen = null;

  const abrir = (p) => {
    origen = p;
    contenido.innerHTML = '';
    const copia = p.querySelector('figure').cloneNode(true);
    contenido.appendChild(copia);
    contenido.style.zoom = Math.min(1.4, (window.innerHeight - 104) / 650, (window.innerWidth - 40) / 300);
    capa.hidden = false;
    document.body.style.overflow = 'hidden';
    if (window.umami) umami.track("Ampliar pantalla", { pagina: location.pathname });
    cerrarBtn.focus();
  };
  const cerrar = () => {
    capa.hidden = true;
    document.body.style.overflow = '';
    if (origen) origen.focus();
  };

  pantallas.forEach((p) => {
    p.tabIndex = 0;
    p.setAttribute('role', 'button');
    p.setAttribute('aria-label', 'Ampliar pantalla: ' + (p.querySelector('figure').getAttribute('aria-label') || ''));
    p.addEventListener('click', () => abrir(p));
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(p); } });
  });
  capa.addEventListener('click', (e) => { if (e.target === capa || e.target === cerrarBtn) cerrar(); });
  document.addEventListener('keydown', (e) => {
    if (capa.hidden) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'Tab') { e.preventDefault(); cerrarBtn.focus(); }
  });
})();

/* Menú hamburguesa (celular) */
(function () {
  const menu = document.querySelector('.menu');
  const lista = menu && menu.querySelector('.menu__links');
  if (!lista) return;
  lista.id = 'menu-links';
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'menu__abrir';
  boton.setAttribute('aria-expanded', 'false');
  boton.setAttribute('aria-controls', 'menu-links');
  boton.setAttribute('aria-label', 'Abrir menú');
  boton.innerHTML = '<span aria-hidden="true"></span>';
  menu.querySelector('.tema').after(boton);

  function abrir(si) {
    menu.classList.toggle('menu--abierto', si);
    boton.setAttribute('aria-expanded', String(si));
    boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
  }
  boton.addEventListener('click', () => abrir(!menu.classList.contains('menu--abierto')));
  lista.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('menu--abierto')) { abrir(false); boton.focus(); }
  });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) abrir(false); });
})();

/* Al saltar a una sección, el título queda siempre a la misma altura, debajo del menú */
(function () {
  const menu = document.querySelector('.menu');
  function irA(id, suave) {
    const seccion = document.getElementById(id);
    if (!seccion || !menu) return false;
    const ancla = seccion.querySelector('.etiqueta') || seccion;
    // Si el título está fijo (sticky), se mide en su lugar real y no donde quedó pegado
    const fijos = [];
    for (let el = ancla; el && el !== seccion.parentElement; el = el.parentElement) {
      if (getComputedStyle(el).position === 'sticky') { fijos.push([el, el.style.transform]); el.style.position = 'static'; el.style.transform = 'none'; }
    }
    const arriba = ancla.getBoundingClientRect().top;
    fijos.forEach(([el, t]) => { el.style.position = ''; el.style.transform = t; });
    const y = arriba + window.scrollY - (menu.getBoundingClientRect().bottom + 28);
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, y), behavior: suave && !reducir ? 'smooth' : 'auto' });
    return true;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!id || id === 'contenido' || id === 'hola') return;
    if (irA(id, true)) {
      e.preventDefault();
      history.pushState(null, '', '#' + id);
      const s = document.getElementById(id);
      if (!s.hasAttribute('tabindex')) s.setAttribute('tabindex', '-1');
      s.focus({ preventScroll: true });
    }
  });
  if (location.hash) window.addEventListener('load', () => setTimeout(() => irA(location.hash.slice(1), false), 50));
})();

// Métrica: la persona llegó al final del caso
(() => {
  const fin = document.querySelector('a[data-umami-event="Siguiente caso"]');
  if (!fin || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    obs.disconnect();
    if (window.umami) umami.track('Caso leído completo', { caso: location.pathname });
  });
  obs.observe(fin);
})();

// Métrica: la persona copió el correo
document.addEventListener('copy', () => {
  const texto = String(window.getSelection());
  if (texto.includes('wlmazzella@gmail.com') && window.umami) umami.track('Contacto: correo copiado');
});

// Métrica: la persona llegó a la sección de contacto
(() => {
  const correo = document.querySelector('#contacto a[href^="mailto:"]');
  if (!correo || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    obs.disconnect();
    if (window.umami) umami.track('Llegó a Contacto');
  });
  obs.observe(correo);
})();

// Curiosidades: reacciones (+1, ❤️, 😂)
document.querySelectorAll('.mas-uno__btn').forEach((boton) => {
  const grupo = boton.closest('.mas-uno');
  const mensaje = grupo.querySelector('.mas-uno__msg');
  boton.addEventListener('click', () => {
    // Una sola reacción por curiosidad: elegir otra reemplaza a la anterior; tocar la misma la quita
    const activo = boton.getAttribute('aria-pressed') !== 'true';
    grupo.querySelectorAll('.mas-uno__btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    boton.setAttribute('aria-pressed', String(activo));
    mensaje.textContent = activo ? boton.dataset.mensaje : '';
    if (activo && window.umami) {
      const reaccion = boton.dataset.reaccion || '+1';
      if (reaccion === '+1') umami.track('+1 Curiosidades', { curiosidad: boton.dataset.curiosidad });
      else umami.track('Reacción Curiosidades', { curiosidad: boton.dataset.curiosidad, reaccion });
    }
  });
});

// Proyectos: al final de la sección, el título fijo sube junto con la imagen fija,
// así la imagen no le pasa por encima
(() => {
  const cabecera = document.querySelector('.proyectos__cabecera');
  const visual = document.querySelector('#proyectos .historia__visual');
  if (!cabecera || !visual) return;
  const seccion = document.getElementById('proyectos');
  const historia = seccion.querySelector('.historia');
  const barra = document.querySelector('.menu');
  // El título y la imagen quedan fijos justo donde los deja el índice:
  // el título a 28px debajo del menú (igual que al tocar el índice) y la imagen a su distancia de siempre
  function topes() {
    if (!barra || !historia) return;
    const tope = barra.getBoundingClientRect().bottom + 28;
    const distancia = historia.getBoundingClientRect().top - seccion.getBoundingClientRect().top
      - parseFloat(getComputedStyle(seccion).paddingTop);
    document.documentElement.style.setProperty('--tope-proyectos', tope + 'px');
    document.documentElement.style.setProperty('--tope-imagen', (tope + distancia) + 'px');
  }
  let pendiente = false;
  function acompanar() {
    pendiente = false;
    topes();
    if (getComputedStyle(cabecera).position !== 'sticky') { cabecera.style.transform = ''; return; }
    const topeImagen = parseFloat(getComputedStyle(visual).top);
    const topeTitulo = parseFloat(getComputedStyle(cabecera).top);
    const subio = Math.min(0, visual.getBoundingClientRect().top - topeImagen); // cuánto subió la imagen
    const actual = new DOMMatrixReadOnly(getComputedStyle(cabecera).transform).m42;
    const natural = cabecera.getBoundingClientRect().top - actual; // dónde estaría el título sin moverlo
    // Si la imagen no subió (todavía no llegamos al final), el título va en su lugar normal
    const deseado = subio < 0 ? Math.min(natural, topeTitulo + subio) : natural;
    cabecera.style.transform = deseado < natural ? `translateY(${deseado - natural}px)` : '';
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(acompanar); } };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  acompanar();
})();

// ---------- Nombre del menú: al pasar el mouse salta de costado con un destello, como la foto de la portada ----------
(() => {
  const nombre = document.querySelector('.menu__nombre');
  if (!nombre) return;
  const nodo = [...nombre.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
  if (!nodo) return;
  const firma = document.createElement('span');
  firma.className = 'menu__firma';
  firma.textContent = nodo.textContent;
  nombre.replaceChild(firma, nodo);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const activar = () => {
    if (firma.classList.contains('glitch')) return;
    firma.classList.add('glitch');
    setTimeout(() => firma.classList.remove('glitch'), 520);
  };
  nombre.addEventListener('mouseenter', activar);
  nombre.addEventListener('focus', activar);
})();
