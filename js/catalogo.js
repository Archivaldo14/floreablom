/**
 * Florea Bloomart — Catalog & Bouquet Builder Logic
 * catalogo.js — Dynamic rendering + interactive builder
 */

const CONFIG = {
  whatsappNumber: '573001234567',
  instagramUrl: 'https://www.instagram.com/florea.bloomart/',
  whatsappMessage: 'Hola, quiero hacer un pedido de Florea Bloomart ✨'
};

// ─── STATE ────────────────────────────────────────────────────────────────────
const builderState = {
  flowerType: null,         // 'liston' | 'limpiapipas'
  selectedFlowers: {},      // { id: count }
  ribbonColors: [],         // max 2
  accessories: [],          // [ accId, ... ]
  customText: '',
  orderNote: ''
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function waLink(msg) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function formatCOP(n) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', minimumFractionDigits: 0
  }).format(n);
}

// ─── RENDER GRID ─────────────────────────────────────────────────────────────
function renderGrid(containerId, items, cardFn) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = items.map(cardFn).join('');
}

function listonCard(p) {
  const msg = `Hola! Me interesa la ${p.nombre} (${formatCOP(p.precio)}). ¿Tienen disponible?`;
  return `
  <div class="product-card">
    <div class="product-card-img">
      <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.style.display='none'">
      <span class="product-card-badge">${p.color}</span>
    </div>
    <div class="product-card-body">
      <div class="product-card-name">${p.nombre}</div>
      <div class="product-card-sub">
        <span class="color-dot" style="background:${p.hex.includes('gradient') ? 'conic-gradient(red,orange,yellow,green,blue,purple)' : p.hex}"></span>
        Flor de Listón Satinado
      </div>
      <div class="product-card-price">${formatCOP(p.precio)}</div>
      <div class="product-card-actions">
        <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn-wa-small">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Pedir
        </a>
      </div>
    </div>
  </div>`;
}

function limpiapipasCard(p) {
  const msg = `Hola! Me interesa la ${p.nombre} (${formatCOP(p.precio)}). ¿Tienen disponible?`;
  return `
  <div class="product-card">
    <div class="product-card-img">
      <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.style.display='none'">
      <span class="product-card-badge">${p.color}</span>
    </div>
    <div class="product-card-body">
      <div class="product-card-name">${p.nombre}</div>
      <div class="product-card-sub">
        <span class="color-dot" style="background:${p.hex}"></span>
        Flor de Limpiapipas
      </div>
      <div class="product-card-price">${formatCOP(p.precio)}</div>
      <div class="product-card-actions">
        <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn-wa-small">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Pedir
        </a>
      </div>
    </div>
  </div>`;
}

function velaCard(p) {
  const msg = `Hola! Me interesa la ${p.nombre} — Aroma: ${p.aroma} (${formatCOP(p.precio)}). ¿Tienen disponible?`;
  return `
  <div class="product-card">
    <div class="product-card-img">
      <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.style.display='none'">
      <span class="product-card-badge">🕯️ ${p.aroma}</span>
    </div>
    <div class="product-card-body">
      <div class="product-card-name">${p.nombre}</div>
      <div class="product-card-sub">Vela Aromática Artesanal de Soya</div>
      <div class="product-card-price">${formatCOP(p.precio)}</div>
      <div class="product-card-actions">
        <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn-wa-small">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Pedir
        </a>
      </div>
    </div>
  </div>`;
}

function ramoCard(p, tipo) {
  const subtipo = tipo === 'liston' ? 'Listón Satinado' : 'Limpiapipas';
  const msg = `Hola! Me interesa el ${p.nombre} — ${p.flores} flores en ${p.colores} (${formatCOP(p.precio)}). ¿Tienen disponible?`;
  return `
  <div class="product-card">
    <div class="product-card-img">
      <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.style.display='none'">
      <span class="product-card-badge">💐 ${p.flores} flores</span>
    </div>
    <div class="product-card-body">
      <div class="product-card-name">${p.nombre}</div>
      <div class="product-card-sub">Ramo Buchón de ${subtipo} · ${p.colores}</div>
      <div class="product-card-price">${formatCOP(p.precio)}</div>
      <div class="product-card-actions">
        <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn-wa-small">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Pedir
        </a>
      </div>
    </div>
  </div>`;
}

// ─── INIT GRIDS ──────────────────────────────────────────────────────────────
function initGrids() {
  renderGrid('grid-liston', FLORES_LISTON, listonCard);
  renderGrid('grid-limpiapipas', FLORES_LIMPIAPIPAS, limpiapipasCard);
  renderGrid('grid-velas', VELAS_AROMATICAS, velaCard);
  renderGrid('grid-ramos-liston', RAMOS_LISTON, r => ramoCard(r, 'liston'));
  renderGrid('grid-ramos-limpiapipas', RAMOS_LIMPIAPIPAS, r => ramoCard(r, 'limpiapipas'));
}

// ─── BOUQUET BUILDER ─────────────────────────────────────────────────────────

