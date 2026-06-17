'use client';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const GOLD = '#ffd627';

const TESTIMONIALS = [
  {
    name: 'Arjun Mehta',
    role: 'Founder, NeuroTech',
    review:
      'Brand Magicz didn\'t just design our brand — they engineered our market position. We went from being a nameless startup to closing ₹80L in funding within 3 months of the rebrand.',
    stars: 5,
    initials: 'AM',
    dark: true,
  },
  {
    name: 'Priya Sharma',
    role: 'CEO, Aura Skincare',
    review:
      'The psychological depth behind every design decision blew me away. Our bounce rate dropped by 60% and our average order value increased by 2.4x. This isn\'t graphic design — it\'s architecture.',
    stars: 5,
    initials: 'PS',
    dark: false,
  },
  {
    name: 'Rohan Verma',
    role: 'Co-founder, FinFlow',
    review:
      "I've worked with 3 agencies before Brand Magicz. None of them thought about WHY a user clicks, they just made it pretty. These guys think like engineers and design like artists.",
    stars: 5,
    initials: 'RV',
    dark: false,
  },
  {
    name: 'Kavya Nair',
    role: 'Head of Marketing, Stackr',
    review:
      'Our LinkedIn engagement went from 200 to 15,000 impressions per month purely because of the content system they built. The ROI was visible within the first week.',
    stars: 5,
    initials: 'KN',
    dark: true,
  },
  {
    name: 'Devansh Patel',
    role: 'Founder, Orbitix',
    review:
      'Fast, thoughtful, and incredibly detailed. They delivered our entire brand identity + website in under 3 weeks without a single revision back-and-forth. Truly elite operators.',
    stars: 5,
    initials: 'DP',
    dark: false,
  },
];

export default function Testimonials() {
  const dragRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#0f0f0f 0%,#111008 100%)' }}
    >
      {/* Ambient gold glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255, 214, 39,0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] mb-4" style={{ color: GOLD }}>
            Reassurance
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Clients Don't Just Leave.
            <br />
            <span className="shimmer-gold">They Send Their Friends.</span>
          </h2>
        </motion.div>

        {/* Drag carousel */}
        <motion.div
          ref={dragRef}
          drag="x"
          dragConstraints={{ right: 0, left: -(TESTIMONIALS.length * 390 - 1100) }}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
          whileDrag={{ cursor: 'grabbing' }}
          className="flex gap-5 cursor-grab select-none"
          style={{ width: 'max-content' }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="w-[340px] md:w-[380px] shrink-0 rounded-3xl p-8 flex flex-col gap-6 relative overflow-hidden"
              style={{
                background: t.dark
                  ? 'linear-gradient(140deg,#1c1a14,#0f0d0a)'
                  : 'rgba(255,255,255,0.04)',
                border: `1px solid rgba(255, 214, 39,${t.dark ? '0.25' : '0.1'})`,
                boxShadow: t.dark
                  ? '0 20px 50px rgba(0,0,0,0.4), inset 0 0 60px rgba(255, 214, 39,0.03)'
                  : '0 8px 32px rgba(0,0,0,0.3)',
              }}
            >
              {/* Quote icon */}
              <Quote
                size={36}
                className="absolute top-6 right-6 opacity-10"
                color={GOLD}
              />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} size={14} style={{ color: GOLD, fill: GOLD }} />
                ))}
              </div>

              {/* Review */}
              <p className="text-sm leading-relaxed flex-1 relative z-10"
                style={{ color: 'rgba(255,255,255,0.72)' }}>
                "{t.review}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-black text-xs font-extrabold shrink-0"
                  style={{ background: 'linear-gradient(135deg,#ffd627,#ccab1f)' }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-sm text-white">{t.name}</p>
                  <p className="text-xs" style={{ color: 'rgba(255, 214, 39,0.6)' }}>{t.role}</p>
                </div>
              </div>

              {/* Gold bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg,transparent,rgba(255, 214, 39,0.4),transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Drag hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs mt-8 tracking-widest"
          style={{ color: 'rgba(255, 214, 39,0.4)' }}
        >
          ← drag to explore →
        </motion.p>
      </div>
    </section>
  );
}
