import { createContext, useContext, useState, useCallback } from 'react'
import { initialCartItems, wishlistItems as initialWishlist } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [wishlist, setWishlist] = useState(new Set([1, 2, 3, 4]))
  const [toasts, setToasts] = useState([])
  let toastId = 0

  const showToast = useCallback((message, type = 'info') => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  const addToCart = useCallback((product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1, size: product.sizes?.[2] || 'M', color: 'Default' }]
    })
    showToast(`${product.name} added to cart 🛒`, 'success')
  }, [showToast])

  const removeFromCart = useCallback((id) => {
    setCartItems(prev => prev.filter(i => i.id !== id))
    showToast('Item removed from cart', 'info')
  }, [showToast])

  const updateQty = useCallback((id, delta) => {
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  }, [])

  const toggleWishlist = useCallback((id, name) => {
    setWishlist(prev => {
      const next = new Set(prev)
      if (next.has(id)) { next.delete(id); showToast('Removed from wishlist', 'info') }
      else { next.add(id); showToast(`${name} added to wishlist ❤️`, 'success') }
      return next
    })
  }, [showToast])

  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0)

  return (
    <AppContext.Provider value={{
      cartItems, cartTotal, cartCount,
      wishlist, toasts,
      addToCart, removeFromCart, updateQty,
      toggleWishlist, showToast
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
