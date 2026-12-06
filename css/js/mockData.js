(function (global) {
  'use strict';

  const now = Date.now();
  const minsAgo = (m) => new Date(now - m * 60 * 1000).toISOString();

  const BASE_ARTICLES = [
    {
      article_id: 'aurum-demo-01',
      title: 'Bancos centrales coordinan nuevas reglas de liquidez digital para mercados globales',
      description:
        'Las principales autoridades monetarias acordaron marcos comunes de supervisión para pagos transfronterizos instantáneos y reservas digitales auditables.',
      content:
        'Las principales autoridades monetarias acordaron marcos comunes de supervisión para pagos transfronterizos instantáneos y reservas digitales auditables durante la cumbre financiera anual.\n\nEl documento técnico establece requisitos de transparencia en tiempo real, pruebas de estrés trimestrales y estándares interoperables entre cámaras de compensación internacionales.\n\nAnalistas del sector destacan que la medida reducirá costos operativos en operaciones comerciales de alto volumen y fortalecerá la estabilidad cambiaria en economías emergentes.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Financial Desk',
      creator: ['Redacción Económica'],
      pubDate: minsAgo(12),
      category: ['business', 'top'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-02',
      title: 'Arquitecturas de inteligencia artificial de bajo consumo marcan récord en centros de datos',
      description:
        'Nuevos aceleradores fotónicos y modelos cuantizados logran reducir en cuarenta por ciento el gasto energético en inferencia empresarial.',
      content:
        'Nuevos aceleradores fotónicos y modelos cuantizados logran reducir en cuarenta por ciento el gasto energético en inferencia empresarial sin sacrificar precisión semántica.\n\nLos laboratorios responsables publicaron métricas verificadas en cargas de trabajo multilingües, análisis documental y razonamiento científico complejo.\n\nEmpresas de telecomunicaciones y banca ya iniciaron pilotos híbridos para desplegar estos nodos en infraestructura soberana.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Tech Review',
      creator: ['Laboratorio I+D+i'],
      pubDate: minsAgo(28),
      category: ['technology', 'top'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-03',
      title: 'Observatorio orbital detecta moléculas orgánicas complejas en atmósfera de exoplaneta cercano',
      description:
        'Espectrógrafos de alta sensibilidad identificaron firmas químicas estables a cuarenta años luz, abriendo una nueva etapa en astrobiología.',
      content:
        'Espectrógrafos de alta sensibilidad identificaron firmas químicas estables a cuarenta años luz, abriendo una nueva etapa en astrobiología observacional.\n\nEl equipo internacional combinó más de sesenta horas de tránsito estelar para aislar señales de vapor de agua, metano y compuestos prebióticos.\n\nLos próximos ciclos de observación buscarán confirmar variaciones estacionales en las capas altas de su atmósfera.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Science Chronicle',
      creator: ['Consejo Científico'],
      pubDate: minsAgo(45),
      category: ['science', 'top'],
      language: 'es',
      country: ['us']
    },
    {
      article_id: 'aurum-demo-04',
      title: 'Ensayo clínico multicéntrico confirma avances en terapias personalizadas de precisión celular',
      description:
        'Hospitales universitarios reportan mejoras sostenidas en respuesta inmunológica con protocolos diagnósticos guiados por biomarcadores.',
      content:
        'Hospitales universitarios reportan mejoras sostenidas en respuesta inmunológica con protocolos diagnósticos guiados por biomarcadores genómicos.\n\nEl estudio incluyó seguimiento durante veinticuatro meses y demostró menor incidencia de efectos adversos frente a esquemas convencionales.\n\nLas agencias reguladoras revisarán los datos completos durante el próximo trimestre para ampliar su disponibilidad clínica.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Health Journal',
      creator: ['Unidad Biomédica'],
      pubDate: minsAgo(64),
      category: ['health', 'top'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-05',
      title: 'Arranca la temporada internacional de atletismo con marcas históricas en pista cubierta',
      description:
        'Velocistas y fondistas de treinta países inauguraron el circuito mundial con registros récord y máxima asistencia en las gradas.',
      content:
        'Velocistas y fondistas de treinta países inauguraron el circuito mundial con registros récord y máxima asistencia en las gradas.\n\nLas pruebas de medio fondo y relevos mixtos concentraron la atención técnica por el alto nivel táctico mostrado desde las rondas clasificatorias.\n\nLa próxima parada del calendario oficial se disputará la semana entrante con presencia completa de los campeones vigentes.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Sports Wire',
      creator: ['Mesa Deportiva'],
      pubDate: minsAgo(85),
      category: ['sports', 'top'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-06',
      title: 'Festival internacional de cine premia producciones independientes grabadas con sonido espacial',
      description:
        'La crítica destacó el renacimiento del guion original y la integración de bandas sonoras sinfónicas en salas de proyección restauradas.',
      content:
        'La crítica destacó el renacimiento del guion original y la integración de bandas sonoras sinfónicas en salas de proyección restauradas.\n\nDirectores emergentes de Europa y América Latina lideraron el palmarés con obras enfocadas en memoria histórica y arquitectura urbana.\n\nLas películas ganadoras iniciarán su distribución comercial y en plataformas culturales este mismo mes.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Culture & Arts',
      creator: ['Crítica Editorial'],
      pubDate: minsAgo(110),
      category: ['entertainment', 'top'],
      language: 'es',
      country: ['mx']
    },
    {
      article_id: 'aurum-demo-07',
      title: 'Acuerdo multilateral impulsa corredores marítimos verdes y puertos con energía limpia',
      description:
        'Veinticinco naciones firmaron compromisos de electrificación portuaria y combustibles sintéticos para descarbonizar el comercio marítimo.',
      content:
        'Veinticinco naciones firmaron compromisos de electrificación portuaria y combustibles sintéticos para descarbonizar el comercio marítimo global.\n\nEl plan contempla inversión conjunta en infraestructura de carga rápida para buques portacontenedores y trazabilidad digital aduanera.\n\nLos primeros tres corredores entrarán en fase operativa antes de finalizar el año.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum World Desk',
      creator: ['Corresponsalía Internacional'],
      pubDate: minsAgo(140),
      category: ['world', 'top'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-08',
      title: 'Inversión en redes eléctricas inteligentes crece treinta por ciento en economías industriales',
      description:
        'Sensores predictivos y almacenamiento en baterías de larga duración permiten integrar mayor generación solar y eólica sin interrupciones.',
      content:
        'Sensores predictivos y almacenamiento en baterías de larga duración permiten integrar mayor generación solar y eólica sin interrupciones.\n\nLos operadores de red resaltan que la automatización reduce pérdidas en transmisión y acelera la respuesta ante picos climáticos.\n\nEl sector financiero proyecta emisiones récord de bonos verdes vinculados a modernización de subestaciones.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Energy & Markets',
      creator: ['Análisis Industrial'],
      pubDate: minsAgo(175),
      category: ['business', 'technology'],
      language: 'es',
      country: ['co']
    },
    {
      article_id: 'aurum-demo-09',
      title: 'Estándares abiertos de ciberseguridad poscuántica comienzan despliegue en banca y gobierno',
      description:
        'Nuevos algoritmos criptográficos protegen comunicaciones críticas frente a futuras capacidades de cómputo cuántico de gran escala.',
      content:
        'Nuevos algoritmos criptográficos protegen comunicaciones críticas frente a futuras capacidades de cómputo cuántico de gran escala.\n\nEquipos de ingeniería actualizaron protocolos TLS y firmas digitales manteniendo compatibilidad con sistemas heredados de alta disponibilidad.\n\nOrganismos de auditoría recomiendan completar el inventario criptográfico institucional durante los próximos doce meses.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Cyber Brief',
      creator: ['Seguridad Digital'],
      pubDate: minsAgo(210),
      category: ['technology', 'world'],
      language: 'es',
      country: ['ar']
    },
    {
      article_id: 'aurum-demo-10',
      title: 'Expedición oceanográfica cartografía ecosistemas profundos inéditos en el Atlántico sur',
      description:
        'Vehículos autónomos submarinos registraron corales de aguas frías y especies bioluminiscentes a más de tres mil metros.',
      content:
        'Vehículos autónomos submarinos registraron corales de aguas frías y especies bioluminiscentes a más de tres mil metros de profundidad.\n\nLos mapas batimétricos en alta resolución servirán de base para delimitar nuevas áreas marinas protegidas.\n\nToda la colección fotográfica y acústica quedará disponible en acceso abierto para universidades.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Ocean Science',
      creator: ['Divulgación Científica'],
      pubDate: minsAgo(250),
      category: ['science', 'world'],
      language: 'es',
      country: ['ar']
    },
    {
      article_id: 'aurum-demo-11',
      title: 'Programas de medicina preventiva y sueño reparador reducen riesgo cardiovascular en adultos',
      description:
        'Especialistas subrayan que horarios regulares de descanso y actividad aeróbica moderada ofrecen beneficios medibles en pocas semanas.',
      content:
        'Especialistas subrayan que horarios regulares de descanso y actividad aeróbica moderada ofrecen beneficios medibles en pocas semanas.\n\nLa guía clínica recomienda monitoreo periódico de presión arterial, hidratación equilibrada y reducción de exposición nocturna a pantallas.\n\nEmpresas y universidades incorporan pausas activas y evaluaciones preventivas dentro de sus programas de bienestar.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Wellness & Health',
      creator: ['Redacción Salud'],
      pubDate: minsAgo(290),
      category: ['health'],
      language: 'es',
      country: ['mx']
    },
    {
      article_id: 'aurum-demo-12',
      title: 'Final continental de baloncesto bate récord de audiencia televisiva y digital en directo',
      description:
        'Un triple en los últimos segundos definió el campeonato ante un pabellón colmado y millones de espectadores conectados.',
      content:
        'Un triple en los últimos segundos definió el campeonato ante un pabellón colmado y millones de espectadores conectados.\n\nAmbos conjuntos mantuvieron porcentajes excepcionales desde el perímetro y una defensa intensa durante los cuatro cuartos.\n\nEl jugador más valioso del torneo destacó el trabajo colectivo y la preparación física de toda la plantilla.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Arena',
      creator: ['Crónica Deportiva'],
      pubDate: minsAgo(330),
      category: ['sports'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-13',
      title: 'Museos europeos inauguran exposición inmersiva sobre ingeniería y arte del Renacimiento',
      description:
        'Maquetas interactivas, códices digitalizados y reconstrucciones ópticas permiten explorar el diálogo entre ciencia y estética.',
      content:
        'Maquetas interactivas, códices digitalizados y reconstrucciones ópticas permiten explorar el diálogo entre ciencia y estética.\n\nLa muestra reúne piezas prestadas por doce instituciones culturales y ofrece recorridos comentados en varios idiomas.\n\nLas entradas anticipadas superaron las cien mil reservas antes de la apertura oficial.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Heritage',
      creator: ['Arte y Patrimonio'],
      pubDate: minsAgo(380),
      category: ['entertainment', 'science'],
      language: 'es',
      country: ['es']
    },
    {
      article_id: 'aurum-demo-14',
      title: 'Comercio electrónico transfronterizo adopta logística automatizada con entrega en veinticuatro horas',
      description:
        'Centros microurbanos robotizados y predicción de demanda optimizan inventarios y reducen emisiones en última milla.',
      content:
        'Centros microurbanos robotizados y predicción de demanda optimizan inventarios y reducen emisiones en última milla.\n\nLos comercios medianos acceden ahora a tarifas competitivas de exportación gracias a plataformas aduaneras integradas.\n\nEl informe trimestral prevé crecimiento sostenido en categorías de tecnología, libros y diseño industrial.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Commerce',
      creator: ['Economía Digital'],
      pubDate: minsAgo(430),
      category: ['business'],
      language: 'es',
      country: ['co']
    },
    {
      article_id: 'aurum-demo-15',
      title: 'Cumbre climática regional acuerda fondo conjunto para restauración de bosques y cuencas hídricas',
      description:
        'Los recursos financiarán monitoreo satelital continuo, reforestación nativa y proyectos productivos sostenibles en comunidades rurales.',
      content:
        'Los recursos financiarán monitoreo satelital continuo, reforestación nativa y proyectos productivos sostenibles en comunidades rurales.\n\nCada proyecto contará con auditoría abierta de impacto hídrico y captura de carbono verificada por universidades locales.\n\nLos primeros desembolsos comenzarán en el primer semestre del calendario operativo.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Global Affairs',
      creator: ['Política Ambiental'],
      pubDate: minsAgo(490),
      category: ['world', 'science'],
      language: 'es',
      country: ['mx']
    },
    {
      article_id: 'aurum-demo-16',
      title: 'Orquesta filarmónica estrena sinfonía contemporánea inspirada en paisajes sonoros del mundo',
      description:
        'La obra combina instrumentos acústicos tradicionales con síntesis electroacústica en vivo ante una sala ovacionando de pie.',
      content:
        'La obra combina instrumentos acústicos tradicionales con síntesis electroacústica en vivo ante una sala ovacionando de pie.\n\nEl compositor explicó que cada movimiento recoge ritmos y escalas documentadas durante tres años de investigación musical.\n\nEl concierto será transmitido gratuitamente por emisoras culturales públicas de Iberoamérica y Europa.',
      link: 'https://newsdata.io/',
      image_url: '',
      source_id: 'Aurum Symphony',
      creator: ['Sección Cultura'],
      pubDate: minsAgo(540),
      category: ['entertainment', 'top'],
      language: 'es',
      country: ['es']
    }
  ];

  function buildDemoCatalog() {
    const expanded = [];
    for (let round = 0; round < 3; round++) {
      BASE_ARTICLES.forEach((item, idx) => {
        if (round === 0) {
          expanded.push({ ...item });
        } else {
          expanded.push({
            ...item,
            article_id: `${item.article_id}-ed${round + 1}`,
            title: `${item.title} (Edición ${round + 1})`,
            pubDate: new Date(now - (idx * 35 + round * 720) * 60 * 1000).toISOString()
          });
        }
      });
    }
    return expanded;
  }

  const DEMO_ARTICLES = buildDemoCatalog();

  function getFilteredMockArticles({
    category = 'top',
    q = '',
    country = 'all',
    language = 'all'
  } = {}) {
    const query = String(q || '').trim().toLowerCase();
    return DEMO_ARTICLES.filter((art) => {
      const catMatch =
        !category ||
        category === 'all' ||
        (Array.isArray(art.category) && art.category.includes(category));
      const countryMatch =
        !country ||
        country === 'all' ||
        (Array.isArray(art.country) && art.country.includes(country));
      const langMatch = !language || language === 'all' || art.language === language;
      const queryMatch =
        !query ||
        art.title.toLowerCase().includes(query) ||
        art.description.toLowerCase().includes(query) ||
        art.source_id.toLowerCase().includes(query);
      return catMatch && countryMatch && langMatch && queryMatch;
    });
  }

  global.AURUM_MOCK_DATA = {
    articles: DEMO_ARTICLES,
    getFilteredMockArticles
  };
})(window);