import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { ARTICLES, type ArticleItem } from '../data/articles';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';

type FilterId = 'all' | ArticleItem['type'];

export default function InsightsPage() {
  const { t, bi } = useLanguage();
  const [filter, setFilter] = useState<FilterId>('all');

  const visible =
    filter === 'all' ? ARTICLES : ARTICLES.filter((item) => item.type === filter);

  return (
    <>
      <SeoHead
        title="Case Studies & Articles — CodeForge"
        description="Practical guides and case study blueprints showing online shop owners and business owners how websites build trust and growth."
      />

      <section className="cf-hex-grid px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <SectionHeading
            as="h1"
            eyebrow={t.insightsPage.eyebrow}
            title={t.insightsPage.title}
            subtitle={t.insightsPage.sub}
          />

          <div
            className="cf-no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label="Filter insights by category"
          >
            {t.insightsPage.filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id as FilterId)}
                  aria-pressed={active}
                  className={`min-h-10 shrink-0 rounded-full border px-5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    active
                      ? 'border-[var(--cf-lime)] bg-[var(--cf-lime)] text-[#070b0d]'
                      : 'border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] text-[var(--cf-ink-soft)] hover:text-[var(--cf-ink)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visible.map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="cf-card-hover group flex flex-col justify-between rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className="rounded-full px-3 py-1 font-bold text-[#070b0d]"
                      style={{ backgroundColor: article.accent }}
                    >
                      {bi(article.typeLabel)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--cf-ink-muted)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {bi(article.readTime)}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold leading-snug text-[var(--cf-ink)] group-hover:text-[var(--cf-lime)]">
                    {bi(article.title)}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--cf-ink-muted)] sm:text-base">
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
    </>
  );
}
