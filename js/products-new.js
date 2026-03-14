/**
 * Florea Bloomart — Extended Product Database
 * 100 productos: flores listón, limpiapipas, velas aromáticas, ramos listón, ramos limpiapipas
 * + Bouquet Builder data (flores individuales + accesorios)
 */

// ─── FLORES DE LISTÓN (20 variedades) ────────────────────────────────────────
const FLORES_LISTON = [
  {
    id: 'l01', nombre: 'Rosa de Listón Carmesí', color: 'Carmesí', precio: 8900,
    imagen: 'assets/images/liston/liston-carmesi.jpg', hex: '#DC143C',
    descripcion: 'Rosa artesanal de cinta satinada en rojo carmesí intenso. Símbolo del amor apasionado, perfecta para detalles románticos.',
    tags: ['Romántica', 'Clásica', 'Handmade'], destacado: false
  },
  {
    id: 'l02', nombre: 'Rosa de Listón Fucsia', color: 'Fucsia', precio: 8900,
    imagen: 'assets/images/liston/liston-fucsia.jpg', hex: '#FF0090',
    descripcion: 'Vibrante y alegre rosa en fucsia brillante. Perfecta para cumpleaños y regalos llenos de energía y color.',
    tags: ['Vibrante', 'Festiva', 'Handmade'], destacado: false
  },
  {
    id: 'l03', nombre: 'Rosa de Listón Salmón', color: 'Salmón', precio: 8900,
    imagen: 'assets/images/liston/liston-salmon.jpg', hex: '#FA8072',
    descripcion: 'Tono salmón cálido y delicado, evoca romanticismo suave. Ideal para bodas y celebraciones íntimas.',
    tags: ['Suave', 'Elegante', 'Romántica'], destacado: false
  },
  {
    id: 'l04', nombre: 'Rosa de Listón Verde Esmeralda', color: 'Verde Esmeralda', precio: 9500,
    imagen: 'assets/images/liston/liston-verde-esmeralda.jpg', hex: '#50C878',
    descripcion: 'Rara y exquisita rosa en verde esmeralda profundo. Única y moderna, ideal para amantes de lo diferente.',
    tags: ['Única', 'Premium', 'Moderna'], destacado: true
  },
  {
    id: 'l05', nombre: 'Rosa de Listón Negro Elegante', color: 'Negro', precio: 9500,
    imagen: 'assets/images/liston/liston-negro.jpg', hex: '#1a1a1a',
    descripcion: 'Rosa negra de satén mate, elegancia oscura y misteriosa. El detalle perfecto para un regalo impactante y sofisticado.',
    tags: ['Lujosa', 'Misteriosa', 'Sofisticada'], destacado: true
  },
  {
    id: 'l06', nombre: 'Rosa de Listón Turquesa', color: 'Turquesa', precio: 8900,
    imagen: 'assets/images/liston/liston-turquesa.jpg', hex: '#40E0D0',
    descripcion: 'Fresca y tropical rosa en turquesa brillante. Evoca las playas del Caribe colombiano con su color único.',
    tags: ['Tropical', 'Fresca', 'Única'], destacado: false
  },
  {
    id: 'l07', nombre: 'Rosa de Listón Vino Tinto', color: 'Vino Tinto', precio: 9500,
    imagen: 'assets/images/liston/liston-vino-tinto.jpg', hex: '#722F37',
    descripcion: 'Profundo tono vino tinto con pétals de satén de lujo. Elegancia atemporal para ocasiones especiales.',
    tags: ['Lujosa', 'Intensa', 'Premium'], destacado: false
  },
  {
    id: 'l08', nombre: 'Rosa de Listón Naranja', color: 'Naranja', precio: 8900,
    imagen: 'assets/images/liston/liston-naranja.jpg', hex: '#FF7700',
    descripcion: 'Cálida y radiante rosa naranja que trae alegría y energía. Perfecta para sorprender con un toque de sol.',
    tags: ['Alegre', 'Cálida', 'Handmade'], destacado: false
  },
  {
    id: 'l09', nombre: 'Rosa de Listón Lila', color: 'Lila', precio: 8900,
    imagen: 'assets/images/liston/liston-lila.jpg', hex: '#C8A2C8',
    descripcion: 'Delicada rosa en lila suave, evocan sueños y romanticismo. Perfecta para regalar a personas especiales.',
    tags: ['Suave', 'Romántica', 'Onírica'], destacado: false
  },
  {
    id: 'l10', nombre: 'Rosa de Listón Plateada', color: 'Plateada', precio: 11000,
    imagen: 'assets/images/liston/liston-plateada.jpg', hex: '#C0C0C0',
    descripcion: 'Rosa metálica de listón plateado brillante, con efecto espejo. Un detalle de lujo y modernidad inigualable.',
    tags: ['Metálica', 'Lujosa', 'Moderna'], destacado: true
  },
  {
    id: 'l11', nombre: 'Rosa de Listón Amarillo Limón', color: 'Amarillo Limón', precio: 8900,
    imagen: 'assets/images/liston/liston-amarillo-limon.jpg', hex: '#FFF44F',
    descripcion: 'Vibrante amarillo limón que ilumina cualquier espacio. Símbolo de alegría, amistad y buena energía.',
    tags: ['Alegre', 'Solar', 'Amistad'], destacado: false
  },
  {
    id: 'l12', nombre: 'Rosa de Listón Arcoíris', color: 'Multicolor', precio: 12000,
    imagen: 'assets/images/liston/liston-arcoiris.jpg', hex: 'linear-gradient(#f00,#ff7700,#ff0,#0f0,#00f,#8b00ff)',
    descripcion: 'Espectacular rosa hecha con todos los colores del arcoíris. Una obra de arte artesanal que combina magia y color.',
    tags: ['Mágica', 'Colorida', 'Especial'], destacado: true
  },
  {
    id: 'l13', nombre: 'Rosa de Listón Coral', color: 'Coral', precio: 8900,
    imagen: 'assets/images/liston/liston-coral.jpg', hex: '#FF6B6B',
    descripcion: 'Tono coral cálido entre rosa y naranja, perfecto para primavera y verano. Fresca y llena de vida.',
    tags: ['Primaveral', 'Cálida', 'Viva'], destacado: false
  },
  {
    id: 'l14', nombre: 'Rosa de Listón Azul Cielo', color: 'Azul Cielo', precio: 8900,
    imagen: 'assets/images/liston/liston-azul-cielo.jpg', hex: '#87CEEB',
    descripcion: 'Suave azul cielo que evoca la calma y la serenidad. Perfecta para regalar tranquilidad y paz.',
    tags: ['Serena', 'Suave', 'Baby shower'], destacado: false
  },
  {
    id: 'l15', nombre: 'Rosa de Listón Menta', color: 'Menta', precio: 8900,
    imagen: 'assets/images/liston/liston-menta.jpg', hex: '#98FF98',
    descripcion: 'Fresca y delicada rosa en verde menta pastel. Moderna y versátil, ideal para decoración y regalos.',
    tags: ['Fresca', 'Moderna', 'Pastel'], destacado: false
  },
  {
    id: 'l16', nombre: 'Rosa de Listón Beige Piel', color: 'Beige', precio: 8900,
    imagen: 'assets/images/liston/liston-beige.jpg', hex: '#D4A574',
    descripcion: 'Elegante tono beige piel cálido y neutral. Atemporal y sofisticado, combina con cualquier decoración.',
    tags: ['Neutral', 'Elegante', 'Atemporal'], destacado: false
  },
  {
    id: 'l17', nombre: 'Rosa de Listón Lavanda', color: 'Lavanda', precio: 8900,
    imagen: 'assets/images/liston/liston-lavanda.jpg', hex: '#967BB6',
    descripcion: 'Lavanda aromática en seda, evocan campos de Provenza. Símbolo de calma, espiritualidad y bienestar.',
    tags: ['Relajante', 'Espiritual', 'Romántica'], destacado: false
  },
  {
    id: 'l18', nombre: 'Rosa de Listón Durazno', color: 'Durazno', precio: 8900,
    imagen: 'assets/images/liston/liston-durazno.jpg', hex: '#FFCBA4',
    descripcion: 'Suave durazno melocotón, el color más dulce y femenino. Perfecta para baby showers y cumpleaños.',
    tags: ['Dulce', 'Femenina', 'Baby shower'], destacado: false
  },
  {
    id: 'l19', nombre: 'Rosa de Listón Magenta', color: 'Magenta', precio: 9500,
    imagen: 'assets/images/liston/liston-magenta.jpg', hex: '#FF00FF',
    descripcion: 'Impactante magenta brillante que no pasa desapercibido. Para quienes quieren un regalo que llame la atención.',
    tags: ['Impactante', 'Vibrante', 'Premium'], destacado: false
  },
  {
    id: 'l20', nombre: 'Rosa de Listón Bicolor Rosa-Blanco', color: 'Rosa Bebé / Blanco', precio: 10500,
    imagen: 'assets/images/liston/liston-rosa-bebe.jpg', hex: '#FFB6C1',
    descripcion: 'Hermosa combinación bicolor de rosa bebé y blanco. Efecto degradado único artesanal, ideal para bodas y baby showers.',
    tags: ['Bicolor', 'Especial', 'Boda'], destacado: true
  },
];

