/* ============ CONFIGURACIÓN (edita aquí) ============ */
const CONFIG = {
  // Sábado 9 de enero de 2027, 15:00 hora de Ecuador (UTC-5, sin horario de verano)
  weddingDate: "2027-01-09T15:00:00-05:00",
  // Último momento para confirmar asistencia (fin del 1 de enero de 2027, hora de Ecuador).
  // Pasada esta fecha, el formulario se oculta y se muestra el aviso "rsvp.closed".
  rsvpDeadline: "2027-01-01T23:59:59-05:00",
  // Pega aquí los enlaces de inserción de Google Forms (el src del iframe; termina en ?embedded=true)
  formUrlEs: "https://docs.google.com/forms/d/e/1FAIpQLSdawXR0_RWUSZ3Kcf7UgvSiN3Te-VSU9lyYdkH5jRNaskjsZg/viewform?embedded=true",
  formUrlEn: "https://docs.google.com/forms/d/e/1FAIpQLScrK_guRhfIyliMYY_ahPr_a7F7cbro7HpuRZuXOjuPNtSUXg/viewform?embedded=true"
};

/* ============ TRADUCCIONES ============ */
const I18N = {
  es: {
    "hero.kicker": "Nos casamos",
    "date.first": "09", "date.second": "ENE",   // día . mes (mes en letras: sin confusión día/mes)
    "date.aria": "9 de enero de 2027",
    "meta.title": "Leyla & Pablo — 09.01.2027",
    "hero.place": "Cotacachi y Atuntaqui, Imbabura, Ecuador",
    "hero.intro": "Con gran alegría, los invitamos a celebrar este día tan especial con nosotros, rodeados de las personas que más amamos.",
    "cd.days": "Días", "cd.hours": "Horas", "cd.mins": "Minutos", "cd.secs": "Segundos",
    "cd.done": "¡Hoy es el día!",
    "cd.after": "¡Gracias por acompañarnos!",
    "story.tA": "Nuestra", "story.tB": "Historia",
    "event.tA": "Cuándo y", "event.tB": "Dónde",
    "rsvp.tA": "Confirma tu", "rsvp.tB": "Asistencia",
    "hotels.tA": "Dónde", "hotels.tB": "Hospedarse",
    "tour.tA": "Lugares", "tour.tB": "Turísticos",
    "faq.tA": "Preguntas", "faq.tB": "Frecuentes",
    "food.tA": "Sabores y", "food.tB": "Restaurantes",
    "gifts.tA": "Mesa de", "gifts.tB": "Regalos",
    "story.title": "Nuestra historia",
    "story.p1": "Todo comenzó en Otavalo, Ecuador, en agosto de 2012, durante las fiestas de la ciudad. Fue entonces cuando Pablo vio a Leyla por primera vez. Para él, fue amor a primera vista. Tan seguro estaba de lo que había sentido que, sin siquiera conocerla, le dijo a su amiga: «Me voy a casar con ella».",
    "story.p2": "Leyla, sin embargo, no lo vio aquel día y mucho menos imaginaba que alguien acababa de pronunciar esas palabras sobre ella.",
    "story.p3": "Unas semanas después, también en Otavalo, Leyla vio a Pablo por primera vez. Ese día finalmente se conocieron y tuvieron su primera conversación. Una semana después comenzaron su noviazgo, sin imaginar que aquel encuentro sería el inicio de una historia de amor que los acompañaría durante tantos años.",
    "story.p4": "Crecieron juntos, compartieron sus años universitarios y construyeron una historia llena de recuerdos. Sin embargo, en 2019 llegó uno de sus mayores desafíos: despedirse para perseguir sus metas académicas y profesionales. Pablo continuaría su formación en aviación, mientras que Leyla emprendería sus estudios de posgrado en Estados Unidos.",
    "story.p5": "A pesar de la distancia, decidieron seguir eligiéndose. Entre llamadas, visitas y esperados reencuentros en Ecuador, encontraron la manera de mantenerse unidos, siempre con la ilusión de que algún día las despedidas llegarían a su fin.",
    "story.p6": "En 2021, Pablo pasó seis meses junto a Leyla en Massachusetts, mientras ella finalizaba su maestría. Fue un tiempo muy especial para ambos y, aunque tuvieron que despedirse una vez más, lo hicieron con la esperanza de que pronto podrían compartir su vida en un mismo lugar.",
    "story.p7": "Ese mismo año, durante una visita de Leyla a Ecuador, Pablo le pidió matrimonio, dando un nuevo paso en la historia que habían comenzado a escribir juntos tantos años atrás.",
    "story.p8": "El 28 de julio de 2023 contrajeron matrimonio civil en Yorktown, Nueva York, y desde entonces han tenido la alegría de construir un hogar juntos.",
    "story.p9": "Sin embargo, había un sueño que todavía guardaban en sus corazones: celebrar su unión ante Dios, rodeados de sus familiares y seres queridos en Ecuador, el lugar donde comenzó toda su historia.",
    "story.p10": "Hoy, después de tantos años, tantos kilómetros recorridos y tantos sueños compartidos, ese momento está por llegar.",
    "story.p11": "Nos llena de felicidad poder celebrar nuestro amor junto a ustedes. Gracias por ser parte de nuestra historia y por acompañarnos en este capítulo tan especial de nuestras vidas.",
    "story.sign": "Nosotros",
    "event.title": "Cuándo y dónde",
    "event.dateLabel": "Fecha", "event.date": "Sábado, 9 de enero de 2027",
    "event.timeLabel": "Hora", "event.time": "3:00 P.M. (15:00), hora de Ecuador",
    "event.cerLabel": "Ceremonia", "event.cerAddr": "Calle 10 de Agosto (frente al Parque San Francisco), Cotacachi, Imbabura",
    "event.recLabel": "Recepción", "event.recAddr": "Calle Pichincha, Atuntaqui, Imbabura",
    "rsvp.title": "Confirma tu asistencia",
    "rsvp.intro": "Cuéntanos si nos acompañas llenando este formulario.",
    "rsvp.open": "¿No se ve el formulario? Ábrelo aquí.",
    "rsvp.pending": "El formulario de confirmación estará disponible muy pronto.",
    "rsvp.deadline": "Por favor, confírmanos antes del 1 de enero de 2027.",
    "rsvp.closed": "Las confirmaciones cerraron el 1 de enero de 2027. Si necesitas avisarnos algo, escríbenos directamente.",
    "footer.text": "Con cariño, Leyla y Pablo",
    "nav.home": "Inicio", "nav.wedding": "Boda", "nav.rsvp": "Confirmar", "nav.hotels": "Hoteles", "nav.tour": "Turismo",
    "nav.faq": "Preguntas", "nav.food": "Restaurantes", "nav.gifts": "Regalos",
    "hero.gifts": "Mesa de regalos", "event.rsvp": "Confirmar asistencia",
    "hotels.title": "Hoteles",
    "hotels.note": "Los precios son referenciales y pueden variar según la fecha.",
    "per.night": "noche", "per.person": "persona",
    "tag.lux": "Opción de lujo", "tag.bnb": "Airbnb recomendado",
    "link.map": "Ver en el mapa", "link.search": "Buscar en Google",
    "tour.title": "Lugares turísticos",
    "tour.intro": "Imbabura es la provincia de los lagos y los volcanes. Estos lugares quedan cerca de la boda.",
    "faq.title": "Preguntas frecuentes",
    "food.title": "Restaurantes",
    "food.platesTitle": "Platos que tienen que probar", "food.where": "Dónde comer", "food.order": "Qué pedir:",
    "credits": "Créditos de fotos",
    "food.intro": "Sugerencias para probar comida ecuatoriana en Imbabura.",
    "gifts.title": "Mesa de regalos", "gifts.thanks": "Agradecemos su gentileza",
    "gifts.ec": "Ecuador", "gifts.acct": "Cuenta de Ahorro Transaccional", "gifts.num": "Número",
    "gifts.copy": "Copiar número", "gifts.copied": "¡Copiado!",
    "gifts.copiedMsg": "Número de cuenta copiado.",
    "gifts.copyFail": "No se pudo copiar. Mantén presionado el número para copiarlo.",
    "gifts.qrAlt": "Código QR para enviar el regalo desde Estados Unidos",
    "cal.note": "Guarda la fecha en tu celular y te recordará la boda una semana antes.",
    "cal.apple": "iPhone / Outlook", "cal.google": "Google Calendar",
    "hotels.tabs": "Elige la ciudad",
    "how.title": "¿Cómo confirmo? Son 4 pasos",
    "how.s1": "Toque «Sí, allí estaré» o «No puedo, lo siento». Es lo único obligatorio.",
    "how.s2": "Escriba los nombres de quienes vienen. Por ejemplo: «Rosa y Carlos Pérez».",
    "how.s3": "Si alguien tiene alergia o no come algo, escríbalo. Si no, déjelo en blanco.",
    "how.s4": "Baje hasta el final y toque el botón «Enviar». Verá un mensaje de gracias: ¡listo!",
    "how.tip": "No necesita iniciar sesión en Google ni crear una cuenta. Si se equivoca, puede enviarlo otra vez. Si se le complica, pídale ayuda a un familiar.",
    "tl.t1": "Otavalo", "tl.t2": "La distancia", "tl.t3": "Massachusetts y el compromiso",
    "tl.t4": "Yorktown, Nueva York", "tl.t5": "Ecuador",
    "env.kicker": "Tienes una invitación", "env.hint": "Toca el sello para abrirla",
    "env.open": "Abrir la invitación", "env.date": "09 · ENE · 2027",
    "rem.week": "¡Falta solo una semana!", "rem.days": "¡Faltan {n} días!",
    "rem.tomorrow": "¡Es mañana!", "rem.today": "¡Hoy es el día!",
    "rem.p1": "Los esperamos el sábado 9 de enero de 2027 a las 3:00 p. m. en la Iglesia de La Dolorosa, en Cotacachi.",
    "rem.p2": "Les pedimos llegar con tiempo: es muy importante para nosotros que estén presentes en ese momento tan hermoso.",
    "rem.p3": "Después de la ceremonia, compartiremos juntos momentos inolvidables en la recepción, en el Rancho San Fernando, Atuntaqui.",
    "rem.sign": "Con cariño, Leyla y Pablo",
    "rem.cer": "Ceremonia", "rem.cerTime": "3:00 p. m.",
    "rem.rec": "Recepción", "rem.recTime": "Después de la ceremonia",
    "rem.map": "Cómo llegar a la iglesia", "rem.photoAlt": "Iglesia de La Dolorosa, Cotacachi",
    "rem.go": "Ver detalles", "rem.close": "Cerrar",
    "cal.title": "Boda de Leyla y Pablo",
    "cal.desc": "Ceremonia a las 3:00 P.M. (hora de Ecuador) en la Iglesia de La Dolorosa, Cotacachi. Después, recepción en el Rancho San Fernando, Atuntaqui.",
    "gifts.us": "EEUU / Internacional",
    "gifts.scan": "Escanea este código en la app de tu banco para pagar a GLORIA al xxx-xxx-5121.",
    "music.on": "Sonando:", "music.off": "Música:",
    "music.play": "Reproducir música", "music.pause": "Pausar música"
  },
  en: {
    "hero.kicker": "We are getting married",
    "date.first": "JAN", "date.second": "09",   // mes . día (mes en letras: 01.09 se leía como 1 de septiembre)
    "date.aria": "January 9, 2027",
    "meta.title": "Leyla & Pablo — Jan 9, 2027",
    "hero.place": "Cotacachi and Atuntaqui, Imbabura, Ecuador",
    "hero.intro": "With great joy, we invite you to celebrate this very special day with us, surrounded by the people we love most.",
    "cd.days": "Days", "cd.hours": "Hours", "cd.mins": "Minutes", "cd.secs": "Seconds",
    "cd.done": "Today is the day!",
    "cd.after": "Thank you for celebrating with us!",
    "story.tA": "Our", "story.tB": "Story",
    "event.tA": "When &", "event.tB": "Where",
    "rsvp.tA": "Please", "rsvp.tB": "RSVP",
    "hotels.tA": "Where to", "hotels.tB": "Stay",
    "tour.tA": "Places to", "tour.tB": "Visit",
    "faq.tA": "Frequently asked", "faq.tB": "Questions",
    "food.tA": "Flavors &", "food.tB": "Restaurants",
    "gifts.tA": "Gift", "gifts.tB": "Registry",
    "story.title": "Our story",
    "story.p1": "It all began in Otavalo, Ecuador, in August 2012, during the city’s festivities. That was when Pablo saw Leyla for the first time. For him, it was love at first sight. He was so sure of what he had felt that, without even knowing her, he told his friend: “I’m going to marry her.”",
    "story.p2": "Leyla, however, did not see him that day, and she could hardly have imagined that someone had just spoken those words about her.",
    "story.p3": "A few weeks later, also in Otavalo, Leyla saw Pablo for the first time. That day they finally met and had their first conversation. A week later they began dating, never imagining that this meeting would be the beginning of a love story that would stay with them for so many years.",
    "story.p4": "They grew up together, shared their university years, and built a story full of memories. But in 2019, one of their greatest challenges arrived: saying goodbye in order to pursue their academic and professional goals. Pablo would continue his training in aviation, while Leyla would begin her graduate studies in the United States.",
    "story.p5": "Despite the distance, they chose to keep choosing each other. Through phone calls, visits, and long-awaited reunions in Ecuador, they found a way to stay close, always hoping that one day the goodbyes would come to an end.",
    "story.p6": "In 2021, Pablo spent six months with Leyla in Massachusetts while she completed her master’s degree. It was a very special time for both of them and, although they had to say goodbye once more, they did so hoping that soon they would be able to share their lives in the same place.",
    "story.p7": "That same year, during Leyla’s visit to Ecuador, Pablo asked her to marry him, taking a new step in the story they had begun writing together so many years before.",
    "story.p8": "On July 28, 2023, they were married in a civil ceremony in Yorktown, New York, and since then they have had the joy of building a home together.",
    "story.p9": "Even so, there was a dream they still held in their hearts: to celebrate their union before God, surrounded by their family and loved ones in Ecuador, the place where their whole story began.",
    "story.p10": "Today, after so many years, so many miles traveled, and so many shared dreams, that moment is about to arrive.",
    "story.p11": "We are filled with happiness to celebrate our love with you. Thank you for being part of our story and for joining us in this very special chapter of our lives.",
    "story.sign": "Us",
    "event.title": "When & where",
    "event.dateLabel": "Date", "event.date": "Saturday, January 9, 2027",
    "event.timeLabel": "Time", "event.time": "3:00 PM (15:00), Ecuador time",
    "event.cerLabel": "Ceremony", "event.cerAddr": "10 de Agosto Street (across from San Francisco Park), Cotacachi, Imbabura",
    "event.recLabel": "Reception", "event.recAddr": "Pichincha Street, Atuntaqui, Imbabura",
    "rsvp.title": "RSVP",
    "rsvp.intro": "Let us know if you can join us by filling out this form.",
    "rsvp.open": "Can't see the form? Open it here.",
    "rsvp.pending": "The RSVP form will be available very soon.",
    "rsvp.deadline": "Please let us know by January 1, 2027.",
    "rsvp.closed": "RSVPs closed on January 1, 2027. If you need to tell us something, please contact us directly.",
    "footer.text": "With love, Leyla and Pablo",
    "nav.home": "Home", "nav.wedding": "Wedding", "nav.rsvp": "RSVP", "nav.hotels": "Hotels", "nav.tour": "Sightseeing",
    "nav.faq": "FAQ", "nav.food": "Restaurants", "nav.gifts": "Gifts",
    "hero.gifts": "Gift registry", "event.rsvp": "RSVP",
    "hotels.title": "Hotels",
    "hotels.note": "Prices are approximate and may vary by date.",
    "per.night": "night", "per.person": "person",
    "tag.lux": "Luxury option", "tag.bnb": "Recommended Airbnb",
    "link.map": "View on map", "link.search": "Search on Google",
    "tour.title": "Places to visit",
    "tour.intro": "Imbabura is the province of lakes and volcanoes. These places are close to the wedding.",
    "faq.title": "FAQ",
    "food.title": "Restaurants",
    "food.platesTitle": "Dishes you have to try", "food.where": "Where to eat", "food.order": "What to order:",
    "credits": "Photo credits",
    "food.intro": "Suggestions to try Ecuadorian food in Imbabura.",
    "gifts.title": "Gift registry", "gifts.thanks": "We appreciate your generosity",
    "gifts.ec": "Ecuador", "gifts.acct": "Transactional Savings Account", "gifts.num": "Number",
    "gifts.copy": "Copy number", "gifts.copied": "Copied!",
    "gifts.copiedMsg": "Account number copied.",
    "gifts.copyFail": "Couldn't copy. Press and hold the number to copy it.",
    "gifts.qrAlt": "QR code to send the gift from the United States",
    "cal.note": "Save the date on your phone and it will remind you one week before the wedding.",
    "cal.apple": "iPhone / Outlook", "cal.google": "Google Calendar",
    "hotels.tabs": "Choose the city",
    "how.title": "How do I RSVP? Just 4 steps",
    "how.s1": "Tap \"Yes, I'll be there.\" or \"I can't, I'm sorry.\" This is the only required question.",
    "how.s2": "Type the names of everyone coming. For example: \"Rose and Charles Smith\".",
    "how.s3": "If anyone has a food allergy or doesn't eat something, write it down. If not, leave it blank.",
    "how.s4": "Scroll to the bottom and tap the \"Submit\" button. You'll see a thank-you message. That's it!",
    "how.tip": "You don't need to sign in to Google or create an account. If you make a mistake, you can simply send it again. If it gets tricky, ask a family member for help.",
    "tl.t1": "Otavalo", "tl.t2": "The distance", "tl.t3": "Massachusetts and the proposal",
    "tl.t4": "Yorktown, New York", "tl.t5": "Ecuador",
    "env.kicker": "You're invited", "env.hint": "Tap the seal to open it",
    "env.open": "Open the invitation", "env.date": "JAN · 09 · 2027",
    "rem.week": "Just one week to go!", "rem.days": "{n} days to go!",
    "rem.tomorrow": "It's tomorrow!", "rem.today": "Today is the day!",
    "rem.p1": "We look forward to seeing you on Saturday, January 9, 2027 at 3:00 PM at Iglesia de La Dolorosa in Cotacachi.",
    "rem.p2": "Please arrive early: it means so much to us that you are there for that beautiful moment.",
    "rem.p3": "After the ceremony, we'll share unforgettable moments together at the reception at Rancho San Fernando in Atuntaqui.",
    "rem.sign": "With love, Leyla & Pablo",
    "rem.cer": "Ceremony", "rem.cerTime": "3:00 PM",
    "rem.rec": "Reception", "rem.recTime": "After the ceremony",
    "rem.map": "Directions to the church", "rem.photoAlt": "Iglesia de La Dolorosa, Cotacachi",
    "rem.go": "See details", "rem.close": "Close",
    "cal.title": "Leyla & Pablo's wedding",
    "cal.desc": "Ceremony at 3:00 PM (Ecuador time) at Iglesia de La Dolorosa, Cotacachi. Reception afterwards at Rancho San Fernando, Atuntaqui.",
    "gifts.us": "USA / International",
    "gifts.scan": "Scan this code in your bank's app to pay GLORIA at xxx-xxx-5121.",
    "music.on": "Now playing:", "music.off": "Music:",
    "music.play": "Play music", "music.pause": "Pause music"
  }
};

