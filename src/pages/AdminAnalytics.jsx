import { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { dauData, channelData, featureScorecard, purchaseFunnel } from '../data/mockData'

const KPI = ({ label, value, change, icon }) => (
  <div style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 20 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
      <div style={{ fontSize: 13, color: '#6B6B8A', fontWeight: 500 }}>{label}</div>
      <span style={{ fontSize: 24 }}>{icon}</span>
    </div>
    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700, color: '#1A1A2E' }}>{value}</div>
    <div style={{ fontSize: 13, marginTop: 6, fontWeight: 600, color: '#2ECC8B' }}>{change}</div>
  </div>
)

const Card = ({ title, sub, children }) => (
  <div style={{ background: 'white', border: '1px solid #ECEAF2', borderRadius: 16, padding: 24 }}>
    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1A1A2E', marginBottom: 4, fontFamily: 'DM Sans, sans-serif' }}>{title}</h3>
    {sub && <p style={{ fontSize: 13, color: '#9999B8', marginBottom: 20 }}>{sub}</p>}
    {children}
  </div>
)

export default function AdminAnalytics() {
  const [period, setPeriod] = useState('30d')

  return (
    <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontFamily: 'Playfair Display, serif' }}>Admin Analytics</h1>
        <div style={{ display: 'flex', gap: 4, background: '#F7F6F4', borderRadius: 10, padding: 4 }}>
          {['7d', '30d', '90d'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '6px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
              cursor: 'pointer', border: 'none', fontFamily: 'DM Sans, sans-serif',
              background: period === p ? 'white' : 'transparent',
              color: period === p ? '#E8526A' : '#6B6B8A',
              boxShadow: period === p ? '0 2px 8px rgba(0,0,0,0.08)' : 'none'
            }}>{p.toUpperCase()}</button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        <KPI label="Total Revenue" value="₹84L" change="↑ +22% vs prev" icon="💰" />
        <KPI label="Active Users" value="2.4M" change="↑ +18% growth" icon="👥" />
        <KPI label="AI Feature Adoption" value="68%" change="↑ +14% this month" icon="🧠" />
        <KPI label="NPS Score" value="74" change="↑ +9 points" icon="⭐" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <Card title="Daily Active Users" sub="Platform-wide unique sessions per week (K)">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dauData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EEF6" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} tickFormatter={v => v + 'K'} />
              <Tooltip formatter={v => [v + 'K', 'DAU']} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Line type="monotone" dataKey="users" stroke="#E8526A" strokeWidth={2.5} dot={{ fill: '#E8526A', r: 4 }} fill="rgba(232,82,106,0.06)" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Revenue by Channel" sub="Organic, AI-nudge, paid, referral breakdown">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={channelData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={3} dataKey="value">
                {channelData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v, name) => [v + '%', name]} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Legend iconType="circle" iconSize={10} formatter={(v) => <span style={{ fontSize: 13, color: '#6B6B8A' }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <Card title="Feature Performance Scorecard" sub="Lift attributed per AI feature vs baseline (%)">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={featureScorecard} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EEF6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#9999B8' }} axisLine={false} tickLine={false} tickFormatter={v => '+' + v + '%'} />
              <YAxis type="category" dataKey="feature" tick={{ fontSize: 12, fill: '#6B6B8A' }} axisLine={false} tickLine={false} width={130} />
              <Tooltip formatter={v => ['+' + v + '%', 'Conversion Lift']} contentStyle={{ borderRadius: 10, border: '1px solid #ECEAF2', fontSize: 13 }} />
              <Bar dataKey="lift" radius={[0, 6, 6, 0]}>
                {featureScorecard.map((_, i) => <Cell key={i} fill={['#7B6FE8', '#E8526A', '#2ECC8B', '#D4A853', '#F09090'][i % 5]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Purchase Funnel Analysis" sub="Drop-off at each stage of the customer funnel">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '8px 0' }}>
            {purchaseFunnel.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 13, color: '#6B6B8A', width: 130, flexShrink: 0 }}>{item.label}</div>
                <div style={{ flex: 1, background: '#F7F6F4', borderRadius: 6, height: 32, overflow: 'hidden', position: 'relative' }}>
                  <div style={{
                    height: '100%', width: `${item.pct}%`,
                    background: `hsl(350, ${80 - i * 10}%, ${45 + i * 5}%)`,
                    borderRadius: 6, display: 'flex', alignItems: 'center', paddingLeft: 10,
                    fontSize: 12, fontWeight: 700, color: 'white', transition: 'width 1s ease'
                  }}>{item.pct}%</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A2E', width: 45, textAlign: 'right' }}>{item.pct}%</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Summary Table */}
      <Card title="AI Feature Impact Summary" sub="Consolidated view of all optimization initiatives">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ECEAF2' }}>
              {['Feature', 'Status', 'Users Impacted', 'Conversion Lift', 'Revenue Attr.', 'ROI'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 12, fontWeight: 600, color: '#9999B8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { feature: '🧠 AI Size Recommender', status: 'Live', users: '1.8M', lift: '+18%', rev: '₹18L', roi: '4.2x' },
              { feature: '🛒 Cart Recovery System', status: 'Live', users: '980K', lift: '+24%', rev: '₹24L', roi: '5.1x' },
              { feature: '❤️ Wishlist Predictor', status: 'Live', users: '1.2M', lift: '+35%', rev: '₹14L', roi: '6.8x' },
              { feature: '🎯 Personalization Engine', status: 'Beta', users: '450K', lift: '+28%', rev: '₹22L', roi: '3.9x' },
              { feature: '⚡ FOMO Triggers', status: 'Live', users: '2.1M', lift: '+19%', rev: '₹9L', roi: '7.2x' },
            ].map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #F7F6F4' }}>
                <td style={{ padding: '12px', fontWeight: 600, color: '#1A1A2E' }}>{row.feature}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600, background: row.status === 'Live' ? '#E8FAF3' : '#FBF5E8', color: row.status === 'Live' ? '#2ECC8B' : '#D4A853' }}>
                    {row.status === 'Live' ? '● ' : '◎ '}{row.status}
                  </span>
                </td>
                <td style={{ padding: '12px', color: '#6B6B8A' }}>{row.users}</td>
                <td style={{ padding: '12px', color: '#2ECC8B', fontWeight: 700 }}>{row.lift}</td>
                <td style={{ padding: '12px', fontWeight: 600 }}>{row.rev}</td>
                <td style={{ padding: '12px', color: '#E8526A', fontWeight: 700 }}>{row.roi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
