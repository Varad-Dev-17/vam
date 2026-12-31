import React, { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { useReducedMotion } from '../hooks/useReducedMotion';

const GLOBE_MARKERS = [
  { location: [39.04, -77.48], size: 0.045, id: 'usa', country: 'USA' }, // Ashburn
  { location: [37.77, -122.41], size: 0.04 }, // San Francisco
  { location: [51.5, -0.12], size: 0.045, id: 'uk', country: 'UK' }, // London
  { location: [50.11, 8.68], size: 0.045, id: 'germany', country: 'Germany' }, // Frankfurt
  { location: [35.67, 139.65], size: 0.045, id: 'japan', country: 'Japan' }, // Tokyo
  { location: [1.35, 103.81], size: 0.04, id: 'singapore', country: 'Singapore' }, // Singapore
  { location: [-33.86, 151.2], size: 0.035, id: 'australia', country: 'Australia' }, // Sydney
  { location: [-23.55, -46.63], size: 0.035, id: 'brazil', country: 'Brazil' }, // Sao Paulo
  { location: [19.07, 72.87], size: 0.035, id: 'india', country: 'India' }, // Mumbai
  { location: [53.34, -6.26], size: 0.032 }, // Dublin
  { location: [37.56, 126.97], size: 0.032, id: 'korea', country: 'South Korea' }, // Seoul
  { location: [43.65, -79.38], size: 0.032 }, // Toronto
  { location: [59.32, 18.06], size: 0.032 }, // Stockholm
  { location: [-33.92, 18.42], size: 0.032, id: 'south-africa', country: 'South Africa' }, // Cape Town
];

const GLOBE_ARCS = [
  { from: [39.04, -77.48], to: [51.5, -0.12] },
  { from: [37.77, -122.41], to: [39.04, -77.48] },
  { from: [37.77, -122.41], to: [35.67, 139.65] },
  { from: [51.5, -0.12], to: [50.11, 8.68] },
  { from: [50.11, 8.68], to: [19.07, 72.87] },
  { from: [19.07, 72.87], to: [1.35, 103.81] },
  { from: [1.35, 103.81], to: [35.67, 139.65] },
  { from: [39.04, -77.48], to: [-23.55, -46.63] },
];

function StaticGlobeFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="Global infrastructure network visualization"
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full max-h-[460px] w-full max-w-[460px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="200"
          cy="200"
          r="148"
          fill="#1F242D"
          stroke="#2E3643"
          strokeWidth="1.2"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="148"
          ry="56"
          stroke="#323B4A"
          strokeWidth="1"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="56"
          ry="148"
          stroke="#323B4A"
          strokeWidth="1"
        />
        <circle cx="110" cy="170" r="4" fill="#ADFF2F" />
        <circle cx="286" cy="165" r="4" fill="#ADFF2F" />
        <circle cx="128" cy="240" r="3" fill="#F2F5F1" />
        <circle cx="296" cy="220" r="4" fill="#ADFF2F" />
        <circle cx="204" cy="142" r="3.5" fill="#ADFF2F" />
      </svg>
    </div>
  );
}

export function GlobeScene() {
  const canvasRef = useRef(null);
  const pointerInteracting = useRef(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0.6);
  const reducedMotion = useReducedMotion();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return undefined;
      }
    } catch {
      setWebglSupported(false);
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let width = canvas.offsetWidth || 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 520;
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    let globe;
    let rafId = 0;

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * dpr,
        height: width * dpr,
        phi: phiRef.current,
        theta: 0.24,
        dark: 1,
        diffuse: 1.4,
        mapSamples: width < 480 ? 12000 : 20000,
        mapBrightness: 6,
        mapBaseBrightness: 0.14,
        baseColor: [0.22, 0.26, 0.33],
        markerColor: [0.678, 1.0, 0.184],
        glowColor: [0.16, 0.2, 0.26],
        markerElevation: 0,
        markerSurface: 1,
        arcColor: [0.678, 1.0, 0.184],
        arcWidth: 0.26,
        arcHeight: 0.08,
        markers: GLOBE_MARKERS,
        arcs: GLOBE_ARCS,
      });

      const tick = () => {
        if (!reducedMotion && pointerInteracting.current === null && !document.hidden) {
          phiRef.current += 0.003;
        }
        globe.update({
          phi: phiRef.current + pointerInteractionMovement.current,
          width: width * dpr,
          height: width * dpr,
        });
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } catch {
      setWebglSupported(false);
      return () => window.removeEventListener('resize', onResize);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      if (globe) globe.destroy();
    };
  }, [reducedMotion]);

  if (!webglSupported) {
    return <StaticGlobeFallback />;
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="Interactive global infrastructure globe"
    >
      <div className="relative aspect-square w-full max-w-[540px] lg:max-w-[600px]">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            pointerInteracting.current =
              e.clientX - pointerInteractionMovement.current * 200;
            if (canvasRef.current) {
              canvasRef.current.style.cursor = 'grabbing';
            }
          }}
          onPointerUp={() => {
            pointerInteracting.current = null;
            if (canvasRef.current) {
              canvasRef.current.style.cursor = 'grab';
            }
          }}
          onPointerOut={() => {
            pointerInteracting.current = null;
            if (canvasRef.current) {
              canvasRef.current.style.cursor = 'grab';
            }
          }}
          onMouseMove={(e) => {
            if (pointerInteracting.current !== null) {
              const delta = e.clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta * 0.005;
            }
          }}
          onTouchMove={(e) => {
            if (pointerInteracting.current !== null && e.touches[0]) {
              const delta = e.touches[0].clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta * 0.005;
            }
          }}
          className="h-full w-full cursor-grab touch-none select-none"
        />
        {GLOBE_MARKERS.filter((m) => m.id && m.country).map((marker) => (
          <div
            key={marker.id}
            aria-hidden="true"
            className="globe-country-label pointer-events-none select-none whitespace-nowrap border border-[var(--border)] bg-[var(--background)]/85 px-1.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--primary-text)] backdrop-blur-xs"
            style={{
              positionAnchor: `--cobe-${marker.id}`,
              opacity: `var(--cobe-visible-${marker.id}, 0)`,
              filter: `blur(calc((1 - var(--cobe-visible-${marker.id}, 0)) * 6px))`,
            }}
          >
            {marker.country}
          </div>
        ))}
      </div>
    </div>
  );
}