/* ============ CONTENIDO (hoteles, turismo, restaurantes, FAQ) ============ */
// Fotos: coloca los archivos en la carpeta /img con estos nombres. Si falta alguno, se ve un degradado acuarela.
const HOTELS = [
  { city: "Otavalo", img: "img/otavalo.jpg", items: [
    { n: "Acoma", p: 54, u: "n", img: "acoma.webp", pos: "50% 70%" },
    { n: "Hotel Sacha Golden", p: 49, u: "n", img: "hotel-sacha-golden.jpg" },
    { n: "Hostal Riviera Sucre", p: 54, u: "n", img: "hostal-riviera-sucre.webp", pos: "50% 45%" },
    { n: "Hotel Otavalo by Art Hotels Ecuador", p: 162, u: "n", lux: 1, img: "hotel-otavalo-by-art-hotels-ecuador.webp", pos: "48% 50%" }
  ]},
  { city: "Cotacachi", img: "img/cotacachi.jpg", items: [
    { n: "La Mirage Garden Hotel Spa", p: 257, u: "n", approx: 1, lux: 1, img: "la-mirage-garden-hotel-spa.jpg", pos: "45% 50%" },
    { n: "Hosteria Oro Azul", p: 55, u: "p", img: "hosteria-oro-azul.webp", pos: "70% 50%" },
    { n: "Finca San Alejandro", p: 59, u: "n", img: "finca-san-alejandro.webp", pos: "60% 50%" },
    { n: "Hostal Kimbala", p: 39, u: "n", img: "hostal-kimbala.jpg", pos: "50% 35%" },
    { n: "Luxury Loft w/ Imbabura Views", bnb: 1, img: "luxury-loft-w-imbabura-views.webp", pos: "40% 50%" },
    { n: "Maiwa House", bnb: 1, img: "maiwa-house.webp", pos: "45% 50%" }
  ]}
];

