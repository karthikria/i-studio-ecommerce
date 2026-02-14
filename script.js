// ================================
// E-COMMERCE COMPLETE LOGIC
// ================================

// ===== CURRENT PAGE DETECTION =====
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-link").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// ================================
// CART SYSTEM (LOCAL STORAGE)
// ================================

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartBadge() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".badge").forEach(badge => {
    badge.innerText = totalQty;
  });
}

// ===== ADD TO CART BUTTON =====
document.querySelectorAll(".btn-primary").forEach(btn => {
  if (btn.innerText.toLowerCase().includes("add to cart")) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();

      const productCard = this.closest(".row, .single_product, .col-md-6, .col-md-4");

      const name =
        productCard.querySelector("h5, h3")?.innerText || "Product";

      const priceText =
        productCard.querySelector(".price span:last-child, strong")?.innerText || "0";

      const price = parseFloat(priceText.replace(/[^\d.]/g, ""));

      const quantityInput = productCard.querySelector(".quantity");
      const quantity = quantityInput ? parseInt(quantityInput.value) : 1;

      let cart = getCart();

      const existing = cart.find(item => item.name === name);

      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({ name, price, quantity });
      }

      saveCart(cart);
      updateCartBadge();

      alert("Item added to cart!");
    });
  }
});

// ================================
// CART PAGE TOTAL CALCULATION
// ================================

function updateCartTotal() {
  let total = 0;
  const cart = getCart();

  cart.forEach(item => {
    total += item.price * item.quantity;
  });

  const summary = document.getElementById("summary");
  if (summary) {
    summary.innerText = "₹" + total.toFixed(2);
  }
}

updateCartBadge();
updateCartTotal();

// ================================
// QUANTITY CHANGE HANDLING
// ================================
document.querySelectorAll(".quantity").forEach(input => {
  input.addEventListener("change", function () {
    if (this.value < 1) this.value = 1;
    updateCartTotal();
  });
});

// ================================
// CHECKOUT AUTO SUMMARY
// ================================
if (currentPage === "checkout.html") {
  const cart = getCart();
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
  });

  const summaryElement = document.querySelector(".list-group-item span strong");

  if (summaryElement) {
    summaryElement.innerText = "₹" + total.toFixed(2);
  }
}

// ================================
// ORDER CONFIRMATION GENERATOR
// ================================
if (currentPage === "order_confirmation.html") {
  const orderNumber = "ORD" + Math.floor(Math.random() * 1000000);
  const orderElement = document.querySelector("h6 span b");

  if (orderElement) {
    orderElement.innerText = orderNumber;
  }

  localStorage.removeItem("cart");
  updateCartBadge();
}

// ================================
// SEARCH FILTER FUNCTIONALITY
// ================================
const searchInput = document.querySelector("input[type='text']");
if (searchInput && currentPage === "search.html") {
  searchInput.addEventListener("keyup", function () {
    const filter = this.value.toLowerCase();
    document.querySelectorAll("table tbody tr").forEach(row => {
      const text = row.innerText.toLowerCase();
      row.style.display = text.includes(filter) ? "" : "none";
    });
  });
}

// ================================
// CONTACT FORM VALIDATION
// ================================
const form = document.getElementById("form");
if (form) {
  form.addEventListener("submit", function (e) {
    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const msg = document.getElementById("msg")?.value.trim();

    if (!name || !email || !msg) {
      e.preventDefault();
      alert("Please fill all required fields.");
    }
  });
}

// ================================
// SCROLL ANIMATION
// ================================
document.querySelectorAll(".single_product").forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(30px)";
  card.style.transition = "0.6s ease";
});

window.addEventListener("scroll", function () {
  document.querySelectorAll(".single_product").forEach(card => {
    const position = card.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if (position < screenPosition) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
});

// ================================
// SCROLL TO TOP BUTTON
// ================================
const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {
  window.addEventListener("scroll", function () {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  scrollBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
