import { CATEGORIES } from '@/lib/data/categories';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ArrowUpRight, BarChart3, Target, Zap } from 'lucide-react';

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    id: cat.id,
  }));
}

export default async function ServiceDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const category = CATEGORIES.find((c) => c.id === params.id);

  if (!category) {
    notFound();
  }

  // Icons for stats
  const statIcons = [Target, BarChart3, Zap];

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white selection:bg-[#ffd627]/30 pb-32">
      {/* ── Hero Section ── */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-20" style={{ background: category.color }} />
        
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-12 text-sm font-medium group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Catalogue
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                {category.number} // {category.subtitle}
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-8">
                {category.title}
              </h1>
              <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10 max-w-xl">
                {category.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/contact?subject=${encodeURIComponent(category.title)}`}
                  className="btn-gold-glow inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-black transition-all hover:scale-[1.04] active:scale-95 text-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg,#ffd627,#ccab1f)',
                  }}
                >
                  Enquire Now <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
              <Image src={category.images[0]} alt={category.title} fill className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Statistics Section ── */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {category.stats.map((stat, i) => {
              const Icon = statIcons[i % statIcons.length];
              return (
                <div key={i} className="flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10" style={{ color: category.colorLight }}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-wider text-white/60">{stat.label}</span>
                  </div>
                  <div className="text-5xl md:text-6xl font-black mb-3" style={{ color: category.colorLight }}>
                    {stat.value}
                  </div>
                  <p className="text-white/40 text-sm">{stat.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Sub-Services Breakdown ── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-6">Included in this <br/><span className="shimmer-gold">Ecosystem</span></h2>
              <p className="text-white/60 leading-relaxed mb-12 max-w-md">
                We don't just deliver assets; we engineer a complete system. Every deliverable in this category is meticulously crafted to maximize your market dominance.
              </p>
              
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 hidden lg:block">
                 <Image src={category.images[1] || category.images[0]} alt="Detail View" fill className="object-cover opacity-80" />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {category.items.map((item, idx) => (
                <div key={idx} className="group flex items-start gap-6 p-6 rounded-3xl bg-[#1a1a1a] border border-white/5 transition-all hover:border-white/20 hover:bg-white/5">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-[#ffd627]/10 group-hover:border-[#ffd627]/30 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-white/40 group-hover:text-[#ffd627]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Premium execution of {item.toLowerCase()} fully aligned with your overarching brand psychology and conversion strategy.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
