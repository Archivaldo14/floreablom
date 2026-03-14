/**
 * Florea Bloomart — Catalog & Bouquet Builder Logic
 * catalogo.js — Dynamic rendering + interactive builder
 */

const CONFIG = {
  whatsappNumber: '15036029725',
  instagramUrl: 'https://www.instagram.com/florea.bloomart/',
  whatsappMessage: 'Hola, quiero hacer un pedido de Florea Bloomart'
};

// ─── STATE ────────────────────────────────────────────────────────────────────
const builderState = {
  flowerType: null,
  selectedFlowers: {},
  ribbonColors: [],
  accessories: [],
  customText: '',
  orderNote: ''
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function waLink(msg) {
  return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
}

function formatCOP(n) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', minimumFractionDigits: 0
  }).format(n);
}

var WA_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

function buildTags(tags) {
  if (!tags || !tags.length) return '';
  var html = '<div class="product-tags">';
  for (var i = 0; i < tags.length; i++) {
    html += '<span class="product-tag">' + tags[i] + '</span>';
  }
  html += '</div>';
  return html;
}

function buildCard(opts) {
  // opts: { imagen, nombre, badge, sub, desc, tags, precio, waMsg, featured, duracion }
  var featured = opts.featured ? ' featured' : '';
  var featBadge = opts.featured ? '<span class="product-featured-badge">&#x2B50; Destacado</span>' : '';
  var desc = opts.desc ? '<div class="product-card-desc">' + opts.desc + '</div>' : '';
  var duracion = opts.duracion ? ' &middot; ' + opts.duracion : '';
  var link = waLink(opts.waMsg);

  return '<div class="product-card' + featured + '">' +
    featBadge +
    '<div class="product-card-img">' +
      '<img src="' + opts.imagen + '" alt="' + opts.nombre + '" loading="lazy" onerror="this.parentElement.style.background=\'#F5E6E0\'">' +
      '<span class="product-card-badge">' + opts.badge + '</span>' +
    '</div>' +
    '<div class="product-card-body">' +
      '<div class="product-card-name">' + opts.nombre + '</div>' +
      '<div class="product-card-sub">' + opts.sub + duracion + '</div>' +
      desc +
      buildTags(opts.tags) +
      '<div class="product-card-price">' + formatCOP(opts.precio) + '<span class="price-unit"> c/u</span></div>' +
      '<div class="product-card-actions">' +
        '<a href="' + link + '" target="_blank" rel="noopener" class="btn-wa-small">' +
          WA_ICON + ' Pedir por WhatsApp' +
        '</a>' +
      '</div>' +
    '</div>' +
  '</div>';
}

// ─── RENDER GRID ─────────────────────────────────────────────────────────────
function renderGrid(containerId, items, cardFn) {
  var el = document.getElementById(containerId);
  if (!el) return;
  var html = '';
  for (var i = 0; i < items.length; i++) {
    html += cardFn(items[i]);
  }
  el.innerHTML = html;
}

// ─── CARD BUILDERS ───────────────────────────────────────────────────────────
function listonCard(p) {
  var msg = 'Hola! Me interesa la ' + p.nombre + ' (' + formatCOP(p.precio) + '). Tienen disponible?';
  var hexColor = p.hex && p.hex.includes('gradient') ? 'conic-gradient(red,orange,yellow,green,blue,purple)' : (p.hex || '#C9857A');
  return buildCard({
    imagen: p.imagen,
    nombre: p.nombre,
    badge: p.color,
    sub: '<span class="color-dot" style="background:' + hexColor + '"></span> Flor de List&oacute;n Satinado &middot; Hecha a mano',
    desc: p.descripcion || '',
    tags: p.tags || [],
    precio: p.precio,
    waMsg: msg,
    featured: p.destacado || false
  });
}

