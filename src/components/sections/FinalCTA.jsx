import React from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Magnetic } from '../ui/MotionPrimitives';
import { LetterSwap } from '../fancy/LetterSwap';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';

const SALES_EMAIL = 'sales@vam.example';

export function FinalCTA() {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SALES_EMAIL);
      toast.success(`Copied ${SALES_EMAIL} to clipboard`);
    } catch {
      toast.error('Clipboard access unavailable');
    }
  };

  return (
    <section
      id="cta"
      data-reveal
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)] py-28 lg:py-40"
    >
      {/* Subtle technical grid */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40"
      />

      {/* Minimal structural infrastructure lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--border)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[var(--border)]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl border border-[var(--border)] bg-[var(--background)]/92 p-8 text-center sm:p-14">
          <div className="mb-5 inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--accent)]">
            <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
            SCHEDULE AN ARCHITECTURE REVIEW
          </div>

          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.0] tracking-[-0.03em] text-[var(--primary-text)]">
            <VerticalCutReveal text="Ready to scale your cloud?" />
          </h2>

          <p className="mx-auto mt-5 max-w-[46ch] text-base text-[var(--secondary-text)] sm:text-lg">
            Speak directly with a VAM principal architect about your AWS,
            Azure, or Google Cloud roadmap.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Button
                href={`mailto:${SALES_EMAIL}?subject=VAM%20Cloud%20Architecture%20Inquiry`}
                variant="primary"
                size="lg"
              >
                <LetterSwap label="Book a discovery call" /> ↗
              </Button>
            </Magnetic>
            <Button
              type="button"
              onClick={handleCopyEmail}
              variant="secondary"
              size="lg"
            >
              <Copy size={15} aria-hidden="true" />
              {SALES_EMAIL}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
