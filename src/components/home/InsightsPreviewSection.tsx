import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { HoverButton } from '../ui/HoverButton';

export function InsightsPreviewSection() {
  const { t, bi } = useLanguage();
  const featured = ARTICLES.slice(0, 3);

  return (
    <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t.insightsPreview.eyebrow}
            title={t.insightsPreview.title}
            subtitle={t.insightsPreview.sub}
          />
          <HoverButton to="/insights" variant="secondary">
            {t.insightsPreview.viewAll}
          </HoverButton>
        </div>

        <div data-rise className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured.map((article) => (
            <Link
              key={article.slug}
              to={`/insights/${article.slug}`}
              className="cf-card-hover group flex flex-col justify-between rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="rounded-full px-3 py-1 font-semibold text-[#070b0d]"
                    style={{ backgroundColor: article.accent }}
                  >
                    {bi(article.typeLabel)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--cf-ink-muted)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {bi(article.readTime)}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-[var(--cf-ink)] group-hover:text-[var(--cf-lime)]">
                  {bi(article.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--cf-ink-muted)]">
                  {bi(article.excerpt)}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-4 text-sm font-semibold text-[var(--cf-ink-soft)] group-hover:text-[var(--cf-lime)]">
                <span>{t.insightsPreview.readMore}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
