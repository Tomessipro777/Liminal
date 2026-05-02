const translations = {
  es: {
    navShop: "Shop",
    navNew: "Nuevo",
    navAbout: "About",
    navCart: "Carrito",
    heroEyebrow: "Cápsula premium 2026",
    heroSubtitle: "Más allá del umbral.",
    heroButton: "Comprar ahora",
    productsTitle: "The New Uniform",
    newEyebrow: "Nuevo",
    newTitle: "Capas elevadas para todos los días.",
    newDescription:
      "Diseñadas con calma oversized, estructura táctica y una visión monocromática refinada.",
    newButton: "Explorar",
    benefitOneTitle: "Tejido preciso",
    benefitOneText:
      "Materiales orientados al rendimiento con tacto suave y una estructura impecable.",
    benefitTwoTitle: "Identidad mínima",
    benefitTwoText:
      "Streetwear de lujo reducido a forma, textura y una confianza contenida.",
    benefitThreeTitle: "Entrega global",
    benefitThreeText:
      "Listo para enviar a todo el mundo con una experiencia de compra moderna y fluida.",
    footerText:
      "Lujo silencioso para el movimiento, las noches urbanas y el borde entre función y expresión.",
    footerCopy: "© 2026 LIMINAL ELYSIAN. Todos los derechos reservados.",
    addToCart: "Agregar",
    added: "Agregado",
    cartTitle: "Carrito",
    cartEmpty: "Tu carrito está vacío.",
    quantity: "Cantidad",
    total: "Total",
    remove: "Eliminar",
    checkout: "Pagar",
    close: "Cerrar",
    detailsColor: "Color",
    detailsSize: "Talla",
    detailsFeatures: "Detalles",
    detailsMaterial: "Materiales y cuidado",
    cartSize: "Talla"
  },
  en: {
    navShop: "Shop",
    navNew: "New",
    navAbout: "About",
    navCart: "Cart",
    heroEyebrow: "Premium Capsule 2026",
    heroSubtitle: "Beyond the threshold.",
    heroButton: "Shop Now",
    productsTitle: "The New Uniform",
    newEyebrow: "New",
    newTitle: "Elevated everyday layers.",
    newDescription:
      "Designed with oversized calm, tactical structure, and a refined monochrome point of view.",
    newButton: "Explore",
    benefitOneTitle: "Precision Fabric",
    benefitOneText:
      "Performance-minded materials with a smoother hand feel and clean structure.",
    benefitTwoTitle: "Minimal Identity",
    benefitTwoText:
      "Luxury streetwear reduced to form, texture, and confident restraint.",
    benefitThreeTitle: "Global Delivery",
    benefitThreeText:
      "Ready to ship worldwide with a seamless modern checkout flow.",
    footerText:
      "Quiet luxury for movement, city nights, and the edge between function and expression.",
    footerCopy: "© 2026 LIMINAL ELYSIAN. All rights reserved.",
    addToCart: "Add to Cart",
    added: "Added",
    cartTitle: "Cart",
    cartEmpty: "Your cart is empty.",
    quantity: "Quantity",
    total: "Total",
    remove: "Remove",
    checkout: "Checkout",
    close: "Close",
    detailsColor: "Color",
    detailsSize: "Size",
    detailsFeatures: "Details",
    detailsMaterial: "Materials & care",
    cartSize: "Size"
  }
};

const products = [
  {
    id: 1,
    name: { es: "XENITH ECLIPSE", en: "XENITH ECLIPSE" },
    price: 68,
    image:
      "https://res.cloudinary.com/dok8pqcqy/image/upload/f_auto,q_auto/d985c2f6-8f94-48b2-b6c6-1cc9816cb606_t0y37q",
    gallery: [
      "https://res.cloudinary.com/dok8pqcqy/image/upload/f_auto,q_auto/d985c2f6-8f94-48b2-b6c6-1cc9816cb606_t0y37q",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSzzrZEvP20J9WVIC0-YCqbEpiK-LAIGM2Qg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5kocs9u80B_a4BTRgaN98gPrB0TZEeAx7-g&s"
    ],
    color: "Black",
    description: {
      es: "Diseñado para un ajuste limpio y cómodo, con un tacto suave y una silueta premium para entrenamiento y uso diario.",
      en: "Designed for a clean, comfortable fit with a soft hand feel and a premium silhouette for training and everyday wear."
    },
    features: {
      es: [
        "Tejido suave con estructura ligera",
        "Silueta estilizada y minimalista",
        "Ideal para uso diario y entrenamiento"
      ],
      en: [
        "Soft fabric with lightweight structure",
        "Streamlined and minimal silhouette",
        "Built for everyday wear and training"
      ]
    },
    materials: {
      es: "78% nylon, 22% elastano",
      en: "78% nylon, 22% elastane"
    },
    sizes: ["S", "M", "L"]
  }
];

