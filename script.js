/* script.js
   - contains product data, UI rendering, cart logic
   - files expected in folder /images/
*/

const STORAGE_PRODUCTS_KEY = "d33_products_v1";
const STORAGE_CART_KEY = "d33_cart_v1";

/* ---------- Product data: 5 categories x 6 items each ---------- */
/* IDs match the image names you requested (bag1..bag6, shoe1..shoe6, lip1..lip6, glass1..glass6, jogger1..jogger6) */

const initialProducts = [
  // Bags (bag1..bag6)
  { id: "bag1", category: "Bags", name: "Elegant Bag 1", price: 2500, stock: 6, image: "bag1.jpg" },
  { id: "bag2", category: "Bags", name: "Elegant Bag 2", price: 15500, stock: 4, image: "bag2.jpg" },
  { id: "bag3", category: "Bags", name: "Elegant Bag 3", price: 9800, stock: 8, image: "bag3.jpg" },
  { id: "bag4", category: "Bags", name: "Elegant Bag 4", price: 21000, stock: 3, image: "bag4.jpg" },
  { id: "bag5", category: "Bags", name: "Elegant Bag 5", price: 17500, stock: 5, image: "bag5.jpg" },
  { id: "bag6", category: "Bags", name: "Elegant Bag 6", price: 13900, stock: 7, image: "bag6.jpg" },
  { id: "bag7", category: "Bags", name: "Elegant Bag 7", price: 13900, stock: 7, image: "bag7.jpg" },
  { id: "bag8", category: "Bags", name: "Elegant Bag 8", price: 13900, stock: 7, image: "bag8.jpg" },

  // Shoes (shoe1..shoe6)
  { id: "shoe1", category: "Shoes", name: "Classic Heel 1", price: 12900, stock: 6, image: "images/shoe1.jpg" },
  { id: "shoe2", category: "Shoes", name: "Classic Heel 2", price: 14200, stock: 5, image: "images/shoe2.jpg" },
  { id: "shoe3", category: "Shoes", name: "Sneaker Luxe 1", price: 11800, stock: 8, image: "images/shoe3.jpg" },
  { id: "shoe4", category: "Shoes", name: "Sneaker Luxe 2", price: 16500, stock: 3, image: "images/shoe4.jpg" },
  { id: "shoe5", category: "Shoes", name: "Boot Statement", price: 19800, stock: 4, image: "images/shoe5.jpg" },
  { id: "shoe6", category: "Shoes", name: "Sandals Elegance", price: 8900, stock: 7, image: "images/shoe6.jpg" },

  // Lip Gloss (lip1..lip6)
  { id: "lip1", category: "Lip Gloss", name: "Glossy Ruby 1", price: 2500, stock: 18, image: "images/lip1.jpg" },
  { id: "lip2", category: "Lip Gloss", name: "Glossy Ruby 2", price: 2500, stock: 20, image: "images/lip2.jpg" },
  { id: "lip3", category: "Lip Gloss", name: "Nude Shine", price: 2200, stock: 16, image: "images/lip3.jpg" },
  { id: "lip4", category: "Lip Gloss", name: "Coral Kiss", price: 2600, stock: 12, image: "images/lip4.jpg" },
  { id: "lip5", category: "Lip Gloss", name: "Plum Velvet", price: 2800, stock: 10, image: "images/lip5.jpg" },
  { id: "lip6", category: "Lip Gloss", name: "Gold Glaze", price: 3000, stock: 9, image: "images/lip6.jpg" },

  // Glasses (glass1..glass6)
  { id: "glass1", category: "Glasses", name: "Aviator Gold 1", price: 7200, stock: 6, image: "images/glass1.jpg" },
  { id: "glass2", category: "Glasses", name: "Aviator Gold 2", price: 7600, stock: 5, image: "images/glass2.jpg" },
  { id: "glass3", category: "Glasses", name: "Modern Square", price: 8900, stock: 7, image: "images/glass3.jpg" },
  { id: "glass4", category: "Glasses", name: "Cat-Eye Luxe", price: 10500, stock: 4, image: "images/glass4.jpg" },
  { id: "glass5", category: "Glasses", name: "Sun Shield", price: 9800, stock: 6, image: "images/glass5.jpg" },
  { id: "glass6", category: "Glasses", name: "Classic Frame", price: 6400, stock: 9, image: "images/glass6.jpg" },

  // Joggers (jogger1..jogger6)
  { id: "jogger1", category: "Joggers", name: "Comfort Jogger 1", price: 7200, stock: 11, image: "images/jogger1.jpg" },
  { id: "jogger2", category: "Joggers", name: "Comfort Jogger 2", price: 7600, stock: 10, image: "images/jogger2.jpg" },
  { id: "jogger3", category: "Joggers", name: "Athleisure Pro", price: 8400, stock: 8, image: "images/jogger3.jpg" },
  { id: "jogger4", category: "Joggers", name: "Street Fit", price: 9100, stock: 6, image: "images/jogger4.jpg" },
  { id: "jogger5", category: "Joggers", name: "Slim Luxe", price: 9800, stock: 5, image: "images/jogger5.jpg" },
  { id: "jogger6", category: "Joggers", name: "Relaxed Luxe", price: 6500, stock: 7, image: "images/jogger6.jpg" }
];

