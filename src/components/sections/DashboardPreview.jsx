import React, { useState } from 'react';
import NumberFlow from '@number-flow/react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';

const CPU_SERIES = [
  { time: '00:00', cpu: 34, latency: 18 },
  { time: '04:00', cpu: 29, latency: 16 },
  { time: '08:00', cpu: 46, latency: 21 },
  { time: '12:00', cpu: 52, latency: 23 },
  { time: '16:00', cpu: 48, latency: 20 },
  { time: '20:00', cpu: 42, latency: 19 },
  { time: '24:00', cpu: 42, latency: 18 },
];

const METRICS = [
  { label: 'CPU usage', value: 42, suffix: '%', decimals: 0, detail: 'Nominal across 24 nodes' },
  { label: 'Memory usage', value: 68, suffix: '%', decimals: 0, detail: '108.8 / 160 GB allocated' },
  { label: 'Network traffic', value: 1.8, suffix: ' GB/s', decimals: 1, detail: 'Ingress + egress aggregate' },
  { label: 'Active instances', value: 24, suffix: '', decimals: 0, detail: '6 regions online' },
];

const DEPLOYMENTS = [
  { id: 'dep-941a', service: 'checkout-api', region: 'aws / us-east-1', status: 'Healthy', time: '2m ago' },
  { id: 'dep-940f', service: 'billing-worker', region: 'azure / westeurope', status: 'Healthy', time: '14m ago' },
  { id: 'dep-938c', service: 'edge-router', region: 'gcp / asia-northeast1', status: 'Healthy', time: '1h ago' },
];

function EvilChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 font-mono-tech text-xs text-[var(--primary-text)]">
      <div className="text-[var(--muted-text)]">{label}</div>
      <div className="mt-1 flex items-center gap-2">
        <span className="h-2 w-2 bg-[var(--accent)]" />
        <span>CPU: {payload[0].value}%</span>
      </div>
    </div>
  );
}

export function DashboardPreview() {
  const [hoveredCpu, setHoveredCpu] = useState(42);

  return (
    <section
      id="dashboard"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel className="mb-6">05 / UNIFIED OPERATIONS</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              <VerticalCutReveal text={'Know what\nyour cloud is doing.'} />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-relaxed text-[var(--secondary-text)]">
              Monitor cluster health, latency, and deployment activity across
              AWS, Azure, and Google Cloud in one place.
            </p>
          </div>
        </div>

        {/* Product Preview Frame */}
        <div className="border border-[var(--border)] bg-[var(--surface)]">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-[var(--accent)]" />
              <span className="font-mono-tech text-xs text-[var(--primary-text)]">
                MULTI-CLOUD CONSOLE // AWS / AZURE / GCP
              </span>
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--muted-text)]">
              SAMPLE DASHBOARD DATA
            </span>
          </div>

          {/* Key Metric Row */}
          <div className="grid grid-cols-2 gap-px border-b border-[var(--border)] bg-[var(--border)] lg:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-[var(--surface)] p-5 sm:p-6">
                <div className="text-xs text-[var(--secondary-text)]">
                  {m.label}
                </div>
                <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--primary-text)] sm:text-3xl">
                  <NumberFlow
                    value={m.value}
                    suffix={m.suffix}
                    format={{
                      minimumFractionDigits: m.decimals,
                      maximumFractionDigits: m.decimals,
                    }}
                  />
                </div>
                <div className="mt-1 font-mono-tech text-[11px] text-[var(--muted-text)]">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Main Dashboard Grid: EvilCharts-style AreaChart + Activity */}
          <div className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="p-5 sm:p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--primary-text)]">
                  Aggregate CPU utilization (24h)
                </span>
                <span className="font-mono-tech text-xs text-[var(--accent)]">
                  <NumberFlow value={hoveredCpu} suffix="% READOUT" />
                </span>
              </div>

              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={CPU_SERIES}
                    margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                    onMouseMove={(state) => {
                      if (state?.activePayload?.[0]?.value != null) {
                        setHoveredCpu(state.activePayload[0].value);
                      }
                    }}
                    onMouseLeave={() => setHoveredCpu(42)}
                  >
                    <defs>
                      <linearGradient id="evilCpuGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="time"
                      stroke="var(--muted-text)"
                      tick={{ fill: 'var(--muted-text)', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      stroke="var(--muted-text)"
                      tick={{ fill: 'var(--muted-text)', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<EvilChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="cpu"
                      stroke="var(--accent)"
                      strokeWidth={2}
                      fill="url(#evilCpuGradient)"
                      activeDot={{ r: 4, fill: 'var(--accent)', stroke: 'var(--background)', strokeWidth: 2 }}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Deployment Activity & Region Overview */}
            <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--primary-text)]">
                    Recent deployment activity
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--muted-text)]">
                    LIVE STREAM
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                  {DEPLOYMENTS.map((dep) => (
                    <div
                      key={dep.id}
                      className="flex items-center justify-between py-3 text-xs"
                    >
                      <div>
                        <div className="font-mono-tech text-[var(--primary-text)]">
                          {dep.service}
                        </div>
                        <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--muted-text)]">
                          {dep.id} / {dep.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--accent)]">
                          <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                          {dep.status}
                        </span>
                        <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--muted-text)]">
                          {dep.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-tech text-[11px] text-[var(--muted-text)]">
                <span>RESOURCE STATUS: ALL SYSTEMS NOMINAL</span>
                <span>SAMPLE DATA</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
