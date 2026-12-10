export const getCartFromStorage = () => {
  const r = sessionStorage.getItem('cart') ?? '[]';
  return r;
}

export const setCartInStorage = (cart) => {
  sessionStorage.setItem('cart', cart);
}

export const removeCartFromStorage = () => {
  sessionStorage.removeItem('cart');
}

export const clearCartInStorage = () => {
  if (sessionStorage.getItem('cart')) {
    sessionStorage.setItem('cart', "[]");
  }
}