// ─── FLORES DE LIMPIAPIPAS (20 variedades) ────────────────────────────────────
const FLORES_LIMPIAPIPAS = [
  {
    id: 'p01', nombre: 'Flor de Limpiapipas Azul Marino', color: 'Azul Marino', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-azul-marino.jpg', hex: '#003153',
    descripcion: 'Flor de chenille en azul marino profundo con centro amarillo. Clásica y sofisticada, perfecta para ocasiones formales.',
    tags: ['Clásica', 'Formal', 'Única']
  },
  {
    id: 'p02', nombre: 'Flor de Limpiapipas Naranja', color: 'Naranja', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-naranja.jpg', hex: '#FF7700',
    descripcion: 'Explosiva flor naranja que irradia energía y alegría. Perfecta para cumpleaños y celebraciones vibrantes.',
    tags: ['Energética', 'Alegre', 'Cumpleaños']
  },
  {
    id: 'p03', nombre: 'Flor de Limpiapipas Blanca', color: 'Blanco', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-blanca.jpg', hex: '#F8F8FF',
    descripcion: 'Pura y delicada flor blanca con centro de perla amarilla. Simboliza pureza e inocencia, ideal para bodas.',
    tags: ['Pura', 'Elegante', 'Boda']
  },
  {
    id: 'p04', nombre: 'Flor de Limpiapipas Verde', color: 'Verde', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-verde.jpg', hex: '#228B22',
    descripcion: 'Verde naturaleza que evoca bosques y frescura. Símbolo de esperanza y crecimiento, única en su género.',
    tags: ['Natural', 'Fresca', 'Única']
  },
  {
    id: 'p05', nombre: 'Flor de Limpiapipas Fucsia', color: 'Fucsia', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-fucsia.jpg', hex: '#FF0090',
    descripcion: 'Radiante fucsia con centro dorado brillante. Para las amantes del color y la alegría desbordante.',
    tags: ['Radiante', 'Festiva', 'Llamativa']
  },
  {
    id: 'p06', nombre: 'Flor de Limpiapipas Turquesa', color: 'Turquesa', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-turquesa.jpg', hex: '#40E0D0',
    descripcion: 'Fresca flor turquesa tropical, evoca playas paradisíacas. Perfecta para decoración temática playa y verano.',
    tags: ['Tropical', 'Veraniega', 'Playera']
  },
  {
    id: 'p07', nombre: 'Flor de Limpiapipas Morada Oscura', color: 'Morado Oscuro', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-morada-oscura.jpg', hex: '#4B0082',
    descripcion: 'Profundo morado índigo con textura suave y misteriosa. Para personalidades únicas y apasionadas.',
    tags: ['Misteriosa', 'Profunda', 'Única']
  },
  {
    id: 'p08', nombre: 'Flor de Limpiapipas Dorada', color: 'Dorado', precio: 8000,
    imagen: 'assets/images/limpiapipas/limpiapipas-dorada.jpg', hex: '#FFD700',
    descripcion: 'Brillante flor de chenille dorado metalizado. El máximo lujo en flores de limpiapipas, para ocasiones especiales.',
    tags: ['Dorada', 'Lujosa', 'Metálica'], destacado: true
  },
  {
    id: 'p09', nombre: 'Flor de Limpiapipas Salmón Coral', color: 'Salmón Coral', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-salmon-coral.jpg', hex: '#FA8072',
    descripcion: 'Cálida y luminosa flor salmón con toque coral. Femenina y delicada, perfecta para regalar con ternura.',
    tags: ['Cálida', 'Femenina', 'Delicada']
  },
  {
    id: 'p10', nombre: 'Flor de Limpiapipas Multicolor Tropical', color: 'Tropical', precio: 8500,
    imagen: 'assets/images/limpiapipas/limpiapipas-multicolor.jpg', hex: '#FF6347',
    descripcion: 'Explosión de colores tropicales en una sola flor. Rosa, naranja, amarillo y verde en combinación festiva única.',
    tags: ['Multicolor', 'Festiva', 'Tropical'], destacado: true
  },
  {
    id: 'p11', nombre: 'Flor de Limpiapipas Plateada Brillante', color: 'Plateado', precio: 8000,
    imagen: 'assets/images/limpiapipas/limpiapipas-plateada.jpg', hex: '#C0C0C0',
    descripcion: 'Flor metálica plateada con efecto brillante tipo estrella. Perfecta para eventos de gala y decoraciones modernas.',
    tags: ['Plateada', 'Brillante', 'Gala'], destacado: true
  },
  {
    id: 'p12', nombre: 'Flor de Limpiapipas Lila Pastel', color: 'Lila Pastel', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-lila-pastel.jpg', hex: '#DDA0DD',
    descripcion: 'Delicada y soñadora flor lila pastel. Suave y romántica, ideal para decoraciones primaverales y baby showers.',
    tags: ['Pastel', 'Soñadora', 'Primaveral']
  },
  {
    id: 'p13', nombre: 'Flor de Limpiapipas Vino Burdeos', color: 'Burdeos', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-vino-burdeos.jpg', hex: '#800020',
    descripcion: 'Sofisticada flor en vino burdeos con textura velvet. Elegante y poderosa, para regalar con clase y distinción.',
    tags: ['Sofisticada', 'Elegante', 'Premium']
  },
  {
    id: 'p14', nombre: 'Flor de Limpiapipas Girasol Grande', color: 'Amarillo', precio: 7500,
    imagen: 'assets/images/limpiapipas/limpiapipas-girasol-grande.jpg', hex: '#FFD700',
    descripcion: 'Gran girasol de limpiapipas con pétalos dorados y centro café. Símbolo de felicidad y rayos de sol permanentes.',
    tags: ['Girasol', 'Alegre', 'Grande'], destacado: true
  },
  {
    id: 'p15', nombre: 'Flor de Limpiapipas Menta Fresca', color: 'Menta', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-menta.jpg', hex: '#98FF98',
    descripcion: 'Deliciosa flor verde menta fresca con centro blanco de perla. Moderna y refrescante para decoraciones minimalistas.',
    tags: ['Fresca', 'Moderna', 'Minimalista']
  },
  {
    id: 'p16', nombre: 'Flor de Limpiapipas Rosado Chicle', color: 'Rosado', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-rosado-chicle.jpg', hex: '#FF69B4',
    descripcion: 'Divertida y juguetona flor rosa chicle. Para los más jóvenes de espíritu y quienes aman la vida con color.',
    tags: ['Divertida', 'Juvenil', 'Colorida']
  },
  {
    id: 'p17', nombre: 'Flor de Limpiapipas Celeste Bebé', color: 'Celeste', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-celeste-bebe.jpg', hex: '#B0E0E6',
    descripcion: 'Suave y tierna flor celeste bebé con centro de perla blanca. Perfecta para baby showers y recuerdos de nacimiento.',
    tags: ['Bebé', 'Ternura', 'Baby shower']
  },
  {
    id: 'p18', nombre: 'Flor de Limpiapipas Durazno', color: 'Durazno', precio: 6500,
    imagen: 'assets/images/limpiapipas/limpiapipas-durazno.jpg', hex: '#FFCBA4',
    descripcion: 'Cálida flor durazno melocotón con centro crema. Dulce y femenina, perfecta para regalar con afecto y cariño.',
    tags: ['Dulce', 'Cálida', 'Femenina']
  },
  {
    id: 'p19', nombre: 'Flor de Limpiapipas Negro Azabache', color: 'Negro', precio: 7500,
    imagen: 'assets/images/limpiapipas/limpiapipas-negro.jpg', hex: '#1a1a1a',
    descripcion: 'Dramática y poderosa flor negra azabache con centro rojo. Para ocasiones donde el estilo habla por sí solo.',
    tags: ['Dramática', 'Gótica', 'Impactante']
  },
  {
    id: 'p20', nombre: 'Flor de Limpiapipas Bicolor Rojo-Blanco', color: 'Bicolor', precio: 7500,
    imagen: 'assets/images/limpiapipas/limpiapipas-bicolor-rojo-blanco.jpg', hex: '#DC143C',
    descripcion: 'Navideña bicolor rojo y blanco estilo candy cane. Perfecta para Navidad, San Valentín y ocasiones especiales.',
    tags: ['Navideña', 'Bicolor', 'Festiva']
  },
];