function limpiapipasCard(p) {
  var msg = 'Hola! Me interesa la ' + p.nombre + ' (' + formatCOP(p.precio) + '). Tienen disponible?';
  return buildCard({
    imagen: p.imagen,
    nombre: p.nombre,
    badge: p.color,
    sub: '<span class="color-dot" style="background:' + (p.hex || '#C9857A') + '"></span> Flor de Limpiapipas Artesanal',
    desc: p.descripcion || '',
    tags: p.tags || [],
    precio: p.precio,
    waMsg: msg,
    featured: p.destacado || false
  });
}

function velaCard(p) {
  var msg = 'Hola! Me interesa la ' + p.nombre + ' - Aroma: ' + p.aroma + ' (' + formatCOP(p.precio) + '). Tienen disponible?';
  return buildCard({
    imagen: p.imagen,
    nombre: p.nombre,
    badge: '&#x1F56F;&#xFE0F; ' + p.aroma,
    sub: 'Vela Arom&aacute;tica de Soya',
    duracion: p.duracion || '',
    desc: p.descripcion || '',
    tags: p.tags || [],
    precio: p.precio,
    waMsg: msg,
    featured: p.destacado || false
  });
}

function ramoCard(p, tipo) {
  var subtipo = tipo === 'liston' ? 'List&oacute;n Satinado' : 'Limpiapipas';
  var msg = 'Hola! Me interesa el ' + p.nombre + ' - ' + p.flores + ' flores en ' + p.colores + ' (' + formatCOP(p.precio) + '). Tienen disponible?';
  return buildCard({
    imagen: p.imagen,
    nombre: p.nombre,
    badge: '&#x1F490; ' + p.flores + ' flores',
    sub: 'Ramo Buch&oacute;n de ' + subtipo + ' &middot; ' + p.colores,
    desc: p.descripcion || '',
    tags: p.tags || [],
    precio: p.precio,
    waMsg: msg,
    featured: p.destacado || false
  });
}

// ─── INIT GRIDS ──────────────────────────────────────────────────────────────
function initGrids() {
  renderGrid('grid-liston', FLORES_LISTON, listonCard);
  renderGrid('grid-limpiapipas', FLORES_LIMPIAPIPAS, limpiapipasCard);
  renderGrid('grid-velas', VELAS_AROMATICAS, velaCard);
  renderGrid('grid-ramos-liston', RAMOS_LISTON, function(r) { return ramoCard(r, 'liston'); });
  renderGrid('grid-ramos-limpiapipas', RAMOS_LIMPIAPIPAS, function(r) { return ramoCard(r, 'limpiapipas'); });
}

// ─── BOUQUET BUILDER ─────────────────────────────────────────────────────────

// STEP 1
function selectFlowerType(type, cardEl) {
  builderState.flowerType = type;
  builderState.selectedFlowers = {};
  var cards = document.querySelectorAll('.flower-type-card');
  for (var i = 0; i < cards.length; i++) {
    cards[i].classList.remove('selected');
  }
  cardEl.classList.add('selected');
  var btn = document.getElementById('btn-step1');
  if (btn) btn.disabled = false;
}

// STEP 2 — render flower palette
function renderFlowerPalette() {
  var palette = document.getElementById('flowerPalette');
  if (!palette) return;
  var flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  var html = '';
  for (var i = 0; i < flowers.length; i++) {
    var f = flowers[i];
    var count = builderState.selectedFlowers[f.id] || 0;
    var shortName = f.nombre.replace('Rosa de List\u00f3n ', '').replace('Flor de Limpiapipas ', '');
    html += '<div class="palette-flower ' + (count > 0 ? 'selected' : '') + '" id="pf-' + f.id + '">' +
      '<img src="' + f.imagen + '" alt="' + f.nombre + '" loading="lazy" onerror="this.src=\'\'">' +
      '<div class="palette-flower-info">' +
        '<div class="palette-flower-name">' + shortName + '</div>' +
        '<div class="palette-flower-price">' + formatCOP(f.precio) + '</div>' +
      '</div>' +
      '<div class="palette-flower-count" id="count-' + f.id + '">' + count + '</div>' +
      '<div class="palette-flower-btns">' +
        '<button class="btn-add-flower" onclick="changeFlowerCount(\'' + f.id + '\', 1)">+</button>' +
        '<button class="btn-remove-flower" onclick="changeFlowerCount(\'' + f.id + '\', -1)">&minus;</button>' +
      '</div>' +
    '</div>';
  }
  palette.innerHTML = html;
  updateSelectionSummary();
}