// Dibujo en trazos de cada foto de turismo: img/trazos/<nombre>.json (contornos sacados de la foto real).
// Si se cambia una foto, hay que volver a sacar sus trazos.
const TOUR_SKETCH = { "img/cuicocha.jpg": "cuicocha", "img/ponchos.jpg": "ponchos", "img/peguche.jpg": "peguche", "img/lechero.jpg": "lechero" };

const PLACES = [
  { n: "Laguna de Cuicocha", loc: "Cotacachi", img: "img/cuicocha.jpg",
    es: "Hermosa laguna dentro del cráter de un volcán activo.",
    en: "A beautiful lake inside the crater of an active volcano." },
  { n: "Mercado de los Ponchos", loc: "Otavalo", img: "img/ponchos.jpg",
    es: "El mercado artesanal indígena más grande de Sudamérica.",
    en: "The largest indigenous handicraft market in South America." },
  { n: "Cascada de Peguche", loc: "Otavalo", img: "img/peguche.jpg",
    es: "Un sitio sagrado rodeado de bosque de eucaliptos.",
    en: "A sacred site surrounded by eucalyptus forest." },
  { n: "Lago San Pablo y Mirador El Lechero", loc: "Otavalo", img: "img/lechero.jpg",
    es: "Vistas espectaculares del volcán Imbabura.",
    en: "Spectacular views of the Imbabura volcano." }
];

