import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export function MacBookEntrance() {
  const trackRef = useRef<HTMLElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const backLogoRef = useRef<HTMLDivElement>(null);
  const screenGlowRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const introTextRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      if (trackRef.current) trackRef.current.style.display = 'none';
    });

    // Pure CSS sticky pinning avoids GSAP pin-spacer DOM reparenting (prevents React 19 removeChild crashes)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.4,
          },
        });

        tl.to(introTextRef.current, { opacity: 0, y: -24, duration: 0.16, ease: 'power2.out' }, 0)
          .to(cueRef.current, { opacity: 0, y: 14, duration: 0.12, ease: 'power2.out' }, 0)
          // Unfold MacBook from FULLY CLOSED clamshell (-89deg) smoothly up to 0deg upright
          .fromTo(
            lidRef.current,
            { rotateX: -89, scale: 0.96 },
            { rotateX: 0, scale: 1, duration: 0.5, ease: 'power2.inOut' },
            0.02
          )
          // Fade closed top cover cleanly before screen illuminates (zero ghost overlap)
          .to(backLogoRef.current, { opacity: 0, duration: 0.1, ease: 'power1.out' }, 0.16)
          .fromTo(
            screenGlowRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.24, ease: 'power2.out' },
            0.25
          )
          .to(baseRef.current, { opacity: 0, y: 30, scale: 0.92, duration: 0.22, ease: 'power2.in' }, 0.6)
          // Push camera straight through the open screen into the full-screen website
          .to(
            rigRef.current,
            { scale: isDesktop ? 2.1 : 1.75, opacity: 0, duration: 0.34, ease: 'power2.in' },
            0.66
          );
      }, trackRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleSkip = () => {
    const hero = document.getElementById('hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={trackRef}
      aria-label="CodeForge interactive closed MacBook entrance"
      className="relative h-[195svh] w-full md:h-[225svh]"
    >
      <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-center overflow-hidden px-4 pt-14 md:pt-16">
        {/* Giant subtle ghost background text for extra visual depth */}
        <div
          className="cf-ghost-word pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[24vw] leading-none"
          aria-hidden="true"
        >
          FORGE
        </div>

        {/* Top eyebrow + hint */}
        <div
          ref={introTextRef}
          className="relative z-20 mb-8 flex flex-col items-center gap-2.5 text-center md:mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-bg-elevated)]/90 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--cf-lime)] transition-transform duration-200 hover:scale-105">
            <span className="cf-live-dot h-1.5 w-1.5 rounded-full bg-[var(--cf-lime)]" aria-hidden="true" />
            {t.entrance.eyebrow}
          </span>
          <p className="text-sm text-[var(--cf-ink-muted)] sm:text-base">{t.entrance.hint}</p>
        </div>

        {/* 3D CSS MacBook Rig — starts FULLY CLOSED */}
        <div
          ref={rigRef}
          className="relative z-10 flex w-full max-w-[680px] flex-col items-center"
          style={{
            perspective: '1600px',
            transformOrigin: 'center 48%',
            willChange: 'transform, opacity',
          }}
        >
          <div
            ref={lidRef}
            className="relative w-full max-w-[620px]"
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: 'center bottom',
              transform: 'rotateX(-89deg) scale(0.96)',
              willChange: 'transform',
            }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[18px] border-[4px] border-[#263238] bg-[#0a0f12] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:rounded-t-[24px] sm:border-[6px]">
              {/* Camera notch */}
              <div
                className="absolute left-1/2 top-0 z-30 h-2.5 w-16 -translate-x-1/2 rounded-b-lg bg-[#05080a] sm:h-3.5 sm:w-24"
                aria-hidden="true"
              />

              {/* Closed lid outer aluminum finish with glowing emblem */}
              <div
                ref={backLogoRef}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[linear-gradient(155deg,#212c32_0%,#11181c_55%,#090d10_100%)]"
              >
                <img
                  src="/brand/codeforge-logo.png"
                  alt="CodeForge lid logo"
                  className="h-16 w-16 opacity-95 drop-shadow-[0_0_24px_rgba(161,225,73,0.45)] sm:h-24 sm:w-24"
                />
                <span className="mt-3 font-[var(--cf-font-display)] text-xs font-bold tracking-[0.28em] text-[var(--cf-ink-soft)] sm:text-sm">
                  codeforge.site
                </span>
              </div>

              {/* Live Screen Revealed When Opened */}
              <div
                ref={screenGlowRef}
                className="absolute inset-0 z-10 flex flex-col justify-between bg-[#070b0d] p-4 opacity-0 sm:p-7"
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
                    <span>2-Mo Warranty</span>
                  </div>
                </div>

                <div className="my-auto flex flex-col items-start text-left">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--cf-lime)] sm:text-[11px]">
                    {t.entrance.eyebrow}
                  </span>
                  <h2 className="mt-1 font-[var(--cf-font-display)] text-2xl font-bold leading-[0.98] tracking-tight text-[var(--cf-ink)] sm:text-4xl lg:text-5xl">
                    {t.entrance.screenTitle}
                  </h2>
                  <p className="mt-1.5 text-[11px] font-medium text-[var(--cf-emerald-bright)] sm:text-base">
                    {t.entrance.screenSub}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-[var(--cf-ink-muted)] sm:pt-3 sm:text-[11px]">
                  <span>E-commerce · Business Sites · EN / KH</span>
                  <span className="rounded-full bg-[var(--cf-lime)] px-2 py-0.5 font-bold text-[#070b0d]">
                    ENTER →
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Closed clamshell metallic front lip & glowing logo seam */}
          <div ref={baseRef} className="relative w-full max-w-[680px]" aria-hidden="true">
            {/* Top closed lid bevel edge */}
            <div className="mx-auto h-3 w-[95%] rounded-t-[10px] border-t border-white/25 bg-[linear-gradient(180deg,#2b373e_0%,#141c21_100%)] sm:h-4" />
            {/* Aluminum unibody base deck */}
            <div className="relative h-4 w-full rounded-b-[16px] border-t border-white/30 bg-[linear-gradient(180deg,#34424a_0%,#182127_55%,#0a0f12_100%)] shadow-[0_20px_50px_rgba(0,0,0,0.92)] sm:h-5">
              {/* Thumb notch */}
              <div className="mx-auto h-1.5 w-16 rounded-b-md bg-[#070b0d] sm:h-2 sm:w-28" />
            </div>
            {/* Soft lime ambient reflection on floor */}
            <div
              className="mx-auto mt-1.5 h-5 w-[86%] rounded-full"
              style={{
                background:
                  'radial-gradient(50% 100% at 50% 50%, rgba(161,225,73,0.28), rgba(38,207,140,0.08) 45%, rgba(0,0,0,0) 75%)',
              }}
            />
          </div>
        </div>

        {/* Scroll cue & Skip button */}
        <div
          ref={cueRef}
          className="relative z-20 mt-10 flex flex-col items-center gap-3 md:mt-12"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cf-ink-soft)]">
            <span>{t.entrance.scrollCue}</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[var(--cf-lime)]" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-bg-elevated)] px-4 py-1.5 text-[11px] font-semibold text-[var(--cf-ink-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] cursor-pointer"
          >
            {t.entrance.skip}
          </button>
        </div>
      </div>
    </section>
  );
}
