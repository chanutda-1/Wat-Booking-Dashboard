// components/Stats.js
import { bookingsOnDate, todayStr } from '../lib/constants'

export default function Stats({ bookings }) {
  const ds = todayStr()
  const todayB = bookingsOnDate(bookings, ds)
  const busySalas = new Set(todayB.map((b) => b.salaId)).size
  const bunCount  = todayB.filter((b) => b.type === 'บุญ').length
  const sopCount  = todayB.filter((b) => b.type === 'ศพ').length

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">ศาลาทั้งหมด</div>
        <div className="stat-val val-blue">8</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">ติดจองวันนี้</div>
        <div className={`stat-val ${busySalas > 0 ? 'val-amber' : 'val-green'}`}>{busySalas}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">งานบุญวันนี้</div>
        <div className="stat-val val-green">{bunCount}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">งานศพวันนี้</div>
        <div className="stat-val val-red">{sopCount}</div>
      </div>
    </div>
  )
}
