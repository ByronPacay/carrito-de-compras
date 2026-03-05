// Catalogo enfocado en productos de informatica y precios aproximados en Quetzales (GTQ)
const products = [
  {
    id: 1,
    name: "Laptop Lenovo IdeaPad 3",
    category: "Computacion",
    priceGTQ: 4699,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    description: "Laptop para estudio y trabajo con procesador moderno y SSD."
  },
  {
    id: 2,
    name: "Laptop Dell Inspiron 15",
    category: "Computacion",
    priceGTQ: 5299,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    description: "Equipo de 15 pulgadas ideal para oficina, clases y uso diario."
  },
  {
    id: 3,
    name: "Monitor LG 24 pulgadas IPS",
    category: "Computacion",
    priceGTQ: 1399,
    image: "https://images.unsplash.com/photo-1527443195645-1133f7f28990?auto=format&fit=crop&w=900&q=80",
    description: "Monitor Full HD para productividad, clases virtuales y diseno basico."
  },
  {
    id: 4,
    name: "Teclado mecanico Redragon K552",
    category: "Perifericos",
    priceGTQ: 389,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    description: "Teclado mecanico compacto con switches tactiles y retroiluminacion."
  },
  {
    id: 5,
    name: "Mouse Logitech G203",
    category: "Perifericos",
    priceGTQ: 229,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
    description: "Mouse optico con buena precision para trabajo y juegos casuales."
  },
  {
    id: 6,
    name: "SSD NVMe WD Blue SN580 1TB",
    category: "Almacenamiento",
    priceGTQ: 749,
    image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?auto=format&fit=crop&w=900&q=80",
    description: "Unidad NVMe para mejorar arranque del sistema y carga de programas."
  },
  {
    id: 7,
    name: "Memoria RAM DDR4 16GB Kingston Fury",
    category: "Componentes",
    priceGTQ: 469,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=80",
    description: "Modulo de memoria para mejorar multitarea y rendimiento general."
  },
  {
    id: 8,
    name: "Router TP-Link Archer C6",
    category: "Redes",
    priceGTQ: 499,
    image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?auto=format&fit=crop&w=900&q=80",
    description: "Router doble banda para casa u oficina con cobertura estable."
  },
  {
    id: 9,
    name: "Impresora HP Smart Tank 580",
    category: "Perifericos",
    priceGTQ: 1999,
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=900&q=80",
    description: "Impresora multifuncional con sistema de tinta continua."
  },
  {
    id: 10,
    name: "Webcam Logitech C920",
    category: "Perifericos",
    priceGTQ: 699,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=80",
    description: "Camara web Full HD para videollamadas y clases virtuales."
  },
  {
    id: 11,
    name: "Audifonos gamer HyperX Cloud Stinger 2",
    category: "Perifericos",
    priceGTQ: 579,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
    description: "Audifonos con microfono para reuniones, streaming y gaming."
  },
  {
    id: 12,
    name: "UPS Forza 1000VA",
    category: "Energia",
    priceGTQ: 889,
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=900&q=80",
    description: "Respaldo electrico para proteger PC y router ante cortes de energia."
  },
  {
    id: 13,
    name: "Disco duro externo Seagate 2TB",
    category: "Almacenamiento",
    priceGTQ: 699,
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=900&q=80",
    description: "Almacenamiento externo USB para respaldos y archivos pesados."
  },
  {
    id: 14,
    name: "Tarjeta grafica GeForce RTX 4060 8GB",
    category: "Componentes",
    priceGTQ: 3299,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80",
    description: "GPU para edicion, diseno 3D y juegos en calidad alta."
  },
  {
    id: 15,
    name: "Placa madre ASUS Prime B550M-A",
    category: "Componentes",
    priceGTQ: 1349,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=80",
    description: "Motherboard para procesadores AMD Ryzen con buen balance costo-rendimiento."
  },
  {
    id: 16,
    name: "Procesador AMD Ryzen 5 5600",
    category: "Componentes",
    priceGTQ: 1399,
    image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?auto=format&fit=crop&w=900&q=80",
    description: "CPU de 6 nucleos para productividad y gaming en 1080p."
  }
];

