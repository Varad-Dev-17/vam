import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../../data/navigation';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[var(--z-nav)] border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ${
        scrolled
          ? 'border-[var(--border)]/65 bg-[var(--background)]/40 backdrop-blur-[4px] shadow-[0_4px_24px_rgba(0,0,0,0.22),inset_0_-1px_0_rgba(242,245,241,0.06)]'
          : 'border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        {/* Left: Brand */}
        <a
          href="#hero"
          className="font-display text-xl font-bold tracking-tight text-[var(--primary-text)]"
          aria-label="VAM. Home"
        >
          VAM<span className="text-[var(--accent)]">.</span>
        </a>

        {/* Center: Primary Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-[var(--primary-text)] ${
                scrolled
                  ? 'text-[var(--primary-text)]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]'
                  : 'text-[var(--secondary-text)]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Sales Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Button href="#cta" variant="primary" size="sm">
            Book a call ↗
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--primary-text)] md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[var(--border)] bg-[var(--background)] px-5 py-6 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Primary">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[var(--border-subtle)] text-base font-medium text-[var(--primary-text)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                href="#pricing"
                variant="secondary"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Engagements
              </Button>
              <Button
                href="#cta"
                variant="primary"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book a call ↗
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

