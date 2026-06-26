// lib/useBookings.js
// Hook สำหรับดึงและจัดการข้อมูลจาก Firestore แบบ realtime

import { useState, useEffect } from 'react'
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

export function useBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snap) => {
      setBookings(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return () => unsub()
  }, [])

  async function addBooking(data) {
    await addDoc(collection(db, 'bookings'), {
      ...data,
      createdAt: serverTimestamp(),
    })
  }

  async function removeBooking(id) {
    await deleteDoc(doc(db, 'bookings', id))
  }

  return { bookings, loading, addBooking, removeBooking }
}
