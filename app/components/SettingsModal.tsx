'use client'

import { useState, useEffect } from 'react'

interface SettingsModalProps {
  currentTime: number
  onTimeUpdate: (time: number) => void
  onClose: () => void
}

export function SettingsModal({ currentTime, onTimeUpdate, onClose }: SettingsModalProps) {
  const [minutes, setMinutes] = useState(Math.floor(currentTime / 60))
  const [seconds, setSeconds] = useState(currentTime % 60)
  const [preset, setPreset] = useState<'custom' | '1min' | '5min' | '10min' | '30min'>('custom')

  useEffect(() => {
    setMinutes(Math.floor(currentTime / 60))
    setSeconds(currentTime % 60)
  }, [currentTime])

  const handlePresetChange = (presetValue: typeof preset) => {
    setPreset(presetValue)
    
    switch (presetValue) {
      case '1min':
        setMinutes(1)
        setSeconds(0)
        break
      case '5min':
        setMinutes(5)
        setSeconds(0)
        break
      case '10min':
        setMinutes(10)
        setSeconds(0)
        break
      case '30min':
        setMinutes(30)
        setSeconds(0)
        break
      default:
        break
    }
  }

  const handleSave = () => {
    const totalSeconds = minutes * 60 + seconds
    if (totalSeconds > 0) {
      onTimeUpdate(totalSeconds)
      onClose()
    }
  }

  const handleMinutesChange = (value: number) => {
    setMinutes(Math.max(0, Math.min(59, value)))
    setPreset('custom')
  }

  const handleSecondsChange = (value: number) => {
    setSeconds(Math.max(0, Math.min(59, value)))
    setPreset('custom')
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="card p-8 max-w-md w-full animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white">Timer Settings</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl transition-colors"
          >
            ×
          </button>
        </div>

        {/* Preset Buttons */}
        <div className="mb-6">
          <label className="block text-white font-semibold mb-3">Quick Presets</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: '1min', label: '1 min' },
              { value: '5min', label: '5 min' },
              { value: '10min', label: '10 min' },
              { value: '30min', label: '30 min' }
            ].map((presetOption) => (
              <button
                key={presetOption.value}
                onClick={() => handlePresetChange(presetOption.value as typeof preset)}
                className={`py-2 px-4 rounded-lg font-medium transition-all ${
                  preset === presetOption.value
                    ? 'bg-ryori-red text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {presetOption.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Time Input */}
        <div className="mb-6">
          <label className="block text-white font-semibold mb-3">Custom Time</label>
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <label className="block text-sm text-gray-300 mb-1">Minutes</label>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => handleMinutesChange(parseInt(e.target.value) || 0)}
                className="w-full p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-ryori-red focus:outline-none transition-colors"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-300 mb-1">Seconds</label>
              <input
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => handleSecondsChange(parseInt(e.target.value) || 0)}
                className="w-full p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-ryori-red focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Total Time Display */}
        <div className="mb-6 p-4 bg-gray-800 rounded-lg">
          <div className="text-center">
            <div className="text-sm text-gray-300 mb-1">Total Time</div>
            <div className="text-2xl font-bold text-ryori-red">
              {Math.floor((minutes * 60 + seconds) / 60).toString().padStart(2, '0')}:
              {(minutes * 60 + seconds) % 60 === 0 ? '00' : ((minutes * 60 + seconds) % 60).toString().padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={minutes === 0 && seconds === 0}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
