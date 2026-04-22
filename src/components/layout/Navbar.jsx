import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Browse' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/admin', label: 'Analytics' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const { cartCount, wishlist } = useApp()

  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid #ECEAF2', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Brand */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #E8526A, #C23A52)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Playfair Display, serif', fontSize: 14, fontWeight: 700 }}>S</div>
        <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>Style<span style={{ color: '#E8526A' }}>IQ</span></span>
      </Link>

      {/* Links */}
      <div style={{ display: 'flex', gap: 4 }}>
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} style={{
            padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none',
            color: pathname === link.to ? '#E8526A' : '#6B6B8A',
            background: pathname === link.to ? '#FDF0F2' : 'transparent',
            transition: 'all 0.2s'
          }}>{link.label}</Link>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Link to="/wishlist" style={{ position: 'relative', textDecoration: 'none' }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid #ECEAF2', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🤍</div>
          {wishlist.size > 0 && <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: '#E8526A', borderRadius: '50%', border: '2px solid white' }} />}
        </Link>
        <Link to="/cart" style={{ position: 'relative', textDecoration: 'none' }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid #ECEAF2', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛒</div>
          {cartCount > 0 && <div style={{ position: 'absolute', top: -4, right: -4, width: 18, height: 18, background: '#E8526A', borderRadius: '50%', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: 'white' }}>{cartCount}</div>}
        </Link>
        <Link to="/products">
          <button style={{ background: '#E8526A', color: 'white', border: 'none', padding: '10px 20px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>Shop Now</button>
        </Link>
      </div>
    </nav>
  )
}
