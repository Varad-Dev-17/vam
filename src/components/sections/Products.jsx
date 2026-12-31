import React from 'react';
import {
  Activity,
  Box,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { SpotlightCard } from '../ui/MotionPrimitives';
import { PRODUCTS } from '../../data/products';

const PRODUCT_ICONS = {
  compute: Cpu,
  storage: HardDrive,
  edge: Globe,
  database: Database,
  containers: Box,
  shield: ShieldCheck,
  monitor: Activity,
  network: Network,
};

export function Products() {
  return (
    <section
      id="products"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel className="mb-6">02 / BUILT TO SCALE</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              One cloud.
              <br />
              Every possibility.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-relaxed text-[var(--secondary-text)]">
              From initial landing zones to 24/7 production operations, VAM
              manages the full cloud stack.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 lg:grid-cols-12">
          {PRODUCTS.map((product) => {
            const Icon = PRODUCT_ICONS[product.id] || Cpu;
            return (
              <SpotlightCard
                key={product.id}
                className={`group bg-[var(--surface)] p-6 transition-colors duration-200 hover:bg-[var(--surface-elevated)] sm:p-8 ${product.span}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[var(--muted-text)]">
                      {product.index}
                    </span>
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      className="text-[var(--secondary-text)] transition-colors duration-200 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-[var(--primary-text)]">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 max-w-[38ch] text-sm leading-relaxed text-[var(--secondary-text)]">
                    {product.description}
                  </p>
                </div>

                {/* Subtle interactive technical detail on featured compute & storage */}
                {product.id === 'compute' && (
                  <div
                    aria-hidden="true"
                    className="mt-8 grid grid-cols-4 gap-2 border-t border-[var(--border-subtle)] pt-5"
                  >
                    {['vm-01', 'vm-02', 'vm-03', 'vm-04'].map((node, i) => (
                      <div
                        key={node}
                        className="border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 font-mono-tech text-[11px] text-[var(--muted-text)] transition-colors duration-200 group-hover:border-[var(--accent)]/40"
                      >
                        <div className="flex items-center justify-between">
                          <span>{node}</span>
                          <span
                            className={`h-1.5 w-1.5 ${
                              i < 3 ? 'bg-[var(--accent)]' : 'bg-[var(--muted-text)]'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {product.id === 'storage' && (
                  <div
                    aria-hidden="true"
                    className="mt-8 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-5"
                  >
                    {[64, 82, 45, 92, 58, 76, 88].map((h, i) => (
                      <div
                        key={i}
                        className="flex h-7 flex-1 items-end bg-[var(--background)] p-1"
                      >
                        <div
                          className="w-full bg-[var(--border)] transition-colors duration-200 group-hover:bg-[var(--accent)]/70"
                          style={{ height: `${h}%` }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-mono-tech text-[11px] text-[var(--muted-text)]">
                    {product.spec}
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

