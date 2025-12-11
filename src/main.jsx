import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { ProductsProvider } from './context/ProductContext.jsx'
import { SearchProvider } from './context/SearchContext.jsx'
import { ShoppingCartProvider } from './context/shoppingCartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <ProductsProvider>
        <SearchProvider>
          <ShoppingCartProvider>
            <App />
          </ShoppingCartProvider>
        </SearchProvider>
      </ProductsProvider>
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
