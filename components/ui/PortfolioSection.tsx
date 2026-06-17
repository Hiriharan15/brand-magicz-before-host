'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const GOLD = '#ffd627';
const GOLD_DARK = '#ccab1f';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

interface PortfolioCardProps {
  src: string;
  title: string;
  className?: string;
  aspectRatio?: string;
}

function PortfolioCard({ src, title, className = '', aspectRatio = 'aspect-square' }: PortfolioCardProps) {
  return (
    <motion.div 
      variants={fadeUp(0.1)}
      className={`group relative overflow-hidden rounded-[32px] bg-[#1a1a1a] ${aspectRatio} ${className}`}
    >
      <Image
        src={src}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
      
      {/* Title Label */}
      <div className="absolute bottom-6 right-6 lg:bottom-8 lg:right-8">
        <h3 className="text-sm font-bold text-white lg:text-base border-b border-white/30 pb-1">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  return (
    <section className="relative bg-[#0f0f0f] py-24 md:py-32 overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        
        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* COLUMN 1 */}
          <div className="flex flex-col gap-6 lg:gap-8">
            <motion.div {...fadeUp(0)} className="flex flex-col justify-center h-full mb-4 lg:mb-0 lg:py-8">
              <h2 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl lg:text-6xl mb-6">
                Our Portfolio of <br className="hidden lg:block" />
                <span className="shimmer-gold">Pioneering Design</span>
              </h2>
              <p className="text-base leading-relaxed text-white/60 max-w-md">
                Explore our selected works that demonstrate our commitment to design excellence, high-end branding, and flawless execution.
              </p>
            </motion.div>
            
            <PortfolioCard 
              src="/portfolio/portfolio_tall_app_1781292755584.png"
              title="Fintech App Interface"
              aspectRatio="aspect-[4/5] lg:aspect-[3/4]"
            />
          </div>

          {/* COLUMN 2 */}
          <div className="flex flex-col gap-6 lg:gap-8 lg:pt-12">
            <PortfolioCard 
              src="/portfolio/portfolio_box_1781292767239.png"
              title="Luxury Packaging"
              aspectRatio="aspect-square lg:aspect-[4/3]"
            />
            <PortfolioCard 
              src="/portfolio/portfolio_stationery_1781292811989.png"
              title="Corporate Stationery"
              aspectRatio="aspect-square lg:aspect-[4/3]"
            />
          </div>

          {/* COLUMN 3 */}
          <div className="flex flex-col gap-6 lg:gap-8">
            <PortfolioCard 
              src="/portfolio/portfolio_tall_web_1781292791738.png"
              title="E-commerce Web Architecture"
              aspectRatio="aspect-[4/5] lg:aspect-[3/4]"
            />
            
            <motion.div {...fadeUp(0.2)} className="mt-auto pt-4 lg:pt-8 flex justify-center lg:justify-start">
              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 rounded-full font-bold text-sm text-black transition-all hover:scale-[1.04] active:scale-95 text-center group"
                style={{
                  background: 'transparent',
                  border: `2px solid rgba(255, 255, 255, 0.8)`,
                  color: 'white',
                  backdropFilter: 'blur(12px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, ${GOLD} 0%, #ffe57a 50%, ${GOLD_DARK} 100%)`;
                  e.currentTarget.style.color = 'black';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.8)';
                }}
              >
                See More Projects
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
