const baseURL = 'https://fakestoreapi.com';

const getAllProducts = async () => {
  const res = await fetch(baseURL + '/products');
  const data = res.json();
  return data;
}

export default getAllProducts;