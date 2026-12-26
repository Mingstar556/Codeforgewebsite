import type { BiText, Lang } from './projects';
import { SITE, buildTelegramLink } from './site';

export type BuildPackageId =
  | 'starter-build'
  | 'growth-build'
  | 'business-build'
  | 'flagship-build';

export type StarterDomainTld = '.site' | '.shop' | '.online';

export const STARTER_DOMAIN_OPTIONS: readonly StarterDomainTld[] = [
  '.site',
  '.shop',
  '.online',
];

export const DEFAULT_BUILD_PACKAGE_ID: BuildPackageId = 'growth-build';
export const DEFAULT_STARTER_DOMAIN: StarterDomainTld = '.site';

export interface BuildPackage {
  id: BuildPackageId;
  name: BiText;
  tag: BiText;
  priceNumeric: number;
  priceDisplay: string;
  accent: string;
  isPopular?: boolean;
  warrantyMonths: number;
  freeHostingMonths: number;
  maxLanguages: number;
  revisionsCount: number;
  domainOptions?: readonly StarterDomainTld[];
  bestFor: BiText;
  cardFeatures: Record<Lang, readonly string[]>;
  matrix: {
    scope: BiText;
    languages: BiText;
    seo: BiText;
    revisions: BiText;
    warranty: BiText;
    checks: BiText;
    domain: BiText;
    hosting: BiText;
    delivery: BiText;
    support: BiText;
    careBridge: BiText;
  };
}