// Estado global de la tienda
const cart = new Map();
const EXCHANGE_RATE_GTQ_PER_USD = 7.8;
const CARD_DIGITS_GT = 16;
const CVV_DIGITS_GT = 3;
const MAX_QTY_PER_PRODUCT = 10;
const MAX_SALES_HISTORY = 300;
const SALES_STORAGE_KEY = "tienda_chapina_sales_history";
let currentCurrency = "GTQ";
let lastReceipt = null;
let previewProductId = null;
let searchTerm = "";
let isProcessingPayment = false;
let salesHistory = [];

// Referencias al DOM
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const salesCount = document.getElementById("salesCount");
const clearCartBtn = document.getElementById("clearCartBtn");
const paymentForm = document.getElementById("paymentForm");
const paymentMessage = document.getElementById("paymentMessage");
const downloadReceiptBtn = document.getElementById("downloadReceiptBtn");
const currencySelect = document.getElementById("currencySelect");
const productSearch = document.getElementById("productSearch");
const historyBtn = document.getElementById("historyBtn");
const themeToggle = document.getElementById("themeToggle");
const payBtn = document.getElementById("payBtn");

const previewModal = document.getElementById("previewModal");
const previewImage = document.getElementById("previewImage");
const previewName = document.getElementById("previewName");
const previewDescription = document.getElementById("previewDescription");
const previewPrice = document.getElementById("previewPrice");
const closePreviewBtn = document.getElementById("closePreviewBtn");

const receiptChoiceModal = document.getElementById("receiptChoiceModal");
const generateReceiptNowBtn = document.getElementById("generateReceiptNowBtn");
const skipReceiptBtn = document.getElementById("skipReceiptBtn");

const historyModal = document.getElementById("historyModal");
const historyList = document.getElementById("historyList");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const cardNumberInput = document.getElementById("cardNumber");
const expiryInput = document.getElementById("expiry");
const cvvInput = document.getElementById("cvv");
const cardBrandHint = document.getElementById("cardBrandHint");
const securityHelpText = document.getElementById("securityHelpText");

// Perfiles de marca mas comunes para mostrar una pista visual al usuario
const CARD_PROFILES = [
  {
    id: "mastercard",
    label: "Mastercard",
    pattern: /^(5[1-5]|2(?:2[2-9]|[3-6]\d|7[01]|720))/,
    lengths: [16],
    cvvDigits: 3
  },
  {
    id: "visa",
    label: "Visa",
    pattern: /^4/,
    lengths: [16],
    cvvDigits: 3
  },
  {
    id: "discover",
    label: "Discover",
    pattern: /^(6011|65|64[4-9])/,
    lengths: [16],
    cvvDigits: 3
  }
];

// Normaliza texto para comparaciones sin tildes ni diferencias de mayusculas
function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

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

// Busca un producto por ID dentro del catalogo en memoria
function getProductById(id) {
  return products.find((product) => product.id === id);
}

// Devuelve productos filtrados segun el termino del buscador
function getFilteredProducts() {
  if (!searchTerm) return products;

  const normalizedTerm = normalizeText(searchTerm);
  return products.filter((product) => {
    const text = normalizeText(`${product.name} ${product.category} ${product.description}`);
    return text.includes(normalizedTerm);
  });
}

