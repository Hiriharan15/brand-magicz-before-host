import React from 'react';
import { packagesData } from '../data';
import PackageDetailClient from './PackageDetailClient';
import Link from 'next/link';

export function generateStaticParams() {
  return packagesData.map((pkg) => ({
    id: pkg.id,
  }));
}

export default async function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = packagesData.find(c => c.id === id);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4 text-[#050505]">Package Not Found</h1>
          <Link href="/packages" className="text-[#D4AF37] font-black uppercase tracking-widest text-xs hover:underline">Back to Packages</Link>
        </div>
      </div>
    );
  }

  return <PackageDetailClient category={category} />;
}
