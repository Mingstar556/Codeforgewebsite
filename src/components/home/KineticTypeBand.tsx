import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function KineticTypeBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.cf-kin-1',
          { x: -160 },
          {
            x: 120,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.95 },
          }
        );

        gsap.fromTo(
          '.cf-kin-2',
          { x: 160 },
          {
            x: -120,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.95 },
          }
        );

        gsap.fromTo(
          '.cf-kin-3',
          { x: -100 },
          {
            x: 100,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.05 },
          }
        );

        gsap.fromTo(
          '.cf-kin-arc',
          { rotate: 0, opacity: 0.2 },
          {
            rotate: 90,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.05 },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Capabilities marquee"
      className="relative overflow-hidden border-y border-[var(--cf-border)] bg-[#060a0d]/90 py-16 select-none sm:py-24"
    >
      {/* Rotating AnajakDev-style dashed SVG arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="cf-kin-arc pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 text-[var(--cf-lime)]"
      >
        <circle
          cx="200"
          cy="200"
          r="178"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="10 14"
        />
      </svg>

      <div className="relative z-10 mx-auto mb-8 flex max-w-[var(--cf-max-w)] items-center justify-between px-5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--cf-ink-muted)] sm:px-8">
        <span className="text-[var(--cf-lime)]">codeforge.site // kinetic stage</span>
        <span className="hidden sm:inline">Scroll to steer motion</span>
      </div>

      <div className="relative z-10 flex flex-col gap-5 sm:gap-7">
        <div
          className="cf-kin-1 whitespace-nowrap font-[var(--cf-font-display)] font-bold uppercase leading-none text-[var(--cf-ink)]"
          style={{ fontSize: 'clamp(2.4rem, 6.2vw, 5.4rem)', willChange: 'transform' }}
        >
          E-COMMERCE — <span className="text-[var(--cf-lime)]">FAST</span> · MOBILE-FIRST · TELEGRAM FLOW —
        </div>
        <div
          className="cf-kin-2 whitespace-nowrap text-right font-[var(--cf-font-display)] font-bold uppercase leading-none text-[var(--cf-ink-soft)]"
          style={{ fontSize: 'clamp(2.4rem, 6.2vw, 5.4rem)', willChange: 'transform' }}
        >
          2-MONTH <span className="text-[var(--cf-emerald)]">WARRANTY</span> — HOSTING · CARE PACKAGE —
        </div>
        <div
          className="cf-kin-3 whitespace-nowrap font-[var(--cf-font-display)] font-bold uppercase leading-none text-[var(--cf-ink-muted)]"
          style={{ fontSize: 'clamp(2rem, 5vw, 4.4rem)', willChange: 'transform' }}
        >
          REACT · NEXT.JS · <span className="text-[var(--cf-cyan)]">GSAP 60FPS</span> · EN / KH BILINGUAL —
        </div>
      </div>
    </section>
  );
}
