import { useNavigate } from 'react-router-dom'

const features = [
  { icon: '🧠', title: 'AI Size Recommendation', desc: 'ML engine analyzes height, weight, body type, and fit preference to recommend your perfect size with 94% accuracy.', tag: '↓ Reduces returns by 18%', tagBg: '#FDF0F2', tagColor: '#E8526A' },
  { icon: '🛒', title: 'Smart Cart Recovery', desc: 'Detects abandonment patterns in real-time and triggers personalized recovery offers with urgency cues at the right moment.', tag: '↑ Cart recovery +24%', tagBg: '#FBF5E8', tagColor: '#B8860B' },
  { icon: '❤️', title: 'Wishlist Purchase Predictor', desc: 'Analyzes wishlist signals and price drops to predict purchase intent and trigger hyper-personalized notifications.', tag: '↑ Wishlist conversion +35%', tagBg: '#E8FAF3', tagColor: '#0F6E56' },
  { icon: '🎯', title: 'Personalized Homepage', desc: 'Every user sees a different homepage. Sneaker lovers see sneakers first. Fashion buyers see trending fits — instantly.', tag: '↑ Avg session +2.4 min', tagBg: '#FDF0F2', tagColor: '#E8526A' },
  { icon: '📊', title: 'Analytics Dashboard', desc: 'Real-time KPIs, funnel analytics, cohort analysis, and revenue attribution — all in a beautiful, actionable dashboard.', tag: 'PM-grade insights', tagBg: '#FBF5E8', tagColor: '#B8860B' },
  { icon: '⚡', title: 'Conversion Optimizer', desc: 'A/B testing framework, FOMO triggers, social proof signals, and dynamic pricing — all orchestrated intelligently.', tag: '↑ Revenue +28%', tagBg: '#E8FAF3', tagColor: '#0F6E56' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div>
      {/* Hero */}
      <div className="hero-gradient hero-pattern" style={{ padding: '80px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(232,82,106,0.15)', border: '1px solid rgba(232,82,106,0.3)', color: '#F5B8C1', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500, marginBottom: 24 }}>
          <span className="pulse-dot" />
          AI-Powered Fashion Platform
        </div>

        <h1 style={{ fontSize: 56, fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 20 }}>
          Fashion meets<br />
          <em style={{ color: '#E8526A', fontStyle: 'normal' }}>Intelligence</em>
        </h1>

        <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.65)', maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.6 }}>
          The next-gen platform that increases conversion, reduces returns, and personalizes every shopper's journey at Myntra-scale.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/products')} style={{ background: '#E8526A', color: 'white', border: 'none', padding: '14px 32px', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#C23A52'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#E8526A'; e.currentTarget.style.transform = 'translateY(0)' }}>
            Explore Collection →
          </button>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '14px 32px', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
            View Dashboard
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 600, margin: '60px auto 0' }}>
          {[
            { val: '+28%', label: 'Conversion Lift' },
            { val: '-18%', label: 'Return Reduction' },
            { val: '+32%', label: 'Engagement Growth' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: 'white' }}>
                <span style={{ color: '#E8526A' }}>{s.val}</span>
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: '80px 32px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#E8526A', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>Core Features</div>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: '#1A1A2E', marginBottom: 48 }}>Built to convert, designed to impress</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {features.map(f => (
            <div key={f.title} className="card-hover" style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: '#FDF0F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: '#1A1A2E', marginBottom: 8, fontFamily: 'DM Sans, sans-serif' }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: '#6B6B8A', lineHeight: 1.6 }}>{f.desc}</p>
              <div style={{ display: 'inline-block', marginTop: 16, fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 6, background: f.tagBg, color: f.tagColor }}>{f.tag}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PM Case Study */}
      <div className="hero-gradient" style={{ padding: '60px 32px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#E8526A', marginBottom: 12 }}>PM Case Study</div>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: 'white', marginBottom: 40 }}>Solving Myntra-scale Problems with AI</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 40 }}>
            {[
              { title: '📌 Problem', color: '#F59E0B', text: 'Fashion e-commerce faces 70%+ cart abandonment, 30% return rates, and low repeat purchase due to poor size confidence and lack of personalization.' },
              { title: '💡 Solution', color: '#F5B8C1', text: 'Built an AI-driven conversion optimization system with size intelligence, behavioral triggers, predictive wishlist analysis, and real-time personalization.' },
              { title: '📈 Impact', color: '#2ECC8B', text: 'Measurable uplift across all key funnel metrics within 90 days of deployment across a 2M+ user cohort on a Myntra-scale platform.' },
            ].map(b => (
              <div key={b.title} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: 24 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, color: b.color, fontFamily: 'DM Sans, sans-serif' }}>{b.title}</h4>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>{b.text}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[{ val: '+28%', lbl: 'Conversion Uplift' }, { val: '-18%', lbl: 'Return Reduction' }, { val: '+32%', lbl: 'Engagement Growth' }].map(s => (
              <div key={s.lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 36, fontWeight: 700, color: '#E8526A' }}>{s.val}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