// ─── VELAS AROMÁTICAS (20 variedades) ────────────────────────────────────────
const VELAS_AROMATICAS = [
  {
    id: 'v01', nombre: 'Vela Aromática Jazmín Blanco', aroma: 'Jazmín', precio: 28000,
    imagen: 'assets/images/velas/vela-jazmin-blanco.jpg',
    descripcion: 'Vela de soya pura con flores de jazmín seco. Su fragancia delicada y floral crea un ambiente romántico y relajante.',
    duracion: '35-40 horas', tags: ['Romántica', 'Floral', 'Relajante']
  },
  {
    id: 'v02', nombre: 'Vela Aromática Rosa & Canela', aroma: 'Rosa / Canela', precio: 32000,
    imagen: 'assets/images/velas/vela-rosa-canela.jpg',
    descripcion: 'Mezcla única de pétalos de rosa seca con canela especiada. Cálida, romántica y perfecta para noches especiales.',
    duracion: '40-45 horas', tags: ['Romántica', 'Especiada', 'Cálida']
  },
  {
    id: 'v03', nombre: 'Vela Aromática Eucalipto Menta', aroma: 'Eucalipto / Menta', precio: 28000,
    imagen: 'assets/images/velas/vela-eucalipto-menta.jpg',
    descripcion: 'Refrescante combinación de eucalipto y menta fresca. Ideal para purificar ambientes y crear sensación de spa en casa.',
    duracion: '35-40 horas', tags: ['Refrescante', 'Spa', 'Purificante']
  },
  {
    id: 'v04', nombre: 'Vela Aromática Vainilla Caramelo', aroma: 'Vainilla / Caramelo', precio: 32000,
    imagen: 'assets/images/velas/vela-vainilla-caramelo.jpg',
    descripcion: 'Irresistible dulzura de vainilla con caramelo tostado. Como un abrazo cálido en invierno, ideal para la sala.',
    duracion: '40-45 horas', tags: ['Dulce', 'Acogedora', 'Cálida']
  },
  {
    id: 'v05', nombre: 'Vela Aromática Pétalos de Orquídea', aroma: 'Orquídea', precio: 35000,
    imagen: 'assets/images/velas/vela-orquidea.jpg',
    descripcion: 'Lujosa vela con pétalos de orquídea real. Fragancia exótica y sofisticada para ambientes de lujo y bienestar.',
    duracion: '45-50 horas', tags: ['Lujosa', 'Exótica', 'Premium']
  },
  {
    id: 'v06', nombre: 'Vela Aromática Naranja Mandarina', aroma: 'Naranja / Mandarina', precio: 28000,
    imagen: 'assets/images/velas/vela-naranja-mandarina.jpg',
    descripcion: 'Cítrica y vibrante naranja con mandarina dulce. Energizante y alegre, perfecta para la mañana y el trabajo.',
    duracion: '35-40 horas', tags: ['Cítrica', 'Energizante', 'Alegre']
  },
  {
    id: 'v07', nombre: 'Vela Aromática Gardenia Tropical', aroma: 'Gardenia', precio: 35000,
    imagen: 'assets/images/velas/vela-gardenia-tropical.jpg',
    descripcion: 'Exuberante gardenia tropical con notas verdes de selva. Un viaje sensorial a los jardines del trópico colombiano.',
    duracion: '45-50 horas', tags: ['Tropical', 'Exuberante', 'Premium']
  },
  {
    id: 'v08', nombre: 'Vela Aromática Miel & Limón', aroma: 'Miel / Limón', precio: 30000,
    imagen: 'assets/images/velas/vela-miel-limon.jpg',
    descripcion: 'Combinación única de miel dorada y limón fresco. Dulce y ácida a la vez, crea un ambiente acogedor y único.',
    duracion: '38-43 horas', tags: ['Dulce', 'Fresca', 'Única']
  },
  {
    id: 'v09', nombre: 'Vela Aromática Rosas Secas Burdeos', aroma: 'Rosa / Amaderado', precio: 38000,
    imagen: 'assets/images/velas/vela-rosas-burdeos.jpg',
    descripcion: 'Rosas secas burdeos con fondo amaderado profundo. La vela más romántica y lujosa de la colección, perfecta para regalar.',
    duracion: '50-55 horas', tags: ['Lujosa', 'Romántica', 'Premium']
  },
  {
    id: 'v10', nombre: 'Vela Aromática Camomila Manzanilla', aroma: 'Camomila', precio: 27000,
    imagen: 'assets/images/velas/vela-camomila.jpg',
    descripcion: 'Suave y tranquilizante camomila con margaritas secas. Ideal para la hora de dormir y momentos de relajación profunda.',
    duracion: '33-38 horas', tags: ['Relajante', 'Suave', 'Dormir']
  },
  {
    id: 'v11', nombre: 'Vela Aromática Pino & Cedro', aroma: 'Pino / Cedro', precio: 30000,
    imagen: 'assets/images/velas/vela-pino-cedro.jpg',
    descripcion: 'Bosque fresco de pino y cedro con piñas de decoración. Trae la naturaleza a tu hogar con su aroma robusto y viril.',
    duracion: '38-43 horas', tags: ['Natural', 'Forestal', 'Robusta']
  },
  {
    id: 'v12', nombre: 'Vela Aromática Coco Tropical', aroma: 'Coco', precio: 32000,
    imagen: 'assets/images/velas/vela-coco-tropical.jpg',
    descripcion: 'Cremoso coco tropical vertido en cáscara real de coco. Una pieza decorativa única que huele a vacaciones en el mar.',
    duracion: '40-45 horas', tags: ['Tropical', 'Decorativa', 'Vacaciones']
  },
  {
    id: 'v13', nombre: 'Vela Aromática Cereza & Almendra', aroma: 'Cereza / Almendra', precio: 32000,
    imagen: 'assets/images/velas/vela-cereza-almendra.jpg',
    descripcion: 'Dulce cereza con fondo de almendra tostada. Irresistiblemente tentadora y perfecta para la repostería del hogar.',
    duracion: '40-45 horas', tags: ['Dulce', 'Frutal', 'Tentadora']
  },
  {
    id: 'v14', nombre: 'Vela Aromática Sándalo Ámbar', aroma: 'Sándalo / Ámbar', precio: 38000,
    imagen: 'assets/images/velas/vela-sandalo-ambar.jpg',
    descripcion: 'Profundo sándalo con notas ambarinas cálidas y sensuales. La fragancia más sofisticada y duradera de la colección.',
    duracion: '50-55 horas', tags: ['Sensual', 'Sofisticada', 'Duradera']
  },
  {
    id: 'v15', nombre: 'Vela Aromática Fresa & Fresias', aroma: 'Fresa / Fresia', precio: 28000,
    imagen: 'assets/images/velas/vela-fresa-fresias.jpg',
    descripcion: 'Juguetona fresa fresca con flores de fresia seca. Rosa y alegre, perfecta para cuartos y espacios juveniles.',
    duracion: '35-40 horas', tags: ['Frutal', 'Juvenil', 'Alegre']
  },
  {
    id: 'v16', nombre: 'Vela Aromática Lluvia de Violetas', aroma: 'Violeta', precio: 30000,
    imagen: 'assets/images/velas/vela-violetas.jpg',
    descripcion: 'Delicada violeta con un toque fresco y polvoso. Floral y nostálgica, evoca jardines del pasado y memorias especiales.',
    duracion: '38-43 horas', tags: ['Floral', 'Nostálgica', 'Romántica']
  },
  {
    id: 'v17', nombre: 'Vela Aromática Té Verde & Bambú', aroma: 'Té Verde / Bambú', precio: 28000,
    imagen: 'assets/images/velas/vela-te-verde-bambu.jpg',
    descripcion: 'Zen y refrescante con hojas de té verde y bambú. Crea un ambiente de meditación y bienestar japonés en casa.',
    duracion: '35-40 horas', tags: ['Zen', 'Relajante', 'Oriental']
  },
  {
    id: 'v18', nombre: 'Vela Aromática Geranio Rosa', aroma: 'Geranio', precio: 30000,
    imagen: 'assets/images/velas/vela-geranio-rosa.jpg',
    descripcion: 'Delicado geranio rosa con notas herbales suaves. Equilibrante y alegre, perfecta para cualquier rincón del hogar.',
    duracion: '38-43 horas', tags: ['Herbal', 'Equilibrante', 'Floral']
  },
  {
    id: 'v19', nombre: 'Vela Aromática Lilas & Musgo', aroma: 'Lila / Musgo', precio: 32000,
    imagen: 'assets/images/velas/vela-lilas-musgo.jpg',
    descripcion: 'Dualidad de lilas primaverales con musgo verde profundo. Botánica y poética, para espacios creativos y soñadores.',
    duracion: '40-45 horas', tags: ['Botánica', 'Poética', 'Primaveral']
  },
  {
    id: 'v20', nombre: 'Vela Aromática Magnolia & Seda', aroma: 'Magnolia', precio: 42000,
    imagen: 'assets/images/velas/vela-magnolia-seda.jpg',
    descripcion: 'La magnolia blanca más exquisita con fondo de seda pura. Nuestra vela más exclusiva, digna de los espacios más elegantes.',
    duracion: '55-60 horas', tags: ['Exclusiva', 'Exquisita', 'Luxury'], destacado: true
  },
];

