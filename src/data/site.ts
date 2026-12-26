export const SITE = {
  brand: 'CodeForge',
  wordmark: 'CODEFORGE',
  url: 'https://codeforgestar.site',
  tagline: {
    en: 'Fast. Modern. Built to Scale.',
    km: 'Fast. Modern. Built to Scale.',
  },
  contact: {
    email: 'codeforgestar@gmail.com',
    telegramHandle: '@Mingstar01',
    telegramUrl: 'https://t.me/Mingstar01',
    phoneDisplay: '060 206 666',
    phoneHref: 'tel:+85560206666',
    facebookName: 'Code forge',
    facebookUrl: 'https://www.facebook.com/search/top?q=Codeforge',
  },
  skills: [
    {
      group: 'Design & UX',
      items: ['UI/UX Design', 'Mobile-First Layouts', 'Brand Systems', 'Motion Direction'],
    },
    {
      group: 'Frontend Engineering',
      items: ['React & TypeScript', 'Tailwind CSS', 'GSAP Scroll Motion', 'Performance Tuning'],
    },
    {
      group: 'Business Storefronts',
      items: ['E-commerce Flows', 'Telegram Order Handoff', 'SEO Foundations', 'Bilingual EN / KH'],
    },
    {
      group: 'Launch & Care',
      items: ['Managed Hosting Setup', 'Domain & SSL', '2-Month Warranty', 'Ongoing Care Package'],
    },
  ],
} as const;

function sanitizeUriText(value: string, maxLen: number): string {
  // Strip ASCII control chars except newline/tab and cap length before URL-encoding.
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, maxLen);
}

export function buildTelegramLink(message: string): string {
  return `${SITE.contact.telegramUrl}?text=${encodeURIComponent(sanitizeUriText(message, 1500))}`;
}

export function buildMailtoLink(subject: string, body: string): string {
  return `mailto:${SITE.contact.email}?subject=${encodeURIComponent(sanitizeUriText(subject, 200))}&body=${encodeURIComponent(sanitizeUriText(body, 1500))}`;
}
