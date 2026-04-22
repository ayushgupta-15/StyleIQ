import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'

export default function CartRecoveryPopup() {
  const [show, setShow] = useState(false)
  const { showToast } = useApp()

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 8000)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(26,26,46,0.6)',
      zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(4px)'
    }}>
      <div className="pop-in" style={{
        background: 'white', borderRadius: 24, padding: 40,
        maxWidth: 440, width: '90%', textAlign: 'center',
        boxShadow: '0 20px 80px rgba(26,26,46,0.3)'
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🛍️</div>
        <h2 style={{ fontSize: 22, marginBottom: 8, color: '#1A1A2E' }}>Wait! Your cart misses you</h2>
        <p style={{ color: '#6B6B8A', fontSize: 15, lineHeight: 1.5, marginBottom: 8 }}>
          You left <strong>3 amazing items</strong> behind. Complete your order now and unlock an exclusive offer!
        </p>
        <div style={{ background: '#FDF0F2', border: '1px solid #F5B8C1', borderRadius: 10, padding: '10px 16px', fontSize: 14, fontWeight: 600, color: '#E8526A', margin: '16px 0' }}>
          ⚡ Only 2 left in stock – Almost gone!
        </div>
        <div style={{ background: '#FBF5E8', border: '2px dashed #D4A853', borderRadius: 10, padding: 12, fontFamily: 'monospace', fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 8, letterSpacing: 2 }}>
          COMEBACK10
        </div>
        <p style={{ fontSize: 13, color: '#9999B8', marginBottom: 20 }}>
          Use code above for <strong style={{ color: '#1A1A2E' }}>10% off</strong> your order
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => setShow(false)} style={{ flex: 1, padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', background: '#F7F6F4', color: '#6B6B8A', border: '1px solid #ECEAF2' }}>
            Maybe later
          </button>
          <button onClick={() => {
            setShow(false)
            showToast('Discount COMEBACK10 applied! 🎉', 'success')
          }} style={{ flex: 1, padding: 12, borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', background: '#E8526A', color: 'white', border: 'none' }}>
            Claim Offer →
          </button>
        </div>
      </div>
    </div>
  )
}
