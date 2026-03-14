/**
 * FLOREA BLOOMART — Bouquet Builder
 * Constructor de ramos interactivo: flores + listones + letras + accesorios
 */
"use strict";

/* ─── CATÁLOGO COMPLETO POR TIPO ─────────────────────────── */
const FLORES_LISTON = [
  { id:"l1", nombre:"Rosa Roja",    precio:8000,  img:"assets/images/liston-rojo.jpg",    color:"#c0392b", tipo:"liston" },
  { id:"l2", nombre:"Rosa Rosada",  precio:8000,  img:"assets/images/liston-rosado.jpg",  color:"#e91e8c", tipo:"liston" },
  { id:"l3", nombre:"Rosa Morada",  precio:8000,  img:"assets/images/liston-morado.jpg",  color:"#7b1fa2", tipo:"liston" },
  { id:"l4", nombre:"Rosa Azul",    precio:8000,  img:"assets/images/liston-azul.jpg",    color:"#1565c0", tipo:"liston" },
  { id:"l5", nombre:"Rosa Blanca",  precio:8000,  img:"assets/images/liston-blanco.jpg",  color:"#e0e0e0", tipo:"liston" },
  { id:"l6", nombre:"Rosa Dorada",  precio:9000,  img:"assets/images/liston-dorado.jpg",  color:"#c9a96e", tipo:"liston" },
];

const FLORES_LIMPIAPIPAS = [
  { id:"p1", nombre:"Rosa Roja",    precio:5000,  img:"assets/images/limpiapipas-rojo.jpg",    color:"#e53935", tipo:"limpiapipas" },
  { id:"p2", nombre:"Rosa Rosada",  precio:5000,  img:"assets/images/limpiapipas-rosado.jpg",  color:"#ec407a", tipo:"limpiapipas" },
  { id:"p3", nombre:"Girasol",      precio:5000,  img:"assets/images/limpiapipas-girasol.jpg", color:"#fdd835", tipo:"limpiapipas" },
  { id:"p4", nombre:"Lavanda",      precio:5000,  img:"assets/images/limpiapipas-lavanda.jpg", color:"#ab47bc", tipo:"limpiapipas" },
];

const VELAS = [
  { id:"v1", nombre:"Vela Rosas",       precio:35000, img:"assets/images/vela-rosas.jpg",        color:"#f8bbd0", tipo:"vela" },
  { id:"v2", nombre:"Vela Lavanda",     precio:35000, img:"assets/images/vela-lavanda.jpg",       color:"#ce93d8", tipo:"vela" },
  { id:"v3", nombre:"Vela Rosa Roja",   precio:38000, img:"assets/images/vela-rosa-roja.jpg",     color:"#ef9a9a", tipo:"vela" },
  { id:"v4", nombre:"Set Botánico x3",  precio:95000, img:"assets/images/vela-set-botanico.jpg",  color:"#c8e6c9", tipo:"vela" },
];

const LISTONES_COLORES = [
  { id:"r1", nombre:"Rojo Pasión",    hex:"#e53935" },
  { id:"r2", nombre:"Rosa Chicle",    hex:"#e91e8c" },
  { id:"r3", nombre:"Morado Real",    hex:"#7b1fa2" },
  { id:"r4", nombre:"Azul Cielo",     hex:"#1e88e5" },
  { id:"r5", nombre:"Dorado Luxury",  hex:"#c9a96e" },
  { id:"r6", nombre:"Negro Elegante", hex:"#1a1a1a" },
  { id:"r7", nombre:"Blanco Perla",   hex:"#f5f0e8" },
  { id:"r8", nombre:"Verde Esmeralda",hex:"#2e7d32" },
];

const FUENTES = [
  { id:"f1", nombre:"Cormorant",   preview:"Amor", style:"font-family:'Cormorant Garamond',serif;font-size:1.5rem;font-style:italic;" },
  { id:"f2", nombre:"Jost Modern", preview:"Amor", style:"font-family:'Jost',sans-serif;font-size:1.2rem;font-weight:500;letter-spacing:.15em;" },
  { id:"f3", nombre:"Script",      preview:"Amor", style:"font-family:'Dancing Script',cursive;font-size:1.6rem;" },
  { id:"f4", nombre:"Bold",        preview:"AMOR", style:"font-family:'Jost',sans-serif;font-size:1.1rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;" },
];

