"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api,Blog } from "@/lib/api";

export default function BlogSection() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const data = await api.blogs.getAll();
      // Filter for published blogs and limit to 3
      const publishedBlogs = data.filter(blog => blog.is_published).slice(0, 3);
      setBlogs(publishedBlogs);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Travel Insights</h2>
            <p className="text-muted-foreground">Loading blogs...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Travel Insights</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover travel tips, spiritual insights, and destination guides from our experts
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog) => (
            <Card key={blog.id} className="border-border overflow-hidden hover:shadow-lg transition-shadow">
              {blog.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  {blog.category && (
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {blog.category}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3 line-clamp-2">{blog.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">{blog.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    {blog.author && (
                      <span className="flex items-center gap-1">
                        <User size={14} /> {blog.author}
                      </span>
                    )}
                    {blog.read_time && (
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {blog.read_time}
                      </span>
                    )}
                  </div>
                  {blog.published_date && (
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(blog.published_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Link href={`/blogs/${blog.slug}`} className="w-full">
                  <Button variant="outline" className="w-full">
                    Read More <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {blogs.length > 0 && (
          <div className="text-center">
            <Link href="/blogs">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                View All Articles
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}