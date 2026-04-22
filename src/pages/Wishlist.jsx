import { wishlistItems } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

export default function Wishlist() {
  const { addToCart, showToast } = useApp()

  return (
    <div>
      <div style={{ background: 'white', borderBottom: '1px solid #ECEAF2', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>🤍 Your Wishlist</h1>
        <span style={{ fontSize: 14, color: '#6B6B8A' }}>{wishlistItems.length} saved items</span>
      </div>

      <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>
        {/* Price drop alert */}
        <div style={{ background: '#FBF5E8', border: '1px solid #E8D5A0', borderRadius: 12, padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 20 }}>🔔</span>
          <div>
            <strong style={{ fontSize: 14, color: '#1A1A2E' }}>Price Drop Alert!</strong>{' '}
            <span style={{ fontSize: 14, color: '#6B6B8A' }}>2 items in your wishlist dropped in price today. Grab them before they sell out!</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {wishlistItems.map(item => (
            <div key={item.id} className="card-hover" style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
              {/* Intent badge */}
              <div style={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
                <div style={{ background: '#1A1A2E', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 6, height: 6, background: '#E8526A', borderRadius: '50%' }} />
                  {item.intent}% intent
                </div>
              </div>

              <div style={{ height: 180, background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70 }}>{item.emoji}</div>

              <div style={{ padding: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#E8526A', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.brand}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A2E', margin: '4px 0 8px' }}>{item.name}</div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 17, fontWeight: 700, color: '#1A1A2E' }}>₹{item.price.toLocaleString('en-IN')}</span>
                  {item.priceDrop && <>
                    <span style={{ fontSize: 13, color: '#9999B8', textDecoration: 'line-through' }}>₹{item.origPrice.toLocaleString('en-IN')}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#2ECC8B' }}>-₹{item.dropAmt.toLocaleString('en-IN')}</span>
                  </>}
                </div>

                {item.priceDrop && (
                  <div style={{ background: '#E8FAF3', border: '1px solid rgba(46,204,139,0.3)', borderRadius: 8, padding: '8px 12px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span>🔔</span>
                    <span style={{ fontSize: 13, color: '#2ECC8B', fontWeight: 600 }}>Price dropped!</span>
                  </div>
                )}

                {/* Intent bar */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B6B8A', marginBottom: 4 }}>
                    <span>Purchase Intent</span><span>{item.intent}%</span>
                  </div>
                  <div style={{ height: 6, background: '#ECEAF2', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${item.intent}%`, background: item.intent > 80 ? '#2ECC8B' : item.intent > 60 ? '#D4A853' : '#E8526A', borderRadius: 3, transition: 'width 1s ease' }} />
                  </div>
                </div>

                <button onClick={() => { addToCart({ id: item.id, emoji: item.emoji, name: item.name, brand: item.brand, price: item.price, sizes: ['S','M','L'], colors: [] }); showToast(`${item.name} moved to cart 🛒`, 'success') }}
                  style={{ width: '100%', padding: 10, background: '#2ECC8B', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
