import { Send } from 'lucide-react';
import { SITE } from '../../data/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { HoverButton } from '../ui/HoverButton';
import { PhoneMockup } from '../ui/PhoneMockup';

export function ClosingCtaSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-5 pt-20 sm:px-8 lg:pt-28">
      <div className="mx-auto grid max-w-[var(--cf-max-w)] items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="pb-14 lg:pb-24">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--cf-lime)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cf-lime)]" aria-hidden="true" />
            {t.closing.eyebrow}
          </span>

          <h2
            className={`mt-4 font-bold uppercase tracking-[-0.03em] text-[var(--cf-ink)] ${
              lang === 'km' ? 'leading-[1.3]' : lang === 'cn' ? 'leading-[1.2]' : 'leading-[0.95]'
            }`}
            style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.7rem)' }}
          >
            <span className="block">{t.closing.title}</span>
            <span className="block text-[var(--cf-lime)]">{t.closing.titleAccent}</span>
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--cf-ink-soft)] sm:text-lg">
            {t.closing.sub}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={SITE.contact.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--cf-lime)] px-6 py-3 text-sm font-bold text-[#070b0d] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)]"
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
        <div data-rise className="cf-float-y relative mx-auto -mb-16 flex justify-center lg:-mb-20">
          <PhoneMockup mode="telegram" />
        </div>
      </div>
    </section>
  );
}