const ACCESORIOS = [
  { id:"a1", nombre:"Corona Dorada",       icon:"👑", precio:8000  },
  { id:"a2", nombre:"Mariposa Iridiscente",icon:"🦋", precio:5000  },
  { id:"a3", nombre:"Perlas",              icon:"📿", precio:3000  },
  { id:"a4", nombre:"Estrellitas",         icon:"✨", precio:3000  },
  { id:"a5", nombre:"Corazones",           icon:"💖", precio:3000  },
  { id:"a6", nombre:"Accesorio Especial",  icon:"💌", precio:0, custom:true },
];

/* ─── STATE ──────────────────────────────────────────────── */
const state = {
  flores:      {},   // {id: count}
  liston:      null,
  letra:       "",
  fuente:      "f1",
  accesorios:  new Set(),
};

const PRECIO_BASE_RAMO = 15000; // envoltorio base

/* ─── HELPERS ─────────────────────────────────────────────── */
function calcTotal() {
  const floresTotal = Object.entries(state.flores).reduce((sum, [id, qty]) => {
    const all = [...FLORES_LISTON, ...FLORES_LIMPIAPIPAS];
    const f = all.find(x => x.id === id);
    return sum + (f ? f.precio * qty : 0);
  }, 0);
  const accTotal = [...state.accesorios].reduce((sum, id) => {
    const a = ACCESORIOS.find(x => x.id === id);
    return sum + (a && !a.custom ? a.precio : 0);
  }, 0);
  const total = PRECIO_BASE_RAMO + floresTotal + accTotal;
  return total;
}

function formatCOP(n) {
  return new Intl.NumberFormat("es-CO", { style:"currency", currency:"COP", maximumFractionDigits:0 }).format(n);
}

function totalFlores() {
  return Object.values(state.flores).reduce((a,b) => a+b, 0);
}

/* ─── RENDER PREVIEW CANVAS ─────────────────────────────── */
function renderCanvas() {
  const canvas = document.getElementById("bouquetCanvas");
  if (!canvas) return;

  const all = [...FLORES_LISTON, ...FLORES_LIMPIAPIPAS];
  const selected = Object.entries(state.flores).flatMap(([id, count]) => {
    const f = all.find(x => x.id === id);
    return f ? Array(count).fill(f) : [];
  });

  if (selected.length === 0) {
    canvas.innerHTML = `
      <div class="canvas-empty">
        <i class="fas fa-seedling"></i>
        <p>Elige tus flores<br/>para ver el ramo aquí</p>
      </div>`;
    return;
  }

  // Ribbon color
  const ribbonColor = state.liston ? LISTONES_COLORES.find(r => r.id === state.liston)?.hex || "#c9a96e" : "#c9a96e";

  // Build flower positions in a circular arrangement
  const n = Math.min(selected.length, 12);
  const cx = 50, cy = 45;
  const positions = [];
  if (n === 1) {
    positions.push({ x: cx, y: cy, s: 70 });
  } else {
    const rings = n <= 4 ? [{ r: 28, count: n }] : [{ r: 15, count: 1 }, { r: 32, count: n - 1 }];
    rings.forEach(ring => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * 2 * Math.PI - Math.PI / 2;
        positions.push({ x: cx + ring.r * Math.cos(angle), y: cy + ring.r * Math.sin(angle), s: Math.round(50 / Math.sqrt(n) * 1.6) });
      }
    });
  }

  const flowersHTML = selected.slice(0, n).map((f, i) => {
    const p = positions[i] || { x: cx + (Math.random()-0.5)*30, y: cy + (Math.random()-0.5)*30, s: 40 };
    const size = Math.min(Math.max(p.s, 28), 72);
    return `<div class="canvas-flower" style="left:${p.x}%;top:${p.y}%;width:${size}px;height:${size}px;transform:translate(-50%,-50%)">
      <img src="${f.img}" alt="${f.nombre}" loading="lazy" />
    </div>`;
  }).join("");

  const accsHTML = [...state.accesorios].map(id => {
    const a = ACCESORIOS.find(x => x.id === id);
    return a ? `<span class="canvas-acc" title="${a.nombre}">${a.icon}</span>` : "";
  }).join("");

  const labelHTML = state.letra.trim()
    ? `<div class="canvas-label">${state.letra.trim().slice(0, 30)}</div>` : "";

  canvas.innerHTML = `
    <div class="canvas-flowers">${flowersHTML}</div>
    <div class="canvas-accessories">${accsHTML}</div>
    ${labelHTML}
    <div class="canvas-ribbon" style="background:linear-gradient(to top,${ribbonColor}cc,transparent)"></div>
  `;
}

