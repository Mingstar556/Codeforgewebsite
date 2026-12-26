import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { HoverButton } from '../ui/HoverButton';

export function WarrantyCareSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-3.5 py-9 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise>
          <SectionHeading
            eyebrow={t.warranty.eyebrow}
            title={t.warranty.title}
            subtitle={t.warranty.sub}
            align="center"
          />
        </div>

        {/* Scope overview cards — optional fixed Care Packages sit in the section below */}
        <div data-rise className="mt-6 grid gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-3">
          {t.warranty.tiers.map((tier, idx) => {
            const highlight = idx === 1;
            const targetTo =
              idx === 0 ? '/packages' : idx === 2 ? '/#care-packages' : '/contact';
            const ctaLabel =
              idx === 0
                ? t.warranty.ctaBuild
                : idx === 2
                  ? t.warranty.ctaCare
                  : t.warranty.cta;
            return (
              <div
                key={tier.title}
                className={`cf-card-hover flex flex-col justify-between rounded-2xl border p-4 sm:rounded-3xl sm:p-8 ${
                  highlight
                    ? 'border-[rgba(161,225,73,0.5)] bg-[linear-gradient(160deg,#122422_0%,#0b1216_100%)]'
                    : 'border-[var(--cf-border)] bg-[var(--cf-bg-elevated)]'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${
                      highlight
                        ? 'bg-[var(--cf-lime)] text-[#070b0d]'
                        : 'border border-[var(--cf-border-strong)] bg-white/[0.04] text-[var(--cf-ink-muted)]'
                    }`}
                  >
                    {tier.tag}
                  </span>

                  <h3 className="mt-3.5 text-xl font-bold text-[var(--cf-ink)] sm:mt-5 sm:text-2xl">{tier.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:mt-3">
                    {tier.desc}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 sm:mt-6 sm:space-y-3 sm:pt-6">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--cf-ink-soft)]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cf-lime)]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 sm:mt-8">
                  <HoverButton
                    to={targetTo}
                    variant={highlight ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    {ctaLabel}
                  </HoverButton>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
