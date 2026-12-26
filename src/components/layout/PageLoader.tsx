import { useEffect, useState } from 'react';

const LOADER_KEY = 'cf-loader-seen';

export function PageLoader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(LOADER_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      // Ignore private browsing storage restrictions.
    }

    const exitId = window.setTimeout(() => setExiting(true), 1250);
    const doneId = window.setTimeout(() => setVisible(false), 1700);

    return () => {
      window.clearTimeout(exitId);
      window.clearTimeout(doneId);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading CodeForge"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070b0d] px-6 transition-all duration-[450ms] ease-out ${
        exiting ? 'pointer-events-none scale-[1.04] opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle static ambient radial highlight behind logo */}
      <div
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(38,207,140,0.22) 0%, rgba(161,225,73,0.1) 36%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
        {/* Spinning + jumping CodeForge logo */}
        <div className="cf-loader-logo-wrap relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
          <img
            src="/brand/codeforge-logo.png"
            alt="CodeForge"
            className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(161,225,73,0.45)]"
          />
        </div>

        {/* CodeForge wordmark sliding in from the side with a jump landing */}
        <div className="overflow-hidden py-1">
          <div className="cf-loader-text flex flex-col items-center sm:items-start">
            <span className="font-[var(--cf-font-display)] text-4xl font-bold leading-none tracking-[-0.03em] text-[var(--cf-ink)] sm:text-5xl">
              Code<span className="text-[var(--cf-lime)]">Forge</span>
            </span>
            <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--cf-emerald-bright)]">
              codeforge.site
            </span>
          </div>
        </div>
      </div>

      {/* Subtle compositor-safe bottom progress line */}
      <div className="relative z-10 mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
        <div className="cf-loader-bar h-full w-full origin-left bg-[var(--cf-gradient-spectrum)]" />
      </div>
    </div>
  );
}
