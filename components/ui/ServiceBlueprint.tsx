'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Brain, LayoutTemplate, Sparkles, Rocket, TrendingUp } from 'lucide-react';

const GOLD = '#ffd627';

const SERVICES = [
  {
    icon: Brain,
    number: '01',
    title: 'The Psychological Audit',
    description: 'Deep market analysis to build your invisible unfair advantage.',
  },
  {
    icon: LayoutTemplate,
    number: '02',
    title: 'The Invisible Architecture',
    description: 'Solidifying your core messaging and visual positioning strategy.',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Cinematic Execution',
    description: 'Fusing deep logic with world-class visual craft and motion.',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Ecosystem Deployment',
    description: 'Seamlessly launching your new digital and physical ecosystem.',
  },
  {
    icon: TrendingUp,
    number: '05',
    title: 'Market Domination',
    description: 'Continuously refining conversion journeys to stay in the spotlight.',
  }
];

export default function ServiceBlueprint() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* BG texture */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(255, 214, 39,0.05) 0%, transparent 55%)' }} />

      <div className="max-w-[90rem] mx-auto px-0 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-24 px-6 md:px-0 relative z-20">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold uppercase tracking-[0.22em] mb-4"
              style={{ color: GOLD }}
            >
              The Blueprint
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 leading-tight mb-6"
            >
              Engineering{' '}
              <span className="shimmer-gold-dark">The Magic.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              We don't guess. We engineer. Here is the exact end-to-end framework our squad uses to turn your baseline ambition into a market-dominating visual ecosystem.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border font-bold text-sm transition-all hover:scale-[1.04] active:scale-95"
              style={{ 
                borderColor: 'rgba(255, 214, 39, 0.4)', 
                color: '#ffd627',
                background: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(12px)',
              }}
            >
              All Services <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* Staggered Vertical Layout */}
        <div className="relative max-w-4xl mx-auto flex flex-col items-center justify-center space-y-[-20px] md:space-y-[-30px] px-6">
          {SERVICES.map((service, i) => {
            const isRight = i % 2 !== 0; // Odd indices go right
            const isDark = i % 2 === 0;  // Even indices are dark

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{ zIndex: i + 1 }}
                className={`relative w-full md:w-[85%] p-8 md:p-10 rounded-[2rem] shadow-xl ${
                  isRight ? 'self-end rotate-1' : 'self-start -rotate-1'
                } ${
                  isDark 
                    ? 'bg-gradient-to-br from-neutral-900 to-neutral-800 text-white border border-neutral-700 shadow-[0_20px_50px_rgba(0,0,0,0.3)]' 
                    : 'bg-white text-neutral-900 border border-neutral-200 shadow-[0_20px_40px_rgba(0,0,0,0.08)]'
                }`}
              >
                {/* Floating Number Badge */}
                <div 
                  className={`absolute -top-5 md:-top-6 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xl md:text-2xl font-black shadow-xl border-4 ${
                    isDark ? 'border-neutral-900' : 'border-white'
                  } ${
                    isRight ? '-right-2 md:-right-6' : '-left-2 md:-left-6'
                  } ${
                    isDark 
                      ? 'bg-white text-neutral-900' 
                      : 'bg-neutral-900 text-[#ffd627]'
                  }`}
                >
                  {i + 1}
                </div>
                
                {/* Content */}
                <div className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 ${isRight ? 'md:flex-row-reverse text-left md:text-right' : 'text-left'}`}>
                  {/* Icon */}
                  <div className={`shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center ${isDark ? 'bg-white/10' : 'bg-black/5'}`}>
                    <service.icon className={`w-8 h-8 ${isDark ? 'text-[#ffd627]' : 'text-neutral-900'}`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-extrabold mb-2">{service.title}</h3>
                    <p className={`text-base md:text-lg font-medium leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