const FOOD = [
  { n: "Fritadas Amazonas", loc: "Atuntaqui", img: "img/fritadas-amazonas.webp", must: { es: "Fritada de cerdo", en: "Pork fritada" },
    es: "Parada obligatoria para probar la tradicional fritada de cerdo, plato insignia del cantón donde será la boda.",
    en: "A must-stop to try traditional fritada (fried pork), the signature dish of the town where the wedding will be." },
  { n: "Puerto Lago", loc: "Lago San Pablo", img: "img/puerto-lago.jpg",
    es: "Comida tradicional ecuatoriana de alta calidad con mesas frente al lago.",
    en: "High-quality traditional Ecuadorian food with tables facing the lake." },
  { n: "Sabor Vasco", q: "Sabor Vazco Plaza", loc: "Otavalo", img: "img/sabor-vasco.jpg",
    es: "Una buena opción para sentarse a comer en Otavalo después de recorrer el mercado y los alrededores.",
    en: "A good place to sit down for a meal in Otavalo after exploring the market and the surrounding area." },
  { n: "La Vaca Gorda", loc: "Cotacachi", img: "img/vaca-gorda.jpg", must: { es: "Hamburguesas y cortes de carne", en: "Burgers and steaks" },
    es: "Parrilla muy querida en Cotacachi: hamburguesas, cortes de carne y porciones generosas, con buena carta de vinos para acompañar.",
    en: "A beloved grill in Cotacachi: burgers, quality cuts of meat and generous portions, with a good wine list to match." }
];

// Platos típicos de Imbabura (fotos de Wikimedia Commons, con su crédito en la web)
const DISHES = [
  { img: "img/platos/fritada.jpg", es: "Fritada", en: "Fritada", des: "Cerdo frito con mote, maduro y tostado", den: "Fried pork with hominy, plantain and toasted corn" },
  { img: "img/platos/hornado.jpg", es: "Hornado", en: "Hornado", des: "Cerdo al horno con mote y llapingachos", den: "Roast pork with hominy and potato patties" },
  { img: "img/platos/empanadas.jpg", es: "Empanadas de viento", en: "Empanadas de viento", des: "Infladas, con queso y azúcar encima", den: "Puffy, filled with cheese, topped with sugar" },
  { img: "img/platos/helado-paila.jpg", es: "Helado de paila", en: "Helado de paila", des: "Helado de fruta batido en paila de bronce sobre hielo, típico de Ibarra", den: "Fruit ice cream churned in a bronze pan over ice, a classic from Ibarra" }
];

const ICONS = {
  mountain: '<path d="M3 19l6-10 4 6 2-3 6 7z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  thermo: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/>',
  plane: '<path d="M21 4L3 11l7 3 3 7z"/><path d="M10 14l11-10"/>',
  doc: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/>'
};

const FAQ = [
  { i: "mountain",
    es: ["¿Cuál es la altura?", "Cotacachi se encuentra a 2,418 msnm y Atuntaqui a 2,400 msnm."],
    en: ["What is the altitude?", "Cotacachi is at 2,418 m (about 7,930 ft) above sea level and Atuntaqui at 2,400 m (about 7,870 ft)."] },
  { i: "chat",
    es: ["Mensajería de texto", "Descarga WhatsApp: es gratuito y es la aplicación más utilizada en Ecuador."],
    en: ["Text messaging", "Download WhatsApp: it's free and the most widely used messaging app in Ecuador."] },
  { i: "thermo",
    es: ["¿Cómo es el clima en Imbabura?", "Templado andino, entre 14 y 18 °C en promedio. Recomendamos llevar abrigo."],
    en: ["What is the weather like in Imbabura?", "Mild Andean climate, averaging 14-18 °C (57-64 °F). We recommend bringing a jacket."] },
  { i: "doc",
    es: ["¿Qué documentos necesito?", "Pasaporte válido (mínimo 6 meses de vigencia). No se solicita visa a la mayoría de países, pero sugerimos un seguro médico de viaje."],
    en: ["What documents do I need?", "A valid passport (at least 6 months of validity). Most countries don't need a visa, but we suggest travel medical insurance."] },
  { i: "plane",
    es: ["¿Cómo llego?", "Los vuelos internacionales llegan al aeropuerto Mariscal Sucre (UIO), en Quito. De ahí son unas 2 horas por carretera hasta Atuntaqui y Cotacachi."],
    en: ["How do I get there?", "International flights arrive at Mariscal Sucre Airport (UIO) in Quito. From there it is about a 2-hour drive to Atuntaqui and Cotacachi."] }
];

const tr = k => I18N[lang][k];
const enc = encodeURIComponent;
const photo = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const mapsUrl = (name, area) => `https://www.google.com/maps/search/?api=1&query=${enc(name + " " + area + " Ecuador")}`;

