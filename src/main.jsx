import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Root.jsx'
import Home from './Components/Home/Home.jsx'
import AllProducts from './Components/AllProducts/AllProducts.jsx'
import AuthProvider from './Components/Context/AuthProvider.jsx'
import Register from './Components/Auth/Register.jsx'
import LogIn from './Components/Auth/LogIn.jsx'
import MyProducts from './Components/MyProducts.jsx'
import MyBids from './Components/MyBids.jsx'
import ProductDetails from './Components/ProductDetails.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: '/allProducts',
        Component: AllProducts
      },
       {
       path: '/register',
        Component: Register
      },
      {
       path: '/logIn',
        Component: LogIn
      },
        {
       path: '/myProducts',
     element: <MyProducts></MyProducts>
      },
      {
        path: '/myBids',
      element: <MyBids></MyBids>
      },
      {
        path: '/productsDetails/:id',
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
        Component: ProductDetails
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
<AuthProvider>
    <RouterProvider router={router}></RouterProvider>
</AuthProvider>
  </StrictMode>,
)
