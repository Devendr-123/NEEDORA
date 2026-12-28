
const categoryIcons = {
  Electronics:"📱",
  "Men Fashion":"👔",
  "Women Fashion":"👗",
  Footwear:"👟",
  Beauty:"✨",
  Jewellery:"💍",
  Bags:"👜",
  Home:"🏠",
  Sports:"⚽",
  Books:"📚",
  Toys:"🧸",
  Accessories:"🎒",
  Grocery:"🛒"
};

const uniqueCategories = [...new Set(products.map(p => p.category))];

document.getElementById("homeCategories").innerHTML =
  uniqueCategories.map(c => `
    <a class="info-box" href="products.html?category=${encodeURIComponent(c)}">
      <h2>${categoryIcons[c] || "🛍️"}</h2>
      <h3>${c}</h3>
      <p>Explore Collection →</p>
    </a>
  `).join("");

document.getElementById("homeProducts").innerHTML =
  products.slice(0,8).map(p => `
    <article class="product-card">
      <a href="product-details.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}">
      </a>
      <div class="product-info">
        <small>${p.category}</small>
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <button class="btn" onclick="addToCart(${p.id})">
          Add to Cart
        </button>
      </div>
    </article>
  `).join("");
