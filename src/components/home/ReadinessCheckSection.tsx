import { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { buildTelegramLink } from '../../data/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

export function ReadinessCheckSection() {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState<number[]>([0]);

  const toggle = (idx: number) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const count = selected.length;
  const recommendation =
    count === 0
      ? t.readiness.resultLow
      : count <= 2
        ? t.readiness.resultMid
        : t.readiness.resultHigh;

  const pickedText = selected.map((idx) => `- ${t.readiness.options[idx]}`).join('\n');
  const message =
    lang === 'km'
      ? `សួស្តី CodeForge! ខ្ញុំបានធ្វើ Website Readiness Check (${count}/4):\n${pickedText || '- គ្រាន់តែចូលមើល'}\n\nចង់ពិភាក្សាអំពី Website សម្រាប់អាជីវកម្មខ្ញុំ។`
      : lang === 'cn'
        ? `你好 CodeForge！我刚完成了网站准备度检测（${count}/4）：\n${pickedText || '- 暂在了解中'}\n\n想聊聊为我的业务搭建网站。`
        : `Hi CodeForge! I just ran the Readiness Check (${count}/4):\n${pickedText || '- Just exploring'}\n\nI would love to discuss a website for my business.`;

  return (
    <section className="border-t border-[var(--cf-border)] bg-[var(--cf-bg-deep)] px-3.5 py-10 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise className="grid gap-6 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-4 sm:gap-10 sm:rounded-3xl sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-12">
          <div>
            <SectionHeading
              eyebrow={t.readiness.eyebrow}
              title={t.readiness.title}
              subtitle={t.readiness.sub}
            />

            <div className="mt-5 space-y-2 sm:mt-8 sm:space-y-3">
              {t.readiness.options.map((opt, idx) => {
                const active = selected.includes(idx);
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(idx)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left text-sm transition-[transform,border-color,background-color,color] duration-150 active:scale-[0.985] sm:gap-3.5 sm:rounded-2xl sm:p-4 sm:text-base ${
                      active
                        ? 'border-[var(--cf-lime)] bg-[rgba(161,225,73,0.1)] text-[var(--cf-ink)]'
                        : 'border-[var(--cf-border)] bg-[var(--cf-surface)] text-[var(--cf-ink-soft)] hover:border-[var(--cf-border-strong)]'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        active
                          ? 'border-[var(--cf-lime)] bg-[var(--cf-lime)] text-[#070b0d]'
                          : 'border-[var(--cf-border-strong)] bg-black/30'
                      }`}
                    >
                      {active && <Check className="h-4 w-4" aria-hidden="true" />}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[rgba(161,225,73,0.3)] bg-[#0b1216] p-4 sm:gap-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
                <span className="text-[var(--cf-lime)]">{t.readiness.resultLabel}</span>
                <span className="text-[var(--cf-ink-muted)]">{t.readiness.matchedLabel.replace('{count}', String(count))}</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--cf-surface)]">
                <div
                  className="h-full origin-left rounded-full bg-[var(--cf-gradient-green)] transition-transform duration-300"
                  style={{ transform: `scaleX(${Math.max(0.08, count / 4)})` }}
                />
              </div>
              <p className="mt-5 text-base leading-relaxed text-[var(--cf-ink)]">
                {recommendation}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={buildTelegramLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--cf-lime)] px-5 py-3 text-sm font-bold text-[#070b0d] transition-transform duration-150 active:scale-[0.97] hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.readiness.sendBtn}</span>
              </a>
              <p className="text-center text-xs text-[var(--cf-ink-muted)]">{t.readiness.ctaNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
