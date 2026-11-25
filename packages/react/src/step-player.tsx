"use client";

import { useEffect, useState, type CSSProperties } from "react";

export const MIN_STEPS = 3;
export const MAX_STEPS = 8;

export interface StepPlayerProps {
  steps?: number;
  pace?: number;
  wake?: number;
}

/* Inspired by Bencho's Step Player (https://bencho.dev/licence).
   Every dot is a pill with two edges. Changing the active slot
   moves both edges without a separate bar traveling over the row. */
export function StepPlayer({ steps = 5, pace = 3, wake = 100 }: StepPlayerProps = {}) {
  const count = Number.isFinite(steps) ? Math.min(MAX_STEPS, Math.max(MIN_STEPS, Math.round(steps))) : 5;
  const duration = (Number.isFinite(pace) ? Math.max(0.5, pace) : 3) * 1000;
  const wakeStrength = Number.isFinite(wake) ? Math.min(100, Math.max(0, wake)) : 100;
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const current = Math.min(count - 1, Math.floor(position));
  const complete = position >= count;

  /* A paused player has no running frame loop. Resume from the current fill. */
  useEffect(() => {
    if (!playing || complete) return;
    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const elapsed = now - previous;
      previous = now;
      setPosition((value) => Math.min(count, value + elapsed / duration));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, complete, count, duration]);

  return (
    <div className="lesx-step-player" role="group" aria-label={`Step ${current + 1} of ${count}`}>
      <div
        className="lesx-carousel-indicators"
        data-wake={wakeStrength === 0 ? "off" : undefined}
        style={{ "--lesx-carousel-wake-scale": 1 + 0.3 * wakeStrength / 100 } as CSSProperties}
      >
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            className="lesx-carousel-indicator"
            aria-label={`Step ${index + 1}`}
            aria-current={index === current ? "step" : undefined}
            data-selected={index === current ? "" : undefined}
            onClick={() => {
              if (index !== current) {
                setPosition(index);
                if (complete) setPlaying(false);
              }
            }}
          >
            <span
              className="lesx-step-player-fill"
              aria-hidden="true"
              style={{ scale: `${index < current ? 1 : index === current ? Math.min(1, position - current) : 0} 1` }}
            />
          </button>
        ))}
      </div>
      <button
        className="lesx-step-player-toggle"
        type="button"
        aria-label={playing && !complete ? "Pause" : "Play"}
        onClick={() => {
          if (complete) setPosition(0);
          setPlaying(complete || !playing);
        }}
      >
        <span aria-hidden="true">{playing && !complete ? "Ⅱ" : "▶"}</span>
      </button>
    </div>
  );
}
