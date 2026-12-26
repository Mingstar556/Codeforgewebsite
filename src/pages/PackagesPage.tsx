import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  ChevronDown,
  Clock,
  Globe,
  MessageSquareText,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  BUILD_PACKAGES,
  DEFAULT_BUILD_PACKAGE_ID,
  DEFAULT_STARTER_DOMAIN,
  buildPackageTelegramHref,
  buildPackageTelegramMessage,
  buildPackagesJsonLd,
  buildUndecidedTelegramHref,
  type BuildPackageId,
  type StarterDomainTld,
} from '../data/buildPackages';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { HoverButton } from '../components/ui/HoverButton';

gsap.registerPlugin(ScrollTrigger);

const RULE_ICONS = [RefreshCw, Globe, Server] as const;

export default function PackagesPage() {
  const { t, lang, bi } = useLanguage();
  const pageRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState<BuildPackageId>(DEFAULT_BUILD_PACKAGE_ID);
  const [starterDomain, setStarterDomain] = useState<StarterDomainTld>(DEFAULT_STARTER_DOMAIN);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  const matrixRows = useMemo(
    () =>
      [
        {
          key: 'bestFor',
          label: t.packagesPage.matrixRows.bestFor,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.bestFor[lang],
        },
        {
          key: 'scope',
          label: t.packagesPage.matrixRows.scope,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.scope[lang],
        },
        {
          key: 'languages',
          label: t.packagesPage.matrixRows.languages,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.languages[lang],
        },
        {
          key: 'seo',
          label: t.packagesPage.matrixRows.seo,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.seo[lang],
        },
        {
          key: 'revisions',
          label: t.packagesPage.matrixRows.revisions,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.revisions[lang],
        },
        {
          key: 'warranty',
          label: t.packagesPage.matrixRows.warranty,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.warranty[lang],
        },
        {
          key: 'checks',
          label: t.packagesPage.matrixRows.checks,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.checks[lang],
        },
        {
          key: 'domain',
          label: t.packagesPage.matrixRows.domain,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.domain[lang],
        },
        {
          key: 'hosting',
          label: t.packagesPage.matrixRows.hosting,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.hosting[lang],
        },
        {
          key: 'delivery',
          label: t.packagesPage.matrixRows.delivery,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.delivery[lang],
        },
        {
          key: 'support',
          label: t.packagesPage.matrixRows.support,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.support[lang],
        },
        {
          key: 'careBridge',
          label: t.packagesPage.matrixRows.careBridge,
          render: (plan: (typeof BUILD_PACKAGES)[number]) => plan.matrix.careBridge[lang],
        },
      ] as const,
    [t, lang],
  );

  // Inject clean Service + AggregateOffer JSON-LD for search engines & AI assistants.
  useEffect(() => {
    const scriptId = 'cf-packages-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(buildPackagesJsonLd(lang)).replace(/</g, '\\u003c');
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [lang]);

  // GSAP scroll-rise animations (compositor-safe transform/opacity only, reduced-motion safe).
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-pkg-rise]').forEach((el) => {
          gsap.from(el, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const id = window.setTimeout(() => {
      document.fonts?.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }, 80);

    return () => {
      active = false;
      window.clearTimeout(id);
    };
  }, [lang]);

  return (
    <div ref={pageRef}>
      <SeoHead
        title={t.packagesPage.seoTitle}
        description={t.packagesPage.seoDescription}
      />

      {/* Hero Band */}
      <section className="cf-hex-grid relative overflow-hidden px-4 pb-8 pt-24 sm:px-8 sm:pb-10 lg:pb-12 lg:pt-28">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-70"
          style={{
            background:
              'radial-gradient(60% 80% at 50% 0%, rgba(38,207,140,0.14) 0%, rgba(12,192,237,0.06) 45%, transparent 78%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)] text-center">
          <SectionHeading
            as="h1"
            align="center"
            eyebrow={t.packagesPage.eyebrow}
            title={t.packagesPage.title}
            subtitle={t.packagesPage.subtitle}
          />

          <div className="mt-6 flex justify-center">
            <span className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[rgba(161,225,73,0.34)] bg-[var(--cf-bg-elevated)]/90 px-4 py-2 text-[11px] font-semibold tracking-[0.08em] text-[var(--cf-ink-soft)] sm:text-xs">
              <span
                className="cf-live-dot h-2 w-2 shrink-0 rounded-full bg-[var(--cf-lime)]"
                aria-hidden="true"
              />
              <span>{t.packagesPage.heroPill}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Interactive 4-Plan Selector Showcase + Action Bar */}
      <section
        id="build-plans"
        className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-3.5 py-10 sm:px-8 sm:py-16 lg:py-20"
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
          <div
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
              className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
              role="group"
              aria-label={t.packagesPage.eyebrow}
            >
              {BUILD_PACKAGES.map((plan) => {
                const isSelected = plan.id === selectedPlan.id;
                const isPopular = Boolean(plan.isPopular);
                const restingBorder = isPopular
                  ? `${plan.accent}66`
                  : 'var(--cf-border)';
                const restingBg = isPopular ? '#0d191c' : 'var(--cf-bg-elevated)';

                return (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(plan.id)}
                    className="group relative flex h-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition-[transform,opacity,border-color,background-color] duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 sm:rounded-2xl sm:p-5 lg:p-6 md:hover:-translate-y-1.5"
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

                      <h2 className="mt-3.5 text-lg font-bold leading-snug text-[var(--cf-ink)] sm:mt-4 sm:text-xl">
                        {bi(plan.name)}
                      </h2>

                      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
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

                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:min-h-[3.6rem] sm:text-[13px]">
                        {bi(plan.bestFor)}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4">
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
                    <div className="mt-5 border-t border-white/[0.08] pt-3.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--cf-ink-muted)] sm:text-xs">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: plan.accent }} aria-hidden="true" />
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
            <div className="relative z-10 mt-4 rounded-xl border border-[var(--cf-border)] bg-[#0c1519]/95 p-4 sm:mt-6 sm:rounded-2xl sm:p-6">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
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
                    <span className="tabular-nums text-base font-bold sm:text-lg" style={{ color: accent }}>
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
                              onClick={() => setStarterDomain(tld)}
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

                {/* Primary Telegram CTA + Secondary undecided link */}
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

                  <a
                    href={undecidedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium text-[var(--cf-ink-muted)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--cf-lime)] hover:decoration-[var(--cf-lime)]"
                  >
                    {t.packagesPage.undecidedCta}
                  </a>
                </div>
              </div>

              {/* Compact live Telegram message preview */}
              <div className="mt-4 border-t border-white/[0.08] pt-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--cf-ink-muted)]">
                  <MessageSquareText className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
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

      {/* Compact Comparison Matrix */}
      <section
        id="compare-plans"
        className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-4 py-14 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <div data-pkg-rise>
            <SectionHeading
              eyebrow={t.packagesPage.compareEyebrow}
              title={t.packagesPage.compareTitle}
              subtitle={t.packagesPage.compareSubtitle}
            />
          </div>

          <p className="mt-4 text-xs text-[var(--cf-ink-muted)] sm:hidden">
            {t.packagesPage.scrollTableHint}
          </p>

          <div
            data-pkg-rise
            className="mt-6 overflow-x-auto rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] sm:mt-10"
          >
            <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/[0.08]">
                  <th
                    scope="col"
                    className="sticky left-0 z-20 w-[160px] min-w-[140px] border-r border-white/[0.08] bg-[#0c1317] px-4 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cf-ink-muted)] shadow-[6px_0_12px_-6px_rgba(0,0,0,0.55)] sm:w-[190px]"
                  >
                    {t.packagesPage.matrixFeatureCol}
                  </th>
                  {BUILD_PACKAGES.map((plan) => {
                    const isSelected = plan.id === selectedPlan.id;
                    return (
                      <th
                        key={plan.id}
                        scope="col"
                        className="border-r border-white/[0.05] px-4 py-4 align-top last:border-r-0 transition-colors"
                        style={{
                          backgroundColor: isSelected ? `${plan.accent}16` : 'transparent',
                          borderTop: isSelected
                            ? `2px solid ${plan.accent}`
                            : '2px solid transparent',
                        }}
                      >
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedId(plan.id)}
                          className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          <span
                            className="block text-sm font-bold sm:text-base"
                            style={{ color: isSelected ? plan.accent : 'var(--cf-ink)' }}
                          >
                            {bi(plan.name)}
                          </span>
                          <span className="mt-0.5 flex flex-wrap items-baseline gap-1.5 tabular-nums">
                            <span className="font-[var(--cf-font-display)] text-sm font-bold text-[var(--cf-ink-soft)] sm:text-base">
                              {plan.priceDisplay}
                            </span>
                            <span className="text-[11px] font-normal text-[var(--cf-ink-muted)]">
                              {t.packagesPage.oneTimeLabel}
                            </span>
                          </span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {matrixRows.map((row) => (
                  <tr
                    key={row.key}
                    className="border-b border-white/[0.06] last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-r border-white/[0.08] bg-[#0c1317] px-4 py-3.5 align-top font-semibold leading-relaxed text-[var(--cf-ink)] shadow-[6px_0_12px_-6px_rgba(0,0,0,0.55)]"
                    >
                      {row.label}
                    </th>
                    {BUILD_PACKAGES.map((plan) => {
                      const isSelected = plan.id === selectedPlan.id;
                      return (
                        <td
                          key={`${row.key}-${plan.id}`}
                          className="border-r border-white/[0.05] px-4 py-3.5 align-top leading-relaxed text-[var(--cf-ink-soft)] last:border-r-0 transition-colors"
                          style={{
                            backgroundColor: isSelected ? `${plan.accent}0f` : 'transparent',
                            boxShadow: isSelected
                              ? `inset 1px 0 0 ${plan.accent}33, inset -1px 0 0 ${plan.accent}33`
                              : 'none',
                          }}
                        >
                          {row.render(plan)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Rules & Renewals Strip + Care Bridge + Add-ons Note */}
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <div data-pkg-rise>
            <SectionHeading
              eyebrow={t.packagesPage.rulesEyebrow}
              title={t.packagesPage.rulesTitle}
            />
          </div>

          <div
            data-pkg-rise
            className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6"
          >
            {t.packagesPage.rules.map((rule, idx) => {
              const Icon = RULE_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={rule.title}
                  className="cf-card-hover flex flex-col gap-3 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-5 sm:p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(161,225,73,0.28)] bg-[rgba(161,225,73,0.08)] text-[var(--cf-lime)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-[var(--cf-ink)]">
                    {rule.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--cf-ink-soft)]">
                    {rule.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Slim Care Packages Bridge */}
          <div
            data-pkg-rise
            className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[rgba(161,225,73,0.34)] bg-[linear-gradient(135deg,#0f1f1f_0%,#0b1216_100%)] p-5 sm:flex-row sm:items-center sm:p-6"
          >
            <div className="min-w-0 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--cf-lime)]">
                {t.packagesPage.careBridgeEyebrow}
              </p>
              <h3 className="mt-1 text-lg font-bold leading-snug text-[var(--cf-ink)] sm:text-xl">
                {t.packagesPage.careBridgeTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--cf-ink-soft)]">
                {t.packagesPage.careBridgeBody}
              </p>
            </div>
            <HoverButton
              to="/#care-packages"
              variant="secondary"
              className="w-full shrink-0 sm:w-auto"
            >
              {t.packagesPage.careBridgeCta}
            </HoverButton>
          </div>

          {/* Compact Add-ons note */}
          <p
            data-pkg-rise
            className="mt-4 rounded-xl border border-white/[0.08] bg-[var(--cf-bg-elevated)]/70 px-4 py-3 text-xs leading-relaxed text-[var(--cf-ink-muted)] sm:text-sm"
          >
            <span className="font-semibold text-[var(--cf-ink-soft)]">
              {t.packagesPage.addonsLabel}{' '}
            </span>
            {t.packagesPage.addonsNote}
          </p>
        </div>
      </section>

      {/* Sales FAQ Accordion (matches AboutPage styling) */}
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div data-pkg-rise>
            <h2 className="text-3xl font-bold text-[var(--cf-ink)] sm:text-4xl">
              {t.packagesPage.faqTitle}
            </h2>
          </div>

          <div data-pkg-rise className="mt-8 space-y-3">
            {t.packagesPage.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left text-base font-semibold leading-relaxed text-[var(--cf-ink)]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--cf-lime)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/[0.06] px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:text-base">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Clean closing row */}
          <div
            data-pkg-rise
            className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-deep)] p-5 text-center sm:flex-row sm:p-6 sm:text-left"
          >
            <p className="text-sm font-medium text-[var(--cf-ink-soft)] sm:text-base">
              {t.packagesPage.closingPrompt}
            </p>
            <div className="flex w-full shrink-0 flex-wrap justify-center gap-3 sm:w-auto sm:justify-end">
              <HoverButton
                href={telegramHref}
                external
                variant="primary"
                showArrow={false}
                className="w-full whitespace-normal! text-center sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.packagesPage.actionCta}</span>
                </span>
              </HoverButton>
              <HoverButton to="/work" variant="secondary">
                {t.nav.work}
              </HoverButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
