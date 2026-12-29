
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const CART_KEY = "kirostore_cart";
  const WHATSAPP_PHONE = "51923950097";
  const IMAGE_BASE = "assets/productos/";

  // CATÁLOGO KIROSTORE
  const PRODUCTS = [
    {
      id: "mad60he",
      name: "MADLIONS MAD60 HE",
      category: "teclados",
      edition: "HE 8K RT / SOCD",
      bestPick: true,
      featured: true,
      weight: "60%",
      highlight: "SOCD + Rapid Trigger + 8K",
      specs: ["Rapid Trigger 0.02 mm", "8000 Hz", "Hall Effect"],
      image: "madlions-mad60-he.png"
    },
    {
      id: "aula-mini60he",
      name: "AULA Mini 60 HE Max",
      category: "teclados",
      edition: "HE Max Tri-Mode",
      bestPick: true,
      featured: true,
      weight: "60%",
      highlight: "Teclado magnético compacto de alto rendimiento",
      specs: ["Tri-Mode 2.4G / BT / USB", "Rapid Trigger", "8000 Hz"],
      image: "aula-mini-60-he-max.png"
    },
    {
      id: "ace68air",
      name: "MCHOSE Ace 68 Air",
      category: "teclados",
      edition: "8K Hall Effect",
      bestPick: true,
      featured: true,
      weight: "65%",
      highlight: "Diseño compacto con tecnología magnética",
      specs: ["Rapid Trigger", "8000 Hz", "Hall Effect"],
      image: "mchose-ace-68-air.png"
    },
    {
      id: "r68he",
      name: "Attack Shark R68 HE",
      category: "teclados",
      edition: "HE 8K Pro",
      bestPick: false,
      featured: true,
      weight: "65%",
      highlight: "Formato compacto para gaming competitivo",
      specs: ["Rapid Trigger", "8000 Hz", "Switches magnéticos"],
      image: "attack-shark-r68-he.png"
    },
    {
      id: "r85he",
      name: "Attack Shark R85 HE",
      category: "teclados",
      edition: "HE 8K",
      bestPick: false,
      featured: false,
      weight: "75%",
      highlight: "Formato 75% con fila de funciones",
      specs: ["Rapid Trigger", "8000 Hz", "Hall Effect"],
      image: "attack-shark-r85-he.png"
    },
    {
      id: "ace68air-v2",
      name: "MCHOSE Ace 68 Air V2",
      category: "teclados",
      edition: "V2 Hall Effect",
      bestPick: true,
      featured: false,
      weight: "65%",
      highlight: "Nueva versión de la serie Ace 68 Air",
      specs: ["Hall Effect", "Rapid Trigger", "8K"],
      image: "mchose-ace-68-air-v2.png"
    },
    {
      id: "mad60he-v2",
      name: "MADLIONS MAD60 HE V2",
      category: "teclados",
      edition: "V2 HE",
      bestPick: false,
      featured: false,
      weight: "60%",
      highlight: "Formato compacto para setups competitivos",
      specs: ["Hall Effect", "Rapid Trigger", "8K"],
      image: "madlions-mad60-he-v2.png"
    },
    {
      id: "r5-ultra",
      name: "Attack Shark R5 Ultra",
      category: "mouses",
      edition: "Carbon Fiber",
      bestPick: true,
      featured: true,
      weight: "39 g",
      highlight: "Construcción de fibra de carbono ultraligera",
      specs: ["PAW3950 MAX", "8000 Hz", "39 gramos"],
      image: "attack-shark-r5-ultra.png"
    },
    {
      id: "mchose-a7",
      name: "MCHOSE A7 V2 Ultra",
      category: "mouses",
      edition: "Ultra+",
      bestPick: true,
      featured: true,
      weight: "59 g",
      highlight: "Mouse inalámbrico para gaming competitivo",
      specs: ["PAW3950", "8000 Hz", "Omron 100M"],
      image: "mchose-a7-v2-ultra.png"
    },
    {
      id: "mchose-a7-re",
      name: "MCHOSE A7 Ultra (RE)",
      category: "mouses",
      edition: "RE Edition",
      bestPick: true,
      featured: false,
      weight: "Consultar",
      highlight: "Edición RE con sensor de alto rendimiento",
      specs: ["PAW3950", "8000 Hz", "Diseño RE"],
      image: "mchose-a7-ultra-re.png"
    },
    {
      id: "kunlun-x5",
      name: "AULA Kunlun X5",
      category: "mouses",
      edition: "PAW3955 EVO",
      bestPick: true,
      featured: true,
      weight: "65 g aprox.",
      highlight: "Clics electromagnéticos y tecnología háptica",
      specs: ["PAW3955 EVO", "Dual 8K", "Tecnología háptica"],
      image: "aula-kunlun-x5.png"
    },
    {
      id: "v2-air",
      name: "Attack Shark V2 Air",
      category: "mouses",
      edition: "Air Edition",
      bestPick: false,
      featured: true,
      weight: "52 g",
      highlight: "Diseño ligero para movimientos rápidos",
      specs: ["PAW3955 MAX", "Dual 8K", "Tri-Mode"],
      image: "attack-shark-v2-air.png"
    },
    {
      id: "atk-a9",
      name: "ATK A9",
      category: "mouses",
      edition: "Tri-Mode",
      bestPick: false,
      featured: true,
      weight: "Consultar",
      highlight: "Diseño simétrico para diferentes estilos de agarre",
      specs: ["Sensor según versión", "Conectividad Tri-Mode"],
      image: "atk-a9.png"
    },
    {
      id: "atk-x1",
      name: "ATK X1",
      category: "mouses",
      edition: "Ultra",
      bestPick: false,
      featured: false,
      weight: "Consultar",
      highlight: "Mouse gaming de diseño competitivo",
      specs: ["Sensor según versión", "Conectividad Tri-Mode"],
      image: "atk-x1.png"
    },
    {
      id: "atk-r1",
      name: "ATK VXE Dragonfly R1",
      category: "mouses",
      edition: "Dragonfly Series",
      bestPick: false,
      featured: false,
      weight: "Consultar",
      highlight: "Diseño ligero y versátil",
      specs: ["Sensor según versión", "Conectividad según versión"],
      image: "atk-vxe-dragonfly-r1.png"
    }
  ];

  // ELEMENTOS HTML
  const grid = document.querySelector("#productos-grid");
  const searchInput = document.querySelector("#search-input");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cartDrawer = document.querySelector("#cart-drawer");
  const cartItems = document.querySelector("#cart-items");
  const cartCount = document.querySelector("#cart-count");
  const cartOpen = document.querySelector("#cart-open");
  const checkoutLink = document.querySelector("#checkout-whatsapp");
  const cartMessage = document.querySelector("#cart-message");

  if (!grid) {
    console.error("KIROSTORE: No se encontró #productos-grid.");
    return;
  }

  // NORMALIZAR TEXTO
  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  // CARRITO
  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(saved)) return [];

      return saved
        .filter(item =>
          item &&
          PRODUCTS.some(product => product.id === item.id)
        )
        .map(item => ({
          id: item.id,
          qty: Math.max(1, Math.min(99, Number(item.qty) || 1))
        }));
    } catch {
      return [];
    }
  }

  let cart = loadCart();
  let activeFilter = "todos";

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.warn("No se pudo guardar el carrito:", error);
    }
  }

  function updateCartCount() {
    if (!cartCount) return;

    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = total;
  }

  function openCart() {
    if (!cartDrawer) return;

    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    if (!cartDrawer) return;

    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showMessage(message) {
    if (!cartMessage) return;

    cartMessage.textContent = message;
    cartMessage.classList.add("cart-toast");
  }

  function updateCheckout() {
    if (!checkoutLink) return;

    const lines = [
      "Hola KIROSTORE, quiero realizar el siguiente pedido:"
    ];

    cart.forEach(item => {
      const product = PRODUCTS.find(p => p.id === item.id);

      if (product) {
        lines.push(`- ${product.name} x${item.qty}`);
      }
    });

    checkoutLink.href =
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function renderCart() {
    updateCartCount();

    if (!cartItems) return;

    cartItems.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "Tu carrito está vacío.";
      cartItems.appendChild(empty);
    }

    cart.forEach(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return;

      const row = document.createElement("div");
      row.className = "cart-item";

      const img = document.createElement("img");
      img.src = IMAGE_BASE + product.image;
      img.alt = product.name;
      img.loading = "lazy";

      img.onerror = () => {
        img.removeAttribute("src");
        img.alt = "Imagen no disponible";
      };

      const info = document.createElement("div");
      info.className = "cart-item-info";

      const name = document.createElement("strong");
      name.textContent = product.name;

      const quantity = document.createElement("p");
      quantity.className = "muted";
      quantity.textContent = `Cantidad: ${item.qty}`;

      info.append(name, quantity);

      const actions = document.createElement("div");
      actions.className = "cart-actions";

      const decrease = document.createElement("button");
      decrease.type = "button";
      decrease.textContent = "−";
      decrease.setAttribute("aria-label", "Restar uno");

      decrease.addEventListener("click", () => {
        if (item.qty > 1) item.qty--;
        else cart = cart.filter(x => x.id !== item.id);

        saveCart();
        renderCart();
      });

      const increase = document.createElement("button");
      increase.type = "button";
      increase.textContent = "+";
      increase.setAttribute("aria-label", "Agregar uno");

      increase.addEventListener("click", () => {
        item.qty = Math.min(99, item.qty + 1);
        saveCart();
        renderCart();
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Eliminar producto");

      remove.addEventListener("click", () => {
        cart = cart.filter(x => x.id !== item.id);
        saveCart();
        renderCart();
      });

      actions.append(decrease, increase, remove);
      row.append(img, info, actions);
      cartItems.appendChild(row);
    });

    updateCheckout();
  }

  function addToCart(productId, button) {
    const existing = cart.find(item => item.id === productId);

    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveCart();
    renderCart();

    if (button) {
      const originalText = button.textContent;
      button.textContent = "AGREGADO ✓";
      button.disabled = true;

      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 900);
    }
  }

  // CREAR TARJETAS
  function createProductCard(product, index) {
    const card = document.createElement("article");
    card.className = "card mirror-glass";
    card.style.animationDelay = `${Math.min(index * 35, 350)}ms`;

    const img = document.createElement("img");
    img.src = IMAGE_BASE + product.image;
    img.alt = product.name;
    img.loading = "lazy";
    img.decoding = "async";

    img.onerror = () => {
      console.error(
        `KIROSTORE: No se pudo cargar ${IMAGE_BASE + product.image}`
      );

      img.removeAttribute("src");
      img.alt = `${product.name} - imagen no disponible`;
      img.style.objectFit = "contain";
    };

    if (product.bestPick) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "BEST PICK";
      card.appendChild(img);
      card.appendChild(badge);
    } else {
      card.appendChild(img);
    }

    const title = document.createElement("strong");
    title.textContent = product.name;

    const edition = document.createElement("p");
    edition.className = "edition";
    edition.textContent = product.edition;

    const weight = document.createElement("p");
    weight.className = "weight-tag";
    weight.textContent =
      `${product.category === "mouses" ? "Peso" : "Formato"}: ${product.weight}`;

    const highlight = document.createElement("p");
    highlight.className = "highlight";
    highlight.textContent = product.highlight;

    const category = document.createElement("p");
    category.className = "muted";
    category.textContent = product.category;

    const specs = document.createElement("p");
    specs.className = "specs";
    specs.textContent = product.specs.join(" · ");

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-btn";
    addButton.textContent = "Agregar al carrito";

    addButton.addEventListener("click", () => {
      addToCart(product.id, addButton);
    });

    const waLink = document.createElement("a");
    waLink.className = "wa-product";
    waLink.textContent = "Consultar por WhatsApp";
    waLink.href =
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
        `Hola KIROSTORE, me interesa ${product.name}. ¿Está disponible?`
      )}`;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";

    card.append(
      title,
      edition,
      weight,
      highlight,
      category,
      specs,
      addButton,
      waLink
    );

    return card;
  }

  // FILTROS Y BÚSQUEDA
  function renderProducts() {
    const query = normalize(searchInput?.value || "");

    const filtered = PRODUCTS.filter(product => {
      const matchesCategory =
        activeFilter === "todos" ||
        (activeFilter === "best-picks" && product.bestPick) ||
        (activeFilter === "destacados" && product.featured) ||
        product.category === activeFilter;

      const searchable = normalize([
        product.name,
        product.category,
        product.edition,
        product.weight,
        product.highlight,
        ...product.specs
      ].join(" "));

      return matchesCategory && searchable.includes(query);
    });

    grid.replaceChildren();

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "No se encontraron productos.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((product, index) => {
      grid.appendChild(createProductCard(product, index));
    });
  }

  // EVENTOS DE FILTROS
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = normalize(button.dataset.filter);

      filterButtons.forEach(btn => {
        btn.classList.toggle("active", btn === button);
      });

      renderProducts();
    });
  });

  // BUSCADOR
  if (searchInput) {
    searchInput.addEventListener("input", renderProducts);
  }

  // ABRIR CARRITO
  if (cartOpen) {
    cartOpen.addEventListener("click", openCart);
  }

  // CERRAR CARRITO
  document.querySelectorAll("[data-cart-close]").forEach(button => {
    button.addEventListener("click", closeCart);
  });

  if (cartDrawer) {
    cartDrawer.addEventListener("click", event => {
      if (event.target === cartDrawer) closeCart();
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
  });

  // CHECKOUT WHATSAPP
  if (checkoutLink) {
    checkoutLink.addEventListener("click", event => {
      if (cart.length === 0) {
        event.preventDefault();
        showMessage("Agrega al menos un producto antes de continuar.");
        return;
      }

      updateCheckout();
    });
  }

  // INICIAR TIENDA
  renderProducts();
  renderCart();

  console.log("KIROSTORE cargado correctamente.");
  console.log(`${PRODUCTS.length} productos registrados.`);
});
