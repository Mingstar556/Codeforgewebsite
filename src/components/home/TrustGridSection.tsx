import { Globe2, Languages, Layers, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

const ICONS = [ShieldCheck, Smartphone, Globe2, Zap, Languages, Layers];

export function TrustGridSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise>
          <SectionHeading
            eyebrow={t.trustGrid.eyebrow}
            title={t.trustGrid.title}
            subtitle={t.trustGrid.sub}
          />
        </div>

        {/* Fintra-inspired hairline-ruled 2x3 metric grid (zero fake stats, zero prices) */}
        <div data-rise className="mt-12 grid overflow-hidden rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] sm:grid-cols-2 lg:grid-cols-3">
          {t.trustGrid.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.value}
                className="group flex flex-col justify-between gap-6 border-b border-[var(--cf-border)] p-7 transition-colors hover:bg-[var(--cf-surface)] sm:border-r lg:p-9"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--cf-border-strong)] bg-[#0b1216] text-[var(--cf-lime)] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-[var(--cf-font-display)] text-4xl font-bold tracking-tight text-[var(--cf-ink)] sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-[var(--cf-ink-muted)]">{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
