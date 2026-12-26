import { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { buildTelegramLink } from '../../data/site';
import { SectionHeading } from '../ui/SectionHeading';
import { HoverButton } from '../ui/HoverButton';

export function CarePackagesSection() {
  const { t, lang } = useLanguage();
  const plans = t.carePackages.plans;
  const [selectedId, setSelectedId] = useState<string>(plans[2]?.id ?? plans[0].id);

  const selectedIndex = Math.max(
    0,
    plans.findIndex((p) => p.id === selectedId),
  );
  const selectedPlan = plans[selectedIndex] ?? plans[0];
  const accent = selectedPlan.accent;

  const telegramHref = buildTelegramLink(
    lang === 'km'
      ? `សួស្តី CodeForge! ខ្ញុំចាប់អារម្មណ៍លើកញ្ចប់ ${selectedPlan.name} (${selectedPlan.price}${selectedPlan.period})។`
      : `Hi CodeForge! I'm interested in the ${selectedPlan.name} (${selectedPlan.price}${selectedPlan.period}) care package.`,
  );

  // Move ambient background glow horizontally across the showcase as selection changes (GPU transform only).
  const glowOffsetX = (selectedIndex - 1.5) * 20;

  return (
    <section
      id="care-packages"
      className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-3 py-9 sm:px-8 sm:py-20 lg:py-28"
    >
      {/* Drifting cyber tile matrix behind the section */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="cf-cyber-tiles cf-tile-drift absolute -inset-12 opacity-70"
          style={{
            maskImage:
              'radial-gradient(ellipse 90% 80% at 50% 50%, #000 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 90% 80% at 50% 50%, #000 30%, transparent 100%)',
          }}
        />
        {/* Dynamic accent aura following selected plan */}
        <div
          className="absolute left-1/2 top-1/2 h-[540px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-700"
          style={{
            transform: `translate3d(calc(-50% + ${glowOffsetX}%), -50%, 0)`,
            background: `radial-gradient(circle, ${accent}28 0%, ${accent}0d 42%, transparent 72%)`,
            transitionTimingFunction: 'var(--cf-ease-spring)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise>
          <SectionHeading
            eyebrow={t.carePackages.eyebrow}
            title={t.carePackages.title}
            subtitle={t.carePackages.sub}
            align="center"
          />
        </div>

        {/* Outlined showcase container */}
        <div
          data-rise
          className="relative mt-5 overflow-hidden rounded-2xl border bg-[#091013]/85 p-2.5 transition-colors duration-500 sm:mt-12 sm:rounded-3xl sm:p-6 lg:p-8"
          style={{
            borderColor: `${accent}66`,
            boxShadow: `0 0 0 1px ${accent}22, inset 0 1px 0 0 ${accent}33`,
          }}
        >
          {/* Cyber corner brackets synced to selected plan accent */}
          <span
            className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 transition-colors duration-300"
            style={{ borderColor: accent }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 transition-colors duration-300"
            style={{ borderColor: accent }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 transition-colors duration-300"
            style={{ borderColor: accent }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 transition-colors duration-300"
            style={{ borderColor: accent }}
            aria-hidden="true"
          />

          {/* Subtle horizontal scan sweep across the showcase top edge */}
          <div
            className="cf-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
            }}
            aria-hidden="true"
          />

          {/* Inner subtle tile grid overlay */}
          <div
            className="cf-cyber-tiles pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          />

          {/* 4 selectable care bundle cards (1-col on phones, 2-col on sm, 4-col on xl) */}
          <div
            className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
            role="group"
            aria-label={t.carePackages.eyebrow}
          >
            {plans.map((plan) => {
              const isSelected = plan.id === selectedPlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(plan.id)}
                  className="group relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-3.5 text-left transition-[transform,opacity,border-color,background-color] duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 sm:rounded-2xl sm:p-6 md:hover:-translate-y-1.5"
                  style={{
                    borderColor: isSelected ? plan.accent : 'var(--cf-border)',
                    backgroundColor: isSelected ? '#101d21' : 'var(--cf-bg-elevated)',
                    boxShadow: isSelected
                      ? `0 0 0 1px ${plan.accent}44, 0 18px 40px -24px ${plan.accent}88`
                      : 'none',
                  }}
                >
                  {/* Active top indicator bar */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left transition-transform duration-300"
                    style={{
                      backgroundColor: plan.accent,
                      transform: isSelected ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] sm:py-1 sm:tracking-[0.18em]"
                        style={
                          isSelected
                            ? { backgroundColor: plan.accent, color: '#070b0d' }
                            : {
                                border: '1px solid var(--cf-border-strong)',
                                color: 'var(--cf-ink-muted)',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                              }
                        }
                      >
                        {plan.tag}
                      </span>

                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full border transition-[transform,opacity,border-color,background-color] duration-300 ${
                          isSelected ? 'scale-110' : 'border-[var(--cf-border-strong)] bg-transparent'
                        }`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: plan.accent,
                                borderColor: plan.accent,
                                boxShadow: `0 0 10px ${plan.accent}`,
                              }
                            : undefined
                        }
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-tight text-[var(--cf-ink)] sm:mt-4 sm:text-xl">
                      {plan.name}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0 tabular-nums sm:mt-2">
                      <span
                        className="font-[var(--cf-font-display)] text-2xl font-bold tracking-tight sm:text-3xl"
                        style={{ color: isSelected ? plan.accent : 'var(--cf-ink)' }}
                      >
                        {plan.price}
                      </span>
                      <span className="text-xs text-[var(--cf-ink-muted)] sm:text-sm">
                        {plan.period}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:mt-2.5 sm:text-sm">
                      {plan.tagline}
                    </p>

                    <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3 sm:mt-5 sm:space-y-2.5 sm:pt-5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex min-w-0 items-start gap-2 text-xs leading-snug text-[var(--cf-ink-soft)] sm:gap-2.5 sm:text-sm sm:leading-normal"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 transition-colors duration-200 sm:h-4 sm:w-4"
                            style={{ color: isSelected ? plan.accent : 'var(--cf-emerald)' }}
                            aria-hidden="true"
                          />
                          <span className="min-w-0 break-words">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Subtle selection hover line */}
                  <div
                    className="mt-3 h-px w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:mt-5"
                    style={{
                      background: `linear-gradient(90deg, ${plan.accent} 0%, transparent 100%)`,
                    }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Action bar wired to Telegram with selected plan prefilled */}
          <div className="relative z-10 mt-3.5 flex flex-col items-start justify-between gap-3 rounded-xl border border-[var(--cf-border)] bg-[#0c1519]/95 p-3.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:p-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--cf-ink-muted)] sm:text-xs">
                <span
                  className="cf-live-dot h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                <span>{t.carePackages.selectedLabel}</span>
              </div>
              <p className="mt-1 flex flex-wrap items-baseline gap-2 text-base font-bold text-[var(--cf-ink)] sm:mt-1.5 sm:text-lg">
                <span>{selectedPlan.name}</span>
                <span className="tabular-nums text-sm font-semibold sm:text-base" style={{ color: accent }}>
                  {selectedPlan.price}
                  {selectedPlan.period}
                </span>
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--cf-ink-muted)] sm:mt-1 sm:text-xs">
                {t.carePackages.ctaHint}
              </p>
            </div>

            <HoverButton
              href={telegramHref}
              external
              variant="primary"
              showArrow={false}
              className="w-full shrink-0 sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.carePackages.actionLabel}</span>
              </span>
            </HoverButton>
          </div>
        </div>
      </div>
    </section>
  );
}
