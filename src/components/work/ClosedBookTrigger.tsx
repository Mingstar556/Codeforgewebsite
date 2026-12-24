import { useRef, useState, type PointerEvent } from 'react';
import { BookOpen } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface ClosedBookTriggerProps {
  onOpen: () => void;
  totalProjects: number;
  totalChapters: number;
}

export function ClosedBookTrigger({
  onOpen,
  totalProjects,
  totalChapters,
}: ClosedBookTriggerProps) {
  const { t } = useLanguage();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 4, ry: -10, scale: 1, hovering: false });

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      ry: (px - 0.5) * 28 - 4,
      rx: -(py - 0.5) * 18 + 2,
      scale: 1.04,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 4, ry: -10, scale: 1, hovering: false });
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: '1400px' }}
      className="relative flex flex-col items-center justify-center py-6"
    >
      {/* Subtle floor shadow glow under the floating book */}
      <div
        className="pointer-events-none absolute bottom-4 h-12 w-72 rounded-full opacity-70 sm:w-96"
        style={{
          background:
            'radial-gradient(50% 100% at 50% 50%, rgba(161,225,73,0.28), rgba(38,207,140,0.08) 45%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onOpen}
        aria-label={t.book.openBook}
        className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--cf-lime)] focus-visible:outline-offset-8"
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg) scale(${tilt.scale})`,
          transition: tilt.hovering
            ? 'transform 120ms ease-out'
            : 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="relative h-[360px] w-[262px] sm:h-[430px] sm:w-[318px]" style={{ transformStyle: 'preserve-3d' }}>
          {/* Stacked paper edge block on right side */}
          <div
            className="cf-book-pages-edge absolute bottom-2 right-0 top-2 w-5 rounded-r-sm"
            style={{ transform: 'translateX(10px) translateZ(-14px) rotateY(90deg)', transformOrigin: 'left center' }}
            aria-hidden="true"
          />

          {/* Subtle back cover depth */}
          <div
            className="absolute inset-0 rounded-r-2xl rounded-l-md bg-[#06090b] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.92)]"
            style={{ transform: 'translateZ(-22px)' }}
            aria-hidden="true"
          />

          {/* Main obsidian hardcover front */}
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md border border-[rgba(161,225,73,0.34)] bg-[linear-gradient(150deg,#182329_0%,#0c1317_55%,#070b0d_100%)] p-6 text-left shadow-[0_24px_60px_-16px_rgba(0,0,0,0.88)] sm:p-8">
            {/* Spine ridge on left edge */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-5 border-r border-white/10 bg-[linear-gradient(90deg,#05080a_0%,#18242a_55%,#0b1216_100%)]"
              aria-hidden="true"
            />

            {/* Foil-stitched inner frame */}
            <div
              className="pointer-events-none absolute inset-y-4 left-7 right-4 rounded-lg border border-dashed border-[rgba(161,225,73,0.22)]"
              aria-hidden="true"
            />

            {/* Top edition line */}
            <div className="relative z-10 flex items-center justify-between pl-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--cf-lime)]">
              <span>codeforge.site</span>
              <span>2026</span>
            </div>

            {/* Center embossed logo & title */}
            <div className="relative z-10 flex flex-col items-center pl-3 text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[rgba(161,225,73,0.28)] bg-[#080d10]/80 shadow-[0_0_32px_rgba(161,225,73,0.18)] transition-transform duration-500 group-hover:scale-110 sm:h-24 sm:w-24">
                <img
                  src="/brand/codeforge-logo.png"
                  alt="CodeForge emblem"
                  className="h-12 w-12 sm:h-16 sm:w-16"
                />
              </div>
              <p className="mt-5 font-[var(--cf-font-display)] text-2xl font-bold tracking-[0.14em] text-[var(--cf-ink)] sm:text-3xl">
                PORTFOLIO
              </p>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-[var(--cf-emerald-bright)]">
                {totalChapters} {t.book.chapters} · {totalProjects} {t.book.builds}
              </p>
            </div>

            {/* Bottom tactile open prompt */}
            <div className="relative z-10 flex items-center justify-center gap-2 pl-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--cf-lime)] px-4 py-2 text-xs font-bold text-[#070b0d] transition-transform duration-300 group-hover:scale-105">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.book.openBook}</span>
              </span>
            </div>
          </div>
        </div>
      </button>

      <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--cf-ink-muted)]">
        {t.book.coverHint}
      </p>
    </div>
  );
}
