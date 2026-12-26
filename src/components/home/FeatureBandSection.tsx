import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export function FeatureBandSection() {
  const { t } = useLanguage();
  const bandRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.94, y: 24 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top 85%',
              end: 'top 30%',
              scrub: 0.95,
            },
          }
        );

        gsap.from('[data-band-card]', {
          y: 26,
          opacity: 0,
          duration: 0.82,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }, bandRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={bandRef} className="bg-[var(--cf-bg)] px-4 py-10 sm:px-8 sm:py-16 lg:py-24">
      <div
        ref={frameRef}
        style={{ willChange: 'transform' }}
        className="mx-auto max-w-[var(--cf-max-w)] overflow-hidden rounded-2xl border border-[rgba(161,225,73,0.35)] bg-[linear-gradient(145deg,#a1e149_0%,#26cf8c_62%,#0f4f4c_100%)] p-4 text-[#070b0d] sm:rounded-[28px] sm:p-10 lg:rounded-[36px] lg:p-14"
      >
        <div className="flex flex-col gap-2 sm:gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#070b0d]/75 sm:text-xs sm:tracking-[0.24em]">
            {t.featureBand.eyebrow}
          </span>
          <h2 className="max-w-3xl text-[1.65rem] font-bold leading-[1.08] text-[#070b0d] sm:text-4xl lg:text-5xl">
            {t.featureBand.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#070b0d]/80 sm:text-lg">
            {t.featureBand.sub}
          </p>
        </div>

        {/* Trend-Forecasting-inspired 01 / 02 / 03 dark inset cards */}
        <div className="mt-6 grid gap-3 sm:mt-10 md:grid-cols-3 lg:gap-5">
          {t.featureBand.cards.map((card) => (
            <article
              key={card.num}
              data-band-card
              className="cf-card-hover flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b1216] p-4 text-[var(--cf-ink)] sm:rounded-2xl sm:p-7"
            >
              <span className="font-[var(--cf-font-display)] text-4xl font-bold leading-none text-[var(--cf-lime)] sm:text-6xl">
                {card.num}
              </span>
              <div className="mt-4 sm:mt-8">
                <h3 className="text-lg font-bold text-[var(--cf-ink)] sm:text-xl">{card.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:mt-2.5 sm:text-sm">
                  {card.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070b0d]/75 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
          <span>CodeForge Guarantee</span>
          <span>Build · 2-Mo Warranty · Hosting</span>
        </div>
      </div>
    </section>
  );
}
