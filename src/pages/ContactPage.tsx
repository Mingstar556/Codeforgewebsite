import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { SITE, buildMailtoLink, buildTelegramLink } from '../data/site';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { SectionHeading } from '../components/ui/SectionHeading';

export default function ContactPage() {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [bizIndex, setBizIndex] = useState(0);
  const [goalIndex, setGoalIndex] = useState(0);
  const [note, setNote] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const businessType = t.contactPage.bizOptions[bizIndex] ?? t.contactPage.bizOptions[0];
  const goal = t.contactPage.goalOptions[goalIndex] ?? t.contactPage.goalOptions[0];

  const brief = (
    lang === 'km'
      ? [
          'សួស្តី CodeForge!',
          name.trim() ? `ឈ្មោះ / ហាង: ${name.trim()}` : null,
          `ប្រភេទអាជីវកម្ម: ${businessType}`,
          `គោលដៅ: ${goal}`,
          note.trim() ? `ព័ត៌មានបន្ថែម: ${note.trim()}` : null,
        ]
      : [
          'Hi CodeForge!',
          name.trim() ? `Name / Shop: ${name.trim()}` : null,
          `Business Type: ${businessType}`,
          `Goal: ${goal}`,
          note.trim() ? `Details: ${note.trim()}` : null,
        ]
  )
    .filter(Boolean)
    .join('\n');

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback: silent if clipboard permission denied.
    }
  };

  const channels = [
    {
      key: 'telegram',
      label: 'Telegram',
      value: SITE.contact.telegramHandle,
      href: SITE.contact.telegramUrl,
      icon: Send,
      accent: 'var(--cf-lime)',
      external: true,
    },
    {
      key: 'email',
      label: 'Email',
      value: SITE.contact.email,
      href: `mailto:${SITE.contact.email}`,
      icon: Mail,
      accent: 'var(--cf-emerald)',
      external: false,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: SITE.contact.phoneDisplay,
      href: SITE.contact.phoneHref,
      icon: Phone,
      accent: 'var(--cf-cyan)',
      external: false,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      value: SITE.contact.facebookName,
      href: SITE.contact.facebookUrl,
      icon: ArrowUpRight,
      accent: 'var(--cf-lime)',
      external: true,
    },
  ];

  return (
    <>
      <SeoHead
        title="Contact Me — CodeForge"
        description="Hire CodeForge for your online shop or business website. Direct Telegram, email, phone, and Facebook contact."
      />

      <section className="cf-hex-grid px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-[var(--cf-max-w)]">
          <SectionHeading
            as="h1"
            eyebrow={t.contactPage.eyebrow}
            title={t.contactPage.title}
            subtitle={t.contactPage.sub}
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Direct Channels */}
            <div className="flex flex-col gap-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--cf-lime)]">
                {t.contactPage.directTitle}
              </h2>

              {channels.map((ch) => {
                const Icon = ch.icon;
                const isCopied = copiedKey === ch.key;
                return (
                  <div
                    key={ch.key}
                    className="cf-card-hover flex items-center justify-between gap-3 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-5"
                  >
                    <a
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className="flex min-w-0 flex-1 items-center gap-4"
                    >
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#070b0d]"
                        style={{ color: ch.accent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-[var(--cf-ink-muted)]">
                          {ch.label}
                        </p>
                        <p className="truncate text-base font-bold text-[var(--cf-ink)]">
                          {ch.value}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => copyText(ch.key, ch.value)}
                      aria-label={`Copy ${ch.label}`}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-surface)] px-3 text-xs font-semibold text-[var(--cf-ink-soft)] transition-colors hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--cf-lime)]" aria-hidden="true" />
                          <span>{t.contactPage.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.contactPage.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              <p className="mt-2 rounded-2xl border border-[rgba(161,225,73,0.28)] bg-[rgba(161,225,73,0.06)] p-4 text-sm text-[var(--cf-ink-soft)]">
                {t.contactPage.responseNote}
              </p>
            </div>

            {/* Static Smart Brief Builder */}
            <div className="rounded-3xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-[var(--cf-ink)]">{t.contactPage.formTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--cf-ink-muted)]">
                {t.contactPage.formSub}
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-7 space-y-5"
              >
                <div>
                  <label
                    htmlFor="cf-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--cf-ink-soft)]"
                  >
                    {t.contactPage.nameLabel}
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    maxLength={100}
                    autoComplete="name"
                    autoCapitalize="words"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contactPage.namePlaceholder}
                    className="w-full rounded-xl border border-[var(--cf-border-strong)] bg-[#070b0d] px-4 py-3 text-sm text-[var(--cf-ink)] placeholder:text-[var(--cf-ink-muted)]/80 focus:border-[var(--cf-lime)] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cf-biz"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--cf-ink-soft)]"
                    >
                      {t.contactPage.bizLabel}
                    </label>
                    <select
                      id="cf-biz"
                      value={bizIndex}
                      onChange={(e) => setBizIndex(Number(e.target.value))}
                      className="w-full rounded-xl border border-[var(--cf-border-strong)] bg-[#070b0d] px-4 py-3 text-sm text-[var(--cf-ink)] focus:border-[var(--cf-lime)] focus:outline-none"
                    >
                      {t.contactPage.bizOptions.map((opt, idx) => (
                        <option key={idx} value={idx}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cf-goal"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--cf-ink-soft)]"
                    >
                      {t.contactPage.goalLabel}
                    </label>
                    <select
                      id="cf-goal"
                      value={goalIndex}
                      onChange={(e) => setGoalIndex(Number(e.target.value))}
                      className="w-full rounded-xl border border-[var(--cf-border-strong)] bg-[#070b0d] px-4 py-3 text-sm text-[var(--cf-ink)] focus:border-[var(--cf-lime)] focus:outline-none"
                    >
                      {t.contactPage.goalOptions.map((opt, idx) => (
                        <option key={idx} value={idx}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cf-note"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--cf-ink-soft)]"
                  >
                    {t.contactPage.msgLabel}
                  </label>
                  <textarea
                    id="cf-note"
                    rows={4}
                    maxLength={1000}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.contactPage.msgPlaceholder}
                    className="w-full rounded-xl border border-[var(--cf-border-strong)] bg-[#070b0d] px-4 py-3 text-sm text-[var(--cf-ink)] placeholder:text-[var(--cf-ink-muted)]/80 focus:border-[var(--cf-lime)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildTelegramLink(brief)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--cf-lime)] px-5 py-3 text-sm font-bold text-[#070b0d] transition-transform hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)] sm:w-auto sm:flex-1"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactPage.sendTelegram}</span>
                  </a>

                  <a
                    href={buildMailtoLink(`New Website Inquiry — ${businessType}`, brief)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--cf-border-strong)] bg-[var(--cf-surface)] px-5 py-3 text-sm font-semibold text-[var(--cf-ink)] transition-colors hover:border-[var(--cf-lime)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactPage.sendEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => copyText('brief', brief)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--cf-border)] px-4 py-3 text-sm font-semibold text-[var(--cf-ink-soft)] transition-colors hover:border-[var(--cf-lime)] hover:text-[var(--cf-lime)] cursor-pointer"
                  >
                    {copiedKey === 'brief' ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--cf-lime)]" aria-hidden="true" />
                        <span>{t.contactPage.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{t.contactPage.copyBrief}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
