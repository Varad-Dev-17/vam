import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Kibo UI-inspired composable CodeBlock primitives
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied to clipboard`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      toast.error('Clipboard access unavailable');
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-8 items-center gap-1.5 border border-[var(--border)] bg-[var(--background)] px-2.5 font-mono-tech text-[11px] text-[var(--secondary-text)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--primary-text)] cursor-pointer"
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <>
          <Check
            size={12}
            className="text-[var(--accent)]"
            aria-hidden="true"
          />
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

