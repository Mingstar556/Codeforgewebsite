import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

type EntranceStage = 0 | 1 | 2;

const STEP_COOLDOWN_MS = 1400;
const WHEEL_THRESHOLD = 18;
const TOUCH_THRESHOLD = 28;

export function MacBookEntrance() {
  const { t } = useLanguage();

  const [stage, setStage] = useState<EntranceStage>(() => {
    if (typeof window === 'undefined') return 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 2;
    if (window.scrollY > 80) return 2;
    if (window.location.hash) return 2;
    return 0;
  });

  const stageRef = useRef<EntranceStage>(stage);
  const lockedUntilRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const [unmounted, setUnmounted] = useState(stage === 2);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const advance = useCallback(() => {
    const now = performance.now();
    if (now < lockedUntilRef.current) return;

    const current = stageRef.current;
    if (current === 0) {
      lockedUntilRef.current = now + STEP_COOLDOWN_MS;
      setStage(1);
    } else if (current === 1) {
      lockedUntilRef.current = now + STEP_COOLDOWN_MS;
      setStage(2);
    }
  }, []);

  const retreat = useCallback(() => {
    const now = performance.now();
    if (now < lockedUntilRef.current) return;
    if (stageRef.current === 1) {
      lockedUntilRef.current = now + STEP_COOLDOWN_MS;
      setStage(0);
    }
  }, []);

  const handleSkip = useCallback(() => {
    lockedUntilRef.current = 0;
    setStage(2);
  }, []);

  // Unmount overlay after zoom-through exit finishes so it never intercepts clicks.
  useEffect(() => {
    if (stage !== 2) return;
    const id = window.setTimeout(() => setUnmounted(true), 1250);
    return () => window.clearTimeout(id);
  }, [stage]);

  // Lock page scroll while entrance is active (stages 0 and 1).
  useEffect(() => {
    if (unmounted) return;
    const isLocked = stage < 2;
    if (!isLocked) return;

    const prevOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < WHEEL_THRESHOLD) return;
      if (e.deltaY > 0) advance();
      else retreat();
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY;
      if (typeof currentY !== 'number') return;
      const deltaY = touchStartYRef.current - currentY;
      e.preventDefault();
      if (Math.abs(deltaY) < TOUCH_THRESHOLD) return;
      // Consume the swipe once per gesture so a hard drag only triggers one step.
      touchStartYRef.current = null;
      if (deltaY > 0) advance();
      else retreat();
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        advance();
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        retreat();
      } else if (e.key === 'Escape') {
        handleSkip();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [stage, unmounted, advance, retreat, handleSkip]);

  if (unmounted) return null;

  const isOpen = stage >= 1;
  const isExiting = stage === 2;

  return (
    <section
      aria-label="CodeForge interactive 2-step MacBook entrance"
      className={`fixed inset-0 z-40 flex h-svh w-full flex-col items-center justify-center overflow-hidden bg-[var(--cf-bg)] px-4 pt-14 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:pt-16 ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ touchAction: 'none' }}
    >
      {/* Subtle cyber tiles behind the entrance */}
      <div
        className="cf-cyber-tiles pointer-events-none absolute inset-0 opacity-55"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, #000 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 50%, #000 30%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Giant subtle ghost background text */}
      <div
        className="cf-ghost-word pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[24vw] leading-none"
        aria-hidden="true"
      >
        FORGE
      </div>

      {/* Top eyebrow + hint */}
      <div
        className={`relative z-20 mb-5 flex flex-col items-center gap-2 text-center transition-all duration-700 sm:mb-8 md:mb-10 [@media(max-height:560px)]:mb-2.5 ${
          isOpen ? '-translate-y-2 opacity-80' : 'translate-y-0 opacity-100'
        }`}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-bg-elevated)]/90 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--cf-lime)] sm:px-4 sm:py-1.5 sm:text-xs">
          <span className="cf-live-dot h-1.5 w-1.5 rounded-full bg-[var(--cf-lime)]" aria-hidden="true" />
          {t.entrance.eyebrow}
        </span>
        <p className="text-xs text-[var(--cf-ink-muted)] sm:text-base">
          {isOpen ? t.entrance.hintOpen : t.entrance.hint}
        </p>
      </div>

      {/* 3D CSS MacBook Rig — tap or scroll to step through */}
      <div
        onClick={advance}
        role="button"
        tabIndex={isExiting ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            advance();
          }
        }}
        aria-label={isOpen ? t.entrance.screenEnter : t.entrance.scrollCue}
        className="relative z-10 flex w-full max-w-[340px] cursor-pointer flex-col items-center transition-transform duration-[1200ms] sm:max-w-[560px] lg:max-w-[660px] [@media(max-height:560px)]:max-w-[320px]"
        style={{
          perspective: '1600px',
          transformOrigin: 'center 48%',
          transform: isExiting ? 'scale(1.65)' : 'scale(1)',
          transitionTimingFunction: 'var(--cf-ease-out)',
          willChange: 'transform, opacity',
        }}
      >
        <div
          className="relative w-full max-w-[310px] transition-transform duration-[1400ms] sm:max-w-[520px] lg:max-w-[620px]"
          style={{
            transformStyle: 'preserve-3d',
            transformOrigin: 'center bottom',
            transform: isOpen ? 'rotateX(0deg) scale(1)' : 'rotateX(-89deg) scale(0.96)',
            transitionTimingFunction: 'var(--cf-ease-out)',
            willChange: 'transform',
          }}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[16px] border-[4px] border-[#263238] bg-[#0a0f12] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:rounded-t-[24px] sm:border-[6px]">
            {/* Camera notch */}
            <div
              className="absolute left-1/2 top-0 z-30 h-2 w-12 -translate-x-1/2 rounded-b-lg bg-[#05080a] sm:h-3.5 sm:w-24"
              aria-hidden="true"
            />

            {/* Closed lid outer aluminum finish */}
            <div
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-[linear-gradient(155deg,#212c32_0%,#11181c_55%,#090d10_100%)] transition-opacity duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <img
                src="/brand/codeforge-logo.png"
                alt="CodeForge lid logo"
                className="h-14 w-14 opacity-95 drop-shadow-[0_0_24px_rgba(161,225,73,0.45)] sm:h-24 sm:w-24"
              />
              <span className="mt-2.5 font-[var(--cf-font-display)] text-[11px] font-bold tracking-[0.26em] text-[var(--cf-ink-soft)] sm:text-sm">
                codeforge.site
              </span>
            </div>

            {/* Live Screen Revealed When Opened */}
            <div
              className={`absolute inset-0 z-10 flex flex-col justify-between bg-[#070b0d] p-3.5 transition-opacity duration-700 sm:p-7 ${
                isOpen ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage:
                  'radial-gradient(60% 70% at 78% 35%, rgba(38,207,140,0.22), transparent 70%), radial-gradient(45% 60% at 18% 80%, rgba(12,192,237,0.12), transparent 70%)',
              }}
            >
              <div className="flex items-center justify-between text-[9px] text-[var(--cf-ink-muted)] sm:text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--cf-ink)]">
                  <img src="/brand/codeforge-logo.png" alt="" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  codeforge.site
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--cf-lime)] sm:h-2 sm:w-2" />
                  <span>{t.entrance.screenBadge}</span>
                </div>
              </div>

              <div className="my-auto flex flex-col items-start text-left">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-lime)] sm:text-[11px]">
                  {t.entrance.eyebrow}
                </span>
                <h2 className="mt-1 font-[var(--cf-font-display)] text-xl font-bold leading-[0.98] tracking-tight text-[var(--cf-ink)] sm:text-4xl lg:text-5xl">
                  {t.entrance.screenTitle}
                </h2>
                <p className="mt-1 text-[10px] font-medium text-[var(--cf-emerald-bright)] sm:text-base">
                  {t.entrance.screenSub}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-[var(--cf-ink-muted)] sm:pt-3 sm:text-[11px]">
                <span>{t.entrance.screenFooter}</span>
                <span className="rounded-full bg-[var(--cf-lime)] px-2 py-0.5 font-bold text-[#070b0d]">
                  {t.entrance.screenEnter} →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Closed clamshell metallic front lip & glowing logo seam */}
        <div
          className={`relative w-full max-w-[340px] transition-all duration-500 sm:max-w-[560px] lg:max-w-[660px] ${
            isExiting ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
          }`}
          aria-hidden="true"
        >
          <div className="mx-auto h-2.5 w-[95%] rounded-t-[10px] border-t border-white/25 bg-[linear-gradient(180deg,#2b373e_0%,#141c21_100%)] sm:h-4" />
          <div className="relative h-3.5 w-full rounded-b-[14px] border-t border-white/30 bg-[linear-gradient(180deg,#34424a_0%,#182127_55%,#0a0f12_100%)] shadow-[0_20px_50px_rgba(0,0,0,0.92)] sm:h-5 sm:rounded-b-[16px]">
            <div className="mx-auto h-1.5 w-14 rounded-b-md bg-[#070b0d] sm:h-2 sm:w-28" />
          </div>
          <div
            className="mx-auto mt-1 h-4 w-[86%] rounded-full sm:mt-1.5 sm:h-5"
            style={{
              background:
                'radial-gradient(50% 100% at 50% 50%, rgba(161,225,73,0.28), rgba(38,207,140,0.08) 45%, rgba(0,0,0,0) 75%)',
            }}
          />
        </div>
      </div>

      {/* 2-step indicator + cue + skip */}
      <div className="relative z-20 mt-6 flex flex-col items-center gap-2.5 sm:mt-10 md:mt-12 [@media(max-height:560px)]:mt-3 [@media(max-height:560px)]:gap-1.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span
            className="h-1.5 w-5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: 'var(--cf-lime)' }}
          />
          <span
            className="h-1.5 w-5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: isOpen ? 'var(--cf-lime)' : 'var(--cf-border-strong)' }}
          />
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink-soft)] sm:text-xs">
          <span>{isOpen ? t.entrance.scrollAgain : t.entrance.scrollCue}</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[var(--cf-lime)] sm:h-4 sm:w-4" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-bg-elevated)] px-4 py-1.5 text-[11px] font-semibold text-[var(--cf-ink-soft)] transition-transform duration-150 active:scale-[0.97] hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)]"
        >
          {t.entrance.skip}
        </button>
      </div>
    </section>
  );
}
