'use client'

import { ReactNode, useEffect } from 'react'
import { initializeApp } from 'firebase/app'
import { getAnalytics, logEvent } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: "AIzaSyCiduL0GsZiLRKK9DIMttwX93f0NYqTX0o",
  authDomain: "drpureen.firebaseapp.com",
  projectId: "drpureen",
  storageBucket: "drpureen.firebasestorage.app",
  messagingSenderId: "1076494255775",
  appId: "1:1076494255775:web:dd2c7e72493f1a81e804aa",
  measurementId: "G-ZF6BJ2KHZW"
};

const initializeFirebase = () => {
  const app = initializeApp(firebaseConfig)
  const analytics = getAnalytics(app)
  logEvent(analytics, 'notification_received')
}

const FirebaseProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      initializeFirebase()
    }
  }, [])

  return <>{children}</>
}

export default FirebaseProvider
