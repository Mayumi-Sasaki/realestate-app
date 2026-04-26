import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'

// ダミーの物件データ
const DUMMY_PROPERTIES = [
  { id: 1, name: 'サンシャイン渋谷', rent: 120000, area: '東京都渋谷区', rooms: '1LDK', floor: 5 },
  { id: 2, name: 'グリーンヒルズ新宿', rent: 95000, area: '東京都新宿区', rooms: '1K', floor: 3 },
  { id: 3, name: 'パークハイム目黒', rent: 180000, area: '東京都目黒区', rooms: '2LDK', floor: 8 },
  { id: 4, name: 'ラ・ヴィータ品川', rent: 145000, area: '東京都品川区', rooms: '1LDK', floor: 10 },
  { id: 5, name: 'コスモス横浜', rent: 85000, area: '神奈川県横浜市', rooms: '1K', floor: 2 },
  { id: 6, name: 'リバーサイド江東', rent: 110000, area: '東京都江東区', rooms: '2DK', floor: 4 },
]

export default function Properties() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>不動産管理アプリ</h1>
        <div style={styles.headerRight}>
          <span style={styles.email}>{user?.email}</span>
          <button onClick={handleSignOut} style={styles.logoutButton}>
            ログアウト
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <h2 style={styles.sectionTitle}>物件一覧</h2>
        <p style={styles.count}>{DUMMY_PROPERTIES.length}件の物件が見つかりました</p>

        <div style={styles.grid}>
          {DUMMY_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: '16px 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#fff',
    fontSize: '20px',
    fontWeight: 'bold',
    margin: 0,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  email: {
    color: '#dbeafe',
    fontSize: '14px',
  },
  logoutButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.5)',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  main: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '32px 16px',
  },
  sectionTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: '4px',
  },
  count: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '24px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },
}
