<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>KIROSTORE</title>
  <link rel="icon" href="data:,">
  <style>
    :root {
      --bg: #050506;
      --surface: rgba(255, 255, 255, 0.045);
      --surface-strong: rgba(255, 255, 255, 0.09);
      --drawer-bg: rgba(10, 10, 12, 0.86);
      --txt: #f5f5f7;
      --muted: rgba(245, 245, 247, 0.62);
      --line: rgba(255, 255, 255, 0.16);
      --line-strong: rgba(255, 255, 255, 0.36);
      --accent: #ffffff;
      --ink: #060608;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Inter", "SF Pro Display", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--txt);
      overflow-x: hidden;
      position: relative;
    }

    /* Fondo monocromático con movimiento sutil */
    body::before {
      content: "";
      position: fixed;
      inset: -25%;
      z-index: -2;
      background:
        radial-gradient(circle at 18% 20%, rgba(255, 255, 255, 0.11), transparent 38%),
        radial-gradient(circle at 82% 15%, rgba(255, 255, 255, 0.07), transparent 42%),
        radial-gradient(circle at 50% 88%, rgba(255, 255, 255, 0.09), transparent 45%);
      animation: ambientDrift 18s ease-in-out infinite alternate;
      pointer-events: none;
    }
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: -1;
      background-image: linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: radial-gradient(circle at 50% 35%, black 25%, transparent 82%);
      pointer-events: none;
    }
    @keyframes ambientDrift {
      0% { transform: translate3d(-2%, -2%, 0) scale(1); }
      100% { transform: translate3d(2.5%, 2%, 0) scale(1.06); }
    }

    /* Glass + efecto espejo reutilizable */
    .mirror-glass {
      position: relative;
      overflow: hidden;
      background: var(--surface);
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
      border: 1px solid var(--line);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.24),
        0 14px 36px rgba(0, 0, 0, 0.45);
    }
    .mirror-glass::before {
      content: "";
      position: absolute;
      inset: 0;
      left: -135%;
      width: 75%;
      background: linear-gradient(
        112deg,
        transparent 15%,
        rgba(255, 255, 255, 0.04) 38%,
        rgba(255, 255, 255, 0.28) 50%,
        rgba(255, 255, 255, 0.04) 62%,
        transparent 85%
      );
      transform: skewX(-18deg);
      transition: left 0.72s cubic-bezier(0.22, 1, 0.36, 1);
      pointer-events: none;
    }
    .mirror-glass:hover::before {
      left: 155%;
    }

    header {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: space-between;
      align-items: center;
      padding: 15px 24px;
      background: rgba(8, 8, 10, 0.68);
      backdrop-filter: blur(20px) saturate(150%);
      -webkit-backdrop-filter: blur(20px) saturate(150%);
      border-bottom: 1px solid var(--line);
    }
    .logo {
      font-size: 1.3rem;
      font-weight: 800;
      letter-spacing: 0.24em;
      text-transform: uppercase;
    }
    .logo span {
      display: inline-block;
      padding: 2px 8px;
      margin-left: 4px;
      background: var(--accent);
      color: var(--ink);
      border-radius: 6px;
      letter-spacing: 0.12em;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    input, button {
      background: var(--surface);
      color: var(--txt);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 9px 14px;
      font-size: 0.92rem;
      cursor: pointer;
      backdrop-filter: blur(12px);
      transition: transform 0.22s ease, background 0.22s ease, border-color 0.22s ease, color 0.22s ease;
    }
    input {
      cursor: text;
      min-width: 210px;
      background: rgba(255, 255, 255, 0.05);
    }
    input::placeholder { color: var(--muted); }
    input:focus {
      outline: none;
      border-color: var(--line-strong);
      background: rgba(255, 255, 255, 0.09);
    }
    button:hover {
      transform: translateY(-1px);
      border-color: var(--line-strong);
      background: var(--surface-strong);
    }
    button.active {
      background: var(--accent);
      color: var(--ink);
      border-color: var(--accent);
      font-weight: 700;
      box-shadow: 0 0 24px rgba(255, 255, 255, 0.18);
    }

    main {
      max-width: 1260px;
      margin: 0 auto;
      padding: 24px;
    }

    #productos-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 18px;
      margin-top: 20px;
    }

    @keyframes cardEnter {
      from {
        opacity: 0;
        transform: translateY(16px) scale(0.985);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .card {
      flex: 0 1 285px;
      max-width: 300px;
      width: 100%;
      border-radius: 16px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      animation: cardEnter 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.32s ease, box-shadow 0.32s ease;
    }
    .card:hover {
      transform: translateY(-6px);
      border-color: var(--line-strong);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.36),
        0 24px 48px rgba(0, 0, 0, 0.65);
    }
    .card img {
      width: 100%;
      height: 162px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      object-fit: cover;
      transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .card:hover img {
      transform: scale(1.025);
    }
    .badge {
      align-self: flex-start;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      padding: 4px 10px;
      border-radius: 999px;
      color: var(--ink);
      background: var(--accent);
    }
    .edition {
      color: var(--txt);
      font-size: 0.82rem;
      font-weight: 600;
      margin: 0;
      opacity: 0.88;
    }
    .weight-tag {
      color: var(--txt);
      font-size: 0.81rem;
      font-weight: 600;
      margin: 0;
    }
    .highlight {
      color: var(--txt);
      font-size: 0.8rem;
      font-weight: 600;
      line-height: 1.36;
      margin: 0;
      padding-left: 9px;
      border-left: 2px solid rgba(255, 255, 255, 0.55);
    }
    .muted {
      color: var(--muted);
      font-size: 0.82rem;
      margin: 0;
      text-transform: capitalize;
    }
    .specs {
      color: var(--muted);
      font-size: 0.79rem;
      line-height: 1.4;
      margin: 0;
    }
    .add-btn {
      margin-top: auto;
      width: 100%;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.92);
      color: var(--ink);
      border-color: transparent;
    }
    .add-btn:hover {
      background: #ffffff;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(255, 255, 255, 0.18);
    }

    .custom-banner {
      margin: 38px 0 12px;
      padding: 42px 26px;
      text-align: center;
      border-radius: 22px;
    }
    .custom-banner h2 {
      margin: 0 0 10px;
      font-size: clamp(1.55rem, 3.8vw, 2.55rem);
      line-height: 1.12;
      letter-spacing: -0.02em;
      font-weight: 800;
    }
    .custom-banner p {
      margin: 0 auto 22px;
      max-width: 680px;
      color: var(--muted);
      font-size: 1rem;
    }
    .wa-cta {
      display: inline-block;
      text-decoration: none;
      background: var(--accent);
      color: var(--ink);
      font-weight: 800;
      font-size: 1.02rem;
      padding: 14px 28px;
      border-radius: 12px;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .wa-cta:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(255, 255, 255, 0.22);
    }

    .overlay {
      position: fixed;
      inset: 0;
      z-index: 50;
      display: none;
      justify-content: flex-end;
      background: rgba(0, 0, 0, 0.68);
      backdrop-filter: blur(6px);
    }
    .overlay.open { display: flex; }
    .drawer {
      width: min(390px, 100%);
      height: 100%;
      background: var(--drawer-bg);
      backdrop-filter: blur(24px) saturate(150%);
      -webkit-backdrop-filter: blur(24px) saturate(150%);
      border-left: 1px solid var(--line-strong);
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .drawer-head, .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    #cart-items { flex: 1; overflow: auto; display: flex; flex-direction: column; gap: 10px; }
    .cart-item { padding-bottom: 10px; border-bottom: 1px solid var(--line); }
    #checkout-whatsapp {
      display: block;
      text-align: center;
      text-decoration: none;
      font-weight: 800;
      padding: 13px 16px;
      border-radius: 11px;
      background: var(--accent);
      color: var(--ink);
    }
    footer {
      max-width: 1260px;
      margin: 26px auto;
      padding: 0 24px;
      color: var(--muted);
      font-size: 0.86rem;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
    @media (max-width: 600px) {
      .card { flex: 1 1 100%; max-width: 100%; }
    }
    @media (prefers-reduced-motion: reduce) {
      body::before, .card, .mirror-glass::before { animation: none; transition: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="logo">KIRO<span>STORE</span></div>
    <div class="controls">
      <input id="search-input" type="search" placeholder="Buscar...">
      <button id="cart-open" type="button">Carrito (<span id="cart-count">0</span>)</button>
    </div>
  </header>

  <main>
    <div class="controls" id="filters">
      <button class="filter-btn active" data-filter="todos" type="button">Todos</button>
      <button class="filter-btn" data-filter="teclados" type="button">Teclados</button>
      <button class="filter-btn" data-filter="mouses" type="button">Mouses</button>
      <button class="filter-btn" data-filter="accesorios" type="button">Accesorios</button>
      <button class="filter-btn" data-filter="best-picks" type="button">Best Picks</button>
      <button class="filter-btn" data-filter="destacados" type="button">Destacados</button>
    </div>

    <div id="productos-grid"></div>

    <section class="custom-banner mirror-glass">
      <h2>Tu periferico no esta en esta lista?</h2>
      <p>Consulta su disponibilidad por WhatsApp al <strong>+51 923 950 097</strong>.</p>
      <a class="wa-cta" href="https://wa.me/51923950097?text=Hola%20KIROSTORE%2C%20mi%20periferico%20no%20esta%20en%20la%20lista%2C%20quiero%20consultar%20disponibilidad." target="_blank" rel="noopener">Consultar WhatsApp 923 950 097</a>
    </section>
  </main>

  <div id="cart-drawer" class="overlay" aria-hidden="true">
    <aside class="drawer">
      <div class="drawer-head">
        <strong>Tu pedido</strong>
        <button data-cart-close type="button">Cerrar</button>
      </div>
      <div id="cart-items"></div>
      <a id="checkout-whatsapp" href="#" target="_blank" rel="noopener">Checkout por WhatsApp</a>
    </aside>
  </div>

  <footer>
    <span>KIROSTORE</span>
    <span>WhatsApp: +51 923 950 097</span>
  </footer>

  <script>
    const WA_PHONE = "51923950097";
    const STORAGE_KEY = "kirostore_cart";
    const PRODUCTS = [
      { id: 1, name: "MCHOSE Ace 68 Air", edition: "8K / RT top", cat: "teclados", best: true, feat: true, weight: "~777 g", highlight: "8K polling + Hall Effect ultraligero", specs: "Rapid Trigger · Compacto" },
      { id: 2, name: "AULA Mini 60 HE Max", edition: "HE Max Tri-Modo 8K", cat: "teclados", best: true, feat: false, weight: "60% · 4000 mAh", highlight: "Tri-modo + 8K en 60%", specs: "Hall Effect · 4000 mAh" },
      { id: 3, name: "Attack Shark R68 HE", edition: "HE 8K Pro", cat: "teclados", best: false, feat: true, weight: "60% (66 teclas)", highlight: "66 teclas con 8K Hall Effect", specs: "Mas espacio para mouse" },
      { id: 4, name: "Attack Shark R85 HE", edition: "HE 8K Lineal", cat: "teclados", best: false, feat: false, weight: "75% Lineal", highlight: "75% con fila F + Hall Effect 8K", specs: "Competitivo y diario" },
      { id: 5, name: "MADLIONS MAD60 HE", edition: "HE 8K RT / SOCD", cat: "teclados", best: false, feat: true, weight: "60%", highlight: "SOCD / Rapid Trigger + 8K", specs: "Formato 60%" },
      { id: 6, name: "MCHOSE Ace 68 Air V2", edition: "V2 8K RT", cat: "teclados", best: true, feat: false, weight: "~804 g", highlight: "Ajuste magnetico refinado + 8K", specs: "Hall Effect V2" },
      { id: 7, name: "MADLIONS MAD60 HE V2", edition: "V2 HE 8K", cat: "teclados", best: false, feat: false, weight: "60% V2", highlight: "Hall Effect 8K baja latencia", specs: "Rapid Trigger" },
      { id: 8, name: "MCHOSE A7 V2 Ultra", edition: "Ultra+ / 8K", cat: "mouses", best: true, feat: true, weight: "59 g", highlight: "Fuerte: balance centrado + dock magnetico", specs: "PAW3950 TI · 8K · Omron 100M" },
      { id: 9, name: "MCHOSE A7 Ultra (RE)", edition: "RE PAW3950 / 8K", cat: "mouses", best: true, feat: false, weight: "~56 g", highlight: "Fuerte: recubrimiento SuperGlide", specs: "PAW3950 · 8K · Omron 100M" },
      { id: 10, name: "AULA Kunlun X5", edition: "PAW3955 EVO / Dual 8K", cat: "mouses", best: false, feat: true, weight: "~65 g", highlight: "Fuerte: clics SSHS electromagneticos + hapticos RT", specs: "10 act. / 5 hapt. · PAW3955 EVO · Dual 8K" },
      { id: 11, name: "Attack Shark R5 Ultra", edition: "Carbono PAW3950MAX / 8K", cat: "mouses", best: true, feat: false, weight: "39 g", highlight: "Fuerte: 39 g carbono sin inercia", specs: "PAW3950MAX · 8K" },
      { id: 12, name: "Attack Shark V2 Air", edition: "Air PAW3955MAX", cat: "mouses", best: false, feat: false, weight: "52 g", highlight: "Fuerte: PAW3955MAX + dual 8K", specs: "Opticos Omron · Tri-modo" },
      { id: 13, name: "ATK A9", edition: "Tri-Modo Top", cat: "mouses", best: false, feat: true, weight: "Desde ~39 g", highlight: "Fuerte: simetrico versatil hasta 8K", specs: "PAW3950/3955" },
      { id: 14, name: "ATK X1", edition: "Ultra PAW3950 / 8K", cat: "mouses", best: false, feat: false, weight: "49-54 g", highlight: "Fuerte: PAW3950 Ultra + 8K", specs: "Opticos ATK · Tri-modo" },
      { id: 15, name: "ATK VXE Dragonfly R1", edition: "Top / Pro Max", cat: "mouses", best: false, feat: false, weight: "~48-55 g", highlight: "Fuerte: compacto para giros rapidos", specs: "Segun lote" }
    ];

    function svgData(cat) {
      const t = cat === "mouses" ? "MOUSE" : "TECLADO";
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/><stop offset="50%" stop-color="#ffffff" stop-opacity="0.03"/><stop offset="100%" stop-color="#000000" stop-opacity="0.4"/></linearGradient></defs><rect width="400" height="220" fill="#09090b"/><rect width="400" height="220" fill="url(#g)"/><line x1="48" y1="186" x2="352" y2="186" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#f5f5f7" fill-opacity="0.82" font-family="sans-serif" font-size="21" font-weight="700" letter-spacing="6">${t}</text></svg>`
      );
    }

    let activeFilter = "todos";
    let query = "";
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch (_) {}

    const grid = document.getElementById("productos-grid");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const checkoutLink = document.getElementById("checkout-whatsapp");

    function saveCart() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (_) {}
      renderCart();
    }
    function addToCart(id) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;
      const ex = cart.find(x => x.id === id);
      if (ex) ex.qty += 1;
      else cart.push({ id: p.id, name: `${p.name} (${p.edition})`, qty: 1 });
      saveCart();
    }
    function removeFromCart(id) {
      cart = cart.filter(x => x.id !== id);
      saveCart();
    }
    function renderCart() {
      cartCount.textContent = cart.reduce((a, b) => a + b.qty, 0);
      if (!cart.length) {
        cartItems.innerHTML = '<p class="muted">Carrito vacio.</p>';
        checkoutLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent("Hola KIROSTORE, quiero consultar disponibilidad.")}`;
        return;
      }
      cartItems.innerHTML = cart.map(i => `<div class="cart-item"><div><strong>${i.name}</strong><div class="muted">Cant: ${i.qty}</div></div><button type="button" onclick="removeFromCart(${i.id})">Quitar</button></div>`).join("");
      const lines = cart.map(i => `- ${i.name} (x${i.qty})`).join("\n");
      checkoutLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent("Hola KIROSTORE:\n" + lines)}`;
    }
    function renderProducts() {
      const list = PRODUCTS.filter(p => {
        const okCat = activeFilter === "todos" || (activeFilter === "best-picks" && p.best) || (activeFilter === "destacados" && p.feat) || p.cat === activeFilter;
        const okQ = !query || `${p.name} ${p.edition} ${p.cat} ${p.weight} ${p.highlight} ${p.specs}`.toLowerCase().includes(query);
        return okCat && okQ;
      });
      grid.innerHTML = list.map((p, idx) => `
        <article class="card mirror-glass" style="animation-delay:${Math.min(idx * 35, 350)}ms">
          <img src="${svgData(p.cat)}" alt="${p.name}">
          ${p.best ? '<span class="badge">BEST PICK</span>' : ""}
          <strong>${p.name}</strong>
          <p class="edition">${p.edition}</p>
          <p class="weight-tag">${p.cat === "mouses" ? "Peso" : "Formato"}: ${p.weight}</p>
          <p class="highlight">${p.highlight}</p>
          <p class="muted">${p.cat}</p>
          <p class="specs">${p.specs}</p>
          <button class="add-btn" type="button" onclick="addToCart(${p.id})">Agregar al carrito</button>
        </article>
      `).join("");
    }

    document.querySelectorAll(".filter-btn").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeFilter = b.dataset.filter;
      renderProducts();
    }));
    document.getElementById("search-input").addEventListener("input", e => {
      query = e.target.value.trim().toLowerCase();
      renderProducts();
    });
    document.getElementById("cart-open").addEventListener("click", () => cartDrawer.classList.add("open"));
    document.querySelectorAll("[data-cart-close]").forEach(b => b.addEventListener("click", () => cartDrawer.classList.remove("open")));
    cartDrawer.addEventListener("click", e => { if (e.target === cartDrawer) cartDrawer.classList.remove("open"); });

    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    renderProducts();
    renderCart();
  </script>
</body>
</html>
