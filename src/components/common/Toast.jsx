import { useApp } from '../../context/AppContext'

const icons = { success: '✅', info: 'ℹ️', warning: '⚡', error: '❌' }
const colors = { success: '#2ECC8B', info: '#E8526A', warning: '#D4A853', error: '#E24B4A' }

export default function ToastContainer() {
  const { toasts } = useApp()
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: '#1A1A2E', color: 'white', padding: '12px 20px', borderRadius: 12,
          fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10,
          maxWidth: 320, boxShadow: '0 8px 40px rgba(26,26,46,0.2)',
          borderLeft: `4px solid ${colors[t.type]}`,
          animation: 'slideIn 0.3s ease'
        }}>
          <span>{icons[t.type]}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}
