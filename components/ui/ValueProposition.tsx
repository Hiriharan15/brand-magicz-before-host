'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const PROPOSITIONS = [
  {
    title: 'Creativity',
    description:
      "We boldly push strategic boundaries to make your brand unforgettable.\nContinuous innovation ensures you always stand out and captivate your audience.",
  },
  {
    title: 'Clarity',
    description:
      "Great design communicates your message in exactly three seconds.\nWe strip away the noise to deliver a minimalist, instantly recognizable identity.",
  },
  {
    title: 'Connection',
    description:
      "Brands are not just seen; they are emotionally felt.\nWe engineer psychological bonds that turn audiences into loyal advocates.",
  },
  {
    title: 'Consistency',
    description:
      "Branding is a relentless, day-by-day commitment to your core value.\nWe maintain an unwavering presence to build unbreakable trust over time.",
  }
];

export default function ValueProposition() {
  const [activeStep, setActiveStep] = useState(0);

  // Looping active step highlight animation representing the flow (undisturbed by hovers)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 1800); // Highlight each step for 1.8 seconds in a loop
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 bg-white border-t border-black/5 relative z-20 overflow-hidden">
      {/* Clean minimalist ambient glows */}
      <div
        className="absolute -top-40 right-1/4 w-[600px] h-[300px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'rgba(255, 214, 39, 0.03)' }}
      />
      <div
        className="absolute -bottom-40 left-1/4 w-[600px] h-[300px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'rgba(139, 92, 246, 0.01)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-8"
        >
          <p className="text-xs font-black uppercase tracking-[0.22em] mb-2 text-neutral-950">
            Why Brand Magicz
          </p>
          <h2 className="text-2xl md:text-3xl font-montserrat font-black tracking-tight text-neutral-900 leading-tight">
            <span className="shimmer-gold-dark">4C Magicz Rule</span>
          </h2>
        </motion.div>

        {/* Desktop Process Timeline Layout (>= 1024px) - Wider and ultra-short height */}
        <div className="hidden lg:block relative max-w-6xl mx-auto py-2">
          <div className="grid grid-cols-4 gap-x-12 relative">
            
            {/* ROW 1: Top text blocks for steps 2 and 4 */}
            <div className="col-span-4 grid grid-cols-4 gap-x-12 min-h-[95px]">
              {/* Step 1 Spacer */}
              <div />
              
              {/* Step 2 Text */}
              <div className="text-center flex flex-col justify-end pb-2 select-none">
                <motion.h3 
                  animate={{ scale: activeStep === 1 ? 1.04 : 1.0 }}
                  className="text-lg font-montserrat font-black text-neutral-950 mb-2"
                >
                  {PROPOSITIONS[1].title}
                </motion.h3>
                <motion.p 
                  animate={{ opacity: activeStep === 1 ? 1.0 : 0.75 }}
                  className="text-[13px] text-neutral-600 leading-relaxed max-w-[240px] mx-auto whitespace-pre-line font-medium"
                >
                  {PROPOSITIONS[1].description}
                </motion.p>
              </div>
              
              {/* Step 3 Spacer */}
              <div />
              
              {/* Step 4 Text */}
              <div className="text-center flex flex-col justify-end pb-2 select-none">
                <motion.h3 
                  animate={{ scale: activeStep === 3 ? 1.04 : 1.0 }}
                  className="text-lg font-montserrat font-black text-neutral-950 mb-2"
                >
                  {PROPOSITIONS[3].title}
                </motion.h3>
                <motion.p 
                  animate={{ opacity: activeStep === 3 ? 1.0 : 0.75 }}
                  className="text-[13px] text-neutral-600 leading-relaxed max-w-[240px] mx-auto whitespace-pre-line font-medium"
                >
                  {PROPOSITIONS[3].description}
                </motion.p>
              </div>
            </div>
            
            {/* ROW 2: Connecting Wavy Line and Circles - Shorter height: h-16 */}
            <div className="col-span-4 h-16 relative grid grid-cols-4 gap-x-12 items-center z-10">
              
              {/* Animated connecting line SVG with infinite dash flow */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 800 64" preserveAspectRatio="none">
                <motion.path
                  d="M 100 24 C 200 24, 200 40, 300 40 C 400 40, 400 24, 500 24 C 600 24, 600 40, 700 40"
                  fill="none"
                  stroke="rgba(255, 214, 39, 0.45)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 1.5,
                  }}
                />
              </svg>
              
              {/* 4 Step Nodes - Pop sequentially as the active step flows */}
              {PROPOSITIONS.map((prop, i) => {
                const isTop = i % 2 === 0;
                const isActive = activeStep === i;
                
                return (
                  <div
                    key={i}
                    className={`flex justify-center h-full relative z-10 ${
                      isTop ? 'items-start' : 'items-end'
                    }`}
                  >
                    <motion.div
                      animate={{
                        scale: isActive ? 1.15 : 1.0,
                        backgroundColor: isActive ? '#ffd627' : '#ffffff',
                        borderColor: isActive ? '#ffd627' : 'rgba(229, 229, 229, 0.6)',
                        boxShadow: isActive 
                          ? '0 0 20px rgba(255, 214, 39, 0.55)' 
                          : '0 3px 15px rgba(0, 0, 0, 0.03)'
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="relative w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer"
                    >
                      {/* Step Number in Circle (Minimalist) */}
                      <motion.span 
                        animate={{
                          color: isActive ? '#0a0a0a' : '#171717'
                        }}
                        className="text-base font-montserrat font-black"
                      >
                        {i + 1}
                      </motion.span>
                    </motion.div>
                  </div>
                );
              })}
            </div>
            
            {/* ROW 3: Bottom text blocks for steps 1 and 3 */}
            <div className="col-span-4 grid grid-cols-4 gap-x-12 min-h-[95px]">
              {/* Step 1 Text */}
              <div className="text-center flex flex-col justify-start pt-2 select-none">
                <motion.h3 
                  animate={{ scale: activeStep === 0 ? 1.04 : 1.0 }}
                  className="text-lg font-montserrat font-black text-neutral-950 mb-2"
                >
                  {PROPOSITIONS[0].title}
                </motion.h3>
                <motion.p 
                  animate={{ opacity: activeStep === 0 ? 1.0 : 0.75 }}
                  className="text-[13px] text-neutral-600 leading-relaxed max-w-[240px] mx-auto whitespace-pre-line font-medium"
                >
                  {PROPOSITIONS[0].description}
                </motion.p>
              </div>
              
              {/* Step 2 Spacer */}
              <div />
              
              {/* Step 3 Text */}
              <div className="text-center flex flex-col justify-start pt-2 select-none">
                <motion.h3 
                  animate={{ scale: activeStep === 2 ? 1.04 : 1.0 }}
                  className="text-lg font-montserrat font-black text-neutral-950 mb-2"
                >
                  {PROPOSITIONS[2].title}
                </motion.h3>
                <motion.p 
                  animate={{ opacity: activeStep === 2 ? 1.0 : 0.75 }}
                  className="text-[13px] text-neutral-600 leading-relaxed max-w-[240px] mx-auto whitespace-pre-line font-medium"
                >
                  {PROPOSITIONS[2].description}
                </motion.p>
              </div>
              
              {/* Step 4 Spacer */}
              <div />
            </div>
            
          </div>
        </div>

        {/* Mobile/Tablet Vertical Timeline Layout (< 1024px) */}
        <div className="lg:hidden flex flex-col gap-12 relative max-w-md mx-auto px-4 py-8">
          {/* Vertical dashed line */}
          <div className="absolute top-0 bottom-0 left-[31px] w-0.5 border-l border-dashed border-[#ffd627]/30 z-0" />
          
          {PROPOSITIONS.map((prop, i) => {
            const isActive = activeStep === i;
            return (
              <div key={i} className="flex gap-6 items-start relative z-10 select-none">
                {/* Circle containing Step Number */}
                <motion.div
                  animate={{
                    scale: isActive ? 1.15 : 1.0,
                    backgroundColor: isActive ? '#ffd627' : '#ffffff',
                    borderColor: isActive ? '#ffd627' : 'rgba(229, 229, 229, 0.6)',
                    boxShadow: isActive 
                      ? '0 0 20px rgba(255, 214, 39, 0.55)' 
                      : '0 3px 15px rgba(0, 0, 0, 0.03)'
                  }}
                  className="relative shrink-0 w-14 h-14 rounded-full border flex items-center justify-center"
                >
                  <motion.span 
                    animate={{ color: isActive ? '#0a0a0a' : '#171717' }}
                    className="text-base font-montserrat font-black"
                  >
                    {i + 1}
                  </motion.span>
                </motion.div>
                
                {/* Text */}
                <div className="pt-2">
                  <motion.h3 
                    animate={{ scale: isActive ? 1.02 : 1.0 }}
                    className="text-lg font-montserrat font-extrabold text-neutral-950 mb-2"
                  >
                    {prop.title}
                  </motion.h3>
                  <motion.p 
                    animate={{ opacity: isActive ? 1.0 : 0.8 }}
                    className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line font-medium"
                  >
                    {prop.description}
                  </motion.p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
