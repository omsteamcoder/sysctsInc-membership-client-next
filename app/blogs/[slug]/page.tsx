"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { api, Blog } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  Calendar,
  Clock,
  Share2,
  MessageCircle,
  Bookmark,
} from "lucide-react";

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await api.blogs.getBySlug(slug as string);
        setPost(data);
      } catch (error) {
        console.error("Failed to fetch post:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  if (isLoading) return <PostSkeleton />;
  if (!post)
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-muted-foreground">
        Post not found.
      </div>
    );

  return (
    <article className="min-h-screen bg-background transition-colors duration-500">
      {/* --- PREMIUM HERO SECTION --- */}
      <header className="relative w-full h-[60vh] md:h-[85vh] flex items-end overflow-hidden">
        {/* Parallax-style Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={`${process.env.NEXT_PUBLIC_IMG_URL}${post.image}`}
            alt={post.title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60 z-10" />
        </div>

        <div className="container relative z-20 mx-auto px-4 pb-12 md:pb-24 max-w-6xl">
          <Link href="/blogs">
            <Button
              variant="ghost"
              className="text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-md mb-8 group transition-all"
            >
              <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Journal
            </Button>
          </Link>
          
          <div className="max-w-4xl">
            <Badge className="mb-6 bg-primary/90 hover:bg-primary text-primary-foreground border-none px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
              {post.category}
            </Badge>
            <h1 className="text-4xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter drop-shadow-2xl mb-8">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/90 font-medium">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm">{new Date(post.published_date || "").toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm">{post.read_time || "5"} min read</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- CONTENT SECTION --- */}
      <main className="container mx-auto px-4 -mt-10 relative z-30 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Main Article Content */}
          <div className="flex-1 bg-card dark:bg-card/50 border border-border/50 rounded-[2.5rem] p-6 md:p-12 shadow-2xl shadow-black/5 backdrop-blur-sm">
            <div
              className="prose prose-lg md:prose-xl dark:prose-invert max-w-none 
                /* Professional Typography */
                prose-p:text-muted-foreground prose-p:leading-[1.8] prose-p:mb-8
                prose-headings:text-foreground prose-headings:font-black prose-headings:tracking-tight
                prose-strong:text-foreground prose-strong:font-bold
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                
                /* Table Polish - Fixed for Mobile */
                prose-table:block prose-table:overflow-x-auto prose-table:my-10 prose-table:border-separate prose-table:border-spacing-0
                prose-thead:border-b-2 prose-thead:border-primary/20
                prose-th:bg-muted/50 prose-th:py-4 prose-th:px-6 prose-th:text-primary prose-th:text-sm prose-th:uppercase prose-th:tracking-widest
                prose-td:py-4 prose-td:px-6 prose-td:border-b prose-td:border-border/50 prose-td:text-muted-foreground
                
                /* Image Styles */
                prose-img:rounded-3xl prose-img:shadow-2xl prose-img:border prose-img:border-border/50
                
                /* Blockquote Styles */
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-muted/30 prose-blockquote:rounded-r-2xl prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:italic prose-blockquote:text-foreground"
              dangerouslySetInnerHTML={{ __html: post.content ?? "" }}
            />
          </div>

          {/* Sticky Sidebar - Refined for Admin/Client Feel */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-28 space-y-6">
              <div className="p-8 rounded-[2rem] bg-card border border-border/50 shadow-xl shadow-black/5">
                <h4 className="font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-tighter">
                  <Bookmark className="w-5 h-5 text-primary" />
                  Quick Actions
                </h4>
                <div className="space-y-4">
                  <Button className="w-full h-12 rounded-xl font-bold bg-primary text-primary-foreground hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20">
                    <Share2 className="w-4 h-4 mr-2" /> Share Article
                  </Button>
                  <Button variant="outline" className="w-full h-12 rounded-xl font-bold border-border hover:bg-muted transition-colors">
                    <MessageCircle className="w-4 h-4 mr-2" /> Discussion
                  </Button>
                </div>
                
                <div className="mt-8 pt-6 border-t border-border/50 flex flex-col gap-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">Category</span>
                    <span className="text-foreground font-bold">{post.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">Read Time</span>
                    <span className="text-foreground font-bold">{post.read_time} min</span>
                  </div>
                </div>
              </div>

              {/* Newsletter Minimal Card */}
              <div className="p-8 rounded-[2rem] bg-foreground text-background dark:bg-primary dark:text-primary-foreground shadow-2xl overflow-hidden relative group">
                <div className="relative z-10">
                   <h4 className="font-black text-xl mb-2 italic">The Journal.</h4>
                   <p className="text-sm opacity-80 mb-6 font-medium leading-relaxed">Join 5,000+ readers getting exclusive spiritual & jewelry insights.</p>
                   <Button variant="secondary" className="w-full h-11 rounded-lg font-black uppercase text-xs tracking-widest">Join Now</Button>
                </div>
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-background/10 dark:bg-white/10 rounded-full blur-2xl" />
              </div>
            </div>
          </aside>
        </div>
      </main>
    </article>
  );
}

function PostSkeleton() {
  return (
    <div className="container mx-auto px-4 pt-32 max-w-6xl space-y-12">
      <div className="space-y-4">
        <Skeleton className="h-6 w-32 bg-muted rounded-full" />
        <Skeleton className="h-20 w-3/4 bg-muted rounded-xl" />
      </div>
      <Skeleton className="h-[60vh] w-full rounded-[3rem] bg-muted" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-6 w-full bg-muted" />
          <Skeleton className="h-6 w-full bg-muted" />
          <Skeleton className="h-6 w-2/3 bg-muted" />
        </div>
        <Skeleton className="h-80 w-full rounded-[2.5rem] bg-muted" />
      </div>
    </div>
  );
}