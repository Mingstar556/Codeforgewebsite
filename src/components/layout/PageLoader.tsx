import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  ANTICIPATION_END_MS,
  BUBBLES,
  CAVITY_HEX_PATH,
  CURTAIN_BACK_FILL,
  CURTAIN_BACK_RIM,
  CURTAIN_PRIMARY_FILL,
  CURTAIN_PRIMARY_RIM,
  CURTAIN_VIEW_H,
  CURTAIN_VIEW_W,
  CX,
  CY,
  DROPLETS,
  EXIT_FALLBACK_MS,
  EXIT_START_MS,
  FILL_END_MS,
  FRONT_WAVE_CREST,
  FRONT_WAVE_FILL,
  HALO_HEX_PATH,
  HALO_VERTICES,
  IGNITE_PROGRESS_TRIGGER,
  LIQUID_FULL_Y,
  LIQUID_REST_Y,
  LOADER_A11Y,
  LOADER_KEY,
  OUTER_HEX_PATH,
  READY_HOLD_MS,
  REAR_WAVE_CREST,
  REAR_WAVE_FILL,
  WORDMARK_CODE,
  WORDMARK_FORGE,
  easeLiquidFill,
} from './loaderGeometry';

const WORDMARK_ALL = [...WORDMARK_CODE, ...WORDMARK_FORGE];

function shouldShowLoader(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/') return false;
  if (window.location.hash) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(LOADER_KEY) !== '1';
  } catch {
    return true;
  }
}