export const BUILD_PACKAGES: readonly BuildPackage[] = [
  {
    id: 'starter-build',
    name: {
      en: 'Launch',
      km: 'Launch',
      cn: '启航版',
    },
    tag: {
      en: 'STARTER',
      km: 'STARTER',
      cn: '入门款',
    },
    priceNumeric: 59.99,
    priceDisplay: '$59.99',
    accent: '#0cc0ed',
    warrantyMonths: 2,
    freeHostingMonths: 0,
    maxLanguages: 1,
    revisionsCount: 2,
    domainOptions: STARTER_DOMAIN_OPTIONS,
    bestFor: {
      en: 'New sellers needing one clean link for Facebook, TikTok, and Telegram bios.',
      km: 'អ្នកលក់ថ្មី ដែលត្រូវការ Link ស្អាតមួយសម្រាប់ដាក់ក្នុង Bio Facebook, TikTok និង Telegram។',
      cn: '适合需要一个整洁官网链接放在 Facebook、TikTok 和 Telegram 简介的新卖家。',
    },
    cardFeatures: {
      en: [
        '1-page site (up to 5 sections)',
        'Mobile-first layout, Telegram & call buttons',
        '1 language (EN, KH, or CN)',
        'Basic SEO & mobile speed pass',
        '2 pre-launch revisions',
        '2-month bug-fix warranty + launch QA',
        'Free Yr-1 .site, .shop, or .online domain',
        'Hosting setup included (host separate)',
      ],
      km: [
        'Website 1 ទំព័រ (រហូតដល់ 5 sections)',
        'Mobile-First ជាមួយប៊ូតុង Telegram & Call',
        '1 ភាសា (EN, KH ឬ CN)',
        'SEO មូលដ្ឋាន & Mobile speed pass',
        '2 Revisions មុន Launch',
        'Warranty 2 ខែ + Launch QA pass',
        'Free Domain ឆ្នាំទី 1 (.site/.shop/.online)',
        'Setup Hosting ជូន (ថ្លៃ Hosting បង់ដាច់)',
      ],
      cn: [
        '单页网站（最多 5 个板块）',
        '移动优先布局，含 Telegram 与拨号按钮',
        '1 种语言（中、英或柬）',
        '基础 SEO 与手机加载提速',
        '2 轮上线前修改',
        '2 个月上线后质保 + 上线 QA 检查',
        '首年免费 .site / .shop / .online 域名',
        '含托管配置（主机费用另计）',
      ],
    },
    matrix: {
      scope: {
        en: '1 single-page site (up to 5 sections), mobile-first clean layout, direct Telegram & call buttons',
        km: 'Website 1 ទំព័រ (រហូតដល់ 5 sections), Mobile-First ស្អាត, ប៊ូតុង Telegram & Call ផ្ទាល់',
        cn: '单页网站（最多 5 个板块），移动优先整洁布局，直连 Telegram 与电话按钮',
      },
      languages: {
        en: '1 language (EN, KH, or CN)',
        km: '1 ភាសា (EN, KH ឬ CN)',
        cn: '1 种语言（中、英或柬）',
      },
      seo: {
        en: 'Title, meta description, mobile speed pass',
        km: 'Title, Meta description និង Mobile speed pass',
        cn: '页面标题、元描述与手机加载提速',
      },
      revisions: {
        en: '2 build rounds (pre-launch)',
        km: '2 ជុំ (មុន Launch)',
        cn: '2 轮上线前修改',
      },
      warranty: {
        en: '2-month bug-fix warranty',
        km: '2 ខែ (កែ Bug)',
        cn: '2 个月上线后质保',
      },
      checks: {
        en: 'Launch QA pass included',
        km: 'Launch QA pass ពេលបើក',
        cn: '含上线前 QA 验收',
      },
      domain: {
        en: '.site, .shop, or .online (Yr 1 free)',
        km: '.site, .shop ឬ .online (ឆ្នាំទី 1)',
        cn: '.site / .shop / .online（首年免费）',
      },
      hosting: {
        en: 'Setup included (host billed separate or own host)',
        km: 'Setup ជូន (បង់ Hosting ដាច់ ឬប្រើផ្ទាល់ខ្លួន)',
        cn: '含托管配置（主机另计或接入自有主机）',
      },
      delivery: {
        en: '3 to 5 business days',
        km: '3 ដល់ 5 ថ្ងៃធ្វើការ',
        cn: '3 至 5 个工作日',
      },
      support: {
        en: 'Standard Telegram queue',
        km: 'Telegram queue ធម្មតា',
        cn: '标准 Telegram 响应队列',
      },
      careBridge: {
        en: 'Flex Quarter ($45/3mo) or own host',
        km: 'Flex Quarter ($45/3ខែ) ឬ Host ផ្ទាល់ខ្លួន',
        cn: '灵活季卡（$45/3个月）或自有主机',
      },
    },
  },
  {
    id: 'growth-build',
    name: {
      en: 'Growth',
      km: 'Growth',
      cn: '成长版',
    },
    tag: {
      en: 'MOST POPULAR',
      km: 'ពេញនិយមបំផុត',
      cn: '最受欢迎',
    },
    priceNumeric: 99.99,
    priceDisplay: '$99.99',
    accent: '#26cf8c',
    isPopular: true,
    warrantyMonths: 2,
    freeHostingMonths: 1,
    maxLanguages: 1,
    revisionsCount: 3,
    bestFor: {
      en: 'Online shops moving past DM-only replies with a real .com storefront.',
      km: 'Online Shop ដែលចង់ឆ្លងផុតពីការឆ្លើយតែ DM ដោយមាន .com Storefront ផ្ទាល់ខ្លួន។',
      cn: '适合希望摆脱纯私信回复、拥有真实 .com 线上门店的网店。',
    },
    cardFeatures: {
      en: [
        '7-section storefront or 15-item catalog',
        'Light scroll motion & Telegram item brief',
        '1 language (EN, KH, or CN)',
        'FB/Telegram link preview & sitemap SEO',
        '3 pre-launch revisions',
        '2-month warranty + weekly Month-1 checks',
        'Free Yr-1 .com domain',
        'Free 1-month managed hosting & SSL',
      ],
      km: [
        'Storefront 7 sections ឬ Catalog 15 ទំនិញ',
        'Scroll motion ស្រាល & Telegram order brief',
        '1 ភាសា (EN, KH ឬ CN)',
        'FB/Telegram link preview & Sitemap SEO',
        '3 Revisions មុន Launch',
        'Warranty 2 ខែ + ឆែកប្រចាំសប្តាហ៍ខែទី 1',
        'Free Domain .com ឆ្នាំទី 1',
        'Free Hosting & SSL 1 ខែដំបូង',
      ],
      cn: [
        '7 板块门店或最多 15 款商品目录',
        '轻量滚动动效 + 商品一键 Telegram 下单',
        '1 种语言（中、英或柬）',
        'FB/Telegram 分享预览与站点地图 SEO',
        '3 轮上线前修改',
        '2 个月质保 + 首月每周巡检',
        '首年免费 .com 域名',
        '赠送 1 个月托管与 SSL',
      ],
    },
    matrix: {
      scope: {
        en: 'Expanded 1-page storefront (up to 7 sections) or catalog (up to 15 items), refined layout + light scroll motion, one-tap Telegram order brief with item name',
        km: 'Storefront 1 ទំព័រ (រហូតដល់ 7 sections) ឬ Catalog 15 ទំនិញ, Scroll motion ស្រាល និង Order brief ភ្ជាប់ឈ្មោះទំនិញទៅ Telegram',
        cn: '扩展单页门店（最多 7 个板块）或 15 款商品目录，精致排版与轻量滚动动效，一键发送带商品名订单到 Telegram',
      },
      languages: {
        en: '1 language (EN, KH, or CN)',
        km: '1 ភាសា (EN, KH ឬ CN)',
        cn: '1 种语言（中、英或柬）',
      },
      seo: {
        en: 'Title, meta, speed pass + Facebook/Telegram link preview & sitemap',
        km: 'SEO មូលដ្ឋាន + Facebook/Telegram link preview & Sitemap',
        cn: '基础 SEO + Facebook/Telegram 链接预览与站点地图',
      },
      revisions: {
        en: '3 build rounds (pre-launch)',
        km: '3 ជុំ (មុន Launch)',
        cn: '3 轮上线前修改',
      },
      warranty: {
        en: '2-month bug-fix warranty',
        km: '2 ខែ (កែ Bug)',
        cn: '2 个月上线后质保',
      },
      checks: {
        en: 'Weekly uptime & link check (Month 1)',
        km: 'ឆែក Uptime & Link រាល់សប្តាហ៍ (ខែទី 1)',
        cn: '首月每周在线率与链接巡检',
      },
      domain: {
        en: '.com (Yr 1 free)',
        km: '.com (ឆ្នាំទី 1)',
        cn: '首年免费 .com 域名',
      },
      hosting: {
        en: 'Free 1-month managed hosting & SSL',
        km: 'Free Hosting & SSL 1 ខែ',
        cn: '赠送 1 个月托管与 SSL',
      },
      delivery: {
        en: '5 to 7 business days',
        km: '5 ដល់ 7 ថ្ងៃធ្វើការ',
        cn: '5 至 7 个工作日',
      },
      support: {
        en: 'Faster business-hours replies',
        km: 'ឆ្លើយតបរហ័សក្នុងម៉ោងធ្វើការ',
        cn: '工作时段加快响应',
      },
      careBridge: {
        en: 'Growth Care ($25/mo) or Flex Quarter ($45/3mo)',
        km: 'Growth Care ($25/ខែ) ឬ Flex Quarter ($45/3ខែ)',
        cn: '成长维护（$25/月）或灵活季卡（$45/3个月）',
      },
    },
  },
  {
    id: 'business-build',
    name: {
      en: 'Business',
      km: 'Business',
      cn: '商业版',
    },
    tag: {
      en: 'SCALE',
      km: 'SCALE',
      cn: '进阶款',
    },
    priceNumeric: 149.99,
    priceDisplay: '$149.99',
    accent: '#a1e149',
    warrantyMonths: 3,
    freeHostingMonths: 2,
    maxLanguages: 2,
    revisionsCount: 4,
    bestFor: {
      en: 'Growing shops, cafes, and clinics needing multiple pages and two languages.',
      km: 'ហាងទំនិញ កាហ្វេ និងគ្លីនិក ដែលត្រូវការច្រើនទំព័រ និង 2 ភាសា។',
      cn: '适合需要多页面与双语展示的成长期店铺、咖啡馆与诊所。',
    },
    cardFeatures: {
      en: [
        'Up to 4 pages or 35-item catalog',
        'Category filters & custom scroll motion',
        'Up to 2 languages (EN, KH, or CN)',
        'Google Search Console + clean headings',
        '4 pre-launch revisions',
        '3-month warranty + daily Month-1 checks',
        'Free Yr-1 .com domain',
        'Free 2-month managed hosting & SSL',
      ],
      km: [
        'រហូតដល់ 4 ទំព័រ ឬ Catalog 35 ទំនិញ',
        'Category filters & Custom scroll motion',
        'រហូតដល់ 2 ភាសា (EN, KH ឬ CN)',
        'Google Search Console & Clean headings',
        '4 Revisions មុន Launch',
        'Warranty 3 ខែ + ឆែកប្រចាំថ្ងៃខែទី 1',
        'Free Domain .com ឆ្នាំទី 1',
        'Free Hosting & SSL 2 ខែដំបូង',
      ],
      cn: [
        '最多 4 个页面或 35 款商品目录',
        '分类筛选、定制滚动动效与预填下单',
        '最多 2 种语言（中、英或柬）',
        'Google Search Console 与规范标题结构',
        '4 轮上线前修改',
        '3 个月质保 + 首月每日巡检',
        '首年免费 .com 域名',
        '赠送 2 个月托管与 SSL',
      ],
    },
    matrix: {
      scope: {
        en: 'Up to 4 pages or catalog up to 35 items, category filters + custom scroll motion, prefilled Telegram order brief',
        km: 'រហូតដល់ 4 ទំព័រ ឬ Catalog 35 ទំនិញ, Category filters, Custom scroll motion និង Telegram order brief',
        cn: '最多 4 个页面或 35 款商品目录，含分类筛选、定制滚动动效与 Telegram 预填下单',
      },
      languages: {
        en: 'Up to 2 languages (EN, KH, or CN)',
        km: 'រហូតដល់ 2 ភាសា (EN, KH ឬ CN)',
        cn: '最多 2 种语言（中、英或柬）',
      },
      seo: {
        en: 'Link preview, sitemap + Google Search Console setup & clean headings',
        km: 'Link preview, Sitemap + Google Search Console & Clean headings',
        cn: '链接预览、站点地图 + Google Search Console 配置与规范标题',
      },
      revisions: {
        en: '4 build rounds (pre-launch)',
        km: '4 ជុំ (មុន Launch)',
        cn: '4 轮上线前修改',
      },
      warranty: {
        en: '3-month bug-fix warranty',
        km: '3 ខែ (កែ Bug)',
        cn: '3 个月上线后质保',
      },
      checks: {
        en: 'Daily uptime (Month 1) + weekly review (Months 2 to 3)',
        km: 'ឆែករាល់ថ្ងៃ (ខែទី 1) + រាល់សប្តាហ៍ (ខែទី 2 ដល់ 3)',
        cn: '首月每日在线率巡检 + 第 2 至 3 个月每周复查',
      },
      domain: {
        en: '.com (Yr 1 free)',
        km: '.com (ឆ្នាំទី 1)',
        cn: '首年免费 .com 域名',
      },
      hosting: {
        en: 'Free 2-month managed hosting & SSL',
        km: 'Free Hosting & SSL 2 ខែ',
        cn: '赠送 2 个月托管与 SSL',
      },
      delivery: {
        en: '7 to 12 business days',
        km: '7 ដល់ 12 ថ្ងៃធ្វើការ',
        cn: '7 至 12 个工作日',
      },
      support: {
        en: 'Priority Telegram replies',
        km: 'Telegram Priority replies',
        cn: '优先 Telegram 回复',
      },
      careBridge: {
        en: 'Full Care ($35/mo) or Flex Quarter ($45/3mo)',
        km: 'Full Care ($35/ខែ) ឬ Flex Quarter ($45/3ខែ)',
        cn: '全托维护（$35/月）或灵活季卡（$45/3个月）',
      },
    },
  },
  {
    id: 'flagship-build',
    name: {
      en: 'Flagship',
      km: 'Flagship',
      cn: '旗舰版',
    },
    tag: {
      en: 'ULTRA',
      km: 'ULTRA',
      cn: '旗舰款',
    },
    priceNumeric: 249.99,
    priceDisplay: '$249.99',
    accent: '#f5ed4a',
    warrantyMonths: 6,
    freeHostingMonths: 3,
    maxLanguages: 3,
    revisionsCount: 5,
    bestFor: {
      en: 'Established brands wanting bespoke design direction in three languages.',
      km: 'Brand ដែលមានមូលដ្ឋានច្បាស់ ចង់បាន Design ផ្ទាល់ខ្លួន និង 3 ភាសាពេញ។',
      cn: '适合需要定制视觉方向与中英柬三语全站展示的成熟品牌。',
    },
    cardFeatures: {
      en: [
        'Up to 6 pages or 60-item catalog',
        'Bespoke UI, full motion & booking/map flows',
        'Up to 3 languages (EN, KH, and CN)',
        'Local schema tags + image speed pass',
        '5 pre-launch revisions',
        '6-month warranty + 6-mo uptime checks',
        'Free Yr-1 .com domain',
        'Free 3-month managed hosting & SSL',
      ],
      km: [
        'រហូតដល់ 6 ទំព័រ ឬ Catalog 60 ទំនិញ',
        'UI ផ្ទាល់ខ្លួន, Motion ពេញ & Booking/Map',
        'រហូតដល់ 3 ភាសា (EN, KH និង CN)',
        'Local schema tags & Image speed pass',
        '5 Revisions មុន Launch',
        'Warranty 6 ខែ + ឆែក Uptime 6 ខែ',
        'Free Domain .com ឆ្នាំទី 1',
        'Free Hosting & SSL 3 ខែដំបូង',
      ],
      cn: [
        '最多 6 个页面或 60 款商品目录',
        '定制 UI、全站动效与预约/地图流程',
        '支持 3 种语言（中、英与柬）',
        '本地结构化数据与图片加载提速',
        '5 轮上线前修改',
        '6 个月质保 + 6 个月自动在线率监测',
        '首年免费 .com 域名',
        '赠送 3 个月托管与 SSL',
      ],
    },
    matrix: {
      scope: {
        en: 'Up to 6 pages or catalog up to 60 items, custom UI direction from your brief + full motion pass, custom Telegram inquiry/booking/map flows',
        km: 'រហូតដល់ 6 ទំព័រ ឬ Catalog 60 ទំនិញ, UI ផ្ទាល់ខ្លួន, Motion ពេញ និង Telegram inquiry/booking/map flows',
        cn: '最多 6 个页面或 60 款商品目录，按需求定制 UI 与完整动效，定制 Telegram 咨询/预约/地图流程',
      },
      languages: {
        en: 'Up to 3 languages (EN, KH, and CN)',
        km: 'រហូតដល់ 3 ភាសា (EN, KH និង CN)',
        cn: '最多 3 种语言（中、英与柬）',
      },
      seo: {
        en: 'Search Console + local schema tags & image speed pass',
        km: 'Search Console + Local schema tags & Image speed pass',
        cn: 'Search Console + 本地 Schema 标签与图片加载提速',
      },
      revisions: {
        en: '5 build rounds (pre-launch)',
        km: '5 ជុំ (មុន Launch)',
        cn: '5 轮上线前修改',
      },
      warranty: {
        en: '6-month bug-fix warranty',
        km: '6 ខែ (កែ Bug)',
        cn: '6 个月上线后质保',
      },
      checks: {
        en: 'Automated daily uptime (6 months) + daily manual review (first 14 days)',
        km: 'ឆែក Uptime ស្វ័យប្រវត្តិ (6 ខែ) + ពិនិត្យផ្ទាល់រាល់ថ្ងៃ (14 ថ្ងៃដំបូង)',
        cn: '6 个月每日自动在线率监测 + 前 14 天每日人工复查',
      },
      domain: {
        en: '.com (Yr 1 free)',
        km: '.com (ឆ្នាំទី 1)',
        cn: '首年免费 .com 域名',
      },
      hosting: {
        en: 'Free 3-month managed hosting & SSL',
        km: 'Free Hosting & SSL 3 ខែ',
        cn: '赠送 3 个月托管与 SSL',
      },
      delivery: {
        en: '14 to 21 business days',
        km: '14 ដល់ 21 ថ្ងៃធ្វើការ',
        cn: '14 至 21 个工作日',
      },
      support: {
        en: 'First-priority Telegram support during warranty',
        km: 'អាទិភាពខ្ពស់បំផុតលើ Telegram ក្នុងអំឡុង Warranty',
        cn: '质保期内最高优先级 Telegram 支持',
      },
      careBridge: {
        en: 'Full Care ($35/mo)',
        km: 'Full Care ($35/ខែ)',
        cn: '全托维护（$35/月）',
      },
    },
  },
];

