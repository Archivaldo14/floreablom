/**
 * FLOREA BLOOMART — Main JavaScript
 * Handles: Nav, Catalog, Filters, Testimonials, Social Wall,
 *           Contact Form, WhatsApp FAB, Back-to-Top, Modal,
 *           Scroll Animations & Newsletter
 */

"use strict";

/* ─── CONFIG ─────────────────────────────────────────────────── */
const CONFIG = {
  instagramUrl: "https://www.instagram.com/", // ← REEMPLAZA con tu URL de Instagram
  whatsappNumber: "573000000000",               // ← REEMPLAZA con tu número WhatsApp
  whatsappMessage: "Hola, me gustaría saber más sobre sus flores eternas ✨"
};

/* ─── INSTAGRAM SOCIAL WALL DATA ─────────────────────────────── */
// Para usar tus propias fotos: agrega "imagen" con la ruta de tu foto
// Ejemplo:  imagen: "assets/images/insta-1.jpg"
// Si no hay imagen, se usa el emoji como placeholder
const SOCIAL_POSTS = [
  { imagen: null, emoji: "🌹", bg: "linear-gradient(135deg,#fde8e8,#f5c6c0)",  label: "Rose Gold Dome",   url: "" },
  { imagen: null, emoji: "💐", bg: "linear-gradient(135deg,#fde8ec,#f5b8c4)",  label: "Bouquet Blush",   url: "" },
  { imagen: null, emoji: "🖤", bg: "linear-gradient(135deg,#2c2c2c,#4a4a4a)",  label: "Black Velvet",    url: "" },
  { imagen: null, emoji: "✨", bg: "linear-gradient(135deg,#e8f4f8,#b8d4e8)",  label: "Crystal Aurora",  url: "" },
  { imagen: null, emoji: "💜", bg: "linear-gradient(135deg,#f5e6fa,#c084fc)",  label: "Lavender Dream",  url: "" },
  { imagen: null, emoji: "🏆", bg: "linear-gradient(135deg,#fef3c7,#d97706)",  label: "Gold Edition",    url: "" },
  { imagen: null, emoji: "💗", bg: "linear-gradient(135deg,#fce4ec,#f8bbd0)",  label: "Rose Quartz",     url: "" },
  { imagen: null, emoji: "💚", bg: "linear-gradient(135deg,#d1fae5,#059669)",  label: "Emerald Forest",  url: "" },
  { imagen: null, emoji: "❤️", bg: "linear-gradient(135deg,#fde8e8,#e53e3e)", label: "Scarlet Passion",  url: "" },
  { imagen: null, emoji: "🤍", bg: "linear-gradient(135deg,#f8f8f8,#e8e8e8)",  label: "White Gardenia",  url: "" },
  { imagen: null, emoji: "🌟", bg: "linear-gradient(135deg,#fef9e7,#f9d04a)",  label: "Golden Hour",     url: "" },
  { imagen: null, emoji: "🎁", bg: "linear-gradient(135deg,#1a1a2e,#c9a96e)",  label: "Obsidian Box",    url: "" }
];

/* ─── DOM HELPERS ────────────────────────────────────────────── */
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

/* ═══════════════════════════════════════════════════════════════
   1. NAVIGATION
═══════════════════════════════════════════════════════════════ */
function initNav() {
  const toggle   = $("#navToggle");
  const nav      = $("#mainNav");
  const header   = $("#header");
  const navLinks = $$("a", nav);

  // Hamburger toggle
  toggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close on nav link click (mobile)
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // Sticky scroll shadow
  const handleScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Keyboard: close nav on Escape
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });

  // Collection card filter shortcuts
  $$(".link-arrow[data-filter]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const filter = link.dataset.filter;
      document.querySelector("#catalogo")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => activateFilter(filter), 500);
    });
  });
}

