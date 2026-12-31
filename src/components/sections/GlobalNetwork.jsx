import React, { useState } from 'react';
import { TextMorph } from 'torph/react';
import NumberFlow from '@number-flow/react';
import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import { NETWORK_REGIONS } from '../../data/products';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const NETWORK_PATHS = [
  ['us-west-1', 'us-east-1'],
  ['us-east-1', 'eu-west-2'],
  ['us-east-1', 'sa-east-1'],
  ['eu-west-2', 'eu-central-1'],
  ['eu-central-1', 'ap-southeast-1'],
  ['ap-southeast-1', 'ap-northeast-1'],
  ['ap-southeast-1', 'ap-southeast-2'],
  ['us-west-1', 'ap-northeast-1'],
];

// Minimal geometric continent silhouettes in 100x50 viewBox
const CONTINENT_PATHS = [
  // North America
  'M 9 11 L 24 8 L 31 14 L 27 22 L 21 25 L 15 21 L 11 16 Z',
  // South America
  'M 25 27 L 34 28 L 38 35 L 33 44 L 28 45 L 26 35 Z',
  // Europe
  'M 44 10 L 56 9 L 58 16 L 52 19 L 45 17 Z',
  // Africa
  'M 45 20 L 56 20 L 60 28 L 54 39 L 48 38 L 44 28 Z',
  // Asia
  'M 58 9 L 83 10 L 89 18 L 84 26 L 74 29 L 64 25 L 59 17 Z',
  // Australia
  'M 80 33 L 91 33 L 93 41 L 84 43 L 79 38 Z',
];

const DEMO_STATS = [
  { value: '30+', label: 'Supported cloud regions' },
  { value: '150+', label: 'Global edge PoPs' },
  { value: '99.99%', label: 'Target multi-region SLA' },
  { value: '< 25ms', label: 'Target edge response' },
];

