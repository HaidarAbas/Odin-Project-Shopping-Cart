export const retrieveCartObject = (cartId) => {
  return JSON.parse(sessionStorage.getItem(cartId));
}

export const setCart = (cartObject) => {
  sessionStorage.setItem(cartObject);
}

export const removeCartFromStorage = (cartId) => {
  sessionStorage.removeItem(cartId);
}

export const clearCartInStorage = (cartId) => {
  if (sessionStorage.getItem(cartId)) {
    sessionStorage.setItem(cartId, "[]");
  }
}