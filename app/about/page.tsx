'use client';


import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight, BrainCircuit, Clapperboard, Code2, Sparkles, Target, Users } from 'lucide-react';
import StrategicPartnerships from '@/components/ui/StrategicPartnerships';
import ProblemSolution from '@/components/ui/ProblemSolution';
import AuthorityMarquee from '@/components/ui/AuthorityMarquee';

const GOLD = '#ffd627';
const INK = '#0f0f0f';
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: 'spring', damping: 25, stiffness: 120 } as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

/* ── Hero entrance animations ── */
const heroSlideLeft = (delay = 0) => ({
  initial: { opacity: 0, x: -60, filter: 'blur(8px)' },
  animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease: EASE_OUT },
});

const heroSlideRight = (delay = 0) => ({
  initial: { opacity: 0, x: 60, scale: 0.92 },
  animate: { opacity: 1, x: 0, scale: 1 },
  transition: { duration: 1, delay, ...SPRING },
});

const heroBadge = {
  initial: { opacity: 0, y: -20, scale: 0.8, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  transition: { duration: 0.6, delay: 0.1, ease: EASE_OUT },
};

const heroScaleUp = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.5 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, delay, ...SPRING },
});

const principles = [
  {
    eyebrow: 'Vision',
    title: 'To see every corporate, personal, and product brand stand out with an undeniable, distinct identity.',
    description:
      'Through psychological branding, we aim to build instant recognition and permanent mental impact, so your brand is remembered in a single line.',
    icon: Target,
    image: '/about page/about header.png',
  },
  {
    eyebrow: 'Mission',
    title: 'To empower businesses to crush competition through unique, minimalist branding.',
    description:
      'We strip away the market noise to build immediate trust, establish clear core values, and create bold brand personas that connect with audiences instantly—without confusion.',
    icon: BrainCircuit,
    image: '/about page/mission.png',
  },
  {
    eyebrow: 'Purpose',
    title: 'Every business has the DNA to become a legendary global brand.',
    description:
      'Most companies lose money in short-term marketing because they run after quick sales without building a foundation. We exist to stop that leakage. We use calculated, data-driven positioning to transform local businesses into premium, trusted brands.',
    icon: Sparkles,
    image: '/about page/perpose.png',
  },
];

const team = [
  {
    name: 'Hiriharan Palani',
    role: 'Creative Strategist',
    initials: 'HP',
    image: '/about page/Hiriharan Palani.png',
    note: 'Defines the audience, positioning, story, and emotional triggers.',
  },
  {
    name: 'Arunkumar Sathishkumar',
    role: 'Growth Marketing Specialist',
    initials: 'AK',
    image: '/about page/Arunkumar Sathishkumar.png',
    note: 'Drives scalable user acquisition, data analytics, and performance campaigns.',
  },
  {
    name: 'Hariprasanth',
    role: 'Software Developer',
    initials: 'H',
    image: '/about page/Hariprasanth.png',
    note: 'Turns the brand into fast, responsive, conversion-ready digital systems.',
  },
  {
    name: 'Subiksha',
    role: 'Copy Writer',
    initials: 'S',
    image: '/about page/Subiksha.png',
    note: 'Crafts persuasive narratives, compelling messaging, and conversion-focused copy.',
  },
];

const disciplines = [
  { icon: BrainCircuit, label: 'Strategy' },
  { icon: Clapperboard, label: 'Content' },
  { icon: Code2, label: 'Web' },
  { icon: Users, label: 'Growth' },
];

const timeline = [
  ['01', 'Decode', 'Audience psychology, competitor gaps, and market signals.'],
  ['02', 'Design', 'Identity, visuals, UI systems, and motion direction.'],
  ['03', 'Deploy', 'Websites, content assets, launch support, and iteration.'],
];

