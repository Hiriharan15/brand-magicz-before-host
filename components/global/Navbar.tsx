'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import EnquiryPopup from '../ui/EnquiryPopup';

const GOLD = '#ffd627';
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const navLinks = [
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Packages', href: '/packages' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) {
    return null;
  }

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
      // Close mobile menu if open when scrolling down
      if (mobileOpen) setMobileOpen(false);
    } else {
      setHidden(false);
    }
  });

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="fixed left-0 right-0 top-4 z-50 px-4 sm:px-6"
      >
        <div
          className="mx-auto flex h-[76px] max-w-7xl items-center justify-between rounded-full border px-5 shadow-[0_18px_60px_rgba(0,0,0,0.28)] sm:px-7 md:px-10"
          style={{
            background: 'rgba(10,8,20,0.85)',
            borderColor: 'rgba(255, 214, 39,0.25)',
            backdropFilter: 'blur(24px) saturate(170%)',
            WebkitBackdropFilter: 'blur(24px) saturate(170%)',
          }}
        >
          <Link href="/" className="relative z-10 flex items-center group">
            <div className="relative h-10 w-44 sm:h-12 sm:w-52 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image 
                src="/brand magicz logo (2).png" 
                alt="Brand Magicz Logo" 
                fill 
                className="object-contain object-left" 
                priority 
              />
            </div>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative py-1.5 text-sm font-medium transition-colors duration-200 group"
                  style={{ color: isActive ? GOLD : 'rgba(255,255,255,0.82)' }}
                >
                  <span className="transition-colors duration-200 group-hover:text-white">
                    {link.name}
                  </span>

                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px rounded-full"
                      style={{ background: GOLD }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    />
                  )}

                  {!isActive && (
                    <span
                      className="absolute -bottom-0.5 left-0 right-0 h-px origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100"
                      style={{ background: 'rgba(255, 214, 39,0.5)' }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="btn-gold-glow relative rounded-full px-5 py-2.5 text-sm font-bold text-black transition-all duration-300 hover:scale-[1.04] active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${GOLD} 0%, #ffe57a 50%, #ccab1f 100%)`,
                boxShadow: `0 4px 14px rgba(255, 214, 39, 0.25)`,
              }}
            >
              Enquiry Now
            </button>
          </div>

          <button
            className="relative z-10 rounded-full p-2 text-white transition-colors duration-200 md:hidden"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed left-4 right-4 top-[104px] z-40 overflow-hidden rounded-2xl"
            style={{
              background: 'rgba(10,8,20,0.72)',
              backdropFilter: 'blur(24px) saturate(180%)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              border: '1px solid rgba(255, 214, 39,0.2)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}
          >
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200"
                    style={{
                      color: pathname === link.href ? GOLD : 'rgba(255,255,255,0.8)',
                      background: pathname === link.href ? 'rgba(255, 214, 39,0.1)' : 'transparent',
                    }}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <div className="my-2 h-px" style={{ background: 'rgba(255, 214, 39,0.15)' }} />

              <button
                onClick={() => {
                  setMobileOpen(false);
                  setIsEnquiryOpen(true);
                }}
                className="mx-2 mb-2 mt-1 rounded-full px-6 py-3 text-center text-sm font-bold transition-all hover:scale-[1.04] active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${GOLD} 0%, #ffe57a 50%, #ccab1f 100%)`,
                  color: '#000',
                  boxShadow: `0 4px 14px rgba(255, 214, 39, 0.25)`,
                }}
              >
                Enquiry Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <EnquiryPopup isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
    </>
  );
}