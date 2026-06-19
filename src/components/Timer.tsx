import { useEffect, useState } from 'react';
import { formatDuration } from '@/engine/scoring';

interface TimerProps {
  /** Epoch ms deadline. */
  deadline: number;
  /** Called once when the deadline passes. */
  onExpire: () => void;
}

/**
 * Countdown timer for timed exams. Ticks every second, turns "urgent" under
 * five minutes, and fires onExpire exactly once when time runs out.
 */
export function Timer({ deadline, onExpire }: TimerProps) {
  const [remaining, setRemaining] = useState(() => Math.max(0, deadline - Date.now()));

  useEffect(() => {
    let fired = false;
    const tick = () => {
      const ms = Math.max(0, deadline - Date.now());
      setRemaining(ms);
      if (ms <= 0 && !fired) {
        fired = true;
        onExpire();
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [deadline, onExpire]);

  const seconds = Math.floor(remaining / 1000);
  const urgent = seconds <= 300;

  return (
    <div className={`timer ${urgent ? 'timer--urgent' : ''}`} role="timer" aria-live="polite">
      <span className="timer__icon" aria-hidden>
        &#9201;
      </span>
      <span className="timer__value">{formatDuration(seconds)}</span>
    </div>
  );
}