export function PageLoader() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState<boolean>(shouldShowLoader);
  const copy = LOADER_A11Y[lang];
  const readyCopyRef = useRef(copy.ready);
  readyCopyRef.current = copy.ready;

  const rootRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const vesselRef = useRef<HTMLDivElement>(null);
  const liquidRiseRef = useRef<SVGGElement>(null);
  const logoVignetteRef = useRef<SVGGElement>(null);
  const progressStrokeRef = useRef<SVGPathElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const statusLabelRef = useRef<HTMLSpanElement>(null);
  const statusDotRef = useRef<HTMLSpanElement>(null);
  const srStatusRef = useRef<HTMLSpanElement>(null);

  // Measure once before first paint so solo vessel sits dead-center during fill
  useLayoutEffect(() => {
    if (!visible || !stageRef.current || !vesselRef.current) return;
    const stageEl = stageRef.current;
    const vesselRect = vesselRef.current.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 640;
    const isShort = window.innerHeight <= 520;

    const dx = isDesktop ? window.innerWidth / 2 - (vesselRect.left + vesselRect.width / 2) : 0;
    const dy =
      isDesktop || isShort ? 0 : window.innerHeight / 2 - (vesselRect.top + vesselRect.height / 2);
    stageEl.style.setProperty('--cf-vx', `${dx.toFixed(1)}px`);
    stageEl.style.setProperty('--cf-vy', `${dy.toFixed(1)}px`);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const rootEl = rootRef.current;
    const curtainEl = curtainRef.current;
    const htmlEl = document.documentElement;
    const appShell = document.getElementById('cf-app-shell');
    if (!rootEl || !curtainEl) return;

    const releaseLocks = () => {
      htmlEl.classList.remove('cf-loader-lock');
      appShell?.removeAttribute('inert');
    };

    htmlEl.classList.add('cf-loader-lock');
    appShell?.setAttribute('inert', '');

    let rafId = 0;
    let fallbackTimer = 0;
    let finished = false;
    let ignited = false;
    let readyReached = false;
    let exiting = false;
    let lastDisplayVal = -1;
    const startTime = performance.now();

    const finish = () => {
      if (finished) return;
      finished = true;
      releaseLocks();
      setVisible(false);
    };

    const onCurtainEnd = (e: TransitionEvent) => {
      if (e.target === curtainEl && e.propertyName === 'transform') {
        finish();
      }
    };

    const enterExitPhase = () => {
      if (exiting) return;
      exiting = true;
      rootEl.dataset.phase = 'exit';
      rootEl.classList.add('pointer-events-none');
      releaseLocks();
      try {
        window.sessionStorage.setItem(LOADER_KEY, '1');
      } catch {
        // Ignore private browsing storage restrictions.
      }
      curtainEl.addEventListener('transitionend', onCurtainEnd);
      fallbackTimer = window.setTimeout(finish, EXIT_FALLBACK_MS);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;

      let progress: number;
      if (elapsed < ANTICIPATION_END_MS) {
        // Gentle living pool wobble while droplets pull inward
        const wave = Math.sin((elapsed / ANTICIPATION_END_MS) * Math.PI * 2);
        progress = 0.045 + wave * 0.012;
      } else {
        const rawFill = Math.min(1, (elapsed - ANTICIPATION_END_MS) / (FILL_END_MS - ANTICIPATION_END_MS));
        progress = 0.045 + 0.955 * easeLiquidFill(rawFill);
      }

      if (liquidRiseRef.current) {
        const y = LIQUID_REST_Y - (progress - 0.045) * ((LIQUID_REST_Y - LIQUID_FULL_Y) / 0.955);
        liquidRiseRef.current.style.transform = `translate3d(0, ${y.toFixed(3)}px, 0)`;
      }

      if (logoVignetteRef.current) {
        const vig = Math.max(0, Math.min(1, (progress - 0.6) / 0.32));
        logoVignetteRef.current.style.opacity = vig.toFixed(3);
      }

      if (progressStrokeRef.current) {
        progressStrokeRef.current.style.strokeDashoffset = (100 - progress * 100).toFixed(3);
      }

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (counterRef.current) {
        const displayVal = elapsed >= FILL_END_MS ? 100 : Math.min(99, Math.round(progress * 100));
        if (displayVal !== lastDisplayVal) {
          lastDisplayVal = displayVal;
          counterRef.current.textContent = String(displayVal).padStart(2, '0');
        }
      }

      if (!ignited && progress >= IGNITE_PROGRESS_TRIGGER) {
        ignited = true;
        rootEl.dataset.phase = 'ignite';
      }

      if (!readyReached && elapsed >= READY_HOLD_MS) {
        readyReached = true;
        rootEl.dataset.phase = 'ready';
        if (statusLabelRef.current) {
          statusLabelRef.current.textContent = 'READY';
          statusLabelRef.current.style.color = 'var(--cf-lime)';
        }
        if (statusDotRef.current) {
          statusDotRef.current.style.backgroundColor = 'var(--cf-lime)';
          statusDotRef.current.style.boxShadow = '0 0 12px rgba(161, 225, 73, 0.9)';
        }
        if (srStatusRef.current) srStatusRef.current.textContent = readyCopyRef.current;
      }

      if (elapsed >= EXIT_START_MS) {
        enterExitPhase();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      curtainEl.removeEventListener('transitionend', onCurtainEnd);
      releaseLocks();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      data-phase="fill"
      className="cf-loader-root fixed inset-0 z-[100] overflow-hidden overscroll-none touch-none"
    >
      <span
        ref={srStatusRef}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {copy.loading}
      </span>

      <div
        ref={curtainRef}
        className="cf-loader-curtain relative flex h-full w-full flex-col items-center justify-center bg-[var(--cf-bg)] px-6"
      >
        <div className="cf-loader-corners pointer-events-none absolute inset-4 sm:inset-7" aria-hidden="true">
          <span className="cf-loader-corner absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-white/[0.16]" />
          <span className="cf-loader-corner absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-white/[0.16]" />
          <span className="cf-loader-corner absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-white/[0.16]" />
          <span className="cf-loader-corner absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-white/[0.16]" />
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <div className="cf-loader-bloom h-[420px] w-[420px] sm:h-[620px] sm:w-[620px]" />
        </div>

        <div ref={stageRef} className="cf-loader-stage relative z-10 flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
          {/* Liquid Hex-Core Vessel (220x220 viewBox) */}
          <div ref={vesselRef} className="cf-loader-vessel relative h-[168px] w-[168px] shrink-0 sm:h-[208px] sm:w-[208px]">
            <svg viewBox="0 0 220 220" className="h-full w-full" aria-hidden="true">
              <defs>
                <clipPath id="cf-loader-hex-cavity">
                  <path d={CAVITY_HEX_PATH} />
                </clipPath>
                <linearGradient id="cf-loader-chamber-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0a1216" />
                  <stop offset="58%" stopColor="#080e12" />
                  <stop offset="100%" stopColor="#0d191d" />
                </linearGradient>
                <linearGradient id="cf-loader-spectrum" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0cc0ed" />
                  <stop offset="38%" stopColor="#26cf8c" />
                  <stop offset="72%" stopColor="#a1e149" />
                  <stop offset="100%" stopColor="#f5ed4a" />
                </linearGradient>
                <linearGradient id="cf-loader-rear-liquid" x1="0" y1="-8" x2="0" y2="130" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(12, 192, 237, 0.72)" />
                  <stop offset="48%" stopColor="rgba(28, 170, 152, 0.78)" />
                  <stop offset="100%" stopColor="rgba(14, 54, 62, 0.94)" />
                </linearGradient>
                <linearGradient id="cf-loader-front-liquid" x1="0" y1="-8" x2="0" y2="115" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#d8f966" stopOpacity="0.96" />
                  <stop offset="18%" stopColor="#a1e149" stopOpacity="0.92" />
                  <stop offset="52%" stopColor="#26cf8c" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#0a6f7d" stopOpacity="0.96" />
                </linearGradient>
                <linearGradient id="cf-loader-meniscus-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(12, 192, 237, 0.85)" />
                  <stop offset="28%" stopColor="rgba(245, 237, 74, 0.94)" />
                  <stop offset="56%" stopColor="rgba(240, 243, 248, 0.96)" />
                  <stop offset="82%" stopColor="rgba(161, 225, 73, 0.95)" />
                  <stop offset="100%" stopColor="rgba(38, 207, 140, 0.85)" />
                </linearGradient>
                <radialGradient id="cf-loader-core-vignette" cx="50%" cy="50%" r="54%">
                  <stop offset="0%" stopColor="rgba(7, 11, 13, 0.9)" />
                  <stop offset="56%" stopColor="rgba(9, 20, 24, 0.68)" />
                  <stop offset="100%" stopColor="rgba(12, 46, 48, 0)" />
                </radialGradient>
                <linearGradient id="cf-loader-glass-facet" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(240, 243, 248, 0.14)" />
                  <stop offset="38%" stopColor="rgba(240, 243, 248, 0.03)" />
                  <stop offset="100%" stopColor="rgba(240, 243, 248, 0)" />
                </linearGradient>
                <linearGradient id="cf-loader-sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                  <stop offset="46%" stopColor="rgba(240,243,248,0.28)" />
                  <stop offset="56%" stopColor="rgba(184,238,107,0.34)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
              </defs>

              <path d={OUTER_HEX_PATH} fill="none" stroke="url(#cf-loader-spectrum)" strokeWidth="1.6" className="cf-loader-ripple-ready" />
              <path d={HALO_HEX_PATH} fill="none" stroke="rgba(240,243,248,0.12)" strokeWidth="0.9" strokeDasharray="3 5" className="cf-loader-halo" />
              {HALO_VERTICES.map(([vx, vy], i) => (
                <circle key={i} cx={vx} cy={vy} r="1.5" fill="rgba(240,243,248,0.32)" className="cf-loader-halo" />
              ))}

              {/* Coalescing quadrant droplets + local rim impact ripples */}
              {DROPLETS.map((d) => (
                <g key={d.id}>
                  <g transform={`translate(${CX} ${CY}) rotate(${d.angle})`}>
                    <g className="cf-loader-droplet" style={{ animationDelay: `${d.delayMs}ms` }}>
                      <path
                        d="M -6 0 C -6 -3.8, -1.6 -5.2, 2.2 -3.4 C 6.2 -1.6, 10.6 -0.7, 13.8 0 C 10.6 0.7, 6.2 1.6, 2.2 3.4 C -1.6 5.2, -6 3.8, -6 0 Z"
                        fill={d.color}
                      />
                      <circle cx="-1.3" cy="-0.8" r="1.5" fill={d.core} opacity="0.92" />
                    </g>
                  </g>
                  <circle
                    cx={d.impactX}
                    cy={d.impactY}
                    r="6"
                    fill="none"
                    stroke={d.color}
                    strokeWidth="1.4"
                    className="cf-loader-impact"
                    style={{ animationDelay: `${d.impactDelayMs}ms`, transformOrigin: `${d.impactX}px ${d.impactY}px` }}
                  />
                </g>
              ))}

              <path d={OUTER_HEX_PATH} fill="#0b1216" stroke="#1d2d34" strokeWidth="2.2" />
              <path d={CAVITY_HEX_PATH} fill="url(#cf-loader-chamber-bg)" />

              <g clipPath="url(#cf-loader-hex-cavity)">
                <g ref={liquidRiseRef} style={{ transform: `translate3d(0, ${LIQUID_REST_Y}px, 0)` }}>
                  <g transform="translate(0 -6)">
                    <g className="cf-loader-wave-rear">
                      <path d={REAR_WAVE_FILL} fill="url(#cf-loader-rear-liquid)" />
                      <path d={REAR_WAVE_CREST} fill="none" stroke="rgba(12,192,237,0.58)" strokeWidth="1.2" />
                    </g>
                  </g>
                  <g className="cf-loader-wave-front">
                    <path d={FRONT_WAVE_FILL} fill="url(#cf-loader-front-liquid)" />
                    <path d={FRONT_WAVE_CREST} fill="none" stroke="rgba(184,238,107,0.38)" strokeWidth="4.2" strokeLinecap="round" />
                    <path d={FRONT_WAVE_CREST} fill="none" stroke="url(#cf-loader-meniscus-rim)" strokeWidth="1.65" strokeLinecap="round" />
                  </g>
                  {/* Strictly submerged hollow-core micro-bubbles */}
                  {BUBBLES.map((b, i) => (
                    <g
                      key={i}
                      className="cf-loader-bubble"
                      style={{
                        animationDelay: `${b.delayMs}ms`,
                        animationDuration: `${b.durationMs}ms`,
                        ['--cf-b-rise' as string]: `${b.rise}px`,
                      } as CSSProperties}
                    >
                      <circle cx={b.x} cy={b.y} r={b.r} fill="rgba(7,11,13,0.28)" stroke="rgba(218,248,182,0.88)" strokeWidth="0.9" />
                      <circle cx={b.x - b.r * 0.34} cy={b.y - b.r * 0.34} r={Math.max(0.65, b.r * 0.24)} fill="#ffffff" opacity="0.92" />
                    </g>
                  ))}
                </g>

                {/* Darkened molten-glass core vignette so logo blends seamlessly into filled fluid */}
                <g ref={logoVignetteRef} style={{ opacity: 0 }}>
                  <circle cx={CX} cy={CY} r="58" fill="url(#cf-loader-core-vignette)" />
                </g>

                <polygon points="52,48 122,48 76,168 48,168" fill="url(#cf-loader-glass-facet)" />
                <g className="cf-loader-sheen">
                  <polygon points="22,36 46,36 16,184 -8,184" fill="url(#cf-loader-sheen-grad)" />
                </g>
              </g>

              <path d={CAVITY_HEX_PATH} fill="none" stroke="rgba(240,243,248,0.12)" strokeWidth="0.9" />
              <path
                ref={progressStrokeRef}
                d={OUTER_HEX_PATH}
                fill="none"
                stroke="url(#cf-loader-spectrum)"
                strokeWidth="2.4"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100 100"
                strokeDashoffset="100"
              />
            </svg>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="cf-loader-logo-ignite flex h-[43%] w-[43%] items-center justify-center">
                <img
                  src="/brand/codeforge-logo.png"
                  alt=""
                  className="h-full w-full object-contain drop-shadow-[0_6px_20px_rgba(7,11,13,0.72)]"
                />
              </div>
            </div>
          </div>

          {/* Wordmark unfolds on ignite phase (decorative; srStatusRef announces status once) */}
          <div className="cf-loader-wordmark flex flex-col items-center sm:items-start" aria-hidden="true">
            <div className="relative select-none">
              <div className="cf-loader-display flex text-[2.25rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
                {WORDMARK_ALL.map((ch, idx) => (
                  <span key={idx} className="inline-block overflow-y-clip pb-[0.22em] pt-[0.06em]">
                    <span
                      className={`cf-loader-letter inline-block ${
                        idx < WORDMARK_CODE.length ? 'text-[var(--cf-ink)]' : 'text-[var(--cf-lime)]'
                      }`}
                      style={{ animationDelay: `${240 + idx * 38}ms` }}
                    >
                      {ch}
                    </span>
                  </span>
                ))}
              </div>
              {/* Leaf-level background-clip: text avoids Safari flex-parent clip bugs */}
              <div
                aria-hidden="true"
                className="cf-loader-wordmark-sheen cf-loader-display pointer-events-none absolute inset-0 flex select-none text-[2.25rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl"
              >
                {WORDMARK_ALL.map((ch, idx) => (
                  <span
                    key={idx}
                    className="inline-block pb-[0.22em] pt-[0.06em]"
                    style={{
                      backgroundImage: 'linear-gradient(108deg, #0cc0ed 0%, #f5ed4a 44%, #ffffff 55%, #a1e149 100%)',
                      backgroundSize: '900% 100%',
                      backgroundPosition: `${(idx / (WORDMARK_ALL.length - 1)) * 100}% 0`,
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>

            <div className="cf-loader-rule cf-loader-gradient mt-0.5 h-[1.5px] w-28 origin-center sm:w-36 sm:origin-left" aria-hidden="true" />
            <div className="mt-2.5 flex flex-col items-center gap-1 sm:items-start">
              <span className="cf-loader-meta-domain text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--cf-emerald-bright)]">
                codeforge.site
              </span>
              <span className="cf-loader-meta-tagline text-[11.5px] font-medium tracking-[0.02em] text-[var(--cf-ink-muted)] sm:text-xs">
                Fast. Modern. Built to Scale.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom instrument readout (decorative mirror; SR reads srStatusRef) */}
        <div className="cf-loader-telemetry relative z-10 mt-8 flex items-center gap-3.5 sm:mt-11" aria-hidden="true">
          <span ref={statusDotRef} className="cf-loader-dot h-1.5 w-1.5 rounded-full bg-[var(--cf-emerald)] transition-colors duration-300" />
          <span ref={statusLabelRef} className="w-[58px] text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--cf-ink-soft)] transition-colors duration-300">
            FORGING
          </span>
          <div className="h-[1.5px] w-16 overflow-hidden rounded-full bg-white/[0.12] sm:w-24">
            <div ref={railFillRef} className="cf-loader-gradient h-full w-full origin-left" style={{ transform: 'scaleX(0.045)' }} />
          </div>
          <div className="cf-loader-display flex items-baseline gap-0.5 tabular-nums">
            <span ref={counterRef} className="min-w-[2.1ch] text-right text-sm font-semibold tracking-[-0.02em] text-[var(--cf-ink)] sm:text-[15px]">
              04
            </span>
            <span className="text-[10px] font-medium text-[var(--cf-ink-muted)]">%</span>
          </div>
        </div>

        {/* Dual-layer parallax curved liquid curtain exit skirt */}
        <div className="pointer-events-none absolute left-0 right-0 top-[calc(100%-2px)] h-[104px] overflow-hidden sm:h-[136px]" aria-hidden="true">
          <svg viewBox={`0 0 ${CURTAIN_VIEW_W} ${CURTAIN_VIEW_H}`} preserveAspectRatio="none" className="cf-loader-curtain-wave-back absolute inset-0 h-full w-[200%] max-w-none">
            <defs>
              <linearGradient id="cf-loader-exit-wash" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(16, 52, 56, 0.88)" />
                <stop offset="68%" stopColor="rgba(38, 207, 140, 0.3)" />
                <stop offset="100%" stopColor="rgba(161, 225, 73, 0.06)" />
              </linearGradient>
            </defs>
            <path d={CURTAIN_BACK_FILL} fill="url(#cf-loader-exit-wash)" />
            <path d={CURTAIN_BACK_RIM} fill="none" stroke="rgba(12,192,237,0.24)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg viewBox={`0 0 ${CURTAIN_VIEW_W} ${CURTAIN_VIEW_H}`} preserveAspectRatio="none" className="cf-loader-curtain-wave-front absolute inset-0 h-full w-[200%] max-w-none">
            <defs>
              <linearGradient id="cf-loader-exit-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0cc0ed" />
                <stop offset="30%" stopColor="#26cf8c" />
                <stop offset="65%" stopColor="#a1e149" />
                <stop offset="100%" stopColor="#f5ed4a" />
              </linearGradient>
            </defs>
            <path d={CURTAIN_PRIMARY_FILL} fill="var(--cf-bg)" />
            <path d={CURTAIN_PRIMARY_RIM} fill="none" stroke="rgba(161,225,73,0.22)" strokeWidth="10" vectorEffect="non-scaling-stroke" />
            <path d={CURTAIN_PRIMARY_RIM} fill="none" stroke="url(#cf-loader-exit-rim)" strokeWidth="2.8" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
    </div>
  );
}
