import { useLanguage } from '../../i18n/LanguageContext';

const OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'km', label: 'KH' },
  { code: 'cn', label: 'CN' },
] as const;

export function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();
  const activeIdx = Math.max(
    0,
    OPTIONS.findIndex((opt) => opt.code === lang),
  );

  return (
    <div
      className={`relative inline-grid shrink-0 grid-cols-3 items-center rounded-full border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-0.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ${
        compact ? 'text-[10px]' : 'text-[11px]'
      }`}
      role="group"
      aria-label="Language switch"
    >
      {/* Liquid spring sliding capsule matching DesktopNav / MobileNav */}
      <span
        aria-hidden="true"
        className="cf-lang-pill pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-[var(--cf-lime)] shadow-[0_0_14px_-4px_rgba(161,225,73,0.75)]"
        style={{
          transform: `translate3d(${activeIdx * 100}%, 0, 0)`,
        }}
      />

      {OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            className={`${compact ? 'min-h-8 min-w-8 px-2' : 'min-h-9 min-w-10 px-2.5'} relative z-10 cursor-pointer rounded-full font-semibold leading-none transition-[color,transform] duration-200 active:scale-[0.92] ${
              active
                ? 'text-[#070b0d]'
                : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
