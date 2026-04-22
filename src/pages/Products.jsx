import { useState, useEffect } from 'react'
import { products, categories } from '../data/mockData'
import ProductCard from '../components/common/ProductCard'
import { GridSkeleton } from '../components/common/Skeleton'

export default function Products() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  const filtered = products.filter(p => {
    const matchCat = filter === 'All' || p.category === filter.toLowerCase() || (filter === 'Sale' && p.discount > 35)
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div>
      <div style={{ background: 'white', borderBottom: '1px solid #ECEAF2', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E' }}>✨ Explore Collection</h1>
        <div style={{ fontSize: 14, color: '#6B6B8A' }}>Showing <strong>{filtered.length}</strong> products</div>
      </div>

      {/* Personalized Banner */}
      <div style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: '20px 24px', margin: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 4 }}>Curated just for you, Arjun 👋</h3>
          <p style={{ fontSize: 14, color: '#6B6B8A' }}>Based on your browsing history — Sneakers & Streetwear</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['🔥 Trending', '👟 Sneakers', '🧢 Streetwear', 'Sale Items'].map(tag => (
            <div key={tag} style={{ padding: '6px 14px', background: '#FDF0F2', border: '1px solid #F5B8C1', color: '#E8526A', borderRadius: 20, fontSize: 13, fontWeight: 500 }}>{tag}</div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ padding: '0 32px 20px', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', maxWidth: 300 }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: '#9999B8' }}>🔍</span>
          <input
            type="text" placeholder="Search products..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ padding: '9px 16px 9px 40px', border: '1px solid #D8D5E8', borderRadius: 10, fontSize: 14, fontFamily: 'DM Sans, sans-serif', color: '#1A1A2E', outline: 'none', width: 300 }}
          />
        </div>
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} style={{
            padding: '8px 16px', border: '1px solid', borderRadius: 20, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s',
            background: filter === cat ? '#E8526A' : 'white',
            color: filter === cat ? 'white' : '#6B6B8A',
            borderColor: filter === cat ? '#E8526A' : '#D8D5E8'
          }}>{cat === 'Sale' ? '🔥 Sale' : cat}</button>
        ))}
      </div>

      {loading
        ? <GridSkeleton />
        : filtered.length === 0
          ? <div style={{ textAlign: 'center', padding: '80px 32px', color: '#6B6B8A' }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
              <p style={{ fontSize: 18 }}>No products found for "<strong>{search}</strong>"</p>
            </div>
          : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, padding: '0 32px 32px' }}>
              {filtered.map(p => (
                <div key={p.id} style={{ position: 'relative' }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
      }
    </div>
  )
}