// Renderiza todo el catalogo filtrado por el buscador
function renderProducts() {
  productGrid.innerHTML = "";
  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    const emptyCard = document.createElement("article");
    emptyCard.className = "card empty-card";
    emptyCard.innerHTML = `
      <div class="card-body">
        <h3 class="card-title">Sin resultados</h3>
        <p class="card-description">No se encontraron productos con ese termino.</p>
      </div>
    `;
    productGrid.appendChild(emptyCard);
    return;
  }

  filtered.forEach((product) => {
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
  clearCartBtn.disabled = cart.size === 0;
}

// Actualiza contador visible de ventas registradas
function updateSalesCount() {
  salesCount.textContent = `Ventas registradas: ${salesHistory.length}`;
  clearHistoryBtn.disabled = salesHistory.length === 0;
}

// Carga historial de ventas guardado en el navegador
function loadSalesHistory() {
  try {
    const raw = localStorage.getItem(SALES_STORAGE_KEY);
    salesHistory = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(salesHistory)) salesHistory = [];
  } catch (_error) {
    salesHistory = [];
  }

  updateSalesCount();
}

// Persiste el historial y sincroniza el contador de ventas
function saveSalesHistory() {
  localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(salesHistory));
  updateSalesCount();
}

// Inserta una venta nueva al inicio del historial
function addSaleToHistory(saleData) {
  const totalUSD = convertGTQToUSD(saleData.totalGTQ);
  salesHistory.unshift({
    id: saleData.id,
    dateISO: saleData.date.toISOString(),
    customerName: saleData.customerName,
    customerEmail: saleData.customerEmail,
    totalGTQ: saleData.totalGTQ,
    totalUSD,
    itemsCount: saleData.items.reduce((sum, item) => sum + item.qty, 0),
    lines: saleData.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      qty: item.qty,
      subtotalGTQ: item.subtotalGTQ
    }))
  });

  // Limita el historial para evitar crecimiento infinito en el navegador
  if (salesHistory.length > MAX_SALES_HISTORY) {
    salesHistory = salesHistory.slice(0, MAX_SALES_HISTORY);
  }

  saveSalesHistory();
}

// Elimina todo el historial de ventas con confirmacion
function clearSalesHistory() {
  const confirmDelete = window.confirm("Se eliminara todo el historial de ventas. Deseas continuar?");
  if (!confirmDelete) return;

  salesHistory = [];
  saveSalesHistory();
  renderSalesHistory();
  setMessage("Historial de ventas eliminado.");
}

// Obtiene una venta por indice validando limites
function getHistorySaleAt(index) {
  if (!Number.isInteger(index) || index < 0 || index >= salesHistory.length) {
    return null;
  }
  return salesHistory[index];
}

// Resuelve el producto original de una linea de historial
function resolveHistoryLineProduct(line) {
  const productId = Number(line?.productId);
  if (Number.isInteger(productId) && productId > 0) {
    const productById = getProductById(productId);
    if (productById) return productById;
  }

  const lineName = typeof line?.name === "string" ? normalizeText(line.name) : "";
  if (!lineName) return null;
  return products.find((product) => normalizeText(product.name) === lineName) || null;
}

// Elimina una venta puntual del historial
function removeSaleFromHistory(index) {
  const sale = getHistorySaleAt(index);
  if (!sale) return;

  const saleId = sale.id || `VENTA-${index + 1}`;
  const confirmDelete = window.confirm(`Se eliminara la venta ${saleId}. Deseas continuar?`);
  if (!confirmDelete) return;

  salesHistory.splice(index, 1);
  saveSalesHistory();
  renderSalesHistory();
  setMessage(`Venta ${saleId} eliminada del historial.`);
}

