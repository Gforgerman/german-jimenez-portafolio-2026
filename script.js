/* =========================================================
   Portfolio — Germán Jiménez · interacciones
   ========================================================= */

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ---------- Datos ----------
     Para usar capturas reales, pon la URL de la imagen en `img`. */
  const PROJECTS = [
    { id: '01', name: 'WORTEV Services', cat: 'portal b2b · ecosistema', stack: 'wordpress · kommo · gtm', tasks: '150+ tareas', url: 'services.wortev.com', g: ['#ff6a3d', '#1a1a40'], img: 'img/01-wortev-services.webp',
      desc: 'Home corporativo, 7 verticales de negocio (legal, contable, TI, capital humano…), investigación, blog, biblioteca y eventos. Integración con Kommo CRM, Google Tag Manager y OptinMonster.' },
    { id: '02', name: 'WORTEV Campus', cat: 'coworking · api nexudus', stack: 'wordpress · nexudus', tasks: '60 tareas', url: 'campus.wortev.com', g: ['#2b5876', '#4e4376'], img: 'img/02-wortev-campus.webp',
      desc: 'Nuevo home, espacios, membresías, lockers 2.0 y domicilio fiscal CDMX, conectado con la plataforma Nexudus para membresías y reservas.' },
    { id: '03', name: 'Academy', cat: 'edtech · mentorías 1:1', stack: 'tutor lms · memberpress', tasks: '30 tareas', url: 'academy.wortev.com', g: ['#134e5e', '#71b280'], img: 'img/03-academy.webp',
      desc: 'MVP completo en WordPress: MemberPress, Tutor LMS. Directorio y perfiles de mentores, reservas y pagos de mentorías, foros y migración de servidor.' },
    { id: '04', name: 'LogoWeb', cat: 'saas · e-commerce', stack: 'wizard · checkout', tasks: '27 tareas', url: 'logoweb.wortev.com', g: ['#cbff54', '#222222'], img: 'img/04-logoweb.webp',
      desc: 'Galería de estilos con filtros y paginación, product page, carrito, checkout, thank you pages y resultado del logo generado, con micro-interacciones.' },
    { id: '05', name: 'WORTEV Corporativo', cat: 'institucional · landings', stack: 'elementor · multisite', tasks: '25+ tareas', url: 'wortev.com', g: ['#3a1c71', '#ffaf7b'], img: 'img/05-wortev-corporativo.webp',
      desc: 'Equipo y líderes, prensa, centro de ayuda y landings como Referidos, Encuentro México-Dubái y Mujeres que Facturan.' },
    { id: '06', name: 'IMITI / Tuset', cat: 'eventos · salones', stack: 'carrusel · formularios', tasks: '16 tareas', url: 'imiti.com.mx', g: ['#c94b4b', '#4b134f'], img: 'img/06-imiti-tuset.webp',
      desc: 'Home, servicios, salones, contacto y landing de eventos corporativos con carrusel y formularios de promociones.' },
    { id: '07', name: 'Los Dealers', cat: 'produccion · eventos', stack: 'elementor · sitio informativo', tasks: '9 tareas', url: 'losdealers.com', g: ['#232526', '#9aa5b1'], img: 'img/07-los-dealers.webp',
      desc: 'Sitio infromativo de los encargados de cordinar y crear grandes experiencias, lideres en eventos para deportes y producción, con formularios de contacto' },
    { id: '08', name: 'VIVOLE', cat: 'servicios · inmobiliario', stack: 'landing · social cards', tasks: '7 tareas', url: 'vivole.mx', g: ['#1786f9', '#0b1d3a'], img: 'img/08-vivole.webp',
      desc: 'Actualización de servicios, landing de fumigaciones, términos de uso, contacto, footer y social cards en 16 páginas.' },
    { id: '09', name: 'Joselo Santander', cat: 'música y cultura · artista internacional', stack: 'elementor', url: 'joselosantander.cl', g: ['#c94b4b', '#4b134f'], img: 'img/09-joselo-santander.jpg',
      desc: 'Sitio web oficial del guitarrista y compositor Joselo Santander. Plataforma artística, discografía, reproductor multimedia, clases, fechas de conciertos y contratación internacional.' }
  ];
  const EXTRA = [
    { id: '10', name: 'COAEM', cat: 'patronal · blog y campañas', url: 'coaem.com.mx', g: ['#355c7d', '#c06c84'], img: 'img/10-coaem.webp',
      desc: 'Soluciones integrales de cumplimiento patronal. Configuración de blog, actualización de sucursales, formularios y banners para campaña de aniversario.' },
    { id: '11', name: 'MRNEUX', cat: 'eventos · blog y biblioteca', url: 'mrneux.com', g: ['#8e2de2', '#4a00e0'], img: 'img/11-mrneux.webp',
      desc: 'Plataforma de eventos y networking. Configuración de blog editorial, sección de biblioteca de recursos y publicación en entorno de producción.' },
    { id: '12', name: 'LUPORT', cat: 'industrial · rampas y logística', url: 'luport.com.mx', g: ['#f7971e', '#2d2d2d'], img: 'img/12-luport.webp',
      desc: 'Landing industrial de rampas niveladoras y equipos de andén. Formularios de cotización y arquitectura de contenido orientada a conversión B2B.' },
    { id: '13', name: 'Deportes Normax', cat: 'catálogo deportivo · básquetbol', url: 'deportesnormax.com.mx', g: ['#00b09b', '#1f2a44'], img: 'img/13-deportes-normax.webp',
      desc: 'Catálogo de artículos deportivos y tableros profesionales de básquetbol. Estructuración modular de productos y formularios de atención personalizada.' },
    { id: '14', name: 'Terry Mansey', cat: 'bienes raíces · lujo', url: 'terrymansey.com', g: ['#d4af37', '#1a1a1a'], img: 'img/14-terry-mansey.webp',
      desc: 'Firma de bienes raíces de lujo. Maquetación con Elementor Pro y WooCommerce, formularios avanzados con Gravity Forms y personalización exhaustiva en CSS.' },
    { id: '15', name: 'Manolito', cat: 'ecommerce · botanas y retail', url: 'manolito.com.mx', g: ['#e53935', '#263238'], img: 'img/15-manolito.webp',
      desc: 'Tienda en línea oficial para la botana mexicana. Catálogo en WooCommerce, checkout optimizado, promociones dinámicas y estilos a medida sobre Elementor Pro.' },
    { id: '16', name: 'Today Rugs', cat: 'ecommerce · diseño de autor', url: 'todayrugs.com', g: ['#5d4037', '#d7ccc8'], img: 'img/16-today-rugs.webp',
      desc: 'Desarrollo integral de ecommerce de tapetes de autor: prototipado de UI en Figma, maquetación completa en WooCommerce, micro-interacciones y CSS.' },
    { id: '17', name: 'Corazón de Madera', cat: 'carpintería · catálogo y retail', url: 'corazondemadera.mx', g: ['#8d6e63', '#3e2723'], img: 'img/17-corazon-de-madera.webp',
      desc: 'Catálogo y tienda online para taller de carpintería y diseño en madera. WooCommerce, cotizador con Gravity Forms y estilos responsive adaptados al cliente.' },
    { id: '18', name: 'FORPEM', cat: 'legal · firma de abogados', url: 'forpem.com', g: ['#1a237e', '#455a64'], img: 'img/18-forpem.webp',
      desc: 'Portal institucional de la firma Fonseca, Rodríguez & Perchemlian. Maquetación con WPBakery, presentación de áreas de práctica jurídica y diseño sobrio.' },
    { id: '19', name: 'HMR Consultores', cat: 'consultoría · corporativo', url: 'hmr.org.mx', g: ['#283593', '#37474f'], img: 'img/19-hmr-consultores.webp',
      desc: 'Sitio corporativo institucional para consultoría empresarial. Despliegue de servicios estratégicos, presentación de directivos y estructura ágil en WordPress.' },
    { id: '20', name: 'ALOJA', cat: 'hospitality · hospedaje', url: 'alojando.mx', g: ['#00897b', '#004d40'], img: 'img/20-aloja.webp',
      desc: 'Plataforma de alojamiento y estancias temporales. Fichas de propiedades, formularios interactivos de solicitud en Gravity Forms y diseño dinámico con Elementor.' },
    { id: '21', name: 'Azei', cat: 'industrial · detección y control', url: 'azei.com.mx', g: ['#ef6c00', '#212121'], img: 'img/21-azei.webp',
      desc: 'Catálogo industrial de sistemas de detección y control. Diseño de interfaz en Figma, desarrollo en WordPress/WooCommerce y formularios técnicos de cotización.' },
    { id: '22', name: 'ST Group', cat: 'eventos interactivos · entretenimiento', url: 'steventosinteractivos.com', g: ['#7b1fa2', '#311b92'], img: 'img/22-st-group.webp',
      desc: 'Sitio para producción de eventos y experiencias interactivas. Galerías de dinámicas, formularios de contratación corporativa y efectos visuales sobre Elementor.' },
    { id: '23', name: 'Digivote', cat: 'tecnología · votación digital', url: 'digivoteinteractivo.com', g: ['#0288d1', '#01579b'], img: 'img/23-digivote.webp',
      desc: 'Soluciones de votación electrónica interactiva para asambleas y congresos. Estructura one-page, formularios de contacto especializados y alta velocidad de carga.' },
    { id: '24', name: 'INCASA', cat: 'industrial · recubrimientos y color', url: 'innovaciondecolores.com', g: ['#c2185b', '#4a148c'], img: 'img/24-incasa.webp',
      desc: 'Innovación de Colores (INCASA): catálogo de pigmentos y recubrimientos industriales, maquetación en Elementor Pro y formularios de asesoría técnica.' },
    { id: '25', name: 'Interlabel', cat: 'manufactura · empaque y etiquetas', url: 'interlabel.com.mx', g: ['#f57c00', '#263238'], img: 'img/25-interlabel.webp',
      desc: 'Plataforma web de etiquetas personalizadas para producto. Fichas de materiales y acabados, cotizador en línea y maquetación fiel a la identidad corporativa.' },
    { id: '26', name: 'Kim Partera', cat: 'salud · parto humanizado', url: 'parterakim.com', g: ['#b0bec5', '#37474f'], img: 'img/26-kim-partera.webp',
      desc: 'Sitio cálido y minimalista para servicios de atención de parto humanizado y acompañamiento. Diseño sereno en Elementor y formularios de primera cita.' },
    { id: '27', name: 'Soluciones Químicas', cat: 'química · distribución industrial', url: 'solquimsua.com', g: ['#388e3c', '#1b5e20'], img: 'img/27-soluciones-quimicas.webp',
      desc: 'Portal institucional de distribución química especializada. Catálogo de soluciones, hojas de seguridad descargables y formularios de cotización rápida.' },
    { id: '28', name: 'Grupo SIEF', cat: 'industrial · soluciones y suministros', url: 'gruposiefmx.com', g: ['#1e3c72', '#2a5298'], img: 'img/28-grupo-sief.webp',
      desc: 'Desarrollo web a partir del diseño suministrado. Portal industrial para Grupo SIEF con enfoque en soluciones y suministros industriales, catálogo técnico y formularios de cotización B2B.' },
    { id: '29', name: 'Dentalis 3D Franquicias', cat: 'salud dental · modelo de franquicias', url: 'franquiciasdentalis3d.com', g: ['#00b09b', '#96c93d'], img: 'img/29-dentalis-3d-franquicias.webp',
      desc: 'Landing institucional y modelo de inversión para franquicias dentales Dentalis 3D. Maquetación sobre diseño entregado, módulos de retorno de inversión y captación de prospectos.' },
    { id: '30', name: 'Transforma Healthcare', cat: 'salud · consultoría y tecnología médica', url: 'transformahealthcare.com.mx', g: ['#4facfe', '#00f2fe'], img: 'img/30-transforma-healthcare.webp',
      desc: 'Plataforma institucional para consultoría y transformación médica. Maquetación pixel-perfect sobre diseño previo, presentación de servicios de salud y contacto corporativo.' },
    { id: '31', name: 'Piedra Papel o Me Besas', cat: 'lifestyle · marca y experiencias', url: 'piedrapapelomebesas.com', g: ['#f857a6', '#ff5858'], img: '',
      desc: 'Sitio web oficial desarrollado a partir del diseño de identidad de marca. Interfaz dinámica, catálogo visual de productos/experiencias y captación de clientes.' },
    { id: '32', name: 'El Taquito del Sur', cat: 'gastronomía · franquicias f&b', url: 'eltaquitodelsur-franquicias.com.mx', g: ['#d31027', '#ea384d'], img: 'img/32-el-taquito-del-sur.webp',
      desc: 'Landing de franquicias para El Taquito del Sur. Maquetación a medida sobre diseño gráfico entregado, ficha técnica de franquicia y captación de franquiciatarios.' },
    { id: '33', name: 'Burger & Fries', cat: 'restaurante · fast casual f&b', url: 'burgerandfriesmx.com', g: ['#ff416c', '#ff4b2b'], img: 'img/33-burger-fries.webp',
      desc: 'Sitio de marca y menú para Burger & Fries México. Desarrollo integral a partir de diseño gráfico, presentación de menú gastronómico, sucursales y promociones.' },
    { id: '34', name: 'La Truck Franquicias', cat: 'food truck · franquicias f&b', url: 'latruckfranquicias.com', g: ['#ec008c', '#fc6767'], img: 'img/34-la-truck-franquicias.webp',
      desc: 'Modelo de negocio y franquicias móviles sobre diseño previo. Especificaciones de unidad, rentabilidad estimada y formularios directos para inversionistas.' },
    { id: '35', name: 'Aguas Tlalli', cat: 'bebidas · sustentabilidad y pureza', url: 'aguastlalli.com.mx', g: ['#f7971e', '#ffd200'], img: 'img/35-aguas-tlalli.webp',
      desc: 'Portal oficial para marca de agua purificada y artesanal Aguas Tlalli. Maquetación fiel al prototipo de diseño, narrativa de marca y catálogo de presentaciones.' },
    { id: '36', name: 'IGOFly', cat: 'viajes y experiencias · turismo', url: 'igofly.com.mx', g: ['#141e30', '#243b55'], img: 'img/36-igofly.webp',
      desc: 'Plataforma de viajes, vuelos y experiencias turísticas. Desarrollo responsive a partir del diseño entregado, módulos de destinos y cotización personalizada.' },
    { id: '37', name: 'WORTEV Ventures', cat: 'venture capital · inversión y aceleración', url: 'ventures.wortev.com', g: ['#ff4f00', '#1a1a2e'], img: 'img/37-wortev-ventures.png',
      desc: 'Fondo de capital emprendedor y aceleradora de negocios WORTEV Ventures. Plataforma institucional, tesis de inversión, presentación de portafolio de startups y captación de proyectos de inversión.' },
    { id: '38', name: 'WORTEV Capital', cat: 'venture capital · inversión', url: 'ventures.wortev.com', g: ['#ff4f00', '#1a1a2e'], img: 'img/38-wortev-capital.webp',
      desc: 'Fondo de capital emprendedor y aceleradora de negocios WORTEV Capital. Plataforma institucional, tesis de inversión, presentación de portafolio de startups y captación de proyectos de inversión.' }
  ];
  const ALL = PROJECTS.concat(EXTRA);
  const byId = id => ALL.find(p => p.id === id);

  const thumb = p => {
    const bg = p.img ? `url('${p.img}')` : `linear-gradient(135deg, ${p.g[0]}, ${p.g[1]})`;
    return `<div class="thumb${p.img ? ' has-img' : ''}" style="background-image: ${bg}; background-size: cover; background-position: top center; --g:${bg}">
      <div class="thumb__bar"><i></i><i></i><i></i></div>
      <span class="thumb__title">${p.name}</span>
      <span class="thumb__url">${p.url || 'producción'}</span>
    </div>`;
  };

  /* ---------- Sonido (Pacôme) — sintetizado, sin archivos ---------- */
  const Sound = {
    on: false, ctx: null,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    },
    tick(freq = 1800, dur = 0.035, vol = 0.035) {
      if (!this.on || !this.ctx) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    },
    set(v) {
      this.on = v;
      if (v) { this.init(); if (this.ctx) this.ctx.resume(); }
      $$('[data-sound-label]').forEach(el => { el.textContent = 'sonido: ' + (v ? 'on' : 'off'); });
      document.body.classList.toggle('sound-on', v);
    }
  };
  const soundBtn = $('#soundToggle');
  if (soundBtn) soundBtn.addEventListener('click', () => { Sound.set(!Sound.on); Sound.tick(900, 0.08, 0.05); });

  let lastTick = null;
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-tick], a, button, .row, .tl-card, .wall__card');
    if (t && t !== lastTick) Sound.tick(1600 + Math.random() * 400);
    lastTick = t;
  });

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ lerp: 0.1 });
    lenis.stop();
  }
  window.__lenis = lenis;

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    e.preventDefault();
    if (href.length < 2) return;
    const target = $(href);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: href === '#index' ? -200 : -60 });
    else {
      const y = target.getBoundingClientRect().top + window.scrollY - (href === '#index' ? 0 : 50);
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }));

  /* ---------- Menú Flotante Cápsula (Dock Nav) & Section Spy ---------- */
  const dockNav = $('#dockNav');
  const dockInner = dockNav ? $('.dock-nav__inner', dockNav) : null;
  const dockLinks = $$('.dock-nav__link');
  const spySections = ['index', 'trabajo', 'stack', 'contacto'].map(id => $(`#${id}`)).filter(Boolean);

  const updateDockFades = () => {
    if (!dockNav || !dockInner) return;
    const hasScroll = dockInner.scrollWidth > dockInner.clientWidth + 2;
    if (!hasScroll) {
      dockNav.classList.remove('fade-left', 'fade-right');
      return;
    }
    const sl = dockInner.scrollLeft;
    const max = dockInner.scrollWidth - dockInner.clientWidth;
    dockNav.classList.toggle('fade-left', sl > 4);
    dockNav.classList.toggle('fade-right', sl < max - 4);
  };

  if (dockInner) {
    dockInner.addEventListener('scroll', updateDockFades, { passive: true });
    window.addEventListener('resize', updateDockFades);
  }

  let lastActiveId = '';
  const updateNavScroll = () => {
    const sc = (lenis && typeof lenis.scroll === 'number' && lenis.scroll > 0) ? lenis.scroll : (window.scrollY || document.documentElement.scrollTop);
    document.body.classList.toggle('nav-scrolled', sc > 70);

    let currentId = 'index';
    const viewThreshold = window.innerHeight * 0.35;
    for (let i = spySections.length - 1; i >= 0; i--) {
      const s = spySections[i];
      const r = s.getBoundingClientRect();
      if (r.top <= viewThreshold) {
        currentId = s.id;
        break;
      }
    }
    if (currentId !== lastActiveId) {
      lastActiveId = currentId;
      dockLinks.forEach(link => {
        const active = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('is-active', active);
        if (active && dockInner) {
          const lLeft = link.offsetLeft;
          const lRight = lLeft + link.offsetWidth;
          if (lLeft < dockInner.scrollLeft || lRight > dockInner.scrollLeft + dockInner.clientWidth) {
            dockInner.scrollTo({ left: Math.max(0, lLeft - 20), behavior: 'smooth' });
          }
        }
      });
    }
    updateDockFades();
  };

  window.addEventListener('scroll', updateNavScroll, { passive: true });
  if (lenis) lenis.on('scroll', updateNavScroll);
  updateNavScroll();

  /* ---------- Reloj CDMX ---------- */
  const clock = $('#clock');
  const updateClock = () => {
    clock.textContent = new Date().toLocaleTimeString('es-MX', { timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  };
  updateClock();
  setInterval(updateClock, 1000);

  /* ---------- Separar palabras (Interfere: grupos de 3) ---------- */
  function splitWords(el) {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span');
            s.className = 'w';
            s.textContent = part;
            s.style.setProperty('--d', (Math.floor(i / 3) * 0.12) + 's');
            i++;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName.toLowerCase() !== 'svg') {
          walk(n);
        }
      });
    };
    walk(el);
  }
  $$('[data-split]').forEach(splitWords);

  // Cita palabra por palabra
  const quote = $('#quote');
  quote.innerHTML = quote.textContent.trim().split(/\s+/).map(w => `<span class="q">${w}</span>`).join(' ');
  const qWords = $$('.q', quote);
  let qLast = -1;

  // "hablemos." letra por letra
  const big = $('#bigText');
  big.innerHTML = [...big.textContent].map((ch, i) =>
    `<span class="c${ch === '.' ? ' dot' : ''}" style="--d:${i * 0.05}s">${ch}</span>`).join('');

  /* ---------- Revelado al hacer scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  // Barra superior en modo oscuro sobre secciones negras
  const darkNow = new Set();
  const darkIO = new IntersectionObserver(entries => {
    entries.forEach(e => (e.isIntersecting ? darkNow.add(e.target) : darkNow.delete(e.target)));
    document.body.classList.toggle('on-dark', darkNow.size > 0);
  }, { rootMargin: '0px 0px -94% 0px' });
  $$('section.dark').forEach(s => darkIO.observe(s));

  /* ---------- Intro: un solo círculo 3D alrededor del nombre ---------- */
  const intro = $('#intro');
  const introRing = $('#introRing');
  const orbit = {
    angle: 0,
    speed: 0.042,
    dir: 1,
    rx: 580,
    ry: 230,
    rz: 460,
    w: 160,
    h: 100,
    n: ALL.length
  };
  let introCards = [];
  let introAlive = !!introRing;
  let exitStart = 0;

  if (introRing) {
    introRing.innerHTML = ALL.map(p => `<div class="intro__card">${thumb(p)}</div>`).join('');
    const step = 360 / ALL.length;
    $$('.intro__card', introRing).forEach((el, i) => {
      introCards.push({ el, base: i * step, delay: 0 });
    });
  }

  function layoutIntroWall() {
    if (!introRing) return;
    const vw = innerWidth, vh = innerHeight;
    const isMobile = vw < 680;

    if (isMobile) {
      orbit.rx = Math.round(vw * 0.38);
      orbit.ry = Math.round(vh * 0.28);
      orbit.rz = 240;
      orbit.w = 88;
      orbit.h = 55;
    } else {
      const scale = clamp(vw / 1380, 0.75, 1.2);
      orbit.rx = Math.round(580 * scale);
      orbit.ry = Math.round(230 * scale);
      orbit.rz = Math.round(460 * scale);
      orbit.w = Math.round(160 * scale);
      orbit.h = Math.round(100 * scale);
    }

    introCards.forEach(c => {
      c.el.style.width = orbit.w + 'px';
      c.el.style.height = orbit.h + 'px';
      c.el.style.marginLeft = (-orbit.w / 2) + 'px';
      c.el.style.marginTop = (-orbit.h / 2) + 'px';
    });
  }
  layoutIntroWall();

  const easeInOut = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  function animateIntro(now) {
    if (!introAlive) return;
    const exiting = exitStart > 0;
    const te = exiting ? (now - exitStart) / 1000 : 0;
    if (!reduce || exiting) {
      orbit.angle += orbit.speed * orbit.dir * (exiting ? 2.6 : 1);
    }

    const rx = orbit.rx, ry = orbit.ry, rz = orbit.rz;

    introCards.forEach(c => {
      const a = c.base + orbit.angle;
      const rad = a * Math.PI / 180;

      const x = Math.sin(rad) * rx;
      const y = Math.cos(rad) * ry;
      const z = Math.cos(rad) * rz;

      const depth = z / (rz || 1);
      const normDepth = clamp((depth + 1) / 2, 0, 1);

      let op = 0.15 + 0.85 * Math.pow(normDepth, 1.25);
      let curX = x, curY = y, curZ = z;
      let spin = 0;
      let scale = 0.82 + 0.28 * normDepth;

      if (exiting) {
        const p = easeInOut(clamp((te - c.delay) / 1.25, 0, 1));
        const spiralAngle = p * 360 * orbit.dir;
        const radExit = (a + spiralAngle) * Math.PI / 180;

        const spiralRx = rx * (1 + 0.35 * p);
        const spiralRz = rz * (1 - 0.45 * p);

        curX = Math.sin(radExit) * spiralRx;
        curZ = Math.cos(radExit) * spiralRz;
        curY = y - p * (innerHeight * 1.45 + 140);

        spin = p * 22 * orbit.dir;
        scale = (0.82 + 0.28 * normDepth) * (1 + 0.15 * Math.sin(p * Math.PI));
        op *= (1 - smooth(0.72, 1, p));
      }

      c.el.style.opacity = op.toFixed(3);
      c.el.style.zIndex = Math.round(normDepth * 50);
      c.el.style.transform =
        `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, ${curZ.toFixed(1)}px) ` +
        `rotateZ(${spin.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    });

    if (exiting && te > 2.5) {
      introAlive = false;
      if (intro) intro.style.display = 'none';
    }
  }

  /* ---------- Entrada con botón "conóceme" ---------- */
  let isEntering = false;
  function enter() {
    if (isEntering) return;
    isEntering = true;

    Sound.set(true);
    Sound.tick(520, 0.25, 0.08);
    setTimeout(() => Sound.tick(780, 0.2, 0.08), 90);

    if (intro) intro.classList.add('is-leaving');
    introCards.forEach(c => {
      const a = ((c.base + orbit.angle) % 360 + 360) % 360;
      c.delay = (a / 360) * 0.65;
    });
    exitStart = performance.now();

    setTimeout(() => {
      document.body.classList.add('is-ready');
      if (lenis) lenis.start();
      setTimeout(() => {
        $$('[data-split], .reveal, #bigText').forEach(el => io.observe(el));
      }, 400);
    }, 850);

    setTimeout(() => {
      introAlive = false;
      if (intro) intro.style.display = 'none';
    }, 2800);
  }

  const btnEnter = $('#btnEnter');
  if (btnEnter) btnEnter.addEventListener('click', enter);

  /* ---------- Cursor ---------- */
  let mx = innerWidth / 2, my = innerHeight / 2;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });

  const cur = $('.cursor'), cDot = $('.cursor__dot'), cRing = $('.cursor__ring'), cLabel = $('.cursor__label');
  let rx = mx, ry = my;
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor]');
    cur.classList.toggle('is-hover', !!t && !t.classList.contains('glow'));
    cLabel.textContent = t ? t.dataset.cursor : '';
  });

  /* ---------- Lista + preview flotante (Belén Jones) ---------- */
  const list = $('#list');
  list.innerHTML = PROJECTS.map(p => `
    <a class="row" href="#" data-id="${p.id}" data-cursor="abrir">
      <span class="row__idx">${p.id}</span>
      <span class="row__name">${p.name}</span>
      <span class="row__cat">${p.cat}</span>
      <span class="row__stack">${p.stack}</span>
    </a>`).join('');

  const preview = $('#preview'), pInner = $('.preview__inner');
  let px = mx, py = my;
  $$('.row', list).forEach(row => {
    row.addEventListener('mouseenter', () => {
      pInner.innerHTML = thumb(byId(row.dataset.id));
      preview.classList.add('is-on');
    });
    row.addEventListener('mouseleave', () => preview.classList.remove('is-on'));
    row.addEventListener('click', e => { e.preventDefault(); openModal(row.dataset.id); });
  });

  /* ---------- Modos de vista ---------- */
  $$('.mode').forEach(b => b.addEventListener('click', () => {
    $$('.mode').forEach(x => x.classList.toggle('is-active', x === b));
    $$('.view').forEach(v => v.classList.toggle('is-active', v.dataset.view === b.dataset.mode));
    if (b.dataset.mode === 'wall') layoutWall();
    Sound.tick(900, 0.06, 0.05);
    if (lenis) lenis.resize();
  }));

  /* ---------- Muro 3D (Pacôme Pertant) ---------- */
  const wall = $('#wall'), ring = $('#wallRing');
  ring.innerHTML = ALL.map(p => `<div class="wall__card" data-id="${p.id}">${thumb(p)}</div>`).join('');
  const wCards = $$('.wall__card', ring);
  let wAngle = 0, wVel = 0, wRadius = 600, wStep = 360 / wCards.length;
  let wDrag = false, wLastX = 0, wMoved = 0;

  function layoutWall() {
    const w = ring.offsetWidth || 300;
    wRadius = Math.round((w + 28) / (2 * Math.tan(Math.PI / wCards.length)));
    wCards.forEach((c, i) => { c.style.transform = `rotateY(${i * wStep}deg) translateZ(${wRadius}px)`; });
  }
  layoutWall();

  wall.addEventListener('pointerdown', e => {
    wDrag = true; wLastX = e.clientX; wMoved = 0;
    wall.setPointerCapture(e.pointerId);
  });
  wall.addEventListener('pointermove', e => {
    if (!wDrag) return;
    const dx = e.clientX - wLastX;
    wLastX = e.clientX;
    wMoved += Math.abs(dx);
    wVel = dx * 0.12;
    wAngle += wVel;
  });
  wall.addEventListener('pointerup', e => {
    wDrag = false;
    if (wMoved < 6) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const card = el && el.closest('.wall__card');
      if (card) openModal(card.dataset.id);
    }
  });

  /* ---------- Ver archivo completo → Muro 3D ---------- */
  const viewArchive = $('#viewArchive');
  if (viewArchive) {
    viewArchive.addEventListener('click', e => {
      e.preventDefault();
      const wallBtn = $('[data-mode="wall"]');
      if (wallBtn) wallBtn.click();
    });
  }

  /* ---------- Modal ---------- */
  const modal = $('#modal');
  function openModal(id) {
    const p = byId(id);
    if (!p) return;
    $('#modalMedia').innerHTML = thumb(p);
    $('#modalMeta').textContent = `${p.id} — ${p.cat}`;
    $('#modalTitle').textContent = p.name;
    $('#modalDesc').textContent = p.desc;
    if (p.url) {
      $('#modalLink').href = p.url.startsWith('http') ? p.url : 'https://' + p.url;
      $('#modalLink').style.display = 'inline-block';
      $('#modalLink').textContent = 'visitar sitio ↗';
    } else {
      $('#modalLink').style.display = 'none';
    }
    preview.classList.remove('is-on');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop();
    Sound.tick(640, 0.12, 0.05);
  }
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start();
    Sound.tick(420, 0.1, 0.04);
  }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  /* ---------- Copiar email ---------- */
  const toast = $('#toast');
  let toastT;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('is-on'), 1800);
  }
  $('#mail').addEventListener('click', () => {
    const email = 'jgforgerman@gmail.com';
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(() => showToast('email copiado ✓'), () => { location.href = 'mailto:' + email; });
    else location.href = 'mailto:' + email;
    Sound.tick(1200, 0.08, 0.05);
  });

  /* ---------- Contact dock & socials sound feedback ---------- */
  $$('.contact-dock__btn, .contact__social-link').forEach(btn => {
    btn.addEventListener('mouseenter', () => Sound.tick(1300, 0.035, 0.03));
    btn.addEventListener('click', () => Sound.tick(1500, 0.07, 0.05));
  });

  /* ---------- Banda de luz (Shivam Sinha) ---------- */
  const glow = $('#glow');
  const blobs = $$('.glow__blob', glow);
  const offs = [[-180, -40], [160, -90], [60, 90], [-60, 130]];
  let gx = glow.offsetWidth / 2, gy = glow.offsetHeight / 2, glowOn = false;
  const bState = blobs.map((b, i) => ({ el: b, s: parseFloat(b.dataset.size), x: gx, y: gy, f: 0.025 + i * 0.012 }));
  new IntersectionObserver(([e]) => { glowOn = e.isIntersecting; }).observe(glow);
  glow.addEventListener('pointermove', e => {
    const r = glow.getBoundingClientRect();
    gx = e.clientX - r.left; gy = e.clientY - r.top;
  });
  glow.addEventListener('pointerleave', () => { gx = glow.offsetWidth / 2; gy = glow.offsetHeight / 2; });

  /* ---------- Bucle principal ---------- */
  function loop(time) {
    if (lenis) lenis.raf(time);
    const t = time / 1000;

    if (fine) {
      cDot.style.transform = `translate(${mx}px, ${my}px)`;
      rx = lerp(rx, mx, 0.18); ry = lerp(ry, my, 0.18);
      cRing.style.transform = `translate(${rx}px, ${ry}px)`;
      cLabel.style.transform = `translate(${rx + 44}px, ${ry - 6}px)`;
    }

    if (fine && preview.classList.contains('is-on')) {
      const nx = lerp(px, mx, 0.12);
      const vx = nx - px;
      px = nx; py = lerp(py, my, 0.12);
      preview.style.transform = `translate(${px - 170}px, ${py - 110}px) rotate(${clamp(vx * 0.5, -14, 14)}deg)`;
    } else { px = mx; py = my; }

    if (glowOn) {
      bState.forEach((b, i) => {
        const tx = gx + offs[i][0] + Math.sin(t * 0.6 + i) * 60;
        const ty = gy + offs[i][1] + Math.cos(t * 0.5 + i * 1.3) * 50;
        b.x = lerp(b.x, tx, b.f); b.y = lerp(b.y, ty, b.f);
        b.el.style.transform = `translate(${b.x - b.s / 2}px, ${b.y - b.s / 2}px)`;
      });
    }

    if (wall.offsetParent) {
      if (!wDrag) { wVel = lerp(wVel, reduce ? 0 : 0.04, 0.03); wAngle += wVel; }
      const rxTilt = innerWidth < 680 ? -1.5 : -6;
      ring.style.transform = `translateZ(${-wRadius}px) rotateX(${rxTilt}deg) rotateY(${wAngle}deg)`;
      wCards.forEach((c, i) => {
        const a = ((i * wStep + wAngle) % 360) * Math.PI / 180;
        c.style.opacity = (0.25 + 0.75 * Math.max(0, Math.cos(a))).toFixed(3);
      });
    }

    const r = quote.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      const prog = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3), 0, 1);
      const n = Math.round(prog * qWords.length);
      if (n !== qLast) {
        qWords.forEach((w, i) => w.classList.toggle('on', i < n));
        qLast = n;
      }
    }

    animateIntro(time);
    updateNavScroll();

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  addEventListener('resize', () => { layoutWall(); layoutIntroWall(); if (lenis) lenis.resize(); });
})();
