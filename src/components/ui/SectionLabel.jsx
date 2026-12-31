import React from 'react';

export function SectionLabel({ children, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 bg-[var(--accent)]"
      />
      <span className="font-mono-tech text-xs tracking-[0.14em] text-[var(--secondary-text)] uppercase">
        {children}
      </span>
    </div>
  );
}

