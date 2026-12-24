import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import { PhoneMockup, type PhoneMode } from '../ui/PhoneMockup';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const MODES: PhoneMode[] = ['trust', 'mobile', 'speed', 'telegram', 'scale'];

export function PhoneScrollShowcase() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        triggerRefs.current.forEach((el, idx) => {
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const steps = t.phoneShowcase.steps;
  const activeMode = MODES[activeIndex] ?? 'trust';

  return (
    <section
      ref={containerRef}
      className="relative bg-[var(--cf-bg)] px-4 py-12 sm:px-8 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <SectionHeading
          eyebrow={t.phoneShowcase.eyebrow}
          title={t.phoneShowcase.title}
        />

        {/* Desktop Fintra-style left labels + sticky right phone */}
        <div className="mt-14 hidden items-start gap-12 lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  ref={(node) => {
                    triggerRefs.current[idx] = node;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex min-h-[30svh] flex-col justify-center border-l-2 py-8 pl-8 text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[var(--cf-lime)]'
                      : 'border-[var(--cf-border)] hover:border-[var(--cf-border-strong)]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.22em] transition-colors ${
                      isActive ? 'text-[var(--cf-lime)]' : 'text-[var(--cf-ink-muted)]'
                    }`}
                  >
                    {step.tag}
                  </span>
                  <h3
                    className={`mt-2 text-3xl font-bold uppercase leading-tight transition-opacity duration-200 xl:text-4xl ${
                      isActive
                        ? 'text-[var(--cf-ink)] opacity-100'
                        : 'text-[var(--cf-ink-muted)] opacity-45 group-hover:opacity-75'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-md text-base leading-relaxed transition-opacity duration-200 ${
                      isActive ? 'text-[var(--cf-ink-soft)] opacity-100' : 'opacity-35'
                    }`}
                  >
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="sticky top-[calc(50svh-290px)] flex justify-center" style={{ willChange: 'transform' }}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-10 rounded-full opacity-55"
                style={{
                  background:
                    'radial-gradient(50% 50% at 50% 50%, rgba(38,207,140,0.2), transparent 72%)',
                }}
                aria-hidden="true"
              />
              <div className="relative z-10" style={{ willChange: 'transform' }}>
                <PhoneMockup mode={activeMode} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet: compact tap-switched phone showcase */}
        <div className="mt-6 flex flex-col items-center gap-4 lg:hidden">
          <div className="origin-top scale-[0.9] sm:scale-100">
            <PhoneMockup mode={activeMode} />
          </div>

          <div className="cf-no-scrollbar -mt-8 flex w-full gap-2 overflow-x-auto pb-1 sm:mt-0" style={{ touchAction: 'pan-x' }}>
            {steps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`min-h-9 shrink-0 cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition-colors active:scale-[0.97] ${
                  idx === activeIndex
                    ? 'border-[var(--cf-lime)] bg-[var(--cf-lime)] text-[#070b0d]'
                    : 'border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] text-[var(--cf-ink-muted)]'
                }`}
              >
                {idx + 1}. {step.title}
              </button>
            ))}
          </div>

          <div className="w-full rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-4 text-left">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-lime)]">
              {steps[activeIndex].tag}
            </p>
            <h3 className="mt-1 text-lg font-bold text-[var(--cf-ink)]">
              {steps[activeIndex].title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--cf-ink-soft)]">
              {steps[activeIndex].desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
