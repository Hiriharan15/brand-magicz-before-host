'use client';
import { useState, useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import Image from 'next/image';

const LOGOS = [
  "ammaaura logo.png",
  "bangalore event celebrations logo.png",
  "bansal classes college.png",
  "boscoss college logo.png",
  "candles lifestyle logo.png",
  "embassy college logo.png",
  "filup logo.png",
  "gk homes logo.png",
  "glowa naturals logo.png",
  "green nest logo.png",
  "jesse college logo.png",
  "kurryzo logo.png",
  "medloogle logo.png",
  "menorah holiday logo.png",
  "momasu logo.png",
  "o2saver logo.png",
  "organic shoppe logo.png",
  "papauni logo.png",
  "pick your career logo.png",
  "pick your college logo.png",
  "pick your house logo.png",
  "professional home care logo.png",
  "punarvasu pu college logo.png",
  "reecoach logo.png",
  "reework.png",
  "royal residiency logo.png",
  "ruva logo.png",
  "second sigmoid logo.png",
  "smart city logo.png",
  "sr motors logo.png",
  "st pets and aquarium logo.png",
  "star gift shop logo.png",
  "tet mentor logo.png",
  "the digi code logo.png",
  "triomentor logo.png",
  "vagdevi logo.png",
  "velocitech logo.png",
  "vet college logo.png",
  "village wings logo.png",
  "vvs pu college logo.png"
];

// Pure Framer Motion — NO CSS animate-marquee class to avoid conflicts
const SCROLL_DURATION = 45; // seconds — smooth marquee pace

export default function AuthorityMarquee() {
  const controls = useAnimationControls();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    controls.start({
      x: ['0%', '-50%'],
      transition: {
        repeat: Infinity,
        ease: 'linear',
        duration: SCROLL_DURATION,
      },
    });
  }, [controls]);

  const handleMouseEnter = () => {
    controls.stop(); // instantly freeze the scroll
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
    // Resume from current position toward -50%
    controls.start({
      x: [null, '-50%'],
      transition: {
        repeat: Infinity,
        ease: 'linear',
        duration: SCROLL_DURATION,
        repeatType: 'loop',
      },
    });
  };

  return (
    <section className="relative py-8 overflow-hidden" style={{ background: '#0f0f0f' }}>
      {/* Top gold rule */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(255, 214, 39,0.4),transparent)' }} />
      {/* Bottom gold rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(255, 214, 39,0.4),transparent)' }} />

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-6"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.28em]"
          style={{ color: 'rgba(255, 214, 39,0.55)' }}>
          Trusted by 30+ Visionary Startups &amp; Enterprises across India
        </p>
      </motion.div>

      {/* Scroll track */}
      <div
        className="relative flex overflow-x-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right,#0f0f0f,transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left,#0f0f0f,transparent)' }} />

        {/* The scrolling strip — NO animate-marquee CSS class here */}
        <motion.div
          animate={controls}
          className="flex gap-1 shrink-0"
          style={{ willChange: 'transform' }}
        >
          {[...LOGOS, ...LOGOS].map((logo, i) => {
            const isHovered = hoveredIdx === i;
            const anyHovered = hoveredIdx !== null;

            return (
              <div
                key={i}
                className="relative shrink-0 h-16 w-32 md:h-20 md:w-40 px-4 py-2 rounded-3xl overflow-hidden flex items-center justify-center cursor-pointer"
                style={{
                  background: isHovered ? 'rgba(255, 214, 39,0.08)' : 'rgba(255,255,255,0.02)',
                  border: isHovered ? '1px solid rgba(255, 214, 39,0.5)' : '1px solid rgba(255,255,255,0.04)',
                  boxShadow: isHovered ? '0 0 20px rgba(255, 214, 39,0.2)' : 'none',
                  transform: isHovered ? 'scale(1.12)' : 'scale(1)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    opacity: anyHovered ? (isHovered ? 1 : 0.2) : 0.4,
                    filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)',
                    transition: 'opacity 0.25s ease, filter 0.25s ease',
                  }}
                >
                  <Image
                    src={`/clients logo/${logo}`}
                    alt={logo.replace('.png', '')}
                    fill
                    sizes="(max-width: 768px) 80px, 160px"
                    className="object-contain"
                  />
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
