import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  image_url: string | null;
  reading_time: string;
  created_at: string;
  is_featured: boolean;
}

const BlogSection = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = true;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const bgY = useTransform(smoothProgress, [0, 1], [-60, 60]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);

      if (!error && data) setBlogs(data);
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  const featuredBlog = blogs.find((b) => b.is_featured) || blogs[0];
  const sideBogs = blogs.filter((b) => b.id !== featuredBlog?.id).slice(0, 2);

  if (loading) {
    return (
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center text-muted-foreground">Loading...</div>
        </div>
      </section>
    );
  }

  if (blogs.length === 0) {
    return (
      <section ref={sectionRef} className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div className="mb-8" initial={{ opacity: 0, x: -80 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground relative inline-block">
              Latest <span className="text-primary">News</span>
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
            </h2>
          </motion.div>
          <div className="text-center py-16 text-muted-foreground">No blog posts yet. Check back soon!</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="blog" className="py-24 bg-background relative overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header - slides in from LEFT */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, x: -100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground relative inline-block">
            Latest <span className="text-primary">News</span>
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
          </h2>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Blog - slides in from LEFT */}
          {featuredBlog && (
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <Link to={`/blog/${featuredBlog.id}`} className="group block">
                <motion.div className="relative overflow-hidden rounded-2xl mb-6 aspect-[16/10]" whileHover={{ scale: 1.02 }}>
                  {featuredBlog.image_url ? (
                    <img src={featuredBlog.image_url} alt={featuredBlog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center"><span className="text-primary-foreground/50 text-lg">No image</span></div>
                  )}
                </motion.div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">{featuredBlog.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{featuredBlog.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground/70"><span>{formatDate(featuredBlog.created_at)}</span><span>{featuredBlog.reading_time}</span></div>
              </Link>
            </motion.div>
          )}

          {/* Side Blogs - slide in from RIGHT */}
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            {sideBogs.map((blog, index) => (
              <motion.div key={blog.id} initial={{ opacity: 0, x: 60 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}>
                <Link to={`/blog/${blog.id}`} className="group block">
                  <motion.div className="relative overflow-hidden rounded-xl mb-4 aspect-[16/10]" whileHover={{ scale: 1.03 }}>
                    {blog.image_url ? (
                      <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center"><span className="text-primary-foreground/50 text-sm">No image</span></div>
                    )}
                  </motion.div>
                  <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">{blog.title}</h4>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* View All Link - slides in from RIGHT */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, x: 80 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            View All News <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
