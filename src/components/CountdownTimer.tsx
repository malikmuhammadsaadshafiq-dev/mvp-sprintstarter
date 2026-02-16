'use client'

import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(5 * 60 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [checkpoints] = useState([
    { time: 4 * 60 * 60, label: 'Design', duration: '1h', color: '#f0a000' },
    { time: 1 * 60 * 60, label: 'Code', duration: '3h', color: '#a78bfa' },
    { time: 0, label: 'Deploy', duration: '1h', color: '#30a46c' }
  ])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning, timeLeft])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getCurrentPhase = () => {
    if (timeLeft > 4 * 60 * 60) return { label: 'Design Phase', progress: ((5 * 60 * 60 - timeLeft) / (1 * 60 * 60)) * 100 }
    if (timeLeft > 1 * 60 * 60) return { label: 'Code Phase', progress: ((4 * 60 * 60 - timeLeft) / (3 * 60 * 60)) * 100 }
    return { label: 'Deploy Phase', progress: ((1 * 60 * 60 - timeLeft) / (1 * 60 * 60)) * 100 }
  }

  const phase = getCurrentPhase()

  return (
    <div className="h-full flex flex-col justify-between">
      <div>
        <h3 className="text-white font-semibold mb-1">5-Hour Sprint</h3>
        <p className="text-white/60 text-sm mb-6">{phase.label}</p>
        
        <div className="text-5xl font-mono font-bold text-white mb-6 tracking-tight">
          {formatTime(timeLeft)}
        </div>

        <div className="space-y-3 mb-6">
          {checkpoints.map((cp, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: timeLeft <= cp.time ? cp.color : 'rgba(255,255,255,0.2)' }}
              />
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/70">{cp.label}</span>
                  <span className="text-white/40">{cp.duration}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ 
                      width: timeLeft <= cp.time ? '100%' : '0%',
                      backgroundColor: cp.color
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="flex-1 bg-white text-black py-3 rounded-full font-medium hover:bg-gray-200 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => { setTimeLeft(5 * 60 * 60); setIsRunning(false) }}
          className="px-4 py-3 rounded-full border border-white/[.08] text-white hover:bg-white/5 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}