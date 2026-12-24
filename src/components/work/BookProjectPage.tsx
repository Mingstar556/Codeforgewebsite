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

  // Warm realistic gutter shadow & gentle paper arch highlight near the center spine
  const gutterGradient =
    side === 'left'
      ? 'linear-gradient(270deg, rgba(46,35,20,0.28) 0%, rgba(46,35,20,0.09) 9%, rgba(255,253,247,0.35) 18%, rgba(255,253,247,0) 32%)'
      : side === 'right'
        ? 'linear-gradient(90deg, rgba(46,35,20,0.28) 0%, rgba(46,35,20,0.09) 9%, rgba(255,253,247,0.35) 18%, rgba(255,253,247,0) 32%)'
        : 'linear-gradient(90deg, rgba(46,35,20,0.22) 0%, rgba(46,35,20,0.05) 6%, rgba(255,253,247,0.25) 12%, rgba(255,253,247,0) 24%)';

  return (
    <article
      className="cf-paper-page relative flex h-full w-full flex-col justify-between overflow-hidden p-4 select-none sm:p-6 lg:p-7"
      style={{
        boxShadow:
          side === 'left'
            ? 'inset -1px 0 0 rgba(90,72,48,0.18)'
            : side === 'right'
              ? 'inset 1px 0 0 rgba(90,72,48,0.18)'
              : 'inset 1px 0 0 rgba(90,72,48,0.18)',
      }}
    >
      {/* Realistic paper arch & spine shadow */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: gutterGradient }}
        aria-hidden="true"
      />

      {/* Running printed book header */}
      <div className="relative z-20 flex items-center justify-between border-b border-[#d5c8b0] pb-2 text-[10px] font-bold uppercase tracking-[0.2em]">
        <span className="text-[#16653e]">{bi(project.categoryLabel)}</span>
        <span className="text-[#6f6657]">No. {project.index}</span>
      </div>

      {/* Editorial body */}
      <div className="cf-no-scrollbar relative z-20 my-2.5 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto sm:my-4 sm:gap-3.5">
        <Link
          to={`/work/${project.slug}`}
          onClick={onNavigateAway}
          draggable={false}
          className="group relative block aspect-[16/10] max-h-[185px] w-full shrink-0 overflow-hidden rounded-lg border border-[#c9bda5] bg-[#161c1e] shadow-[0_8px_22px_-12px_rgba(30,22,12,0.55)] sm:max-h-none"
        >
          <img
            src={project.previewImage}
            alt={`${project.title} preview screenshot`}
            className="cf-img-zoom h-full w-full object-cover"
            draggable={false}
          />
          <span className="absolute left-2.5 top-2.5 rounded-full border border-white/25 bg-[#0b1216]/80 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--cf-lime)] backdrop-blur-sm">
            {bi(project.badge)}
          </span>
        </Link>

        <div className="flex flex-col gap-1">
          <Link
            to={`/work/${project.slug}`}
            onClick={onNavigateAway}
            draggable={false}
            className="group inline-block w-fit"
          >
            <h3 className="text-xl font-bold leading-tight text-[#12181a] transition-colors duration-200 group-hover:text-[#16653e] sm:text-2xl">
              {project.title}
            </h3>
          </Link>
          <p className="text-xs font-semibold text-[#16653e] sm:text-sm">
            {bi(project.subtitle)}
          </p>
          <p className="line-clamp-3 text-xs leading-relaxed text-[#3f3a32] sm:text-[13px]">
            {bi(project.summary)}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech, idx) => (
            <span
              key={tech}
              className={`rounded-full border border-[#cfc2ab] bg-[#ebe3d3]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#474036] ${
                idx === 2 ? 'hidden sm:inline-flex' : 'inline-flex'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action bar & printed page folio */}
      <div className="relative z-20 flex items-center justify-between gap-2 border-t border-[#d5c8b0] pt-2.5 sm:flex-wrap sm:pt-3">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Link
            to={`/work/${project.slug}`}
            onClick={onNavigateAway}
            draggable={false}
            className="group inline-flex min-h-9 shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-[#12181a] px-3 py-1.5 text-[11px] font-bold text-[#a1e149] transition-transform duration-200 hover:-translate-y-0.5 sm:px-3.5"
          >
            <span>{t.projectsRail.openCase}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              className="inline-flex min-h-9 shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-[#16653e]/45 bg-[#16653e]/10 px-3 py-1.5 text-[11px] font-bold text-[#145333] transition-colors hover:bg-[#16653e] hover:text-white"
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
              draggable={false}
              aria-label={`GitHub repo for ${project.title}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#c9bda5] bg-[#ebe3d3] text-[#2a2620] transition-colors hover:border-[#12181a] hover:bg-[#12181a] hover:text-[#a1e149]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <span className="font-[var(--cf-font-display)] text-[11px] font-bold tracking-widest text-[#6f6657]">
          p. {String(pageNumber).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
}
