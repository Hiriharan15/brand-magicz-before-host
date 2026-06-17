'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { ArrowUpRight, MessageSquare, Info } from 'lucide-react';

function AnimatedMetric({ metric, index }: { metric: any, index: number }) {
  const [hasEntered, setHasEntered] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (hasEntered) {
      const animation = animate(count, metric.value, { duration: 1.0, delay: index * 0.05, ease: "easeOut" });
      return animation.stop;
    }
  }, [hasEntered, metric.value, index]);

  return (
    <motion.div 
      className="space-y-1.5"
      onViewportEnter={() => setHasEntered(true)}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-end mb-1">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-white uppercase tracking-wider">{metric.label}</span>
          <span className="text-[9px] text-white/40">{metric.detail}</span>
        </div>
        <span className="text-sm font-black text-yellow-500 ml-2">
          <motion.span>{rounded}</motion.span>%
        </span>
      </div>
      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={hasEntered ? { width: `${metric.value}%` } : { width: 0 }}
          transition={{ duration: 1.0, delay: index * 0.05, ease: "easeOut" }}
          className={`h-full bg-[#ffd627] rounded-full relative overflow-hidden shadow-[0_0_10px_rgba(255,214,39,0.3)]`}
        >
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 2, delay: index * 0.05, repeat: Infinity, repeatDelay: 2 }}
            className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

const getDigitalMetrics = (values: number[]) => [
  { label: "L1: Deployment Velocity", value: values[0], detail: "Ultra Fast", color: "bg-yellow-400" },
  { label: "L2: Volumetric Reach", value: values[1], detail: "Targeted", color: "bg-yellow-500" },
  { label: "L3: Tracking Accuracy", value: values[2], detail: "Absolute", color: "bg-yellow-600" },
  { label: "L4: Audience Connection", value: values[3], detail: "Two-way", color: "bg-amber-400" },
  { label: "L5: Perceived Trust", value: values[4], detail: "Needs Proof", color: "bg-amber-500" },
  { label: "L6: Search Lift (Recall)", value: values[5], detail: "Web Optimization", color: "bg-amber-600" },
  { label: "L7: Long-Term Efficiency", value: values[6], detail: "Ad Spend Dependent", color: "bg-orange-500" },
  { label: "L8: Brand Equity (LTV)", value: values[7], detail: "High Repeat", color: "bg-orange-600" },
];

const getPhysicalMetrics = (values: number[]) => [
  { label: "L1: Deployment Velocity", value: values[0], detail: "Logistical/Slow", color: "bg-yellow-400" },
  { label: "L2: Volumetric Reach", value: values[1], detail: "Mass Local", color: "bg-yellow-500" },
  { label: "L3: Tracking Accuracy", value: values[2], detail: "Estimated via QR", color: "bg-yellow-600" },
  { label: "L4: Audience Connection", value: values[3], detail: "One-way", color: "bg-amber-400" },
  { label: "L5: Perceived Trust", value: values[4], detail: "Instant Authority", color: "bg-amber-500" },
  { label: "L6: Search Lift (Recall)", value: values[5], detail: "Transit Impact", color: "bg-amber-600" },
  { label: "L7: Long-Term Efficiency", value: values[6], detail: "Fixed Upfront Cost", color: "bg-orange-500" },
  { label: "L8: Brand Equity (LTV)", value: values[7], detail: "Premium Unboxing", color: "bg-orange-600" },
];

