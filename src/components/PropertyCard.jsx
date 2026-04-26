// 物件情報を表示するカードコンポーネント
export default function PropertyCard({ property }) {
  const { name, rent, area, rooms, floor } = property

  return (
    <div style={styles.card}>
      <div style={styles.badge}>{rooms}</div>
      <h3 style={styles.name}>{name}</h3>
      <p style={styles.area}>📍 {area}</p>
      <p style={styles.floor}>{floor}階</p>
      <div style={styles.divider} />
      <p style={styles.rentLabel}>月額家賃</p>
      <p style={styles.rent}>¥{rent.toLocaleString()}</p>
    </div>
  )
}

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    transition: 'box-shadow 0.2s',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    fontSize: '12px',
    fontWeight: '600',
    padding: '4px 10px',
    borderRadius: '20px',
    width: 'fit-content',
  },
  name: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a1a',
    margin: '4px 0 0',
  },
  area: {
    fontSize: '14px',
    color: '#555',
    margin: 0,
  },
  floor: {
    fontSize: '13px',
    color: '#888',
    margin: 0,
  },
  divider: {
    height: '1px',
    backgroundColor: '#eee',
    margin: '8px 0',
  },
  rentLabel: {
    fontSize: '12px',
    color: '#888',
    margin: 0,
  },
  rent: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#2563eb',
    margin: 0,
  },
}