// Reagrega al carrito los productos de una venta pasada
function repeatSaleFromHistory(index) {
  const sale = getHistorySaleAt(index);
  if (!sale) return;

  const saleLines = Array.isArray(sale.lines) ? sale.lines : [];
  if (saleLines.length === 0) {
    setMessage("Esta venta no contiene productos para repetir.", true);
    return;
  }

  let addedUnits = 0;
  let unavailableProducts = 0;
  let limitedProducts = 0;

  saleLines.forEach((line) => {
    const product = resolveHistoryLineProduct(line);
    if (!product) {
      unavailableProducts += 1;
      return;
    }

    const rawQty = Number(line.qty);
    const qty = Number.isFinite(rawQty) ? Math.max(1, Math.floor(rawQty)) : 1;
    const currentQty = cart.get(product.id) || 0;
    const availableSpace = MAX_QTY_PER_PRODUCT - currentQty;

    if (availableSpace <= 0) {
      limitedProducts += 1;
      return;
    }

    const qtyToAdd = Math.min(qty, availableSpace);
    cart.set(product.id, currentQty + qtyToAdd);
    addedUnits += qtyToAdd;

    if (qtyToAdd < qty) {
      limitedProducts += 1;
    }
  });

  if (addedUnits === 0) {
    setMessage("No se agregaron productos de esta venta. Revisa disponibilidad o limites por producto.", true);
    return;
  }

  renderCart();

  const notices = [];
  if (unavailableProducts > 0) {
    notices.push(`${unavailableProducts} producto(s) no disponible(s) en el catalogo actual`);
  }
  if (limitedProducts > 0) {
    notices.push(`${limitedProducts} producto(s) ajustado(s) por limite maximo`);
  }

  const details = notices.length > 0 ? ` (${notices.join("; ")}).` : ".";
  setMessage(`Se agregaron ${addedUnits} unidad(es) al carrito desde el historial${details}`);
}

// Renderiza todas las ventas del historial en el modal
function renderSalesHistory() {
  historyList.innerHTML = "";
  clearHistoryBtn.disabled = salesHistory.length === 0;

  if (salesHistory.length === 0) {
    const empty = document.createElement("article");
    empty.className = "history-item";
    const message = document.createElement("p");
    message.textContent = "No hay ventas registradas aun.";
    empty.appendChild(message);
    historyList.appendChild(empty);
    return;
  }

  salesHistory.forEach((sale, index) => {
    const item = document.createElement("article");
    item.className = "history-item";

    const safeSaleId = typeof sale.id === "string" && sale.id ? sale.id : `VENTA-${index + 1}`;
    const parsedDate = new Date(sale.dateISO);
    const safeSaleDate = Number.isNaN(parsedDate.getTime())
      ? "Fecha no disponible"
      : parsedDate.toLocaleString("es-GT");

    const safeCustomerName = typeof sale.customerName === "string" && sale.customerName.trim()
      ? sale.customerName.trim()
      : "Cliente no disponible";
    const safeCustomerEmail = typeof sale.customerEmail === "string" && sale.customerEmail.trim()
      ? sale.customerEmail.trim()
      : "Correo no disponible";
    const safeItemsCount = Number.isFinite(Number(sale.itemsCount)) ? Number(sale.itemsCount) : 0;
    const safeTotalGTQ = Number.isFinite(Number(sale.totalGTQ)) ? Number(sale.totalGTQ) : 0;
    const safeTotalUSD = Number.isFinite(Number(sale.totalUSD)) ? Number(sale.totalUSD) : 0;

    const safeLines = Array.isArray(sale.lines) ? sale.lines : [];
    const details = safeLines
      .map((line) => {
        const lineQty = Number.isFinite(Number(line.qty))
          ? Math.max(1, Math.floor(Number(line.qty)))
          : 1;
        const lineSubtotal = Number.isFinite(Number(line.subtotalGTQ)) ? Number(line.subtotalGTQ) : 0;
        const lineName = typeof line.name === "string" && line.name.trim() ? line.name.trim() : "Producto";
        return `${lineQty} x ${lineName} (Q${lineSubtotal.toFixed(2)})`;
      })
      .join(" | ");

    const title = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = safeSaleId;
    title.appendChild(strong);
    title.append(` - ${safeSaleDate}`);

    const customer = document.createElement("p");
    customer.textContent = `Cliente: ${safeCustomerName} (${safeCustomerEmail})`;

    const productsInfo = document.createElement("p");
    productsInfo.textContent = `Productos: ${safeItemsCount}`;

    const totals = document.createElement("p");
    totals.textContent = `Total: Q${safeTotalGTQ.toFixed(2)} | $${safeTotalUSD.toFixed(2)}`;

    const detailText = document.createElement("p");
    detailText.className = "history-detail";
    detailText.textContent = details || "Sin detalle de productos.";

    const actions = document.createElement("div");
    actions.className = "history-item-actions";

    const repeatBtn = document.createElement("button");
    repeatBtn.type = "button";
    repeatBtn.className = "btn btn-outline history-btn";
    repeatBtn.dataset.historyAction = "repeat";
    repeatBtn.dataset.saleIndex = String(index);
    repeatBtn.textContent = "Repetir compra";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-outline history-btn history-btn-danger";
    deleteBtn.dataset.historyAction = "delete";
    deleteBtn.dataset.saleIndex = String(index);
    deleteBtn.textContent = "Eliminar venta";

    actions.append(repeatBtn, deleteBtn);
    item.append(title, customer, productsInfo, totals, detailText, actions);

    historyList.appendChild(item);
  });
}

