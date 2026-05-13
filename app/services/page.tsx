'use client';


import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Plus, Minus, Search, Sparkles, Package, X, CheckCircle2 } from 'lucide-react';

const GOLD = '#D4AF37';
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

const animateUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

export type ServiceKit = {
  id: string;
  title: string;
  color: string;
  bg: string;
  rotate: number;
  description: string;
  features: string[];
};

const SERVICE_KITS: ServiceKit[] = [
  { 
    id: 'branding-kit', title: 'Branding\nKit', color: '#534AB7', bg: '#EEEDFE', rotate: -6, 
    description: 'A complete visual and psychological foundation to establish premium market authority.',
    features: ['Logo system & variants', 'Typography & color palette', 'Brand guidelines & usage rules', 'Voice & messaging framework']
  },
  { 
    id: 'printable-bundle', title: 'Printable\nBundle', color: '#0F6E56', bg: '#E1F5EE', rotate: -2,
    description: 'Tangible brand assets designed to leave a lasting physical impression.',
    features: ['Business cards & stationery', 'Flyers, brochures & catalogues', 'Standees & event banners', 'In-office branding kits', 'Product packaging design']
  },
  { 
    id: 'website-bundle', title: 'Website\nBundle', color: '#854F0B', bg: '#FAEEDA', rotate: 2,
    description: 'A high-conversion digital headquarters engineered for speed and aesthetic dominance.',
    features: ['Custom UI/UX architecture', 'Responsive web development', 'SEO foundational setup', 'Copywriting & content placement', 'Conversion rate optimization (CRO)']
  },
  { 
    id: 'digital-media-kit', title: 'Digital Media\nKit', color: '#185FA5', bg: '#E6F1FB', rotate: -3,
    description: 'Everything you need to dominate social channels and digital touchpoints.',
    features: ['Full social media page setups', 'Cover banners & profile graphics', 'Post & story design templates', 'Digital brand asset library', 'Highlight covers & icon sets']
  },
  { 
    id: 'rebranding-kit', title: 'Rebranding\nKit', color: '#993C1D', bg: '#FAECE7', rotate: 5,
    description: 'A strategic overhaul to modernize your brand and reconnect with your audience.',
    features: ['Brand health & perception audit', 'Modernized identity & logo refresh', 'Updated legacy asset conversion', 'Internal & external rollout strategy']
  },
];

