/* =========================================================
   CONTENT.JS · EL CONTENIDO de la web (textos, fotos, PDFs).

   Aquí NO hay diseño: solo lo que se dice y lo que se enseña.
   - js/render.js lo convierte en páginas de revista (el "libro").
   - Más adelante, una versión con scroll podrá leer este mismo
     archivo y mostrarlo de otra forma, sin reescribir nada.

   Cómo se escribe:
   - Textos en dos idiomas:  { en: '…', es: '…' }
   - Textos iguales en los dos idiomas: '…' (un solo texto)
   - Se puede usar <em>…</em> para la cursiva.
   - Textos aprobados: materials/project_texts.md (no cambiarlos sin aprobar).
   ========================================================= */

window.CONSIDER_THIS = {

  /* ---------- PROYECTOS (en el orden de la revista) ----------
     status: 'ready' = reportaje terminado · 'placeholder' = páginas de prueba
     Cada reportaje = 4 páginas:
       1 · apertura: titular, gancho, datos, entradilla y las primeras secciones
       2 · texto: el resto de secciones + foto ENTERA a sangre abajo
       3 y 4 · "spread": las páginas de fotos (cada una con su diseño: layout) */
  projects: [

    /* ======================= 01 · BERILLELA ======================= */
    {
      id: 'berillela',
      status: 'ready',
      number: '01',
      accent: 'turquoise',
      title: 'Berillela',
      hook: {
        en: 'Skincare that asks you to slow down.',
        es: 'Skincare que te pide bajar el ritmo.'
      },
      facts: {
        en: '2025 · Class project, team of 5 · Brand, campaign, packaging',
        es: '2025 · Proyecto de clase, equipo de 5 · Marca, campaña, packaging'
      },
      role: {
        en: 'My part: logo and brand colours',
        es: 'Mi parte: logo y colores de marca'
      },
      lead: {
        en: 'Berillela is a matcha skincare brand with one simple belief: looking after your skin is a way of looking after yourself. As a team, we built it from zero: the concept, the communication plan and a campaign that turns the daily rush into a reason to pause. On my side, I kept the team organised and shaped the target audience profile.',
        es: 'Berillela es una marca de cosmética con matcha que parte de una idea muy sencilla: cuidar tu piel también es cuidarte a ti. La creamos en equipo desde cero: el concepto, el plan de comunicación y una campaña que convierte las prisas de cada día en una excusa para parar. Por mi parte, me ocupé de organizar al grupo y del perfil del público objetivo.'
      },
      openerSections: 2,      // cuántas secciones van en la página de apertura
      sections: [
        {
          title: { en: 'The assignment', es: 'El reto' },
          text: {
            en: 'Second year at EIG / ESIC. Five of us, one business idea, and the job of taking it all the way to communication: market research, a brand and a full communication plan.',
            es: 'Segundo curso en EIG / ESIC. Cinco personas, una idea de negocio y un objetivo: llevarla hasta la comunicación, con investigación de mercado, marca y plan de comunicación completo.'
          }
        },
        {
          title: { en: 'The spark', es: 'La chispa' },
          text: {
            en: 'Skincare isn’t short on information. What it’s lost is meaning: too many launches, too many promises, too much noise. Matcha had the same problem, an ingredient everyone knows from photos and coffee shops. So instead of running from it, we gave it its meaning back: calm, ritual, balance. That’s how Berillela came about: a seven-product ritual, from cleanser to sunscreen, made to be felt as much as seen.',
            es: 'Al skincare no le falta información; lo que ha perdido es el sentido. Demasiados lanzamientos, demasiadas promesas, demasiado ruido. Con el matcha pasaba igual: todo el mundo lo conoce por las fotos y las cafeterías. En vez de huir de él, decidimos devolverle su significado: calma, ritual, equilibrio. De ahí salió Berillela, un ritual de siete productos, del limpiador al protector solar, pensado para sentirse tanto como para verse.'
          }
        },
        {
          title: { en: 'How we built it', es: 'Manos a la obra' },
          text: {
            en: 'First, we designed the research: a focus group and a survey to explore how people relate to skincare and matcha. Then the communication plan, built around one creative idea: “break” the noise. We designed the packaging and the campaign slides ourselves, with some help from AI tools, and the logo and brand colours were mine. The campaign tells its story in three words: <em>Obligación, Parar, Se integra</em>. Berillela doesn’t interrupt your day; it fits right into it.',
            es: 'Primero diseñamos la investigación: un focus group y una encuesta para entender cómo se relaciona la gente con el skincare y el matcha. Después llegó el plan de comunicación, con una idea creativa como eje: «romper» el ruido. El packaging y las diapositivas de la campaña los diseñamos nosotros, con ayuda de herramientas de IA, y el logo y los colores de la marca fueron cosa mía. La campaña se cuenta en tres palabras: <em>Obligación, Parar, Se integra</em>. Berillela no interrumpe tu día: encaja en él.'
          }
        },
        {
          title: { en: 'Where it landed', es: 'Cómo acabó' },
          text: {
            en: 'A full six-month launch plan, April to September, on a €35,000 budget, with more than half spent in the first two months. Instagram and TikTok content, small creators, and a skincare food truck touring Spain, “serving” wellbeing instead of food. Our teacher loved it, and honestly, that made all the work worth it.',
            es: 'Un plan de lanzamiento de seis meses, de abril a septiembre, con 35.000 € de presupuesto y más de la mitad concentrada en los dos primeros meses. Contenido en Instagram y TikTok, creadores pequeños y un food truck de skincare recorriendo España que «sirve» bienestar en vez de comida. A nuestro profesor le encantó, y con eso todo el esfuerzo valió la pena.'
          }
        }
      ],
      // Foto ENTERA a sangre al final de la página de texto
      photo: {
        src: 'assets/img/berillela/berillela_01_cover.jpg',
        alt: {
          en: 'The name Berillela pressed into green matcha cream, with the line Matcha 4 skin',
          es: 'El nombre Berillela grabado en crema de matcha verde, con la frase Matcha 4 skin'
        }
      },
      // Páginas de fotos del reportaje (Berillela: solo una)
      spread: [
        {
          layout: 'product',               // foto entera A SANGRE arriba; debajo: cita, y lista + documentos en 2 columnas
          image: {
            src: 'assets/img/berillela/berillela_05_packaging.jpg',
            alt: { en: 'Berillela packaging: refill pouch, jar and bottle in green glass and wood', es: 'Packaging de Berillela: bolsa de recarga, tarro y frasco de cristal verde y madera' }
          },
          list: {
            title: { en: 'The ritual · 7 products', es: 'El ritual · 7 productos' },
            text: {
              en: 'Cleanser · Toner with rose water · Matcha + vitamin C serum · Matcha + caffeine eye contour · Detox powder mask · Moisturiser with hyaluronic acid · Sunscreen with green tea',
              es: 'Limpiador facial · Tónico con agua de rosas · Sérum de matcha + vitamina C · Contorno de ojos con matcha y cafeína · Mascarilla detox en polvo · Crema hidratante con ácido hialurónico · Protector solar con té verde'
            }
          },
          quote: {
            en: '“The problem isn’t a lack of information. It’s a loss of meaning.”',
            es: '«El problema no es la falta de información. Es la pérdida de significado.»'
          },
          docs: {
            title: { en: 'Dig into the document', es: 'El documento completo' },
            items: [
              {
                href: 'assets/pdf/berillela/berillela-communication-plan.pdf',
                name: { en: 'Communication plan', es: 'Plan de comunicación' },
                meta: { en: 'PDF · in Spanish · 48 pp. · 0.7 MB', es: 'PDF · 48 págs. · 0,7 MB' }
              }
            ]
          }
        }
      ]
    },

    /* ======================= 02 · BOTÁNICA CURADA ======================= */
    {
      id: 'botanica-curada',
      status: 'ready',
      number: '02',
      accent: 'orange',
      title: 'Botánica Curada',
      hook: {
        en: 'Not sold for what it lacks. Sold for what it awakens.',
        es: 'No se vende por lo que le falta. Se vende por lo que despierta.'
      },
      facts: {
        en: '2026 · Class project for Cárnicas Zurita, team of 5 · Brand positioning, naming, packaging',
        es: '2026 · Proyecto de clase para Cárnicas Zurita, equipo de 5 · Posicionamiento de marca, naming, packaging'
      },
      role: {
        en: 'My part: look and feel, report design, organisation',
        es: 'Mi parte: estética, diseño del informe, organización'
      },
      lead: {
        en: 'Can a traditional cured-meat company go plant-based without losing who it is? That was the question, and Botánica Curada was our answer: gourmet cured botanicals made for sharing boards, a glass of wine and a tapa in Granada. It doesn’t pretend to be meat. It sells flavour and craft, and keeps “100% plant-based” small and quiet. I led the look and feel, threw ideas into the mix and kept the team on track.',
        es: '¿Puede una empresa cárnica de toda la vida entrar en lo vegetal sin dejar de ser ella misma? Esa era la pregunta, y Botánica Curada fue nuestra respuesta: curados botánicos gourmet, pensados para una tabla, una copa de vino y una tapa en Granada. No intenta parecer carne: vende sabor y oficio, y deja el «100% vegetal» en pequeño, sin hacer ruido. Yo llevé la parte estética, aporté ideas y mantuve al equipo organizado.'
      },
      openerSections: 2,
      flexSection: true,       // si en la apertura no cabe (pantallas bajitas), la 2.ª sección pasa a la página siguiente
      sections: [
        {
          title: { en: 'The case', es: 'El caso' },
          text: {
            en: 'MarkCom &amp; Trade Retail, second year at EIG / ESIC. Our team of five got a case study about a real company: Cárnicas Zurita, a cured-meat company from Granada, wanted to launch a new line into the plant-based market, worth €491M in Spain in 2024 (source: Good Food Institute). To be clear, it was a class exercise: Zurita never saw our work.',
            es: 'MarkCom &amp; Trade Retail, segundo curso en EIG / ESIC. A nuestro equipo de cinco le tocó un caso práctico sobre una empresa real: Cárnicas Zurita, una empresa cárnica de Granada, quería lanzar una línea nueva para entrar en el mercado plant based, que en España movió 491 millones de euros en 2024 (fuente: Good Food Institute). Eso sí, fue un ejercicio de clase: la empresa nunca vio nuestro trabajo.'
          }
        },
        {
          title: { en: 'The twist', es: 'El giro' },
          text: {
            en: 'Most plant-based products try hard to look like meat, and they’re sold on what they leave out. We flipped that: not a substitute, but something new. The name does the talking: <em>Botánica</em>, plants as richness, not a limit; <em>Curada</em>, the time that transforms. Three pieces for the aperitivo: walnuts and cranberries, a fresh take on fuet; mushrooms and truffle, the boldest of the three; and pine nuts with caramelised onion, a nod to Granada’s morcilla.',
            es: 'Casi todos los productos vegetales se esfuerzan por parecer carne y se venden por lo que no llevan. Nosotros le dimos la vuelta: no un sustituto, sino algo nuevo. El nombre lo cuenta todo: <em>Botánica</em>, lo vegetal como riqueza y no como límite; <em>Curada</em>, el tiempo que transforma. Tres piezas para el aperitivo: nueces y arándanos, un fuet reinventado; setas y trufa, la más rotunda; y piñones con cebolla caramelizada, un guiño a la morcilla de Granada.'
          }
        },
        {
          title: { en: 'Behind the box', es: 'Detrás de la caja' },
          text: {
            en: 'Before designing anything, we mapped out the market: the sector, the competition and who we wanted to reach. We chose flexitarians, curious people who choose when to eat meat. With that in mind we shaped the brand, the product and the packaging: a dark green box with a round window, so you see the piece before you buy it, and “100% plant-based” in small print. The packaging images were made with the help of AI tools, and the final report’s design was mine. Last came the sales plan, with two formats: <em>Al Corte</em>, a whole piece to cut at the table, and <em>Esencia</em>, ready sliced.',
            es: 'Antes de diseñar nada, analizamos el mercado: el sector, la competencia y a quién queríamos llegar. Elegimos a los flexitarianos, gente curiosa que decide cuándo come carne. Con eso claro, dimos forma a la marca, al producto y al packaging: una caja verde oscuro con una ventana redonda, para ver la pieza antes de comprarla, y el «100% vegetal» en letra pequeña. Las imágenes del packaging las hicimos con ayuda de herramientas de IA, y del diseño del informe final me encargué yo. Por último, el plan de venta, en dos formatos: <em>Al Corte</em>, una pieza entera para cortar en la mesa, y <em>Esencia</em>, ya loncheado.'
          }
        },
        {
          title: { en: 'Where it’s headed', es: 'Hacia dónde va' },
          text: {
            en: 'The rollout comes in three steps: Granada first, in hand-picked bars, restaurants and gourmet shops; then El Corte Inglés, in the gourmet section next to the ibéricos, not the vegan aisle; and finally Europe. The goal was never to be everywhere, just at the right table. Our teachers called it one of the best projects they’d seen in years, and that’s stayed with us.',
            es: 'El lanzamiento va en tres pasos: primero Granada, en bares, restaurantes y tiendas gourmet escogidos; después El Corte Inglés, en la zona gourmet junto a los ibéricos, no en el pasillo vegano; y por último, Europa. La idea nunca fue estar en todas partes, sino en la mesa adecuada. Nuestros profesores nos dijeron que era uno de los mejores proyectos que habían visto en años, y eso no se nos olvida.'
          }
        }
      ],
      // Debajo del artículo, en la página de texto: la gama
      textExtras: {
        list: {
          title: { en: 'The range · 3 pieces, 2 formats', es: 'La gama · 3 piezas, 2 formatos' },
          text: {
            en: 'Walnuts &amp; cranberries · Mushrooms &amp; truffle · Pine nuts &amp; caramelised onion. <em class="ritual__formats">Al Corte</em>, a whole piece to cut; <em class="ritual__formats">Esencia</em>, ready sliced.',
            es: 'Nueces y arándanos · Setas y trufa · Piñones y cebolla caramelizada. <em class="ritual__formats">Al Corte</em>, pieza entera para cortar; <em class="ritual__formats">Esencia</em>, ya loncheado.'
          }
        }
      },
      photo: {
        src: 'assets/img/botanica-curada/botanica_00_packaging-crop.jpg',
        alt: {
          en: 'Botánica Curada packaging: two dark green boxes with a round window, “Setas y trufa” and “100% vegetal” (images made with AI tools)',
          es: 'Packaging de Botánica Curada: dos cajas verde oscuro con una ventana redonda, «Setas y trufa» y «100% vegetal» (imágenes hechas con herramientas de IA)'
        }
      },
      textSpread: true,                  // en pantallas grandes el hueco libre se reparte
      spread: []                         // Botánica Curada: solo apertura + texto (2 páginas)
    },

    /* ======================= 03–06 · PENDIENTES (páginas de prueba) ======================= */
    /* ======================= 03 · MADRES SIN LÍMITES ======================= */
    {
      id: 'madres-sin-limites',
      status: 'ready',
      number: '03',
      accent: 'pink',
      title: 'Madres Sin Límites',
      // Foto ENTERA a sangre ARRIBA de la página de apertura
      openerPhotoPlace: 'middle',       // orden de la apertura: título → foto → texto
      openerPhoto: {
        src: 'assets/img/madres-sin-limites/madres_03_on-stage.jpg',
        alt: {
          en: 'On stage at EIG / ESIC: two mothers talking with our team',
          es: 'En el escenario de EIG / ESIC: dos madres hablando con nuestro equipo'
        }
      },
      // VÍDEO: cuando tengas el enlace de YouTube, pégalo aquí entre las comillas, por ejemplo:
      // video: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
      // (mientras esté vacío, la página enseña "Video coming soon")
      video: '',
      hook: { en: 'Beyond the limits.', es: 'Más allá de los límites.' },
      facts: {
        en: '2026 · Volunteering, team of 6 · Social action, event, video',
        es: '2026 · Voluntariado, equipo de 6 · Acción social, evento, vídeo'
      },
      role: {
        en: 'My part: filming, video editing, music, organisation',
        es: 'Mi parte: grabación, edición del vídeo, música, organización'
      },
      lead: {
        en: 'Madres Sin Límites is an association for mothers raising children with disabilities: women who often care full time while their own needs go unnoticed. Our team organised “Más allá de los límites”, a talk where the mothers told their stories in their own words, to break that quiet isolation and bring their reality closer to everyone else. Behind the camera: me, filming and editing the video of the day.',
        es: 'Madres Sin Límites es una asociación de madres que crían a hijos e hijas con discapacidad: mujeres que muchas veces cuidan a tiempo completo mientras sus propias necesidades pasan desapercibidas. En equipo organizamos «Más allá de los límites», una charla en la que ellas mismas contaron su historia, para romper esa soledad silenciosa y acercar su realidad a los demás. Detrás de la cámara estaba yo: grabé y monté el vídeo del día.'
      },
      openerSections: 1,                // con la foto arriba, en la apertura solo cabe "The brief"
      sections: [
        {
          title: { en: 'Why this cause', es: 'Por qué esta causa' },
          text: {
            en: 'The Teamworking Social course, second year at EIG / ESIC, gave our team of six a real challenge: design a social action and actually carry it out. It took a lot of back-and-forth, but one teammate’s idea won us over: focusing on mothers of children with disabilities, through Madres Sin Límites.',
            es: 'En segundo de EIG / ESIC, la asignatura Teamworking Social nos puso un reto de verdad a los seis: diseñar una acción social y llevarla a cabo. Hubo mucho debate, pero la idea de una compañera nos convenció a todos: centrarnos en las madres de hijos e hijas con discapacidad, de la mano de Madres Sin Límites.'
          }
        },
        {
          title: { en: 'Handing over the mic', es: 'El micrófono, para ellas' },
          text: {
            en: 'Founded in Granada in 2021, Madres Sin Límites supports mothers who care for children with disabilities. People tend to look at the child and forget the mother, who often puts her own life on hold. We wanted to shift the spotlight and hand them the mic. “Más allá de los límites” became a filmed conversation, like a short documentary, shaped around six questions, from “How did it all start?” to “What would you say to your past self?”.',
            es: 'Madres Sin Límites nació en Granada en 2021 para acompañar a las madres que cuidan de hijos e hijas con discapacidad. La mirada suele ir al hijo, y la madre, que muchas veces aparca su propia vida, se queda fuera del foco. Quisimos cambiar eso y pasarles el micrófono. «Más allá de los límites» fue una conversación grabada, como un pequeño documental, en torno a seis preguntas: de «¿Cómo empezó todo?» a «¿Qué le dirías a tu yo del pasado?».'
          }
        },
        {
          title: { en: 'On the day', es: 'El día' },
          text: {
            en: 'Questions ready, we welcomed eight mothers to EIG / ESIC with a small breakfast to break the ice, then recorded the whole conversation. I helped organise the day, filmed it, picked the music and cut it all into a 16-minute video.',
            es: 'Con las preguntas listas, recibimos a ocho madres en EIG / ESIC con un pequeño desayuno para romper el hielo y grabamos la conversación entera. Yo ayudé a organizar la jornada, la grabé, elegí la música y lo monté todo en un vídeo de 16 minutos.'
          }
        },
        {
          title: { en: 'What stayed with us', es: 'Lo que nos llevamos' },
          text: {
            en: 'A video of the mothers’ stories, told with no filter. What struck us most was their strength, and how easily society forgets the women who care around the clock.',
            es: 'Un vídeo con sus historias, contadas sin filtros. Lo que más nos sorprendió fue su fortaleza, y lo fácil que es para la sociedad olvidarse de las mujeres que cuidan las 24 horas del día.'
          }
        }
      ],
      // Debajo del artículo, en la página de texto: la línea del vídeo
      textExtras: {
        // El vídeo, como una línea de texto. Funciona con el enlace de "video:" (arriba).
        // Mientras "video" esté vacío, se lee "Video coming soon".
        video: {
          label: { en: 'Watch the video', es: 'Ver el vídeo' },
          soon: { en: 'Video coming soon', es: 'Vídeo próximamente' },
          meta: '16 min'
        }
      },
      photo: {
        src: 'assets/img/madres-sin-limites/madres_01_cover_group.jpg',
        alt: {
          en: 'The mothers of Madres Sin Límites laughing and posing on a staircase',
          es: 'Las madres de Madres Sin Límites riendo y posando en una escalera'
        }
      },
      textSpread: true,                  // en pantallas grandes el hueco libre se reparte
      spread: []                         // Madres Sin Límites: solo apertura + texto (2 páginas)
    },

    /* ======================= 04 · LATE BATCH ======================= */
    {
      id: 'late-batch',
      status: 'ready',
      number: '04',
      accent: 'turquoise',
      title: 'Late Batch',
      // Apertura: toda la página en el marrón oscuro de Late Batch, con su logo como título (sin foto arriba)
      pageBg: '#3b2a22',                // "dark coffee" del sistema de diseño de Late Batch
      titleLogo: {
        src: 'assets/img/late-batch/latebatch_logo_cream.svg',   // logo oficial, tal cual (versión crema)
        alt: 'Late Batch Bakery'
      },
      hook: { en: 'Late bake, never late.', es: 'Late bake, never late.' },
      facts: {
        en: '2026 · Class project, solo · Brand + website (HTML, CSS, JS)',
        es: '2026 · Proyecto de clase, individual · Marca + web (HTML, CSS, JS)'
      },
      role: {
        en: 'My part: everything: brand, planning, design and build',
        es: 'Mi parte: todo: marca, planificación, diseño y desarrollo'
      },
      lead: {
        en: 'A made-up bakery, a real online shop. I took my own Late Batch brand and turned it into a website that actually works: browse, add to your bag, check out. Planned with Claude, built with Claude Code, live on GitHub Pages.',
        es: 'Una panadería inventada, una tienda online de verdad. Cogí mi propia marca Late Batch y la convertí en una web que funciona: mirar, añadir a la cesta y pagar. Planificada con Claude, construida con Claude Code y publicada en GitHub Pages.'
      },
      onePage: true,                    // Late Batch: UNA sola página (todo el texto + los enlaces, sin fotos)
      openerSections: 4,
      sections: [
        {
          title: { en: 'The task', es: 'La tarea' },
          text: {
            en: 'Third year at EIG / ESIC, Digital Marketing Strategies: build a real website, publish it, and explain how it works behind the scenes: domain, hosting and security certificate.',
            es: 'Tercer curso en EIG / ESIC, Digital Marketing Strategies: crear una web real, publicarla y explicar cómo funciona por dentro: dominio, alojamiento y certificado de seguridad.'
          }
        },
        {
          title: { en: 'The bakery', es: 'La panadería' },
          text: {
            en: 'Bread, cookies and croissants “from the last oven of the day”. The brand was already mine: the logo, the colours and the paper bags every product comes in, one colour per category. The product photos were made with AI tools.',
            es: 'Pan, galletas y cruasanes «del último horno del día». La marca ya era mía: el logo, los colores y las bolsas de papel de cada producto, con un color por categoría. Las fotos de producto se hicieron con herramientas de IA.'
          }
        },
        {
          title: { en: 'Plan first, code later', es: 'Primero el plan' },
          text: {
            en: 'No code until every decision was made. With Claude, I wrote a spec covering the pages, products, prices and SEO. Then I built it with Claude Code in VS Code, in plain HTML, CSS and JavaScript: home, about us, shop, nine product pages, bag, checkout, order confirmation and a 404. Payments are simulated, so nobody gets charged.',
            es: 'Nada de código hasta tener todas las decisiones tomadas. Con Claude escribí una especificación con las páginas, los productos, los precios y el SEO. Después la construí con Claude Code en VS Code, con HTML, CSS y JavaScript sin frameworks: inicio, quiénes somos, tienda, nueve páginas de producto, cesta, pago, confirmación del pedido y una 404. Los pagos son simulados, así que nadie paga de verdad.'
          }
        },
        {
          title: { en: 'Out in the wild', es: 'Ya está online' },
          text: {
            en: 'Live on GitHub Pages, free and secure with HTTPS, and it works on phone, tablet and desktop. It took one afternoon, about three hours. Biggest lesson? Plan first, and check which account you’re logged in to before your first commit.',
            es: 'Publicada en GitHub Pages, gratis y segura con HTTPS, y lista para el móvil, la tablet y el ordenador. Me llevó una tarde, unas tres horas. ¿La gran lección? Planificar primero, y mirar con qué cuenta has iniciado sesión antes del primer commit.'
          }
        }
      ],
      // Debajo del artículo: los enlaces (web, código, ficha de entrega)
      textExtras: {
        docs: {
          title: { en: 'See it live', es: 'Échale un vistazo' },
          items: [
            {
              href: 'https://nataliamartinm.github.io/Late_Batch/',
              name: { en: 'Visit the website', es: 'Visita la web' },
              meta: { en: 'Live · GitHub Pages', es: 'Online · GitHub Pages' }
            },
            {
              href: 'https://github.com/nataliamartinm/Late_Batch',
              name: { en: 'See the code on GitHub', es: 'Mira el código en GitHub' },
              meta: { en: 'GitHub · the code', es: 'GitHub · el código' }
            },
            {
              href: 'assets/pdf/late-batch/late-batch-delivery-sheet.pdf',
              name: { en: 'The delivery sheet', es: 'La ficha de entrega' },
              meta: { en: 'PDF · 2 pp. · 1.0 MB', es: 'PDF · 2 págs. · 1,0 MB' }
            }
          ]
        }
      },
      // Fotos de producto (recortadas, sin fondo) REPARTIDAS por la página de texto: dos arriba,
      // dos entre el artículo y los enlaces. Los enlaces "See it live" van abajo del todo.
      spread: []                         // Late Batch: 1 página
    },

    /* ======================= 05 · PHYDELTA (persona real, marca personal) ======================= */
    {
      id: 'phydelta',
      status: 'ready',
      number: '05',
      accent: 'orange',
      title: 'Phydelta',
      // Logo de Phydelta como título (versión apilada, color tinta, tal cual); sin foto arriba
      titleLogo: {
        src: 'assets/img/phydelta/phydelta_logo_stacked-ink.svg',
        alt: 'Phydelta: Jose Luis Martín, Phydelta Limited',
        big: true                        // logo grande, a todo el ancho de la página
      },
      hook: { en: 'A starting point, and constant progress.', es: 'Un punto de partida y un avance constante.' },
      facts: {
        en: '2026 · Real person, personal brand · Brand book',
        es: '2026 · Persona real, marca personal · Brand book'
      },
      role: {
        en: 'My part: everything: brand book, logo files, applications and CV',
        es: 'Mi parte: todo: brand book, archivos del logo, aplicaciones y CV'
      },
      lead: {
        en: 'Phydelta is the personal brand of a freelance senior software engineer based in Ireland. Its symbol pairs phi (φ), the starting point, with delta (Δ), the increment: progress that’s measured and never stops. I made the whole bilingual brand book, from the symbol concept, colour system and typography to applications like his CV, GitHub profile and LinkedIn banner.',
        es: 'Phydelta es la marca personal de un ingeniero de software senior freelance afincado en Irlanda. Su símbolo junta phi (φ), el punto de partida, con delta (Δ), el incremento: un avance medido que no se detiene. Hice el brand book bilingüe de principio a fin: el concepto del símbolo, el sistema de color, la tipografía y aplicaciones como su CV, su perfil de GitHub y su banner de LinkedIn.'
      },
      openerSections: 0,                // apertura: logo grande + entradilla; las 4 secciones en la página 2
      sections: [
        {
          title: { en: 'Who it’s for', es: 'Para quién' },
          text: {
            en: 'Jose Luis Martín is a freelance senior software engineer and solution architect. He’s been building enterprise software since 2000, across Spain, Luxembourg and Ireland, and has run Phydelta Ltd in Dublin since 2017. He came with a logo, colours and fonts he already liked. What he needed was a brand book to keep them consistent everywhere, in English and Spanish, and ready for recruiters and new clients.',
            es: 'Jose Luis Martín es ingeniero de software senior y arquitecto de soluciones freelance. Lleva desde el año 2000 creando software empresarial entre España, Luxemburgo e Irlanda, y desde 2017 dirige Phydelta Ltd en Dublín. Llegó con un logo, unos colores y unas fuentes que ya le gustaban. Lo que le faltaba era un brand book para usarlos igual en todas partes, en inglés y en español, y listo para reclutadores y nuevos clientes.'
          }
        },
        {
          title: { en: 'The direction', es: 'La dirección' },
          text: {
            en: 'Rule number one: keep everything he liked, and make it work. The brand book is “a working reference, not a museum piece”. Its creative direction, Technical Signal, reads like an engineer’s spec sheet with a human signature: a strict grid, condensed headlines, one hand-drawn mark and a single red signal.',
            es: 'Regla número uno: conservar todo lo que le gustaba y hacer que funcionara. El brand book es «una referencia de trabajo, no una pieza de museo». Su dirección creativa, Technical Signal, se lee como la ficha técnica de un ingeniero con firma humana: retícula estricta, titulares condensados, un único trazo a mano y una sola señal roja.'
          }
        },
        {
          title: { en: 'Under the hood', es: 'Por dentro' },
          text: {
            en: 'It started with words: his brand story, mission, vision and values, drawn from the facts in his CV and approved by him. Next came the logo, rebuilt as clean vector files in every colour, then the colour system in light and night mode, and the typography. Last, the applications: a branded CV, a GitHub profile, a LinkedIn banner, an avatar and an email signature. I built the brand book and the applications with Claude Code, and his CV took three rounds to put his hands-on work with AI agents up front.',
            es: 'Todo empezó por las palabras: su historia de marca, misión, visión y valores, sacados de los datos de su CV y aprobados por él. Después, el logo, rehecho en archivos vectoriales limpios en todos los colores; el sistema de color, en modo claro y nocturno, y la tipografía. Y por último, las aplicaciones: un CV con su marca, un perfil de GitHub, un banner de LinkedIn, un avatar y una firma de email. El brand book y las aplicaciones los construí con Claude Code, y su CV pasó por tres versiones hasta dejar su trabajo práctico con agentes de IA en primer plano.'
          }
        },
        {
          title: { en: 'Already in use', es: 'Ya en uso' },
          text: {
            en: '35 pages, two languages, approved by him, plus every file he needs to actually use it: logos, colours, templates and a web handoff for his future website. And he does: LinkedIn, GitHub, his CV, his emails. It’s everywhere already.',
            es: '35 páginas, dos idiomas, su visto bueno y todos los archivos que necesita para usarlo: logos, colores, plantillas y una guía para su futura web. Y lo usa: LinkedIn, GitHub, su CV, sus emails. Ya está en todas partes.'
          }
        }
      ],
      // Debajo del artículo: los dos brand books en PDF (Jose Luis ha dado permiso para publicarlos)
      textExtras: {
        docs: {
          title: { en: 'Flip through the brand book', es: 'Hojea el brand book' },
          items: [
            {
              href: 'assets/pdf/phydelta/phydelta-brand-book-en.pdf',
              name: { en: 'Brand book · English', es: 'Brand book · inglés' },
              meta: { en: 'PDF · 35 pp. · 3.0 MB', es: 'PDF · 35 págs. · 3,0 MB' }
            },
            {
              href: 'assets/pdf/phydelta/phydelta-brand-book-es.pdf',
              name: { en: 'Brand book · Spanish', es: 'Brand book · español' },
              meta: { en: 'PDF · 35 pp. · 3.0 MB', es: 'PDF · 35 págs. · 3,0 MB' }
            }
          ]
        }
      },
      // Abajo, a sangre: el banner de LinkedIn (largo y estrecho, deja sitio al texto)
      photo: {
        src: 'assets/img/phydelta/phydelta_07_linkedin-banner.jpg',
        alt: {
          en: 'Phydelta LinkedIn banner: “Dependable software. Ahead of the curve.” next to the φΔ symbol, on blue-grey',
          es: 'Banner de LinkedIn de Phydelta: «Dependable software. Ahead of the curve.» junto al símbolo φΔ, sobre gris azulado'
        }
      },
      textSpread: true,                  // en pantallas grandes el hueco libre se reparte (el artículo baja un poco)
      spread: []                         // Phydelta: 2 páginas (apertura + texto)
    },
    /* ======================= 06 · INÉS MACÍAS (persona real, marca personal) ======================= */
    {
      id: 'ines-macias',
      status: 'ready',
      number: '06',
      accent: 'pink',
      title: 'Inés Macías',
      // Fotos: de momento ninguna (Natalia dará otras mejores)
      hook: { en: 'A brand built in layers.', es: 'Una marca construida por capas.' },
      facts: {
        en: '2026 · Real person, personal brand · Brand book',
        es: '2026 · Persona real, marca personal · Brand book'
      },
      role: {
        en: 'My part: everything: identity, logo system, brand book and applications',
        es: 'Mi parte: todo: identidad, sistema de logo, brand book y aplicaciones'
      },
      lead: {
        en: 'Inés is a geologist and GIS specialist based in Dublin, and her identity grows out of something she reads every day: strata, the layers of rock under our feet. I created her bilingual brand book, from the creative direction, logo system, colours and typography to her business card, Instagram and letterhead.',
        es: 'Inés es geóloga y especialista en SIG, vive en Dublín, y su identidad nace de algo que lee a diario: los estratos, las capas de roca que tenemos bajo los pies. Le hice su brand book bilingüe, desde la dirección creativa, el sistema de logo, los colores y la tipografía hasta su tarjeta de visita, su Instagram y su papelería.'
      },
      openerSections: 1,                // apertura: bloque verde con el título + entradilla + The brief
                                        // página de texto: idea + process + result + cita + el brand book
      bigQuote: true,                   // la cita, grande
      textQuote: {
        en: 'A geologist reads the Earth in layers; a GIS specialist builds maps in layers.',
        es: 'Una geóloga lee la Tierra en capas; una especialista SIG construye mapas en capas.'
      },
      // El título INÉS MACÍAS en blanco dentro de un bloque verde liquen (su color de marca), a sangre arriba
      titleBlock: '#83907a',
      sections: [
        {
          title: { en: 'Groundwork', es: 'Los cimientos' },
          text: {
            en: 'More than 20 years in geology and GIS, from exploration work for Repsol in Spain, Algeria and Tunisia to national-scale GIS projects in Dublin. Inés had already picked four colours and three fonts, but there was no logo and no identity yet. She needed one built from scratch, in English and Spanish, for employers, recruiters and freelance clients, and the deadline was tight.',
            es: 'Más de 20 años entre la geología y los SIG: de la geología de exploración para Repsol en España, Argelia y Túnez a proyectos SIG de escala nacional en Dublín. Inés ya había elegido cuatro colores y tres fuentes, pero aún no tenía logo ni identidad. Necesitaba crearla desde cero, en inglés y en español, para empresas, reclutadores y clientes freelance, y con el plazo justo.'
          }
        },
        {
          title: { en: 'The layers', es: 'Las capas' },
          text: {
            en: 'Her two jobs share one way of seeing: in layers. So the identity borrows from both. Quiet stone and lichen tones stack up like strata, and hairline contour lines work as topography and as data at the same time. Calm and editorial, with one handwritten word to warm it up.',
            es: 'Sus dos oficios comparten una forma de mirar: por capas. Así que la identidad bebe de los dos. Tonos piedra y liquen que se apilan como estratos, y curvas de nivel finísimas que funcionan a la vez como topografía y como datos. Serena y editorial, con una palabra manuscrita que le da calidez.'
          }
        },
        {
          title: { en: 'Layer by layer', es: 'Capa a capa' },
          text: {
            en: 'First, the colours: I named her four after the landscape (limestone, sandstone, lichen and basalt) and tested every combination for contrast. Then the logo system: her name in Alata, signed with a handwritten “Geologist” in Birthstone, in four versions, all the way down to a monogram for avatars. From her CV I wrote her story, mission, values and bio, then designed the applications: business card, letterhead and CV, email signature, LinkedIn, Instagram and a website home page. The brand book itself I built with Claude Code.',
            es: 'Primero, los colores: bauticé los cuatro con nombres del paisaje (caliza, arenisca, liquen y basalto) y comprobé el contraste de cada combinación. Luego, el sistema de logo: su nombre en Alata, firmado con un «Geologist» manuscrito en Birthstone, en cuatro versiones, hasta llegar a un monograma para avatares. Con su CV delante escribí su historia, misión, valores y biografía, y después diseñé las aplicaciones: tarjeta de visita, papel de carta y CV, firma de email, LinkedIn, Instagram y la página de inicio de una web. El brand book lo construí con Claude Code.'
          }
        },
        {
          title: { en: 'On solid ground', es: 'En terreno firme' },
          text: {
            en: '37 pages in two languages, delivered on time and approved by Inés. With it: every logo in SVG, PNG and PDF, the colour codes for her future website, contour patterns and ten line icons. She loved it, and she’s about to start using it.',
            es: '37 páginas en dos idiomas, entregadas a tiempo y aprobadas por Inés. Y con ellas, todos los logos en SVG, PNG y PDF, los códigos de color para su futura web, patrones de curvas de nivel y diez iconos de línea. Le encantó, y está a punto de estrenar su nueva marca.'
          }
        }
      ],
      // Debajo del artículo: el brand book en PDF (Inés ha dado permiso para publicarlo tal cual)
      textExtras: {
        docs: {
          title: { en: 'Read the brand book', es: 'Lee el brand book' },
          items: [
            {
              href: 'assets/pdf/ines-macias/ines-macias-brand-book.pdf',
              name: { en: 'Brand book · English + Spanish', es: 'Brand book · inglés + español' },
              meta: { en: 'PDF · 37 pp. · 2.2 MB', es: 'PDF · 37 págs. · 2,2 MB' }
            }
          ]
        }
      },
      spread: []                         // Inés Macías: 2 páginas (apertura + texto)
    }
  ],

  /* ---------- PÁGINAS FIJAS (textos aprobados 2026-11-30) ---------- */
  pages: {

    // PORTADA (pág. 1): la foto de Natalia. Cuando la tengas, guárdala en assets/img/ y pon aquí su nombre,
    // por ejemplo photo: 'assets/img/natalia-cover.jpg'. Vacía = la portada solo con tipografía.
    cover: {
      photo: '',
      alt: 'Natalia Martín Macías'
    },
    // PÁGINA-FRASE (pág. 2, rosa): la frase de la carta + el perfil (en el libro y en la vista scroll)
    welcome: {
      lead: { en: 'So flip through, take your time, and', es: 'Así que pasa las páginas, sin prisa, y' },
      big: { en: 'consider<br>this.', es: 'considera<br>esto.' },     // <br> = salto de línea
      name: 'Natalia Martín Macías',
      profile: {
        en: 'Bilingual creative who builds brands from idea to launch',
        es: 'Creativa bilingüe: llevo marcas de la idea al lanzamiento'
      }
    },
    // Carta de la editora (pág. 4): fondo turquesa, firmada con el logo
    letter: {
      kicker: "Editor’s letter",
      greeting: { en: 'Hey you,', es: '¡Hola!' },
      paragraphs: [
        {
          en: 'Welcome to my magazine. I’m Natalia, a marketing student at EIG / ESIC. Eight years in Ireland means I think, write and create in two languages.',
          es: 'Te doy la bienvenida a mi revista. Soy Natalia, estudiante de marketing en EIG / ESIC. Después de ocho años en Irlanda, pienso, escribo y creo en dos idiomas.'
        },
        {
          en: 'These pages hold my favourite thing to do: taking an idea and turning it into something you can see, touch and remember. Brands, campaigns, a website built from scratch. Some made with a team, some on my own, every one of them on purpose.',
          es: 'Aquí está lo que más me gusta hacer: coger una idea y convertirla en algo que se pueda ver, tocar y recordar. Marcas, campañas, una web hecha desde cero. Unos proyectos en equipo, otros por mi cuenta, y ninguno por casualidad.'
        },
        {
          en: 'I like things that look good and work even better. Bold, but never empty.',
          es: 'Me gustan las cosas que entran por los ojos y funcionan aún mejor. Atrevidas, pero nunca vacías.'
        },
        {
          en: 'So flip through, take your time, and consider this.',
          es: 'Así que pasa las páginas, sin prisa, y considera esto.'
        }
      ],
      // FOTO (opcional, para más adelante): ruta de la foto, p. ej. 'assets/img/natalia.jpg'
      photo: null
    },

    // Introducción a los proyectos (pág. 5)
    work: {
      title: 'The work',
      text: {
        en: 'Four of the six projects in this issue started at EIG / ESIC, most of them as team work. The other two, Phydelta and Inés Macías, are for two real people I made personal brand books for, on my own. And there’s more on the way: this magazine is only getting started.',
        es: 'Cuatro de los seis proyectos de este número nacieron en EIG / ESIC, casi todos en equipo. Los otros dos, Phydelta e Inés Macías, son brand books de marca personal que hice por mi cuenta para dos personas reales. Y vienen más: esta revista no ha hecho más que empezar.'
      }
    },

    // Cita a página completa antes de "What I'm loving" (de la carta)
    interlude: {
      kicker: { en: 'From the editor’s letter', es: 'De la carta de la editora' },
      // Página-frase de revista: la primera parte en Playfair cursiva grande,
      // la segunda ENORME en Anton rosa (a todo el ancho; <br> = salto de línea)
      lead: {
        en: 'I like things that look good and work even better.',
        es: 'Me gustan las cosas que entran por los ojos y funcionan aún mejor.'
      },
      big: {
        en: 'Bold, but<br><span class="statement__block">never empty.</span>',
        es: 'Atrevidas,<br><span class="statement__block">pero nunca vacías.</span>'
      }
    },

    // PRÓXIMO PROYECTO (pág. 18): página "coming soon" de brand·it club, después de Inés
    // Logo e ilustración de Nati: tal cual (02_Brand.it_club/brand_book/_build/img)
    next: {
      id: 'brand-it-club',
      number: '07',
      kicker: 'Next issue',                          // etiqueta de revista: en inglés en los dos idiomas
      name: 'brand·it club',
      tagline: 'brands, explained. judged.',         // su eslogan: en inglés en los dos idiomas
      tocHook: { en: 'Coming soon', es: 'Muy pronto' },
      facts: {
        en: '2026 · Personal project · Instagram + TikTok',
        es: '2026 · Proyecto personal · Instagram + TikTok'
      },
      text: {
        en: 'My next project: a faceless video account about marketing news and fun facts, for Instagram and TikTok. The host is Nati, a 2D character with an AI voice, made for a Gen Z audience. Stay tuned.',
        es: 'Mi próximo proyecto: una cuenta de vídeos sin cara sobre noticias de marketing y curiosidades, para Instagram y TikTok. La presentadora es Nati, un personaje 2D con voz de IA, pensado para la Gen Z. Muy pronto.'
      },
      handle: '@brand.it_club',
      // ENLACES: cuando las cuentas estén abiertas, pon aquí la dirección (y el @ se convierte en enlaces)
      links: [
        { label: 'Instagram', href: '' },            // p. ej. 'https://www.instagram.com/brand.it_club'
        { label: 'TikTok', href: '' }                // p. ej. 'https://www.tiktok.com/@brand.it_club'
      ],
      loading: 72,                                   // hasta dónde se llena la barra (%)
      loadingLabel: { en: 'Loading', es: 'Cargando' },
      logo: {
        src: 'assets/img/brand-it-club/brandit_logo_circle.png',
        alt: { en: 'brand·it club logo: Nati’s face, curly pigtails and a side-eye pout, on a baby-blue circle', es: 'Logo de brand·it club: la cara de Nati, con coletas rizadas y mirada de reojo, sobre un círculo azul bebé' }
      },
      character: {
        src: 'assets/img/brand-it-club/brandit_nati.png',
        alt: { en: 'Nati, the 2D host of brand·it club, holding a pink instant camera', es: 'Nati, la presentadora 2D de brand·it club, con una cámara instantánea rosa' }
      }
    },
    // WHAT I'M LOVING (pág. 19): moodboard de marcas que me gustan (2×2).
    // PARA AÑADIR O CAMBIAR UNA MARCA: un bloque { … } de "items".
    //   picture: la foto, en assets/img/loving/ (vacía '' = hueco provisional)
    //   crop:    qué parte de la foto se ve (todas se recortan a la misma proporción): horizontal vertical
    //   alt:     qué se ve en la foto (para lectores de pantalla) · line: el texto
    //   href + site: el enlace y cómo se ve escrito. Vacíos '' = no sale ningún enlace
    // El crédito "Image: marca" sale solo. El color de la cinta y el giro van rotando solos.
    loving: {
      title: { en: 'What I’m loving', es: 'Lo que me encanta' },
      // titleSplit: [{ en: 'What I’m', es: 'Lo que' }, { en: 'loving', es: 'me encanta' }],   // (para una doble página)
      items: [
        {
          brand: 'Nude Project',
          picture: 'assets/img/loving/loving_nudeproject.jpg',
          crop: '0% 10%',
          alt: {
            en: 'Frame from Nude Project’s New York video: a man in a cap and a grey knit jumper in a room with a framed Vogue cover',
            es: 'Fotograma del vídeo de Nueva York de Nude Project: un hombre con gorra y jersey de punto gris en una habitación con una portada de Vogue enmarcada'
          },
          line: {
            en: 'To announce its New York store, Nude Project made a satirical video that plays with the fashion-film world, with a clear wink at Miranda Priestly. A streetwear brand laughing at fashion as it lands in SoHo.',
            es: 'Para anunciar su tienda de Nueva York, Nude Project hizo un vídeo satírico que juega con el cine de moda, con un guiño claro a Miranda Priestly. Una marca de streetwear riéndose de la moda justo al aterrizar en SoHo.'
          },
          href: '', site: ''
        },
        {
          brand: 'Vicio',
          picture: 'assets/img/loving/loving_vicio.jpg',
          crop: '50% 0%',
          alt: {
            en: 'Handwritten note in Spanish stuck on a lift door under the Vicio logo, about a new restaurant at Bravo Murillo 108',
            es: 'Nota escrita a mano pegada en la puerta de un ascensor, bajo el logo de Vicio, sobre un nuevo restaurante en Bravo Murillo 108'
          },
          line: {
            en: 'To open its second Madrid restaurant, Vicio slipped its own notes in among the ones neighbours leave in lifts. It looks like a neighbour’s message, not an ad, and that’s why it works.',
            es: 'Para abrir su segundo local en Madrid, Vicio coló sus propios mensajes entre las notas que los vecinos dejan en los ascensores. Parece un aviso de un vecino, no un anuncio, y por eso funciona.'
          },
          href: '', site: ''
        },
        {
          brand: 'Oatly',
          picture: 'assets/img/loving/loving_oatly.jpg',
          crop: '0% 62%',
          alt: {
            en: 'Oatly website hero, “The Future of Taste Report”, with a matcha drink and polaroids',
            es: 'Portada de la web de Oatly, «The Future of Taste Report», con una bebida de matcha y polaroids'
          },
          line: {
            en: 'Oatly’s cartons became one of its main ad spaces, and they talk to you like a person. I love its website too: huge bold type, film-style photos and a loud grid that feels like a zine, not a corporate site.',
            es: 'Los cartones de Oatly se convirtieron en uno de sus principales espacios publicitarios y te hablan como una persona. Me flipa también su web: tipografía enorme, fotos con aire de carrete y una cuadrícula potente que parece un fanzine, no una web corporativa.'
          },
          href: '', site: ''
        },
        {
          brand: 'Levi’s',
          picture: 'assets/img/loving/loving_levis.jpg',
          crop: '50% 45%',
          alt: {
            en: 'Stadium sign covered in fabric, with the Levi’s batwing shape still visible underneath',
            es: 'Cartel del estadio tapado con tela, con la forma del batwing de Levi’s todavía visible debajo'
          },
          line: {
            en: 'FIFA made non-sponsors cover their logos, so the stadium Levi’s holds the naming rights to had to hide its name. Everyone still recognised the batwing shape, and Levi’s turned the cover-up into the joke. A free campaign on top of a stadium it already pays for.',
            es: 'La FIFA obligó a tapar los logos de las marcas no patrocinadoras, así que el estadio del que Levi’s tiene los derechos de nombre tuvo que esconder su nombre. Todo el mundo reconoció igualmente el batwing, y Levi’s convirtió la censura en el chiste. Una campaña gratis encima de un estadio que ya paga.'
          },
          href: '', site: ''
        }
      ]
    },

    // CONTRAPORTADA (última página): contacto + CV
    contact: {
      title: { en: 'Let’s talk', es: 'Hablemos' },
      email: 'n.martinm@outlook.com',
      // Redes: para añadir Instagram, quita las // de su línea y pon tu enlace
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/natalia-mart%C3%ADn-mac%C3%ADas-a8484a33a' },
        // { label: 'Instagram', href: 'https://www.instagram.com/TU_USUARIO' },
      ],
      // Botones rosas del CV: abren la página del CV imprimible (site/cv/), en cada idioma
      cv: [
        { label: 'CV · English', lang: 'en', href: 'cv/index.html?lang=en' },
        { label: 'CV · Español', lang: 'es', href: 'cv/index.html?lang=es' }
      ]
    },

    // Colofón: cómo se hizo la revista (pág. 31)
    colophon: {
      title: { en: 'Colophon', es: 'Colofón' },
      subtitle: { en: 'How this magazine was made', es: 'Así se hizo esta revista' },
      rows: [
        { label: { en: 'Concept, texts &amp; art direction', es: 'Concepto, textos y dirección de arte' },
          text: { en: 'Natalia Martín Macías, by nat', es: 'Natalia Martín Macías, by nat' } },
        { label: { en: 'Design &amp; build', es: 'Diseño y desarrollo' },
          text: { en: 'by nat, with Claude Code in VS Code', es: 'by nat, con Claude Code en VS Code' } },
        { label: { en: 'Made with', es: 'Hecha con' },
          text: { en: 'Plain HTML, CSS and JavaScript. No templates: the page-turning effect was built from scratch', es: 'HTML, CSS y JavaScript. Nada de plantillas: el efecto de pasar página está hecho desde cero' } },
        { label: { en: 'Typefaces', es: 'Tipografías' },
          text: { en: 'Anton, Playfair Display and Urbanist (Manrope for the Greek letters). All free, with an open licence', es: 'Anton, Playfair Display y Urbanist (Manrope para las letras griegas). Todas gratuitas y de licencia libre' } },
        { label: { en: 'Colours', es: 'Colores' },
          text: { en: 'Turquoise #25ced1 · Orange #ff8a5b · Pink #ea526f · Ink #111', es: 'Turquesa #25ced1 · Naranja #ff8a5b · Rosa #ea526f · Tinta #111' } },
        { label: { en: 'Images', es: 'Imágenes' },
          text: { en: 'Straight from the projects. Some of the packaging images were made with AI tools', es: 'Sacadas de los propios proyectos. Algunas imágenes de packaging se hicieron con herramientas de IA' } },
        { label: { en: 'Signature', es: 'Firma' },
          text: { en: 'The by nat logo', es: 'El logo by nat' } },
        { label: { en: 'Printed on', es: 'Impresa en' },
          text: { en: 'Screens. No trees were harmed.', es: 'Pantallas. Ningún árbol salió herido.' } },
        { label: { en: 'Made in', es: 'Hecha en' },
          text: { en: 'Granada, in English and Spanish', es: 'Granada, en inglés y en español' } }
      ]
    }
  }
};
