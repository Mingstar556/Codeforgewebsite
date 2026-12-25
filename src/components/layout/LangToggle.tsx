import { useLanguage } from '../../i18n/LanguageContext';

const OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'km', label: 'KH' },
  { code: 'cn', label: 'CN' },
] as const;

export function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex shrink-0 items-center rounded-full border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-0.5 ${
        compact ? 'text-[10px]' : 'text-[11px]'
      }`}
      role="group"
      aria-label="Language switch"
    >
      {OPTIONS.map((opt) => (
        <button
          key={opt.code}
          type="button"
          onClick={() => setLang(opt.code)}
          aria-pressed={lang === opt.code}
          className={`h-7 rounded-full font-semibold leading-none transition-colors duration-150 cursor-pointer ${
            compact ? 'px-1.5' : 'px-2'
          } ${
            lang === opt.code
              ? 'bg-[var(--cf-lime)] text-[#070b0d]'
              : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
