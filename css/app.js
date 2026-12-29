
document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "kirostore_cart";
  const WHATSAPP_PHONE = "51923950097";
  const IMAGE_BASE = "./assets/productos/";

  const productos = [
    {
      id: "mad60he",
      nombre: "MADLIONS MAD60 HE",
      categoria: "Teclados",
      bestPick: true,
      destacado: true,
      imagen: "madlions-mad60-he.png",
      specs: ["Rapid Trigger 0.02mm", "8000 Hz", "60% Hall Effect"]
    },
    {
      id: "aula-mini60he",
      nombre: "AULA Mini 60 HE Max",
      categoria: "Teclados",
      bestPick: true,
      destacado: true,
      imagen: "aula-mini-60-he-max.png",
      specs: ["Tri-Mode 2.4G / BT / USB", "Rapid Trigger", "8000 Hz"]
    },
    {
      id: "ace68air",
      nombre: "MCHOSE Ace 68 Air",
      categoria: "Teclados",
      bestPick: true,
      destacado: false,
      imagen: "mchose-ace-68-air.png",
      specs: ["Rapid Trigger", "8000 Hz", "65% Hall Effect"]
    },
    {
      id: "ace68air-v2",
      nombre: "MCHOSE Ace 68 Air V2",
      categoria: "Teclados",
      bestPick: true,
      destacado: false,
      imagen: "mchose-ace-68-air-v2.png",
      specs: ["Hall Effect V2", "8000 Hz", "Rapid Trigger"]
    },
    {
      id: "r68he",
      nombre: "Attack Shark R68 HE",
      categoria: "Teclados",
      bestPick: false,
      destacado: true,
      imagen: "attack-shark-r68-he.png",
      specs: ["Rapid Trigger", "8000 Hz", "Formato compacto"]
    },
    {
      id: "r85he",
      nombre: "Attack Shark R85 HE",
      categoria: "Teclados",
      bestPick: false,
      destacado: false,
      imagen: "attack-shark-r85-he.png",
      specs: ["Formato 75%", "Rapid Trigger", "8000 Hz"]
    },
    {
      id: "mad60he-v2",
      nombre: "MADLIONS MAD60 HE V2",
      categoria: "Teclados",
      bestPick: false,
      destacado: false,
      imagen: "madlions-mad60-he-v2.png",
      specs: ["Hall Effect V2", "Rapid Trigger", "8000 Hz"]
    },
    {
      id: "mchose-a7",
      nombre: "MCHOSE A7 V2 Ultra",
      categoria: "Mouses",
      bestPick: true,
      destacado: true,
      imagen: "mchose-a7-v2-ultra.png",
      specs: ["PAW3950", "8000 Hz Wireless", "59 g"]
    },
    {
      id: "mchose-a7-re",
      nombre: "MCHOSE A7 Ultra (RE)",
      categoria: "Mouses",
      bestPick: true,
      destacado: false,
      imagen: "mchose-a7-ultra-re.png",
      specs: ["PAW3950", "8000 Hz", "SuperGlide"]
    },
    {
      id: "kunlun-x5",
      nombre: "AULA Kunlun X5",
      categoria: "Mouses",
      bestPick: true,
      destacado: true,
      imagen: "aula-kunlun-x5.png",
      specs: ["PAW3955 EVO", "Dual 8K", "Clics hápticos"]
    },
    {
      id: "r5-ultra",
      nombre: "Attack Shark R5 Ultra",
      categoria: "Mouses",
      bestPick: true,
      destacado: false,
      imagen: "attack-shark-r5-ultra.png",
      specs: ["Fibra de carbono", "39 g", "PAW3950 + 8K"]
    },
    {
      id: "v2-air",
      nombre: "Attack Shark V2 Air",
      categoria: "Mouses",
      bestPick: false,
      destacado: false,
      imagen: "attack-shark-v2-air.png",
      specs: ["Diseño ultraligero", "PAW3955MAX", "Tri-Mode"]
    },
    {
      id: "atk-a9",
      nombre: "ATK A9",
      categoria: "Mouses",
      bestPick: false,
      destacado: true,
      imagen: "atk-a9.png",
      specs: ["Diseño simétrico", "Tri-Mode", "Sensor de alto rendimiento"]
    },
    {
      id: "atk-x1",
      nombre: "ATK X1",
      categoria: "Mouses",
      bestPick: false,
      destacado: false,
      imagen: "atk-x1.png",
      specs: ["PAW3950", "8000 Hz", "Diseño competitivo"]
    },
    {
      id: "atk-r1",
      nombre: "ATK VXE Dragonfly R1",
      categoria: "Mouses",
      bestPick: false,
      destacado: false,
      imagen: "atk-vxe-dragonfly-r1.png",
      specs: ["Diseño ultraligero", "Tri-Mode", "Sensor competitivo"]
    }
  ];

  const grid = document.querySelector("#productos-grid");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const searchInput = document.querySelector("#search-input");
  const cartDrawer = document.querySelector("#cart-drawer");
  const cartCount = document.querySelector("#cart-count");
  const cartItems = document.querySelector("#cart-items");
  const checkout = document.querySelector("#checkout-whatsapp");
  const cartOpen = document.querySelector("#cart-open");

  const normalize = value => String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  const loadCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(saved)) return [];

      return saved
        .filter(item => item && productos.some(p => p.id === item.id))
        .map(item => ({
          id: item.id,
          qty: Math.max(1, Math.min(99, Number(item.qty) || 1))
        }));
    } catch {
      return [];
    }
  };

  let cart = loadCart();
  let activeFilter = "todos";

  const productImage = (product) => IMAGE_BASE + product.imagen;

  const saveCart = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.warn("No se pudo guardar el carrito:", error);
    }
  };

  const openCart = open => {
    cartDrawer.classList.toggle("is-open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    document.documentElement.style.overflow = open ? "hidden" : "";
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      "Hola KIROSTORE, quiero realizar este pedido:",
      ""
    ];

    cart.forEach(item => {
      const product = productos.find(p => p.id === item.id);
      if (product) lines.push(`${product.nombre} x${item.qty}`);
    });

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const renderCart = () => {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = total;

    cartItems.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Tu carrito está vacío.";
      cartItems.appendChild(empty);
      checkout.href = "#";
      return;
    }

    cart.forEach(item => {
      const product = productos.find(p => p.id === item.id);
      if (!product) return;

      const row = document.createElement("div");
      row.className = "cart-item";

      const img = document.createElement("img");
      img.src = productImage(product);
      img.alt = product.nombre;
      img.onerror = () => {
        img.onerror = null;
        img.style.visibility = "hidden";
      };

      const info = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = product.nombre;

      const category = document.createElement("p");
      category.className = "product-category";
      category.textContent = product.categoria;

      const qty = document.createElement("div");
      qty.className = "cart-qty";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.setAttribute("aria-label", "Restar unidad");

      const number = document.createElement("span");
      number.textContent = item.qty;

      const plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", "Agregar unidad");

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "✕";
      remove.setAttribute("aria-label", "Eliminar producto");

      minus.addEventListener("click", () => {
        if (item.qty <= 1) {
          cart = cart.filter(x => x.id !== item.id);
        } else {
          item.qty--;
        }
        saveCart();
        renderCart();
      });

      plus.addEventListener("click", () => {
        item.qty = Math.min(99, item.qty + 1);
        saveCart();
        renderCart();
      });

      remove.addEventListener("click", () => {
        cart = cart.filter(x => x.id !== item.id);
        saveCart();
        renderCart();
      });

      qty.append(minus, number, plus);
      info.append(name, category, qty);
      row.append(img, info, remove);
      cartItems.appendChild(row);
    });

    checkout.href = buildWhatsAppUrl();
  };

  const addToCart = id => {
    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      cart.push({ id, qty: 1 });
    }

    saveCart();
    renderCart();
    openCart(true);
  };

  const renderProducts = () => {
    const query = normalize(searchInput.value);

    const filtered = productos.filter(product => {
      const category = normalize(product.categoria);

      const matchesFilter =
        activeFilter === "todos" ||
        (activeFilter === "teclados" && category === "teclados") ||
        (activeFilter === "mouses" && category === "mouses") ||
        (activeFilter === "accesorios" && category === "accesorios") ||
        (activeFilter === "best-picks" && product.bestPick) ||
        (activeFilter === "destacados" && product.destacado);

      const text = normalize([
        product.nombre,
        product.categoria,
        ...product.specs
      ].join(" "));

      return matchesFilter && (!query || text.includes(query));
    });

    grid.replaceChildren();

    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.textContent = "No se encontraron productos.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((product, index) => {
      const card = document.createElement("article");
      card.className = "product-card mirror-glass";
      card.style.animationDelay = `${Math.min(index * 35, 350)}ms`;

      const img = document.createElement("img");
      img.src = productImage(product);
      img.alt = product.nombre;
      img.loading = "lazy";
      img.onerror = () => {
        img.onerror = null;
        img.alt = product.nombre + " - imagen no disponible";
        img.style.opacity = ".25";
      };

      const title = document.createElement("h3");
      title.textContent = product.nombre;

      const category = document.createElement("span");
      category.className = "product-category";
      category.textContent = product.categoria;

      const specs = document.createElement("ul");

      product.specs.forEach(spec => {
        const li = document.createElement("li");
        li.textContent = spec;
        specs.appendChild(li);
      });

      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.textContent = "Agregar al carrito";
      addButton.addEventListener("click", () => addToCart(product.id));

      const wa = document.createElement("a");
      wa.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hola KIROSTORE, me interesa " + product.nombre)}`;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.textContent = "Consultar por WhatsApp";

      card.appendChild(img);

      if (product.bestPick) {
        const badge = document.createElement("span");
        badge.className = "best-pick";
        badge.textContent = "BEST PICK";
        card.appendChild(badge);
      }

      card.append(title, category, specs, addButton, wa);
      grid.appendChild(card);
    });
  };

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = normalize(button.dataset.filter);

      filterButtons.forEach(b => {
        b.classList.toggle("active", b === button);
      });

      renderProducts();
    });
  });

  searchInput.addEventListener("input", renderProducts);
  cartOpen.addEventListener("click", () => openCart(true));

  document.querySelectorAll("[data-cart-close]").forEach(button => {
    button.addEventListener("click", () => openCart(false));
  });

  cartDrawer.addEventListener("click", event => {
    if (event.target === cartDrawer) openCart(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") openCart(false);
  });

  checkout.addEventListener("click", event => {
    if (!cart.length) {
      event.preventDefault();
      openCart(true);
      return;
    }

    checkout.href = buildWhatsAppUrl();
  });

  renderProducts();
  renderCart();
});
