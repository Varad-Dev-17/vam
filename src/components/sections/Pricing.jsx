import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import { ENGAGEMENT_MODELS } from '../../data/pricing';

export function Pricing() {
  return (
    <section
      id="pricing"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel className="mb-6">07 / HOW WE WORK</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              <VerticalCutReveal text={'Engagements built\naround your roadmap.'} />
            </h2>
            <p className="mt-4 max-w-[48ch] text-base text-[var(--secondary-text)]">
              Every cloud environment is scoped to your workloads, compliance
              needs, and team size. Choose the engagement model that fits.
            </p>
          </div>

          <div className="font-mono-tech text-xs text-[var(--muted-text)]">
            SCOPED TO YOUR AWS / AZURE / GCP FOOTPRINT
          </div>
        </div>

        {/* Principal Architecture Studio Photography */}
        <figure className="mb-10 overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
          <img
            data-parallax-img
            src="/images/architecture-team.jpg"
            alt="Two cloud engineers reviewing multi-cloud network topology on a studio display"
            decoding="async"
            className="h-[220px] w-full object-cover sm:h-[280px]"
          />
        </figure>

        {/* Editorial Engagement Comparison Grid */}
        <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model, idx) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some', margin: '80px 0px 80px 0px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col justify-between p-7 sm:p-9 ${
                model.highlighted
                  ? 'bg-[var(--surface-elevated)]'
                  : 'bg-[var(--surface)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[var(--muted-text)]">
                    {model.index}
                  </span>
                  {model.highlighted && (
                    <span className="border border-[var(--accent)]/40 bg-[var(--accent-dim)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--accent)]">
                      MOST COMMON
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--primary-text)]">
                  {model.name}
                </h3>
                <p className="mt-2 min-h-[44px] text-sm text-[var(--secondary-text)]">
                  {model.tagline}
                </p>

                <div className="mt-8 border-t border-[var(--border)] pt-6">
                  <div className="font-display text-2xl font-semibold tracking-tight text-[var(--primary-text)]">
                    {model.cadence}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[var(--muted-text)]">
                    {model.scopeLabel}:{' '}
                    <span className="text-[var(--secondary-text)]">
                      {model.scopeValue}
                    </span>
                  </div>
                </div>

                <ul className="mt-8 space-y-3">
                  {model.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[var(--secondary-text)]"
                    >
                      <Check
                        size={15}
                        className="mt-1 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-4">
                <Button
                  href="#cta"
                  variant={model.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  {model.cta} ↗
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