const cartStorageKey = "liminal-elysian-cart";
const languageStorageKey = "liminal-elysian-language";
const regionStorageKey = "liminal-elysian-region";
const stripeCheckoutUrl = "https://buy.stripe.com/test_link_here";
const usdToMxnRate = 17;

const introOverlay = document.getElementById("introOverlay");
const pageShell = document.getElementById("pageShell");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const productGrid = document.getElementById("productGrid");
const cartButton = document.getElementById("cartButton");
const mobileCartButton = document.getElementById("mobileCartButton");
const cartCount = document.getElementById("cartCount");
const mobileCartCount = document.getElementById("mobileCartCount");
const languageButtons = document.querySelectorAll(".language-toggle");

let currentLanguage = localStorage.getItem(languageStorageKey) || "es";
let currentRegion = localStorage.getItem(regionStorageKey) || (currentLanguage === "es" ? "mx" : "us");
let cartUI = null;
let productModalUI = null;
let selectedProductId = null;
let selectedProductSize = "M";
let selectedProductImageIndex = 0;
let productGalleryInterval = null;
let introSelectorMounted = false;

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.scrollTo(0, 0);

document.addEventListener(
  "DOMContentLoaded",
  () => {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  },
  { once: true }
);

window.addEventListener(
  "pageshow",
  () => {
    window.scrollTo(0, 0);
  },
  { once: true }
);

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(cartStorageKey)) || [];
  } catch (error) {
    console.error("Cart read failed:", error);
    return [];
  }
};

const saveCart = (cart) => {
  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
};

const getDictionary = () => translations[currentLanguage];
const getDisplayPrice = (value) => (currentRegion === "mx" ? value * usdToMxnRate : value);

const formatCurrency = (value) =>
  new Intl.NumberFormat(currentRegion === "mx" ? "es-MX" : "en-US", {
    style: "currency",
    currency: currentRegion === "mx" ? "MXN" : "USD"
  }).format(getDisplayPrice(value));

const updateCartCount = () => {
  const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = total;

  if (mobileCartCount) {
    mobileCartCount.textContent = total;
  }
};

