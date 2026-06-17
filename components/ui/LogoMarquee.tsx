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

const DURATION = 100000; // seconds — ultra slow crawl

export default function LogoMarquee() {
  const controls = useAnimationControls();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Start the animation on mount
  useEffect(() => {
    controls.start({
      x: [0, '-50%'],
      transition: {
        repeat: Infinity,
        ease: 'linear',
        duration: DURATION,
      },
    });
  }, [controls]);

  const handleMouseEnter = () => {
    controls.stop(); // pause scroll
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
    // Resume from wherever it stopped
    controls.start({
      x: [null, '-50%'],
      transition: {
        repeat: Infinity,
        ease: 'linear',
        duration: DURATION,
        repeatType: 'loop',
      },
    });
  };

  return (
    <section className="py-24 border-y border-black/5 bg-white/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
        <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase">
          Trusted by 30+ Visionary Brands
        </p>
      </div>

      <div
        className="relative flex max-w-[100vw] overflow-hidden cursor-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          animate={controls}
          className="flex whitespace-nowrap gap-16 md:gap-24 px-8 items-center w-max"
        >
          {[...LOGOS, ...LOGOS].map((logo, i) => {
            const isHovered = hoveredIdx === i;
            const anyHovered = hoveredIdx !== null;

            return (
              <div
                key={i}
                className="relative h-16 w-32 md:h-20 md:w-40 shrink-0 cursor-pointer rounded-xl"
                style={{
                  opacity: anyHovered ? (isHovered ? 1 : 0.25) : 0.55,
                  transform: isHovered ? 'scale(1.15)' : 'scale(1)',
                  boxShadow: isHovered
                    ? '0 0 0 1.5px rgba(255, 214, 39,0.6), 0 4px 24px rgba(255, 214, 39,0.25)'
                    : 'none',
                  background: isHovered ? 'rgba(255, 214, 39,0.06)' : 'transparent',
                  transition: 'opacity 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <Image
                  src={`/clients logo/${logo}`}
                  alt={logo.replace('.png', '')}
                  fill
                  sizes="(max-width: 768px) 128px, 160px"
                  className="object-contain p-2"
                />
              </div>
            );
          })}
        </motion.div>

        {/* Gradient fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0f0f0f] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0f0f0f] to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}