/* ---------- Utilities: load/save product catalog in localStorage ---------- */
function loadProducts() {
  const raw = localStorage.getItem(STORAGE_PRODUCTS_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(initialProducts));
    return JSON.parse(JSON.stringify(initialProducts));
  }
  return JSON.parse(raw);
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
}

/* ---------- Cart persistence ---------- */
function loadCart() {
  const raw = localStorage.getItem(STORAGE_CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
}

/* ---------- Rendering functions ---------- */

function createProductCard(p) {
  // container
  const div = document.createElement("div");
  div.className = "product";

  // image
  const img = document.createElement("img");
  img.src = p.image;
  img.alt = p.name;
  div.appendChild(img);

  // name
  const h3 = document.createElement("h3");
  h3.textContent = p.name;
  div.appendChild(h3);

  // price
  const price = document.createElement("p");
  price.className = "price";
  price.textContent = "₦" + numberWithCommas(p.price);
  div.appendChild(price);

  // stock
  const stock = document.createElement("p");
  stock.className = "stock";
  stock.id = stock-${p.id};
  stock.textContent = Available: {p.stock};
  div.appendChild(stock);

  // controls: quantity input + button
  const controls = document.createElement("div");
  controls.className = "controls";

  const qtyInput = document.createElement("input");
  qtyInput.type = "number";
  qtyInput.min = "1";
  qtyInput.value = "1";
  qtyInput.className = "qty-input";
  qtyInput.id = qty-${p.id};
  controls.appendChild(qtyInput);

  const addBtn = document.createElement("button");
  addBtn.className = "btn btn-gold";
  addBtn.textContent = "Add to Cart";
  addBtn.onclick = () => {
    const q = parseInt(document.getElementById(qty-${p.id}).value || 1, 10);
    addToCart(p.id, q);
  };
  addBtn.id = btn-${p.id};
  if (p.stock <= 0) {
    addBtn.disabled = true;
    addBtn.textContent = "Out of stock";
  }
  controls.appendChild(addBtn);

  div.appendChild(controls);

  return div;
}

function renderCategoryGrid(category, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  const products = loadProducts().filter(p => p.category === category);
  products.forEach(p => {
    const card = createProductCard(p);
    container.appendChild(card);
  });
}

function renderAllCategories() {
  renderCategoryGrid("Bags", "bags-grid");
  renderCategoryGrid("Shoes", "shoes-grid");
  renderCategoryGrid("Lip Gloss", "lip-grid");
  renderCategoryGrid("Glasses", "glass-grid");
  renderCategoryGrid("Joggers", "jogger-grid");
}

/* ---------- Cart actions ---------- */

function addToCart(productId, quantity = 1) {
  if (quantity <= 0) return alert("Enter a valid quantity (1 or more).");

  const products = loadProducts();
  const prod = products.find(p => p.id === productId);
  if (!prod) return alert("Product not found.");
  if (prod.stock <= 0) return alert("This product is out of stock.");
  if (quantity > prod.stock) return alert(Only ${prod.stock} left in stock.);

  // reduce stock in catalog
  prod.stock -= quantity;
  saveProducts(products);

  // save cart
  let cart = loadCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, name: prod.name, price: prod.price, image: prod.image, quantity: quantity });
  }
  saveCart(cart);

  // update UI
  document.getElementById(stock-${productId}).textContent = Available: ${prod.stock};
  if (prod.stock <= 0) {
    const btn = document.getElementById(btn-${productId});
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Out of stock";
    }
  }
  updateCartCountUI();
  alert(${prod.name} added to cart (${quantity}).);
}

