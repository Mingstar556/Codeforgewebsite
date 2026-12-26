import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';
import { Footer } from './Footer';
import { AmbientBackground } from './AmbientBackground';

function getRouteIndex(pathname: string): number {
  if (pathname === '/') return 0;
  if (pathname === '/work' || pathname.startsWith('/work/')) return 1;
  if (pathname === '/packages') return 2;
  if (pathname === '/insights' || pathname.startsWith('/insights/')) return 3;
  if (pathname === '/about') return 4;
  if (pathname === '/contact') return 5;
  return 0;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const { t, langSeq } = useLanguage();
  const prevIndexRef = useRef<number>(getRouteIndex(pathname));
  const prevPathnameRef = useRef<string>(pathname);
  const prevLangSeqRef = useRef<number>(langSeq);
  const transitionModeRef = useRef<'route' | 'lang'>('route');

  const currentIndex = getRouteIndex(pathname);
  const direction = currentIndex >= prevIndexRef.current ? 'right' : 'left';

  if (pathname !== prevPathnameRef.current) {
    transitionModeRef.current = 'route';
    prevPathnameRef.current = pathname;
  } else if (langSeq !== prevLangSeqRef.current) {
    transitionModeRef.current = 'lang';
    prevLangSeqRef.current = langSeq;
  }

  const mainAnimClass =
    transitionModeRef.current === 'lang' && langSeq > 0
      ? langSeq % 2 === 0
        ? 'cf-lang-swap-a'
        : 'cf-lang-swap-b'
      : direction === 'right'
        ? 'cf-page-enter-right'
        : 'cf-page-enter-left';

  useEffect(() => {
    prevIndexRef.current = currentIndex;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetId = hash.slice(1);
    if (!targetId) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let attempts = 0;
    let timeoutId = 0;
    let rafId = 0;
    let cancelled = false;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(targetId);
      if (target) {
        rafId = window.requestAnimationFrame(() => {
          if (cancelled) return;
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
          window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
        });
        return;
      }
      if (attempts < 25) {
        attempts += 1;
        timeoutId = window.setTimeout(tryScroll, 60);
      }
    };

    tryScroll();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname, hash, currentIndex]);

  return (
    <div className="relative flex min-h-svh flex-col bg-[var(--cf-bg)] text-[var(--cf-ink)]">
      <AmbientBackground />

      {/* Directional route transition shimmer beam along the top edge */}
      <div
        key={`beam-${pathname}`}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] ${
          direction === 'right' ? 'cf-route-beam-right' : 'cf-route-beam-left'
        }`}
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, var(--cf-cyan) 28%, var(--cf-emerald) 55%, var(--cf-lime) 78%, transparent 100%)',
        }}
      />

      {/* Subtle spectrum sweep pulse on language switch (never remounts page) */}
      {langSeq > 0 && (
        <div
          key={`lang-beam-${langSeq}`}
          aria-hidden="true"
          className="cf-lang-beam pointer-events-none fixed inset-x-0 top-0 z-[61] h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--cf-emerald) 30%, var(--cf-lime) 55%, var(--cf-cyan) 80%, transparent 100%)',
          }}
        />
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--cf-lime)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#070b0d]"
      >
        {t.nav.skipToMain}
      </a>

      <DesktopNav />
      <MobileNav />

      <main
        key={pathname}
        id="main-content"
        className={`relative z-10 flex-1 ${mainAnimClass}`}
      >
        {children}
      </main>

      <div className="cf-pb-dock relative z-10 md:pb-0">
        <Footer />
      </div>
    </div>
  );
}
