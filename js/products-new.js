/**
 * Florea Bloomart — Extended Product Database
 * 100 productos: flores listón, limpiapipas, velas aromáticas, ramos listón, ramos limpiapipas
 * + Bouquet Builder data (flores individuales + accesorios)
 */

// ─── FLORES DE LISTÓN (20 variedades) ────────────────────────────────────────
const FLORES_LISTON = [
  { id: 'l01', nombre: 'Rosa de Listón Carmesí', color: 'Carmesí', precio: 8900, imagen: 'assets/images/liston/liston-carmesi.jpg', hex: '#DC143C' },
  { id: 'l02', nombre: 'Rosa de Listón Fucsia', color: 'Fucsia', precio: 8900, imagen: 'assets/images/liston/liston-fucsia.jpg', hex: '#FF0090' },
  { id: 'l03', nombre: 'Rosa de Listón Salmón', color: 'Salmón', precio: 8900, imagen: 'assets/images/liston/liston-salmon.jpg', hex: '#FA8072' },
  { id: 'l04', nombre: 'Rosa de Listón Verde Esmeralda', color: 'Verde Esmeralda', precio: 9500, imagen: 'assets/images/liston/liston-verde-esmeralda.jpg', hex: '#50C878' },
  { id: 'l05', nombre: 'Rosa de Listón Negro Elegante', color: 'Negro', precio: 9500, imagen: 'assets/images/liston/liston-negro.jpg', hex: '#1a1a1a' },
  { id: 'l06', nombre: 'Rosa de Listón Turquesa', color: 'Turquesa', precio: 8900, imagen: 'assets/images/liston/liston-turquesa.jpg', hex: '#40E0D0' },
  { id: 'l07', nombre: 'Rosa de Listón Vino Tinto', color: 'Vino Tinto', precio: 9500, imagen: 'assets/images/liston/liston-vino-tinto.jpg', hex: '#722F37' },
  { id: 'l08', nombre: 'Rosa de Listón Naranja', color: 'Naranja', precio: 8900, imagen: 'assets/images/liston/liston-naranja.jpg', hex: '#FF7700' },
  { id: 'l09', nombre: 'Rosa de Listón Lila', color: 'Lila', precio: 8900, imagen: 'assets/images/liston/liston-lila.jpg', hex: '#C8A2C8' },
  { id: 'l10', nombre: 'Rosa de Listón Plateada', color: 'Plateada', precio: 11000, imagen: 'assets/images/liston/liston-plateada.jpg', hex: '#C0C0C0' },
  { id: 'l11', nombre: 'Rosa de Listón Amarillo Limón', color: 'Amarillo Limón', precio: 8900, imagen: 'assets/images/liston/liston-amarillo-limon.jpg', hex: '#FFF44F' },
  { id: 'l12', nombre: 'Rosa de Listón Arcoíris', color: 'Multicolor', precio: 12000, imagen: 'assets/images/liston/liston-arcoiris.jpg', hex: 'linear-gradient(#f00,#ff7700,#ff0,#0f0,#00f,#8b00ff)' },
  { id: 'l13', nombre: 'Rosa de Listón Coral', color: 'Coral', precio: 8900, imagen: 'assets/images/liston/liston-coral.jpg', hex: '#FF6B6B' },
  { id: 'l14', nombre: 'Rosa de Listón Azul Cielo', color: 'Azul Cielo', precio: 8900, imagen: 'assets/images/liston/liston-azul-cielo.jpg', hex: '#87CEEB' },
  { id: 'l15', nombre: 'Rosa de Listón Menta', color: 'Menta', precio: 8900, imagen: 'assets/images/liston/liston-menta.jpg', hex: '#98FF98' },
  { id: 'l16', nombre: 'Rosa de Listón Beige Piel', color: 'Beige', precio: 8900, imagen: 'assets/images/liston/liston-beige.jpg', hex: '#D4A574' },
  { id: 'l17', nombre: 'Rosa de Listón Lavanda', color: 'Lavanda', precio: 8900, imagen: 'assets/images/liston/liston-lavanda.jpg', hex: '#967BB6' },
  { id: 'l18', nombre: 'Rosa de Listón Durazno', color: 'Durazno', precio: 8900, imagen: 'assets/images/liston/liston-durazno.jpg', hex: '#FFCBA4' },
  { id: 'l19', nombre: 'Rosa de Listón Magenta', color: 'Magenta', precio: 9500, imagen: 'assets/images/liston/liston-magenta.jpg', hex: '#FF00FF' },
  { id: 'l20', nombre: 'Rosa de Listón Bicolor Rosa-Blanco', color: 'Rosa Bebé / Blanco', precio: 10500, imagen: 'assets/images/liston/liston-rosa-bebe.jpg', hex: '#FFB6C1' },
];

