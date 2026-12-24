import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';
import { Footer } from './Footer';
import { AmbientBackground } from './AmbientBackground';

export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="relative flex min-h-svh flex-col bg-[var(--cf-bg)] text-[var(--cf-ink)]">
      <AmbientBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--cf-lime)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#070b0d]"
      >
        {t.nav.skipToMain}
      </a>

      <DesktopNav />
      <MobileNav />

      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>

      <div className="cf-pb-dock relative z-10 md:pb-0">
        <Footer />
      </div>
    </div>
  );
}
