
let cart = [];
let activeCategory = "All";

const categories = ["All", ...new Set(products.map(p => p.category))];

function renderCategories() {
  document.getElementById("categories").innerHTML =
    categories.map(c => `
      <button class="${c === activeCategory ? "active" : ""}"
        onclick="filterCategory('${c}')">${c}</button>
    `).join("");
}

function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search)
  );

  document.getElementById("products").innerHTML = filtered.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}"
        onerror="this.src='https://placehold.co/600x400?text=NEEDORA'">
      <div class="info">
        <small>${p.category}</small>
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join("") || "<p>No products found.</p>";
}

function filterCategory(category) {
  activeCategory = category;
  renderCategories();
  renderProducts();
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({...products.find(p => p.id === id), qty: 1});
  }

  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, p) => sum + p.qty, 0);
  document.getElementById("count").textContent = count;

  document.getElementById("cartItems").innerHTML = cart.map(p => `
    <div class="cart-row">
      <span>${p.name}<br>₹${p.price} × ${p.qty}</span>
      <span>
        <button onclick="changeQty(${p.id},-1)">−</button>
        <button onclick="changeQty(${p.id},1)">+</button>
      </span>
    </div>
  `).join("") || "<p>Your cart is empty.</p>";

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);
  document.getElementById("total").textContent = total;
}

function changeQty(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.qty += amount;
  cart = cart.filter(p => p.qty > 0);
  updateCart();
}

function showCart() {
  document.getElementById("cart").classList.add("open");
}

function closeCart() {
  document.getElementById("cart").classList.remove("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Demo order successful! Backend/payment is not connected yet.");
  cart = [];
  updateCart();
  closeCart();
}

document.getElementById("search").addEventListener("input", renderProducts);

renderCategories();
renderProducts();
updateCart();
