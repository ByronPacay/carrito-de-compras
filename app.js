// Catalogo con productos reales y precios aproximados en Quetzales (GTQ)
const products = [
  {
    id: 1,
    name: "Audifonos Sony WH-CH520",
    category: "Audio",
    priceGTQ: 549,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
    description: "Audifonos inalambricos con hasta 50 horas de bateria."
  },
  {
    id: 2,
    name: "Teclado Logitech K380",
    category: "Computacion",
    priceGTQ: 299,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    description: "Teclado bluetooth compacto para laptop, tablet o telefono."
  },
  {
    id: 3,
    name: "Mouse Logitech M185",
    category: "Computacion",
    priceGTQ: 120,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
    description: "Mouse inalambrico ergonomico, ideal para oficina o estudio."
  },
  {
    id: 4,
    name: "Xiaomi Redmi Note 13 8/256",
    category: "Telefonia",
    priceGTQ: 1899,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    description: "Smartphone con amplia memoria y buena camara para uso diario."
  },
  {
    id: 5,
    name: "Reloj Casio F-91W",
    category: "Accesorios",
    priceGTQ: 220,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
    description: "Reloj clasico, ligero y resistente al agua para uso cotidiano."
  },
  {
    id: 6,
    name: "Mochila Jansport SuperBreak",
    category: "Escolar",
    priceGTQ: 349,
    image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?auto=format&fit=crop&w=900&q=80",
    description: "Mochila urbana con buen espacio y compartimiento frontal."
  },
  {
    id: 7,
    name: "Parlante JBL GO 3",
    category: "Audio",
    priceGTQ: 399,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80",
    description: "Parlante bluetooth portatil con sonido claro y potente."
  },
  {
    id: 8,
    name: "Cafe molido Antigua 340g",
    category: "Hogar",
    priceGTQ: 68,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    description: "Cafe guatemalteco de altura, aroma intenso y tostado medio."
  },
  {
    id: 9,
    name: "Laptop Acer Aspire 5",
    category: "Computacion",
    priceGTQ: 4599,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    description: "Laptop para trabajo y estudio con buen rendimiento general."
  },
  {
    id: 10,
    name: "SSD Kingston NV2 1TB",
    category: "Computacion",
    priceGTQ: 699,
    image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?auto=format&fit=crop&w=900&q=80",
    description: "Unidad SSD para acelerar el encendido y carga de programas."
  },
  {
    id: 11,
    name: "Monitor Samsung 24 pulgadas",
    category: "Computacion",
    priceGTQ: 1299,
    image: "https://images.unsplash.com/photo-1527443195645-1133f7f28990?auto=format&fit=crop&w=900&q=80",
    description: "Monitor Full HD ideal para oficina, clases y entretenimiento."
  },
  {
    id: 12,
    name: "Impresora Epson EcoTank L3250",
    category: "Oficina",
    priceGTQ: 1890,
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=900&q=80",
    description: "Impresora multifuncional con sistema de tinta recargable."
  },
  {
    id: 13,
    name: "Licuadora Oster 2 Velocidades",
    category: "Hogar",
    priceGTQ: 499,
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80",
    description: "Licuadora resistente para batidos, salsas y preparaciones rapidas."
  },
  {
    id: 14,
    name: "Sarten Tefal 28cm Antiadherente",
    category: "Hogar",
    priceGTQ: 179,
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80",
    description: "Sarten antiadherente para cocinar con menos aceite."
  },
  {
    id: 15,
    name: "Tenis Puma Smash V2",
    category: "Moda",
    priceGTQ: 599,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description: "Tenis comodos para uso diario con estilo casual."
  },
  {
    id: 16,
    name: "Camara Instax Mini 12",
    category: "Fotografia",
    priceGTQ: 949,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    description: "Camara instantanea compacta para fotos de recuerdos al momento."
  }
];

// Estado global de la tienda
const cart = new Map();
const EXCHANGE_RATE_GTQ_PER_USD = 7.8;
const CARD_DIGITS_GT = 16;
let currentCurrency = "GTQ";
let lastReceipt = null;
let previewProductId = null;

