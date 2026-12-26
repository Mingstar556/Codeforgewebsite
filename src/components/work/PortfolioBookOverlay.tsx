import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BOOK_PAGES, BOOK_SPREADS } from './bookCategories';
import { BookInvitePage, BookProjectPage } from './BookProjectPage';
import { useLanguage } from '../../i18n/LanguageContext';

// Strict open-first-then-zoom sequence
type Phase = 'opening-cover' | 'zooming' | 'open' | 'closing-zoom' | 'closing-cover';

interface PortfolioBookOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  initialSpread?: number;
}

const COVER_OPEN_MS = 740;
const ZOOM_MS = 520;
const CLOSE_ZOOM_MS = 420;
const CLOSE_COVER_MS = 580;
const TURN_ANIM_MS = 520;
const SWIPE_COMMIT_PX = 48;
const SWIPE_VELOCITY_PX_MS = 0.36;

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
  // Active flip direction/target ONLY (NOT updated per drag pixel -> zero React lag!)
  const [turn, setTurn] = useState<{ dir: 'next' | 'prev'; to: number } | null>(null);

  // Direct DOM refs for silky 60fps requestAnimationFrame finger-curl swipe
  const leafRef = useRef<HTMLDivElement>(null);
  const leafShadowRef = useRef<HTMLDivElement>(null);
  const underShadowRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const renderedRef = useRef(false);
  const seqTimersRef = useRef<number[]>([]);
  const turnTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startTime: number;
    lastX: number;
    width: number;
    dir: 'next' | 'prev' | null;
    progress: number; // 0..1
  }>({
    active: false,
    startX: 0,
    startTime: 0,
    lastX: 0,
    width: 360,
    dir: null,
    progress: 0,
  });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clearSeqTimers = useCallback(() => {
    seqTimersRef.current.forEach((id) => window.clearTimeout(id));
    seqTimersRef.current = [];
  }, []);

  const clearTurnTimer = useCallback(() => {
    if (turnTimerRef.current) {
      window.clearTimeout(turnTimerRef.current);
      turnTimerRef.current = null;
    }
  }, []);

  // Responsive listener
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Open / close lifecycle without `rendered` dependency race!
  useEffect(() => {
    clearSeqTimers();

    if (isOpen) {
      if (!renderedRef.current) {
        prevFocusRef.current = document.activeElement as HTMLElement | null;
      }
      renderedRef.current = true;
      setSpreadIdx(initialSpread);
      const firstMobile = Math.max(
        0,
        BOOK_PAGES.findIndex((p) => p.spreadIndex === initialSpread)
      );
      setMobileIdx(firstMobile);
      setTurn(null);
      setRendered(true);

      if (reducedMotion) {
        setPhase('open');
        return;
      }

      setPhase('opening-cover');
      const t1 = window.setTimeout(() => setPhase('zooming'), 40);
      const t2 = window.setTimeout(() => {
        setPhase('open');
        closeBtnRef.current?.focus({ preventScroll: true });
      }, COVER_OPEN_MS + 40);
      seqTimersRef.current = [t1, t2];
      return clearSeqTimers;
    }

    if (renderedRef.current) {
      if (reducedMotion) {
        renderedRef.current = false;
        setRendered(false);
        setTurn(null);
        prevFocusRef.current?.focus({ preventScroll: true });
        return;
      }
      setPhase('closing-zoom');
      const t1 = window.setTimeout(() => setPhase('closing-cover'), CLOSE_ZOOM_MS);
      const t2 = window.setTimeout(() => {
        renderedRef.current = false;
        setRendered(false);
        setTurn(null);
        prevFocusRef.current?.focus({ preventScroll: true });
      }, CLOSE_ZOOM_MS + CLOSE_COVER_MS);
      seqTimersRef.current = [t1, t2];
      return clearSeqTimers;
    }
  }, [isOpen, initialSpread, reducedMotion, clearSeqTimers]);

  // Body scroll lock while overlay mounted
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

  useEffect(() => {
    return () => {
      clearSeqTimers();
      clearTurnTimer();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [clearSeqTimers, clearTurnTimer]);

  // Close with zoom-out -> cover-close sequence
  const requestClose = useCallback(() => {
    if (phase === 'closing-zoom' || phase === 'closing-cover') return;
    clearTurnTimer();
    clearSeqTimers();

    if (reducedMotion) {
      renderedRef.current = false;
      setRendered(false);
      setTurn(null);
      onClose();
      prevFocusRef.current?.focus({ preventScroll: true });
      return;
    }

    setPhase('closing-zoom');
    const t1 = window.setTimeout(() => setPhase('closing-cover'), CLOSE_ZOOM_MS);
    const t2 = window.setTimeout(() => {
      renderedRef.current = false;
      setRendered(false);
      setTurn(null);
      onClose();
      prevFocusRef.current?.focus({ preventScroll: true });
    }, CLOSE_ZOOM_MS + CLOSE_COVER_MS);
    seqTimersRef.current = [t1, t2];
  }, [phase, onClose, reducedMotion, clearSeqTimers, clearTurnTimer]);

  // Instant unmount when clicking a project route link inside the book (no stuck scroll lock!)
  const closeImmediately = useCallback(() => {
    clearTurnTimer();
    clearSeqTimers();
    renderedRef.current = false;
    setRendered(false);
    setTurn(null);
    onClose();
  }, [clearSeqTimers, clearTurnTimer, onClose]);

  const applyLeafTransform = useCallback((dir: 'next' | 'prev', progress: number, animated: boolean) => {
    const leaf = leafRef.current;
    const leafShadow = leafShadowRef.current;
    const underShadow = underShadowRef.current;
    if (!leaf) return;

    const clamped = Math.max(0, Math.min(1, progress));
    const angle = dir === 'next' ? -clamped * 180 : clamped * 180;
    const transition = animated ? `transform ${TURN_ANIM_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none';
    const shadowTransition = animated ? `opacity ${TURN_ANIM_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none';

    leaf.style.transition = transition;
    leaf.style.transformOrigin = dir === 'next' ? 'left center' : 'right center';
    // Subtle physical lift curve when crossing 90 degrees
    const lift = Math.sin(clamped * Math.PI) * 18;
    leaf.style.transform = `translate3d(0, 0, ${lift.toFixed(1)}px) rotateY(${angle.toFixed(2)}deg)`;

    // Dynamic shading peeks at 90 degrees mid-turn
    const midShade = Math.sin(clamped * Math.PI);
    if (leafShadow) {
      leafShadow.style.transition = shadowTransition;
      leafShadow.style.opacity = (midShade * 0.55).toFixed(3);
    }
    if (underShadow) {
      underShadow.style.transition = shadowTransition;
      underShadow.style.opacity = ((1 - clamped) * 0.52).toFixed(3);
    }
  }, []);

  const commitTurn = useCallback(
    (dir: 'next' | 'prev', to: number, startProgress = 0) => {
      const current = isDesktop ? spreadIdx : mobileIdx;
      const max = isDesktop ? BOOK_SPREADS.length - 1 : BOOK_PAGES.length - 1;
      if (turn || to === current || to < 0 || to > max) return;

      if (reducedMotion) {
        if (isDesktop) setSpreadIdx(to);
        else setMobileIdx(to);
        return;
      }

      setTurn({ dir, to });
      // Frame 1: position at startProgress (supports seamless continuation from finger drag!)
      requestAnimationFrame(() => {
        applyLeafTransform(dir, startProgress, false);
        requestAnimationFrame(() => {
          applyLeafTransform(dir, 1, true);
        });
      });

      clearTurnTimer();
      turnTimerRef.current = window.setTimeout(() => {
        if (isDesktop) setSpreadIdx(to);
        else setMobileIdx(to);
        setTurn(null);
      }, TURN_ANIM_MS + 20);
    },
    [isDesktop, spreadIdx, mobileIdx, turn, reducedMotion, applyLeafTransform, clearTurnTimer]
  );

  const goNext = useCallback(() => {
    const target = (isDesktop ? spreadIdx : mobileIdx) + 1;
    commitTurn('next', target, 0);
  }, [isDesktop, spreadIdx, mobileIdx, commitTurn]);

  const goPrev = useCallback(() => {
    const target = (isDesktop ? spreadIdx : mobileIdx) - 1;
    commitTurn('prev', target, 0);
  }, [isDesktop, spreadIdx, mobileIdx, commitTurn]);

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

  // High-FPS rAF pointer handlers — ZERO setState per touch pixel!
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (turn || phase !== 'open') return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    const width = Math.max(220, e.currentTarget.clientWidth * (isDesktop ? 0.5 : 1));
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startTime: performance.now(),
      lastX: e.clientX,
      width,
      dir: null,
      progress: 0,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active) return;

    d.lastX = e.clientX;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) < 6) return;

    const desiredDir: 'next' | 'prev' = dx < 0 ? 'next' : 'prev';
    const allowed = desiredDir === 'next' ? canNext : canPrev;
    if (!allowed) return;

    if (d.dir !== desiredDir) {
      d.dir = desiredDir;
      const to = (isDesktop ? spreadIdx : mobileIdx) + (desiredDir === 'next' ? 1 : -1);
      setTurn({ dir: desiredDir, to });
    }

    const rawProgress = Math.abs(dx) / d.width;
    d.progress = Math.max(0, Math.min(0.95, rawProgress));

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (d.dir) applyLeafTransform(d.dir, d.progress, false);
    });
  };

  const handlePointerUp = () => {
    const d = dragStateRef.current;
    if (!d.active) return;
    d.active = false;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (!d.dir) return;

    const elapsed = Math.max(16, performance.now() - d.startTime);
    const dx = d.lastX - d.startX;
    const vx = Math.abs(dx) / elapsed;
    const shouldCommit =
      Math.abs(dx) >= SWIPE_COMMIT_PX || vx >= SWIPE_VELOCITY_PX_MS || d.progress >= 0.28;

    const targetDir = d.dir;
    const to = (isDesktop ? spreadIdx : mobileIdx) + (targetDir === 'next' ? 1 : -1);
    d.dir = null;

    if (shouldCommit) {
      applyLeafTransform(targetDir, 1, true);
      clearTurnTimer();
      turnTimerRef.current = window.setTimeout(() => {
        if (isDesktop) setSpreadIdx(to);
        else setMobileIdx(to);
        setTurn(null);
      }, TURN_ANIM_MS + 20);
    } else {
      // Smooth spring snap-back to closed angle
      applyLeafTransform(targetDir, 0, true);
      clearTurnTimer();
      turnTimerRef.current = window.setTimeout(() => {
        setTurn(null);
      }, TURN_ANIM_MS + 20);
    }
  };

  const activeDesktopIdx = turn ? turn.to : spreadIdx;
  const activeSpread = BOOK_SPREADS[activeDesktopIdx] ?? BOOK_SPREADS[0];
  const activeMobilePageIdx = turn ? turn.to : mobileIdx;
  const activeMobilePage = BOOK_PAGES[activeMobilePageIdx] ?? BOOK_PAGES[0];

  // Auto-scroll active ribbon tab into view on mobile
  useEffect(() => {
    if (!rendered || isDesktop) return;
    tabRefs.current[activeMobilePage.spreadIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeMobilePage.spreadIndex, rendered, isDesktop]);

  if (!rendered) return null;

  // Open first -> THEN zoom in!
  const coverIsOpen = phase === 'zooming' || phase === 'open' || phase === 'closing-zoom';
  const bookIsZoomed = phase === 'open';
  const backdropVisible = phase !== 'opening-cover' && phase !== 'closing-cover';
  const controlsVisible = phase === 'open';

  const currentSpread = BOOK_SPREADS[spreadIdx] ?? BOOK_SPREADS[0];
  const targetSpread = turn ? BOOK_SPREADS[turn.to] : null;
  const staticLeftSpread =
    turn && turn.dir === 'prev' && targetSpread ? targetSpread : currentSpread;
  const staticRightSpread =
    turn && turn.dir === 'next' && targetSpread ? targetSpread : currentSpread;

  const mobileFromPage = BOOK_PAGES[mobileIdx] ?? BOOK_PAGES[0];
  const mobileToPage = turn ? BOOK_PAGES[turn.to] ?? mobileFromPage : mobileFromPage;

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
      {/* Blurred dark backdrop — tap outside to exit */}
      <button
        type="button"
        aria-label={t.book.exitBook}
        onClick={requestClose}
        className="absolute inset-0 cursor-default bg-[#05080a]/78 backdrop-blur-md transition-opacity"
        style={{
          opacity: backdropVisible ? 1 : 0,
          transitionDuration: '520ms',
        }}
      />

      {/* Top Controls Bar */}
      <div
        className="relative z-30 mb-2 flex w-full max-w-[1140px] shrink-0 items-center justify-between gap-2 transition-all sm:mb-3 sm:gap-3"
        style={{
          opacity: controlsVisible ? 1 : 0,
          transform: controlsVisible ? 'translateY(0)' : 'translateY(-14px)',
          transitionDuration: '380ms',
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <img src="/brand/codeforge-logo.png" alt="" className="h-6 w-6 shrink-0" />
          <span className="truncate font-[var(--cf-font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--cf-ink)] sm:text-sm sm:tracking-[0.2em]">
            {isDesktop
              ? `${activeSpread.chapterNum} · ${bi(activeSpread.label)}${
                  activeSpread.partCount > 1 ? ` (${activeSpread.partIndex + 1}/${activeSpread.partCount})` : ''
                }`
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
            ref={closeBtnRef}
            type="button"
            onClick={requestClose}
            className="inline-flex min-h-10 shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-[rgba(161,225,73,0.45)] bg-[#0c1317]/92 px-3.5 py-1.5 text-xs font-bold text-[var(--cf-lime)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--cf-lime)] hover:text-[#070b0d] cursor-pointer sm:gap-1.5 sm:px-4"
          >
            <X className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{t.book.exitBook}</span>
          </button>
        </div>
      </div>

      {/* Spread Ribbon Tabs */}
      <div
        role="group"
        aria-label="Portfolio chapters"
        className="cf-no-scrollbar relative z-30 mb-2.5 flex w-full max-w-[1140px] shrink-0 items-center justify-start gap-1.5 overflow-x-auto pb-0.5 transition-all sm:mb-3 sm:justify-center sm:gap-2 sm:pb-1"
        style={{
          opacity: controlsVisible ? 1 : 0,
          transform: controlsVisible ? 'translateY(0)' : 'translateY(-10px)',
          transitionDuration: '420ms',
        }}
      >
        {BOOK_SPREADS.map((spread, idx) => {
          const active = isDesktop
            ? activeDesktopIdx === idx
            : activeMobilePage.spreadIndex === idx;
          const partLabel =
            spread.partCount > 1 ? ` (${spread.partIndex + 1}/${spread.partCount})` : '';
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
                  if (idx > spreadIdx) commitTurn('next', idx, 0);
                  else if (idx < spreadIdx) commitTurn('prev', idx, 0);
                } else {
                  const firstPage = BOOK_PAGES.findIndex((p) => p.spreadIndex === idx);
                  if (firstPage !== -1 && firstPage !== mobileIdx) {
                    commitTurn(firstPage > mobileIdx ? 'next' : 'prev', firstPage, 0);
                  }
                }
              }}
              className={`min-h-9 shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide transition-all duration-200 cursor-pointer sm:px-3.5 sm:py-1.5 ${
                active
                  ? 'border-[var(--cf-lime)] bg-[var(--cf-lime)] text-[#070b0d]'
                  : 'border-white/15 bg-[#0c1317]/85 text-[var(--cf-ink-soft)] hover:border-[var(--cf-lime)] hover:text-[var(--cf-ink)]'
              }`}
            >
              {spread.chapterNum}. {bi(spread.label)}
              {partLabel}
            </button>
          );
        })}
      </div>

      {/* 3D Book Stage — Opens First at 0.8 scale, THEN zooms to 1.0 */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          perspective: '1850px',
          touchAction: 'none',
        }}
        className="relative z-20 flex min-h-0 w-full max-w-[1140px] flex-1 cursor-grab items-center justify-center active:cursor-grabbing"
      >
        <div
          className="relative flex h-full w-full items-center justify-center transition-all"
          style={{
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
            transform: bookIsZoomed
              ? 'scale(1) translate3d(0, 0, 0)'
              : coverIsOpen
                ? 'scale(0.8) translate3d(0, 12px, 0)'
                : 'scale(0.74) translate3d(0, 26px, 0)',
            opacity: backdropVisible ? 1 : 0,
            transitionDuration: `${bookIsZoomed ? ZOOM_MS : CLOSE_ZOOM_MS}ms`,
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* ====== DESKTOP 2-PAGE SPREAD ====== */}
          {isDesktop ? (
            <div
              className="relative mx-auto flex h-[min(640px,calc(100dvh-185px))] w-full overflow-visible rounded-2xl border-2 border-[#23322c] bg-[#091013] p-2.5 shadow-[0_42px_95px_-16px_rgba(0,0,0,0.92)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Bookmark cloth ribbon */}
              <div
                className="cf-ribbon-mark pointer-events-none absolute -bottom-7 left-1/2 z-40 h-9 w-5 -translate-x-1/2"
                aria-hidden="true"
              />

              {/* Layered dark page stacks */}
              <div
                className="cf-book-stack-left pointer-events-none absolute -left-3 bottom-3 top-3 w-3 rounded-l-md"
                aria-hidden="true"
              />
              <div
                className="cf-book-stack-right pointer-events-none absolute -right-3 bottom-3 top-3 w-3 rounded-r-md"
                aria-hidden="true"
              />
              <div
                className="cf-book-stack-bottom pointer-events-none absolute -bottom-2 left-3 right-3 h-2 rounded-b-sm opacity-95"
                aria-hidden="true"
              />

              {/* Left Static Page */}
              <div className="relative h-full w-1/2 overflow-hidden rounded-l-lg">
                {staticLeftSpread.projects[0] && (
                  <BookProjectPage
                    project={staticLeftSpread.projects[0]}
                    pageNumber={staticLeftSpread.leftPageNumber}
                    side="left"
                    onNavigateAway={closeImmediately}
                  />
                )}
              </div>

              {/* Right Static Page */}
              <div className="relative h-full w-1/2 overflow-hidden rounded-r-lg">
                {staticRightSpread.projects[1] ? (
                  <BookProjectPage
                    project={staticRightSpread.projects[1]}
                    pageNumber={staticRightSpread.leftPageNumber + 1}
                    side="right"
                    onNavigateAway={closeImmediately}
                  />
                ) : (
                  <BookInvitePage
                    pageNumber={staticRightSpread.leftPageNumber + 1}
                    onNavigateAway={closeImmediately}
                  />
                )}
              </div>

              {/* Receding cast shadow on revealed page during flip */}
              {turn && (
                <div
                  ref={underShadowRef}
                  className={`pointer-events-none absolute bottom-2.5 top-2.5 z-25 w-[calc(50%-0.625rem)] ${
                    turn.dir === 'next' ? 'right-2.5 rounded-r-lg' : 'left-2.5 rounded-l-lg'
                  }`}
                  style={{
                    background:
                      turn.dir === 'next'
                        ? 'linear-gradient(90deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)'
                        : 'linear-gradient(270deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)',
                    opacity: 0.45,
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Center Spine Valley */}
              <div
                className="pointer-events-none absolute inset-y-2 left-1/2 z-30 w-6 -translate-x-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 46%, rgba(0,0,0,0.72) 50%, rgba(0,0,0,0.45) 54%, rgba(0,0,0,0) 100%)',
                }}
                aria-hidden="true"
              />

              {/* Single Unified Dual-Sided Turning Leaf (driven directly via rAF ref!) */}
              {turn && targetSpread && (
                <div
                  ref={leafRef}
                  className={`pointer-events-none absolute bottom-2.5 top-2.5 z-40 w-[calc(50%-0.625rem)] ${
                    turn.dir === 'next' ? 'right-2.5' : 'left-2.5'
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    willChange: 'transform',
                    transformOrigin: turn.dir === 'next' ? 'left center' : 'right center',
                  }}
                >
                  {/* Front face: outgoing page */}
                  <div
                    className={`absolute inset-0 overflow-hidden shadow-2xl ${
                      turn.dir === 'next' ? 'rounded-r-lg' : 'rounded-l-lg'
                    }`}
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {turn.dir === 'next' ? (
                      currentSpread.projects[1] ? (
                        <BookProjectPage
                          project={currentSpread.projects[1]}
                          pageNumber={currentSpread.leftPageNumber + 1}
                          side="right"
                        />
                      ) : (
                        <BookInvitePage pageNumber={currentSpread.leftPageNumber + 1} />
                      )
                    ) : (
                      currentSpread.projects[0] && (
                        <BookProjectPage
                          project={currentSpread.projects[0]}
                          pageNumber={currentSpread.leftPageNumber}
                          side="left"
                        />
                      )
                    )}
                    <div
                      ref={leafShadowRef}
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          turn.dir === 'next'
                            ? 'linear-gradient(270deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.12) 45%, rgba(255,255,255,0.06) 100%)'
                            : 'linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.12) 45%, rgba(255,255,255,0.06) 100%)',
                        opacity: 0,
                      }}
                    />
                  </div>

                  {/* Back face: incoming opposite page */}
                  <div
                    className={`absolute inset-0 overflow-hidden shadow-2xl ${
                      turn.dir === 'next' ? 'rounded-l-lg' : 'rounded-r-lg'
                    }`}
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    {turn.dir === 'next' ? (
                      targetSpread.projects[0] && (
                        <BookProjectPage
                          project={targetSpread.projects[0]}
                          pageNumber={targetSpread.leftPageNumber}
                          side="left"
                        />
                      )
                    ) : targetSpread.projects[1] ? (
                      <BookProjectPage
                        project={targetSpread.projects[1]}
                        pageNumber={targetSpread.leftPageNumber + 1}
                        side="right"
                      />
                    ) : (
                      <BookInvitePage pageNumber={targetSpread.leftPageNumber + 1} />
                    )}
                  </div>
                </div>
              )}

              {/* Hinged Hardcover Cover (opens FIRST before zooming!) */}
              <div
                className="pointer-events-none absolute bottom-0 right-0 top-0 z-50 w-1/2 origin-left rounded-r-2xl border border-[rgba(161,225,73,0.45)] bg-[linear-gradient(155deg,#182329_0%,#0c1317_60%,#070b0d_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transformStyle: 'preserve-3d',
                  transform: coverIsOpen ? 'rotateY(-178deg)' : 'rotateY(0deg)',
                  opacity: coverIsOpen ? 0 : 1,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: `${coverIsOpen ? COVER_OPEN_MS : CLOSE_COVER_MS}ms, 260ms`,
                  transitionDelay: coverIsOpen ? '0ms, 460ms' : '0ms, 0ms',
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
            /* ====== MOBILE REALISTIC SINGLE-PAGE DUAL-SIDED BOOK (60FPS rAF) ====== */
            <div
              className="relative mx-auto h-full max-h-[600px] w-full max-w-[420px] overflow-visible rounded-r-2xl rounded-l-lg border-2 border-[#23322c] bg-[#091013] p-1.5 pl-3.5 shadow-[0_32px_80px_-18px_rgba(0,0,0,0.95)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Left leather spine binding */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-30 w-3 rounded-l-md border-r border-white/10 bg-[linear-gradient(90deg,#05080a_0%,#1f2d34_62%,#0a1115_100%)]"
                aria-hidden="true"
              />
              {/* Right layered dark page edges */}
              <div
                className="cf-book-stack-right pointer-events-none absolute bottom-2 -right-2 top-2 z-10 w-2 rounded-r-sm opacity-95"
                aria-hidden="true"
              />

              {/* Underlying revealed page */}
              <div className="relative h-full w-full overflow-hidden rounded-r-lg rounded-l-sm">
                <BookProjectPage
                  project={turn ? mobileToPage.project : mobileFromPage.project}
                  pageNumber={turn ? mobileToPage.pageNumber : mobileFromPage.pageNumber}
                  side="single"
                  onNavigateAway={closeImmediately}
                />
              </div>

              {/* Receding cast shadow sweeping across revealed page */}
              {turn && (
                <div
                  ref={underShadowRef}
                  className="pointer-events-none absolute inset-y-1.5 left-3.5 right-1.5 z-20 rounded-r-lg rounded-l-sm"
                  style={{
                    background:
                      turn.dir === 'next'
                        ? 'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)'
                        : 'linear-gradient(270deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)',
                    opacity: 0.45,
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Dual-Sided Live Turning Sheet (driven directly via rAF ref!) */}
              {turn && (
                <div
                  ref={leafRef}
                  className="pointer-events-none absolute inset-y-1.5 left-3.5 right-1.5 z-30"
                  style={{
                    transformStyle: 'preserve-3d',
                    willChange: 'transform',
                    transformOrigin: turn.dir === 'next' ? 'left center' : 'right center',
                  }}
                >
                  {/* Front side: outgoing page + bend shadow */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-lg rounded-l-sm shadow-2xl"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <BookProjectPage
                      project={mobileFromPage.project}
                      pageNumber={mobileFromPage.pageNumber}
                      side="single"
                    />
                    <div
                      ref={leafShadowRef}
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(270deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.18) 45%, rgba(255,255,255,0.06) 100%)',
                        opacity: 0,
                      }}
                    />
                  </div>

                  {/* Back side: authentic matte dark parchment leaf reverse */}
                  <div
                    className="cf-paper-back absolute inset-0 overflow-hidden rounded-r-lg rounded-l-sm border border-white/10 shadow-2xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div className="flex h-full flex-col items-center justify-center opacity-25">
                      <img src="/brand/codeforge-logo.png" alt="" className="h-12 w-12" />
                    </div>
                  </div>
                </div>
              )}

              {/* Hinged Hardcover Cover on Mobile */}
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
          transitionDuration: '380ms',
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={!canPrev || Boolean(turn)}
          className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-[#0c1317]/90 px-3.5 py-2 text-xs font-semibold text-[var(--cf-ink)] transition-all hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer sm:gap-1.5 sm:px-4"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.book.prev}</span>
        </button>

        {/* Mobile dot progress indicators (accessible, clickable) */}
        <div
          role="group"
          aria-label="Page indicators"
          className="flex items-center justify-center gap-1.5 sm:hidden"
        >
          {BOOK_PAGES.map((p, idx) => (
            <button
              key={p.project.slug}
              type="button"
              aria-label={`Page ${idx + 1}: ${p.project.title}`}
              aria-pressed={idx === activeMobilePageIdx}
              onClick={() => {
                if (idx > mobileIdx) commitTurn('next', idx, 0);
                else if (idx < mobileIdx) commitTurn('prev', idx, 0);
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeMobilePageIdx
                  ? 'w-5 bg-[var(--cf-lime)]'
                  : 'w-2 bg-white/30'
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
          disabled={!canNext || Boolean(turn)}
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
