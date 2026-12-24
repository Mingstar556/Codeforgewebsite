import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';
import { SeoHead } from '../components/ui/SeoHead';
import { MacBookEntrance } from '../components/home/MacBookEntrance';
import { HeroSection } from '../components/home/HeroSection';
import { KineticTypeBand } from '../components/home/KineticTypeBand';
import { ContrastStrip } from '../components/home/ContrastStrip';
import { PhoneScrollShowcase } from '../components/home/PhoneScrollShowcase';
import { IndustriesSection } from '../components/home/IndustriesSection';
import { FeatureBandSection } from '../components/home/FeatureBandSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { TrustGridSection } from '../components/home/TrustGridSection';
import { ProjectsRailSection } from '../components/home/ProjectsRailSection';
import { InsightsPreviewSection } from '../components/home/InsightsPreviewSection';
import { ReadinessCheckSection } from '../components/home/ReadinessCheckSection';
import { WarrantyCareSection } from '../components/home/WarrantyCareSection';
import { CarePackagesSection } from '../components/home/CarePackagesSection';
import { ClosingCtaSection } from '../components/home/ClosingCtaSection';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const { lang } = useLanguage();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Universal GSAP scroll rise-up reveal across all marked blocks
        gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    const id = window.setTimeout(() => {
      document.fonts?.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }, 80);

    return () => {
      active = false;
      window.clearTimeout(id);
      mm.revert();
    };
  }, [lang]);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="codeforge.site — Freelance Web Developer & Designer"
        description="Fast, modern, mobile-first websites for online shop owners and growing businesses. Build, 2-month warranty, hosting, and optional care package."
      />
      <MacBookEntrance />
      <HeroSection />
      <KineticTypeBand />
      <ContrastStrip />
      <PhoneScrollShowcase />
      <IndustriesSection />
      <FeatureBandSection />
      <ProcessSection />
      <TrustGridSection />
      <ProjectsRailSection />
      <InsightsPreviewSection />
      <ReadinessCheckSection />
      <WarrantyCareSection />
      <CarePackagesSection />
      <ClosingCtaSection />
    </div>
  );
}