export default function AboutPage() {

  return (
    <main
      className="min-h-screen overflow-hidden text-[#0f0f0f]"
      style={{
        background: '#ffffff',
      }}
    >
      <section className="relative px-4 pb-20 pt-32 sm:px-6 md:px-12 lg:pt-40 min-h-[70vh] flex items-center overflow-hidden">
        {/* ── Background Header Image ── */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/about page/about page.png"
            alt="About Header Background"
            fill
            priority
            className="object-cover opacity-[0.12] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white to-white" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
            {/* ── Left: Text content ── */}
            <div>
              <motion.p
                {...fadeUp(0)}
                className="mb-6 inline-flex rounded-full text-xs font-black uppercase tracking-[0.2em] text-white"
                style={{
                  background: 'linear-gradient(135deg,#ffd627,#ccab1f)',
                  padding: '8px 20px',
                  boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
                }}
              >
                ✦ About Brand Magicz
              </motion.p>

              <motion.h1
                {...fadeUp(0.06)}
                className="mb-6 text-[clamp(2.4rem,5.5vw,3.5rem)] font-black leading-[1.05] tracking-tight"
              >
                We build<br></br>world-class brands on visual ecosystems that{' '}
                <span className="shimmer-gold-dark">dominate the market.</span>
              </motion.h1>

              <motion.p
                {...fadeUp(0.12)}
                className="mb-10 max-w-lg text-base leading-relaxed text-neutral-500 md:text-lg"
              >
                Brand Magicz is your complete end-to-end creative engine. We architect premium digital and physical experiences explicitly designed to effortlessly attract, hook, and convert your ideal audience.
              </motion.p>
            </div>

            {/* ── Right: Header Image ── */}
            <motion.div
              {...fadeUp(0.1)}
              className="overflow-hidden rounded-[32px] border border-black/10 bg-[#0f0f0f] p-3 shadow-[0_30px_80px_rgba(22,18,12,0.22)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-[24px] bg-black">
                <Image
                  src="/about page/about page.png"
                  alt="Brand Magicz Header"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        className="relative px-4 pb-24 pt-16 sm:px-6 md:px-12"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #ffffff 40%, #0f0f0f 100%)' }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          {/* ── Featured card: Vision ── */}
          {(() => {
            const VisionIcon = principles[0].icon;
            return (
              <motion.article
                {...fadeUp(0)}
                className="group relative mb-6 overflow-hidden rounded-[40px] bg-[#0f0f0f]"
                style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.18)' }}
              >
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[460px]">
                    <Image
                      src={principles[0].image}
                      alt={principles[0].eyebrow}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0f0f0f]/80 hidden lg:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent lg:hidden" />
                  </div>
                  <div className="relative flex flex-col justify-center px-8 py-12 lg:px-16 lg:py-20">
                    <span
                      className="absolute right-6 top-6 text-[120px] font-black leading-none select-none lg:right-10 lg:top-8 lg:text-[180px]"
                      style={{ color: 'rgba(255, 214, 39,0.07)' }}
                    >
                      01
                    </span>
                    <div className="mb-8 flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: 'rgba(255, 214, 39,0.15)' }}>
                        <VisionIcon className="h-6 w-6" style={{ color: GOLD }} />
                      </div>
                      <p className="text-xs font-black uppercase tracking-[0.25em]" style={{ color: GOLD }}>
                        {principles[0].eyebrow}
                      </p>
                    </div>
                    <h3 className="mb-6 text-3xl font-black leading-tight text-white md:text-5xl">
                      {principles[0].title}
                    </h3>
                    <p className="max-w-md text-base leading-relaxed text-white/60 md:text-lg">
                      {principles[0].description}
                    </p>
                    <div className="mt-10 flex items-center gap-2 text-sm font-bold" style={{ color: GOLD }}>
                      <span>Learn more</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })()}

          {/* ── Bottom row: Mission + Purpose ── */}
          <div className="grid gap-6 md:grid-cols-2">
            {principles.slice(1).map((item, index) => {
              const isDark = index === 0;
              const ItemIcon = item.icon;
              return (
                <motion.article
                  key={item.eyebrow}
                  {...fadeUp(0.08 + index * 0.08)}
                  className={`group relative flex flex-col overflow-hidden rounded-[40px] p-8 md:p-12 transition-all duration-500 hover:-translate-y-2 ${isDark
                    ? 'bg-[#0f0f0f] text-white'
                    : 'border border-black/10 bg-neutral-50 text-[#0f0f0f]'
                    }`}
                  style={{
                    boxShadow: isDark
                      ? '0 32px 80px rgba(0,0,0,0.22)'
                      : '0 24px 70px rgba(0,0,0,0.08)',
                  }}
                >
                  <span
                    className="absolute -right-4 -top-6 text-[160px] font-black leading-none select-none md:text-[200px]"
                    style={{
                      color: isDark ? 'rgba(255, 214, 39,0.06)' : 'rgba(22,18,12,0.04)',
                    }}
                  >
                    {String(index + 2).padStart(2, '0')}
                  </span>
                  
                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="mb-8 flex items-center gap-4">
                      <div
                        className="grid h-12 w-12 place-items-center rounded-2xl"
                        style={{
                          background: isDark ? 'rgba(255, 214, 39,0.15)' : 'rgba(22,18,12,0.06)',
                        }}
                      >
                        <ItemIcon className="h-6 w-6" style={{ color: isDark ? GOLD : INK }} />
                      </div>
                      <p
                        className="text-xs font-black uppercase tracking-[0.25em]"
                        style={{ color: GOLD }}
                      >
                        {item.eyebrow}
                      </p>
                    </div>

                    <div className="flex-1">
                      <h3 className="mb-5 text-3xl font-black leading-tight">
                        {item.title}
                      </h3>
                      <p className={`max-w-md text-base leading-relaxed ${isDark ? 'text-white/55' : 'text-neutral-500'}`}>
                        {item.description}
                      </p>
                    </div>

                    <div className="relative mt-10 overflow-hidden rounded-[24px]" style={{ height: '200px' }}>
                      <Image
                        src={item.image}
                        alt={item.eyebrow}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: isDark
                            ? 'linear-gradient(180deg, rgba(22,18,12,0.3) 0%, transparent 100%)'
                            : 'linear-gradient(180deg, rgba(250,250,250,0.3) 0%, transparent 100%)',
                        }}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative bg-[#0f0f0f] px-4 pb-28 pt-8 text-white sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <motion.div {...fadeUp(0)}>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.22em]" style={{ color: GOLD }}>
                The Team
              </p>
              <h2 className="text-4xl font-black leading-tight md:text-6xl">
                The people behind the system.
              </h2>
            </motion.div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.article
                key={member.initials}
                {...fadeUp(index * 0.06)}
                className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.06] p-4 backdrop-blur transition-transform duration-500 hover:-translate-y-2"
              >
                <div className="relative mb-6 aspect-[4/4.5] overflow-hidden rounded-[24px] bg-[#0f0f0f]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <p className="mb-2 text-xs font-black uppercase tracking-[0.18em]" style={{ color: GOLD }}>
                  {member.role}
                </p>
                <h3 className="mb-3 text-xl font-black text-white">{member.name}</h3>
                <p className="text-sm leading-relaxed text-white/52">{member.note}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Additional Important Sections ── */}
      <AuthorityMarquee />
      <ProblemSolution />
      <StrategicPartnerships />
    </main>
  );
}