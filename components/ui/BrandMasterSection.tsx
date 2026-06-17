'use client';
import { motion } from 'framer-motion';
import { Crown, Sparkles, CheckCircle2 } from 'lucide-react';
import { brandMasterPackage } from '@/app/packages/data';

export default function BrandMasterSection() {
  return (
    <section className="py-32 bg-[#0f0f0f] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FFD500]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD500]/10 border border-[#FFD500]/20 mb-6"
          >
            <Crown size={14} className="text-[#FFD500]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD500]">The Ultimate Solution</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight text-white leading-tight mb-6"
          >
            One Package. <br />
            <span className="shimmer-gold">Infinite Dominance.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {brandMasterPackage.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-[#111] border-2 border-[#FFD500]/30 rounded-[3.5rem] p-8 md:p-16 overflow-hidden group shadow-[0_0_100px_rgba(255,213,0,0.1)]"
        >
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Crown size={200} className="text-[#FFD500]" />
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2 space-y-8">
              <h3 className="text-4xl font-black text-white">Brand Master</h3>
              <div className="space-y-4">
                <p className="text-[#FFD500] font-bold text-sm uppercase tracking-widest">Everything Included:</p>
                <div className="grid gap-3">
                    {brandMasterPackage.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-3 text-white/80">
                            <CheckCircle2 size={16} className="text-[#FFD500] shrink-0" />
                            <span className="text-sm font-medium">{feat}</span>
                        </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col justify-center items-center lg:items-end text-center lg:text-right">
              <div className="mb-10">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-4">Investment in Excellence</p>
                <div className="flex items-center justify-center lg:justify-end gap-4 mb-2">
                    <span className="text-6xl md:text-8xl font-black text-white tracking-tighter">Custom</span>
                </div>
                <p className="text-white/40 text-sm font-medium">Bespoke Monthly Retainer Based on Scale</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <button 
                   onClick={() => window.location.href = '/contact?subject=Brand%20Master&intent=elite-partnership&source=homepage'}
                   className="px-12 py-5 rounded-full text-black font-black text-sm uppercase tracking-widest hover:scale-[1.04] active:scale-95 transition-all flex items-center justify-center gap-3"
                   style={{
                     background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                     boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                   }}
                >
                  <Sparkles size={18} />
                  {brandMasterPackage.cta}
                </button>
                <button 
                   onClick={() => window.location.href = '/packages'}
                   className="px-12 py-5 rounded-full border text-white font-bold text-sm hover:scale-[1.04] active:scale-95 transition-all flex items-center justify-center"
                   style={{
                     borderColor: 'rgba(255, 214, 39, 0.4)',
                     background: 'rgba(255, 255, 255, 0.06)',
                     backdropFilter: 'blur(12px)',
                   }}
                >
                  View Tiered Plans
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
