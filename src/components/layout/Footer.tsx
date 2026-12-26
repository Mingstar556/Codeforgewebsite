import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, Send } from 'lucide-react';
import { SITE } from '../../data/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { LangToggle } from './LangToggle';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] pt-10 md:pt-24">
      <div className="mx-auto max-w-[var(--cf-max-w)] px-4 sm:px-8">
        {/* Massive Fintra-inspired wordmark banner */}
        <div className="overflow-hidden rounded-2xl border border-[var(--cf-border)] bg-[#0a0f12] px-3 py-6 text-center sm:rounded-3xl sm:px-8 sm:py-12">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <img
              src="/brand/codeforge-logo.png"
              alt="CodeForge emblem"
              className="h-10 w-10 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
            />
            <span
              className="font-[var(--cf-font-display)] font-bold leading-none tracking-[-0.04em] text-[var(--cf-lime)]"
              style={{ fontSize: 'clamp(2.6rem, 11.5vw, 9.2rem)' }}
            >
              {SITE.wordmark}
            </span>
          </div>
          <p className="mt-4 text-xs font-semibold tracking-[0.26em] text-[var(--cf-lime)] sm:text-sm">
            codeforge.site · {SITE.tagline.en}
          </p>
        </div>

        {/* Footer links grid */}
        <div className="mt-8 grid gap-7 pb-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 sm:pb-12 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-[var(--cf-ink-muted)]">{t.footer.summary}</p>
            <LangToggle />
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink)]">
              {t.footer.pagesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--cf-ink-muted)]">
              <li>
                <Link to="/" className="transition-colors hover:text-[var(--cf-lime)]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/work" className="transition-colors hover:text-[var(--cf-lime)]">
                  {t.nav.work}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition-colors hover:text-[var(--cf-lime)]">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition-colors hover:text-[var(--cf-lime)]">
                  {t.nav.insights}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[var(--cf-lime)]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[var(--cf-lime)]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink)]">
              {t.footer.promiseTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--cf-ink-muted)]">
              {t.footer.promises.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--cf-emerald)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink)]">
              {t.footer.connectTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--cf-ink-soft)]">
              <li>
                <a
                  href={SITE.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--cf-lime)]"
                >
                  <Send className="h-4 w-4 text-[var(--cf-lime)]" aria-hidden="true" />
                  Telegram {SITE.contact.telegramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--cf-lime)]"
                >
                  <Mail className="h-4 w-4 text-[var(--cf-emerald)]" aria-hidden="true" />
                  {SITE.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--cf-lime)]"
                >
                  <Phone className="h-4 w-4 text-[var(--cf-cyan)]" aria-hidden="true" />
                  {SITE.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--cf-lime)]"
                >
                  <ArrowUpRight className="h-4 w-4 text-[var(--cf-lime)]" aria-hidden="true" />
                  Facebook: {SITE.contact.facebookName}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] py-6 text-center text-xs text-[var(--cf-ink-muted)] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>{t.footer.copyright}</p>
          <p className="mt-2 sm:mt-0">EN / ភាសាខ្មែរ · Mobile-First</p>
        </div>
      </div>
    </footer>
  );
}