// Referencias al DOM
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const paymentForm = document.getElementById("paymentForm");
const paymentMessage = document.getElementById("paymentMessage");
const downloadReceiptBtn = document.getElementById("downloadReceiptBtn");
const currencySelect = document.getElementById("currencySelect");
const themeToggle = document.getElementById("themeToggle");

const previewModal = document.getElementById("previewModal");
const previewImage = document.getElementById("previewImage");
const previewName = document.getElementById("previewName");
const previewDescription = document.getElementById("previewDescription");
const previewPrice = document.getElementById("previewPrice");
const closePreviewBtn = document.getElementById("closePreviewBtn");

const cardNumberInput = document.getElementById("cardNumber");
const expiryInput = document.getElementById("expiry");
const cvvInput = document.getElementById("cvv");

// Formatea precio en base a la moneda elegida
function formatPrice(gtqValue) {
  if (currentCurrency === "USD") {
    return `$${(gtqValue / EXCHANGE_RATE_GTQ_PER_USD).toFixed(2)}`;
  }
  return `Q${gtqValue.toFixed(2)}`;
}

// Convierte GTQ a USD para mostrar ambos totales cuando se necesite
function convertGTQToUSD(gtqValue) {
  return gtqValue / EXCHANGE_RATE_GTQ_PER_USD;
}

function getProductById(id) {
  return products.find((product) => product.id === id);
}

// Renderiza todo el catalogo con una descripcion simple por producto
function renderProducts() {
  productGrid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" data-preview-id="${product.id}" />
      <div class="card-body">
        <p class="card-category">${product.category}</p>
        <h3 class="card-title">${product.name}</h3>
        <p class="card-description">${product.description}</p>
        <div class="card-footer">
          <span class="price">${formatPrice(product.priceGTQ)}</span>
          <button class="btn btn-primary" data-add-id="${product.id}" type="button">Agregar</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// Renderiza los items del carrito y recalcula total
function renderCart() {
  cartItems.innerHTML = "";
  let totalQty = 0;
  let totalGTQ = 0;

  if (cart.size === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "cart-item";
    emptyItem.innerHTML = "<p>Tu carrito esta vacio.</p>";
    cartItems.appendChild(emptyItem);
  } else {
    cart.forEach((qty, productId) => {
      const product = getProductById(productId);
      if (!product) return;

      const subtotal = product.priceGTQ * qty;
      totalQty += qty;
      totalGTQ += subtotal;

      const item = document.createElement("li");
      item.className = "cart-item";
      item.innerHTML = `
        <div>
          <p><strong>${product.name}</strong></p>
          <p>${qty} x ${formatPrice(product.priceGTQ)} = ${formatPrice(subtotal)}</p>
        </div>
        <div class="cart-controls">
          <button type="button" class="mini-btn" data-action="dec" data-id="${product.id}">-</button>
          <button type="button" class="mini-btn" data-action="inc" data-id="${product.id}">+</button>
          <button type="button" class="mini-btn" data-action="remove" data-id="${product.id}">x</button>
        </div>
      `;
      cartItems.appendChild(item);
    });
  }

  cartCount.textContent = `${totalQty} producto${totalQty === 1 ? "" : "s"}`;
  cartTotal.textContent = formatPrice(totalGTQ);

  // Se deshabilitan acciones cuando no hay productos
  clearCartBtn.disabled = cart.size === 0;
}

function addToCart(productId) {
  const currentQty = cart.get(productId) || 0;
  cart.set(productId, currentQty + 1);
  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
}

function updateCartQty(productId, delta) {
  const currentQty = cart.get(productId) || 0;
  const nextQty = currentQty + delta;

  if (nextQty <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, nextQty);
  }

  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
}

function clearCart() {
  cart.clear();
  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
}

// Abre el modal para ver imagen y detalle del producto
function openPreview(productId) {
  const product = getProductById(productId);
  if (!product) return;

  previewProductId = productId;
  previewImage.src = product.image;
  previewName.textContent = product.name;
  previewDescription.textContent = product.description;
  previewPrice.textContent = `Precio: ${formatPrice(product.priceGTQ)}`;

  if (typeof previewModal.showModal === "function") {
    previewModal.showModal();
  }
}

