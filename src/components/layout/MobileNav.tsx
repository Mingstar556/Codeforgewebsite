import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Briefcase, Home, Mail, User } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LangToggle } from './LangToggle';

export function MobileNav() {
  const { t } = useLanguage();

  const items = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/work', label: t.nav.work, icon: Briefcase },
    { to: '/insights', label: t.nav.insights, icon: BookOpen },
    { to: '/about', label: t.nav.about, icon: User },
    { to: '/contact', label: 'Contact', icon: Mail },
  ];

  return (
    <>
      {/* Slim mobile top header: brand + instant EN/KH toggle */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-white/[0.06] bg-[#070b0d]/88 px-4 backdrop-blur-md md:hidden">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--cf-ink)]">
          <img src="/brand/codeforge-logo.png" alt="CodeForge" className="h-7 w-7" />
          <span className="font-[var(--cf-font-display)] tracking-[0.04em]">codeforge.site</span>
        </Link>
        <LangToggle compact />
      </header>

      {/* Fixed bottom navigation dock for phone ergonomics */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#080d10]/94 px-2 pt-2 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.45rem)' }}
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-semibold transition-colors duration-150 ${
                    isActive
                      ? 'bg-[rgba(161,225,73,0.14)] text-[var(--cf-lime)]'
                      : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
                  }`
                }
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                <span className="max-w-full truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
}