const renderProducts = () => {
  const dictionary = getDictionary();

  productGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-image-wrap">
            <img
              src="${product.image}"
              alt="${product.name[currentLanguage]}"
              class="product-image"
              loading="lazy"
            >
          </div>
          <div class="space-y-5 p-5">
            <div class="space-y-2">
              <h3 class="text-lg font-extrabold uppercase tracking-[0.04em] text-white">${product.name[currentLanguage]}</h3>
              <p class="product-price text-sm font-medium uppercase tracking-[0.18em] text-white/45">${formatCurrency(product.price)}</p>
            </div>
            <button
              class="cart-action w-full rounded-full border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.28em] text-white"
              data-product-id="${product.id}"
              type="button"
            >
              ${dictionary.addToCart}
            </button>
          </div>
        </article>
      `
    )
    .join("");
};

const translatePage = () => {
  const dictionary = getDictionary();

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === currentLanguage);
  });

  renderProducts();
  renderCart();

  if (selectedProductId) {
    renderProductModal();
  }
};

const addToCart = (productId, size = null) => {
  const cart = getCart();
  const product = products.find((item) => item.id === productId);

  if (!product) return;

  const selectedSize = size || product.sizes?.[1] || product.sizes?.[0] || null;
  const existing = cart.find((item) => item.id === productId && item.size === selectedSize);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1,
      price: product.price,
      name: product.name.en,
      size: selectedSize
    });
  }

  saveCart(cart);
  updateCartCount();
  renderCart();
};

const updateCartItemQuantity = (productId, size, nextQuantity) => {
  const nextCart = getCart()
    .map((item) => {
      if (item.id !== productId || item.size !== size) return item;
      return { ...item, quantity: nextQuantity };
    })
    .filter((item) => item.quantity > 0);

  saveCart(nextCart);
  updateCartCount();
  renderCart();
};

const removeCartItem = (productId, size) => {
  const nextCart = getCart().filter((item) => item.id !== productId || item.size !== size);
  saveCart(nextCart);
  updateCartCount();
  renderCart();
};

const updateCartItemSize = (productId, currentSize, nextSize) => {
  const cart = getCart();
  const currentItem = cart.find((item) => item.id === productId && item.size === currentSize);

  if (!currentItem || currentSize === nextSize) return;

  const existingTarget = cart.find((item) => item.id === productId && item.size === nextSize);

  if (existingTarget) {
    existingTarget.quantity += currentItem.quantity;
    const filteredCart = cart.filter((item) => !(item.id === productId && item.size === currentSize));
    saveCart(filteredCart);
  } else {
    const nextCart = cart.map((item) => {
      if (item.id !== productId || item.size !== currentSize) return item;
      return { ...item, size: nextSize };
    });
    saveCart(nextCart);
  }

  updateCartCount();
  renderCart();
};

const animateCartButton = (button) => {
  const defaultLabel = getDictionary().addToCart;
  button.textContent = getDictionary().added;
  button.classList.add("is-added");

  setTimeout(() => {
    button.textContent = defaultLabel;
    button.classList.remove("is-added");
  }, 1000);
};

const hideIntroOverlay = () => {
  introOverlay.classList.add("opacity-0", "pointer-events-none");
  pageShell.classList.remove("opacity-0");

  setTimeout(() => {
    introOverlay.style.display = "none";
    window.scrollTo(0, 0);
  }, 700);
};

const renderIntroSelector = () => {
  if (!introOverlay || introSelectorMounted) return;

  const selector = document.createElement("div");
  selector.id = "introLocaleSelector";
  selector.className = "mt-8 flex flex-col items-center gap-3";
  selector.innerHTML = `
    <button
      type="button"
      data-intro-locale="mx"
      class="rounded-full border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-[0.28em] text-white transition hover:border-white/40"
    >
      Español (MEX)
    </button>
    <button
      type="button"
      data-intro-locale="us"
      class="rounded-full border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-[0.28em] text-white transition hover:border-white/40"
    >
      English (USA)
    </button>
  `;

  introOverlay.appendChild(selector);
  introSelectorMounted = true;

  selector.addEventListener("click", (event) => {
    const localeButton = event.target.closest("[data-intro-locale]");
    if (!localeButton) return;

    currentRegion = localeButton.dataset.introLocale;
    currentLanguage = currentRegion === "mx" ? "es" : "en";
    localStorage.setItem(regionStorageKey, currentRegion);
    localStorage.setItem(languageStorageKey, currentLanguage);
    translatePage();
    hideIntroOverlay();
  });
};

const revealPage = () => {
  window.scrollTo(0, 0);

  setTimeout(() => {
    renderIntroSelector();
  }, 1500);
};

const setupIntroAnimation = () => {
  if (document.readyState === "complete") {
    revealPage();
  } else {
    window.addEventListener("load", revealPage, { once: true });
  }
};

const setupLanguageToggle = () => {
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentLanguage = button.dataset.lang;
      currentRegion = currentLanguage === "es" ? "mx" : "us";
      localStorage.setItem(languageStorageKey, currentLanguage);
      localStorage.setItem(regionStorageKey, currentRegion);
      translatePage();
    });
  });
};

const setupMenuToggle = () => {
  menuToggle.addEventListener("click", () => {
    const wasHidden = navMenu.classList.contains("hidden");
    navMenu.classList.toggle("hidden");
    menuToggle.setAttribute("aria-expanded", String(wasHidden));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        navMenu.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
};

const createProductModalUI = () => {
  if (document.getElementById("productDetailPanel")) {
    productModalUI = {
      overlay: document.getElementById("productDetailOverlay"),
      panel: document.getElementById("productDetailPanel"),
      content: document.getElementById("productDetailContent")
    };
    return;
  }

  const overlay = document.createElement("div");
  overlay.id = "productDetailOverlay";
  overlay.className = "fixed inset-0 z-[75] hidden bg-black/60";

  const panel = document.createElement("section");
  panel.id = "productDetailPanel";
  panel.className = "fixed inset-x-0 bottom-0 top-0 z-[85] hidden overflow-y-auto bg-black/95 backdrop-blur-xl";
  panel.innerHTML = `
    <div id="productDetailContent" class="mx-auto min-h-full w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10"></div>
  `;

  document.body.append(overlay, panel);

  productModalUI = {
    overlay,
    panel,
    content: panel.querySelector("#productDetailContent")
  };
};

const getSelectedProduct = () => products.find((product) => product.id === selectedProductId) || null;

const clearProductGalleryInterval = () => {
  if (productGalleryInterval) {
    clearInterval(productGalleryInterval);
    productGalleryInterval = null;
  }
};

const startProductGalleryInterval = () => {
  clearProductGalleryInterval();

  const product = getSelectedProduct();
  if (!product || !product.gallery || product.gallery.length < 2) return;

  productGalleryInterval = setInterval(() => {
    selectedProductImageIndex = (selectedProductImageIndex + 1) % product.gallery.length;
    renderProductModal();
  }, 7000);
};

const openProductModal = (productId) => {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  if (!productModalUI) createProductModalUI();

  selectedProductId = productId;
  selectedProductSize = product.sizes.includes(selectedProductSize)
    ? selectedProductSize
    : product.sizes[1] || product.sizes[0];
  selectedProductImageIndex = 0;
  renderProductModal();
  startProductGalleryInterval();
  productModalUI.overlay.classList.remove("hidden");
  productModalUI.panel.classList.remove("hidden");
};

const closeProductModal = () => {
  if (!productModalUI) return;
  clearProductGalleryInterval();
  productModalUI.overlay.classList.add("hidden");
  productModalUI.panel.classList.add("hidden");
};

const renderProductModal = () => {
  if (!productModalUI || !selectedProductId) return;

  const dictionary = getDictionary();
  const product = getSelectedProduct();
  if (!product) return;

  const activeImage = product.gallery[selectedProductImageIndex] || product.image;

  productModalUI.content.innerHTML = `
    <div class="mb-6 flex items-center justify-between gap-4">
      <button
        type="button"
        id="productDetailClose"
        class="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white"
      >
        ${dictionary.close}
      </button>
      <button
        type="button"
        id="productDetailCartOpen"
        class="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white"
      >
        ${dictionary.navCart}
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
      <div class="space-y-4">
        <div class="overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900">
          <img
            src="${activeImage}"
            alt="${product.name[currentLanguage]}"
            class="h-[58vh] w-full object-cover object-center transition-opacity duration-700 sm:h-[70vh]"
          >
        </div>
        <div class="grid grid-cols-3 gap-3">
          ${product.gallery
            .map(
              (image, index) => `
                <button
                  type="button"
                  data-gallery-index="${index}"
                  class="overflow-hidden rounded-[1.25rem] border ${index === selectedProductImageIndex ? "border-white/60" : "border-white/10"} bg-zinc-900"
                >
                  <img src="${image}" alt="${product.name[currentLanguage]} view ${index + 1}" class="h-28 w-full object-cover object-center">
                </button>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
        <p class="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-white/35">NEW</p>
        <h2 class="mt-4 text-3xl font-black uppercase tracking-[-0.05em] text-white sm:text-4xl">${product.name[currentLanguage]}</h2>
        <p class="mt-3 text-base font-medium uppercase tracking-[0.18em] text-white/55">${formatCurrency(product.price)}</p>
        <p class="mt-5 text-sm leading-7 text-white/60">${product.description[currentLanguage]}</p>

        <div class="mt-8">
          <p class="text-[0.7rem] font-bold uppercase tracking-[0.32em] text-white/35">${dictionary.detailsColor}</p>
          <p class="mt-2 text-sm uppercase tracking-[0.18em] text-white">${product.color}</p>
        </div>

        <div class="mt-8">
          <div class="mb-3 flex items-center justify-between gap-4">
            <p class="text-[0.7rem] font-bold uppercase tracking-[0.32em] text-white/35">${dictionary.detailsSize}</p>
          </div>
          <div class="grid grid-cols-3 gap-3">
            ${product.sizes
              .map(
                (size) => `
                  <button
                    type="button"
                    data-size="${size}"
                    class="rounded-full border ${size === selectedProductSize ? "border-white bg-white text-black" : "border-white/15 text-white"} px-4 py-3 text-xs font-bold uppercase tracking-[0.24em]"
                  >
                    ${size}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>

        <button
          type="button"
          id="productDetailAddToCart"
          class="mt-8 w-full rounded-full border border-white bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.28em] text-black"
          data-product-id="${product.id}"
        >
          ${dictionary.addToCart}
        </button>

        <div class="mt-10 border-t border-white/10 pt-8">
          <p class="text-[0.7rem] font-bold uppercase tracking-[0.32em] text-white/35">${dictionary.detailsFeatures}</p>
          <ul class="mt-4 space-y-3 text-sm leading-7 text-white/60">
            ${product.features[currentLanguage].map((feature) => `<li>${feature}</li>`).join("")}
          </ul>
        </div>

        <div class="mt-10 border-t border-white/10 pt-8">
          <p class="text-[0.7rem] font-bold uppercase tracking-[0.32em] text-white/35">${dictionary.detailsMaterial}</p>
          <p class="mt-4 text-sm leading-7 text-white/60">${product.materials[currentLanguage]}</p>
        </div>
      </div>
    </div>
  `;
};

const createCartUI = () => {
  if (document.getElementById("cartPanel")) {
    cartUI = {
      panel: document.getElementById("cartPanel"),
      overlay: document.getElementById("cartOverlay"),
      items: document.getElementById("cartItems"),
      total: document.getElementById("cartTotal"),
      checkout: document.getElementById("checkoutButton"),
      title: document.getElementById("cartTitle"),
      close: document.getElementById("cartClose")
    };
    return;
  }

  const overlay = document.createElement("div");
  overlay.id = "cartOverlay";
  overlay.className = "fixed inset-0 z-[70] hidden bg-black/55";

  const panel = document.createElement("aside");
  panel.id = "cartPanel";
  panel.className = "fixed right-0 top-0 z-[80] hidden h-screen w-full max-w-md border-l border-white/10 bg-black/95 p-5 backdrop-blur-xl";
  panel.innerHTML = `
    <div class="flex h-full flex-col">
      <div class="mb-5 flex items-center justify-between gap-4">
        <h2 id="cartTitle" class="text-sm font-extrabold uppercase tracking-[0.28em] text-white">${getDictionary().cartTitle}</h2>
        <button id="cartClose" type="button" class="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white">
          ${getDictionary().close}
        </button>
      </div>
      <div id="cartItems" class="flex-1 overflow-y-auto"></div>
      <div class="border-t border-white/10 pt-5">
        <div class="mb-4 flex items-center justify-between gap-4 text-sm uppercase tracking-[0.2em] text-white/70">
          <span>${getDictionary().total}</span>
          <span id="cartTotal">$0.00</span>
        </div>
        <button
          id="checkoutButton"
          type="button"
          class="w-full rounded-full border border-white bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.28em] text-black"
        >
          ${getDictionary().checkout}
        </button>
      </div>
    </div>
  `;

  document.body.append(overlay, panel);

  cartUI = {
    panel,
    overlay,
    items: panel.querySelector("#cartItems"),
    total: panel.querySelector("#cartTotal"),
    checkout: panel.querySelector("#checkoutButton"),
    title: panel.querySelector("#cartTitle"),
    close: panel.querySelector("#cartClose")
  };
};

const openCart = () => {
  if (!cartUI) createCartUI();
  cartUI.overlay.classList.remove("hidden");
  cartUI.panel.classList.remove("hidden");
};

const closeCart = () => {
  if (!cartUI) return;
  cartUI.overlay.classList.add("hidden");
  cartUI.panel.classList.add("hidden");
};

const renderCart = () => {
  if (!cartUI) return;

  const dictionary = getDictionary();
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartUI.title.textContent = dictionary.cartTitle;
  cartUI.close.textContent = dictionary.close;
  cartUI.checkout.textContent = dictionary.checkout;
  cartUI.total.textContent = formatCurrency(total);

  if (!cart.length) {
    cartUI.items.innerHTML = `
      <p class="text-sm leading-7 text-white/55">${dictionary.cartEmpty}</p>
    `;
    return;
  }

  cartUI.items.innerHTML = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      const productName = product ? product.name[currentLanguage] : item.name;

      return `
        <article class="border-b border-white/10 py-4">
          <div class="mb-3 flex items-start justify-between gap-4">
            <div>
              <h3 class="text-sm font-extrabold uppercase tracking-[0.18em] text-white">${productName}</h3>
              <p class="mt-2 text-xs uppercase tracking-[0.18em] text-white/50">${formatCurrency(item.price)}</p>
              <div class="mt-2 flex items-center gap-2">
                <span class="text-xs uppercase tracking-[0.18em] text-white/50">${dictionary.cartSize}:</span>
                <select
                  data-size-change-id="${item.id}"
                  data-size-current="${item.size || ""}"
                  class="rounded-full border border-white/15 bg-transparent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
                >
                  ${(product?.sizes || ["S", "M", "L"])
                    .map(
                      (size) => `
                        <option value="${size}" ${size === item.size ? "selected" : ""} class="bg-black text-white">
                          ${size}
                        </option>
                      `
                    )
                    .join("")}
                </select>
              </div>
            </div>
            <button
              type="button"
              data-remove-id="${item.id}"
              data-remove-size="${item.size || ""}"
              class="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              ${dictionary.remove}
            </button>
          </div>
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <button
                type="button"
                data-decrease-id="${item.id}"
                data-decrease-size="${item.size || ""}"
                class="h-8 w-8 rounded-full border border-white/15 text-sm text-white"
              >
                -
              </button>
              <span class="text-xs uppercase tracking-[0.18em] text-white/70">${dictionary.quantity}: ${item.quantity}</span>
              <button
                type="button"
                data-increase-id="${item.id}"
                data-increase-size="${item.size || ""}"
                class="h-8 w-8 rounded-full border border-white/15 text-sm text-white"
              >
                +
              </button>
            </div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-white">${dictionary.total}: ${formatCurrency(item.price * item.quantity)}</p>
          </div>
        </article>
      `;
    })
    .join("");
};

const setupCartLogic = () => {
  createCartUI();

  [cartButton, mobileCartButton].forEach((button) => {
    if (!button) return;

    button.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  });

  cartUI.close.addEventListener("click", closeCart);
  cartUI.overlay.addEventListener("click", closeCart);

  cartUI.checkout.addEventListener("click", () => {
    window.location.href = stripeCheckoutUrl;
  });

  cartUI.items.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-id]");
    const increaseButton = event.target.closest("[data-increase-id]");
    const decreaseButton = event.target.closest("[data-decrease-id]");

    if (removeButton) {
      removeCartItem(Number(removeButton.dataset.removeId), removeButton.dataset.removeSize || "");
    }

    if (increaseButton) {
      const productId = Number(increaseButton.dataset.increaseId);
      const item = getCart().find(
        (entry) => entry.id === productId && entry.size === (increaseButton.dataset.increaseSize || "")
      );
      if (item) updateCartItemQuantity(productId, item.size || "", item.quantity + 1);
    }

    if (decreaseButton) {
      const productId = Number(decreaseButton.dataset.decreaseId);
      const item = getCart().find(
        (entry) => entry.id === productId && entry.size === (decreaseButton.dataset.decreaseSize || "")
      );
      if (item) updateCartItemQuantity(productId, item.size || "", item.quantity - 1);
    }
  });

  cartUI.items.addEventListener("change", (event) => {
    const sizeSelect = event.target.closest("[data-size-change-id]");
    if (!sizeSelect) return;

    updateCartItemSize(
      Number(sizeSelect.dataset.sizeChangeId),
      sizeSelect.dataset.sizeCurrent || "",
      sizeSelect.value
    );
  });
};

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".cart-action");

  if (button) {
    const productId = Number(button.dataset.productId);
    addToCart(productId, products.find((item) => item.id === productId)?.sizes?.[1] || "M");
    animateCartButton(button);
    return;
  }

  const productCard = event.target.closest(".product-card");
  if (!productCard) return;

  const productId = Number(productCard.dataset.productId);
  openProductModal(productId);
});

document.addEventListener("click", (event) => {
  const closeButton = event.target.closest("#productDetailClose");
  const cartOpenButton = event.target.closest("#productDetailCartOpen");
  const addButton = event.target.closest("#productDetailAddToCart");
  const galleryButton = event.target.closest("[data-gallery-index]");
  const sizeButton = event.target.closest("[data-size]");

  if (closeButton) {
    closeProductModal();
  }

  if (cartOpenButton) {
    closeProductModal();
    openCart();
  }

  if (addButton) {
    const productId = Number(addButton.dataset.productId);
    addToCart(productId, selectedProductSize);
    closeProductModal();
    openCart();
  }

  if (galleryButton) {
    selectedProductImageIndex = Number(galleryButton.dataset.galleryIndex);
    renderProductModal();
    startProductGalleryInterval();
  }

  if (sizeButton) {
    selectedProductSize = sizeButton.dataset.size;
    renderProductModal();
  }
});

document.addEventListener("click", (event) => {
  if (event.target.id === "productDetailOverlay") {
    closeProductModal();
  }
});

renderProducts();
translatePage();
updateCartCount();
setupIntroAnimation();
setupLanguageToggle();
setupMenuToggle();
setupCartLogic();
createProductModalUI();
renderCart();
