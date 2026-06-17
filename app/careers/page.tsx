'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, MapPin, Clock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { jobOpenings } from './data';

export default function CareersPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  
  useEffect(() => {
    const stored = localStorage.getItem('bm_applied_jobs');
    if (stored) {
      try {
        setAppliedJobs(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse applied jobs", e);
      }
    }
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white selection:bg-[#ffd627]/30">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(circle at 50% 0%, rgba(255, 214, 39,0.08) 0%, transparent 70%)`
        }} />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span 
              className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] mb-8 text-white"
              style={{
                background: 'linear-gradient(135deg,#ffd627,#ccab1f)',
                boxShadow: '0 0 30px rgba(255, 214, 39,0.35)',
              }}
            >
              ✦ Join the Magic
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Build the future of <span className="shimmer-gold">luxury brands.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            We're looking for ambitious, creative, and logic-driven individuals to help us redefine digital excellence.
          </motion.p>
        </div>
      </section>

      {/* OPENINGS SECTION */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto py-20">
        <div className="grid gap-6">
          {jobOpenings.map((job, idx) => {
            const isExpanded = expandedId === job.id;
            const hasApplied = appliedJobs.includes(job.title);

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group relative bg-white/5 border rounded-[2rem] overflow-hidden transition-all duration-500 ${isExpanded ? 'border-[#ffd627]/50 bg-white/[0.08] ring-1 ring-[#ffd627]/20' : 'border-white/10 hover:border-[#ffd627]/30'}`}
              >
                <div 
                  className="p-8 md:p-10 cursor-pointer"
                  onClick={() => toggleExpand(job.id)}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-[#ffd627]/10 text-[#ffd627] text-[10px] font-bold uppercase tracking-wider border border-[#ffd627]/20">
                          {job.type}
                        </span>
                        <div className="flex items-center gap-1.5 text-white/40 text-[11px] font-medium">
                          <MapPin size={12} />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1.5 text-white/40 text-[11px] font-medium">
                          <Clock size={12} />
                          {job.workTiming}
                        </div>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#ffd627] transition-colors flex items-center gap-4">
                        {job.title}
                        <ArrowRight size={20} className={`text-white/20 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
                      </h3>
                      <p className="text-white/50 text-sm md:text-base max-w-2xl leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-end gap-2">
                      <Link 
                        href={hasApplied ? "#" : `/careers/${job.id}`}
                        onClick={(e) => {
                          if (hasApplied) e.preventDefault();
                          else e.stopPropagation();
                        }}
                        aria-disabled={hasApplied}
                        tabIndex={hasApplied ? -1 : undefined}
                        className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 ${hasApplied ? 'bg-green-500/10 text-green-500 border border-green-500/20 cursor-not-allowed' : 'text-black hover:scale-[1.04] active:scale-95 group/btn'}`}
                        style={hasApplied ? undefined : {
                          background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                          boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                        }}
                      >
                        {hasApplied ? (
                           <>Applied <CheckCircle2 size={18} /></>
                        ) : (
                           <>Apply Now <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" /></>
                        )}
                      </Link>
                      {hasApplied && (
                        <p className="text-[10px] text-green-500/80 font-medium">Our team will contact soon if profile matches.</p>
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-12 mt-10 border-t border-white/10 grid md:grid-cols-2 gap-12">
                          <div>
                            <h4 className="text-[#ffd627] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                              <CheckCircle2 size={14} />
                              Roles & Responsibilities
                            </h4>
                            <ul className="space-y-4">
                              {job.responsibilities.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-white/60 leading-relaxed">
                                  <div className="w-1 h-1 rounded-full bg-[#ffd627]/40 mt-2 shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="space-y-10">
                            <div>
                              <h4 className="text-[#ffd627] text-[11px] font-bold uppercase tracking-[0.2em] mb-6">Requirements</h4>
                              <div className="flex flex-wrap gap-2">
                                {job.requirements.map((req, i) => (
                                  <span key={i} className="text-[11px] text-white/50 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                                    {req}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-[#ffd627] text-[11px] font-bold uppercase tracking-[0.2em] mb-6">Essential Details</h4>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {job.essentialData.map((data, i) => (
                                  <div key={i} className="flex items-center gap-3 text-xs text-white/40 bg-white/5 p-3 rounded-xl border border-white/5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#ffd627]" />
                                    {data}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CULTURE SECTION */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-32 border-t border-white/5">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Why Brand Magicz?</h2>
          <p className="text-white/40 max-w-xl mx-auto">We don't just offer jobs; we offer a launchpad for your creative career.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Creative Freedom",
              desc: "Work on premium high-end brands and express your creative vision without boundaries.",
              icon: <Sparkles className="text-[#ffd627]" size={24} />
            },
            {
              title: "Mentorship",
              desc: "Learn from industry experts who have built successful brands from the ground up.",
              icon: <Briefcase className="text-[#ffd627]" size={24} />
            },
            {
              title: "Modern Workflow",
              desc: "Access to the latest tech stack and creative tools to optimize your performance.",
              icon: <Clock className="text-[#ffd627]" size={24} />
            }
          ].map((item, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-[#ffd627]/20 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="px-6 py-32 text-center">
        <div className="max-w-3xl mx-auto p-16 rounded-[3rem] bg-gradient-to-b from-white/5 to-transparent border border-white/10">
          <h2 className="text-3xl font-bold mb-6">Don't see a role that fits?</h2>
          <p className="text-white/50 mb-10">We're always looking for exceptional talent. Send us your portfolio and we'll keep you in mind.</p>
          <a href="mailto:career@brandmagicz.com" className="text-[#ffd627] font-bold hover:underline decoration-2 underline-offset-8">
            career@brandmagicz.com
          </a>
        </div>
      </section>
    </main>
  );
}
