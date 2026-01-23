"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { api, Blog } from "@/lib/api";
import { ShareButton } from "@/components/share-button";
import { BookmarkButton } from "@/components/bookmark-button";
import { 
  ChevronLeft, 
  Clock, 
  ArrowUp, 
  TrendingUp, 
  MapPin, 
  ShieldCheck,
  Zap
} from "lucide-react";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [post, setPost] = useState<Blog | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBlogPost();
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((window.scrollY / totalHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [slug]);

  const fetchBlogPost = async () => {
    try {
      setIsLoading(true);
      const blogPost = await api.blogs.getBySlug(slug);
      setPost(blogPost);
    } catch (error) {
      console.error("Error fetching blog post:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <LoadingSkeleton />;
  if (!post) return <NotFoundState />;

  return (
    <div className="min-h-screen bg-white dark:bg-[#020617] selection:bg-primary/20">
      {/* Dynamic Progress Bar (Top) */}
      <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-slate-100 dark:bg-slate-800">
        <div className="h-full bg-primary transition-all duration-75" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Breadcrumb - Mobile Optimized */}
      <nav className="pt-16 md:pt-24 px-4 max-w-screen-xl mx-auto">
        <Link href="/blogs" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">
          <ChevronLeft className="mr-1 h-3 w-3" /> Back to Insights
        </Link>
      </nav>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12">
          
          {/* LEFT COLUMN: Content */}
          <article>
            <div className="space-y-6 mb-10">
              <div className="flex flex-wrap gap-2 items-center">
                <Badge className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-sm px-2 py-0.5 text-[10px]">
                  {post.category || "FINTECH"}
                </Badge>
                <span className="text-slate-400 text-[11px] font-bold flex items-center gap-1 uppercase tracking-tighter">
                  <Clock className="h-3 w-3" /> {post.read_time || "5"} MIN READ
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                {post.title}
              </h1>

              <div className="flex items-center gap-3 py-4 border-y border-slate-100 dark:border-slate-800/50">
                <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-primary text-sm">
                  {post.author?.[0] || "A"}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold dark:text-slate-200">{post.author || "Expert Contributor"}</span>
                  <span className="text-xs text-slate-500">{new Date(post.published_date!).toLocaleDateString()}</span>
                </div>
                <div className="ml-auto flex gap-1">
                    <ShareButton 
                title={post.title}
                url={typeof window !== 'undefined' ? window.location.href : ''}
                text={post.excerpt || post.title}
              />
                  <BookmarkButton postId={post.id} />
                </div>
              </div>
            </div>

            {post.image && (
              <figure className="mb-10 -mx-4 md:mx-0">
                <img
                  src={`${process.env.NEXT_PUBLIC_IMG_URL}${post.image}`}
                  alt={post.title}
                  className="w-full h-auto object-cover md:rounded-2xl shadow-xl"
                />
              </figure>
            )}

            <div 
              className="prose prose-lg dark:prose-invert max-w-none 
              prose-p:leading-relaxed prose-p:text-slate-600 dark:prose-p:text-slate-400
              prose-headings:font-black prose-headings:tracking-tight
              prose-a:text-blue-600 dark:prose-a:text-blue-400"
              dangerouslySetInnerHTML={{ __html: post.content || "" }}
            />
          </article>

          {/* RIGHT COLUMN: Sidebar / CTAs */}
          <aside className="space-y-8">
            {/* Tour Promo */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <MapPin size={80} />
              </div>
              <h3 className="text-xl font-bold mb-2 relative z-10">Next Adventure?</h3>
              <p className="text-slate-400 text-sm mb-6 relative z-10">Explore our crypto-friendly tour packages across the globe.</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold">Browse Tours</Button>
            </div>

            {/* Crypto Training Promo */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
              <div className="flex items-center gap-2 mb-4 text-primary font-black text-xs uppercase tracking-widest">
                <TrendingUp className="h-4 w-4" /> Live Training
              </div>
              <h3 className="text-lg font-bold mb-2 dark:text-white">Master Digital Assets</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Join our next bootcamp on Web3 and Crypto-Economic fundamentals.</p>
              <Button variant="outline" className="w-full font-bold border-2">Learn More</Button>
            </div>

            {/* Newsletter Minimal */}
            <div className="p-6 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
              <Zap className="h-6 w-6 text-blue-600 mb-3" />
              <h4 className="font-bold text-slate-900 dark:text-white mb-1 text-sm">Weekly Market Insight</h4>
              <p className="text-xs text-slate-500 mb-4">No fluff. Just travel deals and market signals.</p>
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full px-4 py-2 rounded-lg mb-2 text-sm border border-slate-200 dark:bg-slate-800 dark:border-slate-700 outline-none focus:ring-2 ring-primary"
              />
              <Button className="w-full text-xs uppercase font-black tracking-widest">Join</Button>
            </div>
          </aside>

        </div>
      </main>

      {/* Mobile Sticky CTA (Scroll triggered) */}
      <div className={`fixed bottom-0 left-0 w-full p-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-50 transition-transform duration-300 md:hidden ${scrollProgress > 20 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1 font-bold text-xs uppercase">Share</Button>
          <Button className="flex-1 font-bold text-xs uppercase bg-blue-600">Explore Services</Button>
        </div>
      </div>

      {/* Floating Scroll Top - Modern Style */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-20 right-6 md:bottom-10 md:right-10 p-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-2xl transition-all duration-300 z-[60] ${scrollProgress > 10 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}


function LoadingSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 pt-32 space-y-12">
      <div className="space-y-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-20 w-full md:w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
      <Skeleton className="h-[500px] w-full rounded-2xl" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
        <div className="space-y-6">
          <Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" />
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    </div>
  );
}

function NotFoundState() {
  return (
    <div className="h-[70vh] flex flex-col items-center justify-center p-4 text-center">
      <h2 className="text-6xl font-black mb-4 text-slate-200 uppercase">404</h2>
      <p className="text-xl font-bold mb-8">This insight has been archived or moved.</p>
      <Link href="/blogs">
        <Button size="lg" className="rounded-full px-8">Browse All Hubs</Button>
      </Link>
    </div>
  );
}