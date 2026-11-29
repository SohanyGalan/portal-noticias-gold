/**
 * SOHA NEWS — Catálogo curado de respaldo (Modo Demostración / cuota agotada).
 * Piezas editoriales explicativas en español castellano, 3 por cada una de las 8 categorías.
 * Las fechas se generan relativas al momento actual para que el "Hace X min" sea coherente.
 */

const minutesAgo = (m) => new Date(Date.now() - m * 60 * 1000).toISOString();
const img = (seed) => `https://picsum.photos/seed/aurum-${seed}/1200/750`;

const RAW = [
  // ─────────────── NEGOCIOS ───────────────
  {
    id: 'biz-01', category: 'business', ago: 3, seed: 'gold-reserve',
    title: 'Por qué los bancos centrales vuelven a mirar el oro como reserva estratégica',
    description: 'La diversificación de reservas, la búsqueda de activos sin riesgo de contraparte y la volatilidad cambiaria explican el renovado interés institucional por el metal precioso.',
    link: 'https://es.wikipedia.org/wiki/Reserva_de_oro',
    content: [
      'Durante décadas, el oro fue visto como una reliquia del sistema monetario anterior a 1971. Sin embargo, las reservas en lingotes han recuperado protagonismo en los balances de numerosos bancos centrales, que buscan activos capaces de conservar valor en escenarios de tensión.',
      'La principal ventaja del oro es que no depende de la solvencia de ningún emisor. A diferencia de un bono soberano, un lingote no puede impagarse ni reestructurarse, lo que lo convierte en una pieza defensiva dentro de carteras dominadas por divisas fuertes.',
      'Los analistas advierten, no obstante, que el metal no genera rentas y que su precio puede oscilar con fuerza. Por eso las autoridades monetarias suelen tratarlo como un complemento de largo plazo y no como un sustituto de las reservas en moneda extranjera.',
      'La tendencia, en cualquier caso, refleja una idea clara: en un mundo fragmentado, la confianza se diversifica. Y pocas cosas transmiten confianza de forma tan universal como el brillo del oro.'
    ]
  },
  {
    id: 'biz-02', category: 'business', ago: 42, seed: 'inflation',
    title: 'Inflación y tipos de interés: la guía esencial para entender el ciclo monetario',
    description: 'Cuando los precios suben con rapidez, los bancos centrales encarecen el dinero. Explicamos cómo se transmite esa decisión a hipotecas, empleo y ahorro familiar.',
    link: 'https://es.wikipedia.org/wiki/Pol%C3%ADtica_monetaria',
    content: [
      'La política monetaria es el conjunto de decisiones con las que un banco central regula la cantidad de dinero y su coste. Su herramienta más visible es el tipo de interés oficial, que sirve de referencia para el resto de préstamos de la economía.',
      'Cuando la inflación se acelera, subir los tipos encarece el crédito, enfría el consumo y la inversión, y reduce la presión sobre los precios. El efecto, sin embargo, no es inmediato: suele tardar entre doce y dieciocho meses en notarse plenamente.',
      'Para las familias, el ciclo se percibe sobre todo en las hipotecas variables y en la remuneración de los depósitos. Para las empresas, en el coste de financiar nuevos proyectos y en la demanda de sus productos.',
      'El reto de los bancos centrales es encontrar el punto de equilibrio: frenar los precios sin provocar una recesión innecesaria. Es lo que los economistas llaman, con cierta poesía, un aterrizaje suave.'
    ]
  },
  {
    id: 'biz-03', category: 'business', ago: 190, seed: 'startup',
    title: 'Del garaje a la bolsa: las etapas de financiación de una startup explicadas',
    description: 'Capital semilla, rondas Serie A y B, capital riesgo y salida a bolsa: el recorrido financiero que siguen las empresas emergentes más ambiciosas.',
    link: 'https://es.wikipedia.org/wiki/Capital_riesgo',
    content: [
      'Toda startup comienza con una idea y, casi siempre, con poco dinero. Las primeras aportaciones suelen llegar de los propios fundadores, de familiares o de inversores particulares conocidos como business angels.',
      'Si el producto demuestra tracción, llegan las rondas institucionales. En la Serie A se busca validar el modelo de negocio; en las siguientes, escalarlo a nuevos mercados con equipos más grandes y estructuras más complejas.',
      'El capital riesgo asume una apuesta arriesgada: la mayoría de las empresas en las que invierte no prosperarán, pero unas pocas pueden multiplicar su valor de forma extraordinaria y compensar el resto de la cartera.',
      'La salida final puede ser una venta a otra compañía o una oferta pública en bolsa. En ambos casos, el objetivo es el mismo: convertir años de riesgo en un valor tangible para fundadores, empleados e inversores.'
    ]
  },
  // ─────────────── TECNOLOGÍA ───────────────
  {
    id: 'tec-01', category: 'technology', ago: 8, seed: 'ai-chip',
    title: 'Así funcionan los grandes modelos de lenguaje que impulsan a los asistentes de IA',
    description: 'Redes neuronales con miles de millones de parámetros aprenden patrones del lenguaje para predecir la siguiente palabra. Te explicamos el proceso sin tecnicismos.',
    link: 'https://es.wikipedia.org/wiki/Modelo_extenso_de_lenguaje',
    content: [
      'Un modelo extenso de lenguaje es una red neuronal entrenada con enormes cantidades de texto. Su tarea básica parece sencilla: dado un fragmento, predecir cuál es la palabra más probable a continuación.',
      'Repetida miles de millones de veces, esa tarea obliga al modelo a capturar gramática, hechos, estilos y razonamientos. La arquitectura que lo hace posible, llamada transformer, permite relacionar cada palabra con todas las demás de un texto.',
      'Tras el entrenamiento inicial, los modelos se afinan con ejemplos y valoraciones humanas para que sus respuestas sean útiles, honestas y seguras. Esa fase es clave para convertir un predictor de texto en un asistente conversacional.',
      'Sus limitaciones también son conocidas: pueden equivocarse con aplomo o desconocer hechos recientes. Por eso las aplicaciones serias los combinan con fuentes verificables y con supervisión humana.'
    ]
  },
  {
    id: 'tec-02', category: 'technology', ago: 65, seed: 'serverless',
    title: 'Serverless: qué significa desplegar aplicaciones sin administrar servidores',
    description: 'Las funciones en la nube se ejecutan solo cuando se necesitan y escalan solas. Una arquitectura que ha cambiado la forma de publicar proyectos web.',
    link: 'https://es.wikipedia.org/wiki/Computaci%C3%B3n_sin_servidor',
    content: [
      'La computación sin servidor no significa que no existan servidores, sino que el desarrollador deja de gestionarlos. El proveedor se encarga de arrancar, escalar y apagar la infraestructura según la demanda real.',
      'El código se organiza en funciones pequeñas que responden a eventos, como una petición HTTP. Si nadie las llama, no consumen recursos; si llegan miles de visitas, la plataforma replica las funciones automáticamente.',
      'Este modelo encaja muy bien con proyectos web modernos: un frontend estático servido desde una red de distribución global y unas pocas funciones que actúan como intermediarias seguras con APIs externas.',
      'Precisamente así se construye SOHA NEWS: la clave de la API nunca llega al navegador, porque vive en variables de entorno que solo leen las funciones del servidor.'
    ]
  },
  {
    id: 'tec-03', category: 'technology', ago: 240, seed: 'quantum',
    title: 'Ordenadores cuánticos: por qué un cúbit no es simplemente un bit más rápido',
    description: 'La superposición y el entrelazamiento permiten abordar ciertos problemas de forma radicalmente distinta. Repasamos promesas y límites de la computación cuántica.',
    link: 'https://es.wikipedia.org/wiki/Computaci%C3%B3n_cu%C3%A1ntica',
    content: [
      'Un bit clásico vale cero o uno. Un cúbit, en cambio, puede encontrarse en una superposición de ambos estados hasta que se mide, y varios cúbits pueden entrelazarse de modo que sus estados queden correlacionados.',
      'Esas propiedades permiten diseñar algoritmos que exploran espacios de soluciones de una manera imposible para un ordenador convencional, con aplicaciones potenciales en química, optimización y criptografía.',
      'El gran obstáculo es la fragilidad: los cúbits pierden su estado cuántico con facilidad por el ruido del entorno. Por eso los equipos actuales necesitan temperaturas cercanas al cero absoluto y técnicas de corrección de errores.',
      'La mayoría de los expertos coincide en que los ordenadores cuánticos no sustituirán a los clásicos, sino que actuarán como aceleradores especializados para problemas muy concretos.'
    ]
  },
  // ─────────────── CIENCIA ───────────────
  {
    id: 'sci-01', category: 'science', ago: 15, seed: 'james-webb',
    title: 'El telescopio James Webb y la mirada infrarroja hacia las primeras galaxias',
    description: 'Su espejo dorado de 6,5 metros capta la luz más antigua del universo. Así trabaja el observatorio espacial más potente jamás construido.',
    link: 'https://es.wikipedia.org/wiki/Telescopio_espacial_James_Webb',
    content: [
      'El telescopio espacial James Webb observa principalmente en el infrarrojo, una franja de luz invisible para el ojo humano que permite atravesar nubes de polvo y detectar objetos extremadamente lejanos.',
      'Su espejo principal está formado por 18 segmentos hexagonales recubiertos de una finísima capa de oro, un metal que refleja el infrarrojo con una eficiencia extraordinaria. Es, literalmente, una mirada dorada al cosmos.',
      'Para funcionar, el instrumento debe mantenerse muy frío. Un parasol del tamaño de una pista de tenis lo protege del calor del Sol, la Tierra y la Luna desde su posición en el punto de Lagrange L2.',
      'Sus observaciones están ayudando a estudiar la formación de las primeras galaxias, el nacimiento de estrellas y la composición de atmósferas de planetas que orbitan otras estrellas.'
    ]
  },
  {
    id: 'sci-02', category: 'science', ago: 120, seed: 'crispr',
    title: 'CRISPR: las tijeras moleculares que cambiaron la biología en una década',
    description: 'Una herramienta inspirada en el sistema inmune de las bacterias permite editar genes con precisión. Sus aplicaciones van de la medicina a la agricultura.',
    link: 'https://es.wikipedia.org/wiki/CRISPR',
    content: [
      'CRISPR es un mecanismo que las bacterias utilizan para defenderse de los virus. Los científicos aprendieron a reprogramarlo para localizar una secuencia concreta de ADN y cortarla en un punto exacto.',
      'Una vez realizado el corte, la célula intenta repararlo, y ese proceso puede aprovecharse para desactivar un gen o introducir una corrección. La técnica es más barata, rápida y precisa que los métodos anteriores.',
      'En medicina ya se ensayan tratamientos para enfermedades de la sangre de origen genético, mientras que en agricultura se investigan cultivos más resistentes a plagas y sequías.',
      'Su potencia también abre debates éticos, especialmente sobre la edición de células que se transmiten a la descendencia. La comunidad científica insiste en avanzar con prudencia y regulación clara.'
    ]
  },
  {
    id: 'sci-03', category: 'science', ago: 1500, seed: 'oceans',
    title: 'Los océanos, el gran regulador silencioso del clima del planeta',
    description: 'Absorben calor y dióxido de carbono, mueven energía entre continentes y sostienen la mayor parte de la vida. Entender el mar es entender el clima.',
    link: 'https://es.wikipedia.org/wiki/Oc%C3%A9ano',
    content: [
      'Los océanos cubren más del 70 % de la superficie terrestre y almacenan una cantidad de calor muy superior a la de la atmósfera. Esa enorme inercia térmica suaviza las variaciones de temperatura en todo el planeta.',
      'Las corrientes marinas funcionan como una cinta transportadora global que redistribuye energía desde los trópicos hacia los polos, influyendo en el clima de regiones enteras.',
      'Además, el mar absorbe una parte importante del dióxido de carbono emitido por la actividad humana. El precio de ese servicio es la acidificación, que afecta a corales, moluscos y cadenas alimentarias.',
      'Por eso la investigación oceanográfica, con boyas autónomas y satélites, es una pieza esencial para anticipar fenómenos extremos y diseñar políticas climáticas eficaces.'
    ]
  },
  // ─────────────── SALUD ───────────────
  {
    id: 'hea-01', category: 'health', ago: 22, seed: 'sleep',
    title: 'Dormir bien no es un lujo: lo que ocurre en el cerebro durante el sueño profundo',
    description: 'Consolidación de la memoria, limpieza de residuos y regulación hormonal. La ciencia del descanso revela por qué el sueño es un pilar de la salud.',
    link: 'https://es.wikipedia.org/wiki/Sue%C3%B1o',
    content: [
      'El sueño no es un estado pasivo. A lo largo de la noche, el cerebro recorre varios ciclos que alternan fases de sueño ligero, sueño profundo y sueño REM, cada una con funciones específicas.',
      'Durante el sueño profundo se consolidan los recuerdos adquiridos durante el día y se activan mecanismos de limpieza que eliminan productos de desecho del metabolismo cerebral.',
      'La falta crónica de descanso se asocia con problemas de concentración, alteraciones del estado de ánimo y un mayor riesgo de enfermedades metabólicas y cardiovasculares.',
      'Los especialistas recomiendan horarios regulares, poca luz de pantallas antes de acostarse y un dormitorio fresco y silencioso. Pequeños hábitos con un impacto enorme.'
    ]
  },
  {
    id: 'hea-02', category: 'health', ago: 300, seed: 'mediterranean',
    title: 'Dieta mediterránea: qué dice la evidencia científica sobre su fama',
    description: 'Aceite de oliva, legumbres, verduras y pescado forman un patrón alimentario asociado a una mejor salud cardiovascular según numerosos estudios.',
    link: 'https://es.wikipedia.org/wiki/Dieta_mediterr%C3%A1nea',
    content: [
      'La dieta mediterránea no es un menú cerrado, sino un patrón: abundancia de vegetales, frutas, legumbres y cereales integrales, aceite de oliva como grasa principal y consumo moderado de pescado.',
      'Distintos estudios la relacionan con un menor riesgo de enfermedad cardiovascular y con un envejecimiento más saludable, aunque los investigadores subrayan la importancia del estilo de vida en su conjunto.',
      'Comer en compañía, cocinar con productos de temporada y mantener actividad física diaria forman parte de la tradición mediterránea tanto como los propios alimentos.',
      'Su gran ventaja es la sostenibilidad: se trata de una forma de comer agradable, variada y fácil de mantener a largo plazo, lejos de las dietas restrictivas.'
    ]
  },
  {
    id: 'hea-03', category: 'health', ago: 2900, seed: 'vaccines',
    title: 'Cómo enseña una vacuna al sistema inmunitario a reconocer una amenaza',
    description: 'Las vacunas entrenan a nuestras defensas sin necesidad de pasar la enfermedad. Un repaso a uno de los mayores logros de la salud pública.',
    link: 'https://es.wikipedia.org/wiki/Vacuna',
    content: [
      'El sistema inmunitario aprende de la experiencia. Cuando se enfrenta a un patógeno, genera anticuerpos y células de memoria capaces de reconocerlo rápidamente en futuros encuentros.',
      'Una vacuna aprovecha ese aprendizaje presentando al organismo una versión inofensiva del patógeno, o solo una parte de él, para que las defensas se preparen sin que la persona enferme.',
      'Gracias a la vacunación masiva, enfermedades que causaban millones de muertes se han reducido drásticamente, y alguna, como la viruela, ha sido erradicada por completo.',
      'La investigación continúa con nuevas plataformas que permiten desarrollar vacunas más rápido y adaptarlas a variantes emergentes, manteniendo rigurosos controles de seguridad.'
    ]
  },
  // ─────────────── DEPORTES ───────────────
  {
    id: 'spo-01', category: 'sports', ago: 5, seed: 'stadium',
    title: 'La revolución del análisis de datos en el fútbol de élite',
    description: 'Métricas como los goles esperados y los mapas de presión han transformado la forma de fichar, entrenar y planificar partidos en los grandes clubes.',
    link: 'https://es.wikipedia.org/wiki/F%C3%BAtbol',
    content: [
      'Hace años, el análisis de un partido se basaba en la intuición del entrenador y en unas pocas estadísticas. Hoy, sensores y cámaras registran cada movimiento de cada jugador durante los noventa minutos.',
      'Métricas como los goles esperados permiten valorar la calidad de las ocasiones y no solo el resultado final. Así, los clubes detectan talento infravalorado y corrigen debilidades tácticas.',
      'Los departamentos de datos trabajan junto a preparadores físicos para dosificar cargas de entrenamiento y reducir el riesgo de lesiones, una de las grandes preocupaciones del calendario moderno.',
      'Aun así, el fútbol sigue siendo imprevisible. Los datos ayudan a decidir mejor, pero la magia de una jugada individual continúa escapando a cualquier modelo.'
    ]
  },
  {
    id: 'spo-02', category: 'sports', ago: 400, seed: 'marathon',
    title: 'Maratón: la ciencia detrás de correr 42 kilómetros',
    description: 'Gestión del glucógeno, ritmo constante y entrenamiento progresivo. Qué ocurre en el cuerpo de un corredor durante la prueba reina del atletismo.',
    link: 'https://es.wikipedia.org/wiki/Marat%C3%B3n',
    content: [
      'La maratón exige al organismo una gestión cuidadosa de la energía. Las reservas de glucógeno en músculos e hígado dan para unos treinta kilómetros a ritmo exigente, y después aparece el temido muro.',
      'Por eso los corredores entrenan para que su cuerpo utilice grasas de manera más eficiente y planifican la ingesta de carbohidratos durante la carrera.',
      'El ritmo es otro factor decisivo: salir demasiado rápido suele pagarse en los últimos kilómetros. Las mejores marcas se logran con parciales muy regulares o ligeramente más rápidos al final.',
      'Más allá de la fisiología, la maratón es un desafío mental. La preparación psicológica es tan importante como los kilómetros acumulados en los entrenamientos.'
    ]
  },
  {
    id: 'spo-03', category: 'sports', ago: 3100, seed: 'olympics',
    title: 'Los Juegos Olímpicos: de Olimpia a la gran fiesta global del deporte',
    description: 'Una tradición nacida en la antigua Grecia y recuperada en 1896 que hoy reúne a miles de atletas de todo el mundo cada cuatro años.',
    link: 'https://es.wikipedia.org/wiki/Juegos_Ol%C3%ADmpicos',
    content: [
      'Los Juegos de la antigua Olimpia se celebraron durante más de mil años en honor a Zeus. Incluían carreras, lucha y carreras de carros, y durante su celebración se proclamaba una tregua sagrada.',
      'A finales del siglo XIX, el pedagogo Pierre de Coubertin impulsó su recuperación moderna. Los primeros Juegos de la nueva era se celebraron en Atenas en 1896.',
      'Desde entonces, el movimiento olímpico ha crecido hasta incluir decenas de disciplinas, Juegos de Invierno y Juegos Paralímpicos, convirtiéndose en el mayor evento deportivo del planeta.',
      'Las medallas de oro, curiosamente, son en su mayoría de plata con un baño dorado. Pero para quien las gana, su valor simbólico no tiene precio.'
    ]
  },
  // ─────────────── ENTRETENIMIENTO ───────────────
  {
    id: 'ent-01', category: 'entertainment', ago: 30, seed: 'cinema',
    title: 'El regreso del cine en sala: por qué la gran pantalla sigue emocionando',
    description: 'Sonido envolvente, formatos premium y la experiencia compartida mantienen vivo el ritual de ir al cine en la era de las plataformas digitales.',
    link: 'https://es.wikipedia.org/wiki/Cine',
    content: [
      'La llegada de las plataformas de streaming hizo pensar a muchos que las salas de cine tenían los días contados. Sin embargo, el público sigue acudiendo a los grandes estrenos.',
      'Los formatos premium, con pantallas gigantes y sonido inmersivo, ofrecen una experiencia difícil de replicar en casa. Ver una película rodeado de desconocidos que ríen o se asustan a la vez es parte del encanto.',
      'Los estudios han aprendido a combinar ambos mundos: estrenos exclusivos en salas durante unas semanas y llegada posterior a las plataformas digitales.',
      'El cine, en definitiva, se reinventa como un acontecimiento. No se trata solo de ver una historia, sino de vivirla en el lugar para el que fue concebida.'
    ]
  },
  {
    id: 'ent-02', category: 'entertainment', ago: 600, seed: 'vinyl',
    title: 'El renacer del vinilo: nostalgia, ritual y sonido analógico',
    description: 'Las ventas de discos de vinilo se han multiplicado en la última década. Coleccionistas y nuevas generaciones redescubren el placer de escuchar un álbum completo.',
    link: 'https://es.wikipedia.org/wiki/Disco_de_vinilo',
    content: [
      'En plena era del streaming, el disco de vinilo vive una segunda juventud. Tiendas especializadas, ediciones limitadas y reediciones de clásicos atraen tanto a veteranos como a jóvenes melómanos.',
      'Parte del atractivo es el ritual: sacar el disco de su funda, colocar la aguja y escuchar un álbum de principio a fin, tal y como lo concibieron sus autores.',
      'Las portadas de gran formato recuperan además su valor como objeto artístico, algo que se había diluido con los formatos digitales.',
      'Los expertos debaten sobre la calidad sonora, pero hay consenso en algo: el vinilo ofrece una experiencia de escucha más consciente y pausada.'
    ]
  },
  {
    id: 'ent-03', category: 'entertainment', ago: 4300, seed: 'videogames',
    title: 'Videojuegos: la industria cultural que superó al cine y la música juntos',
    description: 'Narrativa interactiva, competiciones profesionales y comunidades globales convierten a los videojuegos en una de las formas de ocio más influyentes.',
    link: 'https://es.wikipedia.org/wiki/Videojuego',
    content: [
      'Los videojuegos han pasado de ser un pasatiempo de nicho a convertirse en una de las industrias culturales más poderosas del mundo, con miles de millones de jugadores en todas las plataformas.',
      'Su lenguaje propio, la interactividad, permite contar historias en las que el jugador toma decisiones y vive las consecuencias. Muchos títulos son hoy referentes artísticos y narrativos.',
      'Los deportes electrónicos llenan estadios y reúnen audiencias millonarias en directo, mientras que las comunidades de creadores mantienen vivos los juegos durante años.',
      'La industria afronta retos como la conciliación de los equipos de desarrollo y la accesibilidad, pero su capacidad de innovación sigue marcando el rumbo del entretenimiento digital.'
    ]
  },
  // ─────────────── MUNDO ───────────────
  {
    id: 'wor-01', category: 'world', ago: 12, seed: 'un-assembly',
    title: 'Cómo funciona la Asamblea General de la ONU y por qué importa',
    description: 'Todos los Estados miembros tienen un voto. Explicamos el papel del principal órgano deliberativo de las Naciones Unidas en la diplomacia global.',
    link: 'https://es.wikipedia.org/wiki/Asamblea_General_de_las_Naciones_Unidas',
    content: [
      'La Asamblea General es el órgano en el que están representados todos los Estados miembros de las Naciones Unidas, cada uno con un voto, independientemente de su tamaño o su poder económico.',
      'Sus resoluciones no son vinculantes en la mayoría de los casos, pero tienen un peso político y simbólico considerable, ya que reflejan la opinión de la comunidad internacional.',
      'Cada septiembre, la sesión anual reúne a jefes de Estado y de Gobierno en Nueva York, convirtiendo la ciudad en el gran escaparate de la diplomacia mundial.',
      'Además, la Asamblea aprueba el presupuesto de la organización y elige a los miembros no permanentes del Consejo de Seguridad, entre otras funciones clave.'
    ]
  },
  {
    id: 'wor-02', category: 'world', ago: 250, seed: 'trade-routes',
    title: 'Las rutas marítimas que sostienen el comercio mundial',
    description: 'Canales, estrechos y puertos estratégicos concentran buena parte del tráfico global de mercancías. Cualquier bloqueo se nota en todo el planeta.',
    link: 'https://es.wikipedia.org/wiki/Transporte_mar%C3%ADtimo',
    content: [
      'La mayor parte de las mercancías del comercio internacional viaja por mar. Portacontenedores gigantes conectan fábricas y consumidores de distintos continentes a través de rutas muy concretas.',
      'Pasos como el canal de Panamá, el canal de Suez o el estrecho de Malaca concentran un volumen enorme de tráfico. Por eso cualquier incidencia en ellos tiene efectos inmediatos en los precios y los plazos de entrega.',
      'Las navieras y los gobiernos estudian alternativas para ganar resiliencia: diversificar rutas, ampliar puertos y digitalizar la logística para reaccionar más rápido ante imprevistos.',
      'El transporte marítimo también se enfrenta al reto de reducir sus emisiones, con nuevos combustibles y diseños de buques más eficientes.'
    ]
  },
  {
    id: 'wor-03', category: 'world', ago: 5000, seed: 'languages',
    title: 'El español, una lengua global hablada por casi 600 millones de personas',
    description: 'Presente en una veintena de países como lengua oficial y en auge como segunda lengua, el español consolida su peso cultural y económico en el mundo.',
    link: 'https://es.wikipedia.org/wiki/Idioma_espa%C3%B1ol',
    content: [
      'El español es una de las lenguas más habladas del planeta, tanto por número de hablantes nativos como por su presencia internacional. Es lengua oficial en una veintena de países.',
      'Su unidad es notable: a pesar de las diferencias de acento y vocabulario entre regiones, hablantes de Madrid, México, Bogotá o Buenos Aires se entienden sin dificultad.',
      'El interés por aprenderlo como segunda lengua no deja de crecer, impulsado por la música, el cine, la literatura y las oportunidades económicas de los mercados hispanohablantes.',
      'En el ámbito digital, el español es también una de las lenguas más utilizadas en internet, lo que refuerza su papel como vehículo de cultura y conocimiento.'
    ]
  },
  // ─────────────── PRINCIPALES (top) ───────────────
  {
    id: 'top-01', category: 'top', ago: 1, seed: 'gold-standard',
    title: 'SOHA NEWS abre su edición áurea: periodismo global con estándar de oro',
    description: 'Lectura completa sin salir del portal, traducción automática al español, inglés y francés, y narración por voz para escuchar cada noticia.',
    link: 'https://newsdata.io/',
    content: [
      'SOHA NEWS nace con una idea sencilla: que leer noticias vuelva a ser una experiencia cuidada. Cada pieza puede abrirse en un modo de lectura editorial limpio, con párrafos espaciados y metadatos claros.',
      'El portal se conecta a NewsData.io a través de un proxy seguro, de modo que la clave de acceso nunca queda expuesta en el navegador. Un sistema de caché evita gastar créditos al volver a páginas ya visitadas.',
      'Si cambias el idioma de la interfaz, los titulares, los resúmenes y el cuerpo de los artículos se traducen automáticamente, y la narración por voz se adapta al idioma elegido.',
      'Estás viendo ahora el catálogo de demostración. Para recibir noticias en tiempo real, basta con añadir tu NEWSDATA_API_KEY al archivo .env o a las variables de entorno de Vercel.'
    ]
  },
  {
    id: 'top-02', category: 'top', ago: 55, seed: 'printing-press',
    title: 'De la imprenta al algoritmo: breve historia de cómo nos informamos',
    description: 'Gacetas, periódicos, radio, televisión e internet. Cada revolución tecnológica ha cambiado la manera de producir y consumir noticias.',
    link: 'https://es.wikipedia.org/wiki/Periodismo',
    content: [
      'La imprenta de tipos móviles permitió, a partir del siglo XV, multiplicar textos a una velocidad desconocida. Las primeras gacetas periódicas aparecieron poco después en las grandes ciudades comerciales de Europa.',
      'Los siglos XIX y XX trajeron la prensa de masas, la radio y la televisión, que acercaron la actualidad a millones de hogares y convirtieron al periodismo en un pilar de la vida democrática.',
      'Internet y los teléfonos inteligentes aceleraron todavía más el ciclo informativo. Hoy las noticias circulan en segundos y los algoritmos influyen en lo que cada persona llega a leer.',
      'En ese contexto, la verificación, la transparencia de las fuentes y la calidad de la lectura recuperan valor. El buen periodismo sigue siendo, ante todo, un servicio de confianza.'
    ]
  },
  {
    id: 'top-03', category: 'top', ago: 700, seed: 'misinformation',
    title: 'Cinco hábitos para detectar desinformación antes de compartir una noticia',
    description: 'Comprobar la fuente, leer más allá del titular y buscar confirmación en otros medios son gestos sencillos que frenan la propagación de bulos.',
    link: 'https://es.wikipedia.org/wiki/Desinformaci%C3%B3n',
    content: [
      'El primer hábito es mirar quién publica. Una fuente reconocida, con autoría identificable y fecha clara, ofrece más garantías que una cuenta anónima o una web desconocida.',
      'El segundo consiste en leer la noticia completa. Muchos titulares exageran o descontextualizan el contenido, y el cuerpo del texto suele matizar mucho lo que la portada promete.',
      'El tercero es contrastar: si un hecho relevante es cierto, otros medios lo estarán contando. El cuarto, desconfiar de imágenes llamativas sin contexto, que pueden ser antiguas o manipuladas.',
      'Por último, conviene detenerse ante los mensajes que provocan una emoción intensa. La prisa por compartir es el mejor aliado de la desinformación.'
    ]
  }
];

const SOURCE = { source_name: 'Redacción SOHA', source_id: 'aurum_demo', source_url: 'https://es.wikipedia.org/' };

export const MOCK_NEWS = RAW.map((n) => ({
  article_id: `aurum-${n.id}`,
  title: n.title,
  link: n.link,
  description: n.description,
  content: n.content,
  pubDate: minutesAgo(n.ago),
  image_url: img(n.seed),
  creator: ['Redacción SOHA'],
  language: 'spanish',
  country: ['spain'],
  category: [n.category],
  keywords: [],
  ...SOURCE
}));

/** Filtra el catálogo por categoría y búsqueda. "top" muestra la portada completa. */
export function getMockNews({ category = 'top', q = '' } = {}) {
  const term = q.trim().toLowerCase();
  let list = category === 'top'
    ? [...MOCK_NEWS]
    : MOCK_NEWS.filter((n) => n.category.includes(category));
  if (term) {
    list = list.filter((n) => `${n.title} ${n.description} ${n.content.join(' ')}`.toLowerCase().includes(term));
  }
  return list.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
}

export default MOCK_NEWS;
