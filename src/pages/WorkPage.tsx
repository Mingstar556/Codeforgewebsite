import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ExternalLink, Github, LayoutGrid } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { HoverButton } from '../components/ui/HoverButton';
import { BOOK_CHAPTERS } from '../components/work/bookCategories';
import { ClosedBookTrigger } from '../components/work/ClosedBookTrigger';
import { PortfolioBookOverlay } from '../components/work/PortfolioBookOverlay';

type FilterId = 'all' | ProjectItem['category'];
type ViewMode = 'book' | 'grid';

export default function WorkPage() {
  const { t, bi } = useLanguage();
  const [viewMode, setViewMode] = useState<ViewMode>('book');
  const [filter, setFilter] = useState<FilterId>('all');
  const [bookOpen, setBookOpen] = useState(false);
  const [initialSpread, setInitialSpread] = useState(0);

  const visible =
    filter === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category === filter);

  const openChapter = (idx: number) => {
    setInitialSpread(idx);
    setBookOpen(true);
  };

  return (
    <>
      <SeoHead
        title="My Work — CodeForge"
        description="Flip through CodeForge's interactive Portfolio Book of real shipped websites organized by category."
      />

      <section className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div
          className="cf-ghost-word pointer-events-none absolute -right-10 top-10 text-[22vw] leading-none"
          aria-hidden="true"
        >
          WORK
        </div>

        <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              as="h1"
              eyebrow={t.workPage.eyebrow}
              title={t.workPage.title}
              subtitle={t.workPage.sub}
            />

            {/* Book / Grid View Toggle */}
            <div
              className="inline-flex w-fit shrink-0 items-center rounded-full border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-1"
              role="group"
              aria-label="Work display mode"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'book'}
                onClick={() => setViewMode('book')}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'book'
                    ? 'bg-[var(--cf-lime)] text-[#070b0d]'
                    : 'text-[var(--cf-ink-soft)] hover:text-[var(--cf-ink)]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.book.bookView}</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--cf-lime)] text-[#070b0d]'
                    : 'text-[var(--cf-ink-soft)] hover:text-[var(--cf-ink)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.book.gridView}</span>
              </button>
            </div>
          </div>

          {viewMode === 'book' ? (
            <div className="mt-12 flex flex-col items-center">
              <ClosedBookTrigger
                onOpen={() => openChapter(0)}
                totalProjects={PROJECTS.length}
                totalChapters={BOOK_CHAPTERS.length}
              />

              <div className="mt-10 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {BOOK_CHAPTERS.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => openChapter(chapter.firstSpreadIndex)}
                    className="cf-card-hover group flex flex-col items-start rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-5 text-left cursor-pointer"
                  >
                    <span
                      className="font-[var(--cf-font-display)] text-3xl font-bold"
                      style={{ color: chapter.accent }}
                    >
                      {chapter.chapterNum}
                    </span>
                    <h2 className="mt-3 text-lg font-bold text-[var(--cf-ink)] transition-colors group-hover:text-[var(--cf-lime)]">
                      {bi(chapter.label)}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--cf-ink-muted)]">
                      {chapter.projects.map((p) => p.title).join(' · ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Category filter pills */}
              <div
                className="cf-no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2"
                role="group"
                aria-label="Filter work by category"
              >
                {t.workPage.filters.map((item) => {
                  const active = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id as FilterId)}
                      aria-pressed={active}
                      className={`min-h-10 shrink-0 rounded-full border px-5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer sm:text-sm ${
                        active
                          ? 'border-[var(--cf-lime)] bg-[var(--cf-lime)] text-[#070b0d]'
                          : 'border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] text-[var(--cf-ink-soft)] hover:border-[var(--cf-lime)] hover:text-[var(--cf-ink)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Grid with REAL preview photos */}
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visible.map((project) => (
                  <div
                    key={project.slug}
                    className="cf-card-hover group flex flex-col overflow-hidden rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)]"
                  >
                    <Link
                      to={`/work/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--cf-border)] bg-[#0b1216]"
                    >
                      <img
                        src={project.previewImage}
                        alt={`${project.title} preview screenshot`}
                        loading="lazy"
                        className="cf-img-zoom h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-4 top-3 flex items-center justify-between">
                        <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--cf-ink)]">
                          {bi(project.badge)}
                        </span>
                        <span
                          className="rounded-full bg-black/75 px-2.5 py-0.5 font-[var(--cf-font-display)] text-sm font-bold"
                          style={{ color: project.accent }}
                        >
                          {project.index}
                        </span>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cf-lime)]">
                          {bi(project.categoryLabel)}
                        </p>
                        <Link to={`/work/${project.slug}`}>
                          <h2 className="mt-1.5 text-2xl font-bold text-[var(--cf-ink)] transition-colors group-hover:text-[var(--cf-lime)]">
                            {project.title}
                          </h2>
                        </Link>
                        <p className="mt-1 text-sm font-medium text-[var(--cf-ink-soft)]">
                          {bi(project.subtitle)}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--cf-ink-muted)]">
                          {bi(project.summary)}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--cf-ink)] transition-colors hover:text-[var(--cf-lime)]"
                        >
                          <span>{t.projectsRail.openCase}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </Link>
                        <div className="flex items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open live site for ${project.title}`}
                              className="inline-flex h-9 items-center gap-1 rounded-full border border-[rgba(161,225,73,0.45)] bg-[rgba(161,225,73,0.12)] px-3 text-[11px] font-bold text-[var(--cf-lime)] transition-transform hover:scale-105 hover:bg-[var(--cf-lime)] hover:text-[#070b0d]"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open GitHub repo for ${project.title}`}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cf-border)] bg-[#070b0d] text-[var(--cf-ink-soft)] transition-transform hover:scale-110 hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)]"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[var(--cf-ink)]">
                {t.workPage.wantSimilar}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--cf-ink-muted)]">
                {t.hero.badge}
              </p>
            </div>
            <HoverButton to="/contact" variant="primary">
              {t.nav.contact}
            </HoverButton>
          </div>
        </div>
      </section>

      <PortfolioBookOverlay
        isOpen={bookOpen}
        onClose={() => setBookOpen(false)}
        initialSpread={initialSpread}
      />
    </>
  );
}