// ─── FLORES DE LIMPIAPIPAS (20 variedades) ────────────────────────────────────
const FLORES_LIMPIAPIPAS = [
  { id: 'p01', nombre: 'Flor de Limpiapipas Azul Marino', color: 'Azul Marino', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-azul-marino.jpg', hex: '#003153' },
  { id: 'p02', nombre: 'Flor de Limpiapipas Naranja', color: 'Naranja', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-naranja.jpg', hex: '#FF7700' },
  { id: 'p03', nombre: 'Flor de Limpiapipas Blanca', color: 'Blanco', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-blanca.jpg', hex: '#F8F8FF' },
  { id: 'p04', nombre: 'Flor de Limpiapipas Verde', color: 'Verde', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-verde.jpg', hex: '#228B22' },
  { id: 'p05', nombre: 'Flor de Limpiapipas Fucsia', color: 'Fucsia', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-fucsia.jpg', hex: '#FF0090' },
  { id: 'p06', nombre: 'Flor de Limpiapipas Turquesa', color: 'Turquesa', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-turquesa.jpg', hex: '#40E0D0' },
  { id: 'p07', nombre: 'Flor de Limpiapipas Morada Oscura', color: 'Morado Oscuro', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-morada-oscura.jpg', hex: '#4B0082' },
  { id: 'p08', nombre: 'Flor de Limpiapipas Dorada', color: 'Dorado', precio: 8000, imagen: 'assets/images/limpiapipas/limpiapipas-dorada.jpg', hex: '#FFD700' },
  { id: 'p09', nombre: 'Flor de Limpiapipas Salmón Coral', color: 'Salmón Coral', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-salmon-coral.jpg', hex: '#FA8072' },
  { id: 'p10', nombre: 'Flor de Limpiapipas Multicolor Tropical', color: 'Tropical', precio: 8500, imagen: 'assets/images/limpiapipas/limpiapipas-multicolor.jpg', hex: '#FF6347' },
  { id: 'p11', nombre: 'Flor de Limpiapipas Plateada Brillante', color: 'Plateado', precio: 8000, imagen: 'assets/images/limpiapipas/limpiapipas-plateada.jpg', hex: '#C0C0C0' },
  { id: 'p12', nombre: 'Flor de Limpiapipas Lila Pastel', color: 'Lila Pastel', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-lila-pastel.jpg', hex: '#DDA0DD' },
  { id: 'p13', nombre: 'Flor de Limpiapipas Vino Burdeos', color: 'Burdeos', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-vino-burdeos.jpg', hex: '#800020' },
  { id: 'p14', nombre: 'Flor de Limpiapipas Girasol Grande', color: 'Amarillo', precio: 7500, imagen: 'assets/images/limpiapipas/limpiapipas-girasol-grande.jpg', hex: '#FFD700' },
  { id: 'p15', nombre: 'Flor de Limpiapipas Menta Fresca', color: 'Menta', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-menta.jpg', hex: '#98FF98' },
  { id: 'p16', nombre: 'Flor de Limpiapipas Rosado Chicle', color: 'Rosado', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-rosado-chicle.jpg', hex: '#FF69B4' },
  { id: 'p17', nombre: 'Flor de Limpiapipas Celeste Bebé', color: 'Celeste', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-celeste-bebe.jpg', hex: '#B0E0E6' },
  { id: 'p18', nombre: 'Flor de Limpiapipas Durazno', color: 'Durazno', precio: 6500, imagen: 'assets/images/limpiapipas/limpiapipas-durazno.jpg', hex: '#FFCBA4' },
  { id: 'p19', nombre: 'Flor de Limpiapipas Negro Azabache', color: 'Negro', precio: 7500, imagen: 'assets/images/limpiapipas/limpiapipas-negro.jpg', hex: '#1a1a1a' },
  { id: 'p20', nombre: 'Flor de Limpiapipas Bicolor Rojo-Blanco', color: 'Bicolor', precio: 7500, imagen: 'assets/images/limpiapipas/limpiapipas-bicolor-rojo-blanco.jpg', hex: '#DC143C' },
];

// ─── VELAS AROMÁTICAS (20 variedades) ────────────────────────────────────────
const VELAS_AROMATICAS = [
  { id: 'v01', nombre: 'Vela Aromática Jazmín Blanco', aroma: 'Jazmín', precio: 28000, imagen: 'assets/images/velas/vela-jazmin-blanco.jpg' },
  { id: 'v02', nombre: 'Vela Aromática Rosa & Canela', aroma: 'Rosa / Canela', precio: 32000, imagen: 'assets/images/velas/vela-rosa-canela.jpg' },
  { id: 'v03', nombre: 'Vela Aromática Eucalipto Menta', aroma: 'Eucalipto / Menta', precio: 28000, imagen: 'assets/images/velas/vela-eucalipto-menta.jpg' },
  { id: 'v04', nombre: 'Vela Aromática Vainilla Caramelo', aroma: 'Vainilla / Caramelo', precio: 32000, imagen: 'assets/images/velas/vela-vainilla-caramelo.jpg' },
  { id: 'v05', nombre: 'Vela Aromática Pétalos de Orquídea', aroma: 'Orquídea', precio: 35000, imagen: 'assets/images/velas/vela-orquidea.jpg' },
  { id: 'v06', nombre: 'Vela Aromática Naranja Mandarina', aroma: 'Naranja / Mandarina', precio: 28000, imagen: 'assets/images/velas/vela-naranja-mandarina.jpg' },
  { id: 'v07', nombre: 'Vela Aromática Gardenia Tropical', aroma: 'Gardenia', precio: 35000, imagen: 'assets/images/velas/vela-gardenia-tropical.jpg' },
  { id: 'v08', nombre: 'Vela Aromática Miel & Limón', aroma: 'Miel / Limón', precio: 30000, imagen: 'assets/images/velas/vela-miel-limon.jpg' },
  { id: 'v09', nombre: 'Vela Aromática Rosas Secas Burdeos', aroma: 'Rosa / Amaderado', precio: 38000, imagen: 'assets/images/velas/vela-rosas-burdeos.jpg' },
  { id: 'v10', nombre: 'Vela Aromática Camomila Manzanilla', aroma: 'Camomila', precio: 27000, imagen: 'assets/images/velas/vela-camomila.jpg' },
  { id: 'v11', nombre: 'Vela Aromática Pino & Cedro', aroma: 'Pino / Cedro', precio: 30000, imagen: 'assets/images/velas/vela-pino-cedro.jpg' },
  { id: 'v12', nombre: 'Vela Aromática Coco Tropical', aroma: 'Coco', precio: 32000, imagen: 'assets/images/velas/vela-coco-tropical.jpg' },
  { id: 'v13', nombre: 'Vela Aromática Cereza & Almendra', aroma: 'Cereza / Almendra', precio: 32000, imagen: 'assets/images/velas/vela-cereza-almendra.jpg' },
  { id: 'v14', nombre: 'Vela Aromática Sándalo Ámbar', aroma: 'Sándalo / Ámbar', precio: 38000, imagen: 'assets/images/velas/vela-sandalo-ambar.jpg' },
  { id: 'v15', nombre: 'Vela Aromática Fresa & Fresias', aroma: 'Fresa / Fresia', precio: 28000, imagen: 'assets/images/velas/vela-fresa-fresias.jpg' },
  { id: 'v16', nombre: 'Vela Aromática Lluvia de Violetas', aroma: 'Violeta', precio: 30000, imagen: 'assets/images/velas/vela-violetas.jpg' },
  { id: 'v17', nombre: 'Vela Aromática Té Verde & Bambú', aroma: 'Té Verde / Bambú', precio: 28000, imagen: 'assets/images/velas/vela-te-verde-bambu.jpg' },
  { id: 'v18', nombre: 'Vela Aromática Geranio Rosa', aroma: 'Geranio', precio: 30000, imagen: 'assets/images/velas/vela-geranio-rosa.jpg' },
  { id: 'v19', nombre: 'Vela Aromática Lilas & Musgo', aroma: 'Lila / Musgo', precio: 32000, imagen: 'assets/images/velas/vela-lilas-musgo.jpg' },
  { id: 'v20', nombre: 'Vela Aromática Magnolia & Seda', aroma: 'Magnolia', precio: 42000, imagen: 'assets/images/velas/vela-magnolia-seda.jpg' },
];

// ─── RAMOS DE LISTÓN (20 variedades) ──────────────────────────────────────────
const RAMOS_LISTON = [
  { id: 'rl01', nombre: 'Ramo Buchón Listón Rojo Pasión', colores: 'Rojo Carmesí', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-rojo-pasion.jpg' },
  { id: 'rl02', nombre: 'Ramo Buchón Listón Rosa Pastel', colores: 'Rosa / Blush', flores: 15, precio: 85000, imagen: 'assets/images/ramos-liston/ramo-liston-rosa-pastel.jpg' },
  { id: 'rl03', nombre: 'Ramo Buchón Listón Morado & Dorado', colores: 'Morado / Dorado', flores: 15, precio: 95000, imagen: 'assets/images/ramos-liston/ramo-liston-morado-dorado.jpg' },
  { id: 'rl04', nombre: 'Ramo Buchón Listón Azul & Blanco', colores: 'Azul / Blanco', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-azul-blanco.jpg' },
  { id: 'rl05', nombre: 'Ramo Buchón Listón Arcoíris', colores: 'Todos los colores', flores: 20, precio: 109000, imagen: 'assets/images/ramos-liston/ramo-liston-arcoiris.jpg' },
  { id: 'rl06', nombre: 'Ramo Buchón Listón Salmón & Coral', colores: 'Salmón / Coral', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-salmon-coral.jpg' },
  { id: 'rl07', nombre: 'Ramo Buchón Listón Vino & Negro', colores: 'Vino / Negro', flores: 15, precio: 95000, imagen: 'assets/images/ramos-liston/ramo-liston-vino-negro.jpg' },
  { id: 'rl08', nombre: 'Ramo Buchón Listón Turquesa & Blanco', colores: 'Turquesa / Blanco', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-turquesa-blanco.jpg' },
  { id: 'rl09', nombre: 'Ramo Buchón Listón Lila & Plateado', colores: 'Lila / Plateado', flores: 15, precio: 95000, imagen: 'assets/images/ramos-liston/ramo-liston-lila-plateado.jpg' },
  { id: 'rl10', nombre: 'Ramo Buchón Listón Fucsia & Dorado', colores: 'Fucsia / Dorado', flores: 15, precio: 99000, imagen: 'assets/images/ramos-liston/ramo-liston-fucsia-dorado.jpg' },
  { id: 'rl11', nombre: 'Ramo Buchón Listón Verde & Blanco', colores: 'Verde / Blanco', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-verde-blanco.jpg' },
  { id: 'rl12', nombre: 'Ramo Buchón Listón Naranja & Amarillo', colores: 'Naranja / Amarillo', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-naranja-amarillo.jpg' },
  { id: 'rl13', nombre: 'Ramo Buchón Listón Beige & Dorado', colores: 'Beige / Dorado', flores: 15, precio: 95000, imagen: 'assets/images/ramos-liston/ramo-liston-beige-dorado.jpg' },
  { id: 'rl14', nombre: 'Ramo Buchón Listón Menta & Lila', colores: 'Menta / Lila', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-menta-lila.jpg' },
  { id: 'rl15', nombre: 'Ramo Buchón Listón Durazno & Crema', colores: 'Durazno / Crema', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-durazno-crema.jpg' },
  { id: 'rl16', nombre: 'Ramo Buchón Listón Magenta & Plateado', colores: 'Magenta / Plateado', flores: 15, precio: 99000, imagen: 'assets/images/ramos-liston/ramo-liston-magenta-plateado.jpg' },
  { id: 'rl17', nombre: 'Ramo Buchón Listón Blanco Nupcial', colores: 'Blanco Puro', flores: 20, precio: 105000, imagen: 'assets/images/ramos-liston/ramo-liston-blanco-puro.jpg' },
  { id: 'rl18', nombre: 'Ramo Buchón Listón Tricolor Colombia', colores: 'Rojo / Amarillo / Azul', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-tricolor-colombia.jpg' },
  { id: 'rl19', nombre: 'Ramo Buchón Listón Celeste & Rosa Baby', colores: 'Celeste / Rosa', flores: 15, precio: 89000, imagen: 'assets/images/ramos-liston/ramo-liston-celeste-rosa.jpg' },
  { id: 'rl20', nombre: 'Ramo Buchón Listón Negro & Dorado Glamour', colores: 'Negro / Dorado', flores: 20, precio: 125000, imagen: 'assets/images/ramos-liston/ramo-liston-negro-dorado-glamour.jpg' },
];

// ─── RAMOS DE LIMPIAPIPAS (20 variedades) ─────────────────────────────────────
const RAMOS_LIMPIAPIPAS = [
  { id: 'rp01', nombre: 'Ramo Limpiapipas Colores Vivos', colores: 'Multicolor', flores: 12, precio: 55000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-colores-vivos.jpg' },
  { id: 'rp02', nombre: 'Ramo Limpiapipas Rojo & Blanco', colores: 'Rojo / Blanco', flores: 12, precio: 52000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-rojo-blanco.jpg' },
  { id: 'rp03', nombre: 'Ramo Limpiapipas Morado & Dorado', colores: 'Morado / Dorado', flores: 12, precio: 62000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-morado-dorado.jpg' },
  { id: 'rp04', nombre: 'Ramo Limpiapipas Girasoles', colores: 'Amarillo / Verde', flores: 10, precio: 55000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-girasoles.jpg' },
  { id: 'rp05', nombre: 'Ramo Limpiapipas Pastel Arcoíris', colores: 'Pastel Rainbow', flores: 15, precio: 68000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-pastel-arcoiris.jpg' },
  { id: 'rp06', nombre: 'Ramo Limpiapipas Azul & Plata', colores: 'Azul / Plateado', flores: 12, precio: 62000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-azul-plata.jpg' },
  { id: 'rp07', nombre: 'Ramo Limpiapipas Fucsia Tropical', colores: 'Fucsia / Naranja', flores: 12, precio: 55000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-fucsia-tropical.jpg' },
  { id: 'rp08', nombre: 'Ramo Limpiapipas Verde & Amarillo', colores: 'Verde / Amarillo', flores: 12, precio: 52000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-verde-amarillo.jpg' },
  { id: 'rp09', nombre: 'Ramo Limpiapipas Coral & Crema', colores: 'Coral / Crema', flores: 12, precio: 55000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-coral-crema.jpg' },
  { id: 'rp10', nombre: 'Ramo Limpiapipas Negro & Rojo', colores: 'Negro / Rojo', flores: 12, precio: 62000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-negro-rojo.jpg' },
  { id: 'rp11', nombre: 'Ramo Limpiapipas Turquesa & Blanco', colores: 'Turquesa / Blanco', flores: 12, precio: 55000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-turquesa-blanco.jpg' },
  { id: 'rp12', nombre: 'Ramo Limpiapipas Dorado Glamour', colores: 'Dorado', flores: 12, precio: 72000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-dorado-glamour.jpg' },
  { id: 'rp13', nombre: 'Ramo Limpiapipas Lila & Rosa', colores: 'Lila / Rosa', flores: 12, precio: 55000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-lila-rosa.jpg' },
  { id: 'rp14', nombre: 'Ramo Limpiapipas Naranja & Rosa', colores: 'Naranja / Rosa', flores: 12, precio: 52000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-naranja-rosa.jpg' },
  { id: 'rp15', nombre: 'Ramo Limpiapipas Blanco Nupcial', colores: 'Blanco Puro', flores: 15, precio: 72000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-blanco-boda.jpg' },
  { id: 'rp16', nombre: 'Ramo Limpiapipas Primavera', colores: 'Lavanda / Rosa / Blanco', flores: 15, precio: 65000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-primavera.jpg' },
  { id: 'rp17', nombre: 'Ramo Limpiapipas Burdeos & Durazno', colores: 'Burdeos / Durazno', flores: 12, precio: 62000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-burdeos-durazno.jpg' },
  { id: 'rp18', nombre: 'Ramo Limpiapipas Menta & Blanco', colores: 'Menta / Blanco', flores: 12, precio: 52000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-menta-blanco.jpg' },
  { id: 'rp19', nombre: 'Ramo Limpiapipas Plateado & Blanco', colores: 'Plateado / Blanco', flores: 12, precio: 65000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-plateado-blanco.jpg' },
  { id: 'rp20', nombre: 'Ramo Limpiapipas Amor Eterno Rojo & Dorado', colores: 'Rojo / Dorado', flores: 15, precio: 79000, imagen: 'assets/images/ramos-limpiapipas/ramo-limpiapipas-amor-eterno.jpg' },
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
