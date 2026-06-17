'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles, ChevronDown, CheckCircle2, XCircle, Loader2, TrendingUp } from 'lucide-react';
import { sendContactEmail } from './actions';
import { useSearchParams } from 'next/navigation';
import { generateAIMessage } from './ai-generator';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    subject: 'Brand Identity',
    message: ''
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

  const allSuggestions: Record<string, { title: string, text: string }[]> = {
    'Brand Master': [
      { title: "Elite Partnership", text: "I am interested in the Brand Master end-to-end ecosystem. Let's discuss a custom retainer." }
    ],
    'Brand Identity': [
      { title: "Premium Branding", text: "I'm looking to build a premium visual identity for my new startup. Can we discuss your branding packages?" },
      { title: "Rebranding", text: "We want to refresh our existing brand to look more modern and high-end. Do you handle full rebranding projects?" }
    ],
    'Social Media Management': [
      { title: "Social Scaling", text: "We need a consistent social media strategy to grow our presence on IG and LinkedIn. How do you handle content production?" },
      { title: "Viral Content", text: "I want to create high-engagement Reels and short-form content. What's your process for content creation?" }
    ],
    'Website Creation & Management': [
      { title: "E-commerce Build", text: "I'm planning to launch an e-commerce store and need a high-conversion website. Do you work with Shopify or custom builds?" },
      { title: "Corporate Site", text: "Our business needs a professional, logic-driven corporate website that represents our premium status." }
    ],
    'SEO & Organic Growth': [
      { title: "Dominate Search", text: "We want to rank #1 on Google for our core keywords. What is your timeline for organic growth?" },
      { title: "Content Strategy", text: "We need a robust blog and content strategy to drive inbound organic traffic." }
    ],
    'Content Creator Package': [
      { title: "Premium Production", text: "We need high-end video production and visually stunning photography for our upcoming campaign." },
      { title: "Consistent Assets", text: "We are looking for a reliable team to shoot and edit monthly social media assets." }
    ],
    'Paid Marketing': [
      { title: "Lead Generation", text: "I want to run high-conversion Google and Meta ads for my brand. What's your approach to lead gen?" },
      { title: "Ads Optimization", text: "We are currently running ads but need an expert team to optimize for better ROI and lower CAC." }
    ],
    'Other Inquiry': [
      { title: "Partnership", text: "I'm interested in exploring a strategic partnership with Brand Magicz. Let's schedule a discovery call." },
      { title: "Consultation", text: "I need a professional consultation to understand which digital services would best fit my brand goals." }
    ]
  };

  const currentSuggestions = allSuggestions[formData.subject] || allSuggestions['Other Inquiry'];

  // Initialization: Autofill & Context Parsing
  useEffect(() => {
    // 1. Autofill from LocalStorage
    const savedData = localStorage.getItem('bm_contact_autofill');
    let loadedData = { name: '', businessName: '', email: '', phone: '' };
    if (savedData) {
      try {
        loadedData = JSON.parse(savedData);
        setFormData(prev => ({ ...prev, ...loadedData }));
      } catch (e) { }
    }

    // 2. Parse Context & Auto-type
    const subjectParam = searchParams.get('subject');
    const intentParam = searchParams.get('intent');
    const sourceParam = searchParams.get('source');

    if (subjectParam) {
      setFormData(prev => ({ ...prev, subject: subjectParam }));

      // If we have intent/source, simulate AI typing
      if (intentParam || sourceParam) {
        setIsAiTyping(true);
        const aiMessage = generateAIMessage(subjectParam, intentParam || '', sourceParam || '');

        let i = 0;
        setFormData(prev => ({ ...prev, message: '' }));

        const typeInterval = setInterval(() => {
          setFormData(prev => ({ ...prev, message: aiMessage.slice(0, i) }));
          i++;
          if (i > aiMessage.length) {
            clearInterval(typeInterval);
            setIsAiTyping(false);
          }
        }, 15); // Adjust typing speed here
      }
    }
  }, [searchParams]);

  const handleSuggest = (text: string) => {
    setFormData({ ...formData, message: text });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const result = await sendContactEmail(formData);
      if (result.success) {
        setStatus({ type: 'success', message: 'Magic sent! We will get back to you within 24 hours.' });

        // Save to localStorage for future autofill
        localStorage.setItem('bm_contact_autofill', JSON.stringify({
          name: formData.name,
          businessName: formData.businessName,
          email: formData.email,
          phone: formData.phone
        }));

        setFormData({ name: '', businessName: '', email: '', phone: '', subject: 'Brand Identity', message: '' });
      } else {
        setStatus({ type: 'error', message: result.error || 'Something went wrong. Please try again.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Network error. Please check your connection.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-6 md:px-12 max-w-7xl mx-auto py-12 mb-32">
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-16">
        {/* CONTACT INFO */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="order-2 lg:order-1"
        >
          <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
          <p className="text-white/50 mb-12 max-w-md leading-relaxed">
            Have a question or a project in mind? We&apos;d love to hear from you. Our team is ready to help you elevate your brand to the next level.
          </p>

          <div className="space-y-8">
            {[
              { icon: <Mail size={24} />, title: "Email Us", value: "support@brandmagicz.com", sub: "Response within 24 hours" },
              { icon: <Phone size={24} />, title: "Call Us", value: "+91 93803 37352", sub: "For WhatsApp messages only" },
              { icon: <MapPin size={24} />, title: "Visit Us", value: "Bangalore, Karnataka", sub: <span className="block mt-1 text-[11px] text-white/40 leading-snug">We work across Tamil Nadu, Karnataka, Kerala, & Andhra Pradesh (South India).</span> }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#ffd627]/30 group-hover:bg-[#ffd627]/5 transition-all">
                  <div className="text-white/40 group-hover:text-[#ffd627] transition-colors">{item.icon}</div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">{item.title}</p>
                  <p className="text-xl font-bold text-white mb-0.5">{item.value}</p>
                  <p className="text-sm text-white/40">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* SOCIALS */}
          <div className="mt-16">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-6">Follow Our Journey</p>
            <div className="flex gap-4">
              {[
                { 
                  icon: (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  ),
                  href: "https://www.facebook.com/", 
                  label: "Facebook" 
                },
                { 
                  icon: (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  ),
                  href: "https://www.instagram.com/brand_magicz/", 
                  label: "Instagram" 
                },
                { 
                  icon: (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  ), 
                  href: "https://www.linkedin.com/company/brandmagicz/", 
                  label: "LinkedIn" 
                },
                { 
                  icon: (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.457 5.709 1.46h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  ), 
                  href: "https://whatsapp.com/channel/0029VbBoCb24yltLwWZQK70v", 
                  label: "WhatsApp" 
                }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ffd627] to-[#ccab1f] flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-[#ffd627]/20 group"
                >
                  <div className="text-black group-hover:scale-110 transition-transform">{social.icon}</div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CONTACT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="order-1 lg:order-2 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-10">
            <Send size={120} className="text-[#ffd627]" />
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6" autoComplete="on">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Business Name</label>
                <input
                  type="text"
                  name="businessName"
                  autoComplete="organization"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="Acme Corp"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Mobile Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Subject</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white/60 focus:outline-none focus:border-[#ffd627]/50 transition-all flex items-center justify-between group"
                >
                  <span className="truncate">{formData.subject}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-[#1a1816] border border-white/10 rounded-2xl overflow-hidden z-[100] shadow-2xl backdrop-blur-xl max-h-[200px] overflow-y-auto"
                    >
                      {Object.keys(allSuggestions).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, subject: option });
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-6 py-4 text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-none flex items-center justify-between"
                        >
                          <span>{option}</span>
                          {option === 'Brand Master' && (
                            <TrendingUp size={16} className="text-green-500 shrink-0" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between ml-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Message</label>
                <div className="flex items-center gap-2 text-[9px] font-bold text-[#ffd627] uppercase tracking-wider">
                  <Sparkles size={10} className={isAiTyping ? "animate-pulse" : ""} />
                  {isAiTyping ? 'AI Generating...' : 'AI Suggestions'}
                </div>
              </div>

              {/* Message Suggestions */}
              <div className="flex flex-wrap gap-2 mb-2 min-h-[40px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={formData.subject}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex flex-wrap gap-2"
                  >
                    {!isAiTyping && currentSuggestions.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSuggest(s.text)}
                        className="text-[10px] px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-[#ffd627]/30 hover:bg-[#ffd627]/5 transition-all text-white/40 hover:text-white"
                      >
                        {s.title}
                      </button>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative">
                <textarea
                  rows={5}
                  required
                  disabled={isAiTyping}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your brand goals..."
                  className={`w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all resize-none ${isAiTyping ? 'opacity-70 border-[#ffd627]/30 shadow-[0_0_15px_rgba(255, 214, 39,0.1)]' : ''}`}
                />
                {isAiTyping && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#ffd627] flex flex-col items-center gap-2">
                    <Loader2 className="animate-spin" size={24} />
                  </div>
                )}
              </div>
            </div>

            {/* STATUS MESSAGES */}
            <AnimatePresence>
              {status.type && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex items-center gap-3 p-4 rounded-xl text-sm font-bold ${status.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
                    }`}
                >
                  {status.type === 'success' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                  {status.message}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              disabled={isSubmitting || isAiTyping}
              className="w-full py-5 rounded-full text-black font-black text-sm uppercase tracking-[0.2em] hover:scale-[1.04] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
              }}
            >
              {isSubmitting ? 'Sending Magic...' : 'Send Message'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white selection:bg-[#ffd627]/30">
      {/* HEADER */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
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
              ✦ Get in Touch
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Let&apos;s create something <span className="shimmer-gold">magical.</span>
          </motion.h1>
        </div>
      </section>

      <Suspense fallback={
        <div className="min-h-[500px] flex items-center justify-center">
          <Loader2 className="animate-spin text-[#ffd627]" size={40} />
        </div>
      }>
        <ContactFormContent />
      </Suspense>
    </main>
  );
}