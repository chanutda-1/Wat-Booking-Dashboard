// components/Calendar.js
import { useState } from 'react'
import { bookingsOnDate, TH_MONTHS, TH_DAYS } from '../lib/constants'

export default function Calendar({ bookings, onDayClick }) {
  const today = new Date()
  const [year, setYear]   = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  function changeMonth(dir) {
    let m = month + dir
    let y = year
    if (m > 11) { m = 0; y++ }
    if (m < 0)  { m = 11; y-- }
    setMonth(m); setYear(y)
  }

  const first    = new Date(year, month, 1)
  const last     = new Date(year, month + 1, 0)
  const startDow = first.getDay()
  const todayStr = today.toISOString().slice(0, 10)

  const cells = []

  // days from previous month
  for (let i = 0; i < startDow; i++) {
    const d = new Date(year, month, 1 - startDow + i)
    cells.push({ date: d, ds: d.toISOString().slice(0,10), otherMonth: true })
  }
  // days of this month
  for (let d = 1; d <= last.getDate(); d++) {
    const date = new Date(year, month, d)
    cells.push({ date, ds: date.toISOString().slice(0,10), otherMonth: false })
  }

  return (
    <div>
      <div className="cal-nav">
        <button className="cal-nav-btn" onClick={() => changeMonth(-1)}>‹</button>
        <span className="cal-month">{TH_MONTHS[month]} {year + 543}</span>
        <button className="cal-nav-btn" onClick={() => changeMonth(1)}>›</button>
      </div>

      <div className="cal-grid" style={{ marginBottom: 4 }}>
        {TH_DAYS.map((d) => <div key={d} className="cal-dow">{d}</div>)}
      </div>

      <div className="cal-grid">
        {cells.map(({ date, ds, otherMonth }) => {
          const dayBookings = bookingsOnDate(bookings, ds)
          const isToday = ds === todayStr
          return (
            <div
              key={ds}
              className={`cal-day${otherMonth ? ' other-month' : ''}${isToday ? ' today' : ''}`}
              onClick={() => onDayClick(ds, dayBookings)}
            >
              <div className="cal-day-num">{date.getDate()}</div>
              {dayBookings.slice(0, 3).map((b) => (
                <span key={b.id} className={`event-dot ${b.type === 'บุญ' ? 'dot-bun' : 'dot-sop'}`}>
                  {b.host.slice(0, 7)}
                </span>
              ))}
              {dayBookings.length > 3 && (
                <span style={{ fontSize: 9, color: '#aaa', paddingLeft: 3 }}>+{dayBookings.length - 3}</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
