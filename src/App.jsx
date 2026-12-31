import React, { Suspense, lazy, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutGroup, MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/ui/Preloader';
import { Hero } from './components/sections/Hero';
import { TrustStrip } from './components/sections/TrustStrip';
import { PlatformIntro } from './components/sections/PlatformIntro';
import { Products } from './components/sections/Products';
import { DeveloperExperience } from './components/sections/DeveloperExperience';
import { Security } from './components/sections/Security';
import { Pricing } from './components/sections/Pricing';
import { FinalCTA } from './components/sections/FinalCTA';
import { useReducedMotion } from './hooks/useReducedMotion';

const GlobalNetwork = lazy(() =>
  import('./components/sections/GlobalNetwork').then((m) => ({
    default: m.GlobalNetwork,
  }))
);

const DashboardPreview = lazy(() =>
  import('./components/sections/DashboardPreview').then((m) => ({
    default: m.DashboardPreview,
  }))
);

gsap.registerPlugin(ScrollTrigger);

function SectionFallback() {
  return (
    <div className="border-b border-[var(--border)] bg-[var(--background)] py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="h-[360px] w-full border border-[var(--border)] bg-[var(--surface)]" />
      </div>
    </div>
  );
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [preloaderDone, setPreloaderDone] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const animatedNodes = new WeakSet();

      const setupScrollAnimations = () => {
        const sections = gsap.utils.toArray('[data-reveal]');
        sections.forEach((section) => {
          if (animatedNodes.has(section)) return;
          animatedNodes.add(section);

          gsap.fromTo(
            section,
            { y: 36, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              immediateRender: false,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

        const images = gsap.utils.toArray('[data-parallax-img]');
        images.forEach((img) => {
          if (animatedNodes.has(img)) return;
          animatedNodes.add(img);

          gsap.fromTo(
            img,
            { scale: 1.07, yPercent: -3 },
            {
              scale: 1.07,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      };

      setupScrollAnimations();

      const mainEl = document.querySelector('main');
      let observer;
      if (mainEl) {
        observer = new MutationObserver(() => {
          setupScrollAnimations();
          ScrollTrigger.refresh();
        });
        observer.observe(mainEl, { childList: true, subtree: true });
      }

      return () => {
        if (observer) observer.disconnect();
      };
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="min-h-screen bg-[var(--background)] text-[var(--primary-text)]">
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1F242D',
                border: '1px solid #2E3643',
                color: '#F2F5F1',
                borderRadius: '12px',
              },
            }}
          />
          <Preloader onComplete={() => setPreloaderDone(true)} />
          <Navbar logoReady={preloaderDone} />
      <main>
        <Hero />
        <TrustStrip />
        <PlatformIntro />
        <Products />
        <Suspense fallback={<SectionFallback />}>
          <GlobalNetwork />
        </Suspense>
        <DeveloperExperience />
        <Suspense fallback={<SectionFallback />}>
          <DashboardPreview />
        </Suspense>
        <Security />
        <Pricing />
        <FinalCTA />
      </main>
          <Footer />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}

export default App;

