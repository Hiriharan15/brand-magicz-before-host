'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const GOLD = '#ffd627';

const FAQS = [
  {
    q: 'How fast do you actually deliver?',
    a: 'Speed is a core brand principle for us. A typical brand identity project is delivered within 7–14 working days. Websites take 2–4 weeks. For Domination clients, we commit to a 48-hour turnaround on all requests.',
  },
  {
    q: 'Can I cancel my retainer anytime?',
    a: 'Yes. We believe in earning your loyalty with results, not locking you in with contracts. You can pause or cancel your retainer with 15 days notice. No hidden penalties.',
  },
  {
    q: "What does 'psychological architecture' actually mean?",
    a: 'It means every creative decision — a font weight, a color choice, a button placement — is deliberately chosen based on cognitive psychology principles. We study how your specific target audience processes information and makes buying decisions, then engineer your brand to trigger the right responses automatically.',
  },
  {
    q: 'Do you work with Bangalore startups only?',
    a: "We're based in Bangalore but work with startups and enterprises across India and internationally. We do both remote and in-person strategy workshops for clients in Bangalore.",
  },
  {
    q: "What's included in the 30+ brands you've worked with?",
    a: 'Across all engagements — full brand identities, website builds, campaign designs, and ongoing retainers. These span sectors like SaaS, D2C, FinTech, HealthTech, and Lifestyle brands.',
  },
  {
    q: 'I already have a logo. Can I still work with you?',
    a: 'Absolutely. Many clients come to us with an existing identity that isn\'t converting. We do brand audits, evolution projects (not demolition), and can build an entire digital ecosystem on top of your existing foundation.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#0c0a08 0%,#111008 100%)' }}
    >
      {/* Ambient orb */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 214, 39,0.15) 0%, transparent 70%)' }}
      />
      {/* Grid dots */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${GOLD} 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] mb-4" style={{ color: GOLD }}>
            Objection Handling
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            The Logic Demands{' '}
            <span className="shimmer-gold">Clarity.</span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="rounded-2xl overflow-hidden transition-all duration-400"
              style={{
                background: openIndex === i
                  ? 'linear-gradient(140deg,#1c1a14,#0f0d0a)'
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${openIndex === i ? 'rgba(255, 214, 39,0.35)' : 'rgba(255,255,255,0.07)'}`,
                boxShadow: openIndex === i ? '0 8px 40px rgba(255, 214, 39,0.08)' : 'none',
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-7 py-6 text-left"
              >
                <span
                  className="font-semibold text-base"
                  style={{ color: openIndex === i ? '#fff' : 'rgba(255,255,255,0.7)' }}
                >
                  {faq.q}
                </span>
                <div
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: openIndex === i ? GOLD : 'rgba(255,255,255,0.07)',
                    color: openIndex === i ? '#000' : 'rgba(255,255,255,0.5)',
                  }}
                >
                  {openIndex === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    {/* Gold top rule inside */}
                    <div
                      className="mx-7 h-px mb-0"
                      style={{ background: 'rgba(255, 214, 39,0.15)' }}
                    />
                    <p className="px-7 pt-5 pb-7 text-sm leading-relaxed"
                      style={{ color: 'rgba(255,255,255,0.55)' }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
