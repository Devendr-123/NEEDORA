
function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cartContent");

  if (!cart.length) {
    container.innerHTML = "<h3>Your cart is empty.</h3>";
    document.getElementById("grandTotal").textContent = "0";
    return;
  }

  container.innerHTML = cart.map(p => `
    <div class="cart-row">
      <div>
        <h3>${p.name}</h3>
        <p>₹${p.price} × ${p.qty}</p>
      </div>
      <div>
        <button onclick="changeQty(${p.id},-1)">−</button>
        ${p.qty}
        <button onclick="changeQty(${p.id},1)">+</button>
        <button onclick="removeItem(${p.id})">Remove</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce((s,p) => s+p.price*p.qty,0);
  document.getElementById("grandTotal").textContent = total;
}

function changeQty(id, amount) {
  let cart = getCart();
  let item = cart.find(p => p.id === id);

  if (item) item.qty += amount;

  cart = cart.filter(p => p.qty > 0);
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  saveCart(getCart().filter(p => p.id !== id));
  renderCart();
}

renderCart();
