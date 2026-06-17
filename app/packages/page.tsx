'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { packagesData, brandMasterPackage } from './data';
import { ArrowRight, Sparkles, Zap, Globe, Share2, BarChart3, Video, Crown, CheckCircle2, RefreshCw, MousePointer2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-neutral-900 selection:bg-[#ffd627]/30">
      {/* HERO SECTION - REFINED WHITE */}
      <section className="relative pt-48 pb-24 px-6 overflow-hidden bg-[#fafafa]">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(circle at 50% 0%, rgba(255, 214, 39,0.08) 0%, transparent 70%)`
        }} />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span 
              className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] mb-10 text-white"
              style={{
                background: 'linear-gradient(135deg,#ffd627,#ccab1f)',
                boxShadow: '0 0 30px rgba(255, 214, 39,0.35)',
              }}
            >
              ✦ Subscription Ecosystems
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-[7.5rem] font-black tracking-tighter mb-8 text-[#050505] leading-[0.85]"
          >
            Fuel Your <span className="shimmer-gold-dark">Growth.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            The new standard for high-growth brands. Fixed monthly pricing. Unlimited requests. Infinite scalability.
          </motion.p>
        </div>
      </section>

      {/* CATEGORIES GRID - REFINED DARK FULL BLEED */}
      <section className="px-6 md:px-12 py-32 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#ffd627]/5 blur-[150px] pointer-events-none" />
        <div className="max-w-[1600px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
             <div>
                <span className="text-[#ffd627] text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">Core Offerings</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">Ecosystems.</h2>
             </div>
             <p className="text-white/40 max-w-md font-medium text-sm">Choose the dedicated engine that matches your immediate growth goals.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {packagesData.map((category, idx) => {
              let grad = "from-[#0f0f0f] to-[#050505] border-[#ffd627]/20";
              let iconBg = "bg-white/5";
              let iconColor = "text-white";
              let hoverBorder = "hover:border-[#ffd627]/50";

              if (category.id === 'social') {
                grad = "from-[#1a1025] to-[#0a0510] border-purple-500/30";
                iconBg = "bg-purple-500/20";
                iconColor = "text-purple-400";
                hoverBorder = "hover:border-purple-500";
              } else if (category.id === 'web') {
                grad = "from-[#0a1a2a] to-[#050a10] border-cyan-500/30";
                iconBg = "bg-cyan-500/20";
                iconColor = "text-cyan-400";
                hoverBorder = "hover:border-cyan-500";
              } else if (category.id === 'seo') {
                grad = "from-[#0a2010] to-[#051005] border-emerald-500/30";
                iconBg = "bg-emerald-500/20";
                iconColor = "text-emerald-400";
                hoverBorder = "hover:border-emerald-500";
              } else if (category.id === 'content') {
                grad = "from-[#2a1015] to-[#10050a] border-pink-500/30";
                iconBg = "bg-pink-500/20";
                iconColor = "text-pink-400";
                hoverBorder = "hover:border-pink-500";
              } else if (category.id === 'paid-marketing') {
                grad = "from-[#25100a] to-[#100505] border-orange-500/30";
                iconBg = "bg-orange-500/20";
                iconColor = "text-orange-400";
                hoverBorder = "hover:border-orange-500";
              }

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link 
                    href={`/packages/${category.id}`}
                    className={`group relative block p-8 rounded-3xl bg-gradient-to-br ${grad} border ${hoverBorder} transition-all duration-500 overflow-hidden aspect-[4/5]`}
                  >
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all duration-700 pointer-events-none text-white">
                       {category.id === 'social' && <Share2 size={160} />}
                       {category.id === 'web' && <Globe size={160} />}
                       {category.id === 'seo' && <BarChart3 size={160} />}
                       {category.id === 'content' && <Video size={160} />}
                       {category.id === 'paid-marketing' && <Zap size={160} />}
                    </div>

                    <div className="relative z-10 h-full flex flex-col">
                      <div className={`w-12 h-12 rounded-xl ${iconBg} backdrop-blur-md flex items-center justify-center border border-white/10 mb-8 group-hover:bg-white/10 transition-all`}>
                         {category.id === 'social' && <Share2 className={iconColor} size={24} />}
                         {category.id === 'web' && <Globe className={iconColor} size={24} />}
                         {category.id === 'seo' && <BarChart3 className={iconColor} size={24} />}
                         {category.id === 'content' && <Video className={iconColor} size={24} />}
                         {category.id === 'paid-marketing' && <Zap className={iconColor} size={24} />}
                      </div>

                      <div className="flex-grow">
                        <h3 className="text-2xl font-black text-white mb-2 tracking-tighter leading-none">{category.title}</h3>
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">
                           {category.id === 'social' ? 'Social Ecosystem' : 'Digital Infrastructure'}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-[#ffd627] font-black text-[9px] uppercase tracking-[0.5em] opacity-0 group-hover:opacity-100 translate-x-[-15px] group-hover:translate-x-0 transition-all duration-500">
                         View Strategy <ArrowRight size={14} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUBSCRIPTION BENEFITS - REFINED LIGHT */}
      <section className="px-6 md:px-12 py-16 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto">
           <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  title: "Pause or Cancel Anytime",
                  desc: "Total flexibility for your brand cycles. No long-term contracts, just results.",
                  icon: <RefreshCw size={24} className="text-[#ffd627]" />
                },
                {
                  title: "Unlimited Requests",
                  desc: "Fill your queue with as many tasks as you need. We work through them daily.",
                  icon: <MousePointer2 size={24} className="text-[#ffd627]" />
                },
                {
                  title: "Fixed Monthly Rate",
                  desc: "Predictable billing with zero surprises. Full agency power at a fraction of the cost.",
                  icon: <ShieldCheck size={24} className="text-[#ffd627]" />
                }
              ].map((benefit, i) => (
                <div key={i} className="group">
                   <div className="w-14 h-14 rounded-2xl bg-[#fafafa] flex items-center justify-center mb-8 border border-neutral-100 group-hover:bg-white group-hover:shadow-lg transition-all">
                      {benefit.icon}
                   </div>
                   <h3 className="text-xl font-black mb-4 tracking-tighter">{benefit.title}</h3>
                   <p className="text-neutral-500 text-sm leading-relaxed font-medium">{benefit.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* HOW IT WORKS - FULL BLEED DARK */}
      <section className="px-6 md:px-12 py-32 bg-[#050505] text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ffd627]/5 blur-[120px]" />
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-24">
               <span className="text-[#ffd627] text-[10px] font-black uppercase tracking-[0.5em] mb-6 block">The Workflow</span>
               <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">Brand on Autopilot.</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 border-t border-white/10 pt-16">
               {[
                 { step: "01", title: "Subscribe", desc: "Select your ecosystem and activate your monthly subscription instantly." },
                 { step: "02", title: "Queue Tasks", desc: "Add your branding, design, or dev requests to your private dashboard." },
                 { step: "03", title: "Scale Up", desc: "Receive high-quality deliverables within 48-72 hours. Repeat endlessly." }
               ].map((item, i) => (
                 <div key={i} className="relative group">
                    <span className="text-xs font-black text-[#ffd627] mb-6 block tracking-widest">{item.step}</span>
                    <h3 className="text-2xl font-black mb-4 relative z-10 tracking-tighter">{item.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed relative z-10 font-medium">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* BRAND MASTER SECTION - INTEGRATED */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-32">
         <div className="relative p-12 md:p-20 rounded-3xl bg-[#050505] border border-[#ffd627]/20 overflow-hidden shadow-2xl">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#ffd627]/10 rounded-full blur-[120px]" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
               <div className="space-y-10">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-[2px] bg-[#ffd627]" />
                     <span className="text-[#ffd627] text-[10px] font-black uppercase tracking-[0.6em]">The Ultimate Ecosystem</span>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.8] text-white">
                      Brand <br />
                      <span className="shimmer-gold">Master.</span>
                    </h3>
                    <p className="text-white/40 text-lg leading-relaxed max-w-md font-medium">
                       Our most exclusive monthly partnership. A fully embedded creative department built to scale your legacy.
                    </p>
                  </div>
                  <button 
                     onClick={() => window.location.href = '/contact?subject=Brand%20Master&intent=elite-partnership&source=packages'}
                     className="px-12 py-5 rounded-full text-black font-black text-[10px] uppercase tracking-[0.4em] hover:scale-[1.04] active:scale-95 transition-all"
                     style={{
                       background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                       boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                     }}
                  >
                     Secure Master Status
                  </button>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {brandMasterPackage.features.map((feat, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#ffd627]/30 transition-colors group/feat">
                       <CheckCircle2 size={16} className="text-[#ffd627] mb-3 group-hover/feat:scale-110 transition-transform" />
                       <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 group-hover/feat:text-white transition-colors">{feat}</p>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* MONTHLY ADVANTAGE - REFINED LIGHT */}
      <section className="px-6 md:px-12 py-32 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto">
           <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[#ffd627] text-[10px] font-black uppercase tracking-[0.5em] mb-6 block">The Advantage</span>
                 <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-10 leading-[0.9]">Subscription vs. <br /><span className="text-[#ffd627]">Traditional.</span></h2>
                 <p className="text-neutral-500 text-lg leading-relaxed font-medium mb-12">
                    Modernizing the creative process. Faster, cheaper, and exponentially more effective than legacy agency models.
                 </p>
                 <div className="space-y-4">
                    {[
                      { title: "No Hidden Costs", desc: "Flat monthly fee. No overhead, no hourly billing, no complex contracts." },
                      { title: "Insane Velocity", desc: "We ship daily. Your brand evolves at the speed of the digital market." },
                      { title: "Psychological Edge", desc: "We don't just 'design'. We engineer psychological brand ecosystems." }
                    ].map((adv, i) => (
                      <div key={i} className="flex gap-6 p-8 rounded-2xl bg-white border border-neutral-100 hover:border-[#ffd627]/30 transition-all">
                         <div className="w-10 h-10 rounded-xl bg-[#fafafa] flex items-center justify-center border border-neutral-100 shrink-0">
                            <CheckCircle2 size={20} className="text-[#ffd627]" />
                         </div>
                         <div>
                            <h4 className="text-lg font-black mb-2 tracking-tighter">{adv.title}</h4>
                            <p className="text-neutral-500 text-sm font-medium">{adv.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="aspect-square bg-white rounded-3xl border border-neutral-100 p-12 shadow-xl relative overflow-hidden flex flex-col justify-center gap-12">
                 <div className="flex justify-between items-center pb-8 border-b border-neutral-100">
                    <span className="text-sm font-black uppercase tracking-widest text-neutral-400">Legacy Agency</span>
                    <span className="text-xs font-bold px-4 py-1.5 rounded-md bg-red-50 text-red-600">Inefficient</span>
                 </div>
                 <div className="flex justify-between items-center pb-8 border-b border-neutral-100">
                    <span className="text-sm font-black uppercase tracking-widest text-[#050505]">Brand Magicz</span>
                    <span className="text-xs font-bold px-4 py-1.5 rounded-md bg-green-50 text-green-600">High-Growth</span>
                 </div>
                 <div className="pt-8">
                    <h4 className="text-6xl font-black tracking-tighter text-[#ffd627] mb-4">40% Less</h4>
                    <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                       Average cost savings for our partners compared to full-service agency retainers.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* FAQ SECTION - REFINED WHITE */}
      <section className="px-6 md:px-12 py-32 bg-white border-t border-neutral-100">
        <div className="max-w-4xl mx-auto">
           <div className="flex flex-col mb-16">
              <HelpCircle className="text-[#ffd627] mb-6" size={32} />
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-[#050505]">Common Questions</h2>
           </div>
           <div className="space-y-6">
              {[
                { q: "How many requests can I make?", a: "Unlimited! You can fill your queue with as many tasks as you need, and we'll work through them one by one." },
                { q: "How fast is the delivery?", a: "Most requests are completed within 48-72 hours. Complex tasks like full website builds are broken into phases for continuous delivery." },
                { q: "Why a subscription over hiring?", a: "Hiring a senior designer + developer costs $200k+ yearly. Our subscription gives you an entire department for a fraction of that cost, with zero overhead." },
                { q: "What if I only have one task?", a: "You can subscribe for a month, get your task done, and then pause or cancel. No hard feelings—we're here to help you grow." }
              ].map((faq, i) => (
                <div key={i} className="p-8 rounded-2xl bg-[#fafafa] border border-neutral-100 hover:bg-white hover:shadow-md transition-all">
                   <h3 className="text-xl font-black mb-3 tracking-tighter text-[#050505]">{faq.q}</h3>
                   <p className="text-neutral-500 text-sm leading-relaxed font-medium">{faq.a}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* FOOTER CTA - FULL BLEED DARK */}
      <section className="px-6 py-40 text-center relative bg-[#050505] text-white overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ffd627]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-12">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">Ready to <br /><span className="text-[#ffd627]">Dominate?</span></h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
             <button 
                onClick={() => window.location.href = '/contact?intent=consultation'}
                className="px-12 py-5 rounded-full text-black font-black text-[10px] uppercase tracking-[0.4em] hover:scale-[1.04] active:scale-95 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                  boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                }}
             >
                Secure Discovery Call
             </button>
             <a href="mailto:brandmagicz@gmail.com" className="text-white/60 font-black text-[10px] uppercase tracking-widest border-b border-white/20 hover:text-white hover:border-white pb-2 transition-colors">
                brandmagicz@gmail.com
             </a>
          </div>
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