/* ─── RENDER SUMMARY ─────────────────────────────────────── */
function renderSummary() {
  const el = document.getElementById("previewSummary");
  const priceEl = document.getElementById("previewPrice");
  if (!el || !priceEl) return;

  const all = [...FLORES_LISTON, ...FLORES_LIMPIAPIPAS];
  const floresList = Object.entries(state.flores)
    .map(([id, qty]) => { const f = all.find(x => x.id === id); return f ? `${f.nombre} ×${qty}` : ""; })
    .filter(Boolean);

  const ribbonNombre = state.liston ? LISTONES_COLORES.find(r => r.id === state.liston)?.nombre : null;
  const accNombres = [...state.accesorios].map(id => ACCESORIOS.find(a => a.id === id)?.nombre).filter(Boolean);

  el.innerHTML = `
    <div class="summary-row">
      <span>Flores (${totalFlores()})</span>
      <div class="tag-list">${floresList.length ? floresList.map(f => `<span class="tag">${f}</span>`).join("") : '<span class="tag" style="opacity:.4">—</span>'}</div>
    </div>
    <div class="summary-row">
      <span>Listón</span>
      <strong>${ribbonNombre || "Sin seleccionar"}</strong>
    </div>
    <div class="summary-row">
      <span>Dedicatoria</span>
      <strong style="max-width:60%;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${state.letra.trim() || "—"}</strong>
    </div>
    <div class="summary-row">
      <span>Accesorios</span>
      <div class="tag-list">${accNombres.length ? accNombres.map(a => `<span class="tag">${a}</span>`).join("") : '<span class="tag" style="opacity:.4">—</span>'}</div>
    </div>
  `;

  priceEl.innerHTML = `${formatCOP(calcTotal())} <span>estimado</span>`;
}

function refreshPreview() {
  renderCanvas();
  renderSummary();
}

/* ─── STEP NAVIGATION ─────────────────────────────────────── */
function initStepNav() {
  const btns   = document.querySelectorAll(".builder-step-btn");
  const panels = document.querySelectorAll(".builder-panel");

  btns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      panels[i]?.classList.add("active");
    });
  });
}

/* ─── STEP 1: FLORES SELECTOR ────────────────────────────── */
function buildMiniFloresGrid(containerId, flores) {
  const container = document.getElementById(containerId);
  if (!container) return;

  flores.forEach(f => {
    const div = document.createElement("div");
    div.className = "mini-flor fade-up";
    div.dataset.id = f.id;
    div.innerHTML = `
      <img src="${f.img}" alt="${f.nombre}" loading="lazy" />
      <span>${f.nombre}<br/><em style="color:var(--color-gold-light)">${formatCOP(f.precio)}</em></span>
      <span class="count-badge" id="badge_${f.id}">1</span>
    `;

    div.addEventListener("click", () => {
      const cur = state.flores[f.id] || 0;
      if (cur >= 8) return; // max 8 per flower
      state.flores[f.id] = cur + 1;
      div.classList.add("selected");
      const badge = document.getElementById(`badge_${f.id}`);
      if (badge) badge.textContent = state.flores[f.id];
      refreshPreview();
    });

    div.addEventListener("contextmenu", e => {
      e.preventDefault();
      if (!state.flores[f.id]) return;
      state.flores[f.id]--;
      if (state.flores[f.id] <= 0) {
        delete state.flores[f.id];
        div.classList.remove("selected");
      }
      const badge = document.getElementById(`badge_${f.id}`);
      if (badge) badge.textContent = state.flores[f.id] || 1;
      refreshPreview();
    });

    container.appendChild(div);
  });
}

