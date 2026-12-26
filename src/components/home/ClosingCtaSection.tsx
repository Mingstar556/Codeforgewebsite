import { Send } from 'lucide-react';
import { SITE } from '../../data/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { HoverButton } from '../ui/HoverButton';
import { PhoneMockup } from '../ui/PhoneMockup';

export function ClosingCtaSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-4 pt-12 sm:px-8 sm:pt-20 lg:pt-28">
      <div className="mx-auto grid max-w-[var(--cf-max-w)] items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="pb-6 sm:pb-14 lg:pb-24">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-lime)] sm:text-xs sm:tracking-[0.24em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cf-lime)]" aria-hidden="true" />
            {t.closing.eyebrow}
          </span>

          <h2
            className={`mt-3 font-bold uppercase tracking-[-0.03em] text-[var(--cf-ink)] sm:mt-4 ${
              lang === 'km' ? 'leading-[1.3]' : lang === 'cn' ? 'leading-[1.2]' : 'leading-[0.95]'
            }`}
            style={{ fontSize: 'clamp(2.05rem, 5.4vw, 4.7rem)' }}
          >
            <span className="block">{t.closing.title}</span>
            <span className="block text-[var(--cf-lime)]">{t.closing.titleAccent}</span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:mt-5 sm:text-lg">
            {t.closing.sub}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
            <a
              href={SITE.contact.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cf-lime)] px-5 py-2.5 text-sm font-bold text-[#070b0d] transition-transform duration-150 active:scale-[0.97] hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)] sm:min-h-12 sm:px-6 sm:py-3"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.closing.ctaPrimary}</span>
            </a>
            <HoverButton to="/contact" variant="secondary">
              {t.closing.ctaSecondary}
            </HoverButton>
          </div>
        </div>

        {/* Fintra-inspired emerging phone preview peeking from bottom with 3D hover tilt */}
        <div data-rise className="cf-float-y relative mx-auto -mb-12 flex justify-center sm:-mb-16 lg:-mb-20">
          <PhoneMockup mode="telegram" />
        </div>
      </div>
    </section>
  );
}
