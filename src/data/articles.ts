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
    typeLabel: { en: 'Business Growth', km: 'Business Growth', cn: '业务增长' },
    title: {
      en: 'Why Selling Only in Facebook DMs Quietly Costs You Sales',
      km: 'ហេតុអ្វីការលក់តែក្នុង Facebook DM ធ្វើឲ្យអ្នកបាត់បង់ Sales ដោយមិនដឹងខ្លួន',
      cn: '为什么只靠 Facebook 私信卖货会悄悄流失订单',
    },
    excerpt: {
      en: 'When buyers message at 11 PM asking for photos, sizes, or stock, waiting until morning often means they bought somewhere else. Here is how a website fixes that leak.',
      km: 'ពេល Customer ឆាតសួររូបភាព Size ឬ Stock នៅម៉ោង 11 យប់ បើត្រូវរង់ចាំដល់ព្រឹក ភាគច្រើនគេទិញពីហាងផ្សេងបាត់ហើយ។ នេះជារបៀបដែល Website ជួយដោះស្រាយ។',
      cn: '当买家在晚上 11 点发消息问图片、尺码或库存时，等到早上回复往往意味着他们已在别家下单。看看独立网站如何堵住这个流失缺口。',
    },
    readTime: { en: '4 min read', km: 'អាន 4 នាទី', cn: '阅读约 4 分钟' },
    dateLabel: '2026',
    accent: '#a1e149',
    takeaways: [
      {
        en: 'Your website works 24/7 — even while you sleep or restock inventory.',
        km: 'Website ធ្វើការ 24/7 — សូម្បីពេលអ្នកសម្រាក ឬរៀប Stock។',
        cn: '网站 24/7 全天候营业——即使你在休息或补货时也照常接单。',
      },
      {
        en: 'Buyers arrive in Telegram with the exact product they already picked.',
        km: 'Customer ឆាតមក Telegram ជាមួយឈ្មោះទំនិញដែលគេជ្រើសរួចជាស្រេច។',
        cn: '买家进入 Telegram 时，已带着选好的具体商品信息。',
      },
      {
        en: 'A real domain instantly makes your shop look established and trustworthy.',
        km: 'Domain ផ្ទាល់ខ្លួនជួយឲ្យ Online Shop មើលទៅ Professional និងគួរឲ្យទុកចិត្ត។',
        cn: '独立域名能立刻让网店显得更专业、更值得信赖。',
      },
    ],
    sections: [
      {
        heading: {
          en: 'The hidden friction inside chat-only selling',
          km: 'បញ្ហាដែលលាក់ខ្លួនក្នុងការលក់តាម Chat តែមួយ',
          cn: '纯私信成交中隐藏的摩擦成本',
        },
        body: {
          en: 'Social media is great for attention, but terrible as a filing cabinet. Old posts bury your best sellers, customers scroll endlessly to compare options, and you end up typing the exact same replies fifty times a day. Every extra minute spent digging for a photo creates doubt.',
          km: 'Social Media ល្អសម្រាប់ទាក់ទាញ Attention ប៉ុន្តែមិនសមសម្រាប់រៀបទំនិញទេ។ Post ចាស់ៗលាក់ទំនិញលក់ដាច់ Customer ត្រូវ Scroll រកយូរ ហើយអ្នកត្រូវ Copy-Paste ចម្លើយដដែលៗរាល់ថ្ងៃ។',
          cn: '社交媒体适合吸引流量，却不适合当商品档案库。旧帖会淹没爆款，客户需要反复滑动对比，而你每天要重复输入几十遍相同回复。找图多花一分钟，客户就多一分犹豫。',
        },
      },
      {
        heading: {
          en: 'Let your website answer the first 80% of questions',
          km: 'ឲ្យ Website ឆ្លើយសំណួរ 80% ដំបូងជំនួសអ្នក',
          cn: '让网站替你回答前 80% 的常见问题',
        },
        body: {
          en: 'A clean, fast website organizes every category, photo, size, opening hour, and warranty detail in one calm place. Instead of asking “Do you have more photos?”, shoppers browse freely, build confidence, and tap one button to send a ready-made order brief straight to your Telegram.',
          km: 'Website ស្អាត និងដើរលឿន រៀបចំ Category, រូបភាព, Size, ម៉ោងបើកហាង និង Warranty ក្នុងកន្លែងតែមួយ។ Customer មើលដោយខ្លួនឯង មានទំនុកចិត្ត ហើយចុចតែមួយដងដើម្បីផ្ញើ Order ទៅ Telegram អ្នក។',
          cn: '一个简洁高速的网站会把分类、图片、尺码、营业时间与售后保障整理在同一处。顾客无需再问“有更多图吗？”，自由浏览建立信任后，点一下按钮即可把整理好的订单需求发到你的 Telegram。',
        },
      },
      {
        heading: {
          en: 'Social media brings attention. Your website closes trust.',
          km: 'Social Media នាំភ្ញៀវមក។ Website បង្កើត Trust។',
          cn: '社交媒体带来关注，网站负责锁定信任。',
        },
        body: {
          en: 'You do not have to stop posting on Facebook or TikTok. Keep using them to reach people — just point your bio link, pinned posts, and ads to a fast CodeForge website that turns casual scrollers into serious inquiries.',
          km: 'អ្នកមិនបាច់ឈប់ Post លើ Facebook ឬ TikTok ទេ។ បន្តប្រើវាដើម្បីទាញ Traffic — គ្រាន់តែដាក់ Link ទៅកាន់ Website CodeForge ឲ្យវាជួយបម្លែង Viewer ទៅជា Customer ពិតប្រាកដ។',
          cn: '你不必停止更新 Facebook 或 TikTok。继续用它们触达潜在顾客，只需把主页简介、置顶帖和广告链接指向你的 CodeForge 高速网站，就能把路过观众转化为真实询盘。',
        },
      },
    ],
  },
  {
    slug: 'mobile-first-ecommerce-blueprint',
    type: 'case-study',
    typeLabel: { en: 'Case Study', km: 'Case Study', cn: '案例研究' },
    title: {
      en: 'Case Study Blueprint: Turning a Chat-Based Shop Into a Fast Mobile Storefront',
      km: 'Case Study Blueprint: បម្លែង Online Shop ពីការលក់តាម Chat មកជា Mobile Storefront ដើរលឿន',
      cn: '案例蓝图：将私信小店升级为高速移动电商网站',
    },
    excerpt: {
      en: 'An illustrative walkthrough of how a modern clothing shop can structure product discovery, speed, and Telegram checkout to build instant buyer confidence.',
      km: 'ឧទាហរណ៍ជាក់ស្តែង (Illustrative Blueprint) ពីរបៀបដែល Fashion Shop រៀបចំ Catalog, Speed និង Telegram Checkout ឲ្យ Customer ទុកចិត្តភ្លាម។',
      cn: '拆解一家现代服饰网店如何规划商品发现、加载速度与 Telegram 下单流程，在打开瞬间建立买家信任。',
    },
    readTime: { en: '5 min read', km: 'អាន 5 នាទី', cn: '阅读约 5 分钟' },
    dateLabel: '2026',
    accent: '#26cf8c',
    takeaways: [
      {
        en: 'Design for thumb-scrolling phones first — that is where most local buyers browse.',
        km: 'Design សម្រាប់ Mobile-First ព្រោះ Customer ភាគច្រើនមើលតាមទូរស័ព្ទ។',
        cn: '优先为手机拇指滑动设计——绝大多数本地买家都用手机浏览。',
      },
      {
        en: 'Keep navigation simple: 3 to 5 clear routes beat cluttered mega-menus.',
        km: 'Navigation សាមញ្ញ 3–5 ជម្រើស ងាយយល់ជាង Menu ស្មុគស្មាញ។',
        cn: '保持导航简洁：3 到 5 个清晰入口远胜于复杂庞大的菜单。',
      },
      {
        en: 'Pair every product with clear delivery, exchange, and contact reassurance.',
        km: 'បន្ថែមព័ត៌មាន Delivery និង Contact ច្បាស់ ដើម្បីកាត់បន្ថយការស្ទាក់ស្ទើរ។',
        cn: '为每件商品配上清晰的配送、退换与联系保障，打消购买顾虑。',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Before: scattered links and hesitant first-time buyers',
          km: 'មុនពេលមាន Website: Link រាយប៉ាយ និង Customer ស្ទាក់ស្ទើរ',
          cn: '改造前：链接分散，新客犹豫不决',
        },
        body: {
          en: 'Consider a typical clothing shop that relies entirely on scrolling social feeds. New visitors arriving from a boosted video have to hunt for current arrivals, check comments to guess availability, and message blindly to ask how ordering works.',
          km: 'ហាងសម្លៀកបំពាក់ទូទៅពឹងលើ Social Feed ទាំងស្រុង។ ភ្ញៀវថ្មីចុចចូលពី Ads ត្រូវអង្គុយរកទំនិញថ្មីៗ អាន Comment ស្មាន Stock និងឆាតសួររបៀប Order ពីដំបូង។',
          cn: '在典型的概念演示中，网店完全依赖信息流动态。从推广视频进来的新访客不得不翻找新款、翻评论猜库存，再盲发私信询问下单方式。',
        },
      },
      {
        heading: {
          en: 'The redesign: speed, clarity, and honest visual hierarchy',
          km: 'ការរចនាថ្មី: Speed, ភាពច្បាស់លាស់ និង Visual Hierarchy',
          cn: '重构方案：速度、清晰度与诚实的视觉层级',
        },
        body: {
          en: 'Every screen loads lightweight markup with skeleton feedback so the shop feels responsive even on average mobile data. Crisp imagery sits above clean size chips, short descriptions, and a persistent CTA that opens Telegram with the selected product already filled in.',
          km: 'ទំព័រនីមួយៗ Load លឿន មាន Skeleton Loading ឲ្យមានអារម្មណ៍ Smooth សូម្បីលើអ៊ីនធឺណិត Mobile ធម្មតា។ រូបភាពច្បាស់ ជាមួយ Size Chips និង CTA ទៅ Telegram ភ្លាមៗ។',
          cn: '每个页面都采用轻量结构与骨架屏反馈，即使在普通移动网络下也响应迅速。清晰大图搭配简洁尺码标签、简短说明以及固定按钮，一键唤起 Telegram 并预填所选商品。',
        },
      },
      {
        heading: {
          en: 'Outcome: calmer workflow for the owner, smoother feel for buyers',
          km: 'លទ្ធផល: ម្ចាស់ហាងងាយស្រួលគ្រប់គ្រង Customer ទិញដោយទំនុកចិត្ត',
          cn: '效果：店主接单更从容，买家下单更顺畅',
        },
        body: {
          en: 'This blueprint shows the structure CodeForge applies to real shops — cut repetitive admin work, look far sharper than competitors, and protect your investment with a 2-month launch warranty.',
          km: 'Blueprint នេះបង្ហាញពីរចនាសម្ព័ន្ធដែល CodeForge ប្រើសម្រាប់ហាងពិតៗ — កាត់បន្ថយការងារឆ្លើយ Chat ដដែលៗ មើលទៅ Professional ជាងគូប្រកួត និងមាន 2-Month Warranty ការពារ។',
          cn: '说明：此为示例概念蓝图，而非虚构客户数据。落地到真实店铺时，目标很纯粹——减少重复客服工作、呈现优于同行的专业形象，并提供 2 个月上线质保。',
        },
      },
    ],
  },
  {
    slug: 'why-warranty-and-hosting-matter',
    type: 'guide',
    typeLabel: { en: 'Owner Guide', km: 'Owner Guide', cn: '店主指南' },
    title: {
      en: 'What Happens After Launch? Why a 2-Month Warranty & Hosting Matter',
      km: 'មានអ្វីកើតឡើងក្រោយ Launch? ហេតុអ្វី 2-Month Warranty & Hosting សំខាន់',
      cn: '上线之后怎么办？为什么 2 个月质保与托管同样重要',
    },
    excerpt: {
      en: 'Many freelancers disappear the day after delivery. Learn what proper post-launch protection looks like and how a care package keeps your site fast later on.',
      km: 'Developer ខ្លះបាត់ខ្លួនក្រោយប្រគល់ Website ភ្លាម។ ស្វែងយល់ពីអត្ថប្រយោជន៍នៃ 2-Month Warranty, Hosting និង Care Package សម្រាប់ថ្ងៃអនាគត។',
      cn: '不少外包在交付第二天就失联。了解可靠的售后保障包括什么，以及后期维护套餐如何让网站持续高速运行。',
    },
    readTime: { en: '3 min read', km: 'អាន 3 នាទី', cn: '阅读约 3 分钟' },
    dateLabel: '2026',
    accent: '#0cc0ed',
    takeaways: [
      {
        en: 'Launch day is the start of your website, not the finish line.',
        km: 'ថ្ងៃ Launch គឺជាការចាប់ផ្តើម មិនមែនជាទីបញ្ចប់ទេ។',
        cn: '上线日只是网站的开始，而不是终点。',
      },
      {
        en: 'A 2-month warranty covers bugs, layout tweaks, and real-world phone issues safely.',
        km: '2-Month Warranty ការពារលើ Bug, Layout tweaks និងបញ្ហាលើទូរស័ព្ទពិត។',
        cn: '2 个月质保涵盖 Bug 修复、排版微调与真机适配问题。',
      },
      {
        en: 'Hosting setup and optional later care mean you never stress about servers.',
        km: 'Hosting Setup និង Care Package ក្រោយមក ជួយឲ្យអ្នកមិនបាច់ឈឺក្បាលរឿង Technical។',
        cn: '托管配置与可选后期维护，让你完全不用为服务器操心。',
      },
    ],
    sections: [
      {
        heading: {
          en: 'The biggest fear business owners have when hiring a freelancer',
          km: 'ការព្រួយបារម្ភធំបំផុតរបស់ម្ចាស់អាជីវកម្មពេលជួល Freelancer',
          cn: '店主找自由开发者时最担心的问题',
        },
        body: {
          en: 'Almost every shop owner has heard a story: someone pays for a site, notices a broken button two weeks later, and the developer stops replying. Trust is not built with flashy promises — it is built with clear after-launch accountability.',
          km: 'ម្ចាស់ហាងជាច្រើនធ្លាប់ឮរឿងថា៖ ធ្វើ Website រួចពីរសប្តាហ៍ ឃើញប៊ូតុងខូច តែទាក់ទងអ្នកធ្វើលែងបាន។ ទំនុកចិត្តពិតកើតចេញពីការទទួលខុសត្រូវក្រោយ Launch។',
          cn: '几乎每位店主都听过类似经历：花钱做了网站，两周后发现按钮点不了，却再也联系不上开发者。真正的信任不是靠夸大承诺，而是靠清晰的售后担当。',
        },
      },
      {
        heading: {
          en: 'What is included with every CodeForge build',
          km: 'អ្វីដែល CodeForge ផ្តល់ជូនក្រោយ Launch',
          cn: '每个 CodeForge 项目默认包含什么',
        },
        body: {
          en: 'Every project comes with full build delivery, clean hosting setup so your domain and SSL stay secure, and a 2-month warranty window. If a real visitor hits a glitch or you spot a small spacing issue after going live, I take care of it.',
          km: 'Project នីមួយៗរួមបញ្ចូលការ Build ពេញលេញ, Hosting & SSL Setup រួចរាល់ និង 2-Month Warranty។ បើមាន Glitch ឬត្រូវកែ Layout តូចៗក្រោយ Go Live ខ្ញុំជួយដោះស្រាយជូន។',
          cn: '每个项目都包含完整开发交付、清晰的托管与 SSL 安全配置，以及 2 个月质保期。上线后如遇真实访客反馈的异常或细节间距调整，我都会负责跟进解决。',
        },
      },
      {
        heading: {
          en: 'Growing later? Switch on the Care Package',
          km: 'ចង់បន្ថែមមុខងារថ្ងៃក្រោយ? ប្រើ Care Package',
          cn: '业务增长后？随时开启维护套餐',
        },
        body: {
          en: 'Once your business expands — new seasonal campaigns, extra products, fresh landing pages, or bilingual content updates — the optional Care Package keeps your website updated, fast, and monitored without hiring a full-time developer.',
          km: 'ពេលអាជីវកម្មរីកចម្រើន — ចង់បន្ថែម Promotion ថ្មី ទំនិញថ្មី ឬ Landing Page ថ្មី — Care Package ជួយថែទាំ និង Update Website ឲ្យនៅតែលឿន និងទាន់សម័យ។',
          cn: '当你的业务扩展——需要季节促销、上架新品、新落地页或多语言内容更新时，可选的维护套餐让你无需全职雇佣开发人员，也能让网站保持最新与高速。',
        },
      },
    ],
  },
  {
    slug: 'five-second-trust-test',
    type: 'growth',
    typeLabel: { en: 'Business Growth', km: 'Business Growth', cn: '业务增长' },
    title: {
      en: 'The 5-Second Trust Test Every Customer Runs Before Ordering',
      km: '5-Second Trust Test ដែល Customer គ្រប់រូបពិនិត្យមុនសម្រេចចិត្តទិញ',
      cn: '每位客户下单前都会做的“5 秒信任测试”',
    },
    excerpt: {
      en: 'Before reading a single paragraph, visitors silently ask three questions. Pass all three and inquiries come naturally.',
      km: 'មុននឹងអានអត្ថបទមួយជួរ Visitor សួរសំណួរ 3 យ៉ាងក្នុងចិត្ត។ បើ Website អ្នកឆ្លើយបានលឿន Customer នឹងទាក់ទងមកដោយធម្មជាតិ។',
      cn: '在读完第一段文字之前，访客心里就已经在默默判断了。快速通过这些考验，咨询自然会来。',
    },
    readTime: { en: '3 min read', km: 'អាន 3 នាទី', cn: '阅读约 3 分钟' },
    dateLabel: '2026',
    accent: '#a1e149',
    takeaways: [
      {
        en: 'Speed signals reliability — slow sites feel abandoned.',
        km: 'Speed បង្ហាញពីភាពទុកចិត្ត — Website យឺតធ្វើឲ្យភ្ញៀវចេញ។',
        cn: '速度代表可靠——加载缓慢的网站会让人觉得无人打理。',
      },
      {
        en: 'Clear headlines beat clever slogans every time.',
        km: 'Headline ច្បាស់ល្អជាងពាក្យស្លោកពិបាកយល់។',
        cn: '清晰直白的标题永远胜过晦涩的口号。',
      },
      {
        en: 'Direct human contact (Telegram / Phone) lowers buying anxiety instantly.',
        km: 'Contact ផ្ទាល់ (Telegram / Phone) ជួយកាត់បន្ថយការស្ទាក់ស្ទើរភ្លាម។',
        cn: '直接的人工联系入口（Telegram / 电话）能立刻降低下单顾虑。',
      },
    ],
    sections: [
      {
        heading: {
          en: '1. Does this load right away on my phone?',
          km: '1. តើ Website បើកលឿនលើទូរស័ព្ទខ្ញុំអត់?',
          cn: '1. 手机打开够不够快？',
        },
        body: {
          en: 'Most shoppers tap a link from Telegram, Facebook, or Instagram on cellular data. If a screen stays blank or lags while scrolling, they tap back before even seeing your brand name.',
          km: 'Customer ភាគច្រើនចុច Link ពី Telegram ឬ Facebook ដោយប្រើ Mobile Data។ បើទំព័រទទេ ឬ Scroll យឺត គេចុចត្រឡប់ក្រោយភ្លាម។',
          cn: '绝大多数顾客是在移动流量下从 Telegram、Facebook 或 Instagram 点进链接的。如果页面白屏或滑动卡顿，他们还没看到品牌名就已经退出了。',
        },
      },
      {
        heading: {
          en: '2. Do I instantly understand what you sell and who it is for?',
          km: '2. តើខ្ញុំយល់ភ្លាមទេថាអ្នកលក់អ្វី ហើយជួយអ្នកណា?',
          cn: '2. 我能立刻看懂你卖什么、适合谁吗？',
        },
        body: {
          en: 'Your hero section has one job: state clearly what your business offers, why it helps, and what to click next. No mystery headlines, no walls of text.',
          km: 'Hero Section មានតួនាទីតែមួយ៖ ប្រាប់ឲ្យច្បាស់ថាអ្នកផ្តល់អ្វី មានប្រយោជន៍យ៉ាងណា និងគួរចុចប៊ូតុងណាបន្ទាប់។',
          cn: '首屏只有一个任务：清楚说明你提供什么、有什么价值，以及下一步该点哪里。不要故作神秘，也不要堆砌长段文字。',
        },
      },
      {
        heading: {
          en: '3. Can I reach a real person easily if I have a question?',
          km: '3. តើខ្ញុំអាចទាក់ទងមនុស្សពិតបានងាយទេបើមានសំណួរ?',
          cn: '3. 有问题时我能方便联系到真人吗？',
        },
        body: {
          en: 'Putting Telegram, phone, email, and clear operating info in easy reach turns silent browsers into active conversations — especially for local business owners who value personal relationships.',
          km: 'ដាក់ Telegram, Phone និង Email ឲ្យងាយចុច ជួយបម្លែងអ្នកមើលស្ងាត់ៗទៅជាការសន្ទនាទិញលក់ពិតប្រាកដ។',
          cn: '把 Telegram、电话、邮箱与清晰的营业信息放在触手可及的位置，能把静默访客转化为真实对话——这对重视人情与信任的本地商户尤其重要。',
        },
      },
      {
        heading: {
          en: '4. Does this brand look active, real, and safe to buy from?',
          km: '4. តើ Brand នេះមើលទៅ Active ពិតប្រាកដ និងមានសុវត្ថិភាពក្នុងការទិញទេ?',
          cn: '4. 这个品牌看起来活跃、真实、值得放心下单吗？',
        },
        body: {
          en: 'Consistent visual branding, real product photos, clear warranty or exchange notes, and a live custom domain remove the final hesitation between browsing and ordering.',
          km: 'Branding ស្របគ្នា រូបភាពទំនិញពិត ព័ត៌មាន Warranty ឬការដូរទំនិញច្បាស់ និង Domain ផ្ទាល់ខ្លួន ជួយដកចេញការស្ទាក់ស្ទើរចុងក្រោយមុនពេល Order។',
          cn: '统一的品牌视觉、真实的商品实拍、清晰的质保与退换说明，加上独立域名，能消除访客从浏览到下单前的最后顾虑。',
        },
      },
    ],
  },
];
