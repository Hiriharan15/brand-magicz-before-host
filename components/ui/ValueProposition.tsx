'use client';
import { motion } from 'framer-motion';
import { BrainCircuit, Film, Code2 } from 'lucide-react';

const GOLD = '#D4AF37';

const PROPOSITIONS = [
  {
    icon: BrainCircuit,
    title: 'Psychological Hacks',
    description:
      "We don't just guess what looks good. Every color, layout, and interaction is strategically engineered to trigger human behavior and build instant trust.",
    accent: 'from-[#D4AF37]/20 to-[#D4AF37]/5',
  },
  {
    icon: Film,
    title: 'Cinematic Magic',
    description:
      'Say goodbye to boring, static designs. We inject high-end, dynamic motion that makes your brand feel alive, premium, and absolutely impossible to ignore.',
    accent: 'from-neutral-900/90 to-neutral-800',
    dark: true,
  },
  {
    icon: Code2,
    title: 'Flawless Ecosystems',
    description:
      'From the very first pixel to the final line of code, we architect the entire digital machine. We build end-to-end systems that scale right alongside your wildest ambitions.',
    accent: 'from-[#D4AF37]/15 to-transparent',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;


export default function ValueProposition() {
  return (
    <section className="py-28 bg-white border-t border-black/5 relative z-20 overflow-hidden">
      {/* Ambient top-glow */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(212,175,55,0.07)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] mb-4" style={{ color: GOLD }}>
            Why Brand Magicz
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
            Three Pillars of{' '}
            <span className="shimmer-gold">Dominance</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {PROPOSITIONS.map((prop, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative flex flex-col gap-6 p-8 rounded-3xl overflow-hidden border group cursor-default ${
                prop.dark
                  ? 'border-[#D4AF37]/20 bg-neutral-900'
                  : 'border-[#D4AF37]/15 bg-white hover:border-[#D4AF37]/40'
              }`}
              style={{
                boxShadow: prop.dark
                  ? '0 20px 50px rgba(0,0,0,0.25)'
                  : '0 4px 24px rgba(0,0,0,0.04)',
              }}
            >
              {/* BG gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${prop.accent} pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Icon */}
              <div
                className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                style={{
                  background: prop.dark
                    ? 'rgba(212,175,55,0.12)'
                    : 'rgba(212,175,55,0.1)',
                  border: `1px solid rgba(212,175,55,0.3)`,
                  boxShadow: 'inset 0 0 20px rgba(212,175,55,0.1)',
                }}
              >
                <prop.icon size={26} color={GOLD} />
              </div>

              {/* Text */}
              <div className="relative z-10">
                <h3
                  className={`text-xl font-bold mb-3 ${
                    prop.dark ? 'text-white' : 'text-neutral-900'
                  }`}
                >
                  {prop.title}
                </h3>
                <p
                  className={`leading-relaxed text-sm ${
                    prop.dark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  {prop.description}
                </p>
              </div>

              {/* Gold line accent at bottom */}
              <div
                className="absolute bottom-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg,transparent,${GOLD},transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
