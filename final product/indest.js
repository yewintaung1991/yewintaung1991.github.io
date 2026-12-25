const wishlistCount = document.getElementById("wishlist-count");
const wishlistButtons = document.querySelectorAll(".btn-wishlist");

wishlistButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    button.classList.toggle("active");
    button.textContent = button.classList.contains("active") ? "♥" : "♡";

    const total = document.querySelectorAll(".btn-wishlist.active").length;
    wishlistCount.textContent = total;
  });
});
const cartCount = document.getElementById("cart-count");
const cartButtons = document.querySelectorAll(".btn-cart");

cartButtons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    event.preventDefault();
    button.classList.toggle("active");

    const total = document.querySelectorAll(".btn-cart.active").length;
    cartCount.textContent = total;
  });
});