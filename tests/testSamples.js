const sampleProductObj = {
  id: 1,
  title: 't-shirt',
  price: 10,
  description:'mens white t-shirt',
  category:"men's clothing",
  image:"https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
  quantity: 1,
}

const sampleCartObj = [
  {
    id: 1,
    title: 't-shirt',
    price: 10,
    description:'mens white t-shirt',
    category:"men's clothing",
    image:"https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    quantity: 1,
  },
  {
    id: 2,
    title: 'earring',
    price: 50,
    description:'gold earring',
    category:"jewelry",
    image:"https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    quantity: 2,
  },
  {
    id: 3,
    title: 'camera',
    price: 25,
    description:'polaroid camera',
    category:"electronics",
    image:"https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    quantity: 4,
  }
]

const sampleProductStr = JSON.stringify(sampleProductObj);

const sampleCartStr = JSON.stringify(sampleCartObj);

export { sampleCartObj, sampleCartStr, sampleProductObj, sampleProductStr }