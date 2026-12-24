import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LangToggle } from './LangToggle';

export function DesktopNav() {
  const { t } = useLanguage();

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/work', label: t.nav.work },
    { to: '/insights', label: t.nav.insights },
    { to: '/about', label: t.nav.about },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 hidden border-b border-white/[0.06] bg-[#070b0d]/90 backdrop-blur-sm md:block" style={{ willChange: 'transform' }}>
      <div className="mx-auto flex h-16 max-w-[var(--cf-max-w)] items-center justify-between px-6 lg:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--cf-ink)]"
        >
          <img
            src="/brand/codeforge-logo.png"
            alt="CodeForge"
            className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-[var(--cf-font-display)] text-base tracking-[0.04em]">
            codeforge.site
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-white/[0.07] text-[var(--cf-lime)]'
                    : 'text-[var(--cf-ink-soft)] hover:text-[var(--cf-ink)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <Link
            to="/contact"
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--cf-lime)] px-4 py-2 text-xs font-bold text-[#070b0d] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)]"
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
