import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Fancy Components pattern: VerticalCutReveal
 * Masked word-by-word vertical cut reveal for editorial section headings.
 */
export function VerticalCutReveal({
  text,
  className = '',
  delay = 0,
}) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, {
    once: true,
    amount: 'some',
    margin: '120px 0px 120px 0px',
  });
  const lines = text.split('\n');

  if (reducedMotion) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </span>
    );
  }

  let wordCounter = 0;

  return (
    <span ref={containerRef} className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <React.Fragment key={lineIdx}>
            <span className="inline-block">
              {words.map((word, wordIdx) => {
                const currentDelay = delay + wordCounter * 0.04;
                wordCounter += 1;
                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className="inline-block overflow-hidden align-bottom"
                  >
                    <motion.span
                      initial={{ y: '100%', opacity: 0 }}
                      animate={
                        isInView
                          ? { y: '0%', opacity: 1 }
                          : { y: '100%', opacity: 0 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: currentDelay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                      {wordIdx < words.length - 1 ? '\u00A0' : ''}
                    </motion.span>
                  </span>
                );
              })}
            </span>
            {lineIdx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </span>
  );
}