// ─── RAMOS DE LISTÓN (20 variedades) ──────────────────────────────────────────
const RAMOS_LISTON = [
  {
    id: 'rl01', nombre: 'Ramo Buchón Listón Rojo Pasión', colores: 'Rojo Carmesí', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-rojo-pasion.jpg',
    descripcion: 'El clásico ramo romántico en rojo intenso carmesí. 15 rosas de listón envueltas en papel tisú blanco con lazo rojo. El regalo perfecto de amor eterno.',
    tags: ['Romántico', 'Clásico', 'Amor']
  },
  {
    id: 'rl02', nombre: 'Ramo Buchón Listón Rosa Pastel', colores: 'Rosa / Blush', flores: 15, precio: 85000,
    imagen: 'assets/images/ramos-liston/ramo-liston-rosa-pastel.jpg',
    descripcion: 'Delicado ramo en tonos rosa pastel y blush. Femenino y romántico, ideal para cumpleaños, aniversarios y bodas.',
    tags: ['Femenino', 'Delicado', 'Primaveral']
  },
  {
    id: 'rl03', nombre: 'Ramo Buchón Listón Morado & Dorado', colores: 'Morado / Dorado', flores: 15, precio: 95000,
    imagen: 'assets/images/ramos-liston/ramo-liston-morado-dorado.jpg',
    descripcion: 'Ramo lujoso con rosas moradas y detalles dorados brillantes. Majestuoso y elegante, perfecto para graduaciones y ocasiones especiales.',
    tags: ['Lujoso', 'Majestuoso', 'Graduación']
  },
  {
    id: 'rl04', nombre: 'Ramo Buchón Listón Azul & Blanco', colores: 'Azul / Blanco', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-azul-blanco.jpg',
    descripcion: 'Fresco y elegante ramo azul y blanco. Evoca pureza y calma, perfecto para baby showers, bodas y días especiales.',
    tags: ['Elegante', 'Puro', 'Baby shower']
  },
  {
    id: 'rl05', nombre: 'Ramo Buchón Listón Arcoíris', colores: 'Todos los colores', flores: 20, precio: 109000,
    imagen: 'assets/images/ramos-liston/ramo-liston-arcoiris.jpg',
    descripcion: 'Espectacular ramo con todas las flores del arcoíris. 20 rosas de todos los colores envueltas en papel blanco con confeti de estrellas. ¡El más celebrado!',
    tags: ['Colorido', 'Especial', 'Único'], destacado: true
  },
  {
    id: 'rl06', nombre: 'Ramo Buchón Listón Salmón & Coral', colores: 'Salmón / Coral', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-salmon-coral.jpg',
    descripcion: 'Cálido ramo sunset en salmón y coral. Envuelto en papel kraft con lazo de rafia naranja, perfecto para románticos al atardecer.',
    tags: ['Cálido', 'Romántico', 'Sunset']
  },
  {
    id: 'rl07', nombre: 'Ramo Buchón Listón Vino & Negro', colores: 'Vino / Negro', flores: 15, precio: 95000,
    imagen: 'assets/images/ramos-liston/ramo-liston-vino-negro.jpg',
    descripcion: 'Dramático y elegante ramo en vino y negro. Para ocasiones donde la sofisticación y el misterio son el mensaje.',
    tags: ['Dramático', 'Sofisticado', 'Premium']
  },
  {
    id: 'rl08', nombre: 'Ramo Buchón Listón Turquesa & Blanco', colores: 'Turquesa / Blanco', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-turquesa-blanco.jpg',
    descripcion: 'Refrescante y tropical ramo turquesa con blanco. Como las aguas cristalinas del Caribe, único e irresistible.',
    tags: ['Tropical', 'Refrescante', 'Único']
  },
  {
    id: 'rl09', nombre: 'Ramo Buchón Listón Lila & Plateado', colores: 'Lila / Plateado', flores: 15, precio: 95000,
    imagen: 'assets/images/ramos-liston/ramo-liston-lila-plateado.jpg',
    descripcion: 'Romántico y mágico ramo lila con detalles plateados. Envuelto en papel lavanda con lazo de seda plateado, un sueño hecho realidad.',
    tags: ['Mágico', 'Romántico', 'Sueño']
  },
  {
    id: 'rl10', nombre: 'Ramo Buchón Listón Fucsia & Dorado', colores: 'Fucsia / Dorado', flores: 15, precio: 99000,
    imagen: 'assets/images/ramos-liston/ramo-liston-fucsia-dorado.jpg',
    descripcion: 'Glamuroso ramo fucsia con detalles dorados brillantes. En papel rose gold con lazo dorado, ¡el regalo más instagrameable!',
    tags: ['Glamuroso', 'Dorado', 'Instagram'], destacado: true
  },
  {
    id: 'rl11', nombre: 'Ramo Buchón Listón Verde & Blanco', colores: 'Verde / Blanco', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-verde-blanco.jpg',
    descripcion: 'Fresco y natural ramo verde con blanco puro. Evoca la naturaleza y la renovación, perfecto para cualquier celebración.',
    tags: ['Natural', 'Fresco', 'Versátil']
  },
  {
    id: 'rl12', nombre: 'Ramo Buchón Listón Naranja & Amarillo', colores: 'Naranja / Amarillo', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-naranja-amarillo.jpg',
    descripcion: 'Soleado y alegre ramo naranja con amarillo. Envuelto en papel amarillo con lazo naranja, irradia felicidad por todos lados.',
    tags: ['Soleado', 'Alegre', 'Felicidad']
  },
  {
    id: 'rl13', nombre: 'Ramo Buchón Listón Beige & Dorado', colores: 'Beige / Dorado', flores: 15, precio: 95000,
    imagen: 'assets/images/ramos-liston/ramo-liston-beige-dorado.jpg',
    descripcion: 'Minimalista y lujoso ramo beige nude con detalles dorados. Elegancia atemporal que combina con cualquier estilo decorativo.',
    tags: ['Minimalista', 'Lujoso', 'Atemporal']
  },
  {
    id: 'rl14', nombre: 'Ramo Buchón Listón Menta & Lila', colores: 'Menta / Lila', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-menta-lila.jpg',
    descripcion: 'Soñador ramo en menta fresca y lila suave. Una combinación primaveral que evoca jardines en flor y mañanas perfectas.',
    tags: ['Primaveral', 'Soñador', 'Fresco']
  },
  {
    id: 'rl15', nombre: 'Ramo Buchón Listón Durazno & Crema', colores: 'Durazno / Crema', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-durazno-crema.jpg',
    descripcion: 'Dulce y femenino ramo durazno con crema marfil. Envuelto en papel blanco con lazo melocotón, delicado y perfumado.',
    tags: ['Dulce', 'Femenino', 'Delicado']
  },
  {
    id: 'rl16', nombre: 'Ramo Buchón Listón Magenta & Plateado', colores: 'Magenta / Plateado', flores: 15, precio: 99000,
    imagen: 'assets/images/ramos-liston/ramo-liston-magenta-plateado.jpg',
    descripcion: 'Impactante ramo magenta con detalles plateados modernos. Para personas que quieren hacer una declaración de estilo con su regalo.',
    tags: ['Impactante', 'Moderno', 'Estilo']
  },
  {
    id: 'rl17', nombre: 'Ramo Buchón Listón Blanco Nupcial', colores: 'Blanco Puro', flores: 20, precio: 105000,
    imagen: 'assets/images/ramos-liston/ramo-liston-blanco-puro.jpg',
    descripcion: 'El ramo de novia eterno en blanco puro inmaculado. 20 rosas en papel blanco con lazo de encaje y perlas, para el día más especial.',
    tags: ['Nupcial', 'Elegante', 'Boda'], destacado: true
  },
  {
    id: 'rl18', nombre: 'Ramo Buchón Listón Tricolor Colombia', colores: 'Rojo / Amarillo / Azul', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-tricolor-colombia.jpg',
    descripcion: 'Patriótico ramo con los colores de Colombia: rojo, amarillo y azul. Para las fechas patrias y orgullo colombiano eterno.',
    tags: ['Patriótico', 'Colombia', 'Único']
  },
  {
    id: 'rl19', nombre: 'Ramo Buchón Listón Celeste & Rosa Baby', colores: 'Celeste / Rosa', flores: 15, precio: 89000,
    imagen: 'assets/images/ramos-liston/ramo-liston-celeste-rosa.jpg',
    descripcion: 'Tierno ramo celeste y rosa bebé para celebraciones de nacimiento. Envuelto en papel suave con lazo de seda bicolor. ¡La llegada perfecta!',
    tags: ['Baby', 'Tierno', 'Nacimiento']
  },
  {
    id: 'rl20', nombre: 'Ramo Buchón Listón Negro & Dorado Glamour', colores: 'Negro / Dorado', flores: 20, precio: 125000,
    imagen: 'assets/images/ramos-liston/ramo-liston-negro-dorado-glamour.jpg',
    descripcion: 'El ramo más glamuroso de la colección: negro y dorado ultra premium. 20 flores en papel negro con lazo dorado, para el regalo más impresionante.',
    tags: ['Ultra Premium', 'Glamour', 'Impresionante'], destacado: true
  },
];

