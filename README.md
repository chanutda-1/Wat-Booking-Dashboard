# ระบบจองศาลาวัด

Next.js + Firebase Firestore — ไม่มี backend แยก ข้อมูลซิงค์ทุกเครื่องแบบ realtime

---

## โครงสร้างโปรเจกต์

```
wat-booking/
├── components/
│   ├── BookingForm.js   ฟอร์มบันทึกงาน
│   ├── Calendar.js      ปฏิทินรายเดือน
│   ├── DayModal.js      popup รายละเอียดวัน
│   ├── SalaList.js      การ์ดสถานะศาลา
│   └── Stats.js         การ์ดสถิติ
├── lib/
│   ├── constants.js     ข้อมูลศาลา + helper functions
│   ├── firebase.js      Firebase config
│   └── useBookings.js   React hook ดึงข้อมูล Firestore
├── pages/
│   ├── _app.js
│   └── index.js         หน้าหลัก
├── styles/
│   └── globals.css
├── .env.local.example   ตัวอย่าง environment variables
└── README.md
```

---

## ขั้นตอนตั้งค่า Firebase (ทำครั้งเดียว)

### 1. สร้าง Firebase Project
1. ไปที่ https://console.firebase.google.com
2. กด "Add project" → ตั้งชื่อ เช่น `wat-booking`
3. ปิด Google Analytics ได้ (ไม่จำเป็น) → กด "Create project"

### 2. สร้าง Firestore Database
1. เมนูซ้าย → "Firestore Database" → "Create database"
2. เลือก "Start in test mode" (แก้ security rules ทีหลัง)
3. เลือก region ใกล้สุด เช่น `asia-southeast1` (สิงคโปร์)

### 3. ลงทะเบียน Web App
1. Project Overview → กด "</>" (Web)
2. ตั้งชื่อ App → กด "Register app"
3. **Copy firebaseConfig ที่ได้ไว้**

### 4. ใส่ค่า Config ในโปรเจกต์
```bash
cp .env.local.example .env.local
```
แล้วแก้ค่าใน `.env.local` ด้วยค่าจาก Firebase Console:
```
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=wat-booking.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=wat-booking
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=wat-booking.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## รัน Local

```bash
npm install
npm run dev
```
เปิด http://localhost:3000

---

## Deploy บน Vercel (ฟรี)

```bash
npm install -g vercel
vercel
```

หรือ push ขึ้น GitHub แล้ว import ที่ https://vercel.com/new

**อย่าลืมใส่ Environment Variables ใน Vercel Dashboard ด้วย**
Settings → Environment Variables → ใส่ค่าเดียวกับ .env.local

---

## Firestore Security Rules (ตั้งก่อน production)

ไปที่ Firestore → Rules แล้วแก้เป็น:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bookings/{docId} {
      // อ่านและเขียนได้ทุกคน (เหมาะสำหรับใช้ภายในทีม)
      allow read, write: if true;
    }
  }
}
```

ถ้าต้องการล็อกกินด้วย Firebase Auth ในอนาคต ค่อยแก้ rules ทีหลัง

---

## แก้ชื่อศาลา

แก้ได้ที่ `lib/constants.js` → array `SALAS`

```js
export const SALAS = [
  { id: 1, name: 'ศาลาหลวง', cap: '500 คน' },
  // แก้ชื่อ/จำนวนได้เลย
]
```
