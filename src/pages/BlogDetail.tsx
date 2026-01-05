import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Helmet } from "react-helmet-async";

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  reading_time: string;
  created_at: string;
}

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) return;
      
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (!error && data) {
        setBlog(data);
      }
      setLoading(false);
    };

    fetchBlog();
  }, [id]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-white pt-32 flex items-center justify-center">
          <div className="text-navy/60">Loading...</div>
        </div>
      </>
    );
  }

  if (!blog) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-white pt-32">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h1 className="text-2xl font-bold text-navy mb-4">Blog not found</h1>
            <Link to="/" className="text-cyan hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} - SpriteAds Blog</title>
        <meta name="description" content={blog.excerpt} />
      </Helmet>
      <Header />
      <main className="min-h-screen bg-white pt-24">
        {/* Hero Image */}
        {blog.image_url && (
          <div className="w-full h-[400px] md:h-[500px] relative overflow-hidden">
            <img
              src={blog.image_url}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          </div>
        )}

        <article className="container mx-auto px-6 lg:px-8 py-12">
          {/* Back Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cyan hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-6 max-w-4xl">
            {blog.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-navy/60 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(blog.created_at)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{blog.reading_time}</span>
            </div>
          </div>

          {/* Excerpt */}
          <p className="text-xl text-navy/70 mb-8 max-w-3xl leading-relaxed">
            {blog.excerpt}
          </p>

          {/* Content */}
          <div className="prose prose-lg max-w-3xl text-navy/80">
            {blog.content.split("\n").map((paragraph, index) => (
              <p key={index} className="mb-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>
    </>
  );
};

export default BlogDetail;
