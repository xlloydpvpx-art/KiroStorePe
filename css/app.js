
document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "kirostore_cart";
  const WHATSAPP_PHONE = "51923950097";
  const FALLBACK_BASE = "https://placehold.co/400x300/121216/00f0ff?text=";

  const productos = [
    {
      id: "mad60he",
      nombre: "MADLIONS MAD60 HE",
      categoria: "Teclados",
      bestPick: true,
      imagen: "images/mad60he.png",
      specs: ["Rapid Trigger 0.02mm", "8000 Hz", "60% Magnético"]
    },
    {
      id: "aula-mini60he",
      nombre: "AULA Mini 60 HE Max",
      categoria: "Teclados",
      bestPick: true,
      imagen: "images/aula-mini60he.png",
      specs: ["Tri-Mode 2.4G/BT/USB", "Rapid Trigger 0.01mm", "8000 Hz"]
    },
    {
      id: "ace68air",
      nombre: "MCHOSE Ace 68 Air",
      categoria: "Teclados",
      bestPick: true,
      imagen: "images/ace68air.png",
      specs: ["Rapid Trigger 0.001mm", "8000 Hz", "65% Hall Effect"]
    },
    {
      id: "r68he",
      nombre: "Attack Shark R68 HE",
      categoria: "Teclados",
      bestPick: false,
      imagen: "images/r68he.png",
      specs: ["Rapid Trigger 0.01mm", "8000 Hz", "65% Magnético"]
    },
    {
      id: "r85he",
      nombre: "Attack Shark R85 HE",
      categoria: "Teclados",
      bestPick: false,
      imagen: "images/r85he.png",
      specs: ["Formato 75%", "Rapid Trigger 0.01mm", "8000 Hz"]
    },
    {
      id: "r5-ultra",
      nombre: "Attack Shark R5 Ultra",
      categoria: "Mouses",
      bestPick: true,
      imagen: "images/r5-ultra.png",
      specs: ["Fibra de Carbono", "39g", "PAW3950 + 8K Hz"]
    },
    {
      id: "mchose-a7",
      nombre: "MCHOSE A7 V2 Ultra",
      categoria: "Mouses",
      bestPick: true,
      imagen: "images/mchose-a7.png",
      specs: ["8000 Hz Wireless", "PAW3950", "59g Ultraligero"]
    },
    {
      id: "kunlun-x5",
      nombre: "AULA Kunlun X5",
      categoria: "Mouses",
      bestPick: true,
      imagen: "images/kunlun-x5.png",
      specs: ["8000 Hz", "PAW3950", "Ergonómico Pro"]
    },
    {
      id: "v2-air",
      nombre: "Attack Shark V2 Air",
      categoria: "Mouses",
      bestPick: false,
      imagen: "images/v2-air.png",
      specs: ["Ultraligero 49g", "PAW3395", "Tri-Mode"]
    },
    {
      id: "kz-castor-pro",
      nombre: "Audífonos IEM KZ Castor Pro",
      categoria: "Accesorios",
      bestPick: true,
      imagen: "images/kz-castor-pro.png",
      specs: ["Doble Driver Dinámico", "Audio Competitivo FPS", "Cable Desmontable"]
    },
    {
      id: "gk-kunten",
      nombre: "Audífonos IEM GK Kunten Pro",
      categoria: "Accesorios",
      bestPick: false,
      imagen: "images/gk-kunten.png",
      specs: ["Posicionamiento 3D", "Aislamiento Pasivo", "Conector 3.5mm"]
    },
    {
      id: "coiled-cable",
      nombre: "Cable Coiled Aviator Custom USB-C",
      categoria: "Accesorios",
      bestPick: false,
      imagen: "images/coiled-cable.png",
      specs: ["Conector Metálico", "Malla Trenzada Neón", "Alta Velocidad"]
    }
  ];

  const productosGrid = document.querySelector("#productos-grid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const searchInput = document.querySelector("#search-input");
  const cartDrawer = document.querySelector("#cart-drawer");
  const cartCount = document.querySelector("#cart-count");
  const checkoutWhatsapp = document.querySelector("#checkout-whatsapp");

  const normalizeText = (value) =>
    String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const loadCart = () => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(productos.map((p) => p.id));
      return parsed
        .filter((item) => item && typeof item.id === "string" && validIds.has(item.id))
        .map((item) => ({
          id: item.id,
          qty: Number.isInteger(item.qty) && item.qty > 0 ? Math.min(item.qty, 99) : 1
        }));
    } catch {
      return [];
    }
  };

  let cart = loadCart();

  const saveCart = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  };

  const notify = (message) => {
    if (!cartDrawer) return;
    let toast = cartDrawer.querySelector(".cart-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "cart-toast";
      cartDrawer.appendChild(toast);
    }
    toast.textContent = message;
  };

  const updateCartCount = () => {
    if (!cartCount) return;
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = String(total);
  };

  const buildCheckoutUrl = () => {
    const lines = ["KIROSTORE - NUEVO PEDIDO", "Hola, me interesan los siguientes productos:"];
    cart.forEach((item) => {
      const prod = productos.find((p) => p.id === item.id);
      if (prod) lines.push(`- ${prod.nombre} x${item.qty}`);
    });
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const renderCart = () => {
    updateCartCount();
    if (!cartDrawer) return;
    let list = cartDrawer.querySelector(".cart-items");
    if (!list) {
      list = document.createElement("div");
      list.className = "cart-items";
      const closeBtn = cartDrawer.querySelector("[data-cart-close]");
      if (closeBtn) closeBtn.insertAdjacentElement("afterend", list);
      else cartDrawer.prepend(list);
    }
    list.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Tu carrito está vacío.";
      list.appendChild(empty);
      return;
    }

    cart.forEach((item) => {
      const prod = productos.find((p) => p.id === item.id);
      if (!prod) return;
      const row = document.createElement("div");
      row.className = "cart-item";

      const img = document.createElement("img");
      img.src = prod.imagen;
      img.alt = prod.nombre;
      img.onerror = function onImgError() {
        this.onerror = null;
        this.src = FALLBACK_BASE + encodeURIComponent(this.alt);
      };

      const name = document.createElement("span");
      name.textContent = prod.nombre;

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.textContent = "-";
      decBtn.addEventListener("click", () => {
        if (item.qty <= 1) cart = cart.filter((x) => x.id !== item.id);
        else item.qty -= 1;
        saveCart();
        renderCart();
      });

      const qty = document.createElement("span");
      qty.textContent = String(item.qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.textContent = "+";
      incBtn.addEventListener("click", () => {
        item.qty = Math.min(item.qty + 1, 99);
        saveCart();
        renderCart();
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "Eliminar";
      removeBtn.addEventListener("click", () => {
        cart = cart.filter((x) => x.id !== item.id);
        saveCart();
        renderCart();
      });

      row.append(img, name, decBtn, qty, incBtn, removeBtn);
      list.appendChild(row);
    });
  };

  const addToCart = (productId, btn) => {
    const existing = cart.find((item) => item.id === productId);
    if (existing) existing.qty = Math.min(existing.qty + 1, 99);
    else cart.push({ id: productId, qty: 1 });
    saveCart();
    renderCart();
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = "Agregado";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = prev;
        btn.disabled = false;
      }, 900);
    }
  };

  const setCartOpen = (open) => {
    if (!cartDrawer) return;
    cartDrawer.classList.toggle("is-open", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
  };

  let activeFilter = normalizeText(
    filterButtons.find((b) => b.classList.contains("active"))?.dataset.filter || "todos"
  );

  const renderProducts = () => {
    if (!productosGrid) return;
    const query = normalizeText(searchInput ? searchInput.value : "");
    const filtered = productos.filter((prod) => {
      const catNorm = normalizeText(prod.categoria);
      const matchesFilter =
        activeFilter === "todos" ||
        ((activeFilter === "best-picks" || activeFilter === "destacados") && prod.bestPick) ||
        catNorm === activeFilter;
      if (!matchesFilter) return false;
      if (!query) return true;
      return normalizeText([prod.nombre, prod.categoria, ...prod.specs].join(" ")).includes(query);
    });

    productosGrid.replaceChildren();
    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No se encontraron productos con ese filtro o búsqueda.";
      productosGrid.appendChild(empty);
      return;
    }

    filtered.forEach((prod) => {
      const card = document.createElement("article");
      card.className = "product-card";

      const img = document.createElement("img");
      img.src = prod.imagen;
      img.alt = prod.nombre;
      img.onerror = function onImgError() {
        this.onerror = null;
        this.src = FALLBACK_BASE + encodeURIComponent(this.alt);
      };

      const title = document.createElement("h3");
      title.textContent = prod.nombre;

      const category = document.createElement("span");
      category.className = "product-category";
      category.textContent = prod.categoria;

      const specsList = document.createElement("ul");
      prod.specs.forEach((spec) => {
        const li = document.createElement("li");
        li.textContent = spec;
        specsList.appendChild(li);
      });

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.textContent = "Agregar al carrito";
      addBtn.addEventListener("click", () => addToCart(prod.id, addBtn));

      const waLink = document.createElement("a");
      waLink.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("hola me interesa " + prod.nombre)}`;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Consultar WhatsApp";

      card.appendChild(img);
      if (prod.bestPick) {
        const badge = document.createElement("span");
        badge.className = "best-pick";
        badge.textContent = "BEST PICK";
        card.appendChild(badge);
      }
      card.append(title, category, specsList, addBtn, waLink);
      productosGrid.appendChild(card);
    });
  };

  if (filterButtons.length > 0) {
    const initialBtn =
      filterButtons.find((b) => normalizeText(b.dataset.filter) === activeFilter) || filterButtons[0];
    filterButtons.forEach((b) => b.classList.toggle("active", b === initialBtn));
    activeFilter = normalizeText(initialBtn.dataset.filter);
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = normalizeText(btn.dataset.filter);
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderProducts();
      });
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderProducts);
  if (cartCount) {
    cartCount.style.cursor = "pointer";
    cartCount.addEventListener("click", () => setCartOpen(true));
  }
  if (cartDrawer) {
    const closeBtn = cartDrawer.querySelector("[data-cart-close]");
    if (closeBtn) closeBtn.addEventListener("click", () => setCartOpen(false));
    cartDrawer.addEventListener("click", (event) => {
      if (event.target === cartDrawer) setCartOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) {
        setCartOpen(false);
      }
    });
  }
  if (checkoutWhatsapp) {
    checkoutWhatsapp.addEventListener("click", (event) => {
      event.preventDefault();
      if (cart.length === 0) {
        setCartOpen(true);
        notify("Agrega al menos un producto antes de enviar tu pedido.");
        return;
      }
      window.open(buildCheckoutUrl(), "_blank", "noopener,noreferrer");
    });
  }

  renderProducts();
  renderCart();
});
