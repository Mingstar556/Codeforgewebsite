import { useMemo, useState } from 'react';
import { Check, Clock, MessageSquareText, Send } from 'lucide-react';
import {
  BUILD_PACKAGES,
  DEFAULT_BUILD_PACKAGE_ID,
  DEFAULT_STARTER_DOMAIN,
  buildPackageTelegramHref,
  buildPackageTelegramMessage,
  buildUndecidedTelegramHref,
  type BuildPackageId,
  type StarterDomainTld,
} from '../../data/buildPackages';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { HoverButton } from '../ui/HoverButton';

interface BuildPackagesShowcaseProps {
  variant?: 'home' | 'page';
  selectedId?: BuildPackageId;
  onSelect?: (id: BuildPackageId) => void;
  starterDomain?: StarterDomainTld;
  onDomainChange?: (tld: StarterDomainTld) => void;
}

export function BuildPackagesShowcase({
  variant = 'page',
  selectedId: controlledId,
  onSelect,
  starterDomain: controlledDomain,
  onDomainChange,
}: BuildPackagesShowcaseProps) {
  const { t, lang, bi } = useLanguage();
  const [internalId, setInternalId] = useState<BuildPackageId>(DEFAULT_BUILD_PACKAGE_ID);
  const [internalDomain, setInternalDomain] = useState<StarterDomainTld>(DEFAULT_STARTER_DOMAIN);

  const selectedId = controlledId ?? internalId;
  const starterDomain = controlledDomain ?? internalDomain;
  const handleSelect = onSelect ?? setInternalId;
  const handleDomainChange = onDomainChange ?? setInternalDomain;

  const selectedIndex = Math.max(
    0,
    BUILD_PACKAGES.findIndex((plan) => plan.id === selectedId),
  );
  const selectedPlan = BUILD_PACKAGES[selectedIndex] ?? BUILD_PACKAGES[0];
  const accent = selectedPlan.accent;
  const glowOffsetX = (selectedIndex - 1.5) * 20;

  const previewMessage = useMemo(
    () => buildPackageTelegramMessage(selectedPlan, lang, starterDomain),
    [selectedPlan, lang, starterDomain],
  );
  const telegramHref = useMemo(
    () => buildPackageTelegramHref(selectedPlan, lang, starterDomain),
    [selectedPlan, lang, starterDomain],
  );
  const undecidedHref = useMemo(() => buildUndecidedTelegramHref(lang), [lang]);

  const isHome = variant === 'home';

  return (
    <section
      id={isHome ? 'build-packages' : 'build-plans'}
      className={`relative overflow-hidden border-t border-[var(--cf-border)] px-3 sm:px-8 ${
        isHome ? 'bg-[var(--cf-bg)] py-8 sm:py-20 lg:py-28' : 'bg-[var(--cf-bg-deep)] py-7 sm:py-16 lg:py-20'
      }`}
    >
      {/* Drifting cyber tile matrix + GPU-only ambient aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="cf-cyber-tiles cf-tile-drift absolute -inset-12 opacity-65"
          style={{
            maskImage:
              'radial-gradient(ellipse 92% 82% at 50% 50%, #000 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 82% at 50% 50%, #000 30%, transparent 100%)',
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[580px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-700"
          style={{
            transform: `translate3d(calc(-50% + ${glowOffsetX}%), -50%, 0)`,
            background: `radial-gradient(circle, ${accent}26 0%, ${accent}0c 42%, transparent 72%)`,
            transitionTimingFunction: 'var(--cf-ease-spring)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)]">
        {isHome && (
          <div data-rise className="mb-5 sm:mb-12">
            <SectionHeading
              eyebrow={t.packagesPage.eyebrow}
              title={t.packagesPage.title}
              subtitle={t.packagesPage.subtitle}
              align="center"
            />
          </div>
        )}

        <div
          data-rise={isHome ? '' : undefined}
          className="relative overflow-hidden rounded-2xl border bg-[#091013]/88 p-2.5 transition-colors duration-500 sm:rounded-3xl sm:p-6 lg:p-8"
          style={{
            borderColor: `${accent}66`,
            boxShadow: `0 0 0 1px ${accent}22, inset 0 1px 0 0 ${accent}33`,
          }}
        >
          {/* Cyber corner brackets */}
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

          {/* Top edge scan sweep */}
          <div
            className="cf-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
            }}
            aria-hidden="true"
          />

          <div
            className="cf-cyber-tiles pointer-events-none absolute inset-0 opacity-25"
            aria-hidden="true"
          />

          {/* 4-column ascending plan cards */}
          <div
            className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
            role="group"
            aria-label={t.packagesPage.eyebrow}
          >
            {BUILD_PACKAGES.map((plan) => {
              const isSelected = plan.id === selectedPlan.id;
              const isPopular = Boolean(plan.isPopular);
              const restingBorder = isPopular ? `${plan.accent}66` : 'var(--cf-border)';
              const restingBg = isPopular ? '#0d191c' : 'var(--cf-bg-elevated)';
              const CardTitle = isHome ? 'h3' : 'h2';

              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(plan.id)}
                  className="group relative flex h-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-3.5 text-left transition-[transform,opacity,border-color,background-color] duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 sm:rounded-2xl sm:p-5 lg:p-6 md:hover:-translate-y-1.5"
                  style={{
                    borderColor: isSelected ? plan.accent : restingBorder,
                    backgroundColor: isSelected ? '#101d21' : restingBg,
                    boxShadow: isSelected
                      ? `0 0 0 1px ${plan.accent}44, 0 18px 40px -24px ${plan.accent}88`
                      : isPopular
                        ? `0 0 0 1px ${plan.accent}1f`
                        : 'none',
                  }}
                >
                  {/* Top accent indicator bar */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left transition-transform duration-300"
                    style={{
                      backgroundColor: plan.accent,
                      transform: isSelected
                        ? 'scaleX(1)'
                        : isPopular
                          ? 'scaleX(0.42)'
                          : 'scaleX(0)',
                    }}
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                        style={
                          isSelected
                            ? { backgroundColor: plan.accent, color: '#070b0d' }
                            : isPopular
                              ? {
                                  border: `1px solid ${plan.accent}77`,
                                  color: plan.accent,
                                  backgroundColor: `${plan.accent}14`,
                                }
                              : {
                                  border: '1px solid var(--cf-border-strong)',
                                  color: 'var(--cf-ink-muted)',
                                  backgroundColor: 'rgba(255,255,255,0.03)',
                                }
                        }
                      >
                        {bi(plan.tag)}
                      </span>

                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full border transition-[transform,opacity,border-color,background-color] duration-300 ${
                          isSelected
                            ? 'scale-110'
                            : isPopular
                              ? 'border-[#26cf8c88] bg-transparent'
                              : 'border-[var(--cf-border-strong)] bg-transparent'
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

                    <CardTitle className="mt-2.5 text-base font-bold leading-snug text-[var(--cf-ink)] sm:mt-4 sm:text-xl">
                      {bi(plan.name)}
                    </CardTitle>

                    <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums sm:mt-1.5">
                      <span
                        className="font-[var(--cf-font-display)] text-2xl font-bold tracking-tight sm:text-3xl"
                        style={{
                          color: isSelected
                            ? plan.accent
                            : isPopular
                              ? 'var(--cf-emerald)'
                              : 'var(--cf-ink)',
                        }}
                      >
                        {plan.priceDisplay}
                      </span>
                      <span className="text-xs font-medium text-[var(--cf-ink-muted)]">
                        {t.packagesPage.oneTimeLabel}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:mt-2.5 sm:min-h-[3.6rem] sm:text-[13px]">
                      {bi(plan.bestFor)}
                    </p>

                    <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3 sm:mt-4 sm:space-y-2 sm:pt-4">
                      {plan.cardFeatures[lang].map((feature) => (
                        <li
                          key={feature}
                          className="flex min-w-0 items-start gap-2 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:text-[13px]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 transition-colors duration-200"
                            style={{ color: isSelected ? plan.accent : 'var(--cf-emerald)' }}
                            aria-hidden="true"
                          />
                          <span className="min-w-0 break-words">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Delivery estimate footer aligned across cards */}
                  <div className="mt-3 border-t border-white/[0.08] pt-2.5 sm:mt-5 sm:pt-3.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--cf-ink-muted)] sm:text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: plan.accent }}
                          aria-hidden="true"
                        />
                        <span>{t.packagesPage.deliveryLabel}</span>
                      </span>
                      <span className="text-right font-semibold text-[var(--cf-ink-soft)]">
                        {bi(plan.matrix.delivery)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Bar DIRECTLY below plan cards */}
          <div className="relative z-10 mt-3 rounded-xl border border-[var(--cf-border)] bg-[#0c1519]/95 p-3.5 sm:mt-6 sm:rounded-2xl sm:p-6">
            <div className="flex flex-col justify-between gap-3.5 sm:gap-5 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--cf-ink-muted)] sm:text-xs">
                  <span
                    className="cf-live-dot h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: accent }}
                    aria-hidden="true"
                  />
                  <span>{t.packagesPage.selectedLabel}</span>
                  {selectedPlan.isPopular && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.12em]"
                      style={{
                        backgroundColor: `${accent}20`,
                        color: accent,
                        border: `1px solid ${accent}55`,
                      }}
                    >
                      {bi(selectedPlan.tag)}
                    </span>
                  )}
                </div>

                <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-lg font-bold text-[var(--cf-ink)] sm:text-xl">
                  <span>{bi(selectedPlan.name)}</span>
                  <span
                    className="tabular-nums text-base font-bold sm:text-lg"
                    style={{ color: accent }}
                  >
                    {selectedPlan.priceDisplay}
                  </span>
                  <span className="text-xs font-medium text-[var(--cf-ink-muted)] sm:text-sm">
                    {t.packagesPage.oneTimeLabel}
                  </span>
                </p>

                <p className="mt-1 text-xs leading-relaxed text-[var(--cf-ink-muted)] sm:text-[13px]">
                  {t.packagesPage.actionReassurance}
                </p>

                {/* Conditional TLD picker for Launch package */}
                {selectedPlan.domainOptions && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--cf-ink-muted)]">
                      {t.packagesPage.domainPickerLabel}
                    </span>
                    <div
                      className="inline-flex flex-wrap gap-1.5"
                      role="group"
                      aria-label={t.packagesPage.domainPickerLabel}
                    >
                      {selectedPlan.domainOptions.map((tld) => {
                        const active = starterDomain === tld;
                        return (
                          <button
                            key={tld}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleDomainChange(tld)}
                            className="min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-[transform,opacity,border-color,background-color] duration-150 active:scale-[0.96] sm:min-h-8"
                            style={
                              active
                                ? {
                                    backgroundColor: selectedPlan.accent,
                                    color: '#070b0d',
                                    boxShadow: `0 0 12px -3px ${selectedPlan.accent}`,
                                  }
                                : {
                                    border: '1px solid var(--cf-border-strong)',
                                    color: 'var(--cf-ink-soft)',
                                    backgroundColor: 'rgba(255,255,255,0.03)',
                                  }
                            }
                          >
                            {tld}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Primary Telegram CTA + Secondary link */}
              <div className="flex w-full shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:w-auto lg:flex-col lg:items-end">
                <HoverButton
                  href={telegramHref}
                  external
                  variant="primary"
                  showArrow={false}
                  className="w-full whitespace-normal! text-center sm:w-auto lg:min-w-[230px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.packagesPage.actionCta}</span>
                  </span>
                </HoverButton>

                {isHome ? (
                  <HoverButton
                    to="/packages"
                    variant="ghost"
                    className="justify-center text-xs"
                  >
                    {t.packagesPage.homeViewAll}
                  </HoverButton>
                ) : (
                  <a
                    href={undecidedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium text-[var(--cf-ink-muted)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--cf-lime)] hover:decoration-[var(--cf-lime)]"
                  >
                    {t.packagesPage.undecidedCta}
                  </a>
                )}
              </div>
            </div>

            {/* Compact live Telegram message preview */}
            <div className="mt-4 border-t border-white/[0.08] pt-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--cf-ink-muted)]">
                <MessageSquareText
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: accent }}
                  aria-hidden="true"
                />
                <span>{t.packagesPage.previewLabel}</span>
              </div>
              <p
                aria-live="polite"
                className="rounded-xl border border-white/[0.08] bg-[#070d10] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:text-[13px]"
                style={{ borderLeftColor: `${accent}88`, borderLeftWidth: '2px' }}
              >
                {previewMessage}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
