import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Fancy Components pattern: SimpleMarquee
 * Pauses on hover, focus-within, or explicit pause toggle (accessible & reduced-motion safe).
 */
export function SimpleMarquee({ items, className = '' }) {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div className={`relative flex items-center gap-4 ${className}`}>
      <div
        className={`marquee-wrapper flex-1 overflow-hidden ${
          paused || reducedMotion ? 'marquee-paused' : ''
        }`}
      >
        <div className="marquee-track flex w-max items-center gap-12">
          {[0, 1].map((dupIdx) => (
            <ul
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center gap-12"
            >
              {items.map((item) => (
                <li
                  key={`${dupIdx}-${item}`}
                  className="font-display text-base font-semibold text-[var(--secondary-text)]/80 transition-colors duration-200 hover:text-[var(--primary-text)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume platform marquee' : 'Pause platform marquee'}
          aria-pressed={paused}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary-text)] transition-colors duration-150 hover:text-[var(--primary-text)] cursor-pointer"
        >
          {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}

