/* =========================================================
   MERCADO VIVO — Lógica Interactiva (Vanilla JS ES6)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // ---------------- DATOS DEL CATÁLOGO ----------------
  const PRODUCTS = [
    {
      id: 1,
      name: "Frutas de temporada (Pack 2kg)",
      category: "Frutas",
      market: "Mercado Central • Puesto 14",
      oldPrice: 12.00,
      price: 8.40,
      discount: "-30%",
      emoji: "🍓",
      bg: "#FFEBEE",
      popular: true,
      favorite: true
    },
    {
      id: 2,
      name: "Verduras orgánicas surtidas",
      category: "Verduras",
      market: "Bioferia San Miguel • Puesto 05",
      oldPrice: 10.50,
      price: 7.35,
      discount: "-30%",
      emoji: "🥦",
      bg: "#E8F5E9",
      popular: true,
      favorite: true
    },
    {
      id: 3,
      name: "Pan artesanal masa madre",
      category: "Panadería",
      market: "Mercado El Progreso • Puesto 22",
      oldPrice: 8.00,
      price: 6.00,
      discount: "-25%",
      emoji: "🥖",
      bg: "#FFF8E1",
      popular: true,
      favorite: false
    },
    {
      id: 4,
      name: "Tomate italiano fresco (1kg)",
      category: "Verduras",
      market: "Mercado Central • Puesto 08",
      oldPrice: 5.20,
      price: 3.40,
      discount: "-35%",
      emoji: "🍅",
      bg: "#FFEBEE",
      popular: false,
      favorite: true
    },
    {
      id: 5,
      name: "Palta Hass cremosa (1kg)",
      category: "Frutas",
      market: "Mercado Municipal • Puesto 19",
      oldPrice: 9.50,
      price: 6.65,
      discount: "-30%",
      emoji: "🥑",
      bg: "#E8F5E9",
      popular: true,
      favorite: false
    },
    {
      id: 6,
      name: "Bollería integral con semillas",
      category: "Panadería",
      market: "Bioferia San Miguel • Puesto 11",
      oldPrice: 7.00,
      price: 4.90,
      discount: "-30%",
      emoji: "🥐",
      bg: "#FFF3E0",
      popular: false,
      favorite: false
    }
  ];

  const MARKETS = [
    {
      id: "m1",
      name: "Mercado Central de Abastos",
      distance: "450 m",
      hours: "Abierto hoy: 06:30 a.m. - 07:00 p.m.",
      specialty: "Frutas frescas, hortalizas y tubérculos",
      stalls: "48 puestos activos"
    },
    {
      id: "m2",
      name: "Bioferia Ecológica San Miguel",
      distance: "900 m",
      hours: "Abierto hoy: 07:30 a.m. - 03:00 p.m.",
      specialty: "Agricultura orgánica y panadería artesanal",
      stalls: "26 puestos activos"
    },
    {
      id: "m3",
      name: "Mercado Vecinal El Progreso",
      distance: "1.4 km",
      hours: "Abierto hoy: 06:00 a.m. - 08:00 p.m.",
      specialty: "Ofertas mayoristas y abarrotes locales",
      stalls: "62 puestos activos"
    }
  ];

  const ORDER_HISTORY = [
    { id: "#MV-2048", date: "Hace 2 días", market: "Mercado Central", total: "S/ 21.80", items: "Frutas, Tomates, Palta" },
    { id: "#MV-1993", date: "04 Dic 2026", market: "Bioferia San Miguel", total: "S/ 18.25", items: "Verduras orgánicas, Pan" }
  ];

  // ---------------- ESTADO DE LA APP ----------------
  let cart = [
    { productId: 1, qty: 1 },
    { productId: 3, qty: 1 }
  ];

  let activeOfferCategory = "all";

  // ---------------- REFERENCIAS DOM ----------------
  const views = document.querySelectorAll(".view");
  const navItems = document.querySelectorAll(".nav-item");
  const viewsContainer = document.getElementById("views-container");
  const toastEl = document.getElementById("toast");

  // ---------------- UTILIDADES ----------------
  function formatCurrency(num) {
    return `S/ ${num.toFixed(2)}`;
  }

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  // Actualizar reloj de barra superior
  function updateClock() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const clockEl = document.getElementById("status-clock");
    if (clockEl) clockEl.textContent = `${hrs}:${mins}`;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ---------------- NAVEGACIÓN ENTRE VISTAS ----------------
  function navigateTo(viewName) {
    views.forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });

    navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });

    viewsContainer.scrollTo({ top: 0, behavior: "smooth" });
    closeSideDrawer();
  }

  document.addEventListener("click", (e) => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.dataset.nav);
    }
  });

  document.getElementById("logo-home").addEventListener("click", () => navigateTo("inicio"));

  // ---------------- MENÚ LATERAL (DRAWER) ----------------
  const sideDrawer = document.getElementById("side-drawer");
  const drawerOverlay = document.getElementById("drawer-overlay");

  function openSideDrawer() {
    sideDrawer.classList.add("open");
    drawerOverlay.classList.add("open");
    sideDrawer.setAttribute("aria-hidden", "false");
  }

  function closeSideDrawer() {
    sideDrawer.classList.remove("open");
    drawerOverlay.classList.remove("open");
    sideDrawer.setAttribute("aria-hidden", "true");
  }

  document.getElementById("btn-menu").addEventListener("click", openSideDrawer);
  document.getElementById("btn-close-drawer").addEventListener("click", closeSideDrawer);
  drawerOverlay.addEventListener("click", closeSideDrawer);

  // ---------------- CARRITO DE COMPRAS ----------------
  const cartModal = document.getElementById("cart-modal");
  const cartCountBadge = document.getElementById("cart-count");
  const drawerCartCount = document.getElementById("drawer-cart-count");
  const cartItemsList = document.getElementById("cart-items-list");
  const cartTotalPrice = document.getElementById("cart-total-price");

  function updateCartUI() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    cartCountBadge.textContent = totalQty;
    drawerCartCount.textContent = totalQty;

    if (cart.length === 0) {
      cartItemsList.innerHTML = `<p style="text-align:center;color:#5C6F66;font-size:13px;padding:18px 0;">Tu canasta está vacía. ¡Agrega productos frescos!</p>`;
      cartTotalPrice.textContent = "S/ 0.00";
      return;
    }

    let totalAmount = 0;
    cartItemsList.innerHTML = cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        if (!prod) return "";
        const subtotal = prod.price * item.qty;
        totalAmount += subtotal;
        return `
          <div class="cart-item-row">
            <div class="cart-item-info">
              <strong>${prod.emoji} ${prod.name}</strong>
              <span>${formatCurrency(prod.price)} c/u • ${prod.market.split("•")[0]}</span>
            </div>
            <div class="cart-qty-controls">
              <button class="qty-btn" data-qty-action="dec" data-id="${prod.id}">-</button>
              <strong>${item.qty}</strong>
              <button class="qty-btn" data-qty-action="inc" data-id="${prod.id}">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    cartTotalPrice.textContent = formatCurrency(totalAmount);
  }

  function addToCart(productId) {
    const existing = cart.find((item) => item.productId === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId, qty: 1 });
    }
    const prod = PRODUCTS.find((p) => p.id === productId);
    updateCartUI();
    showToast(`✅ Agregado: ${prod ? prod.name : "Producto"}`);
  }

  cartItemsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.qtyAction;
    const itemIndex = cart.findIndex((i) => i.productId === id);
    if (itemIndex === -1) return;

    if (action === "inc") {
      cart[itemIndex].qty += 1;
    } else if (action === "dec") {
      cart[itemIndex].qty -= 1;
      if (cart[itemIndex].qty <= 0) {
        cart.splice(itemIndex, 1);
      }
    }
    updateCartUI();
  });

  document.getElementById("btn-cart").addEventListener("click", () => {
    updateCartUI();
    cartModal.classList.add("open");
  });

  document.getElementById("drawer-open-cart").addEventListener("click", () => {
    closeSideDrawer();
    updateCartUI();
    cartModal.classList.add("open");
  });

  document.getElementById("btn-close-cart").addEventListener("click", () => {
    cartModal.classList.remove("open");
  });

  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.classList.remove("open");
  });

  document.getElementById("btn-checkout").addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Agrega al menos un producto primero");
      return;
    }
    const totalText = cartTotalPrice.textContent;
    ORDER_HISTORY.unshift({
      id: `#MV-${Math.floor(2100 + Math.random() * 899)}`,
      date: "Hoy • Recojo en puesto",
      market: "Mercado Central",
      total: totalText,
      items: `${cart.reduce((a, b) => a + b.qty, 0)} productos frescos`
    });
    cart = [];
    updateCartUI();
    renderProfile();
    cartModal.classList.remove("open");
    showToast("🎉 ¡Pedido reservado! Listo para recoger");
  });

  // ---------------- RENDERIZADO DE CARRUSEL POPULARES (INICIO) ----------------
  const popularCarousel = document.getElementById("popular-carousel");

  function renderPopularCarousel() {
    const popularItems = PRODUCTS.filter((p) => p.popular);
    popularCarousel.innerHTML = popularItems
      .map(
        (prod) => `
        <article class="popular-card">
          <div>
            <div class="popular-thumb" style="background:${prod.bg};">
              <span>${prod.emoji}</span>
              <button class="fav-mini-btn" data-toggle-fav="${prod.id}" title="Guardar en favoritos">
                ${prod.favorite ? "❤️" : "🤍"}
              </button>
            </div>
            <h3 class="popular-name">${prod.name}</h3>
            <p class="popular-market">${prod.market.split("•")[0].trim()}</p>
          </div>
          <div class="popular-bottom">
            <span class="popular-price">${formatCurrency(prod.price)}</span>
            <button class="btn-add-circle" data-add-cart="${prod.id}" aria-label="Agregar ${prod.name}">+</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  // ---------------- BUSCADOR EN TIEMPO REAL (INICIO) ----------------
  const searchInput = document.getElementById("home-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const searchResultsPanel = document.getElementById("search-results-panel");
  const searchResultsGrid = document.getElementById("search-results-grid");
  const searchResultsCount = document.getElementById("search-results-count");
  const homeDefaultContent = document.getElementById("home-default-content");

  function handleLiveSearch() {
    const query = searchInput.value.trim().toLowerCase();
    clearSearchBtn.classList.toggle("hidden", query.length === 0);

    if (query.length === 0) {
      searchResultsPanel.classList.add("hidden");
      homeDefaultContent.classList.remove("hidden");
      return;
    }

    homeDefaultContent.classList.add("hidden");
    searchResultsPanel.classList.remove("hidden");

    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.market.toLowerCase().includes(query)
    );

    searchResultsCount.textContent = matches.length;

    if (matches.length === 0) {
      searchResultsGrid.innerHTML = `
        <div class="offer-horizontal-card">
          <div class="offer-info-left">
            <h4 class="offer-title">Sin resultados para "${searchInput.value}"</h4>
            <p class="offer-market">Prueba buscar: frutas, verduras, pan, tomate o palta.</p>
          </div>
        </div>
      `;
      return;
    }

    searchResultsGrid.innerHTML = matches.map((prod) => createOfferCardHTML(prod)).join("");
  }

  searchInput.addEventListener("input", handleLiveSearch);
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    handleLiveSearch();
    searchInput.focus();
  });

  // ---------------- RENDERIZADO DE VISTA OFERTAS ----------------
  const offersList = document.getElementById("offers-list");
  const filterPills = document.getElementById("offers-filter-pills");

  function createOfferCardHTML(prod) {
    return `
      <article class="offer-horizontal-card">
        <div class="offer-info-left">
          <span class="offer-discount-tag">${prod.discount} HOY</span>
          <h3 class="offer-title">${prod.name}</h3>
          <p class="offer-market">📍 ${prod.market}</p>
          <div class="offer-prices">
            <span class="price-old">${formatCurrency(prod.oldPrice)}</span>
            <span class="price-new">${formatCurrency(prod.price)}</span>
          </div>
        </div>
        <div class="offer-media-right">
          <div class="offer-img-box" style="background:${prod.bg};">${prod.emoji}</div>
          <button class="btn-offer-add" data-add-cart="${prod.id}">+ Agregar</button>
        </div>
      </article>
    `;
  }

  function renderOffers() {
    const filtered =
      activeOfferCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeOfferCategory);

    offersList.innerHTML = filtered.map((prod) => createOfferCardHTML(prod)).join("");
  }

  filterPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    filterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeOfferCategory = pill.dataset.category;
    renderOffers();
  });

  // Delegación global para botones "+ Agregar" y Favoritos
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addCart));
    }

    const favBtn = e.target.closest("[data-toggle-fav]");
    if (favBtn) {
      const id = Number(favBtn.dataset.toggleFav);
      const prod = PRODUCTS.find((p) => p.id === id);
      if (prod) {
        prod.favorite = !prod.favorite;
        renderPopularCarousel();
        renderProfile();
        showToast(prod.favorite ? "❤️ Guardado en favoritos" : "💔 Quitado de favoritos");
      }
    }
  });

  // ---------------- ASISTENTE VIVO.IA (CHAT Y WIDGET INICIO) ----------------
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const homeIaForm = document.getElementById("home-ia-form");
  const homeIaInput = document.getElementById("home-ia-input");

  const INITIAL_BOT_MSG =
    "¡Hola! Soy <strong>VIVO.IA</strong> 🤖🌱. Conozco los precios frescos de hoy en tus mercados cercanos. ¿Buscas alguna oferta, puesto o receta saludable?";

  function appendChatBubble(htmlText, sender = "bot") {
    const div = document.createElement("div");
    div.className = `chat-bubble ${sender}`;
    div.innerHTML = htmlText;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getSmartBotReply(userText) {
    const q = userText.toLowerCase();

    if (q.includes("tomate")) {
      return `🍅 <strong>¡Encontré el mejor precio en tomates!</strong><br>En el <strong>Mercado Central (Puesto 08)</strong> el kilo de tomate italiano está a <strong>S/ 3.40</strong> (-35% hoy). ¿Quieres que lo agregue a tu canasta?`;
    }
    if (q.includes("lista") || q.includes("saludable") || q.includes("sana")) {
      return `🥗 <strong>Lista Saludable de Hoy (Total aprox. S/ 22.40):</strong><br>• Pack frutas de temporada (S/ 8.40)<br>• Verduras orgánicas surtidas (S/ 7.35)<br>• Palta Hass 1kg (S/ 6.65)<br>Todo disponible en <em>Bioferia San Miguel</em> y <em>Mercado Central</em>.`;
    }
    if (q.includes("receta") || q.includes("cocinar") || q.includes("almuerzo")) {
      return `🍲 <strong>Receta Express con ofertas de hoy:</strong><br><em>Ensalada tibia de brócoli, tomate y palta Hass con tostadas de pan artesanal.</em><br>Tiempo: 15 min • Costo por porción: <strong>S/ 4.50</strong>.`;
    }
    if (q.includes("pan") || q.includes("desayuno")) {
      return `🥖 El <strong>Pan artesanal de masa madre</strong> está con <strong>-25% (S/ 6.00)</strong> en el Puesto 22 del <em>Mercado El Progreso</em>. ¡Recién horneado!`;
    }
    if (q.includes("mercado") || q.includes("cerca") || q.includes("horario")) {
      return `📍 El mercado más cercano es el <strong>Mercado Central de Abastos</strong> (a 450 m), abierto hoy hasta las <strong>07:00 p.m.</strong> con 48 puestos activos.`;
    }
    return `🌿 Revisé los puestos locales sobre <strong>"${userText}"</strong>: hoy tienes descuentos de hasta <strong>-30%</strong> en frutas, verduras y panadería artesanal. Puedes verlos en la pestaña <strong>OFERTAS</strong> o pedirme comparar un producto específico.`;
  }

  function sendUserMessageToIA(text) {
    const clean = text.trim();
    if (!clean) return;

    appendChatBubble(clean, "user");

    setTimeout(() => {
      const reply = getSmartBotReply(clean);
      appendChatBubble(reply, "bot");
    }, 380);
  }

  // Inicializar conversación
  function resetChat() {
    chatMessages.innerHTML = "";
    appendChatBubble(INITIAL_BOT_MSG, "bot");
  }
  resetChat();

  document.getElementById("btn-reset-chat").addEventListener("click", resetChat);

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = chatInput.value;
    if (!msg.trim()) return;
    chatInput.value = "";
    sendUserMessageToIA(msg);
  });

  // Widget VIVO.IA desde la Vista INICIO -> redirige a Vista IA y envía mensaje
  homeIaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = homeIaInput.value.trim();
    if (!msg) {
      navigateTo("ia");
      return;
    }
    homeIaInput.value = "";
    navigateTo("ia");
    setTimeout(() => sendUserMessageToIA(msg), 180);
  });

  // Chips rápidos en Inicio y en Vista IA
  document.querySelectorAll("[data-quick-ia]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.dataset.quickIa;
      navigateTo("ia");
      setTimeout(() => sendUserMessageToIA(prompt), 180);
    });
  });

  document.getElementById("chat-suggestions").addEventListener("click", (e) => {
    const chip = e.target.closest(".suggestion-chip");
    if (!chip) return;
    sendUserMessageToIA(chip.textContent);
  });

  // ---------------- RENDERIZADO DE MERCADOS CERCANOS ----------------
  const marketsListEl = document.getElementById("markets-list");

  function renderMarkets() {
    marketsListEl.innerHTML = MARKETS.map(
      (m) => `
      <article class="market-card">
        <div class="market-card-top">
          <h3>${m.name}</h3>
          <span class="distance-badge">${m.distance}</span>
        </div>
        <p class="market-meta">
          🕒 ${m.hours}<br>
          🥬 ${m.specialty} • <strong>${m.stalls}</strong>
        </p>
        <div class="market-actions">
          <button class="btn-market-offers" data-nav="ofertas">Ver ofertas del mercado</button>
          <button class="btn-market-ask" data-ask-market="${m.name}">Preguntar a IA</button>
        </div>
      </article>
    `
    ).join("");
  }

  marketsListEl.addEventListener("click", (e) => {
    const askBtn = e.target.closest("[data-ask-market]");
    if (askBtn) {
      const marketName = askBtn.dataset.askMarket;
      navigateTo("ia");
      setTimeout(() => sendUserMessageToIA(`¿Qué ofertas hay hoy en ${marketName}?`), 180);
    }
  });

  // ---------------- RENDERIZADO DE PERFIL ----------------
  const favoritesListEl = document.getElementById("favorites-list");
  const ordersHistoryEl = document.getElementById("orders-history-list");

  function renderProfile() {
    const favs = PRODUCTS.filter((p) => p.favorite);
    favoritesListEl.innerHTML =
      favs.length === 0
        ? `<p style="font-size:12px;color:#5C6F66;">Aún no tienes favoritos marcados.</p>`
        : favs
            .map(
              (f) => `
            <div class="profile-row-card">
              <div class="profile-row-left">
                <span class="profile-emoji">${f.emoji}</span>
                <div>
                  <strong>${f.name}</strong>
                  <span>${f.market} • ${formatCurrency(f.price)}</span>
                </div>
              </div>
              <button class="btn-offer-add" data-add-cart="${f.id}">+ Pedir</button>
            </div>
          `
            )
            .join("");

    ordersHistoryEl.innerHTML = ORDER_HISTORY.map(
      (o) => `
      <div class="profile-row-card">
        <div class="profile-row-left">
          <span class="profile-emoji">🧺</span>
          <div>
            <strong>Pedido ${o.id} • ${o.total}</strong>
            <span>${o.date} • ${o.items}</span>
          </div>
        </div>
        <span class="status-pill-done">Completado</span>
      </div>
    `
    ).join("");
  }

  // ---------------- INICIALIZACIÓN GENERAL ----------------
  renderPopularCarousel();
  renderOffers();
  renderMarkets();
  renderProfile();
  updateCartUI();
});