// Hotel: una fila como en una carta (nombre ··· precio) y un enlace discreto al mapa
// Nombre de archivo de la foto de cada hotel: "Hotel Sacha Golden" → img/hoteles/hotel-sacha-golden.jpg
const slug = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function hotelRow(h, city) {
  const href = h.bnb ? `https://www.google.com/search?q=${enc(h.n + " " + city + " Airbnb")}` : mapsUrl(h.n, city);
  const tag = h.lux ? tr("tag.lux") : h.bnb ? tr("tag.bnb") : "";
  const price = h.bnb ? "" : `${h.approx ? "~" : ""}$${h.p}<small> / ${tr(h.u === "p" ? "per.person" : "per.night")}</small>`;
  const initial = h.n.replace(/^(Hotel|Hostal|Hosteria|Finca)\s+/i, "").charAt(0);
  const pic = h.img === "-" ? "" : `<img src="img/hoteles/${h.img || slug(h.n) + ".jpg"}" alt="" loading="lazy" decoding="async"${h.pos ? ` style="object-position:${h.pos}"` : ""} onerror="this.parentNode.classList.add('no-img'); this.remove()">`;
  return `<li class="hotel-card"><a class="hc" href="${href}" target="_blank" rel="noopener">` +
    `<div class="hc-photo${pic ? "" : " no-img"}" data-initial="${initial}">${pic}</div>` +
    (tag ? `<span class="hc-tag">${tag}</span>` : "") +
    `<div class="hc-cap"><h3>${h.n}</h3>${price ? `<p class="hc-price">${price}</p>` : ""}` +
    `<span class="hc-link">${tr(h.bnb ? "link.search" : "link.map")} ↗</span></div></a></li>`;
}

// Turismo: tarjeta alta con la foto entera y el nombre encima
function placeCard(x) {
  const href = mapsUrl(x.q || x.n, x.loc);
  // Cada foto primero se dibuja en trazos (con el dedo) y, cuando el dibujo está completo, aparece la foto
  const k = TOUR_SKETCH[x.img];
  return `<article class="tour"><div class="tour-media${k ? " sdraw" : ""}"${k ? ` data-sketch="${k}" data-span=".78" data-end=".12"` : ""}>${photo(x.img, x.n)}</div>` +
    `<div class="tour-text"><p class="tour-loc">${x.loc}</p><h3>${x.n}</h3><p class="tour-desc">${x[lang]}</p>` +
    `<a class="tlink" href="${href}" target="_blank" rel="noopener">${tr("link.map")}</a></div></article>`;
}

// Restaurantes: tarjeta oscura con la foto redonda saliendo por la esquina
function foodRow(x) {
  const href = mapsUrl(x.q || x.n, x.loc);
  return `<article class="dish"><div class="dish-img">${photo(x.img, x.n)}</div>` +
    `<p class="dish-loc">${x.loc}</p><h3>${x.n}</h3><p class="dish-desc">${x[lang]}</p>` +
    (x.must ? `<p class="dish-must"><span>${tr("food.order")}</span> ${x.must[lang]}</p>` : "") +
    `<a class="dish-btn" href="${href}" target="_blank" rel="noopener">${tr("link.map")} ↗</a></article>`;
}

function dishCard(d) {
  return `<li class="plate"><div class="plate-img">${photo(d.img, "")}</div>` +
    `<h3>${d[lang]}</h3><p>${lang === "es" ? d.des : d.den}</p></li>`;
}

// Hoteles: cada ciudad con su título grande, su foto y su lista (todo visible, sin tener que tocar nada)
function renderHotels() {
  document.getElementById("hotels").innerHTML = HOTELS.map(c =>
    `<div class="city"><h3 class="city-name">${c.city}</h3>` +
    `<div class="media wide">${photo(c.img, c.city)}</div>` +
    `<ul class="hotel-list">${c.items.map(h => hotelRow(h, c.city)).join("")}</ul></div>`).join("");
}

// Preguntas: cada una se abre al tocarla (elemento nativo <details>, funciona también con teclado)
function renderFaq() {
  document.getElementById("faq-grid").innerHTML = FAQ.map(f =>
    `<details class="faq-item"><summary><svg class="faq-icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[f.i]}</svg>` +
    `<span class="faq-q">${f[lang][0]}</span><span class="faq-chev" aria-hidden="true"></span></summary>` +
    `<div class="faq-a"><p>${f[lang][1]}</p></div></details>`).join("");
}

function renderLists() {
  renderHotels();
  document.getElementById("places").innerHTML = PLACES.map(placeCard).join("");
  document.getElementById("plates").innerHTML = DISHES.map(dishCard).join("");
  document.getElementById("restaurants").innerHTML = FOOD.map(foodRow).join("");
  renderFaq();
}

// Copia el número de cuenta. Si el navegador no deja (WhatsApp/Facebook, http, Android viejo),
// prueba el método antiguo y, si tampoco, selecciona el número y explica cómo copiarlo a mano.
function initCopy() {
  copyButton("copy", "acct-num", "copy-status");
  copyButton("rem-copy", "rem-acct-num", "rem-copy-status");   // el mismo, dentro del recordatorio
}
function copyButton(btnId, numId, statusId) {
  const btn = document.getElementById(btnId);
  const num = document.getElementById(numId);
  const status = document.getElementById(statusId);
  if (!btn || !num || !status) return;
  let timer;

  const legacyCopy = text => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return ok;
  };

  btn.addEventListener("click", async () => {
    const text = num.textContent.trim();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = legacyCopy(text); }
    clearTimeout(timer);
    if (ok) {
      btn.textContent = tr("gifts.copied");
      status.textContent = tr("gifts.copiedMsg");
      timer = setTimeout(() => { btn.textContent = tr("gifts.copy"); status.textContent = ""; }, 2400);
    } else {
      const range = document.createRange();
      range.selectNodeContents(num);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      status.textContent = tr("gifts.copyFail");
    }
  });
}

/* ============ FORMULARIO RSVP (Google Forms, uno por idioma) ============ */
function applyForm() {
  const url = lang === "en" ? CONFIG.formUrlEn : CONFIG.formUrlEs;
  const frame = document.getElementById("rsvp-form-frame");
  const open = document.getElementById("rsvp-open");
  const pending = document.getElementById("rsvp-pending");
  const deadline = document.getElementById("rsvp-deadline");
  const closedMsg = document.getElementById("rsvp-closed");
  const closed = Date.now() > new Date(CONFIG.rsvpDeadline).getTime();
  const ready = /^https?:\/\//.test(url) && !closed;
  frame.hidden = !ready;
  open.hidden = !ready;
  pending.hidden = ready || closed;
  deadline.hidden = closed;
  document.getElementById("rsvp-intro").hidden = closed;
  document.getElementById("rsvp-howto").hidden = closed;
  closedMsg.hidden = !closed;
  // Cerrado el plazo, los botones "Confirmar asistencia" ya no tienen a dónde llevar
  ["hero-rsvp", "event-rsvp"].forEach(id => { const b = document.getElementById(id); if (b) b.hidden = closed; });
  if (!ready) { frame.removeAttribute("src"); return; }
  if (frame.getAttribute("src") !== url) frame.setAttribute("src", url);
  frame.title = tr("rsvp.title");
  document.getElementById("rsvp-link").href = url.replace(/([?&])embedded=true&?/, "$1").replace(/[?&]$/, "");
}

/* ============ MÚSICA DE FONDO ============ */
// Los navegadores bloquean el audio automático: la música solo arranca cuando el invitado toca el botón.
let syncMusic = () => {};
let startMusic = () => {};

