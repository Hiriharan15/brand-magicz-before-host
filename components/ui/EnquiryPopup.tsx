'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';
import { sendContactEmail } from '@/app/contact/actions';

const GOLD = '#ffd627';
const GOLD_DARK = '#ccab1f';

export default function EnquiryPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      businessName: formData.get('businessName') as string,
      subject: 'New Enquiry Submission',
      message: 'Submitted via Navbar Enquiry Form',
    };

    const result = await sendContactEmail(data);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 3000);
    } else {
      setError(result.error || 'Something went wrong.');
    }
    
    setIsSubmitting(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-[101] w-full max-w-md -translate-x-1/2 -translate-y-1/2 p-4 sm:p-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-[#0f0f0f] shadow-2xl">
              {/* Background Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#ffd627]/10 blur-[80px]" />
              
              <button
                onClick={onClose}
                className="absolute right-5 top-5 z-10 text-neutral-400 transition-colors hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="relative z-10 p-6 sm:p-8">
                <h3 className="mb-2 text-2xl font-black text-white">Start Your <span className="text-[#ffd627]">Project</span></h3>
                <p className="mb-8 text-sm text-neutral-400">Fill out your details and we will get back to you immediately.</p>

                {success ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 text-green-500">
                      <Send size={24} />
                    </div>
                    <h4 className="text-xl font-bold text-white">Enquiry Sent!</h4>
                    <p className="mt-2 text-sm text-neutral-400">We will reach out to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-400">Full Name *</label>
                      <input
                        required
                        type="text"
                        name="name"
                        className="w-full rounded-xl border border-neutral-800 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#ffd627] focus:bg-white/10"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-400">Email Address *</label>
                      <input
                        required
                        type="email"
                        name="email"
                        className="w-full rounded-xl border border-neutral-800 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#ffd627] focus:bg-white/10"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-400">Phone Number *</label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        className="w-full rounded-xl border border-neutral-800 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#ffd627] focus:bg-white/10"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-400">Business Name</label>
                      <input
                        type="text"
                        name="businessName"
                        className="w-full rounded-xl border border-neutral-800 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#ffd627] focus:bg-white/10"
                        placeholder="Your Company Ltd"
                      />
                    </div>

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold text-black transition-all hover:scale-[1.04] active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
                      style={{
                        background: `linear-gradient(135deg, ${GOLD} 0%, #ffe57a 50%, ${GOLD_DARK} 100%)`,
                        boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                      }}
                    >
                      {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : 'Submit Enquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