/* ── Full category data ── */
const CATEGORIES = [
  {
    id: 'brand-strategy', number: '01', title: 'Brand Strategy',
    subtitle: 'Foundation & direction', color: '#534AB7', colorLight: '#EEEDFE',
    description: 'We decode audience psychology, map competitive gaps, and define the strategic positioning that makes your brand impossible to confuse with anyone else.',
    items: ['Brand discovery & audit', 'Brand positioning statement', 'Vision, mission & values development', 'Target audience & buyer persona research', 'Competitive landscape analysis', 'Brand purpose & promise definition', 'Brand archetype mapping', 'Brand architecture strategy', 'Category & market entry strategy', 'Differentiation & value proposition strategy', 'Brand portfolio strategy', 'Pricing & perception strategy', 'Brand roadmap & rollout planning', 'Employer brand strategy'],
    images: ['/services/services_strategy_1778543359776.png', '/services/services_accent_liquid_1778543551476.png'],
  },
  {
    id: 'brand-identity', number: '02', title: 'Brand Identity Design',
    subtitle: 'Visual & verbal identity', color: '#0F6E56', colorLight: '#E1F5EE',
    description: 'From logos and colour systems to tone of voice and naming — we craft the complete identity toolkit that makes your brand recognisable and emotionally resonant.',
    items: ['Logo design & logo system', 'Wordmark, lettermark & symbol variants', 'Brand colour palette', 'Typography system & typeface selection', 'Iconography & illustration style', 'Photography & imagery art direction', 'Brand pattern & texture system', 'Data visualisation style', 'Motion & animation principles', 'Brand tagline & slogan', 'Tone of voice & messaging guide', 'Brand vocabulary & lexicon', 'Naming (company, product, sub-brand)', 'Brand story & narrative', 'Brand mascot / character design', 'Brand sound & audio identity'],
    images: ['/services/services_identity_1778543376885.png', '/services/services_accent_glass_1778543537278.png'],
  },
  {
    id: 'brand-guidelines', number: '03', title: 'Brand Guidelines & Systems',
    subtitle: 'Rules & documentation', color: '#993C1D', colorLight: '#FAECE7',
    description: 'We build comprehensive guidelines and governance systems so every team member, vendor, and partner uses your brand exactly as it was designed.',
    items: ['Brand standards & style guide', 'Visual identity manual', 'Brand usage do\'s & don\'ts', 'Logo usage rules & misuse examples', 'Colour & typography specification sheets', 'Photography & iconography usage rules', 'Digital brand guidelines', 'Brand asset library & management system', 'Brand governance framework'],
    images: ['/services/services_guidelines_1778543391940.png', '/services/services_accent_arch_1778543566017.png'],
  },
  {
    id: 'print-collateral', number: '04', title: 'Print & Marketing Collateral',
    subtitle: 'Physical brand touchpoints', color: '#185FA5', colorLight: '#E6F1FB',
    description: 'Every physical piece your audience touches should feel intentional — from business cards to trade show booths, packaging to pitch decks.',
    items: ['Business cards & stationery', 'Brochures, catalogues & booklets', 'Flyers, posters & banners', 'Product packaging design', 'Labels & tags', 'Annual reports & company profiles', 'Presentation decks & pitch decks', 'Proposal templates', 'Invoice & document templates', 'Brand merchandise & promotional items', 'Signage & wayfinding design', 'Vehicle wrap & fleet branding', 'Trade show & exhibition booth design', 'Point-of-sale display design', 'Folder & envelope design', 'Menu design', 'Uniform & apparel branding', 'Gift bags, boxes & packaging inserts'],
    images: ['/services/services_print_1778543405939.png', '/services/services_accent_liquid_1778543551476.png'],
  },
  {
    id: 'digital-execution', number: '05', title: 'Digital Brand Execution',
    subtitle: 'Online brand presence', color: '#854F0B', colorLight: '#FAEEDA',
    description: 'We translate your brand into pixels — websites, apps, emails, social profiles, and motion assets that feel cohesive and conversion-ready.',
    items: ['Website design & UX/UI', 'Landing page design', 'Web style guide & design system', 'Mobile app UI branding', 'Email template design', 'Newsletter design & layout', 'Social media profile & cover setup', 'Social media post template design', 'Social media stories & reel templates', 'Display & banner ad design', 'Infographic design', 'Motion graphics & animated brand assets', 'Explainer video & brand video production', 'Brand photography & videography direction', 'Podcast cover art & audio branding', 'Digital asset creation for paid media', 'Icon design for web & apps'],
    images: ['/services/services_digital_1778543419493.png', '/services/services_accent_glass_1778543537278.png'],
  },
  {
    id: 'brand-communication', number: '06', title: 'Brand Communication & Content',
    subtitle: 'Messaging & storytelling', color: '#993556', colorLight: '#FBEAF0',
    description: 'We build messaging frameworks, craft brand copy, and develop content strategies that give your brand a distinct, memorable voice.',
    items: ['Brand copywriting & content writing', 'Brand messaging framework', 'Website copy & SEO content', 'Tagline & campaign slogan creation', 'Social media content strategy & copy', 'Press release & PR writing', 'Advertising copy (print, digital, OOH)', 'Brand manifesto writing', 'Blog & thought leadership content', 'Email marketing copy', 'Video scriptwriting', 'Pitch & investor deck narrative', 'Internal brand communication materials', 'Brand storytelling workshops'],
    images: ['/services/services_communication_1778543444162.png', '/services/services_accent_arch_1778543566017.png'],
  },
  {
    id: 'brand-experience', number: '07', title: 'Brand Experience & Activation',
    subtitle: 'Live & environmental branding', color: '#3B6D11', colorLight: '#EAF3DE',
    description: 'We design physical and experiential brand moments — retail interiors, event activations, pop-ups, and installations that make your brand tangible.',
    items: ['Environmental & interior brand design', 'Retail store & showroom branding', 'Office & workspace branding', 'Event branding & activation design', 'Exhibition & trade show experience', 'Pop-up & experiential marketing design', 'Customer journey mapping', 'Branded hospitality & service experience', 'Brand launch event planning', 'Brand ambassador programme design', 'Sensory branding (scent, sound, texture)', 'Interactive & digital installation design'],
    images: ['/services/services_experience_1778543459735.png', '/services/services_accent_liquid_1778543551476.png'],
  },
  {
    id: 'rebranding', number: '08', title: 'Rebranding & Brand Refresh',
    subtitle: 'Brand evolution & change', color: '#A32D2D', colorLight: '#FCEBEB',
    description: 'When your brand no longer reflects who you\'ve become, we guide the transformation — from subtle refreshes to full strategic overhauls.',
    items: ['Brand health & perception audit', 'Logo refresh & modernisation', 'Visual identity evolution', 'Brand renaming & repositioning', 'Merger & acquisition brand integration', 'Sub-brand & spin-off brand creation', 'Legacy brand revitalisation', 'Rebrand rollout & implementation plan', 'Internal change management & rebrand comms', 'Brand transition period management'],
    images: ['/services/services_rebranding_1778543475001.png', '/services/services_accent_glass_1778543537278.png'],
  },
  {
    id: 'brand-research', number: '09', title: 'Brand Research & Analytics',
    subtitle: 'Insight & measurement', color: '#5F5E5A', colorLight: '#F1EFE8',
    description: 'We run brand perception surveys, competitor benchmarks, and equity tracking so you always know where your brand stands and where to push next.',
    items: ['Brand awareness & perception surveys', 'Customer insight & ethnographic research', 'Focus groups & concept testing', 'Competitor brand benchmarking', 'Brand equity measurement & tracking', 'Net Promoter Score (NPS) & loyalty research', 'Social listening & sentiment analysis', 'Brand asset testing (logo, colour, name)', 'Market segmentation research', 'Post-launch brand performance reporting', 'Share of voice & brand visibility tracking'],
    images: ['/services/services_research_1778543486516.png', '/services/services_accent_arch_1778543566017.png'],
  },
  {
    id: 'specialised', number: '10', title: 'Specialised & Emerging Services',
    subtitle: 'Niche, personal & future-facing', color: '#534AB7', colorLight: '#EEEDFE',
    description: 'From personal branding to Web3, healthcare to luxury — we handle specialised verticals that require industry-specific thinking and forward-looking execution.',
    items: ['Personal branding & executive branding', 'Political & NGO brand strategy', 'Startup branding & pitch-ready identity', 'Franchise & multi-location brand systems', 'Luxury & premium brand strategy', 'D2C & e-commerce brand identity', 'AI & technology product branding', 'Healthcare & wellness brand strategy', 'Social enterprise & B-Corp branding', 'Cultural & heritage brand storytelling', 'NFT, Web3 & metaverse brand design', 'Co-branding & brand partnership strategy', 'Internal culture & employee brand activation', 'Sustainability & ESG brand communication'],
    images: ['/services/services_specialised_1778543512931.png', '/services/services_accent_liquid_1778543551476.png'],
  },
];