export function GlobalNetwork() {
  const [selectedCode, setSelectedCode] = useState('eu-central-1');
  const reducedMotion = useReducedMotion();
  const activeRegion =
    NETWORK_REGIONS.find((r) => r.code === selectedCode) || NETWORK_REGIONS[0];

  return (
    <section
      id="network"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel className="mb-6">03 / MULTI-CLOUD REACH</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              <VerticalCutReveal text={'Everywhere\nstarts here.'} />
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-relaxed text-[var(--secondary-text)]">
              Deploy across major AWS, Azure, and Google Cloud regions worldwide
              with unified routing and failover.
            </p>
          </div>
        </div>

        {/* Network Topology Map Visualization */}
        <div className="mt-14 border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-[var(--accent)]" />
              <span className="font-mono-tech text-xs text-[var(--primary-text)]">
                <TextMorph>
                  {`ACTIVE NODE: ${activeRegion.code.toUpperCase()} (${activeRegion.city})`}
                </TextMorph>
              </span>
            </div>
            <div className="flex items-center gap-6 font-mono-tech text-xs text-[var(--secondary-text)]">
              <TextMorph>{activeRegion.coords}</TextMorph>
              <span className="text-[var(--accent)]">
                RTT{' '}
                <NumberFlow
                  value={parseInt(activeRegion.latency, 10)}
                  suffix="ms"
                />
              </span>
            </div>
          </div>

          <div className="relative aspect-[16/8] min-h-[280px] w-full overflow-hidden bg-[var(--background)]">
            {/* Subtle coordinate grid */}
            <div
              aria-hidden="true"
              className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45"
            />

            <svg
              viewBox="0 0 100 50"
              className="relative z-10 h-full w-full"
              role="img"
              aria-label="Global network backbone topology map showing connected cloud regions"
            >
              {/* Subtle Continent Silhouettes */}
              <g aria-hidden="true">
                {CONTINENT_PATHS.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="var(--surface)"
                    fillOpacity="0.65"
                    stroke="var(--border)"
                    strokeWidth="0.18"
                  />
                ))}
              </g>

              {/* Connection arcs & live data pulses */}
              {NETWORK_PATHS.map(([fromCode, toCode], idx) => {
                const from = NETWORK_REGIONS.find((r) => r.code === fromCode);
                const to = NETWORK_REGIONS.find((r) => r.code === toCode);
                if (!from || !to) return null;

                const fx = from.x;
                const fy = from.y * 0.5;
                const tx = to.x;
                const ty = to.y * 0.5;
                const mx = (fx + tx) / 2;
                const my = Math.min(fy, ty) - 4.5;
                const pathD = `M ${fx} ${fy} Q ${mx} ${my} ${tx} ${ty}`;
                const isHighlighted =
                  fromCode === selectedCode || toCode === selectedCode;

                return (
                  <g key={`${fromCode}-${toCode}`}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isHighlighted ? 'var(--accent)' : 'var(--border)'}
                      strokeOpacity={isHighlighted ? 0.85 : 0.9}
                      strokeWidth={isHighlighted ? 0.28 : 0.18}
                    />
                    {isHighlighted && !reducedMotion && (
                      <circle r="0.42" fill="var(--accent)">
                        <animateMotion
                          dur={`${2.2 + (idx % 3) * 0.4}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Region Nodes */}
              {NETWORK_REGIONS.map((region) => {
                const cx = region.x;
                const cy = region.y * 0.5;
                const isSelected = region.code === selectedCode;
                const alignLeft = region.code === 'eu-west-2';

                return (
                  <g
                    key={region.code}
                    className="cursor-pointer"
                    onClick={() => setSelectedCode(region.code)}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 1.65 : 1.0}
                      fill={isSelected ? 'var(--accent)' : 'var(--muted-text)'}
                      fillOpacity={isSelected ? 0.22 : 0.15}
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 0.58 : 0.38}
                      fill={isSelected ? 'var(--accent)' : 'var(--primary-text)'}
                    />
                    <text
                      x={alignLeft ? cx - 1.2 : cx + 1.1}
                      y={region.code === 'eu-central-1' ? cy + 1.4 : cy + 0.35}
                      textAnchor={alignLeft ? 'end' : 'start'}
                      fill={isSelected ? 'var(--accent)' : 'var(--secondary-text)'}
                      fontSize="1.65"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {region.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive region selector strip */}
          <div className="grid grid-cols-2 border-t border-[var(--border)] sm:grid-cols-4 lg:grid-cols-8">
            {NETWORK_REGIONS.map((region) => {
              const isSelected = region.code === selectedCode;
              return (
                <button
                  key={region.code}
                  type="button"
                  onClick={() => setSelectedCode(region.code)}
                  className={`relative border-b border-r border-[var(--border)] px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer lg:border-b-0 last:border-r-0 ${
                    isSelected
                      ? 'text-[var(--primary-text)]'
                      : 'bg-[var(--surface)] text-[var(--secondary-text)] hover:bg-[var(--surface-elevated)]/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="network-region-highlight"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="pointer-events-none absolute inset-0 bg-[var(--surface-elevated)]"
                    />
                  )}
                  <div className="relative z-10 font-mono-tech text-[11px] text-[var(--accent)]">
                    {region.code}
                  </div>
                  <div className="relative z-10 mt-0.5 truncate text-xs font-medium">
                    {region.city}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fictional Demo Metrics + Fiber Backbone Photo */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
            {DEMO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-center bg-[var(--background)] p-6 sm:p-8"
              >
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--primary-text)] sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-[var(--secondary-text)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <figure className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <img
              data-parallax-img
              src="/images/cloud-network-fiber.jpg"
              alt="High-density enterprise network switch ports with dark braided fiber optic patch cables"
              decoding="async"
              className="h-full max-h-[280px] w-full object-cover"
            />
          </figure>
        </div>

        <p className="mt-4 font-mono-tech text-[11px] text-[var(--muted-text)]">
          * Demonstration metrics only: illustrative targets, not verified
          real-world performance benchmarks.
        </p>
      </Container>
    </section>
  );
}
