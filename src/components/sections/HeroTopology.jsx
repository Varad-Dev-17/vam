import React, { useState } from 'react';
import { motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { TextMorph } from 'torph/react';
import clsx from 'clsx';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const PROVIDERS = [
  {
    id: 'all',
    label: 'Multi-Cloud',
    region: 'us-east-1 / westeurope / asia-northeast1',
    clusters: 12,
    latency: 14,
    edge: 'Cloudflare Anycast / CloudFront',
    compute: 'EKS + AKS + GKE Mesh',
    data: 'RDS Postgres / Cloud SQL / Redis',
  },
  {
    id: 'aws',
    label: 'AWS',
    region: 'us-east-1 (N. Virginia) / eu-central-1',
    clusters: 6,
    latency: 11,
    edge: 'Amazon CloudFront + Route 53',
    compute: 'Amazon EKS + EC2 Auto Scaling',
    data: 'Amazon RDS + S3 + KMS',
  },
  {
    id: 'azure',
    label: 'Azure',
    region: 'westeurope / eastus2',
    clusters: 3,
    latency: 15,
    edge: 'Azure Front Door + Traffic Manager',
    compute: 'Azure Kubernetes Service (AKS)',
    data: 'Azure Database + Blob Storage',
  },
  {
    id: 'gcp',
    label: 'GCP',
    region: 'asia-northeast1 (Tokyo) / us-west1',
    clusters: 3,
    latency: 12,
    edge: 'Cloud CDN + Global Load Balancer',
    compute: 'Google Kubernetes Engine (GKE)',
    data: 'Cloud SQL + Cloud Storage',
  },
];

const LAYERS = [
  { code: 'L3', title: 'EDGE & INGRESS', key: 'edge' },
  { code: 'L2', title: 'ORCHESTRATION & COMPUTE', key: 'compute' },
  { code: 'L1', title: 'DATA & SECURITY FABRIC', key: 'data' },
];

export function HeroTopology() {
  const [activeId, setActiveId] = useState('all');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const current = PROVIDERS.find((p) => p.id === activeId) || PROVIDERS[0];

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 6, y: nx * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-full w-full items-center justify-center"
      style={{ perspective: '1100px' }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { rotateX: tilt.x, rotateY: tilt.y }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="w-full max-w-[580px] border border-[var(--border)] bg-[var(--surface)]"
      >
        {/* Top Control Bar + Provider Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[var(--accent)]" />
            <span className="font-mono-tech text-xs text-[var(--primary-text)]">
              CONTROL PLANE
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter cloud provider topology"
            className="flex items-center gap-1"
          >
            {PROVIDERS.map((provider) => {
              const isSelected = provider.id === activeId;
              return (
                <button
                  key={provider.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(provider.id)}
                  className={clsx(
                    'relative px-2.5 py-1 font-mono-tech text-[11px] transition-colors duration-150 cursor-pointer',
                    isSelected
                      ? 'text-[var(--background)]'
                      : 'text-[var(--secondary-text)] hover:text-[var(--primary-text)]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-provider-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{provider.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Region Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-terminal)] px-5 py-3 font-mono-tech text-xs">
          <span className="text-[var(--secondary-text)]">
            <TextMorph>{current.region}</TextMorph>
          </span>
          <span className="text-[var(--accent)]">
            <NumberFlow value={current.latency} suffix="ms RTT" />
          </span>
        </div>

        {/* 3-Layer Multi-Cloud Fabric Stack */}
        <div className="space-y-3 p-5 sm:p-6">
          {LAYERS.map((layer, idx) => (
            <div
              key={layer.code}
              className="border border-[var(--border)] bg-[var(--background)] p-4 transition-colors duration-200 hover:border-[var(--accent)]/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-[var(--muted-text)]">
                  {layer.code} / {layer.title}
                </span>
                <span className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                  ACTIVE
                </span>
              </div>

              <div className="mt-2 font-display text-base font-semibold text-[var(--primary-text)] sm:text-lg">
                <TextMorph>{current[layer.key]}</TextMorph>
              </div>

              {idx < LAYERS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="mt-3 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--muted-text)]"
                >
                  <span className="h-px flex-1 bg-[var(--border)]" />
                  <span>ENCRYPTED MESH</span>
                  <span className="h-px flex-1 bg-[var(--border)]" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Telemetry Strip */}
        <div className="grid grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)] bg-[var(--surface-elevated)]">
          <div className="px-4 py-3">
            <div className="font-mono-tech text-[10px] text-[var(--muted-text)]">
              CLUSTERS
            </div>
            <div className="mt-0.5 font-display text-lg font-semibold text-[var(--primary-text)]">
              <NumberFlow value={current.clusters} />
            </div>
          </div>
          <div className="px-4 py-3">
            <div className="font-mono-tech text-[10px] text-[var(--muted-text)]">
              ROUTING
            </div>
            <div className="mt-0.5 font-display text-lg font-semibold text-[var(--primary-text)]">
              Anycast
            </div>
          </div>
          <div className="px-4 py-3">
            <div className="font-mono-tech text-[10px] text-[var(--muted-text)]">
              POSTURE
            </div>
            <div className="mt-0.5 font-display text-lg font-semibold text-[var(--accent)]">
              Zero-Trust
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