const OBJECTIONS = [
  {
    q: "How long does it take to build a complete brand ecosystem?",
    a: "We don’t rush the architecture, but we move with lethal efficiency. A full visual identity and ecosystem typically take 4 to 8 weeks, depending on your ambition. We focus on engineering it right the first time, so you can launch faster and dominate sooner."
  },
  {
    q: "How do you know your designs will actually convert our audience?",
    a: "We don't rely on hope or \"what looks pretty.\" We rely on human psychology. Every layout, color, and motion graphic we create is engineered to trigger specific cognitive responses. We map the subconscious biases of your market so our work acts as a natural magnet for conversion."
  },
  {
    q: "Do we own the final source files and brand assets?",
    a: "100%. Once the project is complete, the entire ecosystem belongs to you. We hand over the complete psychological blueprint, brand guidelines, and all raw source files. It is your compounding asset; we simply build the machine."
  },
  {
    q: "What happens if we aren't completely happy with the initial concepts?",
    a: "Because our Phase 01 Psychological Audit is so intense, we rarely miss the mark. We don't guess; we build on agreed-upon logic. However, this is a partnership. We will collaborate relentlessly and refine the work until it perfectly aligns with both your grand vision and our high-conversion standards."
  },
  {
    q: "Do you specialize in a specific industry or niche?",
    a: "We specialize in human behavior, not a single industry. Whether you are scaling a NeuroTech SaaS, a premium skincare line, or an EdTech platform, the psychological triggers that command attention remain the same. We adapt our deep logic to dominate whatever niche you operate in."
  },
  {
    q: "We are ready. What is the exact first step to start working with you?",
    a: "It starts with a conversation. Claim your Free Brand Consultation. We will strip down your current digital presence, expose the gaps in your visual logic, and show you exactly how our squad can engineer your business into an undeniable audience magnet."
  }
];

