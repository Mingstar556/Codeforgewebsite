import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { HoverButton } from '../ui/HoverButton';
import { PhoneMockup } from '../ui/PhoneMockup';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, lang } = useLanguage();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-hero-in]', {
          y: 30,
          opacity: 0,
          duration: 1.05,
          stagger: 0.13,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[var(--cf-bg)] px-4 pb-10 pt-[4.75rem] sm:px-8 sm:pb-20 sm:pt-24 lg:pb-28 lg:pt-28"
      style={{ backgroundImage: 'var(--cf-gradient-ambient)' }}
    >
      <div className="mx-auto grid max-w-[var(--cf-max-w)] items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">
        {/* Kinetic Editorial Headline (Fintra × Trend Forecasting energy) */}
        <div className="relative z-10 flex flex-col items-start">
          <div
            data-hero-in
            className="inline-flex items-center gap-2 rounded-full border border-[var(--cf-border)] bg-[var(--cf-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--cf-lime)]"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h1
            data-hero-in
            className={`mt-4 font-bold uppercase tracking-[-0.035em] text-[var(--cf-ink)] sm:mt-6 ${
              lang === 'km' ? 'leading-[1.35]' : lang === 'cn' ? 'leading-[1.22]' : 'leading-[0.94]'
            }`}
            style={{ fontSize: 'clamp(2.2rem, 6.2vw, 5.4rem)' }}
          >
            <span className="block">{t.hero.headlineTop}</span>
            <span className="block">{t.hero.headlineMid}</span>
            <span className="block text-[var(--cf-lime)]">{t.hero.headlineAccent}</span>
          </h1>

          <p
            data-hero-in
            className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:mt-6 sm:text-lg"
          >
            {t.hero.sub}
          </p>

          <div data-hero-in className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
            <HoverButton to="/contact" variant="primary">
              {t.hero.ctaPrimary}
            </HoverButton>
            <HoverButton to="/work" variant="secondary">
              {t.hero.ctaSecondary}
            </HoverButton>
          </div>

          <p data-hero-in className="mt-5 text-xs font-medium text-[var(--cf-ink-muted)]">
            {t.hero.microNote}
          </p>
        </div>

        {/* Overlapping Floating Phone Mockup with subtle drift + 3D hover tilt */}
        <div data-hero-in className="cf-float-y relative flex justify-center lg:justify-end">
          <div
            className="pointer-events-none absolute -inset-6 rounded-full opacity-60"
            style={{
              background:
                'radial-gradient(50% 50% at 50% 50%, rgba(161,225,73,0.18), rgba(38,207,140,0.06) 55%, transparent 80%)',
            }}
            aria-hidden="true"
          />
          <PhoneMockup mode="hero" className="relative z-10 lg:rotate-[2deg]" />
        </div>
      </div>
    </section>
  );
}
