// Contenido editable de la landing. Cambia aquí precios, textos y datos sin tocar los componentes.

export const WHATSAPP = "51950874416";
export const TIKTOK = "https://www.tiktok.com/@innovatedesign5";
export const wa = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const HORARIO = "Lunes a viernes, de 9 a. m. a 5 p. m.";

export const precios = {
  invitaciones: [
    {
      tag: "Clásica", titulo: "Invitación animada", sub: "Tus fotos, letras animadas y música.", precio: "90",
      items: ["Diseño con tus colores", "Datos completos del evento", "2 rondas de cambios", "Lista en 1 día hábil"],
      cta: "Pedir la mía", msg: "Hola, quiero la invitación animada", top: false,
    },
    {
      tag: "Premium", titulo: "Invitación de cine", sub: "Escenas creadas con IA solo para tu evento.", precio: "250",
      items: ["Escenas de cine exclusivas", "Su nombre detrás de ella", "Letras en oro y cierre con monograma", "2 rondas de cambios", "Lista en 1 día hábil"],
      cta: "Pedir la mía", msg: "Hola, quiero la invitación de cine", top: true,
    },
  ],
  webs: [
    {
      tag: "Emprendedores", titulo: "Landing page", sub: "Tu negocio en una página que vende.", precio: "650",
      items: ["Diseño a tu medida", "Celular y computadora", "WhatsApp, ubicación y servicios", "Hasta 10 correcciones", "Lista en 3 días hábiles"],
      cta: "Cotizar", msg: "Hola, quiero una landing page", top: false,
    },
    {
      tag: "Empresas", titulo: "Web corporativa", sub: "Varias secciones para mostrar todo tu negocio.", precio: "1200",
      items: ["Hasta 5 secciones", "Diseño personalizado", "Preparada para Google", "Hasta 10 correcciones", "Lista en 1 semana"],
      cta: "Cotizar", msg: "Hola, quiero una web corporativa", top: true,
    },
  ],
};

export const preguntas = [
  { q: "¿Cómo la reciben mis invitados?", r: "Te entrego el video listo para enviarlo por WhatsApp o subirlo a tus redes. Se abre en cualquier celular, sin instalar nada. 📲" },
  { q: "¿Qué datos necesitas?", r: "Te envío un formulario corto: para invitaciones, nombre, fecha, hora, lugar, estilo y fotos; para webs, la información de tu negocio. 📝" },
  { q: "¿En cuánto tiempo está lista?", r: "Invitación: 1 día hábil. Landing page: 3 días hábiles. Web corporativa: 1 semana. Se cuenta desde que recibo tus datos y el adelanto. ⏱️" },
  { q: "¿Puedo usar mis fotos?", r: "¡Sí! Me envías tus fotos y las uso en el diseño. 📸" },
  { q: "¿Cuántos cambios incluye?", r: "Invitaciones: 2 rondas de cambios en textos, datos, música y colores. Webs: hasta 10 correcciones de textos, fotos y colores. Escenas o secciones nuevas se cotizan aparte." },
  { q: "¿Cómo se paga?", r: "50% de adelanto para empezar y 50% al entregar. Por Yape, o por PayPal si estás en el extranjero. 💳" },
  { q: "¿La web incluye dominio?", r: "El dominio y el hosting se pagan aparte. Te recomiendo comprar el dominio a tu nombre y yo te ayudo a configurarlo. 🌐" },
];

