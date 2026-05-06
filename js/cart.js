function addProductToCart(product) {
  const cart = loadCart();
  const existing = cart.find((all) => all.product.id === product.id);
  if (existing) {
    existing.amount++;
  } else {
    cart.push({ product, amount: 1 });
  }

  saveCart(cart);
  return cart;
}

function removeProductFromCart(productId) {
  const cart = loadCart().filter((all) => all.product.id !== productId);
  saveCart(cart);
  return cart;
}

function incrementProductAmountInCart(productId) {
  const cart = loadCart();
  const existing = cart.find((all) => all.product.id === productId);
  if (existing) {
    existing.amount++;
    saveCart(cart);
  }
  return cart;
}

function decrementProductAmountInCart(productId) {
  let cart = loadCart();
  const existing = cart.find((all) => all.product.id === productId);
  if (!existing) {
    return;
  }

  existing.amount--;
  if (existing.amount <= 0) {
    cart = cart.filter((all) => all.product.id !== productId);
  }

  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart([]);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
}

export {
  addProductToCart,
  removeProductFromCart,
  incrementProductAmountInCart,
  decrementProductAmountInCart,
  clearCart,
  loadCart
};
