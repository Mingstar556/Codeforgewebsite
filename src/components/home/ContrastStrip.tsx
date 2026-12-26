import { Check, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

export function ContrastStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-4 py-10 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise>
          <SectionHeading eyebrow={t.contrast.eyebrow} title={t.contrast.title} />
        </div>

        <div className="mt-6 grid gap-3.5 sm:mt-12 sm:gap-6 lg:grid-cols-2">
          {/* Before card */}
          <div data-rise className="cf-card-hover rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-4 sm:rounded-3xl sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cf-ink-muted)]">
              <X className="h-3.5 w-3.5 text-[#f87171]" aria-hidden="true" />
              {t.contrast.beforeTitle}
            </div>
            <ul className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-4">
              {t.contrast.beforePoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--cf-ink-muted)] sm:text-base">
                  <X className="mt-1 h-4 w-4 shrink-0 text-[#f87171]/80" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After card */}
          <div data-rise className="cf-card-hover rounded-2xl border border-[rgba(161,225,73,0.35)] bg-[linear-gradient(155deg,#11201f_0%,#0c1317_100%)] p-4 sm:rounded-3xl sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(161,225,73,0.16)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cf-lime)]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {t.contrast.afterTitle}
            </div>
            <ul className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-4">
              {t.contrast.afterPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--cf-ink)] sm:text-base">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--cf-lime)]" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