// STEP 1
function selectFlowerType(type, cardEl) {
  builderState.flowerType = type;
  builderState.selectedFlowers = {};
  document.querySelectorAll('.flower-type-card').forEach(c => c.classList.remove('selected'));
  cardEl.classList.add('selected');
  document.getElementById('btn-step1').disabled = false;
}

// STEP 2 — render flower palette
function renderFlowerPalette() {
  const palette = document.getElementById('flowerPalette');
  if (!palette) return;
  const flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  palette.innerHTML = flowers.map(f => {
    const count = builderState.selectedFlowers[f.id] || 0;
    return `
    <div class="palette-flower ${count > 0 ? 'selected' : ''}" id="pf-${f.id}">
      <img src="${f.imagen}" alt="${f.nombre}" loading="lazy" onerror="this.src=''">
      <div class="palette-flower-info">
        <div class="palette-flower-name">${f.nombre.replace('Rosa de Listón ', '').replace('Flor de Limpiapipas ', '')}</div>
        <div class="palette-flower-price">${formatCOP(f.precio)}</div>
      </div>
      <div class="palette-flower-count" id="count-${f.id}">${count}</div>
      <div class="palette-flower-btns">
        <button class="btn-add-flower" onclick="changeFlowerCount('${f.id}', 1)">+</button>
        <button class="btn-remove-flower" onclick="changeFlowerCount('${f.id}', -1)">−</button>
      </div>
    </div>`;
  }).join('');
  updateSelectionSummary();
}

function changeFlowerCount(id, delta) {
  const flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  const flower = flowers.find(f => f.id === id);
  if (!flower) return;

  const current = builderState.selectedFlowers[id] || 0;
  const newCount = Math.max(0, current + delta);
  const total = getTotalFlowers() - current + newCount;

  if (total > 30) { alert('Máximo 30 flores por ramo.'); return; }

  if (newCount === 0) {
    delete builderState.selectedFlowers[id];
  } else {
    builderState.selectedFlowers[id] = newCount;
  }

  const card = document.getElementById(`pf-${id}`);
  const countEl = document.getElementById(`count-${id}`);
  if (card) card.classList.toggle('selected', newCount > 0);
  if (countEl) countEl.textContent = newCount;

  updateSelectionSummary();
}

function getTotalFlowers() {
  return Object.values(builderState.selectedFlowers).reduce((a, b) => a + b, 0);
}

function getFlowersCost() {
  const flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  return Object.entries(builderState.selectedFlowers).reduce((sum, [id, count]) => {
    const f = flowers.find(x => x.id === id);
    return sum + (f ? f.precio * count : 0);
  }, 0);
}

function updateSelectionSummary() {
  const total = getTotalFlowers();
  const cost = getFlowersCost();
  const countEl = document.getElementById('selectedCount');
  const costEl = document.getElementById('selectionCost');
  if (countEl) countEl.textContent = `${total} flores seleccionadas`;
  if (costEl) costEl.textContent = formatCOP(cost);

  const btn = document.getElementById('btn-step2');
  if (btn) btn.disabled = total < 6;
}

// STEP 3 — ribbon colors
function renderRibbonColors() {
  const grid = document.getElementById('colorRibbonGrid');
  if (!grid) return;
  grid.innerHTML = COLORES_LISTON.map(c => `
    <button class="ribbon-color-btn ${builderState.ribbonColors.includes(c.color) ? 'selected' : ''}"
            onclick="toggleRibbon('${c.color}')" >
      <span class="ribbon-swatch" style="background:${c.hex}"></span>
      ${c.color}
    </button>
  `).join('');
  updateRibbonDisplay();
}

function toggleRibbon(color) {
  const idx = builderState.ribbonColors.indexOf(color);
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
  const el = document.getElementById('ribbonColors');
  if (el) el.textContent = builderState.ribbonColors.length ? builderState.ribbonColors.join(' & ') : 'Ninguno';
  document.querySelectorAll('.ribbon-color-btn').forEach(btn => {
    const c = btn.textContent.trim();
    btn.classList.toggle('selected', builderState.ribbonColors.includes(c));
  });
}

// STEP 4 — accessories
function renderAccessories() {
  const grid = document.getElementById('accessoriesGrid');
  if (!grid) return;
  grid.innerHTML = ACCESORIOS.map(a => `
    <div class="accessory-card ${builderState.accessories.includes(a.id) ? 'selected' : ''}"
         onclick="toggleAccessory('${a.id}')">
      <span class="acc-emoji">${a.emoji}</span>
      <div class="acc-name">${a.nombre}</div>
      <div class="acc-price">${formatCOP(a.precio)}</div>
    </div>
  `).join('');
}

function toggleAccessory(id) {
  const idx = builderState.accessories.indexOf(id);
  if (idx >= 0) {
    builderState.accessories.splice(idx, 1);
  } else {
    builderState.accessories.push(id);
  }
  renderAccessories();
}

