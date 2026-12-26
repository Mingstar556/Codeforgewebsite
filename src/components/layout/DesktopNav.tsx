import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LangToggle } from './LangToggle';

interface PillRect {
  x: number;
  width: number;
  visible: boolean;
}

export function DesktopNav() {
  const { t, lang } = useLanguage();
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pill, setPill] = useState<PillRect>({ x: 0, width: 0, visible: false });

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/work', label: t.nav.work },
    { to: '/packages', label: t.nav.packages },
    { to: '/insights', label: t.nav.insights },
    { to: '/about', label: t.nav.about },
  ];

  const activeIdx = links.findIndex((item) =>
    item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`),
  );

  const measure = useCallback((idx: number | null) => {
    if (idx === null || idx < 0) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const el = linkRefs.current[idx];
    const container = navRef.current;
    if (!el || !container) return;
    setPill({
      x: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  }, []);

  useLayoutEffect(() => {
    measure(hoveredIdx ?? activeIdx);
  }, [hoveredIdx, activeIdx, lang, measure]);

  useEffect(() => {
    let active = true;
    const onResize = () => measure(hoveredIdx ?? activeIdx);
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(() => {
      if (active) measure(hoveredIdx ?? activeIdx);
    });
    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
    };
  }, [hoveredIdx, activeIdx, measure]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 hidden border-b border-white/[0.06] bg-[#070b0d]/85 backdrop-blur-md md:block">
      <div className="mx-auto flex h-16 max-w-[var(--cf-max-w)] items-center justify-between px-4 lg:px-8">
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--cf-ink)]"
        >
          <img
            src="/brand/codeforge-logo.png"
            alt="CodeForge"
            className="h-8 w-8 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
          />
          <span className="hidden font-[var(--cf-font-display)] text-base tracking-[0.04em] lg:inline">
            codeforge.site
          </span>
        </Link>

        {/* Liquid capsule navigation bar */}
        <nav
          ref={navRef}
          onMouseLeave={() => setHoveredIdx(null)}
          className="relative flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          aria-label="Main navigation"
        >
          {/* Animated liquid sliding pill */}
          <span
            aria-hidden="true"
            className="cf-liquid-pill pointer-events-none absolute bottom-1 top-1 left-0 rounded-full border border-[rgba(161,225,73,0.38)] bg-[linear-gradient(135deg,rgba(12,192,237,0.16)_0%,rgba(38,207,140,0.22)_50%,rgba(161,225,73,0.2)_100%)] shadow-[0_0_18px_-6px_rgba(161,225,73,0.55),inset_0_1px_0_0_rgba(255,255,255,0.18)]"
            style={{
              width: `${pill.width}px`,
              transform: `translate3d(${pill.x}px, 0, 0)`,
              opacity: pill.visible ? 1 : 0,
            }}
          />

          {links.map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              ref={(node) => {
                linkRefs.current[idx] = node;
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              className={({ isActive }) =>
                `relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 lg:px-4 lg:text-sm ${
                  isActive
                    ? 'text-[var(--cf-lime)]'
                    : hoveredIdx === idx
                      ? 'text-[var(--cf-ink)]'
                      : 'text-[var(--cf-ink-soft)] hover:text-[var(--cf-ink)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <LangToggle />
          <Link
            to="/contact"
            className="group inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--cf-lime)] px-3 py-2 text-xs font-bold text-[#070b0d] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)] active:scale-[0.97] lg:px-4"
          >
            <span>{t.nav.contact}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