function closePreview() {
  if (previewModal.open) {
    previewModal.close();
  }
  previewProductId = null;
}

// Valida tarjeta permitiendo solo numeros y longitud fija de 16 digitos
function isValidCardNumber(number) {
  const digits = number.replace(/\D/g, "");
  return /^\d{16}$/.test(digits);
}

// Acepta MM/AA y verifica que la fecha no este vencida
function isValidExpiry(value) {
  const cleaned = value.trim();
  const match = cleaned.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  const year2 = Number(match[2]);
  if (month < 1 || month > 12) return false;

  const fullYear = 2000 + year2;
  const expiryDate = new Date(fullYear, month, 0, 23, 59, 59, 999);
  const now = new Date();

  return expiryDate >= now;
}

function buildReceiptData(customerName, customerEmail) {
  const items = [];
  let totalGTQ = 0;

  cart.forEach((qty, productId) => {
    const product = getProductById(productId);
    if (!product) return;

    const subtotalGTQ = product.priceGTQ * qty;
    totalGTQ += subtotalGTQ;

    items.push({
      name: product.name,
      unitGTQ: product.priceGTQ,
      qty,
      subtotalGTQ
    });
  });

  return {
    id: `REC-${Date.now()}`,
    date: new Date(),
    customerName,
    customerEmail,
    currency: currentCurrency,
    exchangeRate: EXCHANGE_RATE_GTQ_PER_USD,
    totalGTQ,
    items
  };
}

// Valida datos del formulario de pago con mensajes claros
function validatePaymentForm() {
  if (cart.size === 0) {
    return "Agrega productos al carrito antes de pagar.";
  }

  const name = document.getElementById("cardName").value.trim();
  const email = document.getElementById("email").value.trim();
  const cardNumber = cardNumberInput.value.trim();
  const expiry = expiryInput.value.trim();
  const cvv = cvvInput.value.trim();

  if (!/^[a-zA-Z\s\u00C0-\u017F]{4,}$/.test(name)) {
    return "Ingresa un nombre valido (minimo 4 letras).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Correo electronico invalido.";
  }

  if (!isValidCardNumber(cardNumber)) {
    return "Numero de tarjeta invalido. Debe tener exactamente 16 digitos numericos.";
  }

  if (!isValidExpiry(expiry)) {
    return "Fecha invalida. Usa formato MM/AA y una fecha futura (ejemplo: 08/29).";
  }

  if (!/^\d{3,4}$/.test(cvv)) {
    return "CVV invalido. Debe tener 3 o 4 digitos numericos.";
  }

  return null;
}

function setMessage(text, isError = false) {
  paymentMessage.textContent = text;
  paymentMessage.className = isError ? "message error" : "message ok";
}

function generatePDFReceipt() {
  if (!lastReceipt) {
    setMessage("No hay recibo para descargar aun.", true);
    return;
  }

  const jsPDF = window.jspdf?.jsPDF;
  if (!jsPDF) {
    setMessage("No se pudo cargar la libreria PDF.", true);
    return;
  }

  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(16);
  doc.text("Tienda Chapina - Recibo de compra", 14, y);
  y += 10;

  doc.setFontSize(10);
  doc.text(`Recibo: ${lastReceipt.id}`, 14, y);
  y += 6;
  doc.text(`Fecha: ${lastReceipt.date.toLocaleString("es-GT")}`, 14, y);
  y += 6;
  doc.text(`Cliente: ${lastReceipt.customerName}`, 14, y);
  y += 6;
  doc.text(`Correo: ${lastReceipt.customerEmail}`, 14, y);
  y += 10;

  doc.text("Detalle:", 14, y);
  y += 6;

  lastReceipt.items.forEach((item) => {
    if (y > 275) {
      doc.addPage();
      y = 20;
    }

    doc.text(`${item.name} (x${item.qty})`, 14, y);
    const linePriceGTQ = `Q${item.subtotalGTQ.toFixed(2)}`;
    const linePriceUSD = `$${convertGTQToUSD(item.subtotalGTQ).toFixed(2)}`;
    doc.text(`${linePriceGTQ} | ${linePriceUSD}`, 140, y);
    y += 6;
  });

  y += 4;
  doc.text(`Total GTQ: Q${lastReceipt.totalGTQ.toFixed(2)}`, 14, y);
  y += 6;
  doc.text(`Total USD: $${convertGTQToUSD(lastReceipt.totalGTQ).toFixed(2)}`, 14, y);
  y += 6;
  doc.text(`Tipo de cambio fijo: 1 USD = Q${lastReceipt.exchangeRate.toFixed(2)}`, 14, y);

  doc.save(`${lastReceipt.id}.pdf`);
  setMessage("Recibo PDF generado correctamente.");
}