/* Display cart on cart.html */
function displayCart() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) return;

  const cart = loadCart();
  container.innerHTML = "";
  if (cart.length === 0) {
    container.innerHTML = <p>Your cart is empty.</p>;
    totalEl.textContent = "Total: ₦0";
    updateCartCountUI();
    return;
  }

  let total = 0;
  cart.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.className = "cart-img";
    img.src = item.image;
    img.alt = item.name;
    row.appendChild(img);

    const info = document.createElement("div");
    info.className = "cart-info";
    const title = document.createElement("div");
    title.className = "title";
    title.textContent = item.name;
    info.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = ₦${numberWithCommas(item.price)} each;
    info.appendChild(meta);

    const qtyControls = document.createElement("div");
    qtyControls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.className = "btn";
    minus.textContent = "-";
    minus.onclick = () => changeCartQty(idx, -1);
    qtyControls.appendChild(minus);

    const qty = document.createElement("span");
    qty.style.minWidth = "36px";
    qty.style.textAlign = "center";
    qty.style.fontWeight = "700";
    qty.textContent = item.quantity;
    qtyControls.appendChild(qty);

    const plus = document.createElement("button");
    plus.className = "btn";
    plus.textContent = "+";
    plus.onclick = () => changeCartQty(idx, +1);
    qtyControls.appendChild(plus);

    info.appendChild(qtyControls);

    const subtotal = document.createElement("div");
    subtotal.className = "meta";
    subtotal.textContent = Subtotal: ₦${numberWithCommas(item.price * item.quantity)};
    info.appendChild(subtotal);

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-dark";
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => removeCartItem(idx);
    info.appendChild(removeBtn);

    row.appendChild(info);
    container.appendChild(row);

    total += item.price * item.quantity;
  });

  totalEl.textContent = "Total: ₦" + numberWithCommas(total);
  updateCartCountUI();
}

/* adjust cart quantity: delta can be +1 or -1 */
function changeCartQty(cartIndex, delta) {
  const cart = loadCart();
  if (!cart[cartIndex]) return;
  const products = loadProducts();
  const item = cart[cartIndex];
  const prod = products.find(p => p.id === item.id);

  if (delta > 0) {
    // add more: check stock
    if (!prod || prod.stock <= 0) return alert("No more stock available.");
    prod.stock -= 1;
    item.quantity += 1;
  } else {
    // remove one from cart -> return to stock
    if (item.quantity <= 1) {
      // removing last one -> remove item entirely
      prod.stock += 1;
      cart.splice(cartIndex, 1);
      saveProducts(products);
      saveCart(cart);
      displayCart();
      renderAllCategories(); // update stock badges & button states
      return;
    } else {
      item.quantity -= 1;
      prod.stock += 1;
    }
  }
  saveProducts(products);
  saveCart(cart);
  displayCart();
  renderAllCategories(); // update product stock numbers and button states
}

/* remove entire cart item (restore stock) */
function removeCartItem(cartIndex) {
  const cart = loadCart();
  const products = loadProducts();
  const item = cart[cartIndex];
  if (!item) return;
  const prod = products.find(p => p.id === item.id);
  if (prod) prod.stock += item.quantity;
  cart.splice(cartIndex, 1);
  saveProducts(products);
  saveCart(cart);
  displayCart();
  renderAllCategories();
}

/* clear cart and restore stock */
function clearCart() {
  if (!confirm("Clear cart and restore all stock?")) return;
  const cart = loadCart();
  const products = loadProducts();
  cart.forEach(c => {
    const prod = products.find(p => p.id === c.id);
    if (prod) prod.stock += c.quantity;
  });
  saveProducts(products);
  localStorage.removeItem(STORAGE_CART_KEY);
  displayCart();
  renderAllCategories();
}

/* checkout action (demo) */
function checkout() {
  const cart = loadCart();
  if (cart.length === 0) return alert("Your cart is empty.");
  // For demo: just clear cart (in real site you'd process payment server-side)
  alert("Checkout demo complete — thank you! (This would redirect to payment in production.)");
  localStorage.removeItem(STORAGE_CART_KEY);
  saveProducts(loadProducts()); // already updated stocks
  displayCart();
  renderAllCategories();
}

/* cart count badge update */
function updateCartCountUI() {
  const cart = loadCart();
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

/* helper */
function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/* Initialize product storage if not present, then render */
(function init() {
  loadProducts(); // ensures products exist in storage
})();