// Agrega una unidad al carrito respetando el limite por producto
function addToCart(productId) {
  const currentQty = cart.get(productId) || 0;
  if (currentQty >= MAX_QTY_PER_PRODUCT) {
    setMessage(`Limite alcanzado: maximo ${MAX_QTY_PER_PRODUCT} unidades por producto.`, true);
    return;
  }

  cart.set(productId, currentQty + 1);
  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
}

// Incrementa o reduce cantidad de un producto dentro del carrito
function updateCartQty(productId, delta) {
  const currentQty = cart.get(productId) || 0;
  const nextQty = currentQty + delta;

  if (nextQty <= 0) {
    cart.delete(productId);
  } else if (nextQty > MAX_QTY_PER_PRODUCT) {
    setMessage(`Limite alcanzado: maximo ${MAX_QTY_PER_PRODUCT} unidades por producto.`, true);
    return;
  } else {
    cart.set(productId, nextQty);
  }

  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
}

// Vacia completamente el carrito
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

// Cierra el modal de vista previa y limpia el producto seleccionado
function closePreview() {
  if (previewModal.open) {
    previewModal.close();
  }
  previewProductId = null;
}

// Detecta perfil de tarjeta segun prefijo numerico ingresado
function getCardProfile(number) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return CARD_PROFILES.find((profile) => profile.pattern.test(digits)) || null;
}

// Define cuantos digitos de CVV se usan en este checkout local
function getExpectedCVVDigits(_cardNumber) {
  return CVV_DIGITS_GT;
}

