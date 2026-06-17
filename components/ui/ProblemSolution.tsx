'use client';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-neutral-900">
            Design is not just decoration.
          </h2>
          <p className="text-lg text-neutral-600">
            The industry flaw: making things look pretty without a foundation. We don't do that here. We build the invisible architecture of trust and ambition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* The Problem */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl border border-yellow-900/30 bg-neutral-50"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-neutral-200/50 rounded-xl text-neutral-500">
                <XCircle size={28} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-800">The Standard Agency</h3>
            </div>
            <ul className="space-y-6">
              {[
                "Focuses only on aesthetics.",
                "Treats your website like a digital brochure.",
                "Hopes users will figure out what to do.",
                "Follows trends that fade next year."
              ].map((text, i) => (
                <li key={i} className="flex gap-4 text-neutral-600">
                  <span className="text-neutral-400 mt-1">✗</span>
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* The Solution */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 md:p-12 rounded-3xl border border-yellow-500/30 bg-[#0f0f0f] relative overflow-hidden shadow-2xl"
          >
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-400">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Brand Magicz</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Focuses on psychological architecture.",
                  "Treats your website as a trust-building machine.",
                  "Guides the user from curiosity to validation to action.",
                  "Builds timeless systems engineered for growth."
                ].map((text, i) => (
                  <li key={i} className="flex gap-4 text-neutral-300">
                    <span className="text-yellow-400 mt-1">✓</span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
