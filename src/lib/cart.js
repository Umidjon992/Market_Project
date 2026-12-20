// Sums for a list of cart items ({ price, qty })

export const getCartCount = (items) =>
  items.reduce((sum, item) => sum + item.qty, 0);

export const getCartTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0);

// 12.5 -> "$12.50"
export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;