// ─── RAMOS DE LIMPIAPIPAS (20 variedades) ─────────────────────────────────────
const RAMOS_LIMPIAPIPAS = [
  {
    id: 'rp01', nombre: 'Ramo Limpiapipas Colores Vivos', colores: 'Multicolor', flores: 12, precio: 55000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-colores-vivos.jpg',
    descripcion: 'Explosión de 12 flores chenille en todos los colores del arcoíris. Divertido y alegre, el regalo perfecto para celebraciones llenas de energía.',
    tags: ['Colorido', 'Alegre', 'Festivo']
  },
  {
    id: 'rp02', nombre: 'Ramo Limpiapipas Rojo & Blanco', colores: 'Rojo / Blanco', flores: 12, precio: 52000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-rojo-blanco.jpg',
    descripcion: 'Clásico y elegante ramo bicolor rojo y blanco. Perfecto para San Valentín, aniversarios y declaraciones de amor.',
    tags: ['Romántico', 'Clásico', 'Amor']
  },
  {
    id: 'rp03', nombre: 'Ramo Limpiapipas Morado & Dorado', colores: 'Morado / Dorado', flores: 12, precio: 62000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-morado-dorado.jpg',
    descripcion: 'Majestuoso ramo morado con flores doradas metálicas. Real y lujoso, ideal para graduaciones y reconocimientos especiales.',
    tags: ['Majestuoso', 'Lujoso', 'Graduación']
  },
  {
    id: 'rp04', nombre: 'Ramo Limpiapipas Girasoles', colores: 'Amarillo / Verde', flores: 10, precio: 55000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-girasoles.jpg',
    descripcion: '10 girasoles de limpiapipas con pétalos dorados y centros café. Traen la felicidad del verano a cualquier espacio permanentemente.',
    tags: ['Solar', 'Alegre', 'Verano']
  },
  {
    id: 'rp05', nombre: 'Ramo Limpiapipas Pastel Arcoíris', colores: 'Pastel Rainbow', flores: 15, precio: 68000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-pastel-arcoiris.jpg',
    descripcion: 'Soñador ramo arcoíris en tonos pastel suaves. Lavanda, rosa, menta, durazno y celeste en combinación dreamlike perfecta.',
    tags: ['Pastel', 'Soñador', 'Mágico'], destacado: true
  },
  {
    id: 'rp06', nombre: 'Ramo Limpiapipas Azul & Plata', colores: 'Azul / Plateado', flores: 12, precio: 62000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-azul-plata.jpg',
    descripcion: 'Cool y moderno ramo azul con flores plateadas metálicas. Envuelto en papel plateado con lazo azul, elegante y contemporáneo.',
    tags: ['Moderno', 'Frío', 'Metálico']
  },
  {
    id: 'rp07', nombre: 'Ramo Limpiapipas Fucsia Tropical', colores: 'Fucsia / Naranja', flores: 12, precio: 55000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-fucsia-tropical.jpg',
    descripcion: 'Tropical y vibrante ramo fucsia con naranja. Envuelto en papel naranja con lazo fucsia, trae el Caribe a tus manos.',
    tags: ['Tropical', 'Vibrante', 'Caribe']
  },
  {
    id: 'rp08', nombre: 'Ramo Limpiapipas Verde & Amarillo', colores: 'Verde / Amarillo', flores: 12, precio: 52000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-verde-amarillo.jpg',
    descripcion: 'Fresco y solar ramo verde lima con amarillo. Envuelto en papel kraft con lazo verde, lleno de vida y naturaleza.',
    tags: ['Natural', 'Fresco', 'Vivo']
  },
  {
    id: 'rp09', nombre: 'Ramo Limpiapipas Coral & Crema', colores: 'Coral / Crema', flores: 12, precio: 55000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-coral-crema.jpg',
    descripcion: 'Sofisticado ramo coral con crema marfil. Envuelto en papel tisú marfil con lazo coral, elegante y atemporal.',
    tags: ['Sofisticado', 'Suave', 'Atemporal']
  },
  {
    id: 'rp10', nombre: 'Ramo Limpiapipas Negro & Rojo', colores: 'Negro / Rojo', flores: 12, precio: 62000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-negro-rojo.jpg',
    descripcion: 'Dramático ramo negro con flores rojas de pasión. En papel negro con lazo rojo, para quienes buscan impactar y sorprender.',
    tags: ['Dramático', 'Apasionado', 'Impactante']
  },
  {
    id: 'rp11', nombre: 'Ramo Limpiapipas Turquesa & Blanco', colores: 'Turquesa / Blanco', flores: 12, precio: 55000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-turquesa-blanco.jpg',
    descripcion: 'Fresco y limpio ramo turquesa con blanco cristal. Envuelto en papel blanco con lazo turquesa, evoca aguas del mar caribe.',
    tags: ['Fresco', 'Limpio', 'Marino']
  },
  {
    id: 'rp12', nombre: 'Ramo Limpiapipas Dorado Glamour', colores: 'Dorado', flores: 12, precio: 72000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-dorado-glamour.jpg',
    descripcion: '12 flores chenille doradas metálicas brillantes. En papel negro con lazo dorado, el máximo glamour en flores artesanales.',
    tags: ['Glamour', 'Dorado', 'Premium'], destacado: true
  },
  {
    id: 'rp13', nombre: 'Ramo Limpiapipas Lila & Rosa', colores: 'Lila / Rosa', flores: 12, precio: 55000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-lila-rosa.jpg',
    descripcion: 'Romántico y soñador ramo lila con rosa. En papel lavanda con lazo rosa, el regalo más tierno para alguien especial.',
    tags: ['Romántico', 'Soñador', 'Tierno']
  },
  {
    id: 'rp14', nombre: 'Ramo Limpiapipas Naranja & Rosa', colores: 'Naranja / Rosa', flores: 12, precio: 52000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-naranja-rosa.jpg',
    descripcion: 'Alegre y colorido ramo naranja con rosa vibrante. Con confeti y papel naranja brillante, perfecto para celebraciones.',
    tags: ['Alegre', 'Festivo', 'Colorido']
  },
  {
    id: 'rp15', nombre: 'Ramo Limpiapipas Blanco Nupcial', colores: 'Blanco Puro', flores: 15, precio: 72000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-blanco-boda.jpg',
    descripcion: 'Elegante ramo nupcial blanco con flores de chenille y perlas. En papel encaje blanco, perfecto para bodas y primeras comuniones.',
    tags: ['Nupcial', 'Puro', 'Elegante']
  },
  {
    id: 'rp16', nombre: 'Ramo Limpiapipas Primavera', colores: 'Lavanda / Rosa / Blanco', flores: 15, precio: 65000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-primavera.jpg',
    descripcion: '15 flores primaverales en lavanda, rosa pastel, blanco y amarillo. En papel rosa suave con cinta multicolor, celebra la llegada de la primavera.',
    tags: ['Primaveral', 'Fresco', 'Alegre']
  },
  {
    id: 'rp17', nombre: 'Ramo Limpiapipas Burdeos & Durazno', colores: 'Burdeos / Durazno', flores: 12, precio: 62000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-burdeos-durazno.jpg',
    descripcion: 'Romántico ramo burdeos con melocotón. En papel crema con lazo burdeos, una combinación otoñal sofisticada y única.',
    tags: ['Otoñal', 'Romántico', 'Sofisticado']
  },
  {
    id: 'rp18', nombre: 'Ramo Limpiapipas Menta & Blanco', colores: 'Menta / Blanco', flores: 12, precio: 52000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-menta-blanco.jpg',
    descripcion: 'Fresco y limpio ramo menta con blanco puro. En papel blanco con lazo verde, minimalista y moderno para cualquier ocasión.',
    tags: ['Fresco', 'Minimalista', 'Moderno']
  },
  {
    id: 'rp19', nombre: 'Ramo Limpiapipas Plateado & Blanco', colores: 'Plateado / Blanco', flores: 12, precio: 65000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-plateado-blanco.jpg',
    descripcion: 'Elegante ramo plateado con blanco de lujo. En papel plateado con lazo blanco, perfecto para bodas de plata y aniversarios.',
    tags: ['Elegante', 'Lujoso', 'Aniversario']
  },
  {
    id: 'rp20', nombre: 'Ramo Limpiapipas Amor Eterno Rojo & Dorado', colores: 'Rojo / Dorado', flores: 15, precio: 79000,
    imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-amor-eterno.jpg',
    descripcion: '15 flores rojo pasión con detalles dorados de lujo. En papel negro con lazo dorado, el regalo de amor eterno más impresionante.',
    tags: ['Amor Eterno', 'Premium', 'Romántico'], destacado: true
  },
];