function changeFlowerCount(id, delta) {
  var flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  var flower = null;
  for (var i = 0; i < flowers.length; i++) {
    if (flowers[i].id === id) { flower = flowers[i]; break; }
  }
  if (!flower) return;

  var current = builderState.selectedFlowers[id] || 0;
  var newCount = Math.max(0, current + delta);
  var total = getTotalFlowers() - current + newCount;

  if (total > 30) { alert('M\u00e1ximo 30 flores por ramo.'); return; }

  if (newCount === 0) {
    delete builderState.selectedFlowers[id];
  } else {
    builderState.selectedFlowers[id] = newCount;
  }

  var card = document.getElementById('pf-' + id);
  var countEl = document.getElementById('count-' + id);
  if (card) card.classList.toggle('selected', newCount > 0);
  if (countEl) countEl.textContent = newCount;

  updateSelectionSummary();
}

function getTotalFlowers() {
  var vals = Object.values(builderState.selectedFlowers);
  var total = 0;
  for (var i = 0; i < vals.length; i++) total += vals[i];
  return total;
}

function getFlowersCost() {
  var flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  var sum = 0;
  var entries = Object.entries(builderState.selectedFlowers);
  for (var i = 0; i < entries.length; i++) {
    var id = entries[i][0], count = entries[i][1];
    for (var j = 0; j < flowers.length; j++) {
      if (flowers[j].id === id) { sum += flowers[j].precio * count; break; }
    }
  }
  return sum;
}

function updateSelectionSummary() {
  var total = getTotalFlowers();
  var cost = getFlowersCost();
  var countEl = document.getElementById('selectedCount');
  var costEl = document.getElementById('selectionCost');
  if (countEl) countEl.textContent = total + ' flores seleccionadas';
  if (costEl) costEl.textContent = formatCOP(cost);
  var btn = document.getElementById('btn-step2');
  if (btn) btn.disabled = total < 6;
}

// STEP 3 — ribbon colors
function renderRibbonColors() {
  var grid = document.getElementById('colorRibbonGrid');
  if (!grid) return;
  var html = '';
  for (var i = 0; i < COLORES_LISTON.length; i++) {
    var c = COLORES_LISTON[i];
    var sel = builderState.ribbonColors.indexOf(c.color) >= 0 ? ' selected' : '';
    html += '<button class="ribbon-color-btn' + sel + '" onclick="toggleRibbon(\'' + c.color + '\')">' +
      '<span class="ribbon-swatch" style="background:' + c.hex + '"></span>' + c.color +
    '</button>';
  }
  grid.innerHTML = html;
  updateRibbonDisplay();
}

function toggleRibbon(color) {
  var idx = builderState.ribbonColors.indexOf(color);
  if (idx >= 0) {
    builderState.ribbonColors.splice(idx, 1);
  } else {
    if (builderState.ribbonColors.length >= 2) {
      builderState.ribbonColors.shift();
    }
    builderState.ribbonColors.push(color);
  }
  renderRibbonColors();
}

function updateRibbonDisplay() {
  var el = document.getElementById('ribbonColors');
  if (el) el.textContent = builderState.ribbonColors.length ? builderState.ribbonColors.join(' & ') : 'Ninguno';
}

