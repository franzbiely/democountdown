'use client'

import { useState, useEffect } from 'react'
import { Countdown } from './components/Countdown'

const DEFAULT_TIME = 300 // 5 minutes in seconds

export default function Home() {
  const [initialTime, setInitialTime] = useState(DEFAULT_TIME)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load saved time from localStorage on mount
  useEffect(() => {
    const savedTime = localStorage.getItem('ryori-countdown-time')
    if (savedTime) {
      const parsedTime = parseInt(savedTime, 10)
      if (!isNaN(parsedTime) && parsedTime > 0) {
        setInitialTime(parsedTime)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save time to localStorage whenever it changes
  const handleTimeChange = (newTime: number) => {
    localStorage.setItem('ryori-countdown-time', newTime.toString())
  }

  // Show loading state while checking localStorage
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-2xl font-semibold animate-pulse">
          Loading...
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen">
      <Countdown 
        initialTime={initialTime} 
        onTimeChange={handleTimeChange}
      />
    </main>
  )
}
