import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/index.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import { CurrentProductProvider } from './context/CurrentProductProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <CurrentProductProvider>
        <RouterProvider router={router} />
      </CurrentProductProvider>
    </CartProvider>
  </StrictMode>,
)