// STEP 4 — accessories
function renderAccessories() {
  var grid = document.getElementById('accessoriesGrid');
  if (!grid) return;
  var html = '';
  for (var i = 0; i < ACCESORIOS.length; i++) {
    var a = ACCESORIOS[i];
    var sel = builderState.accessories.indexOf(a.id) >= 0 ? ' selected' : '';
    html += '<div class="accessory-card' + sel + '" onclick="toggleAccessory(\'' + a.id + '\')">' +
      '<span class="acc-emoji">' + a.emoji + '</span>' +
      '<div class="acc-name">' + a.nombre + '</div>' +
      '<div class="acc-price">' + formatCOP(a.precio) + '</div>' +
    '</div>';
  }
  grid.innerHTML = html;
}

function toggleAccessory(id) {
  var idx = builderState.accessories.indexOf(id);
  if (idx >= 0) {
    builderState.accessories.splice(idx, 1);
  } else {
    builderState.accessories.push(id);
  }
  renderAccessories();
}

// STEP 5 — summary
function renderOrderSummary() {
  var flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  var summaryEl = document.getElementById('orderSummary');
  var totalEl = document.getElementById('orderTotal');
  var rows = [];
  var total = 0;

  var entries = Object.entries(builderState.selectedFlowers);
  for (var i = 0; i < entries.length; i++) {
    var id = entries[i][0], count = entries[i][1];
    for (var j = 0; j < flowers.length; j++) {
      if (flowers[j].id === id) {
        var sub = flowers[j].precio * count;
        total += sub;
        rows.push('<div class="order-summary-row"><span>' + flowers[j].nombre + ' &times; ' + count + '</span><strong>' + formatCOP(sub) + '</strong></div>');
        break;
      }
    }
  }

  if (builderState.ribbonColors.length) {
    rows.push('<div class="order-summary-row"><span>&#x1F3C0; List&oacute;n: ' + builderState.ribbonColors.join(' & ') + '</span><strong>Incluido</strong></div>');
  }

  for (var k = 0; k < builderState.accessories.length; k++) {
    var accId = builderState.accessories[k];
    for (var m = 0; m < ACCESORIOS.length; m++) {
      if (ACCESORIOS[m].id === accId) {
        total += ACCESORIOS[m].precio;
        rows.push('<div class="order-summary-row"><span>' + ACCESORIOS[m].emoji + ' ' + ACCESORIOS[m].nombre + '</span><strong>' + formatCOP(ACCESORIOS[m].precio) + '</strong></div>');
        break;
      }
    }
  }

  var txtEl = document.getElementById('customText');
  var txt = txtEl ? txtEl.value.trim() : '';
  if (txt) {
    builderState.customText = txt;
    var letters = txt.replace(/\s/g, '').length;
    var cost = letters * 3500;
    total += cost;
    rows.push('<div class="order-summary-row"><span>&#x270D;&#xFE0F; "' + txt + '" (' + letters + ' letras)</span><strong>' + formatCOP(cost) + '</strong></div>');
  }

  if (summaryEl) {
    summaryEl.innerHTML = rows.length ? rows.join('') : '<p style="color:rgba(255,255,255,0.5);text-align:center;padding:16px">Agrega flores para ver el resumen</p>';
  }
  if (totalEl) {
    totalEl.innerHTML = '<span>Total Estimado</span><span class="order-total-price">' + formatCOP(total) + '</span>';
  }
}

