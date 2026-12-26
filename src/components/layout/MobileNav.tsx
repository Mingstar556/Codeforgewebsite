import { Link, NavLink, useLocation } from 'react-router-dom';
import { BookOpen, Briefcase, Home, Mail, Package, User } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LangToggle } from './LangToggle';

export function MobileNav() {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  const items = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/work', label: t.nav.work, icon: Briefcase },
    { to: '/packages', label: t.nav.packagesShort, icon: Package },
    { to: '/insights', label: t.nav.insights, icon: BookOpen },
    { to: '/about', label: t.nav.about, icon: User },
    { to: '/contact', label: t.nav.contactShort, icon: Mail },
  ];

  const activeIdx = items.findIndex((item) =>
    item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`),
  );

  return (
    <>
      {/* Slim mobile top header: safe-area padded brand + compact EN/KH/CN toggle */}
      <header
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-[#070b0d]/88 px-3.5 backdrop-blur-md md:hidden"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          height: 'calc(3.5rem + env(safe-area-inset-top, 0px))',
        }}
      >
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--cf-ink)]">
          <img src="/brand/codeforge-logo.png" alt="CodeForge" className="h-7 w-7" />
          <span className="font-[var(--cf-font-display)] tracking-[0.04em]">codeforge.site</span>
        </Link>
        <LangToggle compact />
      </header>

      {/* Fixed bottom navigation dock with liquid sliding indicator */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#080d10]/94 px-2 pt-2 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.45rem)' }}
      >
        <div className="relative mx-auto grid max-w-md grid-cols-6">
          {/* Liquid sliding pill */}
          {activeIdx >= 0 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/6 px-0.5 transition-transform duration-500"
              style={{
                transform: `translate3d(${activeIdx * 100}%, 0, 0)`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1.24, 0.36, 1)',
                willChange: 'transform',
              }}
            >
              <span className="relative block h-full w-full rounded-xl border border-[rgba(161,225,73,0.34)] bg-[linear-gradient(160deg,rgba(12,192,237,0.16)_0%,rgba(38,207,140,0.18)_50%,rgba(161,225,73,0.16)_100%)] shadow-[0_0_16px_-6px_rgba(161,225,73,0.5),inset_0_1px_0_0_rgba(255,255,255,0.16)]">
                <span className="absolute inset-x-3 top-0 h-0.5 rounded-full bg-[var(--cf-lime)]" />
              </span>
            </span>
          )}

          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative z-10 flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1.5 text-[10px] font-semibold tracking-[-0.01em] transition-colors duration-200 active:scale-[0.94] ${
                    isActive
                      ? 'text-[var(--cf-lime)]'
                      : 'text-[var(--cf-ink-muted)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-[18px] w-[18px] transition-transform duration-300 ${
                        isActive ? '-translate-y-0.5 scale-105' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span className="max-w-full truncate">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
}