export function buildPackageTelegramMessage(
  plan: BuildPackage,
  lang: Lang,
  selectedDomain?: StarterDomainTld,
): string {
  const domainLabel = plan.domainOptions ? (selectedDomain ?? DEFAULT_STARTER_DOMAIN) : '.com';

  if (lang === 'km') {
    return `សួស្តី CodeForge! ខ្ញុំចាប់អារម្មណ៍លើកញ្ចប់ ${plan.name.km} (${plan.priceDisplay} បង់ម្តងគត់) ជាមួយ Domain ${domainLabel}។ អាចពិភាក្សារឿង Website របស់ខ្ញុំបានទេ?`;
  }

  if (lang === 'cn') {
    return `你好 CodeForge！我想咨询 ${plan.name.cn} 建站套餐（${plan.priceDisplay} 一次性收费），域名选 ${domainLabel}。可以聊聊我的网站需求吗？`;
  }

  return `Hi CodeForge! I'm interested in the ${plan.name.en} build package (${plan.priceDisplay} one-time) with a ${domainLabel} domain. Can we discuss my website?`;
}

export function buildUndecidedTelegramMessage(lang: Lang): string {
  if (lang === 'km') {
    return 'សួស្តី CodeForge! ខ្ញុំកំពុងប្រៀបធៀបកញ្ចប់ Website Build ($59.99 ដល់ $249.99) ហើយចង់ឲ្យជួយណែនាំកញ្ចប់ដែលសមនឹងអាជីវកម្មខ្ញុំ។';
  }

  if (lang === 'cn') {
    return '你好 CodeForge！我正在对比建站套餐（$59.99 至 $249.99 一次性收费），想请你帮我推荐适合我业务的方案。';
  }

  return "Hi CodeForge! I'm comparing your website build packages ($59.99 to $249.99 one-time) and want help picking the right fit for my business.";
}

