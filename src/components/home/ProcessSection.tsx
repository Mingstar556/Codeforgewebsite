import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-step-num]', {
          yPercent: 100,
          opacity: 0,
          duration: 1.05,
          stagger: 0.15,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 76%',
            once: true,
          },
        });
      }, ref);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-4 py-9 sm:px-8 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />

        {/* 2x2 on phones, 4-col on lg */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:mt-14 sm:gap-6 lg:grid-cols-4">
          {t.process.steps.map((step) => (
            <div
              key={step.num}
              className="group flex flex-col border-t border-[var(--cf-border)] pt-4 transition-colors sm:pt-6 md:hover:border-[var(--cf-lime)]"
            >
              <div className="overflow-hidden">
                <span
                  data-step-num
                  className="block font-[var(--cf-font-display)] text-5xl font-bold leading-none text-[var(--cf-ink)] transition-colors duration-200 sm:text-7xl lg:text-8xl md:group-hover:text-[var(--cf-lime)]"
                >
                  {step.num}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-[var(--cf-ink)] sm:mt-5 sm:text-xl">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--cf-ink-muted)] sm:mt-2 sm:text-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
