import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { TextMorph } from 'torph/react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { LetterSwap } from '../fancy/LetterSwap';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import { PLATFORM_LAYERS } from '../../data/products';

export function PlatformIntro() {
  const [activeLayer, setActiveLayer] = useState(PLATFORM_LAYERS[0].id);
  const currentLayer =
    PLATFORM_LAYERS.find((l) => l.id === activeLayer) || PLATFORM_LAYERS[0];

  return (
    <section
      id="platform"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionLabel className="mb-6">01 / WHAT VAM DELIVERS</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              <VerticalCutReveal text={'The cloud should\nmove you forward.'} />
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-relaxed text-[var(--secondary-text)] sm:text-lg">
              VAM designs, provisions, and operates cloud infrastructure across
              AWS, Azure, and GCP so your engineering team ships product instead
              of managing cloud complexity.
            </p>
            <div className="mt-6">
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary-text)] transition-colors duration-200 hover:text-[var(--accent)]"
              >
                <LetterSwap label="Explore managed services" />
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Infrastructure Photography */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <figure className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <img
              data-parallax-img
              src="/images/infrastructure-rack.jpg"
              alt="Enterprise server rack blades and fiber optic patch cables in a dark slate data center"
              decoding="async"
              className="h-full min-h-[240px] w-full object-cover"
            />
          </figure>

          {/* Connected Infrastructure Layers Visualization */}
          <div className="border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3">
            <span className="font-mono-tech text-xs text-[var(--muted-text)]">
              STACK ARCHITECTURE // UNIFIED CONTROL PLANE
            </span>
            <span className="font-mono-tech text-xs text-[var(--accent)]">
              <TextMorph>{`${currentLayer.code} · ${currentLayer.name}`}</TextMorph>
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--border)] md:grid-cols-4 md:divide-x md:divide-y-0">
            {PLATFORM_LAYERS.map((layer, idx) => {
              const isSelected = activeLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayer(layer.id)}
                  onMouseEnter={() => setActiveLayer(layer.id)}
                  className="group relative flex flex-col justify-between p-6 text-left cursor-pointer"
                >
                  {isSelected && (
                    <motion.div
                      layoutId="platform-layer-highlight"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="pointer-events-none absolute inset-0 bg-[var(--surface-elevated)]"
                    />
                  )}

                  <div className="relative z-10 flex w-full items-center justify-between">
                    <span className="font-mono-tech text-xs text-[var(--muted-text)]">
                      {layer.code}
                    </span>
                    <span
                      className={`h-2 w-2 transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--border)] group-hover:bg-[var(--secondary-text)]'
                      }`}
                    />
                  </div>

                  <div className="relative z-10 my-8">
                    <div className="font-display text-lg font-semibold tracking-tight text-[var(--primary-text)]">
                      {layer.name}
                    </div>
                    <p className="mt-2 text-sm text-[var(--secondary-text)]">
                      {layer.detail}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono-tech text-xs text-[var(--muted-text)]">
                    <span>
                      {idx < PLATFORM_LAYERS.length - 1
                        ? 'ROUTING TO NEXT'
                        : 'PHYSICAL BACKBONE'}
                    </span>
                    {idx < PLATFORM_LAYERS.length - 1 && (
                      <ArrowDown
                        size={14}
                        className="text-[var(--accent)] md:-rotate-90"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
