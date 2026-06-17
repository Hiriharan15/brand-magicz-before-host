'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { sendJobApplication } from '../actions';
import { 
  ArrowLeft, CheckCircle2, User, FileUp, Calendar, 
  Globe, Sparkles, MessageSquare, Loader2, Send 
} from 'lucide-react';

export default function JobDetailClient({ job }: { job: any }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    resumeLink: '',
    currentCity: '',
    workMode: 'Remote',
    motivation: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.resumeLink || !formData.currentCity || !formData.motivation) {
      setSubmitStatus({ type: 'error', message: 'Please fill in all essential fields and provide your resume link.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    const submissionData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      submissionData.append(key, value.toString());
    });
    submissionData.append('role', job.title);

    try {
      const result = await sendJobApplication(submissionData);
      if (result.success) {
        setSubmitStatus({ type: 'success', message: 'Application submitted successfully! We will be in touch.' });
        // Store in localStorage to prevent resubmission
        const stored = localStorage.getItem('bm_applied_jobs');
        const appliedJobs = stored ? JSON.parse(stored) : [];
        if (!appliedJobs.includes(job.title)) {
          localStorage.setItem('bm_applied_jobs', JSON.stringify([...appliedJobs, job.title]));
        }
      } else {
        setSubmitStatus({ type: 'error', message: result.error || 'Something went wrong.' });
      }
    } catch (err) {
      setSubmitStatus({ type: 'error', message: 'Network error.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => router.push('/careers')}
          className="flex items-center gap-2 text-white/40 hover:text-[#ffd627] transition-colors mb-12 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to all openings
        </button>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT: JOB DETAILS */}
          <div className="space-y-12">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#ffd627]/10 text-[#ffd627] text-[10px] font-bold uppercase tracking-wider border border-[#ffd627]/20 mb-6 inline-block">
                {job.type}
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">{job.title}</h1>
              <div className="flex flex-wrap gap-6 text-white/40 text-sm">
                <div className="flex items-center gap-2"><Globe size={16} /> {job.location}</div>
                <div className="flex items-center gap-2"><Calendar size={16} /> {job.workTiming}</div>
              </div>
            </div>

            <p className="text-white/60 text-lg leading-relaxed">
              {job.description}
            </p>

            <div className="space-y-10">
              <div>
                <h3 className="text-[#ffd627] text-xs font-black uppercase tracking-[0.2em] mb-6">Key Responsibilities</h3>
                <ul className="space-y-4">
                  {job.responsibilities.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-4 text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#ffd627] mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[#ffd627] text-xs font-black uppercase tracking-[0.2em] mb-6">Requirements</h3>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req: string, i: number) => (
                    <span key={i} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white/50">
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[#ffd627] text-xs font-black uppercase tracking-[0.2em] mb-6">Essential Details</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {job.essentialData.map((data: string, i: number) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-white/40">
                      <CheckCircle2 size={14} className="text-[#ffd627]" />
                      {data}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: APPLICATION FORM */}
          <div className="relative">
            <div className="sticky top-32 p-8 md:p-10 rounded-[3rem] bg-[#0d0d0d] border border-white/10 shadow-2xl">
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-2">Apply for this role</h2>
                <p className="text-white/40 text-sm">Direct submission to our talent acquisition team.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8" autoComplete="on">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Full Name *</label>
                    <input type="text" name="name" autoComplete="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Email Address *</label>
                      <input type="email" name="email" autoComplete="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Phone Number *</label>
                      <input type="tel" name="phone" autoComplete="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Current City *</label>
                    <input type="text" name="city" autoComplete="address-level2" required value={formData.currentCity} onChange={(e) => setFormData({ ...formData, currentCity: e.target.value })} placeholder="e.g. Bangalore" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#ffd627]/50 transition-all" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Resume / Portfolio Link *</label>
                    <input 
                      type="url" 
                      name="resume_link" 
                      required 
                      value={formData.resumeLink} 
                      onChange={(e) => setFormData({ ...formData, resumeLink: e.target.value })} 
                      placeholder="Link to your Resume / Portfolio (Google Drive, etc.)" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Why you? *</label>
                    <textarea rows={4} required value={formData.motivation} onChange={(e) => setFormData({ ...formData, motivation: e.target.value })} placeholder="Tell us what makes you a great fit..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ffd627]/50 transition-all resize-none" />
                  </div>
                </div>

                <div className="space-y-6">
                  {submitStatus.type && (
                    <div className={`p-4 rounded-xl text-sm font-bold flex items-center gap-3 ${submitStatus.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                      {submitStatus.type === 'success' ? <CheckCircle2 size={16} /> : <Sparkles size={16} />}
                      {submitStatus.message}
                    </div>
                  )}

                  <button 
                    disabled={isSubmitting || submitStatus.type === 'success'}
                    className="w-full flex items-center justify-center gap-4 py-5 rounded-full text-black font-black text-sm uppercase tracking-widest hover:scale-[1.04] active:scale-95 transition-all disabled:opacity-50 group"
                    style={{
                      background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                      boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                    }}
                  >
                    {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                    {isSubmitting ? 'Sending...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
