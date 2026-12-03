/* =========================================================
   SCROLL.JS · la vista SCROLL (la principal): la misma revista
   como una web normal que se desliza.

   Lee los MISMOS textos y fotos que el libro (js/content.js) y
   los pinta como secciones de revista, una debajo de otra.
   Cada sección lleva la misma "dirección" que en el libro
   (#berillela, #letter, #contact…), así los enlaces funcionan
   en las dos vistas. El aspecto lo pone css/scroll.css.

   Orden: portada → frase rosa → índice → carta → The work →
   los 6 proyectos → brand·it club → What I'm loving → cita
   naranja → colofón → contacto. Al final, una entrada suave de
   cada bloque al aparecer en pantalla (nunca con "reducir movimiento").
   Tiene que cargarse DESPUÉS de render.js y ANTES de pages.js.
   ========================================================= */

(() => {
  'use strict';

  const DATA = window.CONSIDER_THIS;
  const H = window.CT_HTML;
  const main = document.querySelector('[data-scroll-main]');
  if (!DATA || !H || !main) return;

  const { t, p } = H;
  const P = DATA.pages || {};

  // Una sección: id = la misma dirección que en el libro
  const section = (id, cls, inner, style = '') =>
    `<section class="s-sec ${cls}" id="${id}"${style ? ` style="${style}"` : ''}><div class="s-wrap">${inner}</div></section>`;

  /* ---------- Apertura ---------- */
  const { esc, img } = H;
  const down = '<span class="s-arrow" aria-hidden="true">↓</span>';

  // PORTADA: CONSIDER THIS a todo el ancho, las 6 cover lines (en inglés, como en el libro) y el logo
  const C = P.cover || {};
  const coverLine = pr => `
      <li><a href="#${pr.id}"><span class="s-cover__name">${pr.title}</span><span class="s-cover__hook">${pr.hook.en}</span></a></li>`;
  const cover = section('cover', `s-cover${C.photo ? ' has-photo' : ''}`, `
    <h1 class="s-cover__masthead t-display" data-fit><span class="feat__fit"><span class="s-cover__word">Consider</span> <span class="s-cover__word">This</span></span></h1>
    <div class="s-cover__body">
      <ul class="s-cover__lines s-cover__lines--left">${DATA.projects.slice(0, 3).map(coverLine).join('')}</ul>
      ${C.photo ? `<figure class="s-cover__photo"><img src="${C.photo}" alt="${esc(C.alt)}"></figure>` : ''}
      <ul class="s-cover__lines s-cover__lines--right">${DATA.projects.slice(3, 6).map(coverLine).join('')}</ul>
    </div>
    <div class="s-cover__foot">
      <img class="logo s-cover__logo" src="assets/logo/logo_by-nat_black.svg" alt="by nat">
      <a class="s-cover__more t-kicker" href="#welcome"><span lang="en">Start reading</span><span lang="es">Empieza a leer</span> ${down}</a>
    </div>`);

  // FRASE (rosa): la frase de la carta, "CONSIDER THIS." enorme en blanco y el perfil
  const W = P.welcome;
  const statement = W ? section('welcome', 's-band s-band--pink s-statement', `
    <h2 class="sr-only"><span lang="en">Welcome</span><span lang="es">Bienvenida</span></h2>
    <blockquote class="s-statement__quote">
      <p class="s-statement__lead t-serif">${t(W.lead)}</p>
      <p class="s-statement__big t-display" data-fit><span class="feat__fit">${t({ en: W.big.en.replace('<br>', ' <br>'), es: W.big.es.replace('<br>', ' <br>') })}</span></p>
    </blockquote>
    <p class="s-statement__profile t-kicker"><span class="s-statement__name">${W.name}</span>${t(W.profile)}</p>`) : '';

  // ÍNDICE: título a la izquierda, la lista a la derecha (cada línea baja a su sección)
  const tocRow = (href, num, name, hook) => `
      <li><a class="s-toc__item" href="#${href}">
        ${num ? `<span class="s-toc__num" aria-hidden="true">${num}</span>` : ''}
        <span class="s-toc__text"><span class="s-toc__name">${name}</span>${hook ? `<span class="s-toc__hook t-serif">${hook}</span>` : ''}</span>
        ${down}</a></li>`;
  const contents = section('contents', 's-contents', `
    <h2 class="s-contents__title t-display" tabindex="-1">Contents</h2>
    <div class="s-contents__lists">
      <ol class="s-toc s-toc--sections">${tocRow('letter', '', 'Editor’s letter')}</ol>
      <ol class="s-toc">
        ${DATA.projects.map(pr => tocRow(pr.id, pr.number, pr.title, t(pr.hook))).join('')}
        ${P.next ? tocRow(P.next.id, P.next.number, P.next.name, t(P.next.tocHook)) : ''}
      </ol>
      <ol class="s-toc s-toc--sections">
        ${tocRow('loving', '', 'What I’m loving')}
        ${tocRow('colophon', '', 'Colophon')}
        ${tocRow('contact', '', 'Contact + CV')}
      </ol>
    </div>`);

  // CARTA (turquesa): saludo enorme a la izquierda, la carta a la derecha, firmada con el logo
  const L = P.letter;
  const letter = L ? section('letter', 's-band s-band--turquoise s-letter', `
    <div class="s-letter__head">
      <p class="t-kicker">${t(L.kicker)}</p>
      <h2 class="s-letter__greeting t-serif" tabindex="-1">${t(L.greeting)}</h2>
      ${L.photo ? `<figure class="s-letter__photo"><img src="${L.photo}" alt="Natalia Martín Macías"></figure>` : ''}
    </div>
    <div class="s-letter__body">
      ${L.paragraphs.map(par => p(par)).join('')}
      <img class="logo s-letter__sign" src="assets/logo/logo_by-nat_black.svg" alt="by nat">
    </div>`) : '';

  // THE WORK: el título enorme a todo el ancho y la introducción a los proyectos
  const work = P.work ? section('work', 's-work', `
    <h2 class="s-work__title t-display" data-fit tabindex="-1"><span class="feat__fit">${P.work.title}</span></h2>
    <div class="s-work__body">${p(P.work.text, 's-work__text')}</div>`) : '';

  /* ---------- Los proyectos ----------
     Cada proyecto: cabecera (etiqueta, título o logo, gancho, datos) → foto grande y entera
     → entradilla con letra capital → el artículo en columnas → lista, cita, vídeo y documentos
     → (si hay) otra foto grande al final. Cada uno con su color y su "look" (como en el libro). */
  const newTab = t({ en: '<span class="sr-only"> (opens in a new tab)</span>', es: '<span class="sr-only"> (se abre en una pestaña nueva)</span>' });
  const sub = title => `<span class="s-sub" role="heading" aria-level="3">${title}</span> `;
  const article = list => list.map(x => (typeof x.text === 'string'
    ? `<p>${sub(x.title)}${x.text}</p>`
    : `<p lang="en">${sub(x.title.en)}${x.text.en}</p><p lang="es">${sub(x.title.es)}${x.text.es}</p>`)).join('');

  // Foto entera: a sangre (de borde a borde) o del ancho del texto si es pequeña
  const photo = (im, cls = '') => (im ? `<figure class="s-photo ${cls}">${img(im, { loading: 'lazy' })}</figure>` : '');

  const listBox = l => (l ? `<div class="s-list"><h3 class="t-kicker">${t(l.title)}</h3><p class="s-list__text t-serif">${t(l.text)}</p></div>` : '');
  const quoteBox = (q, big) => (q ? `<blockquote class="s-quote${big ? ' s-quote--big' : ''} t-serif">${p(q)}</blockquote>` : '');
  const docsBox = d => (d ? `
      <div class="s-docs">
        <h3 class="t-kicker">${t(d.title)}</h3>
        <ul class="s-docs__list">${d.items.map(it => `
          <li><a href="${it.href}" target="_blank" rel="noopener">
            <span class="s-docs__name t-serif">${t(it.name)} <span aria-hidden="true">↗</span></span>
            <span class="s-docs__meta">${t(it.meta)}</span>${newTab}
          </a></li>`).join('')}
        </ul>
      </div>` : '');
  const videoBox = (v, url) => (v ? `
      <div class="s-docs s-video">
        <h3 class="t-kicker">${t({ en: 'The video', es: 'El vídeo' })}</h3>
        <ul class="s-docs__list"><li>${url
          ? `<a href="${url}" target="_blank" rel="noopener"><span class="s-docs__name t-serif">▶ ${t(v.label)}</span><span class="s-docs__meta">${v.meta}</span>${t({ en: '<span class="sr-only"> (opens YouTube in a new tab)</span>', es: '<span class="sr-only"> (abre YouTube en una pestaña nueva)</span>' })}</a>`
          : `<span class="s-docs__row"><span class="s-docs__name t-serif is-soon">${t(v.soon)}</span><span class="s-docs__meta">${v.meta}</span></span>`}</li></ul>
      </div>` : '');

  const project = pr => {
    const X = pr.textExtras || {};
    const product = (pr.spread || []).find(sp => sp.layout === 'product');   // Berillela: packaging + cita + lista + documentos
    const extras = [
      quoteBox(pr.textQuote, pr.bigQuote),
      listBox(X.list),
      videoBox(X.video, pr.video),
      docsBox(X.docs)
    ].filter(Boolean);

    // Cabecera
    const title = pr.titleLogo
      ? `<h2 class="s-feat__title s-feat__title--logo${pr.titleLogo.big ? ' is-big' : ''}" tabindex="-1"><img src="${pr.titleLogo.src}" alt="${esc(pr.titleLogo.alt)}"></h2>`
      : `<h2 class="s-feat__title t-display" data-fit tabindex="-1"><span class="feat__fit">${pr.title}</span></h2>`;
    const kicker = `<p class="t-kicker s-feat__kicker">Feature · ${pr.number}</p>`;
    const facts = `<div class="s-feat__facts">${p(pr.facts)}${p(pr.role)}</div>`;
    const head = pr.titleBlock
      ? `<div class="s-title-block" style="background:${pr.titleBlock}"><div class="s-wrap">${kicker}${title}</div></div>
         <div class="s-wrap s-feat__head"><p class="s-feat__hook t-serif">${t(pr.hook)}</p>${facts}</div>`
      : pr.titleLogo && !pr.titleLogo.big
        ? `<div class="s-wrap s-feat__head s-feat__head--logo">${kicker}${title}<div class="s-feat__side"><p class="s-feat__hook t-serif">${t(pr.hook)}</p>${facts}</div></div>`
        : `<div class="s-wrap s-feat__head">${kicker}${title}<div class="s-feat__row"><p class="s-feat__hook t-serif">${t(pr.hook)}</p>${facts}</div></div>`;

    // Fotos: la de apertura va después de la cabecera; la de cierre, al final.
    // Berillela: su foto de portada arriba y el packaging (con cita, lista y documentos) al final.
    const topPhoto = pr.openerPhoto || (product ? pr.photo : null);
    const endPhoto = product ? null : pr.photo;
    const small = im => im && /botanica_00/.test(im.src);       // la tira de Botánica es pequeña: del ancho del texto

    return `
    <section class="s-sec s-feat${pr.pageBg ? ' is-dark' : ''}${pr.titleBlock ? ' has-title-block' : ''}" id="${pr.id}" data-accent="${pr.accent}"${pr.pageBg ? ` style="--page-bg:${pr.pageBg}"` : ''}>
      ${head}
      ${photo(topPhoto, 's-photo--bleed s-photo--top')}
      <div class="s-wrap s-feat__body">
        ${p(pr.lead, 's-feat__lead')}
        <div class="s-feat__text">${article(pr.sections)}</div>
        ${extras.length ? `<div class="s-feat__extras s-feat__extras--${extras.length}">${extras.join('')}</div>` : ''}
      </div>
      ${product ? `
        ${photo(product.image, 's-photo--bleed s-photo--product')}
        <div class="s-wrap s-feat__extras s-feat__extras--product">
          ${quoteBox(product.quote, true)}
          <div class="s-feat__extras s-feat__extras--2">${listBox(product.list)}${docsBox(product.docs)}</div>
        </div>` : ''}
      ${endPhoto ? (small(endPhoto)
        ? `<div class="s-wrap">${photo(endPhoto, 's-photo--end s-photo--inset')}</div>`
        : photo(endPhoto, 's-photo--bleed s-photo--end')) : ''}
    </section>`;
  };

  /* ---------- Cierre ---------- */

  // PRÓXIMO PROYECTO: brand·it club. Negro, título enorme, logo tal cual, y la barra de carga
  // a rayas que se llena hasta el 72 % cuando la ves; Nati se asoma por encima, en el borde.
  const N = P.next;
  const next = N ? (() => {
    const live = N.links.filter(l => l.href);
    const handle = live.length
      ? `${N.handle} · ${live.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} <span aria-hidden="true">↗</span>${newTab}</a>`).join(' · ')}`
      : `${N.handle} · ${N.links.map(l => l.label).join(' + ')}`;
    return `
    <section class="s-sec s-band s-band--ink s-next" id="${N.id}" style="--load:${N.loading}">
      <div class="s-wrap">
        <p class="t-kicker">${N.kicker} · ${N.number}</p>
        <h2 class="s-title t-display" data-fit tabindex="-1"><span class="feat__fit">${N.name}</span></h2>
        <p class="s-next__tagline t-serif">${N.tagline}</p>
        <div class="s-next__body">
          <figure class="s-next__logo">${img(N.logo, { loading: 'lazy' })}</figure>
          <div class="s-next__text">
            ${p(N.facts, 's-next__facts')}
            ${p(N.text)}
            <p class="s-next__handle">${handle}</p>
          </div>
        </div>
        <div class="s-next__loading">
          <div class="s-next__track">
            <span class="s-next__peek">${img(N.character, { loading: 'lazy' })}</span>
            <div class="s-next__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${N.loading}"
                 aria-label="${esc(N.loadingLabel.en)}" data-label-en="${esc(N.loadingLabel.en)}" data-label-es="${esc(N.loadingLabel.es)}"><span class="s-next__fill"></span></div>
          </div>
          <p class="s-next__label t-kicker" aria-hidden="true">${t(N.loadingLabel)}<span class="s-next__cursor">_</span><span class="s-next__pct"></span></p>
        </div>
      </div>
    </section>`;
  })() : '';

  // WHAT I'M LOVING: el moodboard (fotos como recortes con cinta de colores), 2×2
  const LV = P.loving;
  const loving = LV ? section('loving', 's-loving', `
    <h2 class="s-title t-display" data-fit tabindex="-1"><span class="feat__fit">${t(LV.title)}</span></h2>
    <ul class="s-mood">${LV.items.map((it, i) => `
      <li class="s-mood__card mood--${(i % 4) + 1}" style="--crop:${it.crop || '50% 50%'}">
        <figure class="s-mood__pic${it.picture ? '' : ' is-empty'}">
          ${it.picture
            ? img({ src: it.picture, alt: it.alt }, { loading: 'lazy' })
            : `<span class="s-mood__soon" aria-hidden="true">${t({ en: 'Picture coming soon', es: 'Foto próximamente' })}</span>`}
          ${it.picture ? `<figcaption class="s-mood__credit">${t({ en: 'Image', es: 'Imagen' })}: ${it.brand}</figcaption>` : ''}
        </figure>
        <h3 class="s-mood__brand t-display">${it.brand}</h3>
        <p class="s-mood__line">${t(it.line)}</p>
        ${it.href ? `<a class="s-mood__link" href="${it.href}" target="_blank" rel="noopener">${it.site} <span aria-hidden="true">↗</span>${newTab}</a>` : ''}
      </li>`).join('')}
    </ul>`) : '';

  // CITA (naranja): la frase de la carta y BOLD, BUT NEVER EMPTY. enorme
  const IN = P.interlude;
  const interlude = IN ? section('interlude', 's-band s-band--orange s-interlude', `
    <p class="t-kicker">${t(IN.kicker)}</p>
    <blockquote class="s-statement__quote">
      <p class="s-statement__lead t-serif">${t(IN.lead)}</p>
      <p class="s-interlude__big t-display" data-fit><span class="feat__fit">${t(IN.big)}</span></p>
    </blockquote>`) : '';

  // COLOFÓN: cómo se hizo la revista (título a la izquierda, la lista a la derecha)
  const CO = P.colophon;
  const colophon = CO ? section('colophon', 's-colophon', `
    <div class="s-colophon__head">
      <h2 class="s-colophon__title t-display" tabindex="-1">${t(CO.title)}</h2>
      <p class="s-colophon__subtitle t-serif">${t(CO.subtitle)}</p>
    </div>
    <dl class="s-colophon__list">${CO.rows.map(r => `
      <div class="s-colophon__row"><dt>${t(r.label)}</dt><dd>${t(r.text)}</dd></div>`).join('')}
    </dl>`) : '';

  // CONTACTO (negro): LET'S TALK enorme, el email, LinkedIn, los botones del CV y el logo blanco
  const CT = P.contact;
  const contact = CT ? section('contact', 's-band s-band--ink s-contact', `
    <h2 class="s-title t-display" data-fit tabindex="-1"><span class="feat__fit">${t(CT.title)}</span></h2>
    <div class="s-contact__body">
      <div>
        <a class="s-contact__email t-serif" href="mailto:${CT.email}">${CT.email}</a>
        <ul class="s-contact__links">${CT.links.map(l => `
          <li><a href="${l.href}" target="_blank" rel="noopener">${l.label} <span aria-hidden="true">↗</span>${newTab}</a></li>`).join('')}
        </ul>
      </div>
      <ul class="s-contact__cv">${CT.cv.map(c => `
        <li><a class="btn-cv" href="${c.href}" hreflang="${c.lang}" target="_blank" rel="noopener">${c.label}</a></li>`).join('')}
      </ul>
    </div>
    <img class="logo s-contact__logo" src="assets/logo/logo_by-nat_white.svg" alt="by nat">`) : '';

  main.innerHTML = [cover, statement, contents, letter, work,
    ...DATA.projects.map(project), next, loving, interlude, colophon, contact].join('');

  /* ---------- Al aparecer en pantalla ----------
     - Las secciones entran suaves (un poco de abajo arriba). Sin "reducir movimiento".
     - La barra de brand·it club se llena cuando la ves. */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(main.querySelectorAll('.s-wrap > *, .s-photo, .s-next'));
  if (!('IntersectionObserver' in window) || reduce) {
    main.classList.add('is-static');
    targets.forEach(el => el.classList.add('is-in'));
    return;
  }
  main.classList.add('has-reveal');
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    io.unobserve(en.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  targets.forEach(el => io.observe(el));
})();