/* ─── STEP 2: LISTONES ───────────────────────────────────── */
function initListones() {
  const container = document.getElementById("listonesContainer");
  if (!container) return;

  LISTONES_COLORES.forEach(r => {
    const div = document.createElement("div");
    div.className = "swatch";
    div.title = r.nombre;
    div.style.background = r.hex;
    div.dataset.id = r.id;
    div.addEventListener("click", () => {
      state.liston = state.liston === r.id ? null : r.id;
      document.querySelectorAll(".swatch").forEach(s => s.classList.remove("selected"));
      if (state.liston) div.classList.add("selected");
      refreshPreview();
    });
    container.appendChild(div);
  });
}

/* ─── STEP 3: LETRA / DEDICATORIA ───────────────────────── */
function initLetraStep() {
  const input   = document.getElementById("letraInput");
  const counter = document.getElementById("letraCounter");
  const fontOptions = document.querySelectorAll(".font-option");

  input?.addEventListener("input", () => {
    state.letra = input.value;
    if (counter) counter.textContent = `${input.value.length}/40`;
    refreshPreview();
  });

  fontOptions.forEach(opt => {
    opt.addEventListener("click", () => {
      state.fuente = opt.dataset.font;
      fontOptions.forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      if (input) input.style.cssText = FUENTES.find(f => f.id === state.fuente)?.style || "";
    });
  });
}

/* ─── STEP 4: ACCESORIOS ─────────────────────────────────── */
function initAccesorios() {
  const items = document.querySelectorAll(".accessory-item[data-id]");
  items.forEach(item => {
    item.addEventListener("click", () => {
      const id = item.dataset.id;
      const acc = ACCESORIOS.find(a => a.id === id);
      if (acc?.custom) {
        // Open WhatsApp for custom accessory
        const msg = encodeURIComponent("Hola Florea Bloomart 🌸 Me gustaría agregar un accesorio especial a mi ramo personalizado. ¿Pueden ayudarme?");
        window.open(`https://wa.me/573000000000?text=${msg}`, "_blank", "noopener");
        return;
      }
      if (state.accesorios.has(id)) {
        state.accesorios.delete(id);
        item.classList.remove("selected");
      } else {
        state.accesorios.add(id);
        item.classList.add("selected");
      }
      refreshPreview();
    });
  });
}

