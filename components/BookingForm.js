// components/BookingForm.js
import { useState, useEffect } from 'react'
import { SALAS, checkConflict } from '../lib/constants'

const today = new Date().toISOString().slice(0, 10)

export default function BookingForm({ bookings, defaultSalaId, onSave }) {
  const [type,      setType]      = useState('บุญ')
  const [host,      setHost]      = useState('')
  const [phone,     setPhone]     = useState('')
  const [staff,     setStaff]     = useState('')
  const [salaId,    setSalaId]    = useState(defaultSalaId || 1)
  const [dateStart, setDateStart] = useState(today)
  const [dateEnd,   setDateEnd]   = useState(today)
  const [timeStart, setTimeStart] = useState('08:00')
  const [timeEnd,   setTimeEnd]   = useState('17:00')
  const [note,      setNote]      = useState('')
  const [saving,    setSaving]    = useState(false)
  const [success,   setSuccess]   = useState(false)

  useEffect(() => {
    if (defaultSalaId) setSalaId(defaultSalaId)
  }, [defaultSalaId])

  const conflicts = checkConflict(bookings, Number(salaId), dateStart, dateEnd)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!host.trim() || !staff.trim()) return alert('กรุณากรอกชื่อเจ้าภาพและสัปเหร่อ')
    if (dateStart > dateEnd) return alert('วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น')
    setSaving(true)
    await onSave({ type, host, phone, staff, salaId: Number(salaId), dateStart, dateEnd, timeStart, timeEnd, note })
    setSaving(false)
    setSuccess(true)
    setHost(''); setPhone(''); setNote('')
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="form-panel">
      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          {/* ประเภทงาน */}
          <div className="form-full">
            <label className="flabel">ประเภทงาน</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button"
                className={`type-btn ${type === 'บุญ' ? 'active-bun' : ''}`}
                onClick={() => setType('บุญ')}>🙏 งานบุญ</button>
              <button type="button"
                className={`type-btn ${type === 'ศพ' ? 'active-sop' : ''}`}
                onClick={() => setType('ศพ')}>⚰️ งานศพ</button>
            </div>
          </div>

          {/* ชื่อเจ้าภาพ */}
          <div className="form-full">
            <label className="flabel">ชื่อเจ้าภาพ / ชื่องาน *</label>
            <input className="fcontrol" value={host} onChange={e => setHost(e.target.value)}
              placeholder="เช่น ครอบครัวสมใจ, งานทอดกฐิน" required />
          </div>

          {/* เบอร์ */}
          <div>
            <label className="flabel">เบอร์ติดต่อเจ้าภาพ</label>
            <input className="fcontrol" type="tel" value={phone} onChange={e => setPhone(e.target.value)}
              placeholder="0812345678" />
          </div>

          {/* สัปเหร่อ */}
          <div>
            <label className="flabel">ผู้บันทึก (สัปเหร่อ) *</label>
            <input className="fcontrol" value={staff} onChange={e => setStaff(e.target.value)}
              placeholder="ชื่อสัปเหร่อ" required />
          </div>

          {/* ศาลา */}
          <div>
            <label className="flabel">ศาลา</label>
            <select className="fcontrol" value={salaId} onChange={e => setSalaId(e.target.value)}>
              {SALAS.map(s => <option key={s.id} value={s.id}>{s.name} ({s.cap})</option>)}
            </select>
          </div>

          {/* วัน */}
          <div>
            <label className="flabel">วันเริ่มงาน</label>
            <input className="fcontrol" type="date" value={dateStart}
              onChange={e => setDateStart(e.target.value)} />
          </div>

          <div>
            <label className="flabel">วันสิ้นสุดงาน</label>
            <input className="fcontrol" type="date" value={dateEnd}
              onChange={e => setDateEnd(e.target.value)} />
          </div>

          {/* เวลา */}
          <div>
            <label className="flabel">เวลาเริ่ม</label>
            <input className="fcontrol" type="time" value={timeStart}
              onChange={e => setTimeStart(e.target.value)} />
          </div>

          <div>
            <label className="flabel">เวลาสิ้นสุด</label>
            <input className="fcontrol" type="time" value={timeEnd}
              onChange={e => setTimeEnd(e.target.value)} />
          </div>

          {/* หมายเหตุ */}
          <div className="form-full">
            <label className="flabel">หมายเหตุ</label>
            <textarea className="fcontrol" rows={2} value={note} onChange={e => setNote(e.target.value)}
              placeholder="เช่น จำนวนผู้มาร่วมงาน อุปกรณ์ที่ต้องการ" />
          </div>
        </div>

        {/* แจ้งเตือนทับซ้อน */}
        {conflicts.length > 0 && (
          <div className="warn-box" style={{ marginTop: 10 }}>
            ⚠️ ศาลานี้มีการจองทับซ้อน: {conflicts.map(b => b.host).join(', ')}
          </div>
        )}

        {success && (
          <div className="success-box">✅ บันทึกการจองสำเร็จแล้ว!</div>
        )}

        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'กำลังบันทึก...' : 'ยืนยันการจอง'}
          </button>
          <button type="reset" className="btn" onClick={() => { setHost(''); setPhone(''); setNote('') }}>
            ล้างฟอร์ม
          </button>
        </div>
      </form>
    </div>
  )
}
