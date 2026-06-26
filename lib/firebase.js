// lib/firebase.js
// lib/firebase.js
import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCYvXeTZhKDhQX265uYg--X5gCxBj857jA",
  authDomain: "watbooking-1c2c0.firebaseapp.com",
  projectId: "watbooking-1c2c0",
  storageBucket: "watbooking-1c2c0.firebasestorage.app",
  messagingSenderId: "998926542321",
  appId: "1:998926542321:web:2006c110d57a4dc71d5050",
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
export const db = getFirestore(app)