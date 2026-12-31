import React from 'react';
import { Container } from '../ui/Container';
import { TRUST_COMPANIES } from '../../data/navigation';
import { SimpleMarquee } from '../fancy/SimpleMarquee';

export function TrustStrip() {
  return (
    <section
      aria-label="Supported cloud platforms"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-10 sm:py-12"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <p className="shrink-0 font-mono-tech text-xs text-[var(--muted-text)]">
            Infrastructure we engineer and manage
          </p>

          <SimpleMarquee
            items={TRUST_COMPANIES}
            className="w-full min-w-0 lg:max-w-[72%]"
          />
        </div>
      </Container>
    </section>
  );
}
