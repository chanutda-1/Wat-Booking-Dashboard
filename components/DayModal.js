// components/DayModal.js
import { SALAS, TH_DAYS, TH_MONTHS_SHORT } from '../lib/constants'

export default function DayModal({ ds, dayBookings, onClose, onDelete }) {
  if (!ds) return null

  const d = new Date(ds + 'T00:00:00')
  const dateLabel = `${TH_DAYS[d.getDay()]}ที่ ${d.getDate()} ${TH_MONTHS_SHORT[d.getMonth()]} ${d.getFullYear() + 543}`

  return (
    <div className={`overlay ${ds ? 'open' : ''}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">📅 {dateLabel}</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {dayBookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px 0', color: '#aaa', fontSize: 14 }}>
            ไม่มีการจองวันนี้
          </div>
        ) : (
          dayBookings.map((b) => {
            const sala = SALAS.find((s) => s.id === b.salaId)
            return (
              <div key={b.id} className={`event-row type-${b.type === 'บุญ' ? 'bun' : 'sop'}`}
                style={{ marginBottom: 10 }}>
                <button className="event-del" onClick={() => { onDelete(b.id); }} title="ลบ">✕</button>
                <div className="event-title">
                  {b.type === 'บุญ' ? '🙏' : '⚰️'} {b.host}
                </div>
                <div className="event-meta" style={{ marginTop: 4 }}>
                  <span>🏛️ {sala?.name}</span>
                  <span>🕐 {b.timeStart}–{b.timeEnd}</span>
                </div>
                <div className="event-meta">
                  <span>📞 {b.phone}</span>
                  <span>✍️ {b.staff}</span>
                </div>
                {b.note && <div className="event-meta">📝 {b.note}</div>}
                <div style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>
                  {b.dateStart === b.dateEnd ? 'วันเดียว' : `${b.dateStart} – ${b.dateEnd}`}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
