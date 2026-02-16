import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'

import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

import {BrowserRouter} from "react-router-dom"
import { ProductProvider } from './context/ProductContext.jsx'
import {CartProvider} from "./context/CartContext.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <CartProvider>
    <ProductProvider>
    <AuthProvider>
    <App />
    </AuthProvider>
    </ProductProvider>
    </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)


