import React from 'react';
import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { SectionLabel } from '../ui/SectionLabel';
import { Magnetic } from '../ui/MotionPrimitives';
import { LetterSwap } from '../fancy/LetterSwap';
import { CloudFabric3D } from '../../three/CloudFabric3D';

const HERO_TRANSITION = {
  duration: 0.65,
  ease: [0.16, 1, 0.3, 1],
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden border-b border-[var(--border)] bg-[var(--background)] pt-[72px]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-35"
      />
      {/* Halogen ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px circle at 86% 16%, rgba(173, 255, 47, 0.13), transparent 65%)',
        }}
      />

      <Container className="relative z-10 py-10 lg:py-0">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left 45–50%: Editorial Typography & Actions */}
          <div className="flex flex-col items-start lg:col-span-6 lg:pr-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...HERO_TRANSITION, delay: 0.05 }}
              className="mb-6"
            >
              <SectionLabel>MULTI-CLOUD & INFRASTRUCTURE SERVICES</SectionLabel>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...HERO_TRANSITION, delay: 0.12 }}
              className="font-display text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--primary-text)]"
            >
              Infrastructure
              <br />
              beyond limits<span className="text-[var(--accent)]">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...HERO_TRANSITION, delay: 0.2 }}
              className="mt-6 max-w-[46ch] text-base leading-relaxed text-[var(--secondary-text)] sm:text-lg"
            >
              VAM architects, deploys, and manages production workloads across
              AWS, Microsoft Azure, Google Cloud, and edge networks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...HERO_TRANSITION, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <Button href="#cta" variant="primary" size="lg">
                  <LetterSwap label="Book a discovery call" /> ↗
                </Button>
              </Magnetic>
              <Button href="#products" variant="secondary" size="lg">
                <LetterSwap label="Explore services" />
              </Button>
            </motion.div>

            {/* Technical metadata anchor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...HERO_TRANSITION, delay: 0.36 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[var(--border)] pt-5 font-mono-tech text-xs text-[var(--muted-text)]"
            >
              <span>01 / Multi-cloud delivery</span>
              <span className="text-[var(--secondary-text)]">
                AWS / Azure / GCP / Kubernetes
              </span>
            </motion.div>
          </div>

          {/* Right 50–55%: Interactive 3D Multi-Cloud Compute Lattice */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative flex h-[360px] w-full items-center justify-center sm:h-[440px] lg:col-span-6 lg:h-[580px]"
          >
            <CloudFabric3D />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
