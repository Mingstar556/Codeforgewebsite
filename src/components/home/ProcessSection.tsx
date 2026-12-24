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
          duration: 0.72,
          stagger: 0.1,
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
      className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />

        {/* Fintra-inspired massive 1 2 3 4 vertical reveal strip */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step) => (
            <div
              key={step.num}
              className="group flex flex-col border-t border-[var(--cf-border)] pt-6 transition-colors hover:border-[var(--cf-lime)]"
            >
              <div className="overflow-hidden">
                <span
                  data-step-num
                  className="block font-[var(--cf-font-display)] text-7xl font-bold leading-none text-[var(--cf-ink)] transition-colors duration-200 group-hover:text-[var(--cf-lime)] lg:text-8xl"
                >
                  {step.num}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-[var(--cf-ink)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--cf-ink-muted)]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