/* ═══════════════════════════════════════════════════════════════
   2. PRODUCT CATALOG
═══════════════════════════════════════════════════════════════ */
function buildProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card fade-up";
  card.setAttribute("role", "listitem");
  card.dataset.category = product.categoria;
  card.dataset.id = product.id;

  const badgeHTML = product.badge
    ? `<span class="product-card__badge product-card__badge--${product.badgeType}">${product.badge}</span>`
    : "";

  // Decide: imagen real o emoji placeholder
  const visualContent = product.imagen
    ? `<img
         src="${product.imagen}"
         alt="${product.nombre}"
         class="product-card__img-real"
         loading="lazy"
         onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
       />
       <span class="product-card__emoji product-card__emoji--fallback" role="img" aria-hidden="true">${product.emoji}</span>`
    : `<span class="product-card__emoji" role="img" aria-label="${product.nombre}">${product.emoji}</span>`;

  card.innerHTML = `
    <div class="product-card__visual" style="background:${product.gradiente};">
      ${visualContent}
      ${badgeHTML}
      <button class="product-card__quick" data-id="${product.id}" aria-label="Vista rápida de ${product.nombre}">
        Vista rápida
      </button>
    </div>
    <div class="product-card__body">
      <p class="product-card__category">${product.categoria}</p>
      <h3 class="product-card__name">${product.nombre}</h3>
      <p class="product-card__desc">${product.descripcionCorta}</p>
      <div class="product-card__footer">
        <span class="product-card__price">${formatPrice(product.precio, product.moneda)}</span>
        <button class="product-card__cta" data-id="${product.id}" aria-label="Pedir ${product.nombre}">
          Pedir
        </button>
      </div>
    </div>
  `;

  // Quick view
  card.querySelector(".product-card__quick")
    .addEventListener("click", e => { e.stopPropagation(); openModal(product.id); });

  // CTA — open WhatsApp
  card.querySelector(".product-card__cta")
    .addEventListener("click", e => { e.stopPropagation(); orderViaWhatsApp(product); });

  // Card click → modal
  card.addEventListener("click", () => openModal(product.id));

  return card;
}