// ─── NAVIGATE STEPS ──────────────────────────────────────────────────────────
function goToStep(step) {
  if (step === 2 && !builderState.flowerType) { alert('Selecciona el tipo de flor primero'); return; }
  if (step === 3 && getTotalFlowers() < 6) { alert('Agrega al menos 6 flores para continuar'); return; }

  if (step === 2) renderFlowerPalette();
  if (step === 3) renderRibbonColors();
  if (step === 4) renderAccessories();
  if (step === 5) renderOrderSummary();

  var steps = document.querySelectorAll('.builder-step');
  for (var i = 0; i < steps.length; i++) {
    steps[i].classList.remove('active');
  }
  var target = document.getElementById('step' + step);
  if (target) {
    target.classList.add('active');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  var progSteps = document.querySelectorAll('.progress-step');
  for (var j = 0; j < progSteps.length; j++) {
    progSteps[j].classList.toggle('active', parseInt(progSteps[j].dataset.step) === step);
  }
}

// ─── SEND WHATSAPP ORDER ─────────────────────────────────────────────────────
function sendBouquetOrder() {
  var flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  var tipo = builderState.flowerType === 'liston' ? 'List\u00f3n Satinado' : 'Limpiapipas';

  var msg = 'PEDIDO RAMO PERSONALIZADO - FLOREA BLOOMART\n\n';
  msg += 'Tipo de flores: ' + tipo + '\n\n';
  msg += 'Flores seleccionadas:\n';

  var total = 0;
  var entries = Object.entries(builderState.selectedFlowers);
  for (var i = 0; i < entries.length; i++) {
    var id = entries[i][0], count = entries[i][1];
    for (var j = 0; j < flowers.length; j++) {
      if (flowers[j].id === id) {
        var sub = flowers[j].precio * count;
        total += sub;
        msg += '  - ' + flowers[j].nombre + ' x' + count + ' = ' + formatCOP(sub) + '\n';
        break;
      }
    }
  }

  if (builderState.ribbonColors.length) {
    msg += '\nList\u00f3n de envoltura: ' + builderState.ribbonColors.join(' & ') + '\n';
  }

  if (builderState.accessories.length) {
    msg += '\nAccesorios:\n';
    for (var k = 0; k < builderState.accessories.length; k++) {
      var accId = builderState.accessories[k];
      for (var m = 0; m < ACCESORIOS.length; m++) {
        if (ACCESORIOS[m].id === accId) {
          total += ACCESORIOS[m].precio;
          msg += '  - ' + ACCESORIOS[m].nombre + ' = ' + formatCOP(ACCESORIOS[m].precio) + '\n';
          break;
        }
      }
    }
  }

  var txtEl = document.getElementById('customText');
  var txt = txtEl ? txtEl.value.trim() : '';
  if (txt) {
    var letters = txt.replace(/\s/g, '').length;
    var cost = letters * 3500;
    total += cost;
    msg += '\nTexto personalizado: "' + txt + '" (' + letters + ' letras) = ' + formatCOP(cost) + '\n';
  }

  msg += '\nTOTAL ESTIMADO: ' + formatCOP(total) + '\n';

  var noteEl = document.getElementById('orderNote');
  var note = noteEl ? noteEl.value.trim() : '';
  if (note) msg += '\nNotas especiales:\n"' + note + '"\n';

  msg += '\nGracias! Me contacto para confirmar disponibilidad y tiempo de entrega.';

  window.open(waLink(msg), '_blank');
}

// ─── STICKY HEADER ───────────────────────────────────────────────────────────
window.addEventListener('scroll', function() {
  var header = document.getElementById('site-header');
  if (header) header.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── ACTIVE NAV ──────────────────────────────────────────────────────────────
function updateActiveNav() {
  var sections = ['flores-liston', 'flores-limpiapipas', 'velas', 'ramos-liston', 'ramos-limpiapipas', 'bouquet-builder'];
  var current = '';
  for (var i = 0; i < sections.length; i++) {
    var el = document.getElementById(sections[i]);
    if (el && window.scrollY >= el.offsetTop - 120) current = sections[i];
  }
  var btns = document.querySelectorAll('.cat-btn');
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.toggle('active', btns[j].getAttribute('href') === '#' + current);
  }
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

// ─── MOBILE NAV ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  try {
    initGrids();
  } catch(e) {
    console.error('Error initializing grids:', e);
  }

  var hamburger = document.getElementById('navHamburger');
  var navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
  }
});
