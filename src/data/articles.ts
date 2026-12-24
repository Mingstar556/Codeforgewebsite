import type { BiText } from './projects';

export interface ArticleItem {
  slug: string;
  type: 'case-study' | 'guide' | 'growth';
  typeLabel: BiText;
  title: BiText;
  excerpt: BiText;
  readTime: BiText;
  dateLabel: string;
  accent: string;
  takeaways: BiText[];
  sections: {
    heading: BiText;
    body: BiText;
  }[];
}

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'why-dms-alone-cost-late-night-sales',
    type: 'growth',
    typeLabel: { en: 'Business Growth', km: 'Business Growth' },
    title: {
      en: 'Why Selling Only in Facebook DMs Quietly Costs You Sales',
      km: 'ហេតុអ្វីការលក់តែក្នុង Facebook DM ធ្វើឲ្យអ្នកបាត់បង់ Sales ដោយមិនដឹងខ្លួន',
    },
    excerpt: {
      en: 'When buyers message at 11 PM asking for photos, sizes, or stock, waiting until morning often means they bought somewhere else. Here is how a website fixes that leak.',
      km: 'ពេល Customer ឆាតសួររូបភាព Size ឬ Stock នៅម៉ោង 11 យប់ បើត្រូវរង់ចាំដល់ព្រឹក ភាគច្រើនគេទិញពីហាងផ្សេងបាត់ហើយ។ នេះជារបៀបដែល Website ជួយដោះស្រាយ។',
    },
    readTime: { en: '4 min read', km: 'អាន 4 នាទី' },
    dateLabel: '2026',
    accent: '#a1e149',
    takeaways: [
      { en: 'Your website works 24/7 — even while you sleep or restocking inventory.', km: 'Website ធ្វើការ 24/7 — សូម្បីពេលអ្នកសម្រាក ឬរៀប Stock។' },
      { en: 'Buyers arrive in Telegram with the exact product they already picked.', km: 'Customer ឆាតមក Telegram ជាមួយឈ្មោះទំនិញដែលគេជ្រើសរួចជាស្រេច។' },
      { en: 'A real domain instantly makes your shop look established and trustworthy.', km: 'Domain ផ្ទាល់ខ្លួនជួយឲ្យ Online Shop មើលទៅ Professional និងគួរឲ្យទុកចិត្ត។' },
    ],
    sections: [
      {
        heading: {
          en: 'The hidden friction inside chat-only selling',
          km: 'បញ្ហាដែលលាក់ខ្លួនក្នុងការលក់តាម Chat តែមួយ',
        },
        body: {
          en: 'Social media is great for attention, but terrible as a filing cabinet. Old posts bury your best sellers, customers scroll endlessly to compare options, and you end up typing the exact same replies fifty times a day. Every extra minute spent digging for a photo creates doubt.',
          km: 'Social Media ល្អសម្រាប់ទាក់ទាញ Attention ប៉ុន្តែមិនសមសម្រាប់រៀបទំនិញទេ។ Post ចាស់ៗលាក់ទំនិញលក់ដាច់ Customer ត្រូវ Scroll រកយូរ ហើយអ្នកត្រូវ Copy-Paste ចម្លើយដដែលៗរាល់ថ្ងៃ។',
        },
      },
      {
        heading: {
          en: 'Let your website answer the first 80% of questions',
          km: 'ឲ្យ Website ឆ្លើយសំណួរ 80% ដំបូងជំនួសអ្នក',
        },
        body: {
          en: 'A clean, fast website organizes every category, photo, size, opening hour, and warranty detail in one calm place. Instead of asking “Do you have more photos?”, shoppers browse freely, build confidence, and tap one button to send a ready-made order brief straight to your Telegram.',
          km: 'Website ស្អាត និងដើរលឿន រៀបចំ Category, រូបភាព, Size, ម៉ោងបើកហាង និង Warranty ក្នុងកន្លែងតែមួយ។ Customer មើលដោយខ្លួនឯង មានទំនុកចិត្ត ហើយចុចតែមួយដងដើម្បីផ្ញើ Order ទៅ Telegram អ្នក។',
        },
      },
      {
        heading: {
          en: 'Social media brings attention. Your website closes trust.',
          km: 'Social Media នាំភ្ញៀវមក។ Website បង្កើត Trust។',
        },
        body: {
          en: 'You do not have to stop posting on Facebook or TikTok. Keep using them to reach people — just point your bio link, pinned posts, and ads to a fast CodeForge website that turns casual scrollers into serious inquiries.',
          km: 'អ្នកមិនបាច់ឈប់ Post លើ Facebook ឬ TikTok ទេ។ បន្តប្រើវាដើម្បីទាញ Traffic — គ្រាន់តែដាក់ Link ទៅកាន់ Website CodeForge ឲ្យវាជួយបម្លែង Viewer ទៅជា Customer ពិតប្រាកដ។',
        },
      },
    ],
  },
  {
    slug: 'mobile-first-ecommerce-blueprint',
    type: 'case-study',
    typeLabel: { en: 'Case Study', km: 'Case Study' },
    title: {
      en: 'Case Study Blueprint: Turning a Chat-Based Shop Into a Fast Mobile Storefront',
      km: 'Case Study: បម្លែង Online Shop ពីការលក់តាម Chat មកជា Mobile Storefront ដើរលឿន',
    },
    excerpt: {
      en: 'An illustrative walkthrough of how a modern clothing shop can structure product discovery, speed, and Telegram checkout to build instant buyer confidence.',
      km: 'ឧទាហរណ៍ជាក់ស្តែង (Illustrative Blueprint) ពីរបៀបដែល Fashion Shop រៀបចំ Catalog, Speed និង Telegram Checkout ឲ្យ Customer ទុកចិត្តភ្លាម។',
    },
    readTime: { en: '5 min read', km: 'អាន 5 នាទី' },
    dateLabel: '2026',
    accent: '#26cf8c',
    takeaways: [
      { en: 'Design for thumb-scrolling phones first — that is where most local buyers browse.', km: 'Design សម្រាប់ Mobile-First ព្រោះ Customer ភាគច្រើនមើលតាមទូរស័ព្ទ។' },
      { en: 'Keep navigation simple: 3 to 5 clear routes beat cluttered mega-menus.', km: 'Navigation សាមញ្ញ 3–5 ជម្រើស ងាយយល់ជាង Menu ស្មុគស្មាញ។' },
      { en: 'Pair every product with clear delivery, exchange, and contact reassurance.', km: 'បន្ថែមព័ត៌មាន Delivery និង Contact ច្បាស់ ដើម្បីកាត់បន្ថយការស្ទាក់ស្ទើរ។' },
    ],
    sections: [
      {
        heading: {
          en: 'Before: scattered links and hesitant first-time buyers',
          km: 'មុនពេលមាន Website: Link រាយប៉ាយ និង Customer ស្ទាក់ស្ទើរ',
        },
        body: {
          en: 'In our Sora Studio concept showcase, the typical online shop relied entirely on scrolling feeds. New visitors arriving from a boosted video had to hunt for current arrivals, check comments to guess availability, and message blindly to ask how ordering worked.',
          km: 'ក្នុង Sora Studio Concept Showcase ហាងទូទៅពឹងលើ Social Feed ទាំងស្រុង។ ភ្ញៀវថ្មីចុចចូលពី Ads ត្រូវអង្គុយរកទំនិញថ្មីៗ អាន Comment ស្មាន Stock និងឆាតសួររបៀប Order ពីដំបូង។',
        },
      },
      {
        heading: {
          en: 'The redesign: speed, clarity, and honest visual hierarchy',
          km: 'ការរចនាថ្មី: Speed, ភាពច្បាស់លាស់ និង Visual Hierarchy',
        },
        body: {
          en: 'Every screen loads lightweight markup with skeleton feedback so the shop feels responsive even on average mobile data. Crisp imagery sits above clean size chips, short descriptions, and a persistent CTA that opens Telegram with the selected product already filled in.',
          km: 'ទំព័រនីមួយៗ Load លឿន មាន Skeleton Loading ឲ្យមានអារម្មណ៍ Smooth សូម្បីលើអ៊ីនធឺណិត Mobile ធម្មតា។ រូបភាពច្បាស់ ជាមួយ Size Chips និង CTA ទៅ Telegram ភ្លាមៗ។',
        },
      },
      {
        heading: {
          en: 'Outcome: calmer workflow for the owner, smoother feel for buyers',
          km: 'លទ្ធផល: ម្ចាស់ហាងងាយស្រួលគ្រប់គ្រង Customer ទិញដោយទំនុកចិត្ត',
        },
        body: {
          en: 'Note: this is an illustrative concept blueprint, not a fabricated client claim. When applied to real shops, the goal stays simple — cut repetitive admin work, look far sharper than competitors, and protect your investment with a 2-month launch warranty.',
          km: 'ចំណាំ៖ នេះជា Concept Blueprint សម្រាប់បង្ហាញដំណើរការ មិនមែនលទ្ធផលប្រឌិតទេ។ គោលដៅគឺកាត់បន្ថយការងារឆ្លើយ Chat ដដែលៗ មើលទៅ Professional ជាងគូប្រកួត និងមាន 2-Month Warranty ការពារ។',
        },
      },
    ],
  },
  {
    slug: 'why-warranty-and-hosting-matter',
    type: 'guide',
    typeLabel: { en: 'Owner Guide', km: 'Owner Guide' },
    title: {
      en: 'What Happens After Launch? Why a 2-Month Warranty & Hosting Matter',
      km: 'មានអ្វីកើតឡើងក្រោយ Launch? ហេតុអ្វី 2-Month Warranty & Hosting សំខាន់',
    },
    excerpt: {
      en: 'Many freelancers disappear the day after delivery. Learn what proper post-launch protection looks like and how a care package keeps your site fast later on.',
      km: 'Developer ខ្លះបាត់ខ្លួនក្រោយប្រគល់ Website ភ្លាម។ ស្វែងយល់ពីអត្ថប្រយោជន៍នៃ 2-Month Warranty, Hosting និង Care Package សម្រាប់ថ្ងៃអនាគត។',
    },
    readTime: { en: '3 min read', km: 'អាន 3 នាទី' },
    dateLabel: '2026',
    accent: '#0cc0ed',
    takeaways: [
      { en: 'Launch day is the start of your website, not the finish line.', km: 'ថ្ងៃ Launch គឺជាការចាប់ផ្តើម មិនមែនជាទីបញ្ចប់ទេ។' },
      { en: 'A 2-month warranty covers bugs, layout tweaks, and real-world phone issues safely.', km: '2-Month Warranty ការពារលើ Bug, Layout tweaks និងបញ្ហាលើទូរស័ព្ទពិត។' },
      { en: 'Hosting setup and optional later care mean you never stress about servers.', km: 'Hosting Setup និង Care Package ក្រោយមក ជួយឲ្យអ្នកមិនបាច់ឈឺក្បាលរឿង Technical។' },
    ],
    sections: [
      {
        heading: {
          en: 'The biggest fear business owners have when hiring a freelancer',
          km: 'ការព្រួយបារម្ភធំបំផុតរបស់ម្ចាស់អាជីវកម្មពេលជួល Freelancer',
        },
        body: {
          en: 'Almost every shop owner has heard a story: someone pays for a site, notices a broken button two weeks later, and the developer stops replying. Trust is not built with flashy promises — it is built with clear after-launch accountability.',
          km: 'ម្ចាស់ហាងជាច្រើនធ្លាប់ឮរឿងថា៖ ធ្វើ Website រួចពីរសប្តាហ៍ ឃើញប៊ូតុងខូច តែទាក់ទងអ្នកធ្វើលែងបាន។ ទំនុកចិត្តពិតកើតចេញពីការទទួលខុសត្រូវក្រោយ Launch។',
        },
      },
      {
        heading: {
          en: 'What is included with every CodeForge build',
          km: 'អ្វីដែល CodeForge ផ្តល់ជូនក្រោយ Launch',
        },
        body: {
          en: 'Every project comes with full build delivery, clean hosting setup so your domain and SSL stay secure, and a 2-month warranty window. If a real visitor hits a glitch or you catch a small spacing fix after going live, I take care of it.',
          km: 'Project នីមួយៗរួមបញ្ចូលការ Build ពេញលេញ, Hosting & SSL Setup រួចរាល់ និង 2-Month Warranty។ បើមាន Glitch ឬត្រូវកែ Layout តូចៗក្រោយ Go Live ខ្ញុំជួយដោះស្រាយជូន។',
        },
      },
      {
        heading: {
          en: 'Growing later? Switch on the Care Package',
          km: 'ចង់បន្ថែមមុខងារថ្ងៃក្រោយ? ប្រើ Care Package',
        },
        body: {
          en: 'Once your business expands — new seasonal campaigns, extra products, fresh landing pages, or bilingual content updates — the optional Care Package keeps your website updated, fast, and monitored without hiring a full-time developer.',
          km: 'ពេលអាជីវកម្មរីកចម្រើន — ចង់បន្ថែម Promotion ថ្មី ទំនិញថ្មី ឬ Landing Page ថ្មី — Care Package ជួយថែទាំ និង Update Website ឲ្យនៅតែលឿន និងទាន់សម័យ។',
        },
      },
    ],
  },
  {
    slug: 'five-second-trust-test',
    type: 'growth',
    typeLabel: { en: 'Business Growth', km: 'Business Growth' },
    title: {
      en: 'The 5-Second Trust Test Every Customer Runs Before Ordering',
      km: '5-Second Trust Test ដែល Customer គ្រប់រូបពិនិត្យមុនសម្រេចចិត្តទិញ',
    },
    excerpt: {
      en: 'Before reading a single paragraph, visitors silently ask four questions. Pass all four and inquiries come naturally.',
      km: 'មុននឹងអានអត្ថបទមួយជួរ Visitor សួរសំណួរ 4 យ៉ាងក្នុងចិត្ត។ បើ Website អ្នកឆ្លើយបានលឿន Customer នឹងទាក់ទងមកដោយធម្មជាតិ។',
    },
    readTime: { en: '3 min read', km: 'អាន 3 នាទី' },
    dateLabel: '2026',
    accent: '#a1e149',
    takeaways: [
      { en: 'Speed signals reliability — slow sites feel abandoned.', km: 'Speed បង្ហាញពីភាពទុកចិត្ត — Website យឺតធ្វើឲ្យភ្ញៀវចេញ។' },
      { en: 'Clear headlines beat clever slogans every time.', km: 'Headline ច្បាស់ល្អជាងពាក្យស្លោកពិបាកយល់។' },
      { en: 'Direct human contact (Telegram / Phone) lowers buying anxiety instantly.', km: 'Contact ផ្ទាល់ (Telegram / Phone) ជួយកាត់បន្ថយការស្ទាក់ស្ទើរភ្លាម។' },
    ],
    sections: [
      {
        heading: {
          en: '1. Does this load right away on my phone?',
          km: '1. តើ Website បើកលឿនលើទូរស័ព្ទខ្ញុំអត់?',
        },
        body: {
          en: 'Most shoppers tap a link from Telegram, Facebook, or Instagram on cellular data. If a screen stays blank or lags while scrolling, they tap back before even seeing your brand name.',
          km: 'Customer ភាគច្រើនចុច Link ពី Telegram ឬ Facebook ដោយប្រើ Mobile Data។ បើទំព័រទទេ ឬ Scroll យឺត គេចុចត្រឡប់ក្រោយភ្លាម។',
        },
      },
      {
        heading: {
          en: '2. Do I instantly understand what you sell and who it is for?',
          km: '2. តើខ្ញុំយល់ភ្លាមទេថាអ្នកលក់អ្វី ហើយជួយអ្នកណា?',
        },
        body: {
          en: 'Your hero section has one job: state clearly what your business offers, why it helps, and what to click next. No mystery headlines, no walls of text.',
          km: 'Hero Section មានតួនាទីតែមួយ៖ ប្រាប់ឲ្យច្បាស់ថាអ្នកផ្តល់អ្វី មានប្រយោជន៍យ៉ាងណា និងគួរចុចប៊ូតុងណាបន្ទាប់។',
        },
      },
      {
        heading: {
          en: '3. Can I reach a real person easily if I have a question?',
          km: '3. តើខ្ញុំអាចទាក់ទងមនុស្សពិតបានងាយទេបើមានសំណួរ?',
        },
        body: {
          en: 'Putting Telegram, phone, email, and clear operating info in easy reach turns silent browsers into active conversations — especially for local business owners who value personal relationships.',
          km: 'ដាក់ Telegram, Phone និង Email ឲ្យងាយចុច ជួយបម្លែងអ្នកមើលស្ងាត់ៗទៅជាការសន្ទនាទិញលក់ពិតប្រាកដ។',
        },
      },
    ],
  },
];
