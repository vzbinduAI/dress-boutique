const sizes = ["XS", "S", "M", "L", "XL"];

const colors = [
  { name: "Black", hex: "#171217" },
  { name: "Ivory", hex: "#fff8ec" },
  { name: "Rose", hex: "#df5a8b" },
  { name: "Blue", hex: "#4d77c7" },
  { name: "Green", hex: "#4d9b65" },
  { name: "Gold", hex: "#d99a2b" }
];

const products = [
  { id: 1, name: "Blush Garden Midi", category: "Summer", price: 89, sizes: ["XS", "S", "M", "L"], colors: ["Rose", "Ivory"], rating: 4.8, popularity: 98, addedAt: 12, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80" },
  { id: 2, name: "Midnight Satin Gown", category: "Evening", price: 219, sizes: ["S", "M", "L", "XL"], colors: ["Black", "Blue"], rating: 4.9, popularity: 132, addedAt: 20, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "Champagne Cocktail Dress", category: "Cocktail", price: 149, sizes: ["XS", "S", "M", "L"], colors: ["Gold", "Ivory"], rating: 4.7, popularity: 118, addedAt: 18, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "Weekend Cotton Mini", category: "Casual", price: 59, sizes: ["XS", "S", "M", "L", "XL"], colors: ["Blue", "Green", "Rose"], rating: 4.5, popularity: 86, addedAt: 9, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "Linen Wrap Work Dress", category: "Work", price: 119, sizes: ["S", "M", "L", "XL"], colors: ["Ivory", "Green"], rating: 4.6, popularity: 94, addedAt: 15, image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=900&q=80" },
  { id: 6, name: "Velvet Opera Dress", category: "Evening", price: 269, sizes: ["S", "M", "L"], colors: ["Black", "Rose"], rating: 4.9, popularity: 126, addedAt: 22, image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=80" },
  { id: 7, name: "Riviera Maxi Dress", category: "Summer", price: 139, sizes: ["XS", "S", "M", "L"], colors: ["Blue", "Ivory"], rating: 4.7, popularity: 111, addedAt: 24, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80" },
  { id: 8, name: "Classic Office Shift", category: "Work", price: 99, sizes: ["XS", "S", "M", "L", "XL"], colors: ["Black", "Blue"], rating: 4.4, popularity: 76, addedAt: 7, image: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=900&q=80" }
];

const state = { category: "all", maxPrice: 300, sortBy: "popular", selectedSizes: new Set(), selectedColor: "", search: "" };
let cart = JSON.parse(localStorage.getItem("lunaDressCart") || "[]");

const productGrid = document.getElementById("productGrid");
const category = document.getElementById("category");
const sortBy = document.getElementById("sortBy");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const sizeChips = document.getElementById("sizeChips");
const colorSwatches = document.getElementById("colorSwatches");
const clearFilters = document.getElementById("clearFilters");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMsg = document.getElementById("newsletterMsg");

function money(value) { return `$${value.toFixed(2)}`; }
function saveCart() { localStorage.setItem("lunaDressCart", JSON.stringify(cart)); }

function renderSizeChips() {
  sizeChips.innerHTML = sizes.map(size => `<button class="chip" type="button" data-size="${size}">${size}</button>`).join("");
  sizeChips.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const size = chip.dataset.size;
      state.selectedSizes.has(size) ? state.selectedSizes.delete(size) : state.selectedSizes.add(size);
      chip.classList.toggle("active");
      renderProducts();
    });
  });
}

function renderColorSwatches() {
  colorSwatches.innerHTML = colors.map(color => `<button class="swatch" type="button" title="${color.name}" data-color="${color.name}" style="background:${color.hex}"></button>`).join("");
  colorSwatches.querySelectorAll(".swatch").forEach(swatch => {
    swatch.addEventListener("click", () => {
      state.selectedColor = state.selectedColor === swatch.dataset.color ? "" : swatch.dataset.color;
      colorSwatches.querySelectorAll(".swatch").forEach(item => item.classList.toggle("active", item.dataset.color === state.selectedColor));
      renderProducts();
    });
  });
}

function filteredProducts() {
  return products
    .filter(product => state.category === "all" || product.category === state.category)
    .filter(product => product.price <= state.maxPrice)
    .filter(product => !state.selectedColor || product.colors.includes(state.selectedColor))
    .filter(product => state.selectedSizes.size === 0 || [...state.selectedSizes].some(size => product.sizes.includes(size)))
    .filter(product => !state.search || product.name.toLowerCase().includes(state.search.toLowerCase()) || product.category.toLowerCase().includes(state.search.toLowerCase()))
    .sort((a, b) => {
      if (state.sortBy === "price-asc") return a.price - b.price;
      if (state.sortBy === "price-desc") return b.price - a.price;
      if (state.sortBy === "new") return b.addedAt - a.addedAt;
      return b.popularity - a.popularity;
    });
}

function colorDots(productColors) {
  return productColors.map(name => {
    const color = colors.find(item => item.name === name);
    return `<span class="color-dot" title="${name}" style="background:${color ? color.hex : "#ddd"}"></span>`;
  }).join("");
}

function renderProducts() {
  const list = filteredProducts();
  productGrid.innerHTML = list.length ? list.map(product => `
    <article class="card">
      <div class="card-media">
        ${product.addedAt > 18 ? `<span class="card-badge">New</span>` : ""}
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="card-body">
        <h3 class="card-title">${product.name}</h3>
        <div class="card-meta"><span class="price">${money(product.price)}</span><span class="rating">★ ${product.rating}</span><span class="color-dots">${colorDots(product.colors)}</span></div>
      </div>
      <div class="card-actions"><button class="btn primary full" type="button" data-add="${product.id}">Add to cart</button></div>
    </article>`).join("") : `<p class="empty">No dresses found. Try clearing a filter.</p>`;
  productGrid.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => addToCart(Number(button.dataset.add))));
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, size: product.sizes[0], color: product.colors[0], quantity: 1 });
  saveCart();
  renderCart();
  showCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  cartCount.textContent = totalItems;
  cartTotal.textContent = money(totalPrice);
  cartItems.innerHTML = cart.length ? cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><div class="item-title">${item.name}</div><div class="item-meta">${item.size} • ${item.color}</div><div class="qty"><button class="icon-button" type="button" data-dec="${item.id}">−</button><strong>${item.quantity}</strong><button class="icon-button" type="button" data-inc="${item.id}">+</button></div></div>
      <strong>${money(item.price * item.quantity)}</strong>
    </div>`).join("") : `<p class="empty">Your cart is empty.</p>`;
  cartItems.querySelectorAll("[data-inc]").forEach(button => button.addEventListener("click", () => changeQuantity(Number(button.dataset.inc), 1)));
  cartItems.querySelectorAll("[data-dec]").forEach(button => button.addEventListener("click", () => changeQuantity(Number(button.dataset.dec), -1)));
}

function showCart() { cartDrawer.classList.add("open"); cartDrawer.setAttribute("aria-hidden", "false"); }
function hideCart() { cartDrawer.classList.remove("open"); cartDrawer.setAttribute("aria-hidden", "true"); }

function clearAllFilters() {
  state.category = "all";
  state.maxPrice = 300;
  state.sortBy = "popular";
  state.selectedSizes.clear();
  state.selectedColor = "";
  state.search = "";
  category.value = "all";
  sortBy.value = "popular";
  priceRange.value = "300";
  priceValue.textContent = "$300";
  searchInput.value = "";
  document.querySelectorAll(".chip, .swatch").forEach(item => item.classList.remove("active"));
  renderProducts();
}

function attachEvents() {
  category.addEventListener("change", () => { state.category = category.value; renderProducts(); });
  sortBy.addEventListener("change", () => { state.sortBy = sortBy.value; renderProducts(); });
  priceRange.addEventListener("input", () => { state.maxPrice = Number(priceRange.value); priceValue.textContent = `$${state.maxPrice}`; renderProducts(); });
  clearFilters.addEventListener("click", clearAllFilters);
  searchForm.addEventListener("submit", event => { event.preventDefault(); state.search = searchInput.value.trim(); renderProducts(); document.getElementById("products").scrollIntoView({ behavior: "smooth" }); });
  document.querySelectorAll(".collection-card").forEach(card => card.addEventListener("click", () => { state.category = card.dataset.collection; category.value = state.category; renderProducts(); }));
  openCart.addEventListener("click", showCart);
  closeCart.addEventListener("click", hideCart);
  cartBackdrop.addEventListener("click", hideCart);
  checkoutBtn.addEventListener("click", () => { if (!cart.length) { alert("Your cart is empty."); return; } alert("Checkout complete! Thank you for shopping with LunaDress."); cart = []; saveCart(); renderCart(); hideCart(); });
  newsletterForm.addEventListener("submit", event => { event.preventDefault(); newsletterMsg.textContent = `Thanks! ${newsletterEmail.value} has been added to our list.`; newsletterEmail.value = ""; });
}

function init() {
  document.getElementById("year").textContent = new Date().getFullYear();
  priceValue.textContent = "$300";
  renderSizeChips();
  renderColorSwatches();
  attachEvents();
  renderProducts();
  renderCart();
}

document.addEventListener("DOMContentLoaded", init);
