
const categoryFilter = document.getElementById("categoryFilter");
const productSearch = document.getElementById("productSearch");
const priceSort = document.getElementById("priceSort");
const allProducts = document.getElementById("allProducts");

// WISHLIST
let wishlist = JSON.parse(localStorage.getItem("needoraWishlist") || "[]");

// PRICE FORMAT
function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

// DISCOUNT CALCULATION
function getDiscount(product) {
    const original = Number(product.originalPrice);
    const current = Number(product.price);

    if (!original || original <= current) {
        return 0;
    }

    return Math.round(((original - current) / original) * 100);
}

// CATEGORY FILTER
if (categoryFilter) {
    categoryFilter.innerHTML = '<option value="All">All Categories</option>';

    [...new Set(products.map(p => p.category))].forEach(category => {
        categoryFilter.innerHTML += `
            <option value="${category}">${category}</option>
        `;
    });
}

// URL CATEGORY
const params = new URLSearchParams(location.search);

if (categoryFilter) {
    categoryFilter.value = params.get("category") || "All";
}

// WISHLIST
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    localStorage.setItem("needoraWishlist", JSON.stringify(wishlist));
    renderProducts();
}

// PRODUCT RENDER
function renderProducts() {
    if (!allProducts) return;

    let filtered = [...products];

    const category = categoryFilter?.value || "All";
    const search = productSearch?.value.toLowerCase().trim() || "";
    const sort = priceSort?.value || "";

    if (category !== "All") {
        filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(search) ||
            p.category.toLowerCase().includes(search)
        );
    }

    if (sort === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    allProducts.innerHTML = "";

    if (!filtered.length) {
        allProducts.innerHTML = `
            <div class="no-products">
                <h2>No Products Found</h2>
                <p>Try another search or category.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const discount = getDiscount(p);
        const isWishlisted = wishlist.includes(p.id);

        allProducts.innerHTML += `
            <div class="product-card">

                <div class="product-image-wrap">

                    ${discount > 0 ? `
                        <span style="
                            position:absolute;
                            top:12px;
                            left:12px;
                            z-index:999;
                            display:block;
                            background:#e85d36;
                            color:white;
                            padding:8px 13px;
                            border-radius:6px;
                            font-size:13px;
                            font-weight:800;
                        ">
                            ${discount}% OFF
                        </span>
                    ` : ""}

                    <span class="new-arrival-badge">
                        NEW ARRIVAL
                    </span>

                    <button class="wishlist-btn"
                        onclick="toggleWishlist(${p.id})">
                        ${isWishlisted ? "♥" : "♡"}
                    </button>

                    <img src="${p.image}"
                        alt="${p.name}"
                        onerror="this.src='https://placehold.co/500x500?text=NEEDORA'">

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${p.category}
                    </span>

                    <h3>${p.name}</h3>

                    <div class="product-price-row">

                        <strong>
                            ${formatPrice(p.price)}
                        </strong>

                        ${discount > 0 ? `
                            <del>
                                ${formatPrice(p.originalPrice)}
                            </del>

                            <span style="
                                color:#16834a;
                                font-weight:700;
                            ">
                                ${discount}% OFF
                            </span>
                        ` : ""}

                    </div>

                    ${discount > 0 ? `
                        <p class="saving-text">
                            You save ${formatPrice(p.originalPrice - p.price)}
                        </p>
                    ` : ""}

                   <div class="product-actions">

    <button class="add-cart-btn" onclick="addToCart(${p.id})">
        <i class="fa-solid fa-cart-shopping"></i>
        Add to Cart
    </button>

    <button class="quick-view-btn" onclick="quickView(${p.id})">
        <i class="fa-regular fa-eye"></i>
        Quick View
    </button>

    <a class="view-details-btn" href="product-details.html?id=${p.id}">
        View Details
        <i class="fa-solid fa-arrow-right"></i>
    </a>

</div>
                </div>
            </div>
        `;
    });
}

// QUICK VIEW
function quickView(id) {
    const p = products.find(item => item.id === id);

    if (!p) return;

    const discount = getDiscount(p);

    document.getElementById("quickViewModal")?.remove();

    const modal = document.createElement("div");

    modal.id = "quickViewModal";
    modal.className = "quick-view-modal";

    modal.innerHTML = `
        <div class="quick-view-content">

            <button class="quick-close"
                onclick="document.getElementById('quickViewModal').remove()">
                ×
            </button>

            <div class="quick-image-wrap">
                <img src="${p.image}" alt="${p.name}">
            </div>

            <div class="quick-details">

                <span class="quick-category">
                    ${p.category}
                </span>

                <h2>${p.name}</h2>

                <div class="quick-price">

                    <strong>
                        ${formatPrice(p.price)}
                    </strong>

                    ${discount > 0 ? `
                        <del>
                            ${formatPrice(p.originalPrice)}
                        </del>

                        <span class="quick-discount">
                            ${discount}% OFF
                        </span>
                    ` : ""}

                </div>

                ${discount > 0 ? `
                    <p class="saving-text">
                        You save ${formatPrice(p.originalPrice - p.price)}
                    </p>
                ` : ""}

                <p>
                    ${p.description || "Discover quality products at NEEDORA."}
                </p>

                <button class="quick-add-btn"
                    onclick="addToCart(${p.id})">
                    Add to Cart
                </button>

                <a href="product-details.html?id=${p.id}">
                    View Full Details
                </a>

            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", e => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// KEYBOARD CLOSE
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        document.getElementById("quickViewModal")?.remove();
    }
});

// EVENTS
categoryFilter?.addEventListener("change", renderProducts);
productSearch?.addEventListener("input", renderProducts);
priceSort?.addEventListener("change", renderProducts);

// INITIAL RENDER
renderProducts();

// DISCOUNT DATA CHECK
console.log("NEEDORA PRODUCT DISCOUNT CHECK");

products.forEach(product => {
    if (Number(product.id) >= 76 && Number(product.id) <= 95) {
        console.log({
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            discount: getDiscount(product)
        });
    }
});
