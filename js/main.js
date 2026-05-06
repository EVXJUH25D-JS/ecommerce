import { loadCart } from "./cart.js";
import { renderCart, renderCartContent, showCart } from "./views/cart.js";

const cartBtn = document.getElementById("cart-btn");

const cart = loadCart();
renderCart();
renderCartContent(cart);

cartBtn.addEventListener("click", showCart);