/* ─── SEND TO WHATSAPP ───────────────────────────────────── */
function initBuilderWA() {
  const btn = document.getElementById("builderSendWA");
  if (!btn) return;

  btn.addEventListener("click", () => {
    if (totalFlores() === 0) {
      alert("Elige al menos una flor para tu ramo 🌸");
      return;
    }
    const all = [...FLORES_LISTON, ...FLORES_LIMPIAPIPAS];
    const floresTxt = Object.entries(state.flores)
      .map(([id, qty]) => { const f = all.find(x => x.id === id); return f ? `• ${f.nombre} ×${qty}` : ""; })
      .filter(Boolean).join("\n");
    const ribbonNombre = state.liston ? LISTONES_COLORES.find(r => r.id === state.liston)?.nombre : "Sin listón";
    const accTxt = [...state.accesorios].map(id => ACCESORIOS.find(a => a.id === id)?.nombre).filter(Boolean).join(", ") || "Ninguno";
    const msg = `¡Hola Florea Bloomart! 🌸 Quiero encargar mi ramo personalizado:\n\n*Flores:*\n${floresTxt}\n\n*Listón:* ${ribbonNombre}\n*Dedicatoria:* ${state.letra.trim() || "Sin dedicatoria"}\n*Accesorios:* ${accTxt}\n\n*Total estimado: ${formatCOP(calcTotal())}*\n\n¿Cuándo podría tenerlo listo?`;
    window.open(`https://wa.me/573000000000?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
}

/* ─── RESET ──────────────────────────────────────────────── */
function initReset() {
  const btn = document.getElementById("builderReset");
  if (!btn) return;
  btn.addEventListener("click", () => {
    Object.keys(state.flores).forEach(k => delete state.flores[k]);
    state.liston = null;
    state.letra = "";
    state.accesorios.clear();

    document.querySelectorAll(".mini-flor").forEach(el => el.classList.remove("selected"));
    document.querySelectorAll(".swatch").forEach(el => el.classList.remove("selected"));
    document.querySelectorAll(".accessory-item").forEach(el => el.classList.remove("selected"));
    const input = document.getElementById("letraInput");
    if (input) input.value = "";
    const counter = document.getElementById("letraCounter");
    if (counter) counter.textContent = "0/40";
    refreshPreview();
  });
}

/* ─── RENDER SECTION CATALOGS ────────────────────────────── */
function renderSectionFlores(containerId, flores) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  flores.forEach((f, i) => {
    const card = document.createElement("article");
    card.className = "flor-card fade-up";
    card.dataset.id = f.id;
    card.style.transitionDelay = `${i * 50}ms`;
    card.innerHTML = `
      <img class="flor-card__img" src="${f.img}" alt="${f.nombre}" loading="lazy" />
      <div class="flor-card__info">
        <div class="flor-card__name">${f.nombre}</div>
        <div class="flor-card__price">${formatCOP(f.precio)} c/u</div>
      </div>
      <button class="flor-card__add" aria-label="Agregar ${f.nombre} al ramo">＋</button>
    `;

    card.querySelector(".flor-card__add").addEventListener("click", e => {
      e.stopPropagation();
      const cur = state.flores[f.id] || 0;
      state.flores[f.id] = cur + 1;
      card.classList.add("selected");
      // Scroll to builder
      document.getElementById("builder")?.scrollIntoView({ behavior:"smooth" });
      // Update mini grid
      const mini = document.querySelector(`.mini-flor[data-id="${f.id}"]`);
      if (mini) {
        mini.classList.add("selected");
        const badge = document.getElementById(`badge_${f.id}`);
        if (badge) badge.textContent = state.flores[f.id];
      }
      refreshPreview();
    });

    grid.appendChild(card);
  });
}

function renderVelasSection() {
  const grid = document.getElementById("velasGrid");
  if (!grid) return;

  VELAS.forEach((v, i) => {
    const card = document.createElement("article");
    card.className = "flor-card fade-up";
    card.style.transitionDelay = `${i * 60}ms`;
    card.innerHTML = `
      <img class="flor-card__img" src="${v.img}" alt="${v.nombre}" loading="lazy" />
      <div class="flor-card__info">
        <div class="flor-card__name">${v.nombre}</div>
        <div class="flor-card__price">${formatCOP(v.precio)}</div>
      </div>
      <button class="flor-card__add" aria-label="Pedir ${v.nombre}">→</button>
    `;

    card.querySelector(".flor-card__add").addEventListener("click", e => {
      e.stopPropagation();
      const msg = encodeURIComponent(`Hola Florea Bloomart 🕯️ Me interesa la *${v.nombre}* (${formatCOP(v.precio)}). ¿Tienen disponibilidad?`);
      window.open(`https://wa.me/573000000000?text=${msg}`, "_blank", "noopener");
    });

    card.addEventListener("click", () => {
      const msg = encodeURIComponent(`Hola Florea Bloomart 🕯️ Me interesa la *${v.nombre}* (${formatCOP(v.precio)}). ¿Tienen disponibilidad?`);
      window.open(`https://wa.me/573000000000?text=${msg}`, "_blank", "noopener");
    });

    grid.appendChild(card);
  });
}

/* ─── INIT ALL ───────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  // Section catalogs
  renderSectionFlores("listonGrid", FLORES_LISTON);
  renderSectionFlores("limpiapipasGrid", FLORES_LIMPIAPIPAS);
  renderVelasSection();

  // Builder
  buildMiniFloresGrid("builderListon",      FLORES_LISTON);
  buildMiniFloresGrid("builderLimpiapipas", FLORES_LIMPIAPIPAS);
  initListones();
  initLetraStep();
  initAccesorios();
  initStepNav();
  initBuilderWA();
  initReset();

  // Initial render
  refreshPreview();

  // Load Dancing Script for preview
  const link = document.createElement("link");
  link.rel  = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap";
  document.head.appendChild(link);
});
