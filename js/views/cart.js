import { clearCart, decrementProductAmountInCart, incrementProductAmountInCart, removeProductFromCart } from "../cart.js";

let cart;
let cartItemsList;
let totalPriceElement;

function renderCart() {
    cart = document.createElement("section");
    cart.classList.add("cart");
    cart.classList.add("hidden");

    const header = document.createElement("div");
    const heading = document.createElement("h2");
    const closeBtn = document.createElement("button");

    header.classList.add("cart-header");
    heading.textContent = "Your cart";
    closeBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>';
    closeBtn.classList.add("btn");

    closeBtn.addEventListener("click", hideCart);

    cartItemsList = document.createElement("ul");

    const footer = document.createElement("div");
    footer.classList.add("cart-footer");
    totalPriceElement = document.createElement("p");
    totalPriceElement.textContent = "0kr";
    const clearCartBtn = document.createElement("button");
    clearCartBtn.textContent = "Clear Cart";
    clearCartBtn.classList.add("btn", "btn-secondary");

    clearCartBtn.addEventListener("click", () => {
        clearCart();
        renderCartContent([]);
    });

    footer.append(totalPriceElement, clearCartBtn);
    header.append(heading, closeBtn);
    cart.append(header, cartItemsList, footer);

    document.body.append(cart);
}

function renderCartContent(cartItems) {
    const totalPrice = cartItems.reduce((sum, cartItem) => {
        return sum + (cartItem.amount * cartItem.product.price);
    }, 0);
    totalPriceElement.textContent = totalPrice.toFixed(2) + "kr";

    cartItemsList.textContent = "";
    for (const cartItem of cartItems) {
        const card = createCartItemCard(cartItem);
        cartItemsList.append(card);
    }
}

function createCartItemCard(cartItem) {
    const article = document.createElement("article");
    article.classList.add("cart-item");

    const buttons = document.createElement("div");
    const imgWrapper = document.createElement("div");
    const content = document.createElement("div");
    const removeBtn = document.createElement("button");

    removeBtn.classList.add("btn");
    removeBtn.style.marginLeft = "auto";
    removeBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>';

    buttons.classList.add("cart-item-buttons");
    imgWrapper.classList.add("cart-item-img-wrapper");
    content.classList.add("cart-item-content");

    const incrementBtn = document.createElement("button");
    const decrementBtn = document.createElement("button");
    incrementBtn.classList.add("btn");
    decrementBtn.classList.add("btn");
    incrementBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>'
    decrementBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M200-440v-80h560v80H200Z"/></svg>';

    const thumbnail = document.createElement("img");
    thumbnail.src = cartItem.product.thumbnail;

    const productTitle = document.createElement("h3");
    const quantity = document.createElement("p");
    const price = document.createElement("p");

    productTitle.textContent = cartItem.product.title;
    quantity.textContent = "Quantity: " + cartItem.amount;
    price.textContent = "Price: " + (cartItem.product.price * cartItem.amount).toFixed(2) + "kr";

    incrementBtn.addEventListener("click", () => {
        const cart = incrementProductAmountInCart(cartItem.product.id);
        renderCartContent(cart);
    });

    decrementBtn.addEventListener("click", () => {
        const cart = decrementProductAmountInCart(cartItem.product.id);
        renderCartContent(cart);
    });

    removeBtn.addEventListener("click", () => {
        const cart = removeProductFromCart(cartItem.product.id);
        renderCartContent(cart);
    });

    content.append(productTitle, quantity, price);
    imgWrapper.append(thumbnail);
    buttons.append(incrementBtn, decrementBtn);
    article.append(buttons, imgWrapper, content, removeBtn);

    return article;
}

function showCart() {
    if (cart) {
        cart.classList.remove("hidden");
    }
}

function hideCart() {
    if (cart) {
        cart.classList.add("hidden");
    }
}

export { renderCart, showCart, hideCart, renderCartContent };