function renderProducts(filter = "all") {
  const grid = $("#productsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.categoria === filter);

  filtered.forEach((product, i) => {
    const card = buildProductCard(product);
    card.style.transitionDelay = `${i * 60}ms`;
    grid.appendChild(card);
  });

  // Trigger animations
  requestAnimationFrame(() => {
    $$(".product-card.fade-up").forEach(el => {
      observer.observe(el);
    });
  });
}

function activateFilter(filter) {
  $$(".filter-tab").forEach(tab => {
    const isActive = tab.dataset.filter === filter;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
  renderProducts(filter);
}

function initCatalog() {
  renderProducts("all");

  $$(".filter-tab").forEach(tab => {
    tab.addEventListener("click", () => activateFilter(tab.dataset.filter));
  });
}

/* ═══════════════════════════════════════════════════════════════
   3. PRODUCT MODAL
═══════════════════════════════════════════════════════════════ */
function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const overlay = $("#modalOverlay");
  const body    = $("#modalBody");

  // Modal visual: imagen real o emoji
  const modalVisual = product.imagen
    ? `<div class="modal-visual" style="background:${product.gradiente};" role="img" aria-label="${product.nombre}">
         <img src="${product.imagen}" alt="${product.nombre}" class="modal-img-real"
              onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
         <span style="display:none;font-size:7rem;">${product.emoji}</span>
       </div>`
    : `<div class="modal-visual" style="background:${product.gradiente};" role="img" aria-label="${product.nombre}">
         ${product.emoji}
       </div>`;

  body.innerHTML = `
    ${modalVisual}
    <p class="modal-category">${product.categoria}</p>
    <h2 class="modal-title" id="modalTitle">${product.nombre}</h2>
    <p class="modal-desc">${product.descripcion}</p>
    <p class="modal-price">${formatPrice(product.precio, product.moneda)}</p>
    <div class="modal-actions">
      <button class="btn btn-primary" id="modalWhatsApp">
        <i class="fab fa-whatsapp"></i> Pedir por WhatsApp
      </button>
      <button class="btn btn-outline" id="modalClose2">Cerrar</button>
    </div>
  `;

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Focus trap: first button
  setTimeout(() => body.querySelector(".btn")?.focus(), 100);

  $("#modalWhatsApp")?.addEventListener("click", () => {
    orderViaWhatsApp(product);
    closeModal();
  });

  $("#modalClose2")?.addEventListener("click", closeModal);
}

function closeModal() {
  const overlay = $("#modalOverlay");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initModal() {
  const overlay = $("#modalOverlay");
  const closeBtn = $("#modalClose");

  closeBtn?.addEventListener("click", closeModal);

  overlay?.addEventListener("click", e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
}

/* ═══════════════════════════════════════════════════════════════
   4. WHATSAPP ORDERING
═══════════════════════════════════════════════════════════════ */
function orderViaWhatsApp(product) {
  const msg = encodeURIComponent(
    `Hola Florea Bloomart 🌹\n\nMe interesa el siguiente arreglo:\n` +
    `*${product.nombre}*\n` +
    `Categoría: ${product.categoria}\n` +
    `Precio: ${formatPrice(product.precio, product.moneda)}\n\n` +
    `¿Podrían darme más información sobre disponibilidad y tiempos de entrega?`
  );
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, "_blank", "noopener");
}

/* ═══════════════════════════════════════════════════════════════
   5. TESTIMONIALS CAROUSEL
═══════════════════════════════════════════════════════════════ */
function initTestimonials() {
  const track = $("#testimonialsTrack");
  const leftBtn  = $("#testimonialsLeft");
  const rightBtn = $("#testimonialsRight");
  if (!track || !leftBtn || !rightBtn) return;

  const cards = $$(".testimonial-card", track);
  let current = 0;

  function getVisible() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640)  return 2;
    return 1;
  }

  function goTo(index) {
    const visible = getVisible();
    const max     = Math.max(0, cards.length - visible);
    current = Math.min(Math.max(index, 0), max);

    const cardW     = cards[0].getBoundingClientRect().width;
    const gap       = parseInt(getComputedStyle(track).gap) || 24;
    const offset    = current * (cardW + gap);
    track.style.transform = `translateX(-${offset}px)`;
    track.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
  }

  leftBtn.addEventListener("click",  () => goTo(current - 1));
  rightBtn.addEventListener("click", () => goTo(current + 1));
  window.addEventListener("resize",  () => goTo(current));

  // Auto-play
  let timer = setInterval(() => goTo(current + 1 > cards.length - getVisible() ? 0 : current + 1), 5000);
  track.addEventListener("mouseenter", () => clearInterval(timer));
  track.addEventListener("mouseleave", () => {
    timer = setInterval(() => goTo(current + 1 > cards.length - getVisible() ? 0 : current + 1), 5000);
  });

  // Touch / swipe
  let startX = 0;
  track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend",   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  });
}

/* ═══════════════════════════════════════════════════════════════
   6. SOCIAL WALL
═══════════════════════════════════════════════════════════════ */
function initSocialWall() {
  const grid = $("#socialGrid");
  if (!grid) return;

  SOCIAL_POSTS.forEach(post => {
    const a = document.createElement("a");
    // Si el post tiene URL propia (post individual de Instagram), úsala; si no, va al perfil general
    a.href    = post.url || CONFIG.instagramUrl;
    a.target  = "_blank";
    a.rel     = "noopener noreferrer";
    a.className = "social-item fade-up";
    a.setAttribute("aria-label", `Ver en Instagram: ${post.label}`);

    // Contenido del post: imagen real o emoji placeholder
    const innerContent = post.imagen
      ? `<img src="${post.imagen}" alt="${post.label}" class="social-item__img"
              onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
         <div class="social-item__inner" style="background:${post.bg};display:none;">${post.emoji}</div>`
      : `<div class="social-item__inner" style="background:${post.bg};">${post.emoji}</div>`;

    a.innerHTML = `
      ${innerContent}
      <div class="social-item__overlay" aria-hidden="true">
        <i class="fab fa-instagram"></i>
      </div>
    `;

    grid.appendChild(a);
  });
}

/* ═══════════════════════════════════════════════════════════════
   7. CONTACT FORM
═══════════════════════════════════════════════════════════════ */
function initContactForm() {
  const form       = $("#contactForm");
  const submitBtn  = $("#submitBtn");
  const successMsg = $("#formSuccess");
  if (!form) return;

  const validators = {
    name:    v => v.trim().length >= 2 || "Ingresa tu nombre (mínimo 2 caracteres).",
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Ingresa un correo electrónico válido.",
    message: v => v.trim().length >= 10 || "El mensaje debe tener al menos 10 caracteres."
  };

  function showError(fieldId, message) {
    const input = form.elements[fieldId];
    const error = $(`#${fieldId}Error`);
    if (input)  input.classList.add("error");
    if (error)  error.textContent = message;
  }

  function clearError(fieldId) {
    const input = form.elements[fieldId];
    const error = $(`#${fieldId}Error`);
    if (input)  input.classList.remove("error");
    if (error)  error.textContent = "";
  }

  // Live validation
  Object.keys(validators).forEach(field => {
    form.elements[field]?.addEventListener("input", () => {
      const value  = form.elements[field].value;
      const result = validators[field](value);
      if (result === true) clearError(field);
      else showError(field, result);
    });
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();

    let valid = true;
    Object.keys(validators).forEach(field => {
      const value  = form.elements[field].value;
      const result = validators[field](value);
      if (result !== true) {
        showError(field, result);
        valid = false;
      } else {
        clearError(field);
      }
    });

    if (!valid) return;

    // Simulated async send
    submitBtn.classList.add("btn--loading");
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    submitBtn.classList.remove("btn--loading");
    submitBtn.disabled = false;
    form.reset();
    successMsg.classList.add("show");
    successMsg.scrollIntoView({ behavior: "smooth", block: "nearest" });

    setTimeout(() => successMsg.classList.remove("show"), 6000);

    // Also open WhatsApp with the form data (optional enhancement)
    const name    = form.elements["name"]?.value || "";
    const message = form.elements["message"]?.value || "";
    const msg = encodeURIComponent(
      `Hola, soy ${name}. Envié un formulario desde su web.\n\n${message}`
    );

    // Uncomment to auto-open WhatsApp after form submission:
    // window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, "_blank", "noopener");
  });
}

/* ═══════════════════════════════════════════════════════════════
   8. NEWSLETTER FORM
═══════════════════════════════════════════════════════════════ */
function initNewsletter() {
  const form = $("#newsletterForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const input = form.querySelector("input[type=email]");
    if (!input?.value) return;

    const btn = form.querySelector("button");
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = "#4caf50";
    input.value = "";

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
      btn.style.background = "";
    }, 3000);
  });
}

