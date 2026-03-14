/**
 * FLOREA BLOOMART — Product Database
 * Simulated JSON data for 12 eternal flower arrangements
 * Categories: Cúpulas | Ramos | Cajas
 */

const PRODUCTS = [
  // ─── CÚPULAS ────────────────────────────────────────────────
  {
    id: 1,
    nombre: "Rose Gold Eternal Dome",
    categoria: "Cúpulas",
    precio: 249000,
    moneda: "COP",
    imagen: "assets/images/cupula-rose-gold.jpg",   // ← PON AQUÍ EL NOMBRE DE TU FOTO
    emoji: "🌹",                                    // ← se usa solo si no hay imagen
    gradiente: "linear-gradient(135deg, #fde8e8, #f5c6c0)",
    badge: "Bestseller",
    badgeType: "new",
    descripcion: "Una rosa etérea en tonos rose gold, custodiada bajo una cúpula de cristal soplado a mano. Cada pétalo cuenta la historia de alguien que merece lo extraordinario. Regalas más que una flor —regalas una promesa de permanencia.",
    descripcionCorta: "Cúpula de cristal con rosa rose gold preservada. Elegancia atemporal para los que amas."
  },
  {
    id: 2,
    nombre: "Black Velvet Dome Collection",
    categoria: "Cúpulas",
    precio: 285000,
    moneda: "COP",
    imagen: "assets/images/cupula-black-velvet.jpg",
    emoji: "🖤",
    gradiente: "linear-gradient(135deg, #2c2c2c, #4a4a4a)",
    badge: "Exclusivo",
    badgeType: "sale",
    descripcion: "Oscuridad que seduce. Rosas en negro profundo bajo una campana de vidrio con base de mármol negro italiano. Para quienes buscan lo sublime en la diferencia. Una obra de arte que redefine el concepto del regalo perfecto.",
    descripcionCorta: "Rosas negras bajo cúpula de cristal con base mármol. Para quienes eligen lo extraordinario."
  },
  {
    id: 3,
    nombre: "Crystal Aurora Dome",
    categoria: "Cúpulas",
    precio: 320000,
    moneda: "COP",
    imagen: "assets/images/cupula-aurora.jpg",
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #e8f4f8, #b8d4e8)",
    badge: "Nuevo",
    badgeType: "new",
    descripcion: "Rosas blancas con destellos nacarados que capturan la magia de la aurora boreal. Cada pieza es única —como el momento especial que merece ser inmortalizado bajo el cristal más puro. Iluminación LED incluida para noches mágicas.",
    descripcionCorta: "Rosas blancas nacaradas con luz LED. La aurora boreal en tu hogar."
  },
  {
    id: 4,
    nombre: "Golden Hour Single Dome",
    categoria: "Cúpulas",
    precio: 189000,
    moneda: "COP",
    imagen: "assets/images/cupula-golden.jpg",
    emoji: "🌟",
    gradiente: "linear-gradient(135deg, #fef9e7, #f9d04a)",
    badge: null,
    badgeType: null,
    descripcion: "Una rosa amarilla dorada que captura el instante más mágico del día: la hora dorada. Bajo una cúpula de borosilicato, esta pieza íntima y poderosa es el recordatorio diario de que cada momento es un tesoro que merece preservarse.",
    descripcionCorta: "Rosa amarilla dorada en cúpula de borosilicato. Un tesoro para cada día."
  },

  // ─── RAMOS ──────────────────────────────────────────────────
  {
    id: 5,
    nombre: "Bouquet Blush Eternel",
    categoria: "Ramos",
    precio: 195000,
    moneda: "COP",
    imagen: "assets/images/ramo-blush.jpg",
    emoji: "💐",
    gradiente: "linear-gradient(135deg, #fde8ec, #f5b8c4)",
    badge: "Popular",
    badgeType: "new",
    descripcion: "Doce rosas en degradé de rosa pálido a fucsia suave, envueltas en papel satinado color champagne. Este ramo no se marchita —se convierte en el recuerdo más bello de una habitación. Para aniversarios, pedidas de mano, y momentos que merecen ser eternos.",
    descripcionCorta: "Doce rosas degradé en tonos blush. El ramo que no se marchita jamás."
  },
  {
    id: 6,
    nombre: "Scarlet Passion Bouquet",
    categoria: "Ramos",
    precio: 210000,
    moneda: "COP",
    imagen: "assets/images/ramo-scarlet.jpg",
    emoji: "❤️",
    gradiente: "linear-gradient(135deg, #fde8e8, #e53e3e)",
    badge: null,
    badgeType: null,
    descripcion: "Pasión encarnada en 15 rosas rojas eternas de tallo largo. Cada pétalo conserva la intensidad del rojo más puro, listo para hablar por ti cuando las palabras no alcanzan. Elegido por miles para San Valentín y aniversarios de bodas.",
    descripcionCorta: "15 rosas rojas de tallo largo para declarar amor eterno sin palabras."
  },
  {
    id: 7,
    nombre: "Lavender Dream Ramo",
    categoria: "Ramos",
    precio: 225000,
    moneda: "COP",
    imagen: "assets/images/ramo-lavender.jpg",
    emoji: "💜",
    gradiente: "linear-gradient(135deg, #f5e6fa, #c084fc)",
    badge: "Nuevo",
    badgeType: "new",
    descripcion: "Un sueño lila materializado en rosas de lavanda y lilas naturales preservadas. Evoca calma, misterio y sofisticación en cada pétalo. Presentado en envoltorio de seda orgánica con cinta dorada. El regalo que eleva cualquier espacio.",
    descripcionCorta: "Rosas lavanda y lilas preservadas. Calma y sofisticación en un solo ramo."
  },
  {
    id: 8,
    nombre: "White Gardenia Bouquet",
    categoria: "Ramos",
    precio: 235000,
    moneda: "COP",
    imagen: "assets/images/ramo-gardenia.jpg",
    emoji: "🤍",
    gradiente: "linear-gradient(135deg, #f8f8f8, #e8e8e8)",
    badge: null,
    badgeType: null,
    descripcion: "Pureza absoluta. Rosas blancas con acabado gardenia, envueltas en papel kraft natural y cinta de yute premium. Un clásico imperecedero que habla de elegancia discreta y amor sincero. Ideal para bodas, bautizos y celebraciones íntimas.",
    descripcionCorta: "Rosas blancas con acabado gardenia. Pureza y elegancia para momentos únicos."
  },

  // ─── CAJAS ──────────────────────────────────────────────────
  {
    id: 9,
    nombre: "Obsidian Luxury Box",
    categoria: "Cajas",
    precio: 345000,
    moneda: "COP",
    imagen: "assets/images/caja-obsidian.jpg",
    emoji: "🖤",
    gradiente: "linear-gradient(135deg, #1a1a2e, #16213e)",
    badge: "Premium",
    badgeType: "sale",
    descripcion: "Una caja de terciopelo negro que guarda veinte rosas rojas eternas. Al abrir esta obra de arte, el tiempo parece detenerse. Presentación de lujo con interior de seda champagne, placa de mensaje personalizable grabada y packaging de regalo incluido.",
    descripcionCorta: "20 rosas rojas en caja terciopelo negro. Lujo absoluto en cada detalle."
  },
  {
    id: 10,
    nombre: "Rose Quartz Gift Box",
    categoria: "Cajas",
    precio: 295000,
    moneda: "COP",
    imagen: "assets/images/caja-rose-quartz.jpg",
    emoji: "💗",
    gradiente: "linear-gradient(135deg, #fce4ec, #f8bbd0)",
    badge: "Bestseller",
    badgeType: "new",
    descripcion: "Una caja rosa cuarzo que contiene quince rosas en tonos de rosa pastel. El regalo perfecto para celebrar el amor de una madre, una amistad de décadas o un nuevo comienzo. El packaging ha ganado el corazón de nuestras clientas más exigentes.",
    descripcionCorta: "15 rosas pastel en caja rosa cuarzo. El regalo que toda mujer desea."
  },
  {
    id: 11,
    nombre: "Gold Edition Hexagon Box",
    categoria: "Cajas",
    precio: 380000,
    moneda: "COP",
    imagen: "assets/images/caja-gold-hexagon.jpg",
    emoji: "🏆",
    gradiente: "linear-gradient(135deg, #fef3c7, #d97706)",
    badge: "Edición Limitada",
    badgeType: "sale",
    descripcion: "Una caja hexagonal dorada de edición limitada que alberga veinticuatro rosas en degradé champagne a dorado. Diseñada para esos momentos que van más allá de lo ordinario —aniversarios de 10 años, jubilaciones, o simplemente para quien se merece lo mejor del mundo.",
    descripcionCorta: "24 rosas doradas en caja hexagonal edición limitada. Para los momentos extraordinarios."
  },
  {
    id: 12,
    nombre: "Emerald Forest Box",
    categoria: "Cajas",
    precio: 260000,
    moneda: "COP",
    imagen: "assets/images/caja-emerald.jpg",
    emoji: "💚",
    gradiente: "linear-gradient(135deg, #d1fae5, #059669)",
    badge: "Eco-Friendly",
    badgeType: "new",
    descripcion: "Rosas en tonos verde esmeralda y menta, presentadas en una caja de bambú sostenible. Para quienes aman la naturaleza tanto como la elegancia. Cada caja planta un árbol en Colombia. Belleza responsable que llega directo al corazón.",
    descripcionCorta: "Rosas verdes en caja de bambú sostenible. Cada compra planta un árbol."
  }
];

// Formatter helper — exported for main.js
const formatPrice = (price, currency = "COP") => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
