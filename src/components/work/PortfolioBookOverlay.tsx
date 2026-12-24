import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BOOK_PAGES, BOOK_SPREADS } from './bookCategories';
import { BookProjectPage } from './BookProjectPage';
import { useLanguage } from '../../i18n/LanguageContext';

// Strict open-first-then-zoom sequence: closed -> opening-cover -> zooming -> open -> closing-zoom -> closing-cover
type Phase = 'opening-cover' | 'zooming' | 'open' | 'closing-zoom' | 'closing-cover';

interface FlipState {
  dir: 'next' | 'prev';
  from: number;
  to: number;
}

interface PortfolioBookOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  initialSpread?: number;
}

const COVER_OPEN_MS = 780;
const ZOOM_MS = 560;
const CLOSE_ZOOM_MS = 460;
const CLOSE_COVER_MS = 620;
const DESKTOP_FLIP_MS = 680;
const MOBILE_FLIP_MS = 460;
const SWIPE_COMMIT_PX = 52;

export function PortfolioBookOverlay({
  isOpen,
  onClose,
  initialSpread = 0,
}: PortfolioBookOverlayProps) {
  const { t, bi } = useLanguage();
  const [rendered, setRendered] = useState(false);
  const [phase, setPhase] = useState<Phase>('opening-cover');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [spreadIdx, setSpreadIdx] = useState(initialSpread);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [flip, setFlip] = useState<FlipState | null>(null);

  // Live finger-following page turn state (-1..1 normalized progress)
  const [drag, setDrag] = useState<{ dx: number; width: number; active: boolean }>({
    dx: 0,
    width: 360,
    active: false,
  });

  const flipTimerRef = useRef<number | null>(null);
  const seqTimersRef = useRef<number[]>([]);
  const swipeStartXRef = useRef<number | null>(null);
  const swipeWidthRef = useRef<number>(360);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clearSeqTimers = useCallback(() => {
    seqTimersRef.current.forEach((id) => window.clearTimeout(id));
    seqTimersRef.current = [];
  }, []);

  // Responsive breakpoint listener
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Sequence: 1) Book pops up & cover opens FIRST -> 2) THEN zooms in to reading scale
  useEffect(() => {
    clearSeqTimers();

    if (isOpen) {
      setSpreadIdx(initialSpread);
      setMobileIdx(
        Math.max(
          0,
          BOOK_PAGES.findIndex((p) => p.spreadIndex === initialSpread)
        )
      );
      setFlip(null);
      setDrag({ dx: 0, width: 360, active: false });
      setRendered(true);

      if (reducedMotion) {
        setPhase('open');
        return;
      }

      setPhase('opening-cover');
      const t1 = window.setTimeout(() => setPhase('zooming'), 50);
      const t2 = window.setTimeout(() => setPhase('open'), COVER_OPEN_MS + 60);
      seqTimersRef.current = [t1, t2];
      return clearSeqTimers;
    }

    if (rendered) {
      if (reducedMotion) {
        setRendered(false);
        setFlip(null);
        return;
      }
      setPhase('closing-zoom');
      const t1 = window.setTimeout(() => setPhase('closing-cover'), CLOSE_ZOOM_MS);
      const t2 = window.setTimeout(() => {
        setRendered(false);
        setFlip(null);
      }, CLOSE_ZOOM_MS + CLOSE_COVER_MS);
      seqTimersRef.current = [t1, t2];
      return clearSeqTimers;
    }
  }, [isOpen, initialSpread, rendered, reducedMotion, clearSeqTimers]);

  // Body scroll lock while overlay is mounted
  useEffect(() => {
    if (!rendered) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [rendered]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      clearSeqTimers();
    };
  }, [clearSeqTimers]);

  // Exit sequence: zoom OUT first -> THEN close cover -> unlock scroll
  const requestClose = useCallback(() => {
    if (phase === 'closing-zoom' || phase === 'closing-cover') return;
    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    clearSeqTimers();
    setDrag({ dx: 0, width: 360, active: false });

    if (reducedMotion) {
      setRendered(false);
      setFlip(null);
      onClose();
      return;
    }

    setPhase('closing-zoom');
    const t1 = window.setTimeout(() => setPhase('closing-cover'), CLOSE_ZOOM_MS);
    const t2 = window.setTimeout(() => {
      setRendered(false);
      setFlip(null);
      onClose();
    }, CLOSE_ZOOM_MS + CLOSE_COVER_MS);
    seqTimersRef.current = [t1, t2];
  }, [phase, onClose, reducedMotion, clearSeqTimers]);

  const flipToDesktop = useCallback(
    (target: number) => {
      if (flip || target === spreadIdx || target < 0 || target >= BOOK_SPREADS.length) return;
      if (reducedMotion) {
        setSpreadIdx(target);
        return;
      }
      const dir = target > spreadIdx ? 'next' : 'prev';
      setFlip({ dir, from: spreadIdx, to: target });
      flipTimerRef.current = window.setTimeout(() => {
        setSpreadIdx(target);
        setFlip(null);
      }, DESKTOP_FLIP_MS);
    },
    [flip, spreadIdx, reducedMotion]
  );

  const flipToMobile = useCallback(
    (target: number) => {
      if (flip || target === mobileIdx || target < 0 || target >= BOOK_PAGES.length) return;
      if (reducedMotion) {
        setMobileIdx(target);
        return;
      }
      const dir = target > mobileIdx ? 'next' : 'prev';
      setFlip({ dir, from: mobileIdx, to: target });
      flipTimerRef.current = window.setTimeout(() => {
        setMobileIdx(target);
        setFlip(null);
      }, MOBILE_FLIP_MS);
    },
    [flip, mobileIdx, reducedMotion]
  );

  const goNext = useCallback(() => {
    if (isDesktop) flipToDesktop(spreadIdx + 1);
    else flipToMobile(mobileIdx + 1);
  }, [isDesktop, flipToDesktop, spreadIdx, flipToMobile, mobileIdx]);

  const goPrev = useCallback(() => {
    if (isDesktop) flipToDesktop(spreadIdx - 1);
    else flipToMobile(mobileIdx - 1);
  }, [isDesktop, flipToDesktop, spreadIdx, flipToMobile, mobileIdx]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!rendered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rendered, requestClose, goNext, goPrev]);

  const canPrev = isDesktop ? spreadIdx > 0 : mobileIdx > 0;
  const canNext = isDesktop
    ? spreadIdx < BOOK_SPREADS.length - 1
    : mobileIdx < BOOK_PAGES.length - 1;

  // Live finger-following swipe (the page curls/pivots in 3D around the spine following the finger!)
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (flip || phase !== 'open') return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    swipeStartXRef.current = e.clientX;
    swipeWidthRef.current = Math.max(240, e.currentTarget.clientWidth * (isDesktop ? 0.5 : 1));
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDrag({ dx: 0, width: swipeWidthRef.current, active: true });
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.active || swipeStartXRef.current === null) return;
    let dx = e.clientX - swipeStartXRef.current;
    // Resist drag at first/last page edges
    if ((dx < 0 && !canNext) || (dx > 0 && !canPrev)) dx *= 0.22;
    const maxDx = swipeWidthRef.current * 0.95;
    setDrag({
      dx: Math.max(-maxDx, Math.min(maxDx, dx)),
      width: swipeWidthRef.current,
      active: true,
    });
  };

  const handlePointerUp = () => {
    if (!drag.active) return;
    const finalDx = drag.dx;
    swipeStartXRef.current = null;
    setDrag({ dx: 0, width: swipeWidthRef.current, active: false });

    if (finalDx <= -SWIPE_COMMIT_PX && canNext) goNext();
    else if (finalDx >= SWIPE_COMMIT_PX && canPrev) goPrev();
  };

  const activeDesktopIdx = flip ? flip.to : spreadIdx;
  const activeSpread = BOOK_SPREADS[activeDesktopIdx] ?? BOOK_SPREADS[0];
  const activeMobilePageIdx = flip ? flip.to : mobileIdx;
  const activeMobilePage = BOOK_PAGES[activeMobilePageIdx] ?? BOOK_PAGES[0];
  const activeTabIdx = isDesktop ? activeDesktopIdx : activeMobilePage.spreadIndex;

  // Keep active category ribbon tab scrolled into view on mobile
  useEffect(() => {
    if (!rendered || isDesktop) return;
    tabRefs.current[activeTabIdx]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeTabIdx, rendered, isDesktop]);

  if (!rendered) return null;

  // Phase visual flags: COVER OPENS FIRST (`zooming` & `open`), ZOOM IN happens ONLY when `open`!
  const coverIsOpen = phase === 'zooming' || phase === 'open' || phase === 'closing-zoom';
  const bookIsZoomed = phase === 'open';
  const backdropVisible = phase !== 'opening-cover' && phase !== 'closing-cover';
  const controlsVisible = phase === 'open';

  // Drag progress for interactive 3D page peel following user's finger
  const dragRatio = drag.active ? drag.dx / drag.width : 0; // -1..1
  const peelingNext = drag.active && drag.dx < -3 && canNext;
  const peelingPrev = drag.active && drag.dx > 3 && canPrev;
  const mobilePeelAngle = Math.max(-72, Math.min(72, dragRatio * 68));
  const desktopNextAngle = Math.max(-135, Math.min(0, dragRatio * 145));
  const desktopPrevAngle = Math.max(0, Math.min(135, dragRatio * 145));

  // Underlying static pages for desktop
  const baseLeftSpread =
    flip && flip.dir === 'prev' ? BOOK_SPREADS[flip.to] : BOOK_SPREADS[spreadIdx];
  const baseRightSpread =
    flip && flip.dir === 'next' ? BOOK_SPREADS[flip.to] : BOOK_SPREADS[spreadIdx];

  const baseLeftPageNum =
    BOOK_SPREADS.slice(0, BOOK_SPREADS.indexOf(baseLeftSpread)).reduce(
      (n, s) => n + s.projects.length,
      0
    ) + 1;
  const baseRightPageNum =
    BOOK_SPREADS.slice(0, BOOK_SPREADS.indexOf(baseRightSpread)).reduce(
      (n, s) => n + s.projects.length,
      0
    ) + 2;

  const fromSpread = flip ? BOOK_SPREADS[flip.from] : null;
  const toSpread = flip ? BOOK_SPREADS[flip.to] : null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CodeForge Portfolio Book"
      className="fixed inset-0 z-[80] flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-3 sm:px-6"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Blurred dark backdrop — click outside to close */}
      <button
        type="button"
        aria-label={t.book.exitBook}
        onClick={requestClose}
        className="absolute inset-0 cursor-default bg-[#05080a]/76 backdrop-blur-md transition-opacity"
        style={{
          opacity: backdropVisible ? 1 : 0,
          transitionDuration: '580ms',
        }}
      />

      {/* Top Controls Bar */}
      <div
        className="relative z-30 mb-2 flex w-full max-w-[1140px] shrink-0 items-center justify-between gap-2 transition-all sm:mb-3 sm:gap-3"
        style={{
          opacity: controlsVisible ? 1 : 0,
          transform: controlsVisible ? 'translateY(0)' : 'translateY(-14px)',
          transitionDuration: '420ms',
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <img src="/brand/codeforge-logo.png" alt="" className="h-6 w-6 shrink-0" />
          <span className="truncate font-[var(--cf-font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--cf-ink)] sm:text-sm sm:tracking-[0.2em]">
            {isDesktop
              ? `${activeSpread.chapterNum} · ${bi(activeSpread.label)}`
              : `${activeMobilePage.chapterNum} · ${bi(activeMobilePage.categoryLabel)}`}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--cf-ink-soft)] sm:px-3 sm:tracking-widest">
            {isDesktop
              ? `${String(activeDesktopIdx + 1).padStart(2, '0')} / ${String(BOOK_SPREADS.length).padStart(2, '0')}`
              : `${String(activeMobilePageIdx + 1).padStart(2, '0')} / ${String(BOOK_PAGES.length).padStart(2, '0')}`}
          </span>

          <button
            type="button"
            onClick={requestClose}
            className="inline-flex min-h-9 shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-[rgba(161,225,73,0.45)] bg-[#0c1317]/90 px-3 py-1.5 text-xs font-bold text-[var(--cf-lime)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--cf-lime)] hover:text-[#070b0d] cursor-pointer sm:min-h-10 sm:gap-1.5 sm:px-4 sm:py-2"
          >
            <X className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{t.book.exitBook}</span>
          </button>
        </div>
      </div>

      {/* Category Ribbon Tabs */}
      <div
        className="cf-no-scrollbar relative z-30 mb-2.5 flex w-full max-w-[1140px] shrink-0 items-center justify-start gap-1.5 overflow-x-auto pb-0.5 transition-all sm:mb-3 sm:justify-center sm:gap-2 sm:pb-1"
        style={{
          opacity: controlsVisible ? 1 : 0,
          transform: controlsVisible ? 'translateY(0)' : 'translateY(-10px)',
          transitionDuration: '460ms',
        }}
      >
        {BOOK_SPREADS.map((spread, idx) => {
          const active = isDesktop
            ? activeDesktopIdx === idx
            : activeMobilePage.spreadIndex === idx;
          return (
            <button
              key={spread.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (isDesktop) {
                  flipToDesktop(idx);
                } else {
                  const firstPage = BOOK_PAGES.findIndex((p) => p.spreadIndex === idx);
                  if (firstPage !== -1) flipToMobile(firstPage);
                }
              }}
              className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide transition-all duration-200 cursor-pointer sm:min-h-9 sm:px-3.5 sm:py-1.5 ${
                active
                  ? 'border-[var(--cf-lime)] bg-[var(--cf-lime)] text-[#070b0d]'
                  : 'border-white/15 bg-[#0c1317]/80 text-[var(--cf-ink-soft)] hover:border-[var(--cf-lime)] hover:text-[var(--cf-ink)]'
              }`}
            >
              {spread.chapterNum}. {bi(spread.label)}
            </button>
          );
        })}
      </div>

      {/* 3D Book Stage — Open First, THEN Zoom In */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          perspective: '1900px',
          touchAction: 'none',
        }}
        className="relative z-20 flex min-h-0 w-full max-w-[1140px] flex-1 cursor-grab items-center justify-center active:cursor-grabbing"
      >
        <div
          className="relative flex h-full w-full items-center justify-center transition-all"
          style={{
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
            // Open first at calm resting scale (0.8), THEN zoom cleanly to 1.0!
            transform: bookIsZoomed
              ? 'scale(1) translate3d(0, 0, 0)'
              : coverIsOpen
                ? 'scale(0.8) translate3d(0, 10px, 0)'
                : 'scale(0.74) translate3d(0, 26px, 0)',
            opacity: backdropVisible ? 1 : 0,
            transitionDuration: `${bookIsZoomed ? ZOOM_MS : CLOSE_ZOOM_MS}ms`,
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* ====== DESKTOP REALISTIC 2-PAGE HARDCOVER SPREAD ====== */}
          {isDesktop ? (
            <div
              className="relative mx-auto flex h-[min(640px,calc(100dvh-185px))] w-full overflow-visible rounded-2xl border-2 border-[#23322c] bg-[#0b1214] p-2.5 shadow-[0_42px_95px_-16px_rgba(0,0,0,0.92)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Bookmark cloth ribbon peeking out bottom of spine */}
              <div
                className="cf-ribbon-mark pointer-events-none absolute -bottom-7 left-1/2 z-40 h-9 w-5 -translate-x-1/2"
                aria-hidden="true"
              />

              {/* Layered cream paper stacks (left, right & bottom) */}
              <div
                className="cf-book-stack-left pointer-events-none absolute -left-3 bottom-3 top-3 w-3 rounded-l-md"
                aria-hidden="true"
              />
              <div
                className="cf-book-stack-right pointer-events-none absolute -right-3 bottom-3 top-3 w-3 rounded-r-md"
                aria-hidden="true"
              />
              <div
                className="cf-book-stack-bottom pointer-events-none absolute -bottom-2 left-3 right-3 h-2 rounded-b-sm opacity-90"
                aria-hidden="true"
              />

              {/* Left Static Page */}
              <div className="relative h-full w-1/2 overflow-hidden rounded-l-lg">
                {peelingPrev && BOOK_SPREADS[spreadIdx - 1]?.projects[0] ? (
                  <BookProjectPage
                    project={BOOK_SPREADS[spreadIdx - 1].projects[0]}
                    pageNumber={(spreadIdx - 1) * 2 + 1}
                    side="left"
                    onNavigateAway={onClose}
                  />
                ) : (
                  baseLeftSpread.projects[0] && (
                    <BookProjectPage
                      project={baseLeftSpread.projects[0]}
                      pageNumber={baseLeftPageNum}
                      side="left"
                      onNavigateAway={onClose}
                    />
                  )
                )}
              </div>

              {/* Right Static Page */}
              <div className="relative h-full w-1/2 overflow-hidden rounded-r-lg">
                {peelingNext && BOOK_SPREADS[spreadIdx + 1]?.projects[1] ? (
                  <BookProjectPage
                    project={BOOK_SPREADS[spreadIdx + 1].projects[1]}
                    pageNumber={(spreadIdx + 1) * 2 + 2}
                    side="right"
                    onNavigateAway={onClose}
                  />
                ) : baseRightSpread.projects[1] ? (
                  <BookProjectPage
                    project={baseRightSpread.projects[1]}
                    pageNumber={baseRightPageNum}
                    side="right"
                    onNavigateAway={onClose}
                  />
                ) : (
                  <div className="cf-paper-page flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#6f6657]">
                    codeforge.site
                  </div>
                )}
              </div>

              {/* Physical Center Spine Valley */}
              <div
                className="pointer-events-none absolute inset-y-2 left-1/2 z-30 w-6 -translate-x-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(36,26,14,0.38) 46%, rgba(16,12,6,0.58) 50%, rgba(36,26,14,0.38) 54%, rgba(0,0,0,0) 100%)',
                }}
                aria-hidden="true"
              />

              {/* Interactive Live Finger-Peel Leaf (Next: right page curls left) */}
              {peelingNext && !flip && (
                <div
                  className="pointer-events-none absolute bottom-2.5 right-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)]"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${desktopNextAngle.toFixed(2)}deg)`,
                  }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-r-lg shadow-2xl" style={{ backfaceVisibility: 'hidden' }}>
                    {BOOK_SPREADS[spreadIdx].projects[1] && (
                      <BookProjectPage
                        project={BOOK_SPREADS[spreadIdx].projects[1]}
                        pageNumber={spreadIdx * 2 + 2}
                        side="right"
                      />
                    )}
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-lg shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    {BOOK_SPREADS[spreadIdx + 1]?.projects[0] && (
                      <BookProjectPage
                        project={BOOK_SPREADS[spreadIdx + 1].projects[0]}
                        pageNumber={(spreadIdx + 1) * 2 + 1}
                        side="left"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Interactive Live Finger-Peel Leaf (Prev: left page curls right) */}
              {peelingPrev && !flip && (
                <div
                  className="pointer-events-none absolute bottom-2.5 left-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)]"
                  style={{
                    transformOrigin: 'right center',
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${desktopPrevAngle.toFixed(2)}deg)`,
                  }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-l-lg shadow-2xl" style={{ backfaceVisibility: 'hidden' }}>
                    {BOOK_SPREADS[spreadIdx].projects[0] && (
                      <BookProjectPage
                        project={BOOK_SPREADS[spreadIdx].projects[0]}
                        pageNumber={spreadIdx * 2 + 1}
                        side="left"
                      />
                    )}
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-lg shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    {BOOK_SPREADS[spreadIdx - 1]?.projects[1] && (
                      <BookProjectPage
                        project={BOOK_SPREADS[spreadIdx - 1].projects[1]}
                        pageNumber={(spreadIdx - 1) * 2 + 2}
                        side="right"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Automated 3D Flipping Leaf (buttons / tabs / release commit) */}
              {flip && fromSpread && toSpread && flip.dir === 'next' && (
                <div
                  className="cf-flip-next pointer-events-none absolute bottom-2.5 right-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-r-lg shadow-2xl" style={{ backfaceVisibility: 'hidden' }}>
                    {fromSpread.projects[1] && (
                      <BookProjectPage project={fromSpread.projects[1]} pageNumber={flip.from * 2 + 2} side="right" />
                    )}
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-lg shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    {toSpread.projects[0] && (
                      <BookProjectPage project={toSpread.projects[0]} pageNumber={flip.to * 2 + 1} side="left" />
                    )}
                  </div>
                </div>
              )}

              {flip && fromSpread && toSpread && flip.dir === 'prev' && (
                <div
                  className="cf-flip-prev pointer-events-none absolute bottom-2.5 left-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-l-lg shadow-2xl" style={{ backfaceVisibility: 'hidden' }}>
                    {fromSpread.projects[0] && (
                      <BookProjectPage project={fromSpread.projects[0]} pageNumber={flip.from * 2 + 1} side="left" />
                    )}
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-lg shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    {toSpread.projects[1] && (
                      <BookProjectPage project={toSpread.projects[1]} pageNumber={flip.to * 2 + 2} side="right" />
                    )}
                  </div>
                </div>
              )}

              {/* Hinged Hardcover Cover (opens FIRST before zooming in!) */}
              <div
                className="pointer-events-none absolute bottom-0 right-0 top-0 z-50 w-1/2 origin-left rounded-r-2xl border border-[rgba(161,225,73,0.45)] bg-[linear-gradient(155deg,#182329_0%,#0c1317_60%,#070b0d_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transformStyle: 'preserve-3d',
                  transform: coverIsOpen ? 'rotateY(-178deg)' : 'rotateY(0deg)',
                  opacity: coverIsOpen ? 0 : 1,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: `${coverIsOpen ? COVER_OPEN_MS : CLOSE_COVER_MS}ms, 260ms`,
                  transitionDelay: coverIsOpen ? '0ms, 500ms' : '0ms, 0ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                aria-hidden="true"
              >
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <img src="/brand/codeforge-logo.png" alt="" className="h-20 w-20" />
                  <p className="mt-4 font-[var(--cf-font-display)] text-3xl font-bold tracking-[0.16em] text-[var(--cf-ink)]">
                    PORTFOLIO
                  </p>
                  <p className="mt-1.5 text-xs tracking-[0.22em] text-[var(--cf-lime)]">
                    codeforge.site
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* ====== MOBILE REALISTIC SINGLE-PAGE FINGER-CURL BOOK ====== */
            <div className="relative mx-auto h-full max-h-[600px] w-full max-w-[420px] overflow-hidden rounded-r-2xl rounded-l-lg border-2 border-[#23322c] bg-[#0b1214] p-1.5 pl-3.5 shadow-[0_32px_80px_-18px_rgba(0,0,0,0.95)]">
              {/* Left spine leather binding */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-30 w-3 border-r border-white/10 bg-[linear-gradient(90deg,#05080a_0%,#1f2d34_62%,#0a1115_100%)]"
                aria-hidden="true"
              />
              {/* Right layered cream page edges */}
              <div
                className="cf-book-stack-right pointer-events-none absolute bottom-2 right-0 top-2 z-20 w-2 rounded-r-sm opacity-90"
                aria-hidden="true"
              />

              {/* Underlying Revealed Page */}
              <div className="relative h-full w-full overflow-hidden rounded-r-lg rounded-l-sm pr-1">
                <BookProjectPage
                  project={
                    flip
                      ? BOOK_PAGES[flip.to].project
                      : peelingNext && BOOK_PAGES[mobileIdx + 1]
                        ? BOOK_PAGES[mobileIdx + 1].project
                        : peelingPrev && BOOK_PAGES[mobileIdx - 1]
                          ? BOOK_PAGES[mobileIdx - 1].project
                          : BOOK_PAGES[mobileIdx].project
                  }
                  pageNumber={
                    flip
                      ? BOOK_PAGES[flip.to].pageNumber
                      : peelingNext && BOOK_PAGES[mobileIdx + 1]
                        ? BOOK_PAGES[mobileIdx + 1].pageNumber
                        : peelingPrev && BOOK_PAGES[mobileIdx - 1]
                          ? BOOK_PAGES[mobileIdx - 1].pageNumber
                          : BOOK_PAGES[mobileIdx].pageNumber
                  }
                  side="single"
                  onNavigateAway={onClose}
                />
              </div>

              {/* Live Finger-Following Turning Page (moves & pivots smoothly with finger!) */}
              {(peelingNext || peelingPrev) && !flip && (
                <div
                  className="pointer-events-none absolute inset-y-1.5 left-3.5 right-2.5 z-30 overflow-hidden rounded-r-lg rounded-l-sm shadow-[0_14px_34px_rgba(0,0,0,0.48)]"
                  style={{
                    transformOrigin: peelingNext ? 'left center' : 'right center',
                    transform: `perspective(1200px) translate3d(${drag.dx * 0.25}px, 0, 0) rotateY(${mobilePeelAngle.toFixed(2)}deg)`,
                  }}
                >
                  <BookProjectPage
                    project={BOOK_PAGES[mobileIdx].project}
                    pageNumber={BOOK_PAGES[mobileIdx].pageNumber}
                    side="single"
                  />
                </div>
              )}

              {/* Automated Turning Leaf on button/tab/release */}
              {flip && (
                <div
                  className={`pointer-events-none absolute inset-y-1.5 left-3.5 right-2.5 z-30 overflow-hidden rounded-r-lg rounded-l-sm shadow-2xl ${
                    flip.dir === 'next' ? 'cf-mobile-flip-next' : 'cf-mobile-flip-prev'
                  }`}
                >
                  <BookProjectPage
                    project={BOOK_PAGES[flip.from].project}
                    pageNumber={BOOK_PAGES[flip.from].pageNumber}
                    side="single"
                  />
                </div>
              )}

              {/* Hinged Hardcover Cover on Mobile (opens FIRST before zooming in!) */}
              <div
                className="pointer-events-none absolute inset-0 z-40 origin-left rounded-r-2xl rounded-l-lg border border-[rgba(161,225,73,0.45)] bg-[linear-gradient(155deg,#182329_0%,#0c1317_60%,#070b0d_100%)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: coverIsOpen ? 'rotateY(-118deg)' : 'rotateY(0deg)',
                  opacity: coverIsOpen ? 0 : 1,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: `${coverIsOpen ? COVER_OPEN_MS : CLOSE_COVER_MS}ms, 260ms`,
                  transitionDelay: coverIsOpen ? '0ms, 460ms' : '0ms, 0ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                aria-hidden="true"
              >
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <img src="/brand/codeforge-logo.png" alt="" className="h-16 w-16" />
                  <p className="mt-4 font-[var(--cf-font-display)] text-2xl font-bold tracking-[0.14em] text-[var(--cf-ink)]">
                    PORTFOLIO
                  </p>
                  <p className="mt-1 text-xs tracking-[0.2em] text-[var(--cf-lime)]">
                    codeforge.site
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Flip Controls Bar */}
      <div
        className="relative z-30 mt-2.5 flex w-full max-w-[1140px] shrink-0 items-center justify-between gap-2 transition-all sm:mt-3 sm:gap-3"
        style={{
          opacity: controlsVisible ? 1 : 0,
          transform: controlsVisible ? 'translateY(0)' : 'translateY(14px)',
          transitionDuration: '420ms',
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={!canPrev || Boolean(flip)}
          className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-[#0c1317]/90 px-3.5 py-2 text-xs font-semibold text-[var(--cf-ink)] transition-all hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer sm:gap-1.5 sm:px-4"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.book.prev}</span>
        </button>

        {/* Mobile dot progress indicator; desktop text hint */}
        <div className="flex items-center justify-center gap-1.5 sm:hidden" aria-hidden="true">
          {BOOK_PAGES.map((p, idx) => (
            <button
              key={p.project.slug}
              type="button"
              tabIndex={-1}
              onClick={() => flipToMobile(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeMobilePageIdx
                  ? 'w-5 bg-[var(--cf-lime)]'
                  : 'w-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>

        <span className="hidden text-center text-[11px] font-medium tracking-wider text-[var(--cf-ink-muted)] sm:inline">
          {t.book.swipeHint}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={!canNext || Boolean(flip)}
          className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-[#0c1317]/90 px-3.5 py-2 text-xs font-semibold text-[var(--cf-ink)] transition-all hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer sm:gap-1.5 sm:px-4"
        >
          <span>{t.book.next}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>,
    document.body
  );
}