const DIGITAL_SERVICES = [
  {
    title: "Social Media Identity",
    subtitle: "Your social media shouldn't just look pretty",
    image: "/Essential Solutions/Social Domination.png",
    insight: "Social media establishes visual identity, capturing high Audience Connection (95%) and solid Tracking (75%).",
    metrics: getDigitalMetrics([95, 80, 75, 95, 60, 70, 65, 85])
  },
  {
    title: "Search Visibility (SEO)",
    subtitle: "Organic discoverability and Google Ranking",
    image: "/Essential Solutions/Digital Ecosystems.png",
    insight: "Achieving high organic ranking on Google remains the gold standard for L7: Long-Term Efficiency (95%). It offsets rising ad costs by pulling in high-intent buyers naturally, though it remains a slow burn for L1: Deployment Velocity (40%).",
    metrics: getDigitalMetrics([40, 85, 90, 50, 80, 95, 95, 90])
  },
  {
    title: "Performance Marketing",
    subtitle: "Branding meets direct ROI",
    image: "/Essential Solutions/Cinematic Content.png",
    insight: "Paid ad platforms deliver unmatched L3: Tracking Accuracy (100%) and L1: Deployment Velocity (98%). However, due to severe platform saturation, Meta CPMs in India are high, causing L7: Long-Term Efficiency to drop to 40%.",
    metrics: getDigitalMetrics([98, 95, 100, 85, 50, 60, 40, 70])
  },
  {
    title: "Digital Ecosystems",
    subtitle: "Foundational digital presence",
    image: "/Essential Solutions/Brand Architecture & Identity.png",
    insight: "L8: Brand Equity (95%) online is heavily tied to owned channels. Automated WhatsApp branding flows over traditional email can yield broadcast open rates of up to 85%–95%.",
    metrics: getDigitalMetrics([70, 60, 95, 70, 75, 80, 85, 95])
  }
];

const PHYSICAL_SERVICES = [
  {
    title: "Front Store Branding",
    subtitle: "High-impact storefront and retail design",
    image: "/Essential Solutions/Tactile Design.png",
    insight: "Building an interactive physical touchpoint delivers an undeniable L4: Audience Connection and L5: Perceived Trust (95%). Localized store signage offers highly efficient branding.",
    metrics: getPhysicalMetrics([35, 55, 20, 65, 95, 75, 90, 80])
  },
  {
    title: "Experiential Space",
    subtitle: "Pop-up markets and exhibition booths",
    image: "/Essential Solutions/Brand Architecture & Identity.png",
    insight: "Experiential pop-ups offer highly efficient, fixed upfront branding opportunities with immense immediate Audience Connection (98%).",
    metrics: getPhysicalMetrics([20, 40, 45, 98, 90, 80, 60, 95])
  },
  {
    title: "Premium Packaging",
    subtitle: "Tactile design that speaks luxury",
    image: "/Essential Solutions/Cinematic Content.png",
    insight: "Premium packaging is central to driving L8: Brand Equity (98%) by elevating the unboxing experience. Integrating QR codes helps optimize tracking for COD orders.",
    metrics: getPhysicalMetrics([30, 50, 60, 85, 85, 65, 75, 98])
  },
  {
    title: "OOH & Billboards",
    subtitle: "Mass reach physical advertising",
    image: "/Essential Solutions/Social Domination.png",
    insight: "Bus panel wraps and moving auto-rickshaw stickers excel in L2: Volumetric Reach (95%) and L6: Search Lift (85%). This creates a massive physical presence that acts as a visual trigger.",
    metrics: getPhysicalMetrics([25, 95, 25, 30, 90, 85, 70, 75])
  }
];

const DIGITAL_COMMON_METRICS = getDigitalMetrics([98, 85, 100, 95, 55, 80, 60, 90]);
const PHYSICAL_COMMON_METRICS = getPhysicalMetrics([30, 65, 25, 45, 90, 70, 75, 95]);
const DIGITAL_COMMON_INSIGHT = "By blending the high immediate speed and tracking of Digital Branding with the high trust of Physical Branding, you minimize your initial Customer Acquisition Cost (CAC) while maximizing your Customer Lifetime Value (LTV).";
const PHYSICAL_COMMON_INSIGHT = "Target LTV to CAC Ratio: Sustainable growth across B2C/D2C sectors requires a benchmark target ratio of 3:1 to 4:1. Digital acquisition brings them in quickly, but physical trust retains them.";

