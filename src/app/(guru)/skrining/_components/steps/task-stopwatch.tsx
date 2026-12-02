'use client'

import { useEffect, useState } from 'react'
import { Play, Pause, RotateCcw, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TaskStopwatchProps {
  onApplySeconds?: (seconds: number) => void
  countdownSeconds?: number
}

function formatMMSS(totalSec: number): string {
  const mins = Math.floor(Math.max(0, totalSec) / 60)
  const secs = Math.max(0, totalSec) % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function TaskStopwatch({
  onApplySeconds,
  countdownSeconds,
}: TaskStopwatchProps) {
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [running])

  const isCountdown = typeof countdownSeconds === 'number' && countdownSeconds > 0
  const remaining = isCountdown ? Math.max(0, countdownSeconds - elapsed) : 0

  function handleToggle() {
    if (running && onApplySeconds && !isCountdown) {
      onApplySeconds(elapsed)
    }
    setRunning((prev) => !prev)
  }

  function handleReset() {
    setRunning(false)
    setElapsed(0)
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#f0f7fc] border border-[#BDD8E9]/80 px-2.5 py-1.5 text-xs">
      <div className="flex items-center gap-1.5 font-mono font-bold text-[#0A4174]">
        <Clock className="h-3.5 w-3.5 text-[#4E8EA2]" />
        <span>
          {isCountdown
            ? `Sisa ${formatMMSS(remaining)}`
            : `${formatMMSS(elapsed)} (${elapsed} dtk)`}
        </span>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handleToggle}
          className="h-7 px-2.5 rounded-lg text-[11px] font-semibold border-[#7BBDE8] text-[#0A4174] bg-white hover:bg-[#e8f3fa]"
        >
          {running ? (
            <>
              <Pause className="h-3 w-3 mr-1" />
              Berhenti
            </>
          ) : (
            <>
              <Play className="h-3 w-3 mr-1" />
              Mulai
            </>
          )}
        </Button>

        {!isCountdown && onApplySeconds && elapsed > 0 && (
          <Button
            type="button"
            size="sm"
            onClick={() => onApplySeconds(elapsed)}
            className="h-7 px-2.5 rounded-lg text-[11px] font-semibold bg-[#0A4174] text-white hover:bg-[#001D39]"
          >
            Pakai {elapsed} dtk
          </Button>
        )}

        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={handleReset}
          className="h-7 w-7 p-0 rounded-lg text-[#49769F] hover:text-[#001D39]"
          title="Reset stopwatch"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}
