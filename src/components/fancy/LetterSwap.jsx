import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Fancy Components pattern: LetterSwap
 * Smoothly swaps characters vertically on hover/focus while remaining accessible.
 */
export function LetterSwap({ label, className = '' }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={className}>{label}</span>;
  }

  return (
    <span
      className={`group/swap relative inline-flex overflow-hidden leading-none ${className}`}
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(label).map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="relative inline-block overflow-hidden"
          >
            <span
              className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/swap:-translate-y-full"
              style={{ transitionDelay: `${Math.min(idx * 14, 180)}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
            <span
              className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/swap:translate-y-0"
              style={{ transitionDelay: `${Math.min(idx * 14, 180)}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