// STEP 5 — summary
function renderOrderSummary() {
  const flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  const summaryEl = document.getElementById('orderSummary');
  const totalEl = document.getElementById('orderTotal');

  // Build items
  let rows = [];
  let total = 0;

  // Flores
  Object.entries(builderState.selectedFlowers).forEach(([id, count]) => {
    const f = flowers.find(x => x.id === id);
    if (!f) return;
    const sub = f.precio * count;
    total += sub;
    rows.push(`<div class="order-summary-row"><span>${f.nombre} × ${count}</span><strong>${formatCOP(sub)}</strong></div>`);
  });

  // Listones
  if (builderState.ribbonColors.length) {
    rows.push(`<div class="order-summary-row"><span>🎀 Listón: ${builderState.ribbonColors.join(' & ')}</span><strong>Incluido</strong></div>`);
  }

  // Accesorios
  builderState.accessories.forEach(id => {
    const a = ACCESORIOS.find(x => x.id === id);
    if (!a) return;
    total += a.precio;
    rows.push(`<div class="order-summary-row"><span>${a.emoji} ${a.nombre}</span><strong>${formatCOP(a.precio)}</strong></div>`);
  });

  // Texto personalizado
  const txt = document.getElementById('customText')?.value?.trim();
  if (txt) {
    builderState.customText = txt;
    const letters = txt.replace(/\s/g, '').length;
    const cost = letters * 3500;
    total += cost;
    rows.push(`<div class="order-summary-row"><span>✍️ "${txt}" (${letters} letras)</span><strong>${formatCOP(cost)}</strong></div>`);
  }

  if (summaryEl) summaryEl.innerHTML = rows.join('') || '<p style="color:rgba(255,255,255,0.5); text-align:center; padding: 16px">Agrega flores y accesorios para ver el resumen</p>';
  if (totalEl) totalEl.innerHTML = `<span>Total Estimado</span><span class="order-total-price">${formatCOP(total)}</span>`;
}

// ─── NAVIGATE STEPS ──────────────────────────────────────────────────────────
function goToStep(step) {
  // Validations
  if (step === 2 && !builderState.flowerType) { alert('Selecciona el tipo de flor primero'); return; }
  if (step === 3 && getTotalFlowers() < 6) { alert('Agrega al menos 6 flores para continuar'); return; }

  // Pre-render next step
  if (step === 2) renderFlowerPalette();
  if (step === 3) renderRibbonColors();
  if (step === 4) renderAccessories();
  if (step === 5) renderOrderSummary();

  // Show/hide
  document.querySelectorAll('.builder-step').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`step${step}`);
  if (target) { target.classList.add('active'); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // Update progress
  document.querySelectorAll('.progress-step').forEach(p => {
    p.classList.toggle('active', parseInt(p.dataset.step) === step);
  });
}

// ─── SEND WHATSAPP ORDER ─────────────────────────────────────────────────────
function sendBouquetOrder() {
  const flowers = builderState.flowerType === 'liston' ? FLORES_LISTON : FLORES_LIMPIAPIPAS;
  const tipo = builderState.flowerType === 'liston' ? 'Listón Satinado' : 'Limpiapipas';

  let msg = `🌸 *PEDIDO RAMO PERSONALIZADO — FLOREA BLOOMART*\n\n`;
  msg += `*Tipo de flores:* ${tipo}\n\n`;

  // Flores
  msg += `*Flores seleccionadas:*\n`;
  let total = 0;
  Object.entries(builderState.selectedFlowers).forEach(([id, count]) => {
    const f = flowers.find(x => x.id === id);
    if (!f) return;
    const sub = f.precio * count;
    total += sub;
    msg += `  • ${f.nombre} × ${count} = ${formatCOP(sub)}\n`;
  });

  // Listones
  if (builderState.ribbonColors.length) {
    msg += `\n*Listón de envoltura:* ${builderState.ribbonColors.join(' & ')}\n`;
  }

  // Accesorios
  if (builderState.accessories.length) {
    msg += `\n*Accesorios:*\n`;
    builderState.accessories.forEach(id => {
      const a = ACCESORIOS.find(x => x.id === id);
      if (!a) return;
      total += a.precio;
      msg += `  • ${a.emoji} ${a.nombre} = ${formatCOP(a.precio)}\n`;
    });
  }

  // Texto personalizado
  const txt = document.getElementById('customText')?.value?.trim();
  if (txt) {
    const letters = txt.replace(/\s/g, '').length;
    const cost = letters * 3500;
    total += cost;
    msg += `\n*Texto personalizado:* "${txt}" (${letters} letras) = ${formatCOP(cost)}\n`;
  }

  msg += `\n*TOTAL ESTIMADO: ${formatCOP(total)}*\n`;

  // Note
  const note = document.getElementById('orderNote')?.value?.trim();
  if (note) msg += `\n*Notas especiales:*\n"${note}"\n`;

  msg += `\n¡Gracias! Me contacto para confirmar disponibilidad y tiempo de entrega 🌸`;

  window.open(waLink(msg), '_blank');
}

// ─── STICKY HEADER ───────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const header = document.getElementById('site-header');
  if (header) header.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── ACTIVE NAV ──────────────────────────────────────────────────────────────
function updateActiveNav() {
  const sections = ['flores-liston', 'flores-limpiapipas', 'velas', 'ramos-liston', 'ramos-limpiapipas', 'bouquet-builder'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

// ─── MOBILE NAV ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initGrids();

  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
  }
});
