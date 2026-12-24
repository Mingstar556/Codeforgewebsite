import { useLanguage } from '../../i18n/LanguageContext';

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
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`h-7 rounded-full px-2 font-semibold leading-none transition-colors duration-150 cursor-pointer ${
          lang === 'en'
            ? 'bg-[var(--cf-lime)] text-[#070b0d]'
            : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('km')}
        aria-pressed={lang === 'km'}
        className={`h-7 rounded-full px-2 font-semibold leading-none transition-colors duration-150 cursor-pointer ${
          lang === 'km'
            ? 'bg-[var(--cf-lime)] text-[#070b0d]'
            : 'text-[var(--cf-ink-muted)] hover:text-[var(--cf-ink)]'
        }`}
      >
        KH
      </button>
    </div>
  );
}
