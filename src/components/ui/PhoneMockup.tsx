import { useEffect, useRef, type PointerEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck, Sparkles, TrendingUp, Zap } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

export type PhoneMode =
  | 'hero'
  | 'trust'
  | 'mobile'
  | 'speed'
  | 'telegram'
  | 'scale'
  | 'project';

interface PhoneMockupProps {
  mode?: PhoneMode;
  project?: ProjectItem;
  className?: string;
}

export function PhoneMockup({ mode = 'hero', project, className = '' }: PhoneMockupProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const latestRef = useRef({ rx: 0, ry: 0, scale: 1, sx: 50, sy: 30, hovering: false });

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const scheduleApply = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const { rx, ry, scale, sx, sy, hovering } = latestRef.current;
      if (bodyRef.current) {
        bodyRef.current.style.transition = hovering
          ? 'transform 130ms ease-out'
          : 'transform 720ms cubic-bezier(0.16, 1, 0.3, 1)';
        bodyRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale})`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.opacity = hovering ? '1' : '0';
        if (hovering) {
          sheenRef.current.style.background = `radial-gradient(240px circle at ${sx}% ${sy}%, rgba(161,225,73,0.18), rgba(255,255,255,0.06) 40%, transparent 72%)`;
        }
      }
    });
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    // Pronounced smooth 3D tilt on hover (direct DOM + rAF, zero React re-renders)
    latestRef.current = {
      ry: (px - 0.5) * 34,
      rx: -(py - 0.5) * 26,
      scale: 1.045,
      sx: px * 100,
      sy: py * 100,
      hovering: true,
    };
    scheduleApply();
  };

  const handlePointerLeave = () => {
    latestRef.current = { rx: 0, ry: 0, scale: 1, sx: 50, sy: 30, hovering: false };
    scheduleApply();
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: '1100px' }}
      className={`mx-auto w-[272px] sm:w-[294px] ${className}`}
    >
      <div
        ref={bodyRef}
        className="relative w-full rounded-[42px] border-[6px] border-[#263238] bg-[#06090b] p-2.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.88)]"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(0deg) rotateY(0deg) scale(1)',
          transition: 'transform 720ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Subtle glass specular sheen responding to cursor */}
        <div
          ref={sheenRef}
          className="pointer-events-none absolute inset-0 z-30 rounded-[36px]"
          style={{
            opacity: 0,
            transition: 'opacity 260ms ease',
          }}
          aria-hidden="true"
        />

        {/* Dynamic Island notch */}
        <div
          className="absolute left-1/2 top-3 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black"
          aria-hidden="true"
        />

        {/* Screen viewport */}
        <div
          className={`relative flex aspect-[9/18.2] flex-col overflow-hidden rounded-[32px] border border-white/10 bg-[#0c1317] text-left ${
            mode === 'project' && project ? 'p-0' : 'pt-8'
          }`}
        >
          {mode === 'project' && project ? (
            <ProjectScreen project={project} />
          ) : (
            <>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(90% 45% at 50% 0%, rgba(38,207,140,0.18), transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full flex-col px-4 pb-4">
                {mode === 'trust' ? (
                  <TrustScreen />
                ) : mode === 'mobile' ? (
                  <MobileScreen />
                ) : mode === 'speed' ? (
                  <SpeedScreen />
                ) : mode === 'telegram' ? (
                  <TelegramScreen />
                ) : mode === 'scale' ? (
                  <ScaleScreen />
                ) : (
                  <HeroScreen />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function HeroScreen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-[var(--cf-ink-muted)]">
          <span className="flex items-center gap-1.5 text-[var(--cf-ink)]">
            <img src="/brand/codeforge-logo.png" alt="" className="h-4 w-4" />
            codeforge.site
          </span>
          <span className="rounded-full bg-[rgba(161,225,73,0.16)] px-2 py-0.5 text-[var(--cf-lime)]">
            LIVE
          </span>
        </div>

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-emerald)]">
          Storefront Ready
        </p>
        <h4 className="mt-1 text-xl font-bold leading-tight text-[var(--cf-ink)]">
          Fast. Modern. Built to Scale.
        </h4>

        <div className="mt-4 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-surface)] p-3">
          <div className="flex items-center justify-between text-[11px] text-[var(--cf-ink-muted)]">
            <span>Mobile Performance</span>
            <span className="font-semibold text-[var(--cf-lime)]">60fps</span>
          </div>
          <svg viewBox="0 0 220 58" className="mt-2 h-14 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="cfMiniLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0cc0ed" />
                <stop offset="50%" stopColor="#26cf8c" />
                <stop offset="100%" stopColor="#a1e149" />
              </linearGradient>
            </defs>
            <path
              d="M4 46 C 36 44, 48 24, 82 28 C 118 32, 134 10, 170 16 C 190 19, 204 8, 216 6"
              fill="none"
              stroke="url(#cfMiniLine)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="216" cy="6" r="4" fill="#a1e149" />
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[var(--cf-border)] bg-[#0f171b] p-2.5">
            <p className="text-[10px] text-[var(--cf-ink-muted)]">Warranty</p>
            <p className="mt-0.5 text-sm font-bold text-[var(--cf-ink)]">2 Months</p>
          </div>
          <div className="rounded-xl border border-[var(--cf-border)] bg-[#0f171b] p-2.5">
            <p className="text-[10px] text-[var(--cf-ink-muted)]">Languages</p>
            <p className="mt-0.5 text-sm font-bold text-[var(--cf-lime)]">EN / KH</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-[var(--cf-lime)] px-3.5 py-2.5 text-xs font-bold text-[#070b0d]">
        <span>Start Your Site</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </div>
    </div>
  );
}

function TrustScreen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-lime)]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Verified Brand
        </div>
        <h4 className="mt-2 text-lg font-bold text-[var(--cf-ink)]">5-Second Trust Pass</h4>
        <div className="mt-4 space-y-2.5">
          {['Custom Domain & SSL', 'Clean Product Pages', 'Direct Telegram Contact', '2-Month Launch Warranty'].map(
            (item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--cf-border)] bg-[var(--cf-surface)] px-3 py-2.5 text-xs text-[var(--cf-ink-soft)]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--cf-lime)]" aria-hidden="true" />
                <span>{item}</span>
              </div>
            )
          )}
        </div>
      </div>
      <div className="rounded-xl border border-[rgba(161,225,73,0.3)] bg-[rgba(161,225,73,0.08)] p-3 text-[11px] text-[var(--cf-lime)]">
        Buyers trust a real website instantly more than scattered social posts.
      </div>
    </div>
  );
}

function MobileScreen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-emerald)]">
          Mobile Catalog
        </p>
        <div className="mt-2 flex gap-1.5 text-[10px] font-semibold">
          <span className="rounded-full bg-[var(--cf-lime)] px-2.5 py-1 text-[#070b0d]">All</span>
          <span className="rounded-full border border-[var(--cf-border)] px-2.5 py-1 text-[var(--cf-ink-muted)]">New</span>
          <span className="rounded-full border border-[var(--cf-border)] px-2.5 py-1 text-[var(--cf-ink-muted)]">Popular</span>
        </div>
        <div className="mt-3 space-y-2.5">
          {[
            { name: 'April Tailored Suit', tag: 'IN STOCK' },
            { name: 'Star Coffee Menu', tag: 'FAST' },
            { name: 'Somphea Reak Drop', tag: 'NEW' },
          ].map((item, i) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-xl border border-[var(--cf-border)] bg-[var(--cf-surface)] p-2.5"
            >
              <div
                className="h-12 w-12 shrink-0 rounded-lg"
                style={{
                  background:
                    i === 0
                      ? 'linear-gradient(135deg,#1e5150,#26cf8c)'
                      : i === 1
                        ? 'linear-gradient(135deg,#143b43,#0cc0ed)'
                        : 'linear-gradient(135deg,#204a38,#a1e149)',
                }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[var(--cf-ink)]">{item.name}</p>
                <p className="mt-0.5 text-[10px] font-semibold text-[var(--cf-lime)]">{item.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-[var(--cf-lime)] py-2.5 text-center text-xs font-bold text-[#070b0d]">
        1-Hand Navigation
      </div>
    </div>
  );
}

function SpeedScreen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-cyan)]">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Speed Engine
        </div>
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-surface)] py-5">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[var(--cf-lime)] bg-[#0a1216]">
            <span className="font-[var(--cf-font-display)] text-2xl font-bold text-[var(--cf-lime)]">
              60fps
            </span>
          </div>
          <p className="mt-3 text-xs font-semibold text-[var(--cf-ink)]">Smooth Scroll Target</p>
          <p className="mt-0.5 text-[10px] text-[var(--cf-ink-muted)]">Transform &amp; Opacity Only</p>
        </div>
        <div className="mt-3 space-y-2 text-[11px]">
          {[
            { k: 'Skeleton Shimmer', v: 'Built-in' },
            { k: 'Lazy Route Splits', v: 'Active' },
            { k: 'Reduced Motion', v: 'Respected' },
          ].map((row) => (
            <div
              key={row.k}
              className="flex items-center justify-between rounded-lg bg-[#0f171b] px-3 py-2"
            >
              <span className="text-[var(--cf-ink-muted)]">{row.k}</span>
              <span className="font-semibold text-[var(--cf-emerald)]">{row.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--cf-surface)]">
        <div className="h-full w-11/12 rounded-full bg-[var(--cf-gradient-green)]" />
      </div>
    </div>
  );
}

function TelegramScreen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-cyan)]">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Direct Order Chat
        </div>
        <h4 className="mt-2 text-lg font-bold text-[var(--cf-ink)]">Ready-Made Inquiry</h4>
        <div className="mt-4 space-y-2.5 text-[11px]">
          <div className="rounded-2xl rounded-tl-sm border border-[var(--cf-border)] bg-[var(--cf-surface)] p-3 text-[var(--cf-ink-soft)]">
            Hi! I saw <strong className="text-[var(--cf-lime)]">Modular Bracelet</strong> on your website. Is it ready for delivery?
          </div>
          <div className="ml-6 rounded-2xl rounded-tr-sm bg-[rgba(38,207,140,0.18)] p-3 text-[var(--cf-ink)]">
            Yes! Reserved for you. Sending delivery confirmation now.
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-[rgba(12,192,237,0.3)] bg-[rgba(12,192,237,0.08)] p-3 text-[11px] text-[var(--cf-cyan)]">
        No repetitive “send more photos” — shoppers arrive ready to buy.
      </div>
    </div>
  );
}

function ScaleScreen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cf-lime)]">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          Growth Path
        </div>
        <h4 className="mt-2 text-lg font-bold text-[var(--cf-ink)]">Built to Scale</h4>
        <div className="mt-4 space-y-2.5">
          {[
            { step: 'Phase 1', label: 'Launch Build', tone: 'text-[var(--cf-ink)]' },
            { step: 'Phase 2', label: '2-Mo Warranty & Hosting', tone: 'text-[var(--cf-emerald)]' },
            { step: 'Phase 3', label: 'Care Package & Updates', tone: 'text-[var(--cf-lime)]' },
          ].map((p) => (
            <div
              key={p.step}
              className="rounded-xl border border-[var(--cf-border)] bg-[var(--cf-surface)] p-3"
            >
              <p className="text-[10px] uppercase tracking-wider text-[var(--cf-ink-muted)]">
                {p.step}
              </p>
              <p className={`mt-0.5 text-xs font-bold ${p.tone}`}>{p.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--cf-border)] bg-[#0f171b] py-2.5 text-[11px] font-semibold text-[var(--cf-lime)]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Zero Tech Headaches
      </div>
    </div>
  );
}

function ProjectScreen({ project }: { project: ProjectItem }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070b0d]">
      <img
        src={project.mobileImage}
        alt={`${project.title} real mobile website screenshot`}
        className="h-full w-full object-cover object-top"
      />
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-center gap-1.5 rounded-full bg-[var(--cf-lime)] px-3 py-2 text-[11px] font-bold text-[#070b0d] shadow-lg transition-transform hover:scale-[1.03]"
        >
          <span>Open Live Site</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
