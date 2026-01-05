import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  { id: 1, quote: "SpriteAds transformed our digital presence completely. Their performance marketing strategies doubled our ROI in just 3 months.", name: "Sarah Mitchell", role: "Marketing Director", rating: 5, avatar: "https://i.pravatar.cc/150?img=1" },
  { id: 2, quote: "The team's expertise in CPI campaigns helped us acquire 500K+ users at an unbeatable cost. Highly recommended!", name: "James Chen", role: "Startup Founder", rating: 5, avatar: "https://i.pravatar.cc/150?img=3" },
  { id: 3, quote: "Their branding work gave our company a fresh, modern identity that resonates with our target audience perfectly.", name: "Emily Rodriguez", role: "CEO, TechStart", rating: 4, avatar: "https://i.pravatar.cc/150?img=5" },
  { id: 4, quote: "Outstanding campaign management! They handled everything from strategy to execution with remarkable precision.", name: "Michael Thompson", role: "Growth Lead", rating: 5, avatar: "https://i.pravatar.cc/150?img=8" },
  { id: 5, quote: "SpriteAds social media campaigns increased our engagement by 300%. Their creative approach is unmatched.", name: "Lisa Park", role: "Brand Manager", rating: 5, avatar: "https://i.pravatar.cc/150?img=9" },
  { id: 6, quote: "We've worked with many agencies, but SpriteAds truly understands performance marketing at its core.", name: "David Wilson", role: "VP of Marketing", rating: 4, avatar: "https://i.pravatar.cc/150?img=11" },
  { id: 7, quote: "Their data-driven approach helped us optimize our ad spend and achieve a 4x return on investment.", name: "Amanda Foster", role: "E-commerce Director", rating: 5, avatar: "https://i.pravatar.cc/150?img=16" },
  { id: 8, quote: "From concept to execution, SpriteAds delivered exceptional results for our product launch campaign.", name: "Robert Kim", role: "Product Manager", rating: 5, avatar: "https://i.pravatar.cc/150?img=12" },
  { id: 9, quote: "The team's dedication and expertise in global markets helped us expand into 5 new countries successfully.", name: "Jennifer Martinez", role: "International Head", rating: 4, avatar: "https://i.pravatar.cc/150?img=20" },
  { id: 10, quote: "SpriteAds is our go-to partner for all advertising needs. Their results speak for themselves!", name: "Chris Anderson", role: "Business Owner", rating: 5, avatar: "https://i.pravatar.cc/150?img=15" }
];

const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const headerY = useTransform(smoothProgress, [0, 0.3], [50, 0]);
  const cardsX = useTransform(smoothProgress, [0, 1], [100, -100]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    let animationId: number;
    const animate = () => {
      if (!isPausedRef.current && container) {
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScroll - 1) container.scrollLeft = 0;
        else container.scrollLeft += 1;
      }
      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const renderStars = (rating: number) => Array.from({ length: 5 }, (_, i) => (
    <Star key={i} className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/30"}`} />
  ));

  return (
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden relative">
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: cardsX }}>
        <div className="absolute top-1/4 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-cyan-500/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header - slides from RIGHT */}
        <motion.div className="mb-12" style={{ y: headerY }}>
          <motion.h2 className="text-3xl lg:text-4xl font-bold text-foreground" initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}>
            Satisfied Customers Are<br /><span className="text-primary">Our Best Ads.</span>
          </motion.h2>
        </motion.div>

        <div ref={scrollRef} className="overflow-x-auto scrollbar-hide"
          onMouseEnter={() => isPausedRef.current = true} onMouseLeave={() => isPausedRef.current = false}
          onTouchStart={() => isPausedRef.current = true} onTouchEnd={() => isPausedRef.current = false}>
          <div className="flex gap-6 min-w-max">
            {[...testimonials, ...testimonials].map((t, i) => (
              <motion.div key={i} className="flex-shrink-0 w-80 p-6 rounded-xl border border-border bg-card transition-all"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 10) * 0.05 }}
                whileHover={{ y: -5, boxShadow: "0 15px 30px -10px hsl(var(--primary) / 0.1)", borderColor: "hsl(var(--primary) / 0.3)" }}>
                <p className="text-muted-foreground leading-relaxed mb-6 min-h-[80px]">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-foreground">{t.name}</h4>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                    <div className="flex gap-0.5 mt-1">{renderStars(t.rating)}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
