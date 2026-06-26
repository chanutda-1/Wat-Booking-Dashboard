// pages/index.js
import { useState } from 'react'
import Head from 'next/head'
import Stats       from '../components/Stats'
import Calendar    from '../components/Calendar'
import SalaList    from '../components/SalaList'
import BookingForm from '../components/BookingForm'
import DayModal    from '../components/DayModal'
import { useBookings } from '../lib/useBookings'

const TABS = [
  { key: 'cal',  label: '📅 ปฏิทิน' },
  { key: 'sala', label: '🏛️ ศาลา'   },
  { key: 'add',  label: '✍️ บันทึกงาน' },
]

export default function Home() {
  const { bookings, loading, addBooking, removeBooking } = useBookings()
  const [tab,           setTab]           = useState('cal')
  const [modalDay,      setModalDay]      = useState(null)
  const [modalBookings, setModalBookings] = useState([])
  const [defaultSala,   setDefaultSala]   = useState(1)

  function openDay(ds, dayBookings) {
    setModalDay(ds)
    setModalBookings(dayBookings)
  }

  function closeModal() { setModalDay(null) }

  async function handleDelete(id) {
    if (!confirm('ต้องการลบการจองนี้หรือไม่?')) return
    await removeBooking(id)
    setModalBookings((prev) => prev.filter((b) => b.id !== id))
  }

  function handleBookSala(salaId) {
    setDefaultSala(salaId)
    setTab('add')
  }

  return (
    <>
      <Head>
        <title>ระบบจองศาลาวัด</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600&display=swap" rel="stylesheet" />
      </Head>

      {/* Topbar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-title">
            ⛩️ ระบบจองศาลาวัด
          </div>
          <button className="add-btn" onClick={() => setTab('add')}>+ เพิ่มการจอง</button>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 16, paddingBottom: 40 }}>

        {/* Stats */}
        {loading ? (
          <div className="loading">กำลังโหลด...</div>
        ) : (
          <Stats bookings={bookings} />
        )}

        {/* Tabs */}
        <div className="tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`tab-btn ${tab === t.key ? 'active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Views */}
        {loading ? null : (
          <>
            {tab === 'cal' && (
              <Calendar bookings={bookings} onDayClick={openDay} />
            )}
            {tab === 'sala' && (
              <SalaList
                bookings={bookings}
                onBook={handleBookSala}
                onDelete={handleDelete}
              />
            )}
            {tab === 'add' && (
              <BookingForm
                bookings={bookings}
                defaultSalaId={defaultSala}
                onSave={addBooking}
              />
            )}
          </>
        )}
      </div>

      {/* Day detail modal */}
      <DayModal
        ds={modalDay}
        dayBookings={modalBookings}
        onClose={closeModal}
        onDelete={handleDelete}
      />
    </>
  )
}
