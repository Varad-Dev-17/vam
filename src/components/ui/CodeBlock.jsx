import React, { useState } from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Kibo UI-inspired composable CodeBlock primitives with transitions.dev feedback
 */
export function CodeBlock({ children, className = '' }) {
  return (
    <div
      className={`border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {children}
    </div>
  );
}

export function CodeBlockHeader({ children, className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3 ${className}`}
    >
      {children}
    </div>
  );
}

export function CodeBlockCopyButton({ value, label = 'Snippet' }) {
  const [copied, setCopied] = useState(false);
  const [errorShake, setErrorShake] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied to clipboard`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setErrorShake(true);
      toast.error('Clipboard access unavailable');
      setTimeout(() => setErrorShake(false), 400);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex h-8 items-center gap-1.5 border border-[var(--border)] bg-[var(--background)] px-2.5 font-mono-tech text-[11px] text-[var(--secondary-text)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--primary-text)] cursor-pointer ${
        errorShake ? 't-error-shake' : ''
      }`}
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <>
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="text-[var(--accent)]"
          >
            <path
              d="M3 8.5L6.5 12L13 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              className="t-checkmark-path"
            />
          </svg>
          <span className="text-[var(--accent)]">Copied</span>
        </>
      ) : (
        <>
          <Copy size={12} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
