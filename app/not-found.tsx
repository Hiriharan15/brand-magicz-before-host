'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    // Hide Navbar and Footer on 404 page
    document.body.classList.add('is-404');
    return () => document.body.classList.remove('is-404');
  }, []);

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Brand Logo */}
      <div className="absolute top-8 left-8 z-20">
        <Link href="/">
          <Image
            src="/brand magicz logo (2).png"
            alt="Brand Magicz"
            width={150}
            height={50}
            className="h-10 w-auto object-contain brightness-0 invert"
          />
        </Link>
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about page/about page.png"
          alt="Background"
          fill
          className="object-cover brightness-[0.4]"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto space-y-12 animate-in fade-in zoom-in duration-1000">
        <div className="space-y-2">
          <h1 className="text-8xl md:text-[12rem] font-black text-white/10 tracking-tighter leading-none select-none">
            404
          </h1>
          <div className="space-y-6 -mt-8 md:-mt-16">
            <p className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Your missed throgh <br />
              <span className="shimmer-gold italic">wrong magical word</span>
            </p>
            <p className="text-white/40 text-sm md:text-base font-medium tracking-[0.2em] uppercase">
              The logic seems to have failed us here
            </p>
          </div>
        </div>

        <div className="pt-12">
          <Link 
            href="/" 
            className="group relative inline-flex items-center gap-4 px-12 py-5 text-black font-black text-sm uppercase tracking-[0.2em] rounded-full overflow-hidden transition-all hover:scale-[1.04] active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
              boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
            }}
          >
            <span className="relative z-10">click here for home</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles size={18} className="relative z-10" />
          </Link>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30">
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
      </div>
    </main>
  );
}
