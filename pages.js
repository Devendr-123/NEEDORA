
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
  const cart = getCart();
  document.getElementById("checkoutTotal").textContent =
    cart.reduce((s,p) => s+p.price*p.qty,0);

  checkoutForm.onsubmit = e => {
    e.preventDefault();

    if (!cart.length) {
      checkoutMessage.textContent = "Your cart is empty.";
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("needoraCurrentUser") || "null"
    );

    if (!user) {
      alert("Please login before checkout.");
      location.href = "login.html";
      return;
    }

    const orders = JSON.parse(localStorage.getItem("needoraOrders") || "[]");

    const order = {
      id: "ND" + Date.now(),
      customer: customerName.value,
      phone: phone.value,
      address: address.value,
      city: city.value,
      pincode: pincode.value,
      items: cart,
      total: cart.reduce((s,p) => s+p.price*p.qty,0),
      date: new Date().toLocaleString(),
      status: "Order Placed"
    };

    orders.push(order);
    localStorage.setItem("needoraOrders",JSON.stringify(orders));
    saveCart([]);

    checkoutMessage.textContent = "Order placed successfully! " + order.id;
    checkoutForm.reset();
  };
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.onsubmit = e => {
    e.preventDefault();

    const messages = JSON.parse(localStorage.getItem("needoraMessages") || "[]");

    messages.push({
      name:contactName.value,
      email:contactEmail.value,
      subject:subject.value,
      message:contactMessage.value,
      date:new Date().toLocaleString()
    });

    localStorage.setItem("needoraMessages",JSON.stringify(messages));

    contactStatus.textContent = "Message saved successfully!";
    contactForm.reset();
  };
}

const orderList = document.getElementById("orderList");

if (orderList) {
  const user = JSON.parse(localStorage.getItem("needoraCurrentUser") || "null");
  const orders = JSON.parse(localStorage.getItem("needoraOrders") || "[]");

  const mine = user ? orders.filter(o => o.customer === user.name) : [];

  orderList.innerHTML = mine.length ? mine.map(o => `
    <div class="info-box" style="margin-bottom:15px">
      <h3>Order: ${o.id}</h3>
      <p>Date: ${o.date}</p>
      <p>Status: ${o.status}</p>
      <p>Total: ₹${o.total}</p>
    </div>
  `).join("") : "<p>No orders found. Please login and shop first.</p>";
}

const adminForm = document.getElementById("adminForm");

if (adminForm) {
  const list = document.getElementById("adminProductList");

  function renderAdmin() {
    const custom = JSON.parse(localStorage.getItem("needoraCustomProducts") || "[]");

    list.innerHTML = custom.map((p,i) => `
      <div class="cart-row">
        <span>${p.name} — ₹${p.price}</span>
        <button onclick="deleteCustom(${i})">Delete</button>
      </div>
    `).join("") || "No custom products.";
  }

  adminForm.onsubmit = e => {
    e.preventDefault();

    const custom = JSON.parse(localStorage.getItem("needoraCustomProducts") || "[]");

    custom.push({
      id:Date.now(),
      name:adminName.value,
      category:adminCategory.value,
      price:Number(adminPrice.value),
      image:adminImage.value || "https://placehold.co/600x400?text=NEEDORA"
    });

    localStorage.setItem("needoraCustomProducts",JSON.stringify(custom));
    adminStatus.textContent = "Product saved in this browser.";
    adminForm.reset();
    renderAdmin();
  };

  window.deleteCustom = i => {
    const custom = JSON.parse(localStorage.getItem("needoraCustomProducts") || "[]");
    custom.splice(i,1);
    localStorage.setItem("needoraCustomProducts",JSON.stringify(custom));
    renderAdmin();
  };

  renderAdmin();
}
