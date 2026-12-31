import React, { useState } from 'react';
import { TextMorph } from 'torph/react';
import NumberFlow from '@number-flow/react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import { NETWORK_REGIONS } from '../../data/products';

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

const DEMO_STATS = [
  { value: '30+', label: 'Supported cloud regions' },
  { value: '150+', label: 'Global edge PoPs' },
  { value: '99.99%', label: 'Target multi-region SLA' },
  { value: '< 25ms', label: 'Target edge response' },
];

export function GlobalNetwork() {
  const [selectedCode, setSelectedCode] = useState('eu-central-1');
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
              {/* Connection arcs */}
              {NETWORK_PATHS.map(([fromCode, toCode]) => {
                const from = NETWORK_REGIONS.find((r) => r.code === fromCode);
                const to = NETWORK_REGIONS.find((r) => r.code === toCode);
                if (!from || !to) return null;

                const fx = from.x;
                const fy = from.y * 0.5;
                const tx = to.x;
                const ty = to.y * 0.5;
                const mx = (fx + tx) / 2;
                const my = Math.min(fy, ty) - 4.5;
                const isHighlighted =
                  fromCode === selectedCode || toCode === selectedCode;

                return (
                  <path
                    key={`${fromCode}-${toCode}`}
                    d={`M ${fx} ${fy} Q ${mx} ${my} ${tx} ${ty}`}
                    fill="none"
                    stroke={isHighlighted ? '#ADFF2F' : '#2E3643'}
                    strokeOpacity={isHighlighted ? 0.78 : 0.9}
                    strokeWidth={isHighlighted ? 0.28 : 0.18}
                  />
                );
              })}

              {/* Region Nodes */}
              {NETWORK_REGIONS.map((region) => {
                const cx = region.x;
                const cy = region.y * 0.5;
                const isSelected = region.code === selectedCode;

                return (
                  <g
                    key={region.code}
                    className="cursor-pointer"
                    onClick={() => setSelectedCode(region.code)}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 1.5 : 1.0}
                      fill={isSelected ? '#ADFF2F' : '#848E9E'}
                      fillOpacity={isSelected ? 0.22 : 0.15}
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 0.55 : 0.38}
                      fill={isSelected ? '#ADFF2F' : '#F2F5F1'}
                    />
                    <text
                      x={cx + 1.1}
                      y={
                        region.code === 'eu-west-2' ||
                        region.code === 'eu-central-1'
                          ? cy + 2.2
                          : cy + 0.35
                      }
                      fill={isSelected ? '#ADFF2F' : '#B4BCC9'}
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
                  className={`border-b border-r border-[var(--border)] px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer lg:border-b-0 last:border-r-0 ${
                    isSelected
                      ? 'bg-[var(--surface-elevated)] text-[var(--primary-text)]'
                      : 'bg-[var(--surface)] text-[var(--secondary-text)] hover:bg-[var(--surface-elevated)]/60'
                  }`}
                >
                  <div className="font-mono-tech text-[11px] text-[var(--accent)]">
                    {region.code}
                  </div>
                  <div className="mt-0.5 truncate text-xs font-medium">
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
              <div key={stat.label} className="flex flex-col justify-center bg-[var(--background)] p-6 sm:p-8">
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

