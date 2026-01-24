"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { api, Blog } from "@/lib/api";

export default function BlogsPage() {
  const [posts, setPosts] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setIsLoading(true);
      const blogs = await api.blogs.getAll();
      setPosts(blogs);
      const uniqueCategories = Array.from(
        new Set(blogs.filter(b => b.is_published).map(b => b.category || "Uncategorized"))
      );
      setCategories(uniqueCategories);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPosts = selectedCategory === "all" 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Reduced Vertical Padding */}
      <section className="relative pt-16 pb-10 md:pt-32 md:pb-20 px-4 overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-top-left" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge variant="outline" className="mb-3 border-primary/30 text-primary">
            THE JOURNAL
          </Badge>
          <h1 className="text-3xl md:text-6xl font-bold mb-4 gradient-heading leading-tight">
            Insights & Knowledge
          </h1>
          <p className="text-sm md:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
            Exploring the intersection of spirituality, technology, and global travel.
          </p>
          
          <div className="mt-6 flex flex-row gap-2 justify-center items-center">
            <Button size="sm" className="rounded-full px-5 md:px-8 md:h-11 bg-primary text-primary-foreground">
              <Sparkles className="mr-2 h-3 w-3 md:h-4 md:w-4" /> Trending
            </Button>
            <Button size="sm" variant="outline" className="rounded-full px-5 md:px-8 md:h-11">
              <BookOpen className="mr-2 h-3 w-3 md:h-4 md:w-4" /> Popular
            </Button>
          </div>
        </div>
      </section>

      <section className="py-8 px-2 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Tabs defaultValue="all" onValueChange={setSelectedCategory} className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Latest Articles</h2>
              <p className="text-muted-foreground text-xs md:text-sm">Fresh perspectives from our writers</p>
            </div>
            
            <div className="w-full md:w-auto overflow-x-auto pb-1 scrollbar-hide">
              <TabsList className="inline-flex h-9 items-center justify-start rounded-none border-b bg-transparent p-0 w-full md:w-auto">
                <TabsTrigger 
                  value="all" 
                  className="rounded-none border-b-2 border-transparent px-3 py-2 text-xs md:text-sm data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary"
                >
                  All
                </TabsTrigger>
                {categories.map(cat => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="rounded-none border-b-2 border-transparent px-3 py-2 text-xs md:text-sm data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary whitespace-nowrap"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          {isLoading ? <LoadingSkeleton /> : <BlogGrid posts={filteredPosts} />}
        </Tabs>
      </section>
    </div>
  );
}

function BlogGrid({ posts }: { posts: Blog[] }) {
  if (posts.length === 0) return <div className="text-center py-20 text-muted-foreground">No articles found.</div>;

  return (
    // Changed grid-cols-1 to grid-cols-2 for mobile
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
      {posts.map((post) => (
        <Link key={post.id} href={`/blogs/${post.slug}`} className="group">
          <Card className="h-full border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 flex flex-col overflow-hidden">
            <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden">
              <img 
                src={`${process.env.NEXT_PUBLIC_IMG_URL}${post.image}`} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <Badge className="absolute top-2 left-2 md:top-4 md:left-4 bg-background/90 backdrop-blur-md text-foreground border-none text-[10px] md:text-xs px-1.5 py-0 md:px-2.5 md:py-0.5">
                {post.category}
              </Badge>
            </div>
            
            {/* Reduced padding for mobile (p-3) */}
            <CardHeader className="p-3 md:p-6 pb-1 md:pb-2">
              <div className="text-[10px] text-primary mb-1 md:mb-2 font-medium tracking-tighter md:tracking-widest uppercase">
                {post.read_time || "5"} MIN READ
              </div>
              <h3 className="text-sm md:text-xl font-bold group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                {post.title}
              </h3>
            </CardHeader>

            <CardContent className="p-3 md:p-6 pt-0 flex-grow">
              <p className="text-muted-foreground text-[11px] md:text-sm line-clamp-2 md:line-clamp-3">
                {post.excerpt}
              </p>
              <div className="mt-2 md:mt-4 text-primary text-[11px] md:text-sm font-semibold flex items-center">
                Read <ArrowRight className="ml-1 w-3 h-3 md:w-4 md:h-4" />
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
      {[1, 2, 4, 6].map((i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-[4/3] w-full rounded-xl" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-full" />
        </div>
      ))}
    </div>
  );
}