function initMusic() {
  const audio = document.getElementById("bg-music");
  const btn = document.getElementById("music-toggle");
  const label = document.getElementById("music-label");
  const player = document.getElementById("music-player");
  if (!audio || !btn) return;

  audio.volume = 0.5;

  startMusic = async () => {
    try { await audio.play(); } catch (e) {}
    syncMusic();
  };


  syncMusic = () => {
    const playing = !audio.paused;
    player.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", tr(playing ? "music.pause" : "music.play"));
    label.textContent = tr(playing ? "music.on" : "music.off");
  };

  btn.addEventListener("click", async () => {
    try {
      if (audio.paused) await audio.play();
      else audio.pause();
    } catch (e) {}
    syncMusic();
  });
  // Al empezar a sonar, el nombre de la canción se asoma unos segundos
  let titleTimer;
  audio.addEventListener("play", () => {
    syncMusic();
    player.classList.add("show-title");
    clearTimeout(titleTimer);
    titleTimer = setTimeout(() => player.classList.remove("show-title"), 3500);
  });
  audio.addEventListener("pause", syncMusic);
  // Si el archivo .mp3 no existe o no se puede cargar, se oculta el reproductor
  audio.addEventListener("error", () => { player.hidden = true; });
  syncMusic();
}

/* ============ IDIOMA ============ */
let lang = "es";

function setLang(next) {
  if (!I18N[next]) next = "es";
  lang = next;
  document.documentElement.lang = next;
  document.title = I18N[next]["meta.title"];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const text = I18N[next][el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => {
    const text = I18N[next][el.dataset.i18nAlt];
    if (text) el.alt = text;
  });
  updateGoogleCal();
  document.getElementById("reminder")?.classList.remove("play");
  renderReminder();
  const dateFrame = document.querySelector(".date-frame");
  if (dateFrame) dateFrame.setAttribute("aria-label", I18N[next]["date.aria"]);
  document.querySelectorAll(".lang button").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === next));
  });
  renderLists();
  document.dispatchEvent(new Event("lang:changed"));
  applyForm();
  syncMusic();
  try { localStorage.setItem("lang", next); } catch (e) {}
}

