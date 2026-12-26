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

  // Dark spine gutter shadow & subtle curved paper highlight near binding
  const gutterGradient =
    side === 'left'
      ? 'linear-gradient(270deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.18) 10%, rgba(255,255,255,0.045) 20%, rgba(255,255,255,0) 34%)'
      : side === 'right'
        ? 'linear-gradient(90deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.18) 10%, rgba(255,255,255,0.045) 20%, rgba(255,255,255,0) 34%)'
        : 'linear-gradient(90deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 7%, rgba(255,255,255,0.04) 14%, rgba(255,255,255,0) 26%)';

  return (
    <article
      className="cf-paper-page relative flex h-full w-full flex-col justify-between overflow-hidden p-4 select-none sm:p-6 lg:p-7"
      style={{
        boxShadow:
          side === 'left'
            ? 'inset -1px 0 0 rgba(255,255,255,0.07)'
            : 'inset 1px 0 0 rgba(255,255,255,0.07)',
      }}
    >
      {/* Realistic spine shadow & paper arch */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: gutterGradient }}
        aria-hidden="true"
      />

      {/* Running printed book header */}
      <div className="relative z-20 flex items-center justify-between border-b border-white/[0.08] pb-2 text-[10px] font-bold uppercase tracking-[0.18em]">
        <span style={{ color: project.accent }}>{bi(project.categoryLabel)}</span>
        <span className="text-[var(--cf-ink-muted)]">No. {project.index}</span>
      </div>

      {/* Editorial body */}
      <div className="cf-no-scrollbar relative z-20 my-2.5 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto sm:my-4 sm:gap-3.5">
        <Link
          to={`/work/${project.slug}`}
          onClick={onNavigateAway}
          draggable={false}
          className="group relative block aspect-[16/10] max-h-[190px] w-full shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#070b0d] shadow-[0_10px_28px_-12px_rgba(0,0,0,0.85)] sm:max-h-[228px]"
        >
          <img
            src={project.previewImage}
            alt={`${project.title} preview screenshot`}
            className="cf-img-zoom h-full w-full object-cover"
            draggable={false}
          />
          {/* Solid dark pill (no blur filter over 3D transforming card -> fast mobile GPU) */}
          <span className="absolute left-2.5 top-2.5 rounded-full border border-white/15 bg-[#070b0d]/88 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cf-lime)]">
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
            <h3 className="text-xl font-bold leading-tight text-[var(--cf-ink)] transition-colors duration-200 group-hover:text-[var(--cf-lime)] sm:text-2xl">
              {project.title}
            </h3>
          </Link>
          <p className="text-xs font-semibold sm:text-sm" style={{ color: project.accent }}>
            {bi(project.subtitle)}
          </p>
          <p className="line-clamp-3 text-xs leading-relaxed text-[var(--cf-ink-soft)] sm:line-clamp-2 sm:text-[13px]">
            {bi(project.summary)}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech, idx) => (
            <span
              key={tech}
              className={`rounded-full border border-[var(--cf-border-strong)] bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--cf-ink-muted)] ${
                idx === 2 ? 'hidden sm:inline-flex' : 'inline-flex'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action bar & printed page folio — wraps safely on 360px phones */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 sm:pt-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <Link
            to={`/work/${project.slug}`}
            onClick={onNavigateAway}
            draggable={false}
            className="group inline-flex min-h-10 shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-[var(--cf-lime)] px-3.5 py-1.5 text-[11px] font-bold text-[#070b0d] transition-transform duration-200 hover:-translate-y-0.5"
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
              className="inline-flex min-h-10 shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-[rgba(161,225,73,0.45)] bg-[rgba(161,225,73,0.1)] px-3 py-1.5 text-[11px] font-bold text-[var(--cf-lime)] transition-colors hover:bg-[var(--cf-lime)] hover:text-[#070b0d]"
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
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--cf-border-strong)] bg-[#070b0d] text-[var(--cf-ink-soft)] transition-colors hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <span className="font-[var(--cf-font-display)] text-[11px] font-bold tracking-widest text-[var(--cf-ink-muted)]">
          p. {String(pageNumber).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
}

/** Printed closing slot shown on the right page when a category spread has 1 project */
export function BookInvitePage({
  pageNumber,
  onNavigateAway,
}: {
  pageNumber: number;
  onNavigateAway?: () => void;
}) {
  const { lang } = useLanguage();

  return (
    <article className="cf-paper-page relative flex h-full w-full flex-col justify-between overflow-hidden p-6 text-center select-none lg:p-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.16) 10%, rgba(255,255,255,0.045) 20%, rgba(255,255,255,0) 34%)',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-2 text-[10px] font-bold uppercase tracking-[0.18em]">
        <span className="text-[var(--cf-lime)]">Next Slot</span>
        <span className="text-[var(--cf-ink-muted)]">codeforge.site</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgba(161,225,73,0.3)] bg-[#080d10]">
          <img src="/brand/codeforge-logo.png" alt="CodeForge" className="h-10 w-10" />
        </div>
        <h3 className="max-w-xs text-2xl font-bold leading-tight text-[var(--cf-ink)]">
          {lang === 'km' ? 'Online Shop របស់អ្នកអាចនៅទំព័រនេះ' : 'Your Online Shop Belongs Here'}
        </h3>
        <p className="max-w-xs text-sm leading-relaxed text-[var(--cf-ink-soft)]">
          {lang === 'km'
            ? 'ចាប់ផ្តើម Website ដើរលឿន Mobile-First ជាមួយ Hosting & 2-Month Warranty។'
            : 'Launch a fast, mobile-first storefront with hosting, SSL, and a 2-month warranty.'}
        </p>
        <Link
          to="/contact"
          onClick={onNavigateAway}
          draggable={false}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--cf-lime)] px-5 py-2.5 text-xs font-bold text-[#070b0d] transition-transform hover:-translate-y-0.5"
        >
          <span>{lang === 'km' ? 'Start Your Project' : 'Start Your Project'}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="relative z-10 flex items-center justify-end border-t border-white/[0.08] pt-3">
        <span className="font-[var(--cf-font-display)] text-[11px] font-bold tracking-widest text-[var(--cf-ink-muted)]">
          p. {String(pageNumber).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
}
