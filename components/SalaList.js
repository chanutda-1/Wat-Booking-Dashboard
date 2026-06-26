// components/SalaList.js
import { SALAS, bookingsOnDateSala, todayStr } from '../lib/constants'

export default function SalaList({ bookings, onBook, onDelete }) {
  const ds = todayStr()

  return (
    <div className="sala-grid">
      {SALAS.map((sala) => {
        const evts = bookingsOnDateSala(bookings, ds, sala.id)
        const busy = evts.length > 0

        return (
          <div key={sala.id} className="sala-card">
            <div className="sala-head">
              <div>
                <div className="sala-name">{sala.name}</div>
                <div className="sala-cap">{sala.cap}</div>
              </div>
              <span className={`badge ${busy ? 'b-busy' : 'b-free'}`}>
                {busy ? 'ติดจอง' : 'ว่าง'}
              </span>
            </div>

            <div className="sala-body">
              {evts.length === 0 ? (
                <div className="no-event">ว่างวันนี้</div>
              ) : (
                evts.map((b) => (
                  <div key={b.id} className={`event-row type-${b.type === 'บุญ' ? 'bun' : 'sop'}`}>
                    <button className="event-del" onClick={() => onDelete(b.id)} title="ลบ">✕</button>
                    <div className="event-title">
                      {b.type === 'บุญ' ? '🙏' : '⚰️'} {b.host}
                    </div>
                    <div className="event-meta">
                      <span>🕐 {b.timeStart}–{b.timeEnd}</span>
                      <span>📞 {b.phone}</span>
                    </div>
                    <div className="event-meta">
                      <span>✍️ สัปเหร่อ: {b.staff}</span>
                    </div>
                    {b.note && <div className="event-meta">📝 {b.note}</div>}
                  </div>
                ))
              )}
              <button className="book-sala-btn" onClick={() => onBook(sala.id)}>
                + จองศาลานี้
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
