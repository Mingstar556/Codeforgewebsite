import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, Monitor, Smartphone } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { PhoneMockup } from '../components/ui/PhoneMockup';
import { HoverButton } from '../components/ui/HoverButton';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { t, bi } = useLanguage();
  const [view, setView] = useState<'phone' | 'desktop'>('phone');

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return <NotFoundPage />;

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <SeoHead
        title={`${project.title} — CodeForge Showcase`}
        description={bi(project.summary)}
      />

      <article className="px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink-muted)] transition-colors hover:text-[var(--cf-lime)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.workPage.backToWork}</span>
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#070b0d]"
                  style={{ backgroundColor: project.accent }}
                >
                  {bi(project.categoryLabel)}
                </span>
                <span className="rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--cf-ink-soft)]">
                  {bi(project.badge)}
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-[var(--cf-ink)] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-[var(--cf-lime)]">
                {bi(project.subtitle)}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--cf-ink-soft)]">
                {bi(project.summary)}
              </p>

              <p className="mt-5 rounded-xl border border-dashed border-[var(--cf-border-strong)] bg-[var(--cf-bg-elevated)] px-4 py-3 text-xs leading-relaxed text-[var(--cf-ink-muted)]">
                {t.workPage.conceptNote}
              </p>

              {/* Key engineering tags */}
              <div className="mt-7 grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.value + m.label.en}
                    className="rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-4"
                  >
                    <p className="font-[var(--cf-font-display)] text-xl font-bold text-[var(--cf-ink)] sm:text-2xl">
                      {m.value}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--cf-ink-muted)]">{bi(m.label)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <HoverButton to="/contact" variant="primary">
                  {t.nav.contact}
                </HoverButton>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-surface)] px-5 py-3 text-sm font-semibold text-[var(--cf-lime)] transition-transform hover:-translate-y-0.5 hover:border-[var(--cf-lime)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Visit Live Site</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-surface)] px-5 py-3 text-sm font-semibold text-[var(--cf-ink)] transition-transform hover:-translate-y-0.5 hover:border-[var(--cf-lime)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                )}
              </div>
            </div>

            {/* Interactive Phone / Desktop Preview Toggle */}
            <div className="flex flex-col items-center gap-5 rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-6 sm:p-8">
              <div className="inline-flex rounded-full border border-[var(--cf-border)] bg-[#070b0d] p-1">
                <button
                  type="button"
                  onClick={() => setView('phone')}
                  aria-pressed={view === 'phone'}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer ${
                    view === 'phone'
                      ? 'bg-[var(--cf-lime)] text-[#070b0d]'
                      : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.workPage.previewPhone}
                </button>
                <button
                  type="button"
                  onClick={() => setView('desktop')}
                  aria-pressed={view === 'desktop'}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer ${
                    view === 'desktop'
                      ? 'bg-[var(--cf-lime)] text-[#070b0d]'
                      : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.workPage.previewDesktop}
                </button>
              </div>

              {view === 'phone' ? (
                <PhoneMockup mode="project" project={project} />
              ) : (
                <div className="w-full overflow-hidden rounded-2xl border border-[var(--cf-border-strong)] bg-[#070b0d]">
                  <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0d1418] px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
                    <span className="ml-3 truncate text-[10px] text-[var(--cf-ink-muted)]">
                      {project.liveUrl ? project.liveUrl.replace('https://', '') : `${project.slug} · codeforge.site`}
                    </span>
                  </div>
                  <img
                    src={project.previewImage}
                    alt={`${project.title} desktop preview`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Story Breakdown */}
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--cf-ink)]">
                {t.workPage.challengeTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--cf-ink-soft)]">
                {bi(project.challenge)}
              </p>
            </section>
            <section className="rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--cf-ink)]">
                {t.workPage.solutionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--cf-ink-soft)]">
                {bi(project.solution)}
              </p>
            </section>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--cf-ink)]">
                {t.workPage.impactTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.impact.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:text-base">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--cf-lime)]" aria-hidden="true" />
                    <span>{bi(item)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--cf-ink)]">
                {t.workPage.deliverablesTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:text-base">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--cf-emerald)]" aria-hidden="true" />
                    <span>{bi(item)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Next Project Navigation */}
          <Link
            to={`/work/${nextProject.slug}`}
            className="cf-card-hover group mt-14 flex items-center justify-between gap-4 rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-7 sm:p-9"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink-muted)]">
                {t.workPage.nextProject}
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[var(--cf-ink)] group-hover:text-[var(--cf-lime)] sm:text-3xl">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-6 w-6 shrink-0 text-[var(--cf-lime)] transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </>
  );
}