export const invitaciones = [
  {
    etiqueta: "Invitación XV · De cine", titulo: "“Isabella”", subtitulo: "noche de gala",
    texto: "Un salón de palacio, la tiara, el vestido y su nombre en oro. Dale play con sonido.",
    video: "/assets/video/xv-isabella.mp4", poster: "/assets/img/xv-poster.jpg", alt: "Invitación XV de ejemplo, Isabella",
    msg: "Hola, quiero una invitación como la de Isabella",
  },
  {
    etiqueta: "Cumpleaños · Animada", titulo: "“Mateo cumple 5”", subtitulo: "fiesta de dinosaurios",
    texto: "Un huevo que se rompe, un dino que nace y un 5 gigante que hace temblar la pantalla. Dale play con sonido.",
    video: "/assets/video/cumple-dino.mp4", poster: "/assets/img/cumple-dino-poster.jpg", alt: "Invitación de cumpleaños infantil de ejemplo, dinosaurios",
    msg: "Hola, quiero una invitación de cumpleaños como la de dinosaurios",
  },
  {
    etiqueta: "Boda · De cine", titulo: "“Lucía & Martín”", subtitulo: "atardecer en la hacienda",
    texto: "Anillos al atardecer, un camino de faroles y la fecha en oro. Un tráiler de cine para anunciar su boda. Dale play con sonido.",
    video: "/assets/video/trailer-boda.mp4", poster: "/assets/img/trailer-boda-poster.jpg", alt: "Tráiler de invitación de boda de ejemplo, Lucía y Martín",
    msg: "Hola, quiero una invitación de boda como la de Lucía y Martín",
  },
];

export const portafolio = [
  { tipo: "web", nombre: "Dulce Maña · Pastelería", desc: "Arma tu torta paso a paso y canasta de pedido", url: "https://pasteleria-dulce.netlify.app", img: "/assets/img/demopasteleria.jpg", alt: "Página web de ejemplo para una pastelería" },
  { tipo: "web", nombre: "Bellette · Estética", desc: "Reservas de citas y servicios", url: "https://demopaginaestetica.netlify.app", img: "/assets/img/demopaginaestetica.jpg", alt: "Página web de ejemplo para un centro de estética" },
  { tipo: "web", nombre: "Celestia · Zapatos", desc: "Catálogo y colección", url: "https://demopaginazapatos.netlify.app", img: "/assets/img/demopaginazapatos.jpg", alt: "Página web de ejemplo para una tienda de zapatos" },
  { tipo: "web", nombre: "TitaniumFit · Gimnasio", desc: "Planes, horarios y contacto", url: "https://demopaginagym.netlify.app", img: "/assets/img/demo-gym.jpg", alt: "Página web de ejemplo para un gimnasio" },
  // Restaurante pendiente: cambiar sus fotos con marca de agua de Freepik antes de mostrarlo.
];

export const PASOS = [
  { t: "Me cuentas tu idea", d: "Nombre, fecha, lugar, colores y estilo, o lo que necesita tu negocio." },
  { t: "Apruebas el diseño", d: "Te muestro la propuesta y la ajustamos hasta que te encante." },
  { t: "La recibes lista", d: "Tu invitación para compartir o tu página publicada en internet." },
];

export const chatProceso = [
  { yo: true, paso: 1, t: "¡Hola! Quiero una invitación para los XV de mi hija 💛", h: "10:02" },
  { yo: true, paso: 1, t: "Es el 18 de abril en el Salón Imperial. Le encanta el dorado ✨", h: "10:02" },
  { yo: false, paso: 1, t: "¡Hola! Con gusto 😊 ¿Cómo se llama la quinceañera?", h: "10:04" },
  { yo: true, paso: 1, t: "Isabella", h: "10:05" },
  { yo: false, paso: 2, t: "Aquí tienes la primera propuesta 👇", h: "16:30" },
  { yo: false, paso: 2, foto: "/assets/img/xv-poster.jpg", t: "Boceto · Estilo Palacio dorado", h: "16:30" },
  { yo: true, paso: 2, t: "¡Me encanta! Solo cambiemos la hora a las 8 p. m. 😍", h: "16:41" },
  { yo: false, paso: 3, foto: "/assets/img/hero-xv-poster.jpg", play: true, t: "Invitación final · 0:41", h: "11:15" },
  { yo: false, paso: 3, t: "¡Lista para compartir! 🎉", h: "11:15" },
  { yo: true, paso: 3, t: "Ya la mandé a toda la familia 🙌", h: "11:20" },
];
