'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { packagesData } from '../data';
import { ArrowLeft, CheckCircle2, Sparkles, Zap, Shield, Rocket } from 'lucide-react';
import Link from 'next/link';

export default function PackageDetailPage() {
  const params = useParams();
  const router = useRouter();
  const category = packagesData.find(c => c.id === params.id);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-white">Package Not Found</h1>
          <Link href="/packages" className="text-[#ffd627] hover:underline">Back to Packages</Link>
        </div>
      </div>
    );
  }

  const tiers = [
    { key: 'essential', data: category.packages.essential, icon: <Zap size={20} />, color: 'from-blue-500/20 to-blue-600/20' },
    { key: 'growth', data: category.packages.growth, icon: <Rocket size={20} />, color: 'from-[#ffd627]/20 to-[#ccab1f]/20' },
    { key: 'scale', data: category.packages.scale, icon: <Shield size={20} />, color: 'from-purple-500/20 to-purple-600/20' }
  ];

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link 
          href="/packages"
          className="flex items-center gap-2 text-white/40 hover:text-[#ffd627] transition-colors mb-12 group w-fit"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to all packages
        </Link>

        {/* Header */}
        <div className="mb-20">
          <span className="text-[#ffd627] text-xs font-black uppercase tracking-[0.4em] mb-4 block">Service Ecosystem</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8">{category.title}</h1>
          <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
            Tailored strategies designed for every stage of your brand's evolution. Choose the intensity that matches your ambition.
          </p>
        </div>

        {/* PRICING CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 md:p-10 rounded-[3rem] border ${tier.data.popular ? 'border-[#ffd627] bg-white/[0.03]' : 'border-white/10 bg-white/5'} overflow-hidden flex flex-col`}
            >
              {tier.data.popular && (
                <div className="absolute top-6 right-8 px-3 py-1 rounded-full bg-[#ffd627] text-black text-[10px] font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tier.color} flex items-center justify-center text-[#ffd627] border border-white/10 mb-8`}>
                {tier.icon}
              </div>

              <h3 className="text-2xl font-bold mb-2">{tier.data.name}</h3>
              <p className="text-white/40 text-sm mb-8 leading-relaxed h-12">
                {tier.data.description}
              </p>

              <div className="space-y-4 mb-10 flex-grow">
                {tier.data.coreFeatures.map((feat, fi) => (
                  <div key={fi} className="flex items-center gap-3 text-sm text-white/70">
                    <CheckCircle2 size={16} className="text-[#ffd627] shrink-0" />
                    {feat}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => window.location.href = `/contact?package=${category.id}&tier=${tier.key}`}
                className={`w-full py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all ${tier.data.popular ? 'text-black shadow-xl hover:scale-[1.04] active:scale-95' : 'bg-white/10 text-white hover:bg-white/20'}`}
                style={tier.data.popular ? {
                  background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                  boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)'
                } : undefined}
              >
                {tier.data.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* COMPARISON TABLE */}
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Detailed Breakdown</h2>
            <p className="text-white/40 text-sm">Compare every feature across our ecosystems.</p>
          </div>

          <div className="rounded-[3rem] border border-white/10 bg-white/5 overflow-hidden">
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02]">
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/30">Feature</th>
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/30">Essential</th>
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/30 text-center">Growth</th>
                         <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/30 text-right">Scale</th>
                      </tr>
                   </thead>
                   <tbody>
                      {category.comparisonSections.map((section, si) => (
                        <React.Fragment key={si}>
                          <tr className="bg-white/[0.01]">
                             <td colSpan={4} className="px-8 py-4 text-[10px] font-bold text-[#ffd627] uppercase tracking-[0.2em]">
                                {section.sectionName}
                             </td>
                          </tr>
                          {section.features.map((row, ri) => (
                            <tr key={ri} className="border-b border-white/5 group hover:bg-white/[0.02] transition-colors">
                               <td className="p-8 text-sm text-white/60 font-medium">{row.name}</td>
                               <td className="p-8 text-sm text-white/40">
                                  {typeof row.essential === 'boolean' ? (row.essential ? <CheckCircle2 size={16} className="text-[#ffd627]" /> : '—') : row.essential}
                               </td>
                               <td className="p-8 text-sm text-white/80 font-bold text-center">
                                  {typeof row.growth === 'boolean' ? (row.growth ? <CheckCircle2 size={16} className="text-[#ffd627]" /> : '—') : row.growth}
                               </td>
                               <td className="p-8 text-sm text-white/40 text-right">
                                  {typeof row.scale === 'boolean' ? (row.scale ? <CheckCircle2 size={16} className="text-[#ffd627]" /> : '—') : row.scale}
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

        {/* Bottom Callout */}
        <div className="mt-32 p-12 rounded-[3.5rem] bg-gradient-to-b from-[#ffd627]/10 to-transparent border border-[#ffd627]/20 text-center relative overflow-hidden">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#ffd627]/10 blur-[80px] pointer-events-none" />
           <h2 className="text-3xl font-black mb-6">Need a custom strategy?</h2>
           <p className="text-white/40 max-w-xl mx-auto mb-10">We create bespoke ecosystems for global leaders and enterprise brands. Let's talk about your specific goals.</p>
           <Link 
              href="/contact?intent=custom-strategy"
              className="px-12 py-5 rounded-full text-black font-black text-sm uppercase tracking-widest hover:scale-[1.04] active:scale-95 transition-all inline-block"
              style={{
                background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)'
              }}
           >
              Book a Strategy Call
           </Link>
        </div>
      </div>
    </main>
  );
}
