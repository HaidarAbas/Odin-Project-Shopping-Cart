import App from "./App";
import CartPage from "./view/pages/CartPage";
import ErrorPage from "./view/pages/ErrorPage";
import HomePage from "./view/pages/HomePage";
import ProductsPage from "./view/pages/ProductsPage";

const routes = [
  {
    path: '/',
    Component: App,
    ErrorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: HomePage
      },
      {
        path: 'products',
        Component: ProductsPage,
      },
      {
        path: 'cart',
        Component: CartPage,
      },
    ]
  }
]

export default routes;