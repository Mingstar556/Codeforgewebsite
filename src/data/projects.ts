export type Lang = 'en' | 'km';

export interface BiText {
  en: string;
  km: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  category: 'ecommerce' | 'food' | 'portfolio' | 'studio';
  categoryLabel: BiText;
  title: string;
  subtitle: BiText;
  summary: BiText;
  previewImage: string;
  mobileImage: string;
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
  accentSoft: string;
  badge: BiText;
  stack: string[];
  challenge: BiText;
  solution: BiText;
  impact: BiText[];
  deliverables: BiText[];
  metrics: { label: BiText; value: string }[];
  phoneScreen: {
    brand: string;
    heroTitle: string;
    heroTag: string;
    cards: { title: string; meta: string; tag: string }[];
    cta: string;
    orderPing: string;
  };
  desktopPreview: {
    nav: string[];
    headline: string;
    subline: string;
    cta: string;
    stats: { label: string; value: string }[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'anajak-dev',
    index: '01',
    category: 'studio',
    categoryLabel: { en: 'Studio / AI Web', km: 'Studio / AI Web' },
    title: 'AnajakDev',
    subtitle: {
      en: 'Video & Media Studio Web App',
      km: 'Video & Media Studio Web Application',
    },
    summary: {
      en: 'A dark, high-motion multi-chapter studio experience featuring kinetic typography, scroll-scrubbed chapters, SVG scroll spine, and media generation tools.',
      km: 'Studio Website Theme ខ្មៅទំនើប មាន Motion ខ្ពស់, Scroll Chapters, Kinetic Typography, SVG Scroll Spine និង Tool បង្កើត Media។',
    },
    previewImage: '/projects/anajak-dev.webp',
    mobileImage: '/projects/anajak-dev-mobile.webp',
    liveUrl: 'https://anajak-dev.vercel.app/',
    repoUrl: 'https://github.com/Mingstar556/AnajakDev',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project' },
    stack: ['React 19', 'Vite', 'GSAP ScrollTrigger', 'Tailwind CSS v4'],
    challenge: {
      en: 'Creative media tools often look flat and technical. The goal was to make the entire landing journey feel cinematic while keeping controls fast and clear.',
      km: 'Website ផ្នែក Media ភាគច្រើនមើលទៅស្ងួត។ គោលដៅគឺធ្វើឲ្យ Landing Page មានអារម្មណ៍ Cinematic តែនៅតែដើរលឿន និងងាយប្រើ។',
    },
    solution: {
      en: 'Architected 14 scroll-choreographed chapters with a continuous SVG scroll spine, velocity-skewed kinetic headlines, moving aurora sky, and crisp studio navigation.',
      km: 'រចនា 14 Scroll Chapters មាន SVG Scroll Spine, Kinetic Headlines, Moving Aurora Background និង Navigation ស្អាតច្បាស់។',
    },
    impact: [
      { en: 'Showcases complex browser media workflows in a memorable story format', km: 'បង្ហាញមុខងារស្មុគស្មាញឲ្យក្លាយជា Story ដែលងាយយល់ និងទាក់ទាញ' },
      { en: 'Continuous scroll progress and kinetic type reward exploration', km: 'Scroll Motion ជំរុញឲ្យ Visitor Scroll មើលរហូតដល់ចុងទំព័រ' },
      { en: 'Lazy-loaded chapter splits keep initial loading quick', km: 'Lazy-loaded Chapters ជួយឲ្យ Page ដំបូង Load លឿន' },
    ],
    deliverables: [
      { en: '14-Chapter Scroll Choreography', km: '14-Chapter Scroll Choreography' },
      { en: 'Custom SVG Scroll Spine & Progress Bar', km: 'Custom SVG Scroll Spine & Progress Bar' },
      { en: 'Velocity-Steered Kinetic Typography', km: 'Velocity-Steered Kinetic Typography' },
      { en: 'Interactive Media Studio UI', km: 'Interactive Media Studio UI' },
    ],
    metrics: [
      { label: { en: 'Architecture', km: 'Architecture' }, value: '14 Ch.' },
      { label: { en: 'Motion Engine', km: 'Motion Engine' }, value: 'GSAP' },
      { label: { en: 'Theme', km: 'Theme' }, value: 'Obsidian' },
    ],
    phoneScreen: {
      brand: 'ANAJAK.DEV',
      heroTitle: 'Motion Studio',
      heroTag: 'LIVE WEB APP',
      cards: [
        { title: 'Text to Video', meta: '16:9 · 9:16 · 1:1', tag: 'NEW' },
        { title: 'Photo to Motion', meta: 'Camera Rig Controls', tag: 'PRO' },
        { title: 'Voice Track Studio', meta: '48kHz Master Flow', tag: 'WAV' },
      ],
      cta: 'Explore Repo',
      orderPing: '14 scroll chapters · GSAP scrubbed',
    },
    desktopPreview: {
      nav: ['Studio', 'Video', 'Photo', 'Voice'],
      headline: 'CINEMATIC WEB CREATION',
      subline: 'Multi-chapter scroll choreography, ambient aurora background, and snappy tools.',
      cta: 'View Project',
      stats: [
        { label: 'Chapters', value: '14' },
        { label: 'Stack', value: 'React 19' },
        { label: 'Motion', value: 'GSAP' },
      ],
    },
  },
  {
    slug: 'somphea-reak',
    index: '02',
    category: 'ecommerce',
    categoryLabel: { en: 'E-commerce', km: 'E-commerce' },
    title: 'Somphea Reak',
    subtitle: {
      en: 'Premium Modular Bracelets, Collectibles & Studio',
      km: 'Premium Studio · Bracelets, Lego & Collectibles',
    },
    summary: {
      en: 'A live Cambodian storefront (sompheareak.com) specializing in custom Italian modular bracelets, Lego sets, Minifigures, and exclusive collectibles with Telegram integration.',
      km: 'Website ផ្ទាល់នៅកម្ពុជា (sompheareak.com) លក់ Custom Italian Bracelets, Lego Sets, Minifigures និង Collectibles ជាមួយ Telegram Integration។',
    },
    previewImage: '/projects/sompheareak.webp',
    mobileImage: '/projects/sompheareak-mobile.webp',
    liveUrl: 'https://sompheareak.com',
    accent: '#26cf8c',
    accentSoft: 'rgba(38, 207, 140, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site' },
    stack: ['E-commerce UI', 'Custom Domain', 'Telegram Integration', 'Mobile-First'],
    challenge: {
      en: 'Collectors buying modular charms and limited collectibles need an inspiring, trustworthy catalog that feels premium and connects smoothly to Telegram.',
      km: 'Customer ទិញ Bracelets និង Collectibles ត្រូវការ Catalog ស្អាត មាន Trust ខ្ពស់ និងភ្ជាប់ទៅ Telegram បានរលូន។',
    },
    solution: {
      en: 'Launched a polished live brand storefront on its own domain with curated product collections, lucky draw highlights, and direct Telegram account flow.',
      km: 'Launch Live Storefront លើ Domain ផ្ទាល់ខ្លួន (`sompheareak.com`) មាន Collection ច្បាស់ Lucky Draw និង Telegram Flow ងាយប្រើ។',
    },
    impact: [
      { en: 'Elevates a niche collectible brand above typical social-only pages', km: 'លើកកម្រិត Brand ឲ្យមើលទៅ Premium ជាង Social Page ធម្មតា' },
      { en: 'Direct domain builds immediate confidence for first-time buyers', km: 'Domain ផ្ទាល់ខ្លួនបង្កើត Trust ភ្លាមៗសម្រាប់អ្នកទិញថ្មី' },
      { en: 'Telegram-ready workflow fits Cambodian shopping habits naturally', km: 'Telegram Workflow ស៊ីគ្នានឹងទម្លាប់ទិញទំនិញនៅកម្ពុជា' },
    ],
    deliverables: [
      { en: 'Custom Storefront Brand Experience', km: 'Custom Storefront Brand Experience' },
      { en: 'Collectible & Bracelet Showcase', km: 'Collectible & Bracelet Showcase' },
      { en: 'Telegram Integration Flow', km: 'Telegram Integration Flow' },
      { en: 'Live Domain Deployment', km: 'Live Domain Deployment' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status' }, value: 'Live' },
      { label: { en: 'Domain', km: 'Domain' }, value: '.com' },
      { label: { en: 'Channel', km: 'Channel' }, value: 'Telegram' },
    ],
    phoneScreen: {
      brand: 'SOMPHEA REAK',
      heroTitle: 'Premium Studio',
      heroTag: 'LIVE STORE',
      cards: [
        { title: 'Modular Bracelets', meta: 'Italian Custom Links', tag: 'HOT' },
        { title: 'Lego & Minifigures', meta: 'Collector Sets', tag: 'NEW' },
        { title: 'Lucky Draw Drops', meta: 'Exclusive Editions', tag: 'LIVE' },
      ],
      cta: 'Visit sompheareak.com',
      orderPing: 'Telegram connected · Fast inquiry',
    },
    desktopPreview: {
      nav: ['Bracelets', 'Lego', 'Collectibles', 'Lucky Draw'],
      headline: 'CURATED COLLECTIBLE STUDIO',
      subline: 'Custom Italian modular bracelets, Minifigures, and exclusive releases on a live domain.',
      cta: 'Visit Live Site',
      stats: [
        { label: 'Domain', value: 'sompheareak.com' },
        { label: 'Market', value: 'Cambodia' },
        { label: 'Integration', value: 'Telegram' },
      ],
    },
  },
  {
    slug: 'april-store',
    index: '03',
    category: 'ecommerce',
    categoryLabel: { en: 'E-commerce', km: 'E-commerce' },
    title: 'April Store',
    subtitle: {
      en: 'Minimalist Monochrome Men’s Tailored House',
      km: 'Minimalist Men’s Tailored Fashion E-commerce',
    },
    summary: {
      en: 'A refined menswear storefront for suits, tuxedos, Como silk ties, and Goodyear-welted loafers — crafted with Next.js, Tailwind CSS, GSAP, and Lenis smooth scroll.',
      km: 'Online Shop សម្លៀកបំពាក់បុរសទំនើប (Suits, Tuxedos, Ties, Loafers) — Build ដោយ Next.js, Tailwind CSS, GSAP និង Lenis Smooth Scroll។',
    },
    previewImage: '/projects/april-store.webp',
    mobileImage: '/projects/april-store-mobile.webp',
    liveUrl: 'https://april-store-eight.vercel.app/',
    repoUrl: 'https://github.com/Mingstar556/april-store',
    accent: '#0cc0ed',
    accentSoft: 'rgba(12, 192, 237, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project' },
    stack: ['Next.js', 'Tailwind CSS', 'GSAP', 'Lenis'],
    challenge: {
      en: 'Tailored menswear demands restraint, sharp photography, and quiet luxury — loud templates immediately lower perceived garment quality.',
      km: 'ហាង Suit និង Tuxedo ត្រូវការភាពស្ងប់ស្ងាត់ និង Luxury — Template រញ៉េរញ៉ៃធ្វើឲ្យ Brand ធ្លាក់តម្លៃ។',
    },
    solution: {
      en: 'Designed a calm monochrome lookbook pairing high-resolution editorial photography with silky Lenis scrolling and crisp product storytelling.',
      km: 'រចនា Monochrome Lookbook ស្អាត ដាក់រូបភាពច្បាស់ ជាមួយ Lenis Smooth Scroll និង Storytelling ទាក់ទាញ។',
    },
    impact: [
      { en: 'Editorial aesthetic positions garments as tailored craftsmanship', km: 'Style ស្អាតបែប Editorial ជួយឲ្យទំនិញមើលទៅថ្លៃ និងមានគុណភាព' },
      { en: 'Smooth scrolling turns catalog browsing into a boutique visit', km: 'Smooth Scroll ធ្វើឲ្យការមើលទំនិញដូចដើរចូល Boutique ផ្ទាល់' },
      { en: 'Mobile-friendly grid showcases full silhouettes cleanly', km: 'Grid សមនឹងទូរស័ព្ទ បង្ហាញឈុត Suits បានច្បាស់ល្អ' },
    ],
    deliverables: [
      { en: 'Monochrome Luxury UI/UX', km: 'Monochrome Luxury UI/UX' },
      { en: 'Editorial Product Photography Layout', km: 'Editorial Product Photography Layout' },
      { en: 'GSAP + Lenis Scroll Motion', km: 'GSAP + Lenis Scroll Motion' },
      { en: 'Responsive Storefront Architecture', km: 'Responsive Storefront Architecture' },
    ],
    metrics: [
      { label: { en: 'Framework', km: 'Framework' }, value: 'Next.js' },
      { label: { en: 'Scroll', km: 'Scroll' }, value: 'Lenis' },
      { label: { en: 'Aesthetic', km: 'Aesthetic' }, value: 'Luxury' },
    ],
    phoneScreen: {
      brand: 'APRIL',
      heroTitle: 'Tailored House',
      heroTag: 'MENSWEAR',
      cards: [
        { title: 'Ivory Tuxedo', meta: 'Evening Edit', tag: 'NEW' },
        { title: 'DB Business Suit', meta: 'Structured Fit', tag: 'CORE' },
        { title: 'Goodyear Loafer', meta: 'Hand-Finished', tag: 'EDIT' },
      ],
      cta: 'Browse Collection',
      orderPing: 'Smooth Lenis + GSAP choreography',
    },
    desktopPreview: {
      nav: ['Suits', 'Tuxedos', 'Accessories', 'Shoes'],
      headline: 'MODERN TAILORED MENSWEAR',
      subline: 'Monochrome boutique storefront powered by Next.js, GSAP, and Lenis.',
      cta: 'Explore Lookbook',
      stats: [
        { label: 'Motion', value: 'GSAP + Lenis' },
        { label: 'Style', value: 'Minimalist' },
        { label: 'Build', value: 'Next.js' },
      ],
    },
  },
  {
    slug: 'star-coffee',
    index: '04',
    category: 'food',
    categoryLabel: { en: 'Food & Cafe', km: 'Food & Cafe' },
    title: 'Star Coffee',
    subtitle: {
      en: 'Artisanal Roasters, Interactive Menu & Live Cart',
      km: 'Specialty Coffee · Interactive Menu & Cart',
    },
    summary: {
      en: 'A specialty coffee house web application with an interactive menu, responsive cart, live order checkout flow, and warm artisanal branding built with Next.js and GSAP.',
      km: 'Web Application សម្រាប់ហាងកាហ្វេ មាន Interactive Menu, Responsive Cart, Checkout Flow និង Brand Feel កក់ក្តៅ Build ដោយ Next.js និង GSAP។',
    },
    previewImage: '/projects/star-coffee.webp',
    mobileImage: '/projects/star-coffee-mobile.webp',
    liveUrl: 'https://mingstar556.github.io/StarCOffee/',
    repoUrl: 'https://github.com/Mingstar556/StarCOffee',
    accent: '#29ce8e',
    accentSoft: 'rgba(41, 206, 142, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project' },
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    challenge: {
      en: 'Static PDF coffee menus make phones pinch-zoom and frustrate customers who want to customize and order quickly.',
      km: 'Menu PDF ធ្វើឲ្យ Customer ពិបាក Zoom លើទូរស័ព្ទ និងយឺតពេលចង់ជ្រើសភេសជ្ជៈ Order។',
    },
    solution: {
      en: 'Built a dedicated digital menu, responsive cart, REST API order flow, and contact page tailored for smooth cafe discovery on mobile and desktop.',
      km: 'បង្កើត Digital Menu ពេញលេញ Responsive Cart, Checkout Flow និង Contact Page ងាយស្រួលប្រើទាំង Phone និង Desktop។',
    },
    impact: [
      { en: 'Customers browse drinks, filter favorites, and order with zero PDF zoom', km: 'Customer មើលភេសជ្ជៈ និង Order បានភ្លាម មិនបាច់ Zoom PDF' },
      { en: 'Artisanal visual tone makes the coffee brand memorable online', km: 'Visual Style ស្អាតកក់ក្តៅ ធ្វើឲ្យ Brand ហាងកាហ្វេគួរឲ្យចងចាំ' },
      { en: 'Clean modular Next.js structure scales easily to more branches', km: 'Structure ស្អាត ងាយបន្ថែមមុខងារ ឬសាខាថ្មីពេលក្រោយ' },
    ],
    deliverables: [
      { en: 'Interactive Cafe Menu & Cart', km: 'Interactive Cafe Menu & Cart' },
      { en: 'Responsive Order Checkout Flow', km: 'Responsive Order Checkout Flow' },
      { en: 'Artisanal Brand Direction', km: 'Artisanal Brand Direction' },
      { en: 'GSAP Entrance Animations', km: 'GSAP Entrance Animations' },
    ],
    metrics: [
      { label: { en: 'Stack', km: 'Stack' }, value: 'Next.js 14' },
      { label: { en: 'Feature', km: 'Feature' }, value: 'Live Cart' },
      { label: { en: 'Mobile', km: 'Mobile' }, value: '100%' },
    ],
    phoneScreen: {
      brand: 'STAR COFFEE',
      heroTitle: 'Artisanal Brews',
      heroTag: 'ORDER ONLINE',
      cards: [
        { title: 'Signature Espresso', meta: 'Roasted Small-Batch', tag: 'BEST' },
        { title: 'Iced Caramel Latte', meta: 'Smooth & Chilled', tag: 'HOT' },
        { title: 'Fresh Bakery Pair', meta: 'Baked Daily', tag: 'NEW' },
      ],
      cta: 'Open Cart',
      orderPing: 'Interactive menu + live checkout',
    },
    desktopPreview: {
      nav: ['Home', 'Menu', 'Cart', 'Contact'],
      headline: 'ARTISANAL ROASTERS & BREWS',
      subline: 'Interactive coffee menu, responsive shopping cart, and warm cafe storytelling.',
      cta: 'View Menu',
      stats: [
        { label: 'App', value: 'Next.js 14' },
        { label: 'Motion', value: 'GSAP' },
        { label: 'Cart', value: 'Built-in' },
      ],
    },
  },
  {
    slug: 'ming-portfolio',
    index: '05',
    category: 'portfolio',
    categoryLabel: { en: 'Portfolio', km: 'Portfolio' },
    title: 'Ming Portfolio',
    subtitle: {
      en: 'Personal Creative Developer & Motion Showcase',
      km: 'Personal Portfolio & Motion Showcase',
    },
    summary: {
      en: 'A personal portfolio engineered with Next.js, TypeScript, GSAP, and Lenis — showcasing live builds, creative motion, and personality-driven design.',
      km: 'Personal Portfolio Build ដោយ Next.js, TypeScript, GSAP និង Lenis — បង្ហាញ Real Projects, Creative Motion និង Identity ច្បាស់។',
    },
    previewImage: '/projects/ming-portfolio.webp',
    mobileImage: '/projects/ming-portfolio-mobile.webp',
    liveUrl: 'https://www.mingstar.site',
    repoUrl: 'https://github.com/Mingstar556/MingPortfolilo',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project' },
    stack: ['Next.js', 'TypeScript', 'GSAP', 'Lenis'],
    challenge: {
      en: 'Generic resume templates fail to prove frontend craft or visual taste to prospective clients.',
      km: 'Template CV ធម្មតាមិនអាចបង្ហាញជំនាញ Frontend និង Taste ផ្នែក Design ទៅ Client បានទេ។',
    },
    solution: {
      en: 'Built a bold editorial showcase featuring real project imagery, custom cutout portraits, playful interactive polish, and smooth scroll choreography.',
      km: 'បង្កើត Showcase ទាក់ទាញមាន Real Project Photos, Custom Cutout Portrait និង Scroll Motion រលូន។',
    },
    impact: [
      { en: 'Proves real design and animation ability immediately on load', km: 'បញ្ជាក់សមត្ថភាព Design និង Animation ភ្លាមពេលបើកទំព័រ' },
      { en: 'Centralizes all live work in one memorable shareable link', km: 'ប្រមូល Real Projects ទាំងអស់ក្នុង Link តែមួយងាយផ្ញើឲ្យ Client' },
      { en: 'Designed to stay fast across phone and desktop browsers', km: 'Design ឲ្យដើរលឿនទាំងលើទូរស័ព្ទ និង Desktop' },
    ],
    deliverables: [
      { en: 'Personal Brand & Visual System', km: 'Personal Brand & Visual System' },
      { en: 'Curated Project Gallery', km: 'Curated Project Gallery' },
      { en: 'GSAP + Lenis Scroll Feel', km: 'GSAP + Lenis Scroll Feel' },
      { en: 'Optimized WebP Asset Pipeline', km: 'Optimized WebP Asset Pipeline' },
    ],
    metrics: [
      { label: { en: 'Core', km: 'Core' }, value: 'Next.js' },
      { label: { en: 'Scroll', km: 'Scroll' }, value: 'Lenis' },
      { label: { en: 'Motion', km: 'Motion' }, value: 'GSAP' },
    ],
    phoneScreen: {
      brand: 'MING',
      heroTitle: 'Creative Dev',
      heroTag: 'PORTFOLIO',
      cards: [
        { title: 'AnajakDev', meta: 'Motion Studio Web App', tag: 'NEW' },
        { title: 'April Store', meta: 'Tailored E-commerce', tag: 'PRO' },
        { title: 'Somphea Reak', meta: 'Live .com Store', tag: 'LIVE' },
      ],
      cta: 'View All Builds',
      orderPing: 'Personal portfolio · Real projects',
    },
    desktopPreview: {
      nav: ['Work', 'About', 'Stack', 'Contact'],
      headline: 'DESIGNED TO STAND OUT',
      subline: 'Real shipped projects, GSAP motion craft, and direct freelance contact.',
      cta: 'Open Portfolio',
      stats: [
        { label: 'Language', value: 'TypeScript' },
        { label: 'Motion', value: 'GSAP' },
        { label: 'Assets', value: 'WebP' },
      ],
    },
  },
  {
    slug: 'june-my-star',
    index: '06',
    category: 'portfolio',
    categoryLabel: { en: 'Creator / Link Hub', km: 'Creator / Brand' },
    title: 'June My Star',
    subtitle: {
      en: 'Personal Creator & Social Campaign Showcase',
      km: 'Personal Creator & Social Brand Showcase',
    },
    summary: {
      en: 'A sleek React + TypeScript creator showcase unifying portfolio media, campaign visuals, and direct Telegram, Instagram, Facebook, and TikTok contact.',
      km: 'Creator Showcase Build ដោយ React + TypeScript រួមបញ្ចូល Media, Campaign Visuals និង Link ទាក់ទង Telegram, Instagram, Facebook, TikTok។',
    },
    previewImage: '/projects/june-my-star.webp',
    mobileImage: '/projects/june-my-star-mobile.webp',
    liveUrl: 'https://www.june.site',
    repoUrl: 'https://github.com/Mingstar556/June-my-star',
    accent: '#0cc0ed',
    accentSoft: 'rgba(12, 192, 237, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project' },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    challenge: {
      en: 'Creators and talent lose brand inquiries when links, media kits, and social contacts live scattered across four apps.',
      km: 'Creator បាត់បង់ការងារ Sponsor ពេល Link រូបភាព និង Contact រាយប៉ាយពេញ 4 Apps ផ្សេងគ្នា។',
    },
    solution: {
      en: 'Unified every social channel (Telegram, Instagram, Facebook, TikTok) and campaign photo set into a fast, mobile-first Vite + React hub.',
      km: 'ប្រមូល Social Channels ទាំងអស់ និង Campaign Photos ចូលក្នុង Website លឿន និង Mobile-First តែមួយ។',
    },
    impact: [
      { en: 'Brands evaluate style and reach directly from one polished link', km: 'Brand ងាយមើល Style និងទំនាក់ទំនងការងារពី Link តែមួយ' },
      { en: 'Built fast with Vite for instant opening from TikTok / IG bios', km: 'Load លឿនភ្លាមៗពេលចុចចេញពី TikTok / Instagram Bio' },
      { en: 'Clean visual hierarchy keeps portrait photography front and center', km: 'Layout ស្អាត ផ្តោតលើរូបភាព និង Brand Identity ផ្ទាល់' },
    ],
    deliverables: [
      { en: 'Mobile-First Creator Showcase', km: 'Mobile-First Creator Showcase' },
      { en: 'Campaign Visual Gallery', km: 'Campaign Visual Gallery' },
      { en: 'Unified Social Contact Hub', km: 'Unified Social Contact Hub' },
      { en: 'Fast Static Vite Build', km: 'Fast Static Vite Build' },
    ],
    metrics: [
      { label: { en: 'Build', km: 'Build' }, value: 'Vite + TS' },
      { label: { en: 'Channels', km: 'Channels' }, value: '4 Socials' },
      { label: { en: 'Focus', km: 'Focus' }, value: 'Bio Hub' },
    ],
    phoneScreen: {
      brand: 'JUNE',
      heroTitle: 'Creator Hub',
      heroTag: 'FOR WORK',
      cards: [
        { title: 'Telegram', meta: 'Direct Brand Inquiries', tag: 'CHAT' },
        { title: 'Instagram & TikTok', meta: 'Campaign Media', tag: 'FEED' },
        { title: 'Facebook Page', meta: 'Updates & Collabs', tag: 'LIVE' },
      ],
      cta: 'Contact for Work',
      orderPing: 'Instant bio link · Fast Vite build',
    },
    desktopPreview: {
      nav: ['Profile', 'Media', 'Campaigns', 'Contact'],
      headline: 'BUILT FOR BRAND COLLABS',
      subline: 'Fast creator showcase uniting campaign visuals and direct social channels.',
      cta: 'View Showcase',
      stats: [
        { label: 'Engine', value: 'Vite + React' },
        { label: 'Focus', value: 'Mobile Bio' },
        { label: 'Socials', value: '4 Linked' },
      ],
    },
  },
  {
    slug: 'star-bakery',
    index: '07',
    category: 'food',
    categoryLabel: { en: 'Food & Bakery', km: 'Food & Bakery' },
    title: 'Star Bakery',
    subtitle: {
      en: 'Artisan Boulangerie & Online Bakery Storefront',
      km: 'Artisan Bakery & Online Menu Showcase',
    },
    summary: {
      en: 'A refined bakery web experience (starbakery-wheat.vercel.app) showcasing sourdough loaves, viennoiserie, and daily bake highlights tailored for smooth phone browsing.',
      km: 'Bakery Website ស្អាតទំនើប (starbakery-wheat.vercel.app) បង្ហាញនំប៉័ង Sourdough, Viennoiserie និង Fresh Bakes រចនាឲ្យងាយមើលលើ Phone។',
    },
    previewImage: '/projects/star-bakery.webp',
    mobileImage: '/projects/star-bakery-mobile.webp',
    liveUrl: 'https://starbakery-wheat.vercel.app/',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site' },
    stack: ['Next.js', 'Tailwind CSS', 'Motion UI', 'Vercel'],
    challenge: {
      en: 'Artisan bakeries struggle to express craft, warm freshness, and daily bake schedules through cluttered social media posts.',
      km: 'ហាងនំប៉័ងពិបាកបង្ហាញភាពផ្ចិតផ្ចង់ និងកាលវិភាគដុតនំប្រចាំថ្ងៃតាម Social Media Post រញ៉េរញ៉ៃ។',
    },
    solution: {
      en: 'Created an elegant editorial bakery storefront highlighting heritage baking, morning batches, and crisp mobile-first navigation deployed on Vercel.',
      km: 'រចនា Storefront ស្អាតបែប Editorial បង្ហាញគុណភាពនំ និងម៉ោងដុតនំប្រចាំថ្ងៃ ជាមួយ Mobile-First Navigation លើ Vercel។',
    },
    impact: [
      { en: 'Elevates brand perception from casual shop to boutique boulangerie', km: 'លើកកម្រិត Brand ឲ្យមើលទៅដូច Boutique Bakery ពិតប្រាកដ' },
      { en: 'Fast Vercel hosting opens instantly from QR codes or Instagram bio', km: 'Load លឿនលើ Vercel បើកភ្លាមពី QR Code ឬ Bio Link' },
      { en: 'Clear menu sections let customers browse morning batches effortlessly', km: 'Category ច្បាស់ ជួយឲ្យ Customer ជ្រើសនំពេលព្រឹកបានងាយ' },
    ],
    deliverables: [
      { en: 'Editorial Bakery UI/UX', km: 'Editorial Bakery UI/UX' },
      { en: 'Mobile-First Menu & Highlights', km: 'Mobile-First Menu & Highlights' },
      { en: 'Vercel Live Hosting', km: 'Vercel Live Hosting' },
      { en: 'Smooth Entrance Motion', km: 'Smooth Entrance Motion' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status' }, value: 'Live' },
      { label: { en: 'Host', km: 'Host' }, value: 'Vercel' },
      { label: { en: 'Mobile', km: 'Mobile' }, value: '100%' },
    ],
    phoneScreen: {
      brand: 'STAR BAKERY',
      heroTitle: 'Daily Bake',
      heroTag: 'LIVE SITE',
      cards: [
        { title: 'Wild Sourdough', meta: 'Stone Hearth Loaf', tag: 'FRESH' },
        { title: 'Butter Viennoiserie', meta: 'Slow Ferment', tag: 'HOT' },
        { title: 'Private Commissions', meta: 'Custom Orders', tag: 'OPEN' },
      ],
      cta: 'Visit Star Bakery',
      orderPing: 'Live on starbakery-wheat.vercel.app',
    },
    desktopPreview: {
      nav: ['Story', 'Menu', 'Hours', 'Order'],
      headline: 'ARTISAN BOULANGERIE',
      subline: 'Stoneground grains, slow fermentation, and an editorial online bakery experience.',
      cta: 'Visit Live Site',
      stats: [
        { label: 'Status', value: 'Live' },
        { label: 'Host', value: 'Vercel' },
        { label: 'Style', value: 'Editorial' },
      ],
    },
  },
  {
    slug: 'visibility-studio',
    index: '08',
    category: 'studio',
    categoryLabel: { en: 'Studio / Media', km: 'Studio / Media' },
    title: 'Visibility Studio',
    subtitle: {
      en: 'Photography & Cinematic Videography Studio',
      km: 'Photography & Videography Studio Website',
    },
    summary: {
      en: 'A dark-themed production studio website (studio-template-inky.vercel.app) showcasing a cyclorama soundstage, strobe lighting, and bespoke creative sets.',
      km: 'Studio Website Theme ខ្មៅទំនើប (studio-template-inky.vercel.app) បង្ហាញ Cyclorama Soundstage, Strobe Lighting និង Creative Production Sets។',
    },
    previewImage: '/projects/studio-template.webp',
    mobileImage: '/projects/studio-template-mobile.webp',
    liveUrl: 'https://studio-template-inky.vercel.app/',
    accent: '#26cf8c',
    accentSoft: 'rgba(38, 207, 140, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site' },
    stack: ['React', 'Tailwind CSS', 'Motion UI', 'Vercel'],
    challenge: {
      en: 'Photography and video studios need a site that feels as atmospheric and intentional as their lighting rigs, while making booking inquiries effortless.',
      km: 'Studio ថតរូប និងវីដេអូ ត្រូវការ Website ដែលមានអារម្មណ៍ Cinematic ដូច Studio ផ្ទាល់ ហើយងាយស្រួលឲ្យភ្ញៀវទាក់ទង Book។',
    },
    solution: {
      en: 'Built a moody editorial studio showcase highlighting sculptural light, stage equipment, and clean dark typography deployed live on Vercel.',
      km: 'រចនា Studio Showcase Theme ខ្មៅ ផ្តោតលើពន្លឺ ឧបករណ៍ Soundstage និង Typography ស្អាតច្បាស់ Deploy លើ Vercel។',
    },
    impact: [
      { en: 'Immediately communicates high-end studio atmosphere on first load', km: 'បង្ហាញកម្រិត Studio Professional ភ្លាមពេលបើកទំព័រ' },
      { en: 'Mobile-ready showcase lets clients browse sets directly from phones', km: 'Mobile-Ready ងាយស្រួលឲ្យ Client មើល Set ផ្សេងៗពីទូរស័ព្ទ' },
      { en: 'Fast Vercel hosting keeps visual media crisp and responsive', km: 'Vercel Hosting ជួយឲ្យ Load លឿន និងរលូន' },
    ],
    deliverables: [
      { en: 'Dark Editorial Studio UI/UX', km: 'Dark Editorial Studio UI/UX' },
      { en: 'Soundstage & Equipment Showcase', km: 'Soundstage & Equipment Showcase' },
      { en: 'Responsive Phone & Desktop Build', km: 'Responsive Phone & Desktop Build' },
      { en: 'Vercel Live Deployment', km: 'Vercel Live Deployment' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status' }, value: 'Live' },
      { label: { en: 'Host', km: 'Host' }, value: 'Vercel' },
      { label: { en: 'Theme', km: 'Theme' }, value: 'Dark Studio' },
    ],
    phoneScreen: {
      brand: 'VISIBILITY',
      heroTitle: 'Sculptural Light',
      heroTag: 'LIVE STUDIO',
      cards: [
        { title: 'Cyclorama Stage', meta: 'Full Production Ready', tag: 'STAGE' },
        { title: 'Strobe Lighting', meta: 'Pro Studio Systems', tag: 'LIGHT' },
        { title: 'Creative Sets', meta: 'Bespoke Production', tag: 'SETS' },
      ],
      cta: 'Visit Visibility Studio',
      orderPing: 'Live on studio-template-inky.vercel.app',
    },
    desktopPreview: {
      nav: ['Studio', 'Sets', 'Gear', 'Book'],
      headline: 'WHERE LIGHT MEETS SCULPTURAL FORM',
      subline: 'Premier dark-themed photography and cinematic videography studio.',
      cta: 'Visit Live Site',
      stats: [
        { label: 'Status', value: 'Live' },
        { label: 'Host', value: 'Vercel' },
        { label: 'Style', value: 'Editorial' },
      ],
    },
  },
];
