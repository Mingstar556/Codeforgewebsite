import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Globe, RefreshCw, Send, Server, ShieldCheck } from 'lucide-react';
import {
  BUILD_PACKAGES,
  DEFAULT_BUILD_PACKAGE_ID,
  DEFAULT_STARTER_DOMAIN,
  buildPackageTelegramHref,
  buildPackagesJsonLd,
  type BuildPackageId,
  type StarterDomainTld,
} from '../data/buildPackages';
import { useLanguage } from '../i18n/LanguageContext';
import { BuildPackagesShowcase } from '../components/packages/BuildPackagesShowcase';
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

  const telegramHref = useMemo(
    () => buildPackageTelegramHref(selectedPlan, lang, starterDomain),
    [selectedPlan, lang, starterDomain],
  );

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
      <section className="cf-hex-grid relative overflow-hidden px-4 pb-6 pt-[4.75rem] sm:px-8 sm:pb-10 sm:pt-24 lg:pb-12 lg:pt-28">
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

          <div className="mt-4 flex justify-center sm:mt-6">
            <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-2xl border border-[rgba(161,225,73,0.34)] bg-[var(--cf-bg-elevated)]/90 px-3.5 py-2 text-center text-[11px] font-semibold leading-snug tracking-[0.06em] text-[var(--cf-ink-soft)] sm:rounded-full sm:px-4 sm:text-xs sm:tracking-[0.08em]">
              <span
                className="cf-live-dot h-2 w-2 shrink-0 rounded-full bg-[var(--cf-lime)]"
                aria-hidden="true"
              />
              <span className="min-w-0">{t.packagesPage.heroPill}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Interactive 4-Plan Selector Showcase + Action Bar */}
      <BuildPackagesShowcase
        variant="page"
        selectedId={selectedId}
        onSelect={setSelectedId}
        starterDomain={starterDomain}
        onDomainChange={setStarterDomain}
      />

      {/* Compact Comparison Matrix */}
      <section
        id="compare-plans"
        className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-3.5 py-9 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <div data-pkg-rise>
            <SectionHeading
              eyebrow={t.packagesPage.compareEyebrow}
              title={t.packagesPage.compareTitle}
              subtitle={t.packagesPage.compareSubtitle}
            />
          </div>

          <p className="mt-3 text-xs text-[var(--cf-ink-muted)] sm:hidden">
            {t.packagesPage.scrollTableHint}
          </p>

          <div
            data-pkg-rise
            className="mt-4 overflow-x-auto overscroll-x-contain rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] sm:mt-10"
            style={{ touchAction: 'pan-x pan-y' }}
          >
            <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/[0.08]">
                  <th
                    scope="col"
                    className="sticky left-0 z-20 w-[122px] min-w-[112px] border-r border-white/[0.08] bg-[#0c1317] px-3 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cf-ink-muted)] shadow-[6px_0_12px_-6px_rgba(0,0,0,0.55)] sm:w-[190px] sm:px-4 sm:py-4 sm:text-[11px] sm:tracking-[0.16em]"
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
                      className="sticky left-0 z-10 border-r border-white/[0.08] bg-[#0c1317] px-3 py-2.5 align-top font-semibold leading-relaxed text-[var(--cf-ink)] shadow-[6px_0_12px_-6px_rgba(0,0,0,0.55)] sm:px-4 sm:py-3.5"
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
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-3.5 py-9 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <div data-pkg-rise>
            <SectionHeading
              eyebrow={t.packagesPage.rulesEyebrow}
              title={t.packagesPage.rulesTitle}
            />
          </div>

          <div
            data-pkg-rise
            className="mt-5 grid gap-3 sm:mt-8 md:grid-cols-3 md:gap-6"
          >
            {t.packagesPage.rules.map((rule, idx) => {
              const Icon = RULE_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={rule.title}
                  className="cf-card-hover flex flex-col gap-2.5 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-4 sm:gap-3 sm:p-6"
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
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-3.5 py-9 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div data-pkg-rise>
            <h2 className="text-[1.65rem] font-bold text-[var(--cf-ink)] sm:text-4xl">
              {t.packagesPage.faqTitle}
            </h2>
          </div>

          <div data-pkg-rise className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-3">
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
                    className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left text-[15px] font-semibold leading-relaxed text-[var(--cf-ink)] active:bg-white/[0.03] sm:gap-4 sm:p-5 sm:text-base"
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
                    <div className="border-t border-white/[0.06] px-4 pb-4 pt-3 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:px-5 sm:pb-5 sm:pt-4 sm:text-base">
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
            className="mt-6 flex flex-col items-center justify-between gap-3.5 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-deep)] p-4 text-center sm:mt-10 sm:flex-row sm:gap-4 sm:p-6 sm:text-left"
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