function handlePaymentSubmit(event) {
  event.preventDefault();

  const error = validatePaymentForm();
  if (error) {
    setMessage(error, true);
    return;
  }

  const customerName = document.getElementById("cardName").value.trim();
  const customerEmail = document.getElementById("email").value.trim();

  lastReceipt = buildReceiptData(customerName, customerEmail);
  downloadReceiptBtn.disabled = false;

  // Simula confirmacion de pago y vacia el carrito despues de cobrar
  clearCart();
  paymentForm.reset();
  setMessage("Pago validado y aprobado. Puedes descargar tu recibo PDF.");
}

function updateThemeButtonText() {
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "Modo claro" : "Modo oscuro";
}

function loadTheme() {
  const savedTheme = localStorage.getItem("shop-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  updateThemeButtonText();
}

function setupEvents() {
  productGrid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-id]");
    if (addButton) {
      addToCart(Number(addButton.dataset.addId));
      return;
    }

    const imageButton = event.target.closest("[data-preview-id]");
    if (imageButton) {
      openPreview(Number(imageButton.dataset.previewId));
    }
  });

  cartItems.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const productId = Number(target.dataset.id);
    const action = target.dataset.action;

    if (action === "inc") updateCartQty(productId, 1);
    if (action === "dec") updateCartQty(productId, -1);
    if (action === "remove") {
      cart.delete(productId);
      renderCart();
    }
  });

  clearCartBtn.addEventListener("click", clearCart);
  paymentForm.addEventListener("submit", handlePaymentSubmit);
  downloadReceiptBtn.addEventListener("click", generatePDFReceipt);

  closePreviewBtn.addEventListener("click", closePreview);
  previewModal.addEventListener("click", (event) => {
    const clickOutside = event.target === previewModal;
    if (clickOutside) closePreview();
  });

  // Solo deja escribir numeros en tarjeta y limita a 16 digitos
  cardNumberInput.addEventListener("input", (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, CARD_DIGITS_GT);
    event.target.value = digitsOnly;
  });

  // Formato automatico para expiracion: MM/AA, forzando mes valido (01-12)
  expiryInput.addEventListener("input", (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 4);
    if (!digitsOnly) {
      event.target.value = "";
      return;
    }

    if (digitsOnly.length === 1) {
      // Si inicia con 2-9, completa como 02-09 para evitar meses invalidos
      event.target.value = Number(digitsOnly) > 1 ? `0${digitsOnly}` : digitsOnly;
      return;
    }

    let month = Number(digitsOnly.slice(0, 2));
    if (month < 1) month = 1;
    if (month > 12) month = 12;

    const monthStr = String(month).padStart(2, "0");
    const yearPart = digitsOnly.slice(2);
    event.target.value = yearPart ? `${monthStr}/${yearPart}` : monthStr;
  });

  // Solo permite digitos en CVV
  cvvInput.addEventListener("input", (event) => {
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, 4);
  });

  currencySelect.addEventListener("change", (event) => {
    currentCurrency = event.target.value;
    renderProducts();
    renderCart();

    // Si hay modal abierto, refresca el precio mostrado
    if (previewModal.open && previewProductId) {
      const product = getProductById(previewProductId);
      if (product) previewPrice.textContent = `Precio: ${formatPrice(product.priceGTQ)}`;
    }
  });

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("shop-theme", mode);
    updateThemeButtonText();
  });
}

function initStore() {
  loadTheme();
  setupEvents();
  renderProducts();
  renderCart();
}

initStore();
