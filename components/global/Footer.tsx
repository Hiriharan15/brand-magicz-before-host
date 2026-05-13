'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) {
    return null;
  }

  return (
    <footer className="border-t border-black/10 bg-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4 group">
              <div className="relative h-12 w-52 sm:h-14 sm:w-60 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/brand magicz logo (2).png"
                  alt="Brand Magicz Logo"
                  fill
                  className="object-contain object-left invert"
                />
              </div>
            </Link>
            <p className="text-gray-600 max-w-sm mb-6">
              Engineering brilliant logic and breathtaking design to naturally attract and inspire audiences. Logic makes magicz.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-neutral-900 font-semibold mb-4">Navigation</h4>
            <ul className="space-y-3">
              {['About', 'Services', 'Packages', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-gray-600 hover:text-yellow-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blogs"
                  className="text-gray-600 hover:text-yellow-400 transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Social / Contact */}
          <div>
            <h4 className="text-neutral-900 font-semibold mb-4">Connect</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.instagram.com/brand_magicz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-yellow-400 transition-colors text-sm"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/brandmagicz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-yellow-400 transition-colors text-sm"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029VbBoCb24yltLwWZQK70v"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-yellow-400 transition-colors text-sm"
                >
                  WhatsApp Channel
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@brandmagicz.com"
                  className="text-gray-600 hover:text-yellow-400 transition-colors text-sm"
                >
                  support@brandmagicz.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Brand Magicz. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-gray-500 hover:text-neutral-900 text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-500 hover:text-neutral-900 text-sm transition-colors">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