// ─── ACCESORIOS PARA ARMAR RAMOS ─────────────────────────────────────────────
const ACCESORIOS = [
  { id: 'acc01', nombre: 'Corona Glitter Dorada', tipo: 'corona', precio: 8500, emoji: '👑', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc02', nombre: 'Corona Glitter Plateada', tipo: 'corona', precio: 8500, emoji: '👑', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc03', nombre: 'Mariposa Iridiscente Rosa', tipo: 'mariposa', precio: 5000, emoji: '🦋', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc04', nombre: 'Mariposa Iridiscente Azul', tipo: 'mariposa', precio: 5000, emoji: '🦋', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc05', nombre: 'Mariposa Iridiscente Multicolor', tipo: 'mariposa', precio: 6000, emoji: '🦋', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc06', nombre: 'Letras Nombre (por letra)', tipo: 'letras', precio: 3500, emoji: '✨', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc07', nombre: 'Lazo Satín Grande', tipo: 'lazo', precio: 4000, emoji: '🎀', imagen: 'assets/images/accesorios-flatlay.jpg' },
  { id: 'acc08', nombre: 'Perlas Decorativas', tipo: 'perlas', precio: 3000, emoji: '💎', imagen: 'assets/images/accesorios-flatlay.jpg' },
];

// ─── COLORES LISTONES ─────────────────────────────────────────────────────────
const COLORES_LISTON = [
  { color: 'Rojo', hex: '#DC143C' },
  { color: 'Rosa', hex: '#FFB6C1' },
  { color: 'Fucsia', hex: '#FF0090' },
  { color: 'Salmón', hex: '#FA8072' },
  { color: 'Naranja', hex: '#FF7700' },
  { color: 'Amarillo', hex: '#FFD700' },
  { color: 'Verde', hex: '#50C878' },
  { color: 'Menta', hex: '#98FF98' },
  { color: 'Turquesa', hex: '#40E0D0' },
  { color: 'Azul Cielo', hex: '#87CEEB' },
  { color: 'Azul Marino', hex: '#003153' },
  { color: 'Morado', hex: '#800080' },
  { color: 'Lavanda', hex: '#967BB6' },
  { color: 'Vino', hex: '#722F37' },
  { color: 'Negro', hex: '#1a1a1a' },
  { color: 'Blanco', hex: '#F8F8FF' },
  { color: 'Beige', hex: '#D4A574' },
  { color: 'Dorado', hex: '#FFD700' },
  { color: 'Plateado', hex: '#C0C0C0' },
  { color: 'Coral', hex: '#FF6B6B' },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function formatCOP(amount) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(amount);
}
