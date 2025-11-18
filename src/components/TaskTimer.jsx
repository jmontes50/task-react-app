import { useEffect, useState } from 'react'

const PRESETS = [60, 5 * 60, 15 * 60, 30 * 60, 60 * 60]

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const TaskTimer = ({ onRunningChange }) => {
  const [duration, setDuration] = useState(0)
  const [remaining, setRemaining] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    onRunningChange?.(isRunning)
  }, [isRunning, onRunningChange])

  useEffect(() => {
    if (!isRunning || remaining <= 0) return

    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(id)
  }, [isRunning, remaining])

  const startWithDuration = (seconds) => {
    setDuration(seconds)
    setRemaining(seconds)
    setIsRunning(true)
  }

  const handleStop = () => {
    setIsRunning(false)
  }

  const progress = duration > 0 ? remaining / duration : 0

  return (
    <section className="timer">
      <h2 className="timer-title">Focus session</h2>
      <div className="timer-layout">
        <div
          className="timer-circle"
          style={{ '--timer-progress': progress }}
        >
          <div className="timer-circle-inner">
            <span className="timer-time">{formatTime(remaining)}</span>
          </div>
        </div>
        <div className="timer-controls">
          <div className="timer-presets">
            {PRESETS.map((seconds) => (
              <button
                key={seconds}
                type="button"
                className={`timer-preset ${duration === seconds ? 'timer-preset--active' : ''}`}
                onClick={() => startWithDuration(seconds)}
                disabled={isRunning}
              >
                {seconds / 60} min
              </button>
            ))}
          </div>
          <div className="timer-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={handleStop}
              disabled={!isRunning}
            >
              Stop
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TaskTimer
