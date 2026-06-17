'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, Loader2, CheckCircle2 } from 'lucide-react';
import { sendContactEmail } from '@/app/contact/actions';

const GOLD = '#ffd627';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function StrategicPartnerships() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      subject: 'Strategic Partnership Inquiry',
      message: `Investment Details / Message: ${formData.get('message') as string}`,
    };

    const res = await sendContactEmail(data);
    setIsSubmitting(false);
    
    if (res.success) {
      setStatus('success');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
    }
  };

  return (
    <section className="relative overflow-hidden bg-white px-6 py-16 md:px-12 md:py-24">
      {/* Smooth Looped Background Animations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full opacity-[0.05] blur-[100px]"
          style={{ background: GOLD }}
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 100, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] -right-[10%] h-[600px] w-[600px] rounded-full opacity-[0.03] blur-[120px]"
          style={{ background: GOLD }}
        />
        <motion.div
          animate={{ opacity: [0.02, 0.05, 0.02] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
          style={{ background: `radial-gradient(circle at center, ${GOLD}10 0%, transparent 70%)` }}
        />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 rounded-[40px] bg-[#0f0f0f] p-10 shadow-2xl md:p-16 border border-white/5">
        <div className="max-w-xl text-center lg:text-left flex-1">
          <motion.p {...fadeUp(0)} className="mb-3 text-xs font-black uppercase tracking-[0.2em]" style={{ color: GOLD }}>
            Strategic Partnerships
          </motion.p>
          <motion.h3 {...fadeUp(0.05)} className="mb-4 text-3xl font-black leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
            Want to invest in <span className="shimmer-gold">Brand Magicz?</span>
          </motion.h3>
          <motion.p {...fadeUp(0.1)} className="text-base leading-relaxed text-neutral-400 md:text-lg">
            We are opening limited opportunities for strategic investors who align with our vision of engineering elite brands. Submit your details below and we will be in touch.
          </motion.p>
        </div>
        
        <motion.div {...fadeUp(0.15)} className="w-full lg:w-[450px] shrink-0 bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md">
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center text-center py-8 space-y-4">
              <CheckCircle2 className="w-16 h-16" style={{ color: GOLD }} />
              <h4 className="text-2xl font-bold text-white">Application Received</h4>
              <p className="text-neutral-400">Thank you for your interest. Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="Full Name" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-yellow-500/50 transition-colors"
                />
                <input 
                  type="tel" 
                  name="phone" 
                  required 
                  placeholder="Phone No" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-yellow-500/50 transition-colors"
                />
              </div>
              <input 
                type="email" 
                name="email" 
                required 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-yellow-500/50 transition-colors"
              />
              <textarea 
                name="message" 
                required 
                placeholder="Investment capacity & brief background..." 
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-yellow-500/50 transition-colors resize-none"
              />
              {status === 'error' && (
                <p className="text-red-400 text-sm">Failed to submit. Please try again.</p>
              )}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full w-full py-4 text-sm font-bold uppercase tracking-widest text-black transition-all hover:scale-[1.04] active:scale-95 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ 
                  background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)', 
                  boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)' 
                }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Apply to Invest
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </>
                  )}
                </span>
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] skew-x-[-20deg] transition-transform duration-700 group-hover:translate-x-[150%]" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
