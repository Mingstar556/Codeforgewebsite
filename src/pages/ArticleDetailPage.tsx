import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { HoverButton } from '../components/ui/HoverButton';
import NotFoundPage from './NotFoundPage';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const { t, bi } = useLanguage();

  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return <NotFoundPage />;

  return (
    <>
      <SeoHead title={`${bi(article.title)} — CodeForge`} description={bi(article.excerpt)} />

      <article className="px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink-muted)] transition-colors hover:text-[var(--cf-lime)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.insightsPage.backToInsights}</span>
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs">
            <span
              className="rounded-full px-3 py-1 font-bold text-[#070b0d]"
              style={{ backgroundColor: article.accent }}
            >
              {bi(article.typeLabel)}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--cf-ink-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {bi(article.readTime)} · {article.dateLabel}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-[var(--cf-ink)] sm:text-4xl lg:text-5xl">
            {bi(article.title)}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--cf-ink-soft)]">
            {bi(article.excerpt)}
          </p>

          {/* Key Takeaways */}
          <div className="mt-8 rounded-3xl border border-[rgba(161,225,73,0.3)] bg-[var(--cf-bg-elevated)] p-6 sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--cf-lime)]">
              {t.insightsPage.takeawaysTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              {article.takeaways.map((tk) => (
                <li key={tk.en} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--cf-ink)] sm:text-base">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--cf-lime)]" aria-hidden="true" />
                  <span>{bi(tk)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Body Sections */}
          <div className="mt-10 space-y-9">
            {article.sections.map((sec) => (
              <section key={sec.heading.en}>
                <h2 className="text-2xl font-bold text-[var(--cf-ink)]">{bi(sec.heading)}</h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--cf-ink-soft)] sm:text-lg">
                  {bi(sec.body)}
                </p>
              </section>
            ))}
          </div>

          {/* Hire CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[var(--cf-border)] bg-[linear-gradient(155deg,#122422_0%,#0b1216_100%)] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-xl font-bold text-[var(--cf-ink)] sm:text-2xl">
                {t.insightsPage.articleCtaTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--cf-ink-soft)]">
                {t.insightsPage.articleCtaSub}
              </p>
            </div>
            <HoverButton to="/contact" variant="primary">
              {t.nav.contact}
            </HoverButton>
          </div>
        </div>
      </article>
    </>
  );
}
