import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import clsx from 'clsx';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { VerticalCutReveal } from '../fancy/VerticalCutReveal';
import {
  CodeBlock,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from '../ui/CodeBlock';
import { DEV_WORKFLOW } from '../../data/products';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TERMINAL_LINES = [
  { type: 'cmd', text: '$ terraform init' },
  { type: 'ok', text: '✓ Providers initialized (aws, azurerm, google)' },
  { type: 'spacer', text: '' },
  { type: 'cmd', text: '$ terraform apply -auto-approve' },
  { type: 'ok', text: '✓ Provisioning VPC & EKS cluster (us-east-1)' },
  { type: 'ok', text: '✓ Configuring Azure & GCP failover targets' },
  { type: 'ok', text: '✓ Infrastructure ready' },
  { type: 'spacer', text: '' },
  { type: 'url', text: '→ https://checkout-api.example.net' },
];

const CONFIG_SNIPPET = `import { createMultiCloudStack } from './infra/stack';

export default createMultiCloudStack({
  service: 'checkout-api',
  providers: {
    aws: { region: 'us-east-1', cluster: 'eks-prod' },
    azure: { region: 'westeurope', failover: true },
    gcp: { region: 'asia-northeast1', cdn: 'cloudflare' },
  },
  scaling: { minNodes: 3, maxNodes: 24 },
});`;

const COPY_CLI = `terraform init\nterraform apply -auto-approve`;

export function DeveloperExperience() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('cli');
  const [visibleLines, setVisibleLines] = useState(
    reducedMotion ? TERMINAL_LINES.length : 1
  );
  const [highlightedConfig, setHighlightedConfig] = useState('');

  useEffect(() => {
    let mounted = true;
    let highlighter;

    Promise.all([
      createHighlighterCore({
        themes: [import('@shikijs/themes/github-dark-default')],
        langs: [import('@shikijs/langs/typescript')],
        engine: createJavaScriptRegexEngine(),
      }),
    ])
      .then(([hl]) => {
        highlighter = hl;
        if (!mounted) return;
        const html = hl.codeToHtml(CONFIG_SNIPPET, {
          lang: 'typescript',
          theme: 'github-dark-default',
        });
        setHighlightedConfig(html);
      })
      .catch(() => {
        if (mounted) setHighlightedConfig('');
      });

    return () => {
      mounted = false;
      if (highlighter) highlighter.dispose();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setVisibleLines(TERMINAL_LINES.length);
      return undefined;
    }

    if (activeTab !== 'cli' || visibleLines >= TERMINAL_LINES.length) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
    }, 340);

    return () => clearTimeout(timer);
  }, [visibleLines, reducedMotion, activeTab]);

  const handleReplay = () => {
    if (reducedMotion) return;
    setActiveTab('cli');
    setVisibleLines(1);
  };

  return (
    <section
      id="developers"
      data-reveal
      className="border-b border-[var(--border)] bg-[var(--background)] py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Editorial Copy & Workflow */}
          <div className="lg:col-span-5">
            <SectionLabel className="mb-6">04 / INFRASTRUCTURE AS CODE</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--primary-text)]">
              <VerticalCutReveal text={'From idea\nto live in minutes.'} />
            </h2>
            <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-[var(--secondary-text)]">
              We codify Terraform modules, Kubernetes clusters, and CI/CD
              pipelines across AWS, Azure, and GCP.
            </p>

            {/* Developer Workflow 01-04 */}
            <div className="mt-10 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {DEV_WORKFLOW.map((step) => (
                <div
                  key={step.index}
                  className="grid grid-cols-12 items-baseline gap-4 py-4"
                >
                  <span className="col-span-4 font-mono-tech text-xs text-[var(--accent)]">
                    {step.index} / {step.title}
                  </span>
                  <span className="col-span-8 text-sm text-[var(--secondary-text)]">
                    {step.description}
                  </span>
                </div>
              ))}
            </div>

            {/* Minimalist Engineering Desk Photography */}
            <figure className="mt-8 overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              <img
                data-parallax-img
                src="/images/devops-terminal-desk.jpg"
                alt="Dark anodized aluminum mechanical keyboard and trackpad on a matte slate engineering desk"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
          </div>

          {/* Right: Kibo UI CodeBlock with Shiki + CLI Terminal */}
          <div className="lg:col-span-7 lg:pl-6">
            <CodeBlock>
              <CodeBlockHeader>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('cli')}
                    className={clsx(
                      'px-2.5 py-1 font-mono-tech text-xs transition-colors duration-150 cursor-pointer',
                      activeTab === 'cli'
                        ? 'bg-[var(--surface-elevated)] text-[var(--primary-text)] border border-[var(--border)]'
                        : 'text-[var(--muted-text)] hover:text-[var(--primary-text)]'
                    )}
                  >
                    terraform-cli
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('config')}
                    className={clsx(
                      'px-2.5 py-1 font-mono-tech text-xs transition-colors duration-150 cursor-pointer',
                      activeTab === 'config'
                        ? 'bg-[var(--surface-elevated)] text-[var(--primary-text)] border border-[var(--border)]'
                        : 'text-[var(--muted-text)] hover:text-[var(--primary-text)]'
                    )}
                  >
                    stack.config.ts
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {!reducedMotion && activeTab === 'cli' && (
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex h-8 items-center gap-1.5 border border-[var(--border)] bg-[var(--background)] px-2.5 font-mono-tech text-[11px] text-[var(--secondary-text)] transition-colors duration-150 hover:text-[var(--primary-text)] cursor-pointer"
                      aria-label="Replay terminal animation"
                    >
                      <RotateCcw size={12} aria-hidden="true" />
                      Replay
                    </button>
                  )}
                  <CodeBlockCopyButton
                    value={activeTab === 'cli' ? COPY_CLI : CONFIG_SNIPPET}
                    label={activeTab === 'cli' ? 'CLI commands' : 'Config snippet'}
                  />
                </div>
              </CodeBlockHeader>

              {activeTab === 'cli' ? (
                <div className="min-h-[300px] bg-[var(--surface-terminal)] p-6 font-mono-tech text-sm leading-7">
                  {TERMINAL_LINES.slice(0, visibleLines).map((line, idx) => {
                    if (line.type === 'spacer') {
                      return <div key={idx} className="h-3" />;
                    }
                    if (line.type === 'cmd') {
                      return (
                        <div key={idx} className="text-[var(--primary-text)]">
                          {line.text}
                        </div>
                      );
                    }
                    if (line.type === 'ok') {
                      return (
                        <div key={idx} className="text-[var(--accent)]">
                          {line.text}
                        </div>
                      );
                    }
                    return (
                      <div key={idx} className="text-[var(--secondary-text)]">
                        {line.text}
                      </div>
                    );
                  })}
                  {visibleLines < TERMINAL_LINES.length && !reducedMotion && (
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-block h-4 w-2 animate-pulse bg-[var(--accent)]"
                    />
                  )}
                </div>
              ) : (
                <div className="min-h-[300px] overflow-x-auto bg-[var(--surface-terminal)] p-6 font-mono-tech text-sm leading-7">
                  {highlightedConfig ? (
                    <div
                      className="[&>pre]:!bg-transparent [&>pre]:!m-0 [&>pre]:!p-0"
                      dangerouslySetInnerHTML={{ __html: highlightedConfig }}
                    />
                  ) : (
                    <pre className="m-0 text-[var(--primary-text)]">
                      <code>{CONFIG_SNIPPET}</code>
                    </pre>
                  )}
                </div>
              )}

              <div className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 font-mono-tech text-[11px] text-[var(--muted-text)]">
                Simulated CLI and configuration for demonstration purposes.
              </div>
            </CodeBlock>
          </div>
        </div>
      </Container>
    </section>
  );
}
