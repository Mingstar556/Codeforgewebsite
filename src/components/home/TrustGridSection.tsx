import { Globe2, Languages, Layers, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

const ICONS = [ShieldCheck, Smartphone, Globe2, Zap, Languages, Layers];

export function TrustGridSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise>
          <SectionHeading
            eyebrow={t.trustGrid.eyebrow}
            title={t.trustGrid.title}
            subtitle={t.trustGrid.sub}
          />
        </div>

        {/* Hairline-ruled 2x3 metric grid on mobile & tablet, 3-col on lg */}
        <div data-rise className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] sm:mt-12 sm:rounded-3xl lg:grid-cols-3">
          {t.trustGrid.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.value}
                className="group flex flex-col justify-between gap-4 border-b border-r border-[var(--cf-border)] p-4 transition-colors sm:gap-6 sm:p-7 lg:p-9 md:hover:bg-[var(--cf-surface)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--cf-border-strong)] bg-[#0b1216] text-[var(--cf-lime)] transition-transform duration-200 sm:h-11 sm:w-11 md:group-hover:-translate-y-0.5">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-[var(--cf-font-display)] text-2xl font-bold tracking-tight text-[var(--cf-ink)] sm:text-4xl lg:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[var(--cf-ink-muted)] sm:mt-2 sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
