'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import HeroCollage from '@/components/ui/HeroCollage';
import ValueProposition from '@/components/ui/ValueProposition';
import AuthorityMarquee from '@/components/ui/AuthorityMarquee';
import LogicInfographic from '@/components/ui/LogicInfographic';
import WorkShowcase from '@/components/ui/WorkShowcase';
import ServiceBlueprint from '@/components/ui/ServiceBlueprint';
import BrandMasterSection from '@/components/ui/BrandMasterSection';
import Testimonials from '@/components/ui/Testimonials';
import FaqSection from '@/components/ui/FaqSection';
import StrategicPartnerships from '@/components/ui/StrategicPartnerships';
import PortfolioSection from '@/components/ui/PortfolioSection';
import { useRef } from 'react';

const GOLD = '#ffd627';
const GOLD_DARK = '#ccab1f';

/* ── Shared section entrance variants ── */
export const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});


export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);

  return (
    <main className="min-h-screen text-neutral-900 overflow-x-hidden"
      style={{ background: 'linear-gradient(180deg,#0f0f0f 0%,#0f0d0a 18%,#ffffff 44%)' }}>

      {/* ══════════════════════════════════════════
          1. LUXURY HERO — deep dark → white gradient
      ══════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative w-full min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
      >
        {/* ── Clean minimal background — pure CSS, zero DOM shapes ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 55% 50% at 78% 40%, rgba(255, 214, 39,0.13) 0%, transparent 70%),
              radial-gradient(ellipse 40% 35% at 15% 75%, rgba(255, 214, 39,0.07) 0%, transparent 65%)
            `,
          }}
        />

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 lg:gap-6 items-center relative z-10"
        >
          {/* ── LEFT: Copy ── */}
          <div className="flex flex-col items-start text-left lg:pr-8">

            {/* Badge */}
            <motion.div {...stagger(0)} className="mb-7">
              <span
                className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[11px] font-montserrat font-semibold uppercase tracking-[0.2em]"
                style={{
                  background: 'linear-gradient(135deg,#ffd627,#ccab1f)',
                  color: '#fff',
                  boxShadow: '0 0 30px rgba(255, 214, 39,0.35)',
                }}
              >
                ✦ LOGIC MAKES MAGICZ.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...stagger(0.09)}
              className="text-[clamp(2.2rem,5vw,5rem)] font-bebas font-bold tracking-[0.02em] leading-[0.9] mb-6"
              style={{ color: '#fff' }}
            >
              Branding is <br />
              not decoration.<br />
              <span className="shimmer-gold">Psychological <br />
                Logic Creation.</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              {...stagger(0.18)}
              className="text-base sm:text-lg leading-relaxed mb-9 max-w-xl"
              style={{ color: 'rgba(255,255,255,0.62)' }}
            >
              We’re the end-to-end creative squad that’s absolutely crazy about turning your brand into an audience magnet.
            </motion.p>

            {/* CTAs */}
            <motion.div {...stagger(0.27)} className="flex flex-wrap gap-3 mb-11">
              <Link
                href="/contact?subject=Brand%20Identity&source=homepage"
                id="hero-cta-primary"
                className="btn-gold-glow inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm text-black transition-all hover:scale-[1.04] active:scale-95"
                style={{
                  background: `linear-gradient(135deg,${GOLD} 0%,#ffe57a 50%,${GOLD_DARK} 100%)`,
                  boxShadow: `0 4px 14px rgba(255, 214, 39,0.25)`,
                }}
              >
                Free Consultation Call
              </Link>
              <Link
                href="/packages"
                id="hero-cta-secondary"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-[1.04] active:scale-95"
                style={{
                  border: `1.5px solid rgba(255, 214, 39,0.4)`,
                  color: 'rgba(255,255,255,0.85)',
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                explore service package ✦
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              {...stagger(0.36)}
              className="flex flex-wrap items-center gap-5 sm:gap-8"
            >
              {[
                { value: '30+', label: 'Visionary Brands' },
                { value: '10x', label: 'Avg. ROI' },
                { value: '3', label: 'Ecosystems' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-5 sm:gap-8">
                  {i > 0 && <div className="h-8 w-px" style={{ background: 'rgba(255, 214, 39,0.25)' }} />}
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold leading-none"
                      style={{ color: i === 0 ? GOLD : '#fff' }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Collage ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
            className="relative w-full h-full self-stretch min-h-[420px] lg:min-h-0 mt-10 lg:mt-0"
          >
            <HeroCollage />
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(255, 214, 39,0.5)' }}>
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="w-px h-8"
            style={{ background: 'linear-gradient(to bottom, rgba(255, 214, 39,0.5), transparent)' }}
          />
        </motion.div>
      </section>

      {/* ══ 2. Authority Marquee ══ */}
      <AuthorityMarquee />

      {/* ══ 3. Value Proposition ══ */}
      <ValueProposition />

      {/* ══════════════════════════════════════════
          SHOWCASE IMAGE
      ══════════════════════════════════════════ */}
      <section className="w-full bg-[#0f0f0f]">
        <Image 
          src="/services/fillup showcare.webp" 
          alt="Brand Magicz Services Showcase" 
          width={1920} 
          height={1080} 
          quality={100}
          className="w-full h-auto object-cover"
        />
      </section>

      {/* ══ 4. Work Showcase ══ */}
      <WorkShowcase />

      {/* ══ 4.5. Portfolio Section ══ */}
      <PortfolioSection />

      {/* ══ 5. Service Blueprint ══ */}
      <ServiceBlueprint />

      {/* ══ 6. Brand Master ══ */}
      <BrandMasterSection />

      {/* ══ 7. Logic Infographic ══ */}
      <LogicInfographic />

      {/* ══ 8. Testimonials ══ */}
      <Testimonials />

      {/* ══ 9. Strategic Partnerships ══ */}
      <StrategicPartnerships />

      {/* ══ 10. FAQ ══ */}
      <FaqSection />
    </main>
  );
}
