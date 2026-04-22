import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/mockData'
import { useApp } from '../context/AppContext'

const sizeMap = { 'S': 'M', 'M': 'L', 'L': 'L', 'XL': 'XL', '5\'4"–5\'6"': 'S', '5\'7"–5\'9"': 'M', '5\'10"–6\'0"': 'L', '6\'1"+': 'XL' }

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, wishlist, showToast } = useApp()
  const product = products.find(p => p.id === Number(id))

  const [selectedSize, setSelectedSize] = useState(null)
  const [aiHeight, setAiHeight] = useState("5'7\"–5'9\"")
  const [aiWeight, setAiWeight] = useState('65–80 kg')
  const [aiBody, setAiBody] = useState('Athletic')
  const [aiFit, setAiFit] = useState('Regular')
  const [aiResult, setAiResult] = useState({ size: 'L', conf: 94 })

  if (!product) return <div style={{ padding: 32, textAlign: 'center' }}>Product not found</div>

  const calcSize = () => {
    const combos = [{ size: 'S', conf: 88 }, { size: 'M', conf: 91 }, { size: 'L', conf: 94 }, { size: 'XL', conf: 89 }]
    const result = combos[Math.floor(Math.random() * combos.length)]
    setAiResult(result)
    showToast(`AI recommends size ${result.size} with ${result.conf}% confidence 🧠`, 'info')
  }

  return (
    <div>
      <div style={{ padding: '24px 32px 0', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#6B6B8A' }} onClick={() => navigate('/products')}>
        ← Back to Browse
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, padding: 32, maxWidth: 1100, margin: '0 auto' }}>
        {/* Image */}
        <div style={{ background: product.color, border: '1px solid #ECEAF2', borderRadius: 20, height: 480, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120 }}>
          {product.emoji}
        </div>

        {/* Info */}
        <div style={{ paddingTop: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#E8526A', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{product.brand}</div>
          <h1 style={{ fontSize: 28, marginBottom: 8, color: '#1A1A2E' }}>{product.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <span style={{ color: '#F59E0B', fontSize: 16 }}>{'★'.repeat(Math.floor(product.rating))}</span>
            <span style={{ fontSize: 14, color: '#6B6B8A' }}>{product.rating} · {product.reviews.toLocaleString()} reviews</span>
          </div>

          <div style={{ fontSize: 32, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>₹{product.price.toLocaleString('en-IN')}</div>
          <span style={{ fontSize: 16, color: '#9999B8', textDecoration: 'line-through', marginRight: 8 }}>₹{product.mrp.toLocaleString('en-IN')}</span>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#2ECC8B' }}>{product.discount}% OFF</span>

          <p style={{ fontSize: 14, color: '#6B6B8A', lineHeight: 1.6, margin: '16px 0' }}>{product.description}</p>

          <div style={{ height: 1, background: '#ECEAF2', margin: '16px 0' }} />

          {/* Sizes */}
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: '#6B6B8A' }}>SELECT SIZE</h4>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {product.sizes.map((s, i) => (
                <div key={s} onClick={() => i !== product.sizes.length - 1 ? setSelectedSize(s) : null}
                  style={{
                    width: 48, height: 44, border: '1.5px solid', borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 600, cursor: i === product.sizes.length - 1 ? 'not-allowed' : 'pointer',
                    background: selectedSize === s ? '#E8526A' : 'white',
                    color: selectedSize === s ? 'white' : i === product.sizes.length - 1 ? '#C0C0C0' : '#1A1A2E',
                    borderColor: selectedSize === s ? '#E8526A' : i === product.sizes.length - 1 ? '#ECEAF2' : '#D8D5E8',
                    textDecoration: i === product.sizes.length - 1 ? 'line-through' : 'none'
                  }}
                >{s}</div>
              ))}
            </div>
          </div>

          {/* AI Size Widget */}
          <div style={{ background: 'linear-gradient(135deg, #1A1A2E, #2D2D44)', borderRadius: 16, padding: 24, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <span style={{ background: '#E8526A', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 4, letterSpacing: '0.5px' }}>AI</span>
              <h4 style={{ fontSize: 16, fontWeight: 600, color: 'white', fontFamily: 'DM Sans, sans-serif' }}>Size Recommendation Engine</h4>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              {[
                { label: 'Height', value: aiHeight, onChange: e => { setAiHeight(e.target.value); calcSize() }, options: ["5'4\"–5'6\"", "5'7\"–5'9\"", "5'10\"–6'0\"", "6'1\"+"] },
                { label: 'Weight', value: aiWeight, onChange: e => { setAiWeight(e.target.value); calcSize() }, options: ['45–55 kg', '55–65 kg', '65–80 kg', '80–95 kg'] },
                { label: 'Body Type', value: aiBody, onChange: e => { setAiBody(e.target.value); calcSize() }, options: ['Slim', 'Athletic', 'Regular', 'Plus'] },
                { label: 'Fit Preference', value: aiFit, onChange: e => { setAiFit(e.target.value); calcSize() }, options: ['Snug', 'Regular', 'Relaxed', 'Oversized'] },
              ].map(inp => (
                <div key={inp.label}>
                  <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 6, display: 'block' }}>{inp.label}</label>
                  <select value={inp.value} onChange={inp.onChange} style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', padding: '8px 12px', borderRadius: 8, fontSize: 14, fontFamily: 'DM Sans, sans-serif', outline: 'none' }}>
                    {inp.options.map(o => <option key={o} style={{ background: '#1A1A2E' }}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: 28, fontWeight: 700, color: 'white', fontFamily: 'DM Sans' }}>{aiResult.size}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Recommended Size</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%', margin: '0 auto 4px',
                  background: `conic-gradient(#E8526A 0deg ${Math.round(aiResult.conf * 3.6)}deg, rgba(255,255,255,0.1) ${Math.round(aiResult.conf * 3.6)}deg)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: 'white'
                }}>{aiResult.conf}%</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Confidence</div>
              </div>
            </div>
            <div style={{ marginTop: 12, background: 'rgba(46,204,139,0.15)', border: '1px solid rgba(46,204,139,0.3)', color: '#2ECC8B', padding: '8px 12px', borderRadius: 8, fontSize: 12, fontWeight: 500 }}>
              ✅ Using AI size reduces return chances by 18%
            </div>
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => { addToCart(product); showToast('Added to cart! 🛒', 'success') }}
              style={{ flex: 1, padding: 14, background: '#E8526A', color: 'white', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
              Add to Cart
            </button>
            <button onClick={() => toggleWishlist(product.id, product.name)} style={{ width: 48, height: 48, borderRadius: 12, border: '1.5px solid #E8526A', background: wishlist.has(product.id) ? '#FDF0F2' : 'white', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {wishlist.has(product.id) ? '❤️' : '🤍'}
            </button>
          </div>

          {/* Stock urgency */}
          <div style={{ marginTop: 16, background: 'rgba(232,82,106,0.06)', border: '1px solid #F5B8C1', borderRadius: 10, padding: '12px 16px', fontSize: 13, color: '#1A1A2E', display: 'flex', alignItems: 'center', gap: 8 }}>
            ⚡ <strong>Only 2 left in stock!</strong> <span style={{ color: '#6B6B8A' }}>3 people are viewing this right now</span>
          </div>
        </div>
      </div>
    </div>
  )
}
