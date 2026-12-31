import React from 'react';
import { Container } from '../ui/Container';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { LetterSwap } from '../fancy/LetterSwap';

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[var(--background)] pt-20 pb-10 text-[var(--secondary-text)]"
    >
      <Container>
        <div className="grid grid-cols-2 gap-10 border-b border-[var(--border)] pb-16 md:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold text-[var(--primary-text)]">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-block text-sm text-[var(--secondary-text)] transition-colors duration-150 hover:text-[var(--primary-text)]"
                    >
                      <LetterSwap label={link.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 py-8 text-xs text-[var(--muted-text)] sm:flex-row sm:items-center">
          <p>© VAM. Cloud &amp; infrastructure services.</p>
          <p className="font-mono-tech">
            AWS / AZURE / GOOGLE CLOUD / KUBERNETES
          </p>
        </div>

        {/* Oversized VAM. editorial wordmark */}
        <div
          aria-hidden="true"
          className="mt-4 select-none overflow-hidden border-t border-[var(--border)] pt-6"
        >
          <div className="font-display text-[clamp(4.5rem,18vw,14rem)] font-bold leading-[0.84] tracking-[-0.04em] text-[var(--surface-elevated)]">
            VAM<span className="text-[var(--accent)]/60">.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

