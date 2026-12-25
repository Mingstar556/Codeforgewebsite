export const SITE = {
  brand: 'CodeForge',
  wordmark: 'CODEFORGE',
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

export function buildTelegramLink(message: string): string {
  return `${SITE.contact.telegramUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoLink(subject: string, body: string): string {
  return `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
