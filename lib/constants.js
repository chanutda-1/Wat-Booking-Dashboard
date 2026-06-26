// lib/constants.js

export const SALAS = [
  { id: 1, name: 'ศาลาหลวง',         cap: '500 คน' },
  { id: 2, name: 'ศาลาใหญ่',          cap: '300 คน' },
  { id: 3, name: 'ศาลากลาง',         cap: '200 คน' },
  { id: 4, name: 'ศาลาน้อย',          cap: '100 คน' },
  { id: 5, name: 'ศาลาท่าน้ำ',        cap: '150 คน' },
  { id: 6, name: 'ศาลาเก่า',          cap: '80 คน'  },
  { id: 7, name: 'ศาลาสวด',           cap: '120 คน' },
  { id: 8, name: 'ศาลาอเนกประสงค์', cap: '250 คน' },
]

export function dateStr(d) {
  return d.toISOString().slice(0, 10)
}

export function todayStr() {
  return dateStr(new Date())
}

export function bookingsOnDate(bookings, ds) {
  return bookings.filter((b) => b.dateStart <= ds && b.dateEnd >= ds)
}

export function bookingsOnDateSala(bookings, ds, salaId) {
  return bookings.filter(
    (b) => b.salaId === salaId && b.dateStart <= ds && b.dateEnd >= ds
  )
}

export function checkConflict(bookings, salaId, ds, de, skipId = null) {
  return bookings.filter(
    (b) =>
      b.id !== skipId &&
      b.salaId === salaId &&
      b.dateStart <= de &&
      b.dateEnd >= ds
  )
}

export const TH_MONTHS = [
  'มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน',
  'กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม',
]

export const TH_MONTHS_SHORT = [
  'ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.',
  'ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.',
]

export const TH_DAYS = ['อา','จ','อ','พ','พฤ','ศ','ส']
