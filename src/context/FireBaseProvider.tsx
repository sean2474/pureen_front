'use client'

import { ReactNode, useEffect } from 'react'
import { getAnalytics, logEvent } from 'firebase/analytics'
import { app } from '@/lib/firebase'

const initializeFirebase = () => {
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
