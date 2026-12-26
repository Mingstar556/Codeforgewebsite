export type Lang = 'en' | 'km' | 'cn';

export interface BiText {
  en: string;
  km: string;
  cn: string;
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
    categoryLabel: { en: 'Studio / AI Web', km: 'Studio / AI Web', cn: '工作室 / AI 应用' },
    title: 'AnajakDev',
    subtitle: {
      en: 'Video & Media Studio Web App',
      km: 'Video & Media Studio Web Application',
      cn: '视频与媒体工作室 Web 应用',
    },
    summary: {
      en: 'A dark, high-motion multi-chapter studio experience featuring kinetic typography, scroll-scrubbed chapters, SVG scroll spine, and media generation tools.',
      km: 'Studio Website Theme ខ្មៅទំនើប មាន Motion ខ្ពស់, Scroll Chapters, Kinetic Typography, SVG Scroll Spine និង Tool បង្កើត Media។',
      cn: '暗色高动效多章节工作室体验，融合动态字体、滚动驱动章节、SVG 滚动进度脊线与媒体生成工具。',
    },
    previewImage: '/projects/anajak-dev.webp',
    mobileImage: '/projects/anajak-dev-mobile.webp',
    liveUrl: 'https://anajak-dev.vercel.app/',
    repoUrl: 'https://github.com/Mingstar556/AnajakDev',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project', cn: '已上线项目' },
    stack: ['React 19', 'Vite', 'GSAP ScrollTrigger', 'Tailwind CSS v4'],
    challenge: {
      en: 'Creative media tools often look flat and technical. The goal was to make the entire landing journey feel cinematic while keeping controls fast and clear.',
      km: 'Website ផ្នែក Media ភាគច្រើនមើលទៅស្ងួត។ គោលដៅគឺធ្វើឲ្យ Landing Page មានអារម្មណ៍ Cinematic តែនៅតែដើរលឿន និងងាយប្រើ។',
      cn: '创意媒体工具页面往往显得平淡且偏技术感。目标是让整条访问旅程充满电影质感，同时保持操作轻快直观。',
    },
    solution: {
      en: 'Architected 14 scroll-choreographed chapters with a continuous SVG scroll spine, velocity-skewed kinetic headlines, moving aurora sky, and crisp studio navigation.',
      km: 'រចនា 14 Scroll Chapters មាន SVG Scroll Spine, Kinetic Headlines, Moving Aurora Background និង Navigation ស្អាតច្បាស់។',
      cn: '构建 14 个滚动编排章节，搭配连续 SVG 进度脊线、随速度倾斜的动态标题、流动极光背景与清晰导航。',
    },
    impact: [
      {
        en: 'Showcases complex browser media workflows in a memorable story format',
        km: 'បង្ហាញមុខងារស្មុគស្មាញឲ្យក្លាយជា Story ដែលងាយយល់ និងទាក់ទាញ',
        cn: '以令人印象深刻的叙事形式呈现复杂的浏览器媒体工作流',
      },
      {
        en: 'Continuous scroll progress and kinetic type reward exploration',
        km: 'Scroll Motion ជំរុញឲ្យ Visitor Scroll មើលរហូតដល់ចុងទំព័រ',
        cn: '连续滚动进度与动态字体持续引导访客探索完整页面',
      },
      {
        en: 'Lazy-loaded chapter splits keep initial loading quick',
        km: 'Lazy-loaded Chapters ជួយឲ្យ Page ដំបូង Load លឿន',
        cn: '章节懒加载拆分确保首屏打开速度轻快',
      },
    ],
    deliverables: [
      { en: '14-Chapter Scroll Choreography', km: '14-Chapter Scroll Choreography', cn: '14 章节滚动动效编排' },
      { en: 'Custom SVG Scroll Spine & Progress Bar', km: 'Custom SVG Scroll Spine & Progress Bar', cn: '定制 SVG 滚动脊线与进度条' },
      { en: 'Velocity-Steered Kinetic Typography', km: 'Velocity-Steered Kinetic Typography', cn: '速度感应动态字体排版' },
      { en: 'Interactive Media Studio UI', km: 'Interactive Media Studio UI', cn: '交互式媒体工作室界面' },
    ],
    metrics: [
      { label: { en: 'Architecture', km: 'Architecture', cn: '架构' }, value: '14 Ch.' },
      { label: { en: 'Motion Engine', km: 'Motion Engine', cn: '动效引擎' }, value: 'GSAP' },
      { label: { en: 'Theme', km: 'Theme', cn: '主题' }, value: 'Obsidian' },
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
    categoryLabel: { en: 'E-commerce', km: 'E-commerce', cn: '电商零售' },
    title: 'Somphea Reak',
    subtitle: {
      en: 'Premium Modular Bracelets, Collectibles & Studio',
      km: 'Premium Studio · Bracelets, Lego & Collectibles',
      cn: '高端模块化手链、潮玩收藏与工作室',
    },
    summary: {
      en: 'A live Cambodian storefront (sompheareak.com) specializing in custom Italian modular bracelets, Lego sets, Minifigures, and exclusive collectibles with Telegram integration.',
      km: 'Website ផ្ទាល់នៅកម្ពុជា (sompheareak.com) លក់ Custom Italian Bracelets, Lego Sets, Minifigures និង Collectibles ជាមួយ Telegram Integration។',
      cn: '已在柬埔寨正式上线的品牌官网（sompheareak.com），主营定制意式模块化手链、乐高套装、人仔与限定收藏品，并无缝接入 Telegram。',
    },
    previewImage: '/projects/sompheareak.webp',
    mobileImage: '/projects/sompheareak-mobile.webp',
    liveUrl: 'https://sompheareak.com',
    accent: '#26cf8c',
    accentSoft: 'rgba(38, 207, 140, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site', cn: '线上官网' },
    stack: ['E-commerce UI', 'Custom Domain', 'Telegram Integration', 'Mobile-First'],
    challenge: {
      en: 'Collectors buying modular charms and limited collectibles need an inspiring, trustworthy catalog that feels premium and connects smoothly to Telegram.',
      km: 'Customer ទិញ Bracelets និង Collectibles ត្រូវការ Catalog ស្អាត មាន Trust ខ្ពស់ និងភ្ជាប់ទៅ Telegram បានរលូន។',
      cn: '购买模块化饰品与限定收藏品的玩家，需要一个有质感、可信度高且能顺畅跳转 Telegram 咨询下单的商品目录。',
    },
    solution: {
      en: 'Launched a polished live brand storefront on its own domain with curated product collections, lucky draw highlights, and direct Telegram account flow.',
      km: 'Launch Live Storefront លើ Domain ផ្ទាល់ខ្លួន (sompheareak.com) មាន Collection ច្បាស់ Lucky Draw និង Telegram Flow ងាយប្រើ។',
      cn: '在独立域名上打造精致的品牌官网，整合精选系列、抽奖活动亮点与直连 Telegram 咨询流程。',
    },
    impact: [
      {
        en: 'Elevates a niche collectible brand above typical social-only pages',
        km: 'លើកកម្រិត Brand ឲ្យមើលទៅ Premium ជាង Social Page ធម្មតា',
        cn: '让小众收藏品牌形象远超普通社交媒体主页',
      },
      {
        en: 'Direct domain builds immediate confidence for first-time buyers',
        km: 'Domain ផ្ទាល់ខ្លួនបង្កើត Trust ភ្លាមៗសម្រាប់អ្នកទិញថ្មី',
        cn: '独立域名能立刻增强首次访客的购买信心',
      },
      {
        en: 'Telegram-ready workflow fits Cambodian shopping habits naturally',
        km: 'Telegram Workflow ស៊ីគ្នានឹងទម្លាប់ទិញទំនិញនៅកម្ពុជា',
        cn: 'Telegram 流程自然贴合本地买家的日常购物习惯',
      },
    ],
    deliverables: [
      { en: 'Custom Storefront Brand Experience', km: 'Custom Storefront Brand Experience', cn: '定制品牌电商体验' },
      { en: 'Collectible & Bracelet Showcase', km: 'Collectible & Bracelet Showcase', cn: '手链与收藏品展示专区' },
      { en: 'Telegram Integration Flow', km: 'Telegram Integration Flow', cn: 'Telegram 对接流程' },
      { en: 'Live Domain Deployment', km: 'Live Domain Deployment', cn: '独立域名上线部署' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status', cn: '状态' }, value: 'Live' },
      { label: { en: 'Domain', km: 'Domain', cn: '域名' }, value: '.com' },
      { label: { en: 'Channel', km: 'Channel', cn: '渠道' }, value: 'Telegram' },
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
    categoryLabel: { en: 'E-commerce', km: 'E-commerce', cn: '电商零售' },
    title: 'April Store',
    subtitle: {
      en: 'Minimalist Monochrome Men’s Tailored House',
      km: 'Minimalist Men’s Tailored Fashion E-commerce',
      cn: '极简黑白男士定制西装品牌官网',
    },
    summary: {
      en: 'A refined menswear storefront for suits, tuxedos, Como silk ties, and Goodyear-welted loafers — crafted with Next.js, Tailwind CSS, GSAP, and Lenis smooth scroll.',
      km: 'Online Shop សម្លៀកបំពាក់បុរសទំនើប (Suits, Tuxedos, Ties, Loafers) — Build ដោយ Next.js, Tailwind CSS, GSAP និង Lenis Smooth Scroll។',
      cn: '专注西装、礼服、科莫真丝领带与固特异乐福鞋的男装电商，基于 Next.js、Tailwind CSS、GSAP 与 Lenis 打造丝滑浏览体验。',
    },
    previewImage: '/projects/april-store.webp',
    mobileImage: '/projects/april-store-mobile.webp',
    liveUrl: 'https://april-store-eight.vercel.app/',
    repoUrl: 'https://github.com/Mingstar556/april-store',
    accent: '#0cc0ed',
    accentSoft: 'rgba(12, 192, 237, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project', cn: '已上线项目' },
    stack: ['Next.js', 'Tailwind CSS', 'GSAP', 'Lenis'],
    challenge: {
      en: 'Tailored menswear demands restraint, sharp photography, and quiet luxury — loud templates immediately lower perceived garment quality.',
      km: 'ហាង Suit និង Tuxedo ត្រូវការភាពស្ងប់ស្ងាត់ និង Luxury — Template រញ៉េរញ៉ៃធ្វើឲ្យ Brand ធ្លាក់តម្លៃ។',
      cn: '定制男装讲究克制、锐利影像与低调奢华——花哨的模板会立刻拉低成衣的质感印象。',
    },
    solution: {
      en: 'Designed a calm monochrome lookbook pairing high-resolution editorial photography with silky Lenis scrolling and crisp product storytelling.',
      km: 'រចនា Monochrome Lookbook ស្អាត ដាក់រូបភាពច្បាស់ ជាមួយ Lenis Smooth Scroll និង Storytelling ទាក់ទាញ។',
      cn: '设计沉稳的黑白画册式页面，将高清杂志感摄影与 Lenis 顺滑滚动及清晰商品叙事相结合。',
    },
    impact: [
      {
        en: 'Editorial aesthetic positions garments as tailored craftsmanship',
        km: 'Style ស្អាតបែប Editorial ជួយឲ្យទំនិញមើលទៅថ្លៃ និងមានគុណភាព',
        cn: '杂志级视觉美学凸显西装的剪裁工艺与高级定位',
      },
      {
        en: 'Smooth scrolling turns catalog browsing into a boutique visit',
        km: 'Smooth Scroll ធ្វើឲ្យការមើលទំនិញដូចដើរចូល Boutique ផ្ទាល់',
        cn: '顺滑滚动让浏览目录宛如走进线下精品店',
      },
      {
        en: 'Mobile-friendly grid showcases full silhouettes cleanly',
        km: 'Grid សមនឹងទូរស័ព្ទ បង្ហាញឈុត Suits បានច្បាស់ល្អ',
        cn: '移动友好网格完整清晰地呈现成衣廓形',
      },
    ],
    deliverables: [
      { en: 'Monochrome Luxury UI/UX', km: 'Monochrome Luxury UI/UX', cn: '黑白轻奢 UI/UX 设计' },
      { en: 'Editorial Product Photography Layout', km: 'Editorial Product Photography Layout', cn: '画册级商品摄影排版' },
      { en: 'GSAP + Lenis Scroll Motion', km: 'GSAP + Lenis Scroll Motion', cn: 'GSAP + Lenis 滚动动效' },
      { en: 'Responsive Storefront Architecture', km: 'Responsive Storefront Architecture', cn: '响应式电商页面架构' },
    ],
    metrics: [
      { label: { en: 'Framework', km: 'Framework', cn: '框架' }, value: 'Next.js' },
      { label: { en: 'Scroll', km: 'Scroll', cn: '滚动' }, value: 'Lenis' },
      { label: { en: 'Aesthetic', km: 'Aesthetic', cn: '风格' }, value: 'Luxury' },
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
    categoryLabel: { en: 'Food & Cafe', km: 'Food & Cafe', cn: '餐饮咖啡' },
    title: 'Star Coffee',
    subtitle: {
      en: 'Artisanal Roasters, Interactive Menu & Live Cart',
      km: 'Specialty Coffee · Interactive Menu & Cart',
      cn: '精品咖啡烘焙、交互式菜单与实时购物车',
    },
    summary: {
      en: 'A specialty coffee house web application with an interactive menu, responsive cart, live order checkout flow, and warm artisanal branding built with Next.js and GSAP.',
      km: 'Web Application សម្រាប់ហាងកាហ្វេ មាន Interactive Menu, Responsive Cart, Checkout Flow និង Brand Feel កក់ក្តៅ Build ដោយ Next.js និង GSAP។',
      cn: '基于 Next.js 与 GSAP 打造的精品咖啡馆应用，包含交互式菜单、响应式购物车、下单结账流程与温暖手作调性。',
    },
    previewImage: '/projects/star-coffee.webp',
    mobileImage: '/projects/star-coffee-mobile.webp',
    liveUrl: 'https://mingstar556.github.io/StarCOffee/',
    repoUrl: 'https://github.com/Mingstar556/StarCOffee',
    accent: '#29ce8e',
    accentSoft: 'rgba(41, 206, 142, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project', cn: '已上线项目' },
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    challenge: {
      en: 'Static PDF coffee menus make phones pinch-zoom and frustrate customers who want to customize and order quickly.',
      km: 'Menu PDF ធ្វើឲ្យ Customer ពិបាក Zoom លើទូរស័ព្ទ និងយឺតពេលចង់ជ្រើសភេសជ្ជៈ Order។',
      cn: '静态 PDF 菜单迫使手机顾客反复缩放查找，严重影响快捷点单体验。',
    },
    solution: {
      en: 'Built a dedicated digital menu, responsive cart, REST API order flow, and contact page tailored for smooth cafe discovery on mobile and desktop.',
      km: 'បង្កើត Digital Menu ពេញលេញ Responsive Cart, Checkout Flow និង Contact Page ងាយស្រួលប្រើទាំង Phone និង Desktop។',
      cn: '构建专属电子菜单、响应式购物车、REST API 下单流程与联系页面，兼顾手机与电脑端的流畅点单体验。',
    },
    impact: [
      {
        en: 'Customers browse drinks, filter favorites, and order with zero PDF zoom',
        km: 'Customer មើលភេសជ្ជៈ និង Order បានភ្លាម មិនបាច់ Zoom PDF',
        cn: '顾客可轻松浏览饮品、筛选心仪口味并下单，告别缩放 PDF',
      },
      {
        en: 'Artisanal visual tone makes the coffee brand memorable online',
        km: 'Visual Style ស្អាតកក់ក្តៅ ធ្វើឲ្យ Brand ហាងកាហ្វេគួរឲ្យចងចាំ',
        cn: '温暖的手作视觉调性让咖啡品牌在线上更具记忆点',
      },
      {
        en: 'Clean modular Next.js structure scales easily to more branches',
        km: 'Structure ស្អាត ងាយបន្ថែមមុខងារ ឬសាខាថ្មីពេលក្រោយ',
        cn: '整洁的模块化 Next.js 结构方便后续扩展更多门店',
      },
    ],
    deliverables: [
      { en: 'Interactive Cafe Menu & Cart', km: 'Interactive Cafe Menu & Cart', cn: '交互式咖啡菜单与购物车' },
      { en: 'Responsive Order Checkout Flow', km: 'Responsive Order Checkout Flow', cn: '响应式点单结账流程' },
      { en: 'Artisanal Brand Direction', km: 'Artisanal Brand Direction', cn: '手作咖啡品牌视觉方向' },
      { en: 'GSAP Entrance Animations', km: 'GSAP Entrance Animations', cn: 'GSAP 入场动效' },
    ],
    metrics: [
      { label: { en: 'Stack', km: 'Stack', cn: '技术栈' }, value: 'Next.js 14' },
      { label: { en: 'Feature', km: 'Feature', cn: '功能' }, value: 'Live Cart' },
      { label: { en: 'Mobile', km: 'Mobile', cn: '移动端' }, value: '100%' },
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
    categoryLabel: { en: 'Portfolio', km: 'Portfolio', cn: '作品集' },
    title: 'Ming Portfolio',
    subtitle: {
      en: 'Personal Creative Developer & Motion Showcase',
      km: 'Personal Portfolio & Motion Showcase',
      cn: '个人创意开发与动效作品集',
    },
    summary: {
      en: 'A personal portfolio engineered with Next.js, TypeScript, GSAP, and Lenis — showcasing live builds, creative motion, and personality-driven design.',
      km: 'Personal Portfolio Build ដោយ Next.js, TypeScript, GSAP និង Lenis — បង្ហាញ Real Projects, Creative Motion និង Identity ច្បាស់។',
      cn: '采用 Next.js、TypeScript、GSAP 与 Lenis 构建的个人作品集，集中展示真实上线项目、创意动效与个人设计风格。',
    },
    previewImage: '/projects/ming-portfolio.webp',
    mobileImage: '/projects/ming-portfolio-mobile.webp',
    liveUrl: 'https://www.mingstar.site',
    repoUrl: 'https://github.com/Mingstar556/MingPortfolilo',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project', cn: '已上线项目' },
    stack: ['Next.js', 'TypeScript', 'GSAP', 'Lenis'],
    challenge: {
      en: 'Generic resume templates fail to prove frontend craft or visual taste to prospective clients.',
      km: 'Template CV ធម្មតាមិនអាចបង្ហាញជំនាញ Frontend និង Taste ផ្នែក Design ទៅ Client បានទេ។',
      cn: '千篇一律的简历模板很难向潜在客户证明前端工程实力与视觉审美。',
    },
    solution: {
      en: 'Built a bold editorial showcase featuring real project imagery, custom cutout portraits, playful interactive polish, and smooth scroll choreography.',
      km: 'បង្កើត Showcase ទាក់ទាញមាន Real Project Photos, Custom Cutout Portrait និង Scroll Motion រលូន។',
      cn: '打造鲜明有力的杂志风作品集，融合真实项目截图、定制抠图人像、细节交互与丝滑滚动编排。',
    },
    impact: [
      {
        en: 'Proves real design and animation ability immediately on load',
        km: 'បញ្ជាក់សមត្ថភាព Design និង Animation ភ្លាមពេលបើកទំព័រ',
        cn: '打开首屏即直观证明真实设计与动效实力',
      },
      {
        en: 'Centralizes all live work in one memorable shareable link',
        km: 'ប្រមូល Real Projects ទាំងអស់ក្នុង Link តែមួយងាយផ្ញើឲ្យ Client',
        cn: '将所有上线项目聚合在一个便于分享的专属链接中',
      },
      {
        en: 'Designed to stay fast across phone and desktop browsers',
        km: 'Design ឲ្យដើរលឿនទាំងលើទូរស័ព្ទ និង Desktop',
        cn: '兼顾手机与桌面端浏览器，保持极速响应',
      },
    ],
    deliverables: [
      { en: 'Personal Brand & Visual System', km: 'Personal Brand & Visual System', cn: '个人品牌与视觉系统' },
      { en: 'Curated Project Gallery', km: 'Curated Project Gallery', cn: '精选项目展示画廊' },
      { en: 'GSAP + Lenis Scroll Feel', km: 'GSAP + Lenis Scroll Feel', cn: 'GSAP + Lenis 滚动手感' },
      { en: 'Optimized WebP Asset Pipeline', km: 'Optimized WebP Asset Pipeline', cn: 'WebP 图像资源优化管线' },
    ],
    metrics: [
      { label: { en: 'Core', km: 'Core', cn: '核心' }, value: 'Next.js' },
      { label: { en: 'Scroll', km: 'Scroll', cn: '滚动' }, value: 'Lenis' },
      { label: { en: 'Motion', km: 'Motion', cn: '动效' }, value: 'GSAP' },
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
    categoryLabel: { en: 'Creator / Link Hub', km: 'Creator / Brand', cn: '创作者 / 链接主页' },
    title: 'June My Star',
    subtitle: {
      en: 'Personal Creator & Social Campaign Showcase',
      km: 'Personal Creator & Social Brand Showcase',
      cn: '个人创作者与社媒合作展示页',
    },
    summary: {
      en: 'A sleek React + TypeScript creator showcase unifying portfolio media, campaign visuals, and direct Telegram, Instagram, Facebook, and TikTok contact.',
      km: 'Creator Showcase Build ដោយ React + TypeScript រួមបញ្ចូល Media, Campaign Visuals និង Link ទាក់ទង Telegram, Instagram, Facebook, TikTok។',
      cn: '基于 React + TypeScript 打造的创作者展示主页，统一聚合作品媒体、合作视觉与 Telegram、Instagram、Facebook、TikTok 直达入口。',
    },
    previewImage: '/projects/june-my-star.webp',
    mobileImage: '/projects/june-my-star-mobile.webp',
    liveUrl: 'https://www.june.site',
    repoUrl: 'https://github.com/Mingstar556/June-my-star',
    accent: '#0cc0ed',
    accentSoft: 'rgba(12, 192, 237, 0.16)',
    badge: { en: 'Shipped Build', km: 'Real Project', cn: '已上线项目' },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    challenge: {
      en: 'Creators and talent lose brand inquiries when links, media kits, and social contacts live scattered across four apps.',
      km: 'Creator បាត់បង់ការងារ Sponsor ពេល Link រូបភាព និង Contact រាយប៉ាយពេញ 4 Apps ផ្សេងគ្នា។',
      cn: '当链接、媒体资料与联系方式分散在四个平台时，创作者很容易错过品牌合作询盘。',
    },
    solution: {
      en: 'Unified every social channel (Telegram, Instagram, Facebook, TikTok) and campaign photo set into a fast, mobile-first Vite + React hub.',
      km: 'ប្រមូល Social Channels ទាំងអស់ និង Campaign Photos ចូលក្នុង Website លឿន និង Mobile-First តែមួយ។',
      cn: '将所有社媒渠道（Telegram、Instagram、Facebook、TikTok）与合作照片集整合进一个极速、移动优先的 Vite + React 主页。',
    },
    impact: [
      {
        en: 'Brands evaluate style and reach directly from one polished link',
        km: 'Brand ងាយមើល Style និងទំនាក់ទំនងការងារពី Link តែមួយ',
        cn: '品牌方通过一个精致链接即可快速了解风格与商务入口',
      },
      {
        en: 'Built fast with Vite for instant opening from TikTok / IG bios',
        km: 'Load លឿនភ្លាមៗពេលចុចចេញពី TikTok / Instagram Bio',
        cn: '基于 Vite 构建，从 TikTok / IG 简介点击秒开',
      },
      {
        en: 'Clean visual hierarchy keeps portrait photography front and center',
        km: 'Layout ស្អាត ផ្តោតលើរូបភាព និង Brand Identity ផ្ទាល់',
        cn: '清晰的视觉层级让人像摄影与个人气质居中凸显',
      },
    ],
    deliverables: [
      { en: 'Mobile-First Creator Showcase', km: 'Mobile-First Creator Showcase', cn: '移动优先创作者主页' },
      { en: 'Campaign Visual Gallery', km: 'Campaign Visual Gallery', cn: '合作视觉作品画廊' },
      { en: 'Unified Social Contact Hub', km: 'Unified Social Contact Hub', cn: '统一社媒联系中心' },
      { en: 'Fast Static Vite Build', km: 'Fast Static Vite Build', cn: '高速静态 Vite 构建' },
    ],
    metrics: [
      { label: { en: 'Build', km: 'Build', cn: '构建' }, value: 'Vite + TS' },
      { label: { en: 'Channels', km: 'Channels', cn: '渠道' }, value: '4 Socials' },
      { label: { en: 'Focus', km: 'Focus', cn: '定位' }, value: 'Bio Hub' },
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
    categoryLabel: { en: 'Food & Bakery', km: 'Food & Bakery', cn: '餐饮烘焙' },
    title: 'Star Bakery',
    subtitle: {
      en: 'Artisan Boulangerie & Online Bakery Storefront',
      km: 'Artisan Bakery & Online Menu Showcase',
      cn: '手作烘焙坊与线上菜单官网',
    },
    summary: {
      en: 'A refined bakery web experience (starbakery-wheat.vercel.app) showcasing sourdough loaves, viennoiserie, and daily bake highlights tailored for smooth phone browsing.',
      km: 'Bakery Website ស្អាតទំនើប (starbakery-wheat.vercel.app) បង្ហាញនំប៉័ង Sourdough, Viennoiserie និង Fresh Bakes រចនាឲ្យងាយមើលលើ Phone។',
      cn: '精致的手作烘焙官网（starbakery-wheat.vercel.app），展示天然酵母欧包、酥点与每日现烤亮点，为手机浏览量身优化。',
    },
    previewImage: '/projects/star-bakery.webp',
    mobileImage: '/projects/star-bakery-mobile.webp',
    liveUrl: 'https://starbakery-wheat.vercel.app/',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site', cn: '线上官网' },
    stack: ['Next.js', 'Tailwind CSS', 'Motion UI', 'Vercel'],
    challenge: {
      en: 'Artisan bakeries struggle to express craft, warm freshness, and daily bake schedules through cluttered social media posts.',
      km: 'ហាងនំប៉័ងពិបាកបង្ហាញភាពផ្ចិតផ្ចង់ និងកាលវិភាគដុតនំប្រចាំថ្ងៃតាម Social Media Post រញ៉េរញ៉ៃ។',
      cn: '手作烘焙店很难在杂乱的社交媒体动态中传递匠心工艺、新鲜温度与每日出炉时间表。',
    },
    solution: {
      en: 'Created an elegant editorial bakery storefront highlighting heritage baking, morning batches, and crisp mobile-first navigation deployed on Vercel.',
      km: 'រចនា Storefront ស្អាតបែប Editorial បង្ហាញគុណភាពនំ និងម៉ោងដុតនំប្រចាំថ្ងៃ ជាមួយ Mobile-First Navigation លើ Vercel។',
      cn: '打造优雅的杂志风烘焙官网，突出传统工艺、早间现烤与清晰的移动优先导航，并部署于 Vercel。',
    },
    impact: [
      {
        en: 'Elevates brand perception from casual shop to boutique boulangerie',
        km: 'លើកកម្រិត Brand ឲ្យមើលទៅដូច Boutique Bakery ពិតប្រាកដ',
        cn: '将品牌印象从普通面包店提升至精品手作烘焙坊',
      },
      {
        en: 'Fast Vercel hosting opens instantly from QR codes or Instagram bio',
        km: 'Load លឿនលើ Vercel បើកភ្លាមពី QR Code ឬ Bio Link',
        cn: 'Vercel 托管极速打开，扫码或从 IG 简介进入即刻加载',
      },
      {
        en: 'Clear menu sections let customers browse morning batches effortlessly',
        km: 'Category ច្បាស់ ជួយឲ្យ Customer ជ្រើសនំពេលព្រឹកបានងាយ',
        cn: '清晰的菜单分区让顾客轻松选购当日出炉烘焙',
      },
    ],
    deliverables: [
      { en: 'Editorial Bakery UI/UX', km: 'Editorial Bakery UI/UX', cn: '杂志风烘焙 UI/UX 设计' },
      { en: 'Mobile-First Menu & Highlights', km: 'Mobile-First Menu & Highlights', cn: '移动优先菜单与亮点展示' },
      { en: 'Vercel Live Hosting', km: 'Vercel Live Hosting', cn: 'Vercel 线上托管部署' },
      { en: 'Smooth Entrance Motion', km: 'Smooth Entrance Motion', cn: '丝滑入场动效' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status', cn: '状态' }, value: 'Live' },
      { label: { en: 'Host', km: 'Host', cn: '托管' }, value: 'Vercel' },
      { label: { en: 'Mobile', km: 'Mobile', cn: '移动端' }, value: '100%' },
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
    categoryLabel: { en: 'Studio / Media', km: 'Studio / Media', cn: '工作室 / 媒体' },
    title: 'Visibility Studio',
    subtitle: {
      en: 'Photography & Cinematic Videography Studio',
      km: 'Photography & Videography Studio Website',
      cn: '摄影与电影级摄像工作室官网',
    },
    summary: {
      en: 'A dark-themed production studio website (studio-template-inky.vercel.app) showcasing a cyclorama soundstage, strobe lighting, and bespoke creative sets.',
      km: 'Studio Website Theme ខ្មៅទំនើប (studio-template-inky.vercel.app) បង្ហាញ Cyclorama Soundstage, Strobe Lighting និង Creative Production Sets។',
      cn: '暗色主题影视制作工作室官网（studio-template-inky.vercel.app），展示无影墙摄影棚、闪光灯系统与定制创意置景。',
    },
    previewImage: '/projects/studio-template.webp',
    mobileImage: '/projects/studio-template-mobile.webp',
    liveUrl: 'https://studio-template-inky.vercel.app/',
    accent: '#26cf8c',
    accentSoft: 'rgba(38, 207, 140, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site', cn: '线上官网' },
    stack: ['React', 'Tailwind CSS', 'Motion UI', 'Vercel'],
    challenge: {
      en: 'Photography and video studios need a site that feels as atmospheric and intentional as their lighting rigs, while making booking inquiries effortless.',
      km: 'Studio ថតរូប និងវីដេអូ ត្រូវការ Website ដែលមានអារម្មណ៍ Cinematic ដូច Studio ផ្ទាល់ ហើយងាយស្រួលឲ្យភ្ញៀវទាក់ទង Book។',
      cn: '摄影与视频工作室需要一个和自家灯光布景同样富有氛围感与专业度的官网，同时让预约咨询毫不费力。',
    },
    solution: {
      en: 'Built a moody editorial studio showcase highlighting sculptural light, stage equipment, and clean dark typography deployed live on Vercel.',
      km: 'រចនា Studio Showcase Theme ខ្មៅ ផ្តោតលើពន្លឺ ឧបករណ៍ Soundstage និង Typography ស្អាតច្បាស់ Deploy លើ Vercel។',
      cn: '打造富有情绪张力的暗调杂志风工作室官网，聚焦雕塑感布光、影棚器材与锐利排版，部署于 Vercel。',
    },
    impact: [
      {
        en: 'Immediately communicates high-end studio atmosphere on first load',
        km: 'បង្ហាញកម្រិត Studio Professional ភ្លាមពេលបើកទំព័រ',
        cn: '首屏加载即直观传递高端专业影棚氛围',
      },
      {
        en: 'Mobile-ready showcase lets clients browse sets directly from phones',
        km: 'Mobile-Ready ងាយស្រួលឲ្យ Client មើល Set ផ្សេងៗពីទូរស័ព្ទ',
        cn: '移动适配展示方便客户在手机端直接浏览影棚置景',
      },
      {
        en: 'Fast Vercel hosting keeps visual media crisp and responsive',
        km: 'Vercel Hosting ជួយឲ្យ Load លឿន និងរលូន',
        cn: 'Vercel 托管保障视觉媒体清晰锐利且加载迅捷',
      },
    ],
    deliverables: [
      { en: 'Dark Editorial Studio UI/UX', km: 'Dark Editorial Studio UI/UX', cn: '暗调杂志风影棚 UI/UX' },
      { en: 'Soundstage & Equipment Showcase', km: 'Soundstage & Equipment Showcase', cn: '影棚与器材展示专区' },
      { en: 'Responsive Phone & Desktop Build', km: 'Responsive Phone & Desktop Build', cn: '手机与电脑响应式开发' },
      { en: 'Vercel Live Deployment', km: 'Vercel Live Deployment', cn: 'Vercel 线上部署' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status', cn: '状态' }, value: 'Live' },
      { label: { en: 'Host', km: 'Host', cn: '托管' }, value: 'Vercel' },
      { label: { en: 'Theme', km: 'Theme', cn: '主题' }, value: 'Dark Studio' },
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
  {
    slug: 'krome-doll-y2k',
    index: '09',
    category: 'ecommerce',
    categoryLabel: { en: 'E-commerce', km: 'E-commerce', cn: '电商网站' },
    title: 'KROME.DOLL (Y2K)',
    subtitle: {
      en: 'Y2K Archive Fashion Drop & KHQR-Ready Storefront',
      km: 'Y2K Fashion Online Shop & KHQR-Ready Drop',
      cn: 'Y2K 潮流服饰限量发售与 KHQR 电商门面',
    },
    summary: {
      en: 'A bold obsidian-chrome Y2K fashion storefront (y2kshop-hazel.vercel.app) showcasing limited drops, runway lookbooks, cart flow, and KHQR / Apple Pay / Google Pay readiness.',
      km: 'Online Shop ស្ទីល Y2K Obsidian Chrome (y2kshop-hazel.vercel.app) បង្ហាញ Limited Drop, Runway Lookbook, Cart Flow និងត្រៀម KHQR / Apple Pay / Google Pay។',
      cn: '黑曜镀铬风格的 Y2K 潮流服饰电商官网（y2kshop-hazel.vercel.app），展示限量发售、秀场画册、购物车流程，并支持 KHQR / Apple Pay / Google Pay。',
    },
    previewImage: '/projects/y2k-shop.webp',
    mobileImage: '/projects/y2k-shop-mobile.webp',
    liveUrl: 'https://y2kshop-hazel.vercel.app/',
    accent: '#a1e149',
    accentSoft: 'rgba(161, 225, 73, 0.16)',
    badge: { en: 'Live Site', km: 'Live Site', cn: '已上线' },
    stack: ['React', 'Tailwind CSS', 'KHQR Ready', 'Vercel'],
    challenge: {
      en: 'Drop-based streetwear brands need high-energy visual impact and effortless mobile browsing so limited pieces convert fast on phone traffic.',
      km: 'Streetwear Brand បែប Drop ត្រូវការ Visual ទាក់ទាញខ្លាំង និង Mobile Browsing លឿន ដើម្បីឲ្យ Limited Pieces លក់ដាច់ភ្លាមៗ។',
      cn: '限量发售型潮牌需要极强的视觉冲击与流畅的手机浏览体验，确保限量单品在移动端快速转化。',
    },
    solution: {
      en: 'Built an obsidian-chrome Y2K storefront pairing announcement marquee, category filters, runway campaign showcase, live shopping bag, and fast Vercel deployment.',
      km: 'រចនា Y2K Storefront Theme Obsidian Chrome មាន Announcement Marquee, Category Filters, Runway Lookbook, Live Cart និង Vercel Deployment លឿន។',
      cn: '打造黑曜镀铬 Y2K 官网，结合滚动公告栏、分类筛选、秀场活动展示、实时购物袋与极速 Vercel 部署。',
    },
    impact: [
      { en: 'Unmistakable Y2K drop identity stands out immediately from generic shop templates', km: 'Style Y2K ប្លែកភ្នែក លេចធ្លោជាង Online Shop Template ធម្មតា', cn: '鲜明的 Y2K 发售视觉，一眼跳脱出普通网店模板' },
      { en: 'Built for quick thumb-scrolling and local Cambodian KHQR checkout readiness', km: 'រចនាឲ្យងាយ Scroll លើទូរស័ព្ទ និងត្រៀម KHQR សម្រាប់អ្នកទិញនៅកម្ពុជា', cn: '为手机单手滑动优化，适配柬埔寨本地 KHQR 支付体验' },
      { en: 'Combines runway storytelling, FAQ, and garment care in one fast hub', km: 'រួមបញ្ចូល Lookbook, FAQ និង Care Info ក្នុង Website តែមួយ', cn: '将秀场故事、常见问题与衣物护理整合在同一高速站点' },
    ],
    deliverables: [
      { en: 'Y2K Obsidian-Chrome UI/UX', km: 'Y2K Obsidian-Chrome UI/UX', cn: 'Y2K 黑曜镀铬 UI/UX 设计' },
      { en: 'Drop Catalog, Filters & Cart UI', km: 'Drop Catalog, Filters & Cart UI', cn: '发售目录、筛选与购物车界面' },
      { en: 'Runway & Campaign Showcase', km: 'Runway & Campaign Showcase', cn: '秀场与企划展示模块' },
      { en: 'Vercel Live Hosting', km: 'Vercel Live Hosting', cn: 'Vercel 在线部署托管' },
    ],
    metrics: [
      { label: { en: 'Status', km: 'Status', cn: '状态' }, value: 'Live' },
      { label: { en: 'Payments', km: 'Payments', cn: '支付' }, value: 'KHQR' },
      { label: { en: 'Host', km: 'Host', cn: '托管' }, value: 'Vercel' },
    ],
    phoneScreen: {
      brand: 'KROME.DOLL',
      heroTitle: 'Archive Drop 01',
      heroTag: 'Y2K STORE',
      cards: [
        { title: 'Baby Tees', meta: 'Flash-Camera Drop', tag: 'NEW' },
        { title: 'Low-Rise Cargos', meta: 'Limited Pieces', tag: 'HOT' },
        { title: 'Chrome Accessories', meta: 'KHQR / Apple Pay', tag: 'DROP' },
      ],
      cta: 'Shop Y2K Drop',
      orderPing: 'Live on y2kshop-hazel.vercel.app',
    },
    desktopPreview: {
      nav: ['Shop', 'Runway', 'Campaign', 'Care'],
      headline: 'ARCHIVE KROME.',
      subline: 'Obsidian-chrome Y2K fashion drop built for fast mobile shoppers.',
      cta: 'Shop Drop 01',
      stats: [
        { label: 'Status', value: 'Live' },
        { label: 'Payments', value: 'KHQR Ready' },
        { label: 'Host', value: 'Vercel' },
      ],
    },
  },
];
