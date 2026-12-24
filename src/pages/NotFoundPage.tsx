import { useLanguage } from '../i18n/LanguageContext';
import { HoverButton } from '../components/ui/HoverButton';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section className="cf-hex-grid flex min-h-[75svh] flex-col items-center justify-center px-5 text-center">
      <p className="font-[var(--cf-font-display)] text-7xl font-bold text-[var(--cf-lime)] sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 text-3xl font-bold text-[var(--cf-ink)] sm:text-4xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--cf-ink-muted)] sm:text-base">
        {t.notFound.sub}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <HoverButton to="/" variant="primary">
          {t.notFound.home}
        </HoverButton>
        <HoverButton to="/work" variant="secondary">
          {t.notFound.work}
        </HoverButton>
      </div>
    </section>
  );
}
