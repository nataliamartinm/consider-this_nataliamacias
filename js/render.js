/* =========================================================
   RENDER.JS · convierte el CONTENIDO (js/content.js) en
   páginas de revista (el "libro").

   Aquí está solo la MAQUETACIÓN: qué va en cada página y con
   qué clases (el aspecto lo pone css/pages.css). Los textos y
   las fotos NO se escriben aquí: se leen de content.js.

   Qué hace:
   1. Cambia cada <template data-feature="…"> de index.html por
      las 4 páginas de ese proyecto.
   2. Rellena las cover lines de la portada y la lista del índice.
   3. Pone los números de página (folios y números del índice),
      calculados solos según el orden de las páginas.
   Tiene que cargarse ANTES que pages.js y book.js.
   ========================================================= */

(() => {
  'use strict';

  const DATA = window.CONSIDER_THIS;
  const book = document.querySelector('[data-book]');
  if (!DATA || !book) return;

  /* ---------- Ayudas para escribir HTML bilingüe ---------- */
  const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const attrs = obj => Object.entries(obj).filter(([, v]) => v != null && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`)).join('');

  // Texto en línea: { en, es } → dos <span lang>; '…' → igual en los dos idiomas
  const t = v => (v == null ? '' : typeof v === 'string' ? v
    : `<span lang="en">${v.en}</span><span lang="es">${v.es}</span>`);

  // Párrafo(s): { en, es } → <p lang="en"> + <p lang="es">
  const p = (v, cls) => {
    if (v == null) return '';
    const c = cls ? ` class="${cls}"` : '';
    return typeof v === 'string' ? `<p${c}>${v}</p>`
      : `<p${c} lang="en">${v.en}</p><p${c} lang="es">${v.es}</p>`;
  };

  // Foto con texto alternativo bilingüe (lang.js lo cambia al cambiar de idioma)
  const img = (im, extra = {}) => `<img${attrs({
    src: im.src, alt: im.alt.en, 'data-alt-en': im.alt.en, 'data-alt-es': im.alt.es, ...extra
  })}>`;

  const folio = '<p class="folio" aria-hidden="true" data-folio></p>';

  // Las mismas ayudas, para la vista SCROLL (js/scroll.js)
  window.CT_HTML = { esc, t, p, img };
  // Secciones del artículo: el subtítulo va al principio del párrafo ("THE IDEA  Texto…"),
  // como en las revistas. Así nunca se queda solo al final de una columna.
  const sub = title => `<span class="feat__sub" role="heading" aria-level="3">${title}</span> `;
  const sections = list => list.map(s => (typeof s.text === 'string'
    ? `<p>${sub(s.title)}${s.text}</p>`
    : `<p lang="en">${sub(s.title.en)}${s.text.en}</p><p lang="es">${sub(s.title.es)}${s.text.es}</p>`)).join('');

  /* ---------- Bloques que se repiten ---------- */
  const listBlock = l => (l ? `<div class="ritual"><h3 class="t-kicker">${t(l.title)}</h3><p class="ritual__list t-serif">${t(l.text)}</p></div>` : '');
  const quoteBlock = q => (q ? `<blockquote class="pullquote t-serif">${p(q)}</blockquote>` : '');
  const docsBlock = d => (d ? `
    <div class="docs">
      <h3 class="t-kicker">${t(d.title)}</h3>
      <ul class="docs__list">${d.items.map(it => `
        <li><a href="${it.href}" target="_blank" rel="noopener">
          <span class="docs__name">${t(it.name)}</span>
          <span class="docs__meta">${t(it.meta)}</span>
          ${t({ en: '<span class="sr-only"> (opens in a new tab)</span>', es: '<span class="sr-only"> (se abre en una pestaña nueva)</span>' })}
        </a></li>`).join('')}
      </ul>
    </div>` : '');

  /* ---------- Bloques del layout "stack" ---------- */
  const youtubeId = url => {
    const m = /(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/.exec(url || '');
    return m ? m[1] : null;
  };
  const cap = c => (c ? `<figcaption class="stack__cap t-kicker">${t(c)}</figcaption>` : '');

  function stackBlock(b, pr, isLast) {
    // La foto a sangre que cierra la página lleva el pie ENCIMA (así la foto toca el borde de abajo)
    const capFirst = b.bleed && isLast;
    if (b.type === 'image') {
      const cls = `stack__img${b.bleed ? ' is-bleed' : ''}${b.fill ? ' is-fill' : ''}`;
      return `<figure class="${cls}">${capFirst ? cap(b.caption) : ''}${img(b.image, { loading: 'lazy' })}${capFirst ? '' : cap(b.caption)}</figure>`;
    }
    if (b.type === 'video') {
      const id = youtubeId(pr.video);
      const control = id
        ? `<button class="stack__play" type="button" data-play="${id}">
             <span class="stack__play-icon" aria-hidden="true"></span>
             ${t({ en: 'Play the video', es: 'Ver el vídeo' })}
           </button>`
        : `<span class="stack__soon t-kicker">${t({ en: 'Video coming soon', es: 'Vídeo próximamente' })}</span>`;
      return `<figure class="stack__video${b.bleed ? ' is-bleed' : ''}">
          <div class="stack__screen">${img(b.poster, { loading: 'lazy' })}${control}</div>
          ${cap(b.caption)}
        </figure>`;
    }
    if (b.type === 'sections') {           // el resto del artículo (lo que no cupo en la página de texto)
      const from = (pr.openerSections ?? 2) + (pr.textSections ?? 0);
      return `<div class="stack__pad feat__text">${sections(pr.sections.slice(from))}</div>`;
    }
    if (b.type === 'quote') return `<div class="stack__pad">${quoteBlock(b.quote)}</div>`;
    if (b.type === 'docs') return `<div class="stack__pad">${docsBlock(b.docs)}</div>`;
    return '';
  }

  // Al pulsar "Play": cambiamos la imagen por el vídeo de YouTube (modo de privacidad mejorada).
  // Hasta que alguien pulsa, la web no carga nada de YouTube.
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('[data-play]');
    if (!btn) return;
    const screen = btn.closest('.stack__screen');
    const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
    screen.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${btn.dataset.play}?autoplay=1&rel=0&hl=${lang}"
      title="${lang === 'es' ? 'Vídeo: Más allá de los límites' : 'Video: Más allá de los límites'}"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });

  // El vídeo como una línea de texto: "▶ Watch the video · 16 min" (o "Video coming soon" sin enlace)
  const videoLine = (v, url) => (v ? `
    <div class="video-line">
      <h3 class="t-kicker">${t({ en: 'The video', es: 'El vídeo' })}</h3>
      <p class="video-line__row">${url
        ? `<a href="${url}" target="_blank" rel="noopener"><span class="video-line__play" aria-hidden="true">▶</span> ${t(v.label)}${t({ en: '<span class="sr-only"> (opens YouTube in a new tab)</span>', es: '<span class="sr-only"> (abre YouTube en una pestaña nueva)</span>' })}</a>`
        : `<span class="video-line__soon">${t(v.soon)}</span>`}
        <span class="video-line__meta">${v.meta}</span></p>
    </div>` : '');

  /* ---------- Las 4 páginas de un reportaje ---------- */

  // 1 · Apertura: titular, gancho, datos, entradilla (letra capital) y primeras secciones + folio
  const extrasBlock = pr => (pr.textExtras ? `<div class="feat__extras">${videoLine(pr.textExtras.video, pr.video)}${listBlock(pr.textExtras.list)}${docsBlock(pr.textExtras.docs)}</div>` : '');

  function openerPage(pr) {
    const n = pr.openerSections ?? 2;
    const mid = pr.openerPhotoPlace === 'middle';
    const photo = pr.openerPhoto
      ? `<figure class="feat__photo ${mid ? 'feat__photo--mid' : 'feat__photo--top'}${pr.openerPhoto.bg ? ' has-bg' : ''}"${pr.openerPhoto.bg ? ` style="--photo-bg:${pr.openerPhoto.bg}"` : ''}>${img(pr.openerPhoto)}</figure>`
      : '';
    // Título: el nombre en Anton a todo el ancho, o el LOGO del proyecto (tal cual)
    const title = pr.titleLogo
      ? `<h2 class="feat__title feat__title--logo"><img class="feat__logo${pr.titleLogo.big ? ' feat__logo--big' : ''}" src="${pr.titleLogo.src}" alt="${pr.titleLogo.alt}"></h2>`
      : `<h2 class="feat__title t-display" data-fit><span class="feat__fit">${pr.title}</span></h2>`;
    const cls = ['page', 'feat', 'feat--opener',
      pr.openerPhoto && !mid ? 'has-top-photo' : '',
      pr.openerPhoto && mid ? 'has-mid-photo' : '',
      !pr.openerPhoto ? 'no-photo' : '',
      !pr.openerPhoto && n === 0 ? 'is-compact' : '',
      pr.titleLogo ? 'has-logo' : '',
      pr.pageBg ? 'is-dark' : '',
      pr.titleBlock ? 'has-title-block' : '',
      pr.onePage ? 'is-one-page' : ''].filter(Boolean).join(' ');
    return `
      <section class="${cls}" data-anchor="${pr.id}" data-accent="${pr.accent}"${pr.pageBg ? ` style="--page-bg:${pr.pageBg}"` : ''}>
        ${mid ? '' : photo}
        <div class="feat__top">
          ${pr.titleBlock
            ? `<div class="title-block" style="background:${pr.titleBlock}"><p class="t-kicker">Feature · ${pr.number}</p>${title}</div>`
            : `<p class="t-kicker">Feature · ${pr.number}</p>${title}`}
          <p class="feat__hook t-serif">${t(pr.hook)}</p>
          <div class="feat__facts">${p(pr.facts)}${p(pr.role)}</div>
        </div>
        ${mid ? photo : ''}
        <div class="feat__body">
          ${p(pr.lead, 'feat__lead')}
          <div class="feat__text">${pr.flexSection
            ? `${sections(pr.sections.slice(0, n - 1))}<div class="flex-sec" data-flex="${pr.id}">${sections(pr.sections.slice(n - 1, n))}</div>`
            : sections(pr.sections.slice(0, n))}${pr.onePage ? extrasBlock(pr) : ''}</div>
        </div>
        ${folio}
      </section>`;
  }

  // 2 · Texto: el resto de secciones + foto ENTERA a sangre abajo (sin folio: la foto llega al borde)
  function textPage(pr) {
    const n = pr.openerSections ?? 2;
    // flexSection: copia de la última sección de la apertura, escondida; pages.js la enseña aquí SOLO si en la apertura no cabe
    const moved = pr.flexSection ? `<div class="flex-sec is-copy" data-flex="${pr.id}" hidden>${sections(pr.sections.slice(n - 1, n))}</div>` : '';
    const text = `<div class="feat__text">${moved}${sections(pr.sections.slice(n, pr.textSections ? n + pr.textSections : undefined))}</div>`;
    const extras = pr.textExtras ? `<div class="feat__extras">${videoLine(pr.textExtras.video, pr.video)}${listBlock(pr.textExtras.list)}${docsBlock(pr.textExtras.docs)}</div>` : '';
    // Fotos recortadas repartidas por la página: 2 arriba, 2 entre el artículo y los enlaces (abajo del todo)
    if (pr.scatter) {
      return `
      <section class="page feat feat--text has-scatter" data-accent="${pr.accent}">
        ${pr.cornerPhoto ? `<span class="corner-photo">${img(pr.cornerPhoto, { loading: 'lazy' })}</span>` : ''}
        ${text}
        <div class="scatter">${pr.scatter.map((c, i) =>
          `<span class="scatter__item scatter__item--${i + 1}">${img(c, { loading: 'lazy' })}</span>`).join('')}</div>
        ${extras}
        ${folio}
      </section>`;
    }
    return `
      <section class="page feat feat--text${pr.photo ? '' : ' no-photo'}${pr.bigQuote ? ' big-quote' : ''}${pr.collage ? ' has-collage' : ''}${pr.textSpread ? ' text-spread' : ''}" data-accent="${pr.accent}">
        ${text}
        ${pr.textQuote ? `<blockquote class="pullquote feat__quote t-serif">${p(pr.textQuote)}</blockquote>` : ''}
        ${extras}
        ${pr.collage ? `<div class="collage">${pr.collage.map((c, i) => `<span class="collage__item collage__item--${i + 1}">${img(c, { loading: 'lazy' })}</span>`).join('')}</div>` : ''}
        ${pr.photo ? (Array.isArray(pr.photo)
          ? `<figure class="feat__photo feat__photo--row">${pr.photo.map(ph => img(ph, { loading: 'lazy' })).join('')}</figure>`
          : `<figure class="feat__photo${pr.photo.bg ? ' has-bg' : ''}"${pr.photo.bg ? ` style="--photo-bg:${pr.photo.bg}"` : ''}>${img(pr.photo, { loading: 'lazy' })}</figure>`) : ''}
      </section>`;
  }

  // 3 y 4 · Páginas de fotos, según su layout
  const LAYOUTS = {
    // Varias fotos enteras, una debajo de otra, con el pie al lado
    shots: (s, pr) => `
      <section class="page feat-shots feat-shots--campaign" data-accent="${pr.accent}">
        ${s.heading ? `<h3 class="sr-only">${t(s.heading)}</h3>` : ''}
        ${s.shots.map(sh => `
          <figure class="shot shot--side">
            ${img(sh, { loading: 'lazy' })}
            <figcaption class="shot__cap"><span class="t-kicker">${t(sh.kicker)}</span><span class="t-serif">${t(sh.caption)}</span></figcaption>
          </figure>`).join('')}
        ${folio}
      </section>`,

    // Foto entera A SANGRE arriba (arriba, izquierda y derecha); debajo: cita, y lista + documentos en 2 columnas
    product: (s, pr) => `
      <section class="page feat-product" data-accent="${pr.accent}">
        <figure class="feat-product__img">${img(s.image, { loading: 'lazy' })}</figure>
        <div class="feat-product__body">
          ${quoteBlock(s.quote)}
          <div class="feat-product__cols">${listBlock(s.list)}${docsBlock(s.docs)}</div>
        </div>
        ${folio}
      </section>`,

    // Bloques uno debajo de otro (vídeo, fotos, cita, documentos). Las fotos se ven ENTERAS.
    // bleed: true = a sangre (de borde a borde). fill: true = tan grande como quepa en el espacio libre.
    stack: (s, pr) => {
      const blocks = s.blocks;
      const topBleed = blocks[0].bleed;
      const bottomBleed = blocks[blocks.length - 1].bleed;
      return `
      <section class="page feat-stack${topBleed ? ' is-top-bleed' : ''}${bottomBleed ? ' is-bottom-bleed' : ''}" data-accent="${pr.accent}">
        ${s.heading ? `<h3 class="sr-only">${t(s.heading)}</h3>` : ''}
        ${blocks.map((b, i) => stackBlock(b, pr, i === blocks.length - 1)).join('')}
        ${bottomBleed ? '' : folio}
      </section>`;
    },

    // Una foto sola, ENTERA y lo más grande posible, de borde a borde; fondo del color de la foto
    full: (s, pr) => `
      <section class="page feat-full${s.background === 'ink' ? ' feat-full--ink' : ''}" data-accent="${pr.accent}">
        <figure class="feat-full__img">${img(s.image, { loading: 'lazy' })}</figure>
        ${folio}
      </section>`,

    // Una foto entera y grande (ocupa todo el espacio libre), su pie y texto debajo
    picture: (s, pr) => {
      const split = s.list && s.docs;
      return `
      <section class="page feat-doc" data-accent="${pr.accent}">
        ${s.heading ? `<h3 class="sr-only">${t(s.heading)}</h3>` : ''}
        <figure class="feat-doc__page">
          ${img(s.image, { loading: 'lazy' })}
          ${s.caption ? `<figcaption class="t-kicker">${t(s.caption)}</figcaption>` : ''}
        </figure>
        <div class="feat-doc__text${split ? ' feat-doc__text--split' : ''}">
          ${quoteBlock(s.quote)}${listBlock(s.list)}${docsBlock(s.docs)}
        </div>
        ${folio}
      </section>`;
    }
  };

  // Páginas de prueba (proyectos todavía sin hacer)
  function placeholderPages(pr) {
    const kinds = ['Opener', 'Text', 'Pictures', 'Pictures'];
    return kinds.map((k, i) => `
      <section class="page page--placeholder"${i === 0 ? ` data-anchor="${pr.id}"` : ''} data-accent="${pr.accent}">
        <div class="ph"><span class="ph__num" data-page-number></span><h2>${pr.title}${i ? ` · ${k.toLowerCase()}` : ''}</h2><p>${k} · placeholder</p></div>
      </section>`).join('');
  }

  function featurePages(pr) {
    if (pr.status !== 'ready') return placeholderPages(pr);
    if (pr.onePage) return openerPage(pr);
    return openerPage(pr) + textPage(pr) + pr.spread.map(s => LAYOUTS[s.layout](s, pr)).join('');
  }

  /* ---------- Páginas fijas (carta, "The work", cita, colofón) ---------- */
  const P = DATA.pages || {};
  const FIXED = {
    letter: () => {
      const L = P.letter;
      return `
      <section class="page letter" data-anchor="letter">
        <p class="t-kicker letter__kicker">${t(L.kicker)}</p>
        ${L.photo ? `<figure class="letter__photo"><img src="${L.photo}" alt="Natalia Martín Macías"></figure>` : ''}
        <div class="letter__body">
          <h2 class="letter__greeting t-serif">${t(L.greeting)}</h2>
          ${L.paragraphs.map(par => p(par)).join('')}
          <img class="logo letter__sign" src="assets/logo/logo_by-nat_black.svg" alt="by nat">
        </div>
        ${folio}
      </section>`;
    },
    // Página-frase rosa (pág. 2): la frase de la carta y el perfil
    welcome: () => {
      const W = P.welcome;
      return `
      <section class="page page--intro intro statement statement--pink" data-anchor="welcome">
        <h2 class="sr-only"><span lang="en">Welcome</span><span lang="es">Bienvenida</span></h2>
        <blockquote class="intro__body statement__quote">
          <p class="statement__lead t-serif">${t(W.lead)}</p>
          <p class="statement__big t-display" data-fit><span class="feat__fit">${t(W.big)}</span></p>
        </blockquote>
        <p class="intro__profile t-kicker">
          <span class="intro__name">${W.name}</span>
          ${t(W.profile)}
        </p>
        ${folio}
      </section>`;
    },
    work: () => `
      <section class="page work" data-anchor="work">
        <h2 class="work__title t-display" data-fit><span class="feat__fit">${P.work.title.split(' ').map(w => `<span class="work__word">${w}</span>`).join(' ')}</span></h2>
        <div class="work__body">${p(P.work.text, 'work__text')}</div>
        ${folio}
      </section>`,
    interlude: () => `
      <section class="page interlude statement statement--orange" data-anchor="interlude">
        <p class="t-kicker">${t(P.interlude.kicker)}</p>
        <blockquote class="statement__quote">
          <p class="statement__lead t-serif">${t(P.interlude.lead)}</p>
          <p class="statement__big t-display" data-fit><span class="feat__fit">${t(P.interlude.big)}</span></p>
        </blockquote>
        ${folio}
      </section>`,
    colophon: () => {
      const C = P.colophon;
      return `
      <section class="page colophon" data-anchor="colophon">
        <h2 class="colophon__title t-display">${t(C.title)}</h2>
        <p class="colophon__subtitle t-serif">${t(C.subtitle)}</p>
        <dl class="colophon__list">${C.rows.map(r => `
          <div class="colophon__row"><dt>${t(r.label)}</dt><dd>${t(r.text)}</dd></div>`).join('')}
        </dl>
        ${folio}
      </section>`;
    },
    // WHAT I'M LOVING: moodboard con fotos un poco giradas y superpuestas, con cinta de colores
    loving: () => {
      const L = P.loving;
      const newTab = t({ en: '<span class="sr-only"> (opens in a new tab)</span>', es: '<span class="sr-only"> (se abre en una pestaña nueva)</span>' });
      const half = Math.ceil(L.items.length / 2);
      const halves = [L.items.slice(0, half), L.items.slice(half)];
      const split = L.titleSplit || [L.title, { en: '', es: '' }];
      const card = (it, i) => `
          <li class="mood mood--${(i % 4) + 1}" style="--crop:${it.crop || '50% 50%'}">
            <figure class="mood__pic${it.picture ? '' : ' is-empty'}">
              ${it.picture
                ? img({ src: it.picture, alt: it.alt }, { loading: 'lazy' })
                : `<span class="mood__soon" aria-hidden="true">${t({ en: 'Picture coming soon', es: 'Foto próximamente' })}</span>`}
              ${it.picture ? `<figcaption class="mood__credit">${t({ en: 'Image', es: 'Imagen' })}: ${it.brand}</figcaption>` : ''}
            </figure>
            <div class="mood__cap">
              <h3 class="mood__brand t-display">${it.brand}</h3>
              <p class="mood__line">${t(it.line)}</p>
              ${it.href ? `<a class="mood__link" href="${it.href}" target="_blank" rel="noopener">${it.site} <span aria-hidden="true">↗</span>${newTab}</a>` : ''}
            </div>
          </li>`;
      // UNA página (sin titleSplit): título enorme + las fotos en 2 columnas
      if (!L.titleSplit) return `
      <section class="page loving loving--single" data-anchor="loving">
        <h2 class="loving__title t-display" data-fit><span class="feat__fit">${t(L.title)}</span></h2>
        <ul class="moodboard" style="--cols:2">${L.items.map(card).join('')}
        </ul>
        ${folio}
      </section>`;
      // Doble página: "WHAT I'M" a la izquierda, "LOVING" a la derecha; las fotos repartidas entre las dos
      return halves.map((list, k) => `
      <section class="page loving loving--${k ? 'right' : 'left'}"${k ? '' : ' data-anchor="loving"'}>
        ${k ? `<p class="loving__title t-display" data-fit aria-hidden="true"><span class="feat__fit">${t(split[1])}</span></p>`
            : `<h2 class="loving__title t-display" data-fit><span class="feat__fit">${t(split[0])}</span><span class="sr-only"> ${t(split[1])}</span></h2>`}
        <ul class="moodboard" style="--cols:${list.length > 2 ? 2 : list.length}">${list.map((it, i) => card(it, i + k * half)).join('')}
        </ul>
        ${folio}
      </section>`).join('');
    },
    // PRÓXIMO PROYECTO: brand·it club, página "coming soon" con barra de carga y Nati asomándose
    next: () => {
      const N = P.next;
      const live = N.links.filter(l => l.href);
      const newTab = t({ en: '<span class="sr-only"> (opens in a new tab)</span>', es: '<span class="sr-only"> (se abre en una pestaña nueva)</span>' });
      const handle = live.length
        ? `${N.handle} · ${live.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} <span aria-hidden="true">↗</span>${newTab}</a>`).join(' · ')}`
        : `${N.handle} · ${N.links.map(l => l.label).join(' + ')}`;
      return `
      <section class="page next" data-anchor="${N.id}" style="--load:${N.loading}">
        <p class="t-kicker next__kicker">${N.kicker} · ${N.number}</p>
        <h2 class="next__title t-display" data-fit><span class="feat__fit">${N.name}</span></h2>
        <p class="next__tagline t-serif">${N.tagline}</p>
        <div class="next__body">
          <figure class="next__logo">${img(N.logo)}</figure>
          <div class="next__text">
            ${p(N.facts, 'next__facts')}
            ${p(N.text)}
            <p class="next__handle">${handle}</p>
          </div>
        </div>
        <div class="next__loading">
          <div class="next__track">
            <span class="next__peek">${img(N.character, { loading: 'lazy' })}</span>
            <div class="next__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${N.loading}"
                 aria-label="${esc(N.loadingLabel.en)}" data-label-en="${esc(N.loadingLabel.en)}" data-label-es="${esc(N.loadingLabel.es)}"><span class="next__fill"></span></div>
          </div>
          <p class="next__label t-kicker" aria-hidden="true">${t(N.loadingLabel)}<span class="next__cursor">_</span><span class="next__pct"></span></p>
        </div>
        ${folio}
      </section>`;
    },
    // CONTRAPORTADA: negra, "Let's talk", email, redes, botones del CV y el logo blanco
    contact: () => {
      const C = P.contact;
      const newTab = t({ en: '<span class="sr-only"> (opens in a new tab)</span>', es: '<span class="sr-only"> (se abre en una pestaña nueva)</span>' });
      return `
      <section class="page page--back back" data-anchor="contact">
        <h2 class="back__title t-display" data-fit><span class="feat__fit">${t(C.title)}</span></h2>
        <div class="back__body">
          <a class="back__email t-serif" href="mailto:${C.email}">${C.email}</a>
          <ul class="back__links">${C.links.map(l => `
            <li><a href="${l.href}" target="_blank" rel="noopener">${l.label} <span aria-hidden="true">↗</span>${newTab}</a></li>`).join('')}
          </ul>
          <ul class="back__cv">${C.cv.map(c => `
            <li><a class="btn-cv" href="${c.href}" hreflang="${c.lang}" target="_blank" rel="noopener">${c.label}</a></li>`).join('')}
          </ul>
        </div>
        <img class="logo back__logo" src="assets/logo/logo_by-nat_white.svg" alt="by nat">
      </section>`;
    }
  };
  book.querySelectorAll('template[data-page]').forEach(tpl => {
    const make = FIXED[tpl.dataset.page];
    if (make && P[tpl.dataset.page]) tpl.insertAdjacentHTML('beforebegin', make());
    tpl.remove();
  });

  /* ---------- 1 · Poner los reportajes en su sitio ---------- */
  const byId = Object.fromEntries(DATA.projects.map(pr => [pr.id, pr]));
  book.querySelectorAll('template[data-feature]').forEach(tpl => {
    const pr = byId[tpl.dataset.feature];
    if (!pr) { tpl.remove(); return; }
    tpl.insertAdjacentHTML('beforebegin', featurePages(pr));
    tpl.remove();
  });

  const pages = Array.from(book.querySelectorAll('.page'));
  const pageOf = anchor => {
    const i = pages.findIndex(pg => pg.dataset.anchor === anchor);
    return i >= 0 ? String(i + 1).padStart(2, '0') : '';
  };

  /* ---------- 2 · Foto de portada (si hay), cover lines y lista del índice ---------- */
  const coverPhoto = P.cover && P.cover.photo;
  document.querySelectorAll('[data-cover-photo]').forEach(fig => {
    if (coverPhoto) fig.innerHTML = `<img src="${coverPhoto}" alt="${esc(P.cover.alt)}">`;
  });

  document.querySelectorAll('[data-cover-lines]').forEach(ul => {
    const [from, to] = ul.dataset.coverLines.split('-').map(Number);   // ej. "0-3" = proyectos 1 a 3
    ul.innerHTML = DATA.projects.slice(from, to).map(pr =>
      `<li><a href="#${pr.id}"><span class="cover__name">${pr.title}</span><span class="cover__hook">${pr.hook.en}</span></a></li>`).join('');
  });

  document.querySelectorAll('[data-toc-projects]').forEach(ol => {
    ol.innerHTML = DATA.projects.map(pr => `
      <li><a class="toc__item" href="#${pr.id}">
        <span class="toc__num" aria-hidden="true">${pr.number}</span>
        <span class="toc__text"><span class="toc__name">${pr.title}</span>
          <span class="toc__hook">${t(pr.hook)}</span></span>
        <span class="toc__page"><span class="sr-only">p.</span>${pageOf(pr.id)}</span></a></li>`).join('')
      + (P.next ? `
      <li class="toc__next"><a class="toc__item" href="#${P.next.id}">
        <span class="toc__num" aria-hidden="true">${P.next.number}</span>
        <span class="toc__text"><span class="toc__name">${P.next.name}</span>
          <span class="toc__hook">${t(P.next.tocHook)}</span></span>
        <span class="toc__page"><span class="sr-only">p.</span>${pageOf(P.next.id)}</span></a></li>` : '');
  });

  /* ---------- 3 · Números de página ---------- */
  // Números del índice para las secciones fijas (carta, lo que me encanta, contacto)
  document.querySelectorAll('[data-page-of]').forEach(el => { el.textContent = pageOf(el.dataset.pageOf); });

  // Folios: página par (izquierda) "08 · Consider This" · impar (derecha) "Consider This · 09"
  pages.forEach((pg, i) => {
    const nn = String(i + 1).padStart(2, '0');
    pg.querySelectorAll('[data-folio]').forEach(f => {
      f.textContent = (i + 1) % 2 === 0 ? `${nn} · Consider This` : `Consider This · ${nn}`;
    });
    pg.querySelectorAll('[data-page-number]').forEach(el => { el.textContent = nn; });
  });
})();
