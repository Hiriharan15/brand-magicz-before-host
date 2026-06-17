import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, Share2 } from 'lucide-react';

// export const revalidate = 0; // Disabled for static export

export async function generateStaticParams() {
  const { data: blogs } = await supabase.from('blogs').select('slug');
  const paths = (blogs || []).map((blog) => ({
    slug: blog.slug,
  }));
  
  // Ensure at least one path exists for build validation if DB is empty
  if (paths.length === 0) {
    return [{ slug: 'test-article' }];
  }
  return paths;
}

export default async function BlogDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const { data: blog } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', params.slug)
    .single();

  if (!blog) notFound();

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-24 pb-32 selection:bg-[#ffd627]/30">
      
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-6 pt-10 pb-8 text-center">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500 hover:text-[#ffd627] transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Journal
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.1] text-white mb-8">
          {blog.title}
        </h1>

        <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-medium text-neutral-400">
          {blog.category && (
            <span className="text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#ffd627]/10 text-[#ffd627] border border-[#ffd627]/20">
              {blog.category}
            </span>
          )}
          <span className="w-1 h-1 rounded-full bg-neutral-700" />
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-[#ffd627]" /> {blog.read_time ?? 5} min read
          </span>
          <span className="w-1 h-1 rounded-full bg-neutral-700" />
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-[#ffd627]" />
            {new Date(blog.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Cover Image */}
      {blog.cover_image && (
        <div className="max-w-6xl mx-auto px-6 mb-16">
          <div className="w-full h-[400px] md:h-[600px] overflow-hidden rounded-[2rem] border border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img
              src={blog.cover_image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content Layout */}
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-[1fr_240px] gap-16 items-start">
        
        {/* Main Content */}
        <article>
          {blog.excerpt && (
            <p className="text-xl md:text-2xl text-neutral-300 font-medium leading-relaxed mb-12 border-l-4 border-[#ffd627] pl-6 py-2">
              {blog.excerpt}
            </p>
          )}

          <div
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Article Footer */}
          <div className="mt-20 pt-10 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-bold text-[#ffd627] hover:text-[#C09A28] transition-colors">
              <ArrowLeft size={16} /> All Articles
            </Link>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-800 hover:border-[#ffd627]/50 text-xs font-bold uppercase tracking-widest transition-colors text-neutral-300 hover:text-white">
                <Share2 size={14} /> Share
              </button>
            </div>
          </div>
        </article>

        {/* Sticky Sidebar */}
        <aside className="hidden md:block sticky top-32 space-y-8">
          <div className="p-6 rounded-3xl bg-[#0f0f0f] border border-neutral-800">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ffd627] to-[#ccab1f] mb-4 flex items-center justify-center">
              <User size={20} className="text-black" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-1">Author</h3>
            <p className="font-bold text-white text-lg">{blog.author || 'Brand Magicz'}</p>
            <p className="text-xs text-neutral-400 mt-3 leading-relaxed">
              Design engineering and logic-driven strategies from the core team at Brand Magicz.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#0f0f0f] to-[#050505] border border-neutral-800">
            <h3 className="font-bold text-white mb-4">Build Your Legacy</h3>
            <p className="text-sm text-neutral-400 mb-6 leading-relaxed">Ready to engineer brilliant logic and breathtaking design for your brand?</p>
            <Link 
              href="/contact" 
              className="block w-full text-center px-5 py-3 rounded-full text-black text-xs font-black uppercase tracking-widest hover:scale-[1.04] active:scale-95 transition-all"
              style={{
                background: 'linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)',
                boxShadow: '0 4px 14px rgba(255, 214, 39, 0.25)',
              }}
            >
              Work With Us
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
