export const getCartFromStorage = () => {
  return sessionStorage.getItem('cart');
}

export const setCartInStorage = (cartObject) => {
  sessionStorage.setItem('cart', cartObject);
}

export const removeCartFromStorage = () => {
  sessionStorage.removeItem('cart');
}

export const clearCartInStorage = () => {
  if (sessionStorage.getItem('cart')) {
    sessionStorage.setItem('cart', "[]");
  }
}