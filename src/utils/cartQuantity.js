export function addToCart(cart, dish) {
  const existing = cart.find((item) => item.id === dish.id);
  if (!existing) return [...cart, { ...dish, quantity: 1 }];
  return cart.map((item) =>
    item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
  );
}

export function cartItemCount(cart) {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

export function cartSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// +1 ou -1 sur une ligne ; une ligne qui tombe à 0 est retirée.
export function changeQuantity(cart, id, delta) {
  return cart
    .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
}
