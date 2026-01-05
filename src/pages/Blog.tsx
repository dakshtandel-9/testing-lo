import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { supabase } from "@/integrations/supabase/client";

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  image_url: string | null;
  reading_time: string;
  created_at: string;
}

const BlogPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("id,title,excerpt,image_url,reading_time,created_at")
        .order("created_at", { ascending: false });

      if (!error && data) setBlogs(data);
      setLoading(false);
    };

    fetchBlogs();
  }, []);

  const canonical = useMemo(() => {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}/blog`;
  }, []);

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <>
      <Helmet>
        <title>SpriteAds Blog - Latest News & Insights</title>
        <meta
          name="description"
          content="Read the latest SpriteAds news, growth marketing insights, and performance advertising updates."
        />
        {canonical ? <link rel="canonical" href={canonical} /> : null}
      </Helmet>

      <Header />

      <main className="min-h-screen bg-background pt-28">
        <header className="container mx-auto px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            SpriteAds <span className="text-primary">Blog</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Latest news, insights, and playbooks from our performance marketing team.
          </p>
        </header>

        <section className="container mx-auto px-6 lg:px-8 py-10">
          {loading ? (
            <div className="text-muted-foreground">Loading...</div>
          ) : blogs.length === 0 ? (
            <div className="text-muted-foreground">No blog posts yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog, idx) => (
                <motion.article
                  key={blog.id}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -60 : 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(idx * 0.08, 0.4) }}
                  className="rounded-2xl border border-border/60 bg-card overflow-hidden"
                >
                  <Link to={`/blog/${blog.id}`} className="group block">
                    <div className="aspect-[16/10] bg-muted overflow-hidden">
                      {blog.image_url ? (
                        <img
                          src={blog.image_url}
                          alt={`${blog.title} - SpriteAds blog`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="h-full w-full bg-gradient-to-br from-primary/15 to-accent/10" />
                      )}
                    </div>

                    <div className="p-6">
                      <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {blog.title}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                        {blog.excerpt}
                      </p>

                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <span>{formatDate(blog.created_at)}</span>
                        <span>{blog.reading_time}</span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default BlogPage;
