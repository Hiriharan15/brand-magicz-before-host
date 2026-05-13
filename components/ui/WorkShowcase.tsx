'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Box, Play, Globe, Share2, Layers } from 'lucide-react';

const PROJECTS = [
  {
    title: "Brand Architecture & Identity",
    subtitle: "Strategic Luxury Branding",
    icon: <Box size={20} className="text-yellow-500" />,
    tags: ["Visual Identity", "Sonic Branding", "Brand Guidelines"],
    image: "/Essential Solutions/Brand Architecture & Identity.png",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Cinematic Content",
    subtitle: "High-End Video Production",
    icon: <Play size={20} className="text-yellow-500" />,
    tags: ["AI Video", "Brand Films", "Drone Shoots"],
    image: "/Essential Solutions/Cinematic Content.png",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Digital Ecosystems",
    subtitle: "Web & App Architecture",
    icon: <Globe size={20} className="text-yellow-500" />,
    tags: ["E-Commerce", "Shopify", "CRM Systems"],
    image: "/Essential Solutions/Digital Ecosystems.png",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Social Domination",
    subtitle: "Social Growth Strategy",
    icon: <Share2 size={20} className="text-yellow-500" />,
    tags: ["Viral Reels", "Ad Creatives", "Communities"],
    image: "/Essential Solutions/Social Domination.png",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Tactile Design",
    subtitle: "Premium Product Packaging",
    icon: <Layers size={20} className="text-yellow-500" />,
    tags: ["Packaging", "Brochures", "Exhibitions"],
    image: "/Essential Solutions/Tactile Design.png",
    className: "md:col-span-2 md:row-span-1",
  }
];

export default function WorkShowcase() {
  return (
    <section className="py-32 bg-[#0a0806] relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header with Luxury Polish */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-[1px] bg-yellow-500/50" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-yellow-500">Essential Solutions</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] mb-8"
          >
            Basic For All <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-yellow-200 to-yellow-600">Businesses.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg md:text-xl font-medium max-w-xl leading-relaxed"
          >
            The foundational ecosystems every brand needs to survive and dominate in the digital era.
          </motion.p>
        </div>

        {/* Bento-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-[2.5rem] overflow-hidden border border-white/5 bg-white/5 ${project.className}`}
            >
              {/* Image with Enhanced Parallax-like Zoom & Blur */}
              <div className="absolute inset-0 z-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:blur-[2px] grayscale-[30%] group-hover:grayscale-0"
                />
                {/* Dynamic Overlay for Text Contrast */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-100" />
              </div>

              {/* Bottom Content with Glassmorphism */}
              <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                <div className="relative group/content">
                  <motion.div className="mb-4 flex flex-wrap gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {project.tags.map((tag, ti) => (
                      <span key={ti} className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </motion.div>
                  
                  <div className="space-y-1 transform transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-none">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Sparkles size={12} className="text-yellow-500/50" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Corner Glow */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-yellow-500/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Hook */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <button className="group relative px-12 py-5 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm overflow-hidden transition-all hover:border-yellow-500/50">
            <span className="relative z-10 flex items-center gap-3">
              Explore All Service Ecosystems
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-yellow-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
