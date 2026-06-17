import React from 'react';
import { jobOpenings } from '../data';
import JobDetailClient from './JobDetailClient';
import Link from 'next/link';

export function generateStaticParams() {
  return jobOpenings.map((job) => ({
    id: job.id,
  }));
}

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = jobOpenings.find(j => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-white">Job Not Found</h1>
          <Link href="/careers" className="text-[#ffd627] hover:underline">Back to Careers</Link>
        </div>
      </div>
    );
  }

  return <JobDetailClient job={job} />;
}