export default function WorkShowcase() {
  const [activeTab, setActiveTab] = useState<'digital' | 'physical'>('digital');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeServices = activeTab === 'digital' ? DIGITAL_SERVICES : PHYSICAL_SERVICES;
  const activeMetrics = selectedIndex !== null ? activeServices[selectedIndex].metrics : (activeTab === 'digital' ? DIGITAL_COMMON_METRICS : PHYSICAL_COMMON_METRICS);
  const activeInsight = selectedIndex !== null ? activeServices[selectedIndex].insight : (activeTab === 'digital' ? DIGITAL_COMMON_INSIGHT : PHYSICAL_COMMON_INSIGHT);
  
  const titleText = selectedIndex !== null 
    ? `${activeServices[selectedIndex].title} Metric` 
    : `${activeTab === 'digital' ? 'Digital Branding' : 'Physical Branding'} High Level Metric`;
  const subtitleText = `(Aprox Data Report${selectedIndex === null ? ' - Click services to view' : ''})`;

  // Reset selected index when switching tabs
  useEffect(() => {
    setSelectedIndex(null);
  }, [activeTab]);

  return (
    <section className="pt-16 pb-28 bg-[#0f0f0f] relative overflow-hidden" onClick={() => setSelectedIndex(null)}>
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-12 h-[1px] bg-yellow-500/50" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-yellow-500">Essential Solutions</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-2"
            >
              Basic For All <span className="shimmer-gold">Brands.</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/40 text-sm font-medium tracking-wide"
            >
              Branding not a Day process, It's Day by Day Process
            </motion.p>
          </div>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex bg-white/10 backdrop-blur-md border border-white/20 p-1.5 rounded-full w-max h-max"
          >
            {['digital', 'physical'].map((tab) => (
              <button
                key={tab}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(tab as 'digital' | 'physical');
                }}
                className={`relative px-6 py-2.5 rounded-full text-sm font-bold transition-colors duration-300 ${
                  activeTab === tab ? 'text-black' : 'text-white/80 hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.4)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab === 'digital' ? 'Digital Branding' : 'Physical Branding'}</span>
              </button>
            ))}
          </motion.div>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: 4 Images Grid */}
          <div className="grid grid-cols-2 gap-4 h-auto relative">
            {activeServices.map((project, i) => (
              <motion.div
                key={project.title + activeTab}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(selectedIndex === i ? null : i);
                }}
                className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer h-[240px] md:h-[300px] ${selectedIndex === i ? 'border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.1)] scale-[1.02]' : 'border-white/10 bg-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Lighter overlay for better visibility */}
                  <div className={`absolute inset-0 transition-opacity duration-300 ${selectedIndex === i ? 'bg-gradient-to-t from-black/90 via-black/30 to-transparent' : 'bg-black/60'}`} />
                </div>

                <div className="absolute bottom-0 left-0 w-full p-5 z-20">
                  <h3 className={`text-lg md:text-xl font-black leading-tight drop-shadow-md transition-colors ${selectedIndex === i ? 'text-yellow-400' : 'text-white'}`}>
                    {project.title}
                  </h3>
                  <p className="text-[10px] md:text-xs font-medium text-white/80 mt-1 drop-shadow-md">
                    {project.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Side: 8-Level Metrics & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col space-y-8"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-1">
                {titleText}
              </h3>
              <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">{subtitleText}</p>
            </div>

            {/* 4x4 Divide Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {activeMetrics.map((metric, i) => (
                <AnimatedMetric key={metric.label + activeTab + selectedIndex} metric={metric} index={i} />
              ))}
            </div>

            {/* Insight Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeInsight}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3"
              >
                <Info className="text-yellow-500 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-white/70 leading-relaxed">
                  <strong className="text-white">Real-Time Reality: </strong>
                  {activeInsight}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link 
                href="/services"
                onClick={(e) => e.stopPropagation()}
                className="group relative px-8 py-4 rounded-full text-black font-black text-sm overflow-hidden transition-all hover:scale-[1.04] active:scale-95 flex-1 text-center justify-center flex items-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                  boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                }}
              >
                Explore Services
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <Link 
                href="/contact"
                onClick={(e) => e.stopPropagation()}
                className="group relative px-8 py-4 rounded-full border text-white font-bold text-sm overflow-hidden transition-all hover:scale-[1.04] active:scale-95 flex-1 text-center justify-center flex items-center gap-2"
                style={{
                  borderColor: 'rgba(255, 214, 39, 0.4)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                Send Enquiry
                <MessageSquare size={18} className="text-yellow-500 group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
