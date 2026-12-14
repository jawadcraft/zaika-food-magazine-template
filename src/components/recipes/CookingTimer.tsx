import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, TimerReset } from 'lucide-react';

const presets = [5, 10, 15, 30, 45];

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function chime() {
  try {
    const Ctx = window.AudioContext;
    const context = new Ctx();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.9);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.95);
    window.setTimeout(() => context.close(), 1200);
  } catch {
    // Audio is a bonus; the visual completion message is the main notification.
  }
}

export function CookingTimer() {
  const [minutes, setMinutes] = useState(10);
  const [remaining, setRemaining] = useState(600);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const interval = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    interval.current = window.setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);
    return () => {
      if (interval.current) window.clearInterval(interval.current);
    };
  }, [running]);

  useEffect(() => {
    if (running && remaining === 0) {
      setRunning(false);
      setCompleted(true);
      chime();
    }
  }, [remaining, running]);

  const setFromMinutes = (value: number) => {
    const safe = Math.max(0, Math.min(180, value));
    setMinutes(safe);
    setRemaining(safe * 60);
    setRunning(false);
    setCompleted(false);
  };

  const start = () => {
    if (remaining === 0) setRemaining(minutes * 60);
    setCompleted(false);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setCompleted(false);
    setRemaining(minutes * 60);
  };

  return (
    <div className="cooking-timer">
      <div className="cooking-timer__head">
        <div>
          <p className="eyebrow">Kitchen timer</p>
          <h2 className="section-title">Stay on time</h2>
        </div>
        <TimerReset size={22} aria-hidden="true" className="cooking-timer__icon" />
      </div>

      <div
        className={`cooking-timer__display ${completed ? 'is-complete' : ''}`}
        role="timer"
        aria-live="off"
        aria-label={`Timer: ${formatClock(remaining)} remaining`}
      >
        {formatClock(remaining)}
      </div>

      <div
        className="cooking-timer__progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={minutes * 60}
        aria-valuenow={remaining}
        aria-label="Timer progress"
      >
        <span style={{ width: `${minutes > 0 ? (remaining / (minutes * 60)) * 100 : 0}%` }} />
      </div>

      {completed && (
        <p className="cooking-timer__complete" role="status">
          Time is up. Check the pot.
        </p>
      )}

      <div className="cooking-timer__presets" role="group" aria-label="Timer presets">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            className={`chip ${minutes === preset ? 'is-active' : ''}`}
            onClick={() => setFromMinutes(preset)}
          >
            {preset} min
          </button>
        ))}
      </div>

      <div className="cooking-timer__custom">
        <label htmlFor="timer-minutes">Minutes</label>
        <input
          id="timer-minutes"
          type="number"
          min={0}
          max={180}
          value={minutes}
          onChange={(event) => setFromMinutes(Number(event.target.value))}
        />
      </div>

      <div className="cooking-timer__controls">
        {running ? (
          <button type="button" className="button button--outline" onClick={() => setRunning(false)}>
            <Pause size={15} aria-hidden="true" /> Pause
          </button>
        ) : (
          <button type="button" className="button button--solid" onClick={start}>
            <Play size={15} aria-hidden="true" /> {remaining === 0 ? 'Restart' : 'Start'}
          </button>
        )}
        <button type="button" className="button button--ghost" onClick={reset}>
          <RotateCcw size={15} aria-hidden="true" /> Reset
        </button>
      </div>
      <p className="cooking-timer__note">Runs in this browser tab only. It will not notify you once the tab is closed.</p>
    </div>
  );
}
