'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Zap, Shield, Rocket, Layers, Sliders, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function PackageDetailClient({ category }: { category: any }) {
  const themes: Record<string, any> = {
    social: { hex: '#a855f7', text: 'text-purple-400', bg: 'bg-purple-500', border: 'border-purple-500', glowBg: 'bg-purple-500/5', bg10: 'bg-purple-500/10', border20: 'border-purple-500/20', hoverText: 'hover:text-purple-400' },
    web: { hex: '#06b6d4', text: 'text-cyan-400', bg: 'bg-cyan-500', border: 'border-cyan-500', glowBg: 'bg-cyan-500/5', bg10: 'bg-cyan-500/10', border20: 'border-cyan-500/20', hoverText: 'hover:text-cyan-400' },
    seo: { hex: '#10b981', text: 'text-emerald-400', bg: 'bg-emerald-500', border: 'border-emerald-500', glowBg: 'bg-emerald-500/5', bg10: 'bg-emerald-500/10', border20: 'border-emerald-500/20', hoverText: 'hover:text-emerald-400' },
    content: { hex: '#ec4899', text: 'text-pink-400', bg: 'bg-pink-500', border: 'border-pink-500', glowBg: 'bg-pink-500/5', bg10: 'bg-pink-500/10', border20: 'border-pink-500/20', hoverText: 'hover:text-pink-400' },
    'paid-marketing': { hex: '#f97316', text: 'text-orange-400', bg: 'bg-orange-500', border: 'border-orange-500', glowBg: 'bg-orange-500/5', bg10: 'bg-orange-500/10', border20: 'border-orange-500/20', hoverText: 'hover:text-orange-400' },
  };

  const theme = themes[category.id] || { hex: '#ffd627', text: 'text-[#ffd627]', bg: 'bg-[#ffd627]', border: 'border-[#ffd627]', glowBg: 'bg-[#ffd627]/5', bg10: 'bg-[#ffd627]/10', border20: 'border-[#ffd627]/20', hoverText: 'hover:text-[#ffd627]' };

  const tiers = [
    { key: 'essential', data: category.packages.essential, icon: <Zap size={20} /> },
    { key: 'growth', data: category.packages.growth, icon: <Rocket size={20} /> },
    { key: 'scale', data: category.packages.scale, icon: <Shield size={20} /> }
  ];

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#050505] selection:bg-white/30">
      {/* HERO SECTION */}
      <section className="relative pt-48 pb-24 px-6 overflow-hidden bg-[#fafafa]">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(circle at 50% 0%, ${theme.hex}15 0%, transparent 70%)`
        }} />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <Link 
            href="/packages"
            className={`inline-flex items-center gap-2 text-neutral-400 ${theme.hoverText} transition-colors mb-16 group text-[10px] font-black uppercase tracking-[0.3em]`}
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to ecosystems
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-8 border border-neutral-200 bg-white text-neutral-500 shadow-sm">
              Ecosystem Deep-Dive
            </span>
          </motion.div>
          <h1 className="text-6xl md:text-[7.5rem] font-black tracking-tighter mb-8 leading-[0.85] text-[#050505]">{category.title}</h1>
          <p className="text-neutral-500 text-lg max-w-2xl leading-relaxed font-medium mx-auto">
            This ecosystem is more than just services—it&apos;s a dedicated growth engine designed to evolve with your brand month-over-month.
          </p>
        </div>
      </section>

      {/* PRICING CARDS - FULL BLEED DARK */}
      <section className="px-6 md:px-12 py-32 bg-[#050505] relative text-white overflow-hidden">
        <div className={`absolute top-0 right-0 w-[800px] h-[800px] ${theme.glowBg} blur-[150px] pointer-events-none`} />
        <div className="max-w-7xl mx-auto relative z-10">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16">
              <div>
                 <span className={`${theme.text} text-[10px] font-black uppercase tracking-[0.5em] mb-4 block`}>The Tiers</span>
                 <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">Select Intensity.</h2>
              </div>
           </div>

           <div className="grid md:grid-cols-3 gap-6">
             {tiers.map((tier, i) => (
               <motion.div
                 key={tier.key}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className={`group relative p-10 rounded-3xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full border ${
                   tier.data.popular ? `bg-white/5 border-white/20 shadow-[0_20px_40px_${theme.hex}20]` : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                 }`}
               >
                 {tier.data.popular && (
                   <div className={`absolute -top-3 left-10 px-4 py-1 rounded-full ${theme.bg} text-black text-[9px] font-black uppercase tracking-[0.2em] z-20`}>
                     Most Strategic
                   </div>
                 )}

                 <div className="mb-10">
                    <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${theme.text} mb-8`}>
                       {tier.icon}
                    </div>
                    <h3 className="text-3xl font-black mb-2 tracking-tighter">{tier.data.name}</h3>
                    <div className="flex items-baseline gap-2">
                       <span className={`text-4xl font-black ${tier.data.popular ? theme.text : 'text-white'}`}>Bespoke</span>
                       <span className={`text-[9px] font-black uppercase tracking-widest text-white/30`}>/ Monthly</span>
                    </div>
                 </div>

                  <div className="space-y-4 mb-12 flex-grow">
                    <p className={`text-[9px] font-black uppercase tracking-[0.4em] text-white/30 mb-6`}>Core Components</p>
                    {tier.data.coreFeatures.map((feat: string, fi: number) => (
                      <div key={fi} className="flex items-start gap-3 group/feat">
                        <CheckCircle2 size={16} className={`${theme.text} shrink-0 mt-0.5`} />
                        <span className={`text-sm font-medium text-white/50 group-hover/feat:text-white/90 transition-colors`}>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => window.location.href = `/contact?subject=${encodeURIComponent(category.title)}&intent=${tier.key}&source=packages`}
                    className={`w-full py-5 rounded-full font-black text-[10px] uppercase tracking-[0.4em] transition-all hover:scale-[1.04] active:scale-95 ${
                      tier.data.popular 
                      ? `${theme.bg} text-black hover:shadow-2xl` 
                      : 'bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black'
                    }`}
                  >
                    {tier.data.cta}
                  </button>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* STRATEGIC BLUEPRINT SECTION */}
      <section className="px-6 md:px-12 py-32 bg-white border-y border-neutral-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
           {[
             {
               title: "Monthly Subscription Logic",
               desc: "We don't do 'one-off' projects. Our model is built on continuous evolution. Each month, your brand gets faster, sharper, and more dominant.",
               icon: <Layers className={theme.text} size={28} />
             },
             {
               title: "100% Customization",
               desc: "These packages are starting points. We tailor every single deliverable to match your brand's specific psychological profile and market position.",
               icon: <Sliders className={theme.text} size={28} />
             },
             {
               title: "Growth Acceleration",
               desc: "By offloading your creative and strategic heavy-lifting to us, you free up your team to focus on scaling operations and dominating your market.",
               icon: <TrendingUp className={theme.text} size={28} />
             }
           ].map((item: any, i: number) => (
             <div key={i} className="group">
                <div className="w-14 h-14 rounded-2xl bg-[#fafafa] flex items-center justify-center border border-neutral-100 mb-8 group-hover:bg-white group-hover:shadow-lg transition-all">
                   {item.icon}
                </div>
                <h3 className="text-xl font-black mb-4 tracking-tighter text-[#050505]">{item.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed font-medium">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="px-6 md:px-12 py-32 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 text-[#050505]">The Comparison.</h2>
            <p className="text-neutral-500 text-sm font-medium">Every detail. Decoded.</p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white overflow-hidden shadow-xl">
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-neutral-200 bg-[#fafafa]">
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-neutral-400">Feature Matrix</th>
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-neutral-400">Essential</th>
                         <th className={`p-8 text-[10px] font-black uppercase tracking-widest ${theme.text} text-center ${theme.bg10} border-x ${theme.border20} shadow-[inset_0_4px_10px_${theme.hex}05]`}>Growth <span className="text-[8px] text-neutral-500 block mt-1">(Most Strategic)</span></th>
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-right">Scale</th>
                      </tr>
                   </thead>
                   <tbody>
                      {category.comparisonSections.map((section: any, si: number) => (
                        <React.Fragment key={si}>
                          <tr className="bg-neutral-50/50">
                             <td className="px-8 py-4 text-[9px] font-black text-neutral-400 uppercase tracking-[0.3em]">
                                {section.sectionName}
                             </td>
                             <td></td>
                             <td className="bg-[#ffd627]/5 border-x border-[#ffd627]/10"></td>
                             <td></td>
                          </tr>
                          {section.features.map((row: any, ri: number) => (
                            <tr key={ri} className="border-b border-neutral-100 group hover:bg-[#fafafa] transition-colors">
                               <td className="p-8 text-sm text-[#050505] font-black tracking-tight">{row.name}</td>
                               <td className="p-8 text-sm text-neutral-500 font-medium">
                                  {typeof row.essential === 'boolean' ? (row.essential ? <CheckCircle2 size={18} className="text-neutral-400" /> : '—') : row.essential}
                               </td>
                                <td className={`p-8 text-sm text-[#050505] font-black text-center ${theme.bg10} border-x ${theme.border20}`}>
                                  {typeof row.growth === 'boolean' ? (row.growth ? <CheckCircle2 size={18} className={`${theme.text} mx-auto`} /> : '—') : row.growth}
                               </td>
                               <td className="p-8 text-sm text-neutral-500 font-medium text-right flex justify-end">
                                  {typeof row.scale === 'boolean' ? (row.scale ? <CheckCircle2 size={18} className="text-neutral-400" /> : '—') : row.scale}
                               </td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
        </div>
      </section>

      {/* Bottom Callout - FULL BLEED DARK */}
      <section className="px-6 py-40 bg-[#050505] text-white text-center relative overflow-hidden">
         <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] ${theme.glowBg} blur-[120px] pointer-events-none`} />
         <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9]">Need a <br /><span className={theme.text}>Bespoke Strategy?</span></h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mb-16 leading-relaxed font-medium">
               We create exclusive ecosystems for global leaders and enterprise brands. If your vision exceeds these tiers, let&apos;s build your custom engine.
            </p>
            <button 
               onClick={() => window.location.href = `/contact?subject=${encodeURIComponent(category.title)}&intent=custom-strategy&source=packages`}
               className={`px-12 py-5 rounded-full ${theme.bg} text-black font-black text-[10px] uppercase tracking-[0.4em] hover:scale-[1.04] active:scale-95 transition-all`}
            >
               Book Strategy Call
            </button>
         </div>
      </section>
      
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
}
