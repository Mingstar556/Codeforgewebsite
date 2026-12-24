import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE } from '../data/site';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WarrantyCareSection } from '../components/home/WarrantyCareSection';
import { HoverButton } from '../components/ui/HoverButton';

export default function AboutPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SeoHead
        title="About — CodeForge"
        description="Learn about CodeForge, a solo freelance web developer and designer helping online shops and business owners launch fast, reliable websites."
      />

      <section className="cf-hex-grid px-5 pb-16 pt-24 sm:px-8 lg:pt-32">
        <div className="mx-auto grid max-w-[var(--cf-max-w)] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading
              as="h1"
              eyebrow={t.aboutPage.eyebrow}
              title={t.aboutPage.title}
              subtitle={t.aboutPage.sub}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <HoverButton to="/contact" variant="primary">
                {t.nav.contact}
              </HoverButton>
              <HoverButton to="/work" variant="secondary">
                {t.hero.ctaSecondary}
              </HoverButton>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[var(--cf-border)] bg-[#0b1216] p-2">
            <img
              src="/brand/codeforge-banner.webp"
              alt="codeforge.site banner"
              className="aspect-video w-full rounded-2xl object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <h2 className="max-w-2xl text-3xl font-bold text-[var(--cf-ink)] sm:text-4xl">
            {t.aboutPage.storyTitle}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.aboutPage.storyBody.map((para, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-6 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:text-base"
              >
                <span className="font-[var(--cf-font-display)] text-2xl font-bold text-[var(--cf-lime)]">
                  0{idx + 1}
                </span>
                <p className="mt-3">{para}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg)] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <h2 className="text-3xl font-bold text-[var(--cf-ink)] sm:text-4xl">
            {t.aboutPage.skillsTitle}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.skills.map((skill) => (
              <div
                key={skill.group}
                className="cf-card-hover rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-6"
              >
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--cf-lime)]">
                  {skill.group}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--cf-ink-soft)]">
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WarrantyCareSection />

      {/* FAQ Accordion */}
      <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-[var(--cf-ink)] sm:text-4xl">
            {t.aboutPage.faqTitle}
          </h2>
          <div className="mt-8 space-y-3">
            {t.aboutPage.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-base font-semibold text-[var(--cf-ink)] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--cf-lime)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/[0.06] px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--cf-ink-soft)] sm:text-base">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
