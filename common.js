
const header = document.getElementById("header");
const footer = document.getElementById("footer");

if (header) {
  header.className = "topbar";

  header.innerHTML = `
    <div class="header-main">

      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu">
        ☰
      </button>

      <a class="logo" href="index.html">
        <img src="./logo.png" alt="NEEDORA Logo">
      </a>

      <div class="search-box">
        <input
          class="search"
          id="globalSearch"
          type="search"
          placeholder="Search for products, brands and more..."
        >
        <button id="searchBtn" aria-label="Search">⌕</button>
      </div>

      <div class="header-actions">
        <a href="login.html">👤 <span>Login</span></a>
        <a href="orders.html">📦 <span>Orders</span></a>
        <a href="cart.html" class="cart-link">
          🛒 <span>Cart</span>
          <span id="navCount">0</span>
        </a>
      </div>

    </div>

    <nav class="navlinks" id="mainNav">
      <a href="index.html">Home</a>
      <a href="products.html">All Products</a>
      <a href="products.html?category=Fashion">Fashion</a>
      <a href="products.html?category=Electronics">Electronics</a>
      <a href="products.html?category=Beauty">Beauty</a>
      <a href="products.html?category=Home">Home & Living</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
  `;
}

// Mobile menu
const menuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("active");
  });
}

// Global search
function performGlobalSearch() {
  const searchInput = document.getElementById("globalSearch");
  const query = searchInput?.value.trim();

  if (query) {
    window.location.href =
      "products.html?search=" + encodeURIComponent(query);
  }
}

document.getElementById("searchBtn")?.addEventListener("click", performGlobalSearch);

document.getElementById("globalSearch")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") performGlobalSearch();
});

// Footer
if (footer) {
  footer.innerHTML = `
    <footer>
      <div class="footer-grid">
        <div>
          <h2>NEEDORA.</h2>
          <p>Every Need, One Place.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="about.html">About Us</a>
          <a href="products.html">Shop</a>
          <a href="contact.html">Contact</a>
        </div>

        <div>
          <h3>Customer Service</h3>
          <a href="orders.html">My Orders</a>
          <a href="cart.html">Shopping Cart</a>
          <a href="login.html">My Account</a>
        </div>
      </div>

      <br><hr><br>
      <p>© 2026 NEEDORA. All Rights Reserved.</p>
    </footer>
  `;
}

// Cart functions
function getCart() {
  return JSON.parse(localStorage.getItem("needoraCart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("needoraCart", JSON.stringify(cart));
  updateCount();
}

function updateCount() {
  const count = getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
  const el = document.getElementById("navCount");

  if (el) el.textContent = count;
}

function addToCart(id) {
  const product = products.find(p => p.id === Number(id));
  if (!product) return;

  const cart = getCart();
  const item = cart.find(p => p.id === product.id);

  if (item) {
    item.qty++;
  } else {
    cart.push({...product, qty: 1});
  }

  saveCart(cart);
  alert("Product added to cart!");
}

updateCount();
