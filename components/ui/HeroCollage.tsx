'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

const GOLD = '#ffd627';

/* Each card bobs at a different speed/phase so they never sync */
const CARD_FLOAT = [
  { y: [0, -16, 0],    dur: 5.5, delay: 0   },   // top-left  — floats up
  { y: [0,  12, 0],    dur: 4.8, delay: 0.9 },   // bottom-left — floats down
  { y: [0, -20, 2, 0], dur: 6.2, delay: 0.3 },   // right tall  — deeper arc
];

export default function HeroCollage() {
  return (
    <div className="relative w-full h-full flex items-stretch">

      {/* ── Sparkle badge (top-right corner of collage) ── */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute z-30 top-0 -right-2"
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg,#ffd627 0%,#ccab1f 100%)',
            boxShadow: '0 8px 28px rgba(255, 214, 39,0.5)',
          }}
        >
          <Sparkles className="w-5 h-5 text-white" />
        </div>
      </motion.div>

      {/* ── Gold dot (right side) ── */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute z-30 w-4 h-4 rounded-full"
        style={{
          bottom: '18%', right: '-6px',
          background: GOLD,
          boxShadow: '0 0 18px rgba(255, 214, 39,0.7)',
        }}
      />

      {/* ── Clients pill (bottom, inside collage) ── */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        className="absolute z-30 rounded-full px-5 py-2.5 flex items-center gap-3"
        style={{
          bottom: '-8%', left: '38%',
          background: 'rgba(255,255,255,0.93)',
          border: '1.5px solid rgba(255, 214, 39,0.3)',
          boxShadow: '0 8px 28px rgba(255, 214, 39,0.15)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex -space-x-3">
          {['ammaaura logo.png', 'kurryzo logo.png', 'o2saver logo.png'].map((logo, i) => (
            <div
              key={i}
              className="relative w-9 h-9 rounded-full border-2 border-white flex items-center justify-center bg-white overflow-hidden shadow-sm"
            >
              <Image 
                src={`/clients logo/${logo}`} 
                alt="Client" 
                fill 
                sizes="36px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <span className="text-[11px] font-extrabold text-neutral-900 whitespace-nowrap">Empowering 30+ Visionaries</span>
      </motion.div>

      {/* ══════════════════════════════════════════
          3 CARDS — fill the full column width
          Left col: 44% (stacked 2 cards)
          Right col: 56% (one tall card)
      ══════════════════════════════════════════ */}
      <div className="flex gap-3 w-full" style={{ height: 'clamp(420px,56vw,580px)' }}>

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-3 w-[44%] pt-6">

          {/* TOP-LEFT CARD */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative w-full h-full overflow-hidden group"
              style={{
                borderRadius: 22,
                background: '#111',
                boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
              }}
              animate={{ y: CARD_FLOAT[0].y }}
              transition={{ duration: CARD_FLOAT[0].dur, repeat: Infinity, ease: 'easeInOut', delay: CARD_FLOAT[0].delay }}
            >
              <Image
                src="/hero section/hero banner 1.png"
                alt="Brand Identity"
                fill priority
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/10 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-3">
                <span style={{
                  color: GOLD, background: 'rgba(0,0,0,0.6)',
                  backdropFilter: 'blur(8px)', border: '1px solid rgba(255, 214, 39,0.22)',
                  borderRadius: 999, padding: '3px 11px',
                  fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em',
                }}>
                  PERSONAL BRANDING
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* BOTTOM-LEFT CARD */}
          <motion.div
            style={{ height: '40%' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative w-full h-full overflow-hidden group"
              style={{
                borderRadius: 22,
                background: '#0c0c0c',
                boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
              }}
              animate={{ y: CARD_FLOAT[1].y }}
              transition={{ duration: CARD_FLOAT[1].dur, repeat: Infinity, ease: 'easeInOut', delay: CARD_FLOAT[1].delay }}
            >
              <Image
                src="/hero section/hero banner 2.png"
                alt="Video Production"
                fill priority
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 to-transparent" />
              <div className="absolute inset-0 flex items-end p-3">
                <span style={{
                  color: GOLD, background: 'rgba(0,0,0,0.6)',
                  backdropFilter: 'blur(8px)', border: '1px solid rgba(255, 214, 39,0.22)',
                  borderRadius: 999, padding: '3px 11px',
                  fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em',
                }}>
                  CORPORATE BRANDING
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — tall single card */}
        <motion.div
          className="w-[56%] pt-0 pb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative w-full h-full overflow-hidden group border"
            style={{
              borderRadius: 28,
              marginTop: '6%',
              background: 'linear-gradient(160deg,#ffd627 0%,#E3CD78 55%,#ede9d0 100%)',
              borderColor: 'rgba(255, 214, 39,0.15)',
              boxShadow: '0 32px 80px rgba(255, 214, 39,0.25), 0 0 0 1px rgba(255, 214, 39,0.1)',
            }}
            animate={{ y: CARD_FLOAT[2].y }}
            transition={{ duration: CARD_FLOAT[2].dur, repeat: Infinity, ease: 'easeInOut', delay: CARD_FLOAT[2].delay }}
          >
            <Image
              src="/hero section/hero banner 3.png"
              alt="UI/UX Architecture"
              fill priority
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 flex items-end p-4">
              <span style={{
                color: '#111', background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(8px)', borderRadius: 999,
                padding: '4px 13px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em',
              }}>
                PRODUCT BRANDING
              </span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