function initLang() {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const browser = (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
  setLang(saved || browser);
  document.querySelectorAll(".lang button").forEach(btn => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
}

/* ============ CONTADOR ============ */
function initCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  const box = document.getElementById("countdown");
  const done = document.getElementById("cd-done");
  const ids = { days: "cd-days", hours: "cd-hours", mins: "cd-mins", secs: "cd-secs" };
  const pad = n => String(n).padStart(2, "0");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Cambia el número y, si cambió, lo hace caer suavemente en su lugar
  const setNum = (id, value) => {
    const el = document.getElementById(id);
    const text = String(value);
    if (el.textContent === text) return;
    const first = el.textContent === "--";
    el.textContent = text;
    if (first || reduce || !el.animate) return;
    el.animate([{ transform: "translateY(-35%)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 260, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
  };

  // Desde las 00:00 del día siguiente (hora de Ecuador) el mensaje pasa a ser de agradecimiento
  const dayAfter = new Date("2027-01-10T00:00:00-05:00").getTime();

  function tick() {
    const now = Date.now();
    const diff = target - now;
    if (diff <= 0) {
      const key = now >= dayAfter ? "cd.after" : "cd.done";
      box.hidden = true;
      done.dataset.i18n = key;   // así setLang traduce el mensaje correcto
      done.textContent = tr(key);
      done.hidden = false;
      if (now >= dayAfter) clearInterval(timer);
      return;
    }
    const s = Math.floor(diff / 1000);
    setNum(ids.days, Math.floor(s / 86400));
    setNum(ids.hours, pad(Math.floor((s % 86400) / 3600)));
    setNum(ids.mins, pad(Math.floor((s % 3600) / 60)));
    setNum(ids.secs, pad(s % 60));
  }
  const timer = setInterval(tick, 1000);
  tick();
}

/* ============ MENÚ: sección visible y aviso de "hay más" ============ */
function initNav() {
  const nav = document.querySelector(".nav");
  const list = nav && nav.querySelector("ul");
  if (!list) return;
  const links = [...list.querySelectorAll('a[href^="#"]')];
  const byId = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const pill = list.querySelector(".nav-pill");
  const bar = nav.querySelector(".nav-progress");
  let current = null;

  // La pastilla suave se desliza hasta el enlace indicado (el activo, o el que tiene el mouse encima)
  const movePill = link => {
    if (!pill) return;
    if (!link) { pill.style.opacity = "0"; return; }
    pill.style.opacity = "1";
    pill.style.width = link.offsetWidth + "px";
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  links.forEach(a => {
    a.addEventListener("mouseenter", () => movePill(a));
    a.addEventListener("focus", () => movePill(a));
  });
  list.addEventListener("mouseleave", () => movePill(current));
  window.addEventListener("resize", () => movePill(current));
  document.fonts?.ready.then(() => movePill(current));

  // Desvanece el borde derecho solo mientras queden enlaces ocultos a la derecha
  const updateMore = () => list.classList.toggle("has-more", list.scrollLeft + list.clientWidth < list.scrollWidth - 4);
  list.addEventListener("scroll", updateMore, { passive: true });
  window.addEventListener("resize", updateMore);
  updateMore();

  // Al bajar: la barra toma sombra y una línea fina muestra cuánto falta de la página
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    nav.classList.toggle("is-scrolled", scrollY > 12);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if (!("IntersectionObserver" in window)) return;
  const setCurrent = id => {
    const link = byId.get(id);
    if (!link) return;   // secciones sin enlace propio (la historia) no cambian el resaltado
    links.forEach(a => a.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "true");
    current = link;
    if (!list.matches(":hover")) movePill(link);
    // En celular, desliza el menú (no la página) para que el enlace activo quede a la vista
    if (list.scrollWidth > list.clientWidth) {
      const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
      list.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };
  // Una franja en el centro de la pantalla decide qué sección está "activa"
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setCurrent(e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("header[id], section[id]").forEach(s => io.observe(s));
  // Al cambiar de idioma cambian los anchos de las palabras
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => requestAnimationFrame(() => movePill(current))));
}

/* ============ GUARDAR LA FECHA (calendario) ============ */
// Hora en UTC: 15:00 en Ecuador (UTC-5) = 20:00 UTC. El calendario de cada invitado la muestra en su hora local.
const CAL = { start: "20270109T200000Z", end: "20270110T040000Z", place: "Iglesia de La Dolorosa, Calle 10 de Agosto, Cotacachi, Imbabura, Ecuador" };

// Google Calendar no acepta alarmas por enlace: usa los avisos que el invitado tenga por defecto.
function updateGoogleCal() {
  const a = document.getElementById("cal-google");
  if (!a) return;
  a.href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${enc(tr("cal.title"))}&dates=${CAL.start}/${CAL.end}` +
    `&details=${enc(tr("cal.desc"))}&location=${enc(CAL.place)}&ctz=America/Guayaquil`;
}

// Archivo .ics (iPhone, Mac, Outlook): incluye alarma 7 días antes y 1 día antes.
function initCalendar() {
  const btn = document.getElementById("cal-ics");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const esc = s => s.replace(/\\/g, "\\\\").replace(/[,;]/g, m => "\\" + m);
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const alarm = (trigger, text) => ["BEGIN:VALARM", "ACTION:DISPLAY", `TRIGGER:${trigger}`, `DESCRIPTION:${esc(text)}`, "END:VALARM"];
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Leyla y Pablo//Boda//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:boda-leyla-pablo-20270109@leyla-pablo",
      `DTSTAMP:${stamp}`, `DTSTART:${CAL.start}`, `DTEND:${CAL.end}`,
      `SUMMARY:${esc(tr("cal.title"))}`,
      `DESCRIPTION:${esc(tr("cal.desc"))}`,
      `LOCATION:${esc(CAL.place)}`,
      ...alarm("-P7D", tr("cal.title")),
      ...alarm("-P1D", tr("cal.title")),
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: "boda-leyla-pablo.ics" });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
}

/* ============ HISTORIA: LÍNEA DE TIEMPO ============ */
// La línea se llena según lo que se ha leído, y el punto de cada año se marca al llegar a él.
function initTimeline() {
  const box = document.getElementById("timeline");
  if (!box) return;
  const fill = box.querySelector(".tl-progress span");
  const items = [...box.querySelectorAll(".tl-item")];
  let queued = false;
  const update = () => {
    queued = false;
    const mark = innerHeight * 0.6;   // altura de la pantalla donde "se lee"
    const r = box.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
    fill.style.transform = `scaleY(${p})`;
    items.forEach(it => it.classList.toggle("is-visible", it.getBoundingClientRect().top < mark));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  update();
}

/* ============ APARICIÓN SUAVE AL BAJAR ============ */
// Cada bloque aparece una sola vez, cuando entra en pantalla. Las rejillas muestran sus tarjetas una tras otra.
function initReveal() {
  const single = document.querySelectorAll(".mountains, .love-line, main .section > h2, main .section > .rule, main .section > p, main .section > .actions, .save-date, .rsvp-frame, .tl-item, .reel, .stack, .faq-list");
  const groups = document.querySelectorAll("#places, #restaurants, .cards.event, .cards.gifts");
  single.forEach(el => el.classList.add("reveal"));
  groups.forEach(el => el.classList.add("reveal-group"));
  const all = [...single, ...groups];
  if (!("IntersectionObserver" in window)) { all.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  all.forEach(el => io.observe(el));
}

/* ============ CARRETE DE FOTOS ============ */
// Avanza solo y sin fin. Al tocarlo, arrastrarlo o pasar el mouse encima se detiene;
// unos segundos después de soltarlo sigue desde donde quedó.
function initReel() {
  const reel = document.querySelector(".reel");
  const group = reel && reel.querySelector(".reel-group");
  if (!reel || !group) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let pos = 0, last = 0, expected = -1, idleUntil = 0, hovering = false, onScreen = true;
  const loopWidth = () => group.offsetWidth;                         // ancho de un grupo de fotos
  const speed = () => loopWidth() / (innerWidth <= 600 ? 40 : 50);  // una vuelta cada 40–50 s
  const hold = (ms = 1800) => { idleUntil = performance.now() + ms; };

  // Mantiene el bucle: al pasar de un grupo, vuelve al mismo punto del otro (no se nota el salto)
  const wrap = () => {
    const w = loopWidth();
    if (!w || reduce) return;
    if (reel.scrollLeft >= w) reel.scrollLeft -= w;
    else if (reel.scrollLeft <= 0) reel.scrollLeft += w;
  };

  const step = t => {
    const dt = last ? Math.min(64, t - last) : 0;
    last = t;
    if (!reduce && onScreen && !hovering && !dragging && t > idleUntil && !document.hidden) {
      pos += speed() * dt / 1000;
      const w = loopWidth();
      if (pos >= w) pos -= w;
      reel.scrollLeft = pos;
      expected = reel.scrollLeft;
    }
    requestAnimationFrame(step);
  };

  // Si el carrete se movió y no fue el script, fue el invitado: se respeta y se pausa
  reel.addEventListener("scroll", () => {
    if (Math.abs(reel.scrollLeft - expected) < 2) return;
    hold();
    wrap();
    pos = reel.scrollLeft;
  }, { passive: true });

  // Arrastrar con el mouse (en celular el dedo ya lo desliza solo)
  let dragging = false, startX = 0, startLeft = 0;
  reel.addEventListener("pointerdown", e => {
    hold();
    if (e.pointerType !== "mouse") return;
    dragging = true; startX = e.clientX; startLeft = reel.scrollLeft;
    reel.classList.add("is-dragging");
    reel.setPointerCapture(e.pointerId);
  });
  reel.addEventListener("pointermove", e => {
    if (!dragging) return;
    reel.scrollLeft = startLeft - (e.clientX - startX);
  });
  const release = () => { if (!dragging) return; dragging = false; reel.classList.remove("is-dragging"); hold(); };
  reel.addEventListener("pointerup", release);
  reel.addEventListener("pointercancel", release);
  reel.addEventListener("touchstart", () => hold(2500), { passive: true });
  reel.addEventListener("wheel", () => hold(), { passive: true });
  reel.addEventListener("mouseenter", () => { hovering = true; });
  reel.addEventListener("mouseleave", () => { hovering = false; hold(600); });

  // Fuera de la pantalla no se mueve (ahorra batería)
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(reel);
  requestAnimationFrame(step);
}

/* ============ SOBRE DE INVITACIÓN ============ */
// Se ve una vez por visita. Al tocar el sello: se abre, arranca la música y aparece la web.
function initEnvelope() {
  const root = document.documentElement;
  const screen = document.getElementById("envelope-screen");
  const btn = document.getElementById("envelope-open");
  if (!screen || !btn || !root.classList.contains("has-envelope")) return;

  // Mientras el sobre está cerrado, el resto de la página no recibe foco ni toques
  const behind = [...document.body.children].filter(el => el !== screen && el.tagName !== "SCRIPT");
  behind.forEach(el => { el.inert = true; });
  btn.focus({ preventScroll: true });

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let opened = false;
  btn.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    try { sessionStorage.setItem("envelopeOpened", "1"); } catch (e) {}
    startMusic();
    screen.classList.add("is-open");
    // Tiempo para ver la tarjeta salir del sobre; luego el sobre se desvanece
    setTimeout(() => {
      behind.forEach(el => { el.inert = false; });
      root.classList.add("env-done");
      screen.classList.add("is-leaving");
      const finish = () => {
        root.classList.remove("has-envelope");
        screen.remove();
        document.dispatchEvent(new Event("envelope:opened"));
      };
      setTimeout(finish, 480);
    }, reduce ? 150 : 1700);
  });
}


/* ============ DIBUJOS QUE AVANZAN CON EL DEDO ============ */
// Cada elemento .sdraw se dibuja según cuánto se ha bajado: bajar dibuja, subir borra.
// Sus trazos (path con pathLength="1") se reparten en el recorrido, uno tras otro.
// data-windows="0-.8,.5-.9" fija a mano el tramo de cada trazo. --photo (0→1) sirve para mostrar una foto al final.
function initScrollDraw() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = v => Math.max(0, Math.min(1, v));
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight, maxScroll = document.documentElement.scrollHeight - vh;
    document.querySelectorAll(".sdraw").forEach(el => {
      const r = el.getBoundingClientRect();
      if (el.dataset.sketch && r.top < vh * 2.2) ensureSketch(el);
      // Empieza cuando asoma por abajo; termina al llegar a un cuarto de la pantalla
      // (o antes, si la página se acaba y no puede subir tanto)
      const start = vh * 0.9;
      const lowestTop = r.top + scrollY - maxScroll;
      const endAt = +el.dataset.end || 0.3; // data-end: hasta dónde sube antes de terminar (más bajo = dura más)
      const end = Math.min(start - 80, Math.max(vh * endAt, lowestTop + 20));
      const prog = reduce ? 1 : clamp((start - r.top) / (start - end));
      if (el._p === prog) return; // nada cambió: no tocar cientos de trazos
      el._p = prog;
      const paths = el.querySelectorAll("path[pathLength]");
      const win = el.dataset.windows ? el.dataset.windows.split(",").map(w => w.split("-").map(Number)) : null;
      // data-span: en qué punto del recorrido queda el dibujo completo (1 = al final)
      const span = +el.dataset.span || 1;
      const n = paths.length, step = n > 1 ? (span - 0.45) / (n - 1) : 0;
      paths.forEach((path, i) => {
        const [a, b] = win && win[i] ? win[i] : [i * step, i * step + 0.45];
        path.style.strokeDashoffset = 1 - clamp((prog - a) / (b - a));
      });
      el.style.setProperty("--p", prog.toFixed(3));
      const fill = el.querySelector(".sk-fill"); // al final el dibujo se completa entero
      if (fill) fill.setAttribute("opacity", clamp((prog - 0.5) * 3.6).toFixed(3));
      el.style.setProperty("--photo", clamp((prog - 0.62) / 0.3).toFixed(3));
      el.classList.toggle("done", prog > 0.96);
      if (prog > 0.9) el.classList.add("shown"); else if (prog < 0.35) el.classList.remove("shown");
    });
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  // Carga el dibujo de una foto una sola vez (y lo reutiliza al cambiar de idioma)
  const sketchData = {};
  function ensureSketch(el) {
    if (el.dataset.loading || el.querySelector(".tour-sketch")) return;
    const name = el.dataset.sketch;
    el.dataset.loading = "1";
    if (!sketchData[name]) sketchData[name] = fetch(`img/trazos/${name}.json`).then(r => r.json());
    sketchData[name].then(k => {
      delete el.dataset.loading;
      if (el.querySelector(".tour-sketch")) return;
      const [w, h] = k.wh, id = "sk-" + name;
      el.insertAdjacentHTML("beforeend", `<svg class="tour-sketch" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">` +
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><g class="sk-lines" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round">` +
        k.d.map(d => `<path pathLength="1" d="${d}"/>`).join("") +
        `</g><rect class="sk-fill" fill="#fff" opacity="0" width="${w}" height="${h}"/></mask>` +
        `<image href="img/trazos/${name}-lapiz.jpg" width="${w}" height="${h}" preserveAspectRatio="none" mask="url(#${id})"/></svg>`);
      el._p = undefined;
      ask();
    }).catch(() => { delete el.dataset.loading; el.classList.remove("sdraw"); }); // sin dibujo: se ve la foto
  }
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  document.addEventListener("lang:changed", ask);
  update();
}

/* ============ AVISO DE LA ÚLTIMA SEMANA ============ */
// Entre 7 días antes y la hora de la ceremonia, al entrar aparece un aviso (una vez por visita).
// Para verlo en cualquier fecha: abre la web con ?recordatorio al final (ej. tusitio.com/?recordatorio).
let reminderKey = null, reminderDays = 0;

// Escribe los textos. Cada palabra va en su propio <span> con un retraso, para que aparezcan
// una tras otra como tinta que se asienta en el papel.
function renderReminder() {
  const title = document.getElementById("reminder-title");
  const box = document.getElementById("rem-text");
  const sign = document.getElementById("rem-sign");
  if (!title || !box || !reminderKey) return;
  title.textContent = tr(reminderKey).replace("{n}", reminderDays);
  title.style.setProperty("--d", "700ms");
  let t = 1900;                                  // los párrafos empiezan cuando el título ya se escribió
  const esc = w => w.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  box.innerHTML = ["rem.p1", "rem.p2", "rem.p3"].map(k => "<p>" + tr(k).split(" ").map(w => {
    const span = `<span class="ink-w" style="--d:${t}ms">${esc(w)}</span>`;
    t += 55;
    return span;
  }).join(" ") + "</p>").join("");
  const card = document.querySelector(".reminder-card");
  card.style.setProperty("--after-text", t + "ms");
  sign.textContent = tr("rem.sign");
  sign.style.setProperty("--d", (t + 700) + "ms");
}

function initReminder() {
  const dlg = document.getElementById("reminder");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const preview = new URLSearchParams(location.search).has("recordatorio");
  const diff = new Date(CONFIG.weddingDate).getTime() - Date.now();
  const week = 7 * 86400000;
  if (!preview) {
    if (diff <= 0 || diff > week) return;
    try { if (sessionStorage.getItem("reminderSeen")) return; } catch (e) {}
  }

  // Días de calendario que faltan, contados en hora de Ecuador
  const ecDay = t => Math.floor((t - 5 * 3600000) / 86400000);
  reminderDays = ecDay(new Date(CONFIG.weddingDate).getTime()) - ecDay(Date.now());
  if (preview && (reminderDays > 7 || reminderDays < 0)) reminderDays = 7;
  reminderKey = reminderDays >= 7 ? "rem.week" : reminderDays === 1 ? "rem.tomorrow" : reminderDays <= 0 ? "rem.today" : "rem.days";

  // Cada trazo del dibujo empieza un poco después del anterior
  dlg.querySelectorAll(".rem-sketch path").forEach((p, i) => p.style.setProperty("--i", i));
  renderReminder();

  const close = () => {
    dlg.classList.remove("is-open");
    const done = () => { dlg.close(); dlg.classList.remove("play"); dlg.removeEventListener("transitionend", done); };
    dlg.addEventListener("transitionend", done);
    setTimeout(done, 350);   // por si el navegador no dispara transitionend
  };
  document.getElementById("reminder-close").addEventListener("click", close);
  document.getElementById("reminder-go").addEventListener("click", close);
  // Al cambiar de idioma dentro del aviso, el texto nuevo aparece enseguida (sin repetir la tinta lenta)
  dlg.querySelectorAll(".rem-lang button").forEach(b => b.addEventListener("click", () => dlg.classList.add("relang")));
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });   // tecla Esc
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });  // tocar fuera

  // Pequeña pausa para que primero se vea la portada; luego entra el aviso y empiezan los trazos
  const show = delay => setTimeout(() => {
    dlg.classList.add("play");
    dlg.showModal();
    dlg.querySelector(".reminder-card").scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add("is-open")));
    try { sessionStorage.setItem("reminderSeen", "1"); } catch (e) {}
  }, delay);
  if (document.documentElement.classList.contains("has-envelope")) {
    document.addEventListener("envelope:opened", () => show(500), { once: true });
  } else {
    show(900);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLang();
  initEnvelope();
  initTimeline();
  initReel();
  initReveal();
  initScrollDraw();
  initCountdown();
  initCopy();
  initMusic();
  initNav();
  initCalendar();
  initReminder();
});
