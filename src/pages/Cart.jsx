import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cartItems, cartTotal, updateQty, removeFromCart, showToast } = useApp()
  const discount = Math.round(cartTotal * 0.1)
  const final = cartTotal - discount

  if (cartItems.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px 32px' }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
      <h2 style={{ marginBottom: 8 }}>Your cart is empty</h2>
      <p style={{ color: '#6B6B8A', marginBottom: 24 }}>Looks like you haven't added anything yet</p>
      <Link to="/products"><button style={{ background: '#E8526A', color: 'white', border: 'none', padding: '12px 28px', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>Start Shopping →</button></Link>
    </div>
  )

  return (
    <div>
      <div style={{ background: 'white', borderBottom: '1px solid #ECEAF2', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>🛒 Your Cart</h1>
        <span style={{ fontSize: 14, color: '#6B6B8A' }}>{cartItems.length} items</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, padding: 32, maxWidth: 1100, margin: '0 auto' }}>
        {/* Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cartItems.map(item => (
            <div key={item.id} style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 80, height: 80, background: '#F7F6F4', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A2E' }}>{item.name}</div>
                <div style={{ fontSize: 13, color: '#6B6B8A', margin: '4px 0' }}>{item.brand} · Size: {item.size} · {item.color}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#1A1A2E' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <div onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, border: '1px solid #D8D5E8', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }}>−</div>
                  <span style={{ fontSize: 14, fontWeight: 600, minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                  <div onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, border: '1px solid #D8D5E8', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }}>+</div>
                  <span onClick={() => removeFromCart(item.id)} style={{ marginLeft: 8, fontSize: 13, color: '#9999B8', cursor: 'pointer' }}>Remove</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 24, height: 'fit-content', position: 'sticky', top: 80 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, fontFamily: 'Playfair Display, serif' }}>Order Summary</h3>
          {[
            { label: `Subtotal (${cartItems.length} items)`, value: `₹${cartTotal.toLocaleString('en-IN')}` },
            { label: 'Discount (COMEBACK10)', value: `-₹${discount.toLocaleString('en-IN')}`, color: '#2ECC8B' },
            { label: 'Delivery', value: 'FREE', color: '#2ECC8B' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#6B6B8A', marginBottom: 12 }}>
              <span>{row.label}</span>
              <span style={{ color: row.color || '#1A1A2E' }}>{row.value}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700, color: '#1A1A2E', borderTop: '1px solid #ECEAF2', paddingTop: 12, marginTop: 4 }}>
            <span>Total</span><span>₹{final.toLocaleString('en-IN')}</span>
          </div>
          <div style={{ background: '#E8FAF3', border: '1px solid rgba(46,204,139,0.3)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#2ECC8B', fontWeight: 600, margin: '12px 0' }}>
            ✅ You save ₹{discount.toLocaleString('en-IN')} on this order!
          </div>
          <button onClick={() => showToast('Order placed successfully! 🎉', 'success')} style={{ width: '100%', padding: 14, background: '#E8526A', color: 'white', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
            Place Order →
          </button>
          <div style={{ display: 'flex', gap: 12, marginTop: 16, justifyContent: 'center' }}>
            {['🔒 Secure', '↩️ Easy Returns', '⚡ Fast Delivery'].map(b => (
              <span key={b} style={{ fontSize: 12, color: '#9999B8' }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
