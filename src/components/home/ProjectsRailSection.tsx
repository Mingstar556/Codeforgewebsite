import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { HoverButton } from '../ui/HoverButton';

export function ProjectsRailSection() {
  const { t, bi } = useLanguage();
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: direction * 410, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)]/85 py-20 lg:py-28">
      <div
        className="cf-ghost-word pointer-events-none absolute -left-8 bottom-0 text-[20vw] leading-none lg:text-[15vw]"
        aria-hidden="true"
      >
        WORK
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-rise>
          <SectionHeading
            eyebrow={t.projectsRail.eyebrow}
            title={t.projectsRail.title}
            subtitle={t.projectsRail.sub}
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll projects left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--cf-border)] bg-[var(--cf-surface)] text-[var(--cf-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll projects right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--cf-border)] bg-[var(--cf-surface)] text-[var(--cf-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scrollable project rail with REAL preview photos + hover zoom */}
      <div
        ref={railRef}
        className="cf-no-scrollbar relative z-10 mx-auto mt-10 flex max-w-[var(--cf-max-w)] snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8"
      >
        {PROJECTS.map((project) => (
          <div
            key={project.slug}
            data-rise
            className="cf-card-hover group flex w-[84vw] max-w-[400px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)]"
          >
            {/* Real preview photo with smooth hover zoom */}
            <Link to={`/work/${project.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--cf-border)] bg-[#0b1216]">
              <img
                src={project.previewImage}
                alt={`${project.title} website preview`}
                loading="lazy"
                className="cf-img-zoom h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(7,11,13,0.12) 0%, rgba(7,11,13,0) 50%, rgba(7,11,13,0.65) 100%)',
                }}
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 top-3 flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--cf-ink)] backdrop-blur-sm">
                  {bi(project.badge)}
                </span>
                <span
                  className="rounded-full bg-black/65 px-2.5 py-0.5 font-[var(--cf-font-display)] text-sm font-bold backdrop-blur-sm"
                  style={{ color: project.accent }}
                >
                  {project.index}
                </span>
              </div>
            </Link>

            {/* Card body */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cf-lime)]">
                  {bi(project.categoryLabel)}
                </p>
                <Link to={`/work/${project.slug}`}>
                  <h3 className="mt-1.5 text-2xl font-bold text-[var(--cf-ink)] transition-colors group-hover:text-[var(--cf-lime)]">
                    {project.title}
                  </h3>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-[var(--cf-ink-muted)]">
                  {bi(project.summary)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <Link
                  to={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--cf-ink)] transition-colors hover:text-[var(--cf-lime)]"
                >
                  <span>{t.projectsRail.openCase}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live site for ${project.title}`}
                      className="inline-flex h-8 items-center gap-1 rounded-full border border-[rgba(161,225,73,0.45)] bg-[rgba(161,225,73,0.12)] px-3 text-[11px] font-bold text-[var(--cf-lime)] transition-transform hover:scale-105 hover:bg-[var(--cf-lime)] hover:text-[#070b0d]"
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
                      aria-label={`Open GitHub repository for ${project.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--cf-border)] bg-[#070b0d] text-[var(--cf-ink-soft)] transition-transform hover:scale-110 hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)]"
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

      <div className="relative z-10 mx-auto mt-8 flex max-w-[var(--cf-max-w)] flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--cf-ink-muted)]">
          {t.projectsRail.dragHint}
        </span>
        <HoverButton to="/work" variant="secondary">
          {t.projectsRail.viewAll}
        </HoverButton>
      </div>
    </section>
  );
}
