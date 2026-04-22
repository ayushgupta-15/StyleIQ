import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart, showToast } = useApp()
  const isWished = wishlist.has(product.id)

  return (
    <div className="card-hover" style={{
      background: 'white', border: '1px solid #ECEAF2', borderRadius: 16,
      overflow: 'hidden', cursor: 'pointer'
    }}>
      {/* Image */}
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
        <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, background: product.color, position: 'relative' }}>
          <span>{product.emoji}</span>
          {product.badge && (
            <div style={{ position: 'absolute', top: 12, left: 12, background: '#E8526A', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 8px', borderRadius: 6 }}>
              {product.badge}
            </div>
          )}
        </div>
      </Link>

      {/* Wishlist btn */}
      <button onClick={() => toggleWishlist(product.id, product.name)} style={{
        position: 'absolute', top: 12, right: 12, width: 32, height: 32,
        background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 16, border: 'none', cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)', zIndex: 1
      }} className="relative">
        {isWished ? '❤️' : '🤍'}
      </button>

      {/* Info */}
      <div style={{ padding: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#E8526A', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{product.brand}</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A2E', margin: '4px 0 8px' }}>{product.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: '#1A1A2E' }}>₹{product.price.toLocaleString('en-IN')}</span>
          <span style={{ fontSize: 13, color: '#9999B8', textDecoration: 'line-through' }}>₹{product.mrp.toLocaleString('en-IN')}</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#2ECC8B' }}>{product.discount}% OFF</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8 }}>
          <span style={{ color: '#F59E0B', fontSize: 12 }}>{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
          <span style={{ fontSize: 12, color: '#9999B8' }}>{product.rating} ({product.reviews.toLocaleString()})</span>
        </div>
        <button onClick={() => {
          addToCart(product)
          if (Math.random() > 0.7) {
            setTimeout(() => showToast('Only 2 left in stock! Grab it fast ⚡', 'warning'), 2000)
          }
        }} style={{
          width: '100%', marginTop: 12, padding: 10, background: '#FDF0F2', color: '#E8526A',
          border: '1.5px solid #F5B8C1', borderRadius: 8, fontSize: 13, fontWeight: 600,
          cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s'
        }}
          onMouseEnter={e => { e.currentTarget.style.background = '#E8526A'; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#FDF0F2'; e.currentTarget.style.color = '#E8526A' }}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
