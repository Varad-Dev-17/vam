import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Box,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { TextMorph } from 'torph/react';
import clsx from 'clsx';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { SpotlightCard } from '../ui/MotionPrimitives';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import { LetterSwap } from '../fancy/LetterSwap';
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

const CATEGORIES = [
  { id: 'all', label: 'All capabilities' },
  { id: 'migration', label: 'Migration & Data' },
  { id: 'kubernetes', label: 'Kubernetes & Edge' },
  { id: 'security', label: 'Security & SRE' },
];

export function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id);

  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedId) || visibleProducts[0] || PRODUCTS[0];

  return (
    <section
      id="products"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel className="mb-6">02 / BUILT TO SCALE</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              <VerticalCutReveal text={'One team.\nEvery cloud.'} />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-relaxed text-[var(--secondary-text)]">
              From initial landing zones to 24/7 production operations, VAM
              manages the full cloud stack. Click any capability to inspect its
              deliverable.
            </p>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          role="group"
          aria-label="Filter cloud capabilities"
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-5"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const firstMatch =
                    cat.id === 'all'
                      ? PRODUCTS[0]
                      : PRODUCTS.find((p) => p.category === cat.id);
                  if (firstMatch) setSelectedId(firstMatch.id);
                }}
                className={clsx(
                  'relative px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer',
                  isActive
                    ? 'text-[var(--background)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary-text)] hover:text-[var(--primary-text)]'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="products-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 lg:grid-cols-12">
          {visibleProducts.map((product) => {
            const Icon = PRODUCT_ICONS[product.id] || Cpu;
            const isSelected = selectedId === product.id;
            const gridSpan =
              activeCategory === 'all' ? product.span : 'lg:col-span-4';

            return (
              <SpotlightCard
                key={product.id}
                className={clsx(
                  'group cursor-pointer p-6 transition-colors duration-200 sm:p-8',
                  isSelected
                    ? 'bg-[var(--surface-elevated)]'
                    : 'bg-[var(--surface)] hover:bg-[var(--surface-elevated)]/70',
                  gridSpan
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(product.id)}
                  className="flex h-full w-full flex-col justify-between text-left cursor-pointer"
                >
                  <div className="w-full">
                    <div className="flex items-center justify-between">
                      <span
                        className={clsx(
                          'font-mono-tech text-xs',
                          isSelected
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--muted-text)]'
                        )}
                      >
                        {product.index}
                      </span>
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        className={clsx(
                          'transition-colors duration-200',
                          isSelected
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--secondary-text)] group-hover:text-[var(--accent)]'
                        )}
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

                  {/* Interactive technical visuals on featured cards */}
                  {product.id === 'compute' && (
                    <div
                      aria-hidden="true"
                      className="mt-8 grid w-full grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-5"
                    >
                      {['AWS', 'Azure', 'GCP'].map((cloud) => (
                        <div
                          key={cloud}
                          className="border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 font-mono-tech text-[11px] text-[var(--secondary-text)] transition-colors duration-200 group-hover:border-[var(--accent)]/40"
                        >
                          <div className="flex items-center justify-between">
                            <span>{cloud}</span>
                            <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {product.id === 'storage' && (
                    <div
                      aria-hidden="true"
                      className="mt-8 flex w-full items-center gap-1.5 border-t border-[var(--border-subtle)] pt-5"
                    >
                      {[64, 82, 45, 92, 58, 76, 88].map((h, i) => (
                        <div
                          key={i}
                          className="flex h-7 flex-1 items-end bg-[var(--background)] p-1"
                        >
                          <div
                            className="w-full bg-[var(--border)] transition-colors duration-200 group-hover:bg-[var(--accent)]/75"
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex w-full items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <span className="font-mono-tech text-[11px] text-[var(--muted-text)]">
                      {product.spec}
                    </span>
                    <span
                      className={clsx(
                        'font-mono-tech text-[11px]',
                        isSelected
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--muted-text)]'
                      )}
                    >
                      {isSelected ? 'SELECTED' : 'INSPECT'}
                    </span>
                  </div>
                </button>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Interactive Scope Inspector Bar */}
        <div className="mt-6 flex flex-col justify-between gap-4 border border-[var(--border)] bg-[var(--surface)] px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--accent)]">
              <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
              <TextMorph>{selectedProduct.name}</TextMorph>
            </div>
            <div className="text-sm text-[var(--primary-text)]">
              <TextMorph>{selectedProduct.deliverable}</TextMorph>
            </div>
            <div className="font-mono-tech text-xs text-[var(--muted-text)]">
              Timeline: <TextMorph>{selectedProduct.timeline}</TextMorph>
            </div>
          </div>

          <a
            href="#cta"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors duration-150 hover:text-[var(--primary-text)]"
          >
            <LetterSwap label="Request scope" />
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
