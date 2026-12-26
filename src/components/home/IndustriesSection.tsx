import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Coffee, Gem, Monitor, ShoppingBag, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

const INDUSTRIES = [
  {
    icon: ShoppingBag,
    title: { en: 'Online Fashion & Apparel', km: 'Online Fashion & Apparel', cn: '服饰与时尚网店' },
    desc: { en: 'Clean lookbooks, size options, and instant Telegram order handoff.', km: 'Lookbook ស្អាត, Size Options និង Order តាម Telegram ភ្លាមៗ។', cn: '清晰的画册展示、尺码选项与一键 Telegram 下单衔接。' },
    link: '/work/april-store',
  },
  {
    icon: Gem,
    title: { en: 'Collectibles & Gift Studios', km: 'Collectibles & Gift Shops', cn: '潮玩收藏与礼品工作室' },
    desc: { en: 'Premium storefront trust for modular jewelry, drops, and limited editions.', km: 'Storefront មាន Trust ខ្ពស់ សម្រាប់ Jewelry និង Limited Drops។', cn: '为模块化饰品、限定发售与收藏品打造高级感可信门面。' },
    link: '/work/somphea-reak',
  },
  {
    icon: Coffee,
    title: { en: 'Cafes, Bakeries & Food', km: 'Cafes, Bakeries & Food', cn: '咖啡馆、烘焙与餐饮' },
    desc: { en: 'Interactive QR menus and smooth cart/pre-order flows with zero PDF zoom.', km: 'Interactive Menu & Pre-Order មិនបាច់ Zoom PDF លើទូរស័ព្ទ។', cn: '交互式扫码菜单与流畅购物车/预订体验，告别缩放 PDF。' },
    link: '/work/star-coffee',
  },
  {
    icon: Monitor,
    title: { en: 'Web Apps & Studios', km: 'Web Apps & Digital Studios', cn: 'Web 应用与数字工作室' },
    desc: { en: 'High-motion multi-chapter product sites built to feel cinematic and snappy.', km: 'Multi-Chapter Product Sites ដែល Cinematic និងដើរលឿន។', cn: '电影感多章节滚动动效产品官网，视觉震撼且响应迅捷。' },
    link: '/work/anajak-dev',
  },
  {
    icon: Sparkles,
    title: { en: 'Creators & Personal Brands', km: 'Creators & Personal Brands', cn: '内容创作者与个人品牌' },
    desc: { en: 'One fast bio-hub unifying campaigns, media, and brand collab inquiries.', km: 'Bio Hub តែមួយប្រមូល Media, Campaigns និង Contact ការងារ។', cn: '一个极速主页聚合作品、合作媒体与商务联系入口。' },
    link: '/work/june-my-star',
  },
  {
    icon: Briefcase,
    title: { en: 'Freelancers & Agencies', km: 'Freelancers & Business Sites', cn: '自由职业者与机构官网' },
    desc: { en: 'Bold portfolio websites that prove skill on load and turn views into leads.', km: 'Portfolio ទាក់ទាញ បង្ហាញស្នាដៃច្បាស់ និងទាញ Client ផ្ទាល់។', cn: '鲜明有力的作品集网站，打开即证明实力并高效转化客户。' },
    link: '/work/ming-portfolio',
  },
];

export function IndustriesSection() {
  const { bi, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-[var(--cf-border)] px-3.5 py-10 sm:px-8 sm:py-20 lg:py-28">
      <div
        className="cf-ghost-word pointer-events-none absolute -right-10 top-6 text-[22vw] leading-none lg:text-[18vw]"
        aria-hidden="true"
      >
        BUILD
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--cf-max-w)]">
        <div data-rise>
          <SectionHeading
            eyebrow={lang === 'km' ? 'សម្រាប់អាជីវកម្មណាខ្លះ' : lang === 'cn' ? '服务行业' : 'WHO I BUILD FOR'}
            title={
              lang === 'km'
                ? 'រចនា Website ឲ្យត្រូវនឹងប្រភេទអាជីវកម្មអ្នក។'
                : lang === 'cn'
                  ? '围绕真实业务打造，拒绝千篇一律的模板。'
                  : 'Built around real businesses, not cookie-cutter templates.'
            }
            subtitle={
              lang === 'km'
                ? 'ចុចមើល Real Project នីមួយៗ ដែលត្រូវនឹង Online Shop ឬ Brand របស់អ្នក។'
                : lang === 'cn'
                  ? '点击下方任意行业，查看已上线并针对该受众定制的真实案例。'
                  : 'Tap any industry below to inspect a real shipped project tailored for that audience.'
            }
          />
        </div>

        {/* 2 columns on mobile to cut scrolling time; 3 columns on desktop */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-5 lg:grid-cols-3">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title.en}
                to={item.link}
                data-rise
                className="cf-card-hover group relative flex flex-col justify-between rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-3.5 active:scale-[0.98] sm:rounded-3xl sm:p-7"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--cf-border-strong)] bg-[#070b0d] text-[var(--cf-lime)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold leading-snug text-[var(--cf-ink)] transition-colors duration-300 group-hover:text-[var(--cf-lime)] sm:mt-5 sm:text-xl">
                    {bi(item.title)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--cf-ink-muted)] sm:mt-2.5 sm:text-sm">
                    {bi(item.desc)}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--cf-ink-soft)] transition-colors duration-300 group-hover:text-[var(--cf-lime)] sm:mt-6 sm:gap-1.5 sm:text-xs sm:tracking-[0.18em]">
                  <span>{lang === 'km' ? 'មើល Project' : lang === 'cn' ? '查看案例' : 'See example'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
