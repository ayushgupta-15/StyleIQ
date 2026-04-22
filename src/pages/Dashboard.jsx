import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { conversionTrend, revenueLiftData, wishlistFunnelData, returnRateData, kpiData } from '../data/mockData'

const KPICard = ({ label, value, change, up, icon }) => (
  <div style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 20 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
      <div style={{ fontSize: 13, color: '#6B6B8A', fontWeight: 500 }}>{label}</div>
      <span style={{ fontSize: 24 }}>{icon}</span>
    </div>
    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700, color: '#1A1A2E' }}>{value}</div>
    <div style={{ fontSize: 13, marginTop: 6, fontWeight: 600, color: up ? '#2ECC8B' : '#E8526A' }}>{change}</div>
  </div>
)

const ChartCard = ({ title, sub, children }) => (
  <div style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 24 }}>
    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1A1A2E', marginBottom: sub ? 4 : 20, fontFamily: 'DM Sans, sans-serif' }}>{title}</h3>
    {sub && <p style={{ fontSize: 13, color: '#9999B8', marginBottom: 20 }}>{sub}</p>}
    {children}
  </div>
)

const COLORS = ['#E8526A', '#D4A853', '#2ECC8B', '#7B6FE8', '#F09090']

export default function Dashboard() {
  return (
    <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 30, marginBottom: 4 }}>Performance Dashboard</h1>
        <p style={{ color: '#6B6B8A', fontSize: 15 }}>Real-time metrics for StyleIQ platform • Updated just now</p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        <KPICard label="Conversion Rate" value="4.8%" change="↑ +1.2% from last week" up icon="📈" />
        <KPICard label="Cart Abandonment" value="62%" change="↓ -8% improved" up icon="🛒" />
        <KPICard label="Return Rate" value="11%" change="↓ -7% this month" up icon="↩️" />
        <KPICard label="Avg Session Time" value="7.4m" change="↑ +2.1m increase" up icon="⏱️" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <ChartCard title="Conversion Rate" sub="Last 7 Days — daily trend">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={conversionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EEF6" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} domain={[2.5, 5.5]} />
              <Tooltip formatter={v => [v + '%', 'Conversion']} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Line type="monotone" dataKey="rate" stroke="#E8526A" strokeWidth={2.5} dot={{ fill: '#E8526A', r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Lift from AI Features" sub="This Month — ₹ in Lakhs">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueLiftData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EEF6" />
              <XAxis dataKey="feature" tick={{ fontSize: 11, fill: '#9999B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} tickFormatter={v => '₹' + v + 'L'} />
              <Tooltip formatter={v => ['₹' + v + 'L', 'Revenue Lift']} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Bar dataKey="lift" radius={[6, 6, 0, 0]}>
                {revenueLiftData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 32 }}>
        <ChartCard title="Wishlist → Purchase Funnel" sub="Weekly conversion funnel">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={wishlistFunnelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EEF6" />
              <XAxis dataKey="stage" tick={{ fontSize: 11, fill: '#9999B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} tickFormatter={v => (v/1000).toFixed(0)+'K'} />
              <Tooltip formatter={v => [v.toLocaleString(), 'Users']} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Bar dataKey="users" radius={[6, 6, 0, 0]}>
                {wishlistFunnelData.map((_, i) => <Cell key={i} fill={`rgba(232,82,106,${1 - i * 0.15})`} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Return Rate by Category" sub="Monthly average (%)">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={returnRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EEF6" />
              <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#9999B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} />
              <Tooltip formatter={v => [v + '%', 'Return Rate']} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Bar dataKey="rate" radius={[6, 6, 0, 0]} fill="rgba(232,82,106,0.2)" stroke="#E8526A" strokeWidth={2} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* PM Case Study */}
      <div style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #3A2A5C 100%)', borderRadius: 16, padding: '60px 40px', color: 'white' }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#E8526A', marginBottom: 12 }}>PM Case Study</div>
        <h2 style={{ fontSize: 32, fontWeight: 700, color: 'white', marginBottom: 36 }}>Conversion Optimization at Scale</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
          {[
            { title: '📌 Problem', color: '#F59E0B', text: 'High cart abandonment (70%+) and return rates (30%) were costing the platform millions and degrading customer lifetime value.' },
            { title: '💡 Solution', color: '#F5B8C1', text: 'Designed and shipped an AI-driven conversion optimization system — Size AI, cart recovery flows, wishlist predictor, and personalization engine.' },
            { title: '📈 Impact', color: '#2ECC8B', text: 'Deployed to 2M+ users over 90 days. Statistically significant uplift via holdout group A/B testing across all primary KPIs.' },
          ].map(b => (
            <div key={b.title} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: 22 }}>
              <h4 style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10, color: b.color, fontFamily: 'DM Sans, sans-serif' }}>{b.title}</h4>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>{b.text}</p>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[{ val: '+28%', lbl: 'Conversion Uplift' }, { val: '-18%', lbl: 'Return Reduction' }, { val: '+32%', lbl: 'Engagement Growth' }].map(s => (
            <div key={s.lbl} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, fontWeight: 700, color: '#E8526A' }}>{s.val}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
