'use client';
import { motion } from 'framer-motion';
import { Brain, Clapperboard, TrendingUp } from 'lucide-react';

const GOLD = '#ffd627';

const STEPS = [
  {
    number: '01',
    icon: Brain,
    phase: 'Deep Psychology',
    title: "Decoding the Subconscious.",
    description:
      'Before a single pixel is placed, we obsessively dissect your target market. We map their hidden desires, fears, and decision-making biases to build a psychological blueprint that hooks them invisibly.',
    color: 'yellow',
  },
  {
    number: '02',
    icon: Clapperboard,
    phase: 'Cinematic Design',
    title: 'Fusing Logic with Breathtaking Craft.',
    description:
      'This is where the logic creates the magic. We translate that blueprint into a world-class visual identity. Every interface, brand element, and motion piece is engineered to trigger the exact emotion that drives action.',
    color: 'gray',
  },
  {
    number: '03',
    icon: TrendingUp,
    phase: 'Market Domination',
    title: 'Launching the Magnetic Ecosystem.',
    description:
      'We don’t just hand over designs; we deliver a compounding asset. Your brand becomes a completely integrated, self-reinforcing engine of authority that effortlessly scales and dominates your industry.',
    color: 'black',
  },
];

/* Shared stagger container */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

/* Per-card variant — no hooks needed */
const cardVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;

export default function LogicInfographic() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(255, 214, 39,0.05) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 max-w-3xl"
        >
          <p
            className="text-xs font-bold uppercase tracking-[0.22em] mb-4"
            style={{ color: GOLD }}
          >
            ✦ THE LOGIC
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 mb-6 leading-tight">
            The Psychological{' '}
            <span className="shimmer-gold">Architecture.</span>
          </h2>
          <p className="text-xl text-gray-500 leading-relaxed">
            We’re the end-to-end creative squad fanatically driven to engineer visual ecosystems for ambitious startups. This is the exact blueprint we use to turn your business into an undeniable audience magnet.
          </p>
        </motion.div>

        {/* Steps — stagger container, no hooks inside map */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Connecting line (desktop) */}
          <div
            className="hidden md:block absolute top-16 left-0 right-0 h-px z-0"
            style={{ background: 'linear-gradient(90deg,#ffd627,rgba(180,180,180,0.4),#111)' }}
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
              className={`relative z-10 rounded-3xl p-8 md:p-10 flex flex-col gap-6 border transition-shadow duration-500 group ${
                step.color === 'yellow'
                  ? 'border-[#ccab1f] shadow-[0_20px_40px_rgba(255, 214, 39,0.3)]'
                  : step.color === 'black'
                  ? 'bg-neutral-900 border-neutral-800 shadow-xl'
                  : 'bg-white border-gray-100 shadow-md hover:border-[#ffd627]/30 hover:shadow-[0_15px_30px_rgba(255, 214, 39,0.1)]'
              }`}
              style={
                step.color === 'yellow'
                  ? { background: 'linear-gradient(135deg,#ffd627 0%,#ccab1f 100%)' }
                  : undefined
              }
            >
              {/* Phase + icon row */}
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold uppercase tracking-widest ${
                    step.color === 'yellow'
                      ? 'text-white/80'
                      : step.color === 'black'
                      ? 'text-gray-500'
                      : 'text-gray-400'
                  }`}
                >
                  Phase {step.number}
                </span>
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                    step.color === 'yellow'
                      ? 'bg-white/20'
                      : step.color === 'black'
                      ? 'bg-white/10'
                      : 'bg-[#ffd627]/5 border border-[#ffd627]/20'
                  }`}
                >
                  <step.icon
                    size={22}
                    color={
                      step.color === 'yellow' ? '#fff' : GOLD
                    }
                  />
                </div>
              </div>

              {/* Phase label + title */}
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-widest mb-3 ${
                    step.color === 'yellow'
                      ? 'text-white/90'
                      : step.color === 'black'
                      ? 'text-[#ffd627]'
                      : 'text-[#ffd627]'
                  }`}
                >
                  {step.phase}
                </p>
                <h3
                  className={`text-xl font-bold leading-snug ${
                    step.color === 'black' ? 'text-white' : 'text-neutral-900'
                  }`}
                >
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p
                className={`text-sm leading-relaxed ${
                  step.color === 'yellow'
                    ? 'text-white/80'
                    : step.color === 'black'
                    ? 'text-gray-400'
                    : 'text-gray-500'
                }`}
              >
                {step.description}
              </p>

              {/* Gold bottom accent */}
              <div
                className="absolute bottom-0 left-10 right-10 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: step.color === 'yellow' ? 'rgba(255,255,255,0.3)' : `linear-gradient(90deg,transparent,${GOLD},transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
