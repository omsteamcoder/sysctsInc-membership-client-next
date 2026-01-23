"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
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

      // Extract unique categories from published blogs
      const uniqueCategories = Array.from(
        new Set(
          blogs
            .filter((blog) => blog.is_published)
            .map((blog) => blog.category || "Uncategorized"),
        ),
      );
      setCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/5">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 -skew-y-3 transform origin-top-left" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent">
            Insights & Knowledge
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our latest articles on spirituality, cryptocurrency, travel,
            and personal growth
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="outline" className="rounded-full px-8">
              <span className="mr-2">✨</span> Trending Topics
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">
              <span className="mr-2">📚</span> Popular Reads
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="mb-12">
            <Tabs defaultValue="all" onValueChange={setSelectedCategory}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                <div>
                  <h2 className="text-2xl font-bold">Latest Articles</h2>
                  <p className="text-muted-foreground">
                    Discover insightful content
                  </p>
                </div>
                <TabsList className="bg-card border border-border p-1 rounded-xl">
                  <TabsTrigger
                    value="all"
                    className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg px-4"
                  >
                    All Posts
                  </TabsTrigger>
                  {categories.map((category) => (
                    <TabsTrigger
                      key={category}
                      value={category}
                      className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg px-4"
                    >
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {isLoading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-48 w-full" />
                      <CardHeader>
                        <Skeleton className="h-4 w-24 mb-2" />
                        <Skeleton className="h-6 w-full mb-2" />
                        <Skeleton className="h-4 w-full" />
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <>
                  <TabsContent value="all" className="mt-0">
                    <BlogGrid posts={filteredPosts} />
                  </TabsContent>

                  {categories.map((category) => (
                    <TabsContent
                      key={category}
                      value={category}
                      className="mt-0"
                    >
                      <BlogGrid posts={filteredPosts} />
                    </TabsContent>
                  ))}
                </>
              )}
            </Tabs>
          </div>

          {/* Featured Posts Section */}
          {posts.filter((post) => post.featured).length > 0 && (
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-8 w-1 bg-primary rounded-full" />
                <h2 className="text-2xl font-bold">Featured Articles</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-8">
                {posts
                  .filter((post) => post.featured)
                  .slice(0, 2)
                  .map((post) => (
                    <Link key={post.id} href={`/blogs/${post.slug}`}>
                      <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20">
                        <div className="aspect-[16/9] overflow-hidden">
                          {post.image ? (
                            <img
                              src={`${process.env.NEXT_PUBLIC_IMG_URL}${post.image}`}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                              <span className="text-4xl">📖</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <Badge className="absolute top-4 left-4 bg-white text-black hover:bg-white">
                            Featured
                          </Badge>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <Badge variant="outline" className="bg-primary/10">
                              {post.category || "Uncategorized"}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {post.read_time || "5"} min read
                            </span>
                          </div>
                          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              {formatDate(post.published_date)}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="group-hover:text-primary"
                            >
                              Read More →
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
              </div>
            </div>
          )}

          {/* Newsletter CTA */}
          <Card className="mb-16 bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
                <p className="text-muted-foreground mb-6">
                  Subscribe to our newsletter and never miss our latest articles
                  and insights
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-background"
                  />
                  <Button className="bg-primary hover:bg-primary/90">
                    Subscribe
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

function BlogGrid({ posts }: { posts: Blog[] }) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-bold mb-2">No articles found</h3>
        <p className="text-muted-foreground">
          Check back later for new content
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <Link key={post.id} href={`/blogs/${post.slug}`}>
          <Card className="group h-full overflow-hidden hover:shadow-xl transition-all duration-300 border hover:border-primary/20">
            <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
              {post.image ? (
                <img
                  src={`${process.env.NEXT_PUBLIC_IMG_URL}${post.image}`}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-3xl text-muted-foreground">📄</span>
                </div>
              )}
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className="bg-primary/10 text-primary">
                  {post.category || "Uncategorized"}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {post.read_time || "5"} min read
                </span>
              </div>
              <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {post.excerpt}
              </p>
            </CardContent>
            <CardFooter className="px-6 pb-6 pt-0 border-t border-border">
              <div className="w-full flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {formatDate(post.published_date)}
                </span>
                <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform">
                  Read More →
                </span>
              </div>
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  );
}