const FAQItem = ({ objection, index }: { objection: { q: string, a: string }, index: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-black/10 py-6 md:py-8">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-6 text-left group"
      >
        <span className="text-xl md:text-2xl font-bold text-[#16120c] group-hover:text-[#D4AF37] transition-colors">
          {objection.q}
        </span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/5 group-hover:bg-[#D4AF37]/10 group-hover:text-[#D4AF37] transition-colors">
          {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="pt-6 text-base md:text-lg text-neutral-600 leading-relaxed max-w-3xl">
              {objection.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function ServicesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const [activeKit, setActiveKit] = useState<ServiceKit | null>(null);

  // AI Keyword Map for semantic search matching
  const AI_KEYWORDS: Record<string, string[]> = {
    'brand-strategy': ['plan', 'vision', 'mission', 'positioning', 'audience', 'research', 'market', 'competitor'],
    'brand-identity': ['logo', 'color', 'font', 'typography', 'visual', 'look', 'name', 'naming'],
    'digital-execution': ['web', 'website', 'ecommerce', 'shopify', 'online', 'app', 'ui', 'ux', 'email', 'social', 'instagram', 'facebook', 'tiktok', 'video'],
    'print-collateral': ['card', 'brochure', 'flyer', 'packaging', 'box', 'print', 'physical'],
    'brand-communication': ['copy', 'writing', 'blog', 'seo', 'words', 'story', 'pr'],
  };

  const PACKAGES = [
    { id: 'brand-master', title: 'Brand Master Ecosystem', description: 'End-to-end premium branding & marketing retainer', color: '#D4AF37' },
    { id: 'social-scaling', title: 'Social Scaling Package', description: 'Consistent social media growth and content production', color: '#534AB7' },
    { id: 'startup-launch', title: 'Startup Launch Kit', description: 'Everything needed to launch a new brand into the market', color: '#0F6E56' },
    ...SERVICE_KITS.map(kit => ({
       id: kit.id,
       title: kit.title.replace('\n', ' '),
       description: kit.description,
       color: kit.color,
       isKit: true
    }))
  ];

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    const results: {type: 'package' | 'category' | 'service', text: string, category?: string, target: string, color: string}[] = [];
    
    // 1. Search Packages
    PACKAGES.forEach(pkg => {
      if (pkg.title.toLowerCase().includes(query) || pkg.description.toLowerCase().includes(query)) {
        results.push({ 
           type: 'package', 
           text: pkg.title, 
           category: (pkg as any).isKit ? 'Service Kit' : 'Premium Bundle', 
           target: (pkg as any).isKit ? `kit:${pkg.id}` : `/packages`, 
           color: pkg.color 
        });
      }
    });

    CATEGORIES.forEach(cat => {
      // 2. Search Categories & Semantic Match
      let isCategoryMatch = cat.title.toLowerCase().includes(query) || cat.description.toLowerCase().includes(query);
      
      if (!isCategoryMatch && AI_KEYWORDS[cat.id]) {
         isCategoryMatch = AI_KEYWORDS[cat.id].some(kw => query.includes(kw) || kw.includes(query));
      }

      if (isCategoryMatch) {
        results.push({ type: 'category', text: cat.title, target: cat.id, color: cat.color });
      }
      
      // 3. Search Sub-services
      cat.items.forEach(item => {
        if (item.toLowerCase().includes(query)) {
          results.push({ type: 'service', text: item, category: cat.title, target: cat.id, color: cat.color });
        }
      });
    });
    return results.slice(0, 8);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleResultClick = (target: string) => {
    if (target.startsWith('kit:')) {
      const kitId = target.split(':')[1];
      const kit = SERVICE_KITS.find(k => k.id === kitId);
      if (kit) setActiveKit(kit);
    } else if (target.startsWith('/')) {
      router.push(target);
    } else {
      const el = document.getElementById(target);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
    setIsSearchFocused(false);
    setSearchQuery('');
  };

  return (
    <main className="min-h-screen text-[#16120c] overflow-x-hidden">

      {/* ══════════════════════════════════════════
          HERO — Clean white editorial (distinct from dark home page)
      ══════════════════════════════════════════ */}
      <section className="relative px-6 pt-36 pb-16 md:px-12 lg:pt-44 lg:pb-24 overflow-hidden bg-white">
        {/* Subtle corner accent */}
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full opacity-[0.04]"
          style={{ background: GOLD }}
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Year range */}
          <motion.div {...animateUp(0)} className="mb-10 flex items-center gap-6">
            <span className="text-xs font-bold tracking-[0.2em] text-neutral-400">2022</span>
            <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${GOLD}40, transparent)` }} />
            <span className="text-xs font-bold tracking-[0.2em] text-neutral-400">Infinite</span>
          </motion.div>

          {/* Giant title */}
          <motion.h1
            {...animateUp(0.06)}
            className="mb-12 text-[clamp(4rem,12vw,12rem)] font-black leading-[0.85] tracking-tighter text-[#16120c]"
          >
            Ser<span style={{ color: GOLD }}>v</span>ices
          </motion.h1>

          {/* Content grid */}
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            {/* Left: Description */}
            <motion.p
              {...animateUp(0.12)}
              className="max-w-xl text-lg leading-relaxed text-neutral-500 md:text-xl"
            >
              We provide a complete suite of branding services designed to help brands grow,
              connect, and stand out. With a focus on strategy, creativity, and measurable results 
            </motion.p>

            {/* Right: Stats + CTA */}
            <motion.div {...animateUp(0.18)} className="flex flex-col gap-8">
              <div className="flex flex-wrap gap-8">
                {[
                  { value: '135+', label: 'Services' },
                  { value: '10', label: 'Categories' },
                  { value: 'End-to-end', label: 'Execution' },
                ].map((stat, i) => (
                  <div key={i}>
                    <p className="text-2xl font-black" style={{ color: i === 0 ? GOLD : '#16120c' }}>
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-neutral-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/packages"
                  className="btn-gold-glow inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-black transition-all hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${GOLD} 0%, #F0D060 50%, #9A7D1C 100%)`,
                    boxShadow: '0 4px 14px rgba(212,175,55,0.2)',
                  }}
                >
                  Explore Plans <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  About us <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          MARQUEE BANNER — Massive Typography Ticker
      ══════════════════════════════════════════ */}
      <div className="relative overflow-hidden bg-[#0a0806] py-12 md:py-20">
        {/* Inner shadow to blend edges */}
        <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_80px_rgba(10,8,6,1)] md:shadow-[inset_0_0_150px_rgba(10,8,6,1)]" />

        <div className="animate-marquee flex whitespace-nowrap items-center">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center">
              <span className="mx-8 text-[4rem] md:mx-12 md:text-[8rem] font-black uppercase leading-none tracking-tighter text-white">
                Strategy
              </span>
              <span className="text-[2.5rem] md:text-[4rem]" style={{ color: GOLD }}>✦</span>

              <span className="mx-8 text-[4rem] md:mx-12 md:text-[8rem] font-black uppercase leading-none tracking-tighter"
                style={{ WebkitTextStroke: `2px ${GOLD}`, color: 'transparent' }}>
                Identity
              </span>
              <span className="text-[2.5rem] md:text-[4rem] text-white/10">✦</span>

              <span className="mx-8 text-[4rem] md:mx-12 md:text-[8rem] font-black uppercase leading-none tracking-tighter text-white">
                Digital
              </span>
              <span className="text-[2.5rem] md:text-[4rem]" style={{ color: GOLD }}>✦</span>

              <span className="mx-8 text-[4rem] md:mx-12 md:text-[8rem] font-black uppercase leading-none tracking-tighter"
                style={{ WebkitTextStroke: '2px rgba(255,255,255,0.7)', color: 'transparent' }}>
                Experience
              </span>
              <span className="text-[2.5rem] md:text-[4rem] text-white/10">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          TILTED CATEGORY OVERVIEW CARDS
      ══════════════════════════════════════════ */}
      <section className="relative bg-white px-6 py-24 md:px-12 md:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp(0)} className="mb-6 text-center">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.22em]" style={{ color: GOLD }}>
              135+ Services · 10 Categories
            </p>
            <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Everything your brand needs,{' '}
              <span style={{ color: GOLD }}>under one roof.</span>
            </h2>
          </motion.div>

          {/* Service Recommended System / Search */}
          <motion.div {...fadeUp(0.05)} className="relative mx-auto max-w-2xl mb-12 z-50" ref={searchRef}>
            <div 
              className={`relative flex items-center overflow-hidden rounded-full border bg-white shadow-sm transition-all duration-300 ${isSearchFocused ? 'border-[#D4AF37] ring-4 ring-[#D4AF37]/10 shadow-lg' : 'border-black/10 hover:border-black/20'}`}
            >
              <div className="pl-6 pr-3 text-neutral-400">
                <Search className="h-5 w-5" />
              </div>
              <input 
                type="text"
                placeholder="What does your brand need? (e.g. Logo, SEO, Video)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-transparent py-4 pr-6 text-base outline-none placeholder:text-neutral-400 text-neutral-900"
              />
              <div className="pr-2">
                <div className="hidden md:flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-500">
                  <Sparkles className="h-3 w-3 text-[#D4AF37]" /> AI Suggest
                </div>
              </div>
            </div>

            {/* Dropdown Results */}
            <AnimatePresence>
              {isSearchFocused && searchQuery.trim() && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 top-full mt-3 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl"
                >
                  {searchResults.length > 0 ? (
                    <div className="max-h-[400px] overflow-y-auto py-2">
                      <div className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
                        Suggested Services
                      </div>
                      {searchResults.map((result, i) => (
                        <button
                          key={i}
                          onClick={() => handleResultClick(result.target)}
                          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-neutral-50"
                        >
                          <div>
                            <p className="text-sm font-semibold text-neutral-900">
                              {result.text}
                            </p>
                            {(result.type === 'service' || result.type === 'package') && result.category && (
                              <p className="text-xs text-neutral-500 mt-0.5">
                                {result.type === 'package' ? '✦ ' : 'in '}{result.category}
                              </p>
                            )}
                          </div>
                          <div 
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                            style={{ background: `${result.color}15`, color: result.color }}
                          >
                            {result.type === 'package' ? (
                              <Package className="h-4 w-4" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-6 py-8 text-center">
                      <p className="text-sm text-neutral-500">No services found for "{searchQuery}"</p>
                      <p className="mt-1 text-xs text-neutral-400">Try searching for keywords like "Logo", "Website", or "Social Media"</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Tilted cards row */}
          <motion.div
            {...fadeUp(0.1)}
            className="mt-16 flex flex-wrap items-end justify-center gap-5 md:gap-6"
          >
            {SERVICE_KITS.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT }}
                whileHover={{ rotate: 0, y: -12, scale: 1.04, transition: { duration: 0.3 } }}
                className="group relative w-[180px] cursor-pointer rounded-[28px] p-6 pb-8 shadow-lg transition-shadow duration-500 hover:shadow-2xl md:w-[210px] md:p-7 md:pb-10"
                style={{ background: card.bg, border: `1px solid ${card.color}20` }}
                onClick={() => setActiveKit(card)}
              >
                <p className="mb-3 text-[22px] font-black leading-tight whitespace-pre-line md:text-[26px]" style={{ color: card.color }}>
                  {card.title}
                </p>
                <p className="mb-5 text-xs leading-relaxed" style={{ color: `${card.color}99` }}>
                  {card.features.length} items included
                </p>
                <div
                  className="grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 group-hover:scale-110"
                  style={{ borderColor: `${card.color}40`, background: `${card.color}15` }}
                >
                  <ArrowUpRight className="h-4 w-4" style={{ color: card.color }} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          DETAILED CATEGORY SECTIONS
      ══════════════════════════════════════════ */}
      {CATEGORIES.map((cat, index) => {
        const isEven = index % 2 === 0;
        const isDark = index % 3 === 0;

        return (
          <section
            key={cat.id}
            id={cat.id}
            className="relative overflow-hidden"
            style={{
              background: isDark ? '#0f0d0a' : '#ffffff',
              borderTop: isDark ? 'none' : '1px solid #e5e5e5',
            }}
          >
            <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
              {/* Header row: Number + image collage + Title + Description */}
              <div className={`grid items-start gap-10 md:gap-14 ${isEven ? 'lg:grid-cols-[1fr_1.3fr]' : 'lg:grid-cols-[1.3fr_1fr]'}`}>

                {/* Column A: Number + Title + Sub-services */}
                <div className={isEven ? 'order-1' : 'order-1 lg:order-2'}>
                  {/* Number + dot */}
                  <motion.div {...fadeUp(0)} className="mb-5 flex items-center gap-3">
                    <span className="text-[64px] font-black leading-none tracking-tight md:text-[80px]"
                      style={{ color: isDark ? `${cat.color}30` : `${cat.color}20` }}>
                      {cat.number}
                    </span>
                    <div className="h-3 w-3 rounded-full" style={{ background: cat.color }} />
                  </motion.div>

                  {/* Title */}
                  <motion.h2 {...fadeUp(0.04)}
                    className="mb-3 text-3xl font-black leading-tight tracking-tight md:text-4xl lg:text-[2.6rem]"
                    style={{ color: isDark ? '#fff' : '#16120c' }}
                  >
                    {cat.title}
                  </motion.h2>

                  <motion.p {...fadeUp(0.06)}
                    className="mb-8 text-sm font-semibold uppercase tracking-[0.18em]"
                    style={{ color: cat.color }}
                  >
                    {cat.subtitle}
                  </motion.p>

                  {/* Description */}
                  <motion.p {...fadeUp(0.08)}
                    className="mb-10 max-w-md text-[15px] leading-relaxed"
                    style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#6b7280' }}
                  >
                    {cat.description}
                  </motion.p>

                  {/* Service items — Premium List */}
                  <motion.div {...fadeUp(0.1)}
                    className="grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2"
                  >
                    {cat.items.map((item, i) => (
                      <div key={i} className="group flex items-start gap-3 py-2.5 text-[14px] leading-relaxed transition-all duration-300"
                        style={{
                          color: isDark ? 'rgba(255,255,255,0.6)' : '#555',
                          borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'}`,
                        }}
                      >
                        <ArrowUpRight
                          className="mt-[3px] h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: cat.color }}
                        />
                        <div className="w-full">
                          <span className={`transition-colors duration-300 font-medium ${isDark ? 'group-hover:text-white' : 'group-hover:text-[#16120c]'}`}>
                            {item}
                          </span>
                          <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-300 ease-in-out">
                            <div className="overflow-hidden">
                              <p className="pt-2 text-[11.5px] leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#888' }}>
                                Expert execution of {item.toLowerCase()} engineered to align with your brand's overarching architecture and drive measurable results.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  {/* Reach out / CTA block */}
                  <motion.div {...fadeUp(0.14)} className="mt-10 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(cat.title)}&source=services`}
                      className="group flex items-center gap-3 rounded-full px-6 py-3.5 text-[13px] font-bold uppercase tracking-wider transition-all hover:-translate-y-1 hover:shadow-xl"
                      style={{
                        background: cat.color,
                        color: isDark ? '#000' : '#fff',
                        boxShadow: `0 8px 20px -6px ${cat.color}60`
                      }}
                    >
                      Inquire about {cat.title}
                      <span className="flex h-6 w-6 items-center justify-center rounded-full transition-transform group-hover:translate-x-1"
                        style={{ background: isDark ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)' }}>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>

                    <span className="inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold"
                      style={{ background: isDark ? `${cat.color}15` : cat.colorLight, color: cat.color }}>
                      {cat.items.length} services included
                    </span>
                  </motion.div>
                </div>

                {/* Column B: Image collage */}
                <motion.div
                  {...fadeUp(0.08)}
                  className={`relative ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div className="group relative aspect-[3/4] overflow-hidden rounded-[24px]" style={{ background: cat.colorLight }}>
                      <Image src={cat.images[0]} alt={cat.title} fill sizes="35vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="pointer-events-none absolute inset-0"
                        style={{ background: `linear-gradient(180deg, transparent 50%, ${cat.color}30 100%)` }} />
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="group relative aspect-square overflow-hidden rounded-[24px]" style={{ background: cat.colorLight }}>
                        <Image src={cat.images[1]} alt={cat.title} fill sizes="25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <div className="flex-1 rounded-[24px] p-6"
                        style={{ background: isDark ? `${cat.color}15` : cat.colorLight, minHeight: '120px' }}>
                        <p className="text-[11px] font-black uppercase tracking-[0.2em] mb-2" style={{ color: cat.color }}>
                          {cat.subtitle}
                        </p>
                        <p className="text-sm font-bold leading-snug" style={{ color: isDark ? '#fff' : '#16120c' }}>
                          {cat.title}
                        </p>
                        <p className="mt-3 text-[40px] font-black leading-none" style={{ color: `${cat.color}30` }}>
                          {cat.number}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ══════════════════════════════════════════
          OBJECTION HANDLING
      ══════════════════════════════════════════ */}
      <section className="relative bg-[#faf9f8] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-4xl">
          <motion.div {...fadeUp(0)} className="mb-16 text-center">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.22em]" style={{ color: GOLD }}>
              Objection Handling
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-[#16120c]">
              The Logic Demands <span style={{ color: GOLD }}>Clarity.</span>
            </h2>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="border-t border-black/10">
            {OBJECTIONS.map((objection, i) => (
              <FAQItem key={i} objection={objection} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          BOTTOM CTA
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#0a0806] px-6 py-24 md:px-12 md:py-40">
        {/* Ambient gold glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.15] blur-[100px] md:h-[800px] md:w-[1000px]"
          style={{ background: `radial-gradient(circle, ${GOLD} 0%, transparent 70%)` }}
        />

        {/* Glassmorphic Container */}
        <div className="relative z-10 mx-auto max-w-5xl rounded-[40px] border border-white/[0.05] bg-white/[0.02] px-6 py-16 text-center shadow-2xl backdrop-blur-2xl md:px-20 md:py-28">
          <motion.p {...fadeUp(0)} className="mb-4 text-xs font-black uppercase tracking-[0.3em]" style={{ color: GOLD }}>
            Ready to start?
          </motion.p>
          <motion.h2 {...fadeUp(0.06)} className="mb-6 text-[2.5rem] font-black leading-[1.1] tracking-tighter text-white md:text-[5rem]">
            Have a project idea<br />in your mind?
          </motion.h2>
          <motion.p {...fadeUp(0.12)} className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">
            Let's talk about how we can transform your brand with the right mix of strategy, design, and execution.
          </motion.p>
          <motion.div {...fadeUp(0.18)}>
            <Link href="/contact?subject=Brand%20Identity&source=services"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 md:px-10 md:py-5 text-sm font-bold uppercase tracking-widest text-[#0a0806] transition-all hover:scale-105 active:scale-95"
              style={{ background: GOLD, boxShadow: `0 0 40px -10px ${GOLD}` }}
            >
              <span className="relative z-10 flex items-center gap-3">
                Book a strategy call
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              {/* Shine effect on hover */}
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] skew-x-[-20deg] transition-transform duration-700 group-hover:translate-x-[150%]" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer stat */}
      <div className="border-t border-white/5 bg-[#0a0806] px-6 py-10 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
          135+ services across 10 categories — branding strategy & execution
        </p>
      </div>

      {/* ══════════════════════════════════════════
          SERVICE KIT MODAL
      ══════════════════════════════════════════ */}
      <AnimatePresence>
        {activeKit && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 py-10">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setActiveKit(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            {/* Modal */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg rounded-[32px] bg-white p-8 md:p-10 shadow-2xl overflow-hidden"
              style={{ borderTop: `6px solid ${activeKit.color}` }}
            >
              <button 
                onClick={() => setActiveKit(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
              >
                <X size={20} className="text-neutral-500" />
              </button>

              <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-4" style={{ color: activeKit.color }}>
                Premium Service Bundle
              </p>
              <h3 className="text-3xl font-black text-[#16120c] mb-4 whitespace-pre-line leading-tight">
                {activeKit.title}
              </h3>
              <p className="text-sm text-neutral-600 mb-8 leading-relaxed">
                {activeKit.description}
              </p>

              <div className="space-y-4 mb-10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 border-b border-black/10 pb-2">What's Included</p>
                {activeKit.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: activeKit.color }} />
                    <span className="text-sm text-neutral-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/contact?subject=${encodeURIComponent(activeKit.title.replace('\n', ' '))}&intent=kit-purchase&source=services-modal`}
                className="group flex w-full items-center justify-center gap-3 rounded-full py-4 text-sm font-bold uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl"
                style={{ background: activeKit.color, color: '#fff' }}
              >
                Secure This Kit
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}