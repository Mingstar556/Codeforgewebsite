import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BOOK_PAGES, BOOK_SPREADS } from './bookCategories';
import { BookProjectPage } from './BookProjectPage';
import { useLanguage } from '../../i18n/LanguageContext';

type Phase = 'opening' | 'open' | 'closing';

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

const OPEN_MS = 920;
const CLOSE_MS = 780;
const DESKTOP_FLIP_MS = 680;
const MOBILE_FLIP_MS = 460;
const SWIPE_THRESHOLD = 46;

export function PortfolioBookOverlay({
  isOpen,
  onClose,
  initialSpread = 0,
}: PortfolioBookOverlayProps) {
  const { t, bi } = useLanguage();
  const [rendered, setRendered] = useState(false);
  const [phase, setPhase] = useState<Phase>('opening');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [spreadIdx, setSpreadIdx] = useState(initialSpread);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [flip, setFlip] = useState<FlipState | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  const flipTimerRef = useRef<number | null>(null);
  const phaseTimerRef = useRef<number | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const swipeActiveRef = useRef(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Responsive breakpoint listener
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Open / close lifecycle with smooth cover hinge & zoom
  useEffect(() => {
    if (isOpen) {
      setSpreadIdx(initialSpread);
      setMobileIdx(
        Math.max(
          0,
          BOOK_PAGES.findIndex((p) => p.spreadIndex === initialSpread)
        )
      );
      setFlip(null);
      setRendered(true);
      setPhase('opening');

      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase('open');
        });
      });

      return () => cancelAnimationFrame(raf);
    }

    if (rendered) {
      setPhase('closing');
      phaseTimerRef.current = window.setTimeout(
        () => {
          setRendered(false);
          setFlip(null);
        },
        reducedMotion ? 80 : CLOSE_MS
      );
      return () => {
        if (phaseTimerRef.current) window.clearTimeout(phaseTimerRef.current);
      };
    }
  }, [isOpen, initialSpread, rendered, reducedMotion]);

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
      if (phaseTimerRef.current) window.clearTimeout(phaseTimerRef.current);
    };
  }, []);

  const requestClose = useCallback(() => {
    if (phase === 'closing') return;
    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    setPhase('closing');
    phaseTimerRef.current = window.setTimeout(
      () => {
        setRendered(false);
        setFlip(null);
        onClose();
      },
      reducedMotion ? 80 : CLOSE_MS
    );
  }, [phase, onClose, reducedMotion]);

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

  // Keyboard support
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

  // Pointer swipe gestures (works for both touch phones and mouse drag)
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    swipeStartXRef.current = e.clientX;
    swipeActiveRef.current = true;
    setDragOffset(0);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!swipeActiveRef.current || swipeStartXRef.current === null) return;
    const delta = e.clientX - swipeStartXRef.current;
    // Clamp subtle elastic drag feel
    setDragOffset(Math.max(-90, Math.min(90, delta * 0.45)));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!swipeActiveRef.current || swipeStartXRef.current === null) return;
    const delta = e.clientX - swipeStartXRef.current;
    swipeActiveRef.current = false;
    swipeStartXRef.current = null;
    setDragOffset(0);

    if (delta <= -SWIPE_THRESHOLD) goNext();
    else if (delta >= SWIPE_THRESHOLD) goPrev();
  };

  const activeDesktopIdx = flip ? flip.to : spreadIdx;
  const activeSpread = BOOK_SPREADS[activeDesktopIdx] ?? BOOK_SPREADS[0];
  const activeMobilePageIdx = flip ? flip.to : mobileIdx;
  const activeMobilePage = BOOK_PAGES[activeMobilePageIdx] ?? BOOK_PAGES[0];
  const activeTabIdx = isDesktop ? activeDesktopIdx : activeMobilePage.spreadIndex;

  // Keep active category ribbon tab scrolled into view on mobile phones
  useEffect(() => {
    if (!rendered || isDesktop) return;
    tabRefs.current[activeTabIdx]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeTabIdx, rendered, isDesktop]);

  if (!rendered) return null;

  const isExpanded = phase === 'open';
  const currentDesktopIdx = activeDesktopIdx;
  const currentMobilePageIdx = activeMobilePageIdx;

  const canPrev = isDesktop ? spreadIdx > 0 : mobileIdx > 0;
  const canNext = isDesktop
    ? spreadIdx < BOOK_SPREADS.length - 1
    : mobileIdx < BOOK_PAGES.length - 1;

  // Base static pages rendered behind any active 3D flip leaf
  const baseLeftSpread =
    flip && flip.dir === 'prev' ? BOOK_SPREADS[flip.to] : BOOK_SPREADS[spreadIdx];
  const baseRightSpread =
    flip && flip.dir === 'next' ? BOOK_SPREADS[flip.to] : BOOK_SPREADS[spreadIdx];

  const baseLeftPageNum = BOOK_SPREADS.slice(
    0,
    BOOK_SPREADS.indexOf(baseLeftSpread)
  ).reduce((n, s) => n + s.projects.length, 0) + 1;
  const baseRightPageNum = BOOK_SPREADS.slice(
    0,
    BOOK_SPREADS.indexOf(baseRightSpread)
  ).reduce((n, s) => n + s.projects.length, 0) + 2;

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
        className="absolute inset-0 cursor-default bg-[#05080a]/74 backdrop-blur-md transition-opacity"
        style={{
          opacity: isExpanded ? 1 : 0,
          transitionDuration: `${isExpanded ? OPEN_MS : CLOSE_MS}ms`,
        }}
      />

      {/* Top Controls Bar */}
      <div
        className="relative z-30 mb-2 flex w-full max-w-[1140px] shrink-0 items-center justify-between gap-2 transition-all sm:mb-3 sm:gap-3"
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(-14px)',
          transitionDuration: '480ms',
          transitionDelay: isExpanded ? '260ms' : '0ms',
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
          <span className="inline-flex shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--cf-ink-soft)] sm:px-3 sm:tracking-widest">
            {isDesktop
              ? `${String(currentDesktopIdx + 1).padStart(2, '0')} / ${String(BOOK_SPREADS.length).padStart(2, '0')}`
              : `${String(currentMobilePageIdx + 1).padStart(2, '0')} / ${String(BOOK_PAGES.length).padStart(2, '0')}`}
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
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(-10px)',
          transitionDuration: '520ms',
          transitionDelay: isExpanded ? '320ms' : '0ms',
        }}
      >
        {BOOK_SPREADS.map((spread, idx) => {
          const active = isDesktop
            ? currentDesktopIdx === idx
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

      {/* 3D Book Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          perspective: '1800px',
          touchAction: 'pan-y',
        }}
        className="relative z-20 flex w-full max-w-[1140px] flex-1 items-center justify-center min-h-0"
      >
        <div
          className="relative flex h-full w-full items-center justify-center transition-transform"
          style={{
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
            transform: isExpanded
              ? `scale(1) translate3d(${dragOffset}px, 0, 0)`
              : 'scale(0.58) translate3d(0, 40px, 0)',
            opacity: isExpanded ? 1 : 0,
            transitionDuration: swipeActiveRef.current ? '0ms' : `${isExpanded ? OPEN_MS : CLOSE_MS}ms`,
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* ====== DESKTOP 2-PAGE OPEN SPREAD ====== */}
          {isDesktop ? (
            <div className="relative mx-auto flex h-[min(640px,calc(100svh-185px))] w-full overflow-visible rounded-2xl border border-[rgba(161,225,73,0.28)] bg-[#070b0d] p-2.5 shadow-[0_38px_100px_-20px_rgba(0,0,0,0.95)]">
              {/* Outer stacked page edges */}
              <div
                className="cf-book-stack-left pointer-events-none absolute -left-2.5 bottom-3 top-3 w-2.5 rounded-l-md"
                aria-hidden="true"
              />
              <div
                className="cf-book-stack-right pointer-events-none absolute -right-2.5 bottom-3 top-3 w-2.5 rounded-r-md"
                aria-hidden="true"
              />

              {/* Left Half Page */}
              <div className="relative h-full w-1/2 overflow-hidden rounded-l-xl border-r border-black/60">
                {baseLeftSpread.projects[0] && (
                  <BookProjectPage
                    project={baseLeftSpread.projects[0]}
                    pageNumber={baseLeftPageNum}
                    side="left"
                    onNavigateAway={onClose}
                  />
                )}
              </div>

              {/* Right Half Page */}
              <div className="relative h-full w-1/2 overflow-hidden rounded-r-xl border-l border-black/60">
                {baseRightSpread.projects[1] ? (
                  <BookProjectPage
                    project={baseRightSpread.projects[1]}
                    pageNumber={baseRightPageNum}
                    side="right"
                    onNavigateAway={onClose}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#0c1317] text-xs uppercase tracking-[0.2em] text-[var(--cf-ink-muted)]">
                    codeforge.site
                  </div>
                )}
              </div>

              {/* Physical Center Spine Highlight */}
              <div
                className="pointer-events-none absolute inset-y-2 left-1/2 z-30 w-4 -translate-x-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 45%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0) 100%)',
                }}
                aria-hidden="true"
              />

              {/* 3D Flipping Leaf Overlay (Desktop) */}
              {flip && fromSpread && toSpread && flip.dir === 'next' && (
                <div
                  className="cf-flip-next pointer-events-none absolute bottom-2.5 right-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front face: outgoing right page */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-xl"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {fromSpread.projects[1] && (
                      <BookProjectPage
                        project={fromSpread.projects[1]}
                        pageNumber={flip.from * 2 + 2}
                        side="right"
                      />
                    )}
                  </div>
                  {/* Back face: incoming left page */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    {toSpread.projects[0] && (
                      <BookProjectPage
                        project={toSpread.projects[0]}
                        pageNumber={flip.to * 2 + 1}
                        side="left"
                      />
                    )}
                  </div>
                </div>
              )}

              {flip && fromSpread && toSpread && flip.dir === 'prev' && (
                <div
                  className="cf-flip-prev pointer-events-none absolute bottom-2.5 left-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front face: outgoing left page */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-xl"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {fromSpread.projects[0] && (
                      <BookProjectPage
                        project={fromSpread.projects[0]}
                        pageNumber={flip.from * 2 + 1}
                        side="left"
                      />
                    )}
                  </div>
                  {/* Back face: incoming right page */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    {toSpread.projects[1] && (
                      <BookProjectPage
                        project={toSpread.projects[1]}
                        pageNumber={flip.to * 2 + 2}
                        side="right"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Hinged Hardcover Opening / Closing Flap */}
              <div
                className="pointer-events-none absolute bottom-0 right-0 top-0 z-50 w-1/2 origin-left rounded-r-2xl border border-[rgba(161,225,73,0.4)] bg-[linear-gradient(155deg,#182329_0%,#0c1317_60%,#070b0d_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transformStyle: 'preserve-3d',
                  transform: isExpanded ? 'rotateY(-178deg)' : 'rotateY(0deg)',
                  opacity: isExpanded ? 0 : 1,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: `${isExpanded ? OPEN_MS : CLOSE_MS}ms, 340ms`,
                  transitionDelay: isExpanded ? '0ms, 460ms' : '0ms, 0ms',
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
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
            /* ====== MOBILE SINGLE-PAGE SWIPEABLE BOOK ====== */
            <div className="relative mx-auto h-full max-h-[600px] w-full max-w-[420px] overflow-hidden rounded-r-2xl rounded-l-lg border border-[rgba(161,225,73,0.3)] bg-[#070b0d] p-1.5 pl-3 shadow-[0_32px_80px_-18px_rgba(0,0,0,0.95)] sm:p-2 sm:pl-3.5">
              {/* Subtle left book spine binding */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-2.5 border-r border-white/10 bg-[linear-gradient(90deg,#05080a_0%,#1c2930_65%,#0a1115_100%)]"
                aria-hidden="true"
              />
              {/* Underlying destination page */}
              <div className="relative h-full w-full overflow-hidden rounded-r-xl rounded-l-md">
                <BookProjectPage
                  project={
                    flip
                      ? BOOK_PAGES[flip.to].project
                      : BOOK_PAGES[mobileIdx].project
                  }
                  pageNumber={
                    flip
                      ? BOOK_PAGES[flip.to].pageNumber
                      : BOOK_PAGES[mobileIdx].pageNumber
                  }
                  side="single"
                  onNavigateAway={onClose}
                />
              </div>

              {/* Turning mobile leaf */}
              {flip && (
                <div
                  className={`pointer-events-none absolute inset-2 z-30 overflow-hidden rounded-xl ${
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

              {/* Hinged Hardcover Cover on Mobile Open/Close */}
              <div
                className="pointer-events-none absolute inset-0 z-40 origin-left rounded-2xl border border-[rgba(161,225,73,0.4)] bg-[linear-gradient(155deg,#182329_0%,#0c1317_60%,#070b0d_100%)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: isExpanded ? 'rotateY(-115deg)' : 'rotateY(0deg)',
                  opacity: isExpanded ? 0 : 1,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: `${isExpanded ? OPEN_MS : CLOSE_MS}ms, 320ms`,
                  transitionDelay: isExpanded ? '0ms, 380ms' : '0ms, 0ms',
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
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
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(14px)',
          transitionDuration: '480ms',
          transitionDelay: isExpanded ? '260ms' : '0ms',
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
                idx === currentMobilePageIdx
                  ? 'w-5 bg-[var(--cf-lime)]'
                  : 'w-1.5 bg-white/25'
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
