import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';

// export const revalidate = 0; // Disabled for static export

export default async function BlogsPage() {
  const { data: blogs } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#ffd627]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 border border-white/10 bg-white/5 text-[#ffd627] shadow-sm backdrop-blur-md">
            Insights & Logic
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none text-white mb-6">
            The <span className="text-[#ffd627]">Journal.</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl font-medium leading-relaxed">
            Deep dives into branding psychology, design engineering, and strategies that scale legacies.
          </p>
        </div>

        {(!blogs || blogs.length === 0) ? (
          <div className="text-center py-32 border border-neutral-800 rounded-[2rem] bg-[#0f0f0f]">
            <p className="text-neutral-500 font-medium tracking-widest uppercase text-xs">No articles published yet. Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {blogs.map((blog) => (
              <Link
                href={`/blogs/${blog.slug}`}
                key={blog.id}
                className="group flex flex-col bg-[#0f0f0f] rounded-[2rem] overflow-hidden border border-neutral-800 hover:border-[#ffd627]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255, 214, 39,0.05)]"
              >
                {/* Cover Image */}
                {blog.cover_image ? (
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500" />
                    <img
                      src={blog.cover_image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    {blog.category && (
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-black/50 backdrop-blur-md text-[#ffd627] border border-[#ffd627]/30">
                          {blog.category}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-64 bg-gradient-to-br from-[#111] to-[#0a0a0a] flex items-center justify-center relative border-b border-neutral-800">
                    {blog.category && (
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-black/50 backdrop-blur-md text-[#ffd627] border border-[#ffd627]/30">
                          {blog.category}
                        </span>
                      </div>
                    )}
                    <span className="text-neutral-700 font-black text-2xl tracking-tighter opacity-20 group-hover:opacity-40 transition-opacity">
                      BRAND MAGICZ
                    </span>
                  </div>
                )}

                {/* Content */}
                <div className="p-8 flex flex-col flex-1">
                  <h2 className="text-2xl font-bold leading-tight mb-4 group-hover:text-[#ffd627] transition-colors line-clamp-2">
                    {blog.title}
                  </h2>
                  
                  {blog.excerpt && (
                    <p className="text-neutral-400 text-sm leading-relaxed mb-8 line-clamp-3">
                      {blog.excerpt}
                    </p>
                  )}

                  <div className="mt-auto pt-6 border-t border-neutral-800/50 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-neutral-500">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-[#ffd627]" />
                        {new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} className="text-[#ffd627]" />
                        {blog.read_time} min
                      </span>
                    </div>
                    <span className="flex items-center gap-1.5 font-bold text-white group-hover:text-[#ffd627] transition-colors">
                      Read <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
