// ===== VARIABLES =====
let cart = [];
let total = 0;

// ===== ADD TO CART FUNCTION =====
function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  total += price;

  updateCart();
  saveToLocalStorage();
}

// ===== UPDATE CART ON UI =====
function updateCart() {
  let cartItems = document.getElementById("cartItems");
  let totalPrice = document.getElementById("total");

  cartItems.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.innerText = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });

  totalPrice.innerText = total;
}

// ===== FORM VALIDATION =====
function validateForm() {
  let username = document.getElementById("username").value;

  if (username === "") {
    alert("Please enter your name!");
    return false;
  }

  alert("Order Placed Successfully!");
  localStorage.clear();
  return true;
}

// ===== LOCAL STORAGE =====
function saveToLocalStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", total);
}

// ===== LOAD DATA ON PAGE REFRESH =====
window.onload = function () {
  let savedCart = JSON.parse(localStorage.getItem("cart"));
  let savedTotal = localStorage.getItem("total");

  if (savedCart && savedTotal) {
    cart = savedCart;
    total = Number(savedTotal);
    updateCart();
  }
};