/* ═══════════════════════════════════════════════════════════════
   9. BACK TO TOP
═══════════════════════════════════════════════════════════════ */
function initBackToTop() {
  const btn = $("#backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ═══════════════════════════════════════════════════════════════
   10. SCROLL ANIMATIONS (Intersection Observer)
═══════════════════════════════════════════════════════════════ */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

function initScrollAnimations() {
  $$(".fade-up").forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════════
   11. SMOOTH ANCHOR SCROLLING
═══════════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ═══════════════════════════════════════════════════════════════
   12. HERO PARALLAX (subtle)
═══════════════════════════════════════════════════════════════ */
function initParallax() {
  const heroBg = $(".hero-bg");
  if (!heroBg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.3}px)`;
    }
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════════
   13. ADD FADE-UP TO STATIC SECTIONS
═══════════════════════════════════════════════════════════════ */
function addFadeUpToSections() {
  const selectors = [
    ".section-header",
    ".trust-item",
    ".collection-card",
    ".about-visual",
    ".about-content",
    ".testimonial-card",
    ".contact-info",
    ".contact-form-wrap"
  ];
  selectors.forEach(sel => {
    $$(sel).forEach(el => el.classList.add("fade-up"));
  });
}

/* ═══════════════════════════════════════════════════════════════
   INIT — DOMContentLoaded
═══════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  addFadeUpToSections();
  initNav();
  initCatalog();
  initModal();
  initTestimonials();
  initSocialWall();
  initContactForm();
  initNewsletter();
  initBackToTop();
  initSmoothScroll();
  initParallax();

  // Kick off observers after everything is rendered
  requestAnimationFrame(() => initScrollAnimations());

  // Update WhatsApp FAB link from config
  const fab = $("#whatsappFab");
  if (fab) {
    fab.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  }

  // Update all Instagram links
  $$('a[href="https://www.instagram.com/"]').forEach(a => {
    a.href = CONFIG.instagramUrl;
  });

  console.log(
    "%c🌹 Florea Bloomart",
    "color:#c8847c;font-size:18px;font-weight:bold;font-family:Georgia,serif;"
  );
  console.log(
    "%cLuxury Eternal Flowers — florea-bloomart.com",
    "color:#c9a96e;font-size:12px;"
  );
});
