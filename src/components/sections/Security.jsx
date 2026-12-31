import React from 'react';
import { Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import { SECURITY_CAPABILITIES } from '../../data/products';

export function Security() {
  return (
    <section
      id="security"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Headline & Minimal Technical Boundary Diagram */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionLabel className="mb-6">06 / SECURITY BY DESIGN</SectionLabel>
              <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
                <VerticalCutReveal text={'Built to protect.\nReady to scale.'} />
              </h2>
              <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-[var(--secondary-text)]">
                We harden IAM, network boundaries, and encryption across AWS,
                Azure, and Google Cloud from day one.
              </p>
            </div>

            {/* Editorial SRE Operations Photography */}
            <figure className="mt-10 overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              <img
                data-parallax-img
                src="/images/sre-workspace.jpg"
                alt="Site reliability engineering dual-monitor workstation displaying network telemetry and topology"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>

            {/* Minimal Technical Isolation Boundary Visualization */}
            <div
              aria-hidden="true"
              className="mt-12 border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--muted-text)]">
                <span>MULTI-CLOUD BOUNDARY</span>
                <Lock size={14} className="text-[var(--accent)]" />
              </div>
              <div className="mt-5 border border-dashed border-[var(--border)] p-4">
                <div className="border border-[var(--accent)]/40 bg-[var(--background)] p-4">
                  <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--primary-text)]">
                    <span>ZERO-TRUST MESH</span>
                    <span className="text-[var(--accent)]">mTLS 1.3</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 font-mono-tech text-[11px] text-[var(--secondary-text)]">
                    <div className="border border-[var(--border)] px-2 py-1.5">
                      AWS VPC
                    </div>
                    <div className="border border-[var(--border)] px-2 py-1.5">
                      AZURE VNET
                    </div>
                    <div className="border border-[var(--border)] px-2 py-1.5">
                      GCP VPC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Conceptual Capabilities Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
              {SECURITY_CAPABILITIES.map((cap, idx) => (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some', margin: '80px 0px 80px 0px' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[var(--surface)] p-6 transition-colors duration-200 hover:bg-[var(--surface-elevated)] sm:p-7"
                >
                  <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--muted-text)]">
                    <span>0{idx + 1}</span>
                    <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[var(--primary-text)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--secondary-text)]">
                    {cap.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

