import { createBrowserRouter } from "react-router-dom";
import App from '../App'
import ProductList from "../pages/ProductList/ProductList";
import ProductDetails from "../pages/ProductDetails/ProductDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <ProductList /> },
      { path: 'products/:id', element: <ProductDetails /> },
    ],
  }
])