// Ejecuta algoritmo Luhn para validar numero de tarjeta
function runLuhnCheck(digits) {
  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

// Sincroniza mensajes y limites de CVV en base a la marca detectada
function syncCardValidationUI() {
  const digits = cardNumberInput.value.replace(/\D/g, "");
  const profile = getCardProfile(cardNumberInput.value);
  const expectedCVV = getExpectedCVVDigits(cardNumberInput.value);

  cvvInput.maxLength = expectedCVV;
  cvvInput.minLength = expectedCVV;
  cvvInput.placeholder = `${expectedCVV} digitos`;
  cvvInput.value = cvvInput.value.replace(/\D/g, "").slice(0, expectedCVV);

  if (cardBrandHint) {
    if (/^3[47]/.test(digits)) {
      cardBrandHint.textContent = "Tarjeta detectada: American Express (normalmente usa 15 digitos)";
    } else {
      cardBrandHint.textContent = profile
        ? `Tarjeta detectada: ${profile.label}`
        : "Tarjeta detectada: sin identificar";
    }
  }

  if (securityHelpText) {
    securityHelpText.textContent = "La fecha debe ser futura. Formato valido: MM/AA. CVV: exactamente 3 digitos.";
  }
}

// Valida tarjeta con longitud fija de 16 digitos (checkout demo)
function isValidCardNumber(number) {
  const digits = number.replace(/\D/g, "");
  if (!/^\d+$/.test(digits)) return false;
  if (digits.length !== CARD_DIGITS_GT) return false;
  return true;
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

// Construye el objeto de recibo a partir del contenido actual del carrito
function buildReceiptData(customerName, customerEmail) {
  const items = [];
  let totalGTQ = 0;

  cart.forEach((qty, productId) => {
    const product = getProductById(productId);
    if (!product) return;

    const subtotalGTQ = product.priceGTQ * qty;
    totalGTQ += subtotalGTQ;

    items.push({
      productId: product.id,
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

  if (!/^[a-zA-Z\u00C0-\u017F][a-zA-Z\s'.-\u00C0-\u017F]{3,79}$/.test(name)) {
    return "Ingresa un nombre valido (4 a 80 caracteres, solo letras y separadores basicos).";
  }

  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Correo electronico invalido.";
  }

  if (!isValidCardNumber(cardNumber)) {
    return "Numero de tarjeta invalido. Debe tener exactamente 16 digitos numericos.";
  }

  if (!isValidExpiry(expiry)) {
    return "Fecha invalida. Usa formato MM/AA y una fecha futura (ejemplo: 08/29).";
  }

  const expectedCVV = getExpectedCVVDigits(cardNumber);
  if (!new RegExp(`^\\d{${expectedCVV}}$`).test(cvv)) {
    return "CVV invalido. Debe tener exactamente 3 digitos numericos.";
  }

  return null;
}

// Muestra mensaje de exito o error en la zona de estado del pago
function setMessage(text, isError = false) {
  paymentMessage.textContent = text;
  paymentMessage.className = isError ? "message error" : "message ok";
}

// Genera y descarga el recibo PDF de la ultima compra aprobada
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

  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const marginX = 14;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const rightX = pageWidth - marginX;
  const contentWidth = pageWidth - marginX * 2;
  const colQty = marginX + 2;
  const colDesc = marginX + 18;
  const colUnit = pageWidth - 56;
  const colSubtotal = rightX;
  const formatGTQ = (value) => `Q${Number(value || 0).toFixed(2)}`;
  const formatUSD = (value) => `$${convertGTQToUSD(Number(value || 0)).toFixed(2)}`;

  const parsedDate = new Date(lastReceipt.date);
  const receiptDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
  const formattedDate = receiptDate.toLocaleString("es-GT");
  const customerName = String(lastReceipt.customerName || "Cliente no disponible");
  const customerEmail = String(lastReceipt.customerEmail || "Correo no disponible");

  let y = 0;

  const drawTableHeader = () => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Detalle de productos", marginX, y);
    y += 4;

    doc.setFillColor(243, 243, 243);
    doc.rect(marginX, y, contentWidth, 7, "F");

    doc.setFontSize(8.5);
    doc.text("Cant.", colQty, y + 4.5);
    doc.text("Descripcion", colDesc, y + 4.5);
    doc.text("Unitario", colUnit, y + 4.5, { align: "right" });
    doc.text("Subtotal", colSubtotal, y + 4.5, { align: "right" });
    y += 9;
  };

  const drawFirstPageHeader = () => {
    y = 18;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("TIENDA CHAPINA", marginX, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Recibo electronico de compra", marginX, y + 5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(String(lastReceipt.id), rightX, y, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Fecha: ${formattedDate}`, rightX, y + 5, { align: "right" });

    doc.setDrawColor(180);
    doc.line(marginX, y + 8, rightX, y + 8);
    y += 14;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Datos del cliente", marginX, y);
    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Nombre: ${customerName}`, marginX, y);
    y += 4.5;
    doc.text(`Correo: ${customerEmail}`, marginX, y);
    y += 4.5;
    doc.text("Metodo de pago: Tarjeta", marginX, y);
    y += 6;

    drawTableHeader();
  };

  const drawContinuationHeader = () => {
    y = 16;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(`TIENDA CHAPINA - ${lastReceipt.id} (continuacion)`, marginX, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(`Fecha: ${formattedDate}`, rightX, y, { align: "right" });
    doc.line(marginX, y + 3, rightX, y + 3);
    y += 8;
    drawTableHeader();
  };

  drawFirstPageHeader();

  const items = Array.isArray(lastReceipt.items) ? lastReceipt.items : [];
  if (items.length === 0) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("No hay productos en este recibo.", marginX, y);
    y += 6;
  } else {
    items.forEach((item) => {
      const qty = Number.isFinite(Number(item.qty)) ? Math.max(1, Math.floor(Number(item.qty))) : 1;
      const unitGTQ = Number.isFinite(Number(item.unitGTQ))
        ? Number(item.unitGTQ)
        : Number(item.subtotalGTQ || 0) / qty;
      const subtotalGTQ = Number.isFinite(Number(item.subtotalGTQ))
        ? Number(item.subtotalGTQ)
        : unitGTQ * qty;
      const description = String(item.name || "Producto");
      const descLines = doc.splitTextToSize(description, colUnit - colDesc - 6);
      const rowHeight = Math.max(6, descLines.length * 4.2 + 1);

      if (y + rowHeight > pageHeight - 40) {
        doc.addPage();
        drawContinuationHeader();
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text(String(qty), colQty, y + 4);
      doc.text(descLines, colDesc, y + 4);
      doc.text(formatGTQ(unitGTQ), colUnit, y + 4, { align: "right" });
      doc.text(formatGTQ(subtotalGTQ), colSubtotal, y + 4, { align: "right" });
      doc.setDrawColor(225);
      doc.line(marginX, y + rowHeight, rightX, y + rowHeight);
      y += rowHeight + 1;
    });
  }

  if (y > pageHeight - 50) {
    doc.addPage();
    y = 24;
  }

  const totalsY = y + 4;
  const totalsBoxWidth = 76;
  const totalsBoxX = rightX - totalsBoxWidth;

  doc.setFillColor(248, 248, 248);
  doc.rect(totalsBoxX, totalsY, totalsBoxWidth, 24, "F");
  doc.setDrawColor(190);
  doc.rect(totalsBoxX, totalsY, totalsBoxWidth, 24);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Subtotal GTQ", totalsBoxX + 3, totalsY + 6);
  doc.text(formatGTQ(lastReceipt.totalGTQ), totalsBoxX + totalsBoxWidth - 3, totalsY + 6, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.text("Total GTQ", totalsBoxX + 3, totalsY + 12);
  doc.text(formatGTQ(lastReceipt.totalGTQ), totalsBoxX + totalsBoxWidth - 3, totalsY + 12, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.text("Total USD", totalsBoxX + 3, totalsY + 18);
  doc.text(formatUSD(lastReceipt.totalGTQ), totalsBoxX + totalsBoxWidth - 3, totalsY + 18, { align: "right" });

  doc.setFontSize(8);
  doc.text(
    `Tipo de cambio aplicado: 1 USD = Q${Number(lastReceipt.exchangeRate || 0).toFixed(2)}`,
    rightX,
    totalsY + 29,
    { align: "right" }
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("Gracias por tu compra. Este documento sirve como comprobante de pago.", marginX, pageHeight - 12);

  doc.save(`${lastReceipt.id}.pdf`);

  // Evita que el mismo recibo se genere varias veces
  lastReceipt = null;
  downloadReceiptBtn.disabled = true;
  setMessage("Recibo PDF generado correctamente. Compra finalizada.");
}

// Abre modal de decision para generar recibo de inmediato
function openReceiptChoiceModal() {
  if (typeof receiptChoiceModal.showModal === "function") {
    receiptChoiceModal.showModal();
    return;
  }

  // Fallback para navegadores sin soporte de <dialog>
  const wantsReceipt = window.confirm("Pago aprobado. Deseas generar el recibo PDF ahora?");
  if (wantsReceipt) {
    generatePDFReceipt();
  } else {
    setMessage("Compra finalizada. Puedes generar el recibo despues con el boton PDF.");
  }

  isProcessingPayment = false;
  payBtn.disabled = false;
}

// Cierra el modal de decision de recibo si esta abierto
function closeReceiptChoiceModal() {
  if (receiptChoiceModal.open) {
    receiptChoiceModal.close();
  }
}

// Procesa el formulario de pago y registra la compra en historial
function handlePaymentSubmit(event) {
  event.preventDefault();
  if (isProcessingPayment) return;

  isProcessingPayment = true;
  payBtn.disabled = true;

  const error = validatePaymentForm();
  if (error) {
    setMessage(error, true);
    isProcessingPayment = false;
    payBtn.disabled = false;
    return;
  }

  const customerName = document.getElementById("cardName").value.trim();
  const customerEmail = document.getElementById("email").value.trim();

  // Se registra una venta completa antes de limpiar el carrito
  lastReceipt = buildReceiptData(customerName, customerEmail);
  addSaleToHistory(lastReceipt);
  downloadReceiptBtn.disabled = false;

  clearCart();
  paymentForm.reset();
  syncCardValidationUI();
  openReceiptChoiceModal();
  setMessage("Pago validado y aprobado. Compra registrada en el historial.");
}

// Cambia el texto del boton de tema segun el modo activo
function updateThemeButtonText() {
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "Modo claro" : "Modo oscuro";
}

// Carga tema guardado en localStorage
function loadTheme() {
  const savedTheme = localStorage.getItem("shop-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  updateThemeButtonText();
}

// Registra todos los listeners de eventos de la interfaz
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
    if (event.target === previewModal) closePreview();
  });

  // Ventana de decision para recibo al finalizar el pago
  generateReceiptNowBtn.addEventListener("click", () => {
    closeReceiptChoiceModal();
    generatePDFReceipt();
  });

  skipReceiptBtn.addEventListener("click", () => {
    closeReceiptChoiceModal();
    setMessage("Compra finalizada. Puedes generar el recibo despues con el boton PDF.");
  });

  receiptChoiceModal.addEventListener("close", () => {
    isProcessingPayment = false;
    payBtn.disabled = false;
  });

  receiptChoiceModal.addEventListener("click", (event) => {
    if (event.target === receiptChoiceModal) closeReceiptChoiceModal();
  });

  historyBtn.addEventListener("click", () => {
    renderSalesHistory();
    if (typeof historyModal.showModal === "function") {
      historyModal.showModal();
    }
  });

  closeHistoryBtn.addEventListener("click", () => {
    if (historyModal.open) historyModal.close();
  });

  clearHistoryBtn.addEventListener("click", clearSalesHistory);

  historyList.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-history-action]");
    if (!actionBtn) return;

    const saleIndex = Number(actionBtn.dataset.saleIndex);
    if (!Number.isInteger(saleIndex)) return;

    const action = actionBtn.dataset.historyAction;
    if (action === "repeat") repeatSaleFromHistory(saleIndex);
    if (action === "delete") removeSaleFromHistory(saleIndex);
  });

  historyModal.addEventListener("click", (event) => {
    if (event.target === historyModal) historyModal.close();
  });

  // Buscador en tiempo real por nombre, categoria o descripcion
  productSearch.addEventListener("input", (event) => {
    searchTerm = event.target.value.trim();
    renderProducts();
  });

  // Solo deja escribir numeros en tarjeta y limita a 16 digitos
  cardNumberInput.addEventListener("input", (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, CARD_DIGITS_GT);
    event.target.value = digitsOnly;
    syncCardValidationUI();
  });

  // Formato automatico para expiracion: MM/AA, forzando mes valido (01-12)
  expiryInput.addEventListener("input", (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 4);
    if (!digitsOnly) {
      event.target.value = "";
      return;
    }

    if (digitsOnly.length === 1) {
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
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, CVV_DIGITS_GT);
  });

  currencySelect.addEventListener("change", (event) => {
    currentCurrency = event.target.value;
    renderProducts();
    renderCart();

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

// Inicializa la aplicacion al cargar la pagina
function initStore() {
  loadTheme();
  loadSalesHistory();
  setupEvents();
  syncCardValidationUI();
  renderProducts();
  renderCart();
}

// Punto de entrada de la aplicacion
initStore();

