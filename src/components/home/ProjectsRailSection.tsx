import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { HoverButton } from '../ui/HoverButton';
import { BOOK_CHAPTERS } from '../work/bookCategories';
import { ClosedBookTrigger } from '../work/ClosedBookTrigger';
import { PortfolioBookOverlay } from '../work/PortfolioBookOverlay';

const AUTO_OPEN_KEY = 'cf-book-auto-opened';

export function ProjectsRailSection() {
  const { t, bi } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [bookOpen, setBookOpen] = useState(false);
  const [initialSpread, setInitialSpread] = useState(0);
  const autoTriggeredRef = useRef(false);

  // Auto-pop & open ONCE when user scrolls to My Work; remembers after Exit so scroll continues smoothly
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTO_OPEN_KEY) === '1') {
        autoTriggeredRef.current = true;
      }
    } catch {
      // Ignore storage errors in private browsing.
    }

    const node = sectionRef.current;
    if (!node || autoTriggeredRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.52);
        if (hit && !autoTriggeredRef.current) {
          autoTriggeredRef.current = true;
          try {
            window.sessionStorage.setItem(AUTO_OPEN_KEY, '1');
          } catch {
            // Ignore storage errors.
          }
          setInitialSpread(0);
          setBookOpen(true);
          observer.disconnect();
        }
      },
      { threshold: [0.52] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const openAtChapter = (spreadIndex: number) => {
    setInitialSpread(spreadIndex);
    setBookOpen(true);
  };

  return (
    <section
      id="my-work"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)]/85 px-4 py-10 sm:px-8 sm:py-20 lg:py-28"
    >
      <div
        className="cf-ghost-word pointer-events-none absolute -left-8 bottom-0 text-[20vw] leading-none lg:text-[15vw]"
        aria-hidden="true"
      >
        WORK
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)]">
        <div className="flex flex-col items-center text-center" data-rise>
          <SectionHeading
            eyebrow={t.projectsRail.eyebrow}
            title={t.book.sectionTitle}
            subtitle={t.book.sectionSub}
            align="center"
          />
        </div>

        {/* Centerpiece closed 3D Portfolio Book (reopens anytime on click/tap) */}
        <div className="mt-5 flex flex-col items-center sm:mt-8" data-rise>
          <ClosedBookTrigger
            onOpen={() => openAtChapter(0)}
            totalProjects={PROJECTS.length}
            totalChapters={BOOK_CHAPTERS.length}
          />
        </div>

        {/* Category chapter jump chips underneath */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
          data-rise
        >
          {BOOK_CHAPTERS.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => openAtChapter(chapter.firstSpreadIndex)}
              className="group inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--cf-ink-soft)] transition-[transform,border-color,color] duration-200 active:scale-[0.96] sm:px-4 md:hover:-translate-y-0.5 md:hover:border-[var(--cf-lime)] md:hover:text-[var(--cf-lime)]"
            >
              <span className="font-[var(--cf-font-display)] text-[var(--cf-lime)]">
                {chapter.chapterNum}
              </span>
              <span>{bi(chapter.label)}</span>
              <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-[var(--cf-ink-muted)]">
                {chapter.projects.length}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-center sm:mt-10">
          <HoverButton to="/work" variant="secondary">
            {t.projectsRail.viewAll}
          </HoverButton>
        </div>
      </div>

      <PortfolioBookOverlay
        isOpen={bookOpen}
        onClose={() => setBookOpen(false)}
        initialSpread={initialSpread}
      />
    </section>
  );
}