export function buildPackageTelegramHref(
  plan: BuildPackage,
  lang: Lang,
  selectedDomain?: StarterDomainTld,
): string {
  return buildTelegramLink(buildPackageTelegramMessage(plan, lang, selectedDomain));
}

export function buildUndecidedTelegramHref(lang: Lang): string {
  return buildTelegramLink(buildUndecidedTelegramMessage(lang));
}

export function buildPackagesJsonLd(lang: Lang) {
  const serviceName =
    lang === 'km'
      ? 'CodeForge Website Building Packages'
      : lang === 'cn'
        ? 'CodeForge 定制建站套餐'
        : 'CodeForge Website Building Packages';

  const serviceDesc =
    lang === 'km'
      ? 'កញ្ចប់បង្កើត Website បង់ម្តងគត់ ចាប់ពី $59.99 ដល់ $249.99 រួមមាន Mobile-first design, Free Domain ឆ្នាំទី 1 និង Warranty 2 ដល់ 6 ខែ។'
      : lang === 'cn'
        ? '一次性收费定制建站套餐（$59.99 至 $249.99），包含移动优先设计、首年免费域名及 2 至 6 个月上线后质保。'
        : 'One-time website build packages from $59.99 to $249.99 with mobile-first design, free Year-1 domain, and 2 to 6-month bug-fix warranty.';

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: serviceDesc,
    url: 'https://codeforge.site/packages',
    provider: {
      '@type': 'Organization',
      name: SITE.brand,
      url: 'https://codeforge.site/',
      email: SITE.contact.email,
      telephone: '+85560206666',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: '59.99',
      highPrice: '249.99',
      offerCount: BUILD_PACKAGES.length,
      offers: BUILD_PACKAGES.map((plan) => ({
        '@type': 'Offer',
        name: `${SITE.brand} ${plan.name[lang]}`,
        description: `${plan.bestFor[lang]} ${plan.matrix.scope[lang]}.`,
        price: plan.priceNumeric.toFixed(2),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: 'https://codeforge.site/packages#build-plans',
      })),
    },
  };
}
