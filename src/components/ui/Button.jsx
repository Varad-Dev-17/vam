import React from 'react';
import clsx from 'clsx';

const VARIANT_CLASSES = {
  primary:
    'btn-anim-primary bg-[var(--accent)] text-[#161A21] font-medium border border-[var(--accent)]',
  secondary:
    'btn-anim-secondary bg-[var(--surface)]/55 text-[var(--primary-text)] font-medium border border-[var(--accent)]/45',
  ghost:
    'btn-anim-ghost bg-transparent text-[var(--secondary-text)] border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-sm',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const combined = clsx(
    'btn-anim relative inline-flex items-center justify-center overflow-hidden font-body cursor-pointer disabled:opacity-45 disabled:pointer-events-none select-none',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className
  );

  const content = (
    <>
      <span className="btn-anim-bg" aria-hidden="true" />
      <span className="btn-anim-sheen" aria-hidden="true" />
      <span className="btn-anim-track relative z-10 inline-flex items-center justify-center overflow-hidden">
        <span className="btn-anim-label inline-flex items-center justify-center gap-2">
          {children}
        </span>
        <span
          className="btn-anim-clone pointer-events-none absolute inset-0 inline-flex items-center justify-center gap-2"
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={combined} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={combined} {...props}>
      {content}
    </button>
  );
}

