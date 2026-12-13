export const addToCart = (product, cart) => {
  const prodObj = product;
  const cartObj = JSON.parse(cart);

  if (cartObj.some(p => p.id == prodObj.id)) {
    const existingProd = cartObj.find(p => p.id == prodObj.id);
    existingProd.quantity = existingProd.quantity + prodObj.quantity;
  } else {
    cartObj.push(prodObj);
  }

  return JSON.stringify(cartObj);
}

export const addToCartSingle = (product, cart) => {
  const prodObj = product;
  const cartObj = JSON.parse(cart);

  if (cartObj.some(p => p.id == prodObj.id)) {
    const existingProd = cartObj.find(p => p.id == prodObj.id);
    existingProd.quantity = existingProd.quantity + 1;
  } else {
    cartObj.push(prodObj);
  }

  return JSON.stringify(cartObj);
}

export const removeFromCart = (id, cart) => {
  const cartObj = JSON.parse(cart);
  const i = cartObj.findIndex(p => p.id == id);

  if (i !== -1) {
    cartObj.splice(i, 1);
  }

  return JSON.stringify(cartObj);
}

export const removeFromCartSingle = (product, cart) => {
  const prodObj = product;
  const cartObj = JSON.parse(cart);

  if (cartObj.some(p => p.id == prodObj.id)) {
    const existingProd = cartObj.find(p => p.id == prodObj.id);
    existingProd.quantity = existingProd.quantity > 1 ? existingProd.quantity - 1 : existingProd.quantity;
  } else {
    cartObj.push(prodObj);
  }

  return JSON.stringify(cartObj);
}

export const getTotalPrice = (cart) => {
  const cartObj = JSON.parse(cart);
  const tp = cartObj.reduce((acc, cv) => acc + (cv.price * cv.quantity), 0);

  return new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(tp);
}

export const getSize = (cart) => {
  const cartObj = JSON.parse(cart);
  const s = cartObj.reduce((acc, cv) => acc + cv.quantity, 0);

  return s;
}