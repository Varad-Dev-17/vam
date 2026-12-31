import React from 'react';
import { Container } from '../ui/Container';
import { TRUST_COMPANIES } from '../../data/navigation';

export function TrustStrip() {
  return (
    <section
      aria-label="Supported cloud platforms"
      className="border-b border-[var(--border)] bg-[var(--background)] py-10 sm:py-12"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <p className="font-mono-tech text-xs text-[var(--muted-text)]">
            Infrastructure we engineer and manage
          </p>

          <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 sm:gap-x-14">
            {TRUST_COMPANIES.map((company) => (
              <li
                key={company}
                className="font-display text-base font-semibold text-[var(--secondary-text)]/80 transition-colors duration-200 hover:text-[var(--primary-text)]"
              >
                {company}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

