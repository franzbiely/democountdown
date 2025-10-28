'use client'

import { useState, useEffect, useCallback } from 'react'
import { SettingsModal } from './SettingsModal'

interface CountdownProps {
  initialTime: number
  onTimeChange: (time: number) => void
}

export function Countdown({ initialTime, onTimeChange }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [displayTime, setDisplayTime] = useState(initialTime)
  const [showControls, setShowControls] = useState(true)

  // Format time for display
  const formatTime = useCallback((seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }, [])

  // Update display time with animation
  useEffect(() => {
    setDisplayTime(timeLeft)
  }, [timeLeft])

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isRunning && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            setIsFinished(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, isPaused, timeLeft])

  // Save to localStorage when time changes
  useEffect(() => {
    onTimeChange(timeLeft)
  }, [timeLeft, onTimeChange])

  // Keyboard shortcut for toggling controls (spacebar)
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space' && !showSettings) {
        event.preventDefault()
        setShowControls(!showControls)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [showControls, showSettings])

  const startTimer = () => {
    setIsRunning(true)
    setIsPaused(false)
    setIsFinished(false)
  }

  const pauseTimer = () => {
    setIsPaused(!isPaused)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setIsPaused(false)
    setIsFinished(false)
    setTimeLeft(initialTime)
  }

  const handleTimeUpdate = (newTime: number) => {
    setTimeLeft(newTime)
    setIsRunning(false)
    setIsPaused(false)
    setIsFinished(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-4xl w-full">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-black text-white text-glow mb-4">
            RYORI
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-medium">
            Food + Tech + Innovation
          </p>
        </div>

        {/* Main Countdown Display */}
        <div className="card p-8 md:p-12 animate-slide-up">
          {!isFinished ? (
            <>
              <h2 className="text-2xl md:text-3xl text-white mb-6 font-semibold">
                Demo begins in
              </h2>
              <div className="text-6xl md:text-8xl font-black text-ryori-red mb-8 animate-count-up">
                {formatTime(displayTime)}
              </div>
              
              {/* Control Buttons */}
              {showControls && (
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
                  {!isRunning ? (
                    <button
                      onClick={startTimer}
                      className="btn-primary text-lg px-8 py-4 animate-pulse-glow"
                    >
                      {timeLeft === initialTime ? 'Start Demo' : 'Resume'}
                    </button>
                  ) : (
                    <button
                      onClick={pauseTimer}
                      className="btn-primary text-lg px-8 py-4"
                    >
                      {isPaused ? 'Resume' : 'Pause'}
                    </button>
                  )}
                  
                  <button
                    onClick={resetTimer}
                    className="btn-secondary text-lg px-6 py-4"
                  >
                    Reset
                  </button>
                  
                  <button
                    onClick={() => setShowSettings(true)}
                    className="btn-secondary text-lg px-6 py-4"
                  >
                    Settings
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center animate-fade-in">
              <div className="text-6xl mb-4">🚀</div>
              <h2 className="text-4xl md:text-6xl font-black text-ryori-red mb-4 animate-pulse-glow">
                Demo is Live!
              </h2>
              <p className="text-xl md:text-2xl text-white mb-8">
                Welcome to the future of food technology
              </p>
              <button
                onClick={resetTimer}
                className="btn-primary text-lg px-8 py-4"
              >
                Start New Demo
              </button>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {!isFinished && showControls && (
          <div className="w-full max-w-md mx-auto animate-slide-up">
            <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-ryori-red to-red-500 h-full transition-all duration-1000 ease-linear"
                style={{
                  width: `${((initialTime - timeLeft) / initialTime) * 100}%`
                }}
              />
            </div>
          </div>
        )}

        {/* Hidden Controls Indicator */}
        {!showControls && !isFinished && (
          <div className="fixed bottom-20 right-6 z-30 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-lg animate-fade-in">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Press SPACE or click button to show controls
            </div>
          </div>
        )}

        {/* Toggle Controls Button */}
        <button
          onClick={() => setShowControls(!showControls)}
          className="toggle-button group"
          title={showControls ? 'Hide controls' : 'Show controls'}
        >
          <div className="w-6 h-6 flex items-center justify-center">
            {showControls ? (
              <svg 
                className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg 
                className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </div>
        </button>

        {/* Settings Modal */}
        {showSettings && (
          <SettingsModal
            currentTime={timeLeft}
            onTimeUpdate={handleTimeUpdate}
            onClose={() => setShowSettings(false)}
          />
        )}
      </div>
    </div>
  )
}
