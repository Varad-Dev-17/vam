import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { TextMorph } from 'torph/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const BOOT_PHASES = [
  { progress: 0, status: 'INITIALIZING CONTROL PLANE' },
  { progress: 28, status: 'CONNECTING AWS / AZURE / GCP' },
  { progress: 64, status: 'SYNCING KUBERNETES CLUSTERS' },
  { progress: 88, status: 'VERIFYING ZERO-TRUST MESH' },
  { progress: 100, status: 'INFRASTRUCTURE READY' },
];

export function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const timers = [
      setTimeout(() => setPhaseIdx(1), 220),
      setTimeout(() => setPhaseIdx(2), 820),
      setTimeout(() => setPhaseIdx(3), 1450),
      setTimeout(() => setPhaseIdx(4), 2050),
      setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 2500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [reducedMotion, onComplete]);

  const currentPhase = BOOT_PHASES[phaseIdx] || BOOT_PHASES[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading VAM. infrastructure interface"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[var(--z-overlay)] flex flex-col justify-between bg-[var(--background)] px-6 py-8 sm:px-12 sm:py-10"
        >
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tech text-sm text-[var(--muted-text)] sm:text-base">
            <span className="flex items-center gap-2.5">
              <motion.span
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2.5 w-2.5 bg-[var(--accent)]"
              />
              VAM // MULTI-CLOUD SERVICES
            </span>
            <span className="text-[var(--secondary-text)]">
              <TextMorph>{currentPhase.status}</TextMorph>
            </span>
          </div>

          {/* Center Animated Brand + Geometric Orbit Ring */}
          <div className="my-auto flex flex-col items-start">
            <div className="flex items-center gap-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                className="hidden h-24 w-24 shrink-0 items-center justify-center border border-[var(--border)] sm:flex"
                aria-hidden="true"
              >
                <div className="h-12 w-12 rotate-45 border border-[var(--accent)]" />
              </motion.div>

              <motion.div
                layoutId="vam-brand-logo"
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex overflow-hidden font-display text-[clamp(5.5rem,18vw,13rem)] font-bold leading-none tracking-[-0.04em] text-[var(--primary-text)]"
              >
                {['V', 'A', 'M'].map((char, idx) => (
                  <motion.span
                    key={char}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block text-[var(--accent)]"
                >
                  .
                </motion.span>
              </motion.div>
            </div>

            {/* 2px Animated Progress Bar */}
            <div className="mt-10 h-[2px] w-full max-w-2xl overflow-hidden bg-[var(--border)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: currentPhase.progress / 100 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[var(--accent)]"
              />
            </div>
          </div>

          {/* Bottom Provider & NumberFlow Counter */}
          <div className="flex items-end justify-between border-t border-[var(--border)] pt-6">
            <span className="font-mono-tech text-sm text-[var(--secondary-text)] sm:text-base">
              AWS / AZURE / GOOGLE CLOUD / KUBERNETES
            </span>
            <div className="font-display text-5xl font-semibold tabular-nums text-[var(--primary-text)] sm:text-7xl">
              <NumberFlow value={currentPhase.progress} suffix="%" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
