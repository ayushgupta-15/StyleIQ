import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/layout/Navbar'
import ToastContainer from './components/common/Toast'
import CartRecoveryPopup from './components/common/CartRecoveryPopup'
import Landing from './pages/Landing'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Dashboard from './pages/Dashboard'
import AdminAnalytics from './pages/AdminAnalytics'

export default function App() {
  return (
    <AppProvider>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminAnalytics />} />
        </Routes>
      </main>
      <ToastContainer />
      <CartRecoveryPopup />
    </AppProvider>
  )
}
