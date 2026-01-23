"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, BookOpen, Send,ArrowRight } from "lucide-react";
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
      {/* Hero Section - Optimized for Mobile */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 px-4 overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-top-left" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            THE JOURNAL
          </Badge>
          <h1 className="text-3xl md:text-6xl font-bold mb-6 gradient-heading leading-tight">
            Insights & Knowledge
          </h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Exploring the intersection of spirituality, technology, and global travel.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button size="lg" className="rounded-full px-8 w-full sm:w-auto bg-primary text-primary-foreground">
              <Sparkles className="mr-2 h-4 w-4" /> Trending
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 w-full sm:w-auto">
              <BookOpen className="mr-2 h-4 w-4" /> Popular
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Responsive Tabs */}
        <Tabs defaultValue="all" onValueChange={setSelectedCategory} className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold">Latest Articles</h2>
              <p className="text-muted-foreground text-sm">Fresh perspectives from our writers</p>
            </div>
            {/* Mobile Scrollable Tabs */}
            <div className="w-full md:w-auto overflow-x-auto pb-2 scrollbar-hide">
              <TabsList className="inline-flex h-10 items-center justify-start rounded-none border-b bg-transparent p-0 w-full md:w-auto">
                <TabsTrigger 
                  value="all" 
                  className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary"
                >
                  All
                </TabsTrigger>
                {categories.map(cat => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary whitespace-nowrap"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          {isLoading ? <LoadingSkeleton /> : <BlogGrid posts={filteredPosts} />}
        </Tabs>

        {/* Newsletter - Mobile Optimized */}
        {/* <div className="mt-20">
          <Card className="card-premium overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 items-center gap-8">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Join the Inner Circle</h3>
                  <p className="text-muted-foreground">Weekly insights delivered directly to your inbox. No spam, just pure wisdom.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    placeholder="email@example.com" 
                    className="flex-1 bg-background border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                  <Button className="bg-primary text-primary-foreground py-6 sm:py-0 px-8 rounded-xl">
                    <Send className="w-4 h-4 mr-2" /> Subscribe
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div> */}
      </section>
    </div>
  );
}

function BlogGrid({ posts }: { posts: Blog[] }) {
  if (posts.length === 0) return <div className="text-center py-20 text-muted-foreground">No articles found in this category.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {posts.map((post) => (
        <Link key={post.id} href={`/blogs/${post.slug}`} className="group">
          <Card className="h-full border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl">
              <img 
                src={`${process.env.NEXT_PUBLIC_IMG_URL}${post.image}`} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <Badge className="absolute top-4 left-4 bg-background/80 backdrop-blur-md text-foreground border-none">
                {post.category}
              </Badge>
            </div>
            <CardHeader className="p-6 pb-2">
              <div className="text-xs text-primary mb-2 font-medium tracking-widest uppercase">
                {post.read_time || "5"} MIN READ
              </div>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex-grow">
              <p className="text-muted-foreground text-sm line-clamp-3">
                {post.excerpt}
              </p>
            </CardContent>
            <CardFooter className="p-6 pt-0 border-t border-border/50 flex justify-between items-center mt-auto">
              {/* <span className="text-xs text-muted-foreground">
                {new Date(post.published_date).toLocaleDateString()}
              </span> */}
              <span className="text-primary text-sm font-semibold flex items-center">
                Read <ArrowRight className="ml-1 w-4 h-4" />
              </span>
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="h-[200px] w-full rounded-xl" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      ))}
    </div>
  );
}