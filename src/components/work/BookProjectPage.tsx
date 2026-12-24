import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

interface BookProjectPageProps {
  project: ProjectItem;
  pageNumber: number;
  side: 'left' | 'right' | 'single';
  onNavigateAway?: () => void;
}

export function BookProjectPage({
  project,
  pageNumber,
  side,
  onNavigateAway,
}: BookProjectPageProps) {
  const { t, bi } = useLanguage();

  const gutterGradient =
    side === 'left'
      ? 'linear-gradient(270deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 10%, rgba(0,0,0,0) 26%)'
      : side === 'right'
        ? 'linear-gradient(90deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 10%, rgba(0,0,0,0) 26%)'
        : 'none';

  return (
    <article
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#111a20_0%,#0c1317_60%,#0a1014_100%)] p-4 sm:p-6 lg:p-7"
      style={{
        boxShadow:
          side === 'left'
            ? 'inset -1px 0 0 rgba(255,255,255,0.06)'
            : side === 'right'
              ? 'inset 1px 0 0 rgba(255,255,255,0.06)'
              : 'none',
      }}
    >
      {/* Realistic center spine gutter shadow */}
      {gutterGradient !== 'none' && (
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{ background: gutterGradient }}
          aria-hidden="true"
        />
      )}

      {/* Subtle top running header */}
      <div className="relative z-20 flex items-center justify-between border-b border-white/[0.08] pb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em]">
        <span style={{ color: project.accent }}>{bi(project.categoryLabel)}</span>
        <span className="text-[var(--cf-ink-muted)]">No. {project.index}</span>
      </div>

      {/* Main content */}
      <div className="relative z-20 my-2.5 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto cf-no-scrollbar sm:my-4 sm:gap-4">
        <Link
          to={`/work/${project.slug}`}
          onClick={onNavigateAway}
          className="group relative block aspect-[16/10] max-h-[185px] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#070b0d] sm:max-h-none"
        >
          <img
            src={project.previewImage}
            alt={`${project.title} preview screenshot`}
            className="cf-img-zoom h-full w-full object-cover"
            draggable={false}
          />
          <span className="absolute left-2.5 top-2.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--cf-ink)] backdrop-blur-sm">
            {bi(project.badge)}
          </span>
        </Link>

        <div className="flex flex-col gap-1.5">
          <Link to={`/work/${project.slug}`} onClick={onNavigateAway} className="group inline-block w-fit">
            <h3 className="text-xl font-bold leading-tight text-[var(--cf-ink)] transition-colors duration-200 group-hover:text-[var(--cf-lime)] sm:text-2xl">
              {project.title}
            </h3>
          </Link>
          <p className="text-xs font-medium sm:text-sm" style={{ color: project.accent }}>
            {bi(project.subtitle)}
          </p>
          <p className="line-clamp-3 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:text-[13px]">
            {bi(project.summary)}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech, idx) => (
            <span
              key={tech}
              className={`rounded-full border border-[var(--cf-border-strong)] bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-[var(--cf-ink-muted)] ${
                idx === 2 ? 'hidden sm:inline-flex' : 'inline-flex'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action bar & page folio */}
      <div className="relative z-20 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 sm:flex-wrap sm:pt-3">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Link
            to={`/work/${project.slug}`}
            onClick={onNavigateAway}
            className="group inline-flex min-h-9 shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-[var(--cf-lime)] px-3 py-1.5 text-[11px] font-bold text-[#070b0d] transition-transform duration-200 hover:-translate-y-0.5 sm:px-3.5"
          >
            <span>{t.projectsRail.openCase}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[rgba(161,225,73,0.45)] bg-[rgba(161,225,73,0.1)] px-3 py-1.5 text-[11px] font-bold text-[var(--cf-lime)] transition-colors hover:bg-[var(--cf-lime)] hover:text-[#070b0d]"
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
              aria-label={`GitHub repo for ${project.title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cf-border-strong)] bg-[#070b0d] text-[var(--cf-ink-soft)] transition-colors hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <span className="font-[var(--cf-font-display)] text-[11px] font-semibold tracking-widest text-[var(--cf-ink-muted)]">
          p. {String(pageNumber